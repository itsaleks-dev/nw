import { USER_ROLES } from "./types";
import type { User } from "./types";

export function ensureAdmin(user: User): void {
  if (user.role !== USER_ROLES.ADMIN) {
    throw new Error("Доступ заборонено: потрібні права адміністратора");
  }
}

export function ensureLogged(user: User, message = "Необхідно увійти в систему"): void {
  if (!user || user.role === USER_ROLES.GUEST) {
    throw new Error(message);
  }
}

export function ensureNotGuest(
  user: User,
  message = "Тільки авторизовані користувачі можуть виконувати цю дію"
): void {
  if (user.role === USER_ROLES.GUEST) {
    throw new Error(message);
  }
}

export function ensureAdminOrOwner(
  user: User,
  ownerId: string,
  message = "Недостатньо прав"
): void {
  if (user.role === USER_ROLES.ADMIN) return;

  if (user.id !== ownerId) {
    throw new Error(message);
  }
}
