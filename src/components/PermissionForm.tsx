import React, { useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";
import Autocomplete from "@mui/material/Autocomplete";
import { useFormik } from "formik";
import * as Yup from "yup";
import { Permission } from "../models/Permission";

interface Props {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: Omit<Permission, "id">) => void;
  initialData?: Permission | null;
  availableUrls: string[];
}

const PermissionForm: React.FC<Props> = ({
  open,
  onClose,
  onSubmit,
  initialData,
  availableUrls,
}) => {
  const formik = useFormik({
    initialValues: {
      url: "",
      method: "",
      entity: "",
    },
    validationSchema: Yup.object({
      url: Yup.string().required("La URL es obligatoria"),
      method: Yup.string().required("El método es obligatorio"),
      entity: Yup.string().required("La entidad es obligatoria"),
    }),
    onSubmit: (values) => {
      onSubmit(values);
      formik.resetForm();
      onClose();
    },
    enableReinitialize: true,
  });

  useEffect(() => {
    if (initialData) {
      formik.setValues({
        url: initialData.url || "",
        method: initialData.method || "",
        entity: initialData.entity || "",
      });
    }
  }, [initialData]);

  return (
    <Dialog open={open} onClose={onClose}>
      <form onSubmit={formik.handleSubmit}>
        <DialogTitle>{initialData ? "Editar Permiso" : "Nuevo Permiso"}</DialogTitle>
        <DialogContent>
          <Autocomplete
            freeSolo
            options={availableUrls}
            value={formik.values.url}
            onChange={(_, value) => formik.setFieldValue("url", value || "")}
            onInputChange={(_, value) => formik.setFieldValue("url", value)}
            renderInput={(params) => (
              <TextField
                {...params}
                label="URL"
                name="url"
                margin="dense"
                fullWidth
                error={formik.touched.url && Boolean(formik.errors.url)}
                helperText={formik.touched.url && formik.errors.url}
              />
            )}
          />
          <FormControl fullWidth margin="dense">
            <InputLabel>Método</InputLabel>
            <Select
              name="method"
              value={formik.values.method}
              onChange={formik.handleChange}
              error={formik.touched.method && Boolean(formik.errors.method)}
              label="Método"
            >
              <MenuItem value="GET">GET</MenuItem>
              <MenuItem value="POST">POST</MenuItem>
              <MenuItem value="PUT">PUT</MenuItem>
              <MenuItem value="DELETE">DELETE</MenuItem>
            </Select>
          </FormControl>
          <TextField
            fullWidth
            margin="dense"
            label="Entidad"
            name="entity"
            value={formik.values.entity}
            onChange={formik.handleChange}
            error={formik.touched.entity && Boolean(formik.errors.entity)}
            helperText={formik.touched.entity && formik.errors.entity}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose}>Cancelar</Button>
          <Button type="submit" variant="contained">
            {initialData ? "Actualizar" : "Crear"}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default PermissionForm;
