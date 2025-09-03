import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import { PatientProvider } from "./context/patient";
import { UserProvider } from "./context/User";
import { BrowserRouter } from "react-router-dom";
import { DoctorProvider } from "./context/Doctor";
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <UserProvider>
    <PatientProvider>
      <DoctorProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </DoctorProvider>
    </PatientProvider>
  </UserProvider>
);
