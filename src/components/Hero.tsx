"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import styles from "./Hero.module.css";

const WORDMARK = "ZEDEPPA!".split("");

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const wordmarkRef = useRef<HTMLHeadingElement>(null);
  const altRef = useRef<HTMLSpanElement>(null);

  // snowfall canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let width = 0;
    let height = 0;
    type Flake = { x: number; y: number; r: number; vy: number; vx: number; o: number; w: number };
    let flakes: Flake[] = [];

    const resize = () => {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const flakeCount = Math.min(110, Math.floor(window.innerWidth / 14));
    flakes = Array.from({ length: flakeCount }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: 0.5 + Math.random() * 1.7,
      vy: 0.2 + Math.random() * 0.6,
      vx: 0.08 + Math.random() * 0.28,
      o: 0.2 + Math.random() * 0.45,
      w: Math.random() * Math.PI * 2,
    }));

    let raf = 0;
    const loop = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "#fff";
      for (const f of flakes) {
        f.w += 0.012;
        f.x += f.vx + Math.sin(f.w) * 0.22;
        f.y += f.vy;
        if (f.y > height + 4) {
          f.y = -4;
          f.x = Math.random() * width;
        }
        if (f.x > width + 4) f.x = -4;
        ctx.globalAlpha = f.o;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(raf);
    };
  }, []);

  // altitude counter
  useEffect(() => {
    const el = altRef.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      el.textContent = "2500";
      return;
    }
    const t0 = performance.now();
    const duration = 2400;
    const target = 2500;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = String(Math.round(eased * target)).padStart(4, "0");
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  // parallax: photo drifts with the cursor, sinks slowly on scroll
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let mx = 0;
    let my = 0;
    let sy = 0;
    let raf: number | null = null;

    const apply = () => {
      raf = null;
      if (sceneRef.current) {
        sceneRef.current.style.transform = `translate3d(${-mx * 18}px, ${-my * 10 + sy * 0.18}px, 0)`;
      }
      if (wordmarkRef.current) {
        wordmarkRef.current.style.transform = `translate(calc(-50% + ${-mx * 34}px), calc(-50% + ${-my * 20 + sy * 0.06}px))`;
      }
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(apply);
    };
    const onMouseMove = (e: MouseEvent) => {
      mx = e.clientX / window.innerWidth - 0.5;
      my = e.clientY / window.innerHeight - 0.5;
      queue();
    };
    const onScroll = () => {
      sy = window.scrollY;
      queue();
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className={styles.hero} id="hero">
      <div className={styles.scene} ref={sceneRef}>
        <div
          className={`${styles.photo} ${styles.photoBack}`}
          role="img"
          aria-label="The Kinner Kailash range at dawn, first light on snow-covered Himalayan peaks above the Sangla valley"
        />

        <h1 className={styles.wordmark} ref={wordmarkRef} aria-label="ZEDEPPA!">
          {WORDMARK.map((letter, i) => (
            <span key={i} style={{ animationDelay: `${0.55 + i * 0.08}s` }}>
              {letter}
            </span>
          ))}
        </h1>

        <div className={`${styles.photo} ${styles.photoFront}`} aria-hidden="true" />
        <div className={`${styles.mist} ${styles.m1}`} aria-hidden="true" />
        <div className={`${styles.mist} ${styles.m2}`} aria-hidden="true" />
      </div>

      <div className={styles.grade} aria-hidden="true" />
      <div className={styles.vignette} aria-hidden="true" />

      <canvas className={styles.snow} ref={canvasRef} aria-hidden="true" />

      <p className={styles.eyebrow}>Kinner Kailash · Kinnaur — First light at 2500 metres</p>

      <div className={styles.basecopy}>
        <p className={styles.arabic}>زيدويبًا</p>
        <div className={styles.rule} />
        <p className={styles.origin}>
          <b>Shimla</b> <span className={styles.d}>|</span> <b>Kinnaur</b>{" "}
          <span className={styles.d}>·</span> Himalayas <span className={styles.d}>·</span> 2500&nbsp;M+
        </p>
        <p className={styles.tag}>Apples that ripen above the clouds.</p>
        <div className={styles.ctaRow}>
          <Link className={`${styles.btn} ${styles.btnGold}`} href="/order">
            Order the harvest
          </Link>
          <Link className={`${styles.btn} ${styles.btnLine}`} href="#valley">
            Descend the valley
          </Link>
        </div>
      </div>

      <div className={styles.altrail} aria-hidden="true">
        <div className={styles.track} />
        <div className={styles.num}>
          <span ref={altRef}>0000</span> M ASL
        </div>
        <div className={styles.track} />
      </div>

      <div className={styles.coords} aria-hidden="true">
        31.65° N — 78.35° E · KINNER KAILASH
      </div>

      <a className={styles.cue} href="#valley">
        <span className={styles.tick} />
        Scroll
      </a>
    </section>
  );
}
