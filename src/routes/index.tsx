import { createFileRoute } from "@tanstack/react-router";
import { WholeBodySection } from "@/components/whole-body/WholeBodySection";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Oral Health Is Whole Body Health | Animated Section" },
      {
        name: "description",
        content:
          "How oral health connects to your heart, brain, gut, lungs, hormones, skin, immunity and pregnancy — an animated, SEO-friendly whole-body health section.",
      },
      { property: "og:title", content: "Oral Health Is Whole Body Health" },
      {
        property: "og:description",
        content:
          "Your mouth is the gateway to your overall well-being. Explore the links between gum health and eight body systems.",
      },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "MedicalWebPage",
          name: "Oral Health Is Whole Body Health",
          description:
            "How oral health connects to heart, brain, gut, lungs, hormones, skin, immunity and pregnancy health.",
          about: {
            "@type": "MedicalCondition",
            name: "Periodontal (gum) disease and systemic health",
          },
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main>
      <WholeBodySection />
    </main>
  );
}
