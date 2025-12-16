import type { User } from "@/entities/user";

export interface AuthSession {
  user: User;
  token: string;
}
