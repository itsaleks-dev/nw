import { AuthService } from "@/features/auth";
import { FakeAuthRepository } from "@/features/auth";

export function createAuthService() {
  const repository = new FakeAuthRepository();
  return new AuthService(repository);
}
