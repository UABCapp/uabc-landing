"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { MirageNav } from "./landing";
import "./account-system-blog.css";

const phases = [
  {
    id: "correo",
    label: "Correo",
    title: "El correo solo demuestra que la dirección es de la UABC",
    body: "Escribes lo que va antes de @uabc.edu.mx. Si el dominio no es ese, el registro se detiene. No abrimos el buzón y no pedimos la contraseña del correo.",
  },
  {
    id: "codigo",
    label: "Código",
    title: "Un código comprueba que el buzón es tuyo",
    body: "Llega un código de seis dígitos. Tienes diez minutos y cinco intentos. En la base queda un hash, no el código. Si lo escribes bien, se borra.",
  },
  {
    id: "contrasena",
    label: "Contraseña",
    title: "La contraseña se crea en esta página",
    body: "Inventas una de al menos ocho caracteres y la confirmas. Es de UABC.app. La del portal y la del correo no se piden. Guardamos un hash scrypt con sal.",
  },
  {
    id: "sesion",
    label: "Sesión",
    title: "La sesión es de este sitio",
    body: "El navegador guarda una cookie por catorce días. El JavaScript de la página no la lee. En producción viaja solo por HTTPS. En el servidor queda un hash.",
  },
] as const;

const codeDigits = ["4", "8", "2", "9", "1", "7"];
const mailLocal = "tu.nombre";

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function pinTravel(pin: HTMLElement) {
  const total = Math.max(pin.offsetHeight - window.innerHeight, 0);
  const scrolled = Math.min(Math.max(-pin.getBoundingClientRect().top, 0), total);
  const progress = total > 0 ? scrolled / total : 0;
  return { total, scrolled, progress, exact: progress * (phases.length - 1) };
}

function useTicks(play: boolean, count: number, ms: number) {
  const [tick, setTick] = useState(count);

  useLayoutEffect(() => {
    if (!play || prefersReducedMotion()) {
      setTick(count);
      return;
    }
    setTick(0);
    let current = 0;
    const id = window.setInterval(() => {
      current += 1;
      setTick(current);
      if (current >= count) window.clearInterval(id);
    }, ms);
    return () => window.clearInterval(id);
  }, [play, count, ms]);

  return tick;
}

function Caret() {
  return <i className="ab-caret" aria-hidden="true" />;
}

function PhaseVisual({ id, play }: { id: (typeof phases)[number]["id"]; play: boolean }) {
  if (id === "correo") return <MailVisual play={play} />;
  if (id === "codigo") return <CodeVisual play={play} />;
  if (id === "contrasena") return <PasswordVisual play={play} />;
  return (
    <div className="ab-contrast" data-play={play || undefined}>
      <p><span>Cookie del sitio</span><strong>14 días</strong></p>
      <p><span>En el servidor</span><strong>Hash de la sesión</strong></p>
      <p><span>Portal de UABC</span><strong>No participa</strong></p>
    </div>
  );
}

function MailVisual({ play }: { play: boolean }) {
  const tick = useTicks(play, mailLocal.length, 55);
  const typed = mailLocal.slice(0, tick);
  const done = tick >= mailLocal.length;
  return (
    <p className="ab-mail" aria-hidden="true">
      <span>{typed}{play && !done && <Caret />}</span>
      <b data-show={done || undefined}>@uabc.edu.mx</b>
    </p>
  );
}

function CodeVisual({ play }: { play: boolean }) {
  const tick = useTicks(play, codeDigits.length, 140);
  return (
    <div>
      <p className="ab-digits" aria-hidden="true">
        {codeDigits.map((digit, index) => (
          <span
            key={index}
            data-on={index < tick || undefined}
            data-caret={play && index === tick || undefined}
          >
            {index < tick ? digit : null}
          </span>
        ))}
      </p>
      <p className="ab-visual-note">El código vence en 10 minutos</p>
    </div>
  );
}

function PasswordVisual({ play }: { play: boolean }) {
  const tick = useTicks(play, 8, 70);
  const done = tick >= 8;
  return (
    <div className="ab-password">
      <p className="ab-pass" aria-hidden="true">
        {"••••••••".slice(0, tick)}
        {play && !done && <Caret />}
      </p>
      {done && (
        <div className="ab-contrast" data-play="true">
          <p><span>Contraseña de UABC</span><strong>No se pide</strong></p>
          <p><span>Contraseña de UABC.app</span><strong>La creas aquí</strong></p>
        </div>
      )}
    </div>
  );
}

export function AccountSystemBlog() {
  const pinRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef(0);
  const animatingRef = useRef(false);
  const [active, setActive] = useState(0);
  const [live, setLive] = useState(false);
  const [showShot, setShowShot] = useState(true);

  function goToPhase(index: number) {
    const pin = pinRef.current;
    if (!pin) return;
    const next = Math.max(0, Math.min(phases.length - 1, index));
    activeRef.current = next;
    animatingRef.current = true;
    setActive(next);
    const { total } = pinTravel(pin);
    const top = window.scrollY + pin.getBoundingClientRect().top + (total * next) / (phases.length - 1);
    window.scrollTo({ top, behavior: prefersReducedMotion() ? "auto" : "smooth" });
    window.setTimeout(() => {
      animatingRef.current = false;
    }, prefersReducedMotion() ? 40 : 900);
  }

  const goRef = useRef(goToPhase);
  goRef.current = goToPhase;

  useEffect(() => {
    const pin = pinRef.current;
    const stage = stageRef.current;
    if (!pin || !stage) return;

    const phaseCount = phases.length;
    let frame = 0;

    const metrics = () => pinTravel(pin);

    const update = () => {
      frame = 0;
      const { progress, exact } = metrics();
      stage.style.setProperty("--ab-p", progress.toFixed(4));
      if (animatingRef.current) return;
      const index = Math.round(exact);
      activeRef.current = index;
      setActive((current) => (current === index ? current : index));
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    const stuck = () => {
      const rect = pin.getBoundingClientRect();
      return rect.top <= 4 && rect.bottom >= window.innerHeight - 4;
    };

    const markLive = () => setLive(stuck());

    let wheelLock = false;
    const entering = () => {
      const top = pin.getBoundingClientRect().top;
      return top > 8 && top < window.innerHeight * 0.7;
    };
    const snap = (index: number) => {
      if (wheelLock || animatingRef.current) return;
      wheelLock = true;
      goRef.current(index);
      window.setTimeout(() => {
        wheelLock = false;
      }, 720);
    };
    const onWheel = (event: WheelEvent) => {
      if (prefersReducedMotion()) return;
      const dominantY = Math.abs(event.deltaY) >= Math.abs(event.deltaX);
      const delta = dominantY ? event.deltaY : event.deltaX;
      if (Math.abs(delta) < 8) return;
      const down = delta > 0;
      if (!stuck()) {
        if (down && entering()) {
          event.preventDefault();
          snap(0);
        }
        return;
      }
      const { exact } = metrics();
      const current = activeRef.current;
      const next = down
        ? Math.min(phaseCount - 1, Math.floor(exact + 0.08) + 1)
        : Math.max(0, Math.ceil(exact - 0.08) - 1);
      const leaving = next === current && ((down && current === phaseCount - 1) || (!down && current === 0));
      if (leaving) return;
      event.preventDefault();
      snap(next);
    };

    let touchStart = 0;
    const onTouchStart = (event: TouchEvent) => {
      touchStart = event.touches[0]?.clientY ?? 0;
    };
    const onTouchMove = (event: TouchEvent) => {
      if (prefersReducedMotion()) return;
      const y = event.touches[0]?.clientY ?? touchStart;
      const down = touchStart - y > 0;
      if (!stuck()) {
        if (down && entering() && event.cancelable) event.preventDefault();
        return;
      }
      const current = activeRef.current;
      const leaving = (down && current === phaseCount - 1) || (!down && current === 0);
      if (!leaving && event.cancelable) event.preventDefault();
    };
    const onTouchEnd = (event: TouchEvent) => {
      if (prefersReducedMotion()) return;
      const y = event.changedTouches[0]?.clientY ?? touchStart;
      const delta = touchStart - y;
      if (Math.abs(delta) < 28) return;
      const down = delta > 0;
      if (!stuck()) {
        if (down && entering()) goRef.current(0);
        return;
      }
      const current = activeRef.current;
      const next = down ? current + 1 : current - 1;
      if (next < 0 || next > phaseCount - 1) return;
      goRef.current(next);
    };

    const onScrollEnd = () => {
      if (animatingRef.current) return;
      if (!stuck()) {
        if (entering()) goRef.current(0);
        return;
      }
      const { exact } = metrics();
      const nearest = Math.round(exact);
      if (Math.abs(exact - nearest) > 0.04) goRef.current(nearest);
    };

    update();
    markLive();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("scroll", markLive, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("scrollend", onScrollEnd);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("scroll", markLive);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("scrollend", onScrollEnd);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <main className="phantom-page phantom-information-page account-blog">
      <MirageNav />
      <article className="ab-essay">
        <header>
          <p className="ab-meta"><time dateTime="2026-12-21">21 dic 2026</time><span>Cuentas</span></p>
          <h1>¿Qué pedimos al crear tu cuenta?</h1>
          <p className="ab-lede">
            En un grupo no oficial de UABC apareció un comentario. Preguntaba si la universidad avala la app y difundía información que no es verídica: que aquí se piden o se comparten datos como la contraseña de tu cuenta estudiantil.
          </p>
        </header>

        {showShot && (
          <figure className="ab-comment">
            <img
              src="/blog/comentario-cuentas.png"
              alt="Comentario con el nombre oculto. Pregunta si UABC avala la app y dice que se comparte el correo y la contraseña."
              onError={() => setShowShot(false)}
            />
            <figcaption>Comentario en un grupo no oficial de UABC, diciembre de 2026. El nombre está oculto.</figcaption>
          </figure>
        )}

        <div className="ab-prose">
          <p>
            Después advierte sobre compartir el correo y la contraseña en un servidor sin certificación.
          </p>
          <p>
            La Coordinación de Servicios Estudiantiles no avala UABC.app. No somos un sistema de la UABC, no entramos al portal escolar y no tenemos un certificado de la universidad que mostrar.
          </p>
          <p>
            Sí pedimos dos cosas: un correo @uabc.edu.mx y una contraseña. No son las del portal. El correo comprueba que la dirección es de la universidad, así solo las personas afiliadas a la organización pueden hacerse una cuenta. Después te llega un código de seis dígitos y, si lo escribes, sabemos que el buzón es tuyo. No abrimos el correo ni tenemos acceso a esa cuenta.
          </p>
          <p>
            La contraseña la inventas en esta página, de al menos ocho caracteres, y solo abre UABC.app. Se guarda como un hash scrypt con una sal distinta por cuenta, no como la escribiste. La sesión es una cookie de este sitio: dura catorce días, el JavaScript no la lee y en producción va por HTTPS.
          </p>
          <p>
            El servidor no está certificado por UABC.
          </p>
        </div>
      </article>

      <div className="ab-pin" ref={pinRef} style={{ ["--ab-count" as string]: phases.length }}>
        <div className="ab-stage" ref={stageRef}>
          <div className="ab-rail">
            <div className="ab-rail-labels" role="tablist" aria-label="Fases del registro">
              {phases.map((phase, index) => (
                <button
                  key={phase.id}
                  type="button"
                  role="tab"
                  aria-selected={active === index}
                  data-active={active === index || undefined}
                  onClick={() => goToPhase(index)}
                >
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  {phase.label}
                </button>
              ))}
            </div>
            <div className="ab-rail-bar" aria-hidden="true"><span /></div>
          </div>
          <div className="ab-track">
            {phases.map((phase, index) => (
              <section className="ab-phase" id={phase.id} key={phase.id} aria-labelledby={`${phase.id}-title`}>
                <div className="ab-phase-inner">
                  <div className="ab-phase-copy">
                    <p className="ab-phase-index">{String(index + 1).padStart(2, "0")}</p>
                    <h2 id={`${phase.id}-title`}>{phase.title}</h2>
                    <p>{phase.body}</p>
                  </div>
                  <div className="ab-phase-visual">
                    <PhaseVisual id={phase.id} play={live && active === index} />
                  </div>
                </div>
              </section>
            ))}
          </div>
        </div>
      </div>

      <div className="ab-closer">
        <p>Eso es todo lo que pide el registro. La contraseña de la universidad no entra en ningún paso.</p>
        <p>
          Todos los miembros del equipo somos estudiantes de UABC y estamos trabajando para ofrecer la mejor experiencia a los estudiantes de todas las carreras, de todas las facultades y de todos los campus. Antes de difundir información que pueda dañar el proyecto,{" "}
          <a href="https://discord.gg/uabc" rel="noopener noreferrer" target="_blank">contáctanos</a>
          {" "}para resolver tus dudas.
        </p>
      </div>

      <footer className="phantom-information-footer">
        <Link href="/">Inicio</Link>
        <Link href="/blog">Blog</Link>
        <Link href="/status">Estado</Link>
        <Link href="/terms">Términos</Link>
        <Link href="/privacy">Privacidad</Link>
        <a href="https://discord.gg/uabc" rel="noopener noreferrer" target="_blank">Soporte ↗</a>
      </footer>
    </main>
  );
}
