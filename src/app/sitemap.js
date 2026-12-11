import { getSalons } from "../lib/api";
import { aestheticServices, AESTHETICS_UPDATED_AT } from "../screens/aesthetics/data";
import { SHOW_AESTHETICS } from "../lib/features";
import { groupByCity } from "../lib/cities";
import { SITE_URL } from "../lib/seo";
import { companyInfo, COMPANY_UPDATED_AT } from "../data/companyInfo";

export const revalidate = 3600;

export default async function sitemap() {
  // Dates reflect content edits, never the time a crawler requested the sitemap.
  const changedPaths = new Set(["/", "/about-us", "/contact-us", "/franchise-enquiry", "/franchise/cost", "/best-salon-franchise-in-india", "/affordable-salon-franchise", "/salon-location-near-me", companyInfo.profileUrl, companyInfo.founder.profileUrl]);
  const knownDate = value => {
    if (!value) return undefined;
    const date = new Date(value);
    return Number.isFinite(date.getTime()) && date.getTime() <= Date.now() ? date : undefined;
  };
  const staticRoutes = [
    ["/", 1.0, "daily"],
    ["/salon-location-near-me", 0.9, "weekly"],
    ["/franchise-enquiry", 0.9, "weekly"],
    ["/academy", 0.8, "monthly"],
    [companyInfo.profileUrl, 0.9, "monthly"],
    [companyInfo.founder.profileUrl, 0.8, "monthly"],
    ...(SHOW_AESTHETICS ? [["/aesthetics", 0.8, "weekly"]] : []),
    ["/franchise/cost", 0.8, "monthly"],
    ["/best-salon-franchise-in-india", 0.8, "monthly"],
    ["/affordable-salon-franchise", 0.8, "monthly"],
    ["/about-us", 0.7, "monthly"],
    ["/contact-us", 0.7, "monthly"],
    ["/gallery", 0.6, "monthly"],
    ["/media", 0.6, "monthly"],
    ["/privacypolicy", 0.3, "yearly"],
  ].map(([path, priority, changeFrequency]) => ({ url: `${SITE_URL}${path}`, ...(path === "/aesthetics" ? { lastModified: AESTHETICS_UPDATED_AT } : changedPaths.has(path) ? { lastModified: COMPANY_UPDATED_AT } : {}), changeFrequency, priority }));

  const services = SHOW_AESTHETICS
    ? aestheticServices.map((s) => ({
        url: `${SITE_URL}/aesthetics/${s.slug}`,
        lastModified: AESTHETICS_UPDATED_AT,
        changeFrequency: "monthly",
        priority: 0.7,
      }))
    : [];

  const allSalons = await getSalons();

  const cities = groupByCity(allSalons).map((c) => ({
    url: `${SITE_URL}/salons/${c.slug}`,
    lastModified: COMPANY_UPDATED_AT,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const salons = allSalons
    .filter((s) => s?._id)
    .map((s) => ({ url: `${SITE_URL}/salon-location-near-me/${s._id}`, ...(knownDate(s.updatedAt) ? { lastModified: knownDate(s.updatedAt) } : {}), changeFrequency: "monthly", priority: 0.6 }));

  return [...staticRoutes, ...services, ...cities, ...salons];
}
