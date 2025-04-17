"use client";
import { Button } from "@/primitives/button";
import { DataContext } from "@/providers/context-api";
import {
  CircleUserRound,
  Menu,
  Minus,
  Plus,
  Search,
  ShoppingCart,
  X,
} from "lucide-react";
import { signOut, useSession } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useContext, useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "./ui/sheet";

export const Header = () => {
  const router = useRouter();
  const { cartItem, wishCount, cartCount, setCartItem, setCartCount } =
    useContext(DataContext);
  const [searchquery, setSearchquery] = useState("");
  const { data: session } = useSession();

  const showEmpty = cartItem === null || cartItem.length === 0;

  const slugify = (text: string) =>
    text
      .toLowerCase()
      .replace(/'/g, "")
      .replace(/\s+/g, "-")
      .replace(/[^\w\-]+/g, "")
      .replace(/\-\-+/g, "-")
      .replace(/^-+/, "")
      .replace(/-+$/, "");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchquery.trim()) return;
    router.push(`/search/${slugify(searchquery)}`);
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

  // if (["/signup", "/login", "/verify-otp", "/forgot-password", "/reset-password"].includes(pathname)) {
  //   return null;
  // }

  return (
    <header className="bg-accent text-foreground shadow-md">
      <nav className="px-4 py-2">
        <ul className="flex items-center gap-4">
          {/* Mobile Menu */}
          <Sheet>
            <SheetTrigger className="md:hidden">
              <div className="px-2 pt-2">
                <div className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-foreground text-foreground">
                  <Menu />
                </div>
              </div>
            </SheetTrigger>
            <SheetContent side="left" className="w-full">
              <SheetHeader>
                <SheetTitle className="hidden">My Cart</SheetTitle>
                <div className="mt-10">
                  <div className="items-center rounded-full border px-4 py-2 md:flex">
                    <form
                      onSubmit={handleSubmit}
                      className="flex w-full items-center"
                    >
                      <input
                        type="text"
                        value={searchquery}
                        onChange={(e) => setSearchquery(e.target.value)}
                        placeholder="Search for Products..."
                        className="w-full text-neutral-500 outline-none"
                      />
                      <button type="submit">
                        <Search />
                      </button>
                    </form>
                  </div>
                  <div className="mt-10 flex flex-col gap-6 *:text-neutral-500 *:hover:cursor-pointer *:hover:text-foreground">
                    <Link href="/search">All</Link>
                    <Link href="/search/shirt">Shirt</Link>
                    <Link href="/search/electronics">Electronics</Link>
                  </div>
                </div>
              </SheetHeader>
            </SheetContent>
          </Sheet>

          {/* Logo */}
          <Link href="/" className="max-md:ml-auto">
            <div className="flex items-center gap-2 pt-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-neutral-700 bg-background p-2">
                <span>&#9650;</span>
              </div>
              <h1 className="mb-2 font-semibold text-foreground text-sm">
                ABT STORE
              </h1>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-6 *:text-neutral-500 *:hover:cursor-pointer *:hover:text-foreground md:flex">
            <Link href="/search">All</Link>
            <Link href="/search/shirt">Shirt</Link>
            <Link href="/search/electronics">Electronics</Link>
          </div>

          {/* Desktop Search */}
          <div className="ml-auto hidden w-1/3 items-center rounded-full border px-4 py-2 md:flex">
            <form onSubmit={handleSubmit} className="flex w-full items-center">
              <input
                type="text"
                value={searchquery}
                onChange={(e) => setSearchquery(e.target.value)}
                placeholder="Search for Products..."
                className="w-full text-neutral-500 outline-none"
              />
              <button type="submit">
                <Search />
              </button>
            </form>
          </div>

          {/* Wishlist & Cart */}
          <div className="ml-auto flex items-center">
            <Link href="/wishlist">
              <div className="relative px-2 pt-2">
                <div className="absolute top-0 right-0 z-10 rounded-4xl bg-black px-1 text-white">
                  {wishCount}
                </div>
                <Button className="relative flex h-8 w-8 items-center justify-center rounded-md border border-black bg-white text-black hover:cursor-pointer hover:bg-sky-200 dark:border-white dark:text-white">
                  {/* biome-ignore lint/a11y/noSvgWithoutTitle: <explanation> */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="34"
                    height="34"
                    viewBox="0 0 24 24"
                    fill="black"
                    className="lucide lucide-heart h-5 w-5 fill-red-500 text-red-500 sm:h-6 sm:w-6"
                  >
                    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                  </svg>
                </Button>
              </div>
            </Link>

            {/* Cart */}
            <Sheet>
              <SheetTrigger>
                <div className="relative px-2 pt-2">
                  <div className="absolute top-0 right-0 z-10 rounded-4xl bg-black px-[3px] text-white">
                    {cartCount}
                  </div>
                  <div className="relative flex h-8 w-8 items-center justify-center rounded-md border border-foreground text-foreground hover:cursor-pointer hover:bg-blue-300">
                    <ShoppingCart />
                  </div>
                </div>
              </SheetTrigger>
              <SheetContent className="flex h-full flex-col justify-between max-sm:w-full">
                <SheetHeader>
                  <SheetTitle>My Cart</SheetTitle>
                </SheetHeader>

                {showEmpty ? (
                  <div className="flex flex-grow flex-col items-center justify-center gap-4 font-bold text-3xl">
                    <ShoppingCart size={48} />
                    <div>Your Cart is Empty</div>
                  </div>
                ) : (
                  <>
                    <div className="flex-1 space-y-4 overflow-y-auto pr-2">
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
                          <div className="ml-4 w-1 flex-1">
                            <h4 className="truncate font-semibold text-sm ">
                              {item.title}
                            </h4>
                            <p className="mt-1 font-bold text-blue-600 text-sm">
                              ${(item.price * item.quantity).toFixed(2)} USD
                            </p>
                            <div className="mt-2 flex items-center gap-2">
                              <Button
                                onClick={() => updateQuantity(item.id, -1)}
                                className="h-7 rounded border p-1"
                              >
                                <Minus size={16} />
                              </Button>
                              <span className="px-2">{item.quantity}</span>
                              <Button
                                onClick={() => updateQuantity(item.id, 1)}
                                className="h-7 rounded border p-1"
                              >
                                <Plus size={16} />
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="sticky right-0 bottom-0 left-0 border-t bg-white px-1 pt-4 text-sm shadow-inner dark:bg-black">
                      <div className="flex justify-between px-2 py-1">
                        <span>Taxes</span>
                        <span>$0.00 USD</span>
                      </div>
                      <div className="flex justify-between px-2 py-1">
                        <span>Shipping</span>
                        <span>Calculated at checkout</span>
                      </div>
                      <div className="flex justify-between px-2 py-2 font-semibold text-base">
                        <span>Total</span>
                        <span>
                          $
                          {cartItem
                            .reduce(
                              (total, item) =>
                                total + item.price * item.quantity,
                              0
                            )
                            .toFixed(2)}{" "}
                          USD
                        </span>
                      </div>
                      <Link href="/information">
                        {" "}
                        <Button className="mt-2 mb-2 w-full rounded-lg bg-blue-600 py-2 font-semibold text-white hover:bg-blue-700">
                          Proceed To Checkout
                        </Button>
                      </Link>
                    </div>
                  </>
                )}
              </SheetContent>
            </Sheet>
          </div>

          <Link href="/dashboard">
            <div className="relative px-2 pt-2">
              <Button className="relative flex h-8 w-8 items-center justify-center rounded-md border border-black bg-white text-black hover:cursor-pointer hover:bg-sky-200 dark:border-white dark:text-white">
                <CircleUserRound size={55} />
              </Button>
            </div>
          </Link>

          {/* Auth */}
          {session ? (
            <div>
              <Button variant="destructive" onClick={() => signOut()}>
                Logout
              </Button>
            </div>
          ) : (
            <Button>
              <Link href="/login">Login</Link>
            </Button>
          )}
        </ul>
      </nav>
    </header>
  );
};

// "use client";

// import { useState, useContext } from "react";
// import { useRouter } from "next/navigation";
// import Link from "next/link";
// import { signOut, useSession } from "next-auth/react";
// import {
//   CircleUserRound,
//   Menu,
//   Minus,
//   Plus,
//   Search,
//   ShoppingCart,
//   X,
// } from "lucide-react";
// import { Button } from "@/primitives/button";
// import { DataContext } from "@/providers/context-api";
// import {
//   Sheet,
//   SheetContent,
//   SheetHeader,
//   SheetTitle,
//   SheetTrigger,
// } from "./ui/sheet";

// export const Header = () => {
//   const router = useRouter();
//   const { data: session } = useSession();
//   const {
//     cartItem = [],
//     cartCount = 0,
//     wishlistCount = 0,
//     setCartItem,
//     setCartCount,
//   } = useContext(DataContext);

//   const [searchquery, setSearchquery] = useState("");
//   const showEmpty = cartItem.length === 0;

//   const slugify = (text: string) =>
//     text
//       .toLowerCase()
//       .replace(/'/g, "")
//       .replace(/\s+/g, "-")
//       .replace(/[^\w\-]+/g, "")
//       .replace(/\-\-+/g, "-")
//       .replace(/^-+/, "")
//       .replace(/-+$/, "");

//   const handleSubmit = (e: { preventDefault: () => void; }) => {
//     e.preventDefault();
//     if (!searchquery.trim()) return;
//     router.push(`/search/${slugify(searchquery)}`);
//   };

//   const removeItem = (id: number) => {
//     const updatedCart = cartItem.filter((item) => item.id !== id);
//     setCartItem(updatedCart);
//     setCartCount(updatedCart.length);
//   };

//   const updateQuantity = (id: number, change: number) => {
//     const updatedCart = cartItem.map((item) => {
//       if (item.id === id) {
//         const newQty = Math.max(1, item.quantity + change);
//         return { ...item, quantity: newQty };
//       }
//       return item;
//     });
//     setCartItem(updatedCart);
//   };

//   return (
//     <header className="bg-accent text-foreground shadow-md">
//       <nav className="px-4 py-2">
//         <ul className="flex items-center gap-4">
//           {/* Mobile Menu */}
//           <Sheet>
//             <SheetTrigger className="md:hidden">
//               <div className="px-2 pt-2">
//                 <div className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-foreground text-foreground">
//                   <Menu />
//                 </div>
//               </div>
//             </SheetTrigger>
//             <SheetContent side="left" className="w-full">
//               <SheetHeader>
//                 <SheetTitle className="hidden">My Cart</SheetTitle>
//                 <div className="mt-10">
//                   <form
//                     onSubmit={handleSubmit}
//                     className="flex w-full items-center rounded-full border px-4 py-2"
//                   >
//                     <input
//                       type="text"
//                       value={searchquery}
//                       onChange={(e) => setSearchquery(e.target.value)}
//                       placeholder="Search for Products..."
//                       className="w-full text-neutral-500 outline-none"
//                     />
//                     <button type="submit">
//                       <Search />
//                     </button>
//                   </form>
//                   <div className="mt-10 flex flex-col gap-6 *:text-neutral-500 *:hover:cursor-pointer *:hover:text-foreground">
//                     <Link href="/search">All</Link>
//                     <Link href="/search/shirt">Shirt</Link>
//                     <Link href="/search/electronics">Electronics</Link>
//                   </div>
//                 </div>
//               </SheetHeader>
//             </SheetContent>
//           </Sheet>

//           {/* Logo */}
//           <Link href="/" className="max-md:ml-auto">
//             <div className="flex items-center gap-2 pt-2">
//               <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-neutral-700 bg-background p-2">
//                 <span>&#9650;</span>
//               </div>
//               <h1 className="mb-2 text-sm font-semibold text-foreground">
//                 ABT STORE
//               </h1>
//             </div>
//           </Link>

//           {/* Desktop Nav */}
//           <div className="hidden items-center gap-6 *:text-neutral-500 *:hover:cursor-pointer *:hover:text-foreground md:flex">
//             <Link href="/search">All</Link>
//             <Link href="/search/shirt">Shirt</Link>
//             <Link href="/search/electronics">Electronics</Link>
//           </div>

//           {/* Desktop Search */}
//           <form
//             onSubmit={handleSubmit}
//             className="ml-auto hidden w-1/3 items-center rounded-full border px-4 py-2 md:flex"
//           >
//             <input
//               type="text"
//               value={searchquery}
//               onChange={(e) => setSearchquery(e.target.value)}
//               placeholder="Search for Products..."
//               className="w-full text-neutral-500 outline-none"
//             />
//             <button type="submit">
//               <Search />
//             </button>
//           </form>

//           {/* Wishlist */}
//           <Link href="/wishlist">
//             <div className="relative px-2 pt-2">
//               <div className="absolute top-0 right-0 z-10 rounded-4xl bg-black px-1 text-white text-xs">
//                 {wishlistCount}
//               </div>
//               <Button className="relative flex h-8 w-8 items-center justify-center rounded-md border border-black bg-white text-black hover:bg-sky-200 dark:border-white dark:text-white">
//                 {/* biome-ignore lint/a11y/noSvgWithoutTitle: <explanation> */}
//                 <svg
//                   xmlns="http://www.w3.org/2000/svg"
//                   width="24"
//                   height="24"
//                   viewBox="0 0 24 24"
//                   fill="red"
//                   className="lucide lucide-heart h-5 w-5"
//                 >
//                   <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
//                 </svg>
//               </Button>
//             </div>
//           </Link>

//           {/* Cart */}
//           <Sheet>
//             <SheetTrigger>
//               <div className="relative px-2 pt-2">
//                 <div className="absolute top-0 right-0 z-10 rounded-4xl bg-black px-[3px] text-white text-xs">
//                   {cartCount}
//                 </div>
//                 <div className="relative flex h-8 w-8 items-center justify-center rounded-md border border-foreground text-foreground hover:bg-blue-300">
//                   <ShoppingCart />
//                 </div>
//               </div>
//             </SheetTrigger>
//             <SheetContent className="flex h-full flex-col justify-between max-sm:w-full">
//               <SheetHeader>
//                 <SheetTitle>My Cart</SheetTitle>
//               </SheetHeader>

//               {showEmpty ? (
//                 <div className="flex flex-grow flex-col items-center justify-center gap-4 text-3xl font-bold">
//                   <ShoppingCart size={48} />
//                   <div>Your Cart is Empty</div>
//                 </div>
//               ) : (
//                 <>
//                   <div className="flex-1 space-y-4 overflow-y-auto pr-2">
//                     {cartItem.map((item) => (
//                       <div
//                         key={item.id}
//                         className="relative flex items-center gap-4 rounded-lg border p-3 shadow-sm"
//                       >
//                         <Button
//                           onClick={() => removeItem(item.id)}
//                           className="absolute top-2 left-2 w-4 bg-white text-black hover:text-red-500"
//                         >
//                           <X size={10} />
//                         </Button>
//                         <img
//                           src={item.image}
//                           alt={item.title}
//                           className="ml-6 h-16 w-16 rounded object-cover"
//                         />
//                         <div className="ml-4 w-1 flex-1">
//                           <h4 className="truncate text-sm font-semibold">
//                             {item.title}
//                           </h4>
//                           <p className="mt-1 text-sm font-bold text-blue-600">
//                             ${(item.price * item.quantity).toFixed(2)} USD
//                           </p>
//                           <div className="mt-2 flex items-center gap-2">
//                             <Button
//                               onClick={() => updateQuantity(item.id, -1)}
//                               className="h-7 rounded border p-1"
//                             >
//                               <Minus size={16} />
//                             </Button>
//                             <span className="px-2">{item.quantity}</span>
//                             <Button
//                               onClick={() => updateQuantity(item.id, 1)}
//                               className="h-7 rounded border p-1"
//                             >
//                               <Plus size={16} />
//                             </Button>
//                           </div>
//                         </div>
//                       </div>
//                     ))}
//                   </div>
//                   <div className="sticky bottom-0 left-0 right-0 border-t bg-white px-1 pt-4 text-sm shadow-inner dark:bg-black">
//                     <div className="flex justify-between px-2 py-1">
//                       <span>Taxes</span>
//                       <span>$0.00 USD</span>
//                     </div>
//                     <div className="flex justify-between px-2 py-1">
//                       <span>Shipping</span>
//                       <span>Calculated at checkout</span>
//                     </div>
//                     <div className="flex justify-between px-2 py-2 text-base font-semibold">
//                       <span>Total</span>
//                       <span>
//                         $
//                         {cartItem
//                           .reduce(
//                             (total, item) => total + item.price * item.quantity,
//                             0
//                           )
//                           .toFixed(2)}{" "}
//                         USD
//                       </span>
//                     </div>
//                     <Button className="mb-2 mt-2 w-full rounded-lg bg-blue-600 py-2 font-semibold text-white hover:bg-blue-700">
//                       Proceed To Checkout
//                     </Button>
//                   </div>
//                 </>
//               )}
//             </SheetContent>
//           </Sheet>

//           {/* Profile */}
//           <Link href="/dashboard">
//             <div className="relative px-2 pt-2">
//               <Button className="relative flex h-8 w-8 items-center justify-center rounded-md border border-black bg-white text-black hover:bg-sky-200 dark:border-white dark:text-white">
//                 <CircleUserRound size={22} />
//               </Button>
//             </div>
//           </Link>

//           {/* Auth */}
//           {session ? (
//             <Button variant="destructive" onClick={() => signOut()}>
//               Logout
//             </Button>
//           ) : (
//             <Button>
//               <Link href="/login">Login</Link>
//             </Button>
//           )}
//         </ul>
//       </nav>
//     </header>
//   );
// };
