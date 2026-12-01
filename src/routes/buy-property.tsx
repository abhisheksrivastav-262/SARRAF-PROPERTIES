import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/site/ContentPage";
export const Route = createFileRoute("/buy-property")({
  head: () => ({
    meta: [
      { title: "Flats for Sale in Goregaon & Malad | Sarraf Properties" },
      {
        name: "description",
        content:
          "Find 1 BHK, 2 BHK and resale flats for sale in Goregaon and Malad, Mumbai. Get local property buying guidance from Sarraf Properties.",
      },
    ],
  }),
  component: () => <ContentPage page="buy" />,
});
