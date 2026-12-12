import type { RouteRecord } from "vite-react-ssg";
import { Navigate } from "react-router-dom";
import RootLayout from "./RootLayout";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import StyleGuide from "./pages/StyleGuide";
import BrandPage from "./pages/ventures/BrandPage";
import WebPage from "./pages/ventures/WebPage";
import AppPage from "./pages/ventures/AppPage";
import AiPage from "./pages/ventures/AiPage";
import WorkPage from "./pages/WorkPage";
import AboutPage from "./pages/AboutPage";
import MeetPage from "./pages/MeetPage";

const redirect = (path: string, to: string): RouteRecord => ({ path, element: <Navigate to={to} replace /> });

export const routes: RouteRecord[] = [
  {
    path: "/",
    element: <RootLayout />,
    children: [
      { index: true, element: <Index />, entry: "src/pages/Index.tsx" },
      { path: "brand", element: <BrandPage />, entry: "src/pages/ventures/BrandPage.tsx" },
      { path: "web", element: <WebPage />, entry: "src/pages/ventures/WebPage.tsx" },
      { path: "app", element: <AppPage />, entry: "src/pages/ventures/AppPage.tsx" },
      { path: "ai", element: <AiPage />, entry: "src/pages/ventures/AiPage.tsx" },
      { path: "werk", element: <WorkPage />, entry: "src/pages/WorkPage.tsx" },
      { path: "over-mij", element: <AboutPage />, entry: "src/pages/AboutPage.tsx" },
      { path: "kennismaken", element: <MeetPage />, entry: "src/pages/MeetPage.tsx" },
      { path: "privacy", element: <PrivacyPolicy />, entry: "src/pages/PrivacyPolicy.tsx" },
      { path: "styleguide", element: <StyleGuide />, entry: "src/pages/StyleGuide.tsx" },
      redirect("ventures", "/brand"),
      redirect("ventures/brand", "/brand"),
      redirect("ventures/web", "/web"),
      redirect("ventures/app", "/app"),
      redirect("ventures/ai", "/ai"),
      redirect("work/*", "/werk"),
      redirect("start-a-project", "/kennismaken"),
      // ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE
      { path: "*", element: <NotFound />, entry: "src/pages/NotFound.tsx" },
    ],
  },
];

export default routes;
