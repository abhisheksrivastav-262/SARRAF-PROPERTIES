import { createFileRoute } from "@tanstack/react-router";
import { PropertyListings } from "@/components/site/PropertyListings";

export const Route = createFileRoute("/rent-properties")({
  head: () => ({
    meta: [
      { title: "Flats for Rent in Goregaon & Malad | Sarraf Properties" },
      {
        name: "description",
        content:
          "Find 1 BHK and 2 BHK flats for rent in Goregaon West and Malad West. Explore residential rentals and contact Sarraf Properties for local guidance.",
      },
    ],
  }),
  component: RentPropertiesPage,
});

function RentPropertiesPage() {
  return (
    <main className="page-shell">
      <section className="rent-page-intro section-wrap">
        <div>
          <div className="eyebrow dark-eyebrow">
            <span /> RESIDENTIAL RENTALS
          </div>
          <h1>
            Find a home to <em>rent.</em>
          </h1>
          <p>
            Browse available residential rentals in Goregaon, Malad and nearby Mumbai
            neighbourhoods.
          </p>
        </div>
      </section>
      <PropertyListings propertyType="residential" purpose="rent" />
    </main>
  );
}
