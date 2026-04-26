import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import "./App.css";

// ─── Variants ─────────────────────────────────────────────────────────────────

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.7, ease: "easeOut" } },
};

const slideUp = {
  hidden: { opacity: 0, y: 48 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const slideLeft = {
  hidden: { opacity: 0, x: -64 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

const slideRight = {
  hidden: { opacity: 0, x: 64 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.14, delayChildren: 0.05 } },
};

// ─── InView wrapper ───────────────────────────────────────────────────────────

function Reveal({ children, variants = slideUp, className = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px 0px" });
  return (
    <motion.div
      ref={ref}
      className={className}
      variants={variants}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
    >
      {children}
    </motion.div>
  );
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const features = [
  { icon: "✦", title: "淡入 Fade In", desc: "透明度從 0 漸變至 1，最基本也最實用的進場方式。" },
  { icon: "↑", title: "向上滑入 Slide Up", desc: "從 y+48px 滑回原位，帶來輕盈浮現感。" },
  { icon: "←→", title: "側向滑入 Slide X", desc: "從左或右滑入，適合雙欄對比佈局。" },
  { icon: "⬡", title: "依序出現 Stagger", desc: "子元素按間隔時間依序呈現，引導視線流動。" },
];

const stats = [
  { value: "60fps", label: "渲染幀率" },
  { value: "0ms", label: "初始延遲" },
  { value: "4種", label: "動畫效果" },
  { value: "100%", label: "GPU 加速" },
];

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  return (
    <div className="page">

      {/* Nav — slides down from top on mount */}
      <motion.nav
        className="nav"
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <span className="logo">FramerDemo</span>
        <ul className="nav-links">
          {["功能", "數據", "關於"].map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </motion.nav>

      {/* ── Hero ── stagger children */}
      <section className="hero">
        <motion.div className="hero-inner" variants={stagger} initial="hidden" animate="visible">
          <motion.span className="badge" variants={slideUp}>
            Framer Motion × React × Vite
          </motion.span>
          <motion.h1 variants={slideUp}>
            流暢的頁面
            <br />
            <span className="accent">進場動畫</span>
          </motion.h1>
          <motion.p className="hero-sub" variants={slideUp}>
            每個區塊依序出現，讓使用者的視線自然跟隨內容節奏。
            <br />
            滾動頁面，觀察各區塊的進場效果。
          </motion.p>
          <motion.div className="hero-btns" variants={slideUp}>
            <button className="btn-primary">開始探索</button>
            <button className="btn-ghost">查看原始碼</button>
          </motion.div>
        </motion.div>
      </section>

      {/* ── Feature cards — scroll-triggered stagger */}
      <section className="section features">
        <Reveal className="section-head">
          <h2>四種動畫類型</h2>
          <p>常見進場效果，可自由組合搭配。</p>
        </Reveal>

        <motion.div
          className="cards"
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px 0px" }}
        >
          {features.map((f) => (
            <motion.div key={f.title} className="card" variants={slideUp}>
              <span className="card-icon">{f.icon}</span>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ── Split — slide left & right */}
      <section className="section split">
        <Reveal variants={slideLeft} className="split-text">
          <span className="tag">側向滑入示範</span>
          <h2>左側從左方飛入</h2>
          <p>
            透過 <code>x: -64 → 0</code> 搭配 <code>opacity: 0 → 1</code>，
            製造出畫面外滑入的錯覺。右側圖塊從相反方向對稱進入。
          </p>
        </Reveal>
        <Reveal variants={slideRight} className="split-visual">
          <div className="visual-box">
            <div className="bar" style={{ width: "100%" }} />
            <div className="bar" style={{ width: "72%" }} />
            <div className="bar" style={{ width: "55%" }} />
            <div className="bar" style={{ width: "82%" }} />
          </div>
        </Reveal>
      </section>

      {/* ── Stats — stagger numbers */}
      <section className="section dark stats-section">
        <Reveal>
          <h2 className="light-title">數字說話</h2>
        </Reveal>
        <motion.div
          className="stats"
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px 0px" }}
        >
          {stats.map((s) => (
            <motion.div key={s.label} className="stat" variants={slideUp}>
              <span className="stat-val">{s.value}</span>
              <span className="stat-label">{s.label}</span>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ── CTA — fade in */}
      <section className="section cta-section">
        <Reveal variants={fadeIn} className="cta-box">
          <h2>準備好加入動畫了嗎？</h2>
          <p>只需幾行程式碼，就能讓你的頁面活起來。</p>
          <button className="btn-primary lg">立即開始</button>
        </Reveal>
      </section>

      {/* ── Footer */}
      <motion.footer
        className="footer"
        variants={fadeIn}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        Built with React · Vite · Framer Motion
      </motion.footer>
    </div>
  );
}
