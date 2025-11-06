import { useEffect, useState } from "react";
import {
  Typography,
  Box,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  MenuItem,
  Select,
  InputLabel,
  FormControl,
} from "@mui/material";
import { userService } from "../services/userService";
import { sessionService } from "../services/sessionService";
import GenericTable from "../components/GenericTable";
import { User } from "../models/User";
import { useOutletContext } from "react-router-dom";

const userColumns = ["id", "name", "email"];
const sessionColumns = ["id", "token", "expiracion", "facode", "state"];

const userActions = [
  { name: "crear", label: "Crear sesión", color: "success" },
  { name: "ver", label: "Ver sesiones", color: "primary" },
];

const sessionActions = [
  { name: "delete", label: "Eliminar", color: "error" },
];

const formatDateForBackend = (input: string) => {
  const date = new Date(input);
  const pad = (n: number) => n.toString().padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
};

const formatDateForDisplay = (input: string) => {
  const parsed = Date.parse(input);
  if (isNaN(parsed)) return "Fecha inválida";
  return new Date(parsed).toLocaleString("es-CO", {
    dateStyle: "short",
    timeStyle: "short",
  });
};

const generateToken = () =>
  Math.random().toString(36).substring(2, 10) + Date.now().toString(36);

const generateFACode = () =>
  Math.floor(100000 + Math.random() * 900000).toString();

const UserSessionsPage = () => {
  const { tableStyle } = useOutletContext<{ tableStyle: "material" | "bootstrap" | "tailwind" }>();
  const [users, setUsers] = useState<User[]>([]);
  const [selectedUserForCreate, setSelectedUserForCreate] = useState<User | null>(null);
  const [selectedUserForView, setSelectedUserForView] = useState<User | null>(null);
  const [sessions, setSessions] = useState<any[]>([]);
  const [expiracion, setExpiracion] = useState("");
  const [state, setState] = useState("");

  const fetchUsers = async () => {
    const res = await userService.getUsers();
    setUsers(res);
  };

  const fetchSessions = async (userId: number) => {
    const res = await sessionService.getByUser(userId);
    const formatted = res.data.map((s: any) => ({
      id: s.id.slice(0, 8) + "…",
      token: s.token,
      expiracion: formatDateForDisplay(s.expiration),
      facode: s.FACode,
      state: s.state,
    }));
    setSessions(formatted);
  };

  const handleUserAction = async (action: string, user: User) => {
    if (action === "crear") {
      setSelectedUserForCreate(user);
    }
    if (action === "ver") {
      setSelectedUserForView(user);
      await fetchSessions(user.id);
    }
  };

  const handleSessionAction = async (action: string, item: any) => {
    if (action === "delete") {
      await sessionService.delete(item.id);
      if (selectedUserForView) {
        await fetchSessions(selectedUserForView.id);
      }
    }
  };

  const handleCreate = async () => {
    if (!state.trim() || !expiracion) {
      alert("Todos los campos son obligatorios");
      return;
    }

    const token = generateToken();
    const facode = generateFACode();

    if (selectedUserForCreate) {
      await sessionService.create(selectedUserForCreate.id, {
        token,
        expiracion: formatDateForBackend(expiracion),
        facode,
        state,
      });
      setExpiracion("");
      setState("");
      setSelectedUserForCreate(null);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Gestión de Sesiones por Usuario
      </Typography>

      <Typography variant="h6" sx={{ mt: 2, mb: 1 }}>
        Usuarios
      </Typography>
      <GenericTable
        data={users}
        columns={userColumns}
        actions={userActions}
        onAction={handleUserAction}
        styleType={tableStyle}
      />

      {selectedUserForCreate && (
        <Dialog open onClose={() => setSelectedUserForCreate(null)} fullWidth>
          <DialogTitle>Crear sesión para {selectedUserForCreate.name}</DialogTitle>
          <DialogContent>
            <TextField
              label="Expiración"
              type="datetime-local"
              value={expiracion}
              onChange={(e) => setExpiracion(e.target.value)}
              fullWidth
              margin="dense"
            />
            <FormControl fullWidth margin="dense">
              <InputLabel>Estado</InputLabel>
              <Select
                value={state}
                label="Estado"
                onChange={(e) => setState(e.target.value)}
              >
                <MenuItem value="activo">Activo</MenuItem>
                <MenuItem value="inactivo">Inactivo</MenuItem>
                <MenuItem value="en proceso">En proceso</MenuItem>
                <MenuItem value="suspendido">Suspendido</MenuItem>
              </Select>
            </FormControl>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setSelectedUserForCreate(null)}>Cancelar</Button>
            <Button onClick={handleCreate} variant="contained">
              Guardar
            </Button>
          </DialogActions>
        </Dialog>
      )}

      {selectedUserForView && (
        <>
          <Typography variant="h6" sx={{ mt: 4 }}>
            Sesiones activas de {selectedUserForView.name}
          </Typography>
          <GenericTable
            data={sessions}
            columns={sessionColumns}
            actions={sessionActions}
            onAction={handleSessionAction}
          />
        </>
      )}
    </Box>
  );
};

export default UserSessionsPage;
