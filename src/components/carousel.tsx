// "use client";
// import { useContext, useState } from "react";
// import Image from "next/image";
// import Link from "next/link";
// import { toast } from "sonner";
// import { DataContext } from "@/providers/context-api";
// import { Button } from "@/primitives/button";

// interface Rating {
//   rate: number;
//   count: number;
// }

// interface Item {
//   quantity: number;
//   id: number;
//   price: number;
//   rating: Rating;
//   title: string;
//   image: string;
//   category: string;
//   description: string;
// }

// export const Carousel: React.FC<{ obj: Item }> = ({ obj }) => {
//   const {
//     setItem,
//     cartItem,
//     setCartItem,
//     cartCount,
//     setCartCount,
//   } = useContext(DataContext);
//   const [hovered, setHovered] = useState(false);

//   const handleAddToCart = (e: React.MouseEvent) => {
//     e.preventDefault();

//     const existing = cartItem.find((item) => item.id === obj.id);
//     if (existing) {
//       // Increase quantity if already in cart
//       const updatedCart = cartItem.map((item) =>
//         item.id === obj.id
//           ? { ...item, quantity: item.quantity + 1 }
//           : item
//       );
//       setCartItem(updatedCart);
//     } else {
//       // Add new item with quantity = 1
//       setCartItem([...cartItem, { ...obj, quantity: 1 }]);
//     }

//     setCartCount(cartCount + 1);

//     toast.success("Item added to cart!", {
//       position: "top-right",
//     });
//   };

//   const setData = () => {
//     setItem(obj);
//   };

//   return (
//     <>
//       <li
//         key={obj.id}
//         onClick={setData}
//         onKeyDown={setData}
//         onMouseEnter={() => setHovered(true)}
//         onMouseLeave={() => setHovered(false)}
//         className="relative aspect-square h-[30vh] max-h-[275px] w-2/3 max-w-[475px] flex-none md:w-1/3"
//       >
//         <Link href="/selected" className="relative block h-full w-full">
//           <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-lg border border-neutral-700 bg-background transition-all duration-300 hover:border-blue-600">
//             <Image
//               className="relative h-full w-full object-contain duration-300 hover:scale-105"
//               src={obj?.image}
//               alt={obj.title}
//               width={200}
//               height={200}
//             />
//             <div className="absolute bottom-2 left-4 mr-4 flex h-[40px] flex-row justify-around gap-2 rounded-full border border-gray-200 p-2 backdrop-blur-md dark:bg-black/70">
//               <h3 className="line-clamp-1 text-pretty font-semibold text-sm">
//                 ABT products
//               </h3>
//               <p className="flex flex-none items-center rounded-full bg-blue-600 p-1 font-semibold text-white text-xs">
//                 ${obj?.price} USD
//               </p>
//             </div>

//             {/* Add to Cart button shown on hover */}
//             {hovered && (
//               <Button
//                 onClick={handleAddToCart}
//                 className="absolute top-2 right-2 z-10 rounded-md bg-blue-600 px-3 py-1 font-semibold text-white text-xs shadow-md transition-all duration-300 hover:bg-blue-700"
//               >
//                 Add to Cart
//               </Button>
//             )}
//           </div>
//         </Link>
//       </li>
//     </>
//   );
// };

"use client";
import { Button } from "@/primitives/button";
import { DataContext } from "@/providers/context-api";
import { Heart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useContext, useState } from "react";
import { toast } from "sonner";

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

export const Carousel: React.FC<{ obj: Item }> = ({ obj }) => {
  const {
    setItem,
    cartItem,
    setCartItem,
    cartCount,
    setCartCount,
    wishlistItem,
    setWishlistItem,
    setWishlistCount,
  } = useContext(DataContext);

  const [hovered, setHovered] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    const existing = cartItem.find((item) => item.id === obj.id);
    if (existing) {
      const updatedCart = cartItem.map((item) =>
        item.id === obj.id ? { ...item, quantity: item.quantity + 1 } : item
      );
      setCartItem(updatedCart);
    } else {
      setCartItem([...cartItem, { ...obj, quantity: 1 }]);
    }

    setCartCount(cartCount + 1);
    toast.success("Item added to cart!", { position: "bottom-right" });
  };

  const handleAddToWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    const exists = wishlistItem.some((item) => item.id === obj.id);
    if (!exists) {
      const updatedWishlist = [...wishlistItem, obj];
      setWishlistItem(updatedWishlist);
      setWishlistCount(updatedWishlist.length);
      toast.success("Added to wishlist!", { position: "bottom-right" });
    } else {
      toast("Already in wishlist", { position: "bottom-right" });
    }

    console.log("Wishlist:", wishlistItem);
  };

  const setData = () => {
    setItem(obj);
  };

  return (
    // biome-ignore lint/a11y/useKeyWithClickEvents: <explanation>
    <li
      key={obj.id}
      onClick={setData}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative aspect-square h-[30vh] max-h-[275px] w-2/3 max-w-[475px] flex-none md:w-1/3"
    >
      <Link href="/selected" className="relative block h-full w-full">
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-lg border border-neutral-700 bg-background transition-all duration-300 hover:border-blue-600">
          <Image
            className="relative h-full w-full object-contain duration-300 hover:scale-105"
            src={obj.image}
            alt={obj.title}
            width={200}
            height={200}
          />

          <div className="absolute bottom-2 left-4 mr-4 flex h-[40px] flex-row justify-around gap-2 rounded-full border border-gray-200 p-2 backdrop-blur-md dark:bg-black/70">
            <h3 className="line-clamp-1 text-pretty font-semibold text-sm">
              ABT products
            </h3>
            <p className="flex flex-none items-center rounded-full bg-blue-600 p-1 font-semibold text-white text-xs">
              ${obj.price} USD
            </p>
          </div>

          {hovered && (
            <>
              <Button
                onClick={handleAddToCart}
                className="absolute top-2 right-2 z-10 rounded-md bg-blue-600 px-3 py-1 font-semibold text-white text-xs shadow-md transition-all duration-300 hover:bg-blue-700"
              >
                Add to Cart
              </Button>
              <Button
                onClick={handleAddToWishlist}
                className="absolute top-2 left-2 z-10 rounded-full bg-white/90 p-2 text-lg text-pink-600 shadow-md hover:bg-pink-200"
              >
                <Heart />
              </Button>
            </>
          )}
        </div>
      </Link>
    </li>
  );
};
