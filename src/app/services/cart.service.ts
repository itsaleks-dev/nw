import { CartApiAdapter } from "@/features/cart/infrastructure";
import {
  loadCartUseCase,
  addToCartUseCase,
  removeFromCartUseCase,
  clearCartUseCase,
  type AddToCartPayload,
  type RemoveFromCartPayload,
} from "@/features/cart/domain";

export function createCartService() {
  const repository = new CartApiAdapter();

  return {
    fetchCart: () => loadCartUseCase(repository),

    addToCart: (payload: AddToCartPayload) => addToCartUseCase(repository, payload),

    removeFromCart: (payload: RemoveFromCartPayload) => removeFromCartUseCase(repository, payload),

    clearCart: () => clearCartUseCase(repository),
  };
}
