"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function ThankYou() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power2.out" } });

      tl.from(".ty-image", { opacity: 0, scale: 1.08, duration: 2.6 })
        .from(".ty-overlay", { opacity: 0, duration: 2 }, "-=2.2")
        .from(".ty-mist", { opacity: 0, duration: 3 }, "-=1.8")
        .from(".ty-line-1", { opacity: 0, y: 24, duration: 1.6 }, "-=1.2")
        .from(".ty-line-2", { opacity: 0, y: 24, duration: 1.6 }, "-=1")
        .from(".ty-rule", { scaleX: 0, duration: 1.4 }, "-=0.8")
        .from(".ty-line-3", { opacity: 0, y: 16, duration: 1.4 }, "-=0.6")
        .from(".ty-logo", { opacity: 0, y: 16, duration: 1.4 }, "-=0.6");

      gsap.to(".ty-mist", {
        x: "30%",
        duration: 26,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} className="ty">
      <div className="ty-image" />
      <div className="ty-overlay" />
      <div className="ty-mist" />

      <div className="ty-content">
        <h1 className="ty-line-1">The harbour is open.</h1>
        <h2 className="ty-line-2">Welcome aboard.</h2>
        <div className="ty-rule" />
        <p className="ty-line-3">
          Your acceptance is confirmed. Jelani will be in touch shortly to begin
          the build.
        </p>
        <div className="ty-logo">
          <span className="ty-logo-name">AUVING</span>
          <span className="ty-logo-tag">Intelligence Integrated.</span>
        </div>
      </div>

      <style jsx>{`
        .ty {
          position: relative;
          width: 100%;
          height: 100dvh;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .ty-image {
          position: absolute;
          inset: 0;
          background-image: url("/mountain-harbour.png");
          background-size: cover;
          background-position: center;
        }

        .ty-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to bottom,
            rgba(10, 10, 10, 0.55) 0%,
            rgba(10, 10, 10, 0.35) 45%,
            rgba(10, 10, 10, 0.8) 100%
          );
        }

        .ty-mist {
          position: absolute;
          left: -50%;
          width: 200%;
          height: 60%;
          bottom: -5%;
          background: radial-gradient(
            ellipse 60% 100% at 50% 100%,
            rgba(203, 214, 218, 0.18) 0%,
            transparent 65%
          );
          filter: blur(12px);
          pointer-events: none;
        }

        .ty-content {
          position: relative;
          z-index: 2;
          text-align: center;
          padding: 0 24px;
          max-width: 600px;
        }

        .ty-line-1 {
          font-family: "Cormorant Garamond", serif;
          font-size: clamp(38px, 6vw, 76px);
          font-weight: 400;
          color: #ffffff;
          line-height: 1.1;
        }

        .ty-line-2 {
          font-family: "Cormorant Garamond", serif;
          font-size: clamp(24px, 4vw, 44px);
          font-weight: 300;
          font-style: italic;
          color: #c9a84c;
          line-height: 1.2;
          margin-top: 10px;
        }

        .ty-rule {
          width: 48px;
          height: 1px;
          background: #c9a84c;
          margin: 32px auto;
          transform-origin: center;
        }

        .ty-line-3 {
          font-size: clamp(14px, 2vw, 16px);
          font-weight: 300;
          color: #c4c4c4;
          line-height: 1.7;
          margin-bottom: 48px;
        }

        .ty-logo {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
        }

        .ty-logo-name {
          font-size: 16px;
          font-weight: 700;
          letter-spacing: 0.22em;
          color: #ffffff;
        }

        .ty-logo-tag {
          font-family: "Cormorant Garamond", serif;
          font-size: 13px;
          font-style: italic;
          color: #c9a84c;
        }
      `}</style>
    </div>
  );
}
