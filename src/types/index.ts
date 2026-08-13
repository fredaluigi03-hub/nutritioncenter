export interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number;
  category: "pacchetto" | "prodotto";
  /** percorso immagine reale; stringa vuota se non disponibile (nessuna foto prodotto ancora) */
  image: string;
  /** solo prodotti fisici: forma/colore per il gradiente placeholder quando `image` è vuota */
  shape?: "tub" | "bar" | "pouch";
  color?: string;
  /** solo prodotti fisici */
  stock?: number;
  /** solo pacchetti */
  features?: string[];
  /** solo pacchetti, es. "30 giorni" */
  duration?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface DemoUser {
  id: string;
  name: string;
  surname: string;
  email: string;
  phone: string;
  avatar: string;
}

export interface Order {
  id: string;
  date: string; // ISO
  items: CartItem[];
  total: number;
}

export type BookingGoal =
  | "Perdita peso"
  | "Aumento massa muscolare"
  | "Miglioramento performance"
  | "Benessere generale"
  | "Altro";

export interface Booking {
  id: string;
  date: string; // yyyy-MM-dd
  time: string; // HH:mm
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  birthDate: string; // yyyy-MM-dd
  goal: BookingGoal;
  notes?: string;
}
