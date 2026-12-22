#!/usr/bin/env python3
"""TipTop website: page details for Google, and the Arabic pages.

Run after changing any English page or the dictionary in i18n.js:
    python3 _tools/build_pages.py

1. English pages: sets the title, description, share details, canonical link and the
   language links (hreflang) from META below, and the language script at the top of <head>.
2. Arabic pages in ar/: rebuilt from the English pages. Text is translated with the
   dictionary in i18n.js (the one the browser uses for text that scripts add later) plus
   EXTRA below. Links between pages stay inside ar/; images, styles and scripts point one
   folder up. Pages with a hand-written Arabic version (_tools/<page>.ar.html: privacy,
   soft-ice-cream-machine, soft-ice-cream-powder) take their Arabic main text from it.
3. sitemap.xml: every page in both languages.

It prints any English text left untranslated on the Arabic pages.
Needs Python 3 and Node.js (to read the dictionary from i18n.js).
This folder starts with "_" so GitHub Pages does not publish it.
"""
import datetime
import html
import json
import pathlib
import re
import subprocess
import sys

SITE = "https://tiptopegy.com"
ROOT = pathlib.Path(__file__).resolve().parent.parent
PAGES = ["index.html", "offer.html", "flavors.html", "soft-ice-cream-machine.html", "soft-ice-cream-powder.html", "privacy.html"]

# Title and description of every page, in English and Arabic (what Google shows).
META = {
    "index.html": {
        "en": ("Soft Ice Cream Machine Free & Soft Serve Powder in Egypt | TipTop",
               "Get a free soft ice cream machine for your café or restaurant in Egypt, with soft serve powder in vanilla, chocolate and milk, 100% French ingredients."),
        "ar": ("ماكينة سوفت ايس كريم مجانًا وبودرة سوفت | تيب توب",
               "مكنة سوفت ايس كريم مجانًا لمحلك في مصر، وبودر سوفت آيس كريم فانيليا وشيكولاتة بمكونات فرنسية 100%. اطلب مكالمة."),
    },
    "offer.html": {
        "en": ("Soft Serve Machines & Deals: Free on Consignment or to Buy | TipTop",
               "Floor, over counter and one hand soft ice cream machines in Egypt. Take one free on consignment and pay only for the powder you use, or buy your own. Maintenance included."),
        "ar": ("ماكينات سوفت ايس كريم مجانًا بنظام الأمانة أو للشراء | تيب توب",
               "مكنة سوفت آيس كريم أرضية أو كاونتر أو يد واحدة في مصر. استلمها مجانًا بنظام الأمانة وادفع فقط ثمن البودرة، أو اشترِ ماكينتك والصيانة علينا."),
    },
    "flavors.html": {
        "en": ("Soft Serve Flavors: Vanilla, Chocolate & Milk Powder | TipTop",
               "Soft ice cream powder (soft serve mix) in vanilla, chocolate and a milk base, made in Egypt with 100% French ingredients. Water only: 1 pack + 2 liters = 30 scoops."),
        "ar": ("نكهات بودرة السوفت: فانيليا وشوكولاتة وحليب | تيب توب",
               "بودر سوفت ايس كريم فانيلا وشيكولاتة وقاعدة حليب، صناعة مصرية بمكونات فرنسية 100%. تُخلط بالماء فقط: كيس واحد + 2 لتر ماء = 30 حصة."),
    },
    "soft-ice-cream-machine.html": {
        "en": ("Soft Ice Cream Machine in Egypt: Free or to Buy | TipTop",
               "Soft ice cream machines (soft serve machines) for cafés and restaurants in Egypt: floor, over counter and one hand. Get one free on consignment or buy your own, with maintenance."),
        "ar": ("ماكينة سوفت ايس كريم في مصر مجانًا أو للشراء | تيب توب",
               "ماكينة سوفت آيس كريم (مكنة سوفت) للكافيهات والمطاعم في مصر: أرضية وكاونتر ويد واحدة. استلمها مجانًا بنظام الأمانة أو اشترِ ماكينتك، والصيانة علينا."),
    },
    "soft-ice-cream-powder.html": {
        "en": ("Soft Ice Cream Powder & Mix: Vanilla, Chocolate | TipTop",
               "Soft serve powder (soft ice cream mix) in vanilla, chocolate and a milk base, made in Egypt with 100% French ingredients. Water only: 1 pack + 2 liters = 30 scoops."),
        "ar": ("بودرة وخامات سوفت ايس كريم فانيليا وشوكولاتة | تيب توب",
               "بودر سوفت آيس كريم فانيلا وشيكولاتة وقاعدة حليب، صناعة مصرية بمكونات فرنسية 100%. تُخلط بالماء فقط: كيس واحد + 2 لتر ماء = 30 حصة."),
    },
    "privacy.html": {
        "en": ("Privacy | TipTop",
               "What tiptopegy.com measures with Google Analytics, how the call-back form works, and the choices you have."),
        "ar": ("الخصوصية | تيب توب",
               "ما يقيسه موقع tiptopegy.com باستخدام Google Analytics، وكيف يعمل نموذج طلب الاتصال، والخيارات المتاحة لك."),
    },
}

# Text that exists only in the pages (scripts never add it), so it is not in i18n.js.
EXTRA = {
    # the machine dimensions gallery and the blender mixing steps in the articles
    "The three TipTop machines and their dimensions": "ماكينات تيب توب الثلاث ومقاساتها",
    "Measure your counter before you choose. Here are the three soft ice cream machines we supply in Egypt, drawn with their exact width, depth and height in millimetres.": "قِس الكاونتر قبل الاختيار. هذه هي ماكينات السوفت آيس كريم الثلاث التي نوفرها في مصر، مرسومة بالعرض والعمق والارتفاع بالمليمتر.",
    "Stands on the floor. Our highest capacity machine, built to run all day in busy shops and food courts.": "تقف على الأرض. أعلى ماكيناتنا سعة، مصممة للعمل طوال اليوم في المحلات المزدحمة والفود كورت.",
    "Sits on your counter. The same three flavor power, ideal for restaurants, dessert shops and cafés.": "توضع على الكاونتر. نفس قوة الثلاث نكهات، مثالية للمطاعم ومحلات الحلويات والكافيهات.",
    "Only 230 mm wide. Made for tight counters, kiosks and small cafés that serve one flavor.": "بعرض 230 مم فقط. مصممة للكاونترات الضيقة والأكشاك والكافيهات الصغيرة التي تقدم نكهة واحدة.",
    "Dimensions 555 × 760 × 1350 mm": "المقاس 555 × 760 × 1350 مم",
    "Dimensions 555 × 760 × 780 mm": "المقاس 555 × 760 × 780 مم",
    "Dimensions 230 × 650 × 720 mm": "المقاس 230 × 650 × 720 مم",
    "3 flavors: 2 plus a twist": "3 نكهات: نكهتان بالإضافة إلى الخلط بينهما",
    "TipTop floor soft ice cream machine with its dimensions: 555 × 760 × 1350 mm": "ماكينة سوفت آيس كريم أرضية من تيب توب بمقاساتها: 555 × 760 × 1350 مم",
    "TipTop over counter soft ice cream machine with its dimensions: 555 × 760 × 780 mm": "ماكينة سوفت آيس كريم كاونتر من تيب توب بمقاساتها: 555 × 760 × 780 مم",
    "TipTop one hand soft serve machine with its dimensions: 230 × 650 × 720 mm": "ماكينة سوفت آيس كريم ون هاند من تيب توب بمقاساتها: 230 × 650 × 720 مم",
    "How to mix TipTop powder in a blender": "طريقة خلط بودرة تيب توب في الخلاط",
    "One pack (1 kg) of TipTop powder and 2 litres of water make the mix for your machine. A jug blender is the fastest way to get it smooth, and it takes 10 minutes.": "كيس واحد (1 كجم) من بودرة تيب توب مع 2 لتر ماء يكوّنان الخليط الجاهز للماكينة. الخلاط ذو الإبريق هو أسرع طريقة للحصول على قوام ناعم، ويستغرق 10 دقائق.",
    "Measure the water": "قِس الماء",
    "Pour 2 litres of cold drinking water into the blender jar. Water only, no milk: the milk is already in the powder, imported from France.": "اسكب 2 لتر من ماء الشرب البارد في إبريق الخلاط. ماء فقط بدون لبن: اللبن موجود بالفعل داخل البودرة، والمستوردة من فرنسا.",
    "Add the powder and blend": "أضف البودرة واخلط",
    "Add 1 pack (1 kg) of TipTop powder and blend for 10 minutes, until the mix is smooth with no lumps. A jug blender gives the best texture.": "أضف كيسًا واحدًا (1 كجم) من بودرة تيب توب واخلط لمدة 10 دقائق حتى يصبح الخليط ناعمًا بدون تكتلات. الخلاط ذو الإبريق يعطي أفضل قوام.",
    "Rest, then pour into the machine": "اتركه يرتاح ثم اسكبه في الماكينة",
    "Let the mix rest cold for a few minutes, pour it into the machine hopper, and serve once the machine reaches temperature.": "اترك الخليط ليرتاح باردًا بضع دقائق، ثم اسكبه في خزان الماكينة، وقدّمه بمجرد وصول الماكينة لدرجة الحرارة.",
    "A pack of TipTop soft ice cream powder poured into a jug of cold water": "كيس بودرة سوفت آيس كريم من تيب توب يُسكب في إبريق ماء بارد",
    "TipTop soft serve powder mixed with water in a blender": "بودرة سوفت آيس كريم تيب توب مخلوطة مع الماء في الخلاط",
    "A cup of TipTop soft serve made from powder mixed with water": "كوب سوفت آيس كريم تيب توب محضَّر من البودرة المخلوطة بالماء",
    # the machines and flavors story on the home page
    ">All machines": ">كل الماكينات",
    ">Full details": ">كل التفاصيل",
    "Playing. Scroll to go faster": "يعمل تلقائيًا. مرّر للإسراع",
    "Pause": "إيقاف مؤقت",
    "Choose a machine": "اختر الماكينة",
    "Flavors and mixing": "النكهات وطريقة التحضير",
    ">How to mix": ">طريقة التحضير",
    ">All flavors": ">كل النكهات",
    "Pour": "الإضافة",
    "Mix": "الخلط",
    "Pull": "السحب",
    "Serve": "التقديم",
    "Just add water.": "فقط أضف الماء.",
    "1 pack + 2 liters of water. No milk needed.": "كيس واحد + 2 لتر ماء. دون حاجة إلى حليب.",
    "10 minutes.": "10 دقائق.",
    "Mix until smooth. Every ingredient in our powders is imported from France, even the milk.": "اخلط حتى يصبح القوام ناعمًا. جميع مكوناتنا مستوردة من فرنسا، حتى الحليب.",
    "min": "دقيقة",
    "Pull the handle.": "اسحب الذراع.",
    "Fill the machine and pull. We install it at your place and keep it maintained.": "املأ الماكينة واسحب الذراع. نركّبها في مكانك ونتولى صيانتها.",
    "Serve the swirl.": "قدّم السوفت.",
    "scoops of 100 g from 1 pack": "حصة (100 جم) من كيس واحد",
    "Flavor": "النكهة",
    "Steps": "الخطوات",
    "Choose a flavor": "اختر النكهة",
    "A cup of TipTop soft serve with the TipTop logo": "كوب سوفت آيس كريم بشعار تيب توب",
    "A TipTop powder pack pouring into a glass jug of water": "كيس بودرة تيب توب يُسكب في إبريق ماء",
    "The soft serve mix spinning in the jar of a blender": "خليط السوفت آيس كريم داخل الخلاط",
    "A TipTop floor soft serve machine filling a cup": "ماكينة تيب توب الأرضية تملأ كوبًا",
    "A cup of soft serve with the TipTop logo, ready to serve": "كوب سوفت آيس كريم بشعار تيب توب جاهز للتقديم",
    # company profile download (floating button and home section)
    "Company profile": "الملف التعريفي",
    "Company profile 2026": "الملف التعريفي 2026",
    "Our story in 13 pages": "قصة تيب توب في 13 صفحة",
    "Machines, premium powders, deals and the brands we serve. Download it and share it with your team.":
        "تعرّف على ماكيناتنا وبودرة الآيس كريم الفاخرة وعروض الشراكة والعلامات التي تقدّم تيب توب، ثم حمّل الملف وشاركه مع فريقك.",
    "Download the PDF": "حمّل الملف",
    "PDF, about 5 MB": "ملف PDF باللغة الإنجليزية، حوالي 5 ميجابايت",
    "Download the TipTop company profile (PDF)": "حمّل الملف التعريفي لتيب توب (PDF)",
    "TipTop company profile cover": "غلاف الملف التعريفي لتيب توب",
    "TipTop company profile, page by page": "الملف التعريفي لتيب توب صفحة بصفحة",
    "Free soft ice cream machines & premium ingredients": "ماكينات سوفت آيس كريم مجانية وخامات فاخرة",
    "Soft ice cream solutions for your business: machines, premium powders with 100% French ingredients, training and maintenance across Egypt.":
        "سوفت آيس كريم يليق بمشروعك: ماكينات، وبودرة فاخرة بمكونات فرنسية 100%، وتدريب وصيانة في كل مصر.",
    "Soft serve machines: free on consignment or to buy": "ماكينات سوفت آيس كريم مجانًا بنظام الأمانة أو للشراء",
    "Privacy": "الخصوصية",
    # image descriptions (Google Images and screen readers)
    "TipTop floor soft ice cream machine": "ماكينة سوفت ايس كريم أرضية من تيب توب",
    "TipTop over counter soft ice cream machine": "مكنة سوفت ايس كريم كاونتر من تيب توب",
    "TipTop one hand soft serve machine": "ماكينة آيس كريم سوفت يد واحدة من تيب توب",
    "TipTop vanilla soft serve powder, soft ice cream mix": "بودرة سوفت ايس كريم فانيليا من تيب توب",
    "TipTop chocolate soft serve powder, soft ice cream mix": "بودر سوفت آيس كريم شيكولاتة من تيب توب",
    "TipTop milk base soft serve powder": "بودرة سوفت ايس كريم بالحليب من تيب توب",
    "TipTop soft serve at the brands we serve": "سوفت آيس كريم تيب توب لدى العلامات التي نخدمها",
}

OG_ALT = {"en": "TipTop logo", "ar": "شعار تيب توب"}
# pages whose share picture is not the logo
OG_ALT_PAGE = {"soft-ice-cream-machine.html": {"en": "TipTop soft ice cream machines: one hand, floor and over counter",
                                               "ar": "ماكينات سوفت ايس كريم من تيب توب: يد واحدة وأرضية وكاونتر"}}
CAIRO = ('<link rel="preconnect" href="https://fonts.googleapis.com">\n'
         '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n'
         '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&display=swap">\n')

# Runs first on every page. It opens the visitor's language: an old ?lang= link, or the choice they made before
# (only when they arrive from outside the site, so moving between languages never bounces back).
LANG_SCRIPT = ('<script>/*tt-lang*/(function(){try{var h=document.documentElement,me=h.lang==="ar"?"ar":"en",s=location.search,'
               'q=/[?&]lang=(ar|en)\\b/.exec(s),w=null,st=null;'
               'if(q){w=q[1];try{localStorage.setItem("tt-lang",w)}catch(e){}}'
               'else{try{st=localStorage.getItem("tt-lang")}catch(e){}var r=document.referrer,same=false;'
               'try{same=!!r&&new URL(r).host===location.host}catch(e){}if((st==="ar"||st==="en")&&!same)w=st}'
               'var c=s.replace(/([?&])lang=(ar|en)&?/,"$1").replace(/[?&]$/,"");'
               'if(w&&w!==me){var p=location.pathname,f=p.slice(p.lastIndexOf("/")+1);if(f==="index.html")f="";'
               'location.replace((me==="ar"?"/":"/ar/")+f+c+location.hash)}'
               'else if(q&&history.replaceState)history.replaceState(null,"",location.pathname+c+location.hash)}catch(e){}})();</script>')


def url(page, lang):
    name = "" if page == "index.html" else page
    return SITE + ("/ar/" if lang == "ar" else "/") + name


def esc_attr(v):
    return html.escape(v, quote=True)


def esc_text(v):
    return v.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")


def load_dictionary():
    js = r'''const s=require("fs").readFileSync(process.argv[1],"utf8");
const m=s.match(/var AR=(\{[\s\S]*?\n  \});/);if(!m){console.error("dictionary not found in i18n.js");process.exit(1)}
process.stdout.write(JSON.stringify((0,eval)("("+m[1]+")")));'''
    out = subprocess.run(["node", "-e", js, str(ROOT / "i18n.js")], capture_output=True, text=True, check=True).stdout
    d = json.loads(out)
    for k, v in EXTRA.items():
        if k in d and d[k] != v:
            sys.exit(f"EXTRA and i18n.js disagree on {k!r}")
        d[k] = v
    return d


def one(pattern, repl, s, what):
    """Replace exactly one match, or stop with a clear message."""
    s2, n = re.subn(pattern, lambda m: repl, s, count=1, flags=re.S)
    if n != 1:
        sys.exit(f"could not find {what}")
    return s2


def set_head(s, page, lang):
    title, desc = META[page][lang]
    s = one(r"<title>.*?</title>", f"<title>{esc_text(title)}</title>", s, "title")
    s = one(r'<meta name="description" content="[^"]*">', f'<meta name="description" content="{esc_attr(desc)}">', s, "description")
    s = one(r'<meta property="og:title" content="[^"]*">', f'<meta property="og:title" content="{esc_attr(title)}">', s, "og:title")
    s = one(r'<meta property="og:description" content="[^"]*">', f'<meta property="og:description" content="{esc_attr(desc)}">', s, "og:description")
    s = one(r'<meta property="og:url" content="[^"]*">', f'<meta property="og:url" content="{url(page, lang)}">', s, "og:url")
    s = one(r'<meta property="og:image:alt" content="[^"]*">', f'<meta property="og:image:alt" content="{OG_ALT_PAGE.get(page, OG_ALT)[lang]}">', s, "og:image:alt")
    # canonical and language links, right after the description
    s = re.sub(r'<link rel="(?:canonical|alternate)"[^>]*>\n', "", s)
    links = (f'<link rel="canonical" href="{url(page, lang)}">\n'
             f'<link rel="alternate" hreflang="en" href="{url(page, "en")}">\n'
             f'<link rel="alternate" hreflang="ar" href="{url(page, "ar")}">\n'
             f'<link rel="alternate" hreflang="x-default" href="{url(page, "en")}">\n')
    i = s.index('<meta name="description"')
    j = s.index("\n", i) + 1
    s = s[:j] + links + s[j:]
    # share language
    s = re.sub(r'<meta property="og:locale(?::alternate)?" content="[^"]*">\n', "", s)
    loc = ('<meta property="og:locale" content="ar_EG">\n<meta property="og:locale:alternate" content="en_US">\n' if lang == "ar"
           else '<meta property="og:locale" content="en_US">\n<meta property="og:locale:alternate" content="ar_EG">\n')
    i = s.index('<meta property="og:site_name"')
    j = s.index("\n", i) + 1
    s = s[:j] + loc + s[j:]
    # language script first in <head>, before Google Tag Manager
    s = re.sub(r"<script>try\{if\(/\[\?&\]lang=ar\\b/.*?</script>\n", "", s)  # the old one
    s = re.sub(r"<script>/\*tt-lang\*/.*?</script>\n", "", s)
    s = one(r'<meta charset="utf-8">\n', '<meta charset="utf-8">\n' + LANG_SCRIPT + "\n", s, "meta charset")
    return s


# ---------- Arabic pages ----------
VOID = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param", "source", "track", "wbr"}
RAW = {"script", "style"}
TAG = re.compile(r"<!--.*?-->|<![^>]*>|</?([A-Za-z][^\s/>]*)((?:\s+[^\s\"'=<>`/]+(?:\s*=\s*(?:\"[^\"]*\"|'[^']*'|[^\s\"'=<>`]+))?)*)\s*(/?)>", re.S)
ATTR_TR = ("aria-label", "alt", "title", "placeholder", "data-alt")
ATTR_URL = ("href", "src", "poster", "data-zoom")
PAGE_LINK = re.compile(r"^(?:index|offer|flavors|soft-ice-cream-machine|soft-ice-cream-powder|privacy|articles|free-soft-ice-cream-machine|how-to-choose-soft-ice-cream-machine|how-to-prepare-soft-serve-powder|soft-ice-cream-machine-cleaning)\.html(?:[?#].*)?$")


def norm(v):
    return re.sub(r"\s+", " ", v).strip()


def fix_url(v):
    if re.match(r"^(?:[a-zA-Z][a-zA-Z0-9+.-]*:|//|#|/)", v) or PAGE_LINK.match(v) or not v:
        return v
    return "../" + v


def translate(s, d, missing):
    out, pos, stack, in_body = [], 0, [], False

    def text(raw):
        if not in_body or any(no for _, no in stack):
            return raw
        k = norm(html.unescape(raw))
        if not k:
            return raw
        a = d.get(k)
        if a is None:
            if re.search(r"[A-Za-z]{2}", k):
                missing.append(k)
            return raw
        lead = re.match(r"\s*", raw).group(0)
        trail = re.search(r"\s*$", raw).group(0)
        return lead + esc_text(a) + trail

    while True:
        m = TAG.search(s, pos)
        if not m:
            out.append(text(s[pos:]))
            break
        out.append(text(s[pos:m.start()]))
        tag = m.group(0)
        name = (m.group(1) or "").lower()
        if name and not tag.startswith("</"):
            attrs = m.group(2) or ""
            noi18n = "data-noi18n" in attrs
            skip = noi18n or any(no for _, no in stack)

            def attr_sub(am):
                a, q, v = am.group(1), am.group(2), am.group(3)
                if a in ATTR_URL:
                    v2 = esc_attr(fix_url(html.unescape(v)))
                    return f" {a}={q}{v2}{q}"
                if a == "srcset":  # "img/a.webp 200w, img/b.webp 968w"
                    parts = [p.strip().split(" ", 1) for p in html.unescape(v).split(",")]
                    v2 = ", ".join(" ".join([fix_url(p[0])] + p[1:]) for p in parts)
                    return f" {a}={q}{esc_attr(v2)}{q}"
                if a in ATTR_TR and in_body and not skip:
                    k = norm(html.unescape(v))
                    if k in d:
                        return f" {a}={q}{esc_attr(d[k])}{q}"
                    if re.search(r"[A-Za-z]{2}", k) and k not in ("TipTop",):
                        missing.append(f"[{a}] {k}")
                return am.group(0)

            tag = re.sub(r'\s([a-zA-Z:-]+)=(")([^"]*)"', attr_sub, tag)
            if name == "body":
                in_body = True
            if name in RAW:
                end = re.compile(r"</" + name + r"\s*>", re.I).search(s, m.end())
                body = s[m.end():end.start()]
                if name == "script" and " src=" not in attrs:  # paths written inside page scripts
                    body = re.sub(r"([\"'])((?:img|fonts)/)", r"\1../\2", body)
                elif name == "style":
                    body = re.sub(r"url\((['\"]?)(?![a-zA-Z][a-zA-Z0-9+.-]*:|/|#)", r"url(\1../", body)
                out.append(tag + body + s[end.start():end.end()])
                pos = end.end()
                continue
            if name not in VOID and not m.group(3):
                stack.append((name, noi18n))
        elif name:  # end tag
            for i in range(len(stack) - 1, -1, -1):
                if stack[i][0] == name:
                    del stack[i:]
                    break
            if name == "body":
                in_body = False
        out.append(tag)
        pos = m.end()
    return "".join(out)


def arabic(page, en, d, missing):
    s = en
    s = one(r'<html lang="en">', '<html lang="ar" dir="rtl" class="ar">', s, "html lang")
    s = set_head(s, page, "ar")
    i = s.index('<link rel="stylesheet" href="site.css')
    s = s[:i] + CAIRO + s[i:]
    hand = ROOT / "_tools" / (page[:-len(".html")] + ".ar.html")   # pages whose Arabic text is written by hand
    if hand.exists():
        main = hand.read_text(encoding="utf-8").strip()
        s = one(r"<main>.*?</main>", main, s, page + " main")
    return translate(s, d, missing)


def sitemap(today):
    old = (ROOT / "sitemap.xml").read_text(encoding="utf-8") if (ROOT / "sitemap.xml").exists() else ""
    if old.count("<url>") > 2 * len(PAGES):  # more pages than this script builds: keep them all
        for page in PAGES:
            for lang in ("en", "ar"):
                old = re.sub(r"(<loc>" + re.escape(url(page, lang)) + r"</loc>\s*<lastmod>)[^<]*", lambda m: m.group(1) + today, old)
        return old
    rows = []
    for page in PAGES:
        for lang in ("en", "ar"):
            rows.append(f"""  <url>
    <loc>{url(page, lang)}</loc>
    <lastmod>{today}</lastmod>
    <xhtml:link rel="alternate" hreflang="en" href="{url(page, "en")}"/>
    <xhtml:link rel="alternate" hreflang="ar" href="{url(page, "ar")}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="{url(page, "en")}"/>
  </url>""")
    return ('<?xml version="1.0" encoding="UTF-8"?>\n'
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n'
            + "\n".join(rows) + "\n</urlset>\n")


def main():
    today = sys.argv[1] if len(sys.argv) > 1 else datetime.date.today().isoformat()
    d = load_dictionary()
    (ROOT / "ar").mkdir(exist_ok=True)
    for page in PAGES:
        p = ROOT / page
        en = set_head(p.read_text(encoding="utf-8"), page, "en")
        p.write_text(en, encoding="utf-8")
        missing = []
        (ROOT / "ar" / page).write_text(arabic(page, en, d, missing), encoding="utf-8")
        if missing:
            print(f"ar/{page}: {len(missing)} English text(s) not in the dictionary:")
            for k in dict.fromkeys(missing):
                print("   ", k[:110])
    (ROOT / "sitemap.xml").write_text(sitemap(today), encoding="utf-8")
    print("done:", ", ".join(PAGES), "+ ar/ + sitemap.xml")


if __name__ == "__main__":
    main()
