"use client";

// トップページ（会社HP）。デザイン案（design-v2.html）をそのまま移したもの。
// 演出は useEffect の中でデザイン案のスクリプトと同じように DOM を直接動かす（再描画しない）。

import { Fragment, useEffect, useRef } from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { apps } from "@/config/apps";
import { HEART_PATH, Timers, imeType, runLoader, startSlides, type ImeSegment } from "@/lib/intro";
import "./home.css";

// トップページで大きく紹介するアプリ（健康ステーション）。EA CREATORはAPP欄にカードを追加
const app = apps[0];

const HERO_COPY = `${siteConfig.operatorName}は、テクノロジーで暮らしを支えるアプリを開発・運営しています。`;

// タイピングの区切り（変換の単位）：[確定後の文字, 打つローマ字, 後ろで改行するか, 折り返してよい塊]
// つなげると HERO_COPY と同じ文になる。塊の途中では折り返さない（スマホで「テ／クノロジー」のように切れないように）
const COPY: ImeSegment[] = [
  ["株式会社トイマンは、", "kabushikigaishatoimannha,", true],
  ["テクノロジーで暮らしを支えるアプリを", "tekunoroji-dekurashiwosasaeruapuriwo", true, ["テクノロジーで", "暮らしを", "支える", "アプリを"]],
  ["開発・運営しています。", "kaihatsu/unneishiteimasu."],
];

// ヒーローのスマホに出すアプリ画面（数秒ごとに切り替え）
const HERO_SLIDES = [
  { src: "/images/home/hero-1.jpg", bg: "linear-gradient(#3d8263 0 30px,#f5f5f5 30px)" },
  { src: "/images/home/hero-2.jpg", bg: "#f5f5f5" },
];

const SECTIONS = [
  { id: "top", label: "TOP" },
  { id: "apps", label: "APP" },
  { id: "download", label: "DOWNLOAD" },
];

const DownloadIcon = ({ size, width }: { size: number; width: string }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={width}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
  </svg>
);

export default function Home() {
  const rootRef = useRef<HTMLDivElement>(null);
  

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const $ = <T extends HTMLElement = HTMLElement>(sel: string) => root.querySelector(sel) as T;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timers = new Timers();
    const cleanups: (() => void)[] = [];

    // 下部のダウンロードボタン：AndroidならGoogle Play、それ以外はApp Store
    const deviceUrl = /Android/.test(navigator.userAgent) ? app.googlePlayUrl : app.appStoreUrl;
    if (deviceUrl) {
      const d = $<HTMLAnchorElement>(".pill-dl");
      d.href = deviceUrl;
      d.target = "_blank";
      d.rel = "noopener noreferrer";
    }

    // ローディング → 表示開始 → ヒーローの文字を日本語入力風に表示
    cleanups.push(
      runLoader(null, reduce, timers, () => {
        root.classList.add("is-ready");
        if (!reduce) timers.timeout(() => imeType($(".hero-copy"), COPY, timers), 250);
      }),
    );

    // ヘッダー・下部ナビ・浮かぶモチーフ
    const hd = $(".th-header");
    const nav = $(".pill-nav");
    const floats = root.querySelectorAll<HTMLElement>(".float");
    const onScroll = () => {
      const y = window.scrollY;
      hd.classList.toggle("is-scrolled", y > 10);
      nav.classList.toggle("is-shown", y > window.innerHeight * 0.35);
      if (!reduce)
        floats.forEach((f) => {
          const r = f.parentElement!.getBoundingClientRect();
          f.style.transform = `translateY(${r.top * parseFloat(f.dataset.speed || "0")}px)`;
        });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    cleanups.push(() => window.removeEventListener("scroll", onScroll));

    // 下部ナビの現在地インジケーター
    const links = root.querySelectorAll<HTMLElement>(".pills a");
    const ind = $(".indicator");
    const setActive = (id: string) => {
      links.forEach((a) => {
        const on = a.dataset.sec === id;
        a.classList.toggle("is-active", on);
        if (on) {
          ind.style.width = a.offsetWidth + "px";
          ind.style.transform = `translateX(${a.offsetLeft - 5}px)`;
        }
      });
    };
    setActive("top");

    const launch = $("#download");
    if ("IntersectionObserver" in window) {
      const secIO = new IntersectionObserver(
        (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
        { rootMargin: "-45% 0px -45% 0px" },
      );
      SECTIONS.forEach(({ id }) => secIO.observe($(`#${id}`)));

      const rv = new IntersectionObserver(
        (es) =>
          es.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("is-visible");
              rv.unobserve(e.target);
            }
          }),
        { threshold: 0.2 },
      );
      root.querySelectorAll(".reveal").forEach((el) => rv.observe(el));

      const launchIO = new IntersectionObserver(
        (es) => es.forEach((e) => e.intersectionRatio > 0.35 && launch.classList.add("is-play")),
        { threshold: [0, 0.35] },
      );
      launchIO.observe(launch);
      cleanups.push(() => {
        secIO.disconnect();
        rv.disconnect();
        launchIO.disconnect();
      });
    } else {
      root.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
      launch.classList.add("is-play");
    }

    // アプリ画面を数秒ごとに切り替え
    cleanups.push(startSlides(root, reduce));

    return () => {
      timers.clear();
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return (
    <div className="th" ref={rootRef}>

      <header className="th-header">
        <div className="wrap">
          <Link className="logo" href="/">
            {siteConfig.siteName}
          </Link>
          <nav className="nav-links">
            {apps.map((a) => (
              <Link key={a.slug} className="nav-link" href={`/apps/${a.slug}`}>
                {a.name}
              </Link>
            ))}
            <Link className="nav-link" href="/ea-creator">
              EA CREATOR
            </Link>
            <Link className="nav-link" href="/omiyagezukan">
              お土産図鑑
            </Link>
            <Link className="nav-link" href="/apps/pro-yakyu-lineup">
              プロ野球成績ラインナップ
            </Link>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero" id="top">
          <div className="band" aria-hidden="true"></div>
          <div className="wrap">
            <div className="hero-text">
              <p className="hero-copy" aria-label={HERO_COPY}>
                {COPY.map(([text, , br]) => (
                  <Fragment key={text}>
                    <span className="seg" aria-hidden="true">
                      {text}
                    </span>
                    {br && <br />}
                  </Fragment>
                ))}
              </p>
              <div className="hero-meta" aria-hidden="true">
                TOIMAN<i></i>APPS
              </div>
              <div className="hero-actions">
                <a className="btn" href="#apps">
                  アプリを見る
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 5v14M6 13l6 6 6-6" />
                  </svg>
                </a>
              </div>
            </div>

            {/* 実際のアプリ画面（スライドで切り替え・飾り） */}
            <div className="hero-visual" aria-hidden="true">
              <div className="phone">
                <div className="screen">
                  {HERO_SLIDES.map((s, i) => (
                    <div key={s.src} className={`slide${i === 0 ? " is-on" : ""}`} style={{ background: s.bg }}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={s.src} alt="" />
                    </div>
                  ))}
                </div>
              </div>
              <div className="slide-dots">
                {HERO_SLIDES.map((s, i) => (
                  <i key={s.src} className={i === 0 ? "is-on" : undefined}></i>
                ))}
              </div>
            </div>
          </div>
          <div className="scroll-hint" aria-hidden="true">
            SCROLL<i></i>
          </div>
        </section>

        <section className="apps" id="apps">
          {/* 浮かぶモチーフ（スクロールでゆっくり動く） */}
          <div className="float f1" data-speed=".18" style={{ top: "12%", left: "8%" }} aria-hidden="true">
            <svg width="78" height="78" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2z" />
            </svg>
            <div className="shadow"></div>
          </div>
          <div className="float f2" data-speed="-.12" style={{ top: "18%", right: "10%" }} aria-hidden="true">
            <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#c98b5a" strokeWidth="1.8" strokeLinecap="round">
              <path d="M12 5v14M5 12h14" />
            </svg>
            <div className="shadow"></div>
          </div>
          <div className="float f3" data-speed=".1" style={{ bottom: "12%", left: "14%" }} aria-hidden="true">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 12h4l2-5 4 10 2-5h6" />
            </svg>
            <div className="shadow"></div>
          </div>
          <div className="float f4" data-speed="-.2" style={{ bottom: "16%", right: "12%" }} aria-hidden="true">
            <svg width="70" height="70" viewBox="0 0 24 24" fill="none" stroke="#c98b5a" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 19c0-8 6-14 14-14 0 8-6 14-14 14zM5 19l7-7" />
            </svg>
            <div className="shadow"></div>
          </div>
          <div className="float f5" data-speed=".25" style={{ top: "50%", left: "3%" }} aria-hidden="true">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
              <circle cx="12" cy="12" r="6" />
            </svg>
          </div>

          <div className="wrap">
            <div className="section-label reveal" aria-hidden="true">
              <i></i>APP<i></i>
            </div>
            <Link className="card reveal" href={`/apps/${app.slug}`}>
              <span className="card-icon" aria-hidden="true">
                <svg width="40" height="40" viewBox="0 0 100 100" fill="none">
                  <path d={HEART_PATH} stroke="#f5f0d8" strokeWidth="7" strokeLinejoin="round" />
                  <circle cx="44" cy="56" r="8" fill="#f5f0d8" />
                  <circle cx="59" cy="58" r="4.5" fill="#f5f0d8" />
                </svg>
              </span>
              <span className="card-body">
                <span className="card-title">{app.name}</span>
                <span className="card-desc">{app.description}</span>
              </span>
              <span className="card-go" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </Link>
            <Link className="card reveal" href="/ea-creator">
              <span className="card-icon card-icon--ea" aria-hidden="true">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#f5f0d8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14" />
                </svg>
              </span>
              <span className="card-body">
                <span className="card-title">EA CREATOR</span>
                <span className="card-desc">MT4/MT5用EAのコード生成ツール</span>
              </span>
              <span className="card-go" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </Link>
            <Link className="card reveal" href="/omiyagezukan">
              <span className="card-icon card-icon--omiyage" aria-hidden="true">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#f5f0d8" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 10h16v10H4zM3 7h18v3H3zM12 7v13M12 7c-1.5-3-5-3-5-1s3 1 5 1zM12 7c1.5-3 5-3 5-1s-3 1-5 1z" />
                </svg>
              </span>
              <span className="card-body">
                <span className="card-title">お土産図鑑</span>
                <span className="card-desc">日本のお土産を集める図鑑アプリ</span>
              </span>
              <span className="card-go" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </Link>
            <Link className="card reveal" href="/apps/pro-yakyu-lineup">
              <span className="card-icon card-icon--yakyu" aria-hidden="true">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#f5f0d8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M6.2 5.2c2.2 1.9 3.3 4.2 3.3 6.8s-1.1 4.9-3.3 6.8M17.8 5.2c-2.2 1.9-3.3 4.2-3.3 6.8s1.1 4.9 3.3 6.8" />
                </svg>
              </span>
              <span className="card-body">
                <span className="card-title card-title--long">プロ野球成績ラインナップ</span>
                <span className="card-desc">成績順に5人を並べるクイズアプリ</span>
              </span>
              <span className="card-go" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </Link>
            <Link className="card reveal" href="/apps/fx-replay">
              <span className="card-icon card-icon--fx" aria-hidden="true">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#f5f0d8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 4v3M6 15v5M18 3v4M18 13v4M10 8v3M10 17v3M14 6v4M14 14v4" />
                  <rect x="4.5" y="7" width="3" height="8" rx=".6" />
                  <rect x="8.5" y="11" width="3" height="6" rx=".6" />
                  <rect x="12.5" y="10" width="3" height="4" rx=".6" />
                  <rect x="16.5" y="7" width="3" height="6" rx=".6" />
                </svg>
              </span>
              <span className="card-body">
                <span className="card-title">FXリプレイ練習</span>
                <span className="card-desc">チャートを1本ずつ進めて売買を練習するアプリ</span>
              </span>
              <span className="card-go" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </Link>
            <a className="card reveal" href="https://tokyo-solo-tan.vercel.app" target="_blank" rel="noopener noreferrer">
              <span className="card-icon card-icon--solo" aria-hidden="true">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#f5f0d8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 8a2 2 0 0 0 2-2h14a2 2 0 0 0 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 0-2 2H5a2 2 0 0 0-2-2v-2a2 2 0 0 0 0-4z" />
                  <path d="M14 6v12" strokeDasharray="1.5 2" />
                </svg>
              </span>
              <span className="card-body">
                <span className="card-title">ひとり体験きっぷ</span>
                <span className="card-desc">東京で1人でも行ける体験のまとめサイト</span>
              </span>
              <span className="card-go" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 17L17 7M9 7h8v8" />
                </svg>
              </span>
            </a>
          </div>
        </section>

        <section className="launch" id="download" aria-label="App Storeに登場">
          <div className="launch-glow" aria-hidden="true"></div>
          <p className="launch-title">App Storeに登場</p>
          <p className="launch-sub">{app.name}</p>
          <div className="app-tile" aria-hidden="true">
            <svg viewBox="0 0 100 100">
              <path className="heart-line" pathLength={1} d={HEART_PATH} />
              <circle className="heart-dot d1" cx="44" cy="56" r="7.5" />
              <circle className="heart-dot d2" cx="59" cy="58" r="4.2" />
            </svg>
          </div>
          {app.appStoreUrl ? (
            <a className="store-badge" href={app.appStoreUrl} target="_blank" rel="noopener noreferrer">
              <DownloadIcon size={18} width="2" />
              <span>App Storeからダウンロード</span>
            </a>
          ) : (
            <a className="store-badge">
              <DownloadIcon size={18} width="2" />
              <span>App Store（近日公開）</span>
            </a>
          )}
        </section>
      </main>

      <nav className="pill-nav" aria-label="ページ内">
        <div className="pills">
          <span className="indicator"></span>
          {SECTIONS.map(({ id, label }) => (
            <a key={id} href={`#${id}`} data-sec={id}>
              {label}
            </a>
          ))}
        </div>
        <a className="pill-dl" href="#download" aria-label="ダウンロード">
          <DownloadIcon size={16} width="2.2" />
          <span>ダウンロード</span>
        </a>
      </nav>
    </div>
  );
}
