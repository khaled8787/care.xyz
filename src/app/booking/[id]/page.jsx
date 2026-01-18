"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Swal from "sweetalert2";

export default function BookingPage() {
  const { id } = useParams();
  const router = useRouter();

  const [service, setService] = useState(null);
  const [duration, setDuration] = useState(1);
  const [location, setLocation] = useState({
    division: "",
    district: "",
    city: "",
    area: "",
    address: "",
  });

  useEffect(() => {
    fetch("/data/services.json")
      .then((res) => res.json())
      .then((data) => {
        const selected = data.find((item) => String(item.id) === String(id));
        setService(selected);
      });
  }, [id]);

  if (!service) {
    return <p className="text-center text-white mt-20">Loading...</p>;
  }

  const totalCost = Number(duration) * service.pricePerHour;

  const handleConfirmBooking = () => {
    // 🔴 Validation
    if (!duration || duration <= 0) {
      return Swal.fire("Error", "Please select a valid duration", "error");
    }

    for (const key in location) {
      if (!location[key]) {
        return Swal.fire(
          "Missing Information",
          `Please fill ${key}`,
          "warning"
        );
      }
    }

    // ✅ Booking Object
    const bookingData = {
      id: Date.now(),
      serviceId: service.id,
      serviceName: service.name,
      duration: `${duration} Hours`,
      location: `${location.division}, ${location.district}, ${location.city}, ${location.area}, ${location.address}`,
      totalCost,
      status: "Pending",
      createdAt: new Date().toLocaleString(),
    };

    // ✅ Save to LocalStorage
    const existingBookings =
      JSON.parse(localStorage.getItem("myBookings")) || [];

    localStorage.setItem(
      "myBookings",
      JSON.stringify([...existingBookings, bookingData])
    );

    Swal.fire({
      title: "Booking Confirmed!",
      text: "Your booking has been saved. Status: Pending",
      icon: "success",
      confirmButtonColor: "#06b6d4",
    }).then(() => {
      router.push("/my-bookings");
    });
  };

  return (
    <section className="min-h-screen bg-gradient-to-br from-[#0B132B] to-[#1C2541] py-16">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, rotateX: -20, y: 80 }}
          animate={{ opacity: 1, rotateX: 0, y: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-[#1B1F3B] rounded-2xl shadow-2xl p-8 max-w-4xl mx-auto"
        >
          <h2 className="text-3xl font-bold text-white mb-6">
            Book {service.name}
          </h2>

          {/* Duration */}
          <div className="mb-5">
            <label className="text-white block mb-2">
              Select Duration (Hours)
            </label>
            <input
              type="number"
              min="1"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              className="w-full px-4 py-2 rounded bg-[#0B132B] text-white"
            />
          </div>

          {/* Location */}
          <div className="grid md:grid-cols-2 gap-4 mb-5">
            {["division", "district", "city", "area"].map((field) => (
              <input
                key={field}
                placeholder={field}
                className="px-4 py-2 rounded bg-[#0B132B] text-white capitalize"
                onChange={(e) =>
                  setLocation({ ...location, [field]: e.target.value })
                }
              />
            ))}
          </div>

          <textarea
            placeholder="Full Address"
            className="w-full mb-5 px-4 py-2 rounded bg-[#0B132B] text-white"
            onChange={(e) =>
              setLocation({ ...location, address: e.target.value })
            }
          />

          {/* Total Cost */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-cyan-600 text-white p-4 rounded-xl mb-6 text-center text-xl font-semibold"
          >
            Total Cost: ${totalCost}
          </motion.div>

          {/* Confirm */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleConfirmBooking}
            className="w-full bg-green-500 text-white py-3 rounded-xl font-bold text-lg"
          >
            Confirm Booking
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
