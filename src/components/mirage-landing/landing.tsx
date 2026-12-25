"use client";

import {
  type CSSProperties,
  type MouseEvent,
  type PointerEvent,
  type RefObject,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Avatar, Card, Chip, Description, Label, ListBox, ScrollShadow, Typography } from "@heroui/react";
import { LogIn, Star } from "lucide-react";
import { LuArrowUpRight, LuGraduationCap, LuStar } from "react-icons/lu";
import { DiscordMark } from "@/components/discord-mark";
import { play } from "cuelume";
import cardStyles from "./cards.module.css";
import "./landing-theme.css";
import { defaultAvatarFor } from "@/lib/default-avatar";
import { LOGIN_HREF, REGISTER_HREF } from "@/lib/app-origin";
import type { LandingRankingPreview } from "@/lib/ranking-catalog-types";

const columns = [
  { title: "Producto", links: [
    { label: "Generador", href: "/#feature-generador" },
    { label: "Recalcula", href: "/#feature-recalcula" },
    { label: "Prioridad", href: "/#feature-prioridad" },
    { label: "Reseñas", href: "/#feature-resenas" },
    { label: "Comunidad", href: "/#feature-comunidad" },
  ] },
  { title: "Términos", links: [
    { label: "Aviso", href: "/terms/notice" },
    { label: "Acuerdo", href: "/terms/agreement" },
  ] },
  { title: "Status", links: [
    { label: "Uptime", href: "/status/uptime" },
    { label: "Sharding", href: "/status/sharding" },
  ] },
  { title: "Redes", links: [{ label: "Discord", href: "https://discord.gg/uabc" }] },
];

const navItems: { label: string; href: string; external?: boolean; menu?: { label: string; href: string }[] }[] = [
  { label: "Funciones", href: "/#feature-cards", menu: [
    { label: "Generador", href: "/#feature-generador" },
    { label: "Recalcula", href: "/#feature-recalcula" },
    { label: "Prioridad", href: "/#feature-prioridad" },
    { label: "Reseñas", href: "/#feature-resenas" },
    { label: "Comunidad", href: "/#feature-comunidad" },
  ] },
  { label: "Ranking", href: "/#ranking", menu: [{ label: "Tijuana", href: "/#ranking" }, { label: "Mexicali", href: "/#ranking" }, { label: "Ensenada", href: "/#ranking" }] },
  { label: "Blog", href: "/blog" },
  { label: "Términos", href: "/terms", menu: [{ label: "Aviso", href: "/terms/notice" }, { label: "Acuerdo", href: "/terms/agreement" }] },
  { label: "Status", href: "/status", menu: [{ label: "Uptime", href: "/status/uptime" }, { label: "Sharding", href: "/status/sharding" }] },
  { label: "Soporte", href: "https://discord.gg/uabc", external: true },
];

const heroMessages = [
  { text: "¿Alguien recomienda una optativa?", side: "left" },
  { text: "Busco equipo para el proyecto de programación.", side: "right" },
  { text: "¿Ya salieron los horarios del semestre?", side: "left" },
  { text: "¿Qué ruta llega a la facultad?", side: "right" },
  { text: "Intercambio libro de cálculo.", side: "left" },
  { text: "¿Qué tal está la clase de bases de datos?", side: "right" },
  { text: "Nos vemos en la biblioteca.", side: "left" },
  { text: "¿Quién va al evento del viernes?", side: "right" },
  { text: "Tengo apuntes de álgebra para compartir.", side: "left" },
  { text: "¿Hay espacio en el taller del jueves?", side: "right" },
  { text: "¿Alguien sabe si abren la cafetería hoy?", side: "left" },
  { text: "Nos falta una persona para el equipo.", side: "right" },
];

function AppLogo({ className = "" }: { className?: string }) {
  return (
    <span aria-label="UABC.app" className={`phantom-app-logo ${className}`} role="img">
      <img alt="" height="778" src="/uabc-app-logo-white.png" width="2020" />
    </span>
  );
}

function ArrowUpRightIcon() {
  return (
    <svg aria-hidden="true" fill="none" viewBox="0 0 24 24">
      <path
        d="M7 17 17 7m0 0H9m8 0v8"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2.2"
      />
    </svg>
  );
}

function ShuffleIcon() {
  return (
    <svg aria-hidden="true" fill="none" viewBox="0 0 24 24">
      <path
        d="M16 3h5v5M4 20l6.5-6.5M21 3l-7.5 7.5M4 4h2.5c2.2 0 3.7 1 5 3M16 21h5v-5M13.5 13.5l2.2 2.8c.9 1.1 2.1 1.7 3.5 1.7H21"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
    </svg>
  );
}

function ArrowLeftIcon() {
  return (
    <svg aria-hidden="true" fill="none" viewBox="0 0 24 24">
      <path
        d="m15 18-6-6 6-6"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2.3"
      />
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg aria-hidden="true" fill="none" viewBox="0 0 24 24">
      <path
        d="m9 18 6-6-6-6"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2.3"
      />
    </svg>
  );
}

function getStageProgress(value: number, start: number, end: number) {
  return Math.min(1, Math.max(0, (value - start) / (end - start)));
}

function easeOutBack(value: number) {
  const c1 = 1.70158;
  const c3 = c1 + 1;

  return 1 + c3 * Math.pow(value - 1, 3) + c1 * Math.pow(value - 1, 2);
}

function getTitleOpacity(value: number) {
  if (value < 0.34) {
    return getStageProgress(value, 0, 0.34) * 0.09;
  }

  if (value < 0.72) {
    return 0.09 + getStageProgress(value, 0.34, 0.72) * 0.34;
  }

  return 0.43 + getStageProgress(value, 0.72, 1) * 0.57;
}

const tradingCards = [
  { title: "Generador", description: "Elige materias y crea horarios sin choques." },
  { title: "Recalcula", description: "Si se llena el grupo que querías, recalcula tu horario." },
  { title: "Prioridad", description: "Ordena a tus profesores por preferencia." },
  { title: "Reseñas", description: "Comparte tu experiencia después de cursar." },
  { title: "Comunidad", description: "Encuentra lo que pasa en tu campus." },
] as const;

const rankingCampuses = ["Tijuana", "Mexicali", "Ensenada"] as const;

export function MirageNav({ forceDark = false, onGreen = false, onLoginClick = () => {} }: { forceDark?: boolean; onGreen?: boolean; onLoginClick?: (event: MouseEvent<HTMLAnchorElement>) => void }) {
  const navRef = useRef<HTMLElement | null>(null);
  const itemRefs = useRef<Array<HTMLLIElement | null>>([]);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [menuDirection, setMenuDirection] = useState<"left" | "right" | "none">("none");
  const [menuMetrics, setMenuMetrics] = useState({ height: 0, left: 0, width: 148 });

  const activeItem = activeIndex === null ? null : navItems[activeIndex];
  const activeMenu = activeItem?.menu ?? [];

  function keepOpen() {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = null;
  }

  function scheduleClose() {
    keepOpen();
    closeTimer.current = setTimeout(() => setActiveIndex(null), 110);
  }

  function openMenu(index: number) {
    keepOpen();
    if (!navItems[index].menu) {
      setActiveIndex(null);
      setMenuDirection("none");
      return;
    }

    setMenuDirection(
      activeIndex === null || activeIndex === index
        ? "none"
        : activeIndex < index ? "left" : "right",
    );
    setActiveIndex(index);
  }

  useLayoutEffect(() => {
    if (activeIndex === null || !navRef.current) return;
    const activeElement = itemRefs.current[activeIndex];
    if (!activeElement) return;

    const navRect = navRef.current.getBoundingClientRect();
    const itemRect = activeElement.getBoundingClientRect();
    setMenuMetrics({
      height: activeMenu.length * 37 + 24,
      left: itemRect.left - navRect.left + itemRect.width / 2,
      width: Math.max(148, Math.min(220, (activeItem?.label.length ?? 0) * 12 + 112)),
    });
  }, [activeIndex, activeItem?.label, activeMenu.length]);

  useEffect(() => () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  }, []);

  return (
    <header
      className="phantom-pill-header"
      data-theme={forceDark ? "dark" : "light"}
      data-green={onGreen ? "true" : "false"}
    >
      <div className="phantom-header-bar">
        <a aria-label="UABC.app, inicio" className="phantom-brand" data-cuelume-hover="" data-cuelume-navigate="" href="/">
          <img alt="" height="778" src="/uabc-app-logo-white.png" width="2020" />
        </a>

        <nav
          aria-label="Primary"
          className="phantom-pill-nav"
          onMouseEnter={keepOpen}
          onMouseLeave={scheduleClose}
          ref={navRef}
        >
          <ul>
            {navItems.map((item, index) => (
              <li
                className="phantom-pill-item"
                key={item.label}
                onFocus={() => openMenu(index)}
                onMouseEnter={() => openMenu(index)}
                ref={(node) => { itemRefs.current[index] = node; }}
              >
                <a
                  aria-expanded={activeIndex === index}
                  className="phantom-pill-link"
                  data-cuelume-hover=""
                  data-cuelume-open={item.menu ? "" : undefined}
                  data-cuelume-navigate={item.menu ? undefined : ""}
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  onClick={(event) => {
                    if (item.menu) {
                      event.preventDefault();
                      openMenu(index);
                    } else {
                      setActiveIndex(null);
                    }
                  }}
                >
                  <span>{item.label}</span>
                  {item.menu && (
                    <span className="phantom-chevron" aria-hidden="true">
                      <svg fill="none" viewBox="0 0 24 24"><path d="M20 9L12 17L4 9" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" /></svg>
                    </span>
                  )}
                </a>
              </li>
            ))}
          </ul>

          <div
            className="phantom-pill-menu"
            data-direction={menuDirection}
            data-open={activeMenu.length > 0}
            onMouseEnter={keepOpen}
            style={{
              height: `${menuMetrics.height}px`,
              left: `${menuMetrics.left}px`,
              width: `${menuMetrics.width}px`,
            }}
          >
            <div className="phantom-pill-menu-content" key={activeItem?.label}>
              {activeMenu.map((link) => (
                <a data-cuelume-hover="" data-cuelume-navigate="" href={link.href} key={link.label} onClick={() => setActiveIndex(null)}>{link.label}</a>
              ))}
            </div>
          </div>
        </nav>

        <div className="phantom-header-actions">
          <Link className="phantom-discord-button" data-cuelume-hover="" data-cuelume-navigate="" href={LOGIN_HREF} onClick={onLoginClick}>
            <LogIn aria-hidden="true" size={16} strokeWidth={1.8} />
            Log in
          </Link>
        </div>
      </div>
    </header>
  );
}

function handleDirectionalBounce(event: PointerEvent<HTMLElement>) {
  const card = event.currentTarget;
  if (event.buttons || card.classList.contains("is-hover-bouncing")) return;
  const rect = card.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width - 0.5;
  const y = (event.clientY - rect.top) / rect.height - 0.5;
  let hoverX = x < -0.18 ? 12 : x > 0.18 ? -12 : 0;
  let hoverY = y < -0.18 ? 12 : y > 0.18 ? -12 : 0;

  if (hoverX !== 0 && hoverY === 0) hoverY = 4;

  if (hoverX === 0 && hoverY === 0) {
    if (Math.abs(x) > Math.abs(y)) {
      hoverX = x < 0 ? 12 : -12;
      hoverY = 4;
    } else {
      hoverY = y < 0 ? 12 : -12;
    }
  }

  card.style.setProperty("--card-hover-x", `${hoverX}px`);
  card.style.setProperty("--card-hover-y", `${hoverY}px`);
  card.classList.add("is-hover-bouncing");
}

function handleBounceEnd(event: React.AnimationEvent<HTMLElement>) {
  if (event.animationName === "phantom-card-direction-bounce") {
    event.currentTarget.classList.remove("is-hover-bouncing");
  }
}

function TradingCardsSection({
  cardsWindowRef,
  cardsSectionRef,
  isDark,
}: {
  cardsWindowRef: RefObject<HTMLDivElement | null>;
  cardsSectionRef: RefObject<HTMLElement | null>;
  isDark: boolean;
}) {
  const dragStartX = useRef(0);
  const dragStartY = useRef(0);
  const lastDragY = useRef(0);
  const dragAxis = useRef<"horizontal" | "vertical" | null>(null);
  const dragSamples = useRef<Array<{ x: number; time: number }>>([]);
  const hasOpenedCards = useRef(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [openProgress, setOpenProgress] = useState(0);
  const [viewportWidth, setViewportWidth] = useState(1440);

  useEffect(() => {
    function selectLinkedCard() {
      const index = tradingCards.findIndex((card) => `#feature-${card.title.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")}` === window.location.hash);
      if (index < 0) return;
      hasOpenedCards.current = true;
      setOpenProgress(1);
      setActiveIndex(index);
      cardsSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    selectLinkedCard();
    window.addEventListener("hashchange", selectLinkedCard);
    return () => window.removeEventListener("hashchange", selectLinkedCard);
  }, [cardsSectionRef]);

  useEffect(() => {
    let frame = 0;

    function updateCardsProgress() {
      frame = 0;

      if (!cardsSectionRef.current) {
        return;
      }

      const rect = cardsSectionRef.current.getBoundingClientRect();
      const nextProgress = Math.min(
        1,
        Math.max(0, (window.innerHeight * 0.42 - rect.top) / (window.innerHeight * 0.36)),
      );
      if (nextProgress >= 0.98) {
        hasOpenedCards.current = true;
      }

      setViewportWidth(window.innerWidth);
      setOpenProgress(hasOpenedCards.current ? 1 : Number(nextProgress.toFixed(3)));
    }

    function requestUpdate() {
      if (frame) {
        return;
      }

      frame = window.requestAnimationFrame(updateCardsProgress);
    }

    updateCardsProgress();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);

    return () => {
      if (frame) {
        window.cancelAnimationFrame(frame);
      }

      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
    };
  }, [cardsSectionRef]);

  function moveCards(direction: -1 | 1) {
    setActiveIndex((currentIndex) =>
      Math.min(tradingCards.length - 1, Math.max(0, currentIndex + direction)),
    );
  }

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    dragStartX.current = event.clientX;
    dragStartY.current = event.clientY;
    lastDragY.current = event.clientY;
    dragAxis.current = null;
    dragSamples.current = [{ x: event.clientX, time: performance.now() }];
    setDragOffset(0);
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!event.currentTarget.hasPointerCapture(event.pointerId)) {
      return;
    }

    const deltaX = event.clientX - dragStartX.current;
    const deltaY = event.clientY - dragStartY.current;

    if (!dragAxis.current) {
      if (Math.max(Math.abs(deltaX), Math.abs(deltaY)) < 6) return;
      dragAxis.current = Math.abs(deltaY) > Math.abs(deltaX) ? "vertical" : "horizontal";
      setIsDragging(dragAxis.current === "horizontal");
    }

    if (dragAxis.current === "vertical") {
      if (event.pointerType === "mouse") window.scrollBy(0, lastDragY.current - event.clientY);
      lastDragY.current = event.clientY;
      return;
    }

    const now = performance.now();
    dragSamples.current.push({ x: event.clientX, time: now });
    dragSamples.current = dragSamples.current.filter((sample) => now - sample.time <= 120);

    const cardStep = window.innerWidth <= 900 ? 300 : 500;
    const minOffset = -(tradingCards.length - 1 - activeIndex) * cardStep;
    const maxOffset = activeIndex * cardStep;
    setDragOffset(Math.max(minOffset, Math.min(maxOffset, deltaX)));
  }

  function handlePointerUp(event: PointerEvent<HTMLDivElement>) {
    if (!event.currentTarget.hasPointerCapture(event.pointerId)) {
      return;
    }

    const finalOffset = event.clientX - dragStartX.current;
    const wasHorizontal = dragAxis.current === "horizontal";
    const now = performance.now();
    const samples = dragSamples.current;
    const firstSample = samples[0];
    const lastSample = samples[samples.length - 1];
    const velocity = lastSample && firstSample && now - lastSample.time < 80
      ? (lastSample.x - firstSample.x) / Math.max(1, lastSample.time - firstSample.time)
      : 0;
    dragAxis.current = null;
    dragSamples.current = [];
    event.currentTarget.releasePointerCapture(event.pointerId);
    setIsDragging(false);
    setDragOffset(0);

    if (wasHorizontal) {
      const cardStep = window.innerWidth <= 900 ? 300 : 500;
      const momentum = Math.max(-cardStep * 1.75, Math.min(cardStep * 1.75, velocity * 220));
      const projectedOffset = finalOffset + momentum;
      if (Math.abs(projectedOffset) >= 64) {
        const cardsMoved = Math.max(1, Math.round(Math.abs(projectedOffset) / cardStep));
        const nextIndex = Math.max(0, Math.min(tradingCards.length - 1, activeIndex + Math.sign(-projectedOffset) * cardsMoved));
        if (nextIndex !== activeIndex) {
          play("navigate", { theme: "bubble", emphasis: "subtle", direction: nextIndex < activeIndex ? "back" : "forward" });
          setActiveIndex(nextIndex);
        }
      }
    }
  }

  function handlePointerCancel(event: PointerEvent<HTMLDivElement>) {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    dragAxis.current = null;
    dragSamples.current = [];
    setIsDragging(false);
    setDragOffset(0);
  }

  const isMobile = viewportWidth <= 900;
  const cardWidth = isMobile ? 282 : 468;
  const cardGap = isMobile ? 18 : 32;
  const railPadding = isMobile ? 12 : 220;
  const cardStep = cardWidth + cardGap;
  const firstFinalCenter = railPadding + cardWidth / 2;
  const stackCenter = viewportWidth / 2;
  const closedProgress = Math.max(0, 1 - easeOutBack(openProgress));
  const carouselReady = openProgress > 0.55 ? 1 : openProgress / 0.55;
  const carouselOffset = (-activeIndex * cardStep + dragOffset) * carouselReady;

  return (
    <section
      className="phantom-trading-cards-section"
      data-theme={isDark ? "dark" : "light"}
      id="feature-cards"
      ref={cardsSectionRef}
      style={
        {
          "--cards-open": openProgress,
          "--rail-x": `${carouselOffset}px`,
        } as CSSProperties
      }
    >
      <div className="phantom-cards-sticky">
        <div className="phantom-cards-controls">
          <div className="phantom-tools-chip">
            <ShuffleIcon />
            <span>Funciones</span>
          </div>

          <div className="phantom-tools-arrows">
            <button
              aria-label="Previous card"
              data-cuelume-hover=""
              data-cuelume-navigate=""
              disabled={activeIndex === 0}
              onClick={() => moveCards(-1)}
              type="button"
            >
              <ArrowLeftIcon />
            </button>
            <button
              aria-label="Next card"
              data-cuelume-hover=""
              data-cuelume-navigate=""
              disabled={activeIndex === tradingCards.length - 1}
              onClick={() => moveCards(1)}
              type="button"
            >
              <ArrowRightIcon />
            </button>
          </div>
        </div>

        <div
          className="phantom-trading-window"
          data-dragging={isDragging}
          onPointerCancel={handlePointerCancel}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          ref={cardsWindowRef}
        >
          <div className="phantom-trading-rail">
            {tradingCards.map((card, index) => {
              const stackX =
                (stackCenter + index * (isMobile ? 12 : 24) -
                  (firstFinalCenter + index * cardStep)) *
                closedProgress;
              const stackY = -Math.min(index, 5) * (isMobile ? 5 : 7) * closedProgress;
              const stackScale = 1 - Math.min(index, 5) * 0.025 * closedProgress;
              const stackRotate = Math.min(index, 5) * 1.25 * closedProgress;

              return (
                <div
                  className="phantom-feature-card-shell"
                  key={card.title}
                  style={
                    {
                      "--card-stack-rotate": `${stackRotate}deg`,
                      "--card-stack-scale": stackScale,
                      "--card-stack-x": `${stackX}px`,
                      "--card-stack-y": `${stackY}px`,
                      zIndex: tradingCards.length - index,
                    } as CSSProperties
                  }
                >
                  <Card
                    className={`phantom-feature-card ${cardStyles.card}`}
                    data-art="video"
                    data-cuelume-hover=""
                    onAnimationEnd={handleBounceEnd}
                    onPointerEnter={handleDirectionalBounce}
                    style={
                      {
                        "--card-hover-x": "0px",
                        "--card-hover-y": "0px",
                      } as CSSProperties
                    }
                  >
                    <div className={`${cardStyles.copy} phantom-feature-video-copy`}>
                      <Typography type="h3">{card.title}</Typography>
                      <Typography type="body-sm">{card.description}</Typography>
                    </div>
                    <div className="phantom-feature-video-frame">
                      <video
                        aria-hidden="true"
                        autoPlay
                        className="phantom-feature-video"
                        disablePictureInPicture
                        loop
                        muted
                        playsInline
                        poster={index === 3 ? "/landing-resenas-poster.jpg" : index === 2 ? "/landing-prioridad-poster.jpg" : index === 1 ? "/landing-recalcula-v3-poster.jpg" : "/landing-generador-v2-poster.jpg"}
                        preload="metadata"
                        src={index === 3 ? "/landing-resenas.mp4" : index === 2 ? "/landing-prioridad.mp4" : index === 1 ? "/landing-recalcula-v3.mp4" : "/landing-generador-v2.mp4"}
                      />
                    </div>
                  </Card>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function SecurityRevealSection({
  cardsWindowRef,
  isDark,
}: {
  cardsWindowRef: RefObject<HTMLDivElement | null>;
  isDark: boolean;
}) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    let frame = 0;

    function updateProgress() {
      frame = 0;

      if (!cardsWindowRef.current || !sectionRef.current) {
        return;
      }

      const cardsRect = cardsWindowRef.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const nextProgress = Math.min(
        3,
        Math.max(
          0,
          (viewportHeight * 0.77 - cardsRect.bottom) / (viewportHeight * 0.36),
        ),
      );

      setScrollProgress(Number(nextProgress.toFixed(3)));
    }

    function requestUpdate() {
      if (frame) {
        return;
      }

      frame = window.requestAnimationFrame(updateProgress);
    }

    updateProgress();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);

    return () => {
      if (frame) {
        window.cancelAnimationFrame(frame);
      }

      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
    };
  }, [cardsWindowRef]);

  const titleProgress = getStageProgress(scrollProgress, 0.12, 1.05);
  const buttonProgress = getStageProgress(scrollProgress, 0.3, 1.22);
  const settleProgress = getStageProgress(scrollProgress, 0, 1);
  const revealStyle = {
    "--security-copy-y": `${-180 + 52 * settleProgress + 128 * settleProgress * settleProgress}px`,
    "--security-button-opacity": buttonProgress,
    "--security-button-scale": 0.96 + buttonProgress * 0.04,
    "--security-button-y": `${(1 - buttonProgress) * 8}px`,
    "--security-title-opacity": getTitleOpacity(Math.sqrt(titleProgress)),
    "--security-title-scale": 0.9 + titleProgress * 0.1,
    "--security-title-y": `${(1 - titleProgress) * 8}px`,
  } as CSSProperties;

  return (
    <section className="phantom-security-section" data-theme={isDark ? "dark" : "light"} id="benefits" ref={sectionRef} style={revealStyle}>
      <div className="phantom-security-sticky">
        <div className="phantom-security-copy">
          <Typography type="h2">
            <span className="phantom-security-line phantom-security-line-ranking">
              <span>Ve el</span>
              <span>ranking</span>
              <LuStar aria-hidden="true" className="phantom-ranking-star" />
              <span>de</span>
            </span>
            <span className="phantom-security-line">
              <span>tus</span>
              <LuGraduationCap aria-hidden="true" className="phantom-ranking-icon" />
              <span>profesores.</span>
            </span>
          </Typography>

          <a className="phantom-security-link" data-cuelume-hover="" data-cuelume-navigate="" href="#ranking">
            Ver ranking
            <ArrowUpRightIcon />
          </a>
        </div>
      </div>
    </section>
  );
}

function RankingSection({ isLight, rankingPreview }: { isLight: boolean; rankingPreview: LandingRankingPreview }) {
  return (
    <section className="phantom-pricing-section" data-theme={isLight ? "light" : "dark"} id="ranking">
      <div className="phantom-pricing-inner">
        <div className="phantom-pricing-heading">
          <Typography type="body-sm">Profesores</Typography>
          <Typography type="h2">Ranking por campus.</Typography>
        </div>
        <div className="phantom-pricing-grid">
          {rankingCampuses.map((campus) => (
            <Card className="phantom-feature-card phantom-ranking-card" key={campus}>
              <div className="phantom-ranking-card-header">
                <Typography type="h3">{campus}</Typography>
              </div>
              <ScrollShadow className="phantom-ranking-list" size={16}>
                <ListBox aria-label={`Profesores de ${campus}`} className="phantom-ranking-listbox">
                  {rankingPreview[campus].map((teacher, index) => (
                    <ListBox.Item aria-label={`Puesto ${index + 1}: ${teacher.name}, ${teacher.rating_10.toFixed(1)} de 10`} className="phantom-ranking-teacher" data-cuelume-hover="" id={`${campus}-${teacher.id}`} key={`${campus}-${teacher.id}`} textValue={teacher.name}>
                      <span aria-hidden="true" className="phantom-ranking-position" data-medal={index < 3 ? ["gold", "silver", "bronze"][index] : undefined}>{index + 1}</span>
                      <Avatar size="sm"><Avatar.Image src={defaultAvatarFor(teacher.name)} alt="" /><Avatar.Fallback /></Avatar>
                      <span className="phantom-ranking-identity"><Label>{teacher.name}</Label><Description>{teacher.rating_count} {teacher.rating_count === 1 ? "Valoración" : "Valoraciones"}</Description></span>
                      <span className="phantom-ranking-stars" aria-label={`${(teacher.rating_10 / 2).toFixed(1)} de 5 estrellas`}>
                        {Array.from({ length: 5 }, (_, star) => {
                          const filled = star < Math.round(teacher.rating_10 / 2);
                          return <Star className={filled ? "phantom-ranking-star-filled" : undefined} fill={filled ? "currentColor" : "none"} key={star} size={14} strokeWidth={1.6} />;
                        })}
                      </span>
                    </ListBox.Item>
                  ))}
                </ListBox>
              </ScrollShadow>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalRevealSection({
  introRef,
  isLight,
  onLoginClick,
}: {
  introRef: RefObject<HTMLParagraphElement | null>;
  isLight: boolean;
  onLoginClick: (event: MouseEvent<HTMLAnchorElement>) => void;
}) {
  return (
    <section className="phantom-final-section" data-theme={isLight ? "light" : "dark"} id="get-started">
      <div className="phantom-final-copy">
        <p ref={introRef}>
          No te pierdas nada de lo que pasa en la{" "}
          <span aria-label="UABC" className="phantom-final-uabc-mark" role="img">
            <img alt="" height="778" src="/uabc-app-logo-white.png" width="2020" />
          </span>
          .
        </p>
        <h2>¡Empieza ahora!</h2>
        <Link data-cuelume-hover="" data-cuelume-navigate="" href={REGISTER_HREF} onClick={onLoginClick}>
          Regístrate
          <LuArrowUpRight aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}

export default function Home({ rankingPreview }: { rankingPreview: LandingRankingPreview }) {
  const router = useRouter();
  const [leavingForLogin, setLeavingForLogin] = useState(false);
  const loginTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastHoverSoundAt = useRef(0);
  const heroSectionRef = useRef<HTMLElement | null>(null);
  const heroCardRef = useRef<HTMLDivElement | null>(null);
  const cardsWindowRef = useRef<HTMLDivElement | null>(null);
  const cardsSectionRef = useRef<HTMLElement | null>(null);
  const finalIntroRef = useRef<HTMLParagraphElement | null>(null);
  const [cardsDark, setCardsDark] = useState(false);
  const [pricingLight, setPricingLight] = useState(false);
  const [heroProgress, setHeroProgress] = useState(0);

  useEffect(() => () => {
    if (loginTimerRef.current) clearTimeout(loginTimerRef.current);
  }, []);

  function handleLoginClick(event: MouseEvent<HTMLAnchorElement>) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (leavingForLogin) return;
    const destination = event.currentTarget.getAttribute("href") ?? LOGIN_HREF;
    const go = () => {
      if (/^https?:\/\//i.test(destination)) {
        window.location.assign(destination);
        return;
      }
      router.push(destination);
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      go();
      return;
    }
    setLeavingForLogin(true);
    loginTimerRef.current = setTimeout(go, 380);
  }

  useEffect(() => {
    let frame = 0;

    function updateHero() {
      frame = 0;
      const section = heroSectionRef.current;
      const card = heroCardRef.current;
      if (!section || !card) return;

      const sectionRect = section.getBoundingClientRect();
      const cardTop = Number.parseFloat(window.getComputedStyle(card).top) || 0;
      const travel = Math.max(1, sectionRect.height - card.offsetHeight - cardTop);
      const nextProgress = Math.min(1, Math.max(0, -sectionRect.top / travel));
      setHeroProgress((current) => Math.abs(current - nextProgress) < 0.002 ? current : nextProgress);
    }

    function requestUpdate() {
      if (!frame) frame = window.requestAnimationFrame(updateHero);
    }

    updateHero();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
    };
  }, []);

  useEffect(() => {
    let frame = 0;

    function updateTheme() {
      frame = 0;
      const cardsRect = cardsSectionRef.current?.getBoundingClientRect();
      const finalIntroRect = finalIntroRef.current?.getBoundingClientRect();
      const nextCardsDark = Boolean(cardsRect && -cardsRect.top >= window.innerHeight * 0.18);
      const nextPricingLight = Boolean(finalIntroRect && finalIntroRect.top <= window.innerHeight - 12);
      setCardsDark((current) => current === nextCardsDark ? current : nextCardsDark);
      setPricingLight((current) => current === nextPricingLight ? current : nextPricingLight);
    }

    function requestUpdate() {
      if (frame) return;
      frame = window.requestAnimationFrame(updateTheme);
    }

    updateTheme();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
    };
  }, []);

  const isDark = cardsDark && !pricingLight;

  function handleLandingHover(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;
    const target = event.target;
    if (!(target instanceof Element)) return;

    const item = target.closest("[data-cuelume-hover]");
    if (!item || !event.currentTarget.contains(item)) return;
    if (event.relatedTarget instanceof Node && item.contains(event.relatedTarget)) return;
    if (item.matches(":disabled, [aria-disabled='true']")) return;

    const now = performance.now();
    if (now - lastHoverSoundAt.current < 250) return;
    lastHoverSoundAt.current = now;
    play("select", { theme: "bubble", emphasis: "subtle" });
  }

  return (
    <main className="phantom-page" data-leaving={leavingForLogin ? "true" : "false"} data-theme={isDark ? "dark" : "light"} onPointerOver={handleLandingHover}>
      <MirageNav forceDark={isDark} onGreen={pricingLight} onLoginClick={handleLoginClick} />

      <section className="phantom-hero-section" ref={heroSectionRef}>
        <div className="phantom-hero-card" ref={heroCardRef}>
          <div className="phantom-hero-copy">
            <h1><span className="phantom-hero-question-mark">¿</span>Qué está pasando en la UABC<span className="phantom-hero-question-mark phantom-hero-question-mark-end">?</span></h1>
          </div>
          <div className="phantom-hero-messages" aria-label="Ejemplos de conversaciones de la comunidad">
            {heroMessages.map((message, index) => {
              const progress = getStageProgress(heroProgress, 0.04 + index * 0.067, 0.2 + index * 0.067);
              const bounce = easeOutBack(progress);
              const direction = message.side === "left" ? -1 : 1;
              return (
                <div
                  className={`phantom-hero-message phantom-hero-message-${index + 1}`}
                  data-side={message.side}
                  key={message.text}
                  style={{ opacity: Math.min(1, progress * 2.5), transform: `translate3d(${direction * (1 - bounce) * 110}px, ${(1 - bounce) * 8}px, 0) rotate(${direction * (1 - bounce) * -3}deg) scale(${0.92 + bounce * 0.08})` }}
                >
                  {message.text}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <TradingCardsSection
        cardsWindowRef={cardsWindowRef}
        cardsSectionRef={cardsSectionRef}
        isDark={isDark}
      />

      <SecurityRevealSection cardsWindowRef={cardsWindowRef} isDark={isDark} />
      <RankingSection isLight={pricingLight} rankingPreview={rankingPreview} />
      <FinalRevealSection introRef={finalIntroRef} isLight={pricingLight} onLoginClick={handleLoginClick} />

      <section className="phantom-footer-shell">
        <div className="phantom-card">
          <div className="phantom-logo-slot" role="img" aria-label="UABC.app">
            <img alt="" height="778" src="/uabc-app-logo-white.png" width="2020" />
          </div>

          <form className="phantom-newsletter">
            <input
              aria-label="Correo electrónico"
              className="phantom-email"
              data-cuelume-type=""
              placeholder="Ingresa tu correo"
              suppressHydrationWarning
              type="email"
            />
            <div className="phantom-newsletter-row">
              <p>Suscríbete a nuestro boletín.</p>
              <button data-cuelume-hover="" data-cuelume-tap="" type="button">Suscribirme</button>
            </div>
          </form>

          <nav className="phantom-columns" aria-label="Pie de página">
            {columns.map((column) => (
              <div className="phantom-column" key={column.title}>
                <h2>{column.title}</h2>
                <ul>
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <a data-cuelume-hover="" data-cuelume-navigate="" href={link.href} rel={column.title === "Redes" ? "noopener noreferrer" : undefined} target={column.title === "Redes" ? "_blank" : undefined}>
                        {column.title === "Redes" && <DiscordMark className="phantom-social-mark" />}
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          <a className="phantom-status" data-cuelume-hover="" href="/status/uptime">
            <span />
            Operativo
          </a>
        </div>

        <div className="phantom-legal">
          <p>{"\u00A9 UABC.app 2026"}</p>
          <div>
            <a href="/terms">Términos</a>
            <a href="/privacy">Privacidad</a>
            <a href="/privacy#cookies">Cookies</a>
          </div>
        </div>
      </section>
    </main>
  );
}
