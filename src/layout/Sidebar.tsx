import { Box, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
const sidebarItems = [
  { name: "Dashboard", path: "/admin/dashboard" },
  { name: "News", path: "/admin/news" },
  { name: "Category", path: "/admin/category" },
  { name: "Users", path: "/admin/users" },
];
const Sidebar = () => {
  const navigate = useNavigate();
  return (
    <>
      <Box
        sx={{
          width: "20%",
          height: "100vh",
          backgroundColor: "yellow",
          display: "flex",
          flexDirection: "column",
          gap: "10px",
        }}
      >
        {sidebarItems?.map((item) => (
          <Typography
            key={item.path}
            onClick={() => navigate(`${item.path}`)}
            sx={{ cursor: "pointer" }}
          >
            {item.name}
          </Typography>
        ))}
      </Box>
    </>
  );
};

export default Sidebar;
