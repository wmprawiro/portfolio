"use client";

import { SidebarBio } from "@/components/sidebar-bio";
import { ProjectCard } from "@/components/project-card";
import { SiteNavbar } from "@/components/site-navbar";
import { projects } from "@/lib/projects";
import { articles } from "@/lib/articles";
import { TYPOGRAPHY } from "@/lib/design-system";
import Link from "next/link";
import { SquareArrowOutUpRight } from "lucide-react";
import { ScrambleText } from "@/components/ui/scramble-text";
import { useLanguage, RubyText } from "@/components/language-provider";
import { EXPERIENCE_ITEMS, JA_ARTICLES, JA_UI } from "@/lib/i18n-ja";

export default function Home() {
  const { lang } = useLanguage();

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
                {lang === "ja" ? (
                  <RubyText html={JA_UI.latestProjects} />
                ) : (
                  <ScrambleText text="Latest Projects" />
                )}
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
                {lang === "ja" ? (
                  <RubyText html={JA_UI.articles} />
                ) : (
                  <ScrambleText text="Articles" />
                )}
              </h2>
              <div className="flex flex-col gap-2">
                {articles.map((article) => {
                  const jaArticle = JA_ARTICLES[article.slug];
                  return (
                    <div key={article.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 pl-0 pr-0 group hover:bg-neutral-900/30 transition-colors">
                      <div className="flex flex-col gap-1">
                        <h3 className={`${TYPOGRAPHY.monoSmall} text-white uppercase tracking-wider group-hover:text-neutral-300 transition-colors`}>
                          {lang === "ja" && jaArticle ? (
                            <RubyText html={jaArticle.title} />
                          ) : (
                            <ScrambleText text={article.title} />
                          )}
                        </h3>
                        <time
                          dateTime={article.isoDate}
                          className={`${TYPOGRAPHY.monoSmall} text-neutral-500`}
                        >
                          {lang === "ja" && jaArticle ? (
                            <RubyText html={jaArticle.date} />
                          ) : (
                            <ScrambleText text={article.date} />
                          )}
                        </time>
                      </div>

                      <div className="flex items-center justify-between sm:justify-end gap-6 mt-2 sm:mt-0 shrink-0">
                        <Link
                          href={`/article/${article.slug}`}
                          aria-label={`Read article: ${article.title}`}
                          className={`flex items-center gap-2 ${TYPOGRAPHY.monoSmallMuted} hover:text-white transition-colors`}
                        >
                          {lang === "ja" ? (
                            <RubyText html={JA_UI.readMore} />
                          ) : (
                            <ScrambleText text="READ MORE" />
                          )}
                          <SquareArrowOutUpRight className="w-3 h-3" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            <section className="p-6 lg:p-10 border-t border-neutral-900" aria-labelledby="experience-heading">
              <h2
                id="experience-heading"
                className={`${TYPOGRAPHY.subheading} uppercase tracking-wider text-white mb-6`}
              >
                {lang === "ja" ? (
                  <RubyText html={JA_UI.experience} />
                ) : (
                  <ScrambleText text="Experience" />
                )}
              </h2>
              <div className="flex flex-col gap-8">
                {EXPERIENCE_ITEMS.map((item) => (
                  <div
                    key={`${item.companyEn}-${item.roleEn}-${item.dateTime}`}
                    className="flex flex-col md:flex-row md:items-start justify-between gap-2"
                  >
                    <div>
                      <h3 className={`${TYPOGRAPHY.monoSmall} text-white uppercase tracking-wider`}>
                        {lang === "ja" ? (
                          <RubyText html={item.roleJa} />
                        ) : (
                          <ScrambleText text={item.roleEn} />
                        )}
                      </h3>
                      <p className={`text-neutral-400 ${TYPOGRAPHY.monoSmallMuted} mt-1`}>
                        {lang === "ja" ? item.companyJa : item.companyEn}
                      </p>
                    </div>
                    <time
                      dateTime={item.dateTime}
                      className={`${TYPOGRAPHY.monoSmall} text-neutral-500 uppercase tracking-wider shrink-0`}
                    >
                      {lang === "ja" ? (
                        <RubyText html={item.dateJa} />
                      ) : (
                        item.dateEn
                      )}
                    </time>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
