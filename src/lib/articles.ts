export interface Article {
  id: string;
  title: string;
  slug: string;
  date: string;
  isoDate: string;
  summary: string;
  content: string;
}

export const articles: Article[] = [
  {
    id: "4",
    title: "What We Updated on Ugame.id: Safer Orders, Multi-Region Catalog, and Freebies",
    slug: "ugame-updates-reliability-catalog-freebies",
    date: "December 17, 2026",
    isoDate: "2026-12-17",
    summary: "A look at our recent updates on Ugame.id, from preventing double orders and bad refunds to launching the Freebies page and multi-region game packages.",
    content: `
<p>Running a live game top-up site like <strong>Ugame.id</strong> means the real work starts after launch. Over the past few months, we shipped more than a dozen updates to make the platform faster, safer for payments, and easier to browse.</p>
<p>Here is a summary of the biggest updates we made to Ugame.id and why each change mattered.</p>

<h3 class="text-white mt-8 mb-2 uppercase tracking-wider">1. Safer Orders, Retries, and Auto-Refunds</h3>
<p>In a top-up system, a timeout during fulfillment can cost real money. If a supplier API is slow and your server blindly retries a <code>POST /order</code>, you can pay for the same order twice.</p>
<p>We hardened our fulfillment flow with three strict checks:</p>
<ul class="list-disc pl-5 mt-2 space-y-2 mb-4">
  <li><strong>Check status before retry:</strong> Before sending a retry, the worker calls <code>queryStatus</code> on the supplier first. It only retries if the order truly failed or does not exist.</li>
  <li><strong>Check status before auto-refund:</strong> Our cron job checks the supplier one last time before refunding a buyer, so we never refund an order that just succeeded.</li>
  <li><strong>Fallback for missing voucher codes:</strong> If a VCGamers webhook says success without a serial number (SN), our server calls the Order Status API right away to grab the voucher code before emailing the buyer.</li>
</ul>
<p>We also fixed Duitku payment inquiries so failed checkouts close right away instead of getting stuck as pending, and improved Telegram alert retries for VPS servers without IPv6.</p>

<h3 class="text-white mt-8 mb-2 uppercase tracking-wider">2. Multi-Region Catalog Tabs</h3>
<p>As we added more suppliers like VCGamers alongside Digiflazz, some games ended up with messy duplicate entries for Global and local packages.</p>
<p>We rebuilt how game cards show packages. Now, regional packages (like Global and Indonesia) live as clean tabs inside the same game card, with shorter package names and no duplicate items.</p>

<h3 class="text-white mt-8 mb-2 uppercase tracking-wider">3. New Freebies Page (/free) and Email Alerts</h3>
<p>To give gamers a reason to come back even when they are not buying top-ups, we launched a new <strong>Freebies page (<code>/free</code>)</strong> that tracks free games and deals, complete with email subscriptions and an updated privacy policy.</p>

<h3 class="text-white mt-8 mb-2 uppercase tracking-wider">4. Frontend Cleanup, Security, and SEO</h3>
<p>Under the hood, we also cleaned up a lot of technical debt so future updates stay fast:</p>
<ul class="list-disc pl-5 mt-2 space-y-2 mb-4">
  <li><strong>Tailwind v4 and Design System refactor:</strong> Upgraded to Tailwind v4, merged messy CSS files, and removed dead code.</li>
  <li><strong>Security fixes:</strong> Completed a full security and reliability audit across the backend.</li>
  <li><strong>SEO and pricing updates:</strong> Fixed canonical tags in <code>&lt;head&gt;</code> for Google Search Console and adjusted key package prices to stay competitive after payment fees.</li>
</ul>

<p class="mt-8 pt-8 border-t border-neutral-900">Building a real product is mostly steady, practical improvements. Each fix here came from real orders, real edge cases, and real user feedback on Ugame.id.</p>
    `
  },
  {
    id: "6",
    title: "Building a Roblox Game Like a Software Engineer",
    slug: "building-roblox-game-like-software-engineer",
    date: "December 16, 2026",
    isoDate: "2026-12-16",
    summary: "What happens when you bring strict types, GitHub CI, and mobile layout discipline into building a 3D Roblox runner game called Breach Run.",
    content: `
<p>Most of my work is in web development and fintech. Recently, I wanted to try something completely different and started building a 3D Roblox runner game called <strong>Breach Run</strong> in Luau.</p>
<p>Even though it is a game, I treated it like a real software project. Bringing normal engineering habits into Roblox Studio saved me from a lot of painful bugs.</p>

<h3 class="text-white mt-8 mb-2 uppercase tracking-wider">1. Strict Types and CI Checks in Luau</h3>
<p>Game scripts get messy fast when you keep adding movement, items, and UI logic. To keep things clean, I enabled strict type checking with Luau's New Type Solver and wired it into GitHub Actions.</p>
<p>Every push runs a type check automatically. Catching a wrong variable type in CI is much faster than finding it ten minutes later while playtesting.</p>

<h3 class="text-white mt-8 mb-2 uppercase tracking-wider">2. Respect Mobile Safe Areas</h3>
<p>Most Roblox players are on phones, not desktops. Early on, our loading screen and HUD buttons either got cut off by the phone notch or left ugly empty gaps on the sides.</p>
<p>Fixing this took a few careful changes:</p>
<ul class="list-disc pl-5 mt-2 space-y-2 mb-4">
  <li>Use <code>ScreenInsets.None</code> on fullscreen elements like the loading screen and runner VFX.</li>
  <li>Align HUD buttons with Roblox's built-in <code>DeviceSafeInsets</code> so they stay easy to tap on any phone.</li>
  <li>Keep icons simple and readable on small screens.</li>
</ul>

<h3 class="text-white mt-8 mb-2 uppercase tracking-wider">3. Focus on Game Feel</h3>
<p>A runner game only feels good if the movement reacts to what the player does. Instead of only changing numbers, I spent time adding small details: procedural slide and jump animations, landing dust, speedlines, and faster sector speeds as the run goes on.</p>

<p class="mt-8 pt-8 border-t border-neutral-900">Good engineering habits work anywhere, even in game development. Version control, strict types, and clean UI rules let you move fast without breaking the game every time you add a new feature.</p>
    `
  },
  {
    id: "5",
    title: "Fixing Docker Build Crashes for an ARM VPS",
    slug: "fixing-docker-builds-arm-vps",
    date: "December 12, 2026",
    isoDate: "2026-12-12",
    summary: "How we fixed QEMU illegal instruction errors when building Next.js Docker images for an ARM VPS by switching to Debian Bookworm and native ARM GitHub runners.",
    content: `
<p>ARM servers are great because they are cheap and fast. However, building Docker images for an ARM VPS from a standard x86 GitHub Actions runner can cause weird crashes.</p>
<p>When setting up CI/CD for <strong>ende.digital</strong>, our Next.js Docker build kept failing with an <code>illegal instruction</code> error under QEMU. Here is how we fixed it and made our deploys much faster.</p>

<h3 class="text-white mt-8 mb-2 uppercase tracking-wider">1. Switch from Alpine to Bookworm Slim</h3>
<p>Many Node.js Dockerfiles start with <code>node:20-alpine</code> because the image is small. The problem is that Alpine uses musl libc, which often causes native Node tools and Next.js compilers to crash when running inside QEMU emulation.</p>
<p>Changing the base image to <code>node:20-bookworm-slim</code> fixed the crash immediately. The image is slightly larger, but it is far more stable for production builds.</p>

<h3 class="text-white mt-8 mb-2 uppercase tracking-wider">2. Use Native ARM Runners in GitHub Actions</h3>
<p>Even when QEMU works, cross-compiling an ARM image on an x86 machine is very slow. GitHub now offers native ARM runners (<code>ubuntu-24.04-arm</code>).</p>
<p>By switching our workflow to <code>ubuntu-24.04-arm</code> and turning on GitHub Actions cache, we removed QEMU completely. Build times dropped sharply, and the builds became predictable.</p>

<h3 class="text-white mt-8 mb-2 uppercase tracking-wider">3. Push to GHCR and Pull on the VPS</h3>
<p>Instead of building Next.js directly on a small VPS (which can run out of RAM), our pipeline does this:</p>
<ul class="list-disc pl-5 mt-2 space-y-2 mb-4">
  <li>Build the ARM64 Docker image on GitHub Actions.</li>
  <li>Push the finished image to GitHub Container Registry (GHCR).</li>
  <li>SSH into the VPS, run <code>docker login</code>, pull the new image, and restart with <code>docker compose</code>.</li>
</ul>

<p class="mt-8 pt-8 border-t border-neutral-900">If you deploy to an ARM VPS, skip QEMU emulation. Use a native ARM runner and a Debian slim base image to save hours of debugging.</p>
    `
  },
  {
    id: "1",
    title: "It Works on My Machine",
    slug: "it-works-on-my-machine",
    date: "September 16, 2026",
    isoDate: "2026-09-16",
    summary: "If you are a web developer, you know the feeling. You’ve just finished building a project, and it runs flawlessly on localhost. But then comes the final boss: Deployment.",
    content: `
<p>If you are a web developer, you know the feeling. You’ve just finished building a project, and it runs flawlessly on <code>localhost</code>. But then comes the final boss: Deployment.</p>
<p>In the past, deploying a website was a developer's nightmare. You had to rent a remote server, wrestle with Linux command lines, configure web servers, and manually set up SSL certificates just to get a secure connection. For beginners, it was a frustrating process that could easily take hours.</p>
<p>Thankfully, the tech landscape has evolved. Today, modern platforms do the heavy lifting for us, and one of the absolute best tools you can use right now is Tencent EdgeOne Makers. If you want a platform that completely eliminates deployment headaches, you’re in the right place. Let me share my personal experience and show you how I brought my latest project to life.</p>

<h3 class="text-white mt-8 mb-2 uppercase tracking-wider">What is Tencent EdgeOne Makers?</h3>
<p>Tencent EdgeOne Makers is a powerful, all-in-one platform designed to help developers build, deploy, and scale applications in record time. It doesn't just host your code; it utilizes a lightning-fast Content Delivery Network (CDN) to ensure your website loads instantly, no matter where your users are.</p>
<p>On top of that, enterprise-grade security is built right in. You get a free, out-of-the-box secure connection (HTTPS) without having to manually buy or renew security certificates.</p>

<blockquote class="border-l-2 border-neutral-700 pl-4 my-4 italic text-neutral-300">
  Bonus: If you join the DevHandal 2026 Batch 2 program and explore this platform, you can get 5 million LLM API tokens for FREE. This is a massive head start if you are planning to integrate AI into your future projects! <a href="https://devhandal2026.codepolitan.com/" target="_blank" rel="noopener noreferrer" class="text-neutral-300 underline underline-offset-4 hover:text-white transition-colors">https://devhandal2026.codepolitan.com/</a>
</blockquote>

<h3 class="text-white mt-8 mb-2 uppercase tracking-wider">My Personal Experience: From Ugame to Acomo</h3>
<p>I am no stranger to the Tencent ecosystem. Previously, I deployed a gaming platform called Ugame using a Tencent Virtual Private Server (VPS). You can check out its blazing-fast performance right now at <a href="https://ugame.id" target="_blank" rel="noopener noreferrer" class="text-neutral-300 underline underline-offset-4 hover:text-white transition-colors">ugame.id</a>.</p>
<p>Because I had such a reliable experience with their VPS, I was eager to try Tencent EdgeOne Makers for my newest project: Acomo.</p>

<figure class="my-6 border border-neutral-800 rounded overflow-hidden">
  <img src="/articles/acomo-preview.png" alt="Acomo financial tracking Progressive Web App" class="w-full object-cover" />
  <figcaption class="p-2 text-center text-xs text-neutral-500 bg-neutral-900/50 border-t border-neutral-800">
    <a href="https://acomo.edgeone.dev/" target="_blank" rel="noopener noreferrer" class="hover:text-white transition-colors">https://acomo.edgeone.dev/</a>
  </figcaption>
</figure>

<p>Acomo is a financial tracking Progressive Web App (PWA) built with Next.js and Supabase. Since it's a PWA, speed and security are non-negotiable. Deploying Acomo on EdgeOne Makers was an absolute breeze. The platform automatically detected my Next.js framework, configured the build commands, and within minutes, my app was live with a secure connection at <a href="https://acomo.edgeone.dev" target="_blank" rel="noopener noreferrer" class="text-neutral-300 underline underline-offset-4 hover:text-white transition-colors">acomo.edgeone.dev</a>. Now, whenever I squash a bug or add a new feature, a simple git push is all it takes to update the live app.</p>

<p class="font-semibold text-white mt-6 mb-2">How to Deploy Your Site in 4 Simple Steps:</p>
<p>You don't need any DevOps experience to do this. Here is how easy it is:</p>
<ul class="list-disc pl-5 mt-2 space-y-2 mb-4">
  <li><strong>Push to GitHub:</strong> Make sure your web app is ready locally, create a GitHub repository, and push your code.</li>
  <li><strong>Create an Account:</strong> Go to the Tencent EdgeOne Makers dashboard and click on &quot;Deploy a new site.&quot;</li>
  <li><strong>Connect to GitHub:</strong> Authorize the platform to read your GitHub repositories (you only do this once).</li>
</ul>

<figure class="my-6 border border-neutral-800 rounded overflow-hidden">
  <img src="/articles/tencent-edgeone.png" alt="Tencent EdgeOne dashboard" class="w-full object-cover" />
  <figcaption class="p-2 text-center text-xs text-neutral-500 bg-neutral-900/50 border-t border-neutral-800">
    <a href="https://www.tencentcloud.com/products/teo" target="_blank" rel="noopener noreferrer" class="hover:text-white transition-colors">https://www.tencentcloud.com/products/teo</a>
  </figcaption>
</figure>

<ul class="list-disc pl-5 mt-2 space-y-2 mb-4">
  <li><strong>Deploy:</strong> Select your repository from the list. The platform will auto-detect your framework (like Next.js, React, or Vue). Click deploy, sit back, and get your live public URL in minutes!</li>
</ul>

<h3 class="text-white mt-8 mb-2 uppercase tracking-wider">Conclusion</h3>
<p>Whether you need a robust VPS for complex systems like <a href="https://ugame.id" target="_blank" rel="noopener noreferrer" class="text-neutral-300 underline underline-offset-4 hover:text-white transition-colors">ugame.id</a>, or a rapid, automated deployment platform for modern web apps like <a href="https://acomo.edgeone.dev" target="_blank" rel="noopener noreferrer" class="text-neutral-300 underline underline-offset-4 hover:text-white transition-colors">acomo.edgeone.dev</a>, Tencent has the right tools for you. It saves time, eliminates server headaches, and lets you focus on what you do best: coding.</p>

<p class="mt-8 pt-8 border-t border-neutral-900">Don't forget to try it out yourself and join the DevHandal 2026 Batch 2 program!</p>
    `
  },
  {
    id: "2",
    title: "Vibe Coding: Building Ugame.id with Antigravity",
    slug: "vibe-coding-antigravity",
    date: "August 28, 2026",
    isoDate: "2026-08-28",
    summary: "How I built an entire automated digital goods platform end-to-end using Antigravity and Gemini 3.1 Pro, and my top tips for AI-assisted development.",
    content: `
<p>Building a full-scale product used to take months of planning and coding. Recently, I built <strong>Ugame Indonesia</strong> (a fully automated game top-up platform) entirely using <strong>Antigravity</strong>, powered by the <strong>Gemini 3.1 Pro</strong> model. The speed was incredible.</p>
<p>However, "Vibe Coding" is not just blindly typing prompts. If you just ask an AI to write code, it will hallucinate, create biased logic, and forget previous instructions. To build a complex system safely, you need a strict methodology. Here is the exact framework I used to prevent AI hallucinations.</p>

<h3 class="text-white mt-8 mb-2 uppercase tracking-wider">1. The Source of Truth: Markdown PRDs</h3>
<p>AI models do not know your business logic automatically. The first step in proper vibe coding is writing a Product Requirements Document (PRD). You must write this in plain Markdown (<code>.md</code>). Markdown is the perfect format because LLMs parse it natively.</p>
<p>In these files, I defined everything: how the Duitku payment gateway works, what happens when Digiflazz fails, and how discount vouchers are calculated. This document becomes the single source of truth that the AI must follow.</p>

<h3 class="text-white mt-8 mb-2 uppercase tracking-wider">2. Using Graphify to Prevent Memory Loss</h3>
<p>The biggest cause of AI hallucination is context loss. As your project gets bigger, the AI forgets how different files interact. To fix this, I integrated <strong>Graphify</strong> into my workflow.</p>
<p>Graphify converts your entire codebase and your Markdown PRDs into a queryable knowledge graph. Instead of passing random text files to Antigravity, Graphify maps out the relationships between all your components. It helps the AI understand the project structure and discover "God Nodes" (highly connected parts of the app). Because of Graphify, the AI maintains deep, persistent context. It knows exactly how a database change will affect your frontend dashboard without you having to explain it repeatedly.</p>

<h3 class="text-white mt-8 mb-2 uppercase tracking-wider">3. Strict Context Injection</h3>
<p>Even with good context, open-ended prompts cause bias. If you ask the AI to "build a webhook", it might invent a new schema. You must practice Context Injection.</p>
<p>Before prompting Antigravity, I forced it to read the Graphify data and the PRDs first. Then, I wrote constrained prompts like: <em>"Using the Digiflazz logic defined in the PRD, create a webhook handler. Do not invent new database fields. Always validate the Duitku signature strictly."</em></p>
<p>By heavily constraining the AI, you stop it from guessing. It is forced to use the exact architecture you defined.</p>

<h3 class="text-white mt-8 mb-2 uppercase tracking-wider">4. Modular Execution</h3>
<p>Once you have Markdown rules and Graphify context in place, you can finally build. Because Antigravity fully understood the boundaries, I could safely instruct it to build complex features:</p>
<ul class="list-disc pl-5 mt-2 space-y-2 mb-4">
  <li><strong>Dynamic Dashboard:</strong> It built secure interfaces to hot-swap payment gateways instantly.</li>
  <li><strong>Automated Cron-Jobs:</strong> It wrote scripts to sync provider prices safely, complete with Cloudflare cache-invalidation rules.</li>
  <li><strong>Vouchers & Emails:</strong> It generated accurate discount calculations and formatted email templates without breaking the existing data flow.</li>
</ul>

<p class="mt-8 pt-8 border-t border-neutral-900">Proper vibe coding is a system of control. It is about shifting your role from a typist to a system architect. By combining Markdown PRDs, Graphify for context mapping, and Antigravity for safe execution, you completely remove AI hallucination and build production-ready software much faster.</p>
    `
  },
  {
    id: "3",
    title: "9Router: One Endpoint, 60+ AI Providers, Zero Downtime",
    slug: "9router-guide",
    date: "August 28, 2026",
    isoDate: "2026-08-28",
    summary: "A complete guide to 9Router. This free AI router connects Claude Code, Codex, and Gemini CLI to 60+ providers with smart automatic fallback. It includes installation, setup, and pro tips.",
    content: `
<p>If you use multiple AI coding tools like <strong>Claude Code</strong>, <strong>OpenAI Codex</strong>, or <strong>Cursor</strong>, you have probably hit the same wall. Your Claude subscription runs out mid-task. You switch to Codex. That runs out too. You spend more time managing API keys than actually building.</p>
<p><strong>9Router</strong> solves this entirely. It is a free, open-source smart gateway that sits between your tools and 60+ AI providers. It automatically switches between them when a quota runs out. This happens with zero interruption to your workflow.</p>

<h3 class="text-white mt-8 mb-2 uppercase tracking-wider">What is 9Router?</h3>
<p>9Router is a local proxy server you install once on your machine. It exposes a single OpenAI-compatible endpoint at <code>localhost:20128</code>. Every AI tool you use points to this one address. This includes Claude Code, Codex CLI, Cursor, Cline, and Continue.</p>
<p>Behind the scenes, 9Router routes your requests through a smart <strong>3-tier fallback system</strong>:</p>
<ul class="list-disc pl-5 mt-2 space-y-2 mb-4">
  <li><strong>Tier 1 (Subscription):</strong> Your premium subscriptions go first. Examples are Claude Code, Codex, GitHub Copilot, Gemini CLI, and Cursor IDE.</li>
  <li><strong>Tier 2 (Cheap API):</strong> If Tier 1 is exhausted, it falls back to affordable pay-per-use providers. Examples are GLM Coding at $0.60, MiniMax at $0.20, and Kimi at $9/month.</li>
  <li><strong>Tier 3 (FREE):</strong> When Tier 2 is also out, it falls back to completely free providers. These include iFlow, Qwen, Kiro AI, OpenCode Free, OpenRouter free tier, NVIDIA NIM, Gemini free, and Cloudflare AI.</li>
</ul>
<p>The result is you never stop coding. The switch happens automatically in milliseconds. You do not need to intervene manually.</p>

<h3 class="text-white mt-8 mb-2 uppercase tracking-wider">1. Installation</h3>
<p>9Router requires Node.js. If you already have it, the install is a single command:</p>
<pre class="bg-neutral-900 border border-neutral-800 rounded p-4 text-xs font-mono text-neutral-300 mt-2 mb-4 overflow-x-auto">npm install -g 9router</pre>
<p>After installation, run the router with this command:</p>
<pre class="bg-neutral-900 border border-neutral-800 rounded p-4 text-xs font-mono text-neutral-300 mt-2 mb-4 overflow-x-auto">9router</pre>
<p>Your browser will open a local dashboard automatically at <code>localhost:20128</code>. This is where you connect your AI providers. Depending on the provider, you authenticate via OAuth (for subscriptions like Claude Code or Copilot) or by pasting an API key.</p>

<h3 class="text-white mt-8 mb-2 uppercase tracking-wider">2. Connecting Your Tools</h3>
<p>Once 9Router is running, you need to point each of your AI tools to <code>http://localhost:20128</code>. Here is how to do it for the most common tools:</p>
<p><strong>Claude Code CLI:</strong> Set the <code>ANTHROPIC_BASE_URL</code> environment variable.</p>
<pre class="bg-neutral-900 border border-neutral-800 rounded p-4 text-xs font-mono text-neutral-300 mt-2 mb-4 overflow-x-auto">ANTHROPIC_BASE_URL=http://localhost:20128 claude</pre>
<p><strong>OpenAI Codex CLI:</strong> Set the base URL in your Codex config or environment.</p>
<pre class="bg-neutral-900 border border-neutral-800 rounded p-4 text-xs font-mono text-neutral-300 mt-2 mb-4 overflow-x-auto">OPENAI_BASE_URL=http://localhost:20128 codex</pre>
<p><strong>Cursor IDE:</strong> Go to Settings, then Models, and add a custom model with base URL <code>http://localhost:20128</code>.</p>
<p><strong>Cline, Continue, Roo, or Kilo Code:</strong> In the extension settings, change the OpenAI base URL to <code>http://localhost:20128</code>. Each of these VS Code extensions has a dedicated field for custom base URLs.</p>
<p>The 9Router dashboard includes step-by-step setup guides for all supported tools. You do not need to memorize any of this.</p>

<h3 class="text-white mt-8 mb-2 uppercase tracking-wider">3. Using the Dashboard</h3>
<p>The dashboard is where all the power lives. It gives you several features:</p>
<ul class="list-disc pl-5 mt-2 space-y-2 mb-4">
  <li><strong>Live quota tracking:</strong> See how many tokens remain per provider. It includes a reset countdown timer and cost estimation.</li>
  <li><strong>Smart Combos:</strong> Chain multiple providers into one virtual provider. It uses sticky round-robin and automatic fallback between them.</li>
  <li><strong>Multi-account support:</strong> Add multiple accounts for the same provider. 9Router will load-balance between them to effectively multiply your monthly quota.</li>
  <li><strong>Format Translator:</strong> Convert between OpenAI, Anthropic, and Gemini API formats on the fly. Any tool will work with any provider regardless of their native format.</li>
  <li><strong>Cloud Sync and Tunnel:</strong> Sync your router config to Cloudflare's edge network. This makes your 9Router accessible from anywhere across 300+ global locations.</li>
</ul>

<h3 class="text-white mt-8 mb-2 uppercase tracking-wider">4. Built-in Token Savings</h3>
<p>9Router ships with two features that quietly save you tokens on every request. This happens without changing the quality of the AI output:</p>
<p><strong>RTK Token Saver (Input, save 20 to 40%):</strong> It automatically compresses tool result content like git diffs, grep output, file trees, and directory listings before they reach the AI model. The compression is lossless. The AI sees all the same information in a more compact form. This is enabled by default and requires no configuration.</p>
<p><strong>Caveman Mode (Output, save 65%):</strong> It injects a terse-style system prompt that tells the AI to reply in a compact and telegraphic style. The technical accuracy is the same, but the response is stripped of unnecessary verbosity. There are five intensity levels you can tune from the dashboard.</p>
<p>Combined with free-tier providers, these two features mean you can route most of your AI coding workflow for exactly $0 per month.</p>

<h3 class="text-white mt-8 mb-2 uppercase tracking-wider">Tips &amp; Tricks</h3>
<ul class="list-disc pl-5 mt-2 space-y-2 mb-4">
  <li><strong>Build a free fallback chain first.</strong> Before adding paid providers, connect all the free ones like iFlow, Qwen, Kiro AI, OpenCode Free, and Cloudflare AI. This gives you a solid floor that costs nothing.</li>
  <li><strong>Use Combos for long coding sessions.</strong> Create a Combo that chains all your providers in priority order. 9Router burns through each tier automatically as you code, so there is no manual switching.</li>
  <li><strong>Leave RTK on, tune Caveman per-task.</strong> RTK compression is always safe to leave enabled. For Caveman Mode, use a lower intensity for exploratory conversations and a higher intensity for quick code edits.</li>
  <li><strong>Add multiple accounts for Claude.</strong> If you have both a personal and a work Claude subscription, add both under Multi-Account. 9Router round-robins between them to double your available monthly quota.</li>
  <li><strong>Keep the router running in the background.</strong> Run 9Router as a background process or add it to your system startup. All your tools will always find <code>localhost:20128</code> without you needing to start it manually each session.</li>
</ul>

<p class="mt-8 pt-8 border-t border-neutral-900">9Router is one of those tools that changes how you think about AI tool costs. Instead of worrying about which subscription to use or rationing your Claude quota for important tasks, you just code. The router handles everything. For a tool that is completely free and open-source, the value it delivers is remarkable. You can find it at <a href="https://9router.com" target="_blank" rel="noopener noreferrer" class="text-neutral-300 underline underline-offset-4 hover:text-white transition-colors">9router.com</a>.</p>
    `
  }
];

