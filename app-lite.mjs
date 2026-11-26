var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
const { useState, useEffect, useRef, useMemo, Fragment, Image, Floating } = globalThis;
const PAGE_TITLE = "Free the models, in plain words";
const ARTICLE = "https://frontier.replit.com/free-the-models/";
const OTHER_URL = "../";
const TERMS = [{ "id": "harness", "phrase": "harness", "aliases": ["harnesses", "agent harness", "the harness layer", "harness layer"], "def": "The code wrapped around an AI model that turns it into an agent: it gives the model its instructions and tools, runs the loop of think, act, check, and enforces the rules. The model is the brain; the harness is the body and the workplace.", "src": "general", "sections": [{ "id": "router", "label": "Two ways to pick a model" }, { "id": "three-choices", "label": "Three choices" }, { "id": "toolkit", "label": "Four tools" }, { "id": "why", "label": "Why: the bitter lesson" }, { "id": "open", "label": "Still unknown" }] }, { "id": "model-router", "phrase": "model router", "aliases": ["model routers", "router", "routers"], "def": "A switch that picks which AI model handles a request. The article describes two kinds: hand-written rules (heuristics) or a small model that reads each turn and chooses. It decides once, up front.", "src": "article", "sections": [{ "id": "in-short", "label": "The idea in one minute" }, { "id": "router", "label": "Two ways to pick a model" }, { "id": "toolkit", "label": "Four tools" }] }, { "id": "replit-agent", "phrase": "Replit Agent", "aliases": [], "def": "Replit\u2019s AI agent that builds and changes software for its users. The article is about how its harness lets the model decide how to work.", "src": "article", "sections": [{ "id": "in-short", "label": "The idea in one minute" }, { "id": "router", "label": "Two ways to pick a model" }, { "id": "real-turn", "label": "What models really do" }, { "id": "does-it-work", "label": "Does it work?" }, { "id": "open", "label": "Still unknown" }] }, { "id": "core-loop", "phrase": "core loop", "aliases": ["main agent", "core loops"], "def": "The main agent in Replit Agent: the model that talks to the user, plans, and decides at each step whether to do work itself or hand it to a subagent.", "src": "article", "sections": [{ "id": "router", "label": "Two ways to pick a model" }] }, { "id": "subagent", "phrase": "subagent", "aliases": ["subagents", "subagent\u2019s", "subagents\u2019"], "def": "A helper agent the core loop starts with a short brief for one piece of work. It does that piece and reports back, so the main agent\u2019s memory stays clean and several pieces can run at once.", "src": "general", "sections": [{ "id": "router", "label": "Two ways to pick a model" }] }, { "id": "tier", "phrase": "tier", "aliases": ["tiers", "small, standard, and large", "subagent tiers"], "def": "A size class for subagents in Replit Agent: small, standard, or large, each a step up in cost and capability.", "src": "article", "sections": [{ "id": "toolkit", "label": "Four tools" }] }, { "id": "effort", "phrase": "effort", "aliases": ["reasoning effort", "effort level", "effort levels", "effort changes"], "def": "How hard a model thinks before answering: more effort means more hidden reasoning, which costs more tokens and time. The charts use five levels: low, med, high, xhigh, and max.", "src": "article", "sections": [{ "id": "three-choices", "label": "Three choices" }, { "id": "toolkit", "label": "Four tools" }, { "id": "real-turn", "label": "What models really do" }, { "id": "does-it-work", "label": "Does it work?" }, { "id": "open", "label": "Still unknown" }] }, { "id": "cache", "phrase": "cache", "aliases": ["prompt cache", "caching", "cache miss", "cache lifetime", "cache reads"], "def": "Stored work the provider keeps from reading the conversation so far. If the next request starts the same way, the model reuses it instead of re-reading everything; Anthropic\u2019s page describes cache reads as re-using inputs already processed and stored, and prices them lower.", "src": "3", "sections": [{ "id": "toolkit", "label": "Four tools" }] }, { "id": "delegation", "phrase": "delegation", "aliases": ["delegate", "delegates", "delegating"], "def": "Handing a piece of work to someone else, here from the core loop to a subagent.", "src": "general", "sections": [{ "id": "open", "label": "Still unknown" }] }, { "id": "frontier-model", "phrase": "frontier model", "aliases": ["frontier models", "the frontier"], "def": "One of the most capable AI models available at a given time.", "src": "general", "sections": [{ "id": "open", "label": "Still unknown" }] }, { "id": "jagged-frontier", "phrase": "jagged frontier", "aliases": ["the frontier is jagged", "jagged"], "def": "The idea that no single model is best at everything: the strongest coding model may not be the best at designing UIs, making slides, or writing emails.", "src": "article", "sections": [{ "id": "three-choices", "label": "Three choices" }] }, { "id": "domain-aware-subagents", "phrase": "domain-aware subagents", "aliases": ["specialists", "specialist", "domain-aware"], "def": "Subagents built for one kind of job, each with its own model and tools. The article lists read-only explorers, browser testers, reviewers, and a design subagent for slides and UI.", "src": "article", "sections": [{ "id": "three-choices", "label": "Three choices" }, { "id": "toolkit", "label": "Four tools" }] }, { "id": "general-worker", "phrase": "general worker", "aliases": ["general workers", "worker", "workers"], "def": "An all-purpose subagent that can do implementation work, as opposed to a specialist such as an explorer or reviewer.", "src": "article", "sections": [{ "id": "toolkit", "label": "Four tools" }, { "id": "real-turn", "label": "What models really do" }] }, { "id": "explorer", "phrase": "read-only explorer", "aliases": ["read-only explorers", "explorer", "explorers"], "def": "A specialist subagent that searches and reads code but cannot change it.", "src": "article", "sections": [{ "id": "toolkit", "label": "Four tools" }, { "id": "real-turn", "label": "What models really do" }, { "id": "why", "label": "Why: the bitter lesson" }] }, { "id": "sidekick", "phrase": "sidekick architecture", "aliases": ["sidekick", "sidekick\u2019s"], "def": "The comparison setup in the article: the same Replit Agent, with one change, a single long-lived worker instead of the composable subagent options.", "src": "article", "sections": [{ "id": "toolkit", "label": "Four tools" }, { "id": "does-it-work", "label": "Does it work?" }] }, { "id": "deepswe", "phrase": "DeepSWE", "aliases": ["DeepSWE v1.1"], "def": "A coding benchmark from Datacurve: 113 original, long-horizon tasks across 91 open-source repositories in 5 languages, with hand-written checks of behaviour.", "src": "4", "sections": [{ "id": "does-it-work", "label": "Does it work?" }, { "id": "open", "label": "Still unknown" }] }, { "id": "terminal-bench", "phrase": "Terminal-Bench", "aliases": ["Terminal-Bench 4.0"], "def": "A benchmark of hard, multi-step tasks done entirely from a computer terminal. Version 4.0 has 66 tasks; a task passes only if every one of its tests passes.", "src": "9", "sections": [{ "id": "does-it-work", "label": "Does it work?" }] }, { "id": "tokens", "phrase": "tokens", "aliases": ["token"], "def": "The small chunks of text a model reads and writes; providers charge per million of them.", "src": "general", "sections": [{ "id": "real-turn", "label": "What models really do" }] }, { "id": "bitter-lesson", "phrase": "bitter lesson", "aliases": ["The Bitter Lesson", "Sutton\u2019s bitter lesson"], "def": "Rich Sutton\u2019s 2019 essay: across 70 years of AI, general methods that use more computation, search and learning, beat methods built on human knowledge in the long run.", "src": "6", "sections": [{ "id": "why", "label": "Why: the bitter lesson" }] }, { "id": "swarm", "phrase": "swarms of agents", "aliases": ["swarm", "swarms"], "def": "Many agents working on one problem at once, split into groups that can talk to each other.", "src": "1", "sections": [{ "id": "three-choices", "label": "Three choices" }] }, { "id": "gpt-6-astra", "phrase": "GPT-6 Astra", "aliases": ["Astra", "Astra\u2019s"], "def": "OpenAI\u2019s model used as Replit Agent\u2019s core loop in the article\u2019s results. OpenAI\u2019s page lists API pricing of $10 per million input tokens and $50 per million output tokens.", "src": "2", "sections": [{ "id": "toolkit", "label": "Four tools" }, { "id": "real-turn", "label": "What models really do" }, { "id": "does-it-work", "label": "Does it work?" }, { "id": "open", "label": "Still unknown" }] }, { "id": "fable", "phrase": "Fable 5.1", "aliases": ["Fable 5", "Fable", "Claude Fable 5.1", "Fable models"], "def": "Anthropic\u2019s Claude Fable models. Fable 5.1 is the same model as Mythos 5.1 with different safeguards; Anthropic cut its cache-read price by 75%, to $0.25 per million tokens.", "src": "3", "sections": [{ "id": "toolkit", "label": "Four tools" }, { "id": "real-turn", "label": "What models really do" }] }];
const REFS = [{ "n": 1, "title": "On the Navier\u2013Stokes Millennium Prize Problem", "site": "OpenAI", "date": "8 Sep 2026", "url": "https://openai.com/index/navier-stokes-solution/", "used": "Scale of the Navier\u2013Stokes agent swarm (agents, hours, messages, tokens)." }, { "n": 2, "title": "GPT-6 Astra: A new generation of intelligence", "site": "OpenAI", "date": "", "url": "https://openai.com/index/gpt-6-astra", "used": "Astra API prices; cache note; Codex notes instead of compaction; Lovable quote on effort; Astra\u2019s own benchmark table." }, { "n": 3, "title": "Introducing Claude Fable 5.1 and Claude Mythos 5.1", "site": "Anthropic", "date": "Sep 2026", "url": "https://www.anthropic.com/claude-fable-and-mythos-5-1", "used": "Fable 5.1 cache-read price cut and savings; default effort levels; low/medium effort results." }, { "n": 4, "title": "DeepSWE v1.1 leaderboard", "site": "Datacurve", "date": "", "url": "https://deepswe.datacurve.ai/", "used": "DeepSWE task count, repos, languages, design; Astra leaderboard point; mini-swe-agent for all models." }, { "n": 5, "title": "Terminal-Bench", "site": "Stanford / Harbor / Laude Institute", "date": "", "url": "https://www.tbench.ai/", "used": "Terminal-Bench home; now leads with version 4.1." }, { "n": 6, "title": "The Bitter Lesson", "site": "Rich Sutton", "date": "13 Mar 2019", "url": "http://www.incompleteideas.net/IncIdeas/BitterLesson.html", "used": "The essay\u2019s argument and its four cases (chess, Go, speech, vision); quoted line." }, { "n": 7, "title": "Idiosyncrasies in Large Language Models (arXiv:2502.12150)", "site": "Sun, Yin, Xu, Kolter, Liu (ICML 2025)", "date": "ICML 2025", "url": "https://arxiv.org/abs/2502.12150", "used": "97.1% five-way classification result; habits survive rewriting and translation." }, { "n": 8, "title": "Design Arena leaderboard, Builders tab", "site": "Design Arena", "date": "", "url": "https://www.designarena.ai/leaderboard?tab=builders", "used": "Replit (Design Mode) first on Builders, Elo 1268 from 1,259 battles, as of 26 Nov 2026." }, { "n": 9, "title": "Terminal-Bench 4.0 results", "site": "Artificial Analysis", "date": "", "url": "https://artificialanalysis.ai/evaluations/terminalbench-4-0", "used": "Terminal-Bench 4.0: 66 tasks, pass only if all tests pass, mini-swe-agent, three repeats." }];
const C = {
  bg: "#0b0d12",
  elev: "#12161e",
  soft: "#181d27",
  line: "#283041",
  text: "#eceff4",
  muted: "#b6bfcd",
  dim: "#949eb0",
  acc: "#c5f25c",
  accInk: "#10140a"
};
const CSS = `
.fm,.fm-fabwrap{--bg:${C.bg};--elev:${C.elev};--soft:${C.soft};--line:${C.line};--text:${C.text};--muted:${C.muted};--dim:${C.dim};--acc:${C.acc};--accs:rgba(197,242,92,.12);
  --serif:"Iowan Old Style","Palatino Linotype",Palatino,"Book Antiqua",Georgia,ui-serif,serif;
  --sans:system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;
  --mono:ui-monospace,"SF Mono",SFMono-Regular,Menlo,Consolas,"Liberation Mono",monospace}
.fm{background:var(--bg) !important;color:var(--text) !important;font-family:var(--sans);font-size:17px;line-height:1.62;-webkit-text-size-adjust:100%;text-size-adjust:100%;
  overflow-wrap:break-word;padding-bottom:72px}
.fm *{box-sizing:border-box}
.fm :where(p,li,ul,ol,h1,h2,h3,h4,blockquote,figcaption,td,th,label,summary,span,div,a,button,input,nav,section,footer,header,main,figure,strong,b,em,i),.fm-fabwrap :where(a,i,span,nav,button,div){color:inherit;font-family:inherit;font-size:inherit;line-height:inherit;letter-spacing:inherit;max-width:none;margin-inline:0}
.fm-wrap,.fm-wide{margin-inline:auto !important}
.fm a{color:var(--acc) !important;text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:3px}
.fm a:hover{text-decoration-thickness:2px}
.fm :focus-visible,.fm-fabwrap :focus-visible{outline:2px solid var(--acc) !important;outline-offset:2px;border-radius:4px}
.fm-wrap{max-width:760px;margin:0 auto;padding:0 20px}
.fm-wide{max-width:1040px;margin:0 auto;padding:0 20px}
.fm-skip{position:absolute;left:-9999px;top:0}
.fm-skip:focus{left:12px;top:12px;z-index:50;background:var(--elev);padding:8px 12px;border-radius:8px}
.fm h1,.fm h2,.fm h3,.fm h4{color:var(--text) !important;font-family:var(--serif);font-weight:600;letter-spacing:-.01em;margin:0}
.fm h1{font-size:clamp(34px,6.2vw,60px);line-height:1.04;letter-spacing:-.02em}
.fm h2{font-size:clamp(26px,4vw,36px);line-height:1.12;margin:0 0 14px}
.fm h3{font-size:21px;line-height:1.25;margin:26px 0 8px}
.fm p{margin:0 0 16px}
.fm-kick{font-family:var(--mono);font-size:12.5px;letter-spacing:.08em;text-transform:uppercase;color:var(--dim) !important}
.fm-kick b{color:var(--acc) !important;font-weight:600}
.fm-lede{font-family:var(--serif);font-size:clamp(19px,2.6vw,23px);line-height:1.45;color:var(--muted) !important;margin:16px 0 22px}
.fm-hero{padding:28px 0 8px;position:relative}
.fm-cover{position:relative;border-radius:18px;overflow:hidden;border:1px solid var(--line);margin:0 0 22px;background:#16181d}
.fm-credit{display:grid;grid-template-columns:1fr;gap:4px;border-left:2px solid var(--acc);padding:4px 0 4px 14px;margin:0 0 20px;font-size:14.5px;color:var(--muted) !important}
.fm-credit strong{color:var(--text) !important;font-weight:600}
.fm-pair{display:flex;flex-wrap:wrap;gap:10px;margin:6px 0 4px}
.fm-btnlink{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:10px 16px;border-radius:999px;border:1px solid var(--line);background:var(--elev) !important;color:var(--text) !important;text-decoration:none !important;font-size:15px;font-weight:550}
.fm-btnlink:hover{border-color:var(--acc)}
.fm-btnlink.is-acc{background:var(--acc) !important;color:${C.accInk} !important;border-color:var(--acc)}
.fm-map{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:8px;margin:18px 0 8px !important;padding:0 !important;list-style:none;counter-reset:ch}
.fm-map li{margin:0 !important;padding:0 !important}
.fm-map a{display:flex;gap:10px;align-items:baseline;min-height:44px;padding:10px 12px;border:1px solid var(--line);border-radius:12px;background:var(--elev) !important;color:var(--text) !important;text-decoration:none !important;font-size:14.5px;line-height:1.3}
.fm-map a:hover{border-color:var(--acc)}
.fm-map span{flex:none;white-space:nowrap;font-family:var(--mono);font-size:12px;color:var(--acc) !important}
.fm-ch{padding:44px 0 8px;scroll-margin-top:16px}
.fm-chhead{display:flex;flex-wrap:wrap;align-items:baseline;gap:6px 14px;margin:0 0 10px}
.fm-chno{font-family:var(--mono);font-size:12.5px;color:var(--acc) !important;letter-spacing:.08em}
.fm-dots{display:inline-flex;gap:4px;align-items:center}
.fm-dots i{display:block;width:14px;height:3px;border-radius:2px;background:var(--line)}
.fm-dots i.on{background:var(--acc)}
.fm-next{display:flex;justify-content:flex-end;margin:18px 0 0}
.fm-next a{font-size:14.5px}
.fm-cite{font-family:var(--mono);font-size:.72em;vertical-align:super;line-height:0;margin-left:1px;text-decoration:none !important;padding:0 1px}
.fm-q{margin:18px 0 20px;padding:4px 0 4px 18px;border-left:2px solid var(--acc);font-family:var(--serif);font-size:20px;line-height:1.45;color:var(--text) !important}
.fm-q footer{font-family:var(--sans);font-size:13px;color:var(--dim) !important;margin-top:6px}
.fm-note{font-size:14.5px;color:var(--muted) !important;background:var(--elev);border:1px solid var(--line);border-radius:12px;padding:12px 14px;margin:0 0 18px}
.fm-note b{color:var(--text) !important}
.fm-flag{border-color:#5d4b1c;background:#17140b}
.fm-flag b{color:#f3d27a !important}
.fm .fm-list{margin:0 0 18px !important;padding:0 0 0 1.15em !important}
.fm-list li{margin:0 0 8px}
.fm-card{background:var(--elev);border:1px solid var(--line);border-radius:16px;padding:18px}
.fm-grid2{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px;margin:0 0 18px}
.fm-grid4{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin:0 0 18px}
.fm-stat{background:var(--elev);border:1px solid var(--line);border-radius:14px;padding:14px}
.fm-stat b{display:block;font-family:var(--serif);font-size:28px;line-height:1.1;color:var(--text) !important;font-weight:600}
.fm-stat span{display:block;font-size:13.5px;color:var(--muted) !important;margin-top:4px;line-height:1.4}
.fm-fig{margin:6px 0 22px}
.fm-frame{position:relative;width:100%;border-radius:14px;overflow:hidden;border:1px solid var(--line);background:#16181d}
.fm-frame > *{display:block;width:100%}
.fm-frame img{width:100%;height:100%;object-fit:contain;display:block}
.fm-cap{font-size:13.5px;line-height:1.45;color:var(--muted) !important;margin:8px 0 0}
.fm-cap em{font-style:normal;font-family:var(--mono);font-size:11.5px;letter-spacing:.06em;text-transform:uppercase;color:var(--dim) !important;display:block;margin-top:3px}
.fm-viz{background:var(--elev);border:1px solid var(--line);border-radius:16px;padding:16px;margin:6px 0 22px}
.fm-viz svg{display:block;width:100%;height:auto}
.fm-vizhead{display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px;align-items:center;margin:0 0 12px}
.fm-vizt{font-family:var(--serif);font-size:18px;color:var(--text) !important;font-weight:600}
.fm-vizsub{font-size:13px;color:var(--dim) !important;margin:2px 0 0}
.fm-seg{display:inline-flex;flex-wrap:wrap;gap:6px}
.fm-chip{font:inherit;font-size:14px;line-height:1.2;min-height:44px;padding:8px 14px;border-radius:999px;border:1px solid var(--line) !important;background:var(--soft) !important;color:var(--text) !important;cursor:pointer;-webkit-tap-highlight-color:transparent}
.fm-chip:hover{border-color:var(--acc) !important}
.fm-chip[aria-pressed="true"]{background:var(--acc) !important;color:${C.accInk} !important;border-color:var(--acc) !important;font-weight:650}
.fm-chip:disabled{opacity:.45;cursor:default}
.fm-readout{min-height:72px;font-size:14.5px;line-height:1.5;color:var(--muted) !important;border-top:1px solid var(--line);margin-top:12px;padding-top:12px}
.fm-readout b{color:var(--text) !important}
.fm-tag{display:inline-block;font-family:var(--mono);font-size:11.5px;letter-spacing:.05em;text-transform:uppercase;padding:2px 7px;border-radius:6px;border:1px solid var(--line);color:var(--muted) !important;margin-right:6px}
.fm,.fm *{overflow-anchor:none}
.fm{color-scheme:dark}
.fm button,.fm a,.fm input{touch-action:manipulation}
.fm h1,.fm h2,.fm h3{text-wrap:balance}
.fm table,.fm-stat,.fm-pareto-read,.fm-num{font-variant-numeric:tabular-nums}
.fm-tw{position:relative;display:inline}
.fm-term{font:inherit;color:inherit !important;background:transparent !important;border:0;padding:0;margin:0;cursor:help;border-bottom:1.5px dotted var(--acc) !important;border-radius:0;text-align:inherit;-webkit-tap-highlight-color:transparent;line-height:inherit}
.fm-term:hover,.fm-term[aria-expanded="true"]{background:var(--accs) !important;border-bottom-style:solid !important}
.fm-pop{position:absolute;left:0;top:calc(100% + 8px);z-index:40;width:300px;max-width:84vw;background:#1a1f2b !important;border:1px solid #3a4459;border-radius:14px;padding:12px 14px;box-shadow:0 14px 40px rgba(0,0,0,.45);font-family:var(--sans);font-size:14.5px;line-height:1.5;font-weight:400;font-style:normal;letter-spacing:0;text-transform:none;color:var(--muted) !important;text-align:left;white-space:normal}
.fm-pop strong{display:block;color:var(--text) !important;font-family:var(--serif);font-size:17px;margin:0 0 4px;font-weight:600}
.fm-pop .fm-src{display:block;font-family:var(--mono);font-size:11px;letter-spacing:.05em;text-transform:uppercase;color:var(--dim) !important;margin:8px 0 6px}
.fm-pop a{font-size:14px;font-weight:600}
@media (prefers-reduced-motion:no-preference){.fm-pop{animation:fmPop .16s ease-out both}}
@keyframes fmPop{from{opacity:0}to{opacity:1}}
.fm-gl{list-style:none;margin:0;padding:0}
.fm-gl li{border-top:1px solid var(--line);padding:14px 0;scroll-margin-top:16px}
.fm-gl h3{margin:0 0 4px;font-size:18px}
.fm-gl p{margin:0;color:var(--muted) !important;font-size:15.5px}
.fm-gl .fm-src{display:inline-block;font-family:var(--mono);font-size:11px;letter-spacing:.05em;text-transform:uppercase;color:var(--dim) !important;margin:6px 12px 0 0}
.fm-appears{font-size:13.5px;color:var(--dim) !important;margin-top:4px}
.fm-appears a{margin-right:10px;display:inline-block;min-height:28px}
.fm-gl li:target{background:var(--accs)}
.fm-input{font:inherit;font-size:16px;width:100%;max-width:420px;min-height:44px;padding:10px 14px;border-radius:12px;border:1px solid var(--line);background:var(--elev) !important;color:var(--text) !important;margin:0 0 12px}
.fm-input::placeholder{color:var(--dim)}
.fm-refs{list-style:none;margin:0;padding:0;counter-reset:r}
.fm-refs li{border-top:1px solid var(--line);padding:12px 0;scroll-margin-top:16px}
.fm-refs .n{font-family:var(--mono);color:var(--acc) !important;margin-right:8px}
.fm-refs .u{display:block;font-size:13.5px;color:var(--muted) !important;margin-top:3px}
.fm-foot{border-top:1px solid var(--line);margin-top:40px;padding-top:18px;font-size:14px;color:var(--muted) !important}
.fm-fab{font:inherit;font-size:14px;min-height:44px;padding:10px 16px;border-radius:999px;border:1px solid #3a4459 !important;background:#1a1f2b !important;color:var(--text) !important;cursor:pointer;box-shadow:0 8px 24px rgba(0,0,0,.4);display:inline-flex;gap:8px;align-items:center;max-width:78vw}
.fm-fab span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.fm-fab i{font-style:normal;color:var(--acc) !important;font-family:var(--mono)}
.fm-sheet{position:absolute;right:0;bottom:56px;width:280px;max-width:84vw;max-height:380px;overflow:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;background:#1a1f2b !important;border:1px solid #3a4459;border-radius:16px;padding:8px;box-shadow:0 18px 48px rgba(0,0,0,.5)}
.fm-sheet a{display:flex;gap:10px;min-height:44px;align-items:center;padding:8px 10px;border-radius:10px;color:var(--text) !important;text-decoration:none !important;font-size:14.5px}
.fm-sheet a:hover,.fm-sheet a[aria-current="true"]{background:var(--accs) !important}
.fm-sheet a i{font-style:normal;font-family:var(--mono);font-size:12px;color:var(--acc) !important;min-width:22px}
.fm-tbl{width:100%;border-collapse:collapse;font-size:14.5px}
.fm-tbl th,.fm-tbl td{padding:9px 10px;border-bottom:1px solid var(--line);text-align:right;vertical-align:top}
.fm-tbl th:first-child,.fm-tbl td:first-child{text-align:left}
.fm-tbl th{font-family:var(--mono);font-weight:500;font-size:12px;letter-spacing:.05em;text-transform:uppercase;color:var(--dim) !important}
.fm-tblwrap{overflow-x:auto;-webkit-overflow-scrolling:touch;margin:0 0 8px}
.fm-svgtxt{font-family:var(--sans)}
details.fm-more{border:1px solid var(--line);border-radius:14px;background:var(--elev);margin:0 0 22px}
details.fm-more > summary{cursor:pointer;min-height:44px;padding:12px 16px;font-size:15px;color:var(--text) !important;list-style-position:inside}
details.fm-more > div{padding:0 16px 16px}
@media (prefers-reduced-motion:no-preference){
  .fm-draw path.d,.fm-draw line.d,.fm-draw polyline.d{stroke-dasharray:var(--len,600);stroke-dashoffset:var(--len,600);animation:fmDraw 1.6s cubic-bezier(.3,.7,.2,1) forwards}
  .fm-pulse{animation:fmPulse 2.4s ease-in-out infinite}
  .fm-flow{stroke-dasharray:4 7;animation:fmFlow 1.2s linear infinite}
  .fm-fade{animation:fmFade .5s ease-out both}
}
@keyframes fmDraw{to{stroke-dashoffset:0}}
@keyframes fmPulse{0%,100%{opacity:1}50%{opacity:.35}}
@keyframes fmFlow{to{stroke-dashoffset:-22}}
@keyframes fmFade{from{opacity:0}to{opacity:1}}
@media (prefers-reduced-motion:reduce){.fm *{animation:none !important;transition:none !important}}
@media (max-width:520px){.fm{font-size:16.5px}.fm-wrap,.fm-wide{padding:0 16px}.fm-q{font-size:18px}.fm-card{padding:14px}.fm-viz{padding:12px}}
`;
function reducedMotion() {
  try {
    return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  } catch (_e) {
    return false;
  }
}
function jumpTo(id) {
  try {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ block: "start" });
    if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
    el.focus({ preventScroll: true });
  } catch (_e) {
  }
}
function onJump(id) {
  return (e) => {
    e.preventDefault();
    jumpTo(id);
  };
}
const TERM_BY_ID = {};
TERMS.forEach((t) => {
  TERM_BY_ID[t.id] = t;
});
function esc(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
const MATCH = (function() {
  const list = [];
  TERMS.forEach((t) => {
    [t.phrase].concat(t.aliases).forEach((a) => {
      const cs = a.length <= 4 && a === a.toUpperCase();
      list.push({ key: a, id: t.id, cs });
    });
  });
  list.sort((a, b) => b.key.length - a.key.length);
  const body = list.map((x) => esc(x.key)).join("|");
  return { re: new RegExp("(^|[^A-Za-z0-9\\-])(" + body + ")(?![A-Za-z0-9\\-])", "gi"), map: list };
})();
function findTerm(found) {
  for (const m of MATCH.map) {
    if (m.cs ? m.key === found : m.key.toLowerCase() === found.toLowerCase()) return m.id;
  }
  return null;
}
const tipWarm = { t: 0 };
function Term({ id, children }) {
  const t = TERM_BY_ID[id];
  const [open, setOpen] = useState(false);
  const [shift, setShift] = useState(0);
  const box = useRef(null);
  const pop = useRef(null);
  const hoverTimer = useRef(null);
  const pinned = useRef(false);
  const tipId = useMemo(() => "tip-" + id + "-" + Math.random().toString(36).slice(2, 8), [id]);
  useEffect(() => {
    if (!open) {
      pinned.current = false;
      setShift(0);
      return;
    }
    try {
      const p = pop.current;
      if (p) {
        const r = p.getBoundingClientRect();
        const W = document.documentElement.clientWidth;
        let dx = 0;
        if (r.right > W - 10) dx = W - 10 - r.right;
        if (r.left + dx < 10) dx = 10 - r.left;
        if (dx !== 0) setShift(dx);
      }
    } catch (_e) {
    }
    const onPtr = (e) => {
      const n = e.target;
      if (box.current && n && !box.current.contains(n)) setOpen(false);
    };
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPtr);
    document.addEventListener("keydown", onKey);
    return () => {
      tipWarm.t = Date.now();
      document.removeEventListener("pointerdown", onPtr);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);
  const clearT = () => {
    if (hoverTimer.current !== null) {
      window.clearTimeout(hoverTimer.current);
      hoverTimer.current = null;
    }
  };
  if (!t) return /* @__PURE__ */ React.createElement("span", null, children);
  const enter = (e) => {
    if (e.pointerType === "mouse") {
      clearT();
      const warm = Date.now() - tipWarm.t < 600;
      if (warm) setOpen(true);
      else hoverTimer.current = window.setTimeout(() => setOpen(true), 140);
    }
  };
  const leave = (e) => {
    if (e.pointerType === "mouse" && !pinned.current) {
      clearT();
      hoverTimer.current = window.setTimeout(() => {
        if (!pinned.current) setOpen(false);
      }, 220);
    }
  };
  const srcLabel = t.src === "article" ? "From the article" : t.src === "general" ? "Plain-words definition" : "From reference [" + t.src + "]";
  return /* @__PURE__ */ React.createElement("span", { ref: box, className: "fm-tw", onPointerEnter: enter, onPointerLeave: leave }, /* @__PURE__ */ React.createElement(
    "button",
    {
      type: "button",
      className: "fm-term",
      "aria-expanded": open,
      "aria-controls": open ? tipId : void 0,
      onClick: () => {
        clearT();
        pinned.current = true;
        setOpen(true);
      }
    },
    children
  ), open ? /* @__PURE__ */ React.createElement("span", { ref: pop, id: tipId, role: "tooltip", className: "fm-pop", style: { transform: shift ? "translateX(" + shift + "px)" : void 0 } }, /* @__PURE__ */ React.createElement("strong", null, t.phrase), t.def, /* @__PURE__ */ React.createElement("span", { className: "fm-src" }, srcLabel), /* @__PURE__ */ React.createElement("a", { href: "#g-" + t.id, onClick: (e) => {
    e.preventDefault();
    setOpen(false);
    jumpTo("g-" + t.id);
  } }, "See in glossary \u2192")) : null);
}
function Cite({ n }) {
  return /* @__PURE__ */ React.createElement("a", { className: "fm-cite", href: "#ref-" + n, onClick: onJump("ref-" + n), "aria-label": "Reference " + n }, "[", n, "]");
}
function rich(text) {
  const out = [];
  let k = 0;
  const parts = text.split(/(\[\^\d+\])/g);
  parts.forEach((part) => {
    const c = part.match(/^\[\^(\d+)\]$/);
    if (c) {
      out.push(/* @__PURE__ */ React.createElement(Cite, { key: "c" + k++, n: Number(c[1]) }));
      return;
    }
    let last = 0;
    MATCH.re.lastIndex = 0;
    let m;
    while ((m = MATCH.re.exec(part)) !== null) {
      const start = m.index + m[1].length;
      const found = m[2];
      const id = findTerm(found);
      if (!id) continue;
      if (start > last) out.push(part.slice(last, start));
      out.push(/* @__PURE__ */ React.createElement(Term, { key: "t" + k++, id }, found));
      last = start + found.length;
      MATCH.re.lastIndex = last;
    }
    if (last < part.length) out.push(part.slice(last));
  });
  return out;
}
function P({ children }) {
  return /* @__PURE__ */ React.createElement("p", null, rich(children));
}
function UL({ items }) {
  return /* @__PURE__ */ React.createElement("ul", { className: "fm-list" }, items.map((s, i) => /* @__PURE__ */ React.createElement("li", { key: i }, rich(s))));
}
function Q({ children, cite }) {
  return /* @__PURE__ */ React.createElement("blockquote", { className: "fm-q" }, children, /* @__PURE__ */ React.createElement("footer", null, cite));
}
function Note({ title, children, flag }) {
  return /* @__PURE__ */ React.createElement("div", { className: "fm-note" + (flag ? " fm-flag" : ""), role: "note" }, /* @__PURE__ */ React.createElement("b", null, title), " ", rich(children));
}
function Figure({ fig }) {
  return /* @__PURE__ */ React.createElement("figure", { className: "fm-fig" }, /* @__PURE__ */ React.createElement("div", { className: "fm-frame", style: { aspectRatio: fig.w + " / " + fig.h } }, /* @__PURE__ */ React.createElement(Image, { src: fig.src, alt: fig.alt, ratio: fig.w + "/" + fig.h, fit: "contain" })), /* @__PURE__ */ React.createElement("figcaption", { className: "fm-cap" }, fig.caption, /* @__PURE__ */ React.createElement("em", null, "Image from the article, Replit")));
}
function Stat({ v, l }) {
  return /* @__PURE__ */ React.createElement("div", { className: "fm-stat" }, /* @__PURE__ */ React.createElement("b", null, v), /* @__PURE__ */ React.createElement("span", null, l));
}
function Chapter({ id, n, total, title, next, children }) {
  const dots = [];
  for (let i = 1; i <= total; i++) dots.push(/* @__PURE__ */ React.createElement("i", { key: i, className: i <= n ? "on" : "" }));
  return /* @__PURE__ */ React.createElement("section", { className: "fm-ch", id, "aria-labelledby": id + "-h", "data-ch": n }, /* @__PURE__ */ React.createElement("div", { className: "fm-chhead" }, /* @__PURE__ */ React.createElement("span", { className: "fm-chno" }, "CHAPTER ", String(n).padStart(2, "0"), " / ", String(total).padStart(2, "0")), /* @__PURE__ */ React.createElement("span", { className: "fm-dots", "aria-hidden": "true" }, dots)), /* @__PURE__ */ React.createElement("h2", { id: id + "-h" }, title), children, next ? /* @__PURE__ */ React.createElement("div", { className: "fm-next" }, /* @__PURE__ */ React.createElement("a", { href: "#" + next.id, onClick: onJump(next.id) }, "Next: ", next.label, " \u2192")) : null);
}
function Glossary({ title, intro }) {
  const [q, setQ] = useState("");
  const shown = TERMS.filter((t) => !q || (t.phrase + " " + t.aliases.join(" ") + " " + t.def).toLowerCase().indexOf(q.toLowerCase()) >= 0);
  const sorted = shown.slice().sort((a, b) => a.phrase.toLowerCase().localeCompare(b.phrase.toLowerCase()));
  return /* @__PURE__ */ React.createElement("section", { className: "fm-ch", id: "glossary", "aria-labelledby": "glossary-h" }, /* @__PURE__ */ React.createElement("div", { className: "fm-chhead" }, /* @__PURE__ */ React.createElement("span", { className: "fm-chno" }, "GLOSSARY \xB7 ", TERMS.length, " TERMS")), /* @__PURE__ */ React.createElement("h2", { id: "glossary-h" }, title), /* @__PURE__ */ React.createElement("p", { style: { color: C.muted } }, intro), /* @__PURE__ */ React.createElement("label", { className: "fm-kick", htmlFor: "fm-gq", style: { display: "block", marginBottom: 6 } }, "Filter terms"), /* @__PURE__ */ React.createElement(
    "input",
    {
      id: "fm-gq",
      className: "fm-input",
      type: "search",
      value: q,
      placeholder: "Type a word, e.g. cache",
      onChange: (e) => setQ(e.target.value)
    }
  ), /* @__PURE__ */ React.createElement("p", { className: "fm-kick", "aria-live": "polite", style: { margin: "0 0 8px" } }, sorted.length, " of ", TERMS.length, " shown"), /* @__PURE__ */ React.createElement("ul", { className: "fm-gl" }, TERMS.slice().sort((a, b) => a.phrase.toLowerCase().localeCompare(b.phrase.toLowerCase())).map((t) => /* @__PURE__ */ React.createElement("li", { key: t.id, id: "g-" + t.id, hidden: sorted.indexOf(t) < 0 }, /* @__PURE__ */ React.createElement("h3", null, t.phrase), /* @__PURE__ */ React.createElement("p", null, t.def), /* @__PURE__ */ React.createElement("span", { className: "fm-src" }, t.src === "article" ? "From the article" : t.src === "general" ? "Plain-words definition" : "From reference [" + t.src + "]"), t.sections.length ? /* @__PURE__ */ React.createElement("div", { className: "fm-appears" }, "Appears in: ", t.sections.map((s) => /* @__PURE__ */ React.createElement("a", { key: s.id, href: "#" + s.id, onClick: onJump(s.id) }, s.label))) : null))));
}
function References() {
  return /* @__PURE__ */ React.createElement("ol", { className: "fm-refs" }, REFS.map((r) => /* @__PURE__ */ React.createElement("li", { key: r.n, id: "ref-" + r.n }, /* @__PURE__ */ React.createElement("span", { className: "n" }, "[", r.n, "]"), /* @__PURE__ */ React.createElement("a", { href: r.url, target: "_blank", rel: "noopener noreferrer" }, r.title), " \xB7 ", r.site, r.date ? " \xB7 " + r.date : "", /* @__PURE__ */ React.createElement("span", { className: "u" }, r.used))));
}
function SectionMap({ items }) {
  const [open, setOpen] = useState(false);
  const [cur, setCur] = useState(0);
  const wrap = useRef(null);
  useEffect(() => {
    let io = null;
    try {
      if (typeof IntersectionObserver === "undefined") return;
      io = new IntersectionObserver((ents) => {
        ents.forEach((en) => {
          if (en.isIntersecting) {
            const i = items.findIndex((x) => x.id === en.target.id);
            if (i >= 0) setCur(i);
          }
        });
      }, { rootMargin: "0px 0px -70% 0px", threshold: 0 });
      items.forEach((x) => {
        const el = document.getElementById(x.id);
        if (el && io) io.observe(el);
      });
    } catch (_e) {
    }
    return () => {
      try {
        if (io) io.disconnect();
      } catch (_e) {
      }
    };
  }, [items]);
  useEffect(() => {
    if (!open) return;
    const onPtr = (e) => {
      const n = e.target;
      if (wrap.current && n && !wrap.current.contains(n)) setOpen(false);
    };
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPtr);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPtr);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);
  return /* @__PURE__ */ React.createElement(Floating, { edge: "bottom", align: "end" }, /* @__PURE__ */ React.createElement("div", { ref: wrap, className: "fm-fabwrap", "data-grok-keep-colors": "", style: { position: "relative", fontFamily: "system-ui,-apple-system,Segoe UI,Roboto,sans-serif" } }, open ? /* @__PURE__ */ React.createElement("nav", { className: "fm-sheet", "aria-label": "Section map" }, items.map((x, i) => /* @__PURE__ */ React.createElement(
    "a",
    {
      key: x.id,
      href: "#" + x.id,
      "aria-current": i === cur ? "true" : void 0,
      onClick: (e) => {
        e.preventDefault();
        setOpen(false);
        jumpTo(x.id);
      }
    },
    /* @__PURE__ */ React.createElement("i", null, String(i + 1).padStart(2, "0")),
    x.label
  ))) : null, /* @__PURE__ */ React.createElement("button", { type: "button", className: "fm-fab", "aria-expanded": open, onClick: () => setOpen((v) => !v) }, /* @__PURE__ */ React.createElement("i", null, String(cur + 1).padStart(2, "0")), /* @__PURE__ */ React.createElement("span", null, items[cur] ? items[cur].label : "Sections"))));
}
function Fallback({ onRetry }) {
  return /* @__PURE__ */ React.createElement("div", { "data-grok-keep-colors": "", style: { fontFamily: "system-ui, sans-serif", fontSize: 16, lineHeight: "24px", padding: "24px 18px", maxWidth: 640, margin: "0 auto", background: C.bg, color: C.text } }, /* @__PURE__ */ React.createElement("div", { style: { fontWeight: 650 } }, PAGE_TITLE), /* @__PURE__ */ React.createElement("p", { style: { margin: "8px 0 14px", color: C.muted } }, "This view hit a problem on this browser. You can still read the original article at the link below."), /* @__PURE__ */ React.createElement("p", null, /* @__PURE__ */ React.createElement("a", { href: ARTICLE, style: { color: C.acc } }, ARTICLE)), /* @__PURE__ */ React.createElement("button", { type: "button", onClick: onRetry, style: { marginTop: 14, font: "inherit", padding: "8px 12px", minHeight: 44, borderRadius: 8, border: "1px solid " + C.acc, background: "transparent", color: "inherit", cursor: "pointer" } }, "Try again"));
}
class Guard {
  constructor(props) {
    __publicField(this, "props");
    __publicField(this, "state");
    __publicField(this, "updater");
    this.props = props;
    this.state = { failed: false, n: 0 };
  }
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(err) {
    try {
      console.warn("[free-the-models] render error", err);
    } catch (_e) {
    }
  }
  render() {
    if (!this.state.failed) return /* @__PURE__ */ React.createElement(Fragment, { key: this.state.n }, this.props.children);
    const retry = () => {
      try {
        if (this.updater && this.updater.enqueueSetState) this.updater.enqueueSetState(this, { failed: false, n: this.state.n + 1 }, null, "setState");
        else window.location.reload();
      } catch (_e) {
      }
    };
    return /* @__PURE__ */ React.createElement(Fallback, { onRetry: retry });
  }
}
Guard.prototype.isReactComponent = {};
const GuardC = Guard;
function Chips({ label, options, value, onChange }) {
  return /* @__PURE__ */ React.createElement("div", { className: "fm-seg", role: "group", "aria-label": label }, options.map((o) => /* @__PURE__ */ React.createElement("button", { key: o.v, type: "button", className: "fm-chip", "aria-pressed": o.v === value, onClick: () => onChange(o.v) }, o.l)));
}
function RouterVsLoop() {
  const [mode, setMode] = useState("router");
  const rm = reducedMotion();
  const T = { fill: C.muted, fontSize: 12.5 };
  const box = { fill: C.soft, stroke: C.line, strokeWidth: 1 };
  return /* @__PURE__ */ React.createElement("div", { className: "fm-viz" }, /* @__PURE__ */ React.createElement("div", { className: "fm-vizhead" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "fm-vizt" }, "Who decides, and when?"), /* @__PURE__ */ React.createElement("div", { className: "fm-vizsub" }, "Toggle the two designs the article contrasts.")), /* @__PURE__ */ React.createElement(Chips, { label: "Design", value: mode, onChange: setMode, options: [{ v: "router", l: "A model router" }, { v: "loop", l: "Replit\u2019s core loop" }] })), /* @__PURE__ */ React.createElement("svg", { viewBox: "0 0 400 214", role: "img", "aria-label": mode === "router" ? "A router reads the request once and picks one model, which then does the whole turn." : "The core loop works through the turn and, at each step, decides effort, whether to hand off, and to whom.", style: { maxWidth: 620, margin: "0 auto" } }, /* @__PURE__ */ React.createElement("rect", { x: "8", y: "105", width: "74", height: "40", rx: "10", ...box }), /* @__PURE__ */ React.createElement("text", { x: "45", y: "129", textAnchor: "middle", ...T, fill: C.text }, "Request"), mode === "router" ? /* @__PURE__ */ React.createElement("g", { key: "r", className: "fm-fade" }, /* @__PURE__ */ React.createElement("path", { d: "M82 125 H120", stroke: C.dim, strokeWidth: "1.5", fill: "none" }), /* @__PURE__ */ React.createElement("polygon", { points: "150,103 172,125 150,147 128,125", fill: C.soft, stroke: C.acc, strokeWidth: "1.5" }), /* @__PURE__ */ React.createElement("text", { x: "150", y: "129", textAnchor: "middle", fontSize: "11", fill: C.text }, "router"), /* @__PURE__ */ React.createElement("text", { x: "150", y: "168", textAnchor: "middle", fontSize: "11", fill: C.dim }, "decides once"), [{ y: 40, l: "Model A" }, { y: 105, l: "Model B" }, { y: 170, l: "Model C" }].map((m, i) => /* @__PURE__ */ React.createElement("g", { key: m.l }, /* @__PURE__ */ React.createElement("path", { d: "M172 125 C 200 125, 205 " + (m.y + 20) + ", 236 " + (m.y + 20), stroke: i === 1 ? C.acc : C.line, strokeWidth: i === 1 ? 2 : 1.2, fill: "none", strokeDasharray: i === 1 ? void 0 : "3 4" }), /* @__PURE__ */ React.createElement("rect", { x: "236", y: m.y, width: "80", height: "40", rx: "10", fill: C.soft, stroke: i === 1 ? C.acc : C.line }), /* @__PURE__ */ React.createElement("text", { x: "276", y: m.y + 24, textAnchor: "middle", fontSize: "12.5", fill: i === 1 ? C.text : C.dim }, m.l))), /* @__PURE__ */ React.createElement("path", { d: "M316 125 H352", stroke: C.acc, strokeWidth: "2", fill: "none", className: rm ? void 0 : "fm-flow" }), /* @__PURE__ */ React.createElement("rect", { x: "352", y: "110", width: "42", height: "30", rx: "8", ...box }), /* @__PURE__ */ React.createElement("text", { x: "373", y: "129", textAnchor: "middle", fontSize: "11", fill: C.text }, "Reply"), /* @__PURE__ */ React.createElement("text", { x: "200", y: "204", textAnchor: "middle", fontSize: "12", fill: C.muted }, "The chosen model then does the whole turn its way.")) : /* @__PURE__ */ React.createElement("g", { key: "l", className: "fm-fade" }, /* @__PURE__ */ React.createElement("path", { d: "M82 125 H352", stroke: C.acc, strokeWidth: "2.5", fill: "none" }), /* @__PURE__ */ React.createElement("text", { x: "96", y: "112", fontSize: "11", fill: C.dim }, "core loop"), [{ x: 132, a: "1 \xB7 effort", b: "low \u2192 max" }, { x: 225, a: "2 \xB7 hand off?", b: "or do it itself" }, { x: 318, a: "3 \xB7 to whom?", b: "best at the job" }].map((s) => /* @__PURE__ */ React.createElement("g", { key: s.x }, /* @__PURE__ */ React.createElement("circle", { cx: s.x, cy: "125", r: "6", fill: C.bg, stroke: C.acc, strokeWidth: "2" }), /* @__PURE__ */ React.createElement("text", { x: s.x, y: "150", textAnchor: "middle", fontSize: "11.5", fill: C.text }, s.a), /* @__PURE__ */ React.createElement("text", { x: s.x, y: "165", textAnchor: "middle", fontSize: "10.5", fill: C.dim }, s.b))), /* @__PURE__ */ React.createElement("path", { d: "M225 125 V70 H262", stroke: C.muted, strokeWidth: "1.4", fill: "none" }), /* @__PURE__ */ React.createElement("path", { d: "M225 125 V40 H262", stroke: C.muted, strokeWidth: "1.4", fill: "none" }), /* @__PURE__ */ React.createElement("rect", { x: "262", y: "28", width: "92", height: "24", rx: "7", ...box }), /* @__PURE__ */ React.createElement("text", { x: "308", y: "44", textAnchor: "middle", fontSize: "11", fill: C.text }, "subagent"), /* @__PURE__ */ React.createElement("rect", { x: "262", y: "58", width: "92", height: "24", rx: "7", ...box }), /* @__PURE__ */ React.createElement("text", { x: "308", y: "74", textAnchor: "middle", fontSize: "11", fill: C.text }, "subagent"), /* @__PURE__ */ React.createElement("text", { x: "200", y: "20", textAnchor: "middle", fontSize: "10.5", fill: C.dim }, "two at once"), rm ? null : /* @__PURE__ */ React.createElement("circle", { r: "4.5", fill: C.acc, "aria-hidden": "true" }, /* @__PURE__ */ React.createElement("animateMotion", { dur: "2s", repeatCount: "2", fill: "freeze", path: "M82 125 H352" })), /* @__PURE__ */ React.createElement("rect", { x: "352", y: "110", width: "42", height: "30", rx: "8", ...box }), /* @__PURE__ */ React.createElement("text", { x: "373", y: "129", textAnchor: "middle", fontSize: "11", fill: C.text }, "Reply"), /* @__PURE__ */ React.createElement("text", { x: "200", y: "204", textAnchor: "middle", fontSize: "12", fill: C.muted }, "It decides at every step, on the work in progress."))), /* @__PURE__ */ React.createElement("div", { className: "fm-readout", "aria-live": "polite" }, mode === "router" ? /* @__PURE__ */ React.createElement("span", null, /* @__PURE__ */ React.createElement("b", null, "Router."), " Hand-written rules or a small model read each turn and pick which LLM to use. The article\u2019s point: \u201Ca router will always be less capable than the model it\u2019s choosing for.\u201D") : /* @__PURE__ */ React.createElement("span", null, /* @__PURE__ */ React.createElement("b", null, "Core loop."), " The strongest model stays in charge and chooses, step by step, how hard to think, when to hand work off, and who to hand it to. Diagram by this wiki, labels from the article\u2019s Figure 1.")));
}
const SCN = {
  small: { chip: "A small task", what: "Spawns nothing. The core loop just does it.", quote: "\u201CThe model spawns nothing for a small task\u201D", spawn: [] },
  search: { chip: "A search", what: "One read-only explorer.", quote: "\u201Cone explorer for a search\u201D", spawn: ["Explorer"] },
  team: { chip: "A build in independent pieces", what: "A team of subagents. The article gives no team size, so the dots below are not a count.", quote: "\u201Ca team when a build breaks into independent pieces\u201D", spawn: ["Worker", "Worker", "\u2026"] },
  rename: { chip: "A mechanical rename", what: "A small subagent at low effort.", quote: "\u201Ca mechanical rename goes to small at low effort\u201D", tier: 0, effort: 0, spawn: ["Subagent"] },
  bug: { chip: "Hypotheses for a stubborn bug", what: "A large subagent at high effort.", quote: "\u201Cgenerating hypotheses for a stubborn bug goes to large at high effort\u201D", tier: 2, effort: 2, spawn: ["Subagent"] }
};
function DispatchPicker() {
  const [s, setS] = useState("rename");
  const d = SCN[s];
  const tiers = ["small", "standard", "large"];
  const efforts = ["low", "med", "high", "xhigh", "max"];
  return /* @__PURE__ */ React.createElement("div", { className: "fm-viz" }, /* @__PURE__ */ React.createElement("div", { className: "fm-vizhead", style: { display: "block" } }, /* @__PURE__ */ React.createElement("div", { className: "fm-vizt" }, "What would the core loop do?"), /* @__PURE__ */ React.createElement("div", { className: "fm-vizsub", style: { marginBottom: 10 } }, "Pick a job. Only the article\u2019s own examples are shown."), /* @__PURE__ */ React.createElement(Chips, { label: "Job", value: s, onChange: setS, options: Object.keys(SCN).map((k) => ({ v: k, l: SCN[k].chip })) })), /* @__PURE__ */ React.createElement("svg", { viewBox: "0 0 400 150", role: "img", "aria-label": d.chip + ": " + d.what, style: { maxWidth: 620, margin: "0 auto" } }, /* @__PURE__ */ React.createElement("rect", { x: "10", y: "55", width: "96", height: "40", rx: "10", fill: C.soft, stroke: C.acc, strokeWidth: "1.5" }), /* @__PURE__ */ React.createElement("text", { x: "58", y: "79", textAnchor: "middle", fontSize: "12.5", fill: C.text }, "core loop"), d.spawn.length === 0 ? /* @__PURE__ */ React.createElement("text", { key: "none", x: "250", y: "80", textAnchor: "middle", fontSize: "13", fill: C.muted, className: "fm-fade" }, "no subagent: it keeps the work") : d.spawn.map((n, i) => {
    const y = d.spawn.length === 1 ? 55 : 15 + i * 45;
    return /* @__PURE__ */ React.createElement("g", { key: s + i, className: "fm-fade" }, /* @__PURE__ */ React.createElement("path", { d: "M106 75 C 150 75, 160 " + (y + 20) + ", 200 " + (y + 20), stroke: C.muted, strokeWidth: "1.4", fill: "none", strokeDasharray: n === "\u2026" ? "3 4" : void 0 }), /* @__PURE__ */ React.createElement("rect", { x: "200", y, width: "104", height: "40", rx: "10", fill: C.soft, stroke: C.line, strokeDasharray: n === "\u2026" ? "3 4" : void 0 }), /* @__PURE__ */ React.createElement("text", { x: "252", y: y + 24, textAnchor: "middle", fontSize: "12.5", fill: C.text }, n));
  }), d.tier !== void 0 ? /* @__PURE__ */ React.createElement("g", { key: "meters" + s, className: "fm-fade" }, tiers.map((t, i) => /* @__PURE__ */ React.createElement("g", { key: t }, /* @__PURE__ */ React.createElement("rect", { x: 316 + i * 26, y: 52 - i * 6, width: "20", height: 16 + i * 6, rx: "3", fill: i === d.tier ? C.acc : C.soft, stroke: C.line }))), /* @__PURE__ */ React.createElement("text", { x: "350", y: "84", textAnchor: "middle", fontSize: "10.5", fill: C.dim }, "tier: ", tiers[d.tier]), efforts.map((e, i) => /* @__PURE__ */ React.createElement("rect", { key: e, x: 316 + i * 15, y: "94", width: "11", height: "8", rx: "2", fill: d.effort !== void 0 && i <= d.effort ? C.acc : C.soft, stroke: C.line })), /* @__PURE__ */ React.createElement("text", { x: "350", y: "118", textAnchor: "middle", fontSize: "10.5", fill: C.dim }, "effort: ", d.effort !== void 0 ? efforts[d.effort] : "")) : null), /* @__PURE__ */ React.createElement("div", { className: "fm-readout", "aria-live": "polite" }, /* @__PURE__ */ React.createElement("b", null, d.what), " ", /* @__PURE__ */ React.createElement("span", { style: { display: "block", marginTop: 4 } }, d.quote, " \u2014 the article")));
}
const DELEG = {
  dispatch: { label: "Turns that dispatch a subagent", v: [32, 21, 36] },
  general: { label: "Turns that hand work to a general worker", v: [0.9, 2.3, 20] },
  return: { label: "Dispatches that return to an existing subagent", v: [17, 29, 42] }
};
const MODELS3 = ["Fable 5", "Fable 5.1", "GPT-6 Astra"];
function DelegationBars() {
  const [r, setR] = useState("general");
  const row = DELEG[r];
  return /* @__PURE__ */ React.createElement("div", { className: "fm-viz" }, /* @__PURE__ */ React.createElement("div", { className: "fm-vizhead", style: { display: "block" } }, /* @__PURE__ */ React.createElement("div", { className: "fm-vizt" }, "Table 1, drawn"), /* @__PURE__ */ React.createElement("div", { className: "fm-vizsub", style: { marginBottom: 10 } }, "Replit Agent in production, each model at medium effort. Pick a row."), /* @__PURE__ */ React.createElement(Chips, { label: "Measure", value: r, onChange: setR, options: [{ v: "dispatch", l: "Dispatch a subagent" }, { v: "general", l: "Hand to a general worker" }, { v: "return", l: "Return to one already briefed" }] })), /* @__PURE__ */ React.createElement("svg", { viewBox: "0 0 400 132", role: "img", "aria-label": row.label + ": " + MODELS3.map((m, i) => m + " " + row.v[i] + "%").join(", "), style: { maxWidth: 620, margin: "0 auto" } }, [0, 10, 20, 30, 40, 50].map((t) => /* @__PURE__ */ React.createElement("g", { key: t }, /* @__PURE__ */ React.createElement("line", { x1: 92 + t * 5.6, x2: 92 + t * 5.6, y1: "6", y2: "112", stroke: C.line, strokeWidth: "1" }), /* @__PURE__ */ React.createElement("text", { x: 92 + t * 5.6, y: "128", textAnchor: "middle", fontSize: "10.5", fill: C.dim }, t, "%"))), MODELS3.map((m, i) => /* @__PURE__ */ React.createElement("g", { key: m }, /* @__PURE__ */ React.createElement("text", { x: "86", y: 30 + i * 34, textAnchor: "end", fontSize: "12", fill: C.text }, m), /* @__PURE__ */ React.createElement("rect", { x: "92", y: 16 + i * 34, height: "22", rx: "4", width: Math.max(2, row.v[i] * 5.6), fill: i === 2 ? C.acc : C.muted, style: { transition: "width .45s cubic-bezier(.3,.7,.2,1)" } }), /* @__PURE__ */ React.createElement("text", { x: 98 + Math.max(2, row.v[i] * 5.6), y: 31 + i * 34, fontSize: "12", fill: C.text }, row.v[i], "%")))), /* @__PURE__ */ React.createElement("div", { className: "fm-tblwrap" }, /* @__PURE__ */ React.createElement("table", { className: "fm-tbl" }, /* @__PURE__ */ React.createElement("thead", null, /* @__PURE__ */ React.createElement("tr", null, /* @__PURE__ */ React.createElement("th", { scope: "col" }, "Measure"), MODELS3.map((m) => /* @__PURE__ */ React.createElement("th", { key: m, scope: "col" }, m)))), /* @__PURE__ */ React.createElement("tbody", null, Object.keys(DELEG).map((k) => /* @__PURE__ */ React.createElement("tr", { key: k }, /* @__PURE__ */ React.createElement("td", null, DELEG[k].label), DELEG[k].v.map((x, i) => /* @__PURE__ */ React.createElement("td", { key: i }, x, "%"))))))), /* @__PURE__ */ React.createElement("p", { className: "fm-cap" }, "Data: the article\u2019s Table 1. One production week per model: Fable 5 in August 2026, Fable 5.1 and Astra in September (the article\u2019s footnote 4)."));
}
const LANES = [
  { id: "m", who: "Agent", s: "Ag" },
  { id: "ex", who: "Explorer", s: "Ex" },
  { id: "wa", who: "Worker A", s: "WA" },
  { id: "wb", who: "Worker B", s: "WB" },
  { id: "te", who: "Tester", s: "Te" }
];
const PROMPT = "When I add a service from a vendor's page, it never brings me back to the vendor. Can we fix this?";
const TRACE = [
  { kind: "time", label: "0:00" },
  { kind: "agent", text: "Confirms the plan" },
  { kind: "send", to: "ex", text: "find where it drops" },
  { kind: "agent", text: "Reads the flagged files" },
  { kind: "work", who: "ex", text: "Scans the save flow" },
  { kind: "work", who: "ex", text: "Reads the handler" },
  { kind: "receive", from: "ex", text: "found the handler" },
  { kind: "send", to: "wa", text: "fix the return path" },
  { kind: "send", to: "wb", text: "update the spec" },
  { kind: "work", who: "wa", text: "Tags vendor links" },
  { kind: "work", who: "wb", text: "Drafts the spec" },
  { kind: "work", who: "wa", text: "Adds a return helper" },
  { kind: "receive", from: "wb", text: "spec drafted; needs evidence" },
  { kind: "work", who: "wa", text: "Runs the suite" },
  { kind: "receive", from: "wa", text: "23 pass; type errors" },
  { kind: "time", label: "1:43" },
  { kind: "send", to: "wa", text: "which are real?" },
  { kind: "receive", from: "wa", text: "none; stale types" },
  { kind: "agent", text: "Rebuilds stale types" },
  { kind: "agent", text: "Restarts the app" },
  { kind: "send", to: "te", text: "run the journey" },
  { kind: "send", to: "wb", text: "tests and diff" },
  { kind: "work", who: "te", text: "Cancel returns to vendor" },
  { kind: "work", who: "wb", text: "Folds in the diff" },
  { kind: "work", who: "te", text: "Failed save keeps form" },
  { kind: "receive", from: "wb", text: "spec updated; wants evidence" },
  { kind: "work", who: "te", text: "Retry lands on vendor, row visible" },
  { kind: "receive", from: "te", text: "3 of 3 journeys pass" },
  { kind: "time", label: "4:52" },
  { kind: "send", to: "wb", text: "browser evidence" },
  { kind: "agent", text: "Screenshots the result" },
  { kind: "receive", from: "wb", text: "spec final" },
  { kind: "reply", text: "Fixed. Save returns to that vendor\u2019s Services & Costs section, showing the new service. Cancel or close returns to the same vendor." },
  { kind: "done" }
];
function laneName(l) {
  const x = LANES.find((y) => y.id === l);
  return x ? x.who : "";
}
function traceState(step) {
  const awake = { ex: false, wa: false, wb: false, te: false };
  const briefed = {};
  let dispatches = 0, workerDispatches = 0, returns = 0, clock = "0:00";
  for (let i = 0; i <= step && i < TRACE.length; i++) {
    const e = TRACE[i];
    if (e.kind === "send" && e.to) {
      dispatches++;
      if (e.to === "wa" || e.to === "wb") {
        workerDispatches++;
        if (briefed[e.to]) returns++;
      }
      briefed[e.to] = (briefed[e.to] || 0) + 1;
      awake[e.to] = true;
    }
    if (e.kind === "receive" && e.from) awake[e.from] = false;
    if (e.kind === "time" && e.label) clock = e.label;
  }
  return { awake, dispatches, workerDispatches, returns, clock };
}
function TraceReplay() {
  const last = TRACE.length - 1;
  const [step, setStep] = useState(last);
  const [playing, setPlaying] = useState(false);
  const list = useRef(null);
  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setStep((s) => {
        if (s >= last) {
          setPlaying(false);
          return s;
        }
        return s + 1;
      });
    }, 650);
    return () => window.clearInterval(id);
  }, [playing, last]);
  useEffect(() => {
    try {
      const ol = list.current;
      if (!ol || !playing) return;
      const li = ol.children[step];
      if (!li) return;
      const top = li.offsetTop - ol.clientHeight / 2 + li.clientHeight / 2;
      ol.scrollTop = Math.max(0, top);
    } catch (_e) {
    }
  }, [step, playing]);
  const st = traceState(step);
  const play = () => {
    if (step >= last) {
      setStep(0);
      try {
        if (list.current) list.current.scrollTop = 0;
      } catch (_e) {
      }
    }
    setPlaying((p) => !p || step >= last);
  };
  return /* @__PURE__ */ React.createElement("div", { className: "fm-viz" }, /* @__PURE__ */ React.createElement("div", { className: "fm-vizhead", style: { display: "block" } }, /* @__PURE__ */ React.createElement("div", { className: "fm-vizt" }, "Replay one real turn"), /* @__PURE__ */ React.createElement("div", { className: "fm-vizsub" }, "The article\u2019s Figure 2 trace, from 17 September 2026. Press Play, or step through it.")), /* @__PURE__ */ React.createElement("p", { style: { margin: "0 0 12px", fontSize: 14.5, color: C.text, background: C.soft, border: "1px solid " + C.line, borderRadius: 12, padding: "10px 12px" } }, /* @__PURE__ */ React.createElement("span", { className: "fm-tag" }, "User"), PROMPT), /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: "repeat(5,minmax(0,1fr))", gap: 6, margin: "0 0 10px" }, "aria-label": "Who is working now" }, LANES.map((l) => {
    const on = l.id === "m" ? true : st.awake[l.id];
    return /* @__PURE__ */ React.createElement("div", { key: l.id, style: { textAlign: "center", padding: "8px 2px", borderRadius: 10, border: "1px solid " + (on ? C.acc : C.line), background: on ? "rgba(197,242,92,.10)" : C.soft, transition: "background .3s, border-color .3s" } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12.5, color: C.text, lineHeight: 1.2 } }, l.who), /* @__PURE__ */ React.createElement("div", { style: { fontFamily: "ui-monospace,Menlo,monospace", fontSize: 10.5, color: on ? C.acc : C.dim, marginTop: 2 } }, on ? "working" : "idle"));
  })), /* @__PURE__ */ React.createElement("div", { className: "fm-grid4", style: { margin: "0 0 10px" } }, /* @__PURE__ */ React.createElement("div", { className: "fm-stat", style: { padding: 10 } }, /* @__PURE__ */ React.createElement("b", { style: { fontSize: 22 } }, st.clock), /* @__PURE__ */ React.createElement("span", null, "last time mark")), /* @__PURE__ */ React.createElement("div", { className: "fm-stat", style: { padding: 10 } }, /* @__PURE__ */ React.createElement("b", { style: { fontSize: 22 } }, st.dispatches), /* @__PURE__ */ React.createElement("span", null, "dispatches so far")), /* @__PURE__ */ React.createElement("div", { className: "fm-stat", style: { padding: 10 } }, /* @__PURE__ */ React.createElement("b", { style: { fontSize: 22 } }, st.returns, " of ", st.workerDispatches), /* @__PURE__ */ React.createElement("span", null, "worker dispatches that were returns"))), /* @__PURE__ */ React.createElement("ol", { ref: list, "aria-label": "Trace events", style: { position: "relative", listStyle: "none", margin: 0, padding: 0, height: 360, overflowY: "auto", overscrollBehavior: "contain", WebkitOverflowScrolling: "touch", border: "1px solid " + C.line, borderRadius: 12, background: C.bg } }, TRACE.map((e, i) => {
    const future = i > step;
    const cur = i === step;
    const lane = e.kind === "send" ? e.to : e.kind === "receive" ? e.from : e.kind === "work" ? e.who : "m";
    const li = LANES.findIndex((l) => l.id === lane);
    let txt = "";
    if (e.kind === "time") txt = "\u23F1 " + (e.label || "");
    else if (e.kind === "agent") txt = e.text || "";
    else if (e.kind === "send") txt = "\u2192 " + laneName(e.to) + ": \u201C" + e.text + "\u201D";
    else if (e.kind === "receive") txt = "\u2190 " + laneName(e.from) + ": \u201C" + e.text + "\u201D";
    else if (e.kind === "work") txt = laneName(e.who) + ": " + e.text;
    else if (e.kind === "reply") txt = "Reply: \u201C" + e.text + "\u201D";
    else txt = "\u2713 Done";
    return /* @__PURE__ */ React.createElement("li", { key: i, style: { display: "grid", gridTemplateColumns: "82px 1fr", gap: 10, alignItems: "center", padding: "6px 10px", borderBottom: "1px solid " + C.soft, opacity: future ? 0.28 : 1, background: cur ? "rgba(197,242,92,.10)" : "transparent", transition: "opacity .25s" } }, /* @__PURE__ */ React.createElement("span", { "aria-hidden": "true", style: { position: "relative", height: 14, display: "block" } }, LANES.map((l, j) => /* @__PURE__ */ React.createElement("span", { key: l.id, style: { position: "absolute", left: j * 18 + 4, top: 0, width: 1, height: 14, background: C.line } })), (e.kind === "send" || e.kind === "receive") && li > 0 ? /* @__PURE__ */ React.createElement("span", { style: { position: "absolute", left: 4, top: 6, width: li * 18, height: 2, background: e.kind === "send" ? C.muted : C.acc } }) : null, e.kind !== "time" ? /* @__PURE__ */ React.createElement("span", { style: { position: "absolute", left: (li < 0 ? 0 : li) * 18, top: 3, width: 9, height: 9, borderRadius: 2, background: e.kind === "work" ? C.acc : C.text } }) : null), /* @__PURE__ */ React.createElement("span", { style: { fontSize: 13.5, color: e.kind === "time" ? C.dim : C.text, fontFamily: e.kind === "time" ? "ui-monospace,Menlo,monospace" : void 0 } }, txt));
  })), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center", marginTop: 12 } }, /* @__PURE__ */ React.createElement("button", { type: "button", className: "fm-chip", "aria-pressed": playing, onClick: play }, playing ? "Pause" : step >= last ? "Replay" : "Play"), /* @__PURE__ */ React.createElement("button", { type: "button", className: "fm-chip", onClick: () => {
    setPlaying(false);
    setStep((s) => Math.max(0, s - 1));
  }, disabled: step <= 0 }, "Back"), /* @__PURE__ */ React.createElement("button", { type: "button", className: "fm-chip", onClick: () => {
    setPlaying(false);
    setStep((s) => Math.min(last, s + 1));
  }, disabled: step >= last }, "Step"), /* @__PURE__ */ React.createElement("label", { style: { flex: "1 1 160px", display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: C.dim } }, /* @__PURE__ */ React.createElement("span", null, "Event"), /* @__PURE__ */ React.createElement(
    "input",
    {
      type: "range",
      min: 0,
      max: last,
      value: step,
      "aria-label": "Scrub through the trace",
      style: { flex: 1, fontSize: 16, minHeight: 44, accentColor: C.acc },
      onChange: (ev) => {
        setPlaying(false);
        setStep(Number(ev.target.value));
      }
    }
  ), /* @__PURE__ */ React.createElement("span", { style: { fontFamily: "ui-monospace,Menlo,monospace", minWidth: 44, textAlign: "right" } }, step + 1, "/", TRACE.length))), /* @__PURE__ */ React.createElement("p", { className: "fm-cap" }, "Events and wording: the article\u2019s Figure 2 (its own interactive data). Re-drawn here; lane marks are not to time scale. The article shows time marks only at 0:00, 1:43 and 4:52."));
}
const BENCH = {
  deepswe: { name: "DeepSWE v1.1", note: "Mean of 4 repetitions over 113 tasks. Astra alone in mini-swe-agent, public v1.1 leaderboard.", y0: 50, y1: 80, pts: [
    { id: "a-low", label: "Astra low", who: "astra", s: 67, c: 1.6, lo: 66, hi: 68 },
    { id: "a-med", label: "Astra med", who: "astra", s: 73, c: 3.08, lo: 70, hi: 76 },
    { id: "a-high", label: "Astra high", who: "astra", s: 73, c: 3.92, lo: 70, hi: 76 },
    { id: "a-xhigh", label: "Astra xhigh", who: "astra", s: 74, c: 4.43, lo: 71, hi: 77 },
    { id: "a-max", label: "Astra max", who: "astra", s: 73, c: 7.5, lo: 72, hi: 74 },
    { id: "replit", label: "Replit Agent", who: "replit", s: 71.7, c: 2.11, lo: 69.4, hi: 73.9 },
    { id: "side", label: "Sidekick", who: "sidekick", s: 60.6, c: 1.34, lo: 59, hi: 62.2 }
  ] },
  tbench: { name: "Terminal-Bench 4.0", note: "Mean of 4 repetitions over 63 tasks, GPU tasks excluded. Astra alone in mini-swe-agent, Artificial Analysis leaderboard (no intervals published for Astra).", y0: 20, y1: 70, pts: [
    { id: "a-low", label: "Astra low", who: "astra", s: 41.9, c: 2.25 },
    { id: "a-med", label: "Astra med", who: "astra", s: 49.5, c: 4.43 },
    { id: "a-high", label: "Astra high", who: "astra", s: 54, c: 4.05 },
    { id: "a-xhigh", label: "Astra xhigh", who: "astra", s: 59.6, c: 5.86 },
    { id: "a-max", label: "Astra max", who: "astra", s: 59.1, c: 8.5 },
    { id: "replit", label: "Replit Agent", who: "replit", s: 49.2, c: 2.53, lo: 44.6, hi: 53.8 },
    { id: "side", label: "Sidekick", who: "sidekick", s: 32.5, c: 1.84, lo: 28.6, hi: 36.4 }
  ] }
};
function ParetoExplorer({ compact }) {
  const [b, setB] = useState("deepswe");
  const [sel, setSel] = useState("replit");
  const B = BENCH[b];
  const W = 400, H = 270, L = 44, R = 14, Tp = 14, Bt = 40;
  const x = (c) => L + c / 10 * (W - L - R);
  const y = (s) => Tp + (1 - (s - B.y0) / (B.y1 - B.y0)) * (H - Tp - Bt);
  const p = B.pts.find((q) => q.id === sel) || B.pts[5];
  const beats = B.pts.filter((q) => q.id !== p.id && q.c < p.c && q.s > p.s);
  const astra = B.pts.filter((q) => q.who === "astra").slice().sort((a, b2) => a.c - b2.c);
  const yt = [];
  for (let v = B.y0; v <= B.y1; v += 10) yt.push(v);
  return /* @__PURE__ */ React.createElement("div", { className: "fm-viz" }, /* @__PURE__ */ React.createElement("div", { className: "fm-vizhead", style: { display: "block" } }, /* @__PURE__ */ React.createElement("div", { className: "fm-vizt" }, "Score against cost per task"), /* @__PURE__ */ React.createElement("div", { className: "fm-vizsub", style: { marginBottom: 10 } }, "Top left is best: higher score, lower cost. Tap a point; the shaded box shows anything that is both cheaper and better."), /* @__PURE__ */ React.createElement(Chips, { label: "Benchmark", value: b, onChange: (v) => setB(v), options: [{ v: "deepswe", l: "DeepSWE" }, { v: "tbench", l: "Terminal-Bench" }] })), /* @__PURE__ */ React.createElement("svg", { viewBox: "0 0 " + W + " " + H, role: "img", "aria-label": B.name + " score against cost per task. " + B.pts.map((q) => q.label + " " + q.s + "% at $" + q.c.toFixed(2)).join("; "), style: { maxWidth: 680, margin: "0 auto", touchAction: "manipulation" } }, /* @__PURE__ */ React.createElement("rect", { x: L, y: Tp, width: Math.max(0, x(p.c) - L), height: Math.max(0, y(p.s) - Tp), fill: "rgba(197,242,92,.09)", stroke: C.acc, strokeDasharray: "3 4", strokeWidth: "1" }), yt.map((v) => /* @__PURE__ */ React.createElement("g", { key: v }, /* @__PURE__ */ React.createElement("line", { x1: L, x2: W - R, y1: y(v), y2: y(v), stroke: C.line }), /* @__PURE__ */ React.createElement("text", { x: L - 6, y: y(v) + 4, textAnchor: "end", fontSize: "11", fill: C.dim }, v, "%"))), [0, 2, 4, 6, 8, 10].map((v) => /* @__PURE__ */ React.createElement("text", { key: v, x: x(v), y: H - Bt + 16, textAnchor: "middle", fontSize: "11", fill: C.dim }, "$", v)), /* @__PURE__ */ React.createElement("text", { x: (W + L) / 2, y: H - 6, textAnchor: "middle", fontSize: "11.5", fill: C.muted }, "cost per task"), /* @__PURE__ */ React.createElement("polyline", { points: astra.map((q) => x(q.c) + "," + y(q.s)).join(" "), fill: "none", stroke: C.dim, strokeDasharray: "2 3" }), B.pts.map((q) => {
    const on = q.id === sel;
    const col = q.who === "astra" ? C.muted : C.acc;
    return /* @__PURE__ */ React.createElement("g", { key: q.id, onClick: () => setSel(q.id), style: { cursor: "pointer" } }, q.lo !== void 0 && q.hi !== void 0 ? /* @__PURE__ */ React.createElement("line", { x1: x(q.c), x2: x(q.c), y1: y(q.hi), y2: y(q.lo), stroke: col, strokeWidth: "1.2" }) : null, q.who === "sidekick" ? /* @__PURE__ */ React.createElement("rect", { x: x(q.c) - 5, y: y(q.s) - 5, width: "10", height: "10", fill: C.bg, stroke: col, strokeWidth: "2" }) : q.who === "replit" ? /* @__PURE__ */ React.createElement("rect", { x: x(q.c) - 6, y: y(q.s) - 6, width: "12", height: "12", fill: col }) : /* @__PURE__ */ React.createElement("rect", { x: x(q.c) - 4.5, y: y(q.s) - 4.5, width: "9", height: "9", fill: C.bg, stroke: col, strokeWidth: "1.6" }), on ? /* @__PURE__ */ React.createElement("circle", { cx: x(q.c), cy: y(q.s), r: "12", fill: "none", stroke: C.text, strokeWidth: "1.2" }) : null, /* @__PURE__ */ React.createElement("rect", { x: x(q.c) - 14, y: y(q.s) - 14, width: "28", height: "28", fill: "transparent" }));
  }), /* @__PURE__ */ React.createElement("text", { x: x(B.pts[5].c), y: y(B.pts[5].s) - 14, textAnchor: "middle", fontSize: "11.5", fill: C.text }, "Replit Agent"), /* @__PURE__ */ React.createElement("text", { x: x(B.pts[6].c) + 10, y: y(B.pts[6].s) + 4, fontSize: "11.5", fill: C.text }, "Sidekick"), /* @__PURE__ */ React.createElement("text", { x: x(astra[astra.length - 1].c), y: y(astra[astra.length - 1].s) - 12, textAnchor: "middle", fontSize: "11.5", fill: C.muted }, "GPT-6 Astra alone")), /* @__PURE__ */ React.createElement("div", { style: { marginTop: 10 } }, /* @__PURE__ */ React.createElement(Chips, { label: "Point", value: sel, onChange: setSel, options: B.pts.map((q) => ({ v: q.id, l: q.label })) })), /* @__PURE__ */ React.createElement("div", { className: "fm-readout", "aria-live": "polite" }, /* @__PURE__ */ React.createElement("b", null, p.label), ": ", p.s.toFixed(1), "% at $", p.c.toFixed(2), " per task", p.lo !== void 0 ? ", 95% interval " + p.lo.toFixed(1) + "\u2013" + (p.hi || 0).toFixed(1) + "%" : "", p.who === "astra" ? " (as published)" : "", ".", " ", beats.length === 0 ? /* @__PURE__ */ React.createElement("span", null, "Nothing in this chart is both cheaper and higher-scoring.") : /* @__PURE__ */ React.createElement("span", null, "Cheaper and higher-scoring: ", beats.map((q) => q.label).join(", "), "."), compact ? null : /* @__PURE__ */ React.createElement("span", { style: { display: "block", marginTop: 4, color: C.dim } }, B.note)));
}
function BitterSketch() {
  return /* @__PURE__ */ React.createElement("div", { className: "fm-viz" }, /* @__PURE__ */ React.createElement("div", { className: "fm-vizhead" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "fm-vizt" }, "The shape of the bitter lesson"), /* @__PURE__ */ React.createElement("div", { className: "fm-vizsub" }, "A concept sketch of Sutton\u2019s argument. Not data: there are no numbers on purpose."))), /* @__PURE__ */ React.createElement("svg", { viewBox: "0 0 400 200", role: "img", "aria-label": "Concept sketch: a built-in-knowledge curve rises fast and flattens; a general-method curve starts lower and keeps rising past it as computation grows.", className: "fm-draw", style: { maxWidth: 620, margin: "0 auto" } }, /* @__PURE__ */ React.createElement("line", { x1: "40", y1: "170", x2: "390", y2: "170", stroke: C.line }), /* @__PURE__ */ React.createElement("line", { x1: "40", y1: "170", x2: "40", y2: "14", stroke: C.line }), /* @__PURE__ */ React.createElement("text", { x: "215", y: "192", textAnchor: "middle", fontSize: "11.5", fill: C.dim }, "computation available over time \u2192"), /* @__PURE__ */ React.createElement("text", { x: "16", y: "92", fontSize: "11.5", fill: C.dim, transform: "rotate(-90 16 92)", textAnchor: "middle" }, "how well it works \u2192"), /* @__PURE__ */ React.createElement("path", { className: "d", style: { "--len": "420" }, d: "M40 160 C 90 90, 140 78, 390 74", fill: "none", stroke: C.muted, strokeWidth: "2.2" }), /* @__PURE__ */ React.createElement("path", { className: "d", style: { "--len": "460" }, d: "M40 166 C 160 150, 250 110, 390 22", fill: "none", stroke: C.acc, strokeWidth: "2.6" }), /* @__PURE__ */ React.createElement("text", { x: "120", y: "70", fontSize: "12", fill: C.muted }, "built-in human knowledge"), /* @__PURE__ */ React.createElement("text", { x: "120", y: "84", fontSize: "10.5", fill: C.dim }, "helps early, then plateaus"), /* @__PURE__ */ React.createElement("text", { x: "300", y: "34", fontSize: "12", fill: C.acc, textAnchor: "end" }, "search and learning"), /* @__PURE__ */ React.createElement("text", { x: "300", y: "48", fontSize: "10.5", fill: C.dim, textAnchor: "end" }, "scale with computation")));
}
const NAV = [
  { id: "in-short", label: "The idea in one minute" },
  { id: "router", label: "Two ways to pick a model" },
  { id: "three-choices", label: "Three choices" },
  { id: "toolkit", label: "Four tools" },
  { id: "real-turn", label: "What models really do" },
  { id: "does-it-work", label: "Does it work?" },
  { id: "why", label: "Why: the bitter lesson" },
  { id: "open", label: "Still unknown" },
  { id: "glossary", label: "Glossary" }
];
const NCH = 8;
function nx(i) {
  return NAV[i] ? { id: NAV[i].id, label: NAV[i].label } : void 0;
}
const FIGS = {
  cover: { src: "../assets/cover.webp", alt: "The article\u2019s animated header: streams of coloured dots converging from the left into one band on the right.", w: 1400, h: 779, caption: "The article\u2019s animated header, captured as a still." },
  fig1: { src: "../assets/fig1.webp", alt: "Figure 1, three panels: an effort scale from low to max; a core loop that does work itself or hands off to two helpers at once; four kinds of work against three models, with a different model best at each.", w: 1346, h: 538, caption: "Figure 1 from the article: the three choices the main agent makes at every step." }
};
function App() {
  return /* @__PURE__ */ React.createElement("div", { className: "fm", "data-grok-keep-colors": "" }, /* @__PURE__ */ React.createElement("style", null, CSS), /* @__PURE__ */ React.createElement("a", { className: "fm-skip", href: "#in-short", onClick: onJump("in-short") }, "Skip to content"), /* @__PURE__ */ React.createElement("div", { className: "fm-wrap" }, /* @__PURE__ */ React.createElement("header", { className: "fm-hero" }, /* @__PURE__ */ React.createElement("p", { className: "fm-kick" }, /* @__PURE__ */ React.createElement("b", null, "Lite version"), " \xB7 about a 12-minute read \xB7 glossary not counted"), /* @__PURE__ */ React.createElement("h1", null, "Free the models, in plain words"), /* @__PURE__ */ React.createElement("p", { className: "fm-lede" }, "Replit found its AI coding agent works better and costs less when the smartest model is allowed to run the job its own way."), /* @__PURE__ */ React.createElement("div", { className: "fm-cover" }, /* @__PURE__ */ React.createElement("div", { style: { aspectRatio: "1400 / 779" } }, /* @__PURE__ */ React.createElement(Image, { src: FIGS.cover.src, alt: FIGS.cover.alt, ratio: "1400/779", fit: "cover" }))), /* @__PURE__ */ React.createElement("div", { className: "fm-credit" }, /* @__PURE__ */ React.createElement("span", null, "A short retelling of ", /* @__PURE__ */ React.createElement("strong", null, "\u201CFree the models: Harness design at the frontier\u201D")), /* @__PURE__ */ React.createElement("span", null, "By Daniel Furman, Jacky Zhao, Vaibhav Kumar, Ed Sioufi and Michele Catasta \xB7 Replit Engineering \xB7 29 September 2026"), /* @__PURE__ */ React.createElement("span", null, /* @__PURE__ */ React.createElement("a", { href: ARTICLE, target: "_blank", rel: "noopener noreferrer" }, ARTICLE))), /* @__PURE__ */ React.createElement("div", { className: "fm-pair" }, /* @__PURE__ */ React.createElement("a", { className: "fm-btnlink is-acc", href: OTHER_URL, target: "_blank", rel: "noopener noreferrer" }, "Want every detail? Open the deep wiki \u2192")), /* @__PURE__ */ React.createElement("nav", { "aria-label": "Chapters" }, /* @__PURE__ */ React.createElement("ol", { className: "fm-map" }, NAV.map((n, i) => /* @__PURE__ */ React.createElement("li", { key: n.id }, /* @__PURE__ */ React.createElement("a", { href: "#" + n.id, onClick: onJump(n.id) }, /* @__PURE__ */ React.createElement("span", null, String(i + 1).padStart(2, "0")), n.label))))), /* @__PURE__ */ React.createElement("p", { className: "fm-cap", style: { marginTop: 10 } }, "Tip: words with a dotted line open a short explanation. Hover on a computer, tap on a phone.")), /* @__PURE__ */ React.createElement("main", null, /* @__PURE__ */ React.createElement(Chapter, { id: "in-short", n: 1, total: NCH, title: "The idea in one minute", next: nx(1) }, /* @__PURE__ */ React.createElement(P, null, "Companies that build AI agents often use more than one AI model. Something has to decide which model does which job. A common answer is a model router: a set of rules, or a small and cheap model, that looks at each request and picks a model for it."), /* @__PURE__ */ React.createElement(P, null, "Replit, the company behind the coding tool Replit Agent, thinks this has a basic flaw. The thing doing the picking is always less clever than the model it picks for. So Replit does it the other way round. The strongest model is put in charge, and it decides how to split up the work."), /* @__PURE__ */ React.createElement(P, null, "The result, in Replit\u2019s tests: the agent scores a little below the strongest model working alone on one test and 11 points below on the other, but for less than half the cost of that model\u2019s best settings. It also clearly beats a simpler design where the main model has just one helper.")), /* @__PURE__ */ React.createElement(Chapter, { id: "router", n: 2, total: NCH, title: "Two ways to pick a model", next: nx(2) }, /* @__PURE__ */ React.createElement(P, null, "Picture a busy workshop. In the first design, a receptionist reads each customer\u2019s request at the door and sends it to one expert, who then does the whole job. That receptionist is the router. It decides once, before any work starts, and it knows less than the experts it is choosing between."), /* @__PURE__ */ React.createElement(P, null, "In the second design, a lead expert takes the job. As the work unfolds, they decide what to do themselves and what to hand to helpers. They can see how the work is going, so they can change their mind. In Replit Agent this lead is called the core loop, and the helpers are called subagents."), /* @__PURE__ */ React.createElement(RouterVsLoop, null), /* @__PURE__ */ React.createElement(P, null, "The code around the AI model that makes these arrangements possible is called the harness. The article is about how to design that harness.")), /* @__PURE__ */ React.createElement(Chapter, { id: "three-choices", n: 3, total: NCH, title: "Three choices the model makes", next: nx(3) }, /* @__PURE__ */ React.createElement(P, null, "Replit says that \u201Cfreeing the model\u201D means letting it make three choices at every step of the work."), /* @__PURE__ */ React.createElement(Figure, { fig: FIGS.fig1 }), /* @__PURE__ */ React.createElement(UL, { items: [
    "How hard to think. This is called effort. More effort means more careful reasoning, but it costs more. On the newest models, effort can go up or down in the middle of a job.",
    "When to hand work off. Helpers keep the lead\u2019s memory tidy, because only their short report comes back. They also let two jobs happen at once. A small task needs no helper at all.",
    "Who to hand it to. No model is the best at everything. The article calls this a jagged frontier: the best coding model may not be the best at designing screens, making slides, or writing emails. So each specialist helper can run on the model that is best at its job."
  ] }), /* @__PURE__ */ React.createElement(P, null, "Why now? Replit says every new model breaks some assumption built into the harness. As models get better at long jobs, they need less hand-holding, and they start splitting up work on their own. The article points to a recent maths result reached partly by a large swarm of AI agents working together; OpenAI says the group behind it had about 10,000 agents running at once.[^1]"), /* @__PURE__ */ React.createElement(P, null, "Two small notes in the article show how different the models are. Each top model writes in its own style, distinct enough that a study could tell which model wrote a piece of text from the text alone.[^7] And on design work, Replit\u2019s own design tool led the builders\u2019 ranking on the Design Arena leaderboard in September 2026.[^8] Different models, different strengths.")), /* @__PURE__ */ React.createElement(Chapter, { id: "toolkit", n: 4, total: NCH, title: "The four tools in the harness", next: nx(4) }, /* @__PURE__ */ React.createElement(P, null, "To make those choices possible, Replit gave its harness four simple building blocks."), /* @__PURE__ */ React.createElement(UL, { items: [
    "Specialist helpers. Besides a general worker, there are read-only explorers that search code without changing it, browser testers, reviewers, and a design helper for slides and screens. For now, Replit still decides which specialists exist. The lead decides when and how to use them.",
    "Sizes and effort. Every helper comes in a tier, small, standard or large, plus an effort level. The lead picks both each time. The article\u2019s examples: a simple rename goes to a small helper at low effort, while coming up with ideas about a stubborn bug goes to a large helper at high effort.",
    "Going back to a helper. The lead can return to a helper it already briefed, instead of starting over with a new one. There is no single sidekick kept for the whole session. Any number of helpers can stay ready, and the lead picks which one to wake.",
    "Changing effort on the fly. A trained system watches the work and turns effort up or down to match how hard the task really is. Unlike a router, it acts during the work, not once at the start."
  ] }), /* @__PURE__ */ React.createElement(DispatchPicker, null), /* @__PURE__ */ React.createElement(P, null, "One detail makes the last two tools cheap. AI providers keep a cache, a store of the conversation the model has already read. Reading from the cache costs much less than reading again. On the newest models, changing effort keeps the cache, so the lead can think harder or softer without paying to start again.[^2][^3]"), /* @__PURE__ */ React.createElement(P, null, "Replit adds one more finding. The code from GPT-6 Astra and Fable 5.1 was good enough that it could use its code-review helper less, with no drop in its test scores.")), /* @__PURE__ */ React.createElement(Chapter, { id: "real-turn", n: 5, total: NCH, title: "What the models really do", next: nx(5) }, /* @__PURE__ */ React.createElement(P, null, "Big models cost more per token (a small chunk of text) than small ones, so they can look too expensive. But Replit noticed that the big models choose to pass routine work to cheaper helpers and keep their own effort for the hard decisions. Replit Agent never forces them to do this."), /* @__PURE__ */ React.createElement(DelegationBars, null), /* @__PURE__ */ React.createElement(P, null, "Each model has its own style. The Fable models mostly send out explorers and reviewers and write the code themselves. GPT-6 Astra hands real building work to general workers in 20% of its turns, far more than the others, and it often goes back to a helper it already briefed."), /* @__PURE__ */ React.createElement(P, null, "In numbers: Fable 5 sends out a helper in 32% of its turns, Fable 5.1 in 21%, and Astra in 36%. When they do, Fable 5 goes back to a helper it already briefed 17% of the time, Fable 5.1 29%, and Astra 42%. Replit says this return rate has gone up with every new generation of models. These figures come from one week of real use per model, all at medium effort."), /* @__PURE__ */ React.createElement(P, null, "Here is one real job from 17 September 2026, as drawn in the article. A user asked why adding a service from a seller\u2019s page never took them back to that page. The lead sent out an explorer, two workers and a tester. Of its five dispatches to workers, three went back to a worker it had already briefed. Press Play to watch the lead send out helpers, check their answers, and reply."), /* @__PURE__ */ React.createElement(TraceReplay, null)), /* @__PURE__ */ React.createElement(Chapter, { id: "does-it-work", n: 6, total: NCH, title: "Does it work?", next: nx(6) }, /* @__PURE__ */ React.createElement(P, null, "Replit tested its agent, in its top setting with GPT-6 Astra as the lead, on two public coding tests. DeepSWE asks for long changes to real open-source projects.[^4] Terminal-Bench asks for multi-step jobs done only from a command line.[^9] It compared two other setups: Astra working alone at each effort level, as published, and a \u201Csidekick\u201D version of Replit Agent with just one long-lived helper."), /* @__PURE__ */ React.createElement(P, null, "Each chart puts cost per task across the bottom and score up the side, so the best deals sit toward the top left. Replit\u2019s scores are the average of four runs: 113 tasks on DeepSWE, and 63 on Terminal-Bench after leaving out three tasks that need a graphics card."), /* @__PURE__ */ React.createElement(ParetoExplorer, { compact: true }), /* @__PURE__ */ React.createElement(UL, { items: [
    "On DeepSWE, Replit Agent scores 72% at $2.11 a task. Astra alone gets 74% at its best, but at $4.43.",
    "On Terminal-Bench, Replit Agent scores 49% at $2.53. Astra alone gets 60% at its best, but at $5.86.",
    "The one-helper sidekick is cheaper, but scores 11 and 16 points lower."
  ] }), /* @__PURE__ */ React.createElement(P, null, "So nothing in the comparison is both cheaper and better than Replit Agent. Astra alone only scores higher by spending more, and its best settings cost more than twice as much. The cheaper setups all score lower: the sidekick saves money but gives up between a sixth and a third of the score. Replit ran its agent exactly as users get it, with no special tuning.")), /* @__PURE__ */ React.createElement(Chapter, { id: "why", n: 7, total: NCH, title: "Why it works: the bitter lesson", next: nx(7) }, /* @__PURE__ */ React.createElement(P, null, "Replit explains its results with a famous 2019 essay by the AI researcher Rich Sutton, called The Bitter Lesson.[^6] Sutton looked back at 70 years of AI. Again and again, people built their own knowledge into programs, for chess, Go, speech and vision. It helped at first. Then general methods that simply use more computing power, such as search and learning, overtook them."), /* @__PURE__ */ React.createElement(BitterSketch, null), /* @__PURE__ */ React.createElement(P, null, "Replit\u2019s version: a rigid harness forces the model to work one way, and a flexible one lets it choose. The smarter models get, the less the harness should decide for them. Replit lists three benefits:"), /* @__PURE__ */ React.createElement(UL, { items: [
    "It gets better on its own as models improve, because the model\u2019s own judgement drives the work.",
    "It fits the job: no helper for a small task, one explorer for a search, a team for a big build.",
    "Helpers keep their memory in case the lead wants them back, and nothing is kept longer than needed."
  ] }), /* @__PURE__ */ React.createElement(P, null, "Replit adds that early previews of the next models continue the trend. In Sutton\u2019s terms, the harness should let the model discover how to do the work, not dictate how a person would have done it."), /* @__PURE__ */ React.createElement(Q, { cite: "The article" }, "Free the models.")), /* @__PURE__ */ React.createElement(Chapter, { id: "open", n: 8, total: NCH, title: "What we still don\u2019t know" }, /* @__PURE__ */ React.createElement(P, null, "The article leaves some things out. This page does not guess at them."), /* @__PURE__ */ React.createElement(UL, { items: [
    "Which AI models sit behind the small, standard and large helper sizes.",
    "How the effort-tuning system was trained.",
    "How the models delegate at effort levels other than medium, or over more than one week each.",
    "Which three models are compared in the article\u2019s first picture. They are labelled only A, B and C.",
    "What size and effort each helper used in the real job above. The drawing shows times only at the start, at 1:43 and at the end, 4:52."
  ] }), /* @__PURE__ */ React.createElement(P, null, "Some numbers also need care. Each score comes with a range of likely values, and on DeepSWE the ranges for Replit Agent and Astra\u2019s best setting overlap, so that 2-point gap may be partly chance. OpenAI\u2019s own Astra page gives slightly different scores (74.1% and 57.9%) from the leaderboards the article uses (74.0% and 59.6%)."), /* @__PURE__ */ React.createElement(P, null, "The deep wiki covers these gaps, the sources, and the numbers in more detail.")), /* @__PURE__ */ React.createElement(Glossary, { title: "Lite glossary", intro: "Short meanings for the dotted words. Not counted in the reading time." })), /* @__PURE__ */ React.createElement("footer", { className: "fm-foot" }, /* @__PURE__ */ React.createElement("p", null, "A plain-words retelling of \u201CFree the models: Harness design at the frontier\u201D (Replit Engineering, 29 September 2026). Quotes are marked; numbers come from the article and the sources it cites. Nothing was invented."), /* @__PURE__ */ React.createElement("ol", { className: "fm-refs", style: { fontSize: 14 } }, REFS.map((r) => /* @__PURE__ */ React.createElement("li", { key: r.n, id: "ref-" + r.n }, /* @__PURE__ */ React.createElement("span", { className: "n" }, "[", r.n, "]"), /* @__PURE__ */ React.createElement("a", { href: r.url, target: "_blank", rel: "noopener noreferrer" }, r.title), " \xB7 ", r.site))), /* @__PURE__ */ React.createElement("div", { className: "fm-pair", style: { marginTop: 14 } }, /* @__PURE__ */ React.createElement("a", { className: "fm-btnlink is-acc", href: OTHER_URL, target: "_blank", rel: "noopener noreferrer" }, "Go deeper: the full wiki \u2192"), /* @__PURE__ */ React.createElement("a", { className: "fm-btnlink", href: ARTICLE, target: "_blank", rel: "noopener noreferrer" }, "Read the original article")))), /* @__PURE__ */ React.createElement(SectionMap, { items: NAV }));
}
function Canvas() {
  return /* @__PURE__ */ React.createElement(GuardC, null, /* @__PURE__ */ React.createElement(App, null));
}
export {
  Canvas as default
};
