"use client";

import Link from "next/link";
import { SessionPlayer } from "./session-player";
import { OperationBench } from "./operation-bench";
import { InstallDesk } from "./install-desk";
import { productFacts } from "../content/product-facts";
import { githubUrl } from "../site-config";

const release = productFacts.release;

type Registrations = Parameters<typeof InstallDesk>[0]["registrations"];

// The visible page. It is a client component only so that its static markup is sent once, as
// HTML, and not a second time as an RSC payload inside every document: the document has to fit in
// the first round trips. Server rendering produces exactly the markup the server component did.
export function HomePage({ registrations }: { registrations: Registrations }) {
  return <>
    <a className="skip-link" href="#main">Skip to main content</a>
    <header className="desk-header"><Link prefetch={false} className="desk-brand" href="/">Logic Pro <span>MCP</span></Link>
      <nav aria-label="Primary navigation"><Link prefetch={false} href="/guides/logic-pro-mcp">Guide</Link><a href="#install">Install</a><a href={githubUrl}>Source</a></nav>
      <a className="release-tag" href={githubUrl + "/releases/tag/v" + productFacts.version}>v{productFacts.version} <span>Latest release</span></a>
    </header>
    <main id="main">
      <section className="session-intro" id="top">
        <div className="intro-topline"><span>LOCAL CONTROL / OPEN SOURCE</span><span>FOR MACOS & LOGIC PRO</span></div>
        <div className="intro-heading"><h1>Your session.<br /><em>Agent-operated.</em></h1>
          <div className="intro-aside"><p>Compose, control, and inspect Logic Pro through a local MCP server. Explicit targets. Honest readback. Your tools, working together.</p>
            <a className="desk-button" href="#install">Install the server</a><Link prefetch={false} className="quiet-link" href="/guides/logic-pro-mcp">Read the practical guide</Link>
          </div>
        </div>
        <SessionPlayer />
        <div className="session-caption"><p>ONE PROMPT. A REAL LOGIC SESSION.</p><p>Full film: a real Claude Code session on Logic Pro 13.0 with v3.19.0 · 130.8 s · 14 writes, all read back · median 437 ms · not a live connection</p></div>
      </section>
      <section className="desk-section work-section" id="workflows">
        <div className="section-grid-heading"><div><p className="desk-kicker">01 / FROM INTENT TO EVIDENCE</p><h2>Less hand-off.<br />More hands-on.</h2></div><p>One local interface for composing, mixing and delivery. Explore the workflow, then look at what each result actually means.</p></div>
        <OperationBench />
        <div className="surface-facts"><span><strong>10</strong> compact tools</span><span><strong>164</strong> operations</span><span><strong>19</strong> read resources</span><span><strong>12</strong> resource templates</span><span><strong>7</strong> native channels</span></div>
        <p className="surface-footnote">Read <code>logic://system/operations</code> for the exact runtime catalog. Tools act; resources inspect. Channel availability and supported readback determine the outcome.</p>
      </section>
      <section className="desk-section principles" id="boundaries">
        <div><p className="desk-kicker">02 / CONTROL WITH CONTEXT</p><h2>Good tools know<br />where to stop.</h2><Link prefetch={false} className="quiet-link" href="/guides/control-logic-pro-with-claude">Read the safe-control workflow</Link></div>
        <div className="principle-list">
          <article><span>01</span><div><h3>Name the target.</h3><p>A track ordinal is not a permanent identity. Inspect the current project, track and slot before a write.</p></div></article>
          <article><span>02</span><div><h3>Keep uncertainty visible.</h3><p>Unreadable state, missing evidence and send-only responses are boundaries, not a reason to assume success.</p></div></article>
          <article><span>03</span><div><h3>Verify the result, not the request.</h3><p>A successful send or an open dialog is not a confirmed region, parameter or exported audio file.</p></div></article>
        </div>
      </section>
      <section className="desk-section" id="install"><div className="section-grid-heading"><div><p className="desk-kicker">03 / YOUR NEXT SESSION</p><h2>Keep the studio.<br />Add an agent.</h2></div><p>The server runs on your Mac. Choose the application that will launch it, then follow its installation path.</p></div>
        <InstallDesk registrations={registrations} />
        <div className="requirements-line"><span>BEFORE YOU INSTALL</span><p>{productFacts.requirements} {release.clientNote} {release.distribution.packageManagers} {release.distribution.getToday} Apple silicon and Intel release artifacts. Desktop Logic Pro is the release qualification scope; control of Creator Studio has not been qualified.</p></div>
      </section>
      <section className="desk-section evidence-desk" id="evidence">
        <div className="section-grid-heading"><div><p className="desk-kicker">04 / CHECK THE SOURCE</p><h2>Open source.<br />Open boundaries.</h2></div><p>Release documentation, ongoing development and archived recordings have different scopes. No test counter can erase that distinction.</p></div>
        <div className="evidence-rows">
          <details><summary><span>RELEASE</span><strong>v{productFacts.version}</strong><span>Released {release.releaseDateLabel}</span><i aria-hidden="true">+</i></summary><div>
            <h3>What changed in {productFacts.version}</h3>
            <p>{release.fix}</p>
            <p>{release.affected}</p>
            <h3>In 3.23.2</h3>
            <p>{release.earlier}</p>
            <h3>New in 3.24.0</h3>
            <ul className="release-changes">{release.changes.map((change) => <li key={change}>{change}</li>)}</ul>
            <p>{release.knownLimits}</p>
            <p>Verification scope as of {release.factsAsOf}: {release.measurementScope}.</p>
            <section lang="ko">
              <h3>v{productFacts.version} 변경 사항</h3>
              <p>{release.ko.fix}</p>
              <p>{release.ko.affected}</p>
              <h3>3.23.2</h3>
              <p>{release.ko.earlier}</p>
              <h3>3.24.0의 새로운 기능</h3>
              <ul className="release-changes">{release.ko.changes.map((change) => <li key={change}>{change}</li>)}</ul>
              <p>{release.ko.knownLimits}</p>
              <p>{release.ko.measurementScope}</p>
              <p>{release.ko.locales}</p>
            </section>
            <p data-release-note="distribution">{release.distribution.github} {release.distribution.packageManagers} {release.distribution.getToday} {release.clientNote}</p><p>Installation and product documentation on this site are pinned to the v{productFacts.version} tag, not unreleased changes. {release.distribution.next}</p>
            <p>LogicProMCP SHA-256 <code style={{ overflowWrap: "anywhere" }}>{release.binarySha256}</code></p>
            <a href={githubUrl + "/releases/tag/v" + productFacts.version}>Release notes and artifacts</a><p>Since 3.19.0 a request that times out cannot start a later write; an effect that may have happened is reported as unknown and unsafe to retry. Claude Desktop can start the same server twice, so only one process owns the virtual MIDI port group and the other keeps its MIDI channels degraded until restarted.</p><a href={productFacts.apiUrl}>Tagged API contract</a></div></details>
          <details><summary><span>QUALIFICATION</span><strong>Logic Pro 13.0.1</strong><span>41 of 164 operations</span><i aria-hidden="true">+</i></summary><div><p>{productFacts.qualification}</p><p>{productFacts.locales}</p><p>Known limitations: Logic 12.2+ does not accept the legacy Key Commands plist import, so Key Commands operations stay unattended_unavailable; setup_arm_key refuses for it-IT, pt-BR and zh-TW; Logic Pro Creator Studio has not been qualified on any host.</p><a href={productFacts.qualificationUrl}>Not-qualified list with reasons</a></div></details>
          <details><summary><span>DEVELOPMENT</span><strong>Current main</strong><span>Changes after the release</span><i aria-hidden="true">+</i></summary><div><p>Issue fixes and pull requests on main are ongoing development. Their local tests are not a release qualification claim.</p><a href={githubUrl + "/pulls"}>Follow pull requests</a><a href={githubUrl + "/issues"}>Known limitations and open issues</a></div></details>
          <details><summary><span>RECORDING</span><strong>Session 001</strong><span>Archived product demo</span><i aria-hidden="true">+</i></summary><div><p>The full film, linked as Original under the player, is a real Claude Code session recorded on November 21, 2026 on Logic Pro 13.0 with the published v3.19.0 binary. It shows 14 writes (counting transport play); all 14 returned State A (verified) and the median round trip at the server boundary was 437 ms. Its eleventh request, stop playback, returned State C (readback mismatch) on Logic 13 and is not shown. It is not a live connection to your Mac or a compatibility guarantee.</p><a href={githubUrl + "/blob/main/docs/media/README.md"}>Recording provenance</a></div></details>
        </div>
        <p className="program-note">Officially selected for Anthropic&apos;s Claude for Open Source program. <a href={productFacts.readmeUrl + "#selected-for-anthropics-claude-for-open-source-program"}>Project announcement</a></p>
      </section>
      <section className="desk-section reading-desk" id="docs">
        <p className="desk-kicker">05 / ON THE DESK</p><h2>Go deeper.</h2>
        <div className="reading-links">{[
          ["01", "Setup", "Permissions, routing and recovery.", productFacts.setupUrl],
          ["02", "API", "Tools, resources and the outcome contract.", productFacts.apiUrl],
          ["03", "Security", "Trust boundaries and installer hardening.", productFacts.securityUrl],
          ["04", "Changelog", "What shipped, and what remains deferred.", productFacts.changelogUrl],
        ].map(([number, title, description, href]) => <a key={title} href={href}><span>{number}</span><h3>{title}</h3><p>{description}</p><span className="reading-action">Read documentation</span></a>)}</div>
      </section>
    </main>
    <footer className="desk-footer"><Link prefetch={false} className="desk-brand" href="/">Logic Pro <span>MCP</span></Link><p>Independent open-source project. Logic Pro is a trademark of Apple Inc.</p><a href={githubUrl}>MIT licensed. Built in the open.</a></footer>
  </>;
}
