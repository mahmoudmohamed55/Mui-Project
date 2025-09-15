import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";

import { BrowserRouter } from "react-router-dom";

import { CssBaseline, ThemeProvider } from "@mui/material";
import { Theme } from "./Components/Theme";
import ModeContext, { MainContext } from "./context/ModeContext";
import { useContext } from "react";
import OpenContextProvider from "./context/OpenContext";

function HandleRoot() {
  let { mode } = useContext(MainContext);

  return (
    <ThemeProvider theme={Theme(mode)}>
      <CssBaseline />
      <App />
    </ThemeProvider>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <OpenContextProvider>
        <ModeContext>
          <HandleRoot />
        </ModeContext>
      </OpenContextProvider>
    </BrowserRouter>
  </React.StrictMode>
);
