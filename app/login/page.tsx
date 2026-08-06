"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  function login() {
    if (username === "admin" && password === "1234") {
      localStorage.setItem("admin", "true");
      router.push("/admin");
    } else {
      alert("Wrong Username or Password");
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-black">
      <div className="bg-gray-900 p-10 rounded-xl w-[420px]">

        <h1 className="text-4xl text-center font-bold mb-8">
          Admin Login
        </h1>

        <input
          className="w-full p-3 rounded bg-gray-800 mb-5"
          placeholder="Username"
          onChange={(e)=>setUsername(e.target.value)}
        />

        <input
          type="password"
          className="w-full p-3 rounded bg-gray-800 mb-6"
          placeholder="Password"
          onChange={(e)=>setPassword(e.target.value)}
        />

        <button
          onClick={login}
          className="w-full bg-blue-600 p-3 rounded hover:bg-blue-700"
        >
          Login
        </button>

      </div>
    </div>
  );
}