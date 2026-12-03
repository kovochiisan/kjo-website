import React from "react";

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white text-center py-6">
      &copy; {new Date().getFullYear()} KJO Prints and Advertising Solutions
      <p className="text-sm mt-2 text-gray-300">Website frontend prototype</p>
    </footer>
  );
}
