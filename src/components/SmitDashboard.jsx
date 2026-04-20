import { useState } from "react";
import smitLogo from "../assets/logo.6lrMPvRL.png";
import userAvatar from "../assets/4130253878215.jpg";

const Icons = {
  Dashboard: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="3" y="3" width="7" height="7" rx="1" strokeWidth="2" />
      <rect x="14" y="3" width="7" height="7" rx="1" strokeWidth="2" />
      <rect x="3" y="14" width="7" height="7" rx="1" strokeWidth="2" />
      <rect x="14" y="14" width="7" height="7" rx="1" strokeWidth="2" />
    </svg>
  ),
  Progress: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  Attendance: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="3" y="4" width="18" height="18" rx="2" strokeWidth="2" />
      <line x1="16" y1="2" x2="16" y2="6" strokeWidth="2" strokeLinecap="round" />
      <line x1="8" y1="2" x2="8" y2="6" strokeWidth="2" strokeLinecap="round" />
      <line x1="3" y1="10" x2="21" y2="10" strokeWidth="2" />
    </svg>
  ),
  Payment: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="1" y="4" width="22" height="16" rx="2" strokeWidth="2" />
      <line x1="1" y1="10" x2="23" y2="10" strokeWidth="2" />
    </svg>
  ),
  Assignment: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" strokeWidth="2" />
      <polyline points="14 2 14 8 20 8" strokeWidth="2" />
      <line x1="16" y1="13" x2="8" y2="13" strokeWidth="2" strokeLinecap="round" />
      <line x1="16" y1="17" x2="8" y2="17" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
  Quiz: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <circle cx="12" cy="12" r="10" strokeWidth="2" />
      <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" strokeWidth="2" strokeLinecap="round" />
      <line x1="12" y1="17" x2="12.01" y2="17" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
  Home: () => (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" strokeWidth="2" />
      <polyline points="9 22 9 12 15 12 15 22" strokeWidth="2" />
    </svg>
  ),
  ChevronRight: () => (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <polyline points="9 18 15 12 9 6" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
  ChevronLeft: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <polyline points="15 18 9 12 15 6" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
  Clock: () => (
    <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="#10b981">
      <circle cx="12" cy="12" r="10" strokeWidth="2" />
      <polyline points="12 6 12 12 16 14" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
  Graduation: () => (
    <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="#8b5cf6">
      <path d="M22 10v6M2 10l10-5 10 5-10 5z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M6 12v5c3 3 9 3 12 0v-5" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
  Calendar: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="3" y="4" width="18" height="18" rx="2" strokeWidth="2" />
      <line x1="16" y1="2" x2="16" y2="6" strokeWidth="2" strokeLinecap="round" />
      <line x1="8" y1="2" x2="8" y2="6" strokeWidth="2" strokeLinecap="round" />
      <line x1="3" y1="10" x2="21" y2="10" strokeWidth="2" />
    </svg>
  ),
  Book: () => (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" strokeWidth="2" strokeLinecap="round" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" strokeWidth="2" />
    </svg>
  ),
  MapPin: () => (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" strokeWidth="2" />
      <circle cx="12" cy="10" r="3" strokeWidth="2" />
    </svg>
  ),
  Hash: () => (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <line x1="4" y1="9" x2="20" y2="9" strokeWidth="2" strokeLinecap="round" />
      <line x1="4" y1="15" x2="20" y2="15" strokeWidth="2" strokeLinecap="round" />
      <line x1="10" y1="3" x2="8" y2="21" strokeWidth="2" strokeLinecap="round" />
      <line x1="16" y1="3" x2="14" y2="21" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
  Award: () => (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <circle cx="12" cy="8" r="6" strokeWidth="2" />
      <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  Copy: () => (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="9" y="9" width="13" height="13" rx="2" strokeWidth="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" strokeWidth="2" />
    </svg>
  ),
  Feedback: () => (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" strokeWidth="2" />
    </svg>
  ),
  Menu: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <line x1="3" y1="6" x2="21" y2="6" strokeWidth="2" strokeLinecap="round" />
      <line x1="3" y1="12" x2="21" y2="12" strokeWidth="2" strokeLinecap="round" />
      <line x1="3" y1="18" x2="21" y2="18" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
  Close: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <line x1="18" y1="6" x2="6" y2="18" strokeWidth="2" strokeLinecap="round" />
      <line x1="6" y1="6" x2="18" y2="18" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
};

const navItems = [
  { label: "Dashboard", icon: Icons.Dashboard, active: true },
  { label: "Progress", icon: Icons.Progress },
  { label: "Attendance", icon: Icons.Attendance },
  { label: "Payment", icon: Icons.Payment },
  { label: "Assignment", icon: Icons.Assignment },
  { label: "Quiz", icon: Icons.Quiz },
];

// ── Mobile Bottom Nav ──────────────────────────────────────────────────────
const MobileBottomNav = () => (
  <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 shadow-lg z-40 flex md:hidden">
    {navItems.map(({ label, icon: Icon, active }) => (
      <button
        key={label}
        className={`flex-1 flex flex-col items-center py-2 gap-0.5 ${active ? "text-blue-600" : "text-gray-400"}`}
      >
        <Icon />
        <span className="text-[9px] font-semibold">{label}</span>
      </button>
    ))}
  </nav>
);

// ── Sidebar ────────────────────────────────────────────────────────────────
// Strategy:
//   Mobile  → fixed drawer (off-screen by default, slides in when mobileOpen=true)
//   Desktop → static element in flex flow (always visible, collapses width)
const Sidebar = ({ collapsed, setCollapsed, mobileOpen, setMobileOpen }) => (
  <>
    {/* Overlay — mobile only */}
    {mobileOpen && (
      <div
        className="fixed inset-0 bg-black/40 z-40 md:hidden"
        onClick={() => setMobileOpen(false)}
      />
    )}

    <aside
      style={{ willChange: "transform" }}
      className={[
        // shared
        "flex flex-col bg-white border-r border-gray-100 shadow-sm transition-all duration-300 overflow-hidden",
        // mobile: fixed drawer
        "fixed top-0 left-0 h-full w-64 z-50",
        mobileOpen ? "translate-x-0" : "-translate-x-full",
        // desktop: undo fixed, become static flex child
        "md:relative md:translate-x-0 md:z-auto md:h-auto md:min-h-screen",
        collapsed ? "md:w-16" : "md:w-56",
      ].join(" ")}
    >
      {/* Logo */}
      <div className="flex items-center justify-between px-4 py-4 border-b border-gray-100 flex-shrink-0">
        <img
          src={smitLogo}
          alt="SMIT"
          className={`object-contain ${collapsed ? "md:h-8 md:w-8" : ""} h-10 w-auto`}
        />
        <button
          onClick={() => setMobileOpen(false)}
          className="md:hidden p-1 rounded-lg hover:bg-gray-100 text-gray-500"
        >
          <Icons.Close />
        </button>
      </div>

      {/* Desktop collapse toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="hidden md:flex absolute -right-3 top-[22px] w-6 h-6 bg-white border border-gray-200 rounded-full items-center justify-center shadow-sm hover:bg-gray-50 z-10"
      >
        {collapsed ? <Icons.ChevronRight /> : <Icons.ChevronLeft />}
      </button>

      {/* Nav */}
      <nav className="flex-1 py-4 px-2 space-y-1 overflow-y-auto">
        {navItems.map(({ label, icon: Icon, active }) => (
          <button
            key={label}
            onClick={() => setMobileOpen(false)}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all group ${
              active ? "bg-blue-50 text-blue-600" : "text-gray-500 hover:bg-gray-50 hover:text-gray-700"
            }`}
          >
            <span className={`flex-shrink-0 ${active ? "text-blue-600" : "text-gray-400 group-hover:text-gray-600"}`}>
              <Icon />
            </span>
            <span className={`text-sm font-medium whitespace-nowrap ${collapsed ? "md:hidden" : ""}`}>
              {label}
            </span>
          </button>
        ))}
      </nav>

      {/* User */}
      <div className={`border-t border-gray-100 px-3 py-4 flex items-center gap-3 flex-shrink-0 ${collapsed ? "md:justify-center" : ""}`}>
        <img
          src={userAvatar}
          alt="Idrees Ahmed"
          className="w-9 h-9 rounded-full object-cover flex-shrink-0 shadow border-2 border-gray-200"
          onError={(e) => { e.target.style.display = "none"; e.target.nextSibling.style.display = "flex"; }}
        />
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 items-center justify-center flex-shrink-0 shadow hidden">
          <span className="text-white text-sm font-bold">IA</span>
        </div>
        <p className={`text-sm font-semibold text-gray-800 truncate ${collapsed ? "md:hidden" : ""}`}>
          Idrees Ahmed
        </p>
      </div>
    </aside>
  </>
);

// ── Stat Card ──────────────────────────────────────────────────────────────
const StatCard = ({ value, label, icon: Icon }) => (
  <div className="bg-white rounded-2xl border border-gray-100 shadow-sm px-4 py-4 flex items-center justify-between flex-1 min-w-0">
    <div>
      <p className="text-xl sm:text-2xl font-bold text-gray-800">{value}</p>
      <p className="text-xs sm:text-sm text-gray-500 mt-0.5">{label}</p>
    </div>
    <div className="p-2 sm:p-3 rounded-full bg-gray-50 flex-shrink-0"><Icon /></div>
  </div>
);

// ── Class Schedule ─────────────────────────────────────────────────────────
const days = [
  { short: "SUN", num: 19, highlight: false },
  { short: "Mon", num: 20, highlight: false },
  { short: "Tue", num: 21, highlight: true },
  { short: "Wed", num: 22, highlight: false },
  { short: "Thu", num: 23, highlight: true },
  { short: "Fri", num: 24, highlight: false },
  { short: "Sat", num: 25, highlight: false },
];

const ClassSchedule = () => {
  const [tab, setTab] = useState("Quizzes");
  const tabs = ["Assignments", "Quizzes", "Events"];
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex flex-col gap-4">
      <div className="flex items-center gap-2">
        <Icons.Calendar />
        <h3 className="font-semibold text-gray-800">Class Schedule</h3>
      </div>
      <div className="grid grid-cols-7 gap-1">
        {days.map((d) => (
          <button key={d.num} className={`flex flex-col items-center py-2 px-0.5 rounded-xl text-[10px] sm:text-xs font-semibold transition-all ${d.highlight ? "bg-green-500 text-white shadow" : d.short === "SUN" ? "bg-green-100 text-green-700" : "text-gray-500 hover:bg-gray-50"}`}>
            <span className="uppercase tracking-wide">{d.short}</span>
            <span className="text-xs sm:text-sm font-bold mt-0.5">{d.num}</span>
          </button>
        ))}
      </div>
      <div className="flex rounded-xl bg-gray-100 p-1 gap-1">
        {tabs.map((t) => (
          <button key={t} onClick={() => setTab(t)} className={`flex-1 text-[10px] sm:text-xs font-semibold py-1.5 rounded-lg transition-all ${tab === t ? "bg-white shadow text-gray-800" : "text-gray-500"}`}>
            {t}
          </button>
        ))}
      </div>
      <div className="flex items-center justify-center py-4 text-gray-400 text-sm">
        No upcoming {tab.toLowerCase()}
      </div>
    </div>
  );
};

// ── Active Course ──────────────────────────────────────────────────────────
const ActiveCourse = () => (
  <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 sm:p-6">
    <div className="flex items-start justify-between mb-1 gap-2">
      <h2 className="text-base sm:text-xl font-bold text-gray-900">Modern Web Application Development</h2>
      <span className="flex-shrink-0 px-2 py-1 rounded-full border-2 border-green-500 text-green-600 text-[10px] sm:text-xs font-bold tracking-wide">ENROLLED</span>
    </div>
    <div className="flex items-center gap-1.5 text-gray-500 text-sm mb-4">
      <Icons.Book /><span>WMA</span>
    </div>
    <div className="flex flex-wrap gap-2 mb-4">
      {["Tue 09:00 AM – 11:00 AM", "Thu 09:00 AM – 11:00 AM", "Sun 09:00 AM – 11:00 AM"].map((s) => (
        <span key={s} className="px-2 py-1 rounded-full bg-gray-100 text-gray-600 text-[10px] sm:text-xs font-medium border border-gray-200">{s}</span>
      ))}
    </div>
    <div className="mb-4">
      <div className="flex justify-end mb-1"><span className="text-sm font-semibold text-gray-600">66%</span></div>
      <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">
        <div className="h-full bg-green-500 rounded-full" style={{ width: "66%" }} />
      </div>
    </div>
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-gray-600">
      {[
        { Icon: Icons.Hash, label: "Batch:", value: "8" },
        { Icon: Icons.Award, label: "Roll:", value: "411366" },
        { Icon: Icons.MapPin, label: "Campus:", value: "Memon Society Campus" },
        { Icon: Icons.MapPin, label: "City:", value: "Hyderabad" },
      ].map(({ Icon, label, value }) => (
        <div key={label} className="flex items-center gap-2">
          <span className="text-gray-400 flex-shrink-0"><Icon /></span>
          <span className="font-medium text-gray-500">{label}</span>
          <span className="font-semibold text-gray-800 truncate">{value}</span>
        </div>
      ))}
    </div>
  </div>
);

// ── Fee Table ──────────────────────────────────────────────────────────────
const FeeTable = () => (
  <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
    <div className="overflow-x-auto">
      <table className="w-full text-sm min-w-[520px]">
        <thead>
          <tr className="bg-gray-50 border-b border-gray-100">
            {["Month", "Amount", "Type", "Due date", "Voucher ID", "Status"].map((h) => (
              <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide whitespace-nowrap">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          <tr className="hover:bg-gray-50 transition-colors">
            <td className="px-4 py-4 text-gray-700 font-medium whitespace-nowrap">Apr 2026</td>
            <td className="px-4 py-4 text-gray-800 font-semibold whitespace-nowrap">Rs: 1000 /-</td>
            <td className="px-4 py-4 text-gray-600 whitespace-nowrap">Monthly</td>
            <td className="px-4 py-4 text-gray-600 whitespace-nowrap">08-Apr-2026</td>
            <td className="px-4 py-4">
              <div className="flex items-center gap-2 text-gray-600">
                <span className="whitespace-nowrap">202604411366</span>
                <button className="p-1 rounded hover:bg-gray-100 text-gray-400 hover:text-gray-600"><Icons.Copy /></button>
              </div>
            </td>
            <td className="px-4 py-4">
              <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-bold border border-green-200 whitespace-nowrap">PAID</span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
);

// ── Main ───────────────────────────────────────────────────────────────────
export default function SmitDashboard({ onLogout }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-gray-50 font-sans">

      {/* SINGLE Sidebar — fixed drawer on mobile, static on desktop */}
      <Sidebar
        collapsed={collapsed}
        setCollapsed={setCollapsed}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      {/* Main */}
      <main className="flex-1 flex flex-col min-w-0">

        {/* Header */}
        <header className="bg-white border-b border-gray-100 px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button onClick={() => setMobileOpen(true)} className="md:hidden p-2 rounded-xl hover:bg-gray-100 text-gray-600">
              <Icons.Menu />
            </button>
            <nav className="hidden sm:flex items-center gap-2 text-sm text-gray-500">
              <span className="flex items-center gap-1 hover:text-gray-700 cursor-pointer">
                <Icons.Home /><span>Home</span>
              </span>
              <Icons.ChevronRight />
              <span className="text-gray-800 font-semibold text-xs sm:text-sm truncate max-w-[200px] sm:max-w-none">
                Modern Web Application Development
              </span>
            </nav>
            <span className="sm:hidden text-gray-800 font-semibold text-sm">Dashboard</span>
          </div>

          <div className="flex items-center gap-2">
            <button className="flex items-center gap-1.5 bg-gray-900 hover:bg-gray-700 text-white px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold shadow">
              <Icons.Feedback />
              <span className="hidden sm:inline">Feedback</span>
            </button>
            {onLogout && (
              <button onClick={onLogout} className="flex items-center gap-1.5 bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
                <span className="hidden sm:inline">Logout</span>
              </button>
            )}
          </div>
        </header>

        {/* Content */}
        <div className="flex flex-1 gap-4 sm:gap-6 p-4 sm:p-6 pb-20 md:pb-6">
          <div className="flex-1 flex flex-col gap-4 sm:gap-6 min-w-0">

            <div className="flex gap-3 sm:gap-4">
              <StatCard value="115/133" label="Attendance" icon={Icons.Clock} />
              <StatCard value="0/37" label="Assignment" icon={Icons.Graduation} />
            </div>

            <div>
              <h2 className="text-sm sm:text-base font-semibold text-gray-800 mb-2 sm:mb-3">Active Course</h2>
              <ActiveCourse />
            </div>

            {/* Schedule visible on mobile/tablet below course */}
            <div className="lg:hidden">
              <h2 className="text-sm font-semibold text-gray-800 mb-2">Class Schedule</h2>
              <ClassSchedule />
            </div>

            <div>
              <h2 className="text-sm sm:text-base font-semibold text-gray-800 mb-2 sm:mb-3">Fee</h2>
              <FeeTable />
            </div>
          </div>

          {/* Right panel — large screens only */}
          <div className="w-72 flex-shrink-0 hidden lg:block">
            <ClassSchedule />
          </div>
        </div>
      </main>

      <MobileBottomNav />
    </div>
  );
}
