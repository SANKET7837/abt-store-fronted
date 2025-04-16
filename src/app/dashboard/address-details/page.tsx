// import { Button } from "@/primitives/button";
// import Link from "next/link";

// const AddressPage = () => {
//   return (
//     <div className="w-full bg-background">
//       <div className="flex w-full items-center justify-between border-neutral-500 border-b px-3 py-2">
//         <div>
//           <h1 className="font-semibold text-2xl">Address details</h1>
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

// export default AddressPage;

import { Button } from "@/primitives/button";
import Link from "next/link";

const addresses = [
  {
    id: 1,
    name: "sham patil",
    street: "123 MG Road",
    city: "Pune",
    state: "Maharashtra",
    zip: "411001",
    phone: "+91-9876543210",
  },
  {
    id: 2,
    name: "Home",
    street: "456 Koregaon Park",
    city: "Pune",
    state: "Maharashtra",
    zip: "411002",
    phone: "+91-9988776655",
  },
];

const AddressPage = () => {
  return (
    <div className="min-h-screen w-full bg-background p-4">
      {/* Header */}
      <div className="flex w-full items-center justify-between border-neutral-300 border-b pb-4">
        <h1 className="font-semibold text-2xl">Your Addresses</h1>
        <div className="flex gap-2">
          <Link href={"/change-password"}>
            <Button variant="outline">Change password</Button>
          </Link>
          <Link href={"/"}>
            <Button variant="outline">Edit profile</Button>
          </Link>
        </div>
      </div>

      {/* Address Cards */}
      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {addresses.map((address) => (
          <div
            key={address.id}
            className="rounded-xl border p-4 shadow-sm transition hover:shadow-md"
          >
            <p className="font-medium">{address.name}</p>
            <p>{address.street}</p>
            <p>
              {address.city}, {address.state} - {address.zip}
            </p>
            <p className="mt-1 text-muted-foreground text-sm">
              Phone: {address.phone}
            </p>
            <div className="mt-4 flex gap-2">
              <Button size="sm" variant="outline">
                Edit
              </Button>
              <Button size="sm" variant="destructive">
                Remove
              </Button>
            </div>
          </div>
        ))}

        {/* Add New Address */}
        <div className="flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed p-4 transition hover:shadow-md">
          <p className="font-medium text-primary">+ Add New Address</p>
        </div>
      </div>
    </div>
  );
};

export default AddressPage;
