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
  Avatar,
  Stack,
} from "@mui/material";
import { userService } from "../services/userService";
import api from "../api/api"; // ¡IMPORTANTE: usa api directamente!
import GenericTable from "../components/GenericTable";
import { User } from "../models/User";
import { useOutletContext } from "react-router-dom";

const userColumns = ["id", "name", "email"];
const userActions = [
  { name: "ver", label: "Ver perfil", color: "info" },
  { name: "editar", label: "Modificar perfil", color: "primary" },
  { name: "crear", label: "Crear perfil", color: "success" },
];

const UserProfilesPage = () => {
  const { tableStyle } = useOutletContext<{ tableStyle: "material" | "bootstrap" | "tailwind" }>();
  const [users, setUsers] = useState<User[]>([]);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [form, setForm] = useState<{
    id?: number;
    phone: string;
    photo: File | null;
    preview: string;
    exists: boolean;
  }>({
    id: undefined,
    phone: "",
    photo: null,
    preview: "",
    exists: false,
  });
  const [mode, setMode] = useState<"view" | "edit" | "create">("view");

  const fetchUsers = async () => {
    try {
      const res = await userService.getUsers();
      setUsers(res);
    } catch (error) {
      console.error("Error al cargar usuarios:", error);
    }
  };
const fetchProfile = async (userId: number) => {
  try {
    const res = await api.get(`/profiles/user/${userId}`);
    if (res.data && res.data.id) {
      const photoUrl = res.data.photo
        ? `${import.meta.env.VITE_API_BASE_URL}/${res.data.photo}` // CORREGIDO
        : "";

      setForm({
        id: res.data.id,
        phone: res.data.phone ?? "",
        photo: null,
        preview: photoUrl,
        exists: true,
      });
    } else {
      resetForm();
    }
  } catch (err) {
    console.error("Error al cargar perfil:", err);
    resetForm();
  }
};

  const resetForm = () => {
    setForm({
      id: undefined,
      phone: "",
      photo: null,
      preview: "",
      exists: false,
    });
  };

  const handleUserAction = async (action: string, user: User) => {
    setSelectedUser(user);
    if (action === "crear") {
      resetForm();
      setMode("create");
      return;
    }
    await fetchProfile(user.id);
    setMode(action === "ver" ? "view" : "edit");
  };

  // ELIMINAMOS profileService → usamos api directamente
  const handleSave = async () => {
    const phoneValue = (form.phone || "").trim();
    if (!phoneValue) {
      alert("El teléfono es obligatorio");
      return;
    }

    const formData = new FormData();
    formData.append("phone", phoneValue);
    if (form.photo && form.photo.size > 0) {
      formData.append("photo", form.photo, form.photo.name);
    }

    // DEPURACIÓN FINAL
    console.log("FormData que se envía:");
    for (const [k, v] of formData.entries()) {
      if (v instanceof File) {
        console.log(k, v.name, v.size, "bytes");
      } else {
        console.log(k, v);
      }
    }

    try {
      let response;
      if (mode === "edit" && form.id) {
        response = await api.put(`/profiles/${form.id}`, formData);
      } else if (mode === "create" && selectedUser) {
        response = await api.post(`/profiles/user/${selectedUser.id}`, formData);
      }

      console.log("Respuesta del servidor:", response?.data);
      alert("Perfil guardado con éxito");
      await fetchUsers();
      setSelectedUser(null);
    } catch (error: any) {
      console.error("Error completo:", error);
      console.error("Respuesta del servidor:", error.response?.data);
      alert(`Error: ${error.response?.data?.message || "Falló el envío"}`);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Gestión de Perfiles por Usuario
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

      {selectedUser && (
        <Dialog open onClose={() => setSelectedUser(null)} fullWidth maxWidth="sm">
          <DialogTitle>
            {mode === "view"
              ? `Perfil de ${selectedUser.name}`
              : mode === "edit"
                ? `Editar perfil`
                : `Crear perfil para ${selectedUser.name}`}
          </DialogTitle>
          <DialogContent>
            <Stack spacing={2} alignItems="center" sx={{ mt: 1 }}>
              <Avatar
                src={form.preview || (form.photo ? URL.createObjectURL(form.photo) : "")}
                sx={{ width: 100, height: 100 }}
                alt="Foto"
              />
              <TextField
                label="Teléfono"
                value={form.phone || ""}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                fullWidth
                disabled={mode === "view"}
                placeholder="+1234567890"
              />
              {mode !== "view" && (
                <Button variant="outlined" component="label" fullWidth>
                  {form.photo ? `Cambiar (${form.photo.name})` : "Seleccionar foto"}
                  <input
                    type="file"
                    accept="image/*"
                    hidden
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        console.log("Archivo seleccionado:", file.name, file.size);
                        setForm({
                          ...form,
                          photo: file,
                          preview: URL.createObjectURL(file),
                        });
                      }
                    }}
                  />
                </Button>
              )}
            </Stack>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setSelectedUser(null)}>Cerrar</Button>
            {mode !== "view" && (
              <Button onClick={handleSave} variant="contained" color="primary">
                Guardar
              </Button>
            )}
          </DialogActions>
        </Dialog>
      )}
    </Box>
  );
};

export default UserProfilesPage;