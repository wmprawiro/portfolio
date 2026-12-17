export interface Project {
  id: string;
  title: string;
  slug: string;
  tags: ("coding" | "design")[];
  image: string;
  link: string;
  description: string;
  problem?: string;
  impact?: string;
  techStack?: string[];
  integrations?: string[];
  goals?: string[];
  liveUrl?: string;
}

export const projects: Project[] = [
  {
    id: "5",
    title: "Breach Run",
    slug: "breach-run",
    tags: ["coding", "design"],
    image: "/default.jpg",
    link: "/detail/breach-run",
    description:
      "A 3D runner game built for Roblox using Luau. Players sprint through a lab corridor, dodge hazards, and use gear or sabotage items across fast-paced sectors.\n\nI built the game with software engineering habits: strict Luau typing checked in CI, procedural character animations (slide, jump, lean, stumble), custom runner VFX, and a full mobile HUD that respects phone screen safe areas.",
    problem:
      "Many Roblox games break on mobile screens due to bad HUD margins, and messy scripts make updates hard once the game grows.",
    impact:
      "Built a structured Luau codebase with strict type checks in CI, custom 3D lab textures, 17 custom HUD icons, and a responsive layout that fits cleanly on mobile screens.",
    techStack: ["Luau", "Roblox Studio", "GitHub Actions (CI)"],
    goals: [
      "Create smooth runner gameplay with procedural animations and visual effects.",
      "Keep the codebase clean using strict Luau types and automated CI checks.",
      "Make the UI and HUD fit properly on all mobile screen sizes.",
    ],
    liveUrl: "https://www.roblox.com/share?code=a0a4ba6aa2cd8e42b77f2856b5398a71&type=ExperienceDetails&stamp=1797481280086",
  },
  {
    id: "6",
    title: "Cek CASN",
    slug: "cek-casn",
    tags: ["coding", "design"],
    image: "/default.jpg",
    link: "/detail/cek-casn",
    description:
      "A web app to search and explore CASN Nasional 2026 job openings in Indonesia. Built with Next.js and TypeScript so applicants can filter positions quickly without dealing with slow government portals.\n\nThe interface focuses on simple filtering by region, clear filter labels, and small info popovers to explain confusing terms.",
    problem:
      "Finding CASN job openings is often frustrating because public portals are slow, hard to filter by region, and full of technical terms that confuse new applicants.",
    impact:
      "Made an open-source, easy-to-use explorer where users can filter CASN 2026 openings by region and understand requirements faster.",
    techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    goals: [
      "Make CASN 2026 opening data easy to search and filter by region.",
      "Keep the UI simple with clear labels and helpful info popovers.",
    ],
    liveUrl: "https://ende.digital/cek-casn",
  },
  {
    id: "7",
    title: "Ende Digital",
    slug: "ende-digital",
    tags: ["coding", "design"],
    image: "/default.jpg",
    link: "/detail/ende-digital",
    description:
      "A B2B software house website for Ende Digital, built from Figma designs using Next.js and Tailwind CSS. The site uses a clean layout with 3D glass visuals and canvas animations.\n\nFor deployment, the app runs inside Docker and builds automatically with GitHub Actions on a native ARM runner. Every push to the main branch sends a new image to GitHub Container Registry (GHCR) and updates the VPS automatically.",
    problem:
      "The company needed a modern website for B2B clients. On the infrastructure side, old Docker builds using QEMU were slow and often crashed before deployment.",
    impact:
      "Shipped a clean B2B company website with a fast, automatic CI/CD pipeline. Switching to native ARM builds fixed the crashes and made VPS updates take only a few minutes.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Docker", "GitHub Actions"],
    integrations: [
      "GitHub Container Registry (GHCR)",
      "GitHub Actions (ubuntu-24.04-arm Runner)",
    ],
    goals: [
      "Turn Figma designs into a responsive B2B website.",
      "Build a stable Docker CI/CD pipeline that deploys straight to a VPS.",
    ],
    liveUrl: "https://ende.digital",
  },
  {
    id: "1",
    title: "Acomo",
    slug: "acomo",
    tags: ["coding", "design"],
    image: "/acomo.png",
    link: "/detail/acomo",
    description:
      "A modern financial tracking Progressive Web App (PWA) built to deliver seamless expense tracking, income management, and visual financial analytics.\n\nEngineered with Next.js and Supabase, the application emphasizes fast responsiveness, secure data persistence, and high mobile usability. Deployed on Tencent EdgeOne Makers, it leverages Edge CDN distribution and automatic SSL, ensuring instantaneous load times and smooth continuous deployment with every git push.",
    problem:
      "Managing personal finances often involves clunky interfaces, slow loading times, and lack of cross-device convenience. Traditional financial apps can feel overwhelming and complicated, leading to poor habit retention.",
    impact:
      "Delivered a lightweight, secure financial tracking PWA with real-time analytics and instant page loads, deployed with zero DevOps friction on Tencent EdgeOne Makers with global edge acceleration.",
    techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase", "Recharts", "Phosphor Icons"],
    integrations: [
      "Supabase (Auth & Database)",
      "Tencent EdgeOne Makers (Edge CDN & Serverless Hosting)",
    ],
    goals: [
      "Build a secure, lightning-fast financial tracking Progressive Web App (PWA).",
      "Provide intuitive financial data visualization through interactive analytics.",
      "Achieve zero-friction continuous deployment and sub-second page loads using Tencent EdgeOne Makers."
    ],
    liveUrl: "https://acomo.edgeone.dev"
  },
  {
    id: "2",
    title: "Ugame Indonesia",
    slug: "ugame-indonesia",
    tags: ["coding", "design"],
    image: "/default.jpg",
    link: "/detail/ugame-indonesia",
    description:
      "An automated game top-up and digital voucher service platform engineered for seamless, low-latency transactions. Built to serve gamers across Indonesia, the system is designed to process real-time purchases with a high degree of reliability and uptime.\n\nThe core architecture emphasizes clean, scalable code and robust system integration. By separating the application logic from the server configuration, the platform efficiently handles concurrent transaction requests while maintaining a highly responsive user interface.\n\nEvery component, from the frontend client to the reverse proxy, is optimized to deliver a fast, secure, and automated checkout experience without bottlenecks.",
    problem:
      "Gamers in Indonesia often faced slow, manual, or unreliable top-up processes, leading to high transaction abandonment rates. The system needed a robust architecture to handle concurrent transactions without manual bottlenecks.",
    impact:
      "Delivered a highly reliable digital goods ecosystem with zero manual intervention, resulting in significantly faster checkout times and the capability to securely process high-volume, concurrent micro-transactions at scale.",
    techStack: ["Next.js / React", "TypeScript", "Tailwind CSS", "PostgreSQL", "Docker", "Nginx (Reverse Proxy)", "Cloudflare"],
    integrations: [
      "Digiflazz API (Digital Product Fulfillment)",
      "VCGamers API (Multi-Region Digital Goods)",
      "Duitku API (Automated Payment Gateway)",
    ],
    goals: [
      "The primary objective was to engineer a fully automated digital goods ecosystem that operates with zero manual intervention. By isolating the infrastructure configuration and leveraging reliable third-party APIs, the platform achieves high-speed, secure transaction processing at scale.",
      "Minimize manual errors in order processing.",
      "Expand payment options and support dynamic discounting."
    ],
    liveUrl: "https://ugame.id",
  },
  {
    id: "3",
    title: "ASTRAPAY CHATPAY (Top 10 AstraPay Hackathon 2026)",
    slug: "astrapay-chatpay",
    tags: ["coding", "design"],
    image: "/default.jpg",
    link: "/detail/astrapay-chatpay",
    description:
      "A conversational commerce solution engineered to bridge the gap between social selling and seamless checkout. This platform empowers merchants to integrate their WhatsApp business operations directly with AstraPay's payment ecosystem, enabling the generation of instant, secure payment links within customer chat threads.\n\nRecognized as a Top 10 Finalist at the AstraPay Hackathon 2026, the project showcases an innovative approach to micro-transactions. The implementation focuses on building a highly interactive React prototype that demonstrates real-time payment link generation, smooth user flows, and reliable transaction handling.\n\nThe architecture emphasizes connecting messaging interfaces with financial gateways, ensuring that merchants can create invoices and receive payments without forcing customers to leave their preferred chat application.",
    problem:
      "Social media merchants and their buyers suffered from significant payment friction. Customers were forced to leave their preferred chat application (WhatsApp) to complete purchases, which reduced conversion rates and posed security concerns.",
    impact:
      "Achieved a Top 10 Finalist position at the AstraPay Hackathon 2026. The solution successfully minimized payment friction by keeping the entire checkout flow conversational, empowering merchants to securely generate instant invoices directly in chat.",
    techStack: ["Vite", "Tailwind CSS"],
    integrations: [
      "AstraPay API (Payment Link Generation)",
      "WhatsApp Business API",
    ],
    goals: [
      "The primary objective was to accelerate the checkout process for social media merchants. By integrating AstraPay directly into the WhatsApp environment, the solution minimizes payment friction, enhances transaction security, and provides a streamlined conversational checkout experience for both sellers and buyers."
    ],
    liveUrl: "https://github.com/wmprawiro/astrapay-hackathon-2026/tree/main/frontend",
  },
  {
    id: "4",
    title: "Fee Management System",
    slug: "fee-management-system",
    tags: ["design"],
    image: "/default.jpg",
    link: "/detail/fee-management-system",
    description: "An internal enterprise dashboard designed for PT Finnet Indonesia to configure and manage complex B2B transaction fees.",
    problem: "Previously, any changes to partner fee structures required the Finnet team to directly manipulate the database. This lack of a dedicated interface was highly risky, prone to manual data-entry errors, and made the database vulnerable. Additionally, there was a constant friction in aligning business stakeholder expectations with the engineering team's output.",
    impact: "Provided a sterile, user-friendly interface that completely eliminated the need for business teams to access the database directly. Significantly improved cross-functional communication by assisting the PM in translating stakeholder requirements into clear, testable UI/UX flows.",
    techStack: ["Figma", "UI/UX Design", "Wireframing"],
    goals: [
      "Design an intuitive interface for configuring transaction fees to keep the database sterile and secure.",
      "Bridge the communication gap between Product Managers, stakeholders, and the engineering team."
    ]
  }
];

