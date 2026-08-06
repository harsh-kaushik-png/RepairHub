"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

export default function EditRepairPage() {
  const { id } = useParams();
  const router = useRouter();

  const [repair, setRepair] = useState<any>(null);

  useEffect(() => {
    fetchRepair();
  }, []);

  async function fetchRepair() {
    const res = await fetch(`/api/repairs/${id}`);
    const data = await res.json();

    if (data.success) {
      setRepair(data.repair);
    }
  }

  async function saveRepair() {
    const res = await fetch(`/api/repairs/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(repair),
    });

    const data = await res.json();

    if (data.success) {
      alert("Repair updated successfully!");
      router.push("/admin");
    } else {
      alert("Update failed.");
    }
  }

  if (!repair) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white text-2xl">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 p-10">

      <div className="max-w-3xl mx-auto bg-slate-900 rounded-2xl p-8">

        <h1 className="text-4xl font-bold text-white mb-8">
          Edit Repair
        </h1>

        <div className="space-y-6">

          <div>
            <label className="block text-white mb-2">
              Repair Cost (₹)
            </label>

            <input
              type="number"
              value={repair.repairCost}
              onChange={(e) =>
                setRepair({
                  ...repair,
                  repairCost: Number(e.target.value),
                })
              }
              className="w-full p-3 rounded-lg bg-slate-800 text-white"
            />
          </div>

          <div>
            <label className="block text-white mb-2">
              GST (%)
            </label>

            <input
              type="number"
              value={repair.gst}
              onChange={(e) =>
                setRepair({
                  ...repair,
                  gst: Number(e.target.value),
                })
              }
              className="w-full p-3 rounded-lg bg-slate-800 text-white"
            />
          </div>

          <div>
            <label className="block text-white mb-2">
              Payment Status
            </label>

            <select
              value={repair.paymentStatus}
              onChange={(e) =>
                setRepair({
                  ...repair,
                  paymentStatus: e.target.value,
                })
              }
              className="w-full p-3 rounded-lg bg-slate-800 text-white"
            >
              <option value="Pending">Pending</option>
              <option value="Paid">Paid</option>
            </select>
          </div>

          <div>
            <label className="block text-white mb-2">
              Repair Status
            </label>

            <select
              value={repair.status}
              onChange={(e) =>
                setRepair({
                  ...repair,
                  status: e.target.value,
                })
              }
              className="w-full p-3 rounded-lg bg-slate-800 text-white"
            >
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>
          </div>

          <button
            onClick={saveRepair}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl text-lg font-semibold"
          >
            Save Changes
          </button>

        </div>

      </div>

    </div>
  );
}