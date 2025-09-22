import { type RouteConfig, index, layout, route } from "@react-router/dev/routes";

export default [
  layout("routes/_layout.tsx", [
    index("routes/home.tsx"),
    route("dashboard", "routes/dashboard/_index.tsx"),
  ])
] satisfies RouteConfig;
