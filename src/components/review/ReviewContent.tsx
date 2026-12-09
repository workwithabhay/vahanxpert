"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import s from "./ReviewPage.module.css";

type Lang = "hi" | "en";
type Recipe = { o: number; q: number[]; c: number };

const GURL = "https://search.google.com/local/writereview?placeid=ChIJqdqRkm8dFDkRVwFPCGe7bG0";

const T = {
  hi: {
    t1: "अपना अनुभव बताइए",
    t2: "स्टार चुनिए, तैयार रिव्यू चुनिए, और Google पर डाल दीजिए — लिखने की ज़रूरत नहीं",
    s1: "कदम 1", s2: "कदम 2", s3: "कदम 3",
    q1: "आपको हमारा काम कैसा लगा?",
    q2: "आपने कौन सा काम करवाया?",
    q3: "क्या कमी रही? (जो सही हो वो चुनें)",
    q4: "एक रिव्यू पर टैप कीजिए — Google अपने आप खुलेगा",
    q5: "या खुद लिखिए / बदलिए, फिर नीचे लाल बटन दबाइए",
    more: "↻ और सुझाव दिखाओ",
    n1: "ये सिर्फ सुझाव हैं — अपने अनुभव के हिसाब से बदल लीजिए।",
    go: "📋 कॉपी करो और Google पर रिव्यू दो",
    go1: "👉 Google पर रिव्यू दो (रिव्यू कॉपी है)",
    copied: "✅ रिव्यू कॉपी हो गया! Google खुल रहा है…",
    gtxt: 'Google पर भी यही स्टार दबाइए, फिर Paste करके Post करें। चाहें तो 🎤 माइक दबाकर बोलकर भी लिख सकते हैं।',
    how: [
      "रिव्यू पर टैप करते ही Google खुलेगा",
      'वहाँ वही स्टार दबाइए, लिखने की जगह लंबा दबाकर "Paste" करें',
      '"Post" दबा दीजिए — धन्यवाद! 🙏',
    ],
    talk: "कोई परेशानी हुई हो तो सीधे बात करें:",
    r: ["", "बहुत खराब 😞", "खराब 😕", "ठीक-ठाक 😐", "अच्छा 🙂", "बहुत बढ़िया! 🤩"],
    w3: " का काम ठीक रहा।",
    wl: "काम: ",
  },
  en: {
    t1: "Share your experience",
    t2: "Tap stars, pick a ready review and post it on Google — no typing needed",
    s1: "Step 1", s2: "Step 2", s3: "Step 3",
    q1: "How was our work?",
    q2: "What work did you get done?",
    q3: "What went wrong? (pick what fits)",
    q4: "Tap a review — Google will open automatically",
    q5: "Or write / edit it yourself, then tap the red button below",
    more: "↻ Show more suggestions",
    n1: "These are only suggestions — edit them to match your experience.",
    go: "📋 Copy & review on Google",
    go1: "👉 Review on Google (text is copied)",
    copied: "✅ Review copied! Opening Google…",
    gtxt: "Tap the same stars on Google, then long-press the text box and Paste",
    how: [
      "Tapping a review opens Google",
      'Tap the same stars there and long-press to "Paste"',
      'Tap "Post" — thank you! 🙏',
    ],
    talk: "Had a problem? Talk to us directly:",
    r: ["", "Very bad 😞", "Bad 😕", "Okay 😐", "Good 🙂", "Excellent! 🤩"],
    w3: " was okay.",
    wl: "Work: ",
  },
};

// [key, hi, en]
const WORK: [string, string, string][] = [
  ["service", "कार सर्विस", "Car service"],
  ["mech", "इंजन / मैकेनिकल", "Engine / mechanical"],
  ["dent", "डेंटिंग-पेंटिंग", "Denting-painting"],
  ["ac", "AC सर्विस", "AC service"],
  ["claim", "इंश्योरेंस क्लेम", "Insurance claim"],
  ["align", "अलाइनमेंट-बैलेंसिंग", "Alignment-balancing"],
  ["parts", "स्पेयर पार्ट्स", "Spare parts"],
  ["elec", "बैटरी / इलेक्ट्रिकल", "Battery / electrical"],
];

// [key, label hi, label en, sentence hi, sentence en]
const ISSUES: [string, string, string, string, string][] = [
  ["late", "देर से मिली", "Delivery was late", "गाड़ी तय समय पर नहीं मिली।", "The car was not ready on the promised time."],
  ["price", "बिल ज़्यादा", "Bill too high", "बिल उम्मीद से ज़्यादा आया, पहले सही अंदाज़ा नहीं दिया गया।", "The bill was higher than expected and no clear estimate was given first."],
  ["quality", "काम ठीक नहीं", "Work not right", "काम से संतुष्ट नहीं हूँ, प्रॉब्लम पूरी तरह ठीक नहीं हुई।", "I am not satisfied, the problem was not fully fixed."],
  ["talk", "बात ठीक से नहीं की", "Poor behaviour", "स्टाफ ने ठीक से बात नहीं की।", "The staff did not talk to me properly."],
  ["info", "जानकारी नहीं दी", "No updates", "काम के बारे में समय पर जानकारी नहीं दी गई।", "I was not kept updated about the work."],
];

// per work: [great hi, good hi, great en, good en]
const W: Record<string, string[]> = {
  service: ["सर्विस बहुत अच्छे से हुई, गाड़ी अब पहले से स्मूद चल रही है।", "सर्विस अच्छी हुई, गाड़ी ठीक चल रही है।", "The service was done really well, the car runs smoother now.", "The service was good and the car runs fine."],
  mech: ["इंजन की प्रॉब्लम जल्दी पकड़कर सही से ठीक कर दी।", "मैकेनिकल काम सही हुआ।", "They found the engine problem quickly and fixed it properly.", "The mechanical work was done properly."],
  dent: ["डेंटिंग-पेंटिंग का फिनिश एकदम नई गाड़ी जैसा है, कलर मैच भी परफेक्ट।", "डेंटिंग-पेंटिंग का काम अच्छा हुआ।", "The denting-painting finish looks like new and the colour match is perfect.", "The denting-painting work came out nice."],
  ac: ["AC सर्विस के बाद कूलिंग बहुत बढ़िया हो गई।", "AC अब अच्छी ठंडक दे रहा है।", "After the AC service the cooling is excellent.", "The AC is cooling well now."],
  claim: ["इंश्योरेंस क्लेम का पूरा काम इन्होंने खुद संभाला, मुझे भागदौड़ नहीं करनी पड़ी।", "इंश्योरेंस क्लेम में अच्छी मदद मिली।", "They handled the whole insurance claim, I did not have to run around.", "Got good help with the insurance claim."],
  align: ["अलाइनमेंट-बैलेंसिंग के बाद गाड़ी एकदम सीधी और आराम से चलती है।", "अलाइनमेंट के बाद गाड़ी ठीक चल रही है।", "After alignment and balancing the car drives straight and smooth.", "The car drives fine after the alignment."],
  parts: ["सही स्पेयर पार्ट्स मिले और फिटिंग भी बढ़िया हुई।", "स्पेयर पार्ट्स आसानी से मिल गए।", "Got the right spare parts and the fitting was great.", "Spare parts were easily available."],
  elec: ["बैटरी और इलेक्ट्रिकल की दिक्कत जल्दी ठीक हो गई।", "इलेक्ट्रिकल काम ठीक हुआ।", "The battery and electrical issue was fixed quickly.", "The electrical work was done fine."],
};

// Same index in hi and en = same meaning, so language switch converts exactly.
const P: Record<Lang, Record<string, string[]>> = {
  hi: {
    open5: ["VahanXpert, नोहर में बहुत बढ़िया अनुभव रहा।", "नोहर में गाड़ी के काम के लिए VahanXpert सबसे भरोसेमंद जगह है।", "आज VahanXpert से गाड़ी का काम करवाया, पूरी तरह संतुष्ट हूँ।", "VahanXpert की टीम ने दिल जीत लिया।"],
    q5: ["स्टाफ का व्यवहार बहुत अच्छा है और हर बात साफ-साफ समझाते हैं।", "गाड़ी समय पर तैयार मिली।", "काम में पूरी ईमानदारी दिखी, बेवजह का खर्चा नहीं बताया।", "मिस्त्री बहुत अनुभवी हैं।"],
    close5: ["सबको यहाँ आने की सलाह दूँगा। 👍", "नोहर और आसपास के सभी गाड़ी वालों के लिए बेस्ट गैराज।", "धन्यवाद VahanXpert टीम! 🙏"],
    open4: ["VahanXpert, नोहर में अच्छा अनुभव रहा।", "VahanXpert से काम करवाया, अच्छा लगा।"],
    q4: ["स्टाफ का व्यवहार अच्छा है।", "रेट भी ठीक लगे।", "थोड़ा इंतज़ार करना पड़ा, बाकी सब बढ़िया।"],
    close4: ["आगे भी यहीं आऊँगा।", "अच्छी सर्विस के लिए धन्यवाद।"],
    open3: ["VahanXpert, नोहर से गाड़ी का काम करवाया।", "काम ठीक-ठाक रहा।"],
    close3: ["कुछ चीज़ों में सुधार की ज़रूरत है।", "उम्मीद है अगली बार और बेहतर होगा।"],
    openL: ["VahanXpert, नोहर से गाड़ी का काम करवाया, अनुभव अच्छा नहीं रहा।", "इस बार की सर्विस से निराशा हुई।"],
    closeL: ["उम्मीद है आगे सुधार करेंगे।", "ग्राहक की बात पर ध्यान देना चाहिए।"],
  },
  en: {
    open5: ["Great experience at VahanXpert, Nohar.", "VahanXpert is the most trusted garage in Nohar.", "Got my car work done at VahanXpert today, fully satisfied.", "The VahanXpert team won my heart."],
    q5: ["Staff are very polite and explain everything clearly.", "The car was ready on time.", "Honest work, no unnecessary charges.", "The mechanics are very experienced."],
    close5: ["Highly recommended! 👍", "Best garage for car owners in and around Nohar.", "Thank you VahanXpert team! 🙏"],
    open4: ["Good experience at VahanXpert, Nohar.", "Got my car done at VahanXpert, liked it."],
    q4: ["Staff behaviour is good.", "Prices felt fair.", "Had to wait a little, rest was great."],
    close4: ["Will come again.", "Thanks for the good service."],
    open3: ["Got my car work done at VahanXpert, Nohar.", "The work was average."],
    close3: ["Some things need improvement.", "Hope it is better next time."],
    openL: ["Got my car work done at VahanXpert, Nohar, and the experience was not good.", "Disappointed with the service this time."],
    closeL: ["Hope they improve.", "They should listen to customers more."],
  },
};

const rnd = (n: number) => Math.floor(Math.random() * n);
const shuffleIdx = (n: number) => {
  const a = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) {
    const j = rnd(i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

function newRecipe(rating: number): Recipe {
  if (rating === 5) return { o: rnd(4), q: shuffleIdx(4).slice(0, 2), c: rnd(3) };
  if (rating === 4) return { o: rnd(2), q: [rnd(3)], c: rnd(2) };
  if (rating === 3) return { o: rnd(2), q: [], c: rnd(2) };
  return { o: rnd(2), q: [], c: rnd(2) };
}

function build(r: Recipe, rating: number, lang: Lang, work: string[], iss: string[]): string {
  const p = P[lang];
  const t = T[lang];
  const ix = lang === "hi" ? 0 : 2;
  const names = work.map((w) => WORK.find((x) => x[0] === w)![lang === "hi" ? 1 : 2]).join(", ");
  const bad = iss.map((i) => ISSUES.find((x) => x[0] === i)![lang === "hi" ? 3 : 4]);
  let parts: string[];
  if (rating === 5) {
    parts = [p.open5[r.o], ...work.map((w) => W[w][ix]), ...r.q.map((i) => p.q5[i]), p.close5[r.c]];
  } else if (rating === 4) {
    parts = [p.open4[r.o], ...work.map((w) => W[w][ix + 1]), p.q4[r.q[0]], p.close4[r.c]];
  } else if (rating === 3) {
    parts = [p.open3[r.o], work.length ? names + t.w3 : "", ...bad, p.close3[r.c]];
  } else {
    parts = [p.openL[r.o], work.length ? t.wl + names + (lang === "hi" ? "।" : ".") : "", ...bad, p.closeL[r.c]];
  }
  return parts.filter(Boolean).join(" ");
}

export default function ReviewContent() {
  const [lang, setLang] = useState<Lang>("hi");
  const [rating, setRating] = useState(0);
  const [work, setWork] = useState<string[]>([]);
  const [iss, setIss] = useState<string[]>([]);
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [picked, setPicked] = useState(-1);
  const [txt, setTxt] = useState("");
  const [edited, setEdited] = useState(false);
  const [done, setDone] = useState("");
  const [toast, setToast] = useState(false);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const t = T[lang];

  const gen = (rt: number) => [0, 1, 2].map(() => newRecipe(rt));
  const refresh = (rt: number, w: string[], is: string[]) => {
    setRecipes(gen(rt));
    setPicked(-1);
    setTxt("");
    setEdited(false);
    setDone("");
    setRating(rt);
    setWork(w);
    setIss(is);
  };

  const sugs = rating ? recipes.map((r) => build(r, rating, lang, work, iss)) : [];

  const changeLang = (l: Lang) => {
    setLang(l);
    // auto convert the chosen review into the new language (only if user did not edit it)
    if (picked >= 0 && !edited && rating) {
      setTxt(build(recipes[picked], rating, l, work, iss));
    }
    setDone("");
  };

  const onStar = (n: number) => refresh(n, work, n > 3 ? [] : iss);
  const onWork = (w: string) => {
    let nw = work.includes(w) ? work.filter((x) => x !== w) : [...work, w];
    if (nw.length > 2) nw = nw.slice(1);
    refresh(rating, nw, iss);
  };
  const onIssue = (i: string) =>
    refresh(rating, work, iss.includes(i) ? iss.filter((x) => x !== i) : [...iss, i]);

  const copy = async (v: string) => {
    try {
      await navigator.clipboard.writeText(v);
    } catch {
      const el = document.getElementById("rv-txt") as HTMLTextAreaElement | null;
      el?.select();
      try { document.execCommand("copy"); } catch { /* ignore */ }
    }
    setDone(T[lang].copied);
    setToast(true);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(false), 2600);
  };

  const onPick = (i: number) => {
    const v = sugs[i];
    setPicked(i);
    setTxt(v);
    setEdited(false);
    copy(v);
    setTimeout(() => { window.location.href = GURL; }, 700);
  };

  const onGo = () => {
    let v = txt.trim();
    if (!v && sugs.length) {
      v = sugs[0];
      setTxt(v);
    }
    copy(v);
    setTimeout(() => { window.location.href = GURL; }, 700);
  };

  return (
    <div className={s.page} lang={lang}>
      <header className={s.top}>
        <div className={s.lang} role="group" aria-label="Language">
          <button className={lang === "hi" ? s.on : ""} onClick={() => changeLang("hi")}>हिंदी</button>
          <button className={lang === "en" ? s.on : ""} onClick={() => changeLang("en")}>English</button>
        </div>
        <Link href="/" className={s.brand} aria-label="VahanXpert Home">
  VAHANXPERT · NOHAR
</Link>
        <h1>{t.t1}</h1>
        <p>{t.t2}</p>
      </header>

      <main className={s.wrap}>
        <section className={`${s.card} ${s.first}`}>
          <p className={s.step}>{t.s1}</p>
          <h2>{t.q1}</h2>
          <div className={s.stars} role="radiogroup" aria-label="Rating">
            {[1, 2, 3, 4, 5].map((i) => (
              <button
                key={i}
                role="radio"
                aria-checked={i === rating}
                aria-label={`${i} star`}
                className={i <= rating ? s.on : ""}
                onClick={() => onStar(i)}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2.6l2.9 6 6.6.8-4.9 4.6 1.3 6.5L12 17.3 6.1 20.5l1.3-6.5L2.5 9.4l6.6-.8z" />
                </svg>
              </button>
            ))}
          </div>
          <div className={s.rlabel}>{t.r[rating] || ""}</div>
        </section>

        {rating > 0 && (
          <section className={s.card}>
            <p className={s.step}>{t.s2}</p>
            <h2>{t.q2}</h2>
            <div className={s.chips}>
              {WORK.map((w) => (
                <button key={w[0]} className={`${s.chip} ${work.includes(w[0]) ? s.on : ""}`} onClick={() => onWork(w[0])}>
                  {lang === "hi" ? w[1] : w[2]}
                </button>
              ))}
            </div>
          </section>
        )}

        {rating > 0 && rating <= 3 && (
          <section className={s.card}>
            <h2>{t.q3}</h2>
            <div className={s.chips}>
              {ISSUES.map((w) => (
                <button key={w[0]} className={`${s.chip} ${iss.includes(w[0]) ? s.on : ""}`} onClick={() => onIssue(w[0])}>
                  {lang === "hi" ? w[1] : w[2]}
                </button>
              ))}
            </div>
          </section>
        )}

        {rating > 0 && (
          <section className={s.card}>
            <p className={s.step}>{t.s3}</p>
            <h2>{t.q4}</h2>
            <div className={s.sug}>
              {sugs.map((x, i) => (
                <button key={i} className={`${s.opt} ${i === picked ? s.on : ""}`} onClick={() => onPick(i)}>
                  {x}
                </button>
              ))}
            </div>
            <button className={s.more} onClick={() => refresh(rating, work, iss)}>{t.more}</button>
            <h2 style={{ marginTop: 8 }}>{t.q5}</h2>
            <textarea
              id="rv-txt"
              aria-label="Review text"
              value={txt}
              onChange={(e) => { setTxt(e.target.value); setEdited(true); }}
            />
            <p className={s.note}>{t.n1}</p>
            <div className={s.done} aria-live="polite">{done}</div>
            <div className={s.guide}>
              <b>{"★".repeat(rating || 5)}</b>
              <span>{t.gtxt}</span>
            </div>
            <ol className={s.how}>
              {t.how.map((h, i) => <li key={i}>{h}</li>)}
            </ol>
            <p className={s.talk}>
  {t.talk}{" "}
  <a href="tel:+917889977024">7889977024</a>,{" "}
  <a href="tel:+918930293896">8930293896</a>
</p>
          </section>
        )}

        {rating > 0 && (
          <div className={s.bar}>
            <button className={s.go} onClick={onGo}>{picked >= 0 ? t.go1 : t.go}</button>
          </div>
        )}

        <div className={`${s.toast} ${toast ? s.show : ""}`} role="status">{t.copied}</div>
        <footer className={s.footer}>
  VAHANXPERT · Sahwa Bypass, Nohar · 📞{" "}
  <a href="tel:+917889977024">7889977024</a>,{" "}
  <a href="tel:+918930293896">8930293896</a>
</footer>
      </main>
    </div>
  );
}