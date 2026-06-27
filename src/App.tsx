import { RouterProvider } from "react-router-dom";
import "./App.css";
import Routes from "./routes/Routes";
import { CssBaseline, ThemeProvider } from "@mui/material";
import theme from "./theme/theme";
const App = () => {
  return (
    <>
      <ThemeProvider theme={theme}>
        <CssBaseline/>  
        <RouterProvider router={Routes} />
      </ThemeProvider>
    </>
  );
};

export default App;
