export interface Permission {
  id: number;
  url: string;
  method: string;
  entity: string; // ✅ campo obligatorio para el backend
}
