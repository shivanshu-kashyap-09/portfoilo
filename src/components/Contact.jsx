import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaPaperPlane } from "react-icons/fa";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const fullName = `${formData.firstName} ${formData.lastName}`.trim();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${fullName || "Visitor"}`);
    const body = encodeURIComponent(
      `Name: ${fullName}\nEmail: ${formData.email}\nPhone: ${formData.phone || "N/A"}\n\nMessage:\n${formData.message}`
    );

    window.location.href = `mailto:kashyapshivanshu63@gmail.com?subject=${subject}&body=${body}`;
    toast.success("Opening your email client to send the message!", {
      position: "top-right",
      autoClose: 3000,
    });
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      message: "",
    });
  };

  return (
    <section className="bg-[#f5efe6] py-16 sm:py-20 px-4 sm:px-6 text-gray-900">
      <ToastContainer />
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 sm:mb-14">
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="font-extrabold text-gray-900 tracking-tight text-3xl sm:text-5xl"
          >
            Get In <span className="text-orange-500">Touch</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Form */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-orange-200/70 shadow-sm"
          >
            <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
              Send a Message
            </h3>
            <p className="text-sm text-gray-600 mb-6">
              Have a project, role, or collaboration in mind? Drop a message below.
            </p>

            <form className="space-y-4" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  placeholder="First Name"
                  className="w-full p-3.5 rounded-2xl border border-orange-200/80 bg-[#faf7f2] text-gray-900 placeholder-gray-500 focus:outline-none focus:border-orange-500 transition-colors text-sm"
                  required
                />
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  placeholder="Last Name"
                  className="w-full p-3.5 rounded-2xl border border-orange-200/80 bg-[#faf7f2] text-gray-900 placeholder-gray-500 focus:outline-none focus:border-orange-500 transition-colors text-sm"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email Address"
                  className="w-full p-3.5 rounded-2xl border border-orange-200/80 bg-[#faf7f2] text-gray-900 placeholder-gray-500 focus:outline-none focus:border-orange-500 transition-colors text-sm"
                  required
                />
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Phone Number (Optional)"
                  className="w-full p-3.5 rounded-2xl border border-orange-200/80 bg-[#faf7f2] text-gray-900 placeholder-gray-500 focus:outline-none focus:border-orange-500 transition-colors text-sm"
                />
              </div>

              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Type your message..."
                className="w-full p-3.5 rounded-2xl border border-orange-200/80 bg-[#faf7f2] text-gray-900 placeholder-gray-500 focus:outline-none focus:border-orange-500 transition-colors resize-none h-32 text-sm"
                required
              />

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-3 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-full shadow-sm hover:shadow-md transition-all duration-300 text-sm cursor-pointer"
              >
                <span>Send Message</span>
                <FaPaperPlane size={13} />
              </button>
            </form>
          </motion.div>

          {/* Contact Info Cards */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            viewport={{ once: true }}
            className="lg:col-span-5 space-y-4"
          >
            <div className="bg-white rounded-3xl p-6 border border-orange-200/70 shadow-sm flex items-start gap-4">
              <div className="w-11 h-11 rounded-2xl bg-orange-500/10 border border-orange-200 flex items-center justify-center text-orange-600 shrink-0">
                <FaEnvelope size={18} />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">Email</p>
                <a
                  href="mailto:kashyapshivanshu63@gmail.com"
                  className="text-sm sm:text-base font-bold text-gray-900 hover:text-orange-600 transition-colors break-all"
                >
                  kashyapshivanshu63@gmail.com
                </a>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-6 border border-orange-200/70 shadow-sm flex items-start gap-4">
              <div className="w-11 h-11 rounded-2xl bg-orange-500/10 border border-orange-200 flex items-center justify-center text-orange-600 shrink-0">
                <FaPhoneAlt size={18} />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">Phone</p>
                <a
                  href="tel:+917017592590"
                  className="text-sm sm:text-base font-bold text-gray-900 hover:text-orange-600 transition-colors"
                >
                  +91 7017592590
                </a>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-6 border border-orange-200/70 shadow-sm flex items-start gap-4">
              <div className="w-11 h-11 rounded-2xl bg-orange-500/10 border border-orange-200 flex items-center justify-center text-orange-600 shrink-0">
                <FaMapMarkerAlt size={18} />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">Location</p>
                <p className="text-sm sm:text-base font-bold text-gray-900">
                  Uttarakhand, India
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;