export type Product = {
  id: string;
  name: string;
  price: number;
  image?: string;
  imageURL?: string;
  category?: string;
  description?: string;
  [key: string]: any;
}

export type CartItem = Product & {
  quantity: number;
}