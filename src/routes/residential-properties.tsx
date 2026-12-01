import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/site/ContentPage";
export const Route = createFileRoute("/residential-properties")({
  head: () => ({
    meta: [
      { title: "Flats for Sale & Rent in Goregaon & Malad | Sarraf Properties" },
      {
        name: "description",
        content:
          "Explore residential properties, resale flats and homes for sale or rent in Goregaon West, Goregaon East, Malad West and Malad East.",
      },
    ],
  }),
  component: () => <ContentPage page="residential" />,
});
