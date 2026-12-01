import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/site/ContentPage";
export const Route = createFileRoute("/commercial-properties")({
  head: () => ({
    meta: [
      { title: "Commercial Property for Rent & Sale in Goregaon & Malad" },
      {
        name: "description",
        content:
          "Find commercial property for rent or sale in Goregaon and Malad, including shops, office space, godowns, warehouses and industrial units.",
      },
    ],
  }),
  component: () => <ContentPage page="commercial" />,
});
