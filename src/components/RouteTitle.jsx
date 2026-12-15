import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Gives each page its own browser-tab title. Unknown addresses fall back to
// the site name; the 404 page then sets its own title on top of this.
const SITE = "The Manchester Intelligence Society";

const TITLES = {
  "/": SITE,
  "/committee": `Committee · ${SITE}`,
  "/events": `Events · ${SITE}`,
  "/partnerships": `Partnerships · ${SITE}`,
  "/contact": `Contact · ${SITE}`,
  "/get-involved": `Get Involved · ${SITE}`,
};

export default function RouteTitle() {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = pathname.replace(/\/+$/, "") || "/";
    document.title = TITLES[path] || SITE;
  }, [pathname]);

  return null;
}
