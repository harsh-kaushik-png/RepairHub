"use client";

import { useState } from "react";

interface Repair {
  _id: string;
  fullName: string;
  phone: string;
  brand: string;
  model: string;
  problem: string;
  address: string;
  preferredDate: string;
  status: string;
}

export default function TrackPage() {
  const [phone, setPhone] = useState("");
  const [repair, setRepair] = useState<Repair | null>(null);
  const [loading, setLoading] = useState(false);

  async function trackRepair() {
    if (!phone) {
      alert("Please enter your phone number.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/track", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ phone }),
      });

      const data = await res.json();

      if (data.success) {
        setRepair(data.repair);
      } else {
        setRepair(null);
        alert(data.message);
      }
    } catch (error) {
      console.error(error);
      alert("Server Error");
    }

    setLoading(false);
  }

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6">

      <div className="w-full max-w-5xl bg-slate-900 rounded-3xl shadow-2xl p-10">

        {/* Header */}

        <div className="text-center mb-10">

          <div className="text-6xl mb-4">
            📱
          </div>

          <h1 className="text-5xl font-extrabold text-white">
            RepairHub
          </h1>

          <p className="text-slate-400 mt-3 text-lg">
            Track Your Mobile Repair
          </p>

        </div>

        {/* Search */}

        <div className="flex flex-col md:flex-row gap-4">

          <input
            type="text"
            placeholder="Enter Registered Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="flex-1 rounded-2xl bg-slate-800 border border-slate-700 px-5 py-4 text-white outline-none focus:border-blue-500"
          />

          <button
            onClick={trackRepair}
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-2xl font-bold transition"
          >
            {loading ? "Searching..." : "🔍 Track Repair"}
          </button>

        </div>
        {repair && (

<div className="mt-10">

  {/* Device Card */}

  <div className="bg-slate-800 rounded-3xl p-8 shadow-xl flex flex-col md:flex-row gap-8 items-center">

    <img
      src="https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500"
      alt="Phone"
      className="w-56 h-56 object-contain bg-white rounded-2xl p-4"
    />

    <div className="flex-1">

      <h2 className="text-4xl font-bold text-white">
        {repair.brand.toUpperCase()} {repair.model}
      </h2>

      <p className="text-slate-400 mt-2">
        Your device is currently under service.
      </p>

      <div className="grid grid-cols-2 gap-4 mt-8">

        <div className="bg-slate-900 rounded-xl p-4">
          <p className="text-gray-400">Repair ID</p>
          <p className="font-bold text-white">
            {repair._id.slice(-6)}
          </p>
        </div>

        <div className="bg-slate-900 rounded-xl p-4">
          <p className="text-gray-400">Technician</p>
          <p className="font-bold text-white">
            RepairHub Team
          </p>
        </div>

        <div className="bg-slate-900 rounded-xl p-4">
          <p className="text-gray-400">Warranty</p>
          <p className="font-bold text-green-400">
            Available
          </p>
        </div>

        <div className="bg-slate-900 rounded-xl p-4">
          <p className="text-gray-400">
            Estimated Delivery
          </p>
          <p className="font-bold text-white">
            2-3 Days
          </p>
        </div>

      </div>

    </div>

  </div>

  {/* Repair Details */}

  <div className="mt-8 bg-slate-800 rounded-3xl p-8 shadow-xl">

    <h2 className="text-3xl font-bold text-white mb-6">
      📋 Repair Details
    </h2>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

      <div>
        <p className="text-gray-400">Customer</p>
        <p className="text-xl font-semibold text-white">
          {repair.fullName}
        </p>
      </div>

      <div>
        <p className="text-gray-400">Phone</p>
        <p className="text-xl font-semibold text-white">
          {repair.phone}
        </p>
      </div>

      <div>
        <p className="text-gray-400">Problem</p>
        <p className="text-xl font-semibold text-white">
          {repair.problem}
        </p>
      </div>

      <div>
        <p className="text-gray-400">Address</p>
        <p className="text-xl font-semibold text-white">
          {repair.address}
        </p>
      </div>

      <div>
        <p className="text-gray-400">Preferred Date</p>
        <p className="text-xl font-semibold text-white">
          {repair.preferredDate?.substring(0, 10)}
        </p>
      </div>
      <div>
                  <p className="text-gray-400">Current Status</p>

                  <span
                    className={`inline-block mt-2 px-6 py-3 rounded-full font-bold ${
                      repair.status === "Completed"
                        ? "bg-green-600"
                        : repair.status === "In Progress"
                        ? "bg-yellow-500 text-black"
                        : "bg-red-600"
                    }`}
                  >
                    {repair.status}
                  </span>
                </div>

              </div>

              {/* Repair Progress */}

              <div className="mt-10">

                <h3 className="text-2xl font-bold text-white mb-8">
                  Repair Progress
                </h3>

                <div className="flex items-center justify-between">

                  {/* Booked */}
                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 rounded-full bg-green-500"></div>
                    <p className="mt-2 text-sm text-gray-300">Booked</p>
                  </div>

                  <div className="flex-1 h-1 bg-green-500 mx-2"></div>

                  {/* Diagnosis */}
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-8 h-8 rounded-full ${
                        repair.status === "Pending"
                          ? "bg-gray-500"
                          : "bg-green-500"
                      }`}
                    ></div>

                    <p className="mt-2 text-sm text-gray-300">
                      Diagnosis
                    </p>
                  </div>

                  <div className="flex-1 h-1 bg-green-500 mx-2"></div>

                  {/* Repairing */}
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-8 h-8 rounded-full ${
                        repair.status === "Completed"
                          ? "bg-green-500"
                          : repair.status === "In Progress"
                          ? "bg-yellow-500"
                          : "bg-gray-500"
                      }`}
                    ></div>

                    <p className="mt-2 text-sm text-gray-300">
                      Repairing
                    </p>
                  </div>

                  <div className="flex-1 h-1 bg-green-500 mx-2"></div>

                  {/* Completed */}
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-8 h-8 rounded-full ${
                        repair.status === "Completed"
                          ? "bg-green-500"
                          : "bg-gray-500"
                      }`}
                    ></div>

                    <p className="mt-2 text-sm text-gray-300">
                      Completed
                    </p>
                  </div>

                </div>

              </div>

            </div>

          </div>

        )}

      </div>

    </div>
  );
}
