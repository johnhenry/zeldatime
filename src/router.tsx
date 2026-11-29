import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

export function getRouter() {
  const router = createRouter({
    routeTree,
    // Static hosts redirect /about to /about/; keep the URL as served so hydration matches.
    trailingSlash: "preserve",
    defaultPreload: "intent",
    scrollRestoration: true,
    // View Transitions API: progressive enhancement, no-op where unsupported.
    defaultViewTransition: true,
  });

  return router;
}

declare module "@tanstack/react-router" {
  interface Register {
    router: ReturnType<typeof getRouter>;
  }
}
