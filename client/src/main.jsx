import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import { ThemeProvider, createTheme, CssBaseline } from "@mui/material";

const theme = createTheme({
  palette: {
    primary: { main: "#E9A48A" },
    secondary: { main: "#0EA5E9" },
  },
  shape: { borderRadius: 12 },
  typography: {
    button: { fontWeight: 700, letterSpacing: ".3px" },
    fontFamily: `Inter, system-ui, -apple-system, Segoe UI, Roboto, Arial`,
  },
});

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <App />
    </ThemeProvider>
  </React.StrictMode>
);
