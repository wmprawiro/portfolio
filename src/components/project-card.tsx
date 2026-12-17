"use client";

import Link from "next/link";
import { SquareArrowOutUpRight } from "lucide-react";
import { ProjectTags } from "@/components/project-tags";
import { Project } from "@/lib/projects";
import { TYPOGRAPHY, TRANSITIONS } from "@/lib/design-system";
import { ScrambleText } from "@/components/ui/scramble-text";
import { useLanguage, RubyText } from "@/components/language-provider";
import { JA_PROJECTS, JA_UI } from "@/lib/i18n-ja";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const { lang } = useLanguage();
  const ja = JA_PROJECTS[project.slug];

  return (
    <article
      className={`bg-black hover:bg-neutral-900/30 border-0 ${TRANSITIONS.colorsGroup} rounded-none p-4 pl-0 pr-0 flex flex-col sm:flex-row sm:items-center justify-between gap-4`}
    >
      <div>
        <h3
          className={`${TYPOGRAPHY.monoSmall} uppercase tracking-wider text-white group-hover:text-neutral-300 transition-colors`}
        >
          {lang === "ja" && ja ? (
            <RubyText html={ja.title} />
          ) : (
            <ScrambleText text={project.title} />
          )}
        </h3>
      </div>

      <div className="flex items-center justify-between sm:justify-end gap-6">
        <ProjectTags tags={project.tags} />
        <Link
          href={project.link}
          aria-label={`View details for ${project.title}`}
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
    </article>
  );
}
