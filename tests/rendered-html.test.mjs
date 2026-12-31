import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";
import { fetchFromBuild } from "../scripts/lib/next-server.mjs";
import releaseFacts from "../app/content/release-facts.json" with { type: "json" };

async function render(pathname = "/") {
  return fetchFromBuild(pathname);
}

test("Given the production build, when the landing page renders, then product proof is present", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const policy = JSON.parse(await readFile(new URL("./security-policy.json", import.meta.url), "utf8"));
  for (const [header, value] of Object.entries(policy)) assert.equal(response.headers.get(header), value, `${header} must be served`);

  const html = await response.text();
  assert.match(html, /<title>Logic Pro MCP Server for Claude, Cursor &amp; AI Agents<\/title>/i);
  assert.match(html, /Your session\.<br\/>.*Agent-operated\./);
  assert.match(html, /<strong>10<\/strong> compact tools/);
  assert.match(html, /<strong>12<\/strong> resource templates/);
  assert.match(html, /INTERACTIVE EXAMPLE \/ NOT LIVE/);
  assert.doesNotMatch(html, /3,211|>CONNECTED<|>LIVE</);
  assert.match(html, /softwareVersion&quot;|softwareVersion/);
  // The first frame is a plain server-rendered image that is high priority and has a reserved size;
  // the <video> is only created when playback is requested, so the recording is never fetched on load.
  const firstFrame = html.match(/<img[^>]+src="\/session-poster\.webp"[^>]*>/)?.[0] ?? "";
  assert.match(firstFrame, /fetchPriority="high"/);
  assert.match(firstFrame, /width="1024"/);
  assert.match(firstFrame, /height="576"/);
  assert.match(firstFrame, /alt="[^"]+"/);
  assert.match(firstFrame, /srcSet="\/session-poster-660\.webp 660w, \/session-poster\.webp 1024w"/);
  assert.doesNotMatch(html, /<video/);
  assert.doesNotMatch(html, /session-demo\.mp4/);
  assert.match(html, /Recording position/);
  assert.match(html, /logic:\/\/system\/operations/);
  assert.match(html, /41 of 164 operations are live-qualified/);
  assert.match(html, /Claude for Open Source program/);
  assert.match(html, /PUBLIC SURFACE/);
  assert.match(html, /Known limitations/);
  assert.match(html, /Go deeper/);
  assert.match(html, /BEFORE YOU INSTALL/);
  assert.match(html, /application\/ld\+json/);
  const jsonLdMatch = html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/);
  assert.ok(jsonLdMatch, "JSON-LD graph must be rendered");
  const jsonLd = JSON.parse(jsonLdMatch[1]);
  assert.equal(jsonLd["@context"], "https://schema.org");
  assert.deepEqual(
    jsonLd["@graph"].map((entry) => entry["@type"]),
    ["Organization", "WebSite", "WebPage", "SoftwareApplication"],
  );
  assert.deepEqual(jsonLd["@graph"][3].offers, {
    "@type": "Offer",
    price: 0,
    priceCurrency: "USD",
  });
  assert.equal(jsonLd["@graph"][3].softwareVersion, releaseFacts.version);
  assert.deepEqual(jsonLd["@graph"][1].publisher, { "@id": "https://logicpromcp.com/#organization" });
  assert.match(html, new RegExp(`blob/v${releaseFacts.version.replaceAll(".", "\\.")}/docs/API\\.md`));
  assert.match(html, /rel="canonical" href="https:\/\/logicpromcp\.com"/);
  assert.match(html, /<meta name="theme-color" content="#f1f0eb"\/>/);
  assert.match(html, /<meta name="google-site-verification" content="bUwMzrGp8x19XCEN1zdyLQTR4IfRIwGXfOOcEikcnGc"\/>/);
  assert.match(html, /href="#main">Skip to main content<\/a>/);
  assert.match(response.headers.get("content-security-policy") ?? "", /frame-ancestors 'none'/);
  assert.equal(response.headers.get("x-content-type-options"), "nosniff");
  assert.equal(response.headers.get("x-frame-options"), "DENY");
  assert.equal(response.headers.get("referrer-policy"), "strict-origin-when-cross-origin");
  assert.doesNotMatch(html, /codex-preview|react-loading-skeleton|Your site is taking shape/);
});

test("Given the discovery routes, when crawlers request them, then typed canonical content is returned", async () => {
  const [robotsResponse, sitemapResponse, llmsResponse] = await Promise.all([
    render("/robots.txt"),
    render("/sitemap.xml"),
    render("/llms.txt"),
  ]);
  const [robots, sitemap, llms] = await Promise.all([
    robotsResponse.text(),
    sitemapResponse.text(),
    llmsResponse.text(),
  ]);

  assert.match(robotsResponse.headers.get("content-type") ?? "", /^text\/plain\b/i);
  assert.match(sitemapResponse.headers.get("content-type") ?? "", /^(?:application|text)\/xml\b/i);
  assert.match(llmsResponse.headers.get("content-type") ?? "", /^text\/plain\b/i);
  assert.match(robots, /Sitemap: https:\/\/logicpromcp\.com\/sitemap\.xml/i);
  assert.match(sitemap, /<loc>https:\/\/logicpromcp\.com<\/loc>/);
  assert.match(llms, /https:\/\/github\.com\/MongLong0214\/logic-pro-mcp/);
  assert.match(llms, /brew install logic-pro-mcp/);
});

test("Given the finished site, when assets are inspected, then starter artifacts are absent", async () => {
  const [page, layout, css, packageJson] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
    access(new URL("../public/og.png", import.meta.url)),
    access(new URL("../public/favicon.svg", import.meta.url)),
  ]);

  assert.match(page, /githubUrl, siteUrl/);
  assert.match(layout, /images: \["\/og\.png"\]/);
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);
  assert.doesNotMatch(page + layout, /_sites-preview|codex-preview|SkeletonPreview/);
});

test("Given either LLM discovery route, product guidance stays on the published tag", async () => {
  for (const pathname of ["/llms.txt", "/llms-full.txt"]) {
    const response = await render(pathname);
    assert.equal(response.status, 200);
    const text = await response.text();
    assert.ok(text.includes(`v${releaseFacts.version}`));
    assert.match(text, new RegExp(`blob/v${releaseFacts.version.replaceAll(".", "\\.")}/docs/API\\.md`));
    assert.doesNotMatch(text, /blob\/main\//);
  }
});

const acquisitionRoutes = [
  "/install/claude-code",
  "/install/claude-desktop",
  "/install/cursor",
  "/install/vscode",
  "/guides/logic-pro-mcp",
  "/guides/control-logic-pro-with-claude",
  "/use-cases/compose-midi",
  "/use-cases/mixer-automation",
  "/use-cases/batch-export",
];

test("Given the approved acquisition manifest, when every route renders, then each page is canonical and unique", async () => {
  const pages = await Promise.all(acquisitionRoutes.map(async (pathname) => {
    const response = await render(pathname);
    return { pathname, response, html: await response.text() };
  }));

  const titles = new Set();
  const headings = new Set();
  for (const { pathname, response, html } of pages) {
    assert.equal(response.status, 200, pathname);
    assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
    assert.match(html, new RegExp(`rel="canonical" href="https://logicpromcp\\.com${pathname}"`));
    const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
    const heading = html.match(/<h1[^>]*>([^<]+)<\/h1>/)?.[1];
    assert.ok(title, `${pathname} title`);
    assert.ok(heading, `${pathname} h1`);
    titles.add(title);
    headings.add(heading);
    assert.match(html, /application\/ld\+json/);
    assert.match(html, /View source on GitHub/);
    const jsonLdMatch = html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/);
    assert.ok(jsonLdMatch, `${pathname} JSON-LD`);
    const graph = JSON.parse(jsonLdMatch[1])["@graph"];
    const types = graph.map((entry) => entry["@type"]);
    assert.deepEqual(types.slice(0, 2), ["WebPage", "BreadcrumbList"]);
    if (pathname.startsWith("/install/")) {
      assert.equal(types[2], "HowTo");
      assert.doesNotMatch(html, /Evidence reviewed 2026-07-13/);
    } else {
      assert.deepEqual(types, ["WebPage", "BreadcrumbList"]);
      assert.match(html, /Product sources reviewed October 5, 2026/);
    }
  }
  assert.equal(titles.size, acquisitionRoutes.length);
  assert.equal(headings.size, acquisitionRoutes.length);
});

test("Given release-facts.json, when the landing page and llms.txt render, then they show its version, date, distribution state and changes", async () => {
  const decode = (value) => value.replaceAll("&quot;", '"').replaceAll("&#x27;", "'").replaceAll("&amp;", "&").replaceAll("&lt;", "<").replaceAll("&gt;", ">");
  const flat = (value) => decode(value.replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
  const home = flat(await (await render("/")).text());
  const llms = flat(await (await render("/llms.txt")).text());
  assert.match(releaseFacts.version, /^\d+\.\d+\.\d+$/);
  assert.equal(releaseFacts.changes.length, 8);
  assert.equal(releaseFacts.ko.changes.length, releaseFacts.changes.length);
  assert.ok(home.includes(flat(releaseFacts.ko.locales)));
  assert.match(home, /3\.24\.0은 공개된 파일로 Logic의 10개 언어에서 짧은 검사를, 한국어와 영어 두 언어에서 전체 릴리스 검사를 마쳤습니다/);
  assert.match(releaseFacts.binarySha256, /^[a-f0-9]{64}$/i);
  const full = flat(await (await render("/llms-full.txt")).text());
  for (const surface of [home, llms, full]) {
    assert.match(surface, /3\.24\.0 release build was checked on Logic Pro 13\.0\.1: the full release check in two languages, Korean and English, and a short check in all ten Logic languages/);
    assert.ok(surface.includes(releaseFacts.binarySha256));
  }
  assert.ok(releaseFacts.changes.every((change) => change.length <= 240));
  for (const surface of [home, llms, full]) {
    assert.ok(surface.includes(`v${releaseFacts.version}`));
    for (const text of [releaseFacts.distribution.github, releaseFacts.distribution.packageManagers, releaseFacts.distribution.getToday, releaseFacts.clientNote]) {
      assert.ok(surface.includes(flat(text)), `missing from rendered output: ${text.slice(0, 60)}`);
    }
    for (const [notes, title] of [[releaseFacts, "New in 3.24.0"], [releaseFacts.ko, "3.24.0의 새로운 기능"]]) {
      let offset = 0;
      for (const text of [notes.fix, notes.affected, notes.earlier, title, ...notes.changes, notes.knownLimits, notes.measurementScope]) {
        const position = surface.indexOf(flat(text), offset);
        assert.ok(position >= 0, `missing or out of order: ${text.slice(0, 60)}`);
        offset = position + flat(text).length;
      }
      for (const issue of [2046, 969, 1688, 2048]) assert.ok(notes.knownLimits.includes(`#${issue}`));
    }
  }
  assert.ok(home.includes(releaseFacts.releaseDateLabel));
  assert.ok(llms.includes(releaseFacts.releaseDate));
  assert.doesNotMatch(home + llms, new RegExp(`3\\.19\\.0 is (the )?(latest|current)`, "i"));
});
