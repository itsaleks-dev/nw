export type { User, UserRole, CartItem } from "./model/types";
export { USER_ROLES, GUEST_USER } from "./model/types";

export { ensureAdmin, ensureLogged, ensureNotGuest, ensureAdminOrOwner } from "./model/guards";
