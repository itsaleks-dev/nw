import { ENV } from "@/shared/config";

import type { IAuthRepository } from "@/features/auth/domain/repositories/authRepository.interface";
import type { AuthSession } from "@/features/auth/domain/entities/authSession.entity";

import { USER_ROLES, type User } from "@/entities/user";

export class RealAuthRepository implements IAuthRepository {
  private BASE_URL = ENV.API_URL;

  async login(email: string, password: string): Promise<AuthSession> {
    console.warn("[RealAuthRepository] login() — used stub backend");

    const user: User = {
      id: "stub-1",
      name: "Demo User",
      email,
      role: USER_ROLES.USER,
      cart: [],
      wishlist: [],
    };

    const token = "stub-real-token";

    return { user, token };
  }

  async register(
    name: string,
    phone: string,
    email: string,
    password: string
  ): Promise<AuthSession> {
    console.warn("[RealAuthRepository] register() — used stub backend");

    const user: User = {
      id: "stub-registered",
      name,
      email,
      role: USER_ROLES.USER,
      cart: [],
      wishlist: [],
    };

    const token = "stub-real-token";

    return { user, token };
  }

  async logout(): Promise<void> {
    console.warn("[RealAuthRepository] logout() — used stub backend");
  }
}
