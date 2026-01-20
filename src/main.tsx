import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import { CandidateRegistrationPage } from "./pages/candidate-registration.page";

ReactDOM.createRoot(document.getElementById("root")!).render(
    <React.StrictMode>
        <CandidateRegistrationPage />
    </React.StrictMode>,
);
