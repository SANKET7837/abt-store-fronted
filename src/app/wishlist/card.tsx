"use client";

import { Button } from "@/primitives/button";
import { DataContext } from "@/providers/context-api";
import { CircleX } from "lucide-react";
import { useContext } from "react";
import { toast } from "sonner";

// biome-ignore lint/suspicious/noExplicitAny: <explanation>
const WishlistCard = ({ obj = {} }: { obj: any }) => {
  const {
    setWishItem,
    wishItem = [],
    cartItem = [],
    setCartItem,
    setCartCount,
    setWishCount,
  } = useContext(DataContext);

  // Remove from wishlist
  const getRemoved = () => {
    const updatedWishlist = wishItem.filter((item) => item.id !== obj.id);
    setWishItem(updatedWishlist);
    setWishCount(updatedWishlist.length);
  };

  // Add to cart with quantity
  const addCartItem = () => {
    const alreadyExists = cartItem.some((item) => item.id === obj.id);
    if (!alreadyExists) {
      const updatedCart = [...cartItem, { ...obj, quantity: 1 }];
      setCartItem(updatedCart);
      setCartCount(updatedCart.length);
      toast("item added to cart");
    }
  };

  return (
    <div className="relative overflow-hidden rounded-lg border border-gray-200 bg-white shadow-md transition-all duration-300 hover:scale-105 hover:shadow-lg">
      <Button
        type="button"
        onClick={getRemoved}
        aria-label="Remove from Wishlist"
        className="absolute top-0 right-0 bg-white px-2 font-semibold text-2xl text-white hover:bg-white"
      >
        <CircleX color="black" />
      </Button>

      <div className="flex h-56 items-center justify-center bg-gray-100">
        {obj.image ? (
          <img
            src={obj.image}
            alt={obj.title || "Product image"}
            className="h-full w-auto object-contain"
          />
        ) : (
          <div className="text-gray-400 text-sm">No Image Available</div>
        )}
      </div>

      <div className="p-4">
        <h2 className="truncate font-semibold text-gray-800 text-lg">
          {obj.title || "Untitled Product"}
        </h2>
        <p className="mt-1 font-bold text-blue-600 text-sm">
          ${obj.price?.toFixed(2) || "0.00"} USD
        </p>

        <Button
          type="button"
          onClick={() => {
            addCartItem();
            getRemoved();
          }}
          className="mt-4 w-full rounded-md bg-blue-600 p-2 text-center font-semibold text-white hover:bg-blue-700"
        >
          Add To Cart
        </Button>
      </div>
    </div>
  );
};

export default WishlistCard;
