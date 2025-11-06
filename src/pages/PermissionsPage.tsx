import { useEffect, useState } from "react";
import { Permission } from "../models/Permission";
import { permissionService } from "../services/permissionService";
import GenericTable from "../components/GenericTable";
import PermissionForm from "../components/PermissionForm";
import { useOutletContext } from "react-router-dom";

const PermissionsPage = () => {
  const { tableStyle } = useOutletContext<{ tableStyle: "material" | "bootstrap" | "tailwind" }>();
  const [permissions, setPermissions] = useState<Permission[]>([]);
  const [openForm, setOpenForm] = useState(false);
  const [selectedPermission, setSelectedPermission] = useState<Permission | null>(null);

  // ✅ Lista de rutas disponibles en el proyecto
  const availableUrls = [
    "/users",
    "/users/:id",
    "/roles",
    "/roles/:id",
    "/permissions",
    "/permissions/:id",
    "/login",
    "/logout",
    "/dashboard",
  ];

  const fetchPermissions = async () => {
    const response = await permissionService.getAll();
    setPermissions(response.data);
  };

  useEffect(() => {
    fetchPermissions();
  }, []);

  const handleAction = (action: string, permission: Permission) => {
    if (action === "edit") {
      setSelectedPermission(permission);
      setOpenForm(true);
    }
    if (action === "delete") {
      permissionService.delete(permission.id).then(fetchPermissions);
    }
  };

  const handleSubmit = async (data: Omit<Permission, "id">) => {
    if (selectedPermission) {
      await permissionService.update(selectedPermission.id, data);
    } else {
      await permissionService.create(data);
    }
    setOpenForm(false);
    setSelectedPermission(null);
    fetchPermissions();
  };

  return (
    <>
      <h2>Gestión de Permisos</h2>
      <button onClick={() => { setSelectedPermission(null); setOpenForm(true); }}>
        Crear nuevo permiso
      </button>
      <GenericTable
        data={permissions}
        columns={["id", "entity", "method"]}
        actions={[
          { name: "edit", label: "Editar" },
          { name: "delete", label: "Eliminar", color: "error" },
        ]}
        onAction={handleAction}
        styleType={tableStyle}
      />
      <PermissionForm
        open={openForm}
        onClose={() => setOpenForm(false)}
        onSubmit={handleSubmit}
        initialData={selectedPermission}
        availableUrls={availableUrls} // ✅ se pasa como prop
      />
    </>
  );
};

export default PermissionsPage;
