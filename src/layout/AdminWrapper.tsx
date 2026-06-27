import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import { Box, Stack } from "@mui/material";

function AdminWrapper() {
  return (
    <>
      <Stack>
        <Navbar />
        <Box sx={{ display: "flex", flexDirection: "row" }}>
          <Sidebar />
          <Box sx={{ p: 4, width: "100%" }}>
            <Outlet />
          </Box>
        </Box>
      </Stack>
    </>
  );
}

export default AdminWrapper;
