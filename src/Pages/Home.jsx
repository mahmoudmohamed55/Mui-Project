import { Box } from "@mui/material";
import { Outlet } from "react-router-dom";
import NavBar from "../Components/AppBar";
import SideBar from "../Components/SideBar";
import { useContext } from "react";
import { OpenContext } from "../context/OpenContext";

const Home = () => {
  const drawerWidth = 240;
  let open = useContext(OpenContext);

  return (
    <Box sx={{ display: "flex" }}>
      {/* NavBar */}
      <NavBar drawerWidth={drawerWidth} />

      {/* SideBar */}
      <SideBar drawerWidth={drawerWidth} />

      {/* Main Content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          mt: { xs: 7, sm: 10 },
          opacity: open.open ? 0.5 : 1,
          transition: "opacity 0.3s ease-in-out",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "calc(100vh - 64px)",

         
          ml: { xs: 0, sm: `${drawerWidth}px` },
          width: { xs: "100%", sm: `calc(100% - ${drawerWidth}px)` },
        }}
      >
        <Outlet />
      </Box>
    </Box>
  );
};

export default Home;
