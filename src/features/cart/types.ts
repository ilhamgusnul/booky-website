export interface CartBook {
  id: number;
  title: string;
  coverImage: string;
  author?: { id: number; name: string };
  category?: { id: number; name: string };
}

export interface CartItem {
  id: number;
  book: CartBook;
  addedAt: string;
}

export interface CartResponse {
  success: boolean;
  message: string;
  data: {
    cartId: number;
    items: CartItem[];
    itemCount: number;
  };
}

export interface CheckoutUser {
  name: string;
  email: string;
  nomorHandphone: string;
}

export interface CheckoutItem {
  id: number;
  book: CartBook;
}

export interface CheckoutPayloadResponse {
  success: boolean;
  message: string;
  data: {
    user: CheckoutUser;
    items: CheckoutItem[];
  };
}
