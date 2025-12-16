export enum OrderStatus {
  Pending = "pending",
  Paid = "paid",
  Shipped = "shipped",
  Completed = "completed",
  Cancelled = "cancelled",
}

export enum DeliveryMethod {
  Warehouse = "warehouse",
  Postomat = "postomat",
  Courier = "courier",
}

export type OrderItem = {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  total: number;
};

export type RecipientBase = {
  firstName: string;
  lastName: string;
  middleName?: string;
  phone: string;
};

export type WarehouseDelivery = RecipientBase & {
  method: DeliveryMethod.Warehouse;
  city: string;
  warehouse: string;
};

export type PostomatDelivery = RecipientBase & {
  method: DeliveryMethod.Postomat;
  city: string;
  postomat: string;
  address: string;
};

export type CourierDelivery = RecipientBase & {
  method: DeliveryMethod.Courier;
  city: string;
  address: string;
};

export type DeliveryInfo = WarehouseDelivery | PostomatDelivery | CourierDelivery;

export type Order = {
  id: string;
  userId: string | "guest";
  items: OrderItem[];
  total: number;
  status: OrderStatus;
  createdAt: string;
  updatedAt: string;
  delivery: DeliveryInfo;
  comment?: string;
};
