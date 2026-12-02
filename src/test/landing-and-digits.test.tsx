import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { HomeBrandHero } from "@/components/site/HomeBrandHero";
import { LiningText } from "@/components/site/LiningText";
import { siteNavigation } from "@/components/site/SiteLayout";
import { CMS_PAGES, legacyWebsitePageContent } from "@/lib/cms";

describe("Landing hero, gallery removal, and lining digits", () => {
  it("removes Gallery from navigation, CMS pages list, and home sections", () => {
    const navItems: ReadonlyArray<readonly [string, string]> = siteNavigation;
    const cmsPages: ReadonlyArray<readonly [string, string]> = CMS_PAGES;
    expect(navItems.some(([label, to]) => label === "Gallery" || to === "/gallery")).toBe(false);
    expect(cmsPages.some(([slug]) => slug === "gallery")).toBe(false);

    const home = legacyWebsitePageContent("home");
    expect(home?.sections.some((section) => section.type === "gallery")).toBe(false);
    const hero = home?.sections.find((section) => section.id === "hero");
    expect(hero?.media_path).toBe("");
  });

  it("renders Sarraf Properties logo and name on HomeBrandHero without background photos", () => {
    const { container } = render(<HomeBrandHero />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/Sarraf Properties/i);
    const logo = container.querySelector("img.hero-brand-logo");
    expect(logo).not.toBeNull();
    expect(container.querySelector(".managed-hero-media")).toBeNull();
  });

  it("wraps digits with lining-num spans for uniform numeral rendering", () => {
    const { container } = render(
      <div>
        <h1>
          <LiningText text="108 Sqft Shop For Sale in Malad (W)." />
        </h1>
        <div className="property-detail-price">
          <LiningText text="₹82,00,000" />
        </div>
      </div>,
    );

    const spans = Array.from(container.querySelectorAll(".lining-num")).map((el) => el.textContent);
    expect(spans).toEqual(["108", "82,00,000"]);
  });
});
