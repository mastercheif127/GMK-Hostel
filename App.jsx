import { useState, useMemo, useEffect } from "react";

// ─── PERSISTENT STORAGE HOOK ─────────────────────────────────────────────────
function useLocalStorage(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      const stored = localStorage.getItem(key);
      return stored ? JSON.parse(stored) : initial;
    } catch { return initial; }
  });
  useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
  }, [key, value]);
  return [value, setValue];
}

// ─── SEED DATA ────────────────────────────────────────────────────────────────

const HISTORY = {
  year1: { // Sheet 1 – original hostel data
    label: "Year 1 (Original Hostel)",
    rooms: [
      { room: 1, spec: "BATH & TOILET", amount: 1700, student: "Gloria Mensah Nyamekye", contact: "0592508906", collected_bruno: 2000, actual: 1700, total: 2000, received_maalug: 0 },
      { room: 2, spec: "BATH & TOILET", amount: 1700, student: "Adam Fati", contact: "", collected_bruno: 0, actual: 1700, total: 1700, received_maalug: 1500 },
      { room: 3, spec: "NO BATH & TOILET", amount: 1200, student: "Bukari Fatawu", contact: "0249828899", collected_bruno: 0, actual: 1200, total: 1200, received_maalug: 1200 },
      { room: 4, spec: "BATH & NO TOILET", amount: 1200, student: "Felicia Laar", contact: "0554097046", collected_bruno: 1600, actual: 1200, total: 1600, received_maalug: 0 },
      { room: 5, spec: "BATH & NO TOILET", amount: 1200, student: "Sandra", contact: "0550767928", collected_bruno: 0, actual: 1200, total: 1200, received_maalug: 1200 },
      { room: 6, spec: "SMALL ROOM", amount: 700, student: "Maxwell Mensah", contact: "0551218669", collected_bruno: 300, actual: 700, total: 1200, received_maalug: 700 },
      { room: 7, spec: "SMALL ROOM", amount: 700, student: "Makpobi Charlotte", contact: "0597561853", collected_bruno: 2000, actual: 700, total: 2000, received_maalug: 0 },
      { room: 8, spec: "BATH & NO TOILET", amount: 1200, student: "Patience", contact: "0554089881", collected_bruno: 0, actual: 1200, total: 1200, received_maalug: 1200 },
      { room: 9, spec: "BATH & TOILET", amount: 1700, student: "Leticia Oduro", contact: "0548632232", collected_bruno: 2200, actual: 1700, total: 2200, received_maalug: 0 },
      { room: 10, spec: "BATH & TOILET", amount: 1700, student: "Alice Mbamba", contact: "0257276794", collected_bruno: 1700, actual: 1700, total: 1700, received_maalug: 0 },
      { room: 11, spec: "BATH & TOILET", amount: 1700, student: "Hawa & Yvonne", contact: "0557285280", collected_bruno: 0, actual: 1700, total: 1700, received_maalug: 1700 },
      { room: 12, spec: "BATH & TOILET", amount: 1700, student: "Mariam", contact: "0596873603", collected_bruno: 2000, actual: 1700, total: 2000, received_maalug: 0 },
      { room: 13, spec: "NO BATH & TOILET", amount: 1200, student: "Gloria & Sarah", contact: "0599791274", collected_bruno: 100, actual: 1200, total: 1700, received_maalug: 1200 },
      { room: 14, spec: "NO BATH & TOILET", amount: 1200, student: "Janet Addai", contact: "0541767437", collected_bruno: 500, actual: 1200, total: 1200, received_maalug: 500 },
      { room: 15, spec: "BATH & NO TOILET", amount: 1200, student: "Ayisha", contact: "0596227149", collected_bruno: 1100, actual: 1200, total: 1700, received_maalug: 400 },
      { room: 16, spec: "NO BATH & TOILET", amount: 1200, student: "Darlington & Seth", contact: "0595808488", collected_bruno: 1200, actual: 1200, total: 1200, received_maalug: 0 },
      { room: 17, spec: "BIG ROOM BATH & NO TOILET", amount: 1200, student: "Asuo Stephen", contact: "0241255219", collected_bruno: 1500, actual: 1200, total: 1500, received_maalug: 0 },
      { room: 18, spec: "NO BATH & TOILET", amount: 1200, student: "Juaba Nora Yennukon", contact: "0598187399", collected_bruno: 0, actual: 1200, total: 1200, received_maalug: 1200 },
      { room: 19, spec: "NO BATH & TOILET", amount: 1200, student: "Sarkodie", contact: "0559213503", collected_bruno: 0, actual: 1200, total: 1200, received_maalug: 0 },
      { room: 20, spec: "BATH & NO TOILET", amount: 1200, student: "Linda", contact: "0554289124", collected_bruno: 900, actual: 1200, total: 1200, received_maalug: 100 },
      { room: 21, spec: "BATH & NO TOILET", amount: 1200, student: "Comfort", contact: "", collected_bruno: 1200, actual: 1200, total: 1200, received_maalug: 200 },
      { room: 22, spec: "BATH & NO TOILET", amount: 1200, student: "Fatima", contact: "0546211722", collected_bruno: 1600, actual: 1200, total: 1600, received_maalug: 0 },
      { room: 23, spec: "BATH & TOILET", amount: 1700, student: "Kudus", contact: "0248112082", collected_bruno: 0, actual: 1700, total: 1700, received_maalug: 0 },
      { room: 24, spec: "NO BATH & TOILET", amount: 1200, student: "Joyce", contact: "0558316191", collected_bruno: 0, actual: 1200, total: 1200, received_maalug: 0 },
      { room: 25, spec: "SMALL ROOM", amount: 700, student: "Agnes Tetteh", contact: "0543686930", collected_bruno: 500, actual: 700, total: 700, received_maalug: 200 },
      { room: 26, spec: "SMALL ROOM", amount: 700, student: "Serwaa Deborah", contact: "0240823345", collected_bruno: 0, actual: 1200, total: 1200, received_maalug: 450 },
      { room: 27, spec: "SMALL ROOM", amount: 700, student: "Esther Osei", contact: "0552148408", collected_bruno: 1200, actual: 700, total: 1200, received_maalug: 0 },
      { room: 28, spec: "SMALL ROOM", amount: 700, student: "Gloria", contact: "0545714211", collected_bruno: 2000, actual: 700, total: 2000, received_maalug: 0 },
    ]
  },
  year2: { // Sheet 2 – Tamale hostel
    label: "Year 2 (Tamale Hostel)",
    rooms: [
      { room: 1, spec: "BATH & TOILET", amount: 1800, student: "Gloria M. Nyamekye", contact: "0592508906", paid: 1800, balance: 0 },
      { room: 2, spec: "BATH & TOILET", amount: 1800, student: "Adam Fati", contact: "0249276495", paid: 1800, balance: 0 },
      { room: 3, spec: "NO BATH & TOILET", amount: 1300, student: "Rashida Damba", contact: "0532964056", paid: 1300, balance: 0 },
      { room: 4, spec: "BATH & NO TOILET", amount: 1500, student: "Franca", contact: "0554097046", paid: 1500, balance: 0 },
      { room: 5, spec: "BATH & NO TOILET", amount: 1500, student: "Catalina Wedam", contact: "0592186195", paid: 1500, balance: 0 },
      { room: 6, spec: "SMALL ROOM", amount: 1000, student: "Emil Addy Kushiator", contact: "0553703458", paid: 1000, balance: 0 },
      { room: 7, spec: "SMALL ROOM", amount: 1000, student: "Makpobi Charlotte", contact: "0597561853", paid: 1000, balance: 0 },
      { room: 8, spec: "BATH & NO TOILET", amount: 1500, student: "Patricia", contact: "0554089881", paid: 1500, balance: 0 },
      { room: 9, spec: "BATH & TOILET", amount: 1800, student: "Leticia Oduro", contact: "0548632232", paid: 1800, balance: 0 },
      { room: 10, spec: "BATH & TOILET", amount: 1800, student: "Alice Mbamba", contact: "0257276794", paid: 1800, balance: 0 },
      { room: 11, spec: "BATH & TOILET", amount: 1800, student: "Hawa", contact: "0557285280", paid: 1800, balance: 0 },
      { room: 12, spec: "BATH & TOILET", amount: 1800, student: "Mariam", contact: "0596873603", paid: 1800, balance: 0 },
      { room: 13, spec: "NO BATH & TOILET", amount: 1300, student: "Sarah", contact: "0599791274", paid: 1300, balance: 0 },
      { room: 14, spec: "NO BATH & TOILET", amount: 1300, student: "Janet Addai", contact: "0541767437", paid: 1300, balance: 0 },
      { room: 15, spec: "BATH & NO TOILET", amount: 1500, student: "Ayisha", contact: "0596227149", paid: 1500, balance: 0 },
      { room: 16, spec: "BATH & TOILET", amount: 1800, student: "Charity Tessaga", contact: "0536102222", paid: 1800, balance: 0 },
      { room: 17, spec: "BIG ROOM BATH & NO TOILET", amount: 1500, student: "Felicia Takar", contact: "0554097046", paid: 1500, balance: 0 },
      { room: 18, spec: "NO BATH & TOILET", amount: 1300, student: "Juaba Nora Yennukon", contact: "0598187399", paid: 1300, balance: 0 },
      { room: 19, spec: "NO BATH & TOILET", amount: 1300, student: "Sarkodie", contact: "0559213503", paid: 1300, balance: 0 },
      { room: 20, spec: "BATH & NO TOILET", amount: 1500, student: "Linda", contact: "0554289124", paid: 1500, balance: 0 },
      { room: 21, spec: "BATH & NO TOILET", amount: 1500, student: "Comfort", contact: "0542960482", paid: 1500, balance: 0 },
      { room: 22, spec: "BATH & NO TOILET", amount: 1500, student: "Yvonne", contact: "0553562123", paid: 1500, balance: 0 },
      { room: 23, spec: "BATH & TOILET", amount: 1800, student: "Kudus", contact: "0248112082", paid: 1800, balance: 0 },
      { room: 24, spec: "NO BATH & TOILET", amount: 1300, student: "Joyce", contact: "0558316191", paid: 1300, balance: 0 },
      { room: 25, spec: "SMALL ROOM", amount: 1000, student: "NWASAN KENNETH", contact: "0549562528", paid: 1000, balance: 0 },
      { room: 26, spec: "SMALL ROOM", amount: 1000, student: "Serwaa Deborah", contact: "0240823345", paid: 1000, balance: 0 },
      { room: 27, spec: "SMALL ROOM", amount: 1000, student: "Esther Osei", contact: "0552148408", paid: 1000, balance: 0 },
      { room: 28, spec: "SMALL ROOM", amount: 1000, student: "Gloria", contact: "0545714211", paid: 1000, balance: 0 },
    ]
  }
};

const INITIAL_ROOMS = [
  { room: 1, spec: "BATH & TOILET", amount: 2000, status: "Booked", student: "Gloria Mensah Nyamekye", contact: "0592508906", paid: 2000, balance: 0 },
  { room: 2, spec: "BATH & TOILET", amount: 2000, status: "Booked", student: "Adam Fati", contact: "0249276495", paid: 2000, balance: 0 },
  { room: 3, spec: "NO BATH & TOILET", amount: 1500, status: "Booked", student: "Rashida Damba", contact: "0532964056", paid: 1500, balance: 0 },
  { room: 4, spec: "BATH & NO TOILET", amount: 1700, status: "Booked", student: "Franca", contact: "0554097046", paid: 1700, balance: 0 },
  { room: 5, spec: "BATH & NO TOILET", amount: 1700, status: "Booked", student: "Catalina Wedam", contact: "0592186195", paid: 1700, balance: 0 },
  { room: 6, spec: "SMALL ROOM", amount: 1200, status: "Booked", student: "NWASAN KENNETH", contact: "0549562528", paid: 1200, balance: 0 },
  { room: 7, spec: "SMALL ROOM", amount: 1200, status: "Booked", student: "Makpobi Charlotte", contact: "0597561853", paid: 1200, balance: 0 },
  { room: 8, spec: "BATH & NO TOILET", amount: 1700, status: "Booked", student: "Bright Farchent", contact: "", paid: 1700, balance: 0 },
  { room: 9, spec: "BATH & TOILET", amount: 2000, status: "Booked", student: "Leticia Oduro", contact: "0548632232", paid: 2000, balance: 0 },
  { room: 10, spec: "BATH & TOILET", amount: 2000, status: "Booked", student: "Happy Danansua", contact: "", paid: 200, balance: 1800 },
  { room: 11, spec: "BATH & TOILET", amount: 2000, status: "Booked", student: "Pearl Seyram", contact: "", paid: 200, balance: 1800 },
  { room: 12, spec: "BATH & TOILET", amount: 2000, status: "Booked", student: "Charity Tessaga", contact: "0596873603", paid: 2000, balance: 0 },
  { room: 13, spec: "BATH & NO TOILET", amount: 1700, status: "Available", student: "", contact: "0599791274", paid: 0, balance: 1700 },
  { room: 14, spec: "BATH & NO TOILET", amount: 1700, status: "Booked", student: "Aisha", contact: "", paid: 1700, balance: 0 },
  { room: 15, spec: "BATH & NO TOILET", amount: 1700, status: "Booked", student: "Gloria (small room)", contact: "0596227149", paid: 1700, balance: 0 },
  { room: 16, spec: "BATH & TOILET", amount: 2000, status: "Booked", student: "Dorcas Adikture (Felicia)", contact: "", paid: 2000, balance: 0 },
  { room: 17, spec: "BIG ROOM BATH & NO TOILET", amount: 1700, status: "Booked", student: "Felicia Takar", contact: "0241255219", paid: 1700, balance: 0 },
  { room: 18, spec: "NO BATH & TOILET", amount: 1500, status: "Booked", student: "Juaba Nora Yennukon", contact: "0598187399", paid: 1500, balance: 0 },
  { room: 19, spec: "NO BATH & TOILET", amount: 1500, status: "Booked", student: "Eric Yennuloom", contact: "", paid: 1500, balance: 0 },
  { room: 20, spec: "BATH & NO TOILET", amount: 1700, status: "Booked", student: "Peter and Yasir", contact: "", paid: 1700, balance: 0 },
  { room: 21, spec: "BATH & NO TOILET", amount: 1700, status: "Booked", student: "Comfort", contact: "0542960482", paid: 1700, balance: 0 },
  { room: 22, spec: "BATH & NO TOILET", amount: 1700, status: "Booked", student: "Fausty Yennunam", contact: "", paid: 1700, balance: 0 },
  { room: 23, spec: "BATH & TOILET", amount: 2000, status: "Booked", student: "Ummy", contact: "", paid: 2000, balance: 0 },
  { room: 24, spec: "NO BATH & TOILET", amount: 1500, status: "Booked", student: "Joyce", contact: "0558316191", paid: 1500, balance: 0 },
  { room: 25, spec: "SMALL ROOM", amount: 1200, status: "Available", student: "", contact: "0549562528", paid: 0, balance: 1200 },
  { room: 26, spec: "SMALL ROOM", amount: 1200, status: "Available", student: "", contact: "0240823345", paid: 0, balance: 1200 },
  { room: 27, spec: "SMALL ROOM", amount: 1200, status: "Available", student: "", contact: "", paid: 0, balance: 1200 },
  { room: 28, spec: "SMALL ROOM", amount: 1200, status: "Available", student: "", contact: "0545714211", paid: 0, balance: 1200 },
  { room: 29, spec: "SMALL ROOM", amount: 1200, status: "Booked", student: "Ikmah", contact: "", paid: 1200, balance: 0 },
];

const RENOVATIONS = [
  "Add bath to Room 14",
  "Add bath to Room 13",
  "Close door gap between Room 22 & 23",
  "Work on bath & toilet for Compound 2 & 1",
  "Change all faulty bulbs and sockets",
];

const LEDGER_INIT = [
  { date:"18 May 2025", desc:"Charity Tessega R16 part payment", income:1200, expense:0 },
  { date:"18 May 2025", desc:"Caleb Hospital bills", income:0, expense:200 },
  { date:"18 May 2025", desc:"Well maintenance + workmanship", income:0, expense:800 },
  { date:"18 May 2025", desc:"Catalina Cake R5 part payment", income:1200, expense:0 },
  { date:"18 May 2025", desc:"Bought maize and paid debt", income:0, expense:300 },
  { date:"20 May 2025", desc:"Fati R2 Part payment", income:1200, expense:0 },
  { date:"20 May 2025", desc:"Light prepaid", income:0, expense:100 },
  { date:"20 May 2025", desc:"Bought 25kg rice", income:0, expense:450 },
  { date:"21 May 2025", desc:"Damba Rashida R3 part payment", income:900, expense:0 },
  { date:"21 May 2025", desc:"Plumbing works + workmanship", income:0, expense:1200 },
  { date:"20 Jun 2025", desc:"Nwasan Kenneth R25 part payment", income:700, expense:0 },
  { date:"20 Jun 2025", desc:"Light prepaid", income:0, expense:150 },
  { date:"22 Jun 2025", desc:"Sent Mary money", income:0, expense:202 },
  { date:"29 Jun 2025", desc:"Sent Georgina money", income:0, expense:182 },
  { date:"30 Jun 2025", desc:"Water bill", income:0, expense:450 },
  { date:"1 Jul 2025", desc:"Plumbing works (Unblocking drains)", income:0, expense:250 },
  { date:"8 Jul 2025", desc:"Yvonne R22 part payment", income:1200, expense:0 },
  { date:"8 Jul 2025", desc:"R10 bath renovations", income:0, expense:450 },
  { date:"19 Jul 2025", desc:"Emil Addy Kushiator R6 part payment", income:800, expense:0 },
  { date:"19 Jul 2025", desc:"Gave mum", income:0, expense:300 },
  { date:"19 Jul 2025", desc:"Light prepaid", income:0, expense:150 },
  { date:"26 Jul 2025", desc:"Kudus R23 part payment", income:750, expense:0 },
  { date:"5 Aug 2025", desc:"Sent Georgina money", income:0, expense:200 },
  { date:"6 Aug 2025", desc:"Hawa R11 full payment", income:2000, expense:0 },
  { date:"6 Aug 2025", desc:"Leticia R9 part payment", income:1100, expense:0 },
  { date:"6 Aug 2025", desc:"House upkeep and mum pocket money", income:0, expense:900 },
  { date:"6 Aug 2025", desc:"Water bill", income:0, expense:558 },
  { date:"6 Aug 2025", desc:"Momo charges", income:0, expense:62 },
  { date:"6 Aug 2025", desc:"Paid for maize", income:0, expense:200 },
  { date:"7 Aug 2025", desc:"Osei Esther R26", income:500, expense:0 },
  { date:"8 Aug 2025", desc:"Transport to Kintampo", income:0, expense:120 },
  { date:"8 Aug 2025", desc:"Feeding and drinking water", income:0, expense:400 },
  { date:"9 Aug 2025", desc:"Renovation carpentry works", income:0, expense:1005 },
  { date:"9 Aug 2025", desc:"TNT to town to buy materials", income:0, expense:50 },
  { date:"9 Aug 2025", desc:"Workmanship Carpenter", income:0, expense:250 },
  { date:"9 Aug 2025", desc:"Sarkodie R19 part payment", income:400, expense:0 },
  { date:"9 Aug 2025", desc:"Franca R4 part payment", income:1200, expense:0 },
  { date:"10 Aug 2025", desc:"Joyce R24 part payment", income:1200, expense:0 },
  { date:"10 Aug 2025", desc:"Compound 1 bath renovation + workmanship", income:0, expense:1200 },
  { date:"10 Aug 2025", desc:"Alice R10", income:1200, expense:0 },
];

// ─── SPEC BADGE ───────────────────────────────────────────────────────────────
function SpecBadge({ spec }) {
  const map = {
    "BATH & TOILET": { bg: "#1a3a2a", color: "#4ade80", label: "B+T" },
    "BATH & NO TOILET": { bg: "#1a2f3a", color: "#38bdf8", label: "B" },
    "NO BATH & TOILET": { bg: "#2d1a3a", color: "#c084fc", label: "T" },
    "NO BATH & TOILET": { bg: "#2d1a3a", color: "#c084fc", label: "T" },
    "SMALL ROOM": { bg: "#2d2a1a", color: "#fbbf24", label: "S" },
    "BIG ROOM BATH & NO TOILET": { bg: "#1a3a2a", color: "#34d399", label: "BIG" },
  };
  const s = map[spec] || { bg: "#222", color: "#aaa", label: "?" };
  return (
    <span style={{
      background: s.bg, color: s.color, border: `1px solid ${s.color}33`,
      borderRadius: 4, padding: "2px 7px", fontSize: 11, fontFamily: "monospace", fontWeight: 700, letterSpacing: 1,
    }}>{s.label}</span>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [tab, setTab] = useState("dashboard");
  const [rooms, setRooms] = useLocalStorage("gmk_rooms", INITIAL_ROOMS);
  const [ledger, setLedger] = useLocalStorage("gmk_ledger", LEDGER_INIT);
  const [renoChecked, setRenoChecked] = useLocalStorage("gmk_reno", Array(RENOVATIONS.length).fill(false));
  const [historyView, setHistoryView] = useState("year1");
  const [search, setSearch] = useState("");
  const [filterSpec, setFilterSpec] = useState("All");
  const [filterStatus, setFilterStatus] = useState("All");
  const [editRoom, setEditRoom] = useState(null);
  const [payModal, setPayModal] = useState(null);
  const [payAmt, setPayAmt] = useState("");
  const [newEntry, setNewEntry] = useState({ date: "", desc: "", income: "", expense: "" });

  // ─── STATS ─────────────────────────────────────────────────────────────────
  const stats = useMemo(() => {
    const totalRent = rooms.reduce((s, r) => s + r.amount, 0);
    const collected = rooms.reduce((s, r) => s + r.paid, 0);
    const outstanding = rooms.reduce((s, r) => s + r.balance, 0);
    const booked = rooms.filter(r => r.status === "Booked").length;
    const available = rooms.filter(r => r.status === "Available").length;
    const totalIncome = ledger.reduce((s, e) => s + e.income, 0);
    const totalExpense = ledger.reduce((s, e) => s + e.expense, 0);
    return { totalRent, collected, outstanding, booked, available, totalIncome, totalExpense, net: totalIncome - totalExpense };
  }, [rooms, ledger]);

  // ─── FILTER ────────────────────────────────────────────────────────────────
  const filteredRooms = useMemo(() => rooms.filter(r => {
    const q = search.toLowerCase();
    const matchSearch = !q || r.student.toLowerCase().includes(q) || String(r.room).includes(q) || r.contact.includes(q);
    const matchSpec = filterSpec === "All" || r.spec === filterSpec;
    const matchStatus = filterStatus === "All" || r.status === filterStatus;
    return matchSearch && matchSpec && matchStatus;
  }), [rooms, search, filterSpec, filterStatus]);

  const specs = ["All", ...Array.from(new Set(rooms.map(r => r.spec)))];

  // ─── HANDLERS ──────────────────────────────────────────────────────────────
  function saveEditRoom() {
    setRooms(prev => prev.map(r => r.room === editRoom.room ? { ...editRoom, balance: editRoom.amount - editRoom.paid } : r));
    setEditRoom(null);
  }
  function applyPayment() {
    const amt = parseInt(payAmt) || 0;
    setRooms(prev => prev.map(r => r.room === payModal.room ? {
      ...r, paid: Math.min(r.paid + amt, r.amount), balance: Math.max(r.balance - amt, 0)
    } : r));
    setLedger(prev => [...prev, {
      date: new Date().toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }),
      desc: `Room ${payModal.room} – ${payModal.student} payment`,
      income: amt, expense: 0
    }]);
    setPayModal(null); setPayAmt("");
  }
  function addLedgerEntry() {
    if (!newEntry.desc) return;
    setLedger(prev => [...prev, { ...newEntry, income: parseInt(newEntry.income) || 0, expense: parseInt(newEntry.expense) || 0 }]);
    setNewEntry({ date: "", desc: "", income: "", expense: "" });
  }

  // ─── STYLES ────────────────────────────────────────────────────────────────
  const C = {
    bg: "#0d0f14", card: "#13161e", border: "#1e2330", accent: "#f59e0b",
    text: "#e8eaf0", muted: "#6b7280", success: "#22c55e", danger: "#ef4444",
    info: "#38bdf8", purple: "#a78bfa",
  };
  const card = { background: C.card, border: `1px solid ${C.border}`, borderRadius: 10, padding: 20 };
  const inp = {
    background: "#0d0f14", border: `1px solid ${C.border}`, color: C.text,
    borderRadius: 6, padding: "7px 11px", fontSize: 13, outline: "none", width: "100%", boxSizing: "border-box"
  };
  const btn = (bg, color="#0d0f14") => ({
    background: bg, color, border: "none", borderRadius: 6, padding: "7px 16px",
    fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "inherit",
  });

  const tabs = [
    { id: "dashboard", label: "Dashboard" },
    { id: "rooms", label: "Rooms" },
    { id: "ledger", label: "Ledger" },
    { id: "history", label: "History" },
    { id: "renovations", label: "Renovations" },
  ];

  return (
    <div style={{ background: C.bg, minHeight: "100vh", color: C.text, fontFamily: "'Sora', 'Segoe UI', sans-serif", fontSize: 14 }}>
      <link href="https://fonts.googleapis.com/css2?family=Sora:wght@300;400;600;700;800&display=swap" rel="stylesheet" />

      {/* HEADER */}
      <div style={{ background: C.card, borderBottom: `1px solid ${C.border}`, padding: "0 24px", display: "flex", alignItems: "center", gap: 24, position: "sticky", top: 0, zIndex: 100 }}>
        <div style={{ padding: "14px 0", borderRight: `1px solid ${C.border}`, paddingRight: 24, marginRight: 8 }}>
          <div style={{ fontSize: 11, color: C.accent, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase" }}>GMK</div>
          <div style={{ fontSize: 16, fontWeight: 800, lineHeight: 1.1 }}>Hostel Manager</div>
        </div>
        {tabs.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)} style={{
            background: "none", border: "none", color: tab === t.id ? C.accent : C.muted,
            fontFamily: "inherit", fontSize: 13, fontWeight: 600, cursor: "pointer",
            padding: "18px 4px", borderBottom: tab === t.id ? `2px solid ${C.accent}` : "2px solid transparent",
            transition: "all .15s"
          }}>{t.label}</button>
        ))}
        <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 14 }}>
          <span style={{ fontSize: 11, color: C.success }}>● Auto-saving</span>
          <button onClick={() => {
            if (window.confirm("Reset all current-year data to original? History is kept.")) {
              setRooms(INITIAL_ROOMS);
              setLedger(LEDGER_INIT);
              setRenoChecked(Array(RENOVATIONS.length).fill(false));
            }
          }} style={{ ...btn(C.border, C.danger), fontSize: 11, padding: "4px 10px" }}>Reset Data</button>
        </div>
      </div>

      <div style={{ padding: 24, maxWidth: 1200, margin: "0 auto" }}>

        {/* ── DASHBOARD ──────────────────────────────────────────────────────── */}
        {tab === "dashboard" && (
          <div>
            <div style={{ marginBottom: 24 }}>
              <div style={{ fontSize: 22, fontWeight: 800 }}>Overview</div>
              <div style={{ color: C.muted, fontSize: 13 }}>Current academic year · {rooms.length} rooms</div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(200px,1fr))", gap: 14, marginBottom: 24 }}>
              {[
                { label: "Total Rent", val: `GH₵ ${stats.totalRent.toLocaleString()}`, color: C.text },
                { label: "Collected", val: `GH₵ ${stats.collected.toLocaleString()}`, color: C.success },
                { label: "Outstanding", val: `GH₵ ${stats.outstanding.toLocaleString()}`, color: C.danger },
                { label: "Booked", val: stats.booked, color: C.accent },
                { label: "Available", val: stats.available, color: C.info },
                { label: "Net Cash", val: `GH₵ ${stats.net.toLocaleString()}`, color: stats.net >= 0 ? C.success : C.danger },
              ].map(s => (
                <div key={s.label} style={{ ...card, textAlign: "center" }}>
                  <div style={{ fontSize: 11, color: C.muted, textTransform: "uppercase", letterSpacing: 1, marginBottom: 6 }}>{s.label}</div>
                  <div style={{ fontSize: 26, fontWeight: 800, color: s.color }}>{s.val}</div>
                </div>
              ))}
            </div>

            {/* Outstanding rooms */}
            <div style={card}>
              <div style={{ fontWeight: 700, marginBottom: 14, fontSize: 15 }}>Rooms with Outstanding Balance</div>
              {rooms.filter(r => r.balance > 0).length === 0
                ? <div style={{ color: C.success, fontSize: 13 }}>✓ All rooms fully paid</div>
                : <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                  {rooms.filter(r => r.balance > 0).map(r => (
                    <div key={r.room} style={{ background: "#1c1008", border: `1px solid ${C.accent}44`, borderRadius: 8, padding: "10px 14px", minWidth: 170 }}>
                      <div style={{ fontWeight: 700, fontSize: 13 }}>Room {r.room}</div>
                      <div style={{ fontSize: 12, color: C.muted }}>{r.student || "—"}</div>
                      <div style={{ color: C.danger, fontWeight: 700, marginTop: 4 }}>GH₵ {r.balance.toLocaleString()} owed</div>
                    </div>
                  ))}
                </div>
              }
            </div>

            {/* Collection rate bar */}
            <div style={{ ...card, marginTop: 14 }}>
              <div style={{ fontWeight: 700, marginBottom: 10 }}>Collection Rate</div>
              <div style={{ background: "#1e2330", borderRadius: 99, height: 12, overflow: "hidden" }}>
                <div style={{
                  width: `${Math.round(stats.collected / stats.totalRent * 100)}%`,
                  background: `linear-gradient(90deg, ${C.accent}, ${C.success})`,
                  height: "100%", borderRadius: 99, transition: "width .6s"
                }} />
              </div>
              <div style={{ fontSize: 12, color: C.muted, marginTop: 6 }}>
                {Math.round(stats.collected / stats.totalRent * 100)}% collected · GH₵ {stats.collected.toLocaleString()} of GH₵ {stats.totalRent.toLocaleString()}
              </div>
            </div>
          </div>
        )}

        {/* ── ROOMS ──────────────────────────────────────────────────────────── */}
        {tab === "rooms" && (
          <div>
            <div style={{ display: "flex", gap: 10, marginBottom: 16, flexWrap: "wrap", alignItems: "center" }}>
              <input placeholder="Search name, room, contact…" value={search} onChange={e => setSearch(e.target.value)}
                style={{ ...inp, width: 220 }} />
              <select value={filterSpec} onChange={e => setFilterSpec(e.target.value)} style={{ ...inp, width: 200 }}>
                {specs.map(s => <option key={s}>{s}</option>)}
              </select>
              <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)} style={{ ...inp, width: 130 }}>
                {["All", "Booked", "Available"].map(s => <option key={s}>{s}</option>)}
              </select>
              <div style={{ marginLeft: "auto", color: C.muted, fontSize: 13 }}>{filteredRooms.length} rooms</div>
            </div>

            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                <thead>
                  <tr style={{ borderBottom: `1px solid ${C.border}` }}>
                    {["#", "Spec", "Rent", "Student", "Contact", "Paid", "Balance", "Status", "Actions"].map(h => (
                      <th key={h} style={{ padding: "8px 12px", textAlign: "left", color: C.muted, fontWeight: 600, fontSize: 11, textTransform: "uppercase", letterSpacing: 1, whiteSpace: "nowrap" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filteredRooms.map(r => (
                    <tr key={r.room} style={{ borderBottom: `1px solid ${C.border}22`, transition: "background .1s" }}
                      onMouseEnter={e => e.currentTarget.style.background = "#13161e"}
                      onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                      <td style={{ padding: "10px 12px", fontWeight: 700, color: C.accent }}>{r.room}</td>
                      <td style={{ padding: "10px 12px" }}><SpecBadge spec={r.spec} /></td>
                      <td style={{ padding: "10px 12px", fontFamily: "monospace" }}>GH₵ {r.amount.toLocaleString()}</td>
                      <td style={{ padding: "10px 12px" }}>{r.student || <span style={{ color: C.muted }}>—</span>}</td>
                      <td style={{ padding: "10px 12px", fontFamily: "monospace", color: C.muted }}>{r.contact || "—"}</td>
                      <td style={{ padding: "10px 12px", color: C.success, fontFamily: "monospace" }}>GH₵ {r.paid.toLocaleString()}</td>
                      <td style={{ padding: "10px 12px", fontFamily: "monospace", color: r.balance > 0 ? C.danger : C.success }}>
                        {r.balance > 0 ? `GH₵ ${r.balance.toLocaleString()}` : "✓ Paid"}
                      </td>
                      <td style={{ padding: "10px 12px" }}>
                        <span style={{
                          padding: "2px 8px", borderRadius: 99, fontSize: 11, fontWeight: 700,
                          background: r.status === "Booked" ? "#1a3a1a" : "#2d2008",
                          color: r.status === "Booked" ? C.success : C.accent
                        }}>{r.status}</span>
                      </td>
                      <td style={{ padding: "10px 12px" }}>
                        <div style={{ display: "flex", gap: 6 }}>
                          {r.balance > 0 && (
                            <button onClick={() => { setPayModal(r); setPayAmt(""); }} style={{ ...btn(C.success), padding: "4px 10px", fontSize: 11 }}>Pay</button>
                          )}
                          <button onClick={() => setEditRoom({ ...r })} style={{ ...btn(C.border, C.text), padding: "4px 10px", fontSize: 11 }}>Edit</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ── LEDGER ─────────────────────────────────────────────────────────── */}
        {tab === "ledger" && (
          <div>
            <div style={{ display: "flex", gap: 12, marginBottom: 20, flexWrap: "wrap" }}>
              {[
                { label: "Total Income", val: `GH₵ ${stats.totalIncome.toLocaleString()}`, color: C.success },
                { label: "Total Expenses", val: `GH₵ ${stats.totalExpense.toLocaleString()}`, color: C.danger },
                { label: "Net Balance", val: `GH₵ ${stats.net.toLocaleString()}`, color: stats.net >= 0 ? C.success : C.danger },
              ].map(s => (
                <div key={s.label} style={{ ...card, flex: 1, minWidth: 160, textAlign: "center" }}>
                  <div style={{ fontSize: 11, color: C.muted, textTransform: "uppercase", letterSpacing: 1, marginBottom: 4 }}>{s.label}</div>
                  <div style={{ fontSize: 22, fontWeight: 800, color: s.color }}>{s.val}</div>
                </div>
              ))}
            </div>

            {/* Add entry */}
            <div style={{ ...card, marginBottom: 16 }}>
              <div style={{ fontWeight: 700, marginBottom: 12 }}>Add Entry</div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                <input placeholder="Date (e.g. 10 Aug 2025)" value={newEntry.date} onChange={e => setNewEntry(p => ({ ...p, date: e.target.value }))} style={{ ...inp, width: 160 }} />
                <input placeholder="Description" value={newEntry.desc} onChange={e => setNewEntry(p => ({ ...p, desc: e.target.value }))} style={{ ...inp, flex: 1, minWidth: 200 }} />
                <input placeholder="Income" type="number" value={newEntry.income} onChange={e => setNewEntry(p => ({ ...p, income: e.target.value }))} style={{ ...inp, width: 100 }} />
                <input placeholder="Expense" type="number" value={newEntry.expense} onChange={e => setNewEntry(p => ({ ...p, expense: e.target.value }))} style={{ ...inp, width: 100 }} />
                <button onClick={addLedgerEntry} style={btn(C.accent)}>Add</button>
              </div>
            </div>

            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                <thead>
                  <tr style={{ borderBottom: `1px solid ${C.border}` }}>
                    {["Date", "Description", "Income", "Expense", "Balance"].map(h => (
                      <th key={h} style={{ padding: "8px 12px", textAlign: "left", color: C.muted, fontWeight: 600, fontSize: 11, textTransform: "uppercase", letterSpacing: 1 }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {(() => {
                    let running = 0;
                    return ledger.map((e, i) => {
                      running += e.income - e.expense;
                      return (
                        <tr key={i} style={{ borderBottom: `1px solid ${C.border}22` }}>
                          <td style={{ padding: "9px 12px", color: C.muted, whiteSpace: "nowrap" }}>{e.date}</td>
                          <td style={{ padding: "9px 12px" }}>{e.desc}</td>
                          <td style={{ padding: "9px 12px", color: e.income ? C.success : C.muted, fontFamily: "monospace" }}>{e.income ? `GH₵ ${e.income.toLocaleString()}` : "—"}</td>
                          <td style={{ padding: "9px 12px", color: e.expense ? C.danger : C.muted, fontFamily: "monospace" }}>{e.expense ? `GH₵ ${e.expense.toLocaleString()}` : "—"}</td>
                          <td style={{ padding: "9px 12px", fontFamily: "monospace", fontWeight: 700, color: running >= 0 ? C.success : C.danger }}>GH₵ {running.toLocaleString()}</td>
                        </tr>
                      );
                    });
                  })()}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ── HISTORY ────────────────────────────────────────────────────────── */}
        {tab === "history" && (
          <div>
            <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
              {Object.entries(HISTORY).map(([k, v]) => (
                <button key={k} onClick={() => setHistoryView(k)} style={{
                  ...btn(historyView === k ? C.accent : C.border, historyView === k ? "#0d0f14" : C.text)
                }}>{v.label}</button>
              ))}
            </div>
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                <thead>
                  <tr style={{ borderBottom: `1px solid ${C.border}` }}>
                    {["Room", "Spec", "Rent", "Student", "Contact",
                      ...(historyView === "year1" ? ["Collected (Bruno)", "Actual", "Total", "Rcvd (Maalug)"] : ["Paid", "Balance"])
                    ].map(h => (
                      <th key={h} style={{ padding: "8px 10px", textAlign: "left", color: C.muted, fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: 1, whiteSpace: "nowrap" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {HISTORY[historyView].rooms.map(r => (
                    <tr key={r.room} style={{ borderBottom: `1px solid ${C.border}22` }}>
                      <td style={{ padding: "9px 10px", fontWeight: 700, color: C.accent }}>{r.room}</td>
                      <td style={{ padding: "9px 10px" }}><SpecBadge spec={r.spec} /></td>
                      <td style={{ padding: "9px 10px", fontFamily: "monospace" }}>GH₵ {r.amount.toLocaleString()}</td>
                      <td style={{ padding: "9px 10px" }}>{r.student}</td>
                      <td style={{ padding: "9px 10px", fontFamily: "monospace", color: C.muted }}>{r.contact || "—"}</td>
                      {historyView === "year1" ? <>
                        <td style={{ padding: "9px 10px", fontFamily: "monospace" }}>{r.collected_bruno ? `GH₵ ${r.collected_bruno}` : "—"}</td>
                        <td style={{ padding: "9px 10px", fontFamily: "monospace" }}>GH₵ {r.actual}</td>
                        <td style={{ padding: "9px 10px", fontFamily: "monospace" }}>GH₵ {r.total}</td>
                        <td style={{ padding: "9px 10px", fontFamily: "monospace", color: r.received_maalug > 0 ? C.success : C.muted }}>{r.received_maalug ? `GH₵ ${r.received_maalug}` : "—"}</td>
                      </> : <>
                        <td style={{ padding: "9px 10px", fontFamily: "monospace", color: C.success }}>GH₵ {r.paid}</td>
                        <td style={{ padding: "9px 10px", fontFamily: "monospace", color: r.balance > 0 ? C.danger : C.success }}>{r.balance > 0 ? `GH₵ ${r.balance}` : "✓"}</td>
                      </>}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ── RENOVATIONS ────────────────────────────────────────────────────── */}
        {tab === "renovations" && (
          <div style={{ maxWidth: 600 }}>
            <div style={{ fontSize: 18, fontWeight: 800, marginBottom: 6 }}>Renovation Tasks</div>
            <div style={{ color: C.muted, fontSize: 13, marginBottom: 20 }}>Planned works for next academic year</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {RENOVATIONS.map((r, i) => (
                <div key={i} onClick={() => setRenoChecked(p => { const n = [...p]; n[i] = !n[i]; return n; })}
                  style={{ ...card, display: "flex", alignItems: "center", gap: 14, cursor: "pointer",
                    opacity: renoChecked[i] ? 0.5 : 1, transition: "opacity .2s",
                    borderColor: renoChecked[i] ? C.success + "55" : C.border }}>
                  <div style={{
                    width: 22, height: 22, borderRadius: 6, border: `2px solid ${renoChecked[i] ? C.success : C.muted}`,
                    background: renoChecked[i] ? C.success + "22" : "transparent",
                    display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0
                  }}>
                    {renoChecked[i] && <span style={{ color: C.success, fontSize: 14 }}>✓</span>}
                  </div>
                  <div style={{ textDecoration: renoChecked[i] ? "line-through" : "none", color: renoChecked[i] ? C.muted : C.text }}>
                    {r}
                  </div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 18, color: C.muted, fontSize: 13 }}>
              {renoChecked.filter(Boolean).length} / {RENOVATIONS.length} completed
            </div>
          </div>
        )}
      </div>

      {/* ── EDIT MODAL ─────────────────────────────────────────────────────────── */}
      {editRoom && (
        <div style={{ position: "fixed", inset: 0, background: "#000a", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 200 }}>
          <div style={{ ...card, width: 380, maxWidth: "95vw" }}>
            <div style={{ fontWeight: 800, fontSize: 16, marginBottom: 16 }}>Edit Room {editRoom.room}</div>
            {[
              { label: "Student Name", key: "student" }, { label: "Contact", key: "contact" },
              { label: "Rent (GH₵)", key: "amount", type: "number" }, { label: "Paid (GH₵)", key: "paid", type: "number" },
            ].map(f => (
              <div key={f.key} style={{ marginBottom: 12 }}>
                <div style={{ fontSize: 11, color: C.muted, marginBottom: 4, textTransform: "uppercase", letterSpacing: 1 }}>{f.label}</div>
                <input value={editRoom[f.key]} type={f.type || "text"}
                  onChange={e => setEditRoom(p => ({ ...p, [f.key]: f.type === "number" ? parseInt(e.target.value) || 0 : e.target.value }))}
                  style={inp} />
              </div>
            ))}
            <div style={{ marginBottom: 12 }}>
              <div style={{ fontSize: 11, color: C.muted, marginBottom: 4, textTransform: "uppercase", letterSpacing: 1 }}>Status</div>
              <select value={editRoom.status} onChange={e => setEditRoom(p => ({ ...p, status: e.target.value }))} style={inp}>
                <option>Booked</option><option>Available</option>
              </select>
            </div>
            <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
              <button onClick={saveEditRoom} style={btn(C.accent)}>Save</button>
              <button onClick={() => setEditRoom(null)} style={btn(C.border, C.text)}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* ── PAY MODAL ─────────────────────────────────────────────────────────── */}
      {payModal && (
        <div style={{ position: "fixed", inset: 0, background: "#000a", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 200 }}>
          <div style={{ ...card, width: 320, maxWidth: "95vw" }}>
            <div style={{ fontWeight: 800, fontSize: 16, marginBottom: 6 }}>Record Payment</div>
            <div style={{ color: C.muted, fontSize: 13, marginBottom: 16 }}>Room {payModal.room} · {payModal.student}</div>
            <div style={{ fontSize: 12, color: C.danger, marginBottom: 12 }}>Balance: GH₵ {payModal.balance.toLocaleString()}</div>
            <input placeholder="Amount (GH₵)" type="number" value={payAmt} onChange={e => setPayAmt(e.target.value)} style={inp} />
            <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
              <button onClick={applyPayment} style={btn(C.success)}>Confirm</button>
              <button onClick={() => setPayModal(null)} style={btn(C.border, C.text)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
