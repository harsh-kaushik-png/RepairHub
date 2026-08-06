import Hero3D from "./components/Hero3D";
import Link from "next/link";
export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-blue-950 text-white">

      {/* Navbar */}
      <nav className="flex justify-between items-center px-12 py-6 border-b border-gray-800">
        <h1 className="text-4xl font-bold text-blue-500">
          RepairHub
        </h1>

        <div className="flex items-center gap-10 text-xl">
          <a href="#" className="hover:text-blue-500 transition">
            Home
          </a>

          <a href="#" className="hover:text-blue-500 transition">
            Services
          </a>

          <a href="#" className="hover:text-blue-500 transition">
            Contact
          </a>

          <Link href="/login">
  <button className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded-lg transition">
    Login
  </button>
</Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="text-center py-24 px-6">
        <h2 className="text-7xl font-extrabold mb-6">
          Smart Mobile Repair
        </h2>

        <p className="text-2xl text-gray-300 mb-12">
          Fast • Trusted • Doorstep Repair
        </p>

        <Hero3D />

        <div className="flex justify-center gap-8">
        <Link href="/book-repair">
  <button className="bg-blue-600 hover:bg-blue-700 px-10 py-5 rounded-xl text-2xl font-bold">
    Book Repair
  </button>
</Link>

          <Link href="/track">
  <button className="border border-white hover:bg-white hover:text-black transition px-10 py-4 rounded-xl text-xl">
    Track Repair
  </button>
</Link>
        </div>
      </section>

      {/* Features */}
      <section className="grid md:grid-cols-4 gap-8 px-12 pb-20">

        <div className="bg-gray-900 rounded-xl p-8 text-center hover:bg-blue-900 hover:scale-105 transition">
          <div className="text-5xl">⭐</div>

          <h3 className="text-3xl font-bold mt-4">
            1000+
          </h3>

          <p className="text-gray-400">
            Repairs Completed
          </p>
        </div>

        <div className="bg-gray-900 rounded-xl p-8 text-center hover:bg-blue-900 hover:scale-105 transition">
          <div className="text-5xl">🛠️</div>

          <h3 className="text-3xl font-bold mt-4">
            Certified
          </h3>

          <p className="text-gray-400">
            Engineers
          </p>
        </div>

        <div className="bg-gray-900 rounded-xl p-8 text-center hover:bg-blue-900 hover:scale-105 transition">
          <div className="text-5xl">🚚</div>

          <h3 className="text-3xl font-bold mt-4">
            Doorstep
          </h3>

          <p className="text-gray-400">
            Service
          </p>
        </div>

        <div className="bg-gray-900 rounded-xl p-8 text-center hover:bg-blue-900 hover:scale-105 transition">
          <div className="text-5xl">📞</div>

          <h3 className="text-3xl font-bold mt-4">
            24/7
          </h3>

          <p className="text-gray-400">
            Support
          </p>
        </div>

      </section>

      {/* Services */}
      <section className="py-20 px-12">

        <h2 className="text-5xl font-bold text-center mb-16">
          Our Services
        </h2>

        <div className="grid md:grid-cols-3 gap-10">

          <div className="bg-gray-900 rounded-xl p-8 hover:bg-blue-900 hover:scale-105 transition">
            <div className="text-6xl mb-6">📱</div>

            <h3 className="text-2xl font-bold mb-4">
              Screen Replacement
            </h3>

            <p className="text-gray-400">
              Original display replacement with warranty.
            </p>

            <h4 className="text-blue-500 text-3xl font-bold mt-6">
              
            </h4>
          </div>

          <div className="bg-gray-900 rounded-xl p-8 hover:bg-blue-900 hover:scale-105 transition">
            <div className="text-6xl mb-6">🔋</div>

            <h3 className="text-2xl font-bold mb-4">
              Battery Replacement
            </h3>

            <p className="text-gray-400">
              Fast battery replacement at your doorstep.
            </p>

            <h4 className="text-blue-500 text-3xl font-bold mt-6">
              
            </h4>
          </div>

          <div className="bg-gray-900 rounded-xl p-8 hover:bg-blue-900 hover:scale-105 transition">
            <div className="text-6xl mb-6">💧</div>

            <h3 className="text-2xl font-bold mb-4">
              Water Damage Repair
            </h3>

            <p className="text-gray-400">
              Complete motherboard cleaning and repair.
            </p>

            <h4 className="text-blue-500 text-3xl font-bold mt-6">
              
            </h4>
          </div>

        </div>

      </section>
      {/* ================= Customer Reviews ================= */}

<section className="py-24 px-12 bg-black text-white">

<h2 className="text-5xl font-bold text-center mb-16">
  What Our Customers Say
</h2>

<div className="grid md:grid-cols-3 gap-8">

  {/* Review 1 */}
  <div className="bg-gray-900 rounded-xl p-8 hover:scale-105 transition duration-300 shadow-lg">

    <div className="text-yellow-400 text-2xl">
      ⭐⭐⭐⭐⭐
    </div>

    <p className="mt-6 text-gray-300">
      Excellent service. My phone was repaired within one hour.
      The engineer was professional and polite.
    </p>

    <div className="mt-6">
      <h3 className="text-xl font-bold">
        Rahul Sharma
      </h3>

      <p className="text-gray-400">
        Delhi
      </p>
    </div>

  </div>

  {/* Review 2 */}
  <div className="bg-gray-900 rounded-xl p-8 hover:scale-105 transition duration-300 shadow-lg">

    <div className="text-yellow-400 text-2xl">
      ⭐⭐⭐⭐⭐
    </div>

    <p className="mt-6 text-gray-300">
      Affordable pricing and original spare parts.
      Highly recommended for mobile repairs.
    </p>

    <div className="mt-6">
      <h3 className="text-xl font-bold">
        Priya Verma
      </h3>

      <p className="text-gray-400">
        Chandigarh
      </p>
    </div>

  </div>

  {/* Review 3 */}
  <div className="bg-gray-900 rounded-xl p-8 hover:scale-105 transition duration-300 shadow-lg">

    <div className="text-yellow-400 text-2xl">
      ⭐⭐⭐⭐⭐
    </div>

    <p className="mt-6 text-gray-300">
      Best repair experience.
      Fast pickup and doorstep delivery.
    </p>

    <div className="mt-6">
      <h3 className="text-xl font-bold">
        Amit Kumar
      </h3>

      <p className="text-gray-400">
        Ludhiana
      </p>
    </div>

  </div>

</div>

</section>

{/* ================= End Customer Reviews ================= */}

    </main>
  );
  
}