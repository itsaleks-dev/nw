import { createAuthService } from "./auth.service";
import { createCartService } from "./cart.service";
import { createSearchService } from "./search.service";

export const appServices = {
  auth: createAuthService(),
  cart: createCartService(),
  search: createSearchService(),
};
