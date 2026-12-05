import type { RouteRecord } from "vite-react-ssg";
import RootLayout from "./RootLayout";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import StyleGuide from "./pages/StyleGuide";
import StartProject from "./pages/StartProject";
import CasePage from "./pages/CasePage";
import VenturePage from "./pages/VenturePage";
import VenturesOverview from "./pages/VenturesOverview";

export const routes: RouteRecord[] = [
  {
    path: "/",
    element: <RootLayout />,
    children: [
      { index: true, element: <Index />, entry: "src/pages/Index.tsx" },
      { path: "start-a-project", element: <StartProject />, entry: "src/pages/StartProject.tsx" },
      { path: "work/dennis-gerrits", element: <CasePage slug="dennis-gerrits" />, entry: "src/pages/CasePage.tsx" },
      { path: "work/studio-ingrid-de-reuver", element: <CasePage slug="studio-ingrid-de-reuver" />, entry: "src/pages/CasePage.tsx" },
      { path: "work/hap", element: <CasePage slug="hap" />, entry: "src/pages/CasePage.tsx" },
      { path: "ventures", element: <VenturesOverview />, entry: "src/pages/VenturesOverview.tsx" },
      { path: "ventures/brand", element: <VenturePage slug="brand" />, entry: "src/pages/VenturePage.tsx" },
      { path: "ventures/web", element: <VenturePage slug="web" />, entry: "src/pages/VenturePage.tsx" },
      { path: "ventures/app", element: <VenturePage slug="app" />, entry: "src/pages/VenturePage.tsx" },
      { path: "ventures/ai", element: <VenturePage slug="ai" />, entry: "src/pages/VenturePage.tsx" },
      { path: "privacy", element: <PrivacyPolicy />, entry: "src/pages/PrivacyPolicy.tsx" },
      { path: "styleguide", element: <StyleGuide />, entry: "src/pages/StyleGuide.tsx" },
      // ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE
      { path: "*", element: <NotFound />, entry: "src/pages/NotFound.tsx" },
    ],
  },
];


export default routes;
