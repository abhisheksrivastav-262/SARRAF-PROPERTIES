import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/site/ContentPage";
export const Route = createFileRoute("/locations")({
  head: () => ({
    meta: [
      { title: "Property Dealer in Goregaon & Malad | Sarraf Properties" },
      {
        name: "description",
        content:
          "Local property guidance in MG Road, Jawahar Nagar, Bangur Nagar, Siddharth Nagar, Orlem, Sunder Nagar, Chincholi Bunder, Marve Road and Dindoshi.",
      },
    ],
  }),
  component: () => <ContentPage page="locations" />,
});
