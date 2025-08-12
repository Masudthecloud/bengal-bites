// Shared TypeScript types for Bengal Bites

export type Item = {
  id: number;
  name: string;
  price: number;
};

export type OrderItem = {
  id: number;
  orderId: number;
  itemId: number;
  quantity: number;
  item: Item;
};

export type Order = {
  id: number;
  createdAt: string;
  items: OrderItem[];
  total: number;
  customerName?: string;
  paymentMethod?: string;
};

export type Expense = {
  id: number;
  name: string;
  category?: string;
  amount: number;
  createdAt: string;
};
