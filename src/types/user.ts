export type UserRole = "CUSTOMER" | "ORGANIZER";

export interface LoginResponse {
  accessToken: string;
  user: {
    id: number;
    email: string;
    role: UserRole;
  };
}
export interface User {
  email: string;
  objectId: string;
  userToken: string;
}
