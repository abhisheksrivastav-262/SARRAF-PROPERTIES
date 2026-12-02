import { useEffect, useState } from "react";
import { ArrowDown, ArrowRight, ChevronDown } from "lucide-react";
import logoMark from "@/assets/sarraf-logo-mark.webp";
import { signedMediaUrl, usePublishedSiteSettings } from "@/lib/cms";
import { LiningText } from "./LiningText";

function safeHeroTarget(value?: string) {
  if (!value) return "#properties";
  const safe = value.trim();
  return safe.startsWith("/") || safe.startsWith("#") || /^(https?:|tel:|mailto:)/i.test(safe)
    ? safe
    : "#properties";
}

/** Brand-focused landing hero displaying the Sarraf Properties logo and name without background photos. */
export function HomeBrandHero({
  eyebrow,
  subtitle,
  buttonLabel,
  buttonUrl,
  showScrollCue = true,
}: {
  eyebrow?: string | undefined;
  subtitle?: string | undefined;
  buttonLabel?: string | undefined;
  buttonUrl?: string | undefined;
  showScrollCue?: boolean | undefined;
}) {
  const siteSettings = usePublishedSiteSettings();
  const [publishedLogo, setPublishedLogo] = useState("");

  useEffect(() => {
    let alive = true;
    if (!siteSettings.logo_path) {
      setPublishedLogo("");
      return;
    }
    void signedMediaUrl(siteSettings.logo_path).then((url) => {
      if (alive && url) setPublishedLogo(url);
    });
    return () => {
      alive = false;
    };
  }, [siteSettings.logo_path]);

  const rawName = (siteSettings.site_name || "Sarraf Properties").trim();
  const isDefaultBrand = rawName.toLowerCase() === "sarraf properties";

  return (
    <section className="hero hero-brand" id="home">
      <div className="hero-content hero-brand-inner">
        <div className="hero-brand-logo-wrap">
          <img
            src={publishedLogo || logoMark}
            alt={`${rawName} logo`}
            className="hero-brand-logo"
          />
        </div>
        <div className="eyebrow hero-brand-eyebrow">
          <span />
          {eyebrow || "GOREGAON · MALAD · MUMBAI"}
          <span />
        </div>
        <h1 className="hero-brand-title">
          {isDefaultBrand ? (
            <>
              Sarraf <em>Properties</em>
            </>
          ) : (
            <LiningText text={rawName} />
          )}
        </h1>
        <p className="hero-brand-subtitle">
          <LiningText
            text={
              subtitle ||
              "Your trusted real estate partner for residential and commercial property in Goregaon & Malad."
            }
          />
        </p>
        <div className="hero-actions hero-brand-actions">
          <a className="button-gold" href={safeHeroTarget(buttonUrl)}>
            {buttonLabel || "Explore properties"} <ArrowRight />
          </a>
          <a href="#contact" className="text-link">
            Speak with our team <ArrowDown />
          </a>
        </div>
      </div>
      {showScrollCue && (
        <a
          className="scroll-cue hero-brand-scroll"
          href="#about"
          aria-label="Scroll to about Sarraf Properties"
        >
          <ChevronDown />
        </a>
      )}
    </section>
  );
}
