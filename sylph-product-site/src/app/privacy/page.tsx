import type { Metadata } from "next";
import { landingFonts } from "@/components/custom/landing/fonts";
import "@/components/custom/landing/landing.css";
import "@/components/custom/landing/sub.css";
import "./privacy.css";
import { Nav } from "@/components/custom/landing/nav";
import { Footer } from "@/components/custom/landing/footer";
import { policy } from "./policy.generated";

export const metadata: Metadata = {
  title: "Sylph Privacy Policy",
  description: "How Sylph collects, uses, shares and protects personal information, including email in a connected inbox.",
  alternates: { canonical: "/privacy" },
};

/* The text comes from privacy_policy.tex in the sylph-legal repo (export_web.py), our own file, so the raw HTML is safe. */
export default function PrivacyPage() {
  return (
    <main className={`lp lp-sub ${landingFonts}`} id="main">
      <a href="#policy" className="lp-skip">
        Skip to content
      </a>
      <Nav solid />

      <section className="lp-sub-head" aria-labelledby="privacy-t">
        <div className="lp-wrap">
          <h1 id="privacy-t" className="lp-h2 lp-sub-h1">
            Sylph Privacy Policy
          </h1>
          <p className="pp-meta">
            Janus Labs Inc. <span>Version {policy.version}</span> <span>Effective {policy.effectiveDateText}</span>
          </p>
        </div>
      </section>

      <div className="lp-wrap pp-grid">
        <nav className="pp-toc" aria-label="Contents">
          <ol>
            {policy.toc.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`}>{s.title}</a>
              </li>
            ))}
          </ol>
        </nav>
        <article className="pp-body" id="policy" tabIndex={-1} dangerouslySetInnerHTML={{ __html: policy.html }} />
      </div>

      <Footer sampleNote={false} />
    </main>
  );
}
