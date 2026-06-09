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
      {/* ENGAGEMENT */}
      <section className="section">
        <div className="container">
          <span className="eyebrow reveal">01 &nbsp;/&nbsp; The Engagement</span>
          <h2 className="display reveal">The build begins here.</h2>
          <p className="body-lg reveal">
            Following the executive summary shared with you, this proposal
            formalizes the scope, investment, and timeline for the Anchor
            Mountain website build. The vision is aligned. The direction is
            clear. This document covers what gets built, what it costs, and what
            happens next.
          </p>
          <p className="body reveal">
            Auving Integrated Intelligence Inc. is engaged to design, build, and
            launch the Anchor Mountain website. A complete brand world built to
            tell the story of the People Equity model, attract the right
            builders and capital partners, and establish Anchor Mountain&apos;s
            digital presence at the quality its brand deserves.
          </p>
          <p className="body reveal">
            The website launches as a complete, premium brand experience across
            five pages. It is designed from day one as a living platform. As the
            brand grows, new ideas develop, and additional phases come online,
            all additions beyond the initial scope are handled through the
            ongoing monthly partnership. The site grows with the business. The
            relationship is long-term.
          </p>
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

      {/* SCOPE */}
      <section className="section section-alt">
        <div className="container">
          <span className="eyebrow reveal">02 &nbsp;/&nbsp; Scope of Work</span>
          <h2 className="display reveal">What Auving builds.</h2>
          <p className="body reveal">
            Everything below is included in the Phase 1 engagement. This proposal
            captures scope at a level that is clear and agreed upon between both
            parties.
          </p>
          <div className="scope-grid">
            <div className="scope-card reveal">
              <h3>Brand Design System</h3>
              <p>
                Full colour token system, typography scale, component library,
                and motion principles. The visual foundation every page is built
                on.
              </p>
            </div>
            <div className="scope-card reveal">
              <h3>Home: 9 Sections</h3>
              <p>
                The full brand story. The Belief, The Environment, The Origin,
                The Anchor and The Mountain, The Builders, The Companies, The
                Standard, and The Invitation. Cinematic scroll animations
                throughout.
              </p>
            </div>
            <div className="scope-card reveal">
              <h3>The Builders</h3>
              <p>
                Transformation gallery with all seven founder profiles.
                Photography-led. Written stories. Built Here film placeholders
                designed and integrated for each founder.
              </p>
            </div>
            <div className="scope-card reveal">
              <h3>The Companies</h3>
              <p>
                All six operating companies presented as stories, not assets.
                This section does the work of a pitch deck and an in-person tour,
                built into the site. The Crew spotlight series integrated within
                each.
              </p>
            </div>
            <div className="scope-card reveal">
              <h3>The Philosophy</h3>
              <p>
                Your full founder manifesto. Written by Auving through a recorded
                conversation with you. Portrait film placeholder designed.
              </p>
            </div>
            <div className="scope-card reveal">
              <h3>Join the Harbour</h3>
              <p>
                Harbour Status indicator. Two-path entry. Builder application and
                investor inquiry forms. A structured application database to
                house every submission, built from the start so the process
                scales and promising applicants can be routed into SABI as the
                development pathway as the harbour grows. Email routing and
                branded confirmation.
              </p>
            </div>
            <div className="scope-card reveal">
              <h3>Copy Writing</h3>
              <p>
                All pages written to brand voice guidelines. Builder card
                stories. Company section copy. Email templates. Written by
                Auving.
              </p>
            </div>
            <div className="scope-card reveal">
              <h3>Build, SEO, AEO/GEO and Launch</h3>
              <p>
                Complete technical build, mobile responsive, standard SEO, and
                AEO/GEO, AI Engine Optimization, so Anchor Mountain is found and
                accurately represented across both traditional and AI-powered
                search. Built for where the world is going.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* INVESTMENT */}
      <section className="section">
        <div className="container">
          <span className="eyebrow reveal">03 &nbsp;/&nbsp; Investment &amp; Timeline</span>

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
              <span className="invest-amount">$23,800</span>
            </div>
            <div className="invest-row">
              <span>
                <strong>Monthly Partnership Retainer</strong>
                <em>
                  Ongoing management, updates, and site growth. Begins the month
                  after launch. Additional phases, features, and integrations
                  beyond the monthly scope are quoted separately as they become
                  ready.
                </em>
              </span>
              <span className="invest-amount">$1,000 / month</span>
            </div>
          </div>

          <span className="sub-label reveal">Payment Schedule</span>
          <div className="pay-row">
            <div className="pay-card reveal">
              <span className="pay-pct">5%</span>
              <span className="pay-label">Deposit of $1,190</span>
              <span className="pay-desc">
                Due on signing. Signals the start of the engagement and activates
                the build immediately.
              </span>
            </div>
            <div className="pay-card reveal">
              <span className="pay-pct">95%</span>
              <span className="pay-label">Balance of $22,610</span>
              <span className="pay-desc">
                Due on site launch. Full balance settled on final delivery and
                handoff.
              </span>
            </div>
          </div>

          <p className="pay-note reveal">Payment is made by e-transfer to <strong>au@auving.com</strong>.</p>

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

      {/* WHAT WE NEED */}
      <section className="section section-alt">
        <div className="container">
          <span className="eyebrow reveal">04 &nbsp;/&nbsp; What We Need</span>
          <h2 className="display reveal">From Anchor Mountain.</h2>
          <p className="body reveal">
            Auving handles design, build, and copy. To launch at the level this
            brand deserves, the following are needed from the Anchor Mountain
            side.
          </p>
          <div className="asset-list">
            <div className="asset-row reveal">
              <span className="asset-num">01</span>
              <p>
                <strong>Photography and Videography.</strong> Professional
                on-site photography of each founder at their company in their
                actual work environment. No staged or studio shots. Videographer
                for the Built Here film series, likely Devan.
              </p>
            </div>
            <div className="asset-row reveal">
              <span className="asset-num">02</span>
              <p>
                <strong>The Manifesto Conversation.</strong> One recorded
                conversation with you speaking freely about the philosophy, the
                origin story, and the Anchor model. Auving shapes this into the
                Philosophy page copy.
              </p>
            </div>
            <div className="asset-row reveal">
              <span className="asset-num">03</span>
              <p>
                <strong>Founder Story Information.</strong> A brief conversation
                with each founder covering who they were before Anchor Mountain,
                what changed, and what they are building now. Auving writes the
                final content.
              </p>
            </div>
            <div className="asset-row reveal">
              <span className="asset-num">04</span>
              <p>
                <strong>Brand Assets and Company Information.</strong> Anchor
                Mountain logo in vector format. Logos and basic information for
                all six operating companies.
              </p>
            </div>
          </div>

          <span className="sub-label reveal">How We Work</span>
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
                settled at launch, with no surprises in between.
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
          font-size: 11px;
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
          font-size: clamp(15px, 2vw, 17px);
          font-weight: 300;
          color: #e0e0e0;
          line-height: 1.8;
          margin-bottom: 18px;
        }

        .body {
          font-size: clamp(13px, 1.8vw, 15px);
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
          font-size: 14px;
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
          font-size: 15px;
          font-weight: 600;
          color: #ffffff;
          margin-bottom: 8px;
        }

        .scope-card p {
          font-size: 13px;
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
          font-size: 13px;
          font-weight: 300;
          font-style: normal;
          color: #c0c0c0;
          line-height: 1.6;
        }

        .invest-amount {
          font-size: 16px;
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
          font-size: 10px;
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
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.08em;
          color: #ffffff;
          text-transform: uppercase;
          margin-bottom: 8px;
        }

        .pay-desc {
          font-size: 12px;
          font-weight: 300;
          color: #d0d0d0;
          line-height: 1.6;
        }

        .pay-note {
          margin-top: 16px;
          font-size: 13px;
          font-weight: 300;
          color: #d0d0d0;
          letter-spacing: 0.01em;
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
          font-size: 13px;
          font-weight: 300;
          color: #d0d0d0;
          line-height: 1.6;
        }

        .platform-cost {
          font-size: 13px;
          font-weight: 600;
          color: #c9a84c;
          margin-top: 4px;
        }

        .timeline {
          padding: 20px 24px;
          background: #21242a;
          border-left: 2px solid #c9a84c;
          font-size: 14px;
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
          font-size: 15px;
          font-weight: 600;
          color: #ffffff;
        }

        .hww-text {
          font-size: 13px;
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
