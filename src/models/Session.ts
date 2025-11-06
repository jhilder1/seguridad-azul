export interface Session {
  id: string;             // UUID o identificador único
  token: string;          // JWT o token de sesión
  expiracion: string;     // Fecha de expiración en formato ISO (datetime)
  facode: string;         // Código de autenticación de segundo factor
  state: string;          // Estado de la sesión (ej. "active", "expired", "revoked")
}
