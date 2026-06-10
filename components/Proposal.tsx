"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Proposal() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".reveal").forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          y: 40,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
          },
        });
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} className="proposal">
      {/* SCOPE */}
      <section className="section section-alt">
        <div className="container">
          <span className="eyebrow reveal">01 &nbsp;/&nbsp; Scope of Work</span>
          <h2 className="display reveal">What Auving builds.</h2>
          <p className="body reveal">
            Following the executive summary shared with you, this proposal
            formalizes the scope, investment, and timeline for the Anchor
            Mountain website build.
          </p>
          <div className="scope-grid">
            <div className="scope-card reveal">
              <h3>Brand Design System</h3>
              <p>
                The complete visual foundation. Every colour, font, and detail
                crafted so the site looks and feels like a premium brand from
                the first second.
              </p>
            </div>
            <div className="scope-card reveal">
              <h3>The Homepage</h3>
              <p>
                A cinematic experience that tells the entire Anchor Mountain
                story the moment someone arrives. Built to make people feel
                something, not just read.
              </p>
            </div>
            <div className="scope-card reveal">
              <h3>The Builders</h3>
              <p>
                Every founder presented through their transformation. Who they
                were, who they became, and what they are building now. The proof
                of the model, told through real people.
              </p>
            </div>
            <div className="scope-card reveal">
              <h3>The Companies</h3>
              <p>
                All six companies presented as stories rather than logos on a
                page. This does the work of a pitch deck and an in-person tour,
                available to the right person anytime, anywhere.
              </p>
            </div>
            <div className="scope-card reveal">
              <h3>The Philosophy</h3>
              <p>
                Your founder manifesto, written properly and presented as the
                heart of the brand. The belief system behind everything Anchor
                Mountain is building.
              </p>
            </div>
            <div className="scope-card reveal">
              <h3>Join the Harbour</h3>
              <p>
                A real application system, not a contact form. It shows whether
                the harbour is open, guides builders and investors down the right
                path, and captures every serious inquiry in one organized place
                so nothing is ever missed.
              </p>
            </div>
            <div className="scope-card reveal">
              <h3>The Words</h3>
              <p>
                Every line on the site written to sound like Anchor Mountain.
                Founder stories, company descriptions, and the messaging that
                carries the brand.
              </p>
            </div>
            <div className="scope-card reveal">
              <h3>Built to Be Found</h3>
              <p>
                The site is engineered to show up in Google and, just as
                importantly, in AI tools like ChatGPT. When someone asks about
                Anchor Mountain or the space it operates in, the site is built to
                be the answer.
              </p>
            </div>
          </div>
          <div className="note reveal">
            <span className="note-label">Living Platform</span>
            <span className="note-text">
              The Anchor Mountain website is designed as a foundation, not a
              finished product. As the brand grows and the vision develops,
              additional capabilities and systems are built through the ongoing
              Auving engagement. Everything Anchor Mountain needs as it scales is
              already being planned for.
            </span>
          </div>
        </div>
      </section>

      {/* INVESTMENT */}
      <section className="section">
        <div className="container">
          <span className="eyebrow reveal">02 &nbsp;/&nbsp; Investment &amp; Timeline</span>

          <div className="invest-table reveal">
            <div className="invest-row invest-head">
              <span>Deliverable</span>
              <span className="invest-amount">Investment (CAD)</span>
            </div>
            <div className="invest-row">
              <span>
                <strong>Phase 1: Website Build</strong>
                <em>
                  Complete design, build, copy, and launch of the Anchor Mountain
                  website across five pages.
                </em>
              </span>
              <span className="invest-amount">$23,800 + GST</span>
            </div>
            <div className="invest-row">
              <span>
                <strong>Monthly Retainer</strong>
                <em>
                  Ongoing management, updates, and site growth. Begins the month
                  after launch. Additional phases, features, and integrations
                  beyond the monthly scope are quoted separately as they become
                  ready.
                </em>
              </span>
              <span className="invest-amount">$1,400 / month</span>
            </div>
          </div>

          <span className="sub-label reveal">Payment Schedule</span>
          <div className="pay-row">
            <div className="pay-card reveal">
              <span className="pay-pct">5%</span>
              <span className="pay-label">Deposit of $1,249.5</span>
              <span className="pay-desc">
                Due on signing. Signals the start of the engagement and activates
                the build immediately.
              </span>
            </div>
            <div className="pay-card reveal">
              <span className="pay-pct">95%</span>
              <span className="pay-label">Balance of $23,740.5</span>
              <span className="pay-desc">
                Full balance due on site launch.
              </span>
            </div>
          </div>

          <p className="pay-note reveal">Make payments by e-transfer to <strong>au@auving.com</strong>.</p>

          <span className="sub-label reveal">Client-Side Platform Costs</span>
          <div className="platform-card reveal">
            <span className="platform-name">Vercel Pro</span>
            <span className="platform-desc">
              The platform the website is hosted and deployed on. Billed directly
              to Anchor Mountain, separate from the Auving fee. Auving handles all
              setup and DNS configuration at launch.
            </span>
            <span className="platform-cost">~$28 CAD/month</span>
          </div>

          <span className="sub-label reveal">Timeline</span>
          <div className="timeline reveal">
            The website is built and ready to launch within approximately{" "}
            <strong>8 to 10 weeks</strong> from the point the deposit is received
            and initial assets are delivered. Each phase is reviewed through a
            private preview link before going live. The timeline is contingent on
            timely delivery of photography, brand assets, and content from the
            Anchor Mountain side.
          </div>
        </div>
      </section>

      {/* HOW WE WORK */}
      <section className="section section-alt">
        <div className="container">
          <span className="eyebrow reveal">03 &nbsp;/&nbsp; How We Work</span>
          <div className="hww-grid">
            <div className="hww-card reveal">
              <span className="hww-title">Everything is yours.</span>
              <span className="hww-text">
                The website, the code, and all the work Auving creates belong to
                Anchor Mountain. We build it, you own it.
              </span>
            </div>
            <div className="hww-card reveal">
              <span className="hww-title">The deposit simply gets us going.</span>
              <span className="hww-text">
                The 5% confirms the go-ahead and starts the build. The balance is
                settled at launch.
              </span>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        .proposal {
          background: #16181c;
          position: relative;
          z-index: 2;
        }

        .section {
          padding: clamp(64px, 10vw, 120px) 24px;
        }

        .section-alt {
          background: #1b1e23;
        }

        .container {
          max-width: 860px;
          margin: 0 auto;
        }

        .eyebrow {
          display: block;
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 0.22em;
          color: #c9a84c;
          text-transform: uppercase;
          margin-bottom: 20px;
        }

        .display {
          font-family: "Cormorant Garamond", serif;
          font-size: clamp(32px, 5vw, 48px);
          font-weight: 400;
          color: #ffffff;
          line-height: 1.1;
          margin-bottom: 24px;
        }

        .body-lg {
          font-size: clamp(17px, 2.2vw, 19px);
          font-weight: 300;
          color: #e0e0e0;
          line-height: 1.8;
          margin-bottom: 18px;
        }

        .body {
          font-size: clamp(15px, 2vw, 17px);
          font-weight: 300;
          color: #d0d0d0;
          line-height: 1.8;
          margin-bottom: 16px;
        }

        .note {
          margin-top: 28px;
          padding: 24px 28px;
          background: #21242a;
          border-left: 2px solid #c9a84c;
        }

        .note-label {
          display: block;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.22em;
          color: #c9a84c;
          text-transform: uppercase;
          margin-bottom: 10px;
        }

        .note-text {
          font-size: 16px;
          font-weight: 300;
          color: #d8d8d8;
          line-height: 1.7;
        }

        .scope-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 14px;
          margin-top: 32px;
        }

        .scope-card {
          padding: 24px;
          background: #21242a;
          border-top: 2px solid #c9a84c;
        }

        .scope-card h3 {
          font-size: 17px;
          font-weight: 600;
          color: #ffffff;
          margin-bottom: 8px;
        }

        .scope-card p {
          font-size: 15px;
          font-weight: 300;
          color: #d0d0d0;
          line-height: 1.65;
        }

        .invest-table {
          margin: 8px 0 8px;
          border: 1px solid #2e323a;
        }

        .invest-row {
          display: flex;
          justify-content: space-between;
          gap: 24px;
          padding: 20px 24px;
          border-bottom: 1px solid #2e323a;
        }

        .invest-row:last-child {
          border-bottom: none;
        }

        .invest-head {
          background: #21242a;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #ffffff;
        }

        .invest-row strong {
          display: block;
          font-size: 16px;
          font-weight: 500;
          color: #ffffff;
          margin-bottom: 6px;
        }

        .invest-row em {
          display: block;
          font-size: 15px;
          font-weight: 300;
          font-style: normal;
          color: #c0c0c0;
          line-height: 1.6;
        }

        .invest-amount {
          font-size: 18px;
          font-weight: 600;
          color: #c9a84c;
          white-space: nowrap;
          text-align: right;
        }

        .invest-head .invest-amount {
          color: #ffffff;
          font-size: 10px;
        }

        .sub-label {
          display: block;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.22em;
          color: #c9a84c;
          text-transform: uppercase;
          margin: 40px 0 16px;
        }

        .pay-row {
          display: flex;
          gap: 14px;
        }

        .pay-card {
          flex: 1;
          padding: 28px 24px;
          background: #21242a;
          text-align: center;
          border-top: 2px solid #ffffff;
        }

        .pay-pct {
          display: block;
          font-family: "Cormorant Garamond", serif;
          font-size: 44px;
          font-weight: 300;
          color: #c9a84c;
          margin-bottom: 8px;
        }

        .pay-label {
          display: block;
          font-size: 14px;
          font-weight: 700;
          letter-spacing: 0.08em;
          color: #ffffff;
          text-transform: uppercase;
          margin-bottom: 8px;
        }

        .pay-desc {
          font-size: 14px;
          font-weight: 300;
          color: #d0d0d0;
          line-height: 1.6;
        }

        .pay-note {
          margin-top: 16px;
          font-size: 15px;
          font-weight: 300;
          color: #d0d0d0;
          letter-spacing: 0.01em;
        }

        .pay-note strong {
          font-weight: 600;
          color: #ffffff;
        }

        .platform-card {
          padding: 22px 24px;
          background: #21242a;
          border-top: 2px solid #ffffff;
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .platform-name {
          font-size: 15px;
          font-weight: 600;
          color: #ffffff;
        }

        .platform-desc {
          font-size: 15px;
          font-weight: 300;
          color: #d0d0d0;
          line-height: 1.6;
        }

        .platform-cost {
          font-size: 15px;
          font-weight: 600;
          color: #c9a84c;
          margin-top: 4px;
        }

        .timeline {
          padding: 20px 24px;
          background: #21242a;
          border-left: 2px solid #c9a84c;
          font-size: 16px;
          font-weight: 300;
          color: #d8d8d8;
          line-height: 1.7;
        }

        .timeline strong {
          color: #ffffff;
          font-weight: 600;
        }

        .asset-list {
          margin-top: 32px;
          border: 1px solid #2e323a;
        }

        .asset-row {
          display: flex;
          gap: 0;
          border-bottom: 1px solid #2e323a;
        }

        .asset-row:last-child {
          border-bottom: none;
        }

        .asset-num {
          min-width: 56px;
          background: #21242a;
          color: #c9a84c;
          font-size: 13px;
          font-weight: 700;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .asset-row p {
          padding: 18px 22px;
          font-size: 13px;
          font-weight: 300;
          color: #d0d0d0;
          line-height: 1.65;
        }

        .asset-row strong {
          color: #ffffff;
          font-weight: 500;
        }

        .hww-grid {
          display: flex;
          gap: 14px;
        }

        .hww-card {
          flex: 1;
          padding: 24px;
          background: #21242a;
          border-left: 2px solid #c9a84c;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .hww-title {
          font-size: 17px;
          font-weight: 600;
          color: #ffffff;
        }

        .hww-text {
          font-size: 15px;
          font-weight: 300;
          color: #d0d0d0;
          line-height: 1.6;
        }

        @media (max-width: 720px) {
          .scope-grid {
            grid-template-columns: 1fr;
          }
          .pay-row {
            flex-direction: column;
          }
          .hww-grid {
            flex-direction: column;
          }
          .invest-row {
            flex-direction: column;
            gap: 12px;
          }
          .invest-amount {
            text-align: left;
          }
          .invest-head {
            display: none;
          }
        }
      `}</style>
    </div>
  );
}
