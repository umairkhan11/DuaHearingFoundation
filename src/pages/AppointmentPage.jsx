import { useState, useEffect } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import { motion } from "framer-motion";
import {
  Calendar as CalendarIcon,
  Clock,
  User,
  Mail,
  Phone,
  CheckCircle,
  XCircle,
} from "lucide-react";
import API from "../api";

// 20-minute step slots (adjust as needed)
const allSlots = [
  "10:00 AM","10:20 AM","10:40 AM","11:00 AM","11:20 AM","11:40 AM",
  "12:00 PM","12:20 PM","12:40 PM","01:00 PM","01:20 PM","01:40 PM",
  "02:00 PM","02:20 PM","02:40 PM","03:00 PM","03:20 PM","03:40 PM",
  "04:00 PM","04:20 PM","04:40 PM","05:00 PM","05:20 PM","05:40 PM",
  "06:00 PM","06:20 PM","06:40 PM","07:00 PM","07:20 PM","07:40 PM",
  "08:00 PM","08:20 PM","08:40 PM","09:00 PM","09:20 PM","09:40 PM",
  "10:00 PM","10:20 PM","10:40 PM",
];

export default function AppointmentPage() {
  const [date, setDate] = useState(new Date());
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [bookedSlots, setBookedSlots] = useState([]);
  const [unavailableSlots, setUnavailableSlots] = useState([]);
  const [availableSlots, setAvailableSlots] = useState([]);
  const [showBookingForm, setShowBookingForm] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const [bookingForm, setBookingForm] = useState({
    name: "",
    email: "",
    phone: "",
  });

  // Local YYYY-MM-DD for API queries (stable across timezones)
  const getLocalDateStr = (d) => {
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  // Fetch booked & admin-unavailable slots for the selected date
  useEffect(() => {
    const fetchSlots = async () => {
      try {
        setIsLoading(true);
        const dateStr = getLocalDateStr(date);

        const appointmentsResult = await API.getAppointmentsByDate(dateStr);
        const unavailableResult = await API.getUnavailableSlots(dateStr);

        if (appointmentsResult?.success) {
          const bookedTimes = appointmentsResult.data.map((a) => a.time);
          setBookedSlots(bookedTimes);
        } else {
          setBookedSlots([]);
        }

        if (unavailableResult?.success) {
          setUnavailableSlots(unavailableResult.data);
        } else {
          setUnavailableSlots([]);
        }
      } catch (error) {
        console.error("Error fetching slots:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchSlots();
  }, [date]);

  // Compute available slots each time dependencies change
  useEffect(() => {
    const surgerySlots = unavailableSlots.flatMap((slot) => {
      const start = new Date(slot.startTime);
      const end = new Date(slot.endTime);

      const slotsToRemove = [];
      for (let i = 0; i < allSlots.length; i++) {
        const slotTime = allSlots[i];

        // Build date object for this slot on the selected day
        const slotDate = new Date(date);
        const [time, period] = slotTime.split(" ");
        const [hours, minutes] = time.split(":");
        let hour24 = parseInt(hours, 10);
        if (period === "PM" && hour24 !== 12) hour24 += 12;
        if (period === "AM" && hour24 === 12) hour24 = 0;
        slotDate.setHours(hour24, parseInt(minutes, 10), 0, 0);

        if (slotDate >= start && slotDate < end) {
          slotsToRemove.push(slotTime);
        }
      }

      return slotsToRemove;
    });

    const allUnavailable = [...bookedSlots, ...surgerySlots];
    const filtered = allSlots.filter((s) => !allUnavailable.includes(s));
    setAvailableSlots(filtered);
    setSelectedSlot(null);
  }, [date, bookedSlots, unavailableSlots]);

  // Actions
  const handleBookSlot = () => {
    if (!selectedSlot) return;
    setShowBookingForm(true);
  };

  const handleFormChange = (e) => {
    setBookingForm({ ...bookingForm, [e.target.name]: e.target.value });
  };

  const handleSubmitBooking = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const dateStr = getLocalDateStr(date);

      const result = await API.bookAppointment({
        ...bookingForm,
        date: dateStr,
        time: selectedSlot,
      });

      if (result?.success) {
        setSubmitStatus({
          type: "success",
          message:
            "Your appointment is confirmed. Please arrive 10 minutes early for your assessment.",
        });
        setBookingForm({ name: "", email: "", phone: "" });
        setShowBookingForm(false);
        setSelectedSlot(null);

        // Refresh booked slots
        const refresh = await API.getAppointmentsByDate(dateStr);
        if (refresh?.success) {
          const bookedTimes = refresh.data.map((a) => a.time);
          setBookedSlots(bookedTimes);
        }
      } else {
        setSubmitStatus({
          type: "error",
          message: result?.message || "Booking failed. Please try again.",
        });
      }
    } catch (error) {
      console.error("Error booking appointment:", error);
      setSubmitStatus({
        type: "error",
        message: "Failed to book appointment. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const closeBookingForm = () => {
    setShowBookingForm(false);
    setSubmitStatus(null);
    setBookingForm({ name: "", email: "", phone: "" });
  };

  // Animation preset
  const fadeUp = {
    hidden: { opacity: 0, y: 12 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <div className="min-h-screen text-white relative">
      {/* Brand stripe */}
      <div className="h-1 w-full bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-accent)]" />

      {/* Hero */}
      <section className="py-14 sm:py-18 bg-brand-gradient">
        <div className="container-padded text-center">
          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight"
          >
            Request an Appointment
          </motion.h1>
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.12 }}
            className="mt-4 text-slate-300 text-base sm:text-lg max-w-readable mx-auto leading-relaxed"
          >
            Schedule your consultation with{" "}
            <span className="font-semibold text-[color:var(--brand-accent)]">
              Dua Hearing Foundation
            </span>{" "}
            to take the next step toward clearer, more comfortable listening.
          </motion.p>
        </div>
      </section>

      {/* Main */}
      <section className="pb-16">
        <div className="container-padded">
          {/* Success/Error */}
          {submitStatus && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className={`mb-8 p-6 rounded-lg border ${
                submitStatus.type === "success"
                  ? "bg-teal-500/10 border-teal-400/60 text-teal-100"
                  : "bg-red-500/10 border-red-400/60 text-red-100"
              }`}
              role="status"
              aria-live="polite"
            >
              <div className="flex items-start gap-3">
                {submitStatus.type === "success" ? (
                  <CheckCircle className="w-6 h-6 text-teal-300 mt-0.5" />
                ) : (
                  <XCircle className="w-6 h-6 text-red-300 mt-0.5" />
                )}
                <span className="font-semibold text-white/95">
                  {submitStatus.message}
                </span>
              </div>
            </motion.div>
          )}

          {/* Two-column */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left: Calendar */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="rounded-2xl border border-white/10 bg-slate-900/50 backdrop-blur p-6 shadow-soft"
            >
              <div className="flex items-center mb-6">
                <div className="w-10 h-10 rounded-md grid place-items-center mr-3 bg-[rgba(91,44,131,0.12)]">
                  <CalendarIcon className="w-5 h-5 text-[color:var(--brand-accent)]" />
                </div>
                <h3 className="text-xl font-bold">Select Date</h3>
              </div>

              <div className="rounded-lg border border-white/10 bg-slate-950/40 p-2">
                <Calendar
                  value={date}
                  onChange={setDate}
                  minDate={new Date()} // prevent past dates
                  className="w-full
                    [&_.react-calendar__tile]:rounded-md
                    [&_.react-calendar__tile--active]:bg-[var(--brand-accent)]
                    [&_.react-calendar__tile--active]:text-slate-900
                    [&_.react-calendar__navigation__label]:text-white
                    [&_.react-calendar__navigation__arrow]:text-white
                    [&_.react-calendar__month-view__days__day--neighboringMonth]:text-slate-500"
                />
              </div>

              <p className="mt-3 text-xs text-slate-400">
                Tip: Pick a date to see available time slots for that day.
              </p>
            </motion.div>

            {/* Right: Slots */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.12 }}
              className="rounded-2xl border border-white/10 bg-slate-900/50 backdrop-blur p-6 shadow-soft"
            >
              <div className="flex items-center mb-6">
                <div className="w-10 h-10 rounded-md grid place-items-center mr-3 bg-[rgba(91,44,131,0.12)]">
                  <Clock className="w-5 h-5 text-[color:var(--brand-accent)]" />
                </div>
                <h3 className="text-xl font-bold">Available Time Slots</h3>
              </div>

              {/* Loading skeleton */}
              {isLoading && (
                <div className="mb-4 p-4 rounded-lg border border-white/10 bg-slate-900/40">
                  <div className="animate-pulse flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-slate-700" />
                    <div className="h-4 w-40 bg-slate-700 rounded" />
                  </div>
                </div>
              )}

              {/* Admin-unavailable blocks */}
              {!isLoading && unavailableSlots.length > 0 && (
                <div className="mb-6 p-4 rounded-lg border border-yellow-300/40 bg-yellow-500/10">
                  <div className="flex items-center mb-3">
                    <Clock className="w-5 h-5 mr-2 text-yellow-200" />
                    <h4 className="font-semibold text-yellow-100">
                      Doctor Unavailable
                    </h4>
                  </div>
                  <p className="text-sm text-yellow-100/90 mb-3">
                    The following blocks are reserved or unavailable:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {unavailableSlots.map((slot) => {
                      const start = new Date(slot.startTime);
                      const end = new Date(slot.endTime);
                      const startTime = start.toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                        hour12: true,
                      });
                      const endTime = end.toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                        hour12: true,
                      });
                      return (
                        <span
                          key={slot._id}
                          className="px-3 py-1 rounded-full text-xs font-medium border border-yellow-300/40 text-yellow-100"
                        >
                          {startTime} – {endTime}
                        </span>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Slots grid */}
              {!isLoading && (
                <>
                  {availableSlots.length === 0 ? (
                    <div className="text-center py-8">
                      <div className="w-16 h-16 rounded-full grid place-items-center mx-auto mb-4 bg-slate-800">
                        <CalendarIcon className="w-8 h-8 text-slate-400" />
                      </div>
                      <p className="text-slate-300">No slots available on this date.</p>
                      <p className="text-xs text-slate-500 mt-1">
                        Please select a different date.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      <div className="grid grid-cols-2 gap-3 max-h-80 overflow-y-auto pr-1">
                        {availableSlots.map((slot) => {
                          const isActive = selectedSlot === slot;
                          return (
                            <motion.button
                              key={slot}
                              onClick={() => setSelectedSlot(slot)}
                              className={`px-4 py-3 rounded-lg border-2 font-medium transition-all
                                ${isActive
                                  ? "bg-[var(--brand-accent)] text-slate-900 border-[var(--brand-accent)] shadow-teal"
                                  : "bg-slate-950/40 text-white border-white/10 hover:bg-slate-900/60 hover:border-white/20"
                                }`}
                              whileHover={{ y: -2 }}
                              whileTap={{ scale: 0.98 }}
                              aria-pressed={isActive}
                            >
                              {slot}
                            </motion.button>
                          );
                        })}
                      </div>

                      <motion.button
                        onClick={handleBookSlot}
                        disabled={!selectedSlot}
                        className={`w-full py-3 px-6 rounded-lg font-semibold flex items-center justify-center gap-2
                          ${selectedSlot ? "btn-brand !text-white" : "opacity-60 cursor-not-allowed bg-slate-700 text-slate-300"}
                        `}
                        whileTap={{ scale: selectedSlot ? 0.97 : 1 }}
                      >
                        <CalendarIcon className="w-4 h-4" />
                        {selectedSlot ? `Book ${selectedSlot} Slot` : "Select a Time Slot"}
                      </motion.button>
                    </div>
                  )}
                </>
              )}
            </motion.div>
          </div>

          {/* Booking Modal */}
          {showBookingForm && (
            <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
              <motion.div
                className="w-full max-w-md rounded-2xl border border-white/10 bg-slate-900/90 backdrop-blur shadow-2xl"
                initial={{ scale: 0.92, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.92, opacity: 0 }}
                role="dialog"
                aria-modal="true"
                aria-labelledby="appointment-title"
              >
                {/* Accent top bar */}
                <div className="h-[2px] w-full bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-accent)]" />

                <div className="p-6 sm:p-7">
                  <div className="text-center mb-6">
                    <div className="w-16 h-16 rounded-xl grid place-items-center mx-auto mb-4 bg-[rgba(91,44,131,0.12)]">
                      <CalendarIcon className="w-8 h-8 text-[color:var(--brand-accent)]" />
                    </div>
                    <h3 id="appointment-title" className="text-2xl font-bold">
                      Confirm Your Appointment
                    </h3>
                    <p className="text-slate-300 text-sm mt-1">
                      {selectedSlot} on {date.toLocaleDateString()}
                    </p>
                  </div>

                  <form onSubmit={handleSubmitBooking} className="space-y-5">
                    <div>
                      <label className="block text-sm font-semibold text-slate-200 mb-2 flex items-center gap-2">
                        <User className="w-4 h-4 text-[color:var(--brand-accent)]" />
                        Your Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={bookingForm.name}
                        onChange={handleFormChange}
                        className="w-full rounded-lg px-4 py-3 bg-slate-950/60 text-white border border-white/10 focus-ring placeholder:text-slate-400"
                        placeholder="Full Name"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-slate-200 mb-2 flex items-center gap-2">
                        <Mail className="w-4 h-4 text-[color:var(--brand-accent)]" />
                        Your Email <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={bookingForm.email}
                        onChange={handleFormChange}
                        className="w-full rounded-lg px-4 py-3 bg-slate-950/60 text-white border border-white/10 focus-ring placeholder:text-slate-400"
                        placeholder="you@example.com"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-slate-200 mb-2 flex items-center gap-2">
                        <Phone className="w-4 h-4 text-[color:var(--brand-accent)]" />
                        Phone Number <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={bookingForm.phone}
                        onChange={handleFormChange}
                        pattern="^(\+?\d{1,4}[-\s]?)?\d{3,4}[-\s]?\d{7}$"
                        className="w-full rounded-lg px-4 py-3 bg-slate-950/60 text-white border border-white/10 focus-ring placeholder:text-slate-400"
                        placeholder="e.g., +92 300 1234567"
                        required
                      />
                      <p className="mt-1 text-[11px] text-slate-400">
                        Format: +92 XXX XXXXXXX
                      </p>
                    </div>

                    <div className="flex gap-4 pt-2">
                      <button
                        type="button"
                        onClick={closeBookingForm}
                        className="flex-1 btn-outline-brand focus-ring justify-center"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className={`flex-1 btn-brand focus-ring justify-center ${isSubmitting ? "opacity-95 cursor-wait" : ""}`}
                      >
                        <CalendarIcon className="w-4 h-4" />
                        {isSubmitting ? "Booking..." : "Confirm Booking"}
                      </button>
                    </div>
                  </form>
                </div>
              </motion.div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
