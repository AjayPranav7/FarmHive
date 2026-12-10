import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import { Auth0Provider } from "@auth0/auth0-react";


ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    
      <Auth0Provider
        domain={import.meta.env.VITE_AUTH0_DOMAIN || "dev-ajaypranav.us.auth0.com"}
        clientId={import.meta.env.VITE_AUTH0_CLIENT_ID || "NFtPtnRtMbx2PSeAkYAQFopg2w3aR1A9"}
        cacheLocation="localstorage"
        authorizationParams={{
          redirect_uri: window.location.origin,
          audience: import.meta.env.VITE_AUTH0_AUDIENCE || "http://localhost:8000",
          scope: "openid profile email",
        }}
      >
        <App />
      </Auth0Provider>
    
  </React.StrictMode>
);
