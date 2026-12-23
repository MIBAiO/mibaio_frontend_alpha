import { useEffect } from "react";
import { useLocation } from "react-router-dom";

import { publicPages, siteOrigin } from "../publicPages.mjs";

export default function PageMetadata() {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = pathname.toLowerCase().replace(/\/+$/, "") || "/";
    const page = publicPages.find(([url]) => url.toLowerCase() === path);
    const title = page ? page[1] + " | MIBAiO" : "MIBAiO";
    const description = page?.[2] || "";
    const url = page ? siteOrigin + page[0] : "";

    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.remove();
    if (url) {
      const link = document.createElement("link");
      link.rel = "canonical";
      link.href = url;
      document.head.append(link);
    }

    document.title = title;
    document.querySelector('meta[name="robots"]').content = page ? "index,follow" : "noindex,follow";
    document.querySelector('meta[name="description"]').content = description;
    document.querySelector('meta[property="og:title"]').content = title;
    document.querySelector('meta[property="og:description"]').content = description;
    document.querySelector('meta[property="og:url"]').content = url;
  }, [pathname]);

  return null;
}
