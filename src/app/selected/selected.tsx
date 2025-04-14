"use client";
import { Carouselobj } from "@/components/carouselobj";
import { getData } from "@/components/service";
import { Button } from "@/primitives/button";
import { DataContext } from "@/providers/context-api";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, ArrowRight, Plus } from "lucide-react";
import { useContext, useEffect, useState } from "react";
import { Info } from "./info";

export const Selected = () => {
  const { item } = useContext(DataContext);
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

  const images = [item1.image, "/adidas.png", "/favicon.png"];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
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

              {/* Thumbnails */}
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
          <div className="m-8 mt-30 flex flex-col justify-between md:ml-20 lg:mt-0 lg:w-1/2 ">
            <div className="mb-6 border-b pb-4 dark:border-neutral-700">
              <h1 className="mt-10 mb-2 font-semibold text-2xl text-5xl text-foreground lg:text-5xl ">
                SanDisk SSD PLUS 1TB
              </h1>
              <p className="mt-2 inline-block rounded-full bg-blue-600 px-4 py-1 text-center font-semibold text-md">
                ${item1.price} USD
              </p>
            </div>

            {/* Color Options */}
            <div className="mb-6">
              <p className="mb-5 text-foreground">COLOR</p>
              <div className="flex flex-wrap hover:cursor-pointer">
                <Info value="Black" onClick={() => setSelectedColor("Black")} />
                <Info value="White" onClick={() => setSelectedColor("White")} />
                <Info value="Blue" onClick={() => setSelectedColor("Blue")} />
              </div>
            </div>

            {/* Size Options */}
            <div className="mb-6">
              <p className="mb-5 text-foreground ">SIZE</p>
              <div className="flex flex-wrap gap-y-3 hover:cursor-pointer">
                <Info value="XS" onClick={() => setSelectedSize("XS")} />
                <Info value="S" onClick={() => setSelectedSize("S")} />
                <Info value="M" onClick={() => setSelectedSize("M")} />
                <Info value="L" onClick={() => setSelectedSize("L")} />
                <Info value="XL" onClick={() => setSelectedSize("XL")} />
                <Info value="XXL" onClick={() => setSelectedSize("XXL")} />
                <Info value="XXXL" onClick={() => setSelectedSize("XXXL")} />
              </div>
            </div>

            {/* Description */}
            <p className="mb-6 text-foreground text-md leading-relaxed">
              {item?.description}
              Easy upgrade for faster boot up, shutdown, and application load.
            </p>

            {/* Add to Cart */}
            <Button
              type="button"
              disabled={!selectedColor || !selectedSize}
              className={`flex w-full items-center justify-center gap-2 rounded-full p-7 font-semibold text-xl transition md:w-[70%] ${
                !selectedColor || !selectedSize
                  ? "cursor-not-allowed bg-blue-500 text-white"
                  : "cursor-pointer bg-blue-600 text-white hover:bg-blue-700"
              }`}
            >
              <Plus /> Add To Cart
            </Button>
          </div>
        </div>
      </section>

      {/* Related Products */}
      <div className="m-10 mb-10 ml-5 font-semibold text-3xl text-foreground">
        Related Products
      </div>
      <Carouselobj />
    </>
  );
};
