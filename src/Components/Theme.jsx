import { createTheme } from "@mui/material";
import { red, teal } from "@mui/material/colors";

export const Theme = (mode) =>
  createTheme({
    palette: {
      mode,
      ...(mode === "light"
        ? {
            // ألوان الـ Light Mode
            common: {
              black: "#000000",
              white: "#ffffff",
            },
            primary: {
              main: "#007bff",
              contrastText: "#fff",
            },
            secondary: {
              main: "#6c757d",
              contrastText: "#fff",
            },
            background: {
              default: "#ffffff",
              paper: "#f5f5f5",
            },
            text: {
              primary: "#000000",
              secondary: "#333333",
            },
            totti: {
              main: red[500],
              contrastText: "#fff",
            },
          }
        : {
            // ألوان الـ Dark Mode
            common: {
              black: "#000000",
              white: "#ffffff",
            },
            primary: {
              main: "#90caf9",
              contrastText: "#000",
            },
            secondary: {
              main: "#b0bec5",
              contrastText: "#000",
            },
            background: {
              default: "#121212",
              paper: "#1e1e1e",
            },
            text: {
              primary: "#ffffff",
              secondary: "#cccccc",
            },
            totti: {
              main: teal[500],
              contrastText: "#fff",
            },
          }),
    },
    spacing: 5,
    breakpoints: {
      values: {
        xs: 0,
        sm: 600,
        md: 900,
        lg: 1200,
        xl: 1536,
      },
    }
  });
