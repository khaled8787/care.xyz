"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Swal from "sweetalert2";
import { useRouter } from "next/navigation";

export default function MyBookingsPage() {
  const [bookings, setBookings] = useState([]);
  const router = useRouter();

  // ✅ Private Route check
  useEffect(() => {
    const currentUser = localStorage.getItem("currentUser");
    if (!currentUser) {
      router.push("/login"); // redirect to login if not logged in
      return;
    }

    const stored = JSON.parse(localStorage.getItem("myBookings")) || [];
    setBookings(stored);
  }, [router]);

  // Cancel Booking
  const handleCancel = (id) => {
    Swal.fire({
      title: "Cancel Booking?",
      text: "Are you sure you want to cancel this booking?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#ef4444",
      cancelButtonColor: "#06b6d4",
      confirmButtonText: "Yes, Cancel",
    }).then((result) => {
      if (result.isConfirmed) {
        const updated = bookings.map((b) =>
          b.id === id ? { ...b, status: "Cancelled" } : b
        );
        setBookings(updated);
        localStorage.setItem("myBookings", JSON.stringify(updated));

        Swal.fire("Cancelled!", "Your booking has been cancelled.", "success");
      }
    });
  };

  // View Booking Details
  const handleView = (booking) => {
    Swal.fire({
      title: booking.serviceName,
      html: `
        <p><b>Duration:</b> ${booking.duration}</p>
        <p><b>Location:</b> ${booking.location}</p>
        <p><b>Total Cost:</b> $${booking.totalCost}</p>
        <p><b>Status:</b> ${booking.status}</p>
      `,
      confirmButtonColor: "#06b6d4",
    });
  };

  return (
    <section className="mt-8 min-h-screen bg-gradient-to-br from-[#0B132B] to-[#1C2541] py-16">
      <div className="container mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold text-white text-center mb-12"
        >
          My Bookings
        </motion.h2>

        {bookings.length === 0 ? (
          <p className="text-center text-white/80">
            No bookings found.
          </p>
        ) : (
          <div className="grid md:grid-cols-2 gap-8">
            {bookings.map((booking, index) => (
              <motion.div
                key={booking.id}
                initial={{ opacity: 0, rotateX: -20, y: 60 }}
                animate={{ opacity: 1, rotateX: 0, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.03 }}
                className="bg-[#1B1F3B] p-6 rounded-2xl shadow-2xl text-white"
              >
                <h3 className="text-2xl font-semibold mb-2">
                  {booking.serviceName}
                </h3>

                <p className="text-white/80 mb-1">
                  <b>Duration:</b> {booking.duration} hours
                </p>
                <p className="text-white/80 mb-1">
                  <b>Location:</b> {booking.location}
                </p>
                <p className="text-white/80 mb-1">
                  <b>Total Cost:</b> ${booking.totalCost}
                </p>

                <span
                  className={`inline-block mt-2 px-3 py-1 rounded-full text-sm font-semibold
                    ${
                      booking.status === "Pending"
                        ? "bg-yellow-500"
                        : booking.status === "Cancelled"
                        ? "bg-red-500"
                        : "bg-green-500"
                    }`}
                >
                  {booking.status}
                </span>

                <div className="flex gap-4 mt-6">
                  <button
                    onClick={() => handleView(booking)}
                    className="flex-1 bg-cyan-500 hover:bg-cyan-600 py-2 rounded-lg font-semibold transition-all"
                  >
                    View Details
                  </button>

                  {booking.status !== "Cancelled" && (
                    <button
                      onClick={() => handleCancel(booking.id)}
                      className="flex-1 bg-red-500 hover:bg-red-600 py-2 rounded-lg font-semibold transition-all"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
