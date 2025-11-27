import { RouterProvider } from "react-router-dom";
import ReactDOM from "react-dom/client";

import { OsdkProvider } from "@osdk/react";
import client from "./config/OSDK/client.ts";

import { router } from "@/config/routes/router.tsx";

import "./index.css";
import "./styles.scss";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <OsdkProvider client={client}>
    <RouterProvider router={router} />
  </OsdkProvider>,
);
