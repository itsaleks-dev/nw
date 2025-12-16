import { createAuthService } from "./auth.service";
import { createCartService } from "./cart.service";

export const appServices = {
  auth: createAuthService(),
  cart: createCartService(),
};
