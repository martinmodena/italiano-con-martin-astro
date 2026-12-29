import json
import os
import sys
from pathlib import Path
from urllib.parse import unquote, urljoin, urlparse
from io import BytesIO
from functools import lru_cache
import re

from lxml import html
from PIL import Image as PILImage, ImageDraw, ImageOps
from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import Image, KeepTogether, PageBreak, Paragraph, SimpleDocTemplate, Spacer, Table, TableStyle
from reportlab.platypus.flowables import HRFlowable
from reportlab.platypus.tableofcontents import TableOfContents

from pdf_photos import compress_photos

ROOT = Path(__file__).resolve().parents[1]
# La sorgente e la build Astro (dist/), non piu legacy-html/ che e congelato.
# I PDF prodotti finiscono in public/pdf/, da dove la build li ripubblica.
SITE = Path(os.environ.get("SITE_ROOT", ROOT / "dist"))
PDF_OUT = Path(os.environ.get("PDF_OUT", ROOT / "public" / "pdf"))
# --only <nome-file-italiano-senza-estensione>: rigenera una sola risorsa,
# in tutte le lingue e per tutti i livelli. Ripetibile.
# --help / -h: stampa le opzioni ed esce (prima un --help faceva partire il giro completo).
if "--help" in sys.argv or "-h" in sys.argv:
    print("Uso: python scripts/generate-pdfs.py [--only <file-italiano>] [--lang <codice>] [--book] [--readers] [--vocabulary] [--vocabulary-book]")
    print("Senza opzioni rigenera TUTTI i PDF (lungo).")
    raise SystemExit(0)
ONLY =[sys.argv[i + 1] for i, a in enumerate(sys.argv) if a == "--only" and i + 1 < len(sys.argv)]
# --lang <codice>: genera solo quella lingua (es. --lang pt). Ripetibile.
LANG_ONLY = [sys.argv[i + 1] for i, a in enumerate(sys.argv) if a == "--lang" and i + 1 < len(sys.argv)]
LEVELS = ["a1", "a2", "b1", "b2", "c1"]
LANGUAGES = ["it", "en", "es", "fr", "cs", "pl", "tr", "de", "ja"]
# Portoghese brasiliano (dal 2026-10-09): solo per le pagine già tradotte,
# cioè quelle che nella pagina italiana hanno l'hreflang pt-BR.
OPTIONAL_LANGUAGES = {"pt": "pt-BR"}

pdfmetrics.registerFont(TTFont("ICM", r"C:\Windows\Fonts\DejaVuSans.ttf"))
pdfmetrics.registerFont(TTFont("ICM-Bold", r"C:\Windows\Fonts\DejaVuSans-Bold.ttf"))
pdfmetrics.registerFont(TTFont("ICM-JA", r"C:\Windows\Fonts\YuGothR.ttc", subfontIndex=0))
pdfmetrics.registerFont(TTFont("ICM-JA-Bold", r"C:\Windows\Fonts\YuGothB.ttc", subfontIndex=0))
# Senza la famiglia, <b> e <i> nei paragrafi non trovano il grassetto.
from reportlab.lib.fonts import addMapping
for _family, _bold in (("ICM", "ICM-Bold"), ("ICM-JA", "ICM-JA-Bold")):
    addMapping(_family, 0, 0, _family)
    addMapping(_family, 1, 0, _bold)
    addMapping(_family, 0, 1, _family)
    addMapping(_family, 1, 1, _bold)


def styles_for(language):
    family = "ICM-JA" if language == "ja" else "ICM"
    bold = "ICM-JA-Bold" if language == "ja" else "ICM-Bold"
    base = getSampleStyleSheet()
    return {
        "title": ParagraphStyle("Title", parent=base["Title"], fontName=bold, fontSize=22, leading=28, textColor=colors.HexColor("#18352e"), alignment=TA_CENTER, spaceAfter=10),
        "subtitle": ParagraphStyle("Subtitle", parent=base["Normal"], fontName=family, fontSize=9, leading=13, textColor=colors.HexColor("#4d5c62"), alignment=TA_CENTER, spaceAfter=16),
        "h2": ParagraphStyle("H2", parent=base["Heading2"], fontName=bold, fontSize=15, leading=20, textColor=colors.HexColor("#b53f27"), spaceBefore=11, spaceAfter=7),
        "h3": ParagraphStyle("H3", parent=base["Heading3"], fontName=bold, fontSize=11, leading=15, textColor=colors.HexColor("#18352e"), spaceBefore=8, spaceAfter=4),
        "body": ParagraphStyle("Body", parent=base["BodyText"], fontName=family, fontSize=9.4, leading=14, textColor=colors.HexColor("#182526"), spaceAfter=7),
        "small": ParagraphStyle("Small", parent=base["BodyText"], fontName=family, fontSize=7.5, leading=10, textColor=colors.HexColor("#4d5c62")),
        "author": ParagraphStyle("Author", parent=base["BodyText"], fontName=family, fontSize=9.2, leading=13, textColor=colors.HexColor("#18352e")),
        "website": ParagraphStyle("Website", parent=base["BodyText"], fontName=bold, fontSize=12, leading=16, textColor=colors.HexColor("#b53f27"), spaceBefore=3),
        "subtitle_left": ParagraphStyle("SubtitleLeft", parent=base["Normal"], fontName=family, fontSize=8.8, leading=12, textColor=colors.HexColor("#4d5c62"), spaceAfter=9),
        "howto": ParagraphStyle("HowTo", parent=base["BodyText"], fontName=family, fontSize=9, leading=13, textColor=colors.HexColor("#18352e"), backColor=colors.HexColor("#f7eee5"), borderPadding=8, borderColor=colors.HexColor("#ddcbbd"), borderWidth=0.7, spaceAfter=10),
    }


# Dal 2026-10-13 niente link ai profili Preply: si prenota la lezione di prova
# su WhatsApp, con il messaggio già scritto nella lingua del PDF (gli stessi
# testi di scripts/whatsapp-conversion.mjs).
WHATSAPP = "https://wa.me/393280555034?text="
WHATSAPP_MSG = {
    "it": ("Ciao Martin, vorrei prenotare una lezione di prova di italiano.", "Ciao, vorrei prenotare una lezione di prova di italiano con Licia."),
    "en": ("Hi Martin, I'd like to book an Italian trial lesson.", "Hi, I'd like to book an Italian trial lesson with Licia."),
    "es": ("Hola Martin, quisiera reservar una clase de prueba de italiano.", "Hola, quisiera reservar una clase de prueba de italiano con Licia."),
    "pt": ("Olá Martin, gostaria de marcar uma aula experimental de italiano.", "Olá, gostaria de marcar uma aula experimental de italiano com a Licia."),
    "fr": ("Bonjour Martin, je voudrais réserver un cours d’essai d’italien.", "Bonjour, je voudrais réserver un cours d’essai d’italien avec Licia."),
    "cs": ("Dobrý den, Martine, chtěl(a) bych si rezervovat zkušební lekci italštiny.", "Dobrý den, chtěl(a) bych si rezervovat zkušební lekci italštiny s Licií."),
    "pl": ("Dzień dobry, chciał(a)bym zarezerwować lekcję próbną włoskiego z Martinem.", "Dzień dobry, chciał(a)bym zarezerwować lekcję próbną włoskiego z Licią."),
    "tr": ("Merhaba Martin, İtalyanca deneme dersi almak istiyorum.", "Merhaba, Licia ile İtalyanca deneme dersi almak istiyorum."),
    "de": ("Hallo Martin, ich möchte eine Probestunde Italienisch buchen.", "Hallo, ich möchte eine Probestunde Italienisch bei Licia buchen."),
    "ja": ("Martinさん、こんにちは。イタリア語の体験レッスンを予約したいです。", "こんにちは。Liciaさんのイタリア語の体験レッスンを予約したいです。"),
}


def whatsapp_urls(language):
    from urllib.parse import quote
    martin, licia = WHATSAPP_MSG.get(language, WHATSAPP_MSG["en"])
    return WHATSAPP + quote(martin, safe=""), WHATSAPP + quote(licia, safe="")

# Testo di servizio del PDF: sempre nella lingua del visitatore (REGOLE_LINGUE.md).
# «Martin», «Licia» e «Italiano con Martin» non si traducono in nessuna lingua.
STRINGS = {
    "it": {"kind": "Lettura graduata per imparare l'italiano", "levels": "livelli A1-C1", "level": "livello {lv}",
           "howto": "Il testo è in italiano. Sotto ogni brano trovi le parole utili con la traduzione e le domande: scrivi le risposte nei riquadri.",
           "words_head": ("Italiano", "Significato"), "cta_heading": "Lezioni di italiano 1:1",
           "martin": "scienza, tecnologia ed etimologia", "licia": "arte, pazienza e grammatica",
           "book": "Prenota su WhatsApp", "free_material": "letture, grammatica e vocabolario gratuiti"},
    "en": {"kind": "Graded reading to learn Italian", "levels": "levels A1-C1", "level": "level {lv}",
           "howto": "The text is in Italian. Under each passage you will find the key words with their meaning and the questions: write your answers in the boxes.",
           "words_head": ("Italian", "Meaning"), "cta_heading": "1:1 Italian lessons",
           "martin": "science, technology and etymology", "licia": "art, patience and grammar",
           "book": "Book on WhatsApp", "free_material": "free readings, grammar and vocabulary"},
    "es": {"kind": "Lectura graduada para aprender italiano", "levels": "niveles A1-C1", "level": "nivel {lv}",
           "howto": "El texto está en italiano. Debajo de cada pasaje encontrarás las palabras clave con su significado y las preguntas: escribe tus respuestas en los recuadros.",
           "words_head": ("Italiano", "Significado"), "cta_heading": "Clases de italiano 1:1",
           "martin": "ciencia, tecnología y etimología", "licia": "arte, paciencia y gramática",
           "book": "Reserva por WhatsApp", "free_material": "lecturas, gramática y vocabulario gratuitos"},
    "fr": {"kind": "Lecture graduée pour apprendre l'italien", "levels": "niveaux A1-C1", "level": "niveau {lv}",
           "howto": "Le texte est en italien. Sous chaque passage se trouvent les mots utiles avec leur sens et les questions : écris tes réponses dans les cadres.",
           "words_head": ("Italien", "Sens"), "cta_heading": "Cours d'italien 1:1",
           "martin": "sciences, technologie et étymologie", "licia": "art, patience et grammaire",
           "book": "Réserver sur WhatsApp", "free_material": "lectures, grammaire et vocabulaire gratuits"},
    "cs": {"kind": "Odstupňované čtení pro výuku italštiny", "levels": "úrovně A1-C1", "level": "úroveň {lv}",
           "howto": "Text je v italštině. Pod každým úryvkem najdeš užitečná slova s významem a otázky: odpovědi piš do rámečků.",
           "words_head": ("Italsky", "Význam"), "cta_heading": "Individuální lekce italštiny",
           "martin": "věda, technika a etymologie", "licia": "umění, trpělivost a gramatika",
           "book": "Rezervovat přes WhatsApp", "free_material": "čtení, gramatika a slovní zásoba zdarma"},
    "pl": {"kind": "Czytanka z poziomami do nauki włoskiego", "levels": "poziomy A1-C1", "level": "poziom {lv}",
           "howto": "Tekst jest po włosku. Pod każdym fragmentem znajdziesz przydatne słowa ze znaczeniem i pytania: odpowiedzi zapisz w ramkach.",
           "words_head": ("Włoski", "Znaczenie"), "cta_heading": "Lekcje włoskiego 1:1",
           "martin": "nauka, technologia i etymologia", "licia": "sztuka, cierpliwość i gramatyka",
           "book": "Zarezerwuj przez WhatsApp", "free_material": "darmowe czytanki, gramatyka i słownictwo"},
    "tr": {"kind": "İtalyanca öğrenmek için kademeli okuma", "levels": "A1-C1 seviyeleri", "level": "{lv} seviyesi",
           "howto": "Metin İtalyancadır. Her bölümün altında yararlı kelimeler ve anlamları ile sorular var: yanıtlarını kutulara yaz.",
           "words_head": ("İtalyanca", "Anlamı"), "cta_heading": "1:1 İtalyanca dersleri",
           "martin": "bilim, teknoloji ve etimoloji", "licia": "sanat, sabır ve dilbilgisi",
           "book": "WhatsApp'tan rezervasyon yap", "free_material": "ücretsiz okuma, dilbilgisi ve kelime"},
    "de": {"kind": "Gestufter Lesetext zum Italienischlernen", "levels": "Niveaus A1-C1", "level": "Niveau {lv}",
           "howto": "Der Text ist auf Italienisch. Unter jedem Abschnitt stehen die nützlichen Wörter mit ihrer Bedeutung und die Fragen: Schreibe deine Antworten in die Kästchen.",
           "words_head": ("Italienisch", "Bedeutung"), "cta_heading": "Italienischunterricht 1:1",
           "martin": "Wissenschaft, Technik und Etymologie", "licia": "Kunst, Geduld und Grammatik",
           "book": "Über WhatsApp buchen", "free_material": "kostenlose Lesetexte, Grammatik und Wortschatz"},
    "pt": {"kind": "Leitura graduada para aprender italiano", "levels": "níveis A1-C1", "level": "nível {lv}",
           "howto": "O texto está em italiano. Embaixo de cada trecho você encontra as palavras úteis com o significado e as perguntas: escreva as respostas nos quadros.",
           "words_head": ("Italiano", "Significado"), "cta_heading": "Aulas de italiano 1:1",
           "martin": "ciência, tecnologia e etimologia", "licia": "arte, paciência e gramática",
           "book": "Agendar pelo WhatsApp", "free_material": "leituras, gramática e vocabulário grátis"},
    "ja": {"kind": "イタリア語学習のための段階別読解", "levels": "レベル A1〜C1", "level": "レベル {lv}",
           "howto": "本文はイタリア語です。各文章の下に、意味つきの重要単語と質問があります。答えは枠の中に書いてください。",
           "words_head": ("イタリア語", "意味"), "cta_heading": "マンツーマンのイタリア語レッスン",
           "martin": "科学・技術・語源", "licia": "芸術・忍耐・文法",
           "book": "WhatsAppで予約", "free_material": "無料の読解・文法・語彙"},
}


def strings(language):
    return STRINGS.get(language, STRINGS["en"])


def clean(value):
    return re.sub(r"\s+", " ", value or "").strip()


LINE_BREAK = "\ue000"  # carattere privato, mai presente nel testo


def node_text(node, line_breaks=False):
    # Niente spazio artificiale fra i pezzi: <em>Issus</em>. deve restare
    # "Issus." e non "Issus .". La spaziatura corretta e' gia' nell'HTML,
    # clean() si limita a compattare gli a capo dell'indentazione.
    # Fa eccezione <br>: la compressione della build toglie lo spazio che lo
    # segue, e nei riquadri <strong>Presente</strong><br>Penso... etichetta e
    # frase si attaccherebbero. Diventa un a capo (line_breaks) o uno spazio.
    pieces = []

    def walk(element):
        if isinstance(element.tag, str) and element.text:
            pieces.append(element.text)
        for child in element:
            if isinstance(child.tag, str):
                # Elenchi di parole della lezione sulla pronuncia: su una riga, separate da un punto.
                if child.tag.lower() == "li" and "pron-words" in (element.get("class") or "") and child.getprevious() is not None:
                    pieces.append(" · ")
                if child.tag.lower() == "br":
                    pieces.append(LINE_BREAK)
                else:
                    walk(child)
            if child.tail:
                pieces.append(child.tail)

    walk(node)
    text = re.sub(rf"\s*{LINE_BREAK}\s*", LINE_BREAK, clean("".join(pieces))).strip(LINE_BREAK)
    return text if line_breaks else text.replace(LINE_BREAK, " ")


def safe_markup(value):
    # Le emoji (🐢, 🎙) non sono nel font del PDF: si tolgono.
    value = re.sub(r"[\U0001F000-\U0001FFFF]\s?", "", value)
    value = value.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")
    return value.replace(LINE_BREAK, "<br/>")


def add_node(story, node, style):
    tag = node.tag.lower() if isinstance(node.tag, str) else ""
    text = node_text(node)
    if not text or tag in {"script", "style", "nav", "footer", "header", "button"}:
        return
    if tag in {"h1", "h2"}:
        story.append(Paragraph(safe_markup(text), style["h2"]))
    elif tag == "h3":
        story.append(Paragraph(safe_markup(text), style["h3"]))
    elif tag == "ul" and "pron-words" in (node.get("class") or ""):
        story.append(Paragraph(safe_markup(text), style["body"]))
    elif tag in {"p", "li", "figcaption", "label"} or "example" in (node.get("class") or "").split() or "mistake" in (node.get("class") or "").split():
        prefix = "• " if tag == "li" else ""
        story.append(Paragraph(safe_markup(prefix + node_text(node, line_breaks=True)), style["body"]))
    elif tag == "table":
        rows = []
        for row in node.xpath(".//tr"):
            cells = [node_text(cell) for cell in row.xpath("./th|./td")]
            if cells:
                rows.append([Paragraph(safe_markup(cell), style["small"]) for cell in cells])
        if rows:
            table = Table(rows, repeatRows=1, hAlign="LEFT")
            table.setStyle(TableStyle([
                ("FONTNAME", (0, 0), (-1, -1), style["small"].fontName),
                ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#f4e3d0")),
                ("GRID", (0, 0), (-1, -1), 0.35, colors.HexColor("#ddcbbd")),
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
                ("LEFTPADDING", (0, 0), (-1, -1), 5),
                ("RIGHTPADDING", (0, 0), (-1, -1), 5),
                ("TOPPADDING", (0, 0), (-1, -1), 4),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 4),
            ]))
            story.extend([table, Spacer(1, 4 * mm)])


def content_nodes(container):
    skip_classes = {"language-switcher", "pdf-downloads", "level-nav", "lesson-nav", "conversion-section", "exercise-actions", "score-card", "no-print"}
    nodes = []
    for node in container.xpath(".//*"):
        classes = set((node.get("class") or "").split())
        if classes & skip_classes:
            continue
        if any(set((parent.get("class") or "").split()) & skip_classes for parent in node.iterancestors()):
            continue
        classes = set((node.get("class") or "").split())
        printable = node.tag in {"h2", "h3", "p", "li", "table", "figcaption", "label"} or bool(classes & {"example", "mistake", "pron-words"})
        if node.tag == "li" and "pron-words" in (node.getparent().get("class") or ""):
            printable = False
        if printable and not any(parent.tag == "table" for parent in node.iterancestors()):
            nodes.append(node)
    return nodes


def footer(canvas, doc):
    canvas.saveState()
    canvas.setStrokeColor(colors.HexColor("#e4d3c2"))
    canvas.setLineWidth(0.5)
    canvas.line(18 * mm, 14 * mm, 192 * mm, 14 * mm)
    canvas.setFont("ICM-Bold", 8.5)
    canvas.setFillColor(colors.HexColor("#18352e"))
    canvas.drawString(18 * mm, 10 * mm, "italianoconmartin.com")
    canvas.linkURL("https://italianoconmartin.com/", (18 * mm, 8.5 * mm, 61 * mm, 13 * mm), relative=0)
    canvas.drawRightString(192 * mm, 10 * mm, str(doc.page))
    canvas.restoreState()


@lru_cache(maxsize=4)
def circular_photo(name="martin-portrait.webp"):
    # PNG con la trasparenza e il bordo smussato: la maschera si disegna a 4x e
    # poi si riduce. Prima era un JPEG su fondo color crema, e la compressione
    # lasciava dei quadratini grigi ai lati del cerchio (Martin, 2026-10-29).
    # Nel PDF finito i colori passano in JPEG e la maschera resta: pdf_photos.py.
    source = SITE / "assets" / name
    size = 360
    photo = PILImage.open(source).convert("RGB")
    photo = ImageOps.fit(photo, (size, size), method=PILImage.Resampling.LANCZOS, centering=(0.5, 0.34))
    big = PILImage.new("L", (size * 4, size * 4), 0)
    ImageDraw.Draw(big).ellipse((8, 8, size * 4 - 9, size * 4 - 9), fill=255)
    photo.putalpha(big.resize((size, size), PILImage.Resampling.LANCZOS))
    output = BytesIO()
    photo.save(output, format="PNG", optimize=True)
    return output.getvalue()


def whatsapp_button(style, url, label):
    # Un pulsante vero, come sul sito: si vede di più del vecchio link sottolineato.
    text = Paragraph(f'<link href="{url}" color="#ffffff"><b>{safe_markup(label)}</b></link>', ParagraphStyle("Btn", parent=style["small"], fontSize=8.2, leading=10.5, textColor=colors.white))
    from reportlab.pdfbase.pdfmetrics import stringWidth
    button = Table([[text]], colWidths=[stringWidth(label, "ICM-JA-Bold" if style["body"].fontName == "ICM-JA" else "ICM-Bold", 8.2) + 16], hAlign="LEFT")
    button.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, -1), colors.HexColor("#1f7a4d")),
        ("ROUNDEDCORNERS", [6, 6, 6, 6]),
        ("LEFTPADDING", (0, 0), (-1, -1), 7),
        ("RIGHTPADDING", (0, 0), (-1, -1), 7),
        ("TOPPADDING", (0, 0), (-1, -1), 3.5),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 4.5),
    ]))
    return button


def teacher_cell(style, photo, name, specialty, url, book):
    portrait = Image(BytesIO(circular_photo(photo)), width=22 * mm, height=22 * mm, mask="auto")
    copy = [
        Paragraph(f"<b>{safe_markup(name)}</b>", style["author"]),
        Paragraph(safe_markup(specialty), style["small"]),
        Spacer(1, 1.5 * mm),
        whatsapp_button(style, url, book),
    ]
    cell = Table([[portrait, copy]], colWidths=[26 * mm, 46 * mm])
    cell.setStyle(TableStyle([
        ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
        ("LEFTPADDING", (0, 0), (-1, -1), 0),
        ("RIGHTPADDING", (0, 0), (-1, -1), 2),
        ("TOPPADDING", (0, 0), (-1, -1), 0),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 0),
    ]))
    return cell


def closing_block(style, language):
    # Chiusura del PDF: chi insegna, con che cosa, e dove si prenota (WhatsApp).
    # Martin e Licia restano non tradotti in ogni lingua (REGOLE_LINGUE.md).
    t = strings(language)
    martin_url, licia_url = whatsapp_urls(language)
    heading = Paragraph(f'<b>{safe_markup(t["cta_heading"])}</b>', style["h3"])
    pair = Table(
        [[
            teacher_cell(style, "martin-portrait.webp", "Martin", t["martin"], martin_url, t["book"]),
            teacher_cell(style, "licia-portrait.webp", "Licia", t["licia"], licia_url, t["book"]),
        ]],
        colWidths=[75 * mm, 75 * mm],
        hAlign="CENTER",
    )
    pair.setStyle(TableStyle([
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("LEFTPADDING", (0, 0), (-1, -1), 0),
        ("RIGHTPADDING", (0, 0), (-1, -1), 0),
        ("TOPPADDING", (0, 0), (-1, -1), 0),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 0),
    ]))
    site = Paragraph(
        '<link href="https://italianoconmartin.com/" color="#b53f27"><u>italianoconmartin.com</u></link>'
        f' - {safe_markup(t["free_material"])}',
        style["author"],
    )
    panel = Table([[heading], [pair], [site]], colWidths=[156 * mm], hAlign="CENTER")
    panel.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, -1), colors.HexColor("#f7eee5")),
        ("ROUNDEDCORNERS", [10, 10, 10, 10]),
        ("LINEABOVE", (0, 2), (-1, 2), 0.5, colors.HexColor("#e4d3c2")),
        ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
        ("LEFTPADDING", (0, 0), (-1, -1), 12),
        ("RIGHTPADDING", (0, 0), (-1, -1), 12),
        ("TOPPADDING", (0, 0), (-1, -1), 8),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 8),
        ("TOPPADDING", (0, 0), (-1, 0), 11),
        ("BOTTOMPADDING", (0, 2), (-1, 2), 11),
    ]))
    return KeepTogether([Spacer(1, 7 * mm), panel])


@lru_cache(maxsize=32)
def editorial_image_bytes(image_path):
    source = PILImage.open(image_path).convert("RGB")
    source = ImageOps.fit(source, (960, 540), method=PILImage.Resampling.LANCZOS)
    output = BytesIO()
    source.save(output, format="JPEG", quality=74, optimize=True)
    return output.getvalue()


def editorial_image(document, page):
    candidates = document.xpath('//figure[contains(concat(" ", normalize-space(@class), " "), " story-figure ")]//img[1]/@src')
    if not candidates:
        return None
    parsed = urlparse(candidates[0])
    image_path = SITE / "assets" / Path(parsed.path).name if parsed.scheme else (page.parent / unquote(parsed.path)).resolve()
    if not image_path.exists():
        return None
    image = Image(BytesIO(editorial_image_bytes(str(image_path))), width=156 * mm, height=87.75 * mm)
    image.hAlign = "CENTER"
    return image


def answer_box(width=152 * mm, height=17 * mm):
    """Riquadro per scrivere la risposta a mano: stesso segno del riquadro
    di risposta sul sito (bordo chiaro, angoli squadrati, fondo bianco)."""
    box = Table([[""]], colWidths=[width], rowHeights=[height], hAlign="LEFT")
    box.setStyle(TableStyle([
        ("BOX", (0, 0), (-1, -1), 0.6, colors.HexColor("#cdbba8")),
        ("BACKGROUND", (0, 0), (-1, -1), colors.white),
        ("LEFTPADDING", (0, 0), (-1, -1), 0),
        ("RIGHTPADDING", (0, 0), (-1, -1), 0),
        ("TOPPADDING", (0, 0), (-1, -1), 0),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 0),
    ]))
    return box


def words_rows(node):
    """Parole utili: [(italiano, significato)]. Sulla pagina italiana il
    significato manca, perché non si traduce l'italiano in italiano."""
    spans = node.xpath('.//span[@lang="it"]')
    if spans:
        rows = []
        for span in spans:
            gloss = clean(span.tail or "").lstrip("=").strip()
            rows.append((node_text(span), gloss))
        return rows
    return [(word.strip(), "") for word in node_text(node).split(",") if word.strip()]


def words_block(story, heading, node, style, language):
    rows = words_rows(node)
    if not rows:
        return
    story.append(Paragraph(safe_markup(heading), style["h3"]))
    glossed = any(gloss for _, gloss in rows)
    head = strings(language)["words_head"]
    if glossed:
        data = [[Paragraph(f"<b>{safe_markup(head[0])}</b>", style["small"]), Paragraph(f"<b>{safe_markup(head[1])}</b>", style["small"])]]
        data += [[Paragraph(f'<b>{safe_markup(w)}</b>', style["body"]), Paragraph(safe_markup(g), style["body"])] for w, g in rows]
        widths = [52 * mm, 100 * mm]
    else:
        data = [[Paragraph(f'<b>{safe_markup(w)}</b>', style["body"])] for w, _ in rows]
        widths = [152 * mm]
    table = Table(data, colWidths=widths, hAlign="LEFT")
    table.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#f4e3d0") if glossed else colors.white),
        ("GRID", (0, 0), (-1, -1), 0.35, colors.HexColor("#ddcbbd")),
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("LEFTPADDING", (0, 0), (-1, -1), 6),
        ("RIGHTPADDING", (0, 0), (-1, -1), 6),
        ("TOPPADDING", (0, 0), (-1, -1), 4),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 4),
    ]))
    story.extend([table, Spacer(1, 4 * mm)])


def questions_block(story, heading, node, style):
    items = node.xpath("./li")
    if not items:
        return
    story.append(Paragraph(safe_markup(heading), style["h3"]))
    for index, item in enumerate(items, 1):
        italian = item.xpath('./span[@lang="it"]')
        gloss = item.xpath('./span[contains(@class, "q-gloss")]')
        question = node_text(italian[0]) if italian else node_text(item)
        parts = [Paragraph(f"<b>{index}. {safe_markup(question)}</b>", style["body"])]
        if gloss:
            parts.append(Paragraph(f'<i>{safe_markup(node_text(gloss[0]))}</i>', style["small"]))
        parts.extend([Spacer(1, 1.5 * mm), answer_box(), Spacer(1, 4 * mm)])
        story.append(KeepTogether(parts))


def render_article(story, article, style, language, minor=False):
    """minor=True per la nota finale: stesso contenuto, peso tipografico da nota."""
    heading = clean("".join(article.xpath(".//header//h2[1]//text()")))
    focus = clean("".join(article.xpath(".//header//p[1]//text()")))
    block = [Paragraph(safe_markup(heading), style["h3" if minor else "h2"])]
    if focus and not minor:
        block.append(Paragraph(safe_markup(focus), style["subtitle_left"]))
    # phrase-list: frasi utili con spiegazioni nella lingua del visitatore (non è materiale di studio).
    for paragraph in article.xpath('.//div[contains(@class, "story-text") or contains(@class, "phrase-list")]/*[self::p or self::h3]'):
        # Sottotitoli dentro il testo delle letture lunghe (dal 2026-10-17).
        if paragraph.tag == "h3":
            block.append(Paragraph(safe_markup(node_text(paragraph)), style["h3"]))
            continue
        # Fonti con il link (dal 2026-10-17): sulla carta l'indirizzo si scrive dopo il titolo.
        for link in paragraph.xpath('.//a[@target="_blank"][starts-with(@href, "http")]'):
            link.tail = f" ({link.get('href')})" + (link.tail or "")
        # line_breaks: nei dialoghi ogni battuta va a capo, come sulla pagina.
        block.append(Paragraph(safe_markup(node_text(paragraph, line_breaks=True)), style["small" if minor else "body"]))
    if minor:
        story.append(KeepTogether(block))
        return
    story.extend(block)
    # Riquadro «La struttura di questo testo» (letture riscritte dal 2026-09-29).
    for box in article.xpath('.//div[contains(@class, "structure-box")]'):
        story.append(Paragraph(safe_markup(clean("".join(box.xpath("./h3[1]//text()")))), style["h3"]))
        for item in box.xpath("./ul/li"):
            story.append(Paragraph("• " + safe_markup(node_text(item)), style["body"]))
        for paragraph in box.xpath("./p"):
            story.append(Paragraph(safe_markup(node_text(paragraph)), style["body"]))
    for column in article.xpath('.//div[contains(@class, "learning-grid")]/div'):
        title = clean("".join(column.xpath("./h3[1]//text()")))
        words = column.xpath("./p[1]")
        questions = column.xpath("./ol[1]")
        if questions:
            questions_block(story, title, questions[0], style)
        elif words:
            words_block(story, title, words[0], style, language)


def cover_block(story, style, language, title, level, canonical, image, present_levels=None):
    t = strings(language)
    scope = t["levels"] if level == "all-levels" else t["level"].format(lv=level.upper())
    story.append(Paragraph(safe_markup(title), style["title"]))
    story.append(Paragraph(f'{safe_markup(t["kind"])} - {safe_markup(scope)}', style["subtitle"]))
    if image:
        story.extend([image, Spacer(1, 5 * mm)])
    story.append(Paragraph(safe_markup(t["howto"]), style["howto"]))
    if level == "all-levels":
        present = present_levels or LEVELS
        story.append(Paragraph(safe_markup(" - ".join(lv.upper() for lv in present)), style["subtitle"]))
    if canonical:
        story.append(Paragraph(f'<link href="{canonical}" color="#b53f27"><u>{safe_markup(canonical)}</u></link>', style["small"]))
    if level == "all-levels":
        story.append(PageBreak())
    else:
        story.append(Spacer(1, 5 * mm))


# --- Lezioni di grammatica (impaginato rifatto il 2026-10-29) -----------------
# Prima le lezioni si stampavano «appiattite»: schede di esempio come righe
# di testo, errori incollati («la mio casaMa: la mia casa»), la briciola di pane,
# «Esercizi con feedback immediato» su carta e nessuna soluzione. Ora ogni
# blocco della pagina ha il suo aspetto e le soluzioni stanno in fondo.

GREEN = colors.HexColor("#18352e")
RED = colors.HexColor("#b53f27")
CREAM = colors.HexColor("#f7eee5")
CARD = colors.HexColor("#fbf6f0")
LINE = colors.HexColor("#e4d3c2")
CONTENT_W = 174 * mm - 12
RIGHT = colors.HexColor("#2f6b4f")

# Testo di servizio delle lezioni e del libro, nella lingua del visitatore.
GRAMMAR_STRINGS = {
    "it": {"kind": "Lezione di grammatica italiana", "exercises": "Esercizi", "howto": "Scrivi la risposta sulla riga. Le soluzioni sono alla fine della lezione.", "solutions": "Soluzioni",
           "book_title": "Grammatica italiana", "book_subtitle": "Dal livello A1 al C1: spiegazioni, tabelle, esempi ed esercizi con le soluzioni", "toc": "Indice", "level": "Livello {lv}", "lessons": "{n} lezioni", "file": "grammatica-italiana-a1-c1.pdf"},
    "en": {"kind": "Italian grammar lesson", "exercises": "Exercises", "howto": "Write the answer on the line. The answers are at the end of the lesson.", "solutions": "Answers",
           "book_title": "Italian Grammar", "book_subtitle": "From A1 to C1: explanations, tables, examples and exercises with answers", "toc": "Contents", "level": "Level {lv}", "lessons": "{n} lessons", "file": "italian-grammar-a1-c1.pdf"},
    "es": {"kind": "Lección de gramática italiana", "exercises": "Ejercicios", "howto": "Escribe la respuesta en la línea. Las soluciones están al final de la lección.", "solutions": "Soluciones",
           "book_title": "Gramática italiana", "book_subtitle": "Del nivel A1 al C1: explicaciones, tablas, ejemplos y ejercicios con soluciones", "toc": "Índice", "level": "Nivel {lv}", "lessons": "{n} lecciones", "file": "gramatica-italiana-a1-c1.pdf"},
    "fr": {"kind": "Leçon de grammaire italienne", "exercises": "Exercices", "howto": "Écrivez la réponse sur la ligne. Les solutions sont à la fin de la leçon.", "solutions": "Solutions",
           "book_title": "Grammaire italienne", "book_subtitle": "Du niveau A1 au C1 : explications, tableaux, exemples et exercices corrigés", "toc": "Sommaire", "level": "Niveau {lv}", "lessons": "{n} leçons", "file": "grammaire-italienne-a1-c1.pdf"},
    "cs": {"kind": "Lekce italské gramatiky", "exercises": "Cvičení", "howto": "Odpověď napište na řádek. Řešení najdete na konci lekce.", "solutions": "Řešení",
           "book_title": "Italská gramatika", "book_subtitle": "Od úrovně A1 po C1: vysvětlení, tabulky, příklady a cvičení s řešením", "toc": "Obsah", "level": "Úroveň {lv}", "lessons": "{n} lekcí", "file": "italska-gramatika-a1-c1.pdf"},
    "pl": {"kind": "Lekcja gramatyki włoskiej", "exercises": "Ćwiczenia", "howto": "Wpisz odpowiedź na linii. Odpowiedzi są na końcu lekcji.", "solutions": "Odpowiedzi",
           "book_title": "Gramatyka włoska", "book_subtitle": "Od poziomu A1 do C1: wyjaśnienia, tabele, przykłady i ćwiczenia z odpowiedziami", "toc": "Spis treści", "level": "Poziom {lv}", "lessons": "{n} lekcji", "file": "gramatyka-wloska-a1-c1.pdf"},
    "tr": {"kind": "İtalyanca dilbilgisi dersi", "exercises": "Alıştırmalar", "howto": "Cevabı satıra yazın. Cevaplar dersin sonundadır.", "solutions": "Cevaplar",
           "book_title": "İtalyanca Dilbilgisi", "book_subtitle": "A1'den C1'e: açıklamalar, tablolar, örnekler ve cevaplı alıştırmalar", "toc": "İçindekiler", "level": "{lv} seviyesi", "lessons": "{n} ders", "file": "italyanca-dilbilgisi-a1-c1.pdf"},
    "de": {"kind": "Lektion italienische Grammatik", "exercises": "Übungen", "howto": "Schreib die Antwort auf die Linie. Die Lösungen stehen am Ende der Lektion.", "solutions": "Lösungen",
           "book_title": "Italienische Grammatik", "book_subtitle": "Von A1 bis C1: Erklärungen, Tabellen, Beispiele und Übungen mit Lösungen", "toc": "Inhalt", "level": "Niveau {lv}", "lessons": "{n} Lektionen", "file": "italienische-grammatik-a1-c1.pdf"},
    "ja": {"kind": "イタリア語文法レッスン", "exercises": "練習問題", "howto": "答えを線の上に書きましょう。解答はレッスンの最後にあります。", "solutions": "解答",
           "book_title": "イタリア語文法", "book_subtitle": "A1からC1まで：説明・表・例文・解答つき練習問題", "toc": "目次", "level": "レベル{lv}", "lessons": "{n}レッスン", "file": "italian-grammar-a1-c1.pdf"},
    "pt": {"kind": "Lição de gramática italiana", "exercises": "Exercícios", "howto": "Escreva a resposta na linha. As respostas estão no final da lição.", "solutions": "Respostas",
           "book_title": "Gramática italiana", "book_subtitle": "Do nível A1 ao C1: explicações, tabelas, exemplos e exercícios com respostas", "toc": "Sumário", "level": "Nível {lv}", "lessons": "{n} lições", "file": "gramatica-italiana-a1-c1.pdf"},
}


def gstrings(language):
    return GRAMMAR_STRINGS.get(language, GRAMMAR_STRINGS["en"])


def grammar_styles(language):
    s = styles_for(language)
    family, bold = s["body"].fontName, s["h2"].fontName
    s.update({
        "g_eyebrow": ParagraphStyle("GEyebrow", parent=s["small"], fontName=bold, fontSize=8, leading=11, textColor=colors.HexColor("#f2c9a8")),
        "g_title": ParagraphStyle("GTitle", parent=s["body"], fontName=bold, fontSize=23, leading=28, textColor=colors.white, spaceAfter=0),
        "g_lead": ParagraphStyle("GLead", parent=s["body"], fontSize=10, leading=14.5, textColor=colors.HexColor("#dbe6e1"), spaceAfter=0),
        "g_h2": ParagraphStyle("GH2", parent=s["h2"], fontSize=14.5, leading=19, textColor=GREEN, spaceBefore=14, spaceAfter=3),
        "g_h3": ParagraphStyle("GH3", parent=s["h3"], fontSize=10.8, leading=14, textColor=RED, spaceBefore=6, spaceAfter=3),
        "g_body": ParagraphStyle("GBody", parent=s["body"], fontSize=9.6, leading=14.2, spaceAfter=5),
        "g_card": ParagraphStyle("GCard", parent=s["body"], fontSize=9.4, leading=13.2, spaceAfter=0),
        "g_note": ParagraphStyle("GNote", parent=s["body"], fontSize=9.2, leading=13.4, spaceAfter=0, textColor=GREEN),
        "g_cell": ParagraphStyle("GCell", parent=s["body"], fontSize=8.8, leading=11.8, spaceAfter=0),
        "g_cell_head": ParagraphStyle("GCellHead", parent=s["body"], fontName=bold, fontSize=8.4, leading=11, spaceAfter=0, textColor=GREEN),
        "g_ex": ParagraphStyle("GEx", parent=s["body"], fontSize=9.6, leading=13, spaceAfter=0),
        "g_sol": ParagraphStyle("GSol", parent=s["body"], fontSize=8.6, leading=12.5, textColor=colors.HexColor("#33454a")),
    })
    s["ja"] = language == "ja"
    return s


def inline(node):
    """Testo di un nodo con grassetto, corsivo e a capo in markup ReportLab."""
    pieces = []

    def esc(text):
        # ❌ e ✓ segnano gli errori in alcune lezioni: restano (vedi mistake_markup); le altre emoji si tolgono.
        text = (text or "").replace("❌", WRONG_MARK).replace("✔", "✓")
        text = re.sub(r"[\U0001F000-\U0001FFFF☀-✒✕-➿️]\s?", "", text)
        return re.sub(r"\s+", " ", text).replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")

    def walk(element):
        pieces.append(esc(element.text))
        for child in element:
            if not isinstance(child.tag, str):
                pieces.append(esc(child.tail))
                continue
            tag = child.tag.lower()
            if tag == "br":
                pieces.append("<br/>")
            elif tag in {"input", "button", "script", "style", "img", "audio"} or "feedback" in (child.get("class") or ""):
                pass
            else:
                wrap = {"strong": "b", "b": "b", "em": "i", "i": "i"}.get(tag)
                if wrap:
                    pieces.append(f"<{wrap}>")
                walk(child)
                if wrap:
                    pieces.append(f"</{wrap}>")
            pieces.append(esc(child.tail))

    walk(node)
    text = "".join(pieces).strip()
    text = re.sub(r"\s*<br/>\s*", "<br/>", text)
    text = re.sub(r"^(<br/>)+|(<br/>)+$", "", text)
    return re.sub(r"<(b|i)>\s*</\1>", "", text)


def boxed(flowable_or_text, style, background=CARD, border=LINE, accent=None, width=CONTENT_W, padding=7):
    content = Paragraph(flowable_or_text, style) if isinstance(flowable_or_text, str) else flowable_or_text
    box = Table([[content]], colWidths=[width], hAlign="LEFT")
    commands = [
        ("BACKGROUND", (0, 0), (-1, -1), background),
        ("ROUNDEDCORNERS", [6, 6, 6, 6]),
        ("LEFTPADDING", (0, 0), (-1, -1), padding + (3 if accent else 0)),
        ("RIGHTPADDING", (0, 0), (-1, -1), padding),
        ("TOPPADDING", (0, 0), (-1, -1), padding - 1),
        ("BOTTOMPADDING", (0, 0), (-1, -1), padding),
    ]
    if border:
        commands.append(("BOX", (0, 0), (-1, -1), 0.5, border))
    if accent:
        commands.append(("LINEBEFORE", (0, 0), (0, -1), 3, accent))
    box.setStyle(TableStyle(commands))
    return box


def card_grid(cells, columns, width=CONTENT_W):
    gap = 3 * mm
    col = (width - gap * (columns - 1)) / columns
    rows = [cells[i:i + columns] for i in range(0, len(cells), columns)]
    data = []
    for row in rows:
        line = []
        for index in range(columns):
            line.append(row[index] if index < len(row) else "")
            if index < columns - 1:
                line.append("")
        data.append(line)
    widths = []
    for index in range(columns):
        widths.append(col)
        if index < columns - 1:
            widths.append(gap)
    grid = Table(data, colWidths=widths, hAlign="LEFT")
    grid.setStyle(TableStyle([
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("LEFTPADDING", (0, 0), (-1, -1), 0),
        ("RIGHTPADDING", (0, 0), (-1, -1), 0),
        ("TOPPADDING", (0, 0), (-1, -1), 0),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 3 * mm),
    ]))
    return grid, col


def styled_table(node, style):
    rows = []
    header_rows = 0
    for row in node.xpath(".//tr"):
        cells = row.xpath("./th|./td")
        if not cells:
            continue
        is_head = all(cell.tag == "th" for cell in cells) and len(rows) == header_rows
        if is_head:
            header_rows += 1
        rows.append([Paragraph(inline(cell), style["g_cell_head" if is_head else "g_cell"]) for cell in cells])
    if not rows:
        return None
    columns = max(len(row) for row in rows)
    rows = [row + [""] * (columns - len(row)) for row in rows]
    table = Table(rows, colWidths=[CONTENT_W / columns] * columns, repeatRows=header_rows, hAlign="LEFT")
    commands = [
        ("GRID", (0, 0), (-1, -1), 0.4, LINE),
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("LEFTPADDING", (0, 0), (-1, -1), 5),
        ("RIGHTPADDING", (0, 0), (-1, -1), 5),
        ("TOPPADDING", (0, 0), (-1, -1), 3.5),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 4),
        ("ROWBACKGROUNDS", (0, header_rows), (-1, -1), [colors.white, CARD]),
    ]
    if header_rows:
        commands.append(("BACKGROUND", (0, 0), (-1, header_rows - 1), colors.HexColor("#f4e3d0")))
    table.setStyle(TableStyle(commands))
    return table


WRONG_MARK = ""  # carattere privato al posto di ❌


def is_mistake(node):
    return "mistake" in (node.get("class") or "").split() or "❌" in node.text_content()


def mistake_markup(node, style):
    no, yes = ("×", "○") if style["ja"] else ("✗", "✓")
    text = inline(node)
    if WRONG_MARK in text:
        # Schede «❌ i casa<br>✓ le case».
        lines = [line.replace(WRONG_MARK, "").replace("✓", "").strip() for line in text.split("<br/>")]
        wrong, rest = lines[0], " ".join(lines[1:])
    else:
        # Schede «<strong>Non: la mio casa</strong>Ma: la mia casa.»
        wrong_node = node.find("strong")
        wrong = inline(wrong_node) if wrong_node is not None else ""
        rest = text
        if wrong and rest.startswith(f"<b>{wrong}</b>"):
            rest = rest[len(f"<b>{wrong}</b>"):].strip()
    return f'<font color="#b53f27">{no} <strike>{wrong}</strike></font><br/><font color="#2f6b4f">{yes} {rest}</font>'


GRID_CLASSES = {"example-grid": 2, "mistake-grid": 2, "rule-grid": 3, "grid": 2}
CARD_CLASSES = {"example", "rule-card", "card", "mistake"}
SKIP_CLASSES = {"breadcrumbs", "lesson-nav", "pdf-downloads", "score-card", "exercise-actions", "conversion-section", "no-print", "feedback", "lesson-meta", "eyebrow"}


def render_grammar_node(node, flow, style, ctx):
    if not isinstance(node.tag, str):
        return
    tag = node.tag.lower()
    classes = set((node.get("class") or "").split())
    if classes & SKIP_CLASSES or tag in {"script", "style", "nav", "button", "input", "audio", "img", "figure"}:
        return
    if tag == "h2":
        text = gstrings(ctx["language"])["exercises"] if ctx.get("exercise_section") else inline(node)
        flow.append(KeepTogether([Paragraph(text, style["g_h2"]), HRFlowable(width="100%", thickness=1.2, color=RED, spaceBefore=1, spaceAfter=5, hAlign="LEFT")]))
    elif tag in {"h3", "h4"}:
        flow.append(Paragraph(inline(node), style["g_h3"]))
    elif tag == "p" and classes & {"mini-note", "italian-box"}:
        flow.extend([Spacer(1, 1.5 * mm), boxed(inline(node), style["g_note"], background=colors.HexColor("#eef4f1"), border=None, accent=colors.HexColor("#3f7f68")), Spacer(1, 3 * mm)])
    elif tag == "p":
        text = inline(node)
        if text:
            flow.append(Paragraph(text, style["g_body"]))
    elif tag in {"ul", "ol"}:
        for index, item in enumerate(node.xpath("./li"), 1):
            bullet = f"{index}." if tag == "ol" else "•"
            flow.append(Paragraph(inline(item), style["g_body"], bulletText=bullet))
    elif tag == "table":
        table = styled_table(node, style)
        if table:
            flow.extend([table, Spacer(1, 4 * mm)])
    elif classes & set(GRID_CLASSES):
        cards = [child for child in node if isinstance(child.tag, str) and set((child.get("class") or "").split()) & CARD_CLASSES]
        if not cards:
            for child in node:
                render_grammar_node(child, flow, style, ctx)
            return
        columns = next(GRID_CLASSES[c] for c in GRID_CLASSES if c in classes)
        longest = max(len(inline(card)) for card in cards)
        if columns == 3 and longest > 90:
            columns = 2
        if columns == 2 and longest > 120:
            columns = 1
        col = (CONTENT_W - 3 * mm * (columns - 1)) / columns
        boxes = []
        for card in cards:
            markup = mistake_markup(card, style) if is_mistake(card) else inline(card)
            boxes.append(boxed(markup, style["g_card"], width=col))
        grid, _ = card_grid(boxes, columns)
        flow.extend([Spacer(1, 1 * mm), grid])
    elif classes & CARD_CLASSES:
        markup = mistake_markup(node, style) if is_mistake(node) else inline(node)
        flow.extend([boxed(markup, style["g_card"]), Spacer(1, 2 * mm)])
    elif "dialogue" in classes:
        lines = [Paragraph(inline(p), style["g_card"]) for p in node.xpath("./p")]
        if lines:
            inner = Table([[line] for line in lines], colWidths=[CONTENT_W - 20])
            inner.setStyle(TableStyle([("LEFTPADDING", (0, 0), (-1, -1), 0), ("RIGHTPADDING", (0, 0), (-1, -1), 0), ("TOPPADDING", (0, 0), (-1, -1), 1.5), ("BOTTOMPADDING", (0, 0), (-1, -1), 1.5)]))
            flow.extend([boxed(inner, style["g_card"]), Spacer(1, 3 * mm)])
    elif "exercise" in classes:
        label = node.find("label")
        text = inline(label) if label is not None else inline(node)
        text = re.sub(r"_{2,}", "<u>" + " " * 16 + "</u>", text)
        if "<u>" not in text:
            text += " <u>" + " " * 22 + "</u>"
        flow.append(Paragraph(text, style["g_ex"]))
        flow.append(Spacer(1, 3.2 * mm))
        number = re.match(r"\s*(\d+)\s*[.)]", label.text_content() if label is not None else "")
        ctx["answers"].append((number.group(1) if number else str(len(ctx["answers"]) + 1), clean(node.get("data-answer"))))
    else:
        for child in node:
            render_grammar_node(child, flow, style, ctx)


def grammar_header(document, style, language, canonical, level):
    intro = document.xpath('//section[contains(@class, "page-intro")]')
    scope = intro[0] if intro else document
    title = clean("".join(scope.xpath(".//h1[1]//text()")))
    lead = scope.xpath('.//p[contains(@class, "lead")]')
    eyebrow = f'{safe_markup(gstrings(language)["kind"])} · {level.upper()} · Italiano con Martin'
    rows = [[Paragraph(eyebrow.upper() if language != "ja" else eyebrow, style["g_eyebrow"])], [Paragraph(safe_markup(title), style["g_title"])]]
    if lead:
        rows.append([Paragraph(inline(lead[0]), style["g_lead"])])
    band = Table(rows, colWidths=[CONTENT_W], hAlign="LEFT")
    band.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, -1), GREEN),
        ("ROUNDEDCORNERS", [10, 10, 10, 10]),
        ("LEFTPADDING", (0, 0), (-1, -1), 14),
        ("RIGHTPADDING", (0, 0), (-1, -1), 14),
        ("TOPPADDING", (0, 0), (-1, -1), 2),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 3),
        ("TOPPADDING", (0, 0), (-1, 0), 13),
        ("BOTTOMPADDING", (0, -1), (-1, -1), 14),
    ]))
    flow = [band]
    if canonical:
        flow.append(Spacer(1, 2 * mm))
        flow.append(Paragraph(f'<link href="{canonical}" color="#b53f27">{safe_markup(unquote(canonical))}</link>', style["small"]))
    flow.append(Spacer(1, 2 * mm))
    return title, flow


def render_grammar(document, page, language, level, style):
    """Restituisce (titolo, flowable) di una lezione di grammatica, senza chiusura."""
    canonical = next(iter(document.xpath('//link[@rel="canonical"]/@href')), "")
    title, flow = grammar_header(document, style, language, canonical, level)
    main = document.xpath("//main")[0]
    # La lezione sulla pronuncia ha audio ed esercizi solo per lo schermo: resta sul percorso generico.
    if main.xpath('.//*[contains(@class, "pron-word")]'):
        for node in content_nodes(main):
            if node.xpath('ancestor-or-self::*[contains(@class, "page-intro")]'):
                continue
            add_node(flow, node, style)
        return title, flow
    ctx = {"language": language, "answers": []}
    articles = main.xpath('.//article[contains(@class, "lesson-box") or contains(@class, "box")] | .//section[contains(@class, "lesson-box")]')
    if not articles:
        for node in content_nodes(main):
            if not node.xpath('ancestor-or-self::*[contains(@class, "page-intro")]'):
                add_node(flow, node, style)
        return title, flow
    for article in articles:
        if article.xpath('ancestor::*[contains(@class, "lesson-box") or contains(@class, "box")][self::article or self::section]'):
            continue
        has_exercises = bool(article.xpath('.//div[contains(concat(" ", normalize-space(@class), " "), " exercise ")]'))
        ctx["exercise_section"] = has_exercises
        if has_exercises:
            ctx["answers"] = []
        for child in article:
            render_grammar_node(child, flow, style, ctx)
            if has_exercises and isinstance(child.tag, str) and child.tag == "h2":
                flow.append(Paragraph(f'<i>{safe_markup(gstrings(language)["howto"])}</i>', style["small"]))
                flow.append(Spacer(1, 3 * mm))
        if has_exercises and ctx["answers"]:
            answers = " · ".join(f"<b>{n}.</b> {safe_markup(a)}" for n, a in ctx["answers"])
            flow.append(Spacer(1, 3 * mm))
            flow.append(KeepTogether([
                Paragraph(f'<b>{safe_markup(gstrings(language)["solutions"])}</b>', style["g_h3"]),
                boxed(answers, style["g_sol"], background=colors.HexColor("#f3f1ee"), border=None),
            ]))
    return title, flow


# --- Il libro: tutta la grammatica in un PDF per lingua (2026-10-29) ----------
# Martin: «così se cercano grammatica italiana pdf gratis la trovano».
# Le lezioni seguono l'ordine dell'indice di grammatica della lingua.


class Marker(Spacer):
    """Segnaposto invisibile: dice al libro dove comincia un livello o una lezione."""

    def __init__(self, text, level, key):
        super().__init__(1, 0.1)
        self.text, self.level, self.key = text, level, key


class BookTemplate(SimpleDocTemplate):
    def afterFlowable(self, flowable):
        if isinstance(flowable, Marker):
            self.canv.bookmarkPage(flowable.key)
            self.canv.addOutlineEntry(flowable.text, flowable.key, flowable.level, closed=flowable.level == 0)
            self.notify("TOCEntry", (flowable.level, flowable.text, self.page, flowable.key))


def grammar_index_lessons(language):
    """Lezioni di grammatica nell'ordine dell'indice di quella lingua: [(livello, file)]."""
    italian_index = SITE / "grammatica" / "index.html"
    if language == "it":
        index = italian_index
    else:
        source = html.fromstring(italian_index.read_text(encoding="utf-8"))
        alternates = {node.get("hreflang"): node.get("href") for node in source.xpath('//link[@rel="alternate"]')}
        href = alternates.get(OPTIONAL_LANGUAGES.get(language, language))
        if not href:
            return []
        index = SITE / unquote(urlparse(href).path.lstrip("/")) / "index.html"
    document = html.fromstring(index.read_text(encoding="utf-8"))
    base = "/" + index.parent.relative_to(SITE).as_posix() + "/"
    last = {}
    for position, href in enumerate(document.xpath("//main//a/@href")):
        path = unquote(urlparse(urljoin(base, href)).path)
        match = re.match(re.escape(base) + r"(a1|a2|b1|b2|c1)/[^/]+\.html$", path)
        if match:
            last[path] = (position, match.group(1))
    lessons = []
    for path, (position, level) in sorted(last.items(), key=lambda item: (LEVELS.index(item[1][1]), item[1][0])):
        file = SITE / path.lstrip("/")
        if file.exists() and 'http-equiv="refresh"' not in file.read_text(encoding="utf-8")[:3000]:
            lessons.append((level, file))
    return lessons


def book_cover(story, style, language, count):
    g = gstrings(language)
    white = ParagraphStyle("CoverW", parent=style["g_title"], fontSize=40, leading=46)
    sub = ParagraphStyle("CoverS", parent=style["g_lead"], fontSize=13, leading=19)
    eyebrow = ParagraphStyle("CoverE", parent=style["g_eyebrow"], fontSize=10, leading=14)
    story.append(Spacer(1, 38 * mm))
    story.append(Paragraph("ITALIANO CON MARTIN", eyebrow))
    story.append(Spacer(1, 5 * mm))
    story.append(Paragraph(safe_markup(g["book_title"]), white))
    story.append(Spacer(1, 2 * mm))
    story.append(Paragraph("A1 · A2 · B1 · B2 · C1", ParagraphStyle("CoverL", parent=sub, fontSize=17, leading=22, textColor=colors.HexColor("#f2c9a8"))))
    story.append(Spacer(1, 8 * mm))
    story.append(Paragraph(safe_markup(g["book_subtitle"]), sub))
    story.append(Spacer(1, 3 * mm))
    story.append(Paragraph(safe_markup(g["lessons"].format(n=count)), sub))
    story.append(Spacer(1, 40 * mm))
    photos = Table([[
        Image(BytesIO(circular_photo("martin-portrait.webp")), width=26 * mm, height=26 * mm, mask="auto"),
        Image(BytesIO(circular_photo("licia-portrait.webp")), width=26 * mm, height=26 * mm, mask="auto"),
        Paragraph('<b>Martin &amp; Licia</b><br/><link href="https://italianoconmartin.com/" color="#f2c9a8">italianoconmartin.com</link>', sub),
    ]], colWidths=[30 * mm, 30 * mm, 100 * mm], hAlign="LEFT")
    photos.setStyle(TableStyle([("VALIGN", (0, 0), (-1, -1), "MIDDLE"), ("LEFTPADDING", (0, 0), (-1, -1), 0)]))
    story.extend([photos, PageBreak()])


def cover_background(canvas, doc):
    canvas.saveState()
    canvas.setFillColor(GREEN)
    canvas.rect(0, 0, A4[0], A4[1], stroke=0, fill=1)
    canvas.setFillColor(RED)
    canvas.rect(0, A4[1] - 12 * mm, A4[0], 12 * mm, stroke=0, fill=1)
    canvas.restoreState()


def build_book(language):
    lessons = grammar_index_lessons(language)
    if not lessons:
        return None
    style = grammar_styles(language)
    g = gstrings(language)
    story = []
    book_cover(story, style, language, len(lessons))
    toc = TableOfContents()
    toc.levelStyles = [
        ParagraphStyle("Toc0", parent=style["g_h3"], fontSize=11.5, leading=15, spaceBefore=8, textColor=RED),
        ParagraphStyle("Toc1", parent=style["g_body"], fontSize=9.6, leading=12.5, leftIndent=8 * mm, spaceAfter=1),
    ]
    toc.dotsMinLevel = 1
    story.extend([Paragraph(safe_markup(g["toc"]), style["g_h2"]), HRFlowable(width="100%", thickness=1.2, color=RED, spaceAfter=4), toc, PageBreak()])
    current = None
    for number, (level, page) in enumerate(lessons):
        document = html.fromstring(page.read_text(encoding="utf-8"))
        title, flow = render_grammar(document, page, language, level, style)
        if level != current:
            current = level
            story.append(Marker(g["level"].format(lv=level.upper()), 0, f"level-{level}"))
        story.append(Marker(title, 1, f"lesson-{number}"))
        story.extend(flow)
        story.append(PageBreak())
    story.pop()
    story.append(closing_block(style, language))
    output = PDF_OUT / language / g["file"]
    output.parent.mkdir(parents=True, exist_ok=True)
    pdf = BookTemplate(
        str(output), pagesize=A4, rightMargin=18 * mm, leftMargin=18 * mm, topMargin=17 * mm, bottomMargin=17 * mm,
        title=f'{g["book_title"]} A1-C1 (PDF) - Italiano con Martin', author="Italiano con Martin", subject=g["book_subtitle"],
    )
    pdf.multiBuild(story, onFirstPage=cover_background, onLaterPages=footer)
    compress_photos(output)
    return output


# Raccolte delle letture per livello (2026-11-22, Martin: «facciamo la raccolta»): tutti i testi
# dell'indice di un livello (letture e favole) in un PDF, per chi cerca «letture italiano a1 pdf».
# python scripts/generate-pdfs.py --readers [--lang xx]; si rifanno anche alla fine del giro completo.
READER_STRINGS = {
    "it": {"title": "Letture in italiano {lv}", "subtitle": "Racconti, favole e articoli di livello {lv}, con parole utili e domande", "texts": "{n} testi", "toc": "Indice", "file": "letture-in-italiano-{lv}.pdf"},
    "en": {"title": "Italian Graded Readers {lv}", "subtitle": "Level {lv} stories, fables and articles in Italian, with useful words and questions", "texts": "{n} texts", "toc": "Contents", "file": "italian-graded-readers-{lv}.pdf"},
    "es": {"title": "Lecturas en italiano {lv}", "subtitle": "Relatos, fábulas y artículos en italiano de nivel {lv}, con palabras útiles y preguntas", "texts": "{n} textos", "toc": "Índice", "file": "lecturas-en-italiano-{lv}.pdf"},
    "pt": {"title": "Leituras em italiano {lv}", "subtitle": "Contos, fábulas e artigos em italiano de nível {lv}, com palavras úteis e perguntas", "texts": "{n} textos", "toc": "Sumário", "file": "leituras-em-italiano-{lv}.pdf"},
    "fr": {"title": "Lectures en italien {lv}", "subtitle": "Récits, fables et articles en italien de niveau {lv}, avec mots utiles et questions", "texts": "{n} textes", "toc": "Sommaire", "file": "lectures-en-italien-{lv}.pdf"},
    "cs": {"title": "Čtení v italštině {lv}", "subtitle": "Příběhy, bajky a články v italštině na úrovni {lv}, s užitečnými slovíčky a otázkami", "texts": "{n} textů", "toc": "Obsah", "file": "cteni-v-italstine-{lv}.pdf"},
    "pl": {"title": "Czytanki po włosku {lv}", "subtitle": "Opowiadania, bajki i artykuły po włosku na poziomie {lv}, z przydatnymi słowami i pytaniami", "texts": "{n} tekstów", "toc": "Spis treści", "file": "czytanki-po-wlosku-{lv}.pdf"},
    "tr": {"title": "İtalyanca okuma metinleri {lv}", "subtitle": "{lv} seviyesinde İtalyanca hikâyeler, masallar ve yazılar; faydalı kelimeler ve sorularla", "texts": "{n} metin", "toc": "İçindekiler", "file": "italyanca-okuma-metinleri-{lv}.pdf"},
    "de": {"title": "Italienische Lesetexte {lv}", "subtitle": "Geschichten, Fabeln und Artikel auf Italienisch, Niveau {lv}, mit nützlichen Wörtern und Fragen", "texts": "{n} Texte", "toc": "Inhalt", "file": "italienische-lesetexte-{lv}.pdf"},
    "ja": {"title": "イタリア語の読み物 {lv}", "subtitle": "{lv}レベルのイタリア語の物語・寓話・記事。役立つ単語と質問つき", "texts": "{n}本", "toc": "目次", "file": "italian-reading-{lv}.pdf"},
}


def reader_index(language, level):
    """Testi dell'indice /letture/<livello>/ di quella lingua: ([(titolo, pagina, id del blocco)], canonical)."""
    italian = SITE / "letture" / level / "index.html"
    if not italian.exists():
        return [], None
    if language == "it":
        index = italian
    else:
        source = html.fromstring(italian.read_text(encoding="utf-8"))
        alternates = {node.get("hreflang"): node.get("href") for node in source.xpath('//link[@rel="alternate"]')}
        href = alternates.get(OPTIONAL_LANGUAGES.get(language, language))
        if not href:
            return [], None
        index = SITE / unquote(urlparse(href).path.lstrip("/")) / "index.html"
    if not index.exists():
        return [], None
    document = html.fromstring(index.read_text(encoding="utf-8"))
    canonical = next(iter(document.xpath('//link[@rel="canonical"]/@href')), "")
    texts, seen = [], set()
    for tile in document.xpath('//main//a[contains(concat(" ", normalize-space(@class), " "), " story-tile ")]'):
        parsed = urlparse(urljoin("https://italianoconmartin.com/", tile.get("href")))
        page = SITE / unquote(parsed.path).lstrip("/")
        block = parsed.fragment or level
        if (page, block) in seen or not page.exists():
            continue
        seen.add((page, block))
        title = clean("".join(tile.xpath(".//h2[1]//text()")))
        texts.append((title, page, block))
    return texts, canonical


@lru_cache(maxsize=512)
def reader_image_bytes(image_path):
    source = PILImage.open(image_path).convert("RGB")
    source = ImageOps.fit(source, (480, 270), method=PILImage.Resampling.LANCZOS)
    output = BytesIO()
    source.save(output, format="JPEG", quality=55, optimize=True, progressive=True)
    return output.getvalue()


def reader_image(document, page):
    candidates = document.xpath('//figure[contains(concat(" ", normalize-space(@class), " "), " story-figure ")]//img[1]/@src')
    if not candidates:
        return None
    parsed = urlparse(candidates[0])
    image_path = SITE / "assets" / Path(parsed.path).name if parsed.scheme else (page.parent / unquote(parsed.path)).resolve()
    if not image_path.exists():
        return None
    image = Image(BytesIO(reader_image_bytes(str(image_path))), width=120 * mm, height=67.5 * mm)
    image.hAlign = "LEFT"
    return image


def reader_cover(story, style, language, level, count, canonical):
    r = READER_STRINGS.get(language, READER_STRINGS["en"])
    white = ParagraphStyle("RCoverW", parent=style["g_title"], fontSize=36, leading=42)
    sub = ParagraphStyle("RCoverS", parent=style["g_lead"], fontSize=13, leading=19)
    eyebrow = ParagraphStyle("RCoverE", parent=style["g_eyebrow"], fontSize=10, leading=14)
    story.append(Spacer(1, 38 * mm))
    story.append(Paragraph("ITALIANO CON MARTIN", eyebrow))
    story.append(Spacer(1, 5 * mm))
    story.append(Paragraph(safe_markup(r["title"].format(lv=level.upper())), white))
    story.append(Spacer(1, 8 * mm))
    story.append(Paragraph(safe_markup(r["subtitle"].format(lv=level.upper())), sub))
    story.append(Spacer(1, 3 * mm))
    story.append(Paragraph(safe_markup(r["texts"].format(n=count)), sub))
    if canonical:
        story.append(Spacer(1, 3 * mm))
        story.append(Paragraph(f'<link href="{canonical}" color="#f2c9a8">{safe_markup(canonical.replace("https://", ""))}</link>', sub))
    story.append(Spacer(1, 34 * mm))
    photos = Table([[
        Image(BytesIO(circular_photo("martin-portrait.webp")), width=26 * mm, height=26 * mm, mask="auto"),
        Image(BytesIO(circular_photo("licia-portrait.webp")), width=26 * mm, height=26 * mm, mask="auto"),
        Paragraph('<b>Martin &amp; Licia</b><br/><link href="https://italianoconmartin.com/" color="#f2c9a8">italianoconmartin.com</link>', sub),
    ]], colWidths=[30 * mm, 30 * mm, 100 * mm], hAlign="LEFT")
    photos.setStyle(TableStyle([("VALIGN", (0, 0), (-1, -1), "MIDDLE"), ("LEFTPADDING", (0, 0), (-1, -1), 0)]))
    story.extend([photos, PageBreak()])


def build_reader(language, level):
    texts, canonical = reader_index(language, level)
    if not texts:
        return None
    r = READER_STRINGS.get(language, READER_STRINGS["en"])
    style = grammar_styles(language)
    story = []
    reader_cover(story, style, language, level, len(texts), canonical)
    toc = TableOfContents()
    toc.levelStyles = [ParagraphStyle("RToc0", parent=style["body"], fontSize=9.8, leading=13, spaceAfter=1.5)]
    story.extend([Paragraph(safe_markup(r["toc"]), style["g_h2"]), HRFlowable(width="100%", thickness=1.2, color=RED, spaceAfter=4), toc, PageBreak()])
    for number, (title, page, block) in enumerate(texts):
        document = html.fromstring(page.read_text(encoding="utf-8"))
        articles = document.xpath(f'//article[@id="{block}"]')
        if not articles:
            raise SystemExit(f"--readers: {page} non ha il blocco #{block}")
        page_title = clean("".join(document.xpath("//h1[1]//text()"))) or title
        story.append(Marker(page_title, 0, f"text-{number}"))
        story.append(Paragraph(safe_markup(page_title), style["g_h2"]))
        image = reader_image(document, page)
        if image:
            story.extend([Spacer(1, 1 * mm), image, Spacer(1, 3 * mm)])
        render_article(story, articles[0], style, language)
        story.append(PageBreak())
    story.pop()
    story.append(closing_block(style, language))
    output = PDF_OUT / language / r["file"].format(lv=level)
    output.parent.mkdir(parents=True, exist_ok=True)
    pdf = BookTemplate(
        str(output), pagesize=A4, rightMargin=18 * mm, leftMargin=18 * mm, topMargin=17 * mm, bottomMargin=17 * mm,
        title=f'{r["title"].format(lv=level.upper())} (PDF) - Italiano con Martin', author="Italiano con Martin",
        subject=r["subtitle"].format(lv=level.upper()),
    )
    pdf.multiBuild(story, onFirstPage=cover_background, onLaterPages=footer)
    compress_photos(output)
    return output


def build_readers():
    # Le immagini JPEG senza la codifica ASCII85 di ReportLab (+25 % di peso, inutile nei PDF moderni).
    from reportlab import rl_config
    rl_config.useA85 = 0
    for language in [*LANGUAGES, *OPTIONAL_LANGUAGES]:
        if LANG_ONLY and language not in LANG_ONLY:
            continue
        for level in LEVELS:
            output = build_reader(language, level)
            if output:
                print(f"Raccolta di letture: {output.relative_to(ROOT) if output.is_relative_to(ROOT) else output} ({output.stat().st_size // 1000} KB)")


def build_pdf(page, language, level, output):
    document = html.fromstring(page.read_text(encoding="utf-8"))
    style = styles_for(language)
    title = clean("".join(document.xpath("//h1[1]//text()"))) or page.stem
    canonical = next(iter(document.xpath('//link[@rel="canonical"]/@href')), "")
    is_reading = any(part in {"letture", "favole", "readings", "stories", "lecturas", "cuentos", "lectures", "histoires", "cteni", "pribehy", "czytanki", "historie", "okumalar", "hikayeler", "lesetexte", "geschichten", "dokkai", "monogatari", "leituras"} for part in page.parts)
    story = []
    if is_reading:
        present = [lv for lv in LEVELS if document.xpath(f'//article[@id="{lv}"]')]
        cover_block(story, style, language, title, level, canonical, editorial_image(document, page), present)
        # Un livello per pagina; la nota finale segue l'ultimo livello.
        levels = document.xpath(f'//article[@id="{level}"]') if level != "all-levels" else document.xpath('//article[contains(concat(" ", normalize-space(@class), " "), " story-card ") and @id]')
        note = document.xpath('//article[contains(concat(" ", normalize-space(@class), " "), " story-card ") and not(@id)]')
        for index, article in enumerate(levels):
            if index:
                story.append(PageBreak())
            render_article(story, article, style, language)
        for article in note:
            story.append(Spacer(1, 6 * mm))
            render_article(story, article, style, language, minor=True)
    else:
        style = grammar_styles(language)
        title, flow = render_grammar(document, page, language, level, style)
        story.extend(flow)
    story.append(closing_block(style, language))
    output.parent.mkdir(parents=True, exist_ok=True)
    pdf = SimpleDocTemplate(
        str(output), pagesize=A4, rightMargin=18 * mm, leftMargin=18 * mm, topMargin=17 * mm, bottomMargin=17 * mm,
        title=title, author="Italiano con Martin", subject=strings(language)["kind"],
    )
    pdf.build(story, onFirstPage=footer, onLaterPages=footer)
    compress_photos(output)


def localized_pages():
    italian_resources = [page for category in ["letture", "favole", "grammatica"] for page in (SITE / category).rglob("*.html") if page.name != "index.html"]
    if ONLY:
        italian_resources = [page for page in italian_resources if page.stem in ONLY]
        if not italian_resources:
            raise SystemExit(f"--only: nessuna risorsa italiana con nome {ONLY} in {SITE}")
    for italian in italian_resources:
        text = italian.read_text(encoding="utf-8")
        if 'http-equiv="refresh"' in text:
            continue
        source = html.fromstring(text)
        alternates = {node.get("hreflang"): node.get("href") for node in source.xpath('//link[@rel="alternate"]')}
        category = italian.relative_to(SITE).parts[0]
        optional = [code for code, hreflang in OPTIONAL_LANGUAGES.items() if hreflang in alternates]
        for language in [*LANGUAGES, *optional]:
            if LANG_ONLY and language not in LANG_ONLY:
                continue
            if language == "it":
                page = italian
            else:
                # Le pagine di reindirizzamento (vecchi URL) non hanno le alternate: niente PDF.
                if OPTIONAL_LANGUAGES.get(language, language) not in alternates:
                    continue
                target = unquote(urlparse(alternates[OPTIONAL_LANGUAGES.get(language, language)]).path.lstrip("/"))
                page = SITE / target
            # Dal 2026-09-29 una lettura può avere solo alcuni livelli: si stampano quelli presenti.
            present = [lv for lv in LEVELS if source.xpath(f'//article[@id="{lv}"]')]
            levels = [italian.relative_to(SITE).parts[1]] if category == "grammatica" else ["all-levels", *present]
            for level in levels:
                yield page, language, level


# --- Schede di vocabolario (2026-12-29) ---------------------------------------
# Martin: «per certe pagine del vocabolario non c'è il link al PDF»: non l'aveva nessuna.
# python scripts/generate-pdfs.py --vocabulary [--only cucina] [--lang xx]
# File in public/pdf/<lingua>/<cartella del vocabolario>/<scheda>.pdf: la sottocartella serve
# al deploy, che li toglie dalla copia di riserva su GitHub Pages (limite di 1 GB).
# I pulsanti nelle pagine li mette scripts/add-vocabulary-pdfs.mjs.
VOCABULARY_DIRS = {
    "it": "vocabolario", "en": "en/vocabulary", "es": "es/vocabulario", "pt": "pt/vocabulario", "fr": "fr/vocabulaire",
    "cs": "cs/slovni-zasoba", "pl": "pl/slownictwo", "tr": "tr/kelime-bilgisi", "de": "de/wortschatz", "ja": "ja/goi",
}
VOCABULARY_STRINGS = {
    "it": {"kind": "Vocabolario italiano con immagini", "words": "{n} parole", "write": "Scrivi la parola italiana sotto ogni immagine.", "match": "Scegli dal riquadro la parola giusta e scrivila sulla riga. A volte ne va bene più di una.", "translate": "Traduci in italiano.", "end": "Le soluzioni sono in fondo."},
    "en": {"kind": "Italian vocabulary with pictures", "words": "{n} words", "write": "Write the Italian word under each picture.", "match": "Choose the right word from the box and write it on the line. Sometimes more than one is correct.", "translate": "Translate into Italian.", "end": "The answers are at the end."},
    "es": {"kind": "Vocabulario italiano con imágenes", "words": "{n} palabras", "write": "Escribe la palabra italiana debajo de cada imagen.", "match": "Elige en el recuadro la palabra correcta y escríbela en la línea. A veces hay más de una posible.", "translate": "Traduce al italiano.", "end": "Las soluciones están al final."},
    "pt": {"kind": "Vocabulário italiano com imagens", "words": "{n} palavras", "write": "Escreva a palavra italiana embaixo de cada imagem.", "match": "Escolha no quadro a palavra certa e escreva-a na linha. Às vezes há mais de uma possível.", "translate": "Traduza para o italiano.", "end": "As respostas estão no final."},
    "fr": {"kind": "Vocabulaire italien en images", "words": "{n} mots", "write": "Écrivez le mot italien sous chaque image.", "match": "Choisissez le bon mot dans l’encadré et écrivez-le sur la ligne. Parfois, plusieurs réponses sont possibles.", "translate": "Traduisez en italien.", "end": "Les solutions sont à la fin."},
    "cs": {"kind": "Italská slovní zásoba s obrázky", "words": "Počet slov: {n}", "write": "Pod každý obrázek napište italské slovo.", "match": "Vyberte z rámečku správné slovo a napište ho na řádek. Někdy je správných odpovědí víc.", "translate": "Přeložte do italštiny.", "end": "Řešení najdete na konci."},
    "pl": {"kind": "Włoskie słownictwo z obrazkami", "words": "Liczba słów: {n}", "write": "Pod każdym obrazkiem napisz włoskie słowo.", "match": "Wybierz z ramki właściwe słowo i wpisz je na linii. Czasem pasuje więcej niż jedno.", "translate": "Przetłumacz na włoski.", "end": "Odpowiedzi są na końcu."},
    "tr": {"kind": "Resimli İtalyanca kelimeler", "words": "{n} kelime", "write": "Her resmin altına İtalyanca kelimeyi yazın.", "match": "Kutudan doğru kelimeyi seçip satıra yazın. Bazen birden fazla doğru cevap olabilir.", "translate": "İtalyancaya çevirin.", "end": "Cevaplar sondadır."},
    "de": {"kind": "Italienischer Wortschatz mit Bildern", "words": "{n} Wörter", "write": "Schreib das italienische Wort unter jedes Bild.", "match": "Wähle das richtige Wort aus dem Kasten und schreib es auf die Linie. Manchmal passen mehrere.", "translate": "Übersetze ins Italienische.", "end": "Die Lösungen stehen am Ende."},
    "ja": {"kind": "絵で学ぶイタリア語の語彙", "words": "{n}語", "write": "それぞれの絵の下にイタリア語の単語を書きましょう。", "match": "枠の中から合う単語を選んで線の上に書きましょう。答えが複数あることもあります。", "translate": "イタリア語に訳しましょう。", "end": "解答は最後にあります。"},
}


@lru_cache(maxsize=4000)
def word_image_bytes(image_path, pixels=240, quality=62):
    # 240 px bastano per 27 mm su carta; fondo bianco al posto della trasparenza.
    source = PILImage.open(image_path).convert("RGBA")
    flat = PILImage.new("RGB", source.size, "white")
    flat.paste(source, mask=source.getchannel("A"))
    flat.thumbnail((pixels, pixels), PILImage.Resampling.LANCZOS)
    output = BytesIO()
    flat.save(output, format="JPEG", quality=quality, optimize=True, progressive=True)
    return output.getvalue(), flat.size


def word_image(node, page, side, **compression):
    parsed = urlparse(node.get("src"))
    path = unquote(parsed.path)
    file = SITE / path.lstrip("/") if path.startswith("/") else (page.parent / path).resolve()
    data, (width, height) = word_image_bytes(str(file), **compression)
    scale = side / max(width, height)
    return Image(BytesIO(data), width=width * scale, height=height * scale)


def vocabulary_hero(document, page):
    found = document.xpath('//img[contains(@class, "vocabulary-hero")]')
    if not found:
        return None
    path = unquote(urlparse(found[0].get("src")).path)
    file = SITE / path.lstrip("/") if path.startswith("/") else (page.parent / path).resolve()
    source = ImageOps.fit(PILImage.open(file).convert("RGB"), (900, 380), method=PILImage.Resampling.LANCZOS)
    output = BytesIO()
    source.save(output, format="JPEG", quality=62, optimize=True, progressive=True)
    return Image(BytesIO(output.getvalue()), width=CONTENT_W, height=CONTENT_W * 380 / 900, hAlign="LEFT")


def write_line(width):
    line = Table([[""]], colWidths=[width], rowHeights=[8 * mm], hAlign="LEFT")
    line.setStyle(TableStyle([("LINEBELOW", (0, 0), (-1, -1), 0.7, colors.HexColor("#b9a591"))]))
    return line


def tight(rows, widths, extra=()):
    table = Table(rows, colWidths=widths, hAlign="LEFT")
    table.setStyle(TableStyle([
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("LEFTPADDING", (0, 0), (-1, -1), 0), ("RIGHTPADDING", (0, 0), (-1, -1), 0),
        ("TOPPADDING", (0, 0), (-1, -1), 0), ("BOTTOMPADDING", (0, 0), (-1, -1), 0), *extra,
    ]))
    return table


def word_card(card, page, style, width):
    # Nel libro (tutte le parole insieme) le foto sono più piccole e leggere.
    side, compression = (21 * mm, {"pixels": 176, "quality": 52}) if style.get("v_book") else (27 * mm, {})
    text = [Paragraph(inline(card.xpath(".//h2")[0]), style["v_word"])]
    for note in card.xpath('.//p[contains(@class, "word-translation") or contains(@class, "false-friend-warning")]'):
        text.append(Paragraph(inline(note), style["v_meaning"]))
    text.extend(Paragraph("– " + inline(item), style["v_example"]) for item in card.xpath('.//*[contains(@class, "word-examples")]//li'))
    inner = tight([[word_image(card.xpath(".//img")[0], page, side, **compression), text]], [side + 3 * mm, width - side - 3 * mm - 10])
    box = Table([[inner]], colWidths=[width])
    box.setStyle(TableStyle([
        ("BOX", (0, 0), (-1, -1), 0.5, LINE), ("ROUNDEDCORNERS", [6, 6, 6, 6]),
        ("LEFTPADDING", (0, 0), (-1, -1), 5), ("RIGHTPADDING", (0, 0), (-1, -1), 5),
        ("TOPPADDING", (0, 0), (-1, -1), 5), ("BOTTOMPADDING", (0, 0), (-1, -1), 5),
    ]))
    return box


def section_title(text, style, note=None):
    flow = [Paragraph(text, style["g_h2"]), HRFlowable(width="100%", thickness=1.2, color=RED, spaceAfter=4)]
    if note:
        flow.append(Paragraph(safe_markup(note), style["v_howto"]))
    return flow


def photo_exercises(items, page, columns=4):
    """Griglia foto + riga per scrivere: [(numero, nodo img)]."""
    gap = 3 * mm
    col = (CONTENT_W - gap * (columns - 1)) / columns
    cells = []
    for number, image, style in items:
        cells.append(tight([[Paragraph(f"<b>{number}</b>", style["g_cell"]), word_image(image, page, 27 * mm)], ["", write_line(col - 8 * mm)]], [6 * mm, col - 6 * mm]))
    return card_grid(cells, columns)[0]


def render_vocabulary(document, page, language, style):
    """Restituisce (titolo, flowable) di una scheda di vocabolario, senza chiusura."""
    v = VOCABULARY_STRINGS[language]
    canonical = next(iter(document.xpath('//link[@rel="canonical"]/@href')), "")
    main = document.xpath("//main")[0]
    intro = main.xpath('.//section[contains(@class, "page-intro")]')[0]
    title = clean("".join(intro.xpath(".//h1//text()")))
    cards = main.xpath('.//article[contains(concat(" ", @class, " "), " word-card ")]')
    level = re.search(r"[ABC][12](?:\s*[–～-]\s*[ABC][12])?", clean("".join(intro.xpath('.//p[contains(@class, "eyebrow")]//text()'))))
    eyebrow = " · ".join(filter(None, [v["kind"], level and level.group(0), v["words"].format(n=len(cards)), "Italiano con Martin"]))
    band = Table([[Paragraph(safe_markup(eyebrow), style["g_eyebrow"])], [Paragraph(safe_markup(title), style["g_title"])]], colWidths=[CONTENT_W], hAlign="LEFT")
    band.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, -1), GREEN), ("ROUNDEDCORNERS", [10, 10, 10, 10]),
        ("LEFTPADDING", (0, 0), (-1, -1), 14), ("RIGHTPADDING", (0, 0), (-1, -1), 14),
        ("TOPPADDING", (0, 0), (-1, 0), 12), ("BOTTOMPADDING", (0, -1), (-1, -1), 13),
    ]))
    flow = [band, Spacer(1, 2 * mm)]
    if canonical:
        flow.extend([Paragraph(f'<link href="{canonical}" color="#b53f27">{safe_markup(unquote(canonical))}</link>', style["small"]), Spacer(1, 2 * mm)])
    hero = None if style.get("v_book") else vocabulary_hero(document, page)
    if hero:
        flow.extend([hero, Spacer(1, 4 * mm)])

    # Le parole, due per riga, con i titoli dei gruppi dove ci sono.
    columns, gap = 2, 3 * mm
    width = (CONTENT_W - gap) / columns
    pending, heading = [], []

    def flush():
        nonlocal heading
        grid_rows = [pending[i:i + columns] for i in range(0, len(pending), columns)]
        for row in grid_rows:
            grid = card_grid([word_card(card, page, style, width) for card in row], columns)[0]
            flow.append(KeepTogether([*heading, grid]) if heading else grid)
            heading = []
        flow.extend(heading)
        heading = []
        pending.clear()

    for grid in main.xpath('.//*[contains(concat(" ", @class, " "), " word-grid ")]'):
        for child in grid:
            if not isinstance(child.tag, str):
                continue
            classes = child.get("class") or ""
            if "word-card" in classes:
                pending.append(child)
            elif "word-group-intro" in classes:
                flush()
                flow.append(Paragraph(inline(child), style["g_body"]))
            elif "word-group-title" in classes:
                flush()
                kicker = clean("".join(child.xpath('.//*[contains(@class, "word-group-kicker")]//text()')))
                name = clean(child.text_content())[len(kicker):].strip()
                if kicker:
                    name = f"{kicker}. {name}" if kicker.isdigit() else f"{kicker} · {name}"
                heading = [Paragraph(safe_markup(name), style["g_h3"])]
            else:
                raise SystemExit(f"--vocabulary: {page} ha un blocco sconosciuto in .word-grid: {child.tag}.{classes}")
        flush()
    for note in main.xpath('.//*[contains(@class, "vocabulary-note")]'):
        body = [Paragraph(f"<b>{inline(note.xpath('./strong')[0])}</b>", style["g_note"])]
        body.extend(Paragraph(inline(p), style["g_note"]) for p in note.xpath("./p"))
        flow.extend([Spacer(1, 2 * mm), KeepTogether(boxed(body, style["g_note"], background=CREAM, border=None, accent=RED))])

    if style.get("v_book"):
        return title, flow  # gli esercizi restano nei PDF delle singole schede

    solutions = []

    def heading_of(section):
        return inline(section.xpath('.//*[contains(@class, "practice-heading")]//h2')[0])

    for section in main.xpath("./section"):
        classes = section.get("class") or ""
        if "word-practice-section" in classes:
            tests = section.xpath('.//article[contains(@class, "word-test")]')
            falsi = bool(main.xpath('.//article[contains(@class, "false-friend-card")]'))
            prompts = [inline(test.xpath(".//label")[0]) for test in tests] if falsi else []
            head = section_title(heading_of(section), style, ("" if falsi else v["write"] + " ") + v["end"])
            if falsi:
                rows = [KeepTogether([Paragraph(f"<b>{n}.</b> {prompt}", style["g_ex"]), write_line(90 * mm), Spacer(1, 2 * mm)]) for n, prompt in enumerate(prompts, 1)]
                flow.extend([KeepTogether([*head, rows[0]]), *rows[1:]])
            else:
                items = [(n, test.xpath(".//img")[0], style) for n, test in enumerate(tests, 1)]
                flow.append(KeepTogether([*head, photo_exercises(items[:4], page)]))
                if items[4:]:
                    flow.append(photo_exercises(items[4:], page))
            solutions.append((heading_of(section), [(n, json.loads(test.get("data-answer"))[0]) for n, test in enumerate(tests, 1)]))
        elif "match-section" in classes:
            answers, number = [], 0
            head = section_title(heading_of(section), style, f'{v["match"]} {v["end"]}')
            for group in section.xpath('.//*[contains(concat(" ", @class, " "), " match-set ")]'):
                labels = {}
                for chip in group.xpath('.//button[contains(@class, "match-chip")]'):
                    labels[chip.get("data-animal")] = clean("".join(chip.xpath("./span//text()")))
                photos, lines = [], []
                for row in group.xpath('.//li[contains(@class, "match-row")]'):
                    number += 1
                    good = [labels[key] for key in json.loads(row.get("data-ok")) if key in labels]
                    if not good:
                        raise SystemExit(f"--vocabulary: {page}, abbinamento {number} senza risposta nel riquadro")
                    answers.append((number, ", ".join(good)))
                    image = row.xpath('.//img[contains(@class, "match-photo")]')
                    if image:
                        photos.append((number, image[0], style))
                    else:
                        lines.append(tight([[Paragraph(f"<b>{number}.</b> {inline(row.xpath('.//*[contains(@class, \"match-trait\")]')[0])}", style["g_ex"])], [write_line((CONTENT_W - gap) / 2 - 4 * mm)]], [(CONTENT_W - gap) / 2]))
                bank = boxed(" &nbsp;·&nbsp; ".join(safe_markup(label) for label in labels.values()), style["g_card"])
                first = photo_exercises(photos[:4], page) if photos else card_grid(lines[:2], 2)[0]
                rest = photo_exercises(photos[4:], page) if photos[4:] else card_grid(lines[2:], 2)[0] if lines[2:] else None
                flow.append(KeepTogether([*head, bank, Spacer(1, 3 * mm), first]))
                if rest:
                    flow.append(rest)
                head = []
                flow.append(Spacer(1, 2 * mm))
            solutions.append((heading_of(section), answers))
        elif "translation-free-section" in classes:
            head = section_title(heading_of(section), style, f'{v["translate"]} {v["end"]}')
            answers = []
            for number, item in enumerate(section.xpath('.//article[contains(@class, "translation-exercise")]'), 1):
                prompt = inline(item.xpath('.//p[contains(@class, "translation-prompt")]/strong')[0])
                answers.append((number, clean("".join(item.xpath('.//p[contains(@class, "proposed-solution")]/strong//text()')))))
                flow.append(KeepTogether([*head, Paragraph(f"<b>{number}.</b> {prompt}", style["g_ex"]), write_line(CONTENT_W), Spacer(1, 2.5 * mm)]))
                head = []
            solutions.append((heading_of(section), answers))
        elif "page-intro" not in classes and "compact-top" not in classes and "conversion" not in classes:
            raise SystemExit(f"--vocabulary: {page} ha una sezione sconosciuta: {classes}")
    head = section_title(safe_markup(gstrings(language)["solutions"]), style)
    for name, answers in solutions:
        text = " · ".join(f"<b>{n}.</b> {safe_markup(answer)}" for n, answer in answers)
        flow.append(KeepTogether([*head, Paragraph(name, style["g_h3"])]))
        flow.append(Paragraph(text, style["g_sol"]))
        head = []
    return title, flow


def vocabulary_styles(language):
    style = grammar_styles(language)
    body = style["body"]
    style.update({
        "v_word": ParagraphStyle("VWord", parent=body, fontName=style["g_h2"].fontName, fontSize=11, leading=13.5, textColor=RED, spaceAfter=2),
        "v_meaning": ParagraphStyle("VMeaning", parent=body, fontSize=8, leading=10.4, textColor=GREEN, spaceAfter=2.5),
        "v_example": ParagraphStyle("VExample", parent=body, fontSize=8, leading=10.6, spaceAfter=1.2, leftIndent=7, firstLineIndent=-7),
        "v_howto": ParagraphStyle("VHowto", parent=style["small"], fontSize=8.6, leading=12, spaceAfter=7),
    })
    return style


# Il libro del vocabolario (2026-12-29): tutte le schede dell'indice in un PDF, senza esercizi.
# python scripts/generate-pdfs.py --vocabulary-book [--lang xx]
VOCABULARY_BOOK = {
    "it": {"title": "Vocabolario italiano illustrato", "subtitle": "Oltre {w} parole e verbi in {n} temi, ognuno con una foto e frasi d’esempio", "file": "vocabolario-italiano-illustrato.pdf"},
    "en": {"title": "Italian Vocabulary with Pictures", "subtitle": "Over {w} words and verbs in {n} topics, each with a picture and example sentences", "file": "italian-vocabulary-with-pictures.pdf"},
    "es": {"title": "Vocabulario italiano con imágenes", "subtitle": "Más de {w} palabras y verbos en {n} temas, cada uno con una imagen y frases de ejemplo", "file": "vocabulario-italiano-con-imagenes.pdf"},
    "pt": {"title": "Vocabulário italiano com imagens", "subtitle": "Mais de {w} palavras e verbos em {n} temas, cada um com uma imagem e frases de exemplo", "file": "vocabulario-italiano-com-imagens.pdf"},
    "fr": {"title": "Vocabulaire italien en images", "subtitle": "Plus de {w} mots et verbes en {n} thèmes, chacun avec une image et des phrases d’exemple", "file": "vocabulaire-italien-en-images.pdf"},
    "cs": {"title": "Italská slovní zásoba s obrázky", "subtitle": "Přes {w} slov a sloves, každé s obrázkem a příkladovými větami. Počet témat: {n}", "file": "italska-slovni-zasoba-s-obrazky.pdf"},
    "pl": {"title": "Włoskie słownictwo z obrazkami", "subtitle": "Ponad {w} słów i czasowników, każde ze zdjęciem i przykładowymi zdaniami. Liczba tematów: {n}", "file": "wloskie-slownictwo-z-obrazkami.pdf"},
    "tr": {"title": "Resimli İtalyanca Kelimeler", "subtitle": "{n} konuda {w} üzerinde kelime ve fiil; her biri resim ve örnek cümlelerle", "file": "resimli-italyanca-kelimeler.pdf"},
    "de": {"title": "Italienischer Wortschatz mit Bildern", "subtitle": "Über {w} Wörter und Verben in {n} Themen, jeweils mit Bild und Beispielsätzen", "file": "italienischer-wortschatz-mit-bildern.pdf"},
    "ja": {"title": "絵で学ぶイタリア語の語彙", "subtitle": "{n}のテーマ、{w}以上の単語と動詞を写真と例文つきで収録", "file": "italian-vocabulary-with-pictures.pdf"},
}


def build_vocabulary_book(language):
    folder = SITE / VOCABULARY_DIRS[language]
    index = html.fromstring((folder / "index.html").read_text(encoding="utf-8"))
    pages = []
    for href in index.xpath('//main//a[contains(@class, "vocabulary-category")]/@href'):
        path = unquote(urlparse(urljoin("/" + VOCABULARY_DIRS[language] + "/", href)).path)
        file = SITE / path.lstrip("/")
        if file not in pages:
            pages.append(file)
    style = vocabulary_styles(language)
    style["v_book"] = True
    b, g = VOCABULARY_BOOK[language], gstrings(language)
    lessons, count = [], 0
    for number, page in enumerate(pages):
        document = html.fromstring(page.read_text(encoding="utf-8"))
        cards = len(document.xpath('//main//article[contains(concat(" ", @class, " "), " word-card ")]'))
        if not cards:
            raise SystemExit(f"--vocabulary-book: {page} è nell'indice ma non ha parole")
        count += cards
        title, flow = render_vocabulary(document, page, language, style)
        lessons.append((title, flow))
    thousands = {"en": ",", "ja": ",", "fr": "\u202f", "cs": "\u00a0", "pl": "\u00a0"}.get(language, ".")
    words = f"{count // 100 * 100:,}".replace(",", thousands)
    subtitle = b["subtitle"].format(w=words.replace("\u202f", "\u00a0"), n=len(lessons))
    sub = ParagraphStyle("VCoverS", parent=style["g_lead"], fontSize=13, leading=19)
    story = [
        Spacer(1, 38 * mm), Paragraph("ITALIANO CON MARTIN", ParagraphStyle("VCoverE", parent=style["g_eyebrow"], fontSize=10, leading=14)), Spacer(1, 5 * mm),
        Paragraph(safe_markup(b["title"]), ParagraphStyle("VCoverW", parent=style["g_title"], fontSize=36, leading=43)), Spacer(1, 8 * mm),
        Paragraph(safe_markup(subtitle), sub), Spacer(1, 45 * mm),
    ]
    photos = Table([[
        Image(BytesIO(circular_photo("martin-portrait.webp")), width=26 * mm, height=26 * mm, mask="auto"),
        Image(BytesIO(circular_photo("licia-portrait.webp")), width=26 * mm, height=26 * mm, mask="auto"),
        Paragraph('<b>Martin &amp; Licia</b><br/><link href="https://italianoconmartin.com/" color="#f2c9a8">italianoconmartin.com</link>', sub),
    ]], colWidths=[30 * mm, 30 * mm, 100 * mm], hAlign="LEFT")
    photos.setStyle(TableStyle([("VALIGN", (0, 0), (-1, -1), "MIDDLE"), ("LEFTPADDING", (0, 0), (-1, -1), 0)]))
    toc = TableOfContents()
    toc.levelStyles = [ParagraphStyle("VToc0", parent=style["body"], fontSize=9.6, leading=12.6, spaceAfter=1)]
    toc.dotsMinLevel = 0
    story.extend([photos, PageBreak(), Paragraph(safe_markup(g["toc"]), style["g_h2"]), HRFlowable(width="100%", thickness=1.2, color=RED, spaceAfter=4), toc, PageBreak()])
    for number, (title, flow) in enumerate(lessons):
        story.extend([Marker(title, 0, f"topic-{number}"), *flow, PageBreak()])
    story.pop()
    story.append(closing_block(style, language))
    output = PDF_OUT / language / folder.name / b["file"]
    output.parent.mkdir(parents=True, exist_ok=True)
    pdf = BookTemplate(
        str(output), pagesize=A4, rightMargin=18 * mm, leftMargin=18 * mm, topMargin=17 * mm, bottomMargin=17 * mm,
        title=f'{b["title"]} (PDF) - Italiano con Martin', author="Italiano con Martin", subject=subtitle,
    )
    pdf.multiBuild(story, onFirstPage=cover_background, onLaterPages=footer)
    compress_photos(output)
    print(f"Libro del vocabolario {language}: {count} parole, {len(lessons)} temi, {pdf.page} pagine, {output.stat().st_size / 1e6:.1f} MB", flush=True)


def build_vocabulary_books():
    from reportlab import rl_config
    rl_config.useA85 = 0
    for language in VOCABULARY_DIRS:
        if not LANG_ONLY or language in LANG_ONLY:
            build_vocabulary_book(language)


def build_vocabulary():
    from reportlab import rl_config
    rl_config.useA85 = 0
    done = 0
    for language, folder in VOCABULARY_DIRS.items():
        if LANG_ONLY and language not in LANG_ONLY:
            continue
        style = vocabulary_styles(language)
        for page in sorted((SITE / folder).glob("*.html")):
            text = page.read_text(encoding="utf-8")
            if "word-grid" not in text or 'http-equiv="refresh"' in text[:3000]:
                continue
            document = html.fromstring(text)
            if ONLY:
                source = document.xpath('//link[@rel="alternate" and @hreflang="it"]/@href')
                italian = Path(unquote(urlparse(source[0]).path)).stem if source else page.stem
                if italian not in ONLY and page.stem not in ONLY:
                    continue
            title, flow = render_vocabulary(document, page, language, style)
            flow.append(closing_block(style, language))
            output = PDF_OUT / language / Path(folder).name / f"{page.stem}.pdf"
            output.parent.mkdir(parents=True, exist_ok=True)
            pdf = SimpleDocTemplate(
                str(output), pagesize=A4, rightMargin=18 * mm, leftMargin=18 * mm, topMargin=17 * mm, bottomMargin=17 * mm,
                title=f'{title} - {VOCABULARY_STRINGS[language]["kind"]} (PDF)', author="Italiano con Martin", subject=VOCABULARY_STRINGS[language]["kind"],
            )
            pdf.build(flow, onFirstPage=footer, onLaterPages=footer)
            compress_photos(output)
            done += 1
        print(f"Vocabolario {language}: {done} PDF finora", flush=True)
    if not done:
        raise SystemExit("--vocabulary: nessuna scheda trovata")


if "--vocabulary-book" in sys.argv:
    build_vocabulary_books()
    raise SystemExit(0)

if "--vocabulary" in sys.argv:
    build_vocabulary()
    raise SystemExit(0)

BOOK_ONLY = "--book" in sys.argv
if BOOK_ONLY or not ONLY:
    # Il libro di grammatica: con --book solo lui, senza --only anche alla fine del giro completo.
    def build_books():
        for language in [*LANGUAGES, *OPTIONAL_LANGUAGES]:
            if LANG_ONLY and language not in LANG_ONLY:
                continue
            output = build_book(language)
            if output:
                print(f"Libro di grammatica: {output.relative_to(ROOT) if output.is_relative_to(ROOT) else output}")
    if BOOK_ONLY:
        build_books()
        raise SystemExit(0)

if "--readers" in sys.argv:
    build_readers()
    raise SystemExit(0)

jobs = list(localized_pages())
for index, (page, language, level) in enumerate(jobs, 1):
    output = PDF_OUT / language / f"{page.stem}-{level}.pdf"
    build_pdf(page, language, level, output)
    if index % 100 == 0:
        print(f"Generated {index}/{len(jobs)} PDFs")
print(f"Generated {len(jobs)} PDFs")
if not ONLY:
    build_books()
    build_readers()
    build_vocabulary()
    build_vocabulary_books()
