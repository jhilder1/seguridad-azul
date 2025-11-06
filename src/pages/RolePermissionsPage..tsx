import { useEffect, useState } from "react";
import GenericTable from "../components/GenericTable";
import { permissionService } from "../services/permissionService";
import { rolePermissionService } from "../services/rolePermissionService";
import { Role } from "../models/Role";
import { Permission } from "../models/Permission";
import { useOutletContext } from "react-router-dom";

import {
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Chip,
  Stack,
  Typography,
} from "@mui/material";
import { roleService } from "../services/roleService";

const RolePermissionsPage = () => {
  const { tableStyle } = useOutletContext<{ tableStyle: "material" | "bootstrap" | "tailwind" }>();
  const [roles, setRoles] = useState<Role[]>([]);
  const [availablePermissions, setAvailablePermissions] = useState<Permission[]>([]);
  const [selectedRoleId, setSelectedRoleId] = useState<number | null>(null);
  const [selectedPermissionId, setSelectedPermissionId] = useState<number | "">("");
  const [rolePermissionsMap, setRolePermissionsMap] = useState<Record<number, any[]>>({});

  const fetchRoles = async () => {
    const res = await roleService.getAll();
    setRoles(res.data);
  };

  const fetchPermissions = async () => {
    const res = await permissionService.getAll();
    setAvailablePermissions(res.data);
  };

  const enrichPermissions = (raw: any[]): any[] => {
    return raw.map((rp) => ({
      ...rp,
      permission:
        rp.permission ||
        availablePermissions.find((p) => p.id === rp.permission_id) ||
        null,
    }));
  };

  const fetchPermissionsForRole = async (roleId: number) => {
    const res = await rolePermissionService.getByRole(roleId);
    const enriched = enrichPermissions(res.data || []);
    setRolePermissionsMap((prev) => ({
      ...prev,
      [roleId]: enriched,
    }));
  };

  const fetchAllRolePermissions = async () => {
    const map: Record<number, any[]> = {};
    for (const role of roles) {
      const res = await rolePermissionService.getByRole(role.id);
      map[role.id] = enrichPermissions(res.data || []);
    }
    setRolePermissionsMap(map);
  };

  const handleAssign = async () => {
    if (selectedRoleId !== null && selectedPermissionId !== "") {
      const alreadyAssigned = rolePermissionsMap[selectedRoleId]?.some(
        (rp) => rp.permission?.id === selectedPermissionId
      );
      if (alreadyAssigned) {
        window.alert("Este permiso ya está asignado al rol.");
        return;
      }

      await rolePermissionService.assign({
        role_id: selectedRoleId,
        permission_id: Number(selectedPermissionId),
        startAt: new Date().toISOString(),
        endAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * 365).toISOString(),
      });
      await fetchPermissionsForRole(selectedRoleId);
      setSelectedPermissionId("");
    }
  };

  const handleRemove = async (permissionId: number) => {
    if (selectedRoleId !== null) {
      await rolePermissionService.remove(selectedRoleId, permissionId);
      await fetchPermissionsForRole(selectedRoleId);
    }
  };

  useEffect(() => {
    fetchRoles();
    fetchPermissions();
  }, []);

  useEffect(() => {
    if (roles.length > 0 && availablePermissions.length > 0) {
      fetchAllRolePermissions();
    }
  }, [roles, availablePermissions]);

  const enrichedRoles = roles.map((role) => ({
    ...role,
    permissionsLabel:
      rolePermissionsMap[role.id]?.length > 0
        ? rolePermissionsMap[role.id]
            .map((rp) => rp.permission?.entity || `Permiso #${rp.permission_id}`)
            .join(", ")
        : "Sin permisos",
  }));

  const assignedPermissions =
    selectedRoleId !== null ? rolePermissionsMap[selectedRoleId] || [] : [];

  return (
    <>
      <h2>Roles</h2>

      <GenericTable
        data={enrichedRoles}
        columns={["id", "name", "description", "permissionsLabel"]}
        actions={[
          { name: "assign", label: "Asignar permiso", color: "primary" },
        ]}
        onAction={(action, role) => {
          if (action === "assign") {
            setSelectedRoleId(role.id!);
            fetchPermissionsForRole(role.id!);
          }
        }}
        styleType={tableStyle}
      />

      <Dialog open={selectedRoleId !== null} onClose={() => setSelectedRoleId(null)}>
        <DialogTitle>Asignar permiso al rol #{selectedRoleId}</DialogTitle>
        <DialogContent>
          <FormControl fullWidth margin="dense">
            <InputLabel>Permiso</InputLabel>
            <Select
              value={selectedPermissionId}
              onChange={(e) => setSelectedPermissionId(e.target.value as number)}
              label="Permiso"
            >
              {availablePermissions.map((perm) => (
                <MenuItem key={perm.id} value={perm.id}>
                  {perm.entity}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <Typography variant="subtitle1" sx={{ mt: 2 }}>
            Permisos asignados:
          </Typography>
          <Stack direction="row" spacing={1} sx={{ flexWrap: "wrap", mt: 1 }}>
            {assignedPermissions.map((rp) => (
              <Chip
                key={rp.id}
                label={
                  rp.permission?.entity || `Permiso #${rp.permission_id}`
                }
                title={`${rp.permission?.method || ""} ${rp.permission?.url || ""}`}
                onDelete={() =>
                  handleRemove(rp.permission?.id || rp.permission_id)
                }
                color="primary"
                variant="outlined"
              />
            ))}
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setSelectedRoleId(null)}>Cerrar</Button>
          <Button
            onClick={handleAssign}
            variant="contained"
            disabled={selectedPermissionId === ""}
          >
            Asignar
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default RolePermissionsPage;
