"use client";

import { useState } from "react";
import Upload from "@/components/Upload";
import WhatsAppLink from "@/components/WhatsAppLink";
import { openWhatsApp } from "../lib/whatsapp";

export default function CareerPage() {
  const [cvUrls, setCvUrls] = useState([]);
  const [form, setForm] = useState({
    fullname: "",
    email: "",
    phone: "",
    address: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(""); // WhatsApp message of the application just sent
  const [error, setError] = useState("");

  const handleFilesUpload = (newUrls) => {
    setCvUrls((prev) => [...prev, ...newUrls]);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (cvUrls.length === 0) {
      setError("Please upload your CV (PDF or image) before submitting.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/sendCareer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, cvUrls }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed to submit application.");
      }

      // Build WhatsApp message with the same form details
      const waText =
        `*New Career Application*\n\n` +
        `*Name:* ${form.fullname}\n` +
        `*Email:* ${form.email}\n` +
        `*Phone:* ${form.phone || "-"}\n` +
        `*Address:* ${form.address || "-"}\n` +
        `*Message:* ${form.message || "-"}\n\n` +
        `*CV / Documents:*\n${cvUrls.join("\n")}`;

      setSubmitted(waText);
      setForm({ fullname: "", email: "", phone: "", address: "", message: "" });
      setCvUrls([]);
      openWhatsApp(waText);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <div className="min-h-screen bg-gray-50 py-12 px-4">
        <div className="max-w-2xl mx-auto bg-white shadow-md rounded-lg p-8">
          <h6 className="text-3xl font-bold text-center mb-2">
            Join Our Team
          </h6>
          <p className="text-center text-gray-600 mb-8">
            Upload your CV and we&apos;ll get in touch with you.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block mb-1 font-bold">Full Name *</label>
              <input
                type="text"
                name="fullname"
                value={form.fullname}
                onChange={handleChange}
                required
                className="border p-2 w-full rounded"
              />
            </div>

            <div>
              <label className="block mb-1 font-bold">Email *</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                className="border p-2 w-full rounded"
              />
            </div>

            <div>
              <label className="block mb-1 font-bold">Phone</label>
              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                className="border p-2 w-full rounded"
              />
            </div>

            <div>
              <label className="block mb-1 font-bold">Address</label>
              <input
                type="text"
                name="address"
                value={form.address}
                onChange={handleChange}
                className="border p-2 w-full rounded"
              />
            </div>

            <div>
              <label className="block mb-1 font-bold">Message</label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                rows={4}
                className="border p-2 w-full rounded"
              />
            </div>

            <Upload
              onFilesUpload={handleFilesUpload}
              accept=".pdf,image/*"
              label="Upload CV (PDF or Image) *"
              maxFiles={3}
            />

            {error && (
              <p className="text-red-600 text-sm text-center">{error}</p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-black text-white font-bold py-3 rounded hover:bg-gray-800 transition disabled:opacity-50"
            >
              {submitting ? "Submitting..." : "Submit Application"}
            </button>

            {submitted && (
              <div className="text-center mt-3">
                <p className="text-green-600 font-semibold">
                  Thank you! Your application has been submitted successfully.
                </p>
                <p className="mt-2">
                  If WhatsApp did not open by itself:{" "}
                  <WhatsAppLink button="career" text={submitted} className="font-bold underline">
                    Open WhatsApp
                  </WhatsAppLink>
                </p>
              </div>
            )}
          </form>
        </div>
      </div>
    </>
  );
}
