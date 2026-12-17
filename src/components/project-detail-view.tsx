"use client";

import Link from "next/link";
import { CircleChevronLeft, SquareArrowOutUpRight } from "lucide-react";
import { SiteNavbar } from "@/components/site-navbar";
import { ProjectDetailImage } from "@/components/project-detail-image";
import { ProjectTags } from "@/components/project-tags";
import { Project } from "@/lib/projects";
import { TYPOGRAPHY } from "@/lib/design-system";
import { ScrambleText } from "@/components/ui/scramble-text";
import { useLanguage, RubyText } from "@/components/language-provider";
import { JA_PROJECTS, JA_UI } from "@/lib/i18n-ja";

export function ProjectDetailView({ project }: { project: Project }) {
  const { lang } = useLanguage();
  const isJa = lang === "ja";
  const ja = JA_PROJECTS[project.slug];

  const descriptions = isJa && ja ? ja.description : project.description.split("\n\n");
  const problem = isJa && ja?.problem ? ja.problem : project.problem;
  const goals = isJa && ja?.goals ? ja.goals : project.goals;
  const impact = isJa && ja?.impact ? ja.impact : project.impact;
  const integrations = isJa && ja?.integrations ? ja.integrations : project.integrations;

  return (
    <div className="min-h-screen bg-black text-white">
      <SiteNavbar />
      <main id="main-content" className="pt-[53px]">
        <div className="max-w-[1152px] mx-auto">
          <div className="flex flex-col lg:flex-row h-[calc(100vh-53px)]">
            <div className="flex-1 w-full lg:max-w-[calc(100%-340px)] lg:border-l border-neutral-800">
              <div className="p-6 lg:p-10 h-full flex items-center justify-center">
                <ProjectDetailImage
                  src={project.image}
                  alt={`${project.title} preview`}
                  title={project.title}
                />
              </div>
            </div>

            <aside className="w-full lg:max-w-[340px] border-t lg:border-t-0 lg:border-l lg:border-r border-neutral-800 lg:overflow-y-auto lg:h-full">
              <div className="p-6 lg:p-10 space-y-6">
                <Link
                  href="/"
                  className={`flex items-center gap-3 ${TYPOGRAPHY.monoSmall} text-neutral-500 hover:text-white transition-colors`}
                  aria-label="Go back to homepage"
                >
                  <CircleChevronLeft className="w-3 h-3" aria-hidden="true" />
                  <span>
                    {isJa ? <RubyText html={JA_UI.back} /> : <ScrambleText text="BACK" />}
                  </span>
                </Link>

                <div className="space-y-4">
                  <h1 className={`${TYPOGRAPHY.heading} text-white`}>
                    {isJa && ja ? (
                      <RubyText html={ja.title} />
                    ) : (
                      <ScrambleText text={project.title} />
                    )}
                  </h1>

                  <ProjectTags tags={project.tags} />
                </div>

                <div className="space-y-4">
                  <h2
                    className={`${TYPOGRAPHY.subheading} uppercase tracking-wider text-white`}
                  >
                    {isJa ? (
                      <RubyText html={JA_UI.description} />
                    ) : (
                      <ScrambleText text="DESCRIPTION" />
                    )}
                  </h2>
                  <div
                    className={`space-y-4 text-neutral-400 ${TYPOGRAPHY.monoSmall} leading-relaxed`}
                  >
                    {descriptions.map((paragraph, index) => (
                      <p key={index}>
                        {isJa && ja ? <RubyText html={paragraph} /> : paragraph}
                      </p>
                    ))}

                    {problem && (
                      <div className="pt-4">
                        <h3 className={`${TYPOGRAPHY.smallHeading} text-white mb-2`}>
                          {isJa ? (
                            <RubyText html={JA_UI.problem} />
                          ) : (
                            <ScrambleText text="THE PROBLEM" />
                          )}
                        </h3>
                        <p>{isJa && ja?.problem ? <RubyText html={problem} /> : problem}</p>
                      </div>
                    )}

                    {goals && goals.length > 0 && (
                      <div className="pt-4">
                        <h3 className={`${TYPOGRAPHY.smallHeading} text-white mb-2`}>
                          {isJa ? (
                            <RubyText html={JA_UI.goals} />
                          ) : (
                            <ScrambleText text="GOALS" />
                          )}
                        </h3>
                        <ul className={`list-disc pl-5 space-y-2 text-neutral-400 ${TYPOGRAPHY.monoSmall}`}>
                          {goals.map((goal, idx) => (
                            <li key={idx} className="leading-relaxed">
                              {isJa && ja?.goals ? <RubyText html={goal} /> : goal}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {impact && (
                      <div className="pt-4">
                        <h3 className={`${TYPOGRAPHY.smallHeading} text-white mb-2`}>
                          {isJa ? (
                            <RubyText html={JA_UI.impact} />
                          ) : (
                            <ScrambleText text="THE IMPACT" />
                          )}
                        </h3>
                        <p>{isJa && ja?.impact ? <RubyText html={impact} /> : impact}</p>
                      </div>
                    )}

                    {project.techStack && (
                      <div className="pt-4">
                        <h3 className={`${TYPOGRAPHY.smallHeading} text-white mb-2`}>
                          {isJa ? (
                            <RubyText html={JA_UI.techStack} />
                          ) : (
                            <ScrambleText text="TECH STACK" />
                          )}
                        </h3>
                        <ul className={`list-disc pl-5 space-y-1 text-neutral-400 ${TYPOGRAPHY.monoSmall}`}>
                          {project.techStack.map((tech) => (
                            <li key={tech}>{tech}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {integrations && (
                      <div className="pt-4">
                        <h3 className={`${TYPOGRAPHY.smallHeading} text-white mb-2`}>
                          {isJa ? (
                            <RubyText html={JA_UI.integrations} />
                          ) : (
                            <ScrambleText text="THIRD-PARTY INTEGRATIONS" />
                          )}
                        </h3>
                        <ul className={`list-disc pl-5 space-y-1 text-neutral-400 ${TYPOGRAPHY.monoSmall}`}>
                          {integrations.map((integration, idx) => (
                            <li key={idx}>
                              {isJa && ja?.integrations ? (
                                <RubyText html={integration} />
                              ) : (
                                integration
                              )}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {project.liveUrl && (
                      <div className="pt-4 pb-20">
                        <h3 className={`${TYPOGRAPHY.smallHeading} text-white mb-2`}>
                          {isJa ? (
                            <RubyText html={JA_UI.visitProject} />
                          ) : (
                            <ScrambleText text="VISIT PROJECT" />
                          )}
                        </h3>
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Visit ${project.title} live project (opens in new tab)`}
                          className="text-neutral-400 hover:text-white transition-colors underline underline-offset-4 break-all"
                        >
                          {project.liveUrl}
                          <SquareArrowOutUpRight className="inline-block ml-1 w-3 h-3" aria-hidden="true" />
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </main>
    </div>
  );
}
