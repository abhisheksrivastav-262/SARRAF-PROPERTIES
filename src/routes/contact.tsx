import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/site/ContentPage";
export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact a Property Broker in Goregaon & Malad" },
      {
        name: "description",
        content:
          "Contact Sarraf Properties for a local real estate agent, property dealer or broker in Goregaon and Malad, Mumbai.",
      },
    ],
  }),
  component: () => <ContentPage page="contact" />,
});
