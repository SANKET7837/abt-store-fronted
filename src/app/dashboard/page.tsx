// "use client";

// import { Button } from "@/primitives/button";
// import { useSession } from "next-auth/react";
// import Image from "next/image";
// import Link from "next/link";
// import { useRouter } from "next/navigation";
// import { useEffect } from "react";

// export default function Dashboard() {
//   const { status } = useSession();
//   const router = useRouter();

//   useEffect(() => {
//     if (status === "unauthenticated") {
//       router.push("/login");
//     }
//   }, [status, router]);

//   if (status === "loading") {
//     return <p>Loading...</p>;
//   }
//   return (
//     <div className="w-full bg-background">
//       <div className="flex w-full items-center justify-between border-neutral-500 border-b px-3 py-2">
//         <div>
//           <h1 className="font-semibold text-2xl">Your profile</h1>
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
//       <div className="flex flex-col gap-2 p-4 xl:flex-row">
//         <div className=" w-full xl:w-[20%]">
//           <Image
//             src={"/admin.png"}
//             alt={"/adidas.png"}
//             width={200}
//             height={200}
//           />
//         </div>
//         <div className="w-full pt-10 lg:px-15 xl:w-[80%] xl:pt-40">
//           <h1 className="mb-10 font-bold text-neutral-700">Personal Details</h1>
//           <div className="grid w-full grid-cols-1 gap-4 *:w-[50%] md:grid-cols-2">
//             <div>
//               <p className="mb-2 font-semibold text-neutral-600">First Name</p>
//               <p className="font-bold">Sanket</p>
//             </div>
//             <div>
//               <p className="mb-2 font-semibold text-neutral-600">Last Name</p>
//               <p className="font-bold">Pawar</p>
//             </div>
//             <div>
//               <p className="mb-2 font-semibold text-neutral-600">Email</p>
//               <p className="font-bold">sanketpawar45@gmail.com</p>
//             </div>
//             <div>
//               <p className="mb-2 font-semibold text-neutral-600">Mobile</p>
//               <p className="font-bold">+91-8767876793</p>
//             </div>
//             <div>
//               <p className="mb-2 font-semibold text-neutral-600">
//                 Date of Birth
//               </p>
//               <p className="font-bold">31-02-2004</p>
//             </div>
//             <div>
//               <p className="mb-2 font-semibold text-neutral-600">Gender</p>
//               <p className="font-bold">Male</p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
"use client";

import { Button } from "@/primitives/button";
import { useSession } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function MyProfile() {
  const { status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "authenticated") {
      router.push("/login");
    }
  }, [status, router]);

  if (status === "loading") {
    return <p className="p-4">Loading...</p>;
  }

  // Dummy user data
  const user = {
    firstName: "Sanket",
    lastName: "Pawar",
    email: "sanketpawar45@gmail.com",
    phone: "+91-8767876793",
    dob: "31-02-2004",
    gender: "Male",
  };

  return (
    <div className="min-h-screen w-full bg-background px-4 py-6 sm:px-6 md:px-8 lg:px-10 xl:px-20">
      {/* Header */}
      <div className="mx-auto mb-6 flex max-w-4xl flex-col justify-between gap-4 border-neutral-300 border-b pb-4 sm:flex-row sm:items-center">
        <h1 className="font-semibold text-2xl">Your Profile</h1>
        <div className="flex flex-col gap-2 sm:flex-row">
          <Link href="/change-password">
            <Button variant="outline" className="w-full sm:w-auto">
              Change Password
            </Button>
          </Link>
          <Link href="/edit-profile">
            <Button variant="outline" className="w-full sm:w-auto">
              Edit Profile
            </Button>
          </Link>
        </div>
      </div>

      {/* Profile Info */}
      <div className="mx-auto max-w-4xl space-y-6">
        <div className="flex flex-col items-center gap-4 sm:flex-row">
          <Image
            src="/admin.png"
            alt="User profile"
            width={80}
            height={80}
            className="rounded-full object-cover"
          />
          <div className="text-center sm:text-left">
            <p className="font-semibold text-xl">
              {user.firstName} {user.lastName}
            </p>
            <p className="text-muted-foreground text-sm">{user.email}</p>
          </div>
        </div>

        <div className="space-y-4">
          {[
            { label: "First Name", value: user.firstName },
            { label: "Last Name", value: user.lastName },
            { label: "Email", value: user.email },
            { label: "Phone Number", value: user.phone },
            { label: "Date of Birth", value: user.dob },
            { label: "Gender", value: user.gender },
          ].map((item, i) => (
            <div
              // biome-ignore lint/suspicious/noArrayIndexKey: <explanation>
              key={i}
              className="flex flex-col justify-between rounded-lg border border-gray-200 p-4 shadow-sm transition hover:shadow-md sm:flex-row sm:items-center"
            >
              <div>
                <p className="text-muted-foreground text-sm">{item.label}</p>
                <p className="font-medium">{item.value}</p>
              </div>
              <Button
                size="sm"
                variant="outline"
                className="mt-2 w-full sm:mt-0 sm:w-auto"
              >
                Edit
              </Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
