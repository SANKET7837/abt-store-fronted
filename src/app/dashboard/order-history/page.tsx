// import { Button } from "@/primitives/button";
// import Link from "next/link";

// const OrderHistoryPage = () => {
//   return (
//     <div className="w-full bg-background">
//       <div className="flex w-full items-center justify-between border-neutral-500 border-b px-3 py-2">
//         <div>
//           <h1 className="font-semibold text-2xl">Order History</h1>
//         </div>
//         <div className="flex gap-4">
//           <Link href={"/change-password"}>
//             <Button variant={"outline"}>Change password</Button>
//           </Link>
//           <Link href={"/"}>
//             <Button variant={"outline"}>Edit profile</Button>
//           </Link>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default OrderHistoryPage;

import { Button } from "@/primitives/button";
import Image from "next/image";
import Link from "next/link";

const orders = [
  {
    id: "123-4567890-1234567",
    date: "March 10, 2025",
    total: "$89.99",
    status: "Delivered",
    items: [
      {
        name: "Wireless Bluetooth Headphones",
        image: "/adidas.png",
      },
      {
        name: "USB-C Charger",
        image: "/favicon.png",
      },
    ],
  },
  {
    id: "789-1234567-8910111",
    date: "April 1, 2025",
    total: "$35.50",
    status: "Arriving Tomorrow",
    items: [
      {
        name: "Gaming Mouse Pad",
        image: "/adidas.png",
      },
    ],
  },
];

const OrderHistoryPage = () => {
  return (
    <div className="min-h-screen w-full bg-background px-4 py-6">
      <div className="flex w-full items-center justify-between border-neutral-500 border-b pb-4">
        <h1 className="font-semibold text-3xl">Your Orders</h1>
        <div className="flex gap-4">
          <Link href="/change-password">
            <Button variant="outline">Change Password</Button>
          </Link>
          <Link href="/edit-profile">
            <Button variant="outline">Edit Profile</Button>
          </Link>
        </div>
      </div>

      <div className="mt-6 space-y-6">
        {orders.map((order) => (
          <div key={order.id} className="rounded-xl border p-4 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm">
                  ORDER PLACED: {order.date}
                </p>
                <p className="text-muted-foreground text-sm">
                  ORDER ID: {order.id}
                </p>
                <p className="text-muted-foreground text-sm">
                  STATUS: {order.status}
                </p>
              </div>
              <p className="font-semibold text-lg">{order.total}</p>
            </div>
            <div className="flex flex-wrap gap-4">
              {order.items.map((item, index) => (
                <div
                  // biome-ignore lint/suspicious/noArrayIndexKey: <explanation>
                  key={index}
                  className="flex w-full items-center gap-3 rounded-lg bg-muted p-3 sm:w-[48%] lg:w-[32%]"
                >
                  <Image
                    src={item.image}
                    alt={item.name}
                    width={60}
                    height={60}
                    className="rounded-md object-cover"
                  />
                  <span className="text-sm">{item.name}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 flex gap-3">
              <Button size="sm">Track Package</Button>
              <Button size="sm" variant="secondary">
                View Order
              </Button>
              <Button size="sm" variant="outline">
                Buy Again
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrderHistoryPage;
