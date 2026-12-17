"use client";

import Link from "next/link";
import { CircleChevronLeft } from "lucide-react";
import { SiteNavbar } from "@/components/site-navbar";
import { Article } from "@/lib/articles";
import { TYPOGRAPHY } from "@/lib/design-system";
import { ScrambleText } from "@/components/ui/scramble-text";
import { useLanguage, RubyText } from "@/components/language-provider";
import { JA_ARTICLES, JA_UI } from "@/lib/i18n-ja";

export function ArticleDetailView({ article }: { article: Article }) {
  const { lang } = useLanguage();
  const isJa = lang === "ja";
  const ja = JA_ARTICLES[article.slug];

  return (
    <div className="min-h-screen bg-black text-white">
      <SiteNavbar />
      <main id="main-content" className="pt-[53px]">
        <div className="max-w-[1152px] mx-auto lg:border-l lg:border-r border-neutral-800 min-h-[calc(100vh-53px)]">
          <div className="max-w-[768px] mx-auto p-6 lg:p-10">
            <Link
              href="/"
              className={`inline-flex items-center gap-3 ${TYPOGRAPHY.monoSmall} text-neutral-500 hover:text-white transition-colors mb-12`}
              aria-label="Go back to homepage"
            >
              <CircleChevronLeft className="w-3 h-3" aria-hidden="true" />
              <span>
                {isJa ? <RubyText html={JA_UI.back} /> : <ScrambleText text="BACK" />}
              </span>
            </Link>

            <article>
              <header className="mb-12 border-b border-neutral-800/50 pb-8">
                <h1 className={`${TYPOGRAPHY.heading} text-white mb-4`}>
                  {isJa && ja ? (
                    <RubyText html={ja.title} />
                  ) : (
                    <ScrambleText text={article.title} />
                  )}
                </h1>
                <time
                  dateTime={article.isoDate}
                  className={`${TYPOGRAPHY.monoSmall} text-neutral-500 uppercase tracking-wider block`}
                >
                  {isJa && ja ? (
                    <RubyText html={ja.date} />
                  ) : (
                    <ScrambleText text={article.date} />
                  )}
                </time>
              </header>

              <div
                className={`space-y-4 text-neutral-400 ${TYPOGRAPHY.monoSmall} leading-relaxed`}
                dangerouslySetInnerHTML={{
                  __html: isJa && ja ? ja.content : article.content,
                }}
              />
            </article>
          </div>
        </div>
      </main>
    </div>
  );
}
