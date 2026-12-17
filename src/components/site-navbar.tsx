"use client";

import Link from "next/link";
import { Download, Mail } from "lucide-react";
import { TYPOGRAPHY } from "@/lib/design-system";
import { ScrambleText } from "@/components/ui/scramble-text";
import { useLanguage, RubyText } from "@/components/language-provider";
import { JA_UI } from "@/lib/i18n-ja";

export function SiteNavbar() {
  const { lang, setLang } = useLanguage();

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 bg-black border-b border-neutral-800"
      aria-label="Main navigation"
    >
      <div className="flex items-center justify-between py-3 px-6 lg:px-10 max-w-[1152px] mx-auto w-full lg:border-l lg:border-r border-neutral-800">
        <Link
          href="/"
          className="font-noto-sans-mono text-xl text-white hover:opacity-80 transition-opacity"
          aria-label="wmprawiro portfolio - home"
        >
          <ScrambleText text="wmprawiro" />
        </Link>

        <ul className="flex items-center gap-4 list-none m-0 p-0">
          <li>
            <div
              className={`flex items-center gap-1.5 ${TYPOGRAPHY.monoSmall}`}
              role="group"
              aria-label="Language switcher"
            >
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`cursor-pointer transition-colors ${
                  lang === "en" ? "text-white" : "text-neutral-500 hover:text-neutral-300"
                }`}
                aria-pressed={lang === "en"}
              >
                EN
              </button>
              <span className="text-neutral-700">/</span>
              <button
                type="button"
                onClick={() => setLang("ja")}
                className={`cursor-pointer transition-colors ${
                  lang === "ja" ? "text-white" : "text-neutral-500 hover:text-neutral-300"
                }`}
                aria-pressed={lang === "ja"}
              >
                日本語
              </button>
            </div>
          </li>
          <li>
            <a
              href="/cv/Wahyu_Maulana_Prawiro_CV.pdf"
              download
              aria-label="Download CV (PDF)"
              className={`flex items-center gap-2 ${TYPOGRAPHY.monoSmallMuted} hover:text-white transition-colors`}
            >
              {lang === "ja" ? (
                <RubyText html={JA_UI.downloadCv} />
              ) : (
                <ScrambleText text="DOWNLOAD CV" />
              )}
              <Download className="w-3 h-3" aria-hidden="true" />
            </a>
          </li>
          <li>
            <a
              href="mailto:wmprawiro@outlook.com"
              aria-label="Send email to wmprawiro@outlook.com"
              className={`flex items-center gap-2 ${TYPOGRAPHY.monoSmallMuted} hover:text-white transition-colors`}
            >
              {lang === "ja" ? (
                <span>{JA_UI.email}</span>
              ) : (
                <ScrambleText text="EMAIL" />
              )}
              <Mail className="w-3 h-3" aria-hidden="true" />
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
