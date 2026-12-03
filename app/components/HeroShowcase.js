"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Download } from "lucide-react";

const roles = ["DIRECTOR", "ARCHITECT", "MENTOR", "EDUCATOR"];
const layouts = [
  { id: "arch", label: "Arch" },
  { id: "bento", label: "Editorial" },
  { id: "split", label: "Spotlight" },
  { id: "orbital", label: "Orbital" },
];

export default function HeroShowcase() {
  const [layout, setLayout] = useState("arch");
  const [role, setRole] = useState("DIRECTOR");
  const [clock, setClock] = useState("");
  const [toast, setToast] = useState("");
  const canvasRef = useRef(null);
  const stageRef = useRef(null);
  const toastTimer = useRef(null);

  const showToast = (message) => {
    setToast(message);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(""), 2800);
  };

  useEffect(() => {
    const updateClock = () => {
      try {
        const time = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Kathmandu",
          weekday: "short",
          day: "2-digit",
          month: "short",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hourCycle: "h23",
        }).format(new Date());
        setClock(`${time} NPT`);
      } catch {
        setClock("Nepal time unavailable");
      }
    };
    updateClock();
    const clockTimer = setInterval(updateClock, 1000);

    let roleIndex = 0;
    const roleTimer = setInterval(() => {
      roleIndex = (roleIndex + 1) % roles.length;
      setRole(roles[roleIndex]);
    }, 3400);

    return () => {
      clearInterval(clockTimer);
      clearInterval(roleTimer);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animationFrame;
    let width = 0;
    let height = 0;
    const mouse = { x: -9999, y: -9999 };

    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect() || canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = width * window.devicePixelRatio;
      canvas.height = height * window.devicePixelRatio;
      ctx.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0);
    };

    const particles = Array.from({ length: 34 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.5 + 0.7,
    }));

    const onMove = (event) => {
      mouse.x = event.clientX;
      mouse.y = event.clientY;
    };
    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      const dark = document.documentElement.getAttribute("data-theme") !== "light";

      particles.forEach((particle, index) => {
        particle.x += particle.vx;
        particle.y += particle.vy;
        if (particle.x < 0 || particle.x > width) particle.vx *= -1;
        if (particle.y < 0 || particle.y > height) particle.vy *= -1;

        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.r, 0, Math.PI * 2);
        ctx.fillStyle = dark ? "rgba(163,230,53,.48)" : "rgba(71,85,105,.28)";
        ctx.fill();

        for (let next = index + 1; next < particles.length; next += 1) {
          const other = particles[next];
          const distance = Math.hypot(particle.x - other.x, particle.y - other.y);
          if (distance < 115) {
            ctx.beginPath();
            ctx.moveTo(particle.x, particle.y);
            ctx.lineTo(other.x, other.y);
            ctx.strokeStyle = dark
              ? `rgba(163,230,53,${(1 - distance / 115) * 0.18})`
              : `rgba(71,85,105,${(1 - distance / 115) * 0.12})`;
            ctx.stroke();
          }
        }

        const mouseDistance = Math.hypot(particle.x - mouse.x, particle.y - mouse.y);
        if (mouseDistance < 150) {
          ctx.beginPath();
          ctx.moveTo(particle.x, particle.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = "rgba(163,230,53,.28)";
          ctx.stroke();
        }
      });
      animationFrame = requestAnimationFrame(render);
    };

    resize();
    render();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseleave", onLeave);

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  const cycleLayout = () => {
    const currentIndex = layouts.findIndex((item) => item.id === layout);
    const nextLayout = layouts[(currentIndex + 1) % layouts.length];
    setLayout(nextLayout.id);
    showToast(`Photo Layout: ${nextLayout.label}`);
  };

  const handlePhotoKeyDown = (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      cycleLayout();
    }
  };

  const handleTilt = (event) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    stageRef.current.style.setProperty("--tilt-x", `${(-y * 7).toFixed(2)}deg`);
    stageRef.current.style.setProperty("--tilt-y", `${(x * 7).toFixed(2)}deg`);
  };

  const resetTilt = () => {
    stageRef.current?.style.setProperty("--tilt-x", "0deg");
    stageRef.current?.style.setProperty("--tilt-y", "0deg");
  };

  return (
    <>
      <header className="hero-fixed-header">
        <div className="hero-status-row">
          <div className="hero-status-left">
            <a className="hero-resume-btn" href="/Keshab_KC__CV.pdf" target="_blank" rel="noreferrer">
              <Download size={15} />
              Download Resume
            </a>
            <div className="hero-system-status">
              <span className="hero-live-dot" />
              <span>SYS.ACTIVE // LALITPUR, NP</span>
              <i /><i /><i /><i />
            </div>
          </div>
          <div className="hero-location-clock">
            <span className="hero-nepal-flag" role="img" aria-label="Nepal flag">🇳🇵</span>
            <span>{clock || "Loading Nepal time..."}</span>
          </div>
          <a href="#top" className="hero-monogram" aria-label="Keshab KC home">
            <strong>KK</strong>
            <small>Keshab KC</small>
          </a>
        </div>
      </header>

      <section className="hero-showcase">
      <canvas ref={canvasRef} className="hero-neural-canvas" aria-hidden="true" />

      <div className="hero-showcase-inner">
        <div className="hero-copy">
          <p className="hero-role-line">
            Technology Professional · Trainer · <strong>{role}</strong>
          </p>
          <h1>Keshab <span>KC.</span></h1>
          <div className="hero-bio">
            I build useful digital experiences and stronger teams—
            combining <strong>software</strong>, <strong>operations</strong>, and <strong>practical leadership</strong>.
          </div>
          <div className="hero-actions">
            <a className="hero-primary-action" href="#projects">
              Explore my work <ArrowRight size={17} />
            </a>
            <a className="hero-secondary-action" href="/Keshab_KC__CV.pdf" target="_blank" rel="noreferrer">
              <Download size={15} /> Download CV
            </a>
          </div>
          <div className="hero-pillars">
            <div><small>01 / SOFTWARE</small><strong>Full-Stack &amp; Product</strong></div>
            <div><small>02 / TRAINING</small><strong>Tech Mentorship</strong></div>
            <div><small>03 / DIRECTION</small><strong>Team &amp; Ops Lead</strong></div>
          </div>
        </div>

        <div className="hero-portrait-column">
          <div
            ref={stageRef}
            className="hero-portrait-stage"
            onMouseMove={handleTilt}
            onMouseLeave={resetTilt}
          >
            <div className="hero-seal" aria-hidden="true">BUILD · LEAD · ENABLE · 2026 ·</div>
            <div className="hero-seal-star">+</div>
            <div className="hero-side-index" aria-hidden="true">
              <span>2026</span><i /><strong>01</strong>
            </div>
            <div className="hero-rings" aria-hidden="true">
              <span /><span /><i /><i />
            </div>
            <div className={`hero-offset hero-frame-${layout}`} />
            <div
              className={`hero-portrait-card hero-frame-${layout}`}
              role="button"
              tabIndex={0}
              aria-label={`Portrait photo in ${layouts.find((item) => item.id === layout)?.label} frame. Activate to change format.`}
              onClick={cycleLayout}
              onKeyDown={handlePhotoKeyDown}
            >
              <div className="hero-reticle" aria-hidden="true"><i /><i /><i /><i /></div>
              <div className="hero-scanline" aria-hidden="true" />
              <Image
                src="/Pic1.jpeg"
                alt="Keshab KC portrait"
                fill
                priority
                sizes="(max-width: 700px) 85vw, 380px"
              />
              <div className="hero-focus-overlay">
                <span className="hero-focus-icon">◎</span>
                <div><small>FOCUS</small><strong>Development &amp; delivery</strong></div>
              </div>
              <span className="hero-photo-hint">CLICK PHOTO TO CHANGE FRAME</span>
            </div>
            <div className="hero-telemetry">
              <div><small><i /> SYSTEMS &amp; OPS</small><b>99.9%</b></div>
              <svg viewBox="0 0 110 22" fill="none" aria-hidden="true">
                <path d="M2 17 L18 13 L34 16 L52 7 L68 11 L86 4 L108 6" />
                <circle cx="86" cy="4" r="2.5" /><circle cx="108" cy="6" r="2.5" />
              </svg>
            </div>
            <div className="hero-core-areas">
              <div className="hero-core-number">03</div>
              <div><small>CORE AREAS</small><strong>Build · Lead · Enable</strong></div>
            </div>
          </div>
        </div>
      </div>

      <div className={`hero-toast ${toast ? "visible" : ""}`} role="status" aria-live="polite">
        <i /> {toast}
      </div>
      </section>
    </>
  );
}
