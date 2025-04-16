"use client";

import { DataContext } from "@/providers/context-api";
import { useContext } from "react";
import WishlistCard from "./card";

const WishlistPage = () => {
  const { wishItem } = useContext(DataContext);

  return (
    <div className="grid grid-cols-1 gap-6 p-4 sm:grid-cols-2 lg:grid-cols-3">
      {wishItem.map((item, index) => (
        <WishlistCard key={item.id || `${item.title}-${index}`} obj={item} />
      ))}
    </div>
  );
};

export default WishlistPage;
