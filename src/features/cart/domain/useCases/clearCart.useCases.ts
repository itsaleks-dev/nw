import type { CartItem, CartRepository } from "../types";

export async function clearCartUseCase(repository: CartRepository): Promise<CartItem[]> {
  return repository.clearCart();
}
