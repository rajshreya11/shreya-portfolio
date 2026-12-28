import { projects } from "./data";
import { origin } from "./seo";
export default function sitemap() {
  return ["", "/recruiter", ...projects.map((p) => "/projects/" + p.slug)].map(
    (path) => ({ url: origin + path }),
  );
}
