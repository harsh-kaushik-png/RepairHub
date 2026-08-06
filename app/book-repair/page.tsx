"use client";

import { useState } from "react";
import { repairSchema } from "@/lib/validations/repair";

export default function BookRepair() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setLoading(true);
    setSuccess("");
    setError("");

    try {
      const form = e.currentTarget;
      const formData = new FormData(form);

      const data = {
        fullName: String(formData.get("fullName") || ""),
        phone: String(formData.get("phone") || ""),
        email: String(formData.get("email") || ""),
        brand: String(formData.get("brand") || ""),
        model: String(formData.get("model") || ""),
        problem: String(formData.get("problem") || ""),
        address: String(formData.get("address") || ""),
        preferredDate: String(
          formData.get("preferredDate") || ""
        ),
      };

      const validation = repairSchema.safeParse(data);

      if (!validation.success) {
        setError(
          Object.values(validation.error.flatten().fieldErrors)
            .flat()
            .join("\n")
        );
        return;
      }

      const res = await fetch("/api/book-repair", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(validation.data),
      });

      const result = await res.json();

      if (result.success) {
        setSuccess("✅ Repair booked successfully!");
        setSubmitted(true);
        form.reset();
      } else {
        setError(result.message || "Failed to book repair.");
      }
    } catch (err) {
      console.error(err);
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
    <div className="w-full max-w-3xl rounded-2xl bg-gray-900 p-6 shadow-2xl sm:p-8 lg:p-10">
    <h1 className="text-center text-3xl font-bold text-blue-500 sm:text-4xl lg:text-5xl">
        Book Your Repair
      </h1>

      <p className="mt-4 mb-8 text-center text-sm text-gray-400 sm:text-base lg:mb-10">
        Fill the form below and our engineer will contact you shortly.
      </p>

      {success && (
        <div className="mb-5 rounded-lg bg-green-600 p-4 text-white">
          {success}
        </div>
      )}

      {error && (
        <div className="mb-5 whitespace-pre-line rounded-lg bg-red-600 p-4 text-white">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <input
          name="fullName"
          type="text"
          placeholder="Full Name"
          className="w-full rounded-lg border border-gray-700 bg-gray-800 p-3 text-sm outline-none transition focus:border-blue-500 sm:p-4 sm:text-base"
        />

        <input
          name="phone"
          type="tel"
          placeholder="Phone Number"
          className="w-full rounded-lg border border-gray-700 bg-gray-800 p-3 text-sm outline-none transition focus:border-blue-500 sm:p-4 sm:text-base"
        />

        <input
          name="email"
          type="email"
          placeholder="Email Address"
          className="w-full rounded-lg border border-gray-700 bg-gray-800 p-3 text-sm outline-none transition focus:border-blue-500 sm:p-4 sm:text-base"
        />

        <input
          name="brand"
          type="text"
          placeholder="Mobile Brand"
          className="w-full rounded-lg border border-gray-700 bg-gray-800 p-3 text-sm outline-none transition focus:border-blue-500 sm:p-4 sm:text-base"
        />

        <input
          name="model"
          type="text"
          placeholder="Model Name"
          className="w-full rounded-lg border border-gray-700 bg-gray-800 p-3 text-sm outline-none transition focus:border-blue-500 sm:p-4 sm:text-base"
        />

        <textarea
          name="problem"
          rows={5}
          placeholder="Describe the Problem..."
          className="w-full rounded-lg border border-gray-700 bg-gray-800 p-3 text-sm outline-none transition focus:border-blue-500 sm:p-4 sm:text-base"
        />

        <input
          name="address"
          type="text"
          placeholder="Your Address"
         className="w-full rounded-lg border border-gray-700 bg-gray-800 p-3 text-sm outline-none transition focus:border-blue-500 sm:p-4 sm:text-base"
        />

        <input
          name="preferredDate"
          type="date"
          className="w-full rounded-lg border border-gray-700 bg-gray-800 p-3 text-sm outline-none transition focus:border-blue-500 sm:p-4 sm:text-base"
        />

        <button
          type="submit"
          disabled={loading}
          className={`w-full rounded-lg py-4 text-xl font-bold transition ${
            loading
              ? "bg-gray-600 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {loading ? "Booking Repair..." : "Book Repair"}
        </button>
      </form>
    </div>
  </main>
);
}