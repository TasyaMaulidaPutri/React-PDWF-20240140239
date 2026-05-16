import { useState } from "react";

// ─── Avatar Component ───────────────────────────────────────────────────────
const Avatar = ({ name, src }) => {
  const initials = name
    ? name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)
    : "??";

  return (
    <div className="avatar-wrapper">
      {src ? (
        <img src={src} alt={`Foto profil ${name}`} className="avatar-img" />
      ) : (
        <div className="avatar-initials">{initials}</div>
      )}
      <span className="avatar-badge">✓</span>
    </div>
  );
};

// ─── Editable Field Component ───────────────────────────────────────────────
const EditableField = ({ label, name, value, icon, onChange, type = "text" }) => (
  <div className="field-group">
    <p className="field-label">
      <span className="field-icon">{icon}</span> {label}
    </p>
    {type === "textarea" ? (
      <textarea
        name={name}
        className="edit-input bio-textarea"
        value={value}
        onChange={onChange}
      />
    ) : (
      <input
        type={type === "number" ? "number" : "text"}
        step={type === "number" ? "0.01" : undefined}
        name={name}
        className="edit-input"
        value={value}
        onChange={onChange}
      />
    )}
  </div>
);

// ─── Stats Component ──────────────────────────────────────────────────────────
const StatCard = ({ number, label, color }) => (
  <div className="stat-card" style={{ "--accent": color }}>
    <h3 className="stat-number">{number}</h3>
    <p className="stat-label">{label}</p>
  </div>
);

// ─── Badge Component ──────────────────────────────────────────────────────────
const SkillBadge = ({ skill }) => (
  <span className="skill-badge">{skill}</span>
);

// ─── Gallery Component ────────────────────────────────────────────────────────
const GalleryItem = ({ src, alt, caption }) => (
  <div className="gallery-item">
    <img src={src} alt={alt} className="gallery-img" />
    <p className="gallery-caption">{caption}</p>
  </div>
);

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function App() {
  const [activeTab, setActiveTab] = useState("profil");
  const [liked, setLiked] = useState(false);

  // 1. Tambahkan Proyek, Semester, dan IPK ke dalam State
  const [profile, setProfile] = useState({
    name: "Tasya Maulida",
    nim: "20240140239",
    jurusan: "Teknologi Infromasi",
    universitas: "Universitas Muhammadiyah Yogyakarta",
    angkatan: "2024",
    email: "tasya@mail.umy.ac.id",
    bio: "Mahasiswa Teknologi Informasi yang passionate di bidang web development dan UI/UX Design.",
    skills: ["React", "JavaScript", "CSS", "Tailwind", "Node.js", "UI/UX"],
    avatar: null,
    // Data Dinamis Baru
    proyek: "42",
    semester: "7",
    ipk: "3.87"
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProfile((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // 2. Map stats menggunakan data dari state profile
  const statsData = [
    { number: profile.proyek, label: "Proyek", color: "#f97316" },
    { number: profile.semester, label: "Semester", color: "#ec4899" },
    { number: profile.ipk, label: "IPK", color: "#06b6d4" },
  ];

  const galleries = [
    { src: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&q=80", alt: "Coding", caption: "💻 Web Development" },
    { src: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&q=80", alt: "Design", caption: "🎨 UI/UX Design" },
    { src: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=400&q=80", alt: "Tech", caption: "🚀 Tech Enthusiast" },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=DM+Sans:wght@300;400;500;600&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        :root {
          --orange: #f97316; --pink: #ec4899; --dark: #0f0f0f;
          --card: #1a1a1a; --border: rgba(255,255,255,0.08);
          --text: #e8e8e8; --muted: #888; --radius: 20px;
        }
        body { background: var(--dark); font-family: 'DM Sans', sans-serif; color: var(--text); min-height: 100vh; }
        .page {
          min-height: 100vh;
          background: radial-gradient(ellipse 80% 60% at 20% -10%, rgba(249,115,22,0.15) 0%, transparent 55%),
                      radial-gradient(ellipse 60% 50% at 80% 110%, rgba(236,72,153,0.12) 0%, transparent 55%), var(--dark);
          padding: 2rem 1rem 4rem;
        }
        .container { max-width: 820px; margin: 0 auto; }
        .header-strip { display: flex; align-items: center; justify-content: space-between; margin-bottom: 2.5rem; }
        .header-strip h1 {
          font-family: 'Playfair Display', serif; font-size: clamp(1.4rem, 4vw, 2rem); font-weight: 900;
          background: linear-gradient(135deg, var(--orange), var(--pink));
          -webkit-background-clip: text; -webkit-text-fill-color: transparent;
        }
        .hero-card { background: var(--card); border: 1px solid var(--border); border-radius: var(--radius); overflow: hidden; margin-bottom: 1.5rem; position: relative; }
        .hero-banner { height: 140px; background: linear-gradient(135deg, #f97316 0%, #ec4899 50%, #8b5cf6 100%); }
        .hero-body { padding: 0 2rem 2rem; }
        .hero-top { display: flex; align-items: flex-end; justify-content: space-between; margin-top: -50px; margin-bottom: 1.2rem; }
        .avatar-img, .avatar-initials { width: 96px; height: 96px; border-radius: 50%; border: 4px solid var(--dark); box-shadow: 0 8px 32px rgba(249,115,22,0.35); }
        .avatar-initials { background: linear-gradient(135deg, #f97316, #ec4899); display: flex; align-items: center; justify-content: center; font-family: 'Playfair Display', serif; font-size: 32px; font-weight: 800; color: #fff; }
        .avatar-badge { position: absolute; bottom: 4px; right: 4px; background: #22c55e; color: #fff; width: 22px; height: 22px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 11px; border: 2px solid var(--dark); }
        .like-btn { background: var(--border); border: 1px solid var(--border); color: var(--muted); padding: 0.5rem 1.1rem; border-radius: 999px; cursor: pointer; transition: all .2s; }
        .like-btn.liked { background: rgba(236,72,153,0.2); color: #ec4899; border-color: #ec4899; }
        .name-block h2 { font-family: 'Playfair Display', serif; font-size: 1.8rem; font-weight: 700; }
        .nim-tag { display: inline-block; background: rgba(249,115,22,0.15); color: var(--orange); font-size: 12px; font-weight: 600; padding: .2rem .7rem; border-radius: 999px; margin: 5px 0; }
        .stats-row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; margin-bottom: 1.5rem; }
        .stat-card { background: rgba(255,255,255,0.04); border: 1px solid var(--border); border-radius: 14px; padding: 1rem; text-align: center; border-top: 2px solid var(--accent); }
        .stat-number { font-family: 'Playfair Display', serif; font-size: 1.9rem; color: var(--accent); font-weight: 900; }
        .tab-nav { display: flex; gap: .5rem; border-bottom: 1px solid var(--border); margin-bottom: 1.5rem; }
        .tab-btn { background: none; border: none; color: var(--muted); padding: .6rem 1.1rem; cursor: pointer; border-bottom: 2px solid transparent; }
        .tab-btn.active { color: var(--orange); border-bottom-color: var(--orange); }
        .fields-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
        .field-group { background: rgba(255,255,255,0.03); border: 1px solid var(--border); border-radius: 12px; padding: 1rem; }
        .edit-input { background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); color: var(--text); width: 100%; padding: 8px 12px; border-radius: 8px; font-family: inherit; font-size: 14px; }
        .edit-input:focus { outline: none; border-color: var(--orange); }
        .bio-textarea { min-height: 80px; resize: vertical; }
        .skill-badge { background: rgba(249,115,22,0.12); color: var(--orange); border: 1px solid rgba(249,115,22,0.25); font-size: 11px; padding: .3rem .7rem; border-radius: 999px; margin-right: 5px; }
        @media (max-width: 600px) { .fields-grid { grid-template-columns: 1fr; } .stats-row { gap: 0.5rem; } }
      `}</style>

      <div className="page">
        <div className="container">
          <div className="header-strip">
            <h1>Profil Mahasiswa</h1>
            <div className="logo-dot" />
          </div>

          <div className="hero-card">
            <div className="hero-banner" />
            <div className="hero-body">
              <div className="hero-top">
                <Avatar name={profile.name} src={profile.avatar} />
                <button className={`like-btn ${liked ? "liked" : ""}`} onClick={() => setLiked(!liked)}>
                  {liked ? "♥" : "♡"} {liked ? "Disukai" : "Suka"}
                </button>
              </div>

              <div className="name-block">
                <h2>{profile.name}</h2>
                <span className="nim-tag">NIM {profile.nim}</span>
                <p style={{ color: "var(--muted)", fontSize: "13px" }}>🏫 {profile.universitas}</p>
              </div>

              {/* 3. Baris Statistik yang otomatis terupdate */}
              <div className="stats-row">
                {statsData.map((s) => (
                  <StatCard key={s.label} {...s} />
                ))}
              </div>

              <div className="tab-nav">
                {["profil", "galeri"].map((tab) => (
                  <button key={tab} className={`tab-btn ${activeTab === tab ? "active" : ""}`} onClick={() => setActiveTab(tab)}>
                    {tab === "profil" ? "📋 Edit Data" : "🖼️ Galeri"}
                  </button>
                ))}
              </div>

              {activeTab === "profil" && (
                <div className="tab-panel">
                  <div className="fields-grid">
                    <EditableField label="Nama Lengkap" name="name" value={profile.name} icon="👤" onChange={handleInputChange} />
                    <EditableField label="Email" name="email" value={profile.email} icon="✉️" onChange={handleInputChange} />
                    
                    {/* INPUT BARU: PROYEK, SEMESTER, IPK */}
                    <EditableField label="Jumlah Proyek" name="proyek" type="number" value={profile.proyek} icon="🚀" onChange={handleInputChange} />
                    <EditableField label="Semester" name="semester" type="number" value={profile.semester} icon="📅" onChange={handleInputChange} />
                    <EditableField label="IPK Terbaru" name="ipk" type="number" value={profile.ipk} icon="📊" onChange={handleInputChange} />
                    
                    <EditableField label="Jurusan" name="jurusan" value={profile.jurusan} icon="📚" onChange={handleInputChange} />
                    
                    <div className="field-group full">
                      <EditableField label="Bio Singkat" name="bio" value={profile.bio} icon="💬" type="textarea" onChange={handleInputChange} />
                    </div>
                  </div>
                  
                  <div style={{ marginTop: "1.5rem" }}>
                    {profile.skills.map((s) => <SkillBadge key={s} skill={s} />)}
                  </div>
                </div>
              )}

              {activeTab === "galeri" && (
                <div className="tab-panel">
                  <div className="gallery-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1rem" }}>
                    {galleries.map((g) => <GalleryItem key={g.caption} {...g} />)}
                  </div>
                </div>
              )}
            </div>
          </div>

          <p className="footer-note">Dibuat dengan <span>♥</span> — Praktikum Pemrograman Web · UMY 2024</p>
        </div>
      </div>
    </>
  );
}