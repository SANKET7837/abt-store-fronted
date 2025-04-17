"use client";

import { useState } from "react";

export default function CheckoutForm() {
  const [formData, setFormData] = useState({
    email: "",
    firstName: "",
    lastName: "",
    address: "",
    apartment: "",
    city: "",
    state: "",
    zip: "",
    country: "United States",
  });

  // biome-ignore lint/suspicious/noExplicitAny: <explanation>
  const handleChange = (e: { target: { name: any; value: any } }) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: { preventDefault: () => void }) => {
    e.preventDefault();
    console.log("Form Submitted", formData);
  };

  return (
    <div className="flex min-h-screen flex-col bg-foreground text-background md:flex-row">
      {/* Left form section */}
      <div className="mx-auto max-w-3xl flex-1 p-6">
        <h2 className="mb-2 text-gray-400 text-sm">
          Information &gt; Shipping &gt; Payment
        </h2>
        <h1 className="mb-6 font-bold text-2xl">Contact</h1>
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            name="email"
            placeholder="Email or mobile phone number"
            className="mb-4 w-full rounded border border-gray-700 bg-transparent p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <div className="mb-6">
            <label className="flex items-center gap-2">
              <input type="checkbox" className="accent-blue-500" />
              <span>Email me with news and offers</span>
            </label>
          </div>

          <h2 className="mb-4 font-bold text-xl">Shipping address</h2>
          <select
            name="country"
            value={formData.country}
            onChange={handleChange}
            className="mb-4 w-full rounded border border-gray-700 bg-foreground p-3"
          >
            <option value="United States">United States</option>
            <option value="India">India</option>
            <option value="United Kingdom">United Kingdom</option>
          </select>

          <div className="mb-4 flex gap-4">
            <input
              type="text"
              name="firstName"
              placeholder="First name (optional)"
              className="w-1/2 rounded border border-gray-700 bg-foreground p-3"
              value={formData.firstName}
              onChange={handleChange}
            />
            <input
              type="text"
              name="lastName"
              placeholder="Last name"
              className="w-1/2 rounded border border-gray-700 bg-foreground p-3"
              value={formData.lastName}
              onChange={handleChange}
              required
            />
          </div>

          <input
            type="text"
            name="address"
            placeholder="Address"
            className="mb-4 w-full rounded border border-gray-700 bg-foreground p-3"
            value={formData.address}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="apartment"
            placeholder="Apartment, suite, etc. (optional)"
            className="mb-4 w-full rounded border border-gray-700 bg-foreground p-3"
            value={formData.apartment}
            onChange={handleChange}
          />

          <div className="mb-4 flex gap-4">
            <input
              type="text"
              name="city"
              placeholder="City"
              className="w-1/3 rounded border border-gray-700 bg-foreground p-3"
              value={formData.city}
              onChange={handleChange}
              required
            />
            <input
              type="text"
              name="state"
              placeholder="State"
              className="w-1/3 rounded border border-gray-700 bg-foreground p-3"
              value={formData.state}
              onChange={handleChange}
              required
            />
            <input
              type="text"
              name="zip"
              placeholder="ZIP code"
              className="w-1/3 rounded border border-gray-700 bg-foreground p-3"
              value={formData.zip}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-6">
            <label className="flex items-center gap-2">
              <input type="checkbox" className="accent-blue-500" />
              <span>Save this information for next time</span>
            </label>
          </div>

          <button
            type="submit"
            className="w-full rounded bg-blue-500 p-3 font-semibold text-white hover:bg-blue-600"
          >
            Continue to shipping
          </button>
        </form>
      </div>

      {/* Right order summary section */}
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
            <span className="text-gray-400">Calculated at next step</span>
          </div>
          <div className="mt-4 flex justify-between font-bold text-lg">
            <span>Total</span>
            <span className="text-white">USD $15.00</span>
          </div>
        </div>
      </div>
    </div>
  );
}
