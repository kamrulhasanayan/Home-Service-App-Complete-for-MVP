import { useState, useEffect } from "react";

const SERVICES = [
  { id: 1, name: "Plumbing", icon: "🔧", color: "#0EA5E9" },
  { id: 2, name: "Electrical", icon: "⚡", color: "#F59E0B" },
  { id: 3, name: "AC & Cooling", icon: "❄️", color: "#06B6D4" },
  { id: 4, name: "Painting", icon: "🎨", color: "#8B5CF6" },
  { id: 5, name: "Carpentry", icon: "🪵", color: "#92400E" },
  { id: 6, name: "Cleaning", icon: "🧹", color: "#10B981" },
  { id: 7, name: "Roofing", icon: "🏠", color: "#EF4444" },
  { id: 8, name: "Landscaping", icon: "🌿", color: "#22C55E" },
];

const TECHNICIANS = [
  { id: 1, name: "Budi Santoso", avatar: "BS", rating: 4.9, reviews: 127, services: [1, 2], areas: ["Jakarta Selatan", "Jakarta Pusat"], price: 150000, bio: "10+ years experience. Licensed & insured. Fast response.", verified: true, jobs: 312, responseTime: "< 1 hour", bank: "BCA", bankAcc: "1234567890" },
  { id: 2, name: "Sari Dewi", avatar: "SD", rating: 4.8, reviews: 89, services: [3, 6], areas: ["Bandung", "Bekasi"], price: 120000, bio: "Certified AC technician. Cleaning specialist. 8 years exp.", verified: true, jobs: 201, responseTime: "< 2 hours", bank: "Mandiri", bankAcc: "9876543210" },
  { id: 3, name: "Ahmad Fauzi", avatar: "AF", rating: 4.7, reviews: 56, services: [4, 5], areas: ["Surabaya", "Sidoarjo"], price: 100000, bio: "Expert painter & carpenter. Quality guaranteed.", verified: false, jobs: 145, responseTime: "< 3 hours", bank: "BNI", bankAcc: "1122334455" },
  { id: 4, name: "Dewi Rahayu", avatar: "DR", rating: 5.0, reviews: 34, services: [6, 8], areas: ["Jakarta Selatan", "Depok"], price: 90000, bio: "Deep cleaning & garden specialist. Eco-friendly products.", verified: true, jobs: 78, responseTime: "< 1 hour", bank: "BRI", bankAcc: "5566778899" },
];

const BOOKINGS_MOCK = [
  { id: "BK001", customer: "Rina Hartati", tech: "Budi Santoso", service: "Plumbing", status: "completed", date: "2025-02-28", amount: 350000, rating: 5 },
  { id: "BK002", customer: "Marco Liu", tech: "Sari Dewi", service: "AC & Cooling", status: "in_progress", date: "2025-03-03", amount: 280000, rating: null },
  { id: "BK003", customer: "Hendra Wijaya", tech: "Ahmad Fauzi", service: "Painting", status: "pending", date: "2025-03-05", amount: 450000, rating: null },
  { id: "BK004", customer: "Lisa Anwar", tech: "Dewi Rahayu", service: "Cleaning", status: "disputed", date: "2025-03-01", amount: 200000, rating: null },
];

const formatCurrency = (n) => `Rp ${Number(n).toLocaleString("id-ID")}`;
const DATES = Array.from({ length: 7 }, (_, i) => {
  const d = new Date(); d.setDate(d.getDate() + i);
  return { day: d.toLocaleDateString("en-US", { weekday: "short" }), num: d.getDate(), month: d.getMonth() + 1 };
});
const TIMES = ["08:00", "09:00", "10:00", "11:00", "13:00", "14:00", "15:00", "16:00", "17:00"];
const AREA_OPTIONS = ["Jakarta Selatan", "Jakarta Pusat", "Jakarta Barat", "Jakarta Utara", "Bandung", "Bekasi", "Depok", "Surabaya", "Sidoarjo", "Tangerang"];

const css = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500;600&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
:root{--primary:#FF5A1F;--primary-light:#FF7A45;--primary-dark:#CC4010;--secondary:#1A1A2E;--accent:#FFD166;--success:#06D6A0;--warning:#FFD166;--danger:#EF476F;--bg:#F7F5F2;--surface:#FFFFFF;--border:#E8E4DF;--text:#1A1A2E;--muted:#7C7C8A;--shadow:0 4px 24px rgba(26,26,46,0.08);--shadow-lg:0 12px 48px rgba(26,26,46,0.14);--radius:16px;--radius-sm:10px}
body{font-family:'DM Sans',sans-serif;background:var(--bg);color:var(--text);min-height:100vh}
h1,h2,h3,h4{font-family:'Syne',sans-serif}
.app{display:flex;flex-direction:column;min-height:100vh;max-width:430px;margin:0 auto;background:var(--surface);position:relative;box-shadow:0 0 60px rgba(0,0,0,0.12)}
.bottom-nav{position:fixed;bottom:0;left:50%;transform:translateX(-50%);width:100%;max-width:430px;background:var(--surface);border-top:1px solid var(--border);display:flex;z-index:100;padding:8px 0 20px}
.nav-item{flex:1;display:flex;flex-direction:column;align-items:center;gap:3px;cursor:pointer;padding:6px 0;transition:all 0.2s}
.nav-icon{font-size:22px;line-height:1}
.nav-label{font-size:10px;font-weight:600;color:var(--muted);letter-spacing:0.5px}
.nav-item.active .nav-label{color:var(--primary)}
.nav-item.active .nav-icon{transform:translateY(-2px)}
.header{padding:52px 20px 16px;background:var(--secondary);color:white}
.header-top{display:flex;justify-content:space-between;align-items:center;margin-bottom:16px}
.logo{font-family:'Syne',sans-serif;font-size:22px;font-weight:800}
.logo span{color:var(--primary)}
.avatar-btn{width:38px;height:38px;border-radius:50%;background:var(--primary);display:flex;align-items:center;justify-content:center;font-weight:700;font-size:14px;cursor:pointer;border:none;color:white}
.greeting{font-size:13px;color:rgba(255,255,255,0.6);margin-bottom:4px}
.greeting strong{color:white}
.search-bar{display:flex;gap:8px;margin:12px 0 4px}
.search-input{flex:1;padding:12px 16px;border-radius:var(--radius-sm);border:none;background:rgba(255,255,255,0.1);color:white;font-size:14px;font-family:'DM Sans',sans-serif;outline:none}
.search-input::placeholder{color:rgba(255,255,255,0.4)}
.search-btn{padding:12px 16px;background:var(--primary);border:none;border-radius:var(--radius-sm);color:white;cursor:pointer;font-size:16px}
.content{flex:1;overflow-y:auto;padding-bottom:90px}
.section{padding:20px 20px 0}
.section-header{display:flex;justify-content:space-between;align-items:center;margin-bottom:14px}
.section-title{font-size:18px;font-weight:700}
.see-all{font-size:13px;color:var(--primary);font-weight:600;cursor:pointer;background:none;border:none}
.service-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}
.service-item{display:flex;flex-direction:column;align-items:center;gap:6px;cursor:pointer;padding:10px 4px;border-radius:var(--radius-sm);transition:all 0.2s;border:2px solid transparent}
.service-item:hover,.service-item.active{background:#FFF5F2;border-color:var(--primary)}
.service-icon{width:52px;height:52px;border-radius:14px;display:flex;align-items:center;justify-content:center;font-size:24px}
.service-name{font-size:11px;font-weight:600;text-align:center;color:var(--text)}
.tech-card{background:var(--surface);border:1px solid var(--border);border-radius:var(--radius);padding:16px;margin-bottom:12px;cursor:pointer;transition:all 0.2s;box-shadow:var(--shadow)}
.tech-card:hover{transform:translateY(-2px);box-shadow:var(--shadow-lg)}
.tech-card-top{display:flex;gap:12px;align-items:flex-start}
.tech-avatar{width:56px;height:56px;border-radius:14px;background:linear-gradient(135deg,var(--primary),var(--primary-light));display:flex;align-items:center;justify-content:center;font-size:18px;font-weight:700;color:white;flex-shrink:0;position:relative}
.verified-badge{position:absolute;bottom:-4px;right:-4px;background:var(--success);color:white;border-radius:50%;width:18px;height:18px;display:flex;align-items:center;justify-content:center;font-size:10px;border:2px solid white}
.tech-info{flex:1}
.tech-name{font-size:16px;font-weight:700;margin-bottom:3px}
.tech-meta{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.rating{display:flex;align-items:center;gap:3px;font-size:13px;font-weight:600;color:var(--warning)}
.rating-count{color:var(--muted);font-weight:400}
.tech-services{display:flex;gap:4px;margin-top:8px;flex-wrap:wrap}
.tag{padding:3px 8px;border-radius:20px;font-size:11px;font-weight:600;background:#FFF5F2;color:var(--primary)}
.tag.area{background:#EFF6FF;color:#2563EB}
.tech-footer{display:flex;justify-content:space-between;align-items:center;margin-top:12px;padding-top:12px;border-top:1px solid var(--border)}
.price{font-size:15px;font-weight:700;color:var(--primary)}
.price span{font-size:11px;color:var(--muted);font-weight:400}
.book-btn{padding:8px 18px;background:var(--primary);color:white;border:none;border-radius:20px;font-size:13px;font-weight:600;cursor:pointer;font-family:'DM Sans',sans-serif;transition:all 0.2s}
.book-btn:hover{background:var(--primary-dark)}
.overlay{position:fixed;inset:0;background:rgba(0,0,0,0.5);z-index:200;display:flex;align-items:flex-end;justify-content:center;animation:fadeIn 0.2s}
.sheet{background:var(--surface);border-radius:24px 24px 0 0;width:100%;max-width:430px;max-height:92vh;overflow-y:auto;padding:20px 20px 40px;animation:slideUp 0.3s cubic-bezier(.32,.72,0,1)}
.sheet-handle{width:40px;height:4px;background:var(--border);border-radius:2px;margin:0 auto 20px}
@keyframes fadeIn{from{opacity:0}to{opacity:1}}
@keyframes slideUp{from{transform:translateY(100%)}to{transform:translateY(0)}}
@keyframes slideDown{from{transform:translateY(-20px);opacity:0}to{transform:translateY(0);opacity:1}}
.form-group{margin-bottom:16px}
.form-label{font-size:13px;font-weight:600;color:var(--muted);margin-bottom:6px;display:block;text-transform:uppercase;letter-spacing:0.5px}
.form-input{width:100%;padding:12px 14px;border:1.5px solid var(--border);border-radius:var(--radius-sm);font-size:15px;font-family:'DM Sans',sans-serif;outline:none;transition:border-color 0.2s;background:var(--bg)}
.form-input:focus{border-color:var(--primary);background:white}
.form-select{appearance:none;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%237C7C8A' d='M6 8L1 3h10z'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 14px center}
.btn-primary{width:100%;padding:15px;background:var(--primary);color:white;border:none;border-radius:var(--radius-sm);font-size:16px;font-weight:700;cursor:pointer;font-family:'DM Sans',sans-serif;transition:all 0.2s}
.btn-primary:hover{background:var(--primary-dark)}
.btn-outline{width:100%;padding:13px;background:transparent;color:var(--primary);border:2px solid var(--primary);border-radius:var(--radius-sm);font-size:15px;font-weight:600;cursor:pointer;font-family:'DM Sans',sans-serif;margin-top:10px;transition:all 0.2s}
.date-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:16px}
.date-btn{padding:10px 4px;border:1.5px solid var(--border);border-radius:var(--radius-sm);text-align:center;cursor:pointer;background:var(--bg);transition:all 0.2s}
.date-btn.selected{background:var(--primary);border-color:var(--primary);color:white}
.date-btn .day{font-size:11px;color:var(--muted)}
.date-btn.selected .day{color:rgba(255,255,255,0.8)}
.date-btn .num{font-size:17px;font-weight:700;margin:2px 0}
.time-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.time-btn{padding:10px;border:1.5px solid var(--border);border-radius:var(--radius-sm);text-align:center;cursor:pointer;background:var(--bg);font-size:13px;font-weight:600;transition:all 0.2s}
.time-btn.selected{background:var(--primary);border-color:var(--primary);color:white}
.payment-methods{display:flex;flex-direction:column;gap:10px;margin-bottom:20px}
.payment-option{display:flex;align-items:center;gap:14px;padding:14px;border:2px solid var(--border);border-radius:var(--radius-sm);cursor:pointer;transition:all 0.2s}
.payment-option.selected{border-color:var(--primary);background:#FFF5F2}
.payment-logo{font-size:28px}
.payment-name{font-weight:600;font-size:15px}
.payment-desc{font-size:12px;color:var(--muted)}
.payment-radio{width:20px;height:20px;border-radius:50%;border:2px solid var(--border);margin-left:auto;display:flex;align-items:center;justify-content:center;transition:all 0.2s;flex-shrink:0}
.payment-option.selected .payment-radio{border-color:var(--primary);background:var(--primary)}
.payment-option.selected .payment-radio::after{content:'';width:8px;height:8px;background:white;border-radius:50%;display:block}
.booking-card{background:var(--surface);border:1px solid var(--border);border-radius:var(--radius);padding:16px;margin-bottom:12px;box-shadow:var(--shadow)}
.booking-header{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:10px}
.booking-id{font-size:12px;color:var(--muted);font-weight:600}
.status-badge{padding:4px 10px;border-radius:20px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.5px;white-space:nowrap}
.status-pending{background:#FEF3C7;color:#92400E}
.status-in_progress{background:#DBEAFE;color:#1D4ED8}
.status-completed{background:#D1FAE5;color:#065F46}
.status-disputed{background:#FEE2E2;color:#991B1B}
.status-cancelled{background:#F3F4F6;color:#374151}
.stars{display:flex;gap:4px}
.star{font-size:24px;cursor:pointer;transition:transform 0.1s}
.star:hover{transform:scale(1.2)}
.auth-header{background:linear-gradient(135deg,var(--secondary) 0%,#16213E 100%);padding:60px 30px 40px;color:white;text-align:center}
.auth-logo{font-family:'Syne',sans-serif;font-size:36px;font-weight:800;margin-bottom:8px}
.auth-logo span{color:var(--primary)}
.auth-tagline{color:rgba(255,255,255,0.6);font-size:15px}
.auth-body{padding:30px 24px}
.role-tabs{display:flex;background:var(--bg);border-radius:var(--radius-sm);padding:4px;margin-bottom:24px}
.role-tab{flex:1;padding:10px;text-align:center;border-radius:8px;cursor:pointer;font-weight:600;font-size:14px;color:var(--muted);transition:all 0.2s}
.role-tab.active{background:var(--primary);color:white}
.divider{display:flex;align-items:center;gap:12px;margin:20px 0;color:var(--muted);font-size:13px}
.divider::before,.divider::after{content:'';flex:1;height:1px;background:var(--border)}
.admin-stat{background:var(--surface);border:1px solid var(--border);border-radius:var(--radius);padding:18px}
.stat-value{font-size:28px;font-weight:800;font-family:'Syne',sans-serif;color:var(--primary)}
.stat-label{font-size:12px;color:var(--muted);margin-top:2px;font-weight:600;text-transform:uppercase;letter-spacing:0.5px}
.admin-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;padding:20px}
.notification{background:var(--secondary);color:white;padding:12px 16px;margin:12px 20px;border-radius:var(--radius-sm);display:flex;gap:12px;align-items:flex-start;animation:slideDown 0.3s}
.notif-icon{font-size:20px}
.notif-text{font-size:13px}
.notif-title{font-weight:700;margin-bottom:2px}
.profile-hero{background:linear-gradient(135deg,var(--secondary),#16213E);padding:52px 20px 30px;color:white;text-align:center}
.profile-avatar{width:80px;height:80px;border-radius:50%;background:var(--primary);display:flex;align-items:center;justify-content:center;font-size:28px;font-weight:800;margin:0 auto 12px;border:4px solid white}
.profile-name{font-size:22px;font-weight:800;font-family:'Syne',sans-serif}
.profile-role{color:rgba(255,255,255,0.6);margin-top:4px}
.menu-item{display:flex;align-items:center;gap:14px;padding:16px 20px;border-bottom:1px solid var(--border);cursor:pointer;transition:background 0.15s}
.menu-item:hover{background:var(--bg)}
.menu-icon{font-size:20px;width:32px}
.menu-label{font-size:15px;font-weight:500;flex:1}
.menu-arrow{color:var(--muted)}
.tech-profile-hero{text-align:center;padding:10px 0 20px}
.tech-profile-avatar{width:80px;height:80px;border-radius:20px;background:linear-gradient(135deg,var(--primary),var(--primary-light));display:flex;align-items:center;justify-content:center;font-size:26px;font-weight:800;color:white;margin:0 auto 12px;position:relative}
.tech-stat-row{display:grid;grid-template-columns:repeat(3,1fr);gap:1px;background:var(--border);border-radius:var(--radius-sm);overflow:hidden;margin:16px 0}
.tech-stat{background:var(--bg);padding:14px;text-align:center}
.tech-stat-val{font-size:18px;font-weight:800;font-family:'Syne',sans-serif;color:var(--primary)}
.tech-stat-lbl{font-size:11px;color:var(--muted);margin-top:2px}
.steps{display:flex;justify-content:space-between;margin-bottom:24px;position:relative}
.steps::before{content:'';position:absolute;top:14px;left:14%;right:14%;height:2px;background:var(--border);z-index:0}
.step{display:flex;flex-direction:column;align-items:center;gap:6px;z-index:1}
.step-circle{width:28px;height:28px;border-radius:50%;border:2px solid var(--border);background:white;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;color:var(--muted);transition:all 0.3s}
.step.active .step-circle{border-color:var(--primary);background:var(--primary);color:white}
.step.done .step-circle{border-color:var(--success);background:var(--success);color:white}
.step-label{font-size:10px;font-weight:600;color:var(--muted)}
.step.active .step-label{color:var(--primary)}
.alert{padding:14px 16px;border-radius:var(--radius-sm);margin-bottom:16px;font-size:14px}
.alert-success{background:#D1FAE5;color:#065F46}
.alert-warning{background:#FEF3C7;color:#92400E}
.empty-state{text-align:center;padding:60px 20px;color:var(--muted)}
.empty-icon{font-size:48px;margin-bottom:12px}
.empty-title{font-size:18px;font-weight:700;color:var(--text);margin-bottom:6px}
.summary-box{background:var(--bg);border-radius:var(--radius-sm);padding:16px;margin-bottom:20px}
.summary-row{display:flex;justify-content:space-between;padding:6px 0;font-size:14px}
.summary-row.total{font-weight:700;font-size:16px;border-top:1px solid var(--border);margin-top:4px;padding-top:10px}
.chip{display:inline-flex;align-items:center;padding:6px 12px;border-radius:20px;font-size:12px;font-weight:600;margin:3px;cursor:pointer;border:1.5px solid var(--border);background:var(--bg);transition:all 0.2s}
.chip.selected{border-color:var(--primary);background:#FFF5F2;color:var(--primary)}
`;

const StarRating = ({ value, onChange, size = 24 }) => (
  <div className="stars">
    {[1,2,3,4,5].map(s => (
      <span key={s} className="star" style={{ fontSize: size, opacity: s <= value ? 1 : 0.25 }} onClick={() => onChange && onChange(s)}>⭐</span>
    ))}
  </div>
);

const StatusBadge = ({ status }) => (
  <span className={`status-badge status-${status}`}>{status.replace("_", " ")}</span>
);

function BookingSheet({ tech, onClose, onBooked }) {
  const [step, setStep] = useState(0);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [payMethod, setPayMethod] = useState("qris");
  const [qty, setQty] = useState(1);
  const steps = ["Details", "Schedule", "Payment", "Confirm"];
  const subtotal = tech.price * qty;
  const tax = Math.round(subtotal * 0.11);
  const total = subtotal + tax;
  const canNext = () => {
    if (step === 0) return address.trim().length > 3;
    if (step === 1) return selectedDate !== null && selectedTime !== null;
    return true;
  };
  return (
    <div className="overlay" onClick={onClose}>
      <div className="sheet" onClick={e => e.stopPropagation()}>
        <div className="sheet-handle" />
        <h3 style={{ fontFamily: "Syne", fontSize: 20, marginBottom: 20 }}>Book {tech.name}</h3>
        <div className="steps">
          {steps.map((s, i) => (
            <div key={s} className={"step" + (i === step ? " active" : i < step ? " done" : "")}>
              <div className="step-circle">{i < step ? "✓" : i + 1}</div>
              <div className="step-label">{s}</div>
            </div>
          ))}
        </div>
        {step === 0 && (
          <>
            <div className="tech-stat-row">
              <div className="tech-stat"><div className="tech-stat-val">{formatCurrency(tech.price)}</div><div className="tech-stat-lbl">per hour</div></div>
              <div className="tech-stat"><div className="tech-stat-val">{tech.rating}⭐</div><div className="tech-stat-lbl">rating</div></div>
              <div className="tech-stat"><div className="tech-stat-val">{tech.responseTime}</div><div className="tech-stat-lbl">response</div></div>
            </div>
            <div className="form-group">
              <label className="form-label">Service Address</label>
              <input className="form-input" placeholder="Enter your full address" value={address} onChange={e => setAddress(e.target.value)} />
            </div>
            <div className="form-group">
              <label className="form-label">Hours Needed</label>
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <button onClick={() => setQty(Math.max(1, qty - 1))} style={{ width: 36, height: 36, borderRadius: "50%", border: "2px solid var(--border)", background: "white", fontSize: 20, cursor: "pointer" }}>−</button>
                <span style={{ fontSize: 20, fontWeight: 700, minWidth: 30, textAlign: "center" }}>{qty}</span>
                <button onClick={() => setQty(qty + 1)} style={{ width: 36, height: 36, borderRadius: "50%", background: "var(--primary)", border: "none", color: "white", fontSize: 20, cursor: "pointer" }}>+</button>
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Notes for Technician</label>
              <textarea className="form-input" rows={3} placeholder="Describe the problem..." value={notes} onChange={e => setNotes(e.target.value)} style={{ resize: "none" }} />
            </div>
          </>
        )}
        {step === 1 && (
          <>
            <label className="form-label">Select Date</label>
            <div className="date-grid">
              {DATES.map((d, i) => (
                <div key={i} className={"date-btn" + (selectedDate === i ? " selected" : "")} onClick={() => setSelectedDate(i)}>
                  <div className="day">{d.day}</div>
                  <div className="num">{d.num}</div>
                </div>
              ))}
            </div>
            <label className="form-label" style={{ marginTop: 8, display: "block", marginBottom: 10 }}>Select Time</label>
            <div className="time-grid">
              {TIMES.map(t => (
                <div key={t} className={"time-btn" + (selectedTime === t ? " selected" : "")} onClick={() => setSelectedTime(t)}>{t}</div>
              ))}
            </div>
          </>
        )}
        {step === 2 && (
          <div className="payment-methods">
            {[
              { id: "qris", logo: "🔲", name: "QRIS", desc: "Scan QR — all banks supported" },
              { id: "xendit", logo: "💳", name: "Xendit / Virtual Account", desc: "Bank transfer via VA" },
              { id: "ovo", logo: "💜", name: "OVO", desc: "Pay from OVO balance" },
              { id: "gopay", logo: "🟢", name: "GoPay", desc: "Pay from GoPay balance" },
            ].map(m => (
              <div key={m.id} className={"payment-option" + (payMethod === m.id ? " selected" : "")} onClick={() => setPayMethod(m.id)}>
                <div className="payment-logo">{m.logo}</div>
                <div><div className="payment-name">{m.name}</div><div className="payment-desc">{m.desc}</div></div>
                <div className="payment-radio" />
              </div>
            ))}
          </div>
        )}
        {step === 3 && (
          <>
            <div className="alert alert-success">🎉 Review your booking before confirming</div>
            <div className="summary-box">
              <div className="summary-row"><span>Technician</span><span style={{ fontWeight: 600 }}>{tech.name}</span></div>
              <div className="summary-row"><span>Date & Time</span><span>{selectedDate !== null ? DATES[selectedDate].day + " " + DATES[selectedDate].num + "/" + DATES[selectedDate].month : "—"} at {selectedTime}</span></div>
              <div className="summary-row"><span>Duration</span><span>{qty} hour(s)</span></div>
              <div className="summary-row"><span>Address</span><span style={{ maxWidth: "55%", textAlign: "right", fontSize: 12 }}>{address}</span></div>
              <div className="summary-row"><span>Subtotal</span><span>{formatCurrency(subtotal)}</span></div>
              <div className="summary-row"><span>PPN 11%</span><span>{formatCurrency(tax)}</span></div>
              <div className="summary-row total"><span>Total</span><span style={{ color: "var(--primary)" }}>{formatCurrency(total)}</span></div>
            </div>
            <div className="summary-box">
              <div className="summary-row"><span>Payment via</span><span style={{ fontWeight: 600, textTransform: "uppercase" }}>{payMethod}</span></div>
            </div>
          </>
        )}
        <div style={{ marginTop: 24, display: "flex", gap: 10 }}>
          {step > 0 && <button className="btn-outline" style={{ width: "auto", padding: "13px 24px", marginTop: 0 }} onClick={() => setStep(step - 1)}>← Back</button>}
          <button className="btn-primary" disabled={!canNext()} style={{ opacity: canNext() ? 1 : 0.4 }}
            onClick={() => { if (step < 3) setStep(step + 1); else onBooked({ tech, address, date: selectedDate, time: selectedTime, qty, total, payMethod }); }}>
            {step === 3 ? "✅ Confirm & Pay" : "Next →"}
          </button>
        </div>
      </div>
    </div>
  );
}

function TechProfileSheet({ tech, onClose, onBook }) {
  const [tab, setTab] = useState("about");
  const reviews = [
    { name: "Rina H.", rating: 5, text: "Excellent work! Arrived on time and fixed everything quickly.", date: "2 days ago" },
    { name: "Marco L.", rating: 5, text: "Very professional. Will definitely hire again.", date: "1 week ago" },
    { name: "Hendra W.", rating: 4, text: "Good job overall, just a bit late.", date: "2 weeks ago" },
  ];
  return (
    <div className="overlay" onClick={onClose}>
      <div className="sheet" onClick={e => e.stopPropagation()}>
        <div className="sheet-handle" />
        <div className="tech-profile-hero">
          <div className="tech-profile-avatar">{tech.avatar}{tech.verified && <div className="verified-badge">✓</div>}</div>
          <div style={{ fontSize: 20, fontWeight: 800, fontFamily: "Syne" }}>{tech.name}</div>
          {tech.verified && <span style={{ fontSize: 12, color: "var(--success)", fontWeight: 700 }}>✓ Verified Professional</span>}
          <div className="tech-stat-row" style={{ marginTop: 16 }}>
            <div className="tech-stat"><div className="tech-stat-val">{tech.rating}</div><div className="tech-stat-lbl">Rating</div></div>
            <div className="tech-stat"><div className="tech-stat-val">{tech.jobs}</div><div className="tech-stat-lbl">Jobs Done</div></div>
            <div className="tech-stat"><div className="tech-stat-val">{tech.responseTime}</div><div className="tech-stat-lbl">Response</div></div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
          {["about", "services", "reviews"].map(t => (
            <button key={t} onClick={() => setTab(t)} style={{ flex: 1, padding: "10px", borderRadius: 8, border: "none", cursor: "pointer", fontFamily: "DM Sans", fontWeight: 700, fontSize: 13, background: tab === t ? "var(--primary)" : "var(--bg)", color: tab === t ? "white" : "var(--muted)", transition: "all 0.2s", textTransform: "capitalize" }}>{t}</button>
          ))}
        </div>
        {tab === "about" && (
          <>
            <div style={{ background: "var(--bg)", borderRadius: 12, padding: 14, marginBottom: 16 }}>
              <p style={{ fontSize: 14, lineHeight: 1.6, color: "var(--muted)" }}>{tech.bio}</p>
            </div>
            <div style={{ marginBottom: 16 }}>
              <div className="form-label">Areas Covered</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {tech.areas.map(a => <span key={a} className="tag area">{a}</span>)}
              </div>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 0", borderTop: "1px solid var(--border)" }}>
              <div><div style={{ fontSize: 22, fontWeight: 800, fontFamily: "Syne", color: "var(--primary)" }}>{formatCurrency(tech.price)}</div><div style={{ fontSize: 12, color: "var(--muted)" }}>per hour</div></div>
              <button className="book-btn" style={{ padding: "12px 28px", fontSize: 15 }} onClick={onBook}>Book Now</button>
            </div>
          </>
        )}
        {tab === "services" && tech.services.map(sid => {
          const svc = SERVICES.find(s => s.id === sid);
          return svc ? (
            <div key={sid} style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 0", borderBottom: "1px solid var(--border)" }}>
              <div style={{ width: 44, height: 44, borderRadius: 12, background: svc.color + "22", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>{svc.icon}</div>
              <div style={{ flex: 1 }}><div style={{ fontWeight: 700 }}>{svc.name}</div><div style={{ fontSize: 12, color: "var(--muted)" }}>From {formatCurrency(tech.price)}/hr</div></div>
              <button className="book-btn" onClick={onBook}>Book</button>
            </div>
          ) : null;
        })}
        {tab === "reviews" && reviews.map((r, i) => (
          <div key={i} style={{ padding: "14px 0", borderBottom: "1px solid var(--border)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
              <span style={{ fontWeight: 700 }}>{r.name}</span><span style={{ fontSize: 12, color: "var(--muted)" }}>{r.date}</span>
            </div>
            <StarRating value={r.rating} size={16} />
            <p style={{ fontSize: 13, color: "var(--muted)", marginTop: 6, lineHeight: 1.5 }}>{r.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function HomeScreen({ user, onViewTech, onBook }) {
  const [search, setSearch] = useState("");
  const [activeService, setActiveService] = useState(null);
  const [showNotif, setShowNotif] = useState(true);
  useEffect(() => { const t = setTimeout(() => setShowNotif(false), 4000); return () => clearTimeout(t); }, []);
  const filtered = TECHNICIANS.filter(t => {
    const matchSearch = !search || t.name.toLowerCase().includes(search.toLowerCase());
    const matchService = !activeService || t.services.includes(activeService);
    return matchSearch && matchService;
  });
  return (
    <>
      <div className="header">
        <div className="header-top">
          <div className="logo">Fix<span>First</span></div>
          <button className="avatar-btn">{user.name.charAt(0)}</button>
        </div>
        <div className="greeting">Hello, <strong>{user.name.split(" ")[0]}</strong> 👋</div>
        <div style={{ fontSize: 13, color: "rgba(255,255,255,0.5)" }}>What do you need fixed today?</div>
        <div className="search-bar">
          <input className="search-input" placeholder="Search services or technicians..." value={search} onChange={e => setSearch(e.target.value)} />
          <button className="search-btn">🔍</button>
        </div>
      </div>
      <div className="content">
        {showNotif && (
          <div className="notification"><div className="notif-icon">🔔</div><div className="notif-text"><div className="notif-title">Welcome back! 👋</div><div>2 technicians near you are available now.</div></div></div>
        )}
        <div className="section">
          <div className="section-header">
            <div className="section-title">Services</div>
            {activeService && <button className="see-all" onClick={() => setActiveService(null)}>Clear</button>}
          </div>
          <div className="service-grid">
            {SERVICES.map(s => (
              <div key={s.id} className={"service-item" + (activeService === s.id ? " active" : "")} onClick={() => setActiveService(activeService === s.id ? null : s.id)}>
                <div className="service-icon" style={{ background: s.color + "22" }}>{s.icon}</div>
                <div className="service-name">{s.name}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="section" style={{ paddingTop: 20 }}>
          <div className="section-header">
            <div className="section-title">{activeService ? SERVICES.find(s => s.id === activeService)?.name + " Experts" : "Top Technicians"} <span style={{ fontSize: 13, fontWeight: 400, color: "var(--muted)" }}>({filtered.length})</span></div>
          </div>
          {filtered.length === 0 ? (
            <div className="empty-state"><div className="empty-icon">🔍</div><div className="empty-title">No results found</div><div>Try a different search or filter</div></div>
          ) : filtered.map(tech => (
            <div key={tech.id} className="tech-card" onClick={() => onViewTech(tech)}>
              <div className="tech-card-top">
                <div className="tech-avatar">{tech.avatar}{tech.verified && <div className="verified-badge">✓</div>}</div>
                <div className="tech-info">
                  <div className="tech-name">{tech.name}</div>
                  <div className="tech-meta"><div className="rating">⭐ {tech.rating} <span className="rating-count">({tech.reviews})</span></div><span style={{ color: "var(--muted)", fontSize: 12 }}>· {tech.responseTime}</span></div>
                  <div className="tech-services">{tech.services.map(sid => <span key={sid} className="tag">{SERVICES.find(s => s.id === sid)?.name}</span>)}{tech.areas.slice(0,1).map(a => <span key={a} className="tag area">{a}</span>)}</div>
                </div>
              </div>
              <div className="tech-footer">
                <div className="price">{formatCurrency(tech.price)} <span>/ hour</span></div>
                <button className="book-btn" onClick={e => { e.stopPropagation(); onBook(tech); }}>Book Now</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

function BookingsScreen({ bookings, role, onRate, onDispute }) {
  const [filter, setFilter] = useState("all");
  const statuses = ["all", "pending", "in_progress", "completed", "disputed"];
  const filtered = filter === "all" ? bookings : bookings.filter(b => b.status === filter);
  return (
    <>
      <div className="header" style={{ paddingBottom: 20 }}>
        <div style={{ fontFamily: "Syne", fontSize: 22, fontWeight: 800, color: "white" }}>{role === "admin" ? "All Bookings" : "My Bookings"}</div>
        <div style={{ display: "flex", gap: 6, marginTop: 14, overflowX: "auto", paddingBottom: 4 }}>
          {statuses.map(s => (
            <button key={s} onClick={() => setFilter(s)} style={{ padding: "7px 14px", borderRadius: 20, border: "none", background: filter === s ? "var(--primary)" : "rgba(255,255,255,0.15)", color: filter === s ? "white" : "rgba(255,255,255,0.7)", fontFamily: "DM Sans", fontWeight: 600, fontSize: 12, cursor: "pointer", whiteSpace: "nowrap", textTransform: "capitalize" }}>{s.replace("_", " ")}</button>
          ))}
        </div>
      </div>
      <div className="content">
        {filtered.length === 0 ? (
          <div className="empty-state" style={{ marginTop: 40 }}><div className="empty-icon">📋</div><div className="empty-title">No bookings</div><div>Bookings will appear here</div></div>
        ) : (
          <div style={{ padding: "16px 20px 0" }}>
            {filtered.map(b => (
              <div key={b.id} className="booking-card">
                <div className="booking-header">
                  <div><div style={{ fontWeight: 700, fontSize: 15 }}>{b.service}</div><div className="booking-id">#{b.id} · {b.date}</div></div>
                  <StatusBadge status={b.status} />
                </div>
                <div style={{ fontSize: 13, color: "var(--muted)", marginBottom: 10 }}>
                  {role !== "customer" && <div>👤 Customer: <strong>{b.customer}</strong></div>}
                  <div>🔧 Tech: <strong>{b.tech}</strong></div>
                  <div style={{ marginTop: 4, fontWeight: 700, color: "var(--primary)", fontSize: 15 }}>{formatCurrency(b.amount)}</div>
                </div>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {b.status === "completed" && !b.rating && <button className="book-btn" style={{ background: "var(--success)" }} onClick={() => onRate(b)}>⭐ Rate</button>}
                  {b.status === "completed" && b.rating && <div style={{ fontSize: 13, color: "var(--muted)" }}>Rated: {"⭐".repeat(b.rating)}</div>}
                  {b.status === "in_progress" && <button className="book-btn" style={{ background: "var(--warning)", color: "#333" }}>📍 Track</button>}
                  {(b.status === "completed" || b.status === "in_progress") && <button className="book-btn" style={{ background: "var(--danger)" }} onClick={() => onDispute(b)}>⚠️ Dispute</button>}
                  {role === "admin" && b.status === "pending" && <button className="book-btn" style={{ background: "var(--success)" }}>✓ Approve</button>}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

function RatingSheet({ booking, onClose, onSubmit }) {
  const [techRating, setTechRating] = useState(0);
  const [review, setReview] = useState("");
  return (
    <div className="overlay" onClick={onClose}>
      <div className="sheet" onClick={e => e.stopPropagation()}>
        <div className="sheet-handle" />
        <h3 style={{ fontFamily: "Syne", fontSize: 20, marginBottom: 6 }}>Rate & Review</h3>
        <p style={{ fontSize: 13, color: "var(--muted)", marginBottom: 20 }}>Booking #{booking.id} · {booking.service}</p>
        <div className="form-group">
          <label className="form-label">Rate {booking.tech}</label>
          <StarRating value={techRating} onChange={setTechRating} />
        </div>
        <div className="form-group">
          <label className="form-label">Write a review</label>
          <textarea className="form-input" rows={4} placeholder="Share your experience..." value={review} onChange={e => setReview(e.target.value)} style={{ resize: "none" }} />
        </div>
        <button className="btn-primary" disabled={techRating === 0} style={{ opacity: techRating > 0 ? 1 : 0.4 }} onClick={() => onSubmit({ ...booking, rating: techRating, review })}>Submit Review</button>
      </div>
    </div>
  );
}

function TechPostScreen({ user }) {
  const [services, setServices] = useState([]);
  const [form, setForm] = useState({ type: "", price: "", areas: [] });
  const [posted, setPosted] = useState(false);
  const toggleArea = (a) => setForm(s => ({ ...s, areas: s.areas.includes(a) ? s.areas.filter(x => x !== a) : [...s.areas, a] }));
  const addService = () => {
    if (!form.type || !form.price) return;
    setServices(s => [...s, { ...form, id: Date.now() }]);
    setForm({ type: "", price: "", areas: [] });
    setPosted(true); setTimeout(() => setPosted(false), 3000);
  };
  return (
    <>
      <div className="header" style={{ paddingBottom: 20 }}>
        <div style={{ fontFamily: "Syne", fontSize: 22, fontWeight: 800, color: "white" }}>Post a Service</div>
        <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 13, marginTop: 4 }}>Let customers find you</div>
      </div>
      <div className="content"><div className="section">
        {posted && <div className="alert alert-success">✅ Service posted! Pending admin approval.</div>}
        <div style={{ fontWeight: 700, marginBottom: 12, fontFamily: "Syne" }}>Add New Service</div>
        <div className="form-group">
          <label className="form-label">Service Type</label>
          <select className="form-input form-select" value={form.type} onChange={e => setForm(s => ({ ...s, type: e.target.value }))}>
            <option value="">Select a service...</option>
            {SERVICES.map(s => <option key={s.id} value={s.name}>{s.icon} {s.name}</option>)}
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Price per Hour (Rp)</label>
          <input className="form-input" type="number" placeholder="e.g. 150000" value={form.price} onChange={e => setForm(s => ({ ...s, price: e.target.value }))} />
        </div>
        <div className="form-group">
          <label className="form-label">Areas Covered</label>
          <div style={{ display: "flex", flexWrap: "wrap" }}>
            {AREA_OPTIONS.map(a => <span key={a} className={"chip" + (form.areas.includes(a) ? " selected" : "")} onClick={() => toggleArea(a)}>{a}</span>)}
          </div>
        </div>
        <button className="btn-primary" onClick={addService}>+ Post Service</button>
        {services.length > 0 && (
          <div style={{ marginTop: 28 }}>
            <div style={{ fontWeight: 700, fontFamily: "Syne", marginBottom: 12 }}>Your Posted Services</div>
            {services.map(s => (
              <div key={s.id} className="booking-card">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div><div style={{ fontWeight: 700 }}>{s.type}</div><div style={{ fontSize: 14, color: "var(--primary)", fontWeight: 600 }}>{formatCurrency(Number(s.price))}/hr</div><div style={{ fontSize: 12, color: "var(--muted)", marginTop: 4 }}>{s.areas.join(", ") || "No areas set"}</div></div>
                  <StatusBadge status="pending" />
                </div>
              </div>
            ))}
          </div>
        )}
      </div></div>
    </>
  );
}

function AdminScreen({ bookings, onUpdateBooking }) {
  const [tab, setTab] = useState("overview");
  const stats = {
    total: bookings.length,
    pending: bookings.filter(b => b.status === "pending").length,
    active: bookings.filter(b => b.status === "in_progress").length,
    disputed: bookings.filter(b => b.status === "disputed").length,
    revenue: bookings.filter(b => b.status === "completed").reduce((a, b) => a + b.amount, 0),
  };
  return (
    <>
      <div className="header" style={{ paddingBottom: 20 }}>
        <div style={{ fontFamily: "Syne", fontSize: 22, fontWeight: 800, color: "white" }}>Admin Dashboard</div>
        <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
          {["overview", "bookings", "users", "disputes"].map(t => (
            <button key={t} onClick={() => setTab(t)} style={{ padding: "7px 14px", borderRadius: 20, border: "none", background: tab === t ? "var(--primary)" : "rgba(255,255,255,0.15)", color: tab === t ? "white" : "rgba(255,255,255,0.7)", fontFamily: "DM Sans", fontWeight: 600, fontSize: 12, cursor: "pointer", textTransform: "capitalize" }}>{t}</button>
          ))}
        </div>
      </div>
      <div className="content">
        {tab === "overview" && (
          <>
            <div className="admin-grid">
              {[{val:stats.total,label:"Total Bookings",icon:"📋"},{val:stats.pending,label:"Pending Approval",icon:"⏳"},{val:stats.active,label:"In Progress",icon:"🔧"},{val:stats.disputed,label:"Disputes",icon:"⚠️"}].map((s,i) => (
                <div key={i} className="admin-stat"><div style={{ fontSize: 22 }}>{s.icon}</div><div className="stat-value">{s.val}</div><div className="stat-label">{s.label}</div></div>
              ))}
            </div>
            <div style={{ padding: "0 20px 20px" }}>
              <div className="admin-stat" style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div style={{ fontSize: 28 }}>💰</div>
                <div><div className="stat-value">{formatCurrency(stats.revenue)}</div><div className="stat-label">Revenue (Completed)</div></div>
              </div>
            </div>
            {bookings.filter(b => b.status === "disputed").length > 0 && (
              <div style={{ padding: "0 20px" }}>
                <div style={{ fontWeight: 700, fontFamily: "Syne", marginBottom: 12 }}>⚠️ Disputes Needing Attention</div>
                {bookings.filter(b => b.status === "disputed").map(b => (
                  <div key={b.id} className="booking-card">
                    <div className="booking-header"><div><div style={{ fontWeight: 700 }}>{b.service}</div><div className="booking-id">#{b.id}</div></div><StatusBadge status={b.status} /></div>
                    <div style={{ fontSize: 13, color: "var(--muted)", marginBottom: 10 }}><div>Customer: <strong>{b.customer}</strong></div><div>Tech: <strong>{b.tech}</strong></div><div style={{ fontWeight: 700, color: "var(--primary)" }}>{formatCurrency(b.amount)}</div></div>
                    <div style={{ display: "flex", gap: 8 }}>
                      <button className="book-btn" style={{ background: "var(--success)" }} onClick={() => onUpdateBooking(b.id, "completed")}>✓ Resolve</button>
                      <button className="book-btn" style={{ background: "var(--danger)" }} onClick={() => onUpdateBooking(b.id, "cancelled")}>✕ Cancel</button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
        {tab === "bookings" && (
          <div style={{ padding: "16px 20px 0" }}>
            {bookings.map(b => (
              <div key={b.id} className="booking-card">
                <div className="booking-header"><div><div style={{ fontWeight: 700 }}>{b.service}</div><div className="booking-id">#{b.id} · {b.date}</div></div><StatusBadge status={b.status} /></div>
                <div style={{ fontSize: 13, color: "var(--muted)", marginBottom: 8 }}><div>👤 {b.customer} · 🔧 {b.tech}</div><div style={{ fontWeight: 700, color: "var(--primary)", marginTop: 2 }}>{formatCurrency(b.amount)}</div></div>
                {b.status === "pending" && <div style={{ display: "flex", gap: 8 }}><button className="book-btn" style={{ background: "var(--success)" }} onClick={() => onUpdateBooking(b.id, "in_progress")}>✓ Approve</button><button className="book-btn" style={{ background: "var(--danger)" }} onClick={() => onUpdateBooking(b.id, "cancelled")}>✕ Reject</button></div>}
              </div>
            ))}
          </div>
        )}
        {tab === "users" && (
          <div style={{ padding: "16px 20px 0" }}>
            <div style={{ fontWeight: 700, fontFamily: "Syne", marginBottom: 12 }}>Technicians ({TECHNICIANS.length})</div>
            {TECHNICIANS.map(t => (
              <div key={t.id} className="tech-card" style={{ cursor: "default" }}>
                <div className="tech-card-top">
                  <div className="tech-avatar">{t.avatar}{t.verified && <div className="verified-badge">✓</div>}</div>
                  <div className="tech-info">
                    <div className="tech-name">{t.name}</div>
                    <div className="tech-meta"><span className="rating">⭐ {t.rating}</span><span style={{ fontSize: 12, color: "var(--muted)" }}>· {t.jobs} jobs · {t.bank} {t.bankAcc}</span></div>
                    <div className="tech-services">{t.verified ? <span className="tag" style={{ background: "#D1FAE5", color: "#065F46" }}>✓ Verified</span> : <span className="tag" style={{ background: "#FEF3C7", color: "#92400E" }}>Pending Verify</span>}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
        {tab === "disputes" && (
          <div style={{ padding: "16px 20px 0" }}>
            {bookings.filter(b => b.status === "disputed").length === 0 ? (
              <div className="empty-state"><div className="empty-icon">✅</div><div className="empty-title">No active disputes</div></div>
            ) : bookings.filter(b => b.status === "disputed").map(b => (
              <div key={b.id} className="booking-card">
                <div className="booking-header"><div style={{ fontWeight: 700 }}>{b.service} — #{b.id}</div><StatusBadge status={b.status} /></div>
                <div style={{ fontSize: 13, color: "var(--muted)", marginBottom: 12 }}>Dispute: <strong>{b.customer}</strong> vs <strong>{b.tech}</strong><br /><strong style={{ color: "var(--primary)" }}>{formatCurrency(b.amount)}</strong></div>
                <textarea className="form-input" rows={2} placeholder="Resolution notes..." style={{ fontSize: 13, marginBottom: 10 }} />
                <div style={{ display: "flex", gap: 8 }}>
                  <button className="book-btn" style={{ background: "var(--success)" }} onClick={() => onUpdateBooking(b.id, "completed")}>Refund Customer</button>
                  <button className="book-btn" style={{ background: "var(--warning)", color: "#333" }} onClick={() => onUpdateBooking(b.id, "completed")}>Pay Technician</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

function ProfileScreen({ user, onLogout, onSwitchRole }) {
  const [showBank, setShowBank] = useState(false);
  const [bank, setBank] = useState({ name: "", acc: "", holder: "" });
  const menuItems = [
    { icon: "🏦", label: "Bank Account", action: () => setShowBank(true) },
    { icon: "🔔", label: "Notifications", action: () => {} },
    { icon: "🔐", label: "Security & Password", action: () => {} },
    { icon: "📞", label: "Help & Support", action: () => {} },
    { icon: "⭐", label: "Rate FixFirst", action: () => {} },
    { icon: "📜", label: "Terms & Privacy", action: () => {} },
  ];
  return (
    <>
      <div className="profile-hero">
        <div className="profile-avatar">{user.name.charAt(0)}</div>
        <div className="profile-name">{user.name}</div>
        <div className="profile-role">{user.role === "customer" ? "Customer" : user.role === "tech" ? "Service Technician" : "Administrator"}</div>
        <div style={{ display: "flex", gap: 20, justifyContent: "center", marginTop: 16 }}>
          {[["12", "Bookings"], ["4.8⭐", "Rating"], ["2", "Reviews"]].map(([v, l]) => (
            <div key={l} style={{ textAlign: "center" }}><div style={{ fontWeight: 800, fontSize: 18, fontFamily: "Syne" }}>{v}</div><div style={{ fontSize: 11, color: "rgba(255,255,255,0.5)", marginTop: 2 }}>{l}</div></div>
          ))}
        </div>
      </div>
      <div className="content">
        {showBank ? (
          <div style={{ padding: 20 }}>
            <div style={{ fontWeight: 700, fontFamily: "Syne", fontSize: 18, marginBottom: 16 }}>🏦 Bank Account</div>
            <div className="form-group"><label className="form-label">Bank Name</label><select className="form-input form-select" value={bank.name} onChange={e => setBank(b => ({ ...b, name: e.target.value }))}><option value="">Select bank...</option>{["BCA","BRI","BNI","Mandiri","CIMB Niaga","Danamon","Permata","BTN"].map(b => <option key={b}>{b}</option>)}</select></div>
            <div className="form-group"><label className="form-label">Account Number</label><input className="form-input" placeholder="Enter account number" value={bank.acc} onChange={e => setBank(b => ({ ...b, acc: e.target.value }))} /></div>
            <div className="form-group"><label className="form-label">Account Holder Name</label><input className="form-input" placeholder="Full name as in bank" value={bank.holder} onChange={e => setBank(b => ({ ...b, holder: e.target.value }))} /></div>
            <button className="btn-primary" onClick={() => setShowBank(false)}>Save Bank Account</button>
            <button className="btn-outline" onClick={() => setShowBank(false)}>Cancel</button>
          </div>
        ) : (
          <>
            <div style={{ padding: "8px 0" }}>
              {menuItems.map((m, i) => (
                <div key={i} className="menu-item" onClick={m.action}><div className="menu-icon">{m.icon}</div><div className="menu-label">{m.label}</div><div className="menu-arrow">›</div></div>
              ))}
            </div>
            <div style={{ padding: "12px 20px", borderTop: "6px solid var(--bg)" }}>
              <div className="form-label" style={{ marginBottom: 10 }}>Switch Role (Demo)</div>
              <div style={{ display: "flex", gap: 8 }}>
                {["customer", "tech", "admin"].map(r => (
                  <button key={r} onClick={() => onSwitchRole(r)} style={{ flex: 1, padding: "10px 6px", borderRadius: 10, border: "2px solid", borderColor: user.role === r ? "var(--primary)" : "var(--border)", background: user.role === r ? "#FFF5F2" : "white", color: user.role === r ? "var(--primary)" : "var(--muted)", fontFamily: "DM Sans", fontWeight: 700, fontSize: 12, cursor: "pointer", textTransform: "capitalize" }}>{r}</button>
                ))}
              </div>
            </div>
            <div style={{ padding: "8px 20px 16px" }}>
              <button className="btn-outline" style={{ color: "var(--danger)", borderColor: "var(--danger)" }} onClick={onLogout}>🚪 Log Out</button>
            </div>
          </>
        )}
      </div>
    </>
  );
}

function AuthScreen({ onLogin }) {
  const [mode, setMode] = useState("login");
  const [role, setRole] = useState("customer");
  const [form, setForm] = useState({ name: "", email: "", password: "", bank: "", acc: "" });
  const update = (k, v) => setForm(f => ({ ...f, [k]: v }));
  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)" }}>
      <div className="auth-header">
        <div style={{ fontSize: 60, marginBottom: 12 }}>🔧</div>
        <div className="auth-logo">Fix<span>First</span></div>
        <div className="auth-tagline">Home Services, Done Right</div>
      </div>
      <div className="auth-body">
        <div className="role-tabs">
          {["customer", "technician", "admin"].map(r => (
            <div key={r} className={"role-tab" + (role === r ? " active" : "")} onClick={() => setRole(r)} style={{ textTransform: "capitalize", fontSize: 12 }}>{r}</div>
          ))}
        </div>
        {mode === "signup" && <div className="form-group"><label className="form-label">Full Name</label><input className="form-input" placeholder="Your full name" value={form.name} onChange={e => update("name", e.target.value)} /></div>}
        <div className="form-group"><label className="form-label">Email</label><input className="form-input" type="email" placeholder="you@email.com" value={form.email} onChange={e => update("email", e.target.value)} /></div>
        <div className="form-group"><label className="form-label">Password</label><input className="form-input" type="password" placeholder="••••••••" value={form.password} onChange={e => update("password", e.target.value)} /></div>
        {mode === "signup" && role === "technician" && (
          <>
            <div className="form-group"><label className="form-label">Bank Name</label><select className="form-input form-select" value={form.bank} onChange={e => update("bank", e.target.value)}><option value="">Select bank...</option>{["BCA","BRI","BNI","Mandiri","CIMB Niaga","GoPay","OVO"].map(b => <option key={b}>{b}</option>)}</select></div>
            <div className="form-group"><label className="form-label">Account Number</label><input className="form-input" placeholder="For receiving payments" value={form.acc} onChange={e => update("acc", e.target.value)} /></div>
          </>
        )}
        <button className="btn-primary" onClick={() => onLogin({ name: form.name || (role === "admin" ? "Admin User" : role === "technician" ? "New Technician" : "Homeowner"), role: role === "technician" ? "tech" : role, email: form.email || "user@fixfirst.app" })}>
          {mode === "login" ? "Sign In →" : "Create Account →"}
        </button>
        <div className="divider">or</div>
        <button className="btn-outline" onClick={() => setMode(mode === "login" ? "signup" : "login")}>
          {mode === "login" ? "Create new account" : "Already have an account? Sign in"}
        </button>
        <p style={{ textAlign: "center", fontSize: 12, color: "var(--muted)", marginTop: 20 }}>By continuing, you agree to FixFirst's Terms & Privacy Policy</p>
      </div>
    </div>
  );
}

export default function App() {
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState("home");
  const [bookings, setBookings] = useState(BOOKINGS_MOCK);
  const [viewingTech, setViewingTech] = useState(null);
  const [bookingTech, setBookingTech] = useState(null);
  const [ratingBooking, setRatingBooking] = useState(null);
  const [toast, setToast] = useState(null);

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(null), 3500); };

  const handleBooked = (data) => {
    const nb = { id: "BK" + String(bookings.length + 1).padStart(3, "0"), customer: user.name, tech: data.tech.name, service: SERVICES.find(s => data.tech.services.includes(s.id))?.name || "Service", status: "pending", date: new Date().toISOString().split("T")[0], amount: data.total, rating: null };
    setBookings(b => [nb, ...b]);
    setBookingTech(null);
    setActiveTab("bookings");
    showToast("🎉 Booking confirmed! SMS/email confirmation sent.");
  };

  const handleRateSubmit = (rated) => {
    setBookings(bs => bs.map(b => b.id === rated.id ? { ...b, rating: rated.rating } : b));
    setRatingBooking(null);
    showToast("⭐ Review submitted! Thank you.");
  };

  const handleDispute = (booking) => {
    setBookings(bs => bs.map(b => b.id === booking.id ? { ...b, status: "disputed" } : b));
    showToast("⚠️ Dispute filed. Admin will review within 24 hours.");
  };

  const handleUpdateBooking = (id, status) => {
    setBookings(bs => bs.map(b => b.id === id ? { ...b, status } : b));
    showToast("✅ Booking " + id + " updated to " + status);
  };

  if (!user) return <><style>{css}</style><AuthScreen onLogin={(u) => { setUser(u); setActiveTab("home"); }} /></>;

  const navItems = user.role === "admin"
    ? [{ id: "home", icon: "📊", label: "Dashboard" }, { id: "bookings", icon: "📋", label: "Bookings" }, { id: "profile", icon: "👤", label: "Profile" }]
    : user.role === "tech"
      ? [{ id: "home", icon: "🔧", label: "Post" }, { id: "bookings", icon: "📋", label: "My Jobs" }, { id: "profile", icon: "👤", label: "Profile" }]
      : [{ id: "home", icon: "🏠", label: "Home" }, { id: "bookings", icon: "📋", label: "Bookings" }, { id: "profile", icon: "👤", label: "Profile" }];

  return (
    <>
      <style>{css}</style>
      <div className="app">
        {toast && <div style={{ position: "fixed", top: 60, left: "50%", transform: "translateX(-50%)", zIndex: 999, background: "var(--secondary)", color: "white", padding: "12px 20px", borderRadius: 12, fontSize: 14, fontWeight: 600, whiteSpace: "nowrap", maxWidth: "90%", boxShadow: "0 8px 32px rgba(0,0,0,0.3)", animation: "slideDown 0.3s" }}>{toast}</div>}
        {activeTab === "home" && user.role === "customer" && <HomeScreen user={user} onViewTech={setViewingTech} onBook={setBookingTech} />}
        {activeTab === "home" && user.role === "tech" && <TechPostScreen user={user} />}
        {activeTab === "home" && user.role === "admin" && <AdminScreen bookings={bookings} onUpdateBooking={handleUpdateBooking} />}
        {activeTab === "bookings" && <BookingsScreen bookings={bookings} role={user.role} onRate={setRatingBooking} onDispute={handleDispute} />}
        {activeTab === "profile" && <ProfileScreen user={user} onLogout={() => setUser(null)} onSwitchRole={(r) => setUser(u => ({ ...u, role: r }))} />}
        <div className="bottom-nav">
          {navItems.map(n => (
            <div key={n.id} className={"nav-item" + (activeTab === n.id ? " active" : "")} onClick={() => setActiveTab(n.id)}>
              <div className="nav-icon">{n.icon}</div>
              <div className="nav-label">{n.label}</div>
            </div>
          ))}
        </div>
        {viewingTech && <TechProfileSheet tech={viewingTech} onClose={() => setViewingTech(null)} onBook={() => { setBookingTech(viewingTech); setViewingTech(null); }} />}
        {bookingTech && <BookingSheet tech={bookingTech} onClose={() => setBookingTech(null)} onBooked={handleBooked} />}
        {ratingBooking && <RatingSheet booking={ratingBooking} onClose={() => setRatingBooking(null)} onSubmit={handleRateSubmit} />}
      </div>
    </>
  );
}
