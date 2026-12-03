var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
const { useState, useEffect, useRef, useMemo, Fragment, Image, Floating } = globalThis;
const PAGE_TITLE = "Free the models: a deep learning wiki";
const ARTICLE = "https://frontier.replit.com/free-the-models/";
const OTHER_URL = "lite/";
const TERMS = [{ "id": "harness", "phrase": "harness", "aliases": ["harnesses", "agent harness", "the harness layer", "harness layer"], "def": "The code wrapped around an AI model that turns it into an agent: it gives the model its instructions and tools, runs the loop of think, act, check, and enforces the rules. The model is the brain; the harness is the body and the workplace.", "src": "general", "sections": [{ "id": "big-idea", "label": "The big idea" }, { "id": "routers", "label": "Routers vs the model" }, { "id": "scaffold-less", "label": "Why scaffold less" }, { "id": "primitives", "label": "Four primitives" }, { "id": "cache-effort", "label": "Effort, cache, cost" }, { "id": "results", "label": "Results" }, { "id": "reading-results", "label": "Reading the numbers" }, { "id": "bitter-lesson", "label": "The bitter lesson" }, { "id": "sources", "label": "Sources" }] }, { "id": "model-router", "phrase": "model router", "aliases": ["model routers", "router", "routers"], "def": "A switch that picks which AI model handles a request. The article describes two kinds: hand-written rules (heuristics) or a small model that reads each turn and chooses. It decides once, up front.", "src": "article", "sections": [{ "id": "big-idea", "label": "The big idea" }, { "id": "routers", "label": "Routers vs the model" }, { "id": "primitives", "label": "Four primitives" }, { "id": "cache-effort", "label": "Effort, cache, cost" }] }, { "id": "llm", "phrase": "LLM", "aliases": ["LLMs", "large language model", "large language models"], "def": "Large language model: an AI system trained on huge amounts of text that predicts the next words, and can follow instructions, write code, and use tools.", "src": "general", "sections": [{ "id": "big-idea", "label": "The big idea" }] }, { "id": "replit-agent", "phrase": "Replit Agent", "aliases": [], "def": "Replit\u2019s AI agent that builds and changes software for its users. The article is about how its harness lets the model decide how to work.", "src": "article", "sections": [{ "id": "big-idea", "label": "The big idea" }, { "id": "routers", "label": "Routers vs the model" }, { "id": "delegate", "label": "Models delegate" }, { "id": "results", "label": "Results" }, { "id": "reading-results", "label": "Reading the numbers" }, { "id": "gaps", "label": "What\u2019s left open" }] }, { "id": "core-loop", "phrase": "core loop", "aliases": ["main agent", "core loops"], "def": "The main agent in Replit Agent: the model that talks to the user, plans, and decides at each step whether to do work itself or hand it to a subagent.", "src": "article", "sections": [{ "id": "big-idea", "label": "The big idea" }, { "id": "routers", "label": "Routers vs the model" }, { "id": "primitives", "label": "Four primitives" }, { "id": "cache-effort", "label": "Effort, cache, cost" }, { "id": "delegate", "label": "Models delegate" }, { "id": "results", "label": "Results" }] }, { "id": "subagent", "phrase": "subagent", "aliases": ["subagents", "subagent\u2019s", "subagents\u2019"], "def": "A helper agent the core loop starts with a short brief for one piece of work. It does that piece and reports back, so the main agent\u2019s memory stays clean and several pieces can run at once.", "src": "general", "sections": [{ "id": "big-idea", "label": "The big idea" }, { "id": "scaffold-less", "label": "Why scaffold less" }, { "id": "primitives", "label": "Four primitives" }, { "id": "cache-effort", "label": "Effort, cache, cost" }, { "id": "delegate", "label": "Models delegate" }, { "id": "results", "label": "Results" }, { "id": "bitter-lesson", "label": "The bitter lesson" }, { "id": "gaps", "label": "What\u2019s left open" }] }, { "id": "tier", "phrase": "tier", "aliases": ["tiers", "small, standard, and large", "subagent tiers"], "def": "A size class for subagents in Replit Agent: small, standard, or large, each a step up in cost and capability.", "src": "article", "sections": [{ "id": "big-idea", "label": "The big idea" }, { "id": "primitives", "label": "Four primitives" }, { "id": "gaps", "label": "What\u2019s left open" }] }, { "id": "effort", "phrase": "effort", "aliases": ["reasoning effort", "effort level", "effort levels", "effort changes"], "def": "How hard a model thinks before answering: more effort means more hidden reasoning, which costs more tokens and time. The charts use five levels: low, med, high, xhigh, and max.", "src": "article", "sections": [{ "id": "big-idea", "label": "The big idea" }, { "id": "primitives", "label": "Four primitives" }, { "id": "cache-effort", "label": "Effort, cache, cost" }, { "id": "delegate", "label": "Models delegate" }, { "id": "results", "label": "Results" }, { "id": "reading-results", "label": "Reading the numbers" }, { "id": "bitter-lesson", "label": "The bitter lesson" }, { "id": "gaps", "label": "What\u2019s left open" }] }, { "id": "mid-turn", "phrase": "mid-turn", "aliases": [], "def": "In the middle of one turn, while the agent is still working, rather than only between a user\u2019s messages.", "src": "article", "sections": [{ "id": "primitives", "label": "Four primitives" }, { "id": "cache-effort", "label": "Effort, cache, cost" }, { "id": "gaps", "label": "What\u2019s left open" }] }, { "id": "turn", "phrase": "turn", "aliases": ["turns"], "def": "One round of work: the user asks, the agent works through as many steps as it needs, then replies.", "src": "general", "sections": [{ "id": "big-idea", "label": "The big idea" }, { "id": "routers", "label": "Routers vs the model" }, { "id": "delegate", "label": "Models delegate" }] }, { "id": "cache", "phrase": "cache", "aliases": ["prompt cache", "caching", "cache miss", "cache lifetime", "cache reads"], "def": "Stored work the provider keeps from reading the conversation so far. If the next request starts the same way, the model reuses it instead of re-reading everything; Anthropic\u2019s page describes cache reads as re-using inputs already processed and stored, and prices them lower.", "src": "3", "sections": [{ "id": "primitives", "label": "Four primitives" }, { "id": "cache-effort", "label": "Effort, cache, cost" }, { "id": "gaps", "label": "What\u2019s left open" }] }, { "id": "scaffolding", "phrase": "scaffolding", "aliases": [], "def": "Extra structure built into a harness to steer a model step by step: fixed workflows, forced plans, hard-coded routing. The article argues stronger models need less of it.", "src": "article", "sections": [{ "id": "scaffold-less", "label": "Why scaffold less" }] }, { "id": "long-horizon", "phrase": "long-horizon", "aliases": ["long-horizon tasks"], "def": "Work that takes many steps and a long time to finish, such as a large change across a codebase, instead of a single short answer.", "src": "general", "sections": [{ "id": "scaffold-less", "label": "Why scaffold less" }, { "id": "results", "label": "Results" }] }, { "id": "delegation", "phrase": "delegation", "aliases": ["delegate", "delegates", "delegating"], "def": "Handing a piece of work to someone else, here from the core loop to a subagent.", "src": "general", "sections": [{ "id": "scaffold-less", "label": "Why scaffold less" }, { "id": "primitives", "label": "Four primitives" }, { "id": "delegate", "label": "Models delegate" }, { "id": "bitter-lesson", "label": "The bitter lesson" }, { "id": "gaps", "label": "What\u2019s left open" }] }, { "id": "context-management", "phrase": "context management", "aliases": ["context window", "context windows", "context"], "def": "Keeping what the model holds in its working memory (its context window) focused. Sending side work to a subagent means only the subagent\u2019s short reply comes back, not every file it read.", "src": "general", "sections": [{ "id": "scaffold-less", "label": "Why scaffold less" }, { "id": "cache-effort", "label": "Effort, cache, cost" }, { "id": "bitter-lesson", "label": "The bitter lesson" }] }, { "id": "parallelism", "phrase": "parallelism", "aliases": ["in parallel"], "def": "Doing several pieces of work at the same time, for example two subagents working at once.", "src": "general", "sections": [{ "id": "scaffold-less", "label": "Why scaffold less" }] }, { "id": "frontier-model", "phrase": "frontier model", "aliases": ["frontier models", "the frontier"], "def": "One of the most capable AI models available at a given time.", "src": "general", "sections": [{ "id": "scaffold-less", "label": "Why scaffold less" }, { "id": "delegate", "label": "Models delegate" }, { "id": "sources", "label": "Sources" }] }, { "id": "jagged-frontier", "phrase": "jagged frontier", "aliases": ["the frontier is jagged", "jagged"], "def": "The idea that no single model is best at everything: the strongest coding model may not be the best at designing UIs, making slides, or writing emails.", "src": "article", "sections": [{ "id": "scaffold-less", "label": "Why scaffold less" }] }, { "id": "guardrails", "phrase": "guardrails", "aliases": [], "def": "Limits the harness keeps in place so the model works safely and within scope, whatever it decides.", "src": "general", "sections": [{ "id": "scaffold-less", "label": "Why scaffold less" }] }, { "id": "domain-aware-subagents", "phrase": "domain-aware subagents", "aliases": ["specialists", "specialist", "domain-aware"], "def": "Subagents built for one kind of job, each with its own model and tools. The article lists read-only explorers, browser testers, reviewers, and a design subagent for slides and UI.", "src": "article", "sections": [{ "id": "routers", "label": "Routers vs the model" }, { "id": "primitives", "label": "Four primitives" }, { "id": "gaps", "label": "What\u2019s left open" }] }, { "id": "general-worker", "phrase": "general worker", "aliases": ["general workers", "worker", "workers"], "def": "An all-purpose subagent that can do implementation work, as opposed to a specialist such as an explorer or reviewer.", "src": "article", "sections": [{ "id": "big-idea", "label": "The big idea" }, { "id": "primitives", "label": "Four primitives" }, { "id": "delegate", "label": "Models delegate" }, { "id": "results", "label": "Results" }] }, { "id": "explorer", "phrase": "read-only explorer", "aliases": ["read-only explorers", "explorer", "explorers"], "def": "A specialist subagent that searches and reads code but cannot change it.", "src": "article", "sections": [{ "id": "primitives", "label": "Four primitives" }, { "id": "delegate", "label": "Models delegate" }, { "id": "bitter-lesson", "label": "The bitter lesson" }] }, { "id": "reusable-subagents", "phrase": "reusable subagents", "aliases": ["reusable subagent", "stay warm", "warm"], "def": "Subagents the core loop can go back to after briefing them once, so they keep what they learned instead of starting over.", "src": "article", "sections": [{ "id": "primitives", "label": "Four primitives" }, { "id": "cache-effort", "label": "Effort, cache, cost" }] }, { "id": "sidekick", "phrase": "sidekick architecture", "aliases": ["sidekick", "sidekick\u2019s"], "def": "The comparison setup in the article: the same Replit Agent, with one change, a single long-lived worker instead of the composable subagent options.", "src": "article", "sections": [{ "id": "big-idea", "label": "The big idea" }, { "id": "primitives", "label": "Four primitives" }, { "id": "results", "label": "Results" }, { "id": "reading-results", "label": "Reading the numbers" }] }, { "id": "effort-tuning", "phrase": "dynamic effort tuning", "aliases": ["escalation system"], "def": "Replit\u2019s trained system that checks the agent\u2019s path at each step and raises or lowers effort to match how hard the task turns out to be.", "src": "article", "sections": [{ "id": "primitives", "label": "Four primitives" }, { "id": "gaps", "label": "What\u2019s left open" }] }, { "id": "trajectory", "phrase": "trajectory", "aliases": [], "def": "The path of an agent\u2019s work so far: its steps, tool calls, and results.", "src": "general", "sections": [{ "id": "primitives", "label": "Four primitives" }] }, { "id": "pareto", "phrase": "Pareto-efficient", "aliases": ["Pareto efficient", "Pareto"], "def": "A choice nobody else beats on both counts at once. Here: no other option in the comparison is both cheaper and higher-scoring.", "src": "general", "sections": [{ "id": "big-idea", "label": "The big idea" }, { "id": "results", "label": "Results" }] }, { "id": "baseline", "phrase": "baseline", "aliases": ["baselines"], "def": "The reference result you compare against.", "src": "general", "sections": [{ "id": "results", "label": "Results" }, { "id": "reading-results", "label": "Reading the numbers" }] }, { "id": "mini-swe-agent", "phrase": "mini-swe-agent", "aliases": [], "def": "A small, standard agent harness used by leaderboards to run every model the same way. DeepSWE runs all models on it for consistency, and Artificial Analysis runs Terminal-Bench 4.0 with it.", "src": "4", "sections": [{ "id": "results", "label": "Results" }, { "id": "reading-results", "label": "Reading the numbers" }] }, { "id": "deepswe", "phrase": "DeepSWE", "aliases": ["DeepSWE v1.1"], "def": "A coding benchmark from Datacurve: 113 original, long-horizon tasks across 91 open-source repositories in 5 languages, with hand-written checks of behaviour.", "src": "4", "sections": [{ "id": "big-idea", "label": "The big idea" }, { "id": "results", "label": "Results" }, { "id": "reading-results", "label": "Reading the numbers" }, { "id": "gaps", "label": "What\u2019s left open" }] }, { "id": "terminal-bench", "phrase": "Terminal-Bench", "aliases": ["Terminal-Bench 4.0"], "def": "A benchmark of hard, multi-step tasks done entirely from a computer terminal. Version 4.0 has 66 tasks; a task passes only if every one of its tests passes.", "src": "9", "sections": [{ "id": "big-idea", "label": "The big idea" }, { "id": "results", "label": "Results" }, { "id": "reading-results", "label": "Reading the numbers" }] }, { "id": "benchmark", "phrase": "benchmark", "aliases": ["benchmarks"], "def": "A fixed set of tasks used to score and compare AI systems.", "src": "general", "sections": [{ "id": "results", "label": "Results" }] }, { "id": "eval", "phrase": "eval", "aliases": ["evals", "eval scores"], "def": "Short for evaluation: a test suite a team runs to check quality.", "src": "general", "sections": [{ "id": "primitives", "label": "Four primitives" }] }, { "id": "max-mode", "phrase": "Max mode", "aliases": [], "def": "Replit Agent\u2019s highest-quality setting, with GPT-6 Astra as the core loop. It is what the article benchmarked.", "src": "article", "sections": [{ "id": "results", "label": "Results" }] }, { "id": "confidence-interval", "phrase": "95% interval", "aliases": ["95% intervals", "whiskers", "standard error", "SE"], "def": "The range where the true average most likely sits, given run-to-run noise. The article draws it as whiskers: mean \xB1 1.96 standard errors.", "src": "article", "sections": [{ "id": "reading-results", "label": "Reading the numbers" }] }, { "id": "pass-at-1", "phrase": "pass@1", "aliases": [], "def": "The share of tasks solved on the first try.", "src": "9", "sections": [{ "id": "results", "label": "Results" }] }, { "id": "tokens", "phrase": "tokens", "aliases": ["token"], "def": "The small chunks of text a model reads and writes; providers charge per million of them.", "src": "general", "sections": [{ "id": "big-idea", "label": "The big idea" }, { "id": "scaffold-less", "label": "Why scaffold less" }, { "id": "cache-effort", "label": "Effort, cache, cost" }, { "id": "delegate", "label": "Models delegate" }] }, { "id": "bitter-lesson", "phrase": "bitter lesson", "aliases": ["The Bitter Lesson", "Sutton\u2019s bitter lesson"], "def": "Rich Sutton\u2019s 2019 essay: across 70 years of AI, general methods that use more computation, search and learning, beat methods built on human knowledge in the long run.", "src": "6", "sections": [{ "id": "bitter-lesson", "label": "The bitter lesson" }] }, { "id": "scaling-laws", "phrase": "scaling laws", "aliases": [], "def": "The observed pattern that models get predictably better as they are given more data, size, and compute.", "src": "general", "sections": [{ "id": "bitter-lesson", "label": "The bitter lesson" }] }, { "id": "swarm", "phrase": "swarms of agents", "aliases": ["swarm", "swarms"], "def": "Many agents working on one problem at once, split into groups that can talk to each other.", "src": "1", "sections": [{ "id": "scaffold-less", "label": "Why scaffold less" }] }, { "id": "lean", "phrase": "Lean", "aliases": ["Lean formalization"], "def": "A programming language for writing mathematical proofs that a computer can check line by line.", "src": "general", "sections": [{ "id": "scaffold-less", "label": "Why scaffold less" }, { "id": "cache-effort", "label": "Effort, cache, cost" }] }, { "id": "elo", "phrase": "Elo rating", "aliases": ["Elo"], "def": "A skill score from head-to-head votes. Design Arena starts everyone at 1200 and computes it with the Bradley\u2013Terry model.", "src": "8", "sections": [{ "id": "scaffold-less", "label": "Why scaffold less" }] }, { "id": "idiosyncrasies", "phrase": "idiosyncrasies", "aliases": ["Claudish"], "def": "Habits in a model\u2019s writing that give it away. A 2025 paper found a classifier could tell five chatbots\u2019 text apart with 97.1% accuracy.", "src": "7", "sections": [{ "id": "scaffold-less", "label": "Why scaffold less" }, { "id": "gaps", "label": "What\u2019s left open" }] }, { "id": "gpt-6-astra", "phrase": "GPT-6 Astra", "aliases": ["Astra", "Astra\u2019s"], "def": "OpenAI\u2019s model used as Replit Agent\u2019s core loop in the article\u2019s results. OpenAI\u2019s page lists API pricing of $10 per million input tokens and $50 per million output tokens.", "src": "2", "sections": [{ "id": "big-idea", "label": "The big idea" }, { "id": "scaffold-less", "label": "Why scaffold less" }, { "id": "primitives", "label": "Four primitives" }, { "id": "cache-effort", "label": "Effort, cache, cost" }, { "id": "delegate", "label": "Models delegate" }, { "id": "results", "label": "Results" }, { "id": "reading-results", "label": "Reading the numbers" }, { "id": "gaps", "label": "What\u2019s left open" }] }, { "id": "fable", "phrase": "Fable 5.1", "aliases": ["Fable 5", "Fable", "Claude Fable 5.1", "Fable models"], "def": "Anthropic\u2019s Claude Fable models. Fable 5.1 is the same model as Mythos 5.1 with different safeguards; Anthropic cut its cache-read price by 75%, to $0.25 per million tokens.", "src": "3", "sections": [{ "id": "primitives", "label": "Four primitives" }, { "id": "cache-effort", "label": "Effort, cache, cost" }, { "id": "delegate", "label": "Models delegate" }] }, { "id": "compaction", "phrase": "compaction", "aliases": [], "def": "Summarising a long conversation to fit the context window. OpenAI notes each compaction can drop details, and describes Astra keeping searchable notes instead.", "src": "2", "sections": [{ "id": "cache-effort", "label": "Effort, cache, cost" }] }, { "id": "code-review-subagent", "phrase": "code-review subagent", "aliases": ["reviewers", "reviewer"], "def": "A specialist subagent that reviews code changes. The article says Astra\u2019s and Fable 5.1\u2019s code quality let Replit use it less, with no drop in eval scores.", "src": "article", "sections": [{ "id": "primitives", "label": "Four primitives" }, { "id": "delegate", "label": "Models delegate" }] }];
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
    const root = document.getElementById("root");
    const sel = '[id="' + String(id).replace(/"/g, "") + '"]';
    let el = root ? root.querySelector(sel) : null;
    if (!el) {
      const all = document.querySelectorAll(sel);
      for (let i = all.length - 1; i >= 0; i--) {
        const n = all[i];
        if (n.getClientRects().length) {
          el = n;
          break;
        }
      }
    }
    if (!el) el = document.getElementById(id);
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
  { id: "big-idea", label: "The big idea" },
  { id: "routers", label: "Routers vs the model" },
  { id: "scaffold-less", label: "Why scaffold less" },
  { id: "primitives", label: "Four primitives" },
  { id: "cache-effort", label: "Effort, cache, cost" },
  { id: "delegate", label: "Models delegate" },
  { id: "results", label: "Results" },
  { id: "reading-results", label: "Reading the numbers" },
  { id: "bitter-lesson", label: "The bitter lesson" },
  { id: "gaps", label: "What\u2019s left open" },
  { id: "sources", label: "Sources" },
  { id: "glossary", label: "Glossary" }
];
const NCH = 11;
function nx(i) {
  return NAV[i] ? { id: NAV[i].id, label: NAV[i].label } : void 0;
}
const FIGS = {
  cover: { src: "./assets/cover.webp", alt: "The article\u2019s animated header: streams of coloured dots converging from the left into one band on the right.", w: 1400, h: 779, caption: "The article\u2019s animated header, captured as a still (dark theme)." },
  fig1: { src: "./assets/fig1.webp", alt: "Figure 1, three panels: an effort scale from low to max adjusted mid-turn; a core loop that does work itself or hands off to two subagents at once; four kinds of work against three models A, B, C, with a different model strongest at each.", w: 1346, h: 538, caption: "Figure 1: Freeing the model, the three decisions the core loop makes at every step." },
  fig2: { src: "./assets/fig2.webp", alt: "Figure 2: a timeline with lanes for Agent, Explorer, Worker A, Worker B and Tester, showing messages sent and received between 0:00 and the final reply.", w: 1346, h: 2522, caption: "Figure 2 as published: a production turn on 17 September 2026, drawn from the trace." },
  deepswe: { src: "./assets/deepswe.webp", alt: "DeepSWE chart: score against cost per task. Replit Agent at about 72% and $2.11; Astra points from low to max; sidekick lower left.", w: 1346, h: 738, caption: "The article\u2019s DeepSWE chart." },
  tbench: { src: "./assets/tbench.webp", alt: "Terminal-Bench 4.0 chart: score against cost per task. Replit Agent at about 49% and $2.53; Astra points from low to max; sidekick lower left.", w: 1346, h: 772, caption: "The article\u2019s Terminal-Bench 4.0 chart." }
};
const HERO_CSS = `
.fm,.fm-fabwrap{--onacc:#10140a}
html[data-fm-theme="light"] .fm,html[data-fm-theme="light"] .fm-fabwrap{--bg:#f3f5f9;--elev:#ffffff;--soft:#e8ecf3;--line:#c8d0dd;--text:#0d121a;--muted:#364152;--dim:#516076;--acc:#3a5700;--accs:rgba(58,87,0,.11);--onacc:#ffffff;color-scheme:light}
html[data-fm-theme="light"],html[data-fm-theme="light"] body{background:#f3f5f9;color-scheme:light}
html[data-fm-theme="light"] .fm{color-scheme:light}
.fm .mx{container:mx/inline-size;display:block;max-width:1040px;margin:0 auto;padding:0 20px 8px}
:where(.fm .mx) [data-grok-own-margin-top]{margin-top:0 !important}
.fm .mx-vh{position:absolute !important;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);clip-path:inset(50%);white-space:nowrap}
.fm .mx-bar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px 18px;padding:12px 0;border-bottom:1px solid var(--line)}
.fm .mx-kick{margin:0;font-family:var(--mono);font-size:12px;line-height:1.5;letter-spacing:.08em;text-transform:uppercase;color:var(--dim) !important}
.fm .mx-kick .lg{display:inline}
.fm .mx-kick b{color:var(--acc) !important;font-weight:600}
.fm .mx-sws{display:flex;flex-wrap:wrap;gap:8px}
.fm .mx-seg{display:inline-flex;align-items:center;gap:2px;padding:2px;border:1px solid var(--dim);border-radius:999px;background:var(--elev)}
.fm .mx-seg > a,.fm .mx-seg > button,.fm .mx-seg > span{display:inline-flex;align-items:center;justify-content:center;min-height:44px;min-width:44px;padding:0 14px;border-radius:999px;border:0 !important;background:transparent !important;font:inherit;font-size:14px;font-weight:550;line-height:1;color:var(--muted) !important;text-decoration:none !important;cursor:pointer;white-space:nowrap}
.fm .mx-seg > button[aria-pressed="true"],.fm .mx-seg > span[aria-current]{background:var(--acc) !important;color:var(--onacc) !important;font-weight:650;cursor:default}
.fm .mx-seg > a:hover,.fm .mx-seg > button:hover{color:var(--text) !important}
.fm .mx-seg > button[aria-pressed="true"]:hover{color:var(--onacc) !important}
.fm .mx-hero{display:grid;grid-template-columns:minmax(0,.86fr) minmax(0,1.3fr);gap:20px 36px;align-items:center;padding:30px 0 26px}
.fm .mx-title{display:grid;align-content:center;justify-items:start;min-width:0}
.fm .mx-h1{font-size:clamp(52px,8.4cqi,98px);line-height:.95;letter-spacing:-.035em;font-weight:620;text-wrap:balance;margin:0}
.fm .mx-dek{font-family:var(--serif);font-size:clamp(18px,2.4cqi,22px);line-height:1.45;color:var(--muted) !important;margin:22px 0 0 !important;max-width:33ch}
.fm .mx-go{display:inline-flex;align-items:center;gap:10px;min-height:44px;margin-top:24px;padding:0 20px;border-radius:999px;background:var(--acc) !important;color:var(--onacc) !important;font-size:15px;font-weight:650;text-decoration:none !important}
.fm .mx-go:hover{filter:brightness(1.08)}
.fm .mx-map{position:relative;min-width:0}
.fm .mx-stage{position:relative;aspect-ratio:100/66;border:1px solid var(--line);border-radius:22px;overflow:hidden;background-color:var(--elev);background-image:radial-gradient(var(--line) 1px,transparent 1.3px);background-size:20px 20px;background-position:10px 10px;touch-action:manipulation}
.fm .mx-edges{position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none}
.fm .mx-edges.p{display:none}
.fm .mx-edges path{fill:none;stroke:var(--dim);stroke-width:1.4;stroke-dasharray:3 5;vector-effect:non-scaling-stroke;opacity:.7}
.fm .mx-gate{position:absolute;pointer-events:none}
.fm .mx-gate i{position:absolute;display:block;background:var(--dim);border-radius:6px}
.fm .mx-gate.l{left:15%;top:0;bottom:0;width:0}
.fm .mx-gate.l i{left:-4px;width:8px}
.fm .mx-gate.l i.a{top:14%;height:29%}
.fm .mx-gate.l i.b{top:57%;height:29%}
.fm .mx-gate.p{display:none;left:0;right:0;top:17%;height:0}
.fm .mx-gate.p i{top:-4px;height:8px}
.fm .mx-gate.p i.a{left:7%;width:37%}
.fm .mx-gate.p i.b{left:56%;width:37%}
.fm .mx-gate .beam{position:absolute;display:block;background:var(--acc);border-radius:2px;opacity:.9;box-shadow:0 0 14px 2px var(--accs)}
.fm .mx-gate.l .beam{left:-1px;width:2px;top:43%;height:14%}
.fm .mx-gate.p .beam{top:-1px;height:2px;left:44%;width:12%}
.fm .mx-gl{position:absolute;margin:0;font-family:var(--mono);font-size:11px;line-height:1.35;letter-spacing:.06em;text-transform:uppercase;color:var(--dim) !important;pointer-events:none}
.fm .mx-gl.l{left:15%;top:3%;transform:translateX(-50%);text-align:center;white-space:nowrap}
.fm .mx-gl.p{display:none;left:50%;top:5%;transform:translateX(-50%);white-space:nowrap}
.fm .mx-n{--x:var(--lx);--y:var(--ly);--ax:var(--sx);--ay:var(--sy);--gx:15;--gy:calc(50 + var(--jy));position:absolute;left:calc(var(--x)*1%);top:calc(var(--y)*1%);width:var(--d);height:var(--d);margin:calc(var(--d)/-2) 0 0 calc(var(--d)/-2);display:block;border-radius:50%;text-decoration:none !important;-webkit-tap-highlight-color:transparent;z-index:2}
.fm .mx-n::after{content:"";position:absolute;inset:min(0px,calc((var(--d) - 44px)/2) - 4px);border-radius:50%}
.fm .mx-nd{position:absolute;inset:0;display:grid;place-items:center;border-radius:50%;background:var(--bg);border:1.5px solid var(--dim);font-family:var(--mono);font-size:12.5px;font-weight:600;letter-spacing:.02em;font-variant-numeric:tabular-nums;color:var(--text) !important;transition:background .18s ease,border-color .18s ease,color .18s ease,transform .18s ease}
.fm .mx-n.pin .mx-nd{border-color:var(--acc);box-shadow:0 0 0 4px var(--bg),0 0 0 6px var(--acc)}
.fm .mx-n.on .mx-nd,.fm .mx-n:hover .mx-nd{background:var(--acc);border-color:var(--acc);color:var(--onacc) !important;transform:scale(1.08)}
.fm .mx-n:focus-visible{outline:none !important}
.fm .mx-n:focus-visible .mx-nd{outline:3px solid var(--text);outline-offset:5px}
.fm .mx-pb{position:absolute;right:-9px;top:-9px;width:20px;height:20px;border-radius:50%;display:grid;place-items:center;background:var(--acc);color:var(--onacc) !important;font-family:var(--mono);font-size:11px;font-weight:700;line-height:1;z-index:1;border:2px solid var(--bg);box-sizing:content-box;margin:-2px}
.fm .mx-card{position:absolute;z-index:5;width:264px;display:grid;gap:3px;padding:12px 14px 6px;background:var(--soft);border:1px solid var(--dim);border-radius:14px;box-shadow:0 14px 36px rgba(0,0,0,.5);visibility:hidden;opacity:0;transition:opacity .16s ease}
.fm .mx-card.in{visibility:visible;opacity:1}
.fm .mx-ck{font-family:var(--mono);font-size:11.5px;line-height:1.4;letter-spacing:.05em;text-transform:uppercase;color:var(--dim) !important}
.fm .mx-ct{font-family:var(--serif);font-size:19px;line-height:1.2;font-weight:600;color:var(--text) !important}
.fm .mx-cp{margin:4px 0 0 !important;font-size:14px;line-height:1.45;color:var(--muted) !important}
.fm .mx-cp b{color:var(--text) !important;font-weight:600}
.fm .mx-cl{justify-self:start;display:inline-flex;align-items:center;min-height:44px;font-size:14.5px;font-weight:650;color:var(--text) !important;text-decoration:none !important;border-bottom:2px solid var(--acc)}
.fm .mx-card.in .mx-idle{display:none}
.fm .mx-idle{margin:0;font-size:14px;line-height:1.45;color:var(--dim) !important;padding-bottom:6px}
.fm .mx-key{display:flex;flex-wrap:wrap;gap:4px 18px;margin:10px 2px 0;font-family:var(--mono);font-size:11.5px;line-height:1.4;letter-spacing:.03em;color:var(--dim) !important}
.fm .mx-key span{display:inline-flex;align-items:center;gap:7px}
.fm .mx-key i{display:inline-block;width:14px;height:14px;border-radius:50%;border:1.5px solid var(--dim)}
.fm .mx-key i.r{border-color:var(--acc);box-shadow:0 0 0 2px var(--bg),0 0 0 3.5px var(--acc);width:10px;height:10px;margin:0 2px}
.fm .mx-key i.s{width:18px;height:0;border:0;border-top:2px dotted var(--dim);border-radius:0}
.fm .mx-key .t{display:inline}
.fm .mx-tldr{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,2.5fr);gap:18px 32px;padding:22px 24px 24px;background:var(--elev);border:1px solid var(--line);border-radius:18px}
.fm .mx-tl-h{display:grid;gap:8px;align-content:start;justify-items:start}
.fm .mx-tldr h2{margin:0;font-size:28px;line-height:1.1;font-weight:620}
.fm .mx-tag{display:inline-block;font-family:var(--mono);font-size:11px;letter-spacing:.06em;text-transform:uppercase;line-height:1.3;padding:3px 8px;border-radius:6px;border:1px dashed var(--dim);color:var(--muted) !important}
.fm .mx-tl-s{margin:0;font-size:14px;line-height:1.45;color:var(--dim) !important;max-width:26ch}
.fm .mx-tldr ol{list-style:none;margin:0 !important;padding:0 !important;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:22px}
.fm .mx-tldr li::marker{content:""}
.fm .mx-tldr li::before,.fm .mx-stage li::before{content:none !important;display:none !important}
.fm .mx-tldr li{list-style:none !important;display:grid;grid-template-rows:auto 1fr auto;gap:10px;align-content:start;border-top:2px solid var(--line);padding-top:14px;margin:0 !important;transition:border-color .2s ease}
.fm .mx-tldr li.on{border-top-color:var(--acc)}
.fm .mx-tn{font-family:var(--mono);font-weight:700;font-size:13px;width:28px;height:28px;border-radius:50%;border:2px solid var(--acc);display:grid;place-items:center;color:var(--text) !important;background:var(--bg);font-style:normal}
.fm .mx-tldr li.on .mx-tn{background:var(--acc);color:var(--onacc) !important}
.fm .mx-tldr li p{margin:0;font-size:16px;line-height:1.5;color:var(--text) !important}
.fm .mx-tldr li a{justify-self:start;display:inline-flex;align-items:center;min-height:44px;font-size:14px;font-weight:600;color:var(--text) !important;text-decoration:none !important;border-bottom:2px solid var(--acc);align-self:end}
.fm .mx-sheet{margin-top:28px;border-top:2px solid var(--text);padding-top:10px}
.fm .mx-sheet h2{margin:0 0 4px !important;font-family:var(--mono);font-size:12px;line-height:1.3;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:var(--muted) !important}
.fm .mx-dl{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));margin:0 0 0 -18px !important;overflow:hidden}
.fm .mx-dl.m{grid-template-columns:minmax(0,1.6fr) minmax(0,1.3fr) repeat(4,minmax(0,.9fr))}
.fm .mx-dl > div{padding:12px 18px 14px;box-shadow:-1px 0 0 var(--line);display:grid;gap:2px;align-content:start;min-width:0}
.fm .mx-dl dt{font-size:13px;line-height:1.35;color:var(--dim) !important}
.fm .mx-dl dd{margin:0;font-size:15px;line-height:1.4;color:var(--text) !important;overflow-wrap:anywhere}
.fm .mx-dl dd b{display:block;font-family:var(--serif);font-size:36px;line-height:1.05;font-weight:560;letter-spacing:-.02em;font-variant-numeric:tabular-nums}
.fm .mx-dl dd b i{font-style:normal;font-size:16px;font-weight:500;letter-spacing:0;font-family:var(--sans);color:var(--dim) !important}
.fm .mx-dl dd small .sm{display:none}
.fm .mx-dl dd small{display:block;font-size:13px;line-height:1.4;color:var(--dim) !important;margin-top:3px}
.fm .mx-dl dd a{color:var(--text) !important;text-underline-offset:3px;text-decoration-thickness:1px}
.fm .mx-add{margin-top:10px;background:var(--soft);border:1px dashed var(--dim);border-radius:14px;padding:12px 6px 4px;overflow:hidden}
.fm .mx-add h2{margin:0 0 0 18px !important}
.fm .mx-add .mx-dl{margin-left:0 !important}
.fm .mx-add .mx-dl > div{box-shadow:-1px 0 0 var(--line)}
.fm .mx-add .mx-dl > div:first-child{box-shadow:none}
.fm .mx-cover{position:relative;overflow:hidden;border-radius:16px;border:1px solid var(--line);margin-top:22px;height:clamp(84px,17cqi,176px);background:#16181d}
.fm .mx-cover > div{position:absolute;left:0;right:0;top:50%;transform:translateY(-50%)}
.fm .mx-ccap{margin:8px 0 0 !important;font-size:13px;line-height:1.45;color:var(--muted) !important}
.fm .mx-read{margin-top:22px;display:grid;grid-template-columns:minmax(0,1fr);gap:6px;border-top:1px solid var(--line);padding-top:16px;position:relative}
.fm .mx-read h2{margin:0;font-size:17px;line-height:1.3;font-weight:650}
.fm .mx-read p{margin:0;font-size:15.5px;line-height:1.55;color:var(--muted) !important;max-width:68ch}
.fm .mx-read p b{color:var(--text) !important}
@media (prefers-reduced-motion:no-preference){
  .fm .mx-n{animation:mxDrift 1.5s cubic-bezier(.22,.7,.2,1) both;animation-delay:calc(var(--i)*65ms + 220ms + var(--skip,0ms))}
  .fm .mx-edges path{animation:mxFade .7s ease both;animation-delay:calc(1700ms + var(--skip,0ms))}
  .fm .mx-gate .beam{animation:mxBeam 1.9s ease both;animation-delay:var(--skip,0ms)}
  .fm .mx-pb{animation:mxPop .45s cubic-bezier(.3,1.6,.5,1) both;animation-delay:calc(1700ms + var(--skip,0ms))}
}
@keyframes mxDrift{0%{left:calc(var(--ax)*1%);top:calc(var(--ay)*1%);opacity:0}12%{opacity:1}45%{left:calc(var(--gx)*1%);top:calc(var(--gy)*1%)}100%{left:calc(var(--x)*1%);top:calc(var(--y)*1%);opacity:1}}
@keyframes mxFade{from{opacity:0}to{opacity:.7}}
@keyframes mxBeam{0%{opacity:0}20%{opacity:1}100%{opacity:.5}}
@keyframes mxPop{from{opacity:0;transform:scale(.3)}to{opacity:1;transform:none}}
@container mx (max-width:859px){
  .fm .mx-hero{grid-template-columns:minmax(0,1fr);padding:22px 0 22px}
  .fm .mx-h1{font-size:clamp(52px,11cqi,92px)}
  .fm .mx-dek{max-width:40ch}
  .fm .mx-tldr{grid-template-columns:minmax(0,1fr)}
  .fm .mx-dl.m{grid-template-columns:repeat(3,minmax(0,1fr))}
  .fm .mx-dl.m .s,.fm .mx-dl.m .a{grid-column:span 2}
  .fm .mx-dl.m .r{grid-column:span 2}
}
@container mx (max-width:599px){
  .fm .mx-tldr{padding:16px 16px 6px;gap:6px}
  .fm .mx-tl-h{display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px}
  .fm .mx-tldr h2{font-size:24px}
  .fm .mx-tl-s{display:none}
  .fm .mx-tldr ol{display:grid;grid-auto-flow:column;grid-template-columns:none;grid-auto-columns:86%;gap:10px;overflow-x:auto;overscroll-behavior-x:contain;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch;margin:0 -16px !important;padding:2px 16px 12px !important;scroll-padding:0 16px;scrollbar-width:none}
  .fm .mx-tldr ol::-webkit-scrollbar{display:none}
  .fm .mx-tldr li{scroll-snap-align:start;grid-template-rows:auto 1fr auto;gap:6px;padding:12px 14px 4px;border:1px solid var(--line);border-top:2px solid var(--line);border-radius:14px;background:var(--bg)}
  .fm .mx-tldr li.on{border-color:var(--acc)}
  .fm .mx-tldr li p{font-size:15.5px;line-height:1.42}
  .fm .mx-tldr li a{min-height:44px;font-size:13.5px;align-self:end}
  .fm .mx-sheet{margin-top:16px;padding-top:8px}
  .fm .mx-sheet h2{margin-bottom:0 !important}
  .fm .mx-dl,.fm .mx-dl.m{grid-template-columns:repeat(2,minmax(0,1fr))}
  .fm .mx-dl.m .r,.fm .mx-dl.m .a,.fm .mx-dl.m .s{grid-column:span 1}
  .fm .mx-dl.m .s,.fm .mx-dl.m .a{grid-column:span 2}
  .fm .mx-dl > div{padding:7px 14px 7px;gap:0}
  .fm .mx-dl dd b{display:inline;font-size:22px;margin-right:6px}
  .fm .mx-dl dd b i{font-size:14px}
  .fm .mx-dl dd{font-size:14px;line-height:1.35}
  .fm .mx-dl dt{font-size:12.5px;line-height:1.3}
  .fm .mx-dl dd small{display:inline;font-size:12.5px;margin-top:0}
  .fm .mx-dl dd small .lg{display:none}
  .fm .mx-dl dd small .sm{display:inline}
  .fm .mx-dl.m .a dd small{display:block;margin-top:2px}
  .fm .mx-dl.m .a dd small .lg{display:inline}
  .fm .mx-dl.m .s dd small{display:inline;margin-left:6px}
  .fm .mx-add{margin-top:8px;padding:8px 4px 0}
  .fm .mx-add h2{margin-bottom:2px !important}
  .fm .mx-add .mx-dl{grid-template-columns:repeat(3,minmax(0,1fr))}
  .fm .mx-add .mx-dl > div{padding:4px 10px 8px}
  .fm .mx-add .mx-dl dd b{display:block;font-size:22px}
  .fm .mx-add .mx-dl dd small{display:block}
  .fm .mx-add .mx-dl dd small .sm{display:inline}
  .fm .mx-read{margin-top:14px;padding-top:12px}
  .fm .mx-read p{font-size:15px;line-height:1.5}

  .fm .mx-bar{gap:8px 12px;padding:10px 0}
  .fm .mx-kick{font-size:11.5px}
  .fm .mx-kick .lg{display:none}
  .fm .mx-hero{gap:12px;padding:14px 0 18px}
  .fm .mx-title{gap:0}
  .fm .mx-h1{font-size:clamp(44px,13.5cqi,64px)}
  .fm .mx-dek{margin-top:12px !important;font-size:17px;line-height:1.4}
  .fm .mx-go{display:none}
  .fm .mx-stage{aspect-ratio:100/84}
  .fm .mx-edges.l,.fm .mx-gate.l,.fm .mx-gl.l{display:none}
  .fm .mx-edges.p,.fm .mx-gate.p,.fm .mx-gl.p{display:block}
  .fm .mx-n{--x:var(--px);--y:var(--py);--ax:var(--tx);--ay:var(--ty);--gx:calc(50 + var(--jy));--gy:17}
  .fm .mx-card{position:static;width:auto;margin-top:8px;min-height:86px;align-content:start;visibility:visible;opacity:1;box-shadow:none;padding:10px 14px 4px}
  .fm .mx-card:not(.in){padding-bottom:10px}
  .fm .mx-card:not(.in) .mx-ck,.fm .mx-card:not(.in) .mx-ct,.fm .mx-card:not(.in) .mx-cl{display:none}
  .fm .mx-card.in .mx-idle{display:none}
  .fm .mx-cl{min-height:40px}
  .fm .mx-card .mx-cp{display:none}
  .fm .mx-key{margin-top:8px;gap:2px 12px;font-size:10.5px;letter-spacing:0}
  .fm .mx-key .t{display:none}
  .fm .mx-cover,.fm .mx-ccap{display:none}
}
@container mx (max-width:419px){.fm .mx-bar{padding:10px 0}.fm .mx-seg > a,.fm .mx-seg > button,.fm .mx-seg > span{padding:0 11px}}
@media (hover:hover){.fm .mx-idle .tap{display:none}}
@media (hover:none){.fm .mx-idle .hov{display:none}}
html[data-fm-theme="light"] .fm .mx-card{box-shadow:0 12px 30px rgba(13,18,26,.18)}
html[data-fm-theme="light"] .fm .fm-chip[aria-pressed="true"],html[data-fm-theme="light"] .fm .fm-btnlink.is-acc{color:#fff !important}
html[data-fm-theme="light"] .fm .fm-pop,html[data-fm-theme="light"] .fm-fab,html[data-fm-theme="light"] .fm-sheet{background:#fff !important;border-color:#c8d0dd !important;box-shadow:0 12px 30px rgba(13,18,26,.16)}
html[data-fm-theme="light"] .fm .fm-flag{border-color:#d4b24f;background:#fff7e0}
html[data-fm-theme="light"] .fm .fm-flag b{color:#6a4b00 !important}
/* light theme: the diagrams draw with fixed colours, so map each one to the theme */
html[data-fm-theme="light"] .fm [fill="#181d27"]{fill:var(--soft)}
html[data-fm-theme="light"] .fm [fill="#eceff4"]{fill:var(--text)}
html[data-fm-theme="light"] .fm [fill="#949eb0"]{fill:var(--dim)}
html[data-fm-theme="light"] .fm [fill="#b6bfcd"]{fill:var(--muted)}
html[data-fm-theme="light"] .fm [fill="#c5f25c"]{fill:var(--acc)}
html[data-fm-theme="light"] .fm [fill="#0b0d12"]{fill:var(--bg)}
html[data-fm-theme="light"] .fm [fill="rgba(197,242,92,.09)"]{fill:var(--accs)}
html[data-fm-theme="light"] .fm [stroke="#283041"]{stroke:var(--line)}
html[data-fm-theme="light"] .fm [stroke="#949eb0"]{stroke:var(--dim)}
html[data-fm-theme="light"] .fm [stroke="#c5f25c"]{stroke:var(--acc)}
html[data-fm-theme="light"] .fm [stroke="#b6bfcd"]{stroke:var(--muted)}
html[data-fm-theme="light"] .fm [stroke="#eceff4"]{stroke:var(--text)}
html[data-fm-theme="light"] .fm [style^="color: rgb(236, 239, 244)"],html[data-fm-theme="light"] .fm [style*=" color: rgb(236, 239, 244)"]{color:var(--text) !important}
html[data-fm-theme="light"] .fm [style^="color: rgb(148, 158, 176)"],html[data-fm-theme="light"] .fm [style*=" color: rgb(148, 158, 176)"]{color:var(--dim) !important}
html[data-fm-theme="light"] .fm [style^="color: rgb(182, 191, 205)"],html[data-fm-theme="light"] .fm [style*=" color: rgb(182, 191, 205)"]{color:var(--muted) !important}
html[data-fm-theme="light"] .fm [style^="color: rgb(197, 242, 92)"],html[data-fm-theme="light"] .fm [style*=" color: rgb(197, 242, 92)"]{color:var(--acc) !important}
html[data-fm-theme="light"] .fm [style*="background-color: rgb(24, 29, 39)"]{background-color:var(--soft) !important}
html[data-fm-theme="light"] .fm [style*="background-color: rgb(11, 13, 18)"]{background-color:var(--bg) !important}
html[data-fm-theme="light"] .fm [style*="background-color: rgb(40, 48, 65)"]{background-color:var(--line) !important}
html[data-fm-theme="light"] .fm [style*="background-color: rgb(236, 239, 244)"]{background-color:var(--text) !important}
html[data-fm-theme="light"] .fm [style*="background-color: rgb(182, 191, 205)"]{background-color:var(--muted) !important}
html[data-fm-theme="light"] .fm [style*="background-color: rgb(197, 242, 92)"]{background-color:var(--acc) !important}
html[data-fm-theme="light"] .fm [style*="background-color: rgba(197, 242, 92, 0.1)"]{background-color:var(--accs) !important}
html[data-fm-theme="light"] .fm [style*="border-top-color: rgb(40, 48, 65)"]{border-color:var(--line) !important}
html[data-fm-theme="light"] .fm [style*="border-top-color: rgb(197, 242, 92)"]{border-color:var(--acc) !important}
html[data-fm-theme="light"] .fm [style*="border-bottom-color: rgb(24, 29, 39)"]{border-bottom-color:var(--soft) !important}
html[data-fm-theme="light"] .fm [style*="background: rgb(24, 29, 39)"]{background-color:var(--soft) !important}
html[data-fm-theme="light"] .fm [style*="background: rgb(11, 13, 18)"]{background-color:var(--bg) !important}
html[data-fm-theme="light"] .fm [style*="background: rgb(40, 48, 65)"]{background-color:var(--line) !important}
html[data-fm-theme="light"] .fm [style*="background: rgb(236, 239, 244)"]{background-color:var(--text) !important}
html[data-fm-theme="light"] .fm [style*="background: rgb(182, 191, 205)"]{background-color:var(--muted) !important}
html[data-fm-theme="light"] .fm [style*="background: rgb(197, 242, 92)"]{background-color:var(--acc) !important}
html[data-fm-theme="light"] .fm [style*="background: rgba(197, 242, 92, 0.1)"]{background-color:var(--accs) !important}
html[data-fm-theme="light"] .fm [style*="border: 1px solid rgb(40, 48, 65)"]{border-color:var(--line) !important}
html[data-fm-theme="light"] .fm [style*="border: 1px solid rgb(197, 242, 92)"]{border-color:var(--acc) !important}
html[data-fm-theme="light"] .fm [style*="border-bottom: 1px solid rgb(24, 29, 39)"]{border-bottom-color:var(--soft) !important}
`;
const MX_WORDS = [210, 253, 511, 398, 480, 678, 439, 351, 383, 184, 296, 1634];
const MX_WPM = 230;
const MX_BODY_WORDS = MX_WORDS.slice(0, 11).reduce((a, b) => a + b, 0);
const MX_READ_MIN = Math.round(MX_BODY_WORDS / MX_WPM);
const MX_L = [[27, 52], [32.5, 75], [40, 58], [45.8, 41], [51.5, 24], [57.5, 41], [63.5, 59], [69.5, 76], [75.5, 60], [81.5, 41], [88, 24], [94, 40]];
const MX_P = [[15, 36], [38.5, 40], [62, 36.5], [85.5, 40.5], [85.5, 61], [62, 58], [38.5, 62], [15, 57], [15, 82], [38.5, 86], [62, 81], [85.5, 85]];
const MX_TLDR = [
  { ch: 1, text: "A router picks a model once, before any work starts. Replit lets its strongest model choose instead, step by step." },
  { ch: 5, text: "Left alone, GPT-6 Astra hands routine work to cheaper subagents: 20% of its turns go to a general worker, against 0.9% and 2.3% for the Fable models." },
  { ch: 6, text: "On DeepSWE and Terminal-Bench 4.0, Replit Agent beats a one-worker sidekick by 11 and 16 points. No published Astra-alone result is both cheaper and higher-scoring." }
];
const MX_AUTHORS = ["Daniel Furman", "Jacky Zhao", "Vaibhav Kumar", "Ed Sioufi", "Michele Catasta"];
const MX_KICK_PIN = (function() {
  const m = {};
  MX_TLDR.forEach((t, i) => {
    m[t.ch] = i + 1;
  });
  return m;
})();
function mxDia(w) {
  return Math.round(34 + 14 * Math.sqrt((w - Math.min.apply(null, MX_WORDS)) / (Math.max.apply(null, MX_WORDS) - Math.min.apply(null, MX_WORDS))));
}
function mxPath(pts) {
  let d = "M" + pts[0][0] + " " + pts[0][1];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || pts[i + 1];
    const c1x = p1[0] + (p2[0] - p0[0]) / 6, c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6, c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += " C" + c1x.toFixed(1) + " " + c1y.toFixed(1) + " " + c2x.toFixed(1) + " " + c2y.toFixed(1) + " " + p2[0] + " " + p2[1];
  }
  return d;
}
const MX_EDGE_L = mxPath([[15, 50]].concat(MX_L));
const MX_EDGE_P = mxPath([[50, 17]].concat(MX_P));
function mxMin(words) {
  const m = words / MX_WPM;
  return m < 1 ? "under 1 min" : "about " + Math.max(1, Math.round(m)) + " min";
}
function mxTheme() {
  try {
    return document.documentElement.getAttribute("data-fm-theme") === "light" ? "light" : "dark";
  } catch (_e) {
    return "dark";
  }
}
function Masthead() {
  const [theme, setTheme] = useState(mxTheme());
  const [act, setAct] = useState(-1);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [skip, setSkip] = useState("");
  const mapRef = useRef(null);
  const cardRef = useRef(null);
  const ptr = useRef("mouse");
  useEffect(() => {
    try {
      if (document.getElementById("static-article") && performance.now() < 2600) setSkip("-" + Math.round(performance.now()) + "ms");
    } catch (_e) {
    }
  }, []);
  useEffect(() => {
    try {
      document.documentElement.setAttribute("data-fm-theme", theme);
      window.localStorage.setItem("ftm-theme", theme);
    } catch (_e) {
    }
  }, [theme]);
  useEffect(() => {
    if (act < 0) return;
    try {
      const map = mapRef.current, card = cardRef.current;
      if (!map || !card) return;
      const W = map.clientWidth, H = map.clientHeight;
      const stageH = map.querySelector(".mx-stage") ? map.querySelector(".mx-stage").clientHeight : H;
      const cw = card.offsetWidth, chh = card.offsetHeight;
      const nx0 = MX_L[act][0] / 100 * W, ny0 = MX_L[act][1] / 100 * stageH;
      const r = mxDia(MX_WORDS[act]) / 2 + 12;
      const clampX = (v) => Math.max(8, Math.min(v, W - cw - 8));
      const clampY = (v) => Math.max(8, Math.min(v, stageH - chh - 8));
      const cands = [
        [nx0 + r + 6, ny0 - chh / 2],
        [nx0 - r - 6 - cw, ny0 - chh / 2],
        [nx0 - cw / 2, ny0 + r + 6],
        [nx0 - cw / 2, ny0 - r - 6 - chh]
      ];
      let best = [8, 8], bestScore = 1e9;
      cands.forEach((c, ci) => {
        const x = clampX(c[0]), y = clampY(c[1]);
        let s = ci * 0.5;
        if (Math.abs(x - c[0]) > 1) s += 3;
        if (Math.abs(y - c[1]) > 1) s += 3;
        MX_L.forEach((q, qi) => {
          if (qi === act) return;
          const qx = q[0] / 100 * W, qy = q[1] / 100 * stageH, qr = mxDia(MX_WORDS[qi]) / 2 + 6;
          if (qx + qr > x && qx - qr < x + cw && qy + qr > y && qy - qr < y + chh) s += 10;
        });
        const gx = 0.15 * W;
        if (gx > x && gx < x + cw) s += 2;
        if (s < bestScore) {
          bestScore = s;
          best = [x, y];
        }
      });
      setPos({ x: Math.round(best[0]), y: Math.round(best[1]) });
    } catch (_e) {
    }
  }, [act]);
  useEffect(() => {
    if (act < 0) return;
    const onKey = (e) => {
      if (e.key === "Escape") setAct(-1);
    };
    const onPtr = (e) => {
      const n = e.target;
      if (mapRef.current && n && !mapRef.current.contains(n)) {
        const tl = document.querySelector(".mx-tldr");
        if (!(tl && tl.contains(n))) setAct(-1);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPtr);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPtr);
    };
  }, [act]);
  const a = act >= 0 ? NAV[act] : null;
  const pin = act >= 0 ? MX_KICK_PIN[act] : 0;
  const nodeClick = (i) => (e) => {
    e.preventDefault();
    if (ptr.current === "touch" && act !== i) {
      setAct(i);
      return;
    }
    jumpTo(NAV[i].id);
  };
  const outStage = (e) => {
    if (e.pointerType === "mouse") setAct(-1);
  };
  return /* @__PURE__ */ React.createElement("header", { className: "mx", style: skip ? { ["--skip"]: skip } : void 0 }, /* @__PURE__ */ React.createElement("div", { className: "mx-bar" }, /* @__PURE__ */ React.createElement("p", { className: "mx-kick" }, /* @__PURE__ */ React.createElement("b", null, "Deep learning wiki"), " \xB7 ", /* @__PURE__ */ React.createElement("span", { className: "lg" }, "of an article by "), "Replit Engineering", /* @__PURE__ */ React.createElement("span", { className: "lg" }, " \xB7 Harness design")), /* @__PURE__ */ React.createElement("div", { className: "mx-sws" }, /* @__PURE__ */ React.createElement("nav", { className: "mx-seg", "aria-label": "Edition" }, /* @__PURE__ */ React.createElement("span", { "aria-current": "page" }, "Deep"), /* @__PURE__ */ React.createElement("a", { href: OTHER_URL, target: "_blank", rel: "noopener noreferrer" }, "Lite \xB7 12 min")), /* @__PURE__ */ React.createElement("div", { className: "mx-seg", role: "group", "aria-label": "Colour theme" }, /* @__PURE__ */ React.createElement("button", { type: "button", "aria-pressed": theme === "dark", onClick: () => setTheme("dark") }, "Dark"), /* @__PURE__ */ React.createElement("button", { type: "button", "aria-pressed": theme === "light", onClick: () => setTheme("light") }, "Light")))), /* @__PURE__ */ React.createElement("div", { className: "mx-hero" }, /* @__PURE__ */ React.createElement("div", { className: "mx-title" }, /* @__PURE__ */ React.createElement("h1", { className: "mx-h1" }, "Free the models"), /* @__PURE__ */ React.createElement("p", { className: "mx-dek" }, "Why Replit stopped letting a router or a rigid harness choose for the AI, and let its strongest model decide how hard to think, when to hand off, and to whom."), /* @__PURE__ */ React.createElement("a", { className: "mx-go", href: "#big-idea", onClick: onJump("big-idea") }, "Start with chapter 01 ", /* @__PURE__ */ React.createElement("span", { "aria-hidden": "true" }, "\u2193"))), /* @__PURE__ */ React.createElement("div", { className: "mx-map", ref: mapRef, onPointerLeave: outStage }, /* @__PURE__ */ React.createElement("div", { className: "mx-stage", onPointerDown: (e) => {
    ptr.current = e.pointerType === "touch" || e.pointerType === "pen" ? "touch" : "mouse";
  } }, /* @__PURE__ */ React.createElement("svg", { className: "mx-edges l", viewBox: "0 0 100 100", preserveAspectRatio: "none", "aria-hidden": "true" }, /* @__PURE__ */ React.createElement("path", { d: MX_EDGE_L })), /* @__PURE__ */ React.createElement("svg", { className: "mx-edges p", viewBox: "0 0 100 100", preserveAspectRatio: "none", "aria-hidden": "true" }, /* @__PURE__ */ React.createElement("path", { d: MX_EDGE_P })), /* @__PURE__ */ React.createElement("div", { className: "mx-gate l", "aria-hidden": "true" }, /* @__PURE__ */ React.createElement("i", { className: "a" }), /* @__PURE__ */ React.createElement("i", { className: "b" }), /* @__PURE__ */ React.createElement("span", { className: "beam" })), /* @__PURE__ */ React.createElement("div", { className: "mx-gate p", "aria-hidden": "true" }, /* @__PURE__ */ React.createElement("i", { className: "a" }), /* @__PURE__ */ React.createElement("i", { className: "b" }), /* @__PURE__ */ React.createElement("span", { className: "beam" })), /* @__PURE__ */ React.createElement("p", { className: "mx-gl l", "aria-hidden": "true" }, "router", /* @__PURE__ */ React.createElement("br", null), "picks once"), /* @__PURE__ */ React.createElement("p", { className: "mx-gl p", "aria-hidden": "true" }, "router \xB7 picks once"), /* @__PURE__ */ React.createElement("nav", { "aria-label": "Chapters" }, /* @__PURE__ */ React.createElement("ol", { style: { listStyle: "none", margin: 0, padding: 0 } }, NAV.map((n, i) => {
    const d = mxDia(MX_WORDS[i]);
    const p = MX_KICK_PIN[i];
    const style = {
      ["--i"]: i,
      ["--d"]: d + "px",
      ["--lx"]: MX_L[i][0],
      ["--ly"]: MX_L[i][1],
      ["--px"]: MX_P[i][0],
      ["--py"]: MX_P[i][1],
      ["--sx"]: 5 + i % 3 * 2.4,
      ["--sy"]: 41 + i % 4 * 5.4,
      ["--tx"]: 41 + i % 4 * 6,
      ["--ty"]: 5 + i % 3 * 3.2,
      ["--jy"]: (i % 3 - 1) * 2.2
    };
    return /* @__PURE__ */ React.createElement("li", { key: n.id }, /* @__PURE__ */ React.createElement(
      "a",
      {
        className: "mx-n" + (p ? " pin" : "") + (act === i ? " on" : ""),
        href: "#" + n.id,
        style,
        onPointerEnter: (e) => {
          if (e.pointerType === "mouse") setAct(i);
        },
        onFocus: () => setAct(i),
        onClick: nodeClick(i)
      },
      /* @__PURE__ */ React.createElement("span", { className: "mx-nd", "aria-hidden": "true" }, String(i + 1).padStart(2, "0")),
      p ? /* @__PURE__ */ React.createElement("span", { className: "mx-pb", "aria-hidden": "true" }, p) : null,
      /* @__PURE__ */ React.createElement("span", { className: "mx-vh" }, "Chapter " + String(i + 1).padStart(2, "0") + ": " + n.label + (p ? ". TL;DR point " + p : ""))
    ));
  })))), /* @__PURE__ */ React.createElement("div", { ref: cardRef, className: "mx-card" + (a ? " in" : ""), style: { left: pos.x, top: pos.y }, "aria-live": "polite" }, /* @__PURE__ */ React.createElement("p", { className: "mx-idle" }, /* @__PURE__ */ React.createElement("span", { className: "hov" }, "Hover or focus a chapter to preview it."), /* @__PURE__ */ React.createElement("span", { className: "tap" }, "Tap a chapter to preview it.")), a ? /* @__PURE__ */ React.createElement(Fragment, null, /* @__PURE__ */ React.createElement("span", { className: "mx-ck" }, (act < 11 ? "Chapter " + String(act + 1).padStart(2, "0") : "Reference") + " \xB7 about " + Math.round(MX_WORDS[act] / 10) * 10 + " words \xB7 " + mxMin(MX_WORDS[act])), /* @__PURE__ */ React.createElement("span", { className: "mx-ct" }, a.label), pin ? /* @__PURE__ */ React.createElement("p", { className: "mx-cp" }, /* @__PURE__ */ React.createElement("b", null, "TL;DR " + pin + ":"), " ", MX_TLDR[pin - 1].text) : null, /* @__PURE__ */ React.createElement("a", { className: "mx-cl", href: "#" + a.id, onClick: onJump(a.id) }, "Read ", act < 11 ? "chapter " + String(act + 1).padStart(2, "0") : "the glossary", " \u2192")) : null), /* @__PURE__ */ React.createElement("div", { className: "mx-key", "aria-hidden": "true" }, /* @__PURE__ */ React.createElement("span", null, /* @__PURE__ */ React.createElement("i", null), "size = length"), /* @__PURE__ */ React.createElement("span", null, /* @__PURE__ */ React.createElement("i", { className: "r" }), "TL;DR"), /* @__PURE__ */ React.createElement("span", null, /* @__PURE__ */ React.createElement("i", { className: "s" }), "order")))), /* @__PURE__ */ React.createElement("section", { className: "mx-tldr", "aria-labelledby": "mx-tldr-h" }, /* @__PURE__ */ React.createElement("div", { className: "mx-tl-h" }, /* @__PURE__ */ React.createElement("h2", { id: "mx-tldr-h" }, "In short"), /* @__PURE__ */ React.createElement("span", { className: "mx-tag" }, "Added by this wiki"), /* @__PURE__ */ React.createElement("p", { className: "mx-tl-s" }, "Three points in plain words. Each one is pinned to its chapter on the map.")), /* @__PURE__ */ React.createElement("ol", null, MX_TLDR.map((t, i) => /* @__PURE__ */ React.createElement("li", { key: i, className: act === t.ch ? "on" : "", onPointerEnter: (e) => {
    if (e.pointerType === "mouse") setAct(t.ch);
  } }, /* @__PURE__ */ React.createElement("i", { className: "mx-tn" }, i + 1), /* @__PURE__ */ React.createElement("p", null, t.text), /* @__PURE__ */ React.createElement("a", { href: "#" + NAV[t.ch].id, onClick: onJump(NAV[t.ch].id) }, "Chapter " + String(t.ch + 1).padStart(2, "0") + " \xB7 " + NAV[t.ch].label + " \u2192"))))), /* @__PURE__ */ React.createElement("section", { className: "mx-sheet", "aria-labelledby": "mx-sheet-h" }, /* @__PURE__ */ React.createElement("h2", { id: "mx-sheet-h" }, "Technical sheet \xB7 from the article"), /* @__PURE__ */ React.createElement("dl", { className: "mx-dl m" }, /* @__PURE__ */ React.createElement("div", { className: "s" }, /* @__PURE__ */ React.createElement("dt", null, "Source"), /* @__PURE__ */ React.createElement("dd", null, /* @__PURE__ */ React.createElement("a", { href: ARTICLE, target: "_blank", rel: "noopener noreferrer" }, "Free the models: Harness design at the frontier"), /* @__PURE__ */ React.createElement("small", null, "Replit Engineering"))), /* @__PURE__ */ React.createElement("div", { className: "a" }, /* @__PURE__ */ React.createElement("dt", null, "Authors"), /* @__PURE__ */ React.createElement("dd", null, /* @__PURE__ */ React.createElement("b", null, MX_AUTHORS.length), /* @__PURE__ */ React.createElement("small", null, MX_AUTHORS.join(", ")))), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("dt", null, "Published"), /* @__PURE__ */ React.createElement("dd", null, /* @__PURE__ */ React.createElement("b", null, "29", /* @__PURE__ */ React.createElement("i", null, " Sep")), /* @__PURE__ */ React.createElement("small", null, "2026"))), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("dt", null, "Reading time"), /* @__PURE__ */ React.createElement("dd", null, /* @__PURE__ */ React.createElement("b", null, "\u2248" + MX_READ_MIN, /* @__PURE__ */ React.createElement("i", null, " min")), /* @__PURE__ */ React.createElement("small", null, /* @__PURE__ */ React.createElement("span", { className: "lg" }, "Estimate, chapters 01\u201311 at " + MX_WPM + " words a minute"), /* @__PURE__ */ React.createElement("span", { className: "sm" }, "estimate")))), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("dt", null, "Inside"), /* @__PURE__ */ React.createElement("dd", null, /* @__PURE__ */ React.createElement("b", null, NCH), /* @__PURE__ */ React.createElement("small", null, /* @__PURE__ */ React.createElement("span", { className: "lg" }, "chapters and a glossary, with 4 of the article\u2019s own figures"), /* @__PURE__ */ React.createElement("span", { className: "sm" }, "+ glossary")))), /* @__PURE__ */ React.createElement("div", { className: "r" }, /* @__PURE__ */ React.createElement("dt", null, "Sources"), /* @__PURE__ */ React.createElement("dd", null, /* @__PURE__ */ React.createElement("b", null, REFS.length), /* @__PURE__ */ React.createElement("small", null, /* @__PURE__ */ React.createElement("span", { className: "lg" }, "references, each opened and credited"), /* @__PURE__ */ React.createElement("span", { className: "sm" }, "references"))))), /* @__PURE__ */ React.createElement("div", { className: "mx-add" }, /* @__PURE__ */ React.createElement("h2", null, "Added by this wiki"), /* @__PURE__ */ React.createElement("dl", { className: "mx-dl" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("dt", null, "Drawn diagrams"), /* @__PURE__ */ React.createElement("dd", null, /* @__PURE__ */ React.createElement("b", null, "6"), /* @__PURE__ */ React.createElement("small", null, /* @__PURE__ */ React.createElement("span", { className: "lg" }, "and interactive pieces, each labelled as drawn for this wiki"), /* @__PURE__ */ React.createElement("span", { className: "sm" }, "diagrams")))), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("dt", null, "Glossary terms"), /* @__PURE__ */ React.createElement("dd", null, /* @__PURE__ */ React.createElement("b", null, TERMS.length), /* @__PURE__ */ React.createElement("small", null, /* @__PURE__ */ React.createElement("span", { className: "lg" }, "plain-words notes, each saying where its definition comes from"), /* @__PURE__ */ React.createElement("span", { className: "sm" }, "notes")))), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("dt", null, "Linked mentions"), /* @__PURE__ */ React.createElement("dd", null, /* @__PURE__ */ React.createElement("b", null, "248"), /* @__PURE__ */ React.createElement("small", null, /* @__PURE__ */ React.createElement("span", { className: "lg" }, "dotted words in the text that open those notes"), /* @__PURE__ */ React.createElement("span", { className: "sm" }, "mentions"))))))), /* @__PURE__ */ React.createElement("div", { className: "mx-cover" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement(Image, { src: FIGS.cover.src, alt: FIGS.cover.alt, ratio: "1400/779", fit: "cover" }))), /* @__PURE__ */ React.createElement("p", { className: "mx-ccap" }, "The article\u2019s own animated header, kept here as a still."), /* @__PURE__ */ React.createElement("section", { className: "mx-read", "aria-labelledby": "mx-read-h" }, /* @__PURE__ */ React.createElement("h2", { id: "mx-read-h" }, "How to read this"), /* @__PURE__ */ React.createElement("p", null, "Dotted words, like ", /* @__PURE__ */ React.createElement(Term, { id: "harness" }, "harness"), ", open a plain-words note: hover, tap or press Enter. Small ", /* @__PURE__ */ React.createElement("b", null, "[n]"), " marks jump to the source used. Captions say whether a picture is the article\u2019s own or drawn for this wiki.")));
}
function App() {
  return /* @__PURE__ */ React.createElement("div", { className: "fm", "data-grok-keep-colors": "" }, /* @__PURE__ */ React.createElement("style", null, CSS), /* @__PURE__ */ React.createElement("style", null, HERO_CSS), /* @__PURE__ */ React.createElement("a", { className: "fm-skip", href: "#big-idea", onClick: onJump("big-idea") }, "Skip to content"), /* @__PURE__ */ React.createElement(Masthead, null), /* @__PURE__ */ React.createElement("div", { className: "fm-wrap" }, /* @__PURE__ */ React.createElement("main", null, /* @__PURE__ */ React.createElement(Chapter, { id: "big-idea", n: 1, total: NCH, title: "The big idea in one minute", next: nx(1) }, /* @__PURE__ */ React.createElement(P, null, "Most AI coding products put a model router in front of their models: rules, or a small model, that read each turn and pick which LLM should answer. Replit\u2019s team argues this has a built-in ceiling: a router will always be less capable than the model it is choosing for. So Replit Agent lets the model decide instead."), /* @__PURE__ */ React.createElement(UL, { items: [
    "The main agent, called the core loop, picks the tier and effort of each subagent it sends out, and adjusts its own effort as the task unfolds.",
    "Given that freedom, GPT-6 Astra hands routine implementation to cheaper subagents and keeps its own tokens for the decisions that need them.",
    "On DeepSWE and Terminal-Bench, Replit Agent is Pareto-efficient against Astra on its own: no published Astra result is both cheaper and higher-scoring.",
    "It beats a sidekick architecture, the same setup with one long-lived worker, by 11 and 16 points.",
    "The lesson, in Rich Sutton\u2019s spirit: the smarter models get, the less the harness should decide for them.[^6]"
  ] }), /* @__PURE__ */ React.createElement(Q, { cite: "The article, closing line" }, "In Sutton\u2019s terms, the harness should let the model discover how to execute the work, not prescribe how we would have done it. Free the models.")), /* @__PURE__ */ React.createElement(Chapter, { id: "routers", n: 2, total: NCH, title: "Routers versus letting the model decide", next: nx(2) }, /* @__PURE__ */ React.createElement(P, null, "A harness is everything wrapped around a model that turns it into an agent: the instructions, the tools, the loop of acting and checking, and the rules. One common harness feature is a model router. It looks at the request and sends it to whichever model seems best, either by heuristics or by asking a small, fast model to choose."), /* @__PURE__ */ React.createElement(P, null, "The article\u2019s objection is short. Whatever does the choosing is weaker than the strong model it chooses for, and it chooses once, on the request, before any work has happened. Replit Agent flips this. The strong model sits in the middle as the core loop and makes the choices itself, step by step, while it can see how the work is going."), /* @__PURE__ */ React.createElement(RouterVsLoop, null), /* @__PURE__ */ React.createElement(Note, { title: "Plain words:" }, "Think of a router as a receptionist who reads your question at the door and books one specialist for the whole visit. The core loop is a lead engineer who starts the job, sees what it turns into, and pulls in help as needed.")), /* @__PURE__ */ React.createElement(Chapter, { id: "scaffold-less", n: 3, total: NCH, title: "Why scaffold less", next: nx(3) }, /* @__PURE__ */ React.createElement(Q, { cite: "The article" }, "Every model release invalidates assumptions baked into the harness."), /* @__PURE__ */ React.createElement(P, null, "As models get better at long-horizon tasks, they need less scaffolding from the harness. Replit says it has seen newer models lean towards delegation on their own, using subagents for two things: context management (keeping their own working memory clean) and parallelism (doing several things at once)."), /* @__PURE__ */ React.createElement("h3", null, "Deep dive: the Navier\u2013Stokes swarm"), /* @__PURE__ */ React.createElement(P, null, "The article points to a recent breakthrough on the Navier\u2013Stokes problem that came \u201Cin part from coordinating swarms of agents powered by frontier models\u201D.[^1] OpenAI\u2019s write-up, dated 8 September 2026, gives the scale. It used an internal model it describes as significantly more capable than GPT-6 Astra, run as a system of coordinating agents split into groups that could talk within the group.[^1]"), /* @__PURE__ */ React.createElement("div", { className: "fm-grid4" }, /* @__PURE__ */ React.createElement(Stat, { v: "~10,000", l: "concurrent agents in the group that produced the Navier\u2013Stokes result (\u201Con the order of\u201D)" }), /* @__PURE__ */ React.createElement(Stat, { v: "~88 h", l: "from the first agents launched to the resolution" }), /* @__PURE__ */ React.createElement(Stat, { v: "17 h", l: "extra for Lean formalization and checking, via GPT-6 Astra" }), /* @__PURE__ */ React.createElement(Stat, { v: "2.7 M", l: "messages sent, using about 130 billion output tokens, for Navier\u2013Stokes" })), /* @__PURE__ */ React.createElement("p", { className: "fm-cap", style: { marginTop: -8, marginBottom: 18 } }, "All four figures from OpenAI\u2019s page [1]. Across every problem it tried, the agents sent 4.9 million messages and used about 300 billion output tokens."), /* @__PURE__ */ React.createElement(P, null, "The same page describes a smaller run that helped: nearly 100 agents worked for about 50 hours on a related problem (the Euler equations), and that result was then fed to the agents attacking Navier\u2013Stokes.[^1] It is an extreme example of the pattern Replit describes: the work is split across many agents, and the coordination is where the leverage is."), /* @__PURE__ */ React.createElement("h3", null, "The frontier is jagged"), /* @__PURE__ */ React.createElement(P, null, "The second reason is that no single model is best at everything. The strongest coding model is not necessarily the strongest at designing UIs or making slides, nor the best at writing emails. Each model also has a recognisable style. The article\u2019s footnote 1 says coding agents write in a compressed, jargon-heavy register nicknamed \u201CClaudish\u201D, and that each frontier model\u2019s prose is distinct enough to identify from text alone.[^7]"), /* @__PURE__ */ React.createElement(P, null, "The paper it cites backs the second half. Its authors trained a classifier to tell apart text from ChatGPT, Claude, Grok, Gemini and DeepSeek and reached 97.1% accuracy on held-out data; the habits survived even when the text was rewritten, translated or summarised by another model.[^7]"), /* @__PURE__ */ React.createElement(P, null, "Footnote 2 gives a design example: as of September 2026, Replit Design led the Builders leaderboard on Design Arena.[^8] When this wiki opened that leaderboard on 26 November 2026, \u201CReplit (Design Mode)\u201D was still first, with an Elo rating of 1268 from 1,259 head-to-head battles.[^8]"), /* @__PURE__ */ React.createElement(Figure, { fig: FIGS.fig1 }), /* @__PURE__ */ React.createElement(P, null, "So Replit designs its harness to let each model work its own way, with the guardrails it still needs, and with quality at minimum cost as the goal. Freeing the model means letting it decide three things, which Figure 1 above draws: how hard to think, when to hand work off, and who to hand it to.")), /* @__PURE__ */ React.createElement(Chapter, { id: "primitives", n: 4, total: NCH, title: "Four primitives for delegation", next: nx(4) }, /* @__PURE__ */ React.createElement(P, null, "When Replit started experimenting with GPT-6 Astra, it found the model delegates well.[^2] To use that, the team refined four harness primitives: small building blocks the core loop can combine at each step."), /* @__PURE__ */ React.createElement("div", { className: "fm-grid2" }, /* @__PURE__ */ React.createElement("div", { className: "fm-card" }, /* @__PURE__ */ React.createElement("p", { className: "fm-kick", style: { margin: "0 0 6px" } }, /* @__PURE__ */ React.createElement("b", null, "01"), " \xB7 what kind"), /* @__PURE__ */ React.createElement("h3", { style: { marginTop: 0 } }, "Domain-aware subagents"), /* @__PURE__ */ React.createElement("p", { style: { margin: 0 } }, rich("Next to a general worker, the harness offers specialists: read-only explorers, browser testers, reviewers, and a design subagent for slides and UI, each with its own model and tools. For now the harness still decides which specialists exist; the core loop decides when and how to use them."))), /* @__PURE__ */ React.createElement("div", { className: "fm-card" }, /* @__PURE__ */ React.createElement("p", { className: "fm-kick", style: { margin: "0 0 6px" } }, /* @__PURE__ */ React.createElement("b", null, "02"), " \xB7 what size"), /* @__PURE__ */ React.createElement("h3", { style: { marginTop: 0 } }, "Subagent tiers and effort"), /* @__PURE__ */ React.createElement("p", { style: { margin: 0 } }, rich("Small, standard, and large, each a step up in cost and capability, plus an effort level within the tier. Both apply to every subagent, and the core loop picks them at each dispatch."))), /* @__PURE__ */ React.createElement("div", { className: "fm-card" }, /* @__PURE__ */ React.createElement("p", { className: "fm-kick", style: { margin: "0 0 6px" } }, /* @__PURE__ */ React.createElement("b", null, "03"), " \xB7 go back"), /* @__PURE__ */ React.createElement("h3", { style: { marginTop: 0 } }, "Reusable subagents"), /* @__PURE__ */ React.createElement("p", { style: { margin: 0 } }, rich("The core loop can return to a subagent it has already briefed instead of starting over. There is no single sidekick kept alive: any number of subagents stay warm across kinds and tiers, and the core loop picks which to wake. A longer cache lifetime on OpenAI\u2019s newer models keeps that cheap."))), /* @__PURE__ */ React.createElement("div", { className: "fm-card" }, /* @__PURE__ */ React.createElement("p", { className: "fm-kick", style: { margin: "0 0 6px" } }, /* @__PURE__ */ React.createElement("b", null, "04"), " \xB7 how hard"), /* @__PURE__ */ React.createElement("h3", { style: { marginTop: 0 } }, "Dynamic effort tuning"), /* @__PURE__ */ React.createElement("p", { style: { margin: 0 } }, rich("Because changing effort mid-turn now keeps the cache on some models, Replit trained an escalation system that checks the trajectory at each step and matches effort to how hard the task is. Unlike a router, it acts mid-turn on work in progress, not once on the request.")))), /* @__PURE__ */ React.createElement(DispatchPicker, null), /* @__PURE__ */ React.createElement(P, null, "One more observation from this section: the code quality of Astra and Fable 5.1 let Replit use its code-review subagent less, with no drop in its eval scores. The team writes that it had not seen this level of engineering quality from any model before.[^3]"), /* @__PURE__ */ React.createElement(Note, { title: "Plain words:" }, "A tier is like choosing between a junior, a mid-level, or a senior contractor. Effort is how long you ask them to think before they act. The core loop chooses both, per job, every time it hands something off.")), /* @__PURE__ */ React.createElement(Chapter, { id: "cache-effort", n: 5, total: NCH, title: "Deep dive: effort, cache and cost", next: nx(5) }, /* @__PURE__ */ React.createElement(P, null, "Two of the four primitives lean on a provider feature: the cache. When a model reads a long conversation, the provider can store that processed work. If the next request starts the same way, the model reads from the cache instead of re-reading everything, and cache reads are billed at a lower rate.[^3]"), /* @__PURE__ */ React.createElement(P, null, "Footnote 3 is the key detail. Effort changes keep the cache on the GPT-6 family, on Fable 5.1, and on these providers\u2019 models released since. Elsewhere, changing effort or switching models rebuilds the cache.[^2][^3] That is why the core loop can move effort mid-turn without paying to rebuild its context each time. By the same footnote, switching models also rebuilds the cache, a cost a per-turn router can run into (this wiki\u2019s reading, not the article\u2019s words)."), /* @__PURE__ */ React.createElement("div", { className: "fm-tblwrap" }, /* @__PURE__ */ React.createElement("table", { className: "fm-tbl" }, /* @__PURE__ */ React.createElement("thead", null, /* @__PURE__ */ React.createElement("tr", null, /* @__PURE__ */ React.createElement("th", { scope: "col" }, "Published API price"), /* @__PURE__ */ React.createElement("th", { scope: "col" }, "Input"), /* @__PURE__ */ React.createElement("th", { scope: "col" }, "Output"), /* @__PURE__ */ React.createElement("th", { scope: "col" }, "Cache reads"))), /* @__PURE__ */ React.createElement("tbody", null, /* @__PURE__ */ React.createElement("tr", null, /* @__PURE__ */ React.createElement("td", null, "GPT-6 Astra [2]"), /* @__PURE__ */ React.createElement("td", null, "$10 / M tokens"), /* @__PURE__ */ React.createElement("td", null, "$50 / M tokens"), /* @__PURE__ */ React.createElement("td", null, "separate rate, not listed on the page")), /* @__PURE__ */ React.createElement("tr", null, /* @__PURE__ */ React.createElement("td", null, "Claude Fable 5.1 [3]"), /* @__PURE__ */ React.createElement("td", null, "$10 / M tokens"), /* @__PURE__ */ React.createElement("td", null, "$50 / M tokens"), /* @__PURE__ */ React.createElement("td", null, "$0.25 / M tokens"))))), /* @__PURE__ */ React.createElement("p", { className: "fm-cap", style: { marginBottom: 18 } }, "Prices as listed on each provider\u2019s page when opened on 26 November 2026. M = million."), /* @__PURE__ */ React.createElement(P, null, "Anthropic says the cache-read cut, 75% cheaper, makes Fable 5.1 cost an estimated 25% less than Fable 5 for typical workloads, and up to about 45% less for highly agentic work, where cache reads make up most of the cost.[^3] Agent harnesses that keep many subagents warm are exactly that kind of work."), /* @__PURE__ */ React.createElement("h3", null, "What effort buys"), /* @__PURE__ */ React.createElement(P, null, "Effort sets how much the model reasons before it acts. The charts in this wiki use five levels, low, med, high, xhigh and max. Anthropic notes Fable 5.1 defaults to High effort in Claude Code and to Medium in Claude Cowork and on Claude.ai, and that at Low or Medium effort it gets results similar to or better than Fable 5\u2019s at a much lower cost.[^3] A customer quote on OpenAI\u2019s Astra page puts it practically:"), /* @__PURE__ */ React.createElement(Q, { cite: "Fabian Hedin, CTO and co-founder, Lovable, quoted on OpenAI\u2019s GPT-6 Astra page [2]" }, "Higher effort buys more iterations on a fresh build, more verification through browser testing, and a lean toward code execution over apply-patch."), /* @__PURE__ */ React.createElement(P, null, "OpenAI\u2019s page also describes a related idea for long sessions: instead of compaction, squeezing old context into one summary, Astra in Codex can keep notes across context windows and search earlier ones.[^2] It is another way of keeping a strong model\u2019s working memory focused, the same goal Replit gets from subagents."), /* @__PURE__ */ React.createElement(Note, { flag: true, title: "Check this:" }, "The article cites OpenAI\u2019s Astra page [2] for \u201Cthe first from OpenAI to support effort changes mid-turn without breaking the cache\u201D. The text of that page as opened on 26 November 2026 mentions separate cache rates but does not state this. The claim may come from documentation the page does not include; this wiki does not fill it in.")), /* @__PURE__ */ React.createElement(Chapter, { id: "delegate", n: 6, total: NCH, title: "Newer models delegate on their own", next: nx(6) }, /* @__PURE__ */ React.createElement(P, null, "Frontier models like Astra and Fable cost more per token, which makes them look uneconomical next to smaller ones. Replit observed something that changes the sums: the big models naturally hand work to cheaper subagents and keep their own tokens for the decisions that need them. Replit Agent never forces the core loop to spawn subagents, so the numbers below are the models\u2019 own choices."), /* @__PURE__ */ React.createElement(DelegationBars, null), /* @__PURE__ */ React.createElement(P, null, "All three models delegate, each in its own way. At medium effort, Fable models rarely hand work to a general worker: they send out read-only explorers and reviewers and keep the implementation for themselves. Astra is the first model Replit has seen routinely delegate to general workers without being told to, 20% of turns against 0.9% and 2.3%. Once it has briefed a worker it tends to go back to it rather than start over, and the article says this return rate has risen with every model generation."), /* @__PURE__ */ React.createElement("h3", null, "One real turn, step by step"), /* @__PURE__ */ React.createElement(P, null, "Figure 2 in the article is a production trace from 17 September 2026. A user asks why adding a service from a vendor\u2019s page never brings them back to the vendor. The core loop sends an explorer to find where it drops, splits the fix and the spec across two workers, checks a suspicious test result, sends a tester through the user journey, and replies."), /* @__PURE__ */ React.createElement(TraceReplay, null), /* @__PURE__ */ React.createElement(P, null, "The counters above are worked out from the trace itself. They match the article\u2019s caption: the core loop dispatched an explorer, two workers and a tester, and of its five worker dispatches, three were returns to a worker it had already briefed."), /* @__PURE__ */ React.createElement("details", { className: "fm-more" }, /* @__PURE__ */ React.createElement("summary", null, "Show the article\u2019s original Figure 2"), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement(Figure, { fig: FIGS.fig2 })))), /* @__PURE__ */ React.createElement(Chapter, { id: "results", n: 7, total: NCH, title: "Results", next: nx(7) }, /* @__PURE__ */ React.createElement(P, null, "Replit evaluated Replit Agent in Max mode, its highest-quality setting with Astra as the core loop, on two software-engineering benchmarks, exactly as it ships to users with no changes to prompting or harness. It compared against two baselines:"), /* @__PURE__ */ React.createElement(UL, { items: [
    "Astra on its own in mini-swe-agent, as published on each leaderboard, at every effort level.",
    "A sidekick architecture: the same configuration with one change, its subagent primitives replaced by a single long-lived worker."
  ] }), /* @__PURE__ */ React.createElement("h3", null, "The two benchmarks"), /* @__PURE__ */ React.createElement("div", { className: "fm-grid2" }, /* @__PURE__ */ React.createElement("div", { className: "fm-card" }, /* @__PURE__ */ React.createElement("h3", { style: { marginTop: 0 } }, "DeepSWE v1.1"), /* @__PURE__ */ React.createElement("p", { style: { margin: 0 } }, rich("Long-horizon changes to active open-source repositories. The leaderboard describes 113 tasks across 91 repositories in 5 languages, written from scratch so no model saw the solution in training, with hand-written checks of behaviour. Solutions need 5.5 times more code than SWE-bench Pro, by its own comparison.[^4]"))), /* @__PURE__ */ React.createElement("div", { className: "fm-card" }, /* @__PURE__ */ React.createElement("h3", { style: { marginTop: 0 } }, "Terminal-Bench 4.0"), /* @__PURE__ */ React.createElement("p", { style: { margin: 0 } }, rich("Multi-step work done entirely from a shell. Artificial Analysis lists 66 tasks across software, machine learning, science, operations, security, hardware and media; a task passes only if every one of its tests passes. Artificial Analysis runs it with mini-swe-agent and reports pass@1, averaged over three repeats per task.[^9] Replit excluded three GPU tasks and ran 63 (the article\u2019s footnote 6).")))), /* @__PURE__ */ React.createElement(ParetoExplorer, null), /* @__PURE__ */ React.createElement(UL, { items: [
    "DeepSWE: Replit Agent scores 72% at $2.11 per task. Astra alone scores 67% at $1.60 on low effort and 74% at $4.43 on xhigh. The sidekick scores 61% at $1.34.",
    "Terminal-Bench 4.0: Replit Agent reaches 49% at $2.53. Astra alone scores 42% at $2.25 on low and 60% at $5.86 on xhigh. The sidekick manages 33% at $1.84.",
    "Replit Agent beats the sidekick by 11 and 16 points. The sidekick is cheaper, and gives up a sixth to a third of the score for it.",
    "Astra alone scores higher only by spending more: its best settings sit 2 and 11 points above Replit Agent at more than twice the cost."
  ] }), /* @__PURE__ */ React.createElement(Note, { title: "Plain words:" }, "Neither baseline wins on both cost and score. That is what Pareto-efficient means here: to beat Replit Agent on score you must pay more, and to pay less you must accept a lower score."), /* @__PURE__ */ React.createElement("details", { className: "fm-more" }, /* @__PURE__ */ React.createElement("summary", null, "Show the article\u2019s original charts"), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement(Figure, { fig: FIGS.deepswe }), /* @__PURE__ */ React.createElement(Figure, { fig: FIGS.tbench })))), /* @__PURE__ */ React.createElement(Chapter, { id: "reading-results", n: 8, total: NCH, title: "Deep dive: reading the numbers", next: nx(8) }, /* @__PURE__ */ React.createElement(P, null, "The article\u2019s results are means of four runs, with whiskers showing 95% intervals (mean \xB1 1.96 standard errors), as on the DeepSWE leaderboard. Astra\u2019s points are the published mini-swe-agent baselines, with intervals where the leaderboard reports them.[^4][^9] A few things are worth knowing when you read the charts."), /* @__PURE__ */ React.createElement(UL, { items: [
    "The headline numbers are rounded. The chart data gives Replit Agent 71.7% on DeepSWE and 49.2% on Terminal-Bench, and the sidekick 60.6% and 32.5%. The 11- and 16-point gaps match the rounded figures (72 \u2212 61 and 49 \u2212 33).",
    "\u201CA sixth to a third\u201D: the sidekick\u2019s score is about 15% lower on DeepSWE (60.6 against 71.7) and about 34% lower on Terminal-Bench (32.5 against 49.2). Worked out by this wiki from the chart data.",
    "\u201CMore than twice the cost\u201D: $4.43 against $2.11 on DeepSWE is 2.1 times; $5.86 against $2.53 on Terminal-Bench is 2.3 times. Worked out by this wiki.",
    "Effort is not a free lunch. On DeepSWE, Astra alone goes from 73% at medium to 73% at max while its cost rises from $3.08 to $7.50 per task.",
    "On Terminal-Bench, Astra\u2019s published medium setting ($4.43) costs more than its high setting ($4.05). That is what the chart data says; the article does not comment on it.",
    "Intervals overlap on DeepSWE: Replit Agent\u2019s 69.4\u201373.9% range overlaps Astra\u2019s medium, high and xhigh ranges. The cost gap is where the clearer difference lies."
  ] }), /* @__PURE__ */ React.createElement("h3", null, "The same model, different harnesses"), /* @__PURE__ */ React.createElement(P, null, "The baselines run Astra in mini-swe-agent, a small standard harness the leaderboards use so every model is run the same way.[^4][^9] OpenAI\u2019s own launch page reports Astra at 74.1% on DeepSWE v1.1 and 57.9% on Terminal-Bench 4.0, noting these are the maximum at any effort and were run in its research environment or API.[^2] These differ slightly from the leaderboard points the article uses (74.0% and 59.6% at xhigh), which is a reminder that the harness matters, the article\u2019s whole point."), /* @__PURE__ */ React.createElement(P, null, "Terminal-Bench itself has moved on: its homepage now leads with version 4.1.[^5] The article\u2019s comparison is on 4.0, via Artificial Analysis.[^9]")), /* @__PURE__ */ React.createElement(Chapter, { id: "bitter-lesson", n: 9, total: NCH, title: "The bitter lesson of harness design", next: nx(9) }, /* @__PURE__ */ React.createElement(P, null, "Replit reads its results as an instance of Rich Sutton\u2019s bitter lesson. Baking human knowledge into an agent helps in the short term, plateaus in the long run, and is eventually overtaken by general methods that scale with computation.[^6]"), /* @__PURE__ */ React.createElement(BitterSketch, null), /* @__PURE__ */ React.createElement("h3", null, "What Sutton actually wrote"), /* @__PURE__ */ React.createElement(P, null, "Sutton\u2019s 2019 essay opens with the claim that the biggest lesson from 70 years of AI research is that general methods that leverage computation are ultimately the most effective, and by a large margin. He walks through four cases.[^6]"), /* @__PURE__ */ React.createElement("div", { className: "fm-grid2" }, /* @__PURE__ */ React.createElement("div", { className: "fm-card" }, /* @__PURE__ */ React.createElement("p", { className: "fm-kick", style: { margin: "0 0 4px" } }, "Chess \xB7 1997"), /* @__PURE__ */ React.createElement("p", { style: { margin: 0 } }, "The methods that beat Kasparov were based on massive, deep search, to the dismay of researchers who had built in human understanding of chess.")), /* @__PURE__ */ React.createElement("div", { className: "fm-card" }, /* @__PURE__ */ React.createElement("p", { className: "fm-kick", style: { margin: "0 0 4px" } }, "Go \xB7 about 20 years later"), /* @__PURE__ */ React.createElement("p", { style: { margin: 0 } }, "Effort to avoid search with human knowledge proved irrelevant once search and self-play learning were applied at scale.")), /* @__PURE__ */ React.createElement("div", { className: "fm-card" }, /* @__PURE__ */ React.createElement("p", { className: "fm-kick", style: { margin: "0 0 4px" } }, "Speech \xB7 1970s onward"), /* @__PURE__ */ React.createElement("p", { style: { margin: 0 } }, "Statistical methods based on hidden Markov models beat methods built on knowledge of words and the vocal tract; deep learning continued the trend.")), /* @__PURE__ */ React.createElement("div", { className: "fm-card" }, /* @__PURE__ */ React.createElement("p", { className: "fm-kick", style: { margin: "0 0 4px" } }, "Vision"), /* @__PURE__ */ React.createElement("p", { style: { margin: 0 } }, "Hand-designed features like edges and SIFT were discarded for neural networks that use only convolution and certain invariances."))), /* @__PURE__ */ React.createElement(Q, { cite: "Rich Sutton, The Bitter Lesson, 2019 [6]" }, "We want AI agents that can discover like we can, not which contain what we have discovered."), /* @__PURE__ */ React.createElement(P, null, "The article\u2019s translation for harnesses: a rigid harness forces the model into one way of working; a composable one lets it choose. The smarter models get, the less the harness should decide for them. Compared with a more prescribed design, Replit says this buys three things:"), /* @__PURE__ */ React.createElement(UL, { items: [
    "It bets on model scaling laws. Delegation that relies on the model\u2019s own taste improves with every release, and early previews of next-generation models continue the trend.",
    "It fits the task. The model spawns nothing for a small task, one explorer for a search, and a team when a build breaks into independent pieces.",
    "It reuses without persisting. A subagent keeps its context in case the model wants it back, and nothing persists unless it does."
  ] })), /* @__PURE__ */ React.createElement(Chapter, { id: "gaps", n: 10, total: NCH, title: "What the article leaves open", next: nx(10) }, /* @__PURE__ */ React.createElement(P, null, "These are questions the article raises but does not answer. They are flagged here rather than filled in."), /* @__PURE__ */ React.createElement(UL, { items: [
    "Which models power the small, standard and large tiers, and which model runs each specialist, is not stated.",
    "Figure 1 labels its three models A, B and C without naming them.",
    "The escalation system for dynamic effort tuning is described as trained, but not how, on what data, or how often it changes effort.",
    "Figure 2 does not say which tier or effort each subagent used, and shows time marks only at 0:00, 1:43 and 4:52.",
    "Table 1 covers one production week per model, at medium effort only; how delegation changes at other effort levels is not shown.",
    "The mid-turn cache claim is credited to OpenAI\u2019s Astra page, whose text does not state it (see chapter 5).",
    "The nickname \u201CClaudish\u201D is the article\u2019s; the cited paper\u2019s abstract does not use it.",
    "The DeepSWE intervals for Replit Agent and Astra overlap, so the score difference at similar cost is less certain than the cost difference."
  ] })), /* @__PURE__ */ React.createElement(Chapter, { id: "sources", n: 11, total: NCH, title: "Sources and credits" }, /* @__PURE__ */ React.createElement(P, null, "The article is the main source. Every reference it cites was opened on 26 November 2026 and is listed with what this wiki took from it."), /* @__PURE__ */ React.createElement("div", { className: "fm-note", style: { marginBottom: 14 } }, /* @__PURE__ */ React.createElement("b", null, "Article:"), " \u201CFree the models: Harness design at the frontier\u201D by Daniel Furman, Jacky Zhao, Vaibhav Kumar, Ed Sioufi and Michele Catasta, Replit Engineering, 29 September 2026. ", /* @__PURE__ */ React.createElement("a", { href: ARTICLE, target: "_blank", rel: "noopener noreferrer" }, ARTICLE), ". The article thanks James Austin, Toby Ho, Preeya Kirani, Zhen Li, Robin Newhouse, Devanshu Sen Pandey, Ibrahim Sheikh, Samuel Spitz, Peter Zhong and the rest of Replit\u2019s AI team. Images and chart data are the article\u2019s."), /* @__PURE__ */ React.createElement(References, null)), /* @__PURE__ */ React.createElement(Glossary, { title: "Glossary", intro: "Every dotted word in this wiki links here. Each entry says where its definition comes from." })), /* @__PURE__ */ React.createElement("footer", { className: "fm-foot" }, /* @__PURE__ */ React.createElement("p", null, "This is a learning wiki of \u201CFree the models: Harness design at the frontier\u201D (Replit Engineering, 29 September 2026). Article quotes are marked; everything else is a plain-words retelling grounded in the article and its references. Diagrams marked as drawn for this wiki are explanations, not new data. Nothing was invented."), /* @__PURE__ */ React.createElement("div", { className: "fm-pair" }, /* @__PURE__ */ React.createElement("a", { className: "fm-btnlink is-acc", href: OTHER_URL, target: "_blank", rel: "noopener noreferrer" }, "Read the lite version \u2192"), /* @__PURE__ */ React.createElement("a", { className: "fm-btnlink", href: ARTICLE, target: "_blank", rel: "noopener noreferrer" }, "Read the original article")))), /* @__PURE__ */ React.createElement(SectionMap, { items: NAV }));
}
function Canvas() {
  return /* @__PURE__ */ React.createElement(GuardC, null, /* @__PURE__ */ React.createElement(App, null));
}
export {
  Canvas as default
};
