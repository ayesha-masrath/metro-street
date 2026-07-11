export interface OrderableItem {
  id: string;
  shopId: string;
  shopName: string;
  name: string;
  price: number;
  image?: string;
}

export interface CartItem extends OrderableItem {
  quantity: number;
}