import { type Order, type OrderItem, type DeliveryInfo, OrderStatus } from "@/entities/order";
import type { User } from "@/entities/user";
import { USER_ROLES } from "@/entities/user";
import { ensureAdmin, ensureNotGuest, ensureAdminOrOwner } from "@/entities/user";
import { calcTotal } from "@/entities/order";

import { wait } from "@/shared/lib";

let orders: Order[] = [];

export function __resetOrders(data?: Order[]) {
  orders = data ?? [];
}

export const ordersApi = {
  async createOrder(
    items: OrderItem[],
    delivery: DeliveryInfo,
    user: User,
    comment?: string
  ): Promise<Order> {
    await wait();
    ensureNotGuest(user, "Для оформлення замовлення потрібна авторизація");

    if (!items.length) {
      throw new Error("Кошик порожній");
    }

    const total = calcTotal(items);
    const now = new Date().toISOString();

    const order: Order = {
      id: `o-${Date.now()}`,
      userId: user.id,
      items,
      total,
      status: OrderStatus.Pending,
      createdAt: now,
      updatedAt: now,
      delivery,
      comment,
    };

    orders.push(order);
    return order;
  },

  async getOrdersByUser(user: User): Promise<Order[]> {
    await wait();
    if (user.role === USER_ROLES.ADMIN) {
      return orders;
    }
    return orders.filter((o) => o.userId === user.id);
  },

  async getOrderById(id: string, user: User): Promise<Order | undefined> {
    await wait();
    const order = orders.find((o) => o.id === id);
    if (!order) return undefined;

    ensureAdminOrOwner(user, order.userId, "Недостатньо прав для перегляду / зміни замовлення");

    return order;
  },

  async getAllOrders(admin: User): Promise<Order[]> {
    await wait();
    ensureAdmin(admin);
    return orders;
  },

  async updateStatus(id: string, status: OrderStatus, admin: User): Promise<Order> {
    await wait();
    ensureAdmin(admin);

    const order = orders.find((o) => o.id === id);
    if (!order) throw new Error("Замовлення не знайдено");

    order.status = status;
    order.updatedAt = new Date().toISOString();

    return order;
  },
};
