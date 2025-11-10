import React, { useState, useEffect } from "react";

export default function LandingPage() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/api/mock-data")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  });

  return (
    <section className="text-center px-6">
      <div className="">
        <span className="tracking-wide bg-neutral-200 dark:bg-neutral-700 text-neutral-800 dark:text-white transition-colors duration-300 px-3 py-1 rounded-full text-xs font-bold">
          MERN STACK
        </span>
        <h1 className="text-4xl mt-2 font-bold mb-4 text-neutral-900 dark:text-white">
          Build Faster. Launch Better.
        </h1>

        {/* fetched description from mock-data.json */}
        <p className="text-neutral-600 dark:text-neutral-400 max-w-lg text-center">
          {users.map((user, index) => (
            <p key={index}>{user.description}</p>
          ))}
        </p>

        <button className="mt-6 px-6 py-2 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 rounded-lg font-medium hover:opacity-90 transition">
          Get Started
        </button>
      </div>
    </section>
  );
}
