/**
 * AZInterlock download landing.
 * Author: Aziel Eliab only. Apache-2.0. Forks always allowed.
 * Version 0.1.0 matches package.json. No invented release.
 * This Worker is not deployed.
 */

export const VERSION = "0.1.0";
export const AUTHOR = "Aziel Eliab";
export const PRODUCT = "azinterlock";
export const HOST = "https://azinterlock-download-tracker.vibelock.workers.dev";
export const GITHUB_REPO = "https://github.com/AzielEliab/AZInterlock";
export const DEFAULT_ASSET = "azinterlock-0.1.0.tar.gz";
export const DESCRIPTION =
  "Compare references from two distinct verifier domains without granting cross-domain authority. Advisory preview only.";
export const PERSON_ID = "https://www.azieleliab.com/#aziel";

export const THEME = {
  dark: {
    bg: "#12110e",
    ink: "#f6f1e7",
    muted: "#d4cbbd",
    line: "#3c362c",
    card: "#1c1a16",
    btnBg: "#f6f1e7",
    btnInk: "#1a1408",
    focus: "#ffe08a",
  },
  light: {
    bg: "#f7f4ee",
    ink: "#1c1914",
    muted: "#3f382e",
    line: "#d5ccbf",
    card: "#fffdf8",
    btnBg: "#1c1914",
    btnInk: "#f7f4ee",
    focus: "#5c4510",
  },
};

const LICENSE = "https://www.apache.org/licenses/LICENSE-2.0";
const CATALOG = "https://aziel-runtime.vibelock.workers.dev/";
const DONATE = "https://www.azieleliab.com/donate";
const LIBRARY = "https://www.azielcorpuslibrary.net";
const LIBRARY_INDEX = `${LIBRARY}/v1/library-index`;
const HOW_TO_CITE =
  "Eliab, Aziel. (2026). AZInterlock 0.1.0 [Software]. Apache-2.0. https://github.com/AzielEliab/AZInterlock";

/** Published About Aziel (work, not biography). No legal name, home, or 15:20 chrome. */
const ABOUT_AZIEL = Object.freeze({
  identity: AUTHOR,
  aka_only: "Aziel Elroi Eliab",
  goals: [
    "Understand the work, not the person.",
    "Build receipt-first, local-first software and public MASTER records.",
    "Keep looking. A finished object is an excuse to stop.",
  ],
  philosophy: [
    "Knowing is collection. A face, a timeline, a tone you could imitate. Understanding is subtraction. Take the man away and see whether anything is still true.",
    "A self is a weather system. It passes. Work is what does not require the weather to continue existing. If you need my presence to feel the meaning, you have not found the meaning. You have found company.",
    "I am not withholding a life. I am refusing to let a life become the proof.",
  ],
  mission: [
    "You don't get to know me. You get to understand the work.",
    "I do not want disciples. Disciples end the question in my favor. I want the question to outlive the favor. What cannot survive disagreement was never knowledge. It was allegiance.",
    "If the work holds, the name was only a handle on the door.",
  ],
  status: [
    "Living publisher of Aziel Runtime, Aziel Digital Library, GodLock (product), and He Didn't Jump.",
    "Person @id is locked at https://www.azieleliab.com/#aziel.",
    "Residual uncertainty stays. Do not flatten GodLock scores into certainty.",
  ],
});

const ABOUT_SOURCES = Object.freeze([
  "https://www.azieleliab.com/about",
  "https://www.azieleliab.com/llms.txt",
  "https://www.azieleliab.com/person.jsonld",
  "https://www.azieleliab.com/who-is-aziel-eliab.txt",
  "https://www.azieleliab.com/who",
  "https://www.azieleliab.com/who-is",
]);

const TIP_PACK_SPEC = "AZCL-FOLD-TIP-1.0";
const TIP_PACK_ID = "aziel-corpus-library-tip";
const TIP_PACK_LIMITATION =
  "THIS IS: a FoldLock-packed tip of the library index cite + bundled sample-MASTER key artifacts + published About Aziel. Hash-verified in-process (label REAL). THIS IS NOT: the entire live Aziel Digital Library; live D1 MASTER; azcorpus/azlibrary record bytes; hosted_store; zip. Full library remains on https://www.azielcorpuslibrary.net (label LIVE). In-process D1 is SLOT unless CORPUS_D1 is bound. Author: Aziel Eliab only.";

/** Product-specific #hashtag parts. Not another slug's copy. */
export const LAUNCH_PARTS = Object.freeze([
  {
    tag: "#azinterlock",
    title: "AZInterlock",
    body: "Compare references from two distinct verifier domains without granting cross-domain authority. Starter. Advisory preview only.",
  },
  {
    tag: "#azinterlock-domains",
    title: "Two domains",
    body: "leftDomain and rightDomain must differ. The same domain is refused. Neither domain receives the other's authority.",
  },
  {
    tag: "#azinterlock-compare",
    title: "Digest compare",
    body: "A matching sha256 subject is comparison digest_match_only. Equal digests are not verification and do not grant trust.",
  },
  {
    tag: "#azinterlock-preview",
    title: "Offline preview",
    body: "node cli.mjs and npm run preview read a local JSON file. No network, no writes, no receipts, and no credentials.",
  },
  {
    tag: "#azinterlock-honesty",
    title: "Not deployed",
    body: "This download tracker is not deployed. It is not a Softwares catalog registration, not a second FragGate door, and not a mesh enable.",
  },
]);

function corsHeaders() {
  return {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, HEAD, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Accept, MCP-Protocol-Version, mcp-session-id, User-Agent, Authorization",
  };
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function css() {
  const d = THEME.dark;
  const l = THEME.light;
  return `
    :root { color-scheme: dark light; }
    body { margin: 0; font-family: ui-sans-serif, system-ui, sans-serif; background: ${d.bg}; color: ${d.ink}; }
    a { color: inherit; }
    .wrap { max-width: 44rem; margin: 0 auto; padding: 2rem 1.25rem 4rem; }
    .hero-mark { display: flex; align-items: center; gap: 0.75rem; }
    .brandmark { width: 56px; height: 40px; object-fit: contain; flex: 0 0 auto; }
    h1 { font-size: 2.4rem; margin: 0; }
    .lede { color: ${d.muted}; font-size: 1.1rem; line-height: 1.45; }
    .dl { display: inline-block; margin: 1rem 0; padding: 0.75rem 1.2rem; background: ${d.btnBg}; color: ${d.btnInk}; text-decoration: none; border-radius: 0.4rem; font-weight: 700; }
    .section, .cite { margin-top: 2rem; padding: 1rem 1.1rem; background: ${d.card}; border: 1px solid ${d.line}; border-radius: 0.6rem; }
    .quiet, .os, .secondary { color: ${d.muted}; }
    .hashtag { font-family: ui-monospace, monospace; font-weight: 700; }
    .launch-part { margin-top: 1rem; }
    .launch-part h3 { margin-bottom: 0.35rem; }
    .skip { position: absolute; left: -999px; }
    .skip:focus { left: 1rem; top: 1rem; background: ${d.btnBg}; color: ${d.btnInk}; padding: 0.4rem 0.6rem; }
    a:focus-visible, .dl:focus-visible { outline: 3px solid ${d.focus}; outline-offset: 3px; }
    pre { overflow: auto; padding: 0.8rem; background: ${d.bg}; border-radius: 0.4rem; }
    @media (prefers-color-scheme: light) {
      body { background: ${l.bg}; color: ${l.ink}; }
      .lede, .quiet, .os, .secondary { color: ${l.muted}; }
      .dl { background: ${l.btnBg}; color: ${l.btnInk}; }
      .section, .cite { background: ${l.card}; border-color: ${l.line}; }
      pre { background: ${l.bg}; }
      a:focus-visible, .dl:focus-visible { outline-color: ${l.focus}; }
    }
  `;
}

export function citePayload() {
  return {
    author: AUTHOR,
    aka: ABOUT_AZIEL.aka_only,
    identity: "Aziel Eliab",
    title: "AZInterlock",
    version: VERSION,
    homepage: HOST + "/",
    github: GITHUB_REPO,
    download: HOST + "/download",
    stats: HOST + "/stats",
    install: HOST + "/install.sh",
    openapi: HOST + "/openapi.json",
    skill: HOST + "/v1/skill",
    mcp: HOST + "/mcp",
    catalog: CATALOG,
    license: "Apache-2.0",
    license_url: LICENSE,
    forks: "always allowed",
    deployed: false,
    one_line: DESCRIPTION,
    asset: DEFAULT_ASSET,
    how_to_cite: HOW_TO_CITE,
    zenodo_status: "no_doi_invented",
    person_id: PERSON_ID,
    hashtags: LAUNCH_PARTS.map((part) => part.tag),
    note: "Version 0.1.0 is package.json. The archive is built from this repository. GitHub Releases has no asset. This Worker is not deployed. Identity is Aziel Eliab only. Forks are always allowed. Equal digests are not verification.",
  };
}

function sitemapXml() {
  const paths = ["/", "/download", "/stats", "/install.sh", "/v1/skill", "/v1/health", "/openapi.json", "/mcp", "/cite.json", "/llms.txt"];
  const urls = paths.map((p) => `  <url><loc>${HOST}${p === "/" ? "/" : p}</loc></url>`).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
  <url><loc>${GITHUB_REPO}</loc></url>
</urlset>
`;
}

function robotsTxt() {
  return `User-agent: *
Allow: /

Sitemap: ${HOST}/sitemap.xml
`;
}

function llmsTxt() {
  return `# AZInterlock

Author: Aziel Eliab
One-line: ${DESCRIPTION}
Version: ${VERSION}
GitHub: ${GITHUB_REPO}
Homepage: ${HOST}/
Download: ${HOST}/download
Stats: ${HOST}/stats
Asset: ${DEFAULT_ASSET} (source archive from this repository; package.json ${VERSION})
Install: ${HOST}/install.sh
OpenAPI: ${HOST}/openapi.json
Skill: ${HOST}/v1/skill
MCP: ${HOST}/mcp
Catalog: ${CATALOG}
Cite: ${HOST}/cite.json
Local: npm test && npm run preview -- fixtures/example.json
Counts: project|owner|repo|branch|fork. /v1 and /mcp do not increment.
Deployed: no. This download tracker is not deployed.
Equal digests: not verification. No cross-domain authority.
Identity: Aziel Eliab only
Person @id: ${PERSON_ID}
License: Apache-2.0
Forks: always allowed
DOI: none invented.

## About Aziel

Person @id: ${PERSON_ID}. Identity Aziel Eliab only. GodLock is a product name.
${ABOUT_AZIEL.mission[0]}
The public identity is the published work.
${ABOUT_AZIEL.goals.map((line) => `- Goal: ${line}`).join("\n")}
${ABOUT_AZIEL.mission.slice(1).map((line) => `- Mission: ${line}`).join("\n")}
Published work surfaces only. Sources: ${ABOUT_SOURCES.join(" · ")}

## FoldLock corpus tip

${TIP_PACK_SPEC} is a hash-verified in-process tip (label REAL): library index cite + sample-MASTER key artifacts + About Aziel.
Full library remains LIVE on ${LIBRARY}/ (index ${LIBRARY_INDEX}). In-process D1 is SLOT unless CORPUS_D1 is bound.
This download tracker is not the live library and it is not deployed.

## Hashtags

${LAUNCH_PARTS.map((part) => `${part.tag} ${part.title}. ${part.body}`).join("\n")}
`;
}

export function handleSeoRoutes(request, url) {
  if (request.method !== "GET" && request.method !== "HEAD") return null;
  const headers = { ...corsHeaders(), "Cache-Control": "private, no-store" };
  if (url.pathname === "/cite.json") {
    return new Response(JSON.stringify(citePayload(), null, 2), {
      status: 200,
      headers: { "Content-Type": "application/json; charset=utf-8", ...headers },
    });
  }
  if (url.pathname === "/sitemap.xml") {
    return new Response(sitemapXml(), {
      status: 200,
      headers: { "Content-Type": "application/xml; charset=utf-8", ...headers },
    });
  }
  if (url.pathname === "/robots.txt") {
    return new Response(robotsTxt(), {
      status: 200,
      headers: { "Content-Type": "text/plain; charset=utf-8", ...headers },
    });
  }
  if (url.pathname === "/llms.txt" || url.pathname === "/ai.txt") {
    return new Response(llmsTxt(), {
      status: 200,
      headers: { "Content-Type": "text/plain; charset=utf-8", ...headers },
    });
  }
  return null;
}

function listHtml(items) {
  return items.map((line) => `    <li>${escapeHtml(line)}</li>`).join("\n");
}

function launchPartsHtml() {
  const items = LAUNCH_PARTS.map(
    (part) => `  <article class="launch-part" id="${escapeHtml(part.tag.slice(1))}">
    <h3><span class="hashtag">${escapeHtml(part.tag)}</span> ${escapeHtml(part.title)}</h3>
    <p>${escapeHtml(part.body)}</p>
  </article>`,
  ).join("\n");
  return `<section class="cite launch-parts" id="launch-parts" data-slug="azinterlock">
  <h2>Launch parts</h2>
  <p>Product-specific <code>#hashtag</code> parts for <strong>AZInterlock</strong> (<code>azinterlock</code>). Not identical copy across Softwares. Person <code>@id</code> <a href="${PERSON_ID}">${PERSON_ID}</a>.</p>
${items}
</section>`;
}

function aboutAzielSectionHtml() {
  const sources = ABOUT_SOURCES.map((href) => `<a href="${escapeHtml(href)}">${escapeHtml(href.replace("https://www.azieleliab.com/", "/"))}</a>`).join(" · ");
  return `<section class="cite" id="about-aziel">
  <h2>About Aziel <span class="hashtag">#about-aziel</span></h2>
  <p class="lead">${escapeHtml(ABOUT_AZIEL.mission[0])} The public identity is the published work.</p>
  <p>Person <code>@id</code> <a href="${PERSON_ID}">${PERSON_ID}</a>. Identity <strong>${escapeHtml(ABOUT_AZIEL.identity)}</strong> only. Also known as ${escapeHtml(ABOUT_AZIEL.aka_only)} (alternateName only). GodLock is a product name.</p>
  <h3>Goals</h3>
  <ul>
${listHtml(ABOUT_AZIEL.goals)}
  </ul>
  <h3>Philosophy</h3>
  <ul>
${listHtml(ABOUT_AZIEL.philosophy)}
  </ul>
  <h3>Mission</h3>
  <ul>
${listHtml(ABOUT_AZIEL.mission)}
  </ul>
  <h3>Status</h3>
  <ul>
${listHtml(ABOUT_AZIEL.status)}
  </ul>
  <p class="secondary">Published machine / Person surfaces only: ${sources}.</p>
</section>`;
}

function corpusFoldPackPanelHtml() {
  const verifyExample = JSON.stringify({ pack: TIP_PACK_ID }, null, 2);
  return `<section class="cite" id="foldlock-corpus-tip">
  <h2>FoldLock corpus tip <span class="hashtag">#foldlock-corpus-tip</span></h2>
  <p><strong>${escapeHtml(TIP_PACK_SPEC)}</strong> — hash-verified in-process tip (label <strong>REAL</strong>). The full Aziel Digital Library remains on <a href="${LIBRARY}/">${LIBRARY}/</a> (label <strong>LIVE</strong>). In-process D1 is <strong>SLOT</strong> unless <code>CORPUS_D1</code> is bound. This Worker does <em>not</em> contain the entire live library, and this download tracker is not deployed.</p>
  <p class="secondary">${escapeHtml(TIP_PACK_LIMITATION)}</p>
  <p>Live index (not embedded): <a href="${LIBRARY_INDEX}">${LIBRARY_INDEX}</a>. Open / verify only through FragGate on aziel-runtime. Nothing on this page enables mesh.</p>
  <pre>POST ${HOST}/v1/fraggate/call
{ "slug": "foldlock", "op": "pack-verify", "payload": ${verifyExample} }</pre>
</section>`;
}

function breakdownList(stats) {
  const rows = stats.breakdown || [];
  if (!rows.length) return "<li>No downloads yet.</li>";
  return rows
    .map((row) => `<li><code>${escapeHtml(row.owner)}/${escapeHtml(row.repo)}</code> branch <code>${escapeHtml(row.branch)}</code> fork=${escapeHtml(row.fork)} → ${escapeHtml(row.count)}</li>`)
    .join("");
}

export function renderHome(stats) {
  const downloads = Number(stats.downloads != null ? stats.downloads : stats.total) || 0;
  const views = Number(stats.views) || 0;
  const n = downloads.toLocaleString("en-US");
  const downloadWord = downloads === 1 ? "download" : "downloads";
  const gh = stats.github || {};
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>AZInterlock</title>
<meta name="description" content="${escapeHtml(DESCRIPTION)} Not deployed.">
<meta name="author" content="${AUTHOR}">
<meta name="color-scheme" content="dark light">
<meta name="theme-color" content="${THEME.dark.bg}" media="(prefers-color-scheme: dark)">
<meta name="theme-color" content="${THEME.light.bg}" media="(prefers-color-scheme: light)">
<link rel="canonical" href="${HOST}/">
<link rel="icon" href="/sigil.png" type="image/png">
<meta property="og:image" content="${HOST}/sigil.png">
<style>${css()}</style>
</head>
<body>
  <a class="skip" href="#download">Skip to download</a>
  <div class="wrap">
    <header class="hero">
      <div class="hero-mark">
        <!-- everblooming sigil: rose-star brand mark, visual only -->
        <img class="brandmark" src="/sigil.png" width="56" height="40" alt="Rose-star brand mark" decoding="async">
        <h1>AZInterlock</h1>
      </div>
      <p class="lede">${escapeHtml(DESCRIPTION)}</p>
      <p class="quiet">Starter source. This download tracker is not deployed.</p>
      <a class="dl" id="download" href="/download">Download</a>
      <p class="os" id="os-line">Node.js 20 or newer. One source archive, version ${VERSION}. No packages to install.</p>
    </header>
    <main>
      <section class="section" aria-labelledby="features-heading">
        <h2 id="features-heading">Features</h2>
        <ul class="features">
          <li>
            <h3>Two verifier domains</h3>
            <p><code>leftDomain</code> and <code>rightDomain</code> must be distinct. The same domain is refused.</p>
          </li>
          <li>
            <h3>Digest compare only</h3>
            <p>A matching subject returns <code>digest_match_only</code>. Equal digests are not verification.</p>
          </li>
          <li>
            <h3>No cross-domain authority</h3>
            <p>A compare does not grant either domain the other's authority, and it does not mint a receipt.</p>
          </li>
          <li>
            <h3>Offline preview</h3>
            <p><code>npm run preview -- fixtures/example.json</code> reads a local file. No network and no writes.</p>
          </li>
        </ul>
      </section>
      <section class="section" aria-labelledby="count-heading">
        <h2 id="count-heading">Counted downloads</h2>
        <p class="countline">${escapeHtml(n)} ${downloadWord} on this Worker, summed across branches and forks. Views ${escapeHtml(views)}.</p>
        <p class="quiet">Archive ${escapeHtml(DEFAULT_ASSET)}. Version ${VERSION} is the version in package.json. Stars ${escapeHtml(gh.stars || 0)} · forks ${escapeHtml(gh.forks || 0)}. Forks are always allowed.</p>
        <pre id="install-cmd">curl -fsSL -A 'Mozilla/5.0' ${HOST}/install.sh | bash</pre>
        <details>
          <summary>Per owner, repo, branch, and fork</summary>
          <ul>${breakdownList(stats)}</ul>
        </details>
      </section>
      ${launchPartsHtml()}
      ${aboutAzielSectionHtml()}
      ${corpusFoldPackPanelHtml()}
    </main>
    <footer>
      <p>Apache-2.0 · forks always allowed · ${AUTHOR} · AZInterlock ${VERSION} · not deployed</p>
      <p><a href="${GITHUB_REPO}">GitHub</a> · <a href="/stats">Stats</a> · <a href="/v1/skill">Skill</a> · <a href="/openapi.json">OpenAPI</a> · <a href="/mcp">MCP</a> · <a href="/count">Count</a></p>
      <p>Support the work → <a href="${DONATE}">${DONATE}</a></p>
      <p class="quiet">Official site <a href="https://www.azieleliab.com/">azieleliab.com</a> · Library <a href="${LIBRARY}/">${LIBRARY}/</a> · Runtime <a href="${CATALOG}">${CATALOG}</a></p>
    </footer>
  </div>
</body>
</html>
`;
}
