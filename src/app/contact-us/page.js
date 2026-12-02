import ContactUs from "../../screens/contactus";
import { companyInfo } from "../../data/companyInfo";
import { buildMetadata, jsonLd, pageSchema, breadcrumbSchema } from "../../lib/seo";

const title = "Contact Us | Monsoon Salon Franchise Team";
const description =
  `Contact Monsoon Salon's franchise team. Business address: ${companyInfo.headquarters.address}. Find contact details and send an enquiry.`;

export const metadata = buildMetadata({
  title,
  description,
  keywords: "monsoon salon contact details, monsoon salon address, monsoon salon phone number, monsoon salon email",
  path: "/contact-us",
});

export default function Page() {
  const schemas = [
    pageSchema({ type: "ContactPage", name: title, description, path: "/contact-us" }),
    breadcrumbSchema([["Home", "/"], ["Contact Us", "/contact-us"]]),
  ];
  return (
    <>
      {schemas.map((s, i) => (
        <script key={i} {...jsonLd(s)} />
      ))}
      <ContactUs />
    </>
  );
}
