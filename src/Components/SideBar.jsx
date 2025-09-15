import {
  Divider,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  IconButton,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import HomeIcon from "@mui/icons-material/Home";
import CreateIcon from "@mui/icons-material/Create";
import PersonIcon from "@mui/icons-material/Person";
import SettingsIcon from "@mui/icons-material/Settings";
import LogoutIcon from "@mui/icons-material/Logout";
import Brightness4Icon from "@mui/icons-material/Brightness4";
import { Brightness7 } from "@mui/icons-material";
import { useContext } from "react";
import { MainContext } from "../context/ModeContext";
import { NavLink } from "react-router-dom";
import { grey, red } from "@mui/material/colors";
import { OpenContext } from "../context/OpenContext";

export default function SideBar({ drawerWidth }) {
  let items = ["Main", "Create", "Profile", "Settings"];
  let mode = useContext(MainContext);
  let theme = useTheme();
  let open = useContext(OpenContext);

  // نعرف إذا كنا في شاشة صغيرة ولا كبيرة
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const toggleMode = () => {
    mode.setMode((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <Drawer
      variant={isMobile ? "temporary" : "permanent"}
      open={isMobile ? open.open : true}
      onClose={() => open.setOpen(false)}
      ModalProps={{ keepMounted: true }}
      sx={{
        "& .MuiDrawer-paper": {
          width: isMobile ? 190 : drawerWidth,
          boxSizing: "border-box",
        },
      }}
    >
      <SidebarContent toggleMode={toggleMode} items={items} theme={theme} />
    </Drawer>
  );
}

function SidebarContent({ toggleMode, items, theme }) {
  return (
    <>
      <Toolbar sx={{ justifyContent: "center" }}>
        <IconButton aria-label="toggle dark mode" onClick={toggleMode}>
          {theme.palette.mode === "light" ? (
            <Brightness4Icon />
          ) : (
            <Brightness7 color="warning" />
          )}
        </IconButton>
      </Toolbar>
      <Divider />
      <List>
        {items.map((text) => (
          <ListItem key={text} disablePadding>
            <ListItemButton
              component={NavLink}
              to={`/${text.toLowerCase()}`}
              sx={{
                color: "text.primary",
                "&.active": {
                  backgroundColor: grey[500],
                  fontWeight: "bold",
                  borderLeft: `4px solid ${theme.palette.primary.main}`,
                },
              }}
            >
              <ListItemIcon sx={{ color: "inherit" }}>
                {text === "Main" ? (
                  <HomeIcon />
                ) : text === "Create" ? (
                  <CreateIcon />
                ) : text === "Profile" ? (
                  <PersonIcon />
                ) : text === "Settings" ? (
                  <SettingsIcon />
                ) : null}
              </ListItemIcon>
              <ListItemText primary={text} />
            </ListItemButton>
          </ListItem>
        ))}
        <ListItem disablePadding>
          <ListItemButton
            sx={(theme) => ({
              backgroundColor: theme.palette.mode === "light" ? red[400] : red[900],
              "&:hover": {
                backgroundColor: theme.palette.mode === "light" ? red[500] : red[800],
              },
            })}
          >
            <ListItemIcon>
              <LogoutIcon />
            </ListItemIcon>
            <ListItemText primary="Logout" />
          </ListItemButton>
        </ListItem>
      </List>
    </>
  );
}
