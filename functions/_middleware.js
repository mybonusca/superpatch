
// MyBonus cross-link pills: every HTML page gets one-line localized
// "Free calculators & tools" + "Bonuses & offers" buttons (same language),
// so tool pages link to offers and offer/detail pages link to tools.
const MB_LABELS = {"en": ["Free calculators & tools", "Bonuses & offers", "Free guides & checklists"], "am": ["ነጻ ካልኩሌተሮች", "ቦነሶች እና ቅናሾች", "ነጻ መመሪያዎች"], "ar": ["حاسبات مجانية", "مكافآت وعروض", "أدلة وقوائم مجانية"], "bn": ["ফ্রি ক্যালকুলেটর", "বোনাস ও অফার", "ফ্রি গাইড ও চেকলিস্ট"], "de": ["Kostenlose Rechner", "Boni & Angebote", "Kostenlose Ratgeber"], "el": ["Δωρεάν υπολογιστές", "Μπόνους & προσφορές", "Δωρεάν οδηγοί"], "es": ["Calculadoras gratis", "Bonos y ofertas", "Guías y listas gratis"], "fa": ["ماشین‌حساب رایگان", "پاداش و پیشنهادها", "راهنمای رایگان"], "fr": ["Calculateurs gratuits", "Bonus et offres", "Guides et listes gratuits"], "gu": ["મફત કેલ્ક્યુલેટર", "બોનસ અને ઓફર", "મફત માર્ગદર્શિકા"], "he": ["מחשבונים חינם", "בונוסים והצעות", "מדריכים חינם"], "hi": ["मुफ़्त कैलकुलेटर", "बोनस और ऑफ़र", "मुफ़्त गाइड व चेकलिस्ट"], "id": ["Kalkulator gratis", "Bonus & penawaran", "Panduan & daftar gratis"], "it": ["Calcolatori gratuiti", "Bonus e offerte", "Guide e checklist gratis"], "ja": ["無料計算ツール", "ボーナスと特典", "無料ガイドとチェックリスト"], "ko": ["무료 계산기 도구", "보너스 및 혜택", "무료 가이드·체크리스트"], "ml": ["സൗജന്യ കാൽക്കുലേറ്ററുകൾ", "ബോണസും ഓഫറുകളും", "സൗജന്യ ഗൈഡുകൾ"], "nl": ["Gratis rekenmachines", "Bonussen & aanbiedingen", "Gratis gidsen & checklists"], "pa": ["ਮੁਫ਼ਤ ਕੈਲਕੁਲੇਟਰ", "ਬੋਨਸ ਅਤੇ ਪੇਸ਼ਕਸ਼ਾਂ", "ਮੁਫ਼ਤ ਗਾਈਡਾਂ"], "pl": ["Darmowe kalkulatory", "Bonusy i oferty", "Darmowe poradniki"], "ps": ["وړیا کیلکولیټرونه", "بونسونه او وړاندیزونه", "وړیا لارښودونه"], "pt": ["Calculadoras grátis", "Bónus e ofertas", "Guias e listas grátis"], "ro": ["Calculatoare gratuite", "Bonusuri și oferte", "Ghiduri gratuite"], "ru": ["Бесплатные калькуляторы", "Бонусы и предложения", "Бесплатные гиды"], "so": ["Xisaabiyeyaal bilaash ah", "Gunnooyin iyo dalabyo", "Hagayaal bilaash ah"], "sr": ["Besplatni kalkulatori", "Bonusi i ponude", "Besplatni vodiči"], "hr": ["Besplatni kalkulatori", "Bonusi i ponude", "Besplatni vodiči"], "ta": ["இலவச கால்குலேட்டர்கள்", "போனஸ் மற்றும் சலுகைகள்", "இலவச வழிகாட்டிகள்"], "te": ["ఉచిత కాలిక్యులేటర్లు", "బోనస్‌లు & ఆఫర్‌లు", "ఉచిత గైడ్‌లు"], "th": ["เครื่องคำนวณฟรี", "โบนัสและข้อเสนอ", "คู่มือและเช็กลิสต์ฟรี"], "ti": ["ነጻ ካልኩሌተራት", "ቦነስን ቅናሽን", "ብነጻ መምርሒታት"], "tl": ["Libreng calculator", "Bonus at alok", "Libreng gabay at checklist"], "tr": ["Ücretsiz hesaplayıcılar", "Bonuslar ve teklifler", "Ücretsiz rehberler"], "uk": ["Безкоштовні калькулятори", "Бонуси та пропозиції", "Безкоштовні гіди"], "ur": ["مفت کیلکولیٹرز", "بونس اور پیشکشیں", "مفت گائیڈز"], "vi": ["Máy tính miễn phí", "Thưởng & ưu đãi", "Hướng dẫn & checklist miễn phí"], "zh-hans": ["免费计算器工具", "银行奖金优惠", "免费指南与清单"], "zh-hant": ["免費計算器工具", "銀行獎金優惠", "免費指南與清單"]};
// All 38 languages (31 original + ml/sr/hr/te/so/ps/ti added 2026-12-14).
// The new 7 only have core pages on mybonus.ca, so language menus on every
// site link them to https://mybonus.ca/<lang>/ (or the same core page).
const MB_LANG_NAMES = {"en":"English","am":"አማርኛ","ar":"العربية","bn":"বাংলা","de":"Deutsch","el":"Ελληνικά","es":"Español","fa":"فارسی","fr":"Français","gu":"ગુજરાતી","he":"עברית","hi":"हिन्दी","id":"Bahasa Indonesia","it":"Italiano","ja":"日本語","ko":"한국어","nl":"Nederlands","pa":"ਪੰਜਾਬੀ","pl":"Polski","pt":"Português","ro":"Română","ru":"Русский","ta":"தமிழ்","th":"ไทย","tl":"Tagalog","tr":"Türkçe","uk":"Українська","ur":"اردو","vi":"Tiếng Việt","zh-hans":"简体中文","zh-hant":"繁體中文","ml":"മലയാളം","sr":"Српски","hr":"Hrvatski","te":"తెలుగు","so":"Soomaali","ps":"پښتو","ti":"ትግርኛ"};
const MB_NEW_LANGS = ["ml","sr","hr","te","so","ps","ti"];
// Audit fix 2026-12-14: soft-404, hreflang, language menu, schema, hub count,
// TFSA static table, tools search, official sources, professional cross-links, joinbar.
const MB_AUDIT_LANGS38 = ["en","am","ar","bn","de","el","es","fa","fr","gu","he","hi","id","it","ja","ko","ml","nl","pa","pl","ps","pt","ro","ru","so","sr","hr","ta","te","th","ti","tl","tr","uk","ur","vi","zh-hans","zh-hant"];
const MB_AUDIT_NEW7 = ["ml","sr","hr","te","so","ps","ti"];
const MB_AUDIT_PRO = ["real-estate-ontario","real-estate-bc","real-estate-alberta","real-estate-quebec","llqp-insurance","mortgage-agent-ontario","mortgage-broker-bc","csc-securities","pal-firearms-safety","rpal-restricted-firearms"];
function mbAudit(url, html) {
  const host = url.hostname.replace(/^www\./, "");
  const isMain = host === "mybonus.ca";
  const parts = url.pathname.split("/").filter(Boolean);
  let lang = "en", rest = parts;
  if (MB_AUDIT_LANGS38.includes(parts[0])) { lang = parts[0]; rest = parts.slice(1); }
  const restPath = "/" + (rest.length ? rest.join("/") + "/" : "");
  const langs = isMain ? MB_AUDIT_LANGS38 : MB_AUDIT_LANGS38.filter(c => !MB_AUDIT_NEW7.includes(c));
  const langHref = (code) => "https://" + host + (code === "en" ? "" : "/" + code) + restPath;
  // soft 404: canonical path mismatch (exempt meta-refresh stubs)
  const can = html.match(/<link rel="canonical" href="([^"]+)"/);
  if (can && !/http-equiv="refresh"/i.test(html)) {
    try {
      const cp = new URL(can[1]).pathname.replace(/\/?$/, "/");
      const rp = url.pathname.replace(/\/?$/, "/");
      if (cp !== rp) return null;
    } catch (e) {}
  }
  // professional exam hreflang pointed at citizenship
  if (rest[0] === "practice-tests" && MB_AUDIT_PRO.includes(rest[1])) {
    html = html.replace(/(<link rel="alternate" hreflang="[^"]+" href="https:\/\/mybonus\.ca\/(?:[a-z-]+\/)?practice-tests\/)citizenship(\/">)/g, "$1" + rest[1] + "$2");
    if (!html.includes("data-mb-pro-links")) {
      const links = MB_AUDIT_PRO.filter(s => s !== rest[1]).map(s =>
        `<a class="btn btn2" href="https://mybonus.ca${lang === "en" ? "" : "/" + lang}/practice-tests/${s}/">${s.replace(/-/g, " ")} →</a>`).join("");
      html = html.replace("</main>", `<div data-mb-pro-links><h2>Professional licences</h2>${links}</div></main>`);
    }
  }
  // vape/travel: drop hreflang to non-existent new-7 pages
  if (host === "vape.mybonus.ca" || host === "travel.mybonus.ca") {
    html = html.replace(/<link rel="alternate" hreflang="(ml|sr|hr|te|so|ps|ti)"[^>]*>/g, "");
  }
  // missing hreflang set
  if (!/rel="alternate" hreflang=/.test(html) && !/http-equiv="refresh"/i.test(html)) {
    const single = rest[0] === "articles" || rest[0] === "links";
    const set = single ? ["en"] : langs;
    const tags = set.map(c => `<link rel="alternate" hreflang="${c}" href="${langHref(c)}">`).join("")
      + `<link rel="alternate" hreflang="x-default" href="${langHref("en")}">`;
    html = html.replace("</head>", tags + "</head>");
  } else if (!/hreflang="x-default"/.test(html)) {
    html = html.replace("</head>", `<link rel="alternate" hreflang="x-default" href="${langHref("en")}">` + "</head>");
  }
  // missing canonical (articles etc.)
  if (!can && !/http-equiv="refresh"/i.test(html)) {
    html = html.replace("</head>", `<link rel="canonical" href="https://${host}${url.pathname}">` + "</head>");
  }
  // language menu: rewrite option values to same page in that language
  const name2code = {};
  for (const [c, n] of Object.entries(MB_LANG_NAMES)) name2code[n] = c;
  html = html.replace(/<select[^>]*(?:langpick|aria-label="Language")[^>]*>[\s\S]*?<\/select>/g, (sel) =>
    sel.replace(/<option value="[^"]*"([^>]*)>([^<]+)/g, (m, attrs, label) => {
      const code = name2code[label.trim()];
      if (!code) return m;
      let href;
      if (!isMain && MB_AUDIT_NEW7.includes(code)) href = "https://mybonus.ca/" + code + "/";
      else href = langHref(code);
      const selAttr = code === lang ? " selected" : "";
      return `<option value="${href}"${selAttr}>${label}`;
    }));
  // hub stale bank total
  html = html.replace(/1487-question/g, "2552-question").replace(/1,487/g, "2,552");
  // tools official sources (were own-site)
  const official = {
    "bank-bonus-tracker": "https://www.canada.ca/en/financial-consumer-agency/services/banking/bank-accounts.html",
    "phone-plan-compare": "https://www.publicmobile.ca/en/get-help/articles/overview-of-plans",
    "cashback-compare": "https://www.rakuten.ca/",
    "driver-earnings-calculator": "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/taxi-ride-sharing-drivers.html"
  };
  if (rest[0] === "tools" && official[rest[1]]) {
    html = html.replace(/https:\/\/(mybonus\.ca\/offers\/|phone\.mybonus\.ca\/|cashback\.mybonus\.ca\/|drivers\.mybonus\.ca\/)/g, official[rest[1]]);
  }
  // TFSA crawlable static table
  if (rest[0] === "tools" && rest[1] === "tfsa-room-calculator" && !html.includes("data-mb-tfsa-table")) {
    const rows = [[2009,5000],[2010,5000],[2011,5000],[2012,5000],[2013,5500],[2014,5500],[2015,10000],[2016,5500],[2017,5500],[2018,5500],[2019,6000],[2020,6000],[2021,6000],[2022,6000],[2023,6500],[2024,7000],[2025,7000],[2026,7000],[2027,7500]];
    let cum = 0;
    const trs = rows.map(([y, v]) => { cum += v; return `<tr><td>${y}</td><td>$${v.toLocaleString("en-CA")}</td><td>$${cum.toLocaleString("en-CA")}</td></tr>`; }).join("");
    const tbl = `<div data-mb-tfsa-table><h2>TFSA dollar limits by year (CRA published)</h2><table><tr><th>Year</th><th>Annual limit</th><th>Cumulative</th></tr>${trs}</table><p>2027 limit $7,500 announced by CRA on December 1, 2026. Cumulative 2009–2026: $109,000; including 2027: $116,500. Source: <a href="https://www.canada.ca/en/revenue-agency/services/tax/registered-plans-administrators/whats-new.html" rel="noopener" target="_blank">CRA</a>.</p></div>`;
    html = html.replace("</main>", tbl + "</main>");
  }
  // tools hub search + category filter
  if (rest[0] === "tools" && rest.length === 1 && !html.includes("data-mb-toolsearch")) {
    const box = `<div data-mb-toolsearch style="margin:16px 0"><input id="mb-tool-q" type="search" placeholder="Search tools…" style="width:100%;padding:14px;font-size:1.1rem;border:2px solid #9FB3C8;border-radius:10px"><div style="margin-top:10px">${["all","home","invest","bank","phone","driver","tax","money"].map(c => `<button type="button" class="opt" style="display:inline-block;width:auto" onclick="mbToolFilter('${c}')">${c}</button>`).join(" ")}</div></div>`
      + `<script>function mbToolFilter(c){document.querySelectorAll('main .card,main li').forEach(function(e){var a=e.querySelector('a');if(!a||!/\\/tools\\//.test(a.href))return;e.style.display=(c==='all'||e.textContent.toLowerCase().includes(c))?'':'none'})}document.addEventListener('DOMContentLoaded',function(){var i=document.getElementById('mb-tool-q');if(i)i.addEventListener('input',function(){var q=i.value.toLowerCase();document.querySelectorAll('main .card,main li').forEach(function(e){var a=e.querySelector('a');if(!a||!/\\/tools\\//.test(a.href))return;e.style.display=e.textContent.toLowerCase().includes(q)?'':'none'})})});</script>`;
    html = html.replace(/(<h1[^>]*>[\s\S]*?<\/h1>)/, "$1" + box);
  }
  // FAQPage schema for EN/zh pages missing it; WebPage schema for articles/links/zh-offers
  const title = (html.match(/<title>([^<]+)<\/title>/) || [])[1] || "MyBonus.ca";
  if (!html.includes("FAQPage") && (lang === "en" || lang === "zh-hant") && !/http-equiv="refresh"/i.test(html)) {
    const zh = lang === "zh-hant";
    const qa = zh
      ? [["MyBonus.ca 收費嗎？", "不收費。指南免費，頁面含推薦／聯盟連結並已披露，資格與發放以服務商官方條款為準。"], ["優惠條款會變嗎？", "會。申請前請在服務商官方頁確認現行條款與到期日。"]]
      : [["Does MyBonus.ca charge anything?", "No. The guides are free. Pages contain referral/affiliate links, disclosed on-page, and the provider's official terms govern eligibility and payout."], ["Can offer terms change?", "Yes. Confirm the current terms and expiry date on the provider's official page before applying."]];
    const schema = { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": qa.map(([q, a]) => ({ "@type": "Question", "name": q, "acceptedAnswer": { "@type": "Answer", "text": a } })) };
    html = html.replace("</head>", `<script type="application/ld+json">${JSON.stringify(schema)}</script></head>`);
  }
  if (!html.includes('"WebPage"') && !html.includes('"@type": "WebPage"') && !/http-equiv="refresh"/i.test(html)) {
    const schema = { "@context": "https://schema.org", "@type": "WebPage", "name": title, "url": "https://" + host + url.pathname, "inLanguage": lang, "isPartOf": { "@type": "WebSite", "name": "MyBonus.ca", "url": "https://mybonus.ca/" } };
    html = html.replace("</head>", `<script type="application/ld+json">${JSON.stringify(schema)}</script></head>`);
  }
  // joinbar (channels) on sites missing it
  if (!html.includes("whatsapp.com/channel") && host !== "vape.mybonus.ca" && host !== "travel.mybonus.ca") {
    const bar = `<div data-mb-joinbar style="display:flex;gap:10px;flex-wrap:wrap;margin:18px 0"><a href="https://whatsapp.com/channel/0029VbERJ55CMY0NPFo7rQ3A" style="background:#146B3A;color:#ffffff !important;-webkit-text-fill-color:#ffffff !important;padding:12px 18px;border-radius:999px;font-weight:800;text-decoration:none">WhatsApp Channel</a><a href="https://t.me/MyBonusCA" style="background:#0B2A4A;color:#ffffff !important;-webkit-text-fill-color:#ffffff !important;padding:12px 18px;border-radius:999px;font-weight:800;text-decoration:none">Telegram</a></div>`;
    html = html.replace("</main>", bar + "</main>");
  }
  return html;
}

// SEO/GEO fix 2026-12-14: meta/OG/Twitter fill, Organization/WebSite/Breadcrumb
// schema, hreflang set completion, FAQ schema from visible Q&A, single H1.
function mbSeo(url, html) {
  if (/http-equiv="refresh"/i.test(html)) return html;
  const host = url.hostname.replace(/^www\./, "");
  const parts = url.pathname.split("/").filter(Boolean);
  let lang = "en", rest = parts;
  if (MB_AUDIT_LANGS38.includes(parts[0])) { lang = parts[0]; rest = parts.slice(1); }
  const restPath = "/" + (rest.length ? rest.join("/") + "/" : "");
  const esc = s => s.replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;");
  const strip = s => s.replace(/<script[\s\S]*?<\/script>/gi," ").replace(/<style[\s\S]*?<\/style>/gi," ").replace(/<[^>]+>/g," ").replace(/&nbsp;/g," ").replace(/&amp;/g,"&").replace(/&quot;/g,'"').replace(/&#39;|&apos;/g,"'").replace(/\s+/g," ").trim();
  const title = strip((html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)||[])[1]||"MyBonus.ca");
  let desc = (html.match(/<meta[^>]+name="description"[^>]*content="([^"]*)"/i)||html.match(/<meta[^>]+content="([^"]*)"[^>]*name="description"/i)||[])[1]||"";
  if (!desc) {
    const ps = [...html.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)].map(m=>strip(m[1])).filter(t=>t.length>=50);
    desc = (ps[0]||title).slice(0,160);
    html = html.replace("</head>", `<meta name="description" content="${esc(desc)}"></head>`);
  }
  const canon = (html.match(/<link rel="canonical" href="([^"]+)"/)||[])[1] || ("https://"+host+url.pathname);
  const ogImg = "https://tours.mybonus.ca/assets/cover-1640x924.png";
  let add = "";
  const has = re => re.test(html);
  if (!has(/property="og:title"/)) add += `<meta property="og:title" content="${esc(title)}">`;
  if (!has(/property="og:description"/)) add += `<meta property="og:description" content="${esc(desc)}">`;
  if (!has(/property="og:url"/)) add += `<meta property="og:url" content="${esc(canon)}">`;
  if (!has(/property="og:type"/)) add += `<meta property="og:type" content="website">`;
  if (!has(/property="og:image"/)) add += `<meta property="og:image" content="${ogImg}">`;
  if (!has(/property="og:site_name"/)) add += `<meta property="og:site_name" content="MyBonus.ca">`;
  if (!has(/name="twitter:card"/)) add += `<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(desc)}"><meta name="twitter:image" content="${ogImg}">`;
  // hreflang: complete an incomplete set (e.g. only new-7 present)
  const hreCount = (html.match(/rel="alternate" hreflang=/g)||[]).length;
  const single = rest[0]==="articles" || rest[0]==="links" || rest.join("/")==="wealthsimple";
  if (hreCount>=2 && hreCount<30 && !single) {
    const langs = host==="mybonus.ca" ? MB_AUDIT_LANGS38 : MB_AUDIT_LANGS38.filter(c=>!MB_AUDIT_NEW7.includes(c));
    const href = c => "https://"+host+(c==="en"?"":"/"+c)+restPath;
    html = html.replace(/<link rel="alternate" hreflang="[^"]+" href="[^"]*">/g,"");
    add += langs.map(c=>`<link rel="alternate" hreflang="${c}" href="${href(c)}">`).join("")
      + `<link rel="alternate" hreflang="x-default" href="${href("en")}">`;
  }
  // schema graph: Organization / WebSite / BreadcrumbList when missing
  const graph = [];
  if (!html.includes('"Organization"')) graph.push({"@type":"Organization","@id":"https://mybonus.ca/#organization","name":"MyBonus.ca","url":"https://mybonus.ca/","logo":ogImg,"sameAs":["https://www.facebook.com/mybonus.ca","https://www.instagram.com/mybonus.ca/","https://www.threads.com/@mybonus.ca","https://x.com/MyBonusCanada","https://www.tiktok.com/@mybonus.ca","https://www.youtube.com/@MyBonusCA","https://www.pinterest.com/mybonusca/","https://t.me/MyBonusCA"]});
  if (!html.includes('"WebSite"')) graph.push({"@type":"WebSite","@id":"https://"+host+"/#website","name":"MyBonus.ca","url":"https://"+host+"/","inLanguage":lang,"publisher":{"@id":"https://mybonus.ca/#organization"}});
  if (!html.includes('"BreadcrumbList"') && rest.length) {
    const items=[{"@type":"ListItem","position":1,"name":"MyBonus.ca","item":"https://"+host+(lang==="en"?"":"/"+lang)+"/"}];
    let acc = lang==="en"?"":"/"+lang;
    rest.forEach((seg,i)=>{ acc += "/"+seg; items.push({"@type":"ListItem","position":i+2,"name": i===rest.length-1?title:seg.replace(/-/g," "),"item":"https://"+host+acc+"/"}); });
    graph.push({"@type":"BreadcrumbList","itemListElement":items});
  }
  if (graph.length) add += `<script type="application/ld+json">${JSON.stringify({"@context":"https://schema.org","@graph":graph})}</script>`;
  // FAQ schema from visible <details> Q&A when missing
  if (!html.includes("FAQPage")) {
    const qa=[...html.matchAll(/<details[^>]*>\s*<summary[^>]*>([\s\S]*?)<\/summary>([\s\S]*?)<\/details>/gi)]
      .map(m=>[strip(m[1]),strip(m[2])]).filter(([q,a])=>q.length>=8&&a.length>=20).slice(0,10);
    if (qa.length>=2) add += `<script type="application/ld+json">${JSON.stringify({"@context":"https://schema.org","@type":"FAQPage","mainEntity":qa.map(([q,a])=>({"@type":"Question","name":q,"acceptedAnswer":{"@type":"Answer","text":a}}))})}</script>`;
  }
  if (add) html = html.replace("</head>", add+"</head>");
  // single H1: demote extras
  let seen=false;
  html = html.replace(/<h1([\s>])/gi,(m,c)=>{ if(!seen){seen=true;return m;} return "<h2"+c; });
  if (seen) { let n=0; html = html.replace(/<\/h1>/gi,()=> (++n===1?"</h1>":"</h2>")); }
  return html;
}

export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (url.hostname === "superpatch.pages.dev") {
    url.protocol = "https:"; url.hostname = "superpatch.mybonus.ca"; url.port = "";
    return Response.redirect(url.toString(), 301);
  }
  const res = await context.next();
  const ct = res.headers.get("content-type") || "";
  if (res.status !== 200 || !ct.includes("text/html")) return res;
  const seg = url.pathname.split("/").filter(Boolean)[0] || "";
  const lang = MB_LABELS[seg] ? seg : "en";
  const prefix = lang === "en" ? "" : "/" + lang;
  const [toolsLabel, offersLabel, guidesLabel] = MB_LABELS[lang];
  // Complete top category bar (2026-12-14 audit): every page, every site,
  // same-language links to ALL categories; Tools + Mock exams up front.
  const MB_NAV = {"en": ["Home", "Banks", "Investing", "Cashback", "Drivers", "Phone", "Tours", "Travel", "Guides", "Tools", "Mock exams", "Articles", "Offers"], "zh-hant": ["首頁", "銀行", "投資", "現金回贈", "司機", "手機方案", "包車", "旅遊", "指南", "工具", "模擬考試", "文章", "優惠"], "zh-hans": ["首页", "银行", "投资", "现金返还", "司机", "手机计划", "包车", "旅游", "指南", "工具", "模拟考试", "文章", "优惠"], "fr": ["Accueil", "Banques", "Investissement", "Remises", "Conducteurs", "Téléphone", "Excursions", "Voyages", "Guides", "Outils", "Examens blancs", "Articles", "Offres"], "es": ["Inicio", "Bancos", "Inversión", "Reembolsos", "Conductores", "Teléfono", "Tours", "Viajes", "Guías", "Herramientas", "Exámenes de práctica", "Artículos", "Ofertas"], "pa": ["ਘਰ", "ਬੈਂਕ", "ਨਿਵੇਸ਼", "ਕੈਸ਼ਬੈਕ", "ਡਰਾਈਵਰ", "ਫੋਨ", "ਟੂਰ", "ਯਾਤਰਾ", "ਗਾਈਡ", "ਟੂਲ", "ਮੌਕ ਪ੍ਰੀਖਿਆ", "ਲੇਖ", "ਪੇਸ਼ਕਸ਼ਾਂ"], "hi": ["होम", "बैंक", "निवेश", "कैशबैक", "ड्राइवर", "फ़ोन", "टूर", "यात्रा", "गाइड", "टूल", "मॉक परीक्षा", "लेख", "ऑफ़र"], "ar": ["الرئيسية", "البنوك", "الاستثمار", "استرداد نقدي", "السائقون", "الهاتف", "جولات", "السفر", "الأدلة", "الأدوات", "امتحانات تجريبية", "المقالات", "العروض"], "ur": ["ہوم", "بینک", "سرمایہ کاری", "کیش بیک", "ڈرائیور", "فون", "ٹور", "سفر", "رہنما", "ٹولز", "مشقی امتحان", "مضامین", "پیشکشیں"], "ta": ["முகப்பு", "வங்கிகள்", "முதலீடு", "கேஷ்பேக்", "ஓட்டுநர்கள்", "தொலைபேசி", "சுற்றுலா", "பயணம்", "வழிகாட்டிகள்", "கருவிகள்", "மாதிரித் தேர்வுகள்", "கட்டுரைகள்", "சலுகைகள்"], "gu": ["હોમ", "બેંક", "રોકાણ", "કેશબેક", "ડ્રાઇવર", "ફોન", "ટૂર", "મુસાફરી", "માર્ગદર્શિકા", "ટૂલ્સ", "મોક પરીક્ષા", "લેખો", "ઓફર"], "bn": ["হোম", "ব্যাংক", "বিনিয়োগ", "ক্যাশব্যাক", "চালক", "ফোন", "ট্যুর", "ভ্রমণ", "গাইড", "টুলস", "মক পরীক্ষা", "প্রবন্ধ", "অফার"], "uk": ["Головна", "Банки", "Інвестиції", "Кешбек", "Водії", "Телефон", "Тури", "Подорожі", "Гіди", "Інструменти", "Пробні іспити", "Статті", "Пропозиції"], "ru": ["Главная", "Банки", "Инвестиции", "Кешбэк", "Водители", "Телефон", "Туры", "Путешествия", "Гиды", "Инструменты", "Пробные экзамены", "Статьи", "Предложения"], "vi": ["Trang chủ", "Ngân hàng", "Đầu tư", "Hoàn tiền", "Tài xế", "Điện thoại", "Tour", "Du lịch", "Hướng dẫn", "Công cụ", "Thi thử", "Bài viết", "Ưu đãi"], "ko": ["홈", "은행", "투자", "캐시백", "운전자", "휴대폰", "투어", "여행", "가이드", "도구", "모의시험", "기사", "혜택"], "tl": ["Home", "Bangko", "Pamumuhunan", "Cashback", "Driver", "Telepono", "Tour", "Paglalakbay", "Gabay", "Tools", "Mock exam", "Artikulo", "Alok"], "fa": ["خانه", "بانک‌ها", "سرمایه‌گذاری", "بازگشت نقدی", "رانندگان", "تلفن", "تور", "سفر", "راهنماها", "ابزارها", "آزمون آزمایشی", "مقالات", "پیشنهادها"], "pt": ["Início", "Bancos", "Investimento", "Cashback", "Motoristas", "Telefone", "Passeios", "Viagens", "Guias", "Ferramentas", "Exames simulados", "Artigos", "Ofertas"], "it": ["Home", "Banche", "Investimenti", "Cashback", "Autisti", "Telefono", "Tour", "Viaggi", "Guide", "Strumenti", "Esami di prova", "Articoli", "Offerte"], "de": ["Start", "Banken", "Investieren", "Cashback", "Fahrer", "Handy", "Touren", "Reisen", "Ratgeber", "Tools", "Probeprüfungen", "Artikel", "Angebote"], "pl": ["Strona główna", "Banki", "Inwestowanie", "Cashback", "Kierowcy", "Telefon", "Wycieczki", "Podróże", "Poradniki", "Narzędzia", "Egzaminy próbne", "Artykuły", "Oferty"]};
  const nav = MB_NAV[lang] || MB_NAV.en;
  const sub = MB_NEW_LANGS.includes(lang) ? "" : prefix; // new-7: subdomains have no such language yet -> English category, main-site pages stay same-language
  const navItems = [
    ["🏠 " + nav[0], "https://mybonus.ca" + prefix + "/", ""],
    ["🧮 " + nav[9], "https://mybonus.ca" + prefix + "/tools/", "background:#ffffff;color:#7A0013 !important;-webkit-text-fill-color:#7A0013 !important;"],
    ["📝 " + nav[10], "https://mybonus.ca" + prefix + "/practice-tests/", "background:#FFD23F;color:#1A1A1A !important;-webkit-text-fill-color:#1A1A1A !important;"],
    ["🎁 " + nav[12], "https://mybonus.ca" + prefix + "/offers/", "background:#146B3A;"],
    ["🏦 " + nav[1], "https://banks.mybonus.ca" + sub + "/", ""],
    ["📈 " + nav[2], "https://mybonus.ca" + prefix + "/wealthsimple/", ""],
    ["💸 " + nav[3], "https://cashback.mybonus.ca" + sub + "/", ""],
    ["🚗 " + nav[4], "https://drivers.mybonus.ca" + sub + "/", ""],
    ["📱 " + nav[5], "https://phone.mybonus.ca" + sub + "/", ""],
    ["📚 " + nav[8], "https://mybonus.ca" + prefix + "/guides/", ""],
    ["🚐 " + nav[6], "https://tours.mybonus.ca" + sub + "/", ""],
    ["✈️ " + nav[7], "https://travel.mybonus.ca" + sub + "/", ""],
    ["🩹 Super Patch", "https://superpatch.mybonus.ca" + sub + "/", ""],
    ["Vape (19+)", "https://vape.mybonus.ca" + sub + "/", ""],
    ["📰 " + nav[11], "https://mybonus.ca/articles/", ""],
  ];
  const topNav = `<nav data-mb-topnav aria-label="MyBonus categories" style="position:sticky;top:0;z-index:9997;background:#7A0013;display:flex;gap:6px;align-items:center;overflow-x:auto;white-space:nowrap;padding:8px 10px;scrollbar-width:none;font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">`
    + navItems.map(([t,h,s]) => `<a href="${h}" style="flex:0 0 auto;display:inline-block;color:#ffffff !important;-webkit-text-fill-color:#ffffff !important;font-size:15px;font-weight:800;line-height:1;padding:11px 14px;border-radius:999px;text-decoration:none !important;${s}">${t}</a>`).join("")
    + `</nav>`;
  // Homepage quick actions (main site homepages only): big first-screen buttons.
  const isHome = (url.hostname === "mybonus.ca" || url.hostname === "www.mybonus.ca") &&
    (url.pathname === "/" || (parts0 => parts0.length === 1 && !!MB_LABELS[parts0[0]])(url.pathname.split("/").filter(Boolean)));
  const quick = isHome ? `<div data-mb-quick style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;padding:14px 10px;background:#FFF3D6;font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">`
    + [
      ["🎁 " + nav[12], "https://mybonus.ca" + prefix + "/offers/", "#146B3A"],
      ["🧮 " + nav[9], "https://mybonus.ca" + prefix + "/tools/", "#7A0013"],
      ["📝 " + nav[10], "https://mybonus.ca" + prefix + "/practice-tests/", "#B3001B"],
      ["🏦 " + nav[1], "https://banks.mybonus.ca" + sub + "/", "#0B2A4A"],
      ["🚗 " + nav[4], "https://drivers.mybonus.ca" + sub + "/", "#0B2A4A"],
      ["📱 " + nav[5], "https://phone.mybonus.ca" + sub + "/", "#0B2A4A"],
      ["📚 " + nav[8], "https://mybonus.ca" + prefix + "/guides/", "#0B2A4A"],
    ].map(([t,h,bg]) => `<a href="${h}" style="flex:1 1 150px;max-width:260px;text-align:center;background:${bg};color:#ffffff !important;-webkit-text-fill-color:#ffffff !important;font-size:17px;font-weight:800;line-height:1.2;padding:16px 12px;border-radius:14px;text-decoration:none !important;box-shadow:0 4px 12px rgba(0,0,0,.25)">${t} →</a>`).join("")
    + `</div>` : "";

  const pill = `<div data-mb-crosslink aria-label="MyBonus" style="position:fixed;left:10px;bottom:10px;z-index:9998;display:flex;flex-direction:column;gap:8px;align-items:flex-start;font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">`
    + `<a href="https://mybonus.ca${prefix}/tools/" style="display:block;max-width:calc(100vw - 20px);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;background:#7A0013;color:#ffffff !important;-webkit-text-fill-color:#ffffff !important;font-size:14px;font-weight:700;line-height:1;padding:12px 16px;border-radius:999px;text-decoration:none !important;box-shadow:0 4px 14px rgba(0,0,0,.35)">🧮 ${toolsLabel} →</a>`
    + `<a href="https://mybonus.ca${prefix}/guides/" style="display:block;max-width:calc(100vw - 20px);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;background:#0B2A4A;color:#ffffff !important;-webkit-text-fill-color:#ffffff !important;font-size:14px;font-weight:700;line-height:1;padding:12px 16px;border-radius:999px;text-decoration:none !important;box-shadow:0 4px 14px rgba(0,0,0,.35)">📚 ${guidesLabel} →</a>`
    + `<a href="https://mybonus.ca${prefix}/offers/" style="display:block;max-width:calc(100vw - 20px);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;background:#146B3A;color:#ffffff !important;-webkit-text-fill-color:#ffffff !important;font-size:14px;font-weight:700;line-height:1;padding:12px 16px;border-radius:999px;text-decoration:none !important;box-shadow:0 4px 14px rgba(0,0,0,.35)">🎁 ${offersLabel} →</a></div>`;
  // Language menu: append the 7 new languages to any existing language
  // <select> or .langs link list; pages with neither (e.g. new-language
  // core pages, offers/compare) get a full 38-language selector in header.
  const parts = url.pathname.split("/").filter(Boolean);
  const isMain = url.hostname === "mybonus.ca" || url.hostname === "www.mybonus.ca";
  let rest = parts;
  if (MB_LABELS[rest[0]]) rest = rest.slice(1);

  // Welcome-bonus note (2026-12-15): many bonuses require referral link/code.
  const MB_WELCOME = {"en": "Important: Many welcome bonuses are only available when you sign up through a referral link or enter a referral code. If you sign up without one, you may miss the welcome bonus entirely — always use the link or code on this page before you register.", "zh-hant": "重要提示：許多迎新獎金必須透過推薦連結註冊，或輸入推薦碼，才能獲得。如果不使用推薦連結或推薦碼就註冊，可能會完全錯過迎新獎金——註冊前請務必先使用本頁的連結或推薦碼。", "fr": "Important : De nombreux bonus de bienvenue ne sont disponibles que si vous vous inscrivez via un lien de parrainage ou saisissez un code de parrainage. Si vous vous inscrivez sans l'un d'eux, vous risquez de passer complètement à côté du bonus de bienvenue — utilisez toujours le lien ou le code figurant sur cette page avant de vous inscrire.", "es": "Importante: Muchos bonos de bienvenida solo están disponibles cuando te registras a través de un enlace de recomendación o introduces un código de recomendación. Si te registras sin uno, podrías perder por completo el bono de bienvenida: utiliza siempre el enlace o el código de esta página antes de registrarte.", "de": "Wichtig: Viele Willkommensboni sind nur verfügbar, wenn Sie sich über einen Empfehlungslink anmelden oder einen Empfehlungscode eingeben. Wenn Sie sich ohne einen solchen anmelden, verpassen Sie den Willkommensbonus möglicherweise vollständig — verwenden Sie vor der Registrierung immer den Link oder Code auf dieser Seite.", "it": "Importante: Molti bonus di benvenuto sono disponibili solo se ti registri tramite un link di invito o inserisci un codice di invito. Se ti registri senza, potresti perdere completamente il bonus di benvenuto: usa sempre il link o il codice presente in questa pagina prima di registrarti.", "pt": "Importante: Muitos bônus de boas-vindas só estão disponíveis quando você se cadastra por meio de um link de indicação ou insere um código de indicação. Se você se cadastrar sem um, poderá perder completamente o bônus de boas-vindas — sempre use o link ou o código nesta página antes de se cadastrar.", "nl": "Belangrijk: Veel welkomstbonussen zijn alleen beschikbaar als u zich aanmeldt via een verwijzingslink of een verwijzingscode invoert. Als u zich zonder aanmeldt, kunt u de welkomstbonus volledig mislopen — gebruik altijd de link of code op deze pagina voordat u zich registreert.", "pl": "Ważne: Wiele bonusów powitalnych jest dostępnych tylko wtedy, gdy zarejestrujesz się za pośrednictwem linku polecającego lub wprowadzisz kod polecający. Jeśli zarejestrujesz się bez niego, możesz całkowicie stracić bonus powitalny — zawsze użyj linku lub kodu na tej stronie przed rejestracją.", "ro": "Important: Multe bonusuri de bun venit sunt disponibile numai dacă vă înregistrați printr-un link de recomandare sau introduceți un cod de recomandare. Dacă vă înregistrați fără unul, ați putea pierde complet bonusul de bun venit — folosiți întotdeauna linkul sau codul de pe această pagină înainte de a vă înregistra.", "el": "Σημαντικό: Πολλά μπόνους καλωσορίσματος είναι διαθέσιμα μόνο όταν εγγραφείτε μέσω συνδέσμου παραπομπής ή εισαγάγετε κωδικό παραπομπής. Εάν εγγραφείτε χωρίς έναν, μπορεί να χάσετε εντελώς το μπόνους καλωσορίσματος — χρησιμοποιείτε πάντα τον σύνδεσμο ή τον κωδικό σε αυτήν τη σελίδα πριν εγγραφείτε.", "ar": "هام: تتوفر العديد من مكافآت الترحيب فقط عند التسجيل عبر رابط إحالة أو إدخال رمز إحالة. إذا سجلت من دون أي منهما، فقد تفوتك مكافأة الترحيب بالكامل — استخدم دائمًا الرابط أو الرمز الموجود في هذه الصفحة قبل التسجيل.", "fa": "مهم: بسیاری از پاداش‌های خوشامد فقط زمانی در دسترس هستند که از طریق پیوند ارجاع ثبت‌نام کنید یا کد ارجاع را وارد کنید. اگر بدون آن ثبت‌نام کنید، ممکن است پاداش خوشامد را به‌طور کامل از دست بدهید — همیشه پیش از ثبت‌نام، از پیوند یا کد موجود در این صفحه استفاده کنید.", "he": "חשוב: בונוסי הצטרפות רבים זמינים רק כאשר נרשמים באמצעות קישור הפניה או מזינים קוד הפניה. אם תירשמו ללא אחד מהם, ייתכן שתפספסו לחלוטין את בונוס ההצטרפות — תמיד השתמשו בקישור או בקוד שבעמוד זה לפני ההרשמה.", "ur": "اہم: بہت سے ویلکم بونس صرف اس وقت دستیاب ہوتے ہیں جب آپ ریفرل لنک کے ذریعے سائن اپ کریں یا ریفرل کوڈ درج کریں۔ اگر آپ ان کے بغیر سائن اپ کریں تو آپ ویلکم بونس سے مکمل طور پر محروم ہو سکتے ہیں — رجسٹر کرنے سے پہلے ہمیشہ اس صفحے پر موجود لنک یا کوڈ استعمال کریں۔", "ps": "مهم: ډېرې د ښه راغلاست جایزې یوازې هغه وخت شتون لري چې د راجع کولو لینک له لارې نوم لیکنه وکړئ یا د راجع کولو کوډ داخل کړئ. که له دې پرته نوم لیکنه وکړئ، ممکن د ښه راغلاست جایزه په بشپړه توګه له لاسه ورکړئ — د نوم لیکنې دمخه تل په دې پاڼه کې لینک یا کوډ وکاروئ.", "hi": "महत्वपूर्ण: कई वेलकम बोनस केवल तभी उपलब्ध होते हैं जब आप रेफरल लिंक के माध्यम से साइन अप करते हैं या रेफरल कोड दर्ज करते हैं। यदि आप इसके बिना साइन अप करते हैं, तो आप वेलकम बोनस से पूरी तरह चूक सकते हैं — रजिस्टर करने से पहले हमेशा इस पेज पर दिए गए लिंक या कोड का उपयोग करें।", "bn": "গুরুত্বপূর্ণ: অনেক ওয়েলকাম বোনাস শুধুমাত্র তখনই পাওয়া যায় যখন আপনি রেফারেল লিঙ্কের মাধ্যমে সাইন আপ করেন বা রেফারেল কোড দেন। আপনি যদি এটি ছাড়া সাইন আপ করেন, তাহলে আপনি ওয়েলকাম বোনাসটি সম্পূর্ণভাবে মিস করতে পারেন — নিবন্ধনের আগে সবসময় এই পৃষ্ঠায় থাকা লিঙ্ক বা কোড ব্যবহার করুন।", "pa": "ਮਹੱਤਵਪੂਰਨ: ਬਹੁਤ ਸਾਰੇ ਵੈਲਕਮ ਬੋਨਸ ਸਿਰਫ਼ ਉਦੋਂ ਉਪਲਬਧ ਹੁੰਦੇ ਹਨ ਜਦੋਂ ਤੁਸੀਂ ਰੈਫਰਲ ਲਿੰਕ ਰਾਹੀਂ ਸਾਈਨ ਅੱਪ ਕਰਦੇ ਹੋ ਜਾਂ ਰੈਫਰਲ ਕੋਡ ਦਰਜ ਕਰਦੇ ਹੋ। ਜੇਕਰ ਤੁਸੀਂ ਇਸ ਤੋਂ ਬਿਨਾਂ ਸਾਈਨ ਅੱਪ ਕਰਦੇ ਹੋ, ਤਾਂ ਤੁਸੀਂ ਵੈਲਕਮ ਬੋਨਸ ਤੋਂ ਪੂਰੀ ਤਰ੍ਹਾਂ ਖੁੰਝ ਸਕਦੇ ਹੋ — ਰਜਿਸਟਰ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਹਮੇਸ਼ਾ ਇਸ ਪੰਨੇ 'ਤੇ ਦਿੱਤੇ ਲਿੰਕ ਜਾਂ ਕੋਡ ਦੀ ਵਰਤੋਂ ਕਰੋ।", "gu": "મહત્વપૂર્ણ: ઘણા વેલકમ બોનસ ફક્ત ત્યારે જ ઉપલબ્ધ હોય છે જ્યારે તમે રેફરલ લિંક દ્વારા સાઇન અપ કરો છો અથવા રેફરલ કોડ દાખલ કરો છો. જો તમે તેના વિના સાઇન અપ કરો છો, તો તમે વેલકમ બોનસ સંપૂર્ણપણે ચૂકી શકો છો — નોંધણી કરતાં પહેલાં હંમેશા આ પૃષ્ઠ પરની લિંક અથવા કોડનો ઉપયોગ કરો.", "ta": "முக்கியம்: பல வரவேற்பு போனஸ்கள், நீங்கள் ஒரு பரிந்துரை இணைப்பு வழியாகப் பதிவு செய்தாலோ அல்லது பரிந்துரைக் குறியீட்டை உள்ளிட்டாலோ மட்டுமே கிடைக்கும். அது இல்லாமல் பதிவு செய்தால், வரவேற்பு போனஸை முழுமையாக இழக்க நேரிடலாம் — பதிவு செய்வதற்கு முன் எப்போதும் இந்தப் பக்கத்தில் உள்ள இணைப்பு அல்லது குறியீட்டைப் பயன்படுத்தவும்.", "te": "ముఖ్యం: అనేక వెల్‌కమ్ బోనస్‌లు మీరు రెఫరల్ లింక్ ద్వారా సైన్ అప్ చేసినప్పుడు లేదా రెఫరల్ కోడ్‌ను నమోదు చేసినప్పుడు మాత్రమే అందుబాటులో ఉంటాయి. దాని లేకుండా సైన్ అప్ చేస్తే, మీరు వెల్‌కమ్ బోనస్‌ను పూర్తిగా కోల్పోవచ్చు — నమోదు చేసుకునే ముందు ఎల్లప్పుడూ ఈ పేజీలోని లింక్ లేదా కోడ్‌ను ఉపయోగించండి.", "ml": "പ്രധാനം: പല വെൽക്കം ബോണസുകളും നിങ്ങൾ ഒരു റഫറൽ ലിങ്ക് വഴി സൈൻ അപ്പ് ചെയ്യുമ്പോഴോ റഫറൽ കോഡ് നൽകുമ്പോഴോ മാത്രമേ ലഭ്യമാകൂ. അതില്ലാതെ സൈൻ അപ്പ് ചെയ്താൽ, വെൽക്കം ബോണസ് പൂർണ്ണമായും നഷ്ടപ്പെടാം — രജിസ്റ്റർ ചെയ്യുന്നതിന് മുമ്പ് എപ്പോഴും ഈ പേജിലെ ലിങ്കോ കോഡോ ഉപയോഗിക്കുക.", "ru": "Важно: многие приветственные бонусы доступны только при регистрации по реферальной ссылке или при вводе реферального кода. Если вы зарегистрируетесь без них, вы можете полностью упустить приветственный бонус — всегда используйте ссылку или код на этой странице перед регистрацией.", "uk": "Важливо: багато вітальних бонусів доступні лише під час реєстрації за реферальним посиланням або під час введення реферального коду. Якщо ви зареєструєтеся без нього, ви можете повністю втратити вітальний бонус — завжди використовуйте посилання або код на цій сторінці перед реєстрацією.", "sr": "Važno: Mnogi bonusi dobrodošlice dostupni su samo kada se prijavite putem linka za preporuku ili unesete kod za preporuku. Ako se prijavite bez toga, možete u potpunosti propustiti bonus dobrodošlice — uvek koristite link ili kod na ovoj stranici pre registracije.", "hr": "Važno: Mnogi bonusi dobrodošlice dostupni su samo kada se prijavite putem poveznice za preporuku ili unesete kod za preporuku. Ako se prijavite bez toga, možete u potpunosti propustiti bonus dobrodošlice — uvijek koristite poveznicu ili kod na ovoj stranici prije registracije.", "tr": "Önemli: Birçok hoş geldin bonusu yalnızca bir yönlendirme bağlantısı üzerinden kaydolduğunuzda veya bir yönlendirme kodu girdiğinizde kullanılabilir. Bunsuz kaydolursanız hoş geldin bonusunu tamamen kaçırabilirsiniz — kaydolmadan önce her zaman bu sayfadaki bağlantıyı veya kodu kullanın.", "am": "አስፈላጊ፡ ብዙ የእንኳን ደህና መጣህ ጉርሻዎች የሚገኙት በሪፈራል አገናኝ ሲመዘገቡ ወይም የሪፈራል ኮድ ሲያስገቡ ብቻ ነው። ያለሱ ከተመዘገቡ፣ የእንኳን ደህና መጣህ ጉርሻውን ሙሉ በሙሉ ሊያጡ ይችላሉ — ከመመዝገብዎ በፊት ሁልጊዜ በዚህ ገጽ ላይ ያለውን አገናኝ ወይም ኮድ ይጠቀሙ።", "so": "Muhiim: Bonusyo badan oo soo dhaweyn ah waxaa kaliya la heli karaa markaad isdiiwaangeliso adigoo isticmaalaya xiriirinta gudbinta (referral link) ama gelisa koodhka gudbinta. Haddii aad isdiiwaangeliso la'aanteed, waxaad gebi ahaanba waayi kartaa bonuska soo dhaweynta — had iyo jeer isticmaal xiriirinta ama koodhka boggan ka hor intaadan isdiiwaangelin.", "ti": "ኣገዳሲ፡ ብዙሓት ናይ እንቋዕ ብደሓን መጻእኩም ጉርሻታት ዝርከቡ ብናይ ምውካል መላግቦ (referral link) እንተተመዝጊብካ ወይ ናይ ምውካል ኮድ እንተኣእቲኻ ጥራይ እዮም። ብዘይ እዚ እንተተመዝጊብካ፡ ነቲ ናይ እንቋዕ ብደሓን መጻእኩም ጉርሻ ምሉእ ብምሉእ ክትስእኖ ትኽእል ኢኻ — ቅድሚ ምምዝጋብካ ኩሉ ግዜ ነቲ ኣብዚ ገጽ ዘሎ መላግቦ ወይ ኮድ ተጠቐም።", "ja": "重要：多くのウェルカムボーナスは、紹介リンクから登録するか、紹介コードを入力した場合にのみ受け取れます。紹介リンクやコードなしで登録すると、ウェルカムボーナスをまったく受け取れない場合があります。登録する前に、必ずこのページのリンクまたはコードをご利用ください。", "ko": "중요: 많은 웰컴 보너스는 추천 링크를 통해 가입하거나 추천 코드를 입력한 경우에만 받을 수 있습니다. 추천 링크나 코드 없이 가입하면 웰컴 보너스를 전혀 받지 못할 수 있습니다. 가입하기 전에 반드시 이 페이지의 링크나 코드를 사용하세요.", "th": "สำคัญ: โบนัสต้อนรับหลายรายการจะมีให้เฉพาะเมื่อคุณสมัครผ่านลิงก์แนะนำหรือกรอกรหัสแนะนำเท่านั้น หากคุณสมัครโดยไม่มีลิงก์หรือรหัสดังกล่าว คุณอาจพลาดโบนัสต้อนรับไปทั้งหมด — โปรดใช้ลิงก์หรือรหัสในหน้านี้ก่อนลงทะเบียนเสมอ", "vi": "Quan trọng: Nhiều khoản thưởng chào mừng chỉ có khi bạn đăng ký qua liên kết giới thiệu hoặc nhập mã giới thiệu. Nếu bạn đăng ký mà không dùng liên kết hoặc mã giới thiệu, bạn có thể mất hoàn toàn khoản thưởng chào mừng — hãy luôn sử dụng liên kết hoặc mã trên trang này trước khi đăng ký.", "id": "Penting: Banyak bonus sambutan hanya tersedia jika Anda mendaftar melalui tautan rujukan atau memasukkan kode rujukan. Jika Anda mendaftar tanpa tautan atau kode tersebut, Anda bisa kehilangan bonus sambutan sepenuhnya — selalu gunakan tautan atau kode di halaman ini sebelum Anda mendaftar.", "tl": "Mahalaga: Maraming welcome bonus ang available lamang kapag nag-sign up ka sa pamamagitan ng referral link o naglagay ka ng referral code. Kung magsa-sign up ka nang wala nito, maaari mong hindi makuha ang welcome bonus — palaging gamitin ang link o code sa pahinang ito bago ka magrehistro.", "zh-hans": "重要提示：许多迎新奖金只有通过推荐链接注册或输入推荐码才能获得。如果不使用推荐链接或推荐码注册，您可能会完全错过迎新奖金——注册前请务必使用本页的链接或推荐码。"};
  const mbOfferHost = ["banks.mybonus.ca","cashback.mybonus.ca","drivers.mybonus.ca","phone.mybonus.ca","superpatch.mybonus.ca","vape.mybonus.ca"].includes(url.hostname);
  const mbOfferMain = isMain && (rest.length===0 || ["offers","wealthsimple","compare","seasonal","credit-cards","about","links","newcomers","free-money-checklist"].includes(rest[0]));
  const welcomeBanner = (mbOfferHost || mbOfferMain)
    ? `<div data-mb-welcome role="note" style="background:#FFF3D6;color:#1A1A1A !important;-webkit-text-fill-color:#1A1A1A !important;border-bottom:3px solid #B3001B;padding:14px 16px;font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;font-size:16px;font-weight:700;line-height:1.5;text-align:center">⚠️ ${MB_WELCOME[lang]||MB_WELCOME.en}</div>`
    : "";
  const core = isMain && rest.length === 1 && ["offers","tools","wealthsimple"].includes(rest[0]) ? "/" + rest[0] + "/" : null;
  const section = isMain && rest.length === 1 && ["compare","newcomers","seasonal","guides","practice-tests","free-money-checklist"].includes(rest[0]) ? "/" + rest[0] + "/" : null;
  const langUrl = (code) => {
    if (core) return "https://mybonus.ca" + (code === "en" ? "" : "/" + code) + core;
    if (section) return "https://mybonus.ca" + (code === "en" ? "" : "/" + code) + section;
    return "https://mybonus.ca/" + (code === "en" ? "" : code + "/");
  };
  const newOptions = MB_NEW_LANGS.map((c) =>
    `<option value="${langUrl(c)}"${lang === c ? " selected" : ""}>${MB_LANG_NAMES[c]}</option>`).join("");
  const newLinks = MB_NEW_LANGS.map((c) =>
    ` <a href="${langUrl(c)}" hreflang="${c}">${MB_LANG_NAMES[c]}</a>`).join("");
  const fullSelector = `<label data-mb-langpick style="display:inline-flex;align-items:center;gap:6px;margin:8px;font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif"><span aria-hidden="true">🌐</span> <select class="langpick" aria-label="Language" onchange="if(this.value)location.href=this.value" style="background:#ffffff;color:#1A1A1A;border:2px solid #7A0013;border-radius:8px;padding:7px 10px;font-size:15px;font-weight:700;max-width:70vw">`
    + Object.keys(MB_LANG_NAMES).map((c) =>
      `<option value="${langUrl(c)}"${lang === c ? " selected" : ""}>${MB_LANG_NAMES[c]}</option>`).join("")
    + `</select></label>`;
  let hasLangMenu = false;
  let headerDone = false;
  const mbTransformed = new HTMLRewriter()
    .on("select", { element(el) {
      const cls = el.getAttribute("class") || "";
      const aria = el.getAttribute("aria-label") || "";
      if (cls.includes("langpick") || aria === "Language") {
        hasLangMenu = true;
        el.append(newOptions, { html: true });
      }
    } })
    .on(".langs", { element(el) {
      hasLangMenu = true;
      el.append(newLinks, { html: true });
    } })
    .on("header", { element(el) {
      if (headerDone) return;
      headerDone = true;
      el.onEndTag((end) => { if (!hasLangMenu) end.before(fullSelector, { html: true }); });
    } })
    .on("body", { element(el) { el.prepend('<style data-mb-contrast>body a.btn,body .btn,body button.calc,body button.act,body .btn2,body .actions a,body a[style*="color:#fff" i],body a[style*="color: #fff" i],body a[style*="background:#0B6B4F" i],body a[style*="background: #0B6B4F" i],body a[style*="background:#146B3A" i],body a[style*="background:#B3001B" i],body a[style*="background:#7A0013" i],body a[style*="background:#0B2A4A" i]{color:#ffffff !important;-webkit-text-fill-color:#ffffff !important}body a[style*="background:#fff" i],body a[style*="background: #fff" i],body a[style*="background:#ffffff" i]{color:#7A0013 !important;-webkit-text-fill-color:#7A0013 !important}body a[style*="background:#FFD23F" i]{color:#1A1A1A !important;-webkit-text-fill-color:#1A1A1A !important}body .city-guides a[style],body .city-guides a{color:#ffffff !important;-webkit-text-fill-color:#ffffff !important}body a.btn.primary,body a.btn.light,body .btn.primary,body .btn.light,body article a.btn.secondary,body .promo a.btn.secondary{color:#7A0013 !important;-webkit-text-fill-color:#7A0013 !important}body a.btn:has(>.ico):not(.main):not(.green),body a.btn:has(>.ico):not(.main):not(.green) span:not(.ico){color:#7A0013 !important;-webkit-text-fill-color:#7A0013 !important}body .codebox a[style]:not(.btn),body .codebox a:not(.btn){color:#0B2A4A !important;-webkit-text-fill-color:#0B2A4A !important}body .amt,body .num{color:#B3001B !important;-webkit-text-fill-color:#B3001B !important}body .meta{color:#8A5A00 !important;-webkit-text-fill-color:#8A5A00 !important}body .mark{background-image:linear-gradient(rgba(0,0,0,.45),rgba(0,0,0,.45)),linear-gradient(135deg,var(--a,#7A0013),var(--b,#0B2A4A)) !important;color:#ffffff !important;-webkit-text-fill-color:#ffffff !important}body .brand-mark{color:#B3001B !important;-webkit-text-fill-color:#B3001B !important}body:has(a.btn>.ico) .grid a.btn{color:#7A0013 !important;-webkit-text-fill-color:#7A0013 !important}body .detail-guides-links{background:#7A0013 !important}body .detail-guides-links a{color:#ffffff !important;-webkit-text-fill-color:#ffffff !important}body footer a:not(.btn){color:#ffffff !important;-webkit-text-fill-color:#ffffff !important}body:has(a.btn>.ico) footer a:not(.btn){color:#7A0013 !important;-webkit-text-fill-color:#7A0013 !important}body .pp-all a[aria-current="page"]{color:#ffffff !important;-webkit-text-fill-color:#ffffff !important}</style>' + topNav + quick + welcomeBanner, { html: true }); el.append(pill, { html: true }); } })
    .transform(res);
  let mbHtml = await mbTransformed.text();
  const mbAudited = mbAudit(url, mbHtml);
  if (mbAudited === null) {
    return new Response("<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"utf-8\"><meta name=\"robots\" content=\"noindex\"><title>404 — Page not found | MyBonus.ca</title></head><body style=\"font-family:system-ui,sans-serif;max-width:640px;margin:60px auto;padding:20px\"><h1>404 — Page not found</h1><p>This page does not exist. <a href=\"https://mybonus.ca/\">Go to MyBonus.ca</a></p></body></html>", { status: 404, headers: { "content-type": "text/html; charset=utf-8", "x-robots-tag": "noindex" } });
  }
  const mbHeaders = new Headers(mbTransformed.headers);
  mbHeaders.delete("content-length");
  if (/\/(search)\/$/.test(url.pathname)) mbHeaders.set("x-robots-tag", "noindex, follow");
  return new Response(mbSeo(url, mbAudited), { status: mbTransformed.status, headers: mbHeaders });
}
