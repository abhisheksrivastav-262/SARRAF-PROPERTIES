import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/site/ContentPage";
export const Route = createFileRoute("/sell-property")({
  head: () => ({
    meta: [
      { title: "Sell Your Flat in Goregaon & Malad | Sarraf Properties" },
      {
        name: "description",
        content:
          "Speak with a local property dealer about selling or reselling your residential or commercial property in Goregaon, Malad and Mumbai.",
      },
    ],
  }),
  component: () => <ContentPage page="sell" />,
});
