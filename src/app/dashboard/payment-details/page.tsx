// import { Button } from "@/primitives/button";
// import Link from "next/link";

// const PaymentDetailPage = () => {
//   return (
//     <div className="w-full bg-background">
//       <div className="flex w-full items-center justify-between border-neutral-500 border-b px-3 py-2">
//         <div>
//           <h1 className="font-semibold text-2xl">Payment details</h1>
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

// export default PaymentDetailPage;

import { Button } from "@/primitives/button";
import Link from "next/link";

const PaymentDetailPage = () => {
  return (
    <div className="min-h-screen w-full bg-background p-4">
      {/* Header */}
      <div className="mb-6 flex w-full items-center justify-between border-neutral-500 border-b px-3 py-2">
        <h1 className="font-semibold text-2xl">Payment Details</h1>
        <div className="flex gap-4">
          <Link href={"/change-password"}>
            <Button variant={"outline"}>Change Password</Button>
          </Link>
          <Link href={"/"}>
            <Button variant={"outline"}>Edit Profile</Button>
          </Link>
        </div>
      </div>

      {/* Payment Detail Layout */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left Section */}
        <div className="space-y-6 lg:col-span-2">
          {/*  Address */}
          <div className="rounded-lg border bg-white p-4 shadow-sm">
            <h2 className="mb-3 font-semibold text-xl">Billing Address</h2>
            <p>Sham patil</p>
            <p>123 Main Street</p>
            <p>Pune, Maharashtra - 411001</p>
            <p>India</p>
            <Link href="/edit-address">
              <Button variant="outline" className="mt-3">
                Edit Address
              </Button>
            </Link>
          </div>

          {/* Payment Method */}
          <div className="rounded-lg border bg-white p-4 shadow-sm">
            <h2 className="mb-3 font-semibold text-xl">Payment Method</h2>
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <input
                  type="radio"
                  name="payment-method"
                  id="card"
                  defaultChecked
                />
                <label htmlFor="card">
                  Credit/Debit Card (**** **** **** 1234)
                </label>
              </div>
              <div className="flex items-center gap-3">
                <input type="radio" name="payment-method" id="upi" />
                <label htmlFor="upi">UPI (yourname@upi)</label>
              </div>
              <div className="flex items-center gap-3">
                <input type="radio" name="payment-method" id="cod" />
                <label htmlFor="cod">Cash on Delivery</label>
              </div>
            </div>
            <Link href="/edit-payment">
              <Button variant="outline" className="mt-3">
                Edit Payment Method
              </Button>
            </Link>
          </div>
        </div>

        {/* Order Summary */}
        <div className="h-fit rounded-lg border bg-white p-4 shadow-sm">
          <h2 className="mb-3 font-semibold text-xl">Order Summary</h2>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span>Items (2)</span>
              <span>₹1,500</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span>₹50</span>
            </div>
            <div className="mt-2 flex justify-between border-t pt-2 font-semibold">
              <span>Total</span>
              <span>₹1,550</span>
            </div>
          </div>
          <Button className="mt-4 w-full">Place Your Order</Button>
        </div>
      </div>
    </div>
  );
};

export default PaymentDetailPage;
