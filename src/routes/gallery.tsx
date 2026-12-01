import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/site/ContentPage";
export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Property Gallery in Goregaon & Malad | Sarraf Properties" },
      {
        name: "description",
        content:
          "View residential flats, commercial spaces and property styles from Goregaon, Malad and Mumbai's western suburbs.",
      },
    ],
  }),
  component: () => <ContentPage page="gallery" />,
});
