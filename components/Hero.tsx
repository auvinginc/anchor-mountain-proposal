"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function Hero() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power2.out" } });

      tl.from(".hero-image", { opacity: 0, scale: 1.08, duration: 2.4 })
        .from(".hero-overlay", { opacity: 0, duration: 2 }, "-=2")
        .from(".mist", { opacity: 0, duration: 3 }, "-=1.8")
        .from(
          ".hero-word",
          { opacity: 0, y: 30, duration: 1.2, stagger: 0.18 },
          "-=0.8"
        )
        .from(".hero-scroll", { opacity: 0, y: 12, duration: 1.2 }, "-=0.4");

      // Three mist banks drifting at different speeds and directions
      gsap.to(".mist-1", {
        x: "30%",
        duration: 22,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
      gsap.to(".mist-2", {
        x: "-25%",
        duration: 30,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
      gsap.to(".mist-3", {
        x: "20%",
        duration: 38,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      // Slow vertical breathing on the lowest bank
      gsap.to(".mist-1", {
        y: "-8%",
        duration: 16,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(".hero-scroll-dot", {
        y: 8,
        duration: 1.4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} className="hero">
      <div className="hero-image" />
      <div className="hero-overlay" />

      <div className="mist mist-3" />
      <div className="mist mist-2" />
      <div className="mist mist-1" />

      <div className="hero-content">
        <h1 className="hero-line-1">
          <span className="hero-word">Let</span>{" "}
          <span className="hero-word">the</span>{" "}
          <span className="hero-word">build</span>{" "}
          <span className="hero-word">begin.</span>
        </h1>
      </div>

      <div className="hero-scroll">
        <span className="hero-scroll-text">Scroll</span>
        <div className="hero-scroll-track">
          <div className="hero-scroll-dot" />
        </div>
      </div>

      <style jsx>{`
        .hero {
          position: relative;
          width: 100%;
          height: 100dvh;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .hero-image {
          position: absolute;
          inset: 0;
          background-image: url("/mountain-harbour.png");
          background-size: cover;
          background-position: center;
        }

        .hero-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to bottom,
            rgba(10, 10, 10, 0.4) 0%,
            rgba(10, 10, 10, 0.15) 45%,
            rgba(10, 10, 10, 0.75) 100%
          );
        }

        .mist {
          position: absolute;
          left: -50%;
          width: 200%;
          height: 100%;
          pointer-events: none;
          will-change: transform;
        }

        .mist-1 {
          bottom: -10%;
          height: 55%;
          background: radial-gradient(
            ellipse 60% 100% at 50% 100%,
            rgba(203, 214, 218, 0.22) 0%,
            rgba(203, 214, 218, 0.08) 40%,
            transparent 70%
          );
          filter: blur(8px);
        }

        .mist-2 {
          bottom: 5%;
          height: 50%;
          background: radial-gradient(
            ellipse 70% 100% at 40% 100%,
            rgba(203, 214, 218, 0.16) 0%,
            transparent 65%
          );
          filter: blur(14px);
        }

        .mist-3 {
          bottom: 18%;
          height: 45%;
          background: radial-gradient(
            ellipse 80% 100% at 60% 100%,
            rgba(203, 214, 218, 0.1) 0%,
            transparent 60%
          );
          filter: blur(22px);
        }

        .hero-content {
          position: relative;
          z-index: 3;
          text-align: center;
          padding: 0 24px;
        }

        .hero-line-1 {
          font-family: "Cormorant Garamond", serif;
          font-size: clamp(36px, 6vw, 72px);
          font-weight: 400;
          color: #ffffff;
          line-height: 1.1;
          letter-spacing: 0.01em;
        }

        .hero-word {
          display: inline-block;
        }

        .hero-line-2 {
          font-family: "Cormorant Garamond", serif;
          font-size: clamp(24px, 4vw, 44px);
          font-weight: 300;
          font-style: italic;
          color: #c9a84c;
          line-height: 1.2;
          margin-top: 12px;
        }

        .hero-scroll {
          position: absolute;
          bottom: 40px;
          left: 50%;
          transform: translateX(-50%);
          z-index: 3;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
        }

        .hero-scroll-text {
          font-size: 11px;
          letter-spacing: 0.25em;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.6);
        }

        .hero-scroll-track {
          width: 24px;
          height: 38px;
          border: 1px solid rgba(255, 255, 255, 0.3);
          border-radius: 12px;
          display: flex;
          justify-content: center;
          padding-top: 8px;
        }

        .hero-scroll-dot {
          width: 3px;
          height: 8px;
          background: #c9a84c;
          border-radius: 2px;
        }
      `}</style>
    </div>
  );
}