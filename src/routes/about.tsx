import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/site/ContentPage";
export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Real Estate Agent in Goregaon & Malad | Sarraf Properties" },
      {
        name: "description",
        content:
          "Meet Sarraf Properties, a local real estate consultant, property dealer and real estate agency serving Goregaon and Malad, Mumbai.",
      },
    ],
  }),
  component: () => <ContentPage page="about" />,
});
