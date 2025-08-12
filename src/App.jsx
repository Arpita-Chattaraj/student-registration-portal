import { ThemeProvider } from "@emotion/react";
import theme from "./theme/theme";
import { CssBaseline } from "@mui/material";
import { RouterProvider } from "react-router-dom";
import { Studentroute } from "./routing/Studentroute"; // <-- must match export name exactly

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <RouterProvider router={Studentroute} /> {/* prop is "router", not "route" */}
    </ThemeProvider>
  );
}

export default App;
