import { createBrowserRouter } from "react-router-dom";

import AuthenticatedRoute from "@/config/routes/AuthenticatedRoute.tsx";

import LoginPage from "@Pages/auth/LoginPage.tsx";
import AuthCallback from "@Pages/auth/AuthCallback.tsx";

import IncidentsListPage from "@Pages/incident/IncidentsListPage.tsx";
import IncidentDetailPage from "@Pages/incident/IncidentDetailPage.tsx";
import IncidentCreatePage from "@Pages/incident/IncidentCreatePage.tsx";

import ReportsPage from "@Pages/report/ReportsPage.tsx";
import AssistantPage from "@Pages/assistant/AssistantPage.tsx";

export const router = createBrowserRouter(
  [
    {
      path: "/",
      element: <AuthenticatedRoute />,
      children: [
        {
          path: "/",
          element: <IncidentsListPage />,
        },
        {
          path: "/incident/:id",
          element: <IncidentDetailPage />,
        },
        {
          path: "/create",
          element: <IncidentCreatePage />,
        },
        {
          path: "/reports",
          element: <ReportsPage />,
        },
        {
          path: "/assistant",
          element: <AssistantPage />,
        },
      ],
    },
    {
      path: "/login",
      element: <LoginPage />,
    },
    {
      // This is the route defined in your application's redirect URL
      path: "/auth/callback",
      element: <AuthCallback />,
    },
  ],
  { basename: import.meta.env.BASE_URL },
);
