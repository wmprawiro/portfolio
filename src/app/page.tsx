import { SidebarBio } from "@/components/sidebar-bio";
import { ProjectCard } from "@/components/project-card";
import { SiteNavbar } from "@/components/site-navbar";
import { projects } from "@/lib/projects";
import { articles } from "@/lib/articles";
import { TYPOGRAPHY } from "@/lib/design-system";
import Link from "next/link";
import { SquareArrowOutUpRight } from "lucide-react";
import { ScrambleText } from "@/components/ui/scramble-text";

export default function Home() {
  return (
    <div>
      <SiteNavbar />
      <main id="main-content" className="max-w-[1152px] mx-auto pt-[53px]">
        <div className="flex flex-col lg:flex-row h-[calc(100vh-53px)]">
          <SidebarBio />
          <div className="flex-1 w-full lg:border-r border-neutral-800 lg:overflow-y-auto lg:h-full">
            <section className="p-6 lg:p-10" aria-labelledby="recent-heading">
              <h2
                id="recent-heading"
                className={`${TYPOGRAPHY.subheading} uppercase tracking-wider text-white mb-6`}
              >
                <ScrambleText text="Latest Projects" />
              </h2>
              <div className="flex flex-col gap-2">
                {projects.map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </div>
            </section>

            <section className="p-6 lg:p-10 border-t border-neutral-900" aria-labelledby="articles-heading">
              <h2
                id="articles-heading"
                className={`${TYPOGRAPHY.subheading} uppercase tracking-wider text-white mb-6`}
              >
                <ScrambleText text="Articles" />
              </h2>
              <div className="flex flex-col gap-2">
                {articles.map((article) => (
                  <div key={article.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 pl-0 pr-0 group hover:bg-neutral-900/30 transition-colors">
                    <div className="flex flex-col gap-1">
                      <h3 className={`${TYPOGRAPHY.monoSmall} text-white uppercase tracking-wider group-hover:text-neutral-300 transition-colors`}>
                        <ScrambleText text={article.title} />
                      </h3>
                      <time
                        dateTime={article.isoDate}
                        className={`${TYPOGRAPHY.monoSmall} text-neutral-500`}
                      >
                        <ScrambleText text={article.date} />
                      </time>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-6 mt-2 sm:mt-0">
                      <Link
                        href={`/article/${article.slug}`}
                        aria-label={`Read article: ${article.title}`}
                        className={`flex items-center gap-2 ${TYPOGRAPHY.monoSmallMuted} hover:text-white transition-colors`}
                      >
                        <ScrambleText text="READ MORE" />
                        <SquareArrowOutUpRight className="w-3 h-3" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="p-6 lg:p-10 border-t border-neutral-900" aria-labelledby="experience-heading">
              <h2
                id="experience-heading"
                className={`${TYPOGRAPHY.subheading} uppercase tracking-wider text-white mb-6`}
              >
                <ScrambleText text="Experience" />
              </h2>
              <div className="space-y-10">
                <div className="space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                    <h3 className={`${TYPOGRAPHY.monoSmall} text-white uppercase tracking-wider`}>
                      <ScrambleText text="Ugame Indonesia" />
                    </h3>
                    <span className={`${TYPOGRAPHY.monoSmall} text-neutral-500 uppercase tracking-wider shrink-0`}>
                      Indonesia
                    </span>
                  </div>

                  <div className="border-l border-neutral-800 pl-5 space-y-2">
                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-1">
                      <div>
                        <h4 className={`${TYPOGRAPHY.monoSmall} text-white uppercase tracking-wider`}>
                          <ScrambleText text="Founder" />
                        </h4>
                        <p className={`text-neutral-500 ${TYPOGRAPHY.monoSmallMuted} mt-0.5`}>
                          Self-employed · Remote
                        </p>
                      </div>
                      <time
                        dateTime="2026-03"
                        className={`${TYPOGRAPHY.monoSmall} text-neutral-500 uppercase tracking-wider shrink-0`}
                      >
                        Mar 2026 - Present
                      </time>
                    </div>
                    <ul className={`list-disc pl-4 space-y-1.5 text-neutral-400 ${TYPOGRAPHY.body}`}>
                      <li>Built and launched ugame.id, an automated game top-up and digital voucher platform for gamers in Indonesia.</li>
                      <li>Integrated Duitku payment gateway with Digiflazz and VCGamers supplier APIs, including safe retry checks and auto-refunds.</li>
                      <li>Managed product design, multi-region catalog updates, Freebies page, pricing, SEO, and VPS operations.</li>
                    </ul>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                    <h3 className={`${TYPOGRAPHY.monoSmall} text-white uppercase tracking-wider`}>
                      <ScrambleText text="PT Finnet Indonesia (Finpay)" />
                    </h3>
                    <span className={`${TYPOGRAPHY.monoSmall} text-neutral-500 uppercase tracking-wider shrink-0`}>
                      South Jakarta, Indonesia
                    </span>
                  </div>

                  <div className="border-l border-neutral-800 pl-5 space-y-8">
                    <div className="space-y-2">
                      <div className="flex flex-col md:flex-row md:items-start justify-between gap-1">
                        <div>
                          <h4 className={`${TYPOGRAPHY.monoSmall} text-white uppercase tracking-wider`}>
                            <ScrambleText text="IT Technical and Operations" />
                          </h4>
                          <p className={`text-neutral-500 ${TYPOGRAPHY.monoSmallMuted} mt-0.5`}>
                            Contract · On-site
                          </p>
                        </div>
                        <time
                          dateTime="2025-11"
                          className={`${TYPOGRAPHY.monoSmall} text-neutral-500 uppercase tracking-wider shrink-0`}
                        >
                          Nov 2025 - Present
                        </time>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex flex-col md:flex-row md:items-start justify-between gap-1">
                        <div>
                          <h4 className={`${TYPOGRAPHY.monoSmall} text-white uppercase tracking-wider`}>
                            <ScrambleText text="UI/UX Designer" />
                          </h4>
                          <p className={`text-neutral-500 ${TYPOGRAPHY.monoSmallMuted} mt-0.5`}>
                            Freelance · On-site
                          </p>
                        </div>
                        <time
                          dateTime="2025-04/2025-10"
                          className={`${TYPOGRAPHY.monoSmall} text-neutral-500 uppercase tracking-wider shrink-0`}
                        >
                          Apr 2025 - Oct 2025
                        </time>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex flex-col md:flex-row md:items-start justify-between gap-1">
                        <div>
                          <h4 className={`${TYPOGRAPHY.monoSmall} text-white uppercase tracking-wider`}>
                            <ScrambleText text="Customer Solutions" />
                          </h4>
                          <p className={`text-neutral-500 ${TYPOGRAPHY.monoSmallMuted} mt-0.5`}>
                            Freelance · On-site
                          </p>
                        </div>
                        <time
                          dateTime="2024-10/2025-03"
                          className={`${TYPOGRAPHY.monoSmall} text-neutral-500 uppercase tracking-wider shrink-0`}
                        >
                          Oct 2024 - Mar 2025
                        </time>
                      </div>
                      <ul className={`list-disc pl-4 space-y-1.5 text-neutral-400 ${TYPOGRAPHY.body}`}>
                        <li>Wrote Business Requirement Documents (BRD) and Process Requirement Documents (PRD) to support system and service integrations.</li>
                        <li>Managed key integrations including Virtual Account (VA), billers, BI-Fast, Payment Gateway, and Cardless Withdrawal for Finpay Money via ATM Link.</li>
                        <li>Worked with internal and external stakeholders to turn business needs into clear technical requirements.</li>
                      </ul>
                    </div>

                    <div className="space-y-2">
                      <div className="flex flex-col md:flex-row md:items-start justify-between gap-1">
                        <div>
                          <h4 className={`${TYPOGRAPHY.monoSmall} text-white uppercase tracking-wider`}>
                            <ScrambleText text="UI/UX Designer" />
                          </h4>
                          <p className={`text-neutral-500 ${TYPOGRAPHY.monoSmallMuted} mt-0.5`}>
                            Freelance · Remote
                          </p>
                        </div>
                        <time
                          dateTime="2024-01/2024-09"
                          className={`${TYPOGRAPHY.monoSmall} text-neutral-500 uppercase tracking-wider shrink-0`}
                        >
                          Jan 2024 - Sep 2024
                        </time>
                      </div>
                      <ul className={`list-disc pl-4 space-y-1.5 text-neutral-400 ${TYPOGRAPHY.body}`}>
                        <li>Designed UI/UX for three Finnet digital products: Finpay Kirim Uang, Finpay Mobile (co-branding with Citilink and MRT Jakarta), and Finpay Merchant.</li>
                        <li>Worked closely with project managers and developers to keep designs and implementation aligned.</li>
                        <li>Built and maintained design systems and documentation for the product team.</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
