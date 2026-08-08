import React, { useState, useRef, useMemo } from "react";
import {
  Home, Bell, MessageCircle, Trophy, Coins, Star, Camera, Image as ImageIcon,
  Check, X, Volume2, ArrowLeft, LogOut, Settings, Music2, Headphones,
  ShieldCheck, Users, BarChart3, UploadCloud, Plus, Sparkles, ClipboardList,
  CalendarClock, Play
} from "lucide-react";

/* ---------------------------------------------------------
   DESIGN TOKENS
--------------------------------------------------------- */
const YELLOW = "#FFD400";
const PINK = "#FF3366";
const GREEN = "#00C48C";
const BLUE = "#1E9FFF";
const BG = "#0d0d12";
const CARD = "#16161d";

const GROUPS = ["1-guruh", "2-guruh", "3-guruh", "4-guruh"];
const ADMIN_NAME = "Husanboy Qosimov";
const ADMIN_PASS = "Xusanboy2005";

/* ---------------------------------------------------------
   MOCK SEED DATA
--------------------------------------------------------- */
const seedVocab = {
  "1-guruh": [
    { uz: "kitob", en: "book", lat: "buk" },
    { uz: "stol", en: "table", lat: "teybl" },
    { uz: "quyosh", en: "sun", lat: "san" },
    { uz: "suv", en: "water", lat: "vootr" },
    { uz: "do'st", en: "friend", lat: "frend" },
    { uz: "uy", en: "house", lat: "haus" },
    { uz: "ovqat", en: "food", lat: "fud" },
    { uz: "vaqt", en: "time", lat: "taym" },
  ],
  "2-guruh": [
    { uz: "muvaffaqiyat", en: "success", lat: "sakses" },
    { uz: "imkoniyat", en: "opportunity", lat: "opartyuniti" },
    { uz: "tajriba", en: "experience", lat: "ikspiriens" },
    { uz: "maqsad", en: "goal", lat: "goul" },
    { uz: "sabr", en: "patience", lat: "peyshens" },
    { uz: "g'alaba", en: "victory", lat: "viktori" },
  ],
  "3-guruh": [
    { uz: "iqtisodiyot", en: "economy", lat: "ikonomi" },
    { uz: "muhandis", en: "engineer", lat: "enjinir" },
    { uz: "tadqiqot", en: "research", lat: "risorch" },
    { uz: "rivojlanish", en: "development", lat: "divelopment" },
  ],
  "4-guruh": [
    { uz: "diplomatiya", en: "diplomacy", lat: "diplomasi" },
    { uz: "mustaqillik", en: "independence", lat: "independens" },
    { uz: "salohiyat", en: "potential", lat: "potenshl" },
    { uz: "murakkab", en: "complex", lat: "kompleks" },
  ],
};

function genTest(vocab) {
  return vocab.map((w, i) => {
    const distractors = vocab.filter((_, j) => j !== i).map((x) => x.en);
    const shuffled = [w.en, ...distractors.sort(() => 0.5 - Math.random()).slice(0, 3)].sort(
      () => 0.5 - Math.random()
    );
    return { q: w.uz, options: shuffled, answer: w.en };
  });
}

const seedMedia = [
  { id: 1, title: "First Week", type: "podcast", level: "Beginner", price: 0, group: "all" },
  { id: 2, title: "Food & Vocab", type: "podcast", level: "Beginner", price: 0, group: "all" },
  { id: 3, title: "Shape of You", type: "music", level: "Intermediate", price: 60, group: "all" },
  { id: 4, title: "Count on Me", type: "music", level: "Elementary", price: 45, group: "all" },
  { id: 5, title: "The Survivor", type: "podcast", level: "Elementary", price: 0, group: "all" },
];

const mockStudents = [
  { id: "s1", name: "Sherzodbek Isayev", group: "1-guruh", coins: 2680, vocabDoneToday: true },
  { id: "s2", name: "Ozoda Ibrohimova", group: "1-guruh", coins: 2540, vocabDoneToday: true },
  { id: "s3", name: "Anvarbek Vohidov", group: "2-guruh", coins: 2415, vocabDoneToday: false },
  { id: "s4", name: "Rumayso Ruzibayeva", group: "2-guruh", coins: 2100, vocabDoneToday: true },
  { id: "s5", name: "Farruhbek Toshpulatov", group: "3-guruh", coins: 1890, vocabDoneToday: false },
  { id: "s6", name: "Kamila Karimova", group: "3-guruh", coins: 1755, vocabDoneToday: false },
  { id: "s7", name: "Dostonbek Po'latov", group: "4-guruh", coins: 1590, vocabDoneToday: true },
  { id: "s8", name: "Shahrizoda Halimbekova", group: "4-guruh", coins: 1340, vocabDoneToday: false },
];

/* ---------------------------------------------------------
   UTILS
--------------------------------------------------------- */
function speak(text) {
  try {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-US";
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  } catch (e) {}
}

/* ---------------------------------------------------------
   SMALL UI PRIMITIVES
--------------------------------------------------------- */
function TopBar({ title, onBack, right }) {
  return (
    <div style={{
      display: "flex", alignItems: "center", padding: "16px",
      background: CARD, borderBottom: `1px solid #222`
    }}>
      {onBack && (
        <button onClick={onBack} style={{ background: "none", border: "none", color: "#fff", marginRight: 12, cursor: "pointer" }}>
          <ArrowLeft size={22} />
        </button>
      )}
      <span style={{ flex: 1, fontWeight: 700, fontSize: 18, color: "#fff" }}>{title}</span>
      {right}
    </div>
  );
}

function Card({ className = "", children, style, onClick }) {
  return (
    <div
      onClick={onClick}
      style={{
        background: CARD, borderRadius: 16, padding: 16,
        marginBottom: 12, cursor: onClick ? "pointer" : "default",
        ...style
      }}
    >
      {children}
    </div>
  );
}

function Pill({ active, children, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        padding: "6px 16px", borderRadius: 20, border: "none",
        background: active ? YELLOW : "#222",
        color: active ? "#000" : "#aaa",
        fontWeight: 600, fontSize: 13, cursor: "pointer", marginRight: 8
      }}
    >
      {children}
    </button>
  );
}

function CoinBadge({ coins }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 4, background: "#222", borderRadius: 20, padding: "4px 12px", color: YELLOW, fontWeight: 700, fontSize: 14 }}>
      🪙 {coins}
    </span>
  );
}

function BottomNav({ tabs, active, onChange }) {
  return (
    <div style={{
      display: "flex", background: CARD, borderTop: "1px solid #222",
      position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 100
    }}>
      {tabs.map((t) => {
        const Icon = t.icon;
        const isActive = active === t.key;
        return (
          <button key={t.key} onClick={() => onChange(t.key)} style={{
            flex: 1, border: "none", background: "none", padding: "10px 0",
            display: "flex", flexDirection: "column", alignItems: "center",
            color: isActive ? YELLOW : "#555", cursor: "pointer", gap: 2
          }}>
            <Icon size={20} />
            <span style={{ fontSize: 10 }}>{t.label}</span>
          </button>
        );
      })}
    </div>
  );
}

/* ---------------------------------------------------------
   AVATAR PICKER
--------------------------------------------------------- */
function AvatarPickerFlow({ onPicked }) {
  const [step, setStep] = useState("ask");
  const camRef = useRef(null);
  const galRef = useRef(null);

  async function requestAndContinue() {
    try {
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        stream.getTracks().forEach((t) => t.stop());
      }
    } catch (e) {}
    setStep("choose");
  }

  if (step === "ask") {
    return (
      <div style={{ padding: 16, textAlign: "center" }}>
        <p style={{ color: "#ccc", marginBottom: 16 }}>Rasm olish uchun kamera ruxsatini bering</p>
        <button onClick={requestAndContinue} style={{
          background: YELLOW, color: "#000", border: "none", borderRadius: 12,
          padding: "10px 24px", fontWeight: 700, cursor: "pointer"
        }}>Davom etish</button>
      </div>
    );
  }

  return (
    <div style={{ display: "flex", gap: 12, justifyContent: "center", padding: 16 }}>
      <input ref={camRef} type="file" accept="image/*" capture="user" style={{ display: "none" }}
        onChange={(e) => { if (e.target.files[0]) onPicked(URL.createObjectURL(e.target.files[0])); }} />
      <input ref={galRef} type="file" accept="image/*" style={{ display: "none" }}
        onChange={(e) => { if (e.target.files[0]) onPicked(URL.createObjectURL(e.target.files[0])); }} />
      <button onClick={() => camRef.current.click()} style={{
        background: "#222", color: "#fff", border: "none", borderRadius: 12,
        padding: "12px 20px", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 6
      }}>
        <Camera size={24} color={YELLOW} />
        <span>Kamera</span>
      </button>
      <button onClick={() => galRef.current.click()} style={{
        background: "#222", color: "#fff", border: "none", borderRadius: 12,
        padding: "12px 20px", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 6
      }}>
        <ImageIcon size={24} color={BLUE} />
        <span>Galereya</span>
      </button>
    </div>
  );
}

/* ---------------------------------------------------------
   LOGIN
--------------------------------------------------------- */
function LoginScreen({ students, onLogin }) {
  const [mode, setMode] = useState("student"); // student | admin
  const [name, setName] = useState("");
  const [pass, setPass] = useState("");
  const [err, setErr] = useState("");

  function doLogin() {
    setErr("");
    if (mode === "admin") {
      if (name === ADMIN_NAME && pass === ADMIN_PASS) {
        onLogin({ role: "admin", user: { name: ADMIN_NAME } });
      } else {
        setErr("Login yoki parol noto'g'ri");
      }
      return;
    }
    const found = students.find(
      (s) => s.name.toLowerCase() === name.toLowerCase() && s.password === pass
    );
    if (found) {
      onLogin({ role: "student", user: found });
    } else {
      setErr("Ism yoki parol noto'g'ri");
    }
  }

  return (
    <div style={{ minHeight: "100vh", background: BG, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 24 }}>
      <div style={{ fontSize: 40, marginBottom: 8 }}>🎓</div>
      <h1 style={{ color: YELLOW, fontWeight: 800, fontSize: 26, marginBottom: 4 }}>Enzo English</h1>
      <p style={{ color: "#777", marginBottom: 32, fontSize: 14 }}>O'quv platformasi</p>

      <div style={{ display: "flex", gap: 8, marginBottom: 24 }}>
        <Pill active={mode === "student"} onClick={() => setMode("student")}>O'quvchi</Pill>
        <Pill active={mode === "admin"} onClick={() => setMode("admin")}>Admin</Pill>
      </div>

      <div style={{ width: "100%", maxWidth: 360 }}>
        <input
          placeholder={mode === "admin" ? "Admin ismi" : "To'liq ismingiz"}
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ width: "100%", padding: "12px 16px", borderRadius: 12, border: "none", background: CARD, color: "#fff", marginBottom: 12, fontSize: 15, boxSizing: "border-box" }}
        />
        <input
          type="password"
          placeholder="Parol"
          value={pass}
          onChange={(e) => setPass(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && doLogin()}
          style={{ width: "100%", padding: "12px 16px", borderRadius: 12, border: "none", background: CARD, color: "#fff", marginBottom: 16, fontSize: 15, boxSizing: "border-box" }}
        />
        {err && <p style={{ color: PINK, marginBottom: 12, fontSize: 13 }}>{err}</p>}
        <button onClick={doLogin} style={{
          width: "100%", padding: "14px", borderRadius: 14, border: "none",
          background: YELLOW, color: "#000", fontWeight: 800, fontSize: 16, cursor: "pointer"
        }}>Kirish</button>
      </div>
      <p style={{ color: "#444", marginTop: 24, fontSize: 12 }}>Demo parol: demo</p>
    </div>
  );
}

/* ---------------------------------------------------------
   STUDENT: HOME
--------------------------------------------------------- */
function StudentHome({ user, teacher, vocabDoneToday, goto }) {
  return (
    <div style={{ padding: 16 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
        <img src={user.avatar} alt="" style={{ width: 50, height: 50, borderRadius: "50%", objectFit: "cover" }} />
        <div>
          <p style={{ color: "#aaa", fontSize: 12, margin: 0 }}>Xush kelibsiz,</p>
          <p style={{ color: "#fff", fontWeight: 700, fontSize: 16, margin: 0 }}>{user.name}</p>
        </div>
        <CoinBadge coins={user.coins} />
      </div>

      <Card style={{ background: `linear-gradient(135deg, ${YELLOW}22, ${CARD})`, border: `1px solid ${YELLOW}44` }}>
        <p style={{ color: YELLOW, fontWeight: 700, marginBottom: 8 }}>Bugungi vazifa</p>
        {vocabDoneToday
          ? <p style={{ color: GREEN }}>✅ Bajarildi! Zo'r!</p>
          : <p style={{ color: "#ccc", fontSize: 14 }}>Lug'atni o'rgan va testni bajaring</p>
        }
        {!vocabDoneToday && (
          <button onClick={() => goto("daily")} style={{
            marginTop: 8, background: YELLOW, border: "none", borderRadius: 10,
            padding: "8px 20px", fontWeight: 700, cursor: "pointer"
          }}>Boshlash →</button>
        )}
      </Card>

      <Card style={{ border: `1px solid ${BLUE}44` }}>
        <p style={{ color: BLUE, fontWeight: 700, marginBottom: 4 }}>O'qituvchi</p>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <img src={teacher.avatar} alt="" style={{ width: 36, height: 36, borderRadius: "50%" }} />
          <span style={{ color: "#ccc" }}>{teacher.name}</span>
        </div>
      </Card>

      <Card style={{ border: `1px solid ${GREEN}44` }} onClick={() => goto("results")}>
        <p style={{ color: GREEN, fontWeight: 700 }}>🏆 Reyting</p>
        <p style={{ color: "#aaa", fontSize: 13 }}>O'z o'rningizni ko'ring</p>
      </Card>
    </div>
  );
}

/* ---------------------------------------------------------
   FLASHCARDS
--------------------------------------------------------- */
function FlashcardDeck({ vocab, onFinish }) {
  const [pool, setPool] = useState(vocab.map((v, i) => ({ ...v, id: i })));
  const [known, setKnown] = useState([]);
  const [round, setRound] = useState(1);
  const [flipped, setFlipped] = useState(false);
  const [anim, setAnim] = useState("");
  const [nextQueue, setNextQueue] = useState([]);

  const total = vocab.length;
  const current = pool[0];
  const progress = total ? Math.round((known.length / total) * 100) : 0;

  function coinsForRounds(r) {
    if (r <= 1) return 35;
    if (r <= 3) return 25;
    if (r <= 6) return 15;
    if (r <= 9) return 5;
    return 0;
  }

  function handleSwipe(dir) {
    if (!current) return;
    setAnim(dir);
    setTimeout(() => {
      const rest = pool.slice(1);
      if (dir === "right") setKnown((k) => [...k, current]);
      if (rest.length === 0) {
        const requeue = dir === "left" ? [...nextQueue, current] : nextQueue;
        if (requeue.length > 0) {
          setPool(requeue);
          setNextQueue([]);
          setRound((r) => r + 1);
        } else {
          onFinish(coinsForRounds(round), total);
        }
      } else {
        if (dir === "left") setNextQueue((q) => [...q, current]);
        setPool(rest);
      }
      setFlipped(false);
      setAnim("");
    }, 220);
  }

  if (!current) return null;

  return (
    <div style={{ padding: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
        <span style={{ color: "#aaa", fontSize: 13 }}>Round {round}</span>
        <span style={{ color: YELLOW, fontSize: 13 }}>{progress}% tayyor</span>
      </div>
      <div style={{ background: "#222", borderRadius: 6, height: 6, marginBottom: 20 }}>
        <div style={{ background: YELLOW, width: `${progress}%`, height: "100%", borderRadius: 6, transition: "width 0.3s" }} />
      </div>

      <div
        onClick={() => { setFlipped(!flipped); if (!flipped) speak(current.en); }}
        style={{
          background: CARD, borderRadius: 20, padding: 40, textAlign: "center",
          minHeight: 180, display: "flex", flexDirection: "column", alignItems: "center",
          justifyContent: "center", cursor: "pointer", border: `2px solid ${YELLOW}33`,
          transform: anim === "left" ? "translateX(-30px)" : anim === "right" ? "translateX(30px)" : "none",
          transition: "transform 0.2s",
          userSelect: "none"
        }}
      >
        {!flipped ? (
          <>
            <p style={{ color: "#aaa", fontSize: 12, marginBottom: 8 }}>O'zbekcha</p>
            <p style={{ color: "#fff", fontSize: 28, fontWeight: 700 }}>{current.uz}</p>
            <p style={{ color: "#555", fontSize: 12, marginTop: 12 }}>bosing →</p>
          </>
        ) : (
          <>
            <p style={{ color: "#aaa", fontSize: 12, marginBottom: 8 }}>English</p>
            <p style={{ color: YELLOW, fontSize: 28, fontWeight: 700 }}>{current.en}</p>
            <p style={{ color: "#aaa", fontSize: 14 }}>/{current.lat}/</p>
            <Volume2 size={16} color={BLUE} style={{ marginTop: 8 }} />
          </>
        )}
      </div>

      <div style={{ display: "flex", gap: 16, marginTop: 24, justifyContent: "center" }}>
        <button onClick={() => handleSwipe("left")} style={{
          flex: 1, padding: "14px", borderRadius: 14, border: `2px solid ${PINK}`,
          background: "transparent", color: PINK, fontWeight: 700, fontSize: 18, cursor: "pointer"
        }}>✗ Bilmadim</button>
        <button onClick={() => handleSwipe("right")} style={{
          flex: 1, padding: "14px", borderRadius: 14, border: `2px solid ${GREEN}`,
          background: "transparent", color: GREEN, fontWeight: 700, fontSize: 18, cursor: "pointer"
        }}>✓ Bildim</button>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------
   TEST BLOCK
--------------------------------------------------------- */
function TestBlock({ test, onFinish }) {
  const [i, setI] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [picked, setPicked] = useState(null);

  function coinsForScore(c, totalQ) {
    const ratio = totalQ ? c / totalQ : 0;
    if (ratio >= 25 / 30) return 35;
    if (ratio >= 20 / 30) return 25;
    if (ratio >= 15 / 30) return 10;
    if (ratio >= 10 / 30) return 5;
    return 0;
  }

  const q = test[i];
  if (!q) {
    return (
      <div style={{ padding: 32, textAlign: "center" }}>
        <p style={{ color: GREEN, fontSize: 24, fontWeight: 700 }}>🎉 Test tugadi!</p>
        <p style={{ color: "#ccc", marginTop: 8 }}>{correct}/{test.length} to'g'ri</p>
      </div>
    );
  }

  function choose(opt) {
    if (picked) return;
    setPicked(opt);
    const isRight = opt === q.answer;
    setTimeout(() => {
      const newCorrect = isRight ? correct + 1 : correct;
      setCorrect(newCorrect);
      if (i + 1 < test.length) {
        setI(i + 1);
        setPicked(null);
      } else {
        onFinish(coinsForScore(newCorrect, test.length));
      }
    }, 500);
  }

  return (
    <div style={{ padding: 16 }}>
      <p style={{ color: "#aaa", fontSize: 13, marginBottom: 4 }}>{i + 1}/{test.length}</p>
      <p style={{ color: "#fff", fontSize: 20, fontWeight: 700, marginBottom: 24 }}>{q.q}</p>
      {q.options.map((opt) => {
        let bg = "#222";
        if (picked === opt) bg = picked === q.answer ? GREEN : PINK;
        return (
          <button key={opt} onClick={() => choose(opt)} style={{
            width: "100%", padding: "12px 16px", marginBottom: 10,
            borderRadius: 12, border: "none", background: bg,
            color: "#fff", fontWeight: 600, fontSize: 15, cursor: "pointer", textAlign: "left"
          }}>{opt}</button>
        );
      })}
    </div>
  );
}

/* ---------------------------------------------------------
   STUDENT: DAILY TASK
--------------------------------------------------------- */
function DailyTask({ user, vocab, test, onCompleteVocab, onCompleteTest, vocabDoneToday, testDoneToday, addCoins, onBack }) {
  const [stage, setStage] = useState(vocabDoneToday ? (testDoneToday ? "done" : "test") : "flash");

  if (stage === "done") {
    return (
      <div style={{ padding: 32, textAlign: "center" }}>
        <TopBar title="Kunlik vazifa" onBack={onBack} />
        <p style={{ color: GREEN, fontSize: 24, fontWeight: 700, marginTop: 32 }}>✅ Bajarildi!</p>
        <p style={{ color: "#aaa", marginTop: 8 }}>Bugungi vazifani tugatdingiz. Ertaga yana keling!</p>
      </div>
    );
  }

  return (
    <div style={{ background: BG, minHeight: "100vh" }}>
      <TopBar title={stage === "flash" ? "Lug'at" : "Test"} onBack={onBack} />
      {stage === "flash" && (
        <FlashcardDeck
          vocab={vocab}
          onFinish={(coins, total) => {
            addCoins(coins, "Lug'at o'rganish");
            onCompleteVocab();
            setStage("test");
          }}
        />
      )}
      {stage === "test" && (
        <TestBlock
          test={test}
          onFinish={(coins) => {
            addCoins(coins, "Test");
            onCompleteTest();
            setStage("done");
          }}
        />
      )}
    </div>
  );
}

/* ---------------------------------------------------------
   STUDENT: MEDIA
--------------------------------------------------------- */
function MediaPage({ user, media, onBuy, onBack }) {
  const [tab, setTab] = useState("all");
  const filtered = media.filter((m) => tab === "all" || m.type === tab);

  return (
    <div style={{ background: BG, minHeight: "100vh" }}>
      <TopBar title="Media" onBack={onBack} />
      <div style={{ padding: "12px 16px", display: "flex" }}>
        <Pill active={tab === "all"} onClick={() => setTab("all")}>Barchasi</Pill>
        <Pill active={tab === "podcast"} onClick={() => setTab("podcast")}>Podcast</Pill>
        <Pill active={tab === "music"} onClick={() => setTab("music")}>Music</Pill>
      </div>
      <div style={{ padding: "0 16px" }}>
        {filtered.map((m) => {
          const bought = user.purchasedSongs?.includes(m.id) || m.price === 0;
          return (
            <Card key={m.id} style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ background: m.type === "music" ? PINK + "33" : BLUE + "33", borderRadius: 12, padding: 10 }}>
                {m.type === "music" ? <Music2 size={20} color={PINK} /> : <Headphones size={20} color={BLUE} />}
              </div>
              <div style={{ flex: 1 }}>
                <p style={{ color: "#fff", fontWeight: 600, margin: 0 }}>{m.title}</p>
                <p style={{ color: "#aaa", fontSize: 12, margin: 0 }}>{m.level}</p>
              </div>
              {bought ? (
                <button style={{ background: GREEN + "22", color: GREEN, border: "none", borderRadius: 8, padding: "6px 12px", cursor: "pointer", fontWeight: 600 }}>
                  <Play size={14} />
                </button>
              ) : (
                <button onClick={() => onBuy(m)} style={{
                  background: YELLOW + "22", color: YELLOW, border: "none", borderRadius: 8,
                  padding: "6px 12px", cursor: "pointer", fontWeight: 600, fontSize: 12
                }}>🪙 {m.price}</button>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------
   STUDENT: RESULTS
--------------------------------------------------------- */
function ResultsPage({ user, students, onBack }) {
  const [tab, setTab] = useState("overall");
  const list = useMemo(() => {
    const all = [...students].sort((a, b) => b.coins - a.coins);
    if (tab === "overall") return all;
    return all.filter((s) => s.group === user.group);
  }, [students, tab, user.group]);

  return (
    <div style={{ background: BG, minHeight: "100vh" }}>
      <TopBar title="Reyting" onBack={onBack} />
      <div style={{ padding: "12px 16px", display: "flex" }}>
        <Pill active={tab === "overall"} onClick={() => setTab("overall")}>Umumiy</Pill>
        <Pill active={tab === "group"} onClick={() => setTab("group")}>Guruhim</Pill>
      </div>
      <div style={{ padding: "0 16px" }}>
        {list.map((s, idx) => (
          <Card key={s.id} style={{ display: "flex", alignItems: "center", gap: 12, border: s.id === user.id ? `1px solid ${YELLOW}` : "none" }}>
            <span style={{ color: idx < 3 ? YELLOW : "#555", fontWeight: 700, width: 24 }}>#{idx + 1}</span>
            <img src={s.avatar} alt="" style={{ width: 36, height: 36, borderRadius: "50%" }} />
            <div style={{ flex: 1 }}>
              <p style={{ color: "#fff", margin: 0, fontWeight: 600 }}>{s.name}</p>
              <p style={{ color: "#555", fontSize: 12, margin: 0 }}>{s.group}</p>
            </div>
            <CoinBadge coins={s.coins} />
          </Card>
        ))}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------
   STUDENT: ACCOUNT
--------------------------------------------------------- */
function AccountPage({ user, teacher, onBack, onLogout, onAvatarChange }) {
  const [pickerOpen, setPickerOpen] = useState(false);
  return (
    <div style={{ background: BG, minHeight: "100vh" }}>
      <TopBar title="Profil" right={
        <button onClick={onLogout} style={{ background: "none", border: "none", color: PINK, cursor: "pointer" }}>
          <LogOut size={20} />
        </button>
      } />
      <div style={{ padding: 24, textAlign: "center" }}>
        <div style={{ position: "relative", display: "inline-block" }}>
          <img src={user.avatar} alt="" style={{ width: 90, height: 90, borderRadius: "50%", objectFit: "cover", border: `3px solid ${YELLOW}` }} />
          <button onClick={() => setPickerOpen(true)} style={{
            position: "absolute", bottom: 0, right: 0,
            background: YELLOW, border: "none", borderRadius: "50%", width: 28, height: 28,
            display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer"
          }}>
            <Camera size={14} color="#000" />
          </button>
        </div>
        <p style={{ color: "#fff", fontWeight: 700, fontSize: 18, marginTop: 12 }}>{user.name}</p>
        <p style={{ color: "#aaa", fontSize: 13 }}>{user.group}</p>
        <CoinBadge coins={user.coins} />
        {pickerOpen && (
          <div style={{ marginTop: 16, background: CARD, borderRadius: 16, padding: 16 }}>
            <AvatarPickerFlow onPicked={(url) => { onAvatarChange(url); setPickerOpen(false); }} />
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------
   ADMIN: DASHBOARD
--------------------------------------------------------- */
function AdminDashboard({ students, teacher }) {
  const done = students.filter((s) => s.vocabDoneToday).length;
  const notDone = students.length - done;
  const byGroup = GROUPS.map((g) => {
    const gs = students.filter((s) => s.group === g);
    return { g, done: gs.filter((s) => s.vocabDoneToday).length, total: gs.length };
  });

  return (
    <div style={{ padding: 16 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
        <img src={teacher.avatar} alt="" style={{ width: 50, height: 50, borderRadius: "50%" }} />
        <div>
          <p style={{ color: "#aaa", fontSize: 12, margin: 0 }}>Admin</p>
          <p style={{ color: "#fff", fontWeight: 700, margin: 0 }}>{teacher.name}</p>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 16 }}>
        <Card style={{ textAlign: "center", border: `1px solid ${GREEN}44` }}>
          <p style={{ color: GREEN, fontSize: 28, fontWeight: 800 }}>{done}</p>
          <p style={{ color: "#aaa", fontSize: 12, margin: 0 }}>Bajarishdi</p>
        </Card>
        <Card style={{ textAlign: "center", border: `1px solid ${PINK}44` }}>
          <p style={{ color: PINK, fontSize: 28, fontWeight: 800 }}>{notDone}</p>
          <p style={{ color: "#aaa", fontSize: 12, margin: 0 }}>Bajarmadi</p>
        </Card>
      </div>

      {byGroup.map(({ g, done: d, total }) => (
        <Card key={g}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
            <span style={{ color: "#fff", fontWeight: 600 }}>{g}</span>
            <span style={{ color: YELLOW }}>{d}/{total}</span>
          </div>
          <div style={{ background: "#222", borderRadius: 6, height: 8 }}>
            <div style={{ background: YELLOW, width: total ? `${(d / total) * 100}%` : "0%", height: "100%", borderRadius: 6, transition: "width 0.3s" }} />
          </div>
        </Card>
      ))}

      <p style={{ color: "#333", fontSize: 12, textAlign: "center", marginTop: 24 }}>Jami o'quvchilar: {students.length}</p>
    </div>
  );
}

/* ---------------------------------------------------------
   ADMIN: VOCAB MANAGER
--------------------------------------------------------- */
function AdminVocabManager({ vocabByGroup, setVocabByGroup }) {
  const [group, setGroup] = useState("1-guruh");
  const vocab = vocabByGroup[group] || [];

  function addWord() {
    const uz = prompt("O'zbekcha:");
    const en = prompt("English:");
    const lat = prompt("Transkripsiya:");
    if (uz && en && lat) {
      setVocabByGroup((prev) => ({
        ...prev,
        [group]: [...(prev[group] || []), { uz, en, lat }],
      }));
    }
  }

  function removeWord(idx) {
    setVocabByGroup((prev) => ({
      ...prev,
      [group]: prev[group].filter((_, i) => i !== idx),
    }));
  }

  return (
    <div style={{ padding: 16 }}>
      <div style={{ display: "flex", flexWrap: "wrap", marginBottom: 16 }}>
        {GROUPS.map((g) => <Pill key={g} active={group === g} onClick={() => setGroup(g)}>{g}</Pill>)}
      </div>
      {vocab.map((w, idx) => (
        <Card key={idx} style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ flex: 1 }}>
            <p style={{ color: "#fff", margin: 0, fontWeight: 600 }}>{w.uz} → {w.en}</p>
            <p style={{ color: "#aaa", fontSize: 12, margin: 0 }}>/{w.lat}/</p>
          </div>
          <button onClick={() => removeWord(idx)} style={{ background: PINK + "22", border: "none", color: PINK, borderRadius: 8, padding: "6px 10px", cursor: "pointer" }}>
            <X size={14} />
          </button>
        </Card>
      ))}
      <button onClick={addWord} style={{
        display: "flex", alignItems: "center", gap: 8, background: GREEN + "22",
        border: `1px solid ${GREEN}44`, color: GREEN, borderRadius: 12,
        padding: "10px 20px", cursor: "pointer", fontWeight: 600, marginTop: 8
      }}>
        <Plus size={16} /> So'z qo'shish
      </button>
    </div>
  );
}

/* ---------------------------------------------------------
   ADMIN: DAILY (Vocab + Media manage combined)
--------------------------------------------------------- */
function AdminDaily({ vocabByGroup, setVocabByGroup, media, setMedia }) {
  const [tab, setTab] = useState("vocab");

  function addMedia() {
    const title = prompt("Nomi:");
    const type = prompt("turi (podcast / music):");
    const level = prompt("daraja:");
    const price = parseInt(prompt("narxi (0 = bepul):") || "0", 10);
    if (title && type) {
      setMedia((prev) => [...prev, { id: Date.now(), title, type, level, price, group: "all" }]);
    }
  }

  return (
    <div style={{ background: BG, minHeight: "100vh" }}>
      <TopBar title="Boshqaruv" />
      <div style={{ padding: "12px 16px", display: "flex" }}>
        <Pill active={tab === "vocab"} onClick={() => setTab("vocab")}>Lug'at</Pill>
        <Pill active={tab === "media"} onClick={() => setTab("media")}>Media</Pill>
      </div>
      {tab === "vocab" && <AdminVocabManager vocabByGroup={vocabByGroup} setVocabByGroup={setVocabByGroup} />}
      {tab === "media" && (
        <div style={{ padding: 16 }}>
          {media.map((m) => (
            <Card key={m.id} style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ flex: 1 }}>
                <p style={{ color: "#fff", margin: 0, fontWeight: 600 }}>{m.title}</p>
                <p style={{ color: "#aaa", fontSize: 12, margin: 0 }}>{m.type} · {m.level} · {m.price === 0 ? "Bepul" : `🪙 ${m.price}`}</p>
              </div>
            </Card>
          ))}
          <button onClick={addMedia} style={{
            display: "flex", alignItems: "center", gap: 8, background: BLUE + "22",
            border: `1px solid ${BLUE}44`, color: BLUE, borderRadius: 12,
            padding: "10px 20px", cursor: "pointer", fontWeight: 600, marginTop: 8
          }}>
            <Plus size={16} /> Media qo'shish
          </button>
        </div>
      )}
    </div>
  );
}

/* ---------------------------------------------------------
   ADMIN: ACCOUNT
--------------------------------------------------------- */
function AdminAccount({ teacher, onAvatarChange, onLogout, onBack }) {
  const [pickerOpen, setPickerOpen] = useState(false);
  return (
    <div style={{ background: BG, minHeight: "100vh" }}>
      <TopBar title="Admin profil" right={
        <button onClick={onLogout} style={{ background: "none", border: "none", color: PINK, cursor: "pointer" }}>
          <LogOut size={20} />
        </button>
      } />
      <div style={{ padding: 24, textAlign: "center" }}>
        <div style={{ position: "relative", display: "inline-block" }}>
          <img src={teacher.avatar} alt="" style={{ width: 90, height: 90, borderRadius: "50%", objectFit: "cover", border: `3px solid ${YELLOW}` }} />
          <button onClick={() => setPickerOpen(true)} style={{
            position: "absolute", bottom: 0, right: 0,
            background: YELLOW, border: "none", borderRadius: "50%", width: 28, height: 28,
            display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer"
          }}>
            <Camera size={14} color="#000" />
          </button>
        </div>
        <p style={{ color: "#fff", fontWeight: 700, fontSize: 18, marginTop: 12 }}>{teacher.name}</p>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "#222", borderRadius: 20, padding: "4px 14px", marginTop: 4 }}>
          <ShieldCheck size={14} color={GREEN} />
          <span style={{ color: GREEN, fontSize: 13, fontWeight: 600 }}>Administrator</span>
        </div>
        {pickerOpen && (
          <div style={{ marginTop: 16, background: CARD, borderRadius: 16, padding: 16 }}>
            <AvatarPickerFlow onPicked={(url) => { onAvatarChange(url); setPickerOpen(false); }} />
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------
   ROOT APP
--------------------------------------------------------- */
export default function App() {
  const [session, setSession] = useState(null);
  const [students, setStudents] = useState(
    mockStudents.map((s) => ({
      ...s,
      password: "demo",
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${s.name}`,
      vocabLearnedThisMonth: Math.floor(Math.random() * 40) + 10,
      purchasedSongs: [],
      coinHistory: [],
    }))
  );
  const [teacher, setTeacher] = useState({
    name: ADMIN_NAME,
    avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${ADMIN_NAME}`,
  });
  const [vocabByGroup, setVocabByGroup] = useState(seedVocab);
  const [media, setMedia] = useState(seedMedia);
  const [screen, setScreen] = useState("home");
  const [testDoneToday, setTestDoneToday] = useState(false);

  const currentStudent = session && session.role === "student"
    ? students.find((s) => s.id === session.user.id) : null;
  const groupVocab = currentStudent ? (vocabByGroup[currentStudent.group] || []) : [];
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const test = useMemo(() => genTest(groupVocab), [groupVocab.length, currentStudent && currentStudent.group]);

  function updateStudent(id, patch) {
    setStudents((prev) => prev.map((s) => (s.id === id ? { ...s, ...(typeof patch === "function" ? patch(s) : patch) } : s)));
  }

  function addCoins(amount, label) {
    if (!currentStudent) return;
    updateStudent(currentStudent.id, (s) => ({
      coins: s.coins + amount,
      coinHistory: [...s.coinHistory, { label, amount }],
    }));
  }

  function handleBuy(m) {
    if (!currentStudent || currentStudent.coins < m.price) return;
    updateStudent(currentStudent.id, (s) => ({
      coins: s.coins - m.price,
      purchasedSongs: [...s.purchasedSongs, m.id],
    }));
  }

  if (!session) {
    return <LoginScreen students={students} onLogin={(s) => { setSession(s); setScreen("home"); }} />;
  }

  if (session.role === "admin") {
    const tabs = [
      { key: "dashboard", label: "Bosh sahifa", icon: BarChart3 },
      { key: "daily", label: "Boshqaruv", icon: CalendarClock },
      { key: "account", label: "Profil", icon: Settings },
    ];
    return (
      <div style={{ background: BG, minHeight: "100vh", color: "#fff", paddingBottom: 70 }}>
        {screen === "dashboard" || screen === "home"
          ? <TopBar title="Admin Panel" />
          : null}
        {(screen === "dashboard" || screen === "home") && <AdminDashboard students={students} teacher={teacher} />}
        {screen === "daily" && (
          <AdminDaily
            vocabByGroup={vocabByGroup}
            setVocabByGroup={setVocabByGroup}
            media={media}
            setMedia={setMedia}
          />
        )}
        {screen === "account" && (
          <AdminAccount
            teacher={teacher}
            onAvatarChange={(url) => setTeacher((t) => ({ ...t, avatar: url }))}
            onLogout={() => setSession(null)}
          />
        )}
        <BottomNav tabs={tabs} active={screen === "home" ? "dashboard" : screen} onChange={(k) => setScreen(k)} />
      </div>
    );
  }

  // Student
  const tabs = [
    { key: "home", label: "Home", icon: Home },
    { key: "daily", label: "Vazifa", icon: ClipboardList },
    { key: "media", label: "Media", icon: Music2 },
    { key: "results", label: "Natija", icon: Trophy },
    { key: "account", label: "Profil", icon: Settings },
  ];

  return (
    <div style={{ background: BG, minHeight: "100vh", color: "#fff", paddingBottom: 70 }}>
      {screen === "home" && (
        <div>
          <TopBar title="Enzo English" />
          <StudentHome
            user={currentStudent}
            teacher={teacher}
            vocabDoneToday={currentStudent.vocabDoneToday}
            goto={setScreen}
          />
        </div>
      )}
      {screen === "daily" && (
        <DailyTask
          user={currentStudent}
          vocab={groupVocab}
          test={test}
          onCompleteVocab={() => updateStudent(currentStudent.id, { vocabDoneToday: true })}
          onCompleteTest={() => setTestDoneToday(true)}
          vocabDoneToday={currentStudent.vocabDoneToday}
          testDoneToday={testDoneToday}
          addCoins={addCoins}
          onBack={() => setScreen("home")}
        />
      )}
      {screen === "media" && (
        <MediaPage
          user={currentStudent}
          media={media}
          onBuy={handleBuy}
          onBack={() => setScreen("home")}
        />
      )}
      {screen === "results" && (
        <ResultsPage
          user={currentStudent}
          students={students}
          onBack={() => setScreen("home")}
        />
      )}
      {screen === "account" && (
        <AccountPage
          user={currentStudent}
          teacher={teacher}
          onBack={() => setScreen("home")}
          onLogout={() => setSession(null)}
          onAvatarChange={(url) => updateStudent(currentStudent.id, { avatar: url })}
        />
      )}
      <BottomNav tabs={tabs} active={screen} onChange={setScreen} />
    </div>
  );
}
