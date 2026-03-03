import { useState, useEffect, useRef, useCallback } from "react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Plus, ChevronLeft, Dog, Cat, Heart, Scale, Stethoscope, UtensilsCrossed, Pencil, Trash2, X, Calendar, Clock, Check, AlertCircle, TrendingUp, TrendingDown, Minus, Camera, Mail, Shield, Info, ArrowRight, ChevronRight, Sparkles, Image, Footprints, User, LogOut, Star } from "lucide-react";

// ─── Utility ───
const uid = () => Math.random().toString(36).slice(2, 10);
const fmt = (d) => new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
const fmtShort = (d) => new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric" });
const today = () => new Date().toISOString().split("T")[0];

// ─── Data Layer ───
function loadData() {
  try {
    if (window._pawlogData) return window._pawlogData;
  } catch {}
  return { pets: [], weights: {}, vetVisits: {}, vaccinations: {}, feedings: {}, activities: {}, photos: {} };
}
function loadUser() {
  try {
    if (window._pawlogUser) return window._pawlogUser;
  } catch {}
  return null;
}

function useAppData() {
  const [data, setData] = useState(loadData);
  const update = (fn) => {
    setData((prev) => {
      const next = fn(JSON.parse(JSON.stringify(prev)));
      window._pawlogData = next;
      return next;
    });
  };
  return [data, update];
}

// ─── Design Tokens — Pastel Elegant ───
const T = {
  bg: "#FAF8F6",
  bgSoft: "#F4F0EC",
  card: "#FFFFFF",
  border: "#E8E2DC",
  borderSoft: "#F0EBE6",
  text: "#2C2825",
  textSoft: "#7A736B",
  textMuted: "#B5AEA6",
  // Pastel palette
  lavender: "#B8A9D4",
  lavenderLight: "#EDE8F5",
  lavenderSoft: "#F6F3FA",
  blush: "#D4A0A0",
  blushLight: "#F5E4E4",
  blushSoft: "#FAF2F2",
  mint: "#8DBCA6",
  mintLight: "#DCF0E5",
  mintSoft: "#F0F8F3",
  sky: "#8DB4D4",
  skyLight: "#DCEAF5",
  skySoft: "#F0F5FA",
  peach: "#D4B08A",
  peachLight: "#F5EADC",
  peachSoft: "#FAF5EF",
  // Semantic
  accent: "#9B8ABF",
  accentLight: "#EDE8F5",
  accentSoft: "#F6F3FA",
  danger: "#C1796B",
  dangerLight: "#F5E4E0",
  warm: "#D4A86A",
  warmLight: "#F5ECDC",
  // Design
  radius: "16px",
  radiusSm: "12px",
  radiusXs: "8px",
  shadow: "0 1px 3px rgba(44,40,37,0.04), 0 6px 16px rgba(44,40,37,0.03)",
  shadowLg: "0 8px 32px rgba(44,40,37,0.08)",
  shadowGlow: "0 0 0 4px rgba(155,138,191,0.12)",
  font: "'Outfit', 'Helvetica Neue', sans-serif",
  fontDisplay: "'Playfair Display', Georgia, serif",
};

// ─── Shared Styles ───
const cardStyle = {
  background: T.card, borderRadius: T.radius, border: `1px solid ${T.border}`,
  boxShadow: T.shadow, padding: "20px", transition: "all 0.3s ease",
};
const btnPrimary = {
  background: `linear-gradient(135deg, ${T.lavender}, ${T.accent})`, color: "#fff",
  border: "none", borderRadius: T.radiusSm, padding: "12px 24px", fontSize: "15px",
  fontWeight: 600, cursor: "pointer", fontFamily: T.font, display: "inline-flex",
  alignItems: "center", gap: "8px", transition: "all 0.3s ease",
  boxShadow: `0 2px 12px ${T.lavender}40`,
};
const btnSecondary = {
  ...btnPrimary, background: "transparent", color: T.accent,
  border: `1.5px solid ${T.accent}`, boxShadow: "none",
};
const btnGhost = {
  background: "none", border: "none", cursor: "pointer", color: T.textSoft,
  padding: "8px", borderRadius: T.radiusXs, display: "flex", alignItems: "center",
  justifyContent: "center", transition: "all 0.3s ease",
};
const inputStyle = {
  width: "100%", padding: "13px 16px", border: `1.5px solid ${T.border}`,
  borderRadius: T.radiusSm, fontSize: "15px", fontFamily: T.font,
  color: T.text, background: "#fff", outline: "none", boxSizing: "border-box",
  transition: "all 0.3s ease",
};
const labelStyle = {
  fontSize: "12px", fontWeight: 600, color: T.textSoft, marginBottom: "6px",
  display: "block", letterSpacing: "0.06em", textTransform: "uppercase",
};

// ─── Animation wrapper ───
function FadeIn({ children, delay = 0, style = {} }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(t);
  }, [delay]);
  return (
    <div style={{
      ...style, opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : "translateY(16px)",
      transition: "opacity 0.5s ease, transform 0.5s ease",
    }}>
      {children}
    </div>
  );
}

// ─── Paw Logo ───
function PawLogo({ size = 24, color = "#fff" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      <ellipse cx="16" cy="22" rx="7" ry="6" fill={color} opacity="0.9" />
      <ellipse cx="9" cy="12" rx="3.5" ry="4.5" fill={color} transform="rotate(-15 9 12)" />
      <ellipse cx="23" cy="12" rx="3.5" ry="4.5" fill={color} transform="rotate(15 23 12)" />
      <ellipse cx="6" cy="19" rx="2.8" ry="3.8" fill={color} transform="rotate(-25 6 19)" />
      <ellipse cx="26" cy="19" rx="2.8" ry="3.8" fill={color} transform="rotate(25 26 19)" />
    </svg>
  );
}

// ─── Modal ───
function Modal({ open, onClose, title, children }) {
  if (!open) return null;
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: "20px" }}>
      <div onClick={onClose} style={{ position: "absolute", inset: 0, background: "rgba(44,40,37,0.25)", backdropFilter: "blur(8px)" }} />
      <div style={{
        ...cardStyle, position: "relative", width: "100%", maxWidth: "480px",
        maxHeight: "85vh", overflow: "auto", boxShadow: T.shadowLg,
        animation: "modalSlideUp 0.35s cubic-bezier(0.16,1,0.3,1)",
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
          <h2 style={{ fontFamily: T.fontDisplay, fontSize: "22px", margin: 0, color: T.text, fontStyle: "italic" }}>{title}</h2>
          <button onClick={onClose} style={btnGhost}><X size={20} /></button>
        </div>
        {children}
      </div>
    </div>
  );
}

// ─── Empty State ───
function EmptyState({ icon: Icon, title, subtitle, action, color = T.accent, bg = T.accentSoft }) {
  return (
    <FadeIn style={{ textAlign: "center", padding: "48px 24px" }}>
      <div style={{
        width: "72px", height: "72px", borderRadius: "50%", background: bg,
        display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px",
        boxShadow: `0 4px 16px ${color}15`,
      }}>
        <Icon size={30} color={color} />
      </div>
      <h3 style={{ fontFamily: T.fontDisplay, fontSize: "20px", margin: "0 0 8px", color: T.text, fontStyle: "italic" }}>{title}</h3>
      <p style={{ color: T.textSoft, fontSize: "14px", margin: "0 0 20px", lineHeight: 1.6 }}>{subtitle}</p>
      {action}
    </FadeIn>
  );
}

// ─── Stat Card ───
function StatCard({ icon: Icon, label, value, sub, color, colorLight }) {
  return (
    <div style={{ ...cardStyle, padding: "16px", flex: "1", minWidth: "140px" }}
      onMouseEnter={(e) => { e.currentTarget.style.boxShadow = T.shadowLg; e.currentTarget.style.transform = "translateY(-2px)"; }}
      onMouseLeave={(e) => { e.currentTarget.style.boxShadow = T.shadow; e.currentTarget.style.transform = "translateY(0)"; }}>
      <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "8px" }}>
        <div style={{
          width: "36px", height: "36px", borderRadius: "10px", background: colorLight,
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <Icon size={18} color={color} />
        </div>
        <span style={{ fontSize: "11px", color: T.textSoft, textTransform: "uppercase", fontWeight: 600, letterSpacing: "0.05em" }}>{label}</span>
      </div>
      <div style={{ fontSize: "26px", fontWeight: 700, color: T.text, fontFamily: T.fontDisplay }}>{value}</div>
      {sub && <div style={{ fontSize: "13px", color: T.textMuted, marginTop: "2px" }}>{sub}</div>}
    </div>
  );
}

// ─── Tab Bar ───
function TabBar({ tabs, active, onChange }) {
  return (
    <div style={{
      display: "flex", gap: "4px", background: T.bgSoft, borderRadius: T.radiusSm,
      padding: "4px", border: `1px solid ${T.borderSoft}`,
    }}>
      {tabs.map((t) => (
        <button key={t.id} onClick={() => onChange(t.id)} style={{
          flex: 1, padding: "10px 12px", border: "none", borderRadius: T.radiusXs,
          fontSize: "13px", fontWeight: 600, cursor: "pointer", fontFamily: T.font,
          background: active === t.id ? T.card : "transparent",
          color: active === t.id ? T.accent : T.textSoft,
          boxShadow: active === t.id ? T.shadow : "none",
          transition: "all 0.3s ease",
        }}>
          {t.label}
        </button>
      ))}
    </div>
  );
}

// ─── Pet Avatar ───
function PetAvatar({ pet, size = 48 }) {
  const Icon = pet.species === "cat" ? Cat : Dog;
  const palettes = [
    { bg: T.lavenderLight, fg: T.lavender },
    { bg: T.blushLight, fg: T.blush },
    { bg: T.mintLight, fg: T.mint },
    { bg: T.skyLight, fg: T.sky },
    { bg: T.peachLight, fg: T.peach },
  ];
  const c = palettes[pet.name.length % palettes.length];
  if (pet.photo) {
    return (
      <div style={{ width: size, height: size, borderRadius: "50%", overflow: "hidden", border: `3px solid ${T.borderSoft}`, flexShrink: 0 }}>
        <img src={pet.photo} alt={pet.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
    );
  }
  return (
    <div style={{
      width: size, height: size, borderRadius: "50%", background: `linear-gradient(135deg, ${c.bg}, ${c.fg}22)`,
      display: "flex", alignItems: "center", justifyContent: "center",
      border: `3px solid ${c.bg}`, flexShrink: 0,
    }}>
      <Icon size={size * 0.45} color={c.fg} />
    </div>
  );
}

// ─── Pet Form ───
function PetForm({ initial, onSave, onCancel }) {
  const [form, setForm] = useState(initial || { name: "", species: "dog", breed: "", dob: "", weight: "", photo: "" });
  const set = (k, v) => setForm((p) => ({ ...p, [k]: v }));
  const valid = form.name.trim() && form.species;
  const handlePhoto = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => set("photo", ev.target.result);
    reader.readAsDataURL(file);
  };
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      <div style={{ display: "flex", justifyContent: "center" }}>
        <label style={{ cursor: "pointer", position: "relative" }}>
          {form.photo ? (
            <div style={{ width: 80, height: 80, borderRadius: "50%", overflow: "hidden", border: `3px solid ${T.lavenderLight}` }}>
              <img src={form.photo} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
          ) : (
            <div style={{
              width: 80, height: 80, borderRadius: "50%", background: T.lavenderSoft,
              display: "flex", alignItems: "center", justifyContent: "center",
              border: `2px dashed ${T.lavender}`,
            }}>
              <Camera size={24} color={T.lavender} />
            </div>
          )}
          <input type="file" accept="image/*" onChange={handlePhoto} style={{ display: "none" }} />
          <div style={{
            position: "absolute", bottom: 0, right: 0, width: 26, height: 26,
            borderRadius: "50%", background: `linear-gradient(135deg, ${T.lavender}, ${T.accent})`,
            display: "flex", alignItems: "center", justifyContent: "center", boxShadow: T.shadow,
          }}>
            <Plus size={14} color="#fff" />
          </div>
        </label>
      </div>
      <div>
        <label style={labelStyle}>Name *</label>
        <input style={inputStyle} value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="e.g., Bella" />
      </div>
      <div>
        <label style={labelStyle}>Species *</label>
        <div style={{ display: "flex", gap: "8px" }}>
          {["dog", "cat"].map((s) => (
            <button key={s} onClick={() => set("species", s)} style={{
              flex: 1, padding: "12px", border: `1.5px solid ${form.species === s ? T.accent : T.border}`,
              borderRadius: T.radiusSm, background: form.species === s ? T.lavenderSoft : "#fff",
              cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
              gap: "8px", fontSize: "15px", fontWeight: 600, color: form.species === s ? T.accent : T.textSoft,
              fontFamily: T.font, transition: "all 0.3s",
            }}>
              {s === "dog" ? <Dog size={18} /> : <Cat size={18} />}
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
        </div>
      </div>
      <div>
        <label style={labelStyle}>Breed</label>
        <input style={inputStyle} value={form.breed} onChange={(e) => set("breed", e.target.value)} placeholder="e.g., Golden Retriever" />
      </div>
      <div style={{ display: "flex", gap: "12px" }}>
        <div style={{ flex: 1 }}>
          <label style={labelStyle}>Date of Birth</label>
          <input type="date" style={inputStyle} value={form.dob} onChange={(e) => set("dob", e.target.value)} />
        </div>
        <div style={{ flex: 1 }}>
          <label style={labelStyle}>Weight (lbs)</label>
          <input type="number" style={inputStyle} value={form.weight} onChange={(e) => set("weight", e.target.value)} placeholder="0" />
        </div>
      </div>
      <div style={{ display: "flex", gap: "12px", marginTop: "8px" }}>
        <button onClick={onCancel} style={{ ...btnSecondary, flex: 1, justifyContent: "center" }}>Cancel</button>
        <button onClick={() => valid && onSave(form)} style={{ ...btnPrimary, flex: 1, justifyContent: "center", opacity: valid ? 1 : 0.5 }}>
          <Check size={18} /> Save
        </button>
      </div>
    </div>
  );
}

// ─── Weight Tracker ───
function WeightTracker({ pet, weights, onAdd, onDelete }) {
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ date: today(), weight: "" });
  const sorted = [...(weights || [])].sort((a, b) => new Date(a.date) - new Date(b.date));
  const latest = sorted[sorted.length - 1];
  const prev = sorted[sorted.length - 2];
  const diff = latest && prev ? (latest.weight - prev.weight).toFixed(1) : null;
  const handleSave = () => {
    if (!form.weight) return;
    onAdd({ id: uid(), date: form.date, weight: parseFloat(form.weight) });
    setForm({ date: today(), weight: "" });
    setShowAdd(false);
  };
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
        <h3 style={{ fontFamily: T.fontDisplay, fontSize: "20px", margin: 0, fontStyle: "italic" }}>Weight Tracker</h3>
        <button onClick={() => setShowAdd(true)} style={{ ...btnPrimary, padding: "8px 16px", fontSize: "13px" }}>
          <Plus size={16} /> Log Weight
        </button>
      </div>
      {sorted.length === 0 ? (
        <EmptyState icon={Scale} title="No weight entries yet" subtitle="Start tracking to see beautiful trends over time." color={T.mint} bg={T.mintSoft} />
      ) : (
        <>
          <div style={{ display: "flex", gap: "12px", marginBottom: "20px", flexWrap: "wrap" }}>
            <StatCard icon={Scale} label="Current" value={`${latest.weight} lbs`}
              sub={diff ? `${diff > 0 ? "+" : ""}${diff} lbs since last` : "First entry"}
              color={T.mint} colorLight={T.mintLight} />
            <StatCard icon={sorted.length > 1 ? (diff > 0 ? TrendingUp : diff < 0 ? TrendingDown : Minus) : TrendingUp}
              label="Entries" value={sorted.length}
              sub={sorted.length > 1 ? `${fmtShort(sorted[0].date)} — ${fmtShort(latest.date)}` : ""}
              color={T.lavender} colorLight={T.lavenderLight} />
          </div>
          <FadeIn delay={100}>
            <div style={{ ...cardStyle, padding: "16px", marginBottom: "16px" }}>
              <ResponsiveContainer width="100%" height={220}>
                <AreaChart data={sorted} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                  <defs>
                    <linearGradient id="weightGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={T.lavender} stopOpacity={0.2} />
                      <stop offset="95%" stopColor={T.lavender} stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke={T.borderSoft} />
                  <XAxis dataKey="date" tickFormatter={fmtShort} tick={{ fontSize: 12, fill: T.textMuted }} />
                  <YAxis tick={{ fontSize: 12, fill: T.textMuted }} domain={["dataMin - 2", "dataMax + 2"]} />
                  <Tooltip contentStyle={{ borderRadius: "12px", border: `1px solid ${T.border}`, fontSize: "13px", fontFamily: T.font }}
                    formatter={(v) => [`${v} lbs`, "Weight"]} labelFormatter={fmt} />
                  <Area type="monotone" dataKey="weight" stroke={T.lavender} strokeWidth={2.5}
                    fill="url(#weightGrad)" dot={{ fill: T.lavender, r: 4, strokeWidth: 2, stroke: "#fff" }} activeDot={{ r: 6, stroke: T.lavender, strokeWidth: 2, fill: "#fff" }} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </FadeIn>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {[...sorted].reverse().map((w, i) => (
              <FadeIn key={w.id} delay={i * 40}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 16px", background: T.bgSoft, borderRadius: T.radiusSm }}>
                  <div>
                    <span style={{ fontWeight: 600, color: T.text }}>{w.weight} lbs</span>
                    <span style={{ color: T.textMuted, fontSize: "13px", marginLeft: "12px" }}>{fmt(w.date)}</span>
                  </div>
                  <button onClick={() => onDelete(w.id)} style={btnGhost}><Trash2 size={16} /></button>
                </div>
              </FadeIn>
            ))}
          </div>
        </>
      )}
      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Log Weight">
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div><label style={labelStyle}>Date</label><input type="date" style={inputStyle} value={form.date} onChange={(e) => setForm((p) => ({ ...p, date: e.target.value }))} /></div>
          <div><label style={labelStyle}>Weight (lbs)</label><input type="number" step="0.1" style={inputStyle} value={form.weight} onChange={(e) => setForm((p) => ({ ...p, weight: e.target.value }))} placeholder="0.0" autoFocus /></div>
          <button onClick={handleSave} style={{ ...btnPrimary, width: "100%", justifyContent: "center" }}><Check size={18} /> Save Entry</button>
        </div>
      </Modal>
    </div>
  );
}

// ─── Vet Log ───
function VetLog({ pet, visits, vaccinations, onAddVisit, onDeleteVisit, onAddVax, onDeleteVax }) {
  const [tab, setTab] = useState("visits");
  const [showAdd, setShowAdd] = useState(false);
  const [visitForm, setVisitForm] = useState({ date: today(), reason: "", vet: "", notes: "" });
  const [vaxForm, setVaxForm] = useState({ date: today(), name: "", nextDue: "", notes: "" });
  const sortedVisits = [...(visits || [])].sort((a, b) => new Date(b.date) - new Date(a.date));
  const sortedVax = [...(vaccinations || [])].sort((a, b) => new Date(b.date) - new Date(a.date));
  const handleSaveVisit = () => { if (!visitForm.reason) return; onAddVisit({ id: uid(), ...visitForm }); setVisitForm({ date: today(), reason: "", vet: "", notes: "" }); setShowAdd(false); };
  const handleSaveVax = () => { if (!vaxForm.name) return; onAddVax({ id: uid(), ...vaxForm }); setVaxForm({ date: today(), name: "", nextDue: "", notes: "" }); setShowAdd(false); };
  const upcomingVax = sortedVax.filter((v) => v.nextDue && new Date(v.nextDue) > new Date());

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
        <h3 style={{ fontFamily: T.fontDisplay, fontSize: "20px", margin: 0, fontStyle: "italic" }}>Vet & Vaccinations</h3>
        <button onClick={() => setShowAdd(true)} style={{ ...btnPrimary, padding: "8px 16px", fontSize: "13px" }}><Plus size={16} /> Add</button>
      </div>
      {upcomingVax.length > 0 && (
        <FadeIn>
          <div style={{ ...cardStyle, padding: "14px 16px", marginBottom: "16px", background: T.peachSoft, borderColor: T.peachLight }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <AlertCircle size={18} color={T.peach} />
              <span style={{ fontSize: "14px", fontWeight: 600, color: T.text }}>{upcomingVax.length} vaccination{upcomingVax.length > 1 ? "s" : ""} due soon</span>
            </div>
            {upcomingVax.map((v) => (
              <div key={v.id} style={{ fontSize: "13px", color: T.textSoft, marginTop: "4px", marginLeft: "28px" }}>{v.name} — due {fmt(v.nextDue)}</div>
            ))}
          </div>
        </FadeIn>
      )}
      <TabBar tabs={[{ id: "visits", label: "Vet Visits" }, { id: "vax", label: "Vaccinations" }]} active={tab} onChange={setTab} />
      <div style={{ marginTop: "16px" }}>
        {tab === "visits" && (sortedVisits.length === 0 ? (
          <EmptyState icon={Stethoscope} title="No vet visits logged" subtitle="Keep a record of every vet visit." color={T.blush} bg={T.blushSoft} />
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {sortedVisits.map((v, i) => (
              <FadeIn key={v.id} delay={i * 50}>
                <div style={{ ...cardStyle, padding: "14px 16px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                    <div>
                      <div style={{ fontWeight: 600, color: T.text, marginBottom: "4px" }}>{v.reason}</div>
                      <div style={{ fontSize: "13px", color: T.textSoft }}>{fmt(v.date)}{v.vet ? ` · ${v.vet}` : ""}</div>
                      {v.notes && <div style={{ fontSize: "13px", color: T.textMuted, marginTop: "6px", fontStyle: "italic" }}>{v.notes}</div>}
                    </div>
                    <button onClick={() => onDeleteVisit(v.id)} style={btnGhost}><Trash2 size={16} /></button>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        ))}
        {tab === "vax" && (sortedVax.length === 0 ? (
          <EmptyState icon={Heart} title="No vaccinations logged" subtitle="Track vaccines and get reminders." color={T.blush} bg={T.blushSoft} />
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {sortedVax.map((v, i) => (
              <FadeIn key={v.id} delay={i * 50}>
                <div style={{ ...cardStyle, padding: "14px 16px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                    <div>
                      <div style={{ fontWeight: 600, color: T.text, marginBottom: "4px" }}>{v.name}</div>
                      <div style={{ fontSize: "13px", color: T.textSoft }}>Given {fmt(v.date)}{v.nextDue ? ` · Next due ${fmt(v.nextDue)}` : ""}</div>
                      {v.notes && <div style={{ fontSize: "13px", color: T.textMuted, marginTop: "6px", fontStyle: "italic" }}>{v.notes}</div>}
                    </div>
                    <button onClick={() => onDeleteVax(v.id)} style={btnGhost}><Trash2 size={16} /></button>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        ))}
      </div>
      <Modal open={showAdd} onClose={() => setShowAdd(false)} title={tab === "visits" ? "Log Vet Visit" : "Log Vaccination"}>
        {tab === "visits" ? (
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div><label style={labelStyle}>Date</label><input type="date" style={inputStyle} value={visitForm.date} onChange={(e) => setVisitForm((p) => ({ ...p, date: e.target.value }))} /></div>
            <div><label style={labelStyle}>Reason *</label><input style={inputStyle} value={visitForm.reason} onChange={(e) => setVisitForm((p) => ({ ...p, reason: e.target.value }))} placeholder="e.g., Annual checkup" /></div>
            <div><label style={labelStyle}>Veterinarian</label><input style={inputStyle} value={visitForm.vet} onChange={(e) => setVisitForm((p) => ({ ...p, vet: e.target.value }))} placeholder="e.g., Dr. Smith" /></div>
            <div><label style={labelStyle}>Notes</label><textarea style={{ ...inputStyle, minHeight: "80px", resize: "vertical" }} value={visitForm.notes} onChange={(e) => setVisitForm((p) => ({ ...p, notes: e.target.value }))} placeholder="Any notes..." /></div>
            <button onClick={handleSaveVisit} style={{ ...btnPrimary, width: "100%", justifyContent: "center" }}><Check size={18} /> Save Visit</button>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div><label style={labelStyle}>Vaccination Name *</label><input style={inputStyle} value={vaxForm.name} onChange={(e) => setVaxForm((p) => ({ ...p, name: e.target.value }))} placeholder="e.g., Rabies, DHPP" /></div>
            <div><label style={labelStyle}>Date Given</label><input type="date" style={inputStyle} value={vaxForm.date} onChange={(e) => setVaxForm((p) => ({ ...p, date: e.target.value }))} /></div>
            <div><label style={labelStyle}>Next Due Date</label><input type="date" style={inputStyle} value={vaxForm.nextDue} onChange={(e) => setVaxForm((p) => ({ ...p, nextDue: e.target.value }))} /></div>
            <div><label style={labelStyle}>Notes</label><textarea style={{ ...inputStyle, minHeight: "80px", resize: "vertical" }} value={vaxForm.notes} onChange={(e) => setVaxForm((p) => ({ ...p, notes: e.target.value }))} placeholder="Any reactions, batch number..." /></div>
            <button onClick={handleSaveVax} style={{ ...btnPrimary, width: "100%", justifyContent: "center" }}><Check size={18} /> Save Vaccination</button>
          </div>
        )}
      </Modal>
    </div>
  );
}

// ─── Food Tracker ───
function FoodTracker({ pet, feedings, onAdd, onDelete }) {
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ date: today(), time: "", brand: "", type: "dry", amount: "", unit: "cups", notes: "" });
  const sorted = [...(feedings || [])].sort((a, b) => { const dd = new Date(b.date) - new Date(a.date); return dd !== 0 ? dd : (b.time || "").localeCompare(a.time || ""); });
  const todayFeedings = sorted.filter((f) => f.date === today());
  const typeColors = { dry: T.lavender, wet: T.sky, treat: T.peach, raw: T.blush };
  const handleSave = () => { if (!form.brand && !form.notes) return; onAdd({ id: uid(), ...form }); setForm({ date: today(), time: "", brand: "", type: "dry", amount: "", unit: "cups", notes: "" }); setShowAdd(false); };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
        <h3 style={{ fontFamily: T.fontDisplay, fontSize: "20px", margin: 0, fontStyle: "italic" }}>Food & Feeding</h3>
        <button onClick={() => setShowAdd(true)} style={{ ...btnPrimary, padding: "8px 16px", fontSize: "13px" }}><Plus size={16} /> Log Meal</button>
      </div>
      {sorted.length === 0 ? (
        <EmptyState icon={UtensilsCrossed} title="No meals logged" subtitle="Track what your pet eats to spot patterns." color={T.peach} bg={T.peachSoft} />
      ) : (
        <>
          <div style={{ display: "flex", gap: "12px", marginBottom: "20px", flexWrap: "wrap" }}>
            <StatCard icon={UtensilsCrossed} label="Today" value={`${todayFeedings.length} meal${todayFeedings.length !== 1 ? "s" : ""}`} sub="logged today" color={T.peach} colorLight={T.peachLight} />
            <StatCard icon={Calendar} label="Total" value={sorted.length} sub="meals tracked" color={T.sky} colorLight={T.skyLight} />
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {sorted.map((f, i) => (
              <FadeIn key={f.id} delay={i * 40}>
                <div style={{ ...cardStyle, padding: "14px 16px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                    <div>
                      <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
                        <span style={{
                          fontSize: "11px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em",
                          padding: "3px 10px", borderRadius: "6px", color: typeColors[f.type] || T.lavender,
                          background: `${typeColors[f.type] || T.lavender}20`,
                        }}>{f.type}</span>
                        <span style={{ fontWeight: 600, color: T.text }}>{f.brand || "Meal"}</span>
                      </div>
                      <div style={{ fontSize: "13px", color: T.textSoft }}>{fmt(f.date)}{f.time ? ` at ${f.time}` : ""}{f.amount ? ` · ${f.amount} ${f.unit}` : ""}</div>
                      {f.notes && <div style={{ fontSize: "13px", color: T.textMuted, marginTop: "6px", fontStyle: "italic" }}>{f.notes}</div>}
                    </div>
                    <button onClick={() => onDelete(f.id)} style={btnGhost}><Trash2 size={16} /></button>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </>
      )}
      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Log Meal">
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div style={{ display: "flex", gap: "12px" }}>
            <div style={{ flex: 1 }}><label style={labelStyle}>Date</label><input type="date" style={inputStyle} value={form.date} onChange={(e) => setForm((p) => ({ ...p, date: e.target.value }))} /></div>
            <div style={{ flex: 1 }}><label style={labelStyle}>Time</label><input type="time" style={inputStyle} value={form.time} onChange={(e) => setForm((p) => ({ ...p, time: e.target.value }))} /></div>
          </div>
          <div>
            <label style={labelStyle}>Food Type</label>
            <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
              {["dry", "wet", "treat", "raw"].map((t) => (
                <button key={t} onClick={() => setForm((p) => ({ ...p, type: t }))} style={{
                  padding: "8px 16px", border: `1.5px solid ${form.type === t ? typeColors[t] : T.border}`,
                  borderRadius: T.radiusXs, background: form.type === t ? `${typeColors[t]}15` : "#fff",
                  cursor: "pointer", fontSize: "13px", fontWeight: 600, textTransform: "capitalize",
                  color: form.type === t ? typeColors[t] : T.textSoft, fontFamily: T.font, transition: "all 0.2s",
                }}>{t}</button>
              ))}
            </div>
          </div>
          <div><label style={labelStyle}>Brand / Food Name</label><input style={inputStyle} value={form.brand} onChange={(e) => setForm((p) => ({ ...p, brand: e.target.value }))} placeholder="e.g., Blue Buffalo" /></div>
          <div style={{ display: "flex", gap: "12px" }}>
            <div style={{ flex: 1 }}><label style={labelStyle}>Amount</label><input type="number" step="0.25" style={inputStyle} value={form.amount} onChange={(e) => setForm((p) => ({ ...p, amount: e.target.value }))} placeholder="0" /></div>
            <div style={{ flex: 1 }}><label style={labelStyle}>Unit</label>
              <select style={inputStyle} value={form.unit} onChange={(e) => setForm((p) => ({ ...p, unit: e.target.value }))}>
                <option value="cups">Cups</option><option value="oz">Oz</option><option value="g">Grams</option><option value="pieces">Pieces</option><option value="cans">Cans</option>
              </select>
            </div>
          </div>
          <div><label style={labelStyle}>Notes</label><textarea style={{ ...inputStyle, minHeight: "60px", resize: "vertical" }} value={form.notes} onChange={(e) => setForm((p) => ({ ...p, notes: e.target.value }))} placeholder="Any notes..." /></div>
          <button onClick={handleSave} style={{ ...btnPrimary, width: "100%", justifyContent: "center" }}><Check size={18} /> Save Meal</button>
        </div>
      </Modal>
    </div>
  );
}

// ─── Activity / Walk Log ───
function ActivityLog({ pet, activities, onAdd, onDelete }) {
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ date: today(), type: "walk", duration: "", distance: "", notes: "" });
  const sorted = [...(activities || [])].sort((a, b) => new Date(b.date) - new Date(a.date));
  const todayActs = sorted.filter((a) => a.date === today());
  const totalMinToday = todayActs.reduce((s, a) => s + (parseInt(a.duration) || 0), 0);
  const actTypes = {
    walk: { label: "Walk", color: T.mint, icon: Footprints },
    play: { label: "Play", color: T.peach, icon: Star },
    run: { label: "Run", color: T.blush, icon: TrendingUp },
    training: { label: "Training", color: T.lavender, icon: Sparkles },
  };
  const handleSave = () => { if (!form.duration) return; onAdd({ id: uid(), ...form }); setForm({ date: today(), type: "walk", duration: "", distance: "", notes: "" }); setShowAdd(false); };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
        <h3 style={{ fontFamily: T.fontDisplay, fontSize: "20px", margin: 0, fontStyle: "italic" }}>Activity Log</h3>
        <button onClick={() => setShowAdd(true)} style={{ ...btnPrimary, padding: "8px 16px", fontSize: "13px" }}><Plus size={16} /> Log Activity</button>
      </div>
      {sorted.length === 0 ? (
        <EmptyState icon={Footprints} title="No activities logged" subtitle="Track walks, play sessions, and exercise." color={T.mint} bg={T.mintSoft} />
      ) : (
        <>
          <div style={{ display: "flex", gap: "12px", marginBottom: "20px", flexWrap: "wrap" }}>
            <StatCard icon={Footprints} label="Today" value={`${totalMinToday} min`} sub={`${todayActs.length} activit${todayActs.length !== 1 ? "ies" : "y"}`} color={T.mint} colorLight={T.mintLight} />
            <StatCard icon={Calendar} label="Total" value={sorted.length} sub="activities logged" color={T.sky} colorLight={T.skyLight} />
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {sorted.map((a, i) => {
              const at = actTypes[a.type] || actTypes.walk;
              return (
                <FadeIn key={a.id} delay={i * 40}>
                  <div style={{ ...cardStyle, padding: "14px 16px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                      <div style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                        <div style={{
                          width: "36px", height: "36px", borderRadius: "10px", background: `${at.color}20`,
                          display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: "2px",
                        }}>
                          <at.icon size={18} color={at.color} />
                        </div>
                        <div>
                          <div style={{ fontWeight: 600, color: T.text, marginBottom: "4px" }}>{at.label} · {a.duration} min</div>
                          <div style={{ fontSize: "13px", color: T.textSoft }}>{fmt(a.date)}{a.distance ? ` · ${a.distance} mi` : ""}</div>
                          {a.notes && <div style={{ fontSize: "13px", color: T.textMuted, marginTop: "6px", fontStyle: "italic" }}>{a.notes}</div>}
                        </div>
                      </div>
                      <button onClick={() => onDelete(a.id)} style={btnGhost}><Trash2 size={16} /></button>
                    </div>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </>
      )}
      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Log Activity">
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div><label style={labelStyle}>Date</label><input type="date" style={inputStyle} value={form.date} onChange={(e) => setForm((p) => ({ ...p, date: e.target.value }))} /></div>
          <div>
            <label style={labelStyle}>Activity Type</label>
            <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
              {Object.entries(actTypes).map(([k, v]) => (
                <button key={k} onClick={() => setForm((p) => ({ ...p, type: k }))} style={{
                  padding: "8px 16px", border: `1.5px solid ${form.type === k ? v.color : T.border}`,
                  borderRadius: T.radiusXs, background: form.type === k ? `${v.color}15` : "#fff",
                  cursor: "pointer", fontSize: "13px", fontWeight: 600, color: form.type === k ? v.color : T.textSoft,
                  fontFamily: T.font, transition: "all 0.2s", display: "flex", alignItems: "center", gap: "6px",
                }}><v.icon size={14} /> {v.label}</button>
              ))}
            </div>
          </div>
          <div style={{ display: "flex", gap: "12px" }}>
            <div style={{ flex: 1 }}><label style={labelStyle}>Duration (min) *</label><input type="number" style={inputStyle} value={form.duration} onChange={(e) => setForm((p) => ({ ...p, duration: e.target.value }))} placeholder="30" /></div>
            <div style={{ flex: 1 }}><label style={labelStyle}>Distance (miles)</label><input type="number" step="0.1" style={inputStyle} value={form.distance} onChange={(e) => setForm((p) => ({ ...p, distance: e.target.value }))} placeholder="1.5" /></div>
          </div>
          <div><label style={labelStyle}>Notes</label><textarea style={{ ...inputStyle, minHeight: "60px", resize: "vertical" }} value={form.notes} onChange={(e) => setForm((p) => ({ ...p, notes: e.target.value }))} placeholder="How was the walk? Any notes..." /></div>
          <button onClick={handleSave} style={{ ...btnPrimary, width: "100%", justifyContent: "center" }}><Check size={18} /> Save Activity</button>
        </div>
      </Modal>
    </div>
  );
}

// ─── Photo Gallery ───
function PhotoGallery({ pet, photos, onAdd, onDelete }) {
  const [viewPhoto, setViewPhoto] = useState(null);
  const handleAdd = (e) => {
    const files = Array.from(e.target.files || []);
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = (ev) => {
        onAdd({ id: uid(), src: ev.target.result, date: today(), caption: file.name.replace(/\.[^.]+$/, "") });
      };
      reader.readAsDataURL(file);
    });
  };
  const sorted = [...(photos || [])].sort((a, b) => new Date(b.date) - new Date(a.date));

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
        <h3 style={{ fontFamily: T.fontDisplay, fontSize: "20px", margin: 0, fontStyle: "italic" }}>Photo Gallery</h3>
        <label style={{ ...btnPrimary, padding: "8px 16px", fontSize: "13px", cursor: "pointer" }}>
          <Plus size={16} /> Add Photos
          <input type="file" accept="image/*" multiple onChange={handleAdd} style={{ display: "none" }} />
        </label>
      </div>
      {sorted.length === 0 ? (
        <EmptyState icon={Image} title="No photos yet" subtitle="Capture your pet's best moments and keep them all here." color={T.blush} bg={T.blushSoft} />
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))", gap: "10px" }}>
          {sorted.map((p, i) => (
            <FadeIn key={p.id} delay={i * 60}>
              <div style={{ position: "relative", borderRadius: T.radiusSm, overflow: "hidden", aspectRatio: "1", cursor: "pointer", border: `1px solid ${T.borderSoft}` }}
                onClick={() => setViewPhoto(p)}
                onMouseEnter={(e) => { e.currentTarget.style.transform = "scale(1.03)"; e.currentTarget.style.boxShadow = T.shadowLg; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.boxShadow = "none"; }}>
                <img src={p.src} alt={p.caption} style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.3s" }} />
              </div>
            </FadeIn>
          ))}
        </div>
      )}
      {/* Photo Lightbox */}
      {viewPhoto && (
        <div style={{ position: "fixed", inset: 0, zIndex: 1100, display: "flex", alignItems: "center", justifyContent: "center", padding: "20px" }}
          onClick={() => setViewPhoto(null)}>
          <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.7)", backdropFilter: "blur(12px)" }} />
          <div style={{ position: "relative", maxWidth: "90vw", maxHeight: "85vh", animation: "modalSlideUp 0.35s cubic-bezier(0.16,1,0.3,1)" }}
            onClick={(e) => e.stopPropagation()}>
            <img src={viewPhoto.src} alt={viewPhoto.caption} style={{ maxWidth: "100%", maxHeight: "80vh", borderRadius: T.radius, boxShadow: T.shadowLg, display: "block" }} />
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "12px" }}>
              <div>
                <div style={{ color: "#fff", fontSize: "15px", fontWeight: 600 }}>{viewPhoto.caption}</div>
                <div style={{ color: "rgba(255,255,255,0.6)", fontSize: "13px" }}>{fmt(viewPhoto.date)}</div>
              </div>
              <button onClick={() => { onDelete(viewPhoto.id); setViewPhoto(null); }}
                style={{ ...btnGhost, color: "rgba(255,255,255,0.7)", background: "rgba(255,255,255,0.1)", borderRadius: T.radiusXs, padding: "8px 16px", fontSize: "13px", fontFamily: T.font, display: "flex", alignItems: "center", gap: "6px" }}>
                <Trash2 size={14} /> Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Pet Dashboard ───
function PetDashboard({ pet, data, update, onBack }) {
  const [tab, setTab] = useState("weight");
  const [editing, setEditing] = useState(false);
  const petWeights = data.weights[pet.id] || [];
  const petVisits = data.vetVisits[pet.id] || [];
  const petVax = data.vaccinations[pet.id] || [];
  const petFeedings = data.feedings[pet.id] || [];
  const petActivities = data.activities[pet.id] || [];
  const petPhotos = data.photos[pet.id] || [];

  const age = pet.dob ? (() => {
    const diff = Date.now() - new Date(pet.dob).getTime();
    const years = Math.floor(diff / (365.25 * 24 * 60 * 60 * 1000));
    const months = Math.floor((diff % (365.25 * 24 * 60 * 60 * 1000)) / (30.44 * 24 * 60 * 60 * 1000));
    return years > 0 ? `${years}y ${months}m` : `${months}m`;
  })() : null;
  const latestWeight = petWeights.length ? [...petWeights].sort((a, b) => new Date(b.date) - new Date(a.date))[0].weight : pet.weight;

  return (
    <div>
      <button onClick={onBack} style={{ ...btnGhost, marginBottom: "16px", gap: "6px", color: T.accent, fontFamily: T.font, fontSize: "14px", fontWeight: 600 }}>
        <ChevronLeft size={18} /> All Pets
      </button>
      <FadeIn>
        <div style={{ ...cardStyle, marginBottom: "24px", display: "flex", alignItems: "center", gap: "20px", flexWrap: "wrap",
          background: `linear-gradient(135deg, ${T.lavenderSoft}, ${T.blushSoft})`, borderColor: T.lavenderLight }}>
          <PetAvatar pet={pet} size={76} />
          <div style={{ flex: 1, minWidth: "150px" }}>
            <h2 style={{ fontFamily: T.fontDisplay, fontSize: "30px", margin: "0 0 4px", fontStyle: "italic" }}>{pet.name}</h2>
            <div style={{ color: T.textSoft, fontSize: "14px", display: "flex", flexWrap: "wrap", gap: "8px" }}>
              {pet.breed && <span>{pet.breed}</span>}
              {pet.breed && age && <span>·</span>}
              {age && <span>{age} old</span>}
              {latestWeight && <span>· {latestWeight} lbs</span>}
            </div>
          </div>
          <div style={{ display: "flex", gap: "8px" }}>
            <button onClick={() => setEditing(true)} style={{ ...btnGhost, color: T.accent }}><Pencil size={18} /></button>
            <button onClick={() => {
              if (confirm(`Remove ${pet.name}? This will delete all their data.`)) {
                update((d) => {
                  d.pets = d.pets.filter((p) => p.id !== pet.id);
                  ["weights","vetVisits","vaccinations","feedings","activities","photos"].forEach(k => delete d[k][pet.id]);
                  return d;
                });
                onBack();
              }
            }} style={{ ...btnGhost, color: T.danger }}><Trash2 size={18} /></button>
          </div>
        </div>
      </FadeIn>
      <div style={{ marginBottom: "20px" }}>
        <TabBar tabs={[
          { id: "weight", label: "Weight" },
          { id: "vet", label: "Vet & Vax" },
          { id: "food", label: "Food" },
          { id: "activity", label: "Activity" },
          { id: "photos", label: "Photos" },
        ]} active={tab} onChange={setTab} />
      </div>
      {tab === "weight" && <WeightTracker pet={pet} weights={petWeights}
        onAdd={(e) => update((d) => { (d.weights[pet.id] = d.weights[pet.id] || []).push(e); return d; })}
        onDelete={(id) => update((d) => { d.weights[pet.id] = (d.weights[pet.id] || []).filter((w) => w.id !== id); return d; })} />}
      {tab === "vet" && <VetLog pet={pet} visits={petVisits} vaccinations={petVax}
        onAddVisit={(v) => update((d) => { (d.vetVisits[pet.id] = d.vetVisits[pet.id] || []).push(v); return d; })}
        onDeleteVisit={(id) => update((d) => { d.vetVisits[pet.id] = (d.vetVisits[pet.id] || []).filter((v) => v.id !== id); return d; })}
        onAddVax={(v) => update((d) => { (d.vaccinations[pet.id] = d.vaccinations[pet.id] || []).push(v); return d; })}
        onDeleteVax={(id) => update((d) => { d.vaccinations[pet.id] = (d.vaccinations[pet.id] || []).filter((v) => v.id !== id); return d; })} />}
      {tab === "food" && <FoodTracker pet={pet} feedings={petFeedings}
        onAdd={(f) => update((d) => { (d.feedings[pet.id] = d.feedings[pet.id] || []).push(f); return d; })}
        onDelete={(id) => update((d) => { d.feedings[pet.id] = (d.feedings[pet.id] || []).filter((f) => f.id !== id); return d; })} />}
      {tab === "activity" && <ActivityLog pet={pet} activities={petActivities}
        onAdd={(a) => update((d) => { (d.activities[pet.id] = d.activities[pet.id] || []).push(a); return d; })}
        onDelete={(id) => update((d) => { d.activities[pet.id] = (d.activities[pet.id] || []).filter((a) => a.id !== id); return d; })} />}
      {tab === "photos" && <PhotoGallery pet={pet} photos={petPhotos}
        onAdd={(p) => update((d) => { (d.photos[pet.id] = d.photos[pet.id] || []).push(p); return d; })}
        onDelete={(id) => update((d) => { d.photos[pet.id] = (d.photos[pet.id] || []).filter((p) => p.id !== id); return d; })} />}
      <Modal open={editing} onClose={() => setEditing(false)} title="Edit Pet">
        <PetForm initial={pet} onCancel={() => setEditing(false)} onSave={(form) => {
          update((d) => { d.pets = d.pets.map((p) => p.id === pet.id ? { ...p, ...form } : p); return d; });
          setEditing(false);
        }} />
      </Modal>
    </div>
  );
}

// ─── Footer ───
function Footer() {
  const linkStyle = { color: T.textSoft, textDecoration: "none", fontSize: "14px", cursor: "pointer", background: "none", border: "none", fontFamily: T.font, padding: 0, transition: "color 0.2s" };
  return (
    <footer style={{ borderTop: `1px solid ${T.borderSoft}`, padding: "32px 24px", maxWidth: "800px", margin: "0 auto" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "16px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{ width: "28px", height: "28px", borderRadius: "8px", background: `linear-gradient(135deg, ${T.lavender}, ${T.accent})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <PawLogo size={16} />
          </div>
          <span style={{ fontFamily: T.fontDisplay, fontSize: "16px", color: T.textSoft, fontStyle: "italic" }}>PawLog</span>
        </div>
        <div style={{ display: "flex", gap: "24px", alignItems: "center", flexWrap: "wrap" }}>
          <button style={linkStyle} onClick={() => alert("About PawLog\n\nA free, elegant pet health & wellness tracker for dogs and cats.\n\nBuilt with love for pet owners everywhere.")}>About</button>
          <button style={linkStyle} onClick={() => alert("Contact Us\n\nEmail: hello@pawlog.app\n\nWe'd love to hear from you!")}>Contact</button>
          <button style={linkStyle} onClick={() => alert("Privacy Policy\n\n• All data is stored locally on your device\n• We don't collect personal information beyond name/email\n• We don't share data with third parties\n\nYour pet's data stays with you.")}>Privacy</button>
        </div>
      </div>
      <div style={{ textAlign: "center", marginTop: "20px", fontSize: "13px", color: T.textMuted }}>© {new Date().getFullYear()} PawLog. Made with care for pets everywhere.</div>
    </footer>
  );
}

// ─── Onboarding ───
function Onboarding({ onComplete }) {
  const [step, setStep] = useState(0);
  const steps = [
    { icon: Sparkles, color: T.lavender, bg: T.lavenderSoft, title: "Welcome to PawLog", desc: "Your pet's health, elegantly organized. Let's take a quick look at what you can do." },
    { icon: Dog, color: T.sky, bg: T.skySoft, title: "Create Pet Profiles", desc: "Add each of your dogs and cats with their photo, breed, birthday, and weight." },
    { icon: Scale, color: T.mint, bg: T.mintSoft, title: "Track Weight Over Time", desc: "Log weight entries and watch trends on a visual chart. Great for monitoring health." },
    { icon: Stethoscope, color: T.blush, bg: T.blushSoft, title: "Vet Visits & Vaccines", desc: "Keep a record of every appointment. Get alerts when vaccines are coming due." },
    { icon: UtensilsCrossed, color: T.peach, bg: T.peachSoft, title: "Food & Activity Tracking", desc: "Log meals and activities. Track walks, playtime, and dietary patterns." },
    { icon: Image, color: T.lavender, bg: T.lavenderSoft, title: "Photo Gallery", desc: "Capture and save your pet's best moments. Build a beautiful collection over time." },
  ];
  const s = steps[step];
  const isLast = step === steps.length - 1;
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 2000, display: "flex", alignItems: "center", justifyContent: "center", padding: "20px" }}>
      <div style={{ position: "absolute", inset: 0, background: "rgba(44,40,37,0.35)", backdropFilter: "blur(8px)" }} />
      <div style={{ ...cardStyle, position: "relative", width: "100%", maxWidth: "420px", textAlign: "center", padding: "40px 32px 32px", boxShadow: T.shadowLg, animation: "modalSlideUp 0.35s cubic-bezier(0.16,1,0.3,1)" }}>
        <div style={{ display: "flex", gap: "6px", justifyContent: "center", marginBottom: "28px" }}>
          {steps.map((_, i) => (
            <div key={i} style={{ width: i === step ? "28px" : "8px", height: "8px", borderRadius: "4px", transition: "all 0.4s cubic-bezier(0.16,1,0.3,1)",
              background: i === step ? `linear-gradient(135deg, ${T.lavender}, ${T.accent})` : i < step ? T.lavenderLight : T.borderSoft }} />
          ))}
        </div>
        <div style={{ width: "76px", height: "76px", borderRadius: "22px", background: s.bg, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px", boxShadow: `0 6px 20px ${s.color}15` }}>
          <s.icon size={34} color={s.color} />
        </div>
        <h2 style={{ fontFamily: T.fontDisplay, fontSize: "24px", margin: "0 0 12px", color: T.text, fontStyle: "italic" }}>{s.title}</h2>
        <p style={{ fontSize: "15px", color: T.textSoft, lineHeight: 1.6, margin: "0 0 32px" }}>{s.desc}</p>
        <div style={{ display: "flex", gap: "12px" }}>
          {step > 0 && <button onClick={() => setStep(step - 1)} style={{ ...btnSecondary, flex: 1, justifyContent: "center" }}>Back</button>}
          {!isLast ? (
            <button onClick={() => setStep(step + 1)} style={{ ...btnPrimary, flex: 1, justifyContent: "center" }}>Next <ChevronRight size={18} /></button>
          ) : (
            <button onClick={onComplete} style={{ ...btnPrimary, flex: 1, justifyContent: "center" }}>Let's Go! <ArrowRight size={18} /></button>
          )}
        </div>
        {!isLast && <button onClick={onComplete} style={{ ...btnGhost, margin: "16px auto 0", fontSize: "13px", color: T.textMuted, fontFamily: T.font }}>Skip tour</button>}
      </div>
    </div>
  );
}

// ─── Sign Up / Login Screen ───
function AuthScreen({ onAuth }) {
  const [mode, setMode] = useState("signup");
  const [form, setForm] = useState({ name: "", email: "" });
  const valid = form.name.trim() && form.email.trim() && form.email.includes("@");

  const handleSubmit = () => {
    if (!valid) return;
    const user = { name: form.name, email: form.email, id: uid() };
    window._pawlogUser = user;
    onAuth(user);
  };

  return (
    <div style={{ minHeight: "100vh", background: T.bg, display: "flex", alignItems: "center", justifyContent: "center", padding: "24px" }}>
      <FadeIn>
        <div style={{ width: "100%", maxWidth: "400px" }}>
          <div style={{ textAlign: "center", marginBottom: "40px" }}>
            <div style={{
              width: "64px", height: "64px", borderRadius: "20px",
              background: `linear-gradient(135deg, ${T.lavender}, ${T.accent})`,
              display: "inline-flex", alignItems: "center", justifyContent: "center",
              marginBottom: "20px", boxShadow: `0 8px 24px ${T.lavender}30`,
            }}>
              <PawLogo size={34} />
            </div>
            <h1 style={{ fontFamily: T.fontDisplay, fontSize: "32px", margin: "0 0 8px", color: T.text, fontStyle: "italic" }}>PawLog</h1>
            <p style={{ color: T.textSoft, fontSize: "15px", margin: 0 }}>Your pet's health, beautifully tracked</p>
          </div>
          <div style={{ ...cardStyle, padding: "28px" }}>
            <h2 style={{ fontFamily: T.fontDisplay, fontSize: "22px", margin: "0 0 24px", textAlign: "center", fontStyle: "italic", color: T.text }}>
              {mode === "signup" ? "Create your account" : "Welcome back"}
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <div>
                <label style={labelStyle}>Your Name</label>
                <input style={inputStyle} value={form.name} onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                  placeholder="e.g., Alex" onKeyDown={(e) => e.key === "Enter" && handleSubmit()} />
              </div>
              <div>
                <label style={labelStyle}>Email</label>
                <input type="email" style={inputStyle} value={form.email} onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                  placeholder="alex@email.com" onKeyDown={(e) => e.key === "Enter" && handleSubmit()} />
              </div>
              <button onClick={handleSubmit} style={{ ...btnPrimary, width: "100%", justifyContent: "center", padding: "14px", fontSize: "16px", opacity: valid ? 1 : 0.5 }}>
                {mode === "signup" ? "Get Started" : "Continue"} <ArrowRight size={18} />
              </button>
            </div>
            <div style={{ textAlign: "center", marginTop: "20px" }}>
              <button onClick={() => setMode(mode === "signup" ? "login" : "signup")}
                style={{ ...btnGhost, color: T.accent, fontFamily: T.font, fontSize: "14px", margin: "0 auto" }}>
                {mode === "signup" ? "Already have an account? Log in" : "New here? Create an account"}
              </button>
            </div>
          </div>
          <p style={{ textAlign: "center", fontSize: "12px", color: T.textMuted, marginTop: "20px", lineHeight: 1.5 }}>
            Your data stays on your device. We only collect your name and email to personalize your experience.
          </p>
        </div>
      </FadeIn>
    </div>
  );
}

// ─── Landing Page ───
function LandingPage({ onGetStarted }) {
  const features = [
    { icon: Scale, title: "Weight Tracking", desc: "Monitor trends with beautiful charts.", color: T.mint, bg: T.mintLight },
    { icon: Stethoscope, title: "Vet & Vaccine Log", desc: "Never miss a vaccination date.", color: T.blush, bg: T.blushLight },
    { icon: UtensilsCrossed, title: "Food Diary", desc: "Track meals, brands, and portions.", color: T.peach, bg: T.peachLight },
    { icon: Footprints, title: "Activity Tracking", desc: "Log walks, play, and exercise.", color: T.mint, bg: T.mintLight },
    { icon: Image, title: "Photo Gallery", desc: "Save your pet's best moments.", color: T.lavender, bg: T.lavenderLight },
    { icon: Shield, title: "Private & Free", desc: "Your data stays on your device.", color: T.sky, bg: T.skyLight },
  ];

  return (
    <div style={{ minHeight: "100vh", background: T.bg }}>
      {/* Nav */}
      <div style={{ maxWidth: "900px", margin: "0 auto", padding: "24px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <div style={{ width: "40px", height: "40px", borderRadius: "12px", background: `linear-gradient(135deg, ${T.lavender}, ${T.accent})`, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `0 2px 12px ${T.lavender}30` }}>
            <PawLogo size={22} />
          </div>
          <span style={{ fontFamily: T.fontDisplay, fontSize: "24px", color: T.text, fontStyle: "italic" }}>PawLog</span>
        </div>
        <button onClick={onGetStarted} style={{ ...btnPrimary, padding: "10px 24px", fontSize: "14px" }}>Get Started</button>
      </div>

      {/* Hero */}
      <FadeIn>
        <div style={{ textAlign: "center", padding: "60px 24px 50px", maxWidth: "640px", margin: "0 auto" }}>
          <div style={{
            display: "inline-block", padding: "6px 16px", borderRadius: "20px",
            background: T.lavenderSoft, color: T.lavender, fontSize: "13px", fontWeight: 600,
            marginBottom: "24px", letterSpacing: "0.03em",
          }}>
            Free forever · No account required to browse
          </div>
          <h1 style={{ fontFamily: T.fontDisplay, fontSize: "clamp(38px, 7vw, 60px)", lineHeight: 1.08, margin: "0 0 20px", color: T.text, fontWeight: 400, fontStyle: "italic" }}>
            Your pet's health,<br />beautifully tracked
          </h1>
          <p style={{ fontSize: "18px", color: T.textSoft, lineHeight: 1.6, margin: "0 0 36px", maxWidth: "460px", marginLeft: "auto", marginRight: "auto" }}>
            An elegant wellness tracker for dogs and cats. Weight, vet visits, vaccinations, meals, and more — all in one place.
          </p>
          <button onClick={onGetStarted} style={{
            ...btnPrimary, padding: "16px 44px", fontSize: "17px", borderRadius: "14px",
            boxShadow: `0 6px 24px ${T.lavender}35`,
          }}>
            Get Started — It's Free <ArrowRight size={20} />
          </button>
        </div>
      </FadeIn>

      {/* Features */}
      <div style={{ maxWidth: "860px", margin: "0 auto", padding: "0 24px 60px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "16px" }}>
          {features.map((f, i) => (
            <FadeIn key={i} delay={i * 80}>
              <div style={{ ...cardStyle, textAlign: "center", padding: "28px 20px" }}
                onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = T.shadowLg; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = T.shadow; }}>
                <div style={{ width: "52px", height: "52px", borderRadius: "16px", background: f.bg, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px", boxShadow: `0 4px 12px ${f.color}12` }}>
                  <f.icon size={24} color={f.color} />
                </div>
                <h3 style={{ fontFamily: T.fontDisplay, fontSize: "17px", margin: "0 0 6px", color: T.text, fontStyle: "italic" }}>{f.title}</h3>
                <p style={{ fontSize: "14px", color: T.textSoft, lineHeight: 1.5, margin: 0 }}>{f.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>

      {/* Testimonial */}
      <FadeIn delay={400}>
        <div style={{ textAlign: "center", padding: "0 24px 60px", maxWidth: "600px", margin: "0 auto" }}>
          <div style={{ ...cardStyle, padding: "32px", background: `linear-gradient(135deg, ${T.lavenderSoft}, ${T.blushSoft})`, borderColor: T.lavenderLight }}>
            <div style={{ fontSize: "36px", color: T.lavender, marginBottom: "12px", fontFamily: T.fontDisplay }}>"</div>
            <p style={{ fontFamily: T.fontDisplay, fontSize: "19px", color: T.text, margin: "0 0 12px", fontStyle: "italic", lineHeight: 1.5 }}>
              Finally, all of Bella's health info in one beautiful place.
            </p>
            <p style={{ fontSize: "14px", color: T.textSoft, margin: 0 }}>— Every pet owner, once they try PawLog</p>
          </div>
        </div>
      </FadeIn>

      {/* CTA */}
      <div style={{ textAlign: "center", padding: "0 24px 60px" }}>
        <button onClick={onGetStarted} style={{ ...btnPrimary, padding: "14px 36px", fontSize: "16px", borderRadius: "14px" }}>
          Start Tracking — Free Forever
        </button>
      </div>

      <Footer />
    </div>
  );
}

// ─── Main App ───
export default function PawLog() {
  const [data, update] = useAppData();
  const [user, setUser] = useState(loadUser);
  const [view, setView] = useState("landing");
  const [selectedPet, setSelectedPet] = useState(null);
  const [showAddPet, setShowAddPet] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(false);

  // Determine initial view
  useEffect(() => {
    if (user && data.pets.length > 0) setView("home");
    else if (user) setView("home");
    else setView("landing");
  }, []);

  const pet = selectedPet ? data.pets.find((p) => p.id === selectedPet) : null;

  const handleLogout = () => {
    window._pawlogUser = null;
    setUser(null);
    setSelectedPet(null);
    setView("landing");
  };

  return (
    <div style={{ fontFamily: T.font, color: T.text, background: T.bg, minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600;1,700&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; }
        body { margin: 0; background: ${T.bg}; }
        input:focus, textarea:focus, select:focus { border-color: ${T.accent} !important; box-shadow: ${T.shadowGlow}; outline: none; }
        button:hover { opacity: 0.9; }
        @keyframes modalSlideUp {
          from { opacity: 0; transform: translateY(20px) scale(0.96); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: ${T.border}; border-radius: 3px; }
        ::selection { background: ${T.lavenderLight}; color: ${T.text}; }
      `}</style>

      {view === "landing" && (
        <LandingPage onGetStarted={() => setView("auth")} />
      )}

      {view === "auth" && (
        <AuthScreen onAuth={(u) => {
          setUser(u);
          setView("home");
          if (data.pets.length === 0) setShowOnboarding(true);
        }} />
      )}

      {showOnboarding && (
        <Onboarding onComplete={() => { setShowOnboarding(false); setShowAddPet(true); }} />
      )}

      {view === "home" && !selectedPet && (
        <div style={{ maxWidth: "640px", margin: "0 auto", padding: "24px 20px" }}>
          {/* Header */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "32px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <div style={{ width: "40px", height: "40px", borderRadius: "12px", background: `linear-gradient(135deg, ${T.lavender}, ${T.accent})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <PawLogo size={22} />
              </div>
              <div>
                <span style={{ fontFamily: T.fontDisplay, fontSize: "22px", color: T.text, fontStyle: "italic" }}>PawLog</span>
                {user && <div style={{ fontSize: "12px", color: T.textMuted }}>Hi, {user.name}</div>}
              </div>
            </div>
            <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
              <button onClick={() => setShowAddPet(true)} style={{ ...btnPrimary, padding: "10px 20px", fontSize: "14px" }}>
                <Plus size={16} /> Add Pet
              </button>
              {user && (
                <button onClick={handleLogout} style={{ ...btnGhost, color: T.textMuted }} title="Log out">
                  <LogOut size={18} />
                </button>
              )}
            </div>
          </div>

          {data.pets.length === 0 ? (
            <EmptyState icon={Heart} title="Welcome to PawLog!"
              subtitle="Add your first pet to start tracking their health and wellness."
              action={<button onClick={() => setShowAddPet(true)} style={btnPrimary}><Plus size={18} /> Add Your Pet</button>}
              color={T.lavender} bg={T.lavenderSoft} />
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <h2 style={{ fontFamily: T.fontDisplay, fontSize: "26px", marginBottom: "4px", fontStyle: "italic" }}>Your Pets</h2>
              {data.pets.map((p, i) => {
                const wt = data.weights[p.id];
                const latestW = wt && wt.length ? [...wt].sort((a, b) => new Date(b.date) - new Date(a.date))[0].weight : p.weight;
                const feedToday = (data.feedings[p.id] || []).filter((f) => f.date === today()).length;
                const upcomingVax = (data.vaccinations[p.id] || []).filter((v) => v.nextDue && new Date(v.nextDue) > new Date()).length;
                return (
                  <FadeIn key={p.id} delay={i * 60}>
                    <div onClick={() => setSelectedPet(p.id)} style={{
                      ...cardStyle, cursor: "pointer", display: "flex", alignItems: "center", gap: "16px",
                    }}
                      onMouseEnter={(e) => { e.currentTarget.style.boxShadow = T.shadowLg; e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.borderColor = T.lavender + "60"; }}
                      onMouseLeave={(e) => { e.currentTarget.style.boxShadow = T.shadow; e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.borderColor = T.border; }}>
                      <PetAvatar pet={p} size={56} />
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 700, fontSize: "17px", marginBottom: "4px", fontFamily: T.fontDisplay, fontStyle: "italic" }}>{p.name}</div>
                        <div style={{ fontSize: "13px", color: T.textSoft }}>
                          {p.breed || (p.species === "dog" ? "Dog" : "Cat")}
                          {latestW ? ` · ${latestW} lbs` : ""}
                        </div>
                      </div>
                      <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                        {feedToday > 0 && (
                          <div style={{ padding: "4px 10px", borderRadius: T.radiusXs, background: T.mintSoft, fontSize: "11px", fontWeight: 600, color: T.mint }}>
                            {feedToday} meal{feedToday > 1 ? "s" : ""}
                          </div>
                        )}
                        {upcomingVax > 0 && (
                          <div style={{ padding: "4px 10px", borderRadius: T.radiusXs, background: T.peachSoft, fontSize: "11px", fontWeight: 600, color: T.peach }}>
                            {upcomingVax} vax due
                          </div>
                        )}
                      </div>
                      <ChevronRight size={18} color={T.textMuted} />
                    </div>
                  </FadeIn>
                );
              })}
            </div>
          )}
          <div style={{ marginTop: "40px" }}><Footer /></div>
        </div>
      )}

      {view === "home" && selectedPet && pet && (
        <div style={{ maxWidth: "640px", margin: "0 auto", padding: "24px 20px" }}>
          <PetDashboard pet={pet} data={data} update={update} onBack={() => setSelectedPet(null)} />
        </div>
      )}

      <Modal open={showAddPet} onClose={() => setShowAddPet(false)} title="Add a Pet">
        <PetForm onCancel={() => setShowAddPet(false)} onSave={(form) => {
          const newPet = { id: uid(), ...form };
          update((d) => { d.pets.push(newPet); return d; });
          if (form.weight) update((d) => { d.weights[newPet.id] = [{ id: uid(), date: today(), weight: parseFloat(form.weight) }]; return d; });
          setShowAddPet(false);
          setSelectedPet(newPet.id);
        }} />
      </Modal>
    </div>
  );
}
