"use client";

import { Carouselobj } from "@/components/carouselobj";
import { getData } from "@/components/service";
import { Button } from "@/primitives/button";
import { DataContext } from "@/providers/context-api";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, ArrowRight, Plus } from "lucide-react";
import { useContext, useEffect, useState } from "react";
import { toast } from "sonner";
import { Info } from "./info";

export const Selected = () => {
  const { item, cartItem, setCartItem, setCartCount } = useContext(DataContext);
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);

  useEffect(() => {
    if (item?.id) {
      localStorage.setItem("selected_item_id", item.id.toString());
      setSelectedItemId(item.id.toString());
    } else {
      const savedId = localStorage.getItem("selected_item_id");
      if (savedId) {
        setSelectedItemId(savedId);
      }
    }
  }, [item]);

  const {
    data: products = [],
    isLoading,
    error,
  } = useQuery({
    queryKey: ["products"],
    queryFn: getData,
  });

  if (isLoading) return <div className="p-8 text-white">Loading...</div>;
  if (error) return <div className="p-8 text-red-500">Error loading data</div>;

  const item1 = products.find(
    (data: { id: { toString: () => string | null } }) =>
      data.id.toString() === selectedItemId
  );

  if (!item1) return <div className="p-8 text-white">Product not found.</div>;

  const images = [item1.image, "/Adidas.png", "/favicon.png"];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const removeItem = (id: number) => {
    const updatedCart = cartItem.filter((item) => item.id !== id);
    setCartItem(updatedCart);
    setCartCount(updatedCart.length);
  };

  const updateQuantity = (id: number, change: number) => {
    const updatedCart = cartItem.map((item) => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + change);
        return { ...item, quantity: newQty };
      }
      return item;
    });
    setCartItem(updatedCart);
  };

  return (
    <>
      <section className="w-full border-2 border-b px-4 py-8 text-white md:px-10 md:pb-30">
        <div className="flex flex-col lg:flex-row lg:gap-10">
          {/* Left Image Section */}
          <div className="ml-4 flex w-[90%] justify-center lg:w-1/2">
            <div className="relative w-full max-w-[400px]">
              <div className="flex h-full w-full items-center justify-center rounded-lg bg-white hover:border-blue-600 dark:bg-foreground">
                <img
                  className="h-[300px] w-full object-contain duration-300 hover:scale-105"
                  src={images[currentIndex]}
                  alt={`Product ${currentIndex}`}
                />
              </div>
              <div className="-translate-x-1/2 lg:-mt-10 absolute top-3/4 left-1/2 flex transform items-center rounded-full px-4 py-2 shadow-lg backdrop-blur-xl">
                <Button
                  onClick={handlePrev}
                  className="rounded-full bg-transparent p-5 hover:bg-blue-100"
                  variant="ghost"
                >
                  <ArrowLeft size={48} className=" text-gray-600" />
                </Button>
                <div className="mx-2 h-6 w-px bg-gray-400" />
                <Button
                  onClick={handleNext}
                  className="rounded-full bg-transparent p-5 hover:bg-blue-100"
                  variant="ghost"
                >
                  <ArrowRight size={48} className=" text-gray-600" />
                </Button>
              </div>
              <div className="mt-4 flex justify-center gap-4 ">
                {images.map((img, index) => (
                  <Button
                    // biome-ignore lint/suspicious/noArrayIndexKey: <explanation>
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`mb-2 h-20 w-20 overflow-hidden rounded-md border-2 ${
                      currentIndex === index
                        ? "border-blue-500"
                        : "border-gray-300"
                    }`}
                  >
                    <img
                      src={img}
                      alt={`Thumbnail ${index}`}
                      className="h-full w-full object-cover"
                    />
                  </Button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Info Section */}
          <DetailRight
            item1={item1}
            selectedColor={selectedColor}
            selectedSize={selectedSize}
            setSelectedColor={setSelectedColor}
            setSelectedSize={setSelectedSize}
            cartItem={cartItem}
            removeItem={removeItem}
            updateQuantity={updateQuantity}
          />
        </div>
      </section>

      <div className="m-10 mb-10 ml-5 font-semibold text-3xl text-foreground">
        Related Products
      </div>
      <Carouselobj />
    </>
  );
};

const DetailRight = ({
  item1,
  selectedColor,
  selectedSize,
  setSelectedColor,
  setSelectedSize,
  cartItem,
}: {
  // biome-ignore lint/suspicious/noExplicitAny: <explanation>
  item1: any;
  selectedColor: string | null;
  selectedSize: string | null;
  setSelectedColor: (value: string) => void;
  setSelectedSize: (value: string) => void;
  // biome-ignore lint/suspicious/noExplicitAny: <explanation>
  cartItem: any[];
  removeItem: (id: number) => void;
  updateQuantity: (id: number, change: number) => void;
}) => {
  const { wishItem, setWishItem, setWishCount, setCartItem, setCartCount } =
    useContext(DataContext);

  const getWishItem = () => {
    if (!selectedColor || !selectedSize) {
      toast("Please select both color and size.");

      return;
    }

    const newItem = {
      ...item1,
      color: selectedColor,
      size: selectedSize,
    };

    const itemExists = wishItem.some((item) => item.id === newItem.id);
    if (!itemExists) {
      setWishItem([...wishItem, newItem]);
      setWishCount(wishItem.length + 1);
      toast("Item added to wishlist!");
    } else {
      toast("Item is already in wishlist.");
    }
  };

  const getCartItem = () => {
    if (!selectedColor || !selectedSize) {
      toast("Please select both color and size.");
      return;
    }

    const newItem = {
      ...item1,
      color: selectedColor,
      size: selectedSize,
      quantity: 1,
    };

    const itemExists = cartItem.some((item) => item.id === newItem.id);
    if (!itemExists) {
      const updatedCart = [...cartItem, newItem];
      setCartItem(updatedCart);
      setCartCount(updatedCart.length);
      toast("Item added to cart!");
    } else {
      toast("Item is already in cart.");
    }
  };

  const showEmpty = cartItem.length === 0;

  return (
    <div className="m-8 mt-30 flex flex-col justify-between md:ml-20 lg:mt-0 lg:w-1/2">
      <div className="mb-6 border-b pb-4 dark:border-neutral-700">
        <h1 className="mt-10 mb-2 font-semibold text-5xl text-foreground">
          {item1?.title || "Product Title"}
        </h1>
        <p className="mt-2 inline-block rounded-full bg-blue-600 px-4 py-1 text-center font-semibold text-md">
          ${item1?.price} USD
        </p>
      </div>

      <div className="mb-6">
        <p className="mb-5 text-foreground">COLOR</p>
        <div className="flex flex-wrap hover:cursor-pointer">
          <Info value="Black" onClick={() => setSelectedColor("Black")} />
          <Info value="White" onClick={() => setSelectedColor("White")} />
          <Info value="Blue" onClick={() => setSelectedColor("Blue")} />
        </div>
      </div>

      <div className="mb-6">
        <p className="mb-5 text-foreground">SIZE</p>
        <div className="flex flex-wrap gap-y-3 hover:cursor-pointer">
          {["XS", "S", "M", "L", "XL", "XXL", "XXXL"].map((size) => (
            <Info
              key={size}
              value={size}
              onClick={() => setSelectedSize(size)}
            />
          ))}
        </div>
      </div>

      <p className="mb-6 text-foreground text-md leading-relaxed">
        {item1?.description || "No description available."}
      </p>

      <Button
        onClick={getWishItem}
        className="mb-5 flex w-full items-center justify-center gap-2 rounded-full bg-blue-500 p-7 font-semibold text-xl transition hover:bg-blue-800 md:w-[70%]"
      >
        <Plus /> Add to wishlist
      </Button>

      <Button
        type="button"
        onClick={getCartItem}
        disabled={!selectedColor || !selectedSize}
        className={`flex w-full items-center justify-center gap-2 rounded-full p-7 font-semibold text-xl transition md:w-[70%] ${
          !selectedColor || !selectedSize
            ? "cursor-not-allowed bg-blue-500 text-white"
            : "cursor-pointer bg-blue-600 text-white hover:bg-blue-700"
        }`}
      >
        <Plus /> Add To Cart
      </Button>

      {showEmpty ? (
        <div className="flex flex-grow flex-col items-center justify-center gap-4 font-bold text-3xl hover:bg-sky-200 ">
          {/* <ShoppingCart size={48} />
          <div>Your Cart is Empty</div> */}
        </div>
      ) : (
        <>
          {/* <div className="flex-1 space-y-4 overflow-y-auto pr-2">
            {cartItem.map((item) => (
              <div
                key={item.id}
                className="relative flex items-center gap-4 rounded-lg border p-3 shadow-sm"
              >
                <Button
                  onClick={() => removeItem(item.id)}
                  className="absolute top-2 left-2 w-4 bg-white text-black hover:text-red-500"
                >
                  <X size={10} />
                </Button>
                <img
                  src={item.image}
                  alt={item.title}
                  className="ml-6 h-16 w-16 rounded object-cover"
                />
                <div className="flex-1 ml-4">
                  <h4 className="font-semibold text-sm truncate">{item.title}</h4>
                  <p className="text-blue-600 font-bold text-sm mt-1">
                    ${(item.price * item.quantity).toFixed(2)} USD
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    <Button onClick={() => updateQuantity(item.id, -1)} className="p-1 border rounded h-7">
                      <Minus size={16} />
                    </Button>
                    <span className="px-2">{item.quantity}</span>
                    <Button onClick={() => updateQuantity(item.id, 1)} className="p-1 border rounded h-7">
                      <Plus size={16} />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div> */}
          {/* <div className="sticky bottom-0 left-0 right-0 border-t bg-white dark:bg-black pt-4 text-sm shadow-inner px-1">
            <div className="flex justify-between py-1 px-2">
              <span>Taxes</span>
              <span>$0.00 USD</span>
            </div>
            <div className="flex justify-between py-1 px-2">
              <span>Shipping</span>
              <span>Calculated at checkout</span>
            </div>
            <div className="flex justify-between font-semibold py-2 text-base px-2">
              <span>Total</span>
              <span>
                $
                {cartItem
                  .reduce((total, item) => total + item.price * item.quantity, 0)
                  .toFixed(2)}{" "}
                USD
              </span>
            </div>
            <Button className="mt-2 mb-2 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 font-semibold">
              Proceed To Checkout
            </Button>
          </div> */}
        </>
      )}
    </div>
  );
};
