"use client"

import { Navbar } from "@/components/Navbar"
import { Footer } from "@/components/Footer"
import { motion } from "framer-motion"
import { Phone, Mail, MapPin, Clock, Send } from "lucide-react"
import { useState } from "react"
import Select from "react-select"

const subjectOptions = [
    { value: "appointment", label: "📅 Book Appointment" },
    { value: "inquiry", label: "❓ General Inquiry" },
    { value: "feedback", label: "💬 Feedback" },
    { value: "billing", label: "💳 Billing" },
    { value: "other", label: "📝 Other" }
]

const contactInfo = [
    {
        icon: Phone,
        title: "Emergency",
        value: "102",
        subtitle: "24/7 Available"
    },
    {
        icon: Phone,
        title: "Phone",
        value: "+91 120 2444 444",
        subtitle: "Mon-Sat 8am-8pm"
    },
    {
        icon: Mail,
        title: "Email",
        value: "info@kailashhospital.com",
        subtitle: "We reply within 24 hours"
    },
    {
        icon: MapPin,
        title: "Location",
        value: "H-33, Sector 27",
        subtitle: "Noida, UP 201301"
    }
]

// Container animation for stagger effect
const containerVariants = {
    hidden: { opacity: 1 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.08
        }
    }
}

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.4 }
    }
}

export default function ContactPage() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: ""
    })
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [submitted, setSubmitted] = useState(false)

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsSubmitting(true)
        // Simulate form submission
        await new Promise(resolve => setTimeout(resolve, 1500))
        setSubmitted(true)
        setIsSubmitting(false)
    }

    return (
        <main className="min-h-screen bg-white dark:bg-slate-900">
            <Navbar />

            {/* Hero Section */}
            <section className="pt-32 pb-16 bg-slate-100 dark:bg-slate-800">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="text-center"
                    >
                        <span className="inline-block py-1 px-3 rounded-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-xs font-bold tracking-wider uppercase font-sans mb-4">
                            GET IN TOUCH
                        </span>
                        <h1 className="text-4xl lg:text-6xl font-bold text-slate-900 dark:text-white font-serif mb-6">
                            Contact Us
                        </h1>
                        <p className="text-slate-600 dark:text-slate-300 font-sans max-w-2xl mx-auto">
                            Have questions or need to schedule an appointment? We're here to help you 24/7.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Contact Info Cards */}
            <section className="py-16 -mt-8">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <motion.div
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                    >
                        {contactInfo.map((info, index) => (
                            <motion.div
                                key={index}
                                variants={itemVariants}
                                className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg border border-slate-200 dark:border-slate-700 hover-lift"
                            >
                                <div className="w-12 h-12 rounded-xl bg-warm/10 flex items-center justify-center mb-4">
                                    <info.icon className="text-warm" size={24} />
                                </div>
                                <h3 className="font-bold text-slate-900 dark:text-white font-sans text-sm mb-1">{info.title}</h3>
                                <p className="text-lg font-semibold text-slate-900 dark:text-white mb-1">{info.value}</p>
                                <p className="text-sm text-slate-500 dark:text-slate-400">{info.subtitle}</p>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Contact Form & Map */}
            <section className="py-16 bg-slate-100 dark:bg-slate-800">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <div className="grid lg:grid-cols-2 gap-12">
                        {/* Form */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="bg-white dark:bg-slate-900 rounded-3xl p-8 lg:p-12 shadow-lg border border-slate-200 dark:border-slate-700"
                        >
                            <h2 className="text-3xl font-bold text-slate-900 dark:text-white font-serif mb-2">Send us a Message</h2>
                            <p className="text-slate-600 dark:text-slate-400 mb-8">Fill out the form and we'll get back to you shortly.</p>

                            {submitted ? (
                                <div className="text-center py-12">
                                    <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
                                        <Send className="text-accent" size={32} />
                                    </div>
                                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Message Sent!</h3>
                                    <p className="text-slate-600 dark:text-slate-400">We'll get back to you within 24 hours.</p>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div className="grid md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">Full Name *</label>
                                            <input
                                                type="text"
                                                required
                                                value={formData.name}
                                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:border-warm focus:ring-2 focus:ring-warm/20 outline-none transition-all"
                                                placeholder="John Doe"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">Email *</label>
                                            <input
                                                type="email"
                                                required
                                                value={formData.email}
                                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                                className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:border-warm focus:ring-2 focus:ring-warm/20 outline-none transition-all"
                                                placeholder="john@example.com"
                                            />
                                        </div>
                                    </div>
                                    <div className="grid md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">Phone</label>
                                            <input
                                                type="tel"
                                                value={formData.phone}
                                                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                                className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:border-warm focus:ring-2 focus:ring-warm/20 outline-none transition-all"
                                                placeholder="+91 98765 43210"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">Subject *</label>
                                            <Select
                                                options={subjectOptions}
                                                value={subjectOptions.find(opt => opt.value === formData.subject) || null}
                                                onChange={(option) => setFormData({ ...formData, subject: option?.value || "" })}
                                                placeholder="Select a subject..."
                                                isSearchable={false}
                                                classNames={{
                                                    control: (state) =>
                                                        `!rounded-xl !border !border-slate-200 dark:!border-slate-700 !bg-white dark:!bg-slate-800 !min-h-[48px] !shadow-none ${state.isFocused ? '!border-warm !ring-2 !ring-warm/20' : ''}`,
                                                    menu: () => '!bg-white dark:!bg-slate-800 !border !border-slate-200 dark:!border-slate-700 !rounded-xl !shadow-lg !mt-1',
                                                    menuList: () => '!py-2',
                                                    option: (state) =>
                                                        `!px-4 !py-3 !cursor-pointer ${state.isSelected ? '!bg-warm !text-white' : state.isFocused ? '!bg-slate-100 dark:!bg-slate-700' : '!bg-transparent'} !text-slate-900 dark:!text-white`,
                                                    singleValue: () => '!text-slate-900 dark:!text-white',
                                                    placeholder: () => '!text-slate-400',
                                                    indicatorSeparator: () => '!hidden',
                                                    dropdownIndicator: () => '!text-slate-400 hover:!text-slate-600 dark:hover:!text-slate-300',
                                                }}
                                                styles={{
                                                    control: (base) => ({ ...base, cursor: 'pointer' }),
                                                    option: (base, state) => ({
                                                        ...base,
                                                        backgroundColor: state.isSelected ? '#f97316' : state.isFocused ? 'rgba(0,0,0,0.05)' : 'transparent',
                                                        color: state.isSelected ? 'white' : 'inherit',
                                                    }),
                                                }}
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">Message *</label>
                                        <textarea
                                            required
                                            rows={5}
                                            value={formData.message}
                                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                            className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:border-warm focus:ring-2 focus:ring-warm/20 outline-none transition-all resize-none"
                                            placeholder="How can we help you?"
                                        />
                                    </div>
                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="btn-warm text-white px-8 py-4 rounded-full font-bold w-full disabled:opacity-50 flex items-center justify-center gap-2"
                                    >
                                        {isSubmitting ? "Sending..." : "Send Message"}
                                        <Send size={18} />
                                    </button>
                                </form>
                            )}
                        </motion.div>

                        {/* Map & Hours */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: 0.3 }}
                            className="space-y-8"
                        >
                            {/* Map */}
                            <div className="bg-white dark:bg-slate-900 rounded-3xl overflow-hidden shadow-lg h-80 border border-slate-200 dark:border-slate-700">
                                <iframe
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.5847853814396!2d77.36234931508137!3d28.601851982426!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce5456e7b0c6b%3A0x8c9c9b9b8c9b9b9b!2sSector%2027%2C%20Noida%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0 }}
                                    allowFullScreen
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                />
                            </div>

                            {/* Operating Hours */}
                            <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 shadow-lg border border-slate-200 dark:border-slate-700">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                                        <Clock className="text-slate-700 dark:text-slate-300" size={24} />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-slate-900 dark:text-white text-lg">Operating Hours</h3>
                                        <p className="text-sm text-slate-500 dark:text-slate-400">We're here when you need us</p>
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <div className="flex justify-between items-center py-3 border-b border-slate-200 dark:border-slate-700">
                                        <span className="text-slate-600 dark:text-slate-400">Emergency</span>
                                        <span className="font-semibold text-warm">24/7 Open</span>
                                    </div>
                                    <div className="flex justify-between items-center py-3 border-b border-slate-200 dark:border-slate-700">
                                        <span className="text-slate-600 dark:text-slate-400">OPD</span>
                                        <span className="font-semibold text-slate-900 dark:text-white">8:00 AM - 8:00 PM</span>
                                    </div>
                                    <div className="flex justify-between items-center py-3 border-b border-slate-200 dark:border-slate-700">
                                        <span className="text-slate-600 dark:text-slate-400">Laboratory</span>
                                        <span className="font-semibold text-slate-900 dark:text-white">7:00 AM - 9:00 PM</span>
                                    </div>
                                    <div className="flex justify-between items-center py-3">
                                        <span className="text-slate-600 dark:text-slate-400">Pharmacy</span>
                                        <span className="font-semibold text-slate-900 dark:text-white">24/7 Open</span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    )
}
