// "use client";
// import { Button } from "@/primitives/button";
// import {
//   FileStack,
//   Heart,
//   Home,
//   IndianRupee,
//   LogOut,
//   MapPinHouse,
//   ShoppingCart,
//   UserPen,
// } from "lucide-react";
// import { signOut, useSession } from "next-auth/react";
// import Link from "next/link";
// import { usePathname } from "next/navigation";
// const Sidebar = () => {
//   const { data: session } = useSession();
//   const pathname = usePathname();
//   console.log(pathname);
//   return (
//     <div className="flex min-w-50 flex-col justify-between rounded-md bg-accent p-4">
//       <div>
//         <Link href="/" className="max-md:ml-auto">
//           <div className="flex items-center gap-2 pt-2">
//             <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-neutral-700 bg-background p-2">
//               <span>&#9650;</span>
//             </div>
//             <h1 className="font-semibold text-foreground text-sm">ABT STORE</h1>
//           </div>
//         </Link>
//       </div>
//       <ul className="flex flex-col *:flex *:gap-2 *:py-4 *:font-semibold">
//         <Link href={"/"} className={"hover:text-blue-800"}>
//           <Home />
//           Home
//         </Link>
//         <Link
//           href={"/dashboard"}
//           className={`${pathname === "/dashboard" ? "text-blue-800" : "hover:text-blue-800"}`}
//         >
//           <UserPen />
//           My Profile
//         </Link>
//         <Link
//           href={"/dashboard/order-history"}
//           className={`${pathname === "/dashboard/order-history" ? "text-blue-800" : "hover:text-blue-800"}`}
//         >
//           <FileStack />
//           Order History
//         </Link>
//         <Link
//           href={"/dashboard/payment-details"}
//           className={`${pathname === "/dashboard/payment-details" ? "text-blue-800" : "hover:text-blue-800"}`}
//         >
//           <IndianRupee />
//           Payment Details
//         </Link>
//         <Link
//           href={"/dashboard/address-details"}
//           className={`${pathname === "/dashboard/address-details" ? "text-blue-800" : "hover:text-blue-800"}`}
//         >
//           <MapPinHouse />
//           Address Details
//         </Link>
//         <Link href={"/my cart"} className={"hover:text-blue-800"}>
//           <ShoppingCart />
//           My Cart
//         </Link>
//         <Link href={"/wishlist"} className={"hover:text-blue-800"}>
//           <Heart />
//           My Wishlist
//         </Link>
//       </ul>
//       <div>
//         {session && (
//           <div>
//             <Button variant={"destructive"} onClick={() => signOut()}>
//               <LogOut /> Logout
//             </Button>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Sidebar;

"use client";

import { Button } from "@/primitives/button";
import {
  FileStack,
  Heart,
  Home,
  IndianRupee,
  LogOut,
  MapPinHouse,
  Menu,
  ShoppingCart,
  UserPen,
  X,
} from "lucide-react";
import { signOut, useSession } from "next-auth/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const Sidebar = () => {
  const { data: session } = useSession();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const toggleSidebar = () => setIsOpen(!isOpen);

  return (
    <>
      {/* Mobile trigger */}
      <div className="flex items-center justify-between border-neutral-300 border-b p-4 md:hidden">
        <h1 className="font-bold text-lg">ABT STORE</h1>
        <Button variant="outline" size="icon" onClick={toggleSidebar}>
          {isOpen ? <X /> : <Menu />}
        </Button>
      </div>

      {/* Sidebar */}
      <div
        className={`${
          isOpen ? "block" : "hidden"
        } fixed top-0 left-0 z-40 min-h-screen w-full bg-accent p-4 transition-all duration-300 md:static md:block md:w-60`}
      >
        {/* Logo */}
        <Link href="/" className="mb-6 flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-neutral-700 bg-background p-2">
            <span>&#9650;</span>
          </div>
          <h1 className="font-semibold text-foreground text-sm">ABT STORE</h1>
        </Link>

        {/* Navigation */}
        <ul className="flex flex-col gap-2 *:flex *:items-center *:gap-2 *:py-3 *:font-semibold">
          <NavItem
            href="/"
            icon={<Home />}
            active={pathname === "/"}
            label="Home"
          />
          <NavItem
            href="/dashboard"
            icon={<UserPen />}
            active={pathname === "/dashboard"}
            label="My Profile"
          />
          <NavItem
            href="/dashboard/order-history"
            icon={<FileStack />}
            active={pathname === "/dashboard/order-history"}
            label="Order History"
          />
          <NavItem
            href="/dashboard/payment-details"
            icon={<IndianRupee />}
            active={pathname === "/dashboard/payment-details"}
            label="Payment Details"
          />
          <NavItem
            href="/dashboard/address-details"
            icon={<MapPinHouse />}
            active={pathname === "/dashboard/address-details"}
            label="Address Details"
          />
          <NavItem
            href="/my-cart"
            icon={<ShoppingCart />}
            active={pathname === "/my-cart"}
            label="My Cart"
          />
          <NavItem
            href="/wishlist"
            icon={<Heart />}
            active={pathname === "/wishlist"}
            label="My Wishlist"
          />
        </ul>

        {/* Logout */}
        {session && (
          <div className="pt-6">
            <Button
              variant="destructive"
              onClick={() => signOut()}
              className="flex w-full items-center gap-2"
            >
              <LogOut className="h-4 w-4" /> Logout
            </Button>
          </div>
        )}
      </div>
    </>
  );
};

// NavItem Component
const NavItem = ({
  href,
  icon,
  label,
  active,
}: { href: string; icon: React.ReactNode; label: string; active: boolean }) => (
  <Link
    href={href}
    className={`hover:text-blue-800 ${active ? "text-blue-800" : "text-foreground"}`}
  >
    {icon}
    {label}
  </Link>
);

export default Sidebar;
