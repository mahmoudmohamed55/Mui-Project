import AppBar from "@mui/material/AppBar";

import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";

import { Avatar, Link, IconButton } from "@mui/material";
import photo from "../Assets/WhatsApp Image 2025-07-17 at 09.17.43_146f8085.jpg";

import { useContext } from "react";
import { OpenContext } from "../context/OpenContext";
import { Menu } from "@mui/icons-material";
export default function NavBar({ drawerWidth }) {
  let open = useContext(OpenContext);

  let toggleDrawer = () => {
    open.setOpen((prev) => !prev);
  };
  return (
    <>
      <AppBar
        position="fixed"
        sx={{
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          ml: `${drawerWidth}px`,
          zIndex: 999,
        }}
      >
        <Toolbar sx={{ bgcolor: "primary.main" }}>
          <IconButton
          className="menu-icon"
            sx={{
              display: {
                xs: "block",
                sm: "none",

                cursor: "pointer",
                fontSize: "2rem",
              },
            }}
            aria-label="menu"
            onClick={toggleDrawer}
          >
            <Menu />
          </IconButton>
          <Link
            href="/main"
            underline="none"
            color="common.white"
            sx={{
              flexGrow: 1,
              fontSize: {
                xs: "1rem",
                sm: "1.5rem",
              },
              "&:hover": {
                md: {
                  fontSize: "1.8rem",
                },
              },
              fontWeight: "bold",
              transition: "all 0.3s ease-in-out",
              color: "common.white",
            }}
          >
            My expenses
          </Link>
          <Typography
            sx={{
              mr: 2,
              fontSize: {
                xs: "0.8rem", 
                sm: "1rem", 
              },
            }}
            component="p"
          >
            Mahmoud Mohamed
          </Typography>
          <Avatar alt="" src={photo} />
        </Toolbar>
      </AppBar>
    </>
  );
}
