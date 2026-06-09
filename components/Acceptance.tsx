"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Acceptance() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [status, setStatus] = useState<"idle" | "submitting" | "error">("idle");

  const ready = name.trim() !== "" && email.trim() !== "" && agreed;

  async function handleSubmit() {
    if (!ready) return;
    setStatus("submitting");
    try {
      const res = await fetch("https://formspree.io/f/mnjyzapy", {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          accepted: "Yes",
          proposal: "Anchor Mountain Website Build Proposal",
          amount: "$23,800 CAD",
          timestamp: new Date().toLocaleString("en-CA"),
        }),
      });
      if (res.ok) {
        router.push("/thank-you");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className="accept">
      <div className="accept-inner">
        <span className="accept-eyebrow">Next Steps</span>
        <h2 className="accept-title">Begin the build.</h2>
        <p className="accept-sub">
          Accepting confirms agreement to the scope, investment, and terms
          outlined in this proposal. The build begins once the deposit is
          received.
        </p>

        <div className="accept-field">
          <label>Full Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
          />
        </div>

        <div className="accept-field">
          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@email.com"
          />
        </div>

        <label className="accept-check">
          <input
            type="checkbox"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
          />
          <span>
            I agree to the scope, investment, and terms outlined in this
            proposal.
          </span>
        </label>

        <button
          className="accept-btn"
          onClick={handleSubmit}
          disabled={!ready || status === "submitting"}
        >
          {status === "submitting" ? "Confirming..." : "Accept and Begin"}
        </button>

        {status === "error" && (
          <p className="accept-error">
            Something went wrong. Please try again or reach out directly to
            au@auving.com.
          </p>
        )}
      </div>

      <style jsx>{`
        .accept {
          background: #0f1114;
          padding: clamp(72px, 12vw, 140px) 24px;
          border-top: 1px solid #2e323a;
        }

        .accept-inner {
          max-width: 520px;
          margin: 0 auto;
          text-align: center;
        }

        .accept-eyebrow {
          display: block;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.22em;
          color: #c9a84c;
          text-transform: uppercase;
          margin-bottom: 16px;
        }

        .accept-title {
          font-family: "Cormorant Garamond", serif;
          font-size: clamp(32px, 5vw, 48px);
          font-weight: 400;
          color: #ffffff;
          margin-bottom: 16px;
        }

        .accept-sub {
          font-size: 14px;
          font-weight: 300;
          color: #a8a8a8;
          line-height: 1.7;
          margin-bottom: 40px;
        }

        .accept-field {
          text-align: left;
          margin-bottom: 20px;
        }

        .accept-field label {
          display: block;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #8a8a8a;
          margin-bottom: 8px;
        }

        .accept-field input {
          width: 100%;
          padding: 14px 16px;
          background: #16181c;
          border: 1px solid #2e323a;
          color: #ffffff;
          font-family: "Outfit", sans-serif;
          font-size: 15px;
          outline: none;
          transition: border-color 0.2s ease;
        }

        .accept-field input:focus {
          border-color: #c9a84c;
        }

        .accept-field input::placeholder {
          color: #5a5a5a;
        }

        .accept-check {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          text-align: left;
          margin: 8px 0 32px;
          cursor: pointer;
        }

        .accept-check input {
          margin-top: 3px;
          width: 16px;
          height: 16px;
          accent-color: #c9a84c;
          flex-shrink: 0;
          cursor: pointer;
        }

        .accept-check span {
          font-size: 13px;
          font-weight: 300;
          color: #a8a8a8;
          line-height: 1.6;
        }

        .accept-btn {
          width: 100%;
          padding: 16px;
          background: #c9a84c;
          color: #0a0a0a;
          font-family: "Outfit", sans-serif;
          font-size: 13px;
          font-weight: 600;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          border: none;
          cursor: pointer;
          transition: opacity 0.2s ease, transform 0.2s ease;
        }

        .accept-btn:hover:not(:disabled) {
          transform: translateY(-2px);
        }

        .accept-btn:disabled {
          opacity: 0.4;
          cursor: not-allowed;
        }

        .accept-error {
          margin-top: 20px;
          font-size: 13px;
          color: #d88;
          line-height: 1.6;
        }
      `}</style>
    </section>
  );
}
