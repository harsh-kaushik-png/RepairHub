"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

export default function InvoicePage() {
  const params = useParams();
  const id = params?.id as string;

  const [repair, setRepair] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      fetchRepair();
    }
  }, [id]);

  async function fetchRepair() {
    try {
      const res = await fetch(`/api/repairs/${id}`);

      if (!res.ok) {
        setLoading(false);
        return;
      }

      const data = await res.json();

      if (data.success) {
        setRepair(data.repair);
      }

      setLoading(false);
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center text-white text-2xl">
        Loading Invoice...
      </div>
    );
  }

  if (!repair) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center text-red-500 text-2xl">
        Invoice Not Found
      </div>
    );
  }

  // Dynamic Invoice Values
  const repairCost = repair.repairCost || 0;
  const gst = (repairCost * (repair.gst || 0)) / 100;
  const total = repairCost + gst;

  return (
    <div className="min-h-screen bg-slate-950 py-10 px-4">

      <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-2xl p-10">

        {/* Header */}

        <h1 className="text-5xl font-bold text-center text-blue-700">
          RepairHub
        </h1>

        <p className="text-center text-gray-700 text-lg mt-2">
          Mobile Repair Invoice
        </p>

        <hr className="my-8" />

        {/* Invoice Header */}

        <div className="flex justify-between items-center border-b pb-6 mb-8">

          <div>

            <h2 className="text-3xl font-bold text-black">
              Invoice
            </h2>

            <p className="text-gray-700 mt-2">
              Invoice No :
              <span className="font-semibold">
                {" "}
                INV-{repair._id.slice(-6).toUpperCase()}
              </span>
            </p>

            <p className="text-gray-700">
              Date : {new Date().toLocaleDateString()}
            </p>

          </div>

          <div className="text-right">

            <h2 className="text-3xl font-bold text-blue-700">
              RepairHub
            </h2>

            <p className="text-gray-700">
              Mobile Repair Service
            </p>

            <p className="text-gray-700">
              Rudra Colony
            </p>

            <p className="text-gray-700">
              GSTIN : 22AAAAA0000A1Z5
            </p>

          </div>

        </div>

        {/* Customer Details */}

        <div className="grid grid-cols-2 gap-8">

          <div>
            <h3 className="font-bold text-black">Customer</h3>
            <p className="text-gray-700">{repair.fullName}</p>
          </div>

          <div>
            <h3 className="font-bold text-black">Phone</h3>
            <p className="text-gray-700">{repair.phone}</p>
          </div>

          <div>
            <h3 className="font-bold text-black">Email</h3>
            <p className="text-gray-700">{repair.email}</p>
          </div>

          <div>
            <h3 className="font-bold text-black">Brand</h3>
            <p className="text-gray-700">{repair.brand}</p>
          </div>

          <div>
            <h3 className="font-bold text-black">Model</h3>
            <p className="text-gray-700">{repair.model}</p>
          </div>

          <div>
            <h3 className="font-bold text-black">Problem</h3>
            <p className="text-gray-700">{repair.problem}</p>
          </div>

          <div>
            <h3 className="font-bold text-black">Repair Status</h3>
            <p className="text-green-600 font-semibold">
              {repair.status}
            </p>
          </div>

          <div>
            <h3 className="font-bold text-black">Preferred Date</h3>
            <p className="text-gray-700">
              {repair.preferredDate}
            </p>
          </div>

        </div>

        <hr className="my-8" />

        {/* Invoice Amount */}

        <div className="space-y-5 text-xl">

          <div className="flex justify-between">

            <span className="text-black font-medium">
              Repair Cost
            </span>

            <span className="text-black">
              ₹ {repairCost}
            </span>

          </div>

          <div className="flex justify-between">

            <span className="text-black font-medium">
              GST ({repair.gst}%)
            </span>

            <span className="text-black">
              ₹ {gst.toFixed(2)}
            </span>

          </div>

          <div className="flex justify-between">

            <span className="text-black font-medium">
              Payment Status
            </span>

            <span
              className={`font-bold ${
                repair.paymentStatus === "Paid"
                  ? "text-green-600"
                  : "text-red-600"
              }`}
            >
              {repair.paymentStatus}
            </span>

          </div>

          <div className="border-t pt-5 flex justify-between text-3xl font-bold text-blue-700">

            <span>Total</span>

            <span>
              ₹ {total.toFixed(2)}
            </span>

          </div>

        </div>

        {/* Print */}

        <div className="mt-12 flex justify-center">

          <button
            onClick={() => window.print()}
            className="bg-blue-600 hover:bg-blue-700 transition text-white px-10 py-4 rounded-xl font-semibold text-lg"
          >
            🖨 Print Invoice
          </button>

        </div>

      </div>

    </div>
  );
}