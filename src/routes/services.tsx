import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/site/ContentPage";
export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Real Estate Consultant in Goregaon & Malad | Sarraf" },
      {
        name: "description",
        content:
          "Get personal real estate consulting for buying, selling, renting and commercial property in Goregaon, Malad and western Mumbai.",
      },
    ],
  }),
  component: () => <ContentPage page="services" />,
});
