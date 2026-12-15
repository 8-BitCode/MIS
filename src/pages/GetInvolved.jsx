import React from "react";
import { Link } from "react-router-dom";
import Nav from "./Nav";
import DecryptText from "./DecryptText";
import { useEvidenceSFX } from "./useEvidenceSFX";
import "./GetInvolved.css";

/* ══════════════════════════════════════════════════════════════════
   GET INVOLVED — speak at M.I.S. / guest on the podcast
   NOT part of the puzzle route. It sits outside SITE_LINKS (the numbered
   pages in the nav box), has no clearance stage and no hidden content,
   and is styled in its own amber so it reads as separate from the files.
   ══════════════════════════════════════════════════════════════════ */

const CALLS = [
  {
    id: "speaker",
    code: "CALL 01",
    title: "Speak at M.I.S.",
    lead: "Give a talk, run a workshop, or put on an event with the society.",
    who: [
      "Practitioners and researchers in intelligence, security and defence",
      "Organisations who want to run or co-host an event",
      "Anyone with a story from the field worth telling",
    ],
    next: "Fill in the form and the committee will get back to you to plan it.",
    cta: "SPEAKER / EVENT FORM",
    href: "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=B8tSwU5hu0qBivA1z6kad6TEYr8brz5Himzedsbl3lBUQ1gxOFIzSjIxU0NSRTBSWjVaOEpETE1WWi4u",
  },
  {
    id: "podcast",
    code: "CALL 02",
    title: "Guest on the podcast",
    lead: "Come on the M.I.S. podcast to talk about your work, your career, or your field.",
    who: [
      "Professionals and academics with expertise to share",
      "Students and alumni with an interesting path into the sector",
      "Anyone who'd like to be interviewed on an intelligence topic",
    ],
    next: "Register your interest and we'll be in touch to arrange a recording.",
    cta: "PODCAST GUEST FORM",
    href: "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=B8tSwU5hu0qBivA1z6kad6TEYr8brz5Himzedsbl3lBURE03UVJDS0M1WFY2M0pJS0ZCWUNYVDhOTy4u",
  },
];

const AsciiCorners = () => (
  <>
    <span className="ascii-corner tl" aria-hidden="true">+</span>
    <span className="ascii-corner tr" aria-hidden="true">+</span>
    <span className="ascii-corner bl" aria-hidden="true">+</span>
    <span className="ascii-corner br" aria-hidden="true">+</span>
  </>
);

export default function GetInvolved() {
  const { playDossierOpen } = useEvidenceSFX();

  return (
    <>
      <Nav />
      <div className="gi-page">
        <div className="gi-noise" aria-hidden="true" />

        <header className="gi-header">
          <p className="gi-path">~/get-involved</p>
          <p className="gi-eyebrow">
            <span className="gi-dot" aria-hidden="true" />
            OPEN CALLS · 2 ACTIVE
          </p>
          <h1 className="gi-h1">
            <span className="gi-prompt">&gt;</span>
            <DecryptText text="GET INVOLVED" speed={35} />
          </h1>
          <p className="gi-sub">
            Want to speak at an event, run one with us, or come on the podcast?
            Pick one below and fill in the form. It only takes a few minutes.
          </p>
        </header>

        <section className="gi-grid" aria-label="Ways to get involved">
          {CALLS.map((c) => (
            <article key={c.id} className={`gi-card ascii-box gi-card--${c.id}`}>
              <AsciiCorners />
              <div className="gi-card-bar">
                <span>{c.code}</span>
                <span className="gi-card-status">OPEN</span>
              </div>

              <div className="gi-card-body">
                <h2 className="gi-card-title">{c.title}</h2>
                <p className="gi-card-lead">{c.lead}</p>

                <p className="gi-label">WHO IT'S FOR</p>
                <ul className="gi-card-list">
                  {c.who.map((w) => <li key={w}>{w}</li>)}
                </ul>

                <p className="gi-label">WHAT HAPPENS NEXT</p>
                <p className="gi-card-next">{c.next}</p>
              </div>

              <a
                className="gi-card-cta"
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playDossierOpen()}
              >
                <span>{c.cta}</span>
                <span aria-hidden="true">↗</span>
              </a>
            </article>
          ))}
        </section>

        <aside className="gi-other ascii-box">
          <AsciiCorners />
          <p className="gi-label">OTHER WAYS IN</p>
          <div className="gi-other-links">
            <a
              href="https://manchesterstudentsunion.com/shop?activity_id=1132"
              target="_blank"
              rel="noopener noreferrer"
            >
              Join M.I.S. as a member <span aria-hidden="true">↗</span>
            </a>
            <Link to="/partnerships" onClick={() => playDossierOpen()}>
              Partner or sponsor <span aria-hidden="true">&gt;</span>
            </Link>
            <Link to="/contact" onClick={() => playDossierOpen()}>
              Something else? Contact us <span aria-hidden="true">&gt;</span>
            </Link>
          </div>
        </aside>
      </div>
    </>
  );
}
