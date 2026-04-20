import { createTheme } from "@mui/material/styles";

export const appTheme = createTheme({  palette: {
    mode: "light",
    primary: { main: "#1565c0" },
    secondary: { main: "#00838f" },
  },
  shape: { borderRadius: 10 },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
  },
});
