export interface Profile {
  id: number;
  phone: string;
  photo: string | null; // ✅ puede ser URL o null si no hay imagen
}
