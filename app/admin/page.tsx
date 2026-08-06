"use client";

import AnalyticsChart from "@/components/AnalyticsChart";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface Repair {
  _id: string;
  fullName: string;
  customerName?: string;
  phone: string;
  brand: string;
  model: string;
  problem?: string;
  status: string;

  repairCost?: number;
  gst?: number;
  paymentStatus?: string;
}

export default function AdminPage() {
  const router = useRouter();

  const [repairs, setRepairs] = useState<Repair[]>([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const totalRepairs = repairs.length;

  const pendingRepairs = repairs.filter(
    (r) => r.status === "Pending"
  ).length;

  const progressRepairs = repairs.filter(
    (r) => r.status === "In Progress"
  ).length;

  const completedRepairs = repairs.filter(
    (r) => r.status === "Completed"
  ).length;

  useEffect(() => {
    const admin = localStorage.getItem("admin");

    if (!admin) {
      router.push("/login");
      return;
    }

    fetchRepairs();
  }, []);

  async function fetchRepairs() {
    try {
      const res = await fetch("/api/repairs");
      const data = await res.json();

      if (Array.isArray(data)) {
        setRepairs(data);
      } else if (Array.isArray(data.repairs)) {
        setRepairs(data.repairs);
      } else {
        setRepairs([]);
      }
    } catch (error) {
      console.error(error);
      setRepairs([]);
    }
  }

  async function updateStatus(id: string, status: string) {
    try {
      const res = await fetch(`/api/repairs/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status }),
      });

      if (res.ok) {
        fetchRepairs();
      } else {
        alert("Status update failed.");
      }
    } catch (error) {
      console.error(error);
    }
  }

  async function deleteRepair(id: string) {
    const ok = confirm("Delete this repair?");

    if (!ok) return;

    try {
      const res = await fetch(`/api/repairs/${id}`, {
        method: "DELETE",
      });

      const data = await res.json();

      if (data.success) {
        fetchRepairs();
      } else {
        alert("Delete failed.");
      }
    } catch (error) {
      console.error(error);
      alert("Server Error");
    }
  }

  function logout() {
    localStorage.removeItem("admin");
    router.push("/login");
  }

  const filteredRepairs = repairs.filter((repair) => {
    const matchesSearch =
      (repair.fullName || repair.customerName || "")
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      repair.phone.includes(search);

    const matchesFilter =
      filter === "All" || repair.status === filter;

    return matchesSearch && matchesFilter;
  });
  return (
    <div className="min-h-screen bg-slate-950 text-white p-10">
  
      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between items-center mb-10 gap-6">
  
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight">
            RepairHub
          </h1>
  
          <p className="text-gray-400 mt-2">
            Mobile Repair Management Dashboard
          </p>
        </div>
  
        <div className="flex items-center gap-4">
  
          <div className="bg-slate-900 border border-slate-700 rounded-xl px-5 py-3">
            👤 Admin
          </div>
  
          <button
            onClick={logout}
            className="bg-red-600 hover:bg-red-700 transition px-5 py-3 rounded-xl font-semibold"
          >
            Logout
          </button>
  
        </div>
  
      </div>
  
      {/* Dashboard Cards */}
  
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-10">
  
        <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6">
          <div className="text-4xl">📱</div>
  
          <h2 className="text-5xl font-bold text-blue-400 mt-4">
            {totalRepairs}
          </h2>
  
          <p className="text-gray-400 mt-2">
            Total Repairs
          </p>
        </div>
  
        <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6">
          <div className="text-4xl">⏳</div>
  
          <h2 className="text-5xl font-bold text-yellow-400 mt-4">
            {pendingRepairs}
          </h2>
  
          <p className="text-gray-400 mt-2">
            Pending
          </p>
        </div>
  
        <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6">
          <div className="text-4xl">🔧</div>
  
          <h2 className="text-5xl font-bold text-orange-400 mt-4">
            {progressRepairs}
          </h2>
  
          <p className="text-gray-400 mt-2">
            In Progress
          </p>
        </div>
  
        <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6">
          <div className="text-4xl">✅</div>
  
          <h2 className="text-5xl font-bold text-green-400 mt-4">
            {completedRepairs}
          </h2>
  
          <p className="text-gray-400 mt-2">
            Completed
          </p>
        </div>
  
      </div>
      {/* Analytics */}
<div className="mb-8">
  <AnalyticsChart
    pending={pendingRepairs}
    progress={progressRepairs}
    completed={completedRepairs}
  />
</div>

{/* Search & Filter */}
<div className="bg-slate-900 border border-slate-700 rounded-2xl p-6 mb-8">

  <div className="flex flex-col lg:flex-row justify-between items-center gap-4">

    <input
      type="text"
      placeholder="🔍 Search customer or phone..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className="w-full lg:w-96 px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 outline-none"
    />

    <div className="flex flex-wrap gap-3">

      <button
        onClick={() => setFilter("All")}
        className={`px-5 py-2 rounded-lg transition ${
          filter === "All"
            ? "bg-blue-600"
            : "bg-slate-800 hover:bg-slate-700"
        }`}
      >
        All
      </button>

      <button
        onClick={() => setFilter("Pending")}
        className={`px-5 py-2 rounded-lg transition ${
          filter === "Pending"
            ? "bg-yellow-500 text-black"
            : "bg-slate-800 hover:bg-slate-700"
        }`}
      >
        Pending
      </button>

      <button
        onClick={() => setFilter("In Progress")}
        className={`px-5 py-2 rounded-lg transition ${
          filter === "In Progress"
            ? "bg-orange-500"
            : "bg-slate-800 hover:bg-slate-700"
        }`}
      >
        Progress
      </button>

      <button
        onClick={() => setFilter("Completed")}
        className={`px-5 py-2 rounded-lg transition ${
          filter === "Completed"
            ? "bg-green-600"
            : "bg-slate-800 hover:bg-slate-700"
        }`}
      >
        Completed
      </button>

    </div>

  </div>

</div>

{/* Repairs Table */}

<div className="overflow-x-auto rounded-2xl border border-slate-700">

<table className="w-full">

  <thead className="bg-blue-600">

    <tr>

      <th className="p-4">Customer</th>

      <th className="p-4">Phone</th>

      <th className="p-4">Brand</th>

      <th className="p-4">Model</th>

      <th className="p-4">Status</th>

      <th className="p-4">Action</th>

    </tr>

  </thead>

  <tbody>
  {filteredRepairs.map((repair) => (

<tr
  key={repair._id}
  className="border-t border-slate-700 text-center hover:bg-slate-900 transition"
>

  {/* Customer */}
  <td className="p-4 font-semibold">
    {repair.fullName || repair.customerName}
  </td>

  {/* Phone */}
  <td className="p-4">
    {repair.phone}
  </td>

  {/* Brand */}
  <td className="p-4">
    {repair.brand}
  </td>

  {/* Model */}
  <td className="p-4">
    {repair.model}
  </td>

  {/* Status */}
  <td className="p-4">

    <select
      value={repair.status}
      onChange={(e) =>
        updateStatus(repair._id, e.target.value)
      }
      className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-2"
    >
      <option value="Pending">
        Pending
      </option>

      <option value="In Progress">
        In Progress
      </option>

      <option value="Completed">
        Completed
      </option>

    </select>

  </td>

  {/* Action Buttons */}

  <td className="p-4">

  <td className="p-4">

  <div className="flex justify-center gap-2">

    {/* Edit */}
    <button
      onClick={() => router.push(`/edit/${repair._id}`)}
      className="bg-yellow-500 hover:bg-yellow-600 text-black px-4 py-2 rounded-lg transition"
    >
      ✏ Edit
    </button>

    {/* Invoice */}
    <button
      onClick={() => router.push(`/invoice/${repair._id}`)}
      className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg transition"
    >
      📄 Invoice
    </button>

    {/* Delete */}
    <button
      onClick={() => deleteRepair(repair._id)}
      className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg transition"
    >
      🗑 Delete
    </button>

  </div>

</td>

  </td>

</tr>

))}
  </tbody>

</table>

</div>

{/* Empty State */}

{filteredRepairs.length === 0 && (
  <div className="mt-10 text-center">

    <h2 className="text-2xl font-bold text-gray-400">
      No Repairs Found
    </h2>

    <p className="text-gray-500 mt-2">
      Try changing the search or filter.
    </p>

  </div>
)}

{/* Footer */}

<div className="mt-12 border-t border-slate-800 pt-6 flex flex-col md:flex-row justify-between items-center">

  <p className="text-gray-500">
    © {new Date().getFullYear()} RepairHub
  </p>

  <p className="text-gray-500">
    Mobile Repair Management System
  </p>

</div>

</div>
);
}