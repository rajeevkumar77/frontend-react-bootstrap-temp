import React from "react";
import Header from "../components/common/Header";
import Footer from "../components/common/Footer";

export default function UserLayout({ children }) {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Header />
      <main className="flex-grow-1">{children}</main>
      <Footer />
    </div>
  );
}
