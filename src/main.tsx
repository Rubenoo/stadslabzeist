import { HashRouter } from "react-router";
import ReactDOM from "react-dom/client";
import { ConfigProvider } from "antd";
import nlNL from "antd/locale/nl_NL";
import "bootstrap/dist/css/bootstrap.min.css";
import React from "react";
import * as serviceWorkerRegistration from "./serviceWorkerRegistration";

import Router from "./router";

const App = () => (
  <ConfigProvider locale={nlNL}>
    <HashRouter>
      <Router />
    </HashRouter>
  </ConfigProvider>
);

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
serviceWorkerRegistration.register();
