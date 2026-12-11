import { notFound } from "next/navigation";
import { SHOW_AESTHETICS } from "../../lib/features";
import Aesthetics from "../../screens/aesthetics";
import { buildMetadata, jsonLd, SITE_URL, pageSchema, breadcrumbSchema, faqSchema } from "../../lib/seo";
import { aestheticServices, aestheticsDescription, aestheticFaqs } from "../../screens/aesthetics/data";

export const metadata = buildMetadata({
  title: "Aesthetics & Advanced Skin Treatments | Monsoon Salon",
  description: aestheticsDescription,
  path: "/aesthetics",
});

export default function Page() {
  if (!SHOW_AESTHETICS) notFound();
  const listSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Monsoon Aesthetics Treatments",
    itemListElement: aestheticServices.map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: s.category,
      url: `${SITE_URL}/aesthetics/${s.slug}`,
    })),
  };
  return (
    <>
      <script {...jsonLd(pageSchema({ type: "CollectionPage", name: "Aesthetics & Advanced Skin Treatments | Monsoon Salon", description: metadata.description, path: "/aesthetics" }))} />
      <script {...jsonLd(breadcrumbSchema([["Home", "/"], ["Aesthetics", "/aesthetics"]]))} />
      <script {...jsonLd(listSchema)} />
      <script {...jsonLd(faqSchema(aestheticFaqs))} />
      <Aesthetics />
    </>
  );
}
