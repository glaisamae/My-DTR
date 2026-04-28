import { useState, useCallback, useEffect } from "react";

// ─── localStorage helpers ─────────────────────────────────────────────────────
// ─── API helpers (replaces localStorage) ─────────────────────────────────────
const API = "http://localhost:3001/api";

const loadRecords = async () => {
  try {
    const res = await fetch(`${API}/records`);
    return await res.json();
  } catch {
    return {};
  }
};

const saveRecord = async (date, data) => {
  try {
    await fetch(`${API}/records`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ date, ...data }),
    });
  } catch {
    console.warn("DTR: could not save to database");
  }
};

const deleteRecord = async (date) => {
  try {
    await fetch(`${API}/records/${date}`, { method: "DELETE" });
  } catch {
    console.warn("DTR: could not delete from database");
  }
};
// ─── Constants ───────────────────────────────────────────────────────────────
const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const WEEKDAYS_FULL = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MOODS = ["🌟 Great", "😊 Good", "😐 Neutral", "😴 Tired", "😤 Stressed"];

// ─── Quick-fill presets ───────────────────────────────────────────────────────
const PRESETS = [
  { label: "Whole Day", timeIn: "08:00", timeOut: "17:00" },
  { label: "AM Half Day", timeIn: "08:00", timeOut: "12:00" },
  { label: "PM Half Day", timeIn: "13:00", timeOut: "17:00" },
];

// ─── Helpers ─────────────────────────────────────────────────────────────────
const dateKey = (y, m, d) =>
  `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;

const LUNCH_START = 12 * 60; // 12:00 PM in minutes
const LUNCH_END = 13 * 60; // 1:00 PM in minutes

const computeHours = (timeIn, timeOut) => {
  if (!timeIn || !timeOut) return null;
  const [ih, im] = timeIn.split(":").map(Number);
  const [oh, om] = timeOut.split(":").map(Number);
  const inMins = ih * 60 + im;
  const outMins = oh * 60 + om;
  let diff = outMins - inMins;
  if (diff <= 0) return null;
  if (inMins <= LUNCH_START && outMins >= LUNCH_END) diff -= 60;
  if (diff <= 0) return null;
  const h = Math.floor(diff / 60);
  const m = diff % 60;
  return `${h}h${m > 0 ? ` ${m}m` : ""}`;
};

// ─── Styles ───────────────────────────────────────────────────────────────────
const S = {
  page: {
    minHeight: "100vh",
    background: "#0f0f13",
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "center",
    padding: "2rem 1rem",
    fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
  },
  container: { width: "100%", maxWidth: 720 },
  header: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.5rem" },
  appTitle: { fontSize: 13, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "#5a5a72" },
  monthLabel: { fontSize: 26, fontWeight: 700, color: "#e8e8f0", letterSpacing: "-0.02em", minWidth: 220, textAlign: "center" },
  navBtn: {
    background: "#1c1c25", border: "1px solid #2e2e3d", borderRadius: 8,
    color: "#9090a8", width: 34, height: 34, cursor: "pointer", fontSize: 16,
    display: "flex", alignItems: "center", justifyContent: "center",
  },
  legend: { display: "flex", gap: 16, marginBottom: "1.25rem", flexWrap: "wrap" },
  legendItem: { display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "#5a5a72" },
  legendDot: (color) => ({ width: 9, height: 9, borderRadius: "50%", background: color }),
  weekdayGrid: { display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 4, marginBottom: 4 },
  weekdayLabel: { textAlign: "center", fontSize: 11, fontWeight: 600, color: "#3e3e52", letterSpacing: "0.08em", textTransform: "uppercase", padding: "4px 0" },
  calGrid: { display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 4 },
  dayCell: (status, isToday) => ({
    border: isToday ? "1.5px solid #6c63ff" : status === "both" ? "1px solid #3b3566" : status === "in" ? "1px solid #2d5a3d" : "1px solid #1e1e28",
    borderRadius: 10, minHeight: 72, padding: "8px 7px", cursor: "pointer",
    background: status === "both" ? "#1a1730" : status === "in" ? "#121f18" : "#131318",
    transition: "border-color 0.15s, background 0.15s", position: "relative",
    display: "flex", flexDirection: "column", gap: 3,
  }),
  dayNum: (status, isToday) => ({
    fontSize: 13, fontWeight: 600,
    color: isToday ? "#a09bff" : status === "both" ? "#9e97f0" : status === "in" ? "#6bbf85" : "#4a4a60",
  }),
  dayDots: { display: "flex", gap: 3, marginTop: 2 },
  dot: (color) => ({ width: 6, height: 6, borderRadius: "50%", background: color }),
  daySummary: (status) => ({
    fontSize: 9, lineHeight: 1.4, marginTop: "auto",
    color: status === "both" ? "#7a74cc" : status === "in" ? "#ff009d" : "#3a3a50",
  }),
  overlay: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", padding: "1rem" },
  modal: { background: "#16161f", border: "1px solid #2a2a38", borderRadius: 16, width: "100%", maxWidth: 480, maxHeight: "90vh", overflowY: "auto", boxShadow: "0 24px 80px rgba(0,0,0,0.6)" },
  modalTop: { padding: "1.25rem 1.5rem 1rem", borderBottom: "1px solid #1e1e2a" },
  modalDateLabel: { fontSize: 20, fontWeight: 700, color: "#e8e8f0", letterSpacing: "-0.02em" },
  modalDayName: { fontSize: 13, color: "#5a5a72", marginTop: 2 },
  modalBody: { padding: "1.25rem 1.5rem" },
  statusBadge: (status) => ({
    display: "inline-block", fontSize: 11, fontWeight: 600, padding: "3px 10px",
    borderRadius: 20, letterSpacing: "0.06em", marginTop: 8,
    background: status === "both" ? "#1f1c3a" : status === "in" ? "#122318" : "#1a1a24",
    color: status === "both" ? "#8a84e8" : status === "in" ? "#5db37a" : "#44445a",
    border: `1px solid ${status === "both" ? "#3b3566" : status === "in" ? "#2a5a3a" : "#252530"}`,
  }),
  timeRow: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: "1rem" },
  fieldLabel: { display: "block", fontSize: 11, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#5a5a72", marginBottom: 6 },
  timeInput: { width: "80%", background: "#1c1c28", border: "1px solid #2a2a3a", borderRadius: 8, padding: "9px 12px", fontSize: 15, color: "#e0e0ee", fontFamily: "inherit", outline: "none" },
  hoursDisplay: { fontSize: 13, color: "#5a5a72", marginBottom: "1.25rem", minHeight: 20 },
  hoursValue: { fontWeight: 700, color: "#9e97f0" },
  moodRow: { display: "flex", gap: 6, flexWrap: "wrap", marginBottom: "1.25rem" },
  moodBtn: (sel) => ({
    background: sel ? "#221f3d" : "#1c1c28", border: sel ? "1px solid #6c63ff" : "1px solid #2a2a3a",
    borderRadius: 20, padding: "5px 12px", fontSize: 12, cursor: "pointer",
    color: sel ? "#a09bff" : "#5a5a72", transition: "all 0.12s", fontFamily: "inherit",
  }),
  textarea: { width: "80%", background: "#1c1c28", border: "1px solid #2a2a3a", borderRadius: 8, padding: "10px 12px", fontSize: 14, color: "#c8c8dc", fontFamily: "inherit", resize: "vertical", minHeight: 96, outline: "none", lineHeight: 1.6 },
  modalActions: { display: "flex", gap: 8, justifyContent: "flex-end", padding: "1rem 1.5rem", borderTop: "1px solid #1e1e2a" },
  btnCancel: { background: "none", border: "1px solid #2a2a3a", borderRadius: 8, padding: "8px 18px", fontSize: 14, cursor: "pointer", color: "#5a5a72", fontFamily: "inherit" },
  btnSave: { background: "#6c63ff", border: "none", borderRadius: 8, padding: "8px 22px", fontSize: 14, cursor: "pointer", color: "#fff", fontWeight: 600, fontFamily: "inherit" },
  btnClear: { background: "none", border: "1px solid #3a2020", borderRadius: 8, padding: "8px 14px", fontSize: 13, cursor: "pointer", color: "#7a4040", fontFamily: "inherit", marginRight: "auto" },
  presetBtn: (active) => ({
    background: active ? "#221f3d" : "#1c1c28",
    border: active ? "1px solid #6c63ff" : "1px solid #2a2a3a",
    borderRadius: 8, padding: "6px 14px", fontSize: 12, cursor: "pointer",
    color: active ? "#a09bff" : "#5a5a72", fontFamily: "inherit",
    transition: "all 0.12s", fontWeight: active ? 600 : 400,
  }),
};

// ─── Modal Component ──────────────────────────────────────────────────────────
function Modal({ dateInfo, record, onSave, onClose, onClear }) {
  const [timeIn, setTimeIn] = useState(record?.timeIn || "");
  const [timeOut, setTimeOut] = useState(record?.timeOut || "");
  const [mood, setMood] = useState(record?.mood || null);
  const [note, setNote] = useState(record?.note || "");

  const hours = computeHours(timeIn, timeOut);
  const status = timeIn && timeOut ? "both" : timeIn ? "in" : "none";

  const activePreset = PRESETS.find(
    (p) => p.timeIn === timeIn && p.timeOut === timeOut
  )?.label || null;

  const applyPreset = (preset) => {
    setTimeIn(preset.timeIn);
    setTimeOut(preset.timeOut);
  };

  const handleSave = () => {
    onSave({ timeIn, timeOut, mood, note });
    onClose();
  };

  return (
    <div style={S.overlay} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div style={S.modal} role="dialog" aria-modal="true">
        <div style={S.modalTop}>
          <div style={S.modalDateLabel}>{dateInfo.label}</div>
          <div style={S.modalDayName}>{dateInfo.dayName}</div>
          <span style={S.statusBadge(status)}>
            {status === "both" ? "✓ Timed in & out" : status === "in" ? "● Timed in" : "No record yet"}
          </span>
        </div>

        <div style={S.modalBody}>

          {/* Quick-fill preset buttons */}
          <div style={{ marginBottom: "1rem" }}>
            <label style={S.fieldLabel}>Quick fill</label>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {PRESETS.map((p) => (
                <button
                  key={p.label}
                  style={S.presetBtn(activePreset === p.label)}
                  onClick={() => applyPreset(p)}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          {/* Time inputs */}
          <div style={S.timeRow}>
            <div>
              <label style={S.fieldLabel} htmlFor="dtr-time-in">Time In</label>
              <input
                id="dtr-time-in"
                type="time"
                style={S.timeInput}
                value={timeIn}
                onChange={(e) => setTimeIn(e.target.value)}
              />
            </div>
            <div>
              <label style={S.fieldLabel} htmlFor="dtr-time-out">Time Out</label>
              <input
                id="dtr-time-out"
                type="time"
                style={S.timeInput}
                value={timeOut}
                onChange={(e) => setTimeOut(e.target.value)}
              />
            </div>
          </div>

          {/* Hours display */}
          <div style={S.hoursDisplay}>
            {hours ? (
              <>
                Total hours: <span style={S.hoursValue}>{hours}</span>
                <span style={{ fontSize: 11, color: "#44445a", marginLeft: 6 }}>(lunch break deducted)</span>
              </>
            ) : timeIn ? (
              "Set time out to compute hours"
            ) : (
              "Log your time in and out above"
            )}
          </div>

          {/* Mood */}
          <label style={S.fieldLabel}>Mood</label>
          <div style={S.moodRow}>
            {MOODS.map((m) => (
              <button key={m} style={S.moodBtn(mood === m)} onClick={() => setMood(mood === m ? null : m)}>
                {m}
              </button>
            ))}
          </div>

          {/* Journal */}
          <label style={S.fieldLabel} htmlFor="dtr-note">Journal / Notes</label>
          <textarea
            id="dtr-note"
            style={S.textarea}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="What did you work on today? Any wins, blockers, or highlights..."
          />
        </div>

        <div style={S.modalActions}>
          {(record?.timeIn || record?.note) && (
            <button style={S.btnClear} onClick={() => { onClear(); onClose(); }}>Clear</button>
          )}
          <button style={S.btnCancel} onClick={onClose}>Cancel</button>
          <button style={S.btnSave} onClick={handleSave}>Save entry</button>
        </div>
      </div>
    </div>
  );
}

// ─── Main DTRCalendar Component ───────────────────────────────────────────────
export default function DTRCalendar() {
  const today = new Date();
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [records, setRecords] = useState({});

  useEffect(() => {
    loadRecords().then(setRecords);
  }, []);
  const [modalDay, setModalDay] = useState(null);


  const prevMonth = () => {
    if (viewMonth === 0) { setViewYear(y => y - 1); setViewMonth(11); }
    else setViewMonth(m => m - 1);
  };
  const nextMonth = () => {
    if (viewMonth === 11) { setViewYear(y => y + 1); setViewMonth(0); }
    else setViewMonth(m => m + 1);
  };

  const openModal = (y, m, d) => setModalDay({ y, m, d });
  const closeModal = () => setModalDay(null);

 const handleSave = useCallback((data) => {
  if (!modalDay) return;
  const key = dateKey(modalDay.y, modalDay.m, modalDay.d);
  setRecords(prev => ({ ...prev, [key]: data }));
  saveRecord(key, data);
}, [modalDay]);

const handleClear = useCallback(() => {
  if (!modalDay) return;
  const key = dateKey(modalDay.y, modalDay.m, modalDay.d);
  setRecords(prev => { const n = { ...prev }; delete n[key]; return n; });
  deleteRecord(key);
}, [modalDay]);

  const firstDay = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

  const modalDateInfo = modalDay
    ? {
      label: `${MONTHS[modalDay.m]} ${modalDay.d}, ${modalDay.y}`,
      dayName: WEEKDAYS_FULL[new Date(modalDay.y, modalDay.m, modalDay.d).getDay()],
    }
    : null;
  const modalRecord = modalDay ? records[dateKey(modalDay.y, modalDay.m, modalDay.d)] : null;

  // Overall yearly stats (all records across the current year)
  const yearKeys = Object.keys(records).filter(k =>
    k.startsWith(`${viewYear}-`)
  );
  const daysLogged = yearKeys.length;
  const totalMins = yearKeys.reduce((acc, k) => {
    const r = records[k];
    if (!r?.timeIn || !r?.timeOut) return acc;
    const [ih, im] = r.timeIn.split(":").map(Number);
    const [oh, om] = r.timeOut.split(":").map(Number);
    const inMins = ih * 60 + im;
    const outMins = oh * 60 + om;
    let diff = outMins - inMins;
    if (inMins <= LUNCH_START && outMins >= LUNCH_END) diff -= 60;
    return acc + Math.max(diff, 0);
  }, 0);
  const totalHoursDisplay = totalMins > 0
    ? `${Math.floor(totalMins / 60)}h ${totalMins % 60 > 0 ? (totalMins % 60) + "m" : ""}`.trim()
    : "—";

  return (
    <div style={S.page}>
      <div style={S.container}>

        <div style={S.header}>
          <div style={S.appTitle}>Daily Time Record</div>
          <div style={{ fontSize: 12, color: "#3e3e52" }}>{MONTHS[viewMonth].slice(0, 3)} {viewYear}</div>
        </div>

        {/* Stats bar */}
        <div style={{ display: "flex", gap: 12, marginBottom: "1.5rem" }}>
          {[{ label: "Days logged this year", value: daysLogged }, { label: "Total hours this year", value: totalHoursDisplay }].map(({ label, value }) => (
            <div key={label} style={{ flex: 1, background: "#131318", border: "1px solid #1e1e28", borderRadius: 10, padding: "12px 16px" }}>
              <div style={{ fontSize: 11, color: "#3e3e52", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 4 }}>{label}</div>
              <div style={{ fontSize: 22, fontWeight: 700, color: "#9e97f0", letterSpacing: "-0.02em" }}>{value}</div>
            </div>
          ))}
        </div>

        {/* Month nav */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 16, marginBottom: "1.25rem" }}>
          <button style={S.navBtn} onClick={prevMonth}>&#8249;</button>
          <div style={S.monthLabel}>{MONTHS[viewMonth]} {viewYear}</div>
          <button style={S.navBtn} onClick={nextMonth}>&#8250;</button>
        </div>

        {/* Legend */}
        <div style={S.legend}>
          <div style={S.legendItem}><div style={S.legendDot("#6bbf85")} /> Timed in only</div>
          <div style={S.legendItem}><div style={S.legendDot("#9e97f0")} /> Timed in &amp; out</div>
          <div style={S.legendItem}><div style={{ ...S.legendDot("transparent"), border: "1.5px solid #6c63ff", borderRadius: "50%" }} /> Today</div>
        </div>

        {/* Weekday headers */}
        <div style={S.weekdayGrid}>
          {WEEKDAYS.map(d => <div key={d} style={S.weekdayLabel}>{d}</div>)}
        </div>

        {/* Calendar grid */}
        <div style={S.calGrid}>
          {Array.from({ length: firstDay }, (_, i) => <div key={`blank-${i}`} />)}
          {Array.from({ length: daysInMonth }, (_, i) => {
            const d = i + 1;
            const key = dateKey(viewYear, viewMonth, d);
            const rec = records[key] || {};
            const isToday = today.getFullYear() === viewYear && today.getMonth() === viewMonth && today.getDate() === d;
            const status = rec.timeIn && rec.timeOut ? "both" : rec.timeIn ? "in" : "none";
            return (
              <div key={d} style={S.dayCell(status, isToday)} onClick={() => openModal(viewYear, viewMonth, d)} title={`${MONTHS[viewMonth]} ${d}`}>
                <div style={S.dayNum(status, isToday)}>{d}</div>
                <div style={S.dayDots}>
                  {rec.timeIn && <div style={S.dot("#6bbf85")} />}
                  {rec.timeOut && <div style={S.dot("#9e97f0")} />}
                </div>
                {rec.timeIn && (
                  <div style={S.daySummary(status)}>
                    {rec.timeIn}{rec.timeOut ? `\u2013${rec.timeOut}` : ""}
                    {rec.mood && <><br />{rec.mood.split(" ")[0]}</>}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div style={{ marginTop: "1.5rem", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ fontSize: 11, color: "#2e2e3e" }}>Click any day to log time &amp; journal · Saved to browser</div>
          <button
            style={{ background: "none", border: "1px solid #2a2a3a", borderRadius: 7, padding: "5px 12px", fontSize: 11, cursor: "pointer", color: "#5a5a72", fontFamily: "inherit" }}
            onClick={() => {
              const rows = [["Date", "Time In", "Time Out", "Hours", "Mood", "Notes"]];
              Object.entries(records).sort().forEach(([k, r]) => {
                const h = computeHours(r.timeIn, r.timeOut) || "";
                rows.push([k, r.timeIn || "", r.timeOut || "", h, r.mood || "", (r.note || "").replace(/\n/g, " ")]);
              });
              const csv = rows.map(r => r.map(c => `"${c}"`).join(",")).join("\n");
              const a = document.createElement("a");
              a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
              a.download = "dtr_records.csv";
              a.click();
            }}
          >
            Export CSV ↓
          </button>
        </div>
      </div>

      {modalDay && (
        <Modal
          dateInfo={modalDateInfo}
          record={modalRecord}
          onSave={handleSave}
          onClose={closeModal}
          onClear={handleClear}
        />
      )}
    </div>
  );
}
