import { AuthService } from "@/features/auth/application/services/auth.service";
import { FakeAuthRepository } from "@/features/auth/infrastructure/repositories/fakeAuth.repository";

export function createAuthService() {
  const repository = new FakeAuthRepository();
  return new AuthService(repository);
}
