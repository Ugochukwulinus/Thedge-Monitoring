import { site, products } from "@/lib/content";
export const dynamic = "force-static";
export default function sitemap() {
  return ["","/about","/products","/how-it-works","/why-choose-us","/faqs","/contact","/quote", ...products.map(p => `/products/${p.slug}`)].map(p => ({ url: site.url + p }));
}
