import React from "react";
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Box,
} from "@mui/material";
import DashboardIcon from "@mui/icons-material/Dashboard";
import PeopleIcon from "@mui/icons-material/People";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";
import LockIcon from "@mui/icons-material/Lock";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import PlaylistAddCheckIcon from "@mui/icons-material/PlaylistAddCheck";
import { useNavigate } from "react-router-dom";

const Sidebar = ({
  open,
  drawerWidth,
  toggleDrawer,
}: {
  open: boolean;
  drawerWidth: number;
  toggleDrawer: () => void;
}) => {
  const navigate = useNavigate();

  return (
    <Drawer
      variant="persistent"
      anchor="left"
      open={open}
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: drawerWidth,
          boxSizing: "border-box",
          backgroundColor: "#e3f2fd", // azul claro
          color: "#0d47a1", // azul oscuro
          borderRight: "1px solid #90caf9",
        },
      }}
    >
      <List>
        <Box
          sx={{
            backgroundColor: "#bbdefb",
            borderRadius: 2,
            mx: 1,
            my: 1,
            boxShadow: 1,
          }}
        >
          <ListItem disablePadding>
            <ListItemButton onClick={() => navigate("/")}>
              <ListItemIcon sx={{ color: "#0d47a1" }}>
                <DashboardIcon />
              </ListItemIcon>
              <ListItemText primary="Dashboard" />
            </ListItemButton>
          </ListItem>
        </Box>

        <ListItem disablePadding>
          <ListItemButton onClick={() => navigate("/usuarios")}>
            <ListItemIcon sx={{ color: "#1565c0" }}>
              <PeopleIcon />
            </ListItemIcon>
            <ListItemText primary="Usuarios" />
          </ListItemButton>
        </ListItem>

        <ListItem disablePadding>
          <ListItemButton onClick={() => navigate("/permissions")}>
            <ListItemIcon sx={{ color: "#1565c0" }}>
              <AdminPanelSettingsIcon />
            </ListItemIcon>
            <ListItemText primary="Permisos" />
          </ListItemButton>
        </ListItem>

        <ListItem disablePadding>
          <ListItemButton onClick={() => navigate("/roles-permisos")}>
            <ListItemIcon sx={{ color: "#1565c0" }}>
              <PlaylistAddCheckIcon />
            </ListItemIcon>
            <ListItemText primary="Permisos por Rol" />
          </ListItemButton>
        </ListItem>

        <ListItem disablePadding>
          <ListItemButton onClick={() => navigate("/sesiones")}>
            <ListItemIcon sx={{ color: "#1565c0" }}>
              <LockIcon />
            </ListItemIcon>
            <ListItemText primary="Sesiones" />
          </ListItemButton>
        </ListItem>

        <ListItem disablePadding>
          <ListItemButton onClick={() => navigate("/perfil")}>
            <ListItemIcon sx={{ color: "#1565c0" }}>
              <AccountCircleIcon />
            </ListItemIcon>
            <ListItemText primary="Perfil" />
          </ListItemButton>
        </ListItem>
      </List>
    </Drawer>
  );
};

export default Sidebar;
