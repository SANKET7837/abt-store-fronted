"use client";
import { type ReactNode, createContext, useState } from "react";

interface Rating {
  rate: number;
  count: number;
}

interface Item {
  quantity: number;
  id: number;
  price: number;
  rating: Rating;
  title: string;
  image: string;
  category: string;
  description: string;
}

interface DataContextType {
  item: Item | null;
  setItem: React.Dispatch<React.SetStateAction<Item | null>>;
  wishItem: Item[];
  setWishItem: React.Dispatch<React.SetStateAction<Item[]>>;
  cartItem: Item[];
  setCartItem: React.Dispatch<React.SetStateAction<Item[]>>;
  remove: number;
  setRemove: React.Dispatch<React.SetStateAction<number>>;
  wishCount: number;
  setWishCount: React.Dispatch<React.SetStateAction<number>>;
  cartCount: number;
  setCartCount: React.Dispatch<React.SetStateAction<number>>;
  email: string;
  setEmail: React.Dispatch<React.SetStateAction<string>>;
  result: Item[];
  setResult: React.Dispatch<React.SetStateAction<Item[]>>;

  // Added wishlist feature
  wishlistItem: Item[];
  setWishlistItem: React.Dispatch<React.SetStateAction<Item[]>>;
  wishlistCount: number;
  setWishlistCount: React.Dispatch<React.SetStateAction<number>>;
}

export const DataContext = createContext<DataContextType>({
  item: null,
  setItem: () => {},
  wishItem: [],
  setWishItem: () => {},
  cartItem: [],
  setCartItem: () => {},
  remove: 0,
  setRemove: () => {},
  wishCount: 0,
  setWishCount: () => {},
  cartCount: 0,
  setCartCount: () => {},
  email: "",
  setEmail: () => {},
  result: [],
  setResult: () => {},

  // New state for wishlist
  wishlistItem: [],
  setWishlistItem: () => {},
  wishlistCount: 0,
  setWishlistCount: () => {},
});

interface MyProviderProps {
  children: ReactNode;
}

export const MyProvider: React.FC<MyProviderProps> = ({ children }) => {
  const [item, setItem] = useState<Item | null>(null);
  const [wishItem, setWishItem] = useState<Item[]>([]);
  const [cartItem, setCartItem] = useState<Item[]>([]);
  const [remove, setRemove] = useState<number>(0);
  const [wishCount, setWishCount] = useState<number>(0);
  const [cartCount, setCartCount] = useState<number>(0);
  const [email, setEmail] = useState<string>("");
  const [result, setResult] = useState<Item[]>([]);

  // Wishlist state
  const [wishlistItem, setWishlistItem] = useState<Item[]>([]);
  const [wishlistCount, setWishlistCount] = useState<number>(0);

  return (
    <DataContext.Provider
      value={{
        item,
        setItem,
        wishItem,
        setWishItem,
        cartItem,
        setCartItem,
        remove,
        setRemove,
        wishCount,
        setWishCount,
        cartCount,
        setCartCount,
        email,
        setEmail,
        result,
        setResult,
        wishlistItem,
        setWishlistItem,
        wishlistCount,
        setWishlistCount,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

// context-api.tsx
// context-api.tsx
// "use client";

// import { createContext, useState, type ReactNode } from "react";

// interface Rating {
//   rate: number;
//   count: number;
// }

// interface Item {
//   id: number;
//   price: number;
//   rating: Rating;
//   title: string;
//   image: string;
//   category: string;
//   description: string;
//   color?: string;
//   size?: string;
// }

// interface DataContextType {
//   wishItem: Item[];
//   setWishItem: React.Dispatch<React.SetStateAction<Item[]>>;
//   cartItem: Item[];
//   setCartItem: React.Dispatch<React.SetStateAction<Item[]>>;
//   wishCount: number;
//   setWishCount: React.Dispatch<React.SetStateAction<number>>;
//   cartCount: number;
//   setCartCount: React.Dispatch<React.SetStateAction<number>>;
// }

// export const DataContext = createContext<DataContextType>({
//   wishItem: [],
//   setWishItem: () => {},
//   cartItem: [],
//   setCartItem: () => {},
//   wishCount: 0,
//   setWishCount: () => {},
//   cartCount: 0,
//   setCartCount: () => {},
// });

// interface MyProviderProps {
//   children: ReactNode;
// }

// export const MyProvider: React.FC<MyProviderProps> = ({ children }) => {
//   const [wishItem, setWishItem] = useState<Item[]>([]);
//   const [cartItem, setCartItem] = useState<Item[]>([]);
//   const [wishCount, setWishCount] = useState<number>(0);
//   const [cartCount, setCartCount] = useState<number>(0);

//   return (
//     <DataContext.Provider
//       value={{
//         wishItem,
//         setWishItem,
//         cartItem,
//         setCartItem,
//         wishCount,
//         setWishCount,
//         cartCount,
//         setCartCount,
//       }}
//     >
//       {children}
//     </DataContext.Provider>
//   );
// };
