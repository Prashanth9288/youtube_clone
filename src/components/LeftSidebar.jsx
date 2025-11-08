import React from "react";

export default function LeftSidebar() {
  const items = ["Home", "Subscriptions", "Library", "History"];
  return (
    <aside className="w-60 bg-white border-r hidden md:block">
      <ul className="p-4 space-y-2">
        {items.map((i) => (
          <li key={i} className="py-2 px-2 rounded hover:bg-gray-100 cursor-pointer">
            {i}
          </li>
        ))}
      </ul>
    </aside>
  );
}
