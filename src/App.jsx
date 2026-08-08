import React, { useState, useEffect, useRef } from 'react';
import {
  Home, BookOpen, Play, BarChart2, User, Settings,
  LogOut, Bell, ChevronRight, Star, Award, Check,
  X, Plus, Upload, Youtube, Image, Trash2, Edit2,
  Eye, EyeOff, Camera, Lock, Mail, Phone, Users,
  TrendingUp, MessageSquare, Volume2, ArrowLeft,
  ArrowRight, RotateCcw, CheckCircle, XCircle,
  Layers, Zap, Target, Clock
} from 'lucide-react';

// ─── Storage helpers ─────────────────────────────────────────────────────────
const storage = {
  get: (k, def = null) => {
    try { return JSON.parse(localStorage.getItem(k)) ?? def; } catch { return def; }
  },
  set: (k, v) => localStorage.setItem(k, JSON.stringify(v)),
};

// ─── Initial data ─────────────────────────────────────────────────────────────
const INITIAL_USERS = [
  {
    id: 1, name: 'Husanboy Qosimov', email: 'admin@ezno.uz',
    password: 'Xusanboy2005', role: 'admin', avatar: null,
    phone: '+998901234567',
  },
];

const INITIAL_TASKS = [];
const INITIAL_MEDIA = [];
const INITIAL_FLASHCARDS = [];
const INITIAL_TESTS = [];
const INITIAL_NOTIFICATIONS = [];

// ─── Auth Screen ──────────────────────────────────────────────────────────────
function AuthScreen({ onLogin }) {
  const [mode, setMode] = useState('login'); // login | register
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '', role: 'student' });
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [avatar, setAvatar] = useState(null);
  const fileRef = useRef();

  const users = storage.get('ea_users', INITIAL_USERS);

  const handleSubmit = () => {
    setError('');
    if (mode === 'login') {
      const user = users.find(u => u.email === form.email && u.password === form.password);
      if (!user) { setError("Email yoki parol noto'g'ri"); return; }
      onLogin(user);
    } else {
      if (!form.name || !form.email || !form.password) { setError('Barcha maydonlar to\'ldirilishi shart'); return; }
      if (users.find(u => u.email === form.email)) { setError('Bu email allaqachon ro\'yxatdan o\'tgan'); return; }
      const newUser = { id: Date.now(), ...form, avatar };
      const updated = [...users, newUser];
      storage.set('ea_users', updated);
      onLogin(newUser);
    }
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => setAvatar(ev.target.result);
    reader.readAsDataURL(file);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-purple-700 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8">
        {/* Logo */}
        <div className="text-center mb-6">
          <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-3">
            <Zap className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-gray-800">Ezno Academy</h1>
          <p className="text-gray-500 text-sm">O'quv platformasi</p>
        </div>

        {/* Tabs */}
        <div className="flex bg-gray-100 rounded-xl p-1 mb-6">
          {['login', 'register'].map(m => (
            <button key={m} onClick={() => { setMode(m); setError(''); }}
              className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${mode === m ? 'bg-white shadow text-blue-600' : 'text-gray-500'}`}>
              {m === 'login' ? 'Kirish' : 'Ro\'yxat'}
            </button>
          ))}
        </div>

        {/* Avatar (register only) */}
        {mode === 'register' && (
          <div className="flex flex-col items-center mb-4">
            <div onClick={() => fileRef.current.click()}
              className="w-20 h-20 rounded-full bg-gray-200 flex items-center justify-center cursor-pointer overflow-hidden border-2 border-blue-400 mb-1">
              {avatar ? <img src={avatar} className="w-full h-full object-cover" alt="avatar" /> : <Camera className="w-8 h-8 text-gray-400" />}
            </div>
            <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleAvatarChange} />
            <span className="text-xs text-gray-400">Rasm tanlang (ixtiyoriy)</span>
          </div>
        )}

        {/* Fields */}
        <div className="space-y-3">
          {mode === 'register' && (
            <>
              <InputField icon={<User />} placeholder="To'liq ism" value={form.name}
                onChange={v => setForm(f => ({ ...f, name: v }))} />
              <InputField icon={<Phone />} placeholder="Telefon" value={form.phone}
                onChange={v => setForm(f => ({ ...f, phone: v }))} />
              <div className="relative">
                <select value={form.role} onChange={e => setForm(f => ({ ...f, role: e.target.value }))}
                  className="w-full border border-gray-300 rounded-xl py-3 px-4 text-sm text-gray-700 appearance-none focus:outline-none focus:border-blue-500">
                  <option value="student">O'quvchi</option>
                  <option value="parent">Ota-ona</option>
                </select>
              </div>
            </>
          )}
          <InputField icon={<Mail />} placeholder="Email" type="email" value={form.email}
            onChange={v => setForm(f => ({ ...f, email: v }))} />
          <div className="relative">
            <div className="absolute left-3 top-3.5 text-gray-400 w-4 h-4"><Lock /></div>
            <input type={showPass ? 'text' : 'password'} placeholder="Parol"
              value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
              className="w-full border border-gray-300 rounded-xl py-3 pl-10 pr-10 text-sm focus:outline-none focus:border-blue-500" />
            <button onClick={() => setShowPass(!showPass)}
              className="absolute right-3 top-3.5 text-gray-400 w-4 h-4">
              {showPass ? <EyeOff /> : <Eye />}
            </button>
          </div>
        </div>

        {error && <p className="text-red-500 text-sm mt-3">{error}</p>}

        <button onClick={handleSubmit}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl mt-5 transition-colors">
          {mode === 'login' ? 'Kirish' : 'Ro\'yxatdan o\'tish'}
        </button>
      </div>
    </div>
  );
}

function InputField({ icon, placeholder, type = 'text', value, onChange }) {
  return (
    <div className="relative">
      <div className="absolute left-3 top-3.5 text-gray-400 w-4 h-4">{icon}</div>
      <input type={type} placeholder={placeholder} value={value}
        onChange={e => onChange(e.target.value)}
        className="w-full border border-gray-300 rounded-xl py-3 pl-10 pr-4 text-sm focus:outline-none focus:border-blue-500" />
    </div>
  );
}

// ─── Student App ──────────────────────────────────────────────────────────────
const STUDENT_TABS = [
  { id: 'home', label: 'Asosiy', icon: Home },
  { id: 'daily', label: 'Vazifalar', icon: BookOpen },
  { id: 'media', label: 'Media', icon: Play },
  { id: 'flashcards', label: 'Kartalar', icon: Layers },
  { id: 'tests', label: 'Testlar', icon: Target },
  { id: 'account', label: 'Profil', icon: User },
];

function StudentApp({ user, onLogout, onUpdateUser }) {
  const [tab, setTab] = useState('home');
  const [notifications, setNotifications] = useState(storage.get('ea_notifications', INITIAL_NOTIFICATIONS));

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm px-4 py-3 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
            <Zap className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-gray-800">Ezno Academy</span>
        </div>
        <button className="relative p-2">
          <Bell className="w-5 h-5 text-gray-600" />
          {notifications.length > 0 && (
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
          )}
        </button>
      </header>

      {/* Content */}
      <main className="flex-1 overflow-auto pb-20">
        {tab === 'home' && <StudentHome user={user} />}
        {tab === 'daily' && <StudentDaily user={user} />}
        {tab === 'media' && <StudentMedia />}
        {tab === 'flashcards' && <StudentFlashcards />}
        {tab === 'tests' && <StudentTests user={user} />}
        {tab === 'account' && <StudentAccount user={user} onLogout={onLogout} onUpdate={onUpdateUser} />}
      </main>

      {/* Bottom nav */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 flex z-10">
        {STUDENT_TABS.map(({ id, label, icon: Icon }) => (
          <button key={id} onClick={() => setTab(id)}
            className={`flex-1 flex flex-col items-center py-2 text-xs gap-0.5 transition-colors ${tab === id ? 'text-blue-600' : 'text-gray-400'}`}>
            <Icon className="w-5 h-5" />
            <span>{label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}

function StudentHome({ user }) {
  const tasks = storage.get('ea_tasks', INITIAL_TASKS);
  const myTasks = tasks.filter(t => !t.archived);
  const done = myTasks.filter(t => (t.completedBy || []).includes(user.id));
  const pct = myTasks.length ? Math.round((done.length / myTasks.length) * 100) : 0;

  return (
    <div className="p-4 space-y-4">
      {/* Welcome */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-5 text-white">
        <p className="text-blue-100 text-sm">Salom,</p>
        <h2 className="text-xl font-bold mt-0.5">{user.name} 👋</h2>
        <div className="mt-4">
          <div className="flex justify-between text-sm mb-1">
            <span>Bugungi vazifalar</span>
            <span>{pct}%</span>
          </div>
          <div className="bg-white/30 rounded-full h-2">
            <div className="bg-white rounded-full h-2 transition-all" style={{ width: `${pct}%` }} />
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: 'Vazifalar', val: myTasks.length, icon: BookOpen, color: 'blue' },
          { label: 'Bajarildi', val: done.length, icon: Check, color: 'green' },
          { label: 'Ball', val: done.length * 10, icon: Star, color: 'yellow' },
        ].map(({ label, val, icon: Icon, color }) => (
          <div key={label} className="bg-white rounded-xl p-3 text-center shadow-sm">
            <div className={`w-8 h-8 rounded-full bg-${color}-100 flex items-center justify-center mx-auto mb-1`}>
              <Icon className={`w-4 h-4 text-${color}-600`} />
            </div>
            <p className="text-xl font-bold text-gray-800">{val}</p>
            <p className="text-xs text-gray-500">{label}</p>
          </div>
        ))}
      </div>

      {/* Recent tasks */}
      <div className="bg-white rounded-xl shadow-sm p-4">
        <h3 className="font-semibold text-gray-800 mb-3">So'nggi vazifalar</h3>
        {myTasks.length === 0 ? (
          <p className="text-gray-400 text-sm text-center py-4">Hozircha vazifa yo'q</p>
        ) : (
          <div className="space-y-2">
            {myTasks.slice(0, 3).map(task => (
              <div key={task.id} className="flex items-center gap-3 py-2 border-b border-gray-50">
                <div className={`w-2 h-2 rounded-full ${(task.completedBy || []).includes(user.id) ? 'bg-green-400' : 'bg-blue-400'}`} />
                <span className="text-sm text-gray-700 flex-1">{task.title}</span>
                <ChevronRight className="w-4 h-4 text-gray-300" />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function StudentDaily({ user }) {
  const [tasks, setTasks] = useState(storage.get('ea_tasks', INITIAL_TASKS));

  const toggle = (id) => {
    const updated = tasks.map(t => {
      if (t.id !== id) return t;
      const completedBy = t.completedBy || [];
      const done = completedBy.includes(user.id);
      return { ...t, completedBy: done ? completedBy.filter(x => x !== user.id) : [...completedBy, user.id] };
    });
    setTasks(updated);
    storage.set('ea_tasks', updated);
  };

  return (
    <div className="p-4">
      <h2 className="text-lg font-bold text-gray-800 mb-4">Kunlik vazifalar</h2>
      {tasks.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <BookOpen className="w-12 h-12 mx-auto mb-3 opacity-30" />
          <p>Hozircha vazifa yo'q</p>
        </div>
      ) : (
        <div className="space-y-3">
          {tasks.map(task => {
            const done = (task.completedBy || []).includes(user.id);
            return (
              <div key={task.id} className="bg-white rounded-xl shadow-sm p-4 flex items-start gap-3">
                <button onClick={() => toggle(task.id)}
                  className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-0.5 transition-colors ${done ? 'bg-green-500 border-green-500' : 'border-gray-300'}`}>
                  {done && <Check className="w-3 h-3 text-white" />}
                </button>
                <div className="flex-1">
                  <p className={`font-medium ${done ? 'line-through text-gray-400' : 'text-gray-800'}`}>{task.title}</p>
                  {task.description && <p className="text-sm text-gray-500 mt-0.5">{task.description}</p>}
                  {task.deadline && <p className="text-xs text-blue-500 mt-1">⏰ {task.deadline}</p>}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function StudentMedia() {
  const media = storage.get('ea_media', INITIAL_MEDIA);

  return (
    <div className="p-4">
      <h2 className="text-lg font-bold text-gray-800 mb-4">Media darslar</h2>
      {media.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <Play className="w-12 h-12 mx-auto mb-3 opacity-30" />
          <p>Hozircha media yo'q</p>
        </div>
      ) : (
        <div className="space-y-3">
          {media.map(m => (
            <div key={m.id} className="bg-white rounded-xl shadow-sm overflow-hidden">
              {m.type === 'youtube' ? (
                <div className="aspect-video">
                  <iframe
                    src={`https://www.youtube.com/embed/${extractYouTubeId(m.url)}`}
                    className="w-full h-full" allowFullScreen title={m.title} />
                </div>
              ) : (
                <img src={m.url} alt={m.title} className="w-full h-48 object-cover" />
              )}
              <div className="p-3">
                <p className="font-medium text-gray-800">{m.title}</p>
                {m.description && <p className="text-sm text-gray-500 mt-1">{m.description}</p>}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function extractYouTubeId(url) {
  const match = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|v\/))([^&\n?#]+)/);
  return match ? match[1] : url;
}

function StudentFlashcards() {
  const cards = storage.get('ea_flashcards', INITIAL_FLASHCARDS);
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [known, setKnown] = useState([]);

  if (cards.length === 0) {
    return (
      <div className="p-4 text-center py-16 text-gray-400">
        <Layers className="w-12 h-12 mx-auto mb-3 opacity-30" />
        <p>Hozircha flashcard yo'q</p>
      </div>
    );
  }

  const card = cards[idx];
  const remaining = cards.filter((_, i) => !known.includes(i));

  const next = () => { setFlipped(false); setIdx((idx + 1) % cards.length); };
  const prev = () => { setFlipped(false); setIdx((idx - 1 + cards.length) % cards.length); };
  const markKnown = () => { setKnown([...known, idx]); next(); };
  const reset = () => { setKnown([]); setIdx(0); setFlipped(false); };

  return (
    <div className="p-4">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-gray-800">Flashcardlar</h2>
        <span className="text-sm text-gray-500">{idx + 1}/{cards.length}</span>
      </div>
      <div className="text-center mb-2 text-sm text-gray-500">
        Bilinadi: {known.length} | Qoldi: {cards.length - known.length}
      </div>

      {/* Card */}
      <div onClick={() => setFlipped(!flipped)}
        className="bg-white rounded-2xl shadow-lg min-h-48 flex items-center justify-center p-6 cursor-pointer mb-4 border-2 border-blue-100">
        <div className="text-center">
          <p className="text-xs text-blue-500 mb-2">{flipped ? 'Javob' : 'Savol'}</p>
          <p className="text-xl font-semibold text-gray-800">{flipped ? card.back : card.front}</p>
          <p className="text-xs text-gray-400 mt-4">Ag'darib ko'rish uchun bosing</p>
        </div>
      </div>

      <div className="flex gap-3">
        <button onClick={prev} className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-xl font-medium flex items-center justify-center gap-2">
          <ArrowLeft className="w-4 h-4" /> Oldingi
        </button>
        {flipped && !known.includes(idx) && (
          <button onClick={markKnown} className="flex-1 bg-green-100 text-green-700 py-3 rounded-xl font-medium flex items-center justify-center gap-2">
            <CheckCircle className="w-4 h-4" /> Bilaman
          </button>
        )}
        <button onClick={next} className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-xl font-medium flex items-center justify-center gap-2">
          Keyingi <ArrowRight className="w-4 h-4" />
        </button>
      </div>
      <button onClick={reset} className="w-full mt-3 text-gray-400 text-sm flex items-center justify-center gap-1">
        <RotateCcw className="w-3 h-3" /> Qayta boshlash
      </button>
    </div>
  );
}

function StudentTests({ user }) {
  const tests = storage.get('ea_tests', INITIAL_TESTS);
  const [active, setActive] = useState(null);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  if (active) {
    if (submitted) {
      const score = active.questions.reduce((acc, q, i) => acc + (answers[i] === q.correct ? 1 : 0), 0);
      const pct = Math.round((score / active.questions.length) * 100);
      return (
        <div className="p-4">
          <div className="bg-white rounded-2xl shadow p-6 text-center">
            <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 ${pct >= 60 ? 'bg-green-100' : 'bg-red-100'}`}>
              {pct >= 60 ? <Award className="w-10 h-10 text-green-600" /> : <XCircle className="w-10 h-10 text-red-600" />}
            </div>
            <h3 className="text-2xl font-bold text-gray-800">{pct}%</h3>
            <p className="text-gray-600 mt-1">{score}/{active.questions.length} to'g'ri</p>
            <p className="text-sm text-gray-500 mt-1">{pct >= 60 ? '🎉 Tabriklaymiz! Yaxshi natija!' : 'Ko\'proq mashq qiling'}</p>
            <button onClick={() => { setActive(null); setAnswers({}); setSubmitted(false); }}
              className="mt-5 bg-blue-600 text-white px-6 py-2 rounded-xl">
              Orqaga
            </button>
          </div>
        </div>
      );
    }

    return (
      <div className="p-4">
        <div className="flex items-center gap-3 mb-4">
          <button onClick={() => setActive(null)}><ArrowLeft className="w-5 h-5 text-gray-600" /></button>
          <h2 className="font-bold text-gray-800 flex-1">{active.title}</h2>
          <span className="text-sm text-gray-500">{Object.keys(answers).length}/{active.questions.length}</span>
        </div>
        <div className="space-y-4">
          {active.questions.map((q, qi) => (
            <div key={qi} className="bg-white rounded-xl shadow-sm p-4">
              <p className="font-medium text-gray-800 mb-3">{qi + 1}. {q.question}</p>
              <div className="space-y-2">
                {q.options.map((opt, oi) => (
                  <button key={oi} onClick={() => setAnswers(a => ({ ...a, [qi]: oi }))}
                    className={`w-full text-left px-4 py-2.5 rounded-xl border text-sm transition-colors ${answers[qi] === oi ? 'border-blue-500 bg-blue-50 text-blue-700' : 'border-gray-200 text-gray-700 hover:bg-gray-50'}`}>
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
        <button onClick={() => setSubmitted(true)}
          disabled={Object.keys(answers).length < active.questions.length}
          className="w-full bg-blue-600 text-white py-3 rounded-xl mt-4 font-medium disabled:opacity-50">
          Yuborish
        </button>
      </div>
    );
  }

  return (
    <div className="p-4">
      <h2 className="text-lg font-bold text-gray-800 mb-4">Testlar</h2>
      {tests.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <Target className="w-12 h-12 mx-auto mb-3 opacity-30" />
          <p>Hozircha test yo'q</p>
        </div>
      ) : (
        <div className="space-y-3">
          {tests.map(test => (
            <div key={test.id} className="bg-white rounded-xl shadow-sm p-4 flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <Target className="w-6 h-6 text-blue-600" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-gray-800">{test.title}</p>
                <p className="text-sm text-gray-500">{test.questions?.length || 0} ta savol</p>
              </div>
              <button onClick={() => setActive(test)}
                className="bg-blue-600 text-white px-4 py-2 rounded-xl text-sm">
                Boshlash
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function StudentAccount({ user, onLogout, onUpdate }) {
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ name: user.name, phone: user.phone || '' });
  const [avatar, setAvatar] = useState(user.avatar);
  const fileRef = useRef();

  const save = () => {
    const updated = { ...user, ...form, avatar };
    const users = storage.get('ea_users', []).map(u => u.id === user.id ? updated : u);
    storage.set('ea_users', users);
    onUpdate(updated);
    setEditing(false);
  };

  const handleAvatar = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => setAvatar(ev.target.result);
    reader.readAsDataURL(file);
  };

  return (
    <div className="p-4">
      <div className="bg-white rounded-2xl shadow-sm p-6 text-center mb-4">
        <div onClick={() => editing && fileRef.current.click()}
          className={`w-24 h-24 rounded-full mx-auto mb-3 overflow-hidden bg-gray-200 flex items-center justify-center ${editing ? 'cursor-pointer ring-2 ring-blue-500' : ''}`}>
          {avatar ? <img src={avatar} className="w-full h-full object-cover" alt="avatar" />
            : <User className="w-12 h-12 text-gray-400" />}
        </div>
        <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleAvatar} />
        <h3 className="text-xl font-bold text-gray-800">{user.name}</h3>
        <span className="inline-block bg-blue-100 text-blue-600 text-xs px-3 py-1 rounded-full mt-1 capitalize">{user.role}</span>
      </div>

      {editing ? (
        <div className="bg-white rounded-xl shadow-sm p-4 space-y-3">
          <input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
            placeholder="Ism" className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm" />
          <input value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
            placeholder="Telefon" className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm" />
          <div className="flex gap-3">
            <button onClick={() => setEditing(false)} className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-xl">Bekor</button>
            <button onClick={save} className="flex-1 bg-blue-600 text-white py-3 rounded-xl">Saqlash</button>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          <button onClick={() => setEditing(true)}
            className="w-full bg-white rounded-xl shadow-sm p-4 flex items-center gap-3">
            <Edit2 className="w-5 h-5 text-gray-400" />
            <span className="text-gray-700">Profilni tahrirlash</span>
            <ChevronRight className="w-4 h-4 text-gray-300 ml-auto" />
          </button>
          <button onClick={onLogout}
            className="w-full bg-red-50 text-red-600 rounded-xl p-4 flex items-center gap-3 font-medium">
            <LogOut className="w-5 h-5" />
            Chiqish
          </button>
        </div>
      )}
    </div>
  );
}

// ─── Admin App ────────────────────────────────────────────────────────────────
const ADMIN_TABS = [
  { id: 'dashboard', label: 'Bosh', icon: Home },
  { id: 'tasks', label: 'Vazifalar', icon: BookOpen },
  { id: 'media', label: 'Media', icon: Play },
  { id: 'flashcards', label: 'Kartalar', icon: Layers },
  { id: 'tests', label: 'Testlar', icon: Target },
  { id: 'account', label: 'Profil', icon: User },
];

function AdminApp({ user, onLogout, onUpdateUser }) {
  const [tab, setTab] = useState('dashboard');

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm px-4 py-3 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center">
            <Zap className="w-4 h-4 text-white" />
          </div>
          <div>
            <span className="font-bold text-gray-800">Ezno Academy</span>
            <span className="ml-2 text-xs bg-purple-100 text-purple-600 px-2 py-0.5 rounded-full">Admin</span>
          </div>
        </div>
      </header>

      <main className="flex-1 overflow-auto pb-20">
        {tab === 'dashboard' && <AdminDashboard user={user} />}
        {tab === 'tasks' && <AdminTasks />}
        {tab === 'media' && <AdminMedia />}
        {tab === 'flashcards' && <AdminFlashcards />}
        {tab === 'tests' && <AdminTests />}
        {tab === 'account' && <StudentAccount user={user} onLogout={onLogout} onUpdate={onUpdateUser} />}
      </main>

      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 flex z-10">
        {ADMIN_TABS.map(({ id, label, icon: Icon }) => (
          <button key={id} onClick={() => setTab(id)}
            className={`flex-1 flex flex-col items-center py-2 text-xs gap-0.5 transition-colors ${tab === id ? 'text-purple-600' : 'text-gray-400'}`}>
            <Icon className="w-5 h-5" />
            <span>{label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}

function AdminDashboard({ user }) {
  const users = storage.get('ea_users', INITIAL_USERS);
  const tasks = storage.get('ea_tasks', INITIAL_TASKS);
  const media = storage.get('ea_media', INITIAL_MEDIA);
  const tests = storage.get('ea_tests', INITIAL_TESTS);
  const students = users.filter(u => u.role === 'student');

  const stats = [
    { label: "O'quvchilar", val: students.length, icon: Users, color: 'blue' },
    { label: 'Vazifalar', val: tasks.length, icon: BookOpen, color: 'green' },
    { label: 'Media', val: media.length, icon: Play, color: 'purple' },
    { label: 'Testlar', val: tests.length, icon: Target, color: 'orange' },
  ];

  return (
    <div className="p-4 space-y-4">
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-5 text-white">
        <p className="text-purple-100 text-sm">Admin panel</p>
        <h2 className="text-xl font-bold mt-0.5">{user.name}</h2>
        <p className="text-purple-200 text-sm mt-1">Ezno Academy boshqaruvi</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {stats.map(({ label, val, icon: Icon, color }) => (
          <div key={label} className="bg-white rounded-xl shadow-sm p-4">
            <div className={`w-10 h-10 rounded-xl bg-${color}-100 flex items-center justify-center mb-2`}>
              <Icon className={`w-5 h-5 text-${color}-600`} />
            </div>
            <p className="text-2xl font-bold text-gray-800">{val}</p>
            <p className="text-sm text-gray-500">{label}</p>
          </div>
        ))}
      </div>

      {/* Students list */}
      <div className="bg-white rounded-xl shadow-sm p-4">
        <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
          <Users className="w-4 h-4" /> O'quvchilar
        </h3>
        {students.length === 0 ? (
          <p className="text-gray-400 text-sm text-center py-4">Hozircha o'quvchi yo'q</p>
        ) : (
          <div className="space-y-2">
            {students.map(s => (
              <div key={s.id} className="flex items-center gap-3 py-2">
                <div className="w-9 h-9 rounded-full bg-gray-200 overflow-hidden flex items-center justify-center">
                  {s.avatar ? <img src={s.avatar} className="w-full h-full object-cover" alt={s.name} />
                    : <User className="w-4 h-4 text-gray-400" />}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-800">{s.name}</p>
                  <p className="text-xs text-gray-500">{s.email}</p>
                </div>
                <div className="text-xs text-green-600 font-medium">
                  {tasks.filter(t => (t.completedBy || []).includes(s.id)).length}/{tasks.length}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function AdminTasks() {
  const [tasks, setTasks] = useState(storage.get('ea_tasks', INITIAL_TASKS));
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: '', description: '', deadline: '' });

  const add = () => {
    if (!form.title) return;
    const updated = [...tasks, { id: Date.now(), ...form, completedBy: [] }];
    setTasks(updated);
    storage.set('ea_tasks', updated);
    setForm({ title: '', description: '', deadline: '' });
    setShowForm(false);
  };

  const remove = (id) => {
    const updated = tasks.filter(t => t.id !== id);
    setTasks(updated);
    storage.set('ea_tasks', updated);
  };

  return (
    <div className="p-4">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-gray-800">Vazifalar</h2>
        <button onClick={() => setShowForm(!showForm)}
          className="bg-purple-600 text-white px-4 py-2 rounded-xl text-sm flex items-center gap-1">
          <Plus className="w-4 h-4" /> Qo'shish
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-xl shadow-sm p-4 mb-4 space-y-3">
          <input placeholder="Sarlavha" value={form.title}
            onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
            className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm" />
          <textarea placeholder="Tavsif" value={form.description}
            onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
            className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm resize-none" rows={3} />
          <input type="date" value={form.deadline}
            onChange={e => setForm(f => ({ ...f, deadline: e.target.value }))}
            className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm" />
          <div className="flex gap-3">
            <button onClick={() => setShowForm(false)} className="flex-1 bg-gray-100 text-gray-700 py-2.5 rounded-xl text-sm">Bekor</button>
            <button onClick={add} className="flex-1 bg-purple-600 text-white py-2.5 rounded-xl text-sm">Saqlash</button>
          </div>
        </div>
      )}

      {tasks.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <BookOpen className="w-12 h-12 mx-auto mb-3 opacity-30" />
          <p>Hozircha vazifa yo'q</p>
        </div>
      ) : (
        <div className="space-y-3">
          {tasks.map(task => (
            <div key={task.id} className="bg-white rounded-xl shadow-sm p-4 flex items-start gap-3">
              <div className="flex-1">
                <p className="font-medium text-gray-800">{task.title}</p>
                {task.description && <p className="text-sm text-gray-500 mt-0.5">{task.description}</p>}
                {task.deadline && <p className="text-xs text-blue-500 mt-1">⏰ {task.deadline}</p>}
                <p className="text-xs text-gray-400 mt-1">
                  {(task.completedBy || []).length} o'quvchi bajardi
                </p>
              </div>
              <button onClick={() => remove(task.id)} className="text-red-400 p-1">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function AdminMedia() {
  const [media, setMedia] = useState(storage.get('ea_media', INITIAL_MEDIA));
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ type: 'youtube', url: '', title: '', description: '' });
  const fileRef = useRef();

  const add = () => {
    if (!form.url || !form.title) return;
    const updated = [...media, { id: Date.now(), ...form }];
    setMedia(updated);
    storage.set('ea_media', updated);
    setForm({ type: 'youtube', url: '', title: '', description: '' });
    setShowForm(false);
  };

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => setForm(f => ({ ...f, url: ev.target.result }));
    reader.readAsDataURL(file);
  };

  const remove = (id) => {
    const updated = media.filter(m => m.id !== id);
    setMedia(updated);
    storage.set('ea_media', updated);
  };

  return (
    <div className="p-4">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-gray-800">Media</h2>
        <button onClick={() => setShowForm(!showForm)}
          className="bg-purple-600 text-white px-4 py-2 rounded-xl text-sm flex items-center gap-1">
          <Plus className="w-4 h-4" /> Qo'shish
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-xl shadow-sm p-4 mb-4 space-y-3">
          <div className="flex gap-2">
            {['youtube', 'image'].map(t => (
              <button key={t} onClick={() => setForm(f => ({ ...f, type: t, url: '' }))}
                className={`flex-1 py-2 rounded-xl text-sm font-medium border ${form.type === t ? 'border-purple-500 bg-purple-50 text-purple-600' : 'border-gray-200 text-gray-600'}`}>
                {t === 'youtube' ? '▶ YouTube' : '🖼 Rasm'}
              </button>
            ))}
          </div>
          <input placeholder="Sarlavha" value={form.title}
            onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
            className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm" />
          {form.type === 'youtube' ? (
            <input placeholder="YouTube URL" value={form.url}
              onChange={e => setForm(f => ({ ...f, url: e.target.value }))}
              className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm" />
          ) : (
            <div>
              <button onClick={() => fileRef.current.click()}
                className="w-full border-2 border-dashed border-gray-300 rounded-xl py-6 text-gray-400 flex flex-col items-center gap-2">
                <Upload className="w-6 h-6" />
                <span className="text-sm">Rasm yuklash</span>
              </button>
              <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleFile} />
              {form.url && <img src={form.url} className="w-full h-32 object-cover rounded-xl mt-2" alt="preview" />}
            </div>
          )}
          <textarea placeholder="Tavsif (ixtiyoriy)" value={form.description}
            onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
            className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm resize-none" rows={2} />
          <div className="flex gap-3">
            <button onClick={() => setShowForm(false)} className="flex-1 bg-gray-100 text-gray-700 py-2.5 rounded-xl text-sm">Bekor</button>
            <button onClick={add} className="flex-1 bg-purple-600 text-white py-2.5 rounded-xl text-sm">Saqlash</button>
          </div>
        </div>
      )}

      {media.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <Play className="w-12 h-12 mx-auto mb-3 opacity-30" />
          <p>Hozircha media yo'q</p>
        </div>
      ) : (
        <div className="space-y-3">
          {media.map(m => (
            <div key={m.id} className="bg-white rounded-xl shadow-sm overflow-hidden">
              {m.type === 'youtube' ? (
                <div className="aspect-video">
                  <iframe src={`https://www.youtube.com/embed/${extractYouTubeId(m.url)}`}
                    className="w-full h-full" allowFullScreen title={m.title} />
                </div>
              ) : (
                <img src={m.url} alt={m.title} className="w-full h-36 object-cover" />
              )}
              <div className="p-3 flex items-start gap-2">
                <div className="flex-1">
                  <p className="font-medium text-gray-800">{m.title}</p>
                  {m.description && <p className="text-sm text-gray-500">{m.description}</p>}
                </div>
                <button onClick={() => remove(m.id)} className="text-red-400 p-1 flex-shrink-0">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function AdminFlashcards() {
  const [cards, setCards] = useState(storage.get('ea_flashcards', INITIAL_FLASHCARDS));
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ front: '', back: '' });

  const add = () => {
    if (!form.front || !form.back) return;
    const updated = [...cards, { id: Date.now(), ...form }];
    setCards(updated);
    storage.set('ea_flashcards', updated);
    setForm({ front: '', back: '' });
    setShowForm(false);
  };

  const remove = (id) => {
    const updated = cards.filter(c => c.id !== id);
    setCards(updated);
    storage.set('ea_flashcards', updated);
  };

  return (
    <div className="p-4">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-gray-800">Flashcardlar</h2>
        <button onClick={() => setShowForm(!showForm)}
          className="bg-purple-600 text-white px-4 py-2 rounded-xl text-sm flex items-center gap-1">
          <Plus className="w-4 h-4" /> Qo'shish
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-xl shadow-sm p-4 mb-4 space-y-3">
          <textarea placeholder="Savol (old tomoni)" value={form.front}
            onChange={e => setForm(f => ({ ...f, front: e.target.value }))}
            className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm resize-none" rows={2} />
          <textarea placeholder="Javob (orqa tomoni)" value={form.back}
            onChange={e => setForm(f => ({ ...f, back: e.target.value }))}
            className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm resize-none" rows={2} />
          <div className="flex gap-3">
            <button onClick={() => setShowForm(false)} className="flex-1 bg-gray-100 text-gray-700 py-2.5 rounded-xl text-sm">Bekor</button>
            <button onClick={add} className="flex-1 bg-purple-600 text-white py-2.5 rounded-xl text-sm">Saqlash</button>
          </div>
        </div>
      )}

      {cards.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <Layers className="w-12 h-12 mx-auto mb-3 opacity-30" />
          <p>Hozircha flashcard yo'q</p>
        </div>
      ) : (
        <div className="space-y-3">
          {cards.map(c => (
            <div key={c.id} className="bg-white rounded-xl shadow-sm p-4 flex items-start gap-3">
              <div className="flex-1">
                <p className="font-medium text-gray-800">{c.front}</p>
                <p className="text-sm text-gray-500 mt-1">{c.back}</p>
              </div>
              <button onClick={() => remove(c.id)} className="text-red-400 p-1">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function AdminTests() {
  const [tests, setTests] = useState(storage.get('ea_tests', INITIAL_TESTS));
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: '', questions: [] });
  const [qForm, setQForm] = useState({ question: '', options: ['', '', '', ''], correct: 0 });

  const addQuestion = () => {
    if (!qForm.question || qForm.options.some(o => !o)) return;
    setForm(f => ({ ...f, questions: [...f.questions, { ...qForm }] }));
    setQForm({ question: '', options: ['', '', '', ''], correct: 0 });
  };

  const save = () => {
    if (!form.title || form.questions.length === 0) return;
    const updated = [...tests, { id: Date.now(), ...form }];
    setTests(updated);
    storage.set('ea_tests', updated);
    setForm({ title: '', questions: [] });
    setShowForm(false);
  };

  const remove = (id) => {
    const updated = tests.filter(t => t.id !== id);
    setTests(updated);
    storage.set('ea_tests', updated);
  };

  return (
    <div className="p-4">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-gray-800">Testlar</h2>
        <button onClick={() => setShowForm(!showForm)}
          className="bg-purple-600 text-white px-4 py-2 rounded-xl text-sm flex items-center gap-1">
          <Plus className="w-4 h-4" /> Qo'shish
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-xl shadow-sm p-4 mb-4 space-y-4">
          <input placeholder="Test sarlavhasi" value={form.title}
            onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
            className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm" />

          {/* Questions added so far */}
          {form.questions.length > 0 && (
            <div className="space-y-2">
              {form.questions.map((q, i) => (
                <div key={i} className="bg-gray-50 rounded-xl p-3 text-sm">
                  <p className="font-medium">{i + 1}. {q.question}</p>
                  {q.options.map((o, oi) => (
                    <p key={oi} className={oi === q.correct ? 'text-green-600 font-medium' : 'text-gray-500'}>
                      {oi === q.correct ? '✓' : '○'} {o}
                    </p>
                  ))}
                </div>
              ))}
            </div>
          )}

          {/* Add question */}
          <div className="border border-dashed border-gray-300 rounded-xl p-4 space-y-3">
            <p className="text-sm font-medium text-gray-600">Yangi savol</p>
            <input placeholder="Savol matni" value={qForm.question}
              onChange={e => setQForm(q => ({ ...q, question: e.target.value }))}
              className="w-full border border-gray-300 rounded-xl px-4 py-2 text-sm" />
            {qForm.options.map((opt, i) => (
              <div key={i} className="flex gap-2 items-center">
                <button onClick={() => setQForm(q => ({ ...q, correct: i }))}
                  className={`w-5 h-5 rounded-full border-2 flex-shrink-0 ${qForm.correct === i ? 'border-green-500 bg-green-500' : 'border-gray-300'}`} />
                <input placeholder={`Variant ${i + 1}`} value={opt}
                  onChange={e => setQForm(q => { const o = [...q.options]; o[i] = e.target.value; return { ...q, options: o }; })}
                  className="flex-1 border border-gray-300 rounded-xl px-3 py-2 text-sm" />
              </div>
            ))}
            <button onClick={addQuestion} className="w-full bg-gray-100 text-gray-700 py-2 rounded-xl text-sm">
              + Savol qo'shish
            </button>
          </div>

          <div className="flex gap-3">
            <button onClick={() => setShowForm(false)} className="flex-1 bg-gray-100 text-gray-700 py-2.5 rounded-xl text-sm">Bekor</button>
            <button onClick={save} className="flex-1 bg-purple-600 text-white py-2.5 rounded-xl text-sm">Saqlash</button>
          </div>
        </div>
      )}

      {tests.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <Target className="w-12 h-12 mx-auto mb-3 opacity-30" />
          <p>Hozircha test yo'q</p>
        </div>
      ) : (
        <div className="space-y-3">
          {tests.map(t => (
            <div key={t.id} className="bg-white rounded-xl shadow-sm p-4 flex items-center gap-4">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                <Target className="w-6 h-6 text-purple-600" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-gray-800">{t.title}</p>
                <p className="text-sm text-gray-500">{t.questions?.length || 0} ta savol</p>
              </div>
              <button onClick={() => remove(t.id)} className="text-red-400 p-1">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Parent App ───────────────────────────────────────────────────────────────
function ParentApp({ user, onLogout, onUpdateUser }) {
  const [tab, setTab] = useState('home');
  const users = storage.get('ea_users', INITIAL_USERS);
  const students = users.filter(u => u.role === 'student');
  const tasks = storage.get('ea_tasks', INITIAL_TASKS);

  const TABS = [
    { id: 'home', label: 'Bosh', icon: Home },
    { id: 'progress', label: 'Progress', icon: TrendingUp },
    { id: 'account', label: 'Profil', icon: User },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm px-4 py-3 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
            <Zap className="w-4 h-4 text-white" />
          </div>
          <div>
            <span className="font-bold text-gray-800">Ezno Academy</span>
            <span className="ml-2 text-xs bg-green-100 text-green-600 px-2 py-0.5 rounded-full">Ota-ona</span>
          </div>
        </div>
      </header>

      <main className="flex-1 overflow-auto pb-20">
        {tab === 'home' && (
          <div className="p-4 space-y-4">
            <div className="bg-gradient-to-r from-green-600 to-teal-600 rounded-2xl p-5 text-white">
              <p className="text-green-100 text-sm">Salom,</p>
              <h2 className="text-xl font-bold mt-0.5">{user.name} 👋</h2>
              <p className="text-green-200 text-sm mt-1">Farzandlaringiz progressini kuzating</p>
            </div>
            <div className="bg-white rounded-xl shadow-sm p-4">
              <h3 className="font-semibold mb-3 text-gray-800 flex items-center gap-2">
                <Users className="w-4 h-4" /> O'quvchilar ({students.length})
              </h3>
              {students.length === 0 ? (
                <p className="text-gray-400 text-sm text-center py-4">Hozircha o'quvchi yo'q</p>
              ) : (
                <div className="space-y-3">
                  {students.map(s => {
                    const done = tasks.filter(t => (t.completedBy || []).includes(s.id)).length;
                    const pct = tasks.length ? Math.round((done / tasks.length) * 100) : 0;
                    return (
                      <div key={s.id} className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden flex items-center justify-center flex-shrink-0">
                          {s.avatar ? <img src={s.avatar} className="w-full h-full object-cover" alt={s.name} />
                            : <User className="w-5 h-5 text-gray-400" />}
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-800">{s.name}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <div className="flex-1 bg-gray-100 rounded-full h-1.5">
                              <div className="bg-green-500 rounded-full h-1.5" style={{ width: `${pct}%` }} />
                            </div>
                            <span className="text-xs text-gray-500">{pct}%</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}
        {tab === 'progress' && (
          <div className="p-4 space-y-3">
            <h2 className="text-lg font-bold text-gray-800">Progress hisoboti</h2>
            {students.map(s => {
              const done = tasks.filter(t => (t.completedBy || []).includes(s.id)).length;
              const pct = tasks.length ? Math.round((done / tasks.length) * 100) : 0;
              return (
                <div key={s.id} className="bg-white rounded-xl shadow-sm p-4">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden flex items-center justify-center">
                      {s.avatar ? <img src={s.avatar} className="w-full h-full object-cover" alt={s.name} />
                        : <User className="w-5 h-5 text-gray-400" />}
                    </div>
                    <div>
                      <p className="font-medium text-gray-800">{s.name}</p>
                      <p className="text-xs text-gray-500">{s.email}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div className="bg-blue-50 rounded-xl py-2">
                      <p className="text-lg font-bold text-blue-600">{tasks.length}</p>
                      <p className="text-xs text-gray-500">Jami</p>
                    </div>
                    <div className="bg-green-50 rounded-xl py-2">
                      <p className="text-lg font-bold text-green-600">{done}</p>
                      <p className="text-xs text-gray-500">Bajarildi</p>
                    </div>
                    <div className="bg-purple-50 rounded-xl py-2">
                      <p className="text-lg font-bold text-purple-600">{pct}%</p>
                      <p className="text-xs text-gray-500">Foiz</p>
                    </div>
                  </div>
                </div>
              );
            })}
            {students.length === 0 && (
              <div className="text-center py-16 text-gray-400">
                <TrendingUp className="w-12 h-12 mx-auto mb-3 opacity-30" />
                <p>Hozircha o'quvchi yo'q</p>
              </div>
            )}
          </div>
        )}
        {tab === 'account' && <StudentAccount user={user} onLogout={onLogout} onUpdate={onUpdateUser} />}
      </main>

      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 flex z-10">
        {TABS.map(({ id, label, icon: Icon }) => (
          <button key={id} onClick={() => setTab(id)}
            className={`flex-1 flex flex-col items-center py-2 text-xs gap-0.5 transition-colors ${tab === id ? 'text-green-600' : 'text-gray-400'}`}>
            <Icon className="w-5 h-5" />
            <span>{label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}

// ─── Root App ─────────────────────────────────────────────────────────────────
export default function App() {
  const [user, setUser] = useState(() => storage.get('ea_current_user', null));

  // Seed default admin if no users exist
  useEffect(() => {
    const users = storage.get('ea_users', null);
    if (!users) storage.set('ea_users', INITIAL_USERS);
  }, []);

  const handleLogin = (u) => {
    setUser(u);
    storage.set('ea_current_user', u);
  };

  const handleLogout = () => {
    setUser(null);
    storage.set('ea_current_user', null);
  };

  const handleUpdateUser = (u) => {
    setUser(u);
    storage.set('ea_current_user', u);
  };

  if (!user) return <AuthScreen onLogin={handleLogin} />;
  if (user.role === 'admin') return <AdminApp user={user} onLogout={handleLogout} onUpdateUser={handleUpdateUser} />;
  if (user.role === 'parent') return <ParentApp user={user} onLogout={handleLogout} onUpdateUser={handleUpdateUser} />;
  return <StudentApp user={user} onLogout={handleLogout} onUpdateUser={handleUpdateUser} />;
}
