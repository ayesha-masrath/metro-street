import React, { useMemo, useState } from "react";
import { motion } from "motion/react";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Globe,
  Shield,
  Sparkles,
  Trophy,
  Users,
  Info,
} from "lucide-react";
import cricketArenaImg from "../../images/indoor cricket.jpg";

const FACILITIES = [
  {
    title: "Indoor Turf Excellence",
    description: "Premium synthetic turf built for fast-paced indoor cricket sessions and all-weather consistency.",
    icon: Trophy,
  },
  {
    title: "Pro Equipment",
    description: "Top-tier bats, and boundary lighting available for a seamless match experience.",
    icon: Shield,
  },
  {
    title: "Secure Parking",
    description: "Ample parking for cars and bikes, with wide entry and 24/7 security support.",
    icon: Globe,
  },
  {
    title: "Family Friendly",
    description: "Comfort seating, lounge zones and safe play spaces make it a great destination for groups.",
    icon: Users,
  },
];

const PRICING_PLANS = [
  {
    title: "Starter Session",
    price: "₹499",
    details: ["30 minutes court booking", "Use of basic equipment", "Up to 6 players"],
  },
  {
    title: "Premium Match",
    price: "₹899",
    details: ["1 hour court booking", "Premium bat & ball", "Family and small group friendly"],
    featured: true,
  },
  {
    title: "Extended Play",
    price: "₹1,699",
    details: ["2 hours court booking", "Dedicated lane & lighting", "Custom group support"],
  },
];
const TIME_SLOTS = [
  "09:00 AM - 10:00 AM",
  "10:00 AM - 11:00 AM",
  "11:00 AM - 12:00 PM",
  "12:00 PM - 01:00 PM",
  "01:00 PM - 02:00 PM",
  "02:00 PM - 03:00 PM",
  "03:00 PM - 04:00 PM",
  "04:00 PM - 05:00 PM",
  "05:00 PM - 06:00 PM",
  "06:00 PM - 07:00 PM",
  "07:00 PM - 08:00 PM",
  "08:00 PM - 09:00 PM",
];

const DURATIONS = ["30 Minutes", "1 Hour", "2 Hours", "Custom"];



interface BookingFormState {
  fullName: string;
  mobileNumber: string;
  bookingDate: string;
  preferredTimeSlot: string;
  duration: string;
  customDuration: string;
  numberOfPlayers: string;
  specialRequests: string;
}

interface CricketArenaBookingProps {
  onBack: () => void;
}

export default function CricketArenaBooking({ onBack }: CricketArenaBookingProps) {
  const [formData, setFormData] = useState<BookingFormState>({
    fullName: "",
    mobileNumber: "",
    bookingDate: "",
    preferredTimeSlot: "",
    duration: "1 Hour",
    customDuration: "",
    numberOfPlayers: "6",
    specialRequests: "",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof BookingFormState, string>>>({});

  const selectedDuration = useMemo(() => {
    return formData.duration === "Custom" ? formData.customDuration.trim() || "Custom" : formData.duration;
  }, [formData.duration, formData.customDuration]);

  const handleInput = (field: keyof BookingFormState, value: string) => {
    setFormData((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const validateForm = () => {
    const nextErrors: Partial<Record<keyof BookingFormState, string>> = {};
    if (!formData.fullName.trim()) nextErrors.fullName = "Full name is required.";
    const normalizedMobile = formData.mobileNumber.replace(/\D/g, "");
    if (!normalizedMobile) {
      nextErrors.mobileNumber = "Mobile number is required.";
    } else if (!/^\d{8,15}$/.test(normalizedMobile)) {
      nextErrors.mobileNumber = "Enter a valid mobile number with 8 to 15 digits.";
    }

    if (!formData.bookingDate) nextErrors.bookingDate = "Booking date is required.";
    if (!formData.preferredTimeSlot) nextErrors.preferredTimeSlot = "Select a preferred time slot.";
    if (!formData.duration) nextErrors.duration = "Select a duration.";
    if (formData.duration === "Custom" && !formData.customDuration.trim()) {
      nextErrors.customDuration = "Please describe your custom duration.";
    }
    const players = Number(formData.numberOfPlayers);
    if (!formData.numberOfPlayers) {
      nextErrors.numberOfPlayers = "Number of players is required.";
    } else if (!Number.isInteger(players) || players < 1 || players > 16) {
      nextErrors.numberOfPlayers = "Enter a valid player count between 1 and 16.";
    }
    return nextErrors;
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
  event.preventDefault();

  const nextErrors = validateForm();

  if (Object.keys(nextErrors).length > 0) {
    setErrors(nextErrors);
    return;
  }

  const message = `🏏 Metro Cricket Arena Booking

Hello Metro,

I would like to book the Cricket Arena.

👤 Name: ${formData.fullName}

📱 Mobile: ${formData.mobileNumber}

📅 Preferred Date: ${formData.bookingDate}

⏰ Preferred Time Slot: ${formData.preferredTimeSlot}

⌛ Duration: ${selectedDuration}

👥 Number of Players: ${formData.numberOfPlayers}

📝 Special Requests:
${formData.specialRequests || "None"}

Please let me know whether this slot is available.

Thank you.`;

  const whatsappNumber = "917989042522";
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

  window.open(whatsappUrl, "_blank");
};

  return (
    <div className="min-h-[100dvh] bg-[#050505] text-[#F4F1EA]">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <button
          onClick={onBack}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Metro Street
        </button>

        <div className="grid gap-10 lg:grid-cols-[1.2fr,0.95fr] items-start">
          <section className="space-y-8 rounded-[32px] border border-white/10 bg-slate-950/80 p-6 shadow-2xl shadow-black/30 backdrop-blur-xl lg:p-10">
            <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#1D1B1B] via-[#191919] to-[#0A0A0A] p-6 sm:p-10">
              <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#C5A059]/10 to-transparent" />
              <div className="grid gap-8 lg:grid-cols-[1.2fr,0.9fr] items-center">
                <div className="space-y-5">
                  <p className="inline-flex items-center gap-2 rounded-full border border-[#C5A059]/10 bg-[#C5A059]/10 px-4 py-2 text-xs uppercase tracking-[0.24em] text-[#F7E6B9]">
                    Premium Indoor Cricket
                  </p>
                  <h1 className="text-4xl font-black tracking-tight text-white sm:text-5xl">
                    Cricket Arena Booking
                  </h1>
                  <p className="max-w-xl text-sm leading-7 text-[#DAD2C1] sm:text-base">
                    Experience a modern indoor cricket venue crafted for competitive matches, training sessions, and memorable group bookings in a luxury sports setting.
                  </p>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                      <p className="text-sm text-[#DAD2C1]">Climate controlled arena</p>
                      <p className="mt-2 text-2xl font-semibold text-white">Indoor turf</p>
                    </div>
                    <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                      <p className="text-sm text-[#DAD2C1]">Flexible group bookings</p>
                      <p className="mt-2 text-2xl font-semibold text-white">Family friendly</p>
                    </div>
                  </div>
                </div>
                <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-slate-900/80 shadow-xl shadow-black/40">
                 <img
                     src={cricketArenaImg}
                     alt="Metro Indoor Cricket Arena"
                     className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 rounded-3xl border border-white/10 bg-black/40 px-4 py-3 backdrop-blur-sm text-sm text-[#F6ECD5] shadow-lg shadow-black/30">
                    <p className="font-semibold">Book premium sessions</p>
                    <p className="text-[#D4C9AA]">Trust Metro Street’s elite arena for private matches.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid gap-4 lg:grid-cols-2">
              {FACILITIES.map((facility) => {
                const Icon = facility.icon;
                return (
                  <motion.div
                    key={facility.title}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    className="rounded-[28px] border border-white/10 bg-slate-950/70 p-5 shadow-lg shadow-black/20"
                  >
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-[#C5A059]/10 text-[#C5A059]">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h2 className="mt-4 text-lg font-semibold text-white">{facility.title}</h2>
                    <p className="mt-2 text-sm leading-6 text-[#D4C9AA]">{facility.description}</p>
                  </motion.div>
                );
              })}
            </div>

            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-[28px] border border-white/10 bg-[#111111]/70 p-6 shadow-inner shadow-black/20">
                <div>
                  <p className="text-sm uppercase tracking-[0.28em] text-[#C5A059]">What to expect</p>
                  <h2 className="mt-3 text-2xl font-semibold text-white">Designed for modern indoor cricket bookings.</h2>
                </div>
                <div className="inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 text-sm text-[#E3D5B7]">
                  <Sparkles className="h-4 w-4 text-[#C5A059]" /> Top rated venue experience
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                {PRICING_PLANS.map((plan) => (
                  <motion.div
                    key={plan.title}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35 }}
                    className={`rounded-[28px] border p-6 shadow-2xl shadow-black/20 ${plan.featured ? "border-[#C5A059]/30 bg-[#1F1A0F]/80" : "border-white/10 bg-slate-950/70"}`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="text-lg font-semibold text-white">{plan.title}</h3>
                      {plan.featured ? <span className="rounded-full bg-[#C5A059]/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#F7E6B9]">Best Value</span> : null}
                    </div>
                    <p className="mt-6 text-4xl font-black text-white">{plan.price}</p>
                    <ul className="mt-6 space-y-3 text-sm text-[#CFC3A4]">
                      {plan.details.map((detail) => (
                        <li key={detail} className="flex gap-3">
                          <CheckCircle2 className="mt-1 h-4 w-4 text-[#C5A059]" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          <section className="space-y-6">
            <div className="rounded-[32px] border border-white/10 bg-slate-950/80 p-6 shadow-2xl shadow-black/30 backdrop-blur-xl">
              <div className="mb-6 flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-[#C5A059]">Booking form</p>
                  <h2 className="mt-3 text-3xl font-black tracking-tight text-white">Reserve your slot</h2>
                </div>
                <div className="inline-flex items-center gap-2 rounded-3xl bg-white/5 px-4 py-2 text-sm text-[#DAD2C1]">
                  <Clock className="h-4 w-4 text-[#C5A059]" /> Live availability ready to add later
                </div>
              </div>

              <form className="space-y-5" onSubmit={handleSubmit} noValidate>

                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="space-y-2 text-sm font-medium text-[#E7E2D8]">
                    Full Name
                    <input
                      value={formData.fullName}
                      onChange={(event) => handleInput("fullName", event.target.value)}
                      className="w-full rounded-3xl border border-white/10 bg-white/5 px-4 py-4 text-sm text-white outline-none transition focus:border-[#C5A059] focus:ring-2 focus:ring-[#C5A059]/15"
                      placeholder="Enter your full name"
                    />
                    {errors.fullName ? <span className="text-xs text-[#F39A9A]">{errors.fullName}</span> : null}
                  </label>
                  <label className="space-y-2 text-sm font-medium text-[#E7E2D8]">
                    Mobile Number
                    <input
                      value={formData.mobileNumber}
                      onChange={(event) => handleInput("mobileNumber", event.target.value)}
                      className="w-full rounded-3xl border border-white/10 bg-white/5 px-4 py-4 text-sm text-white outline-none transition focus:border-[#C5A059] focus:ring-2 focus:ring-[#C5A059]/15"
                      placeholder="Enter mobile number here, e.g. 9876543210"
                      inputMode="tel"
                    />
                    <p className="text-[11px] text-[#CFC3A4]">Required for booking confirmation. Please type your phone number in this field.</p>
                    {errors.mobileNumber ? <span className="text-xs text-[#F39A9A]">{errors.mobileNumber}</span> : null}
                  </label>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="space-y-2 text-sm font-medium text-[#E7E2D8]">
                    Booking Date
                    <input
                      value={formData.bookingDate}
                      onChange={(event) => handleInput("bookingDate", event.target.value)}
                      className="w-full rounded-3xl border border-white/10 bg-white/5 px-4 py-4 text-sm text-white outline-none transition focus:border-[#C5A059] focus:ring-2 focus:ring-[#C5A059]/15"
                      type="date"
                    />
                    {errors.bookingDate ? <span className="text-xs text-[#F39A9A]">{errors.bookingDate}</span> : null}
                  </label>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="space-y-2 text-sm font-medium text-[#E7E2D8]">
                    Preferred Time Slot
                    <select
                      value={formData.preferredTimeSlot}
                      onChange={(event) => handleInput("preferredTimeSlot", event.target.value)}
                      className="w-full rounded-3xl border border-white/10 bg-white/5 px-4 py-4 text-sm text-white outline-none transition focus:border-[#C5A059] focus:ring-2 focus:ring-[#C5A059]/15"
                    >
                      <option value="">Select a time slot</option>
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot} className="bg-slate-950 text-white">
                          {slot}
                        </option>
                      ))}
                    </select>
                    {errors.preferredTimeSlot ? <span className="text-xs text-[#F39A9A]">{errors.preferredTimeSlot}</span> : null}
                  </label>
                  <label className="space-y-2 text-sm font-medium text-[#E7E2D8]">
                    Duration
                    <select
                      value={formData.duration}
                      onChange={(event) => handleInput("duration", event.target.value)}
                      className="w-full rounded-3xl border border-white/10 bg-white/5 px-4 py-4 text-sm text-white outline-none transition focus:border-[#C5A059] focus:ring-2 focus:ring-[#C5A059]/15"
                    >
                      {DURATIONS.map((duration) => (
                        <option key={duration} value={duration} className="bg-slate-950 text-white">
                          {duration}
                        </option>
                      ))}
                    </select>
                    {errors.duration ? <span className="text-xs text-[#F39A9A]">{errors.duration}</span> : null}
                  </label>
                </div>

                {formData.duration === "Custom" ? (
                  <label className="space-y-2 text-sm font-medium text-[#E7E2D8]">
                    Custom Duration Description
                    <input
                      value={formData.customDuration}
                      onChange={(event) => handleInput("customDuration", event.target.value)}
                      className="w-full rounded-3xl border border-white/10 bg-white/5 px-4 py-4 text-sm text-white outline-none transition focus:border-[#C5A059] focus:ring-2 focus:ring-[#C5A059]/15"
                      placeholder="e.g. 1 hour 30 minutes"
                    />
                    {errors.customDuration ? <span className="text-xs text-[#F39A9A]">{errors.customDuration}</span> : null}
                  </label>
                ) : null}

                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="space-y-2 text-sm font-medium text-[#E7E2D8]">
                    Number of Players
                    <input
                      value={formData.numberOfPlayers}
                      onChange={(event) => handleInput("numberOfPlayers", event.target.value)}
                      className="w-full rounded-3xl border border-white/10 bg-white/5 px-4 py-4 text-sm text-white outline-none transition focus:border-[#C5A059] focus:ring-2 focus:ring-[#C5A059]/15"
                      type="number"
                      min={1}
                      max={16}
                    />
                    {errors.numberOfPlayers ? <span className="text-xs text-[#F39A9A]">{errors.numberOfPlayers}</span> : null}
                  </label>
                  <label className="space-y-2 text-sm font-medium text-[#E7E2D8]">
                    Special Requests (Optional)
                    <textarea
                      value={formData.specialRequests}
                      onChange={(event) => handleInput("specialRequests", event.target.value)}
                      rows={4}
                      className="w-full rounded-3xl border border-white/10 bg-white/5 px-4 py-4 text-sm text-white outline-none transition focus:border-[#C5A059] focus:ring-2 focus:ring-[#C5A059]/15"
                      placeholder="Tell us about any special requirements"
                    />
                  </label>
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center rounded-3xl bg-[#C5A059] px-6 py-4 text-sm font-semibold text-slate-950 transition hover:bg-[#b08e4d]"
                >
                  Book on WhatsApp
                </button>
              </form>
            </div>

            <div className="rounded-[32px] border border-white/10 bg-slate-950/80 p-6 shadow-2xl shadow-black/20 backdrop-blur-xl">
              <div className="mb-6 flex items-center gap-3 text-sm text-[#D4C9AA]">
                <Info className="h-4 w-4 text-[#C5A059]" />
                <span>After clicking 'Book on WhatsApp', your booking details will open in WhatsApp with all information pre-filled. Our team will reply with the available slots.</span>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
