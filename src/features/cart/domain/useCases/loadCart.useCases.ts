import type { CartItem, CartRepository } from "../types";

export async function loadCartUseCase(repository: CartRepository): Promise<CartItem[]> {
  return repository.getCart();
}
