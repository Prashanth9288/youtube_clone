import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Header() {
  const { user, logout } = useAuth();
  return (
    <header className="bg-white shadow px-4 py-3 flex items-center justify-between">
      <Link to="/" className="flex items-center gap-2">
        <div className="text-red-600 font-bold">YT</div>
        <h1 className="text-xl font-semibold">YouTube Clone</h1>
      </Link>

      <div className="flex items-center gap-4">
        {user ? (
          <>
            <span className="text-sm">Hi, {user.email}</span>
            <button
              onClick={() => logout()}
              className="px-3 py-1 bg-red-500 text-white rounded"
            >
              Logout
            </button>
          </>
        ) : (
          <Link to="/login" className="px-3 py-1 bg-blue-600 text-white rounded">
            Login
          </Link>
        )}
      </div>
    </header>
  );
}
