"use client";

import { Button } from "@/primitives/button";
import { useState } from "react";

export default function ShippingForm() {
  const [shippingMethod, setShippingMethod] = useState("Economy");

  const handleShippingChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setShippingMethod(e.target.value);
  };

  const handleContinueToPayment = () => {
    console.log("Shipping Method Selected:", shippingMethod);
    // Add navigation or state update logic here
  };

  return (
    <div className="flex min-h-screen flex-col bg-foreground text-background md:flex-row">
      {/* Left section */}
      <div className="mx-auto max-w-3xl flex-1 p-6">
        <h2 className="mb-2 text-gray-400 text-sm">
          Information &gt; <b>Shipping</b> &gt; Payment
        </h2>

        <div className="mb-6 rounded border border-gray-700 p-4">
          <div className="mb-2 flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Contact</p>
              <p className="text-white">anandapore45@gmail.com</p>
            </div>
            <Button className="text-blue-500 text-sm">Change</Button>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Ship to</p>
              <p className="text-white">
                karads, Prtment, karad WY 82000, United States
              </p>
            </div>
            <Button className="text-blue-500 text-sm">Change</Button>
          </div>
        </div>

        <h1 className="mb-6 font-bold text-2xl">Shipping method</h1>

        <div className="mb-6 rounded border border-gray-700">
          <label className="flex cursor-pointer items-center justify-between border-gray-700 border-b p-4">
            <div>
              <input
                type="radio"
                name="shipping"
                value="Economy"
                checked={shippingMethod === "Economy"}
                onChange={handleShippingChange}
                className="mr-2 accent-blue-500"
              />
              <span className="font-bold">Economy</span>
              <p className="ml-6 text-gray-400 text-sm">5 to 8 business days</p>
            </div>
            <span>$4.90</span>
          </label>

          <label className="flex cursor-pointer items-center justify-between p-4">
            <div>
              <input
                type="radio"
                name="shipping"
                value="Standard"
                checked={shippingMethod === "Standard"}
                onChange={handleShippingChange}
                className="mr-2 accent-blue-500"
              />
              <span className="font-bold">Standard</span>
              <p className="ml-6 text-gray-400 text-sm">3 to 4 business days</p>
            </div>
            <span>$9.90</span>
          </label>
        </div>

        <Button
          onClick={handleContinueToPayment}
          className="w-full rounded bg-blue-500 p-3 font-semibold text-white hover:bg-blue-600"
        >
          Continue to payment
        </Button>

        <div className="mt-4">
          <a href="/information" className="text-blue-500 text-sm">
            &larr; Return to information
          </a>
        </div>
      </div>

      {/* Right section: Order summary */}
      <div className="w-full bg-foreground p-6 text-background md:w-1/3">
        <div className="mb-6 flex items-center gap-4">
          <img src="/adidas.png" alt="Acme Cup" className="h-16 w-16 rounded" />
          <div>
            <p className="font-semibold">Acme Cup</p>
            <p className="text-gray-400 text-sm">White</p>
          </div>
          <div className="ml-auto font-semibold">$15.00</div>
        </div>
        <div className="border-gray-700 border-t pt-4">
          <div className="mb-2 flex justify-between text-sm">
            <span>Subtotal</span>
            <span>$15.00</span>
          </div>
          <div className="mb-2 flex justify-between text-sm">
            <span>Shipping</span>
            <span>{shippingMethod === "Economy" ? "$4.90" : "$9.90"}</span>
          </div>
          <div className="mt-4 flex justify-between font-bold text-lg">
            <span>Total</span>
            <span className="text-white">
              USD ${shippingMethod === "Economy" ? "19.90" : "24.90"}
            </span>
          </div>
        </div>
        <footer className="mt-6 text-gray-600 text-xs">
          All rights reserved Dev Vercel Shop
        </footer>
      </div>
    </div>
  );
}
