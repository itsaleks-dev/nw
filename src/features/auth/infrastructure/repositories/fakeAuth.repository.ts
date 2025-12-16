import { getUsersApi } from "@/app/fakeApi";

import type { IAuthRepository } from "../../domain/repositories/authRepository.interface";
import type { AuthSession } from "../../domain/entities/authSession.entity";

const MIN_PASSWORD_LENGTH = 6;

export class FakeAuthRepository implements IAuthRepository {
  private api = getUsersApi();

  async login(email: string, password: string): Promise<AuthSession> {
    if (!password || password.length < MIN_PASSWORD_LENGTH) {
      throw new Error("Пароль має містити мінімум 6 символів");
    }

    const user = await this.api.loginByEmail(email);
    const token = `fake-${user.id}-${Date.now()}`;

    return {
      user: {
        ...user,
        wishlist: user.wishlist ?? [],
      },
      token,
    };
  }

  async register(
    name: string,
    phone: string,
    email: string,
    password: string
  ): Promise<AuthSession> {
    if (!password || password.length < MIN_PASSWORD_LENGTH) {
      throw new Error("Пароль має містити мінімум 6 символів");
    }

    const user = await this.api.publicRegister(name, email, password);
    const token = `fake-${user.id}-${Date.now()}`;

    return { user, token };
  }

  async logout(): Promise<void> {
    await this.api.logout();
  }
}
