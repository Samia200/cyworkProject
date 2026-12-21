import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { gsap } from "gsap";
import { supabase } from "../lib/supabase";

export default function Home() {
  const pageRef = useRef<HTMLElement>(null);
  const navigate = useNavigate();
  const [signingOut, setSigningOut] = useState(false);
  const [logoutError, setLogoutError] = useState("");

  useEffect(() => {
    document.title = "CYWORK — Signal found";
    const page = pageRef.current;
    if (!page) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) return;

    let disposeTitleInteraction = () => {};
    const context = gsap.context(() => {
      const timeline = gsap.timeline({ defaults: { ease: "power4.out" } });
      timeline
        .fromTo(".flag-orbit-one", { autoAlpha: 0, scale: 0.82, rotate: -24 }, { autoAlpha: 1, scale: 1, rotate: -32, duration: 1.6 })
        .fromTo(".flag-orbit-two", { autoAlpha: 0, scale: 0.82, rotate: 24 }, { autoAlpha: 1, scale: 1, rotate: 32, duration: 1.6 }, "<0.08")
        .fromTo(".flag-crosshair", { autoAlpha: 0, scale: 0.7 }, { autoAlpha: 1, scale: 1, duration: 1.2 }, "<0.16")
        .fromTo(".flag-status", { y: 16, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.65 }, "-=0.72")
        .fromTo(".flag-overline", { y: 12, autoAlpha: 0, letterSpacing: "0.55em" }, { y: 0, autoAlpha: 1, letterSpacing: "0.3em", duration: 0.75 }, "-=0.3")
        .fromTo(".flag-artifact", { clipPath: "inset(0 50% 0 50%)", autoAlpha: 0 }, { clipPath: "inset(0 0% 0 0%)", autoAlpha: 1, duration: 1.15, ease: "expo.inOut" }, "-=0.15")
        .fromTo(".flag-letter", { yPercent: 115, rotateX: -55, filter: "blur(12px)", autoAlpha: 0 }, { yPercent: 0, rotateX: 0, filter: "blur(0px)", autoAlpha: 1, duration: 0.85, ease: "back.out(1.5)", stagger: 0.035 }, "-=0.5")
        .fromTo(".flag-secret", { textShadow: "0 0 0px rgba(0,194,215,0)" }, { textShadow: "0 0 34px rgba(0,194,215,0.72)", duration: 1.1, ease: "power3.out" }, "-=0.55")
        .fromTo(".artifact-index, .artifact-coordinates", { y: 8, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.45, stagger: 0.08 }, "-=0.35")
        .fromTo(".flag-rule", { scaleX: 0, autoAlpha: 0 }, { scaleX: 1, autoAlpha: 1, duration: 0.6 }, "-=0.2")
        .fromTo(".flag-caption, .flag-footer, .flag-vertical-label", { y: 10, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.6, stagger: 0.08 }, "-=0.2");

      gsap.to(".flag-orbit-one", { rotate: "+=360", duration: 90, ease: "none", repeat: -1 });
      gsap.to(".flag-orbit-two", { rotate: "-=360", duration: 110, ease: "none", repeat: -1 });
      gsap.to(".flag-scanline", { yPercent: 100, duration: 8, ease: "none", repeat: -1 });
      gsap.to(".flag-particles i", {
        keyframes: [
          { autoAlpha: 1, scale: 1, y: -12, duration: 0.8, ease: "power2.out" },
          { autoAlpha: 0, scale: 0.15, y: -34, duration: 1.2, ease: "power1.in" },
        ],
        repeat: -1,
        stagger: { each: 0.24, from: "random" },
      });

      const title = page.querySelector<HTMLElement>(".flag-value");
      const letters = gsap.utils.toArray<HTMLElement>(".flag-letter", page);
      if (title && letters.length) {
        const activate = () => {
          gsap.killTweensOf(letters);
          gsap.to(letters, {
            scale: window.innerWidth < 560 ? 1.14 : 1.28,
            x: (index) => (index % 2 === 0 ? -1 : 1) * (index % 3 + 1) * 1.4,
            y: (index) => (index % 2 === 0 ? 1 : -1) * (index % 3 + 1) * 1.4,
            duration: 1.05,
            ease: "elastic.out(1, 0.48)",
            stagger: { each: 0.055, from: "center" },
          });
          gsap.to(title, { textShadow: "0 0 48px rgba(0,194,215,0.9)", duration: 0.45, ease: "power2.out" });
        };
        const deactivate = () => {
          gsap.killTweensOf(letters);
          gsap.to(letters, { scale: 1, x: 0, y: 0, duration: 0.8, ease: "elastic.out(1, 0.62)", stagger: { each: 0.035, from: "center" } });
          gsap.to(title, { textShadow: "0 0 45px rgba(0,194,215,0.16)", duration: 0.55, ease: "power2.out" });
        };

        title.addEventListener("mouseenter", activate);
        title.addEventListener("mouseleave", deactivate);
        title.addEventListener("focus", activate);
        title.addEventListener("blur", deactivate);
        disposeTitleInteraction = () => {
          title.removeEventListener("mouseenter", activate);
          title.removeEventListener("mouseleave", deactivate);
          title.removeEventListener("focus", activate);
          title.removeEventListener("blur", deactivate);
          gsap.killTweensOf(letters);
          gsap.killTweensOf(title);
        };
      }
    }, page);

    return () => {
      disposeTitleInteraction();
      context.revert();
    };
  }, []);

  async function handleLogout() {
    if (!supabase || signingOut) return;
    setSigningOut(true);
    setLogoutError("");
    try {
      const { error } = await supabase.auth.signOut();
      if (error) {
        setLogoutError("Unable to sign out. Please try again.");
        return;
      }
      navigate("/login", { replace: true });
    } catch {
      setLogoutError("Unable to reach the authentication service.");
    } finally {
      setSigningOut(false);
    }
  }

  return (
    <main ref={pageRef} className="flag-page" aria-label="CYWORK flag reveal">
      <button className="flag-logout" type="button" onClick={handleLogout} disabled={signingOut || !supabase}>
        {signingOut ? "Signing out…" : "Log out"}<span aria-hidden="true">↗</span>
      </button>
      {logoutError && <p className="flag-logout-error" role="alert">{logoutError}</p>}
      <div className="flag-grid" aria-hidden="true" />
      <div className="flag-scanline" aria-hidden="true" />
      <div className="flag-particles" aria-hidden="true">
        <i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i />
      </div>
      <div className="flag-crosshair" aria-hidden="true"><i /><i /><i /><i /></div>
      <div className="flag-orbit flag-orbit-one" aria-hidden="true"><span /></div>
      <div className="flag-orbit flag-orbit-two" aria-hidden="true"><span /></div>
      <div className="flag-vertical-label" aria-hidden="true">TRANSMISSION 001 <span>·</span> CYWORK</div>
      <section className="flag-content" aria-labelledby="flag-title">
        <div className="flag-status"><span className="flag-status-dot" /> <span>ENCRYPTED ARTIFACT <b>NO. 001</b></span><span className="flag-status-line" /></div>
        <p className="flag-overline">YOU FOUND THE SIGNAL</p>
        <div className="flag-artifact">
          <span className="artifact-index">CY—001</span>
          <span className="artifact-corner artifact-corner-tl" aria-hidden="true" />
          <span className="artifact-corner artifact-corner-tr" aria-hidden="true" />
          <span className="artifact-corner artifact-corner-bl" aria-hidden="true" />
          <span className="artifact-corner artifact-corner-br" aria-hidden="true" />
          <h1 id="flag-title" className="flag-value" tabIndex={0}>
            <span className="flag-prefix" aria-hidden="true">{"CYW".split("").map((letter, index) => <span className="flag-letter flag-letter-prefix" key={`prefix-${index}`}>{letter}</span>)}</span>
            <span className="flag-secret" aria-hidden="true">{"{ru8b3r_duck8_31337}".split("").map((letter, index) => <span className="flag-letter" key={`secret-${index}`}>{letter}</span>)}</span>
            <span className="visually-hidden">CYW{"{ru8b3r_duck8_31337}"}</span>
          </h1>
          <span className="artifact-coordinates">34° 41′ N &nbsp; 03° 15′ E</span>
        </div>
        <div className="flag-rule" aria-hidden="true"><span /></div>
        <p className="flag-caption">Somewhere between a glitch and a good idea.</p>
      </section>
      <footer className="flag-footer"><span><i>CYWORK</i> &nbsp; / &nbsp; FIELD NOTES</span><span>TRANSMISSION <b>●</b> LIVE &nbsp; <small>01:337</small></span></footer>
    </main>
  );
}
