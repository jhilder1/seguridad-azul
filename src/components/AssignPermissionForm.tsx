import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";
import { useState } from "react";
import { Permission } from "../models/Permission";

interface Props {
  open: boolean;
  onClose: () => void;
  onSubmit: (permissionId: number) => void;
  availablePermissions: Permission[];
}

const AssignPermissionForm: React.FC<Props> = ({
  open,
  onClose,
  onSubmit,
  availablePermissions,
}) => {
  const [selectedPermissionId, setSelectedPermissionId] = useState<number | "">("");

  const handleSubmit = () => {
    if (selectedPermissionId !== "") {
      onSubmit(Number(selectedPermissionId));
      setSelectedPermissionId("");
    }
  };

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>Asignar Permiso</DialogTitle>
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
                {perm.name} ({perm.method})
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancelar</Button>
        <Button onClick={handleSubmit} variant="contained">Asignar</Button>
      </DialogActions>
    </Dialog>
  );
};

export default AssignPermissionForm;
