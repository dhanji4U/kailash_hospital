"use client"

import { Navbar } from "@/components/Navbar"
import { Footer } from "@/components/Footer"
import { motion } from "framer-motion"
import Image from "next/image"
import { Award, Users, Heart, Clock, CheckCircle2, ArrowRight } from "lucide-react"
import Link from "next/link"

const stats = [
    { value: "25+", label: "Years of Excellence" },
    { value: "500+", label: "Expert Doctors" },
    { value: "1M+", label: "Patients Treated" },
    { value: "50+", label: "Departments" }
]

const values = [
    {
        icon: Heart,
        title: "Patient-Centric Care",
        description: "Every decision we make is guided by what's best for our patients' well-being and recovery."
    },
    {
        icon: Award,
        title: "Excellence in Medicine",
        description: "We maintain the highest standards of medical practice with cutting-edge technology."
    },
    {
        icon: Users,
        title: "Expert Team",
        description: "Our team of specialists brings decades of combined experience across all medical fields."
    },
    {
        icon: Clock,
        title: "24/7 Availability",
        description: "Round-the-clock emergency services and critical care support when you need it most."
    }
]

const milestones = [
    { year: "1999", title: "Foundation", description: "Kailash Hospital was established with a vision to provide world-class healthcare." },
    { year: "2005", title: "Expansion", description: "Opened new departments including Cardiology, Neurology, and Oncology centers." },
    { year: "2012", title: "NABH Accreditation", description: "Received NABH accreditation for maintaining highest quality standards." },
    { year: "2020", title: "Digital Transformation", description: "Launched telemedicine services and digital patient portal." },
    { year: "2024", title: "New Campus", description: "Inaugurated state-of-the-art 500-bed super specialty hospital." }
]

// Animation variants
const containerVariants = {
    hidden: { opacity: 1 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.08 }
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

export default function AboutPage() {
    return (
        <main className="min-h-screen bg-background">
            <Navbar />

            {/* Hero Section */}
            <section className="pt-32 pb-20 bg-slate-100 dark:bg-slate-800 relative overflow-hidden">
                <div className="absolute inset-0 bg-linear-to-br from-slate-100 dark:from-slate-800 via-slate-100 dark:via-slate-800 to-white/50 dark:to-slate-900/50" />
                <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5 }}
                        >
                            <span className="inline-block py-1 px-3 rounded-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-xs font-bold tracking-wider uppercase font-sans mb-4">
                                ABOUT US
                            </span>
                            <h1 className="text-4xl lg:text-6xl font-bold text-slate-900 dark:text-white font-serif mb-6 leading-tight">
                                Leading the Way in Medical Excellence
                            </h1>
                            <p className="text-lg text-slate-600 dark:text-slate-300 font-sans mb-8">
                                For over 25 years, Kailash Hospital has been at the forefront of healthcare innovation, providing compassionate care and advanced medical treatments to millions of patients.
                            </p>
                            <div className="flex flex-wrap gap-4">
                                <Link href="#" className="btn-warm text-white px-8 py-4 rounded-full font-bold flex items-center gap-2 cursor-pointer">
                                    Book Appointment <ArrowRight size={18} />
                                </Link>
                                <Link href="#" className="bg-white dark:bg-slate-800 text-slate-900 dark:text-white px-8 py-4 rounded-full font-bold hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors cursor-pointer">
                                    Our Services
                                </Link>
                            </div>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                            className="relative"
                        >
                            <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl bg-slate-200 dark:bg-slate-700">
                                <Image
                                    src="/images/about-hero.jpg"
                                    alt="Kailash Hospital Building"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            <div className="absolute -bottom-6 -left-6 bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-xl border border-slate-200 dark:border-slate-700">
                                <div className="text-4xl font-bold text-warm mb-1">25+</div>
                                <div className="text-sm text-slate-600 dark:text-slate-400">Years of Trust</div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-16 bg-slate-900">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <motion.div
                        className="grid grid-cols-2 lg:grid-cols-4 gap-8"
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                    >
                        {stats.map((stat, index) => (
                            <motion.div
                                key={index}
                                variants={itemVariants}
                                className="text-center"
                            >
                                <div className="text-4xl lg:text-5xl font-bold text-white mb-2">{stat.value}</div>
                                <div className="text-white/70 font-sans">{stat.label}</div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Our Values */}
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <motion.div
                        className="text-center max-w-3xl mx-auto mb-16"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <span className="inline-block py-1 px-3 rounded-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-bold tracking-wider uppercase font-sans mb-4">
                            OUR VALUES
                        </span>
                        <h2 className="text-4xl font-bold text-slate-900 dark:text-white font-serif mb-4">
                            What Drives Us
                        </h2>
                        <p className="text-slate-600 dark:text-slate-400 font-sans">
                            Our core values guide everything we do, from patient care to medical innovation.
                        </p>
                    </motion.div>
                    <motion.div
                        className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                    >
                        {values.map((value, index) => (
                            <motion.div
                                key={index}
                                variants={itemVariants}
                                className="text-center p-8 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors group"
                            >
                                <div className="w-16 h-16 rounded-2xl bg-white dark:bg-slate-900 flex items-center justify-center mx-auto mb-6 group-hover:bg-warm/10 transition-colors">
                                    <value.icon className="text-warm" size={32} />
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white font-serif mb-3">{value.title}</h3>
                                <p className="text-slate-600 dark:text-slate-400 font-sans text-sm">{value.description}</p>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="py-24 bg-slate-100 dark:bg-slate-800">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <div className="grid lg:grid-cols-2 gap-12">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                            className="bg-slate-800 dark:bg-slate-900 rounded-3xl p-10 shadow-lg"
                        >
                            <div className="w-14 h-14 rounded-2xl bg-warm/10 flex items-center justify-center mb-6">
                                <Heart className="text-warm" size={28} />
                            </div>
                            <h3 className="text-3xl font-bold text-white font-serif mb-4">Our Mission</h3>
                            <p className="text-slate-300 font-sans leading-relaxed mb-6">
                                To provide compassionate, patient-centered healthcare that improves the quality of life for our patients and communities. We are committed to excellence in clinical care, education, and research.
                            </p>
                            <ul className="space-y-3">
                                {["Accessible healthcare for all", "Continuous medical innovation", "Patient safety first"].map((item, i) => (
                                    <li key={i} className="flex items-center gap-3 text-white font-sans">
                                        <CheckCircle2 className="text-warm" size={20} />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="bg-slate-900 rounded-3xl p-10 shadow-lg"
                        >
                            <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center mb-6">
                                <Award className="text-white" size={28} />
                            </div>
                            <h3 className="text-3xl font-bold text-white font-serif mb-4">Our Vision</h3>
                            <p className="text-white/80 font-sans leading-relaxed mb-6">
                                To be the most trusted healthcare institution in India, recognized for our commitment to healing, innovation, and building healthier communities for generations to come.
                            </p>
                            <ul className="space-y-3">
                                {["Leader in medical excellence", "Pioneering healthcare innovation", "Building healthier communities"].map((item, i) => (
                                    <li key={i} className="flex items-center gap-3 text-white font-sans">
                                        <CheckCircle2 className="text-warm" size={20} />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Timeline */}
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <motion.div
                        className="text-center max-w-3xl mx-auto mb-16"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <span className="inline-block py-1 px-3 rounded-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-bold tracking-wider uppercase font-sans mb-4">
                            OUR JOURNEY
                        </span>
                        <h2 className="text-4xl font-bold text-slate-900 dark:text-white font-serif">
                            25 Years of Healing
                        </h2>
                    </motion.div>
                    <div className="relative">
                        {/* Timeline line */}
                        <div className="absolute left-1/2 top-0 bottom-0 w-px bg-slate-300 dark:bg-slate-600 hidden lg:block" />

                        <motion.div
                            className="space-y-12"
                            variants={containerVariants}
                            initial="hidden"
                            animate="visible"
                        >
                            {milestones.map((milestone, index) => (
                                <motion.div
                                    key={index}
                                    variants={itemVariants}
                                    className={`lg:flex items-center gap-8 ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}
                                >
                                    <div className={`lg:w-1/2 ${index % 2 === 0 ? 'lg:text-right' : 'lg:text-left'}`}>
                                        <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-lg inline-block border border-slate-200 dark:border-slate-700">
                                            <div className="text-warm font-bold text-2xl mb-2">{milestone.year}</div>
                                            <h3 className="text-xl font-bold text-slate-900 dark:text-white font-serif mb-2">{milestone.title}</h3>
                                            <p className="text-slate-600 dark:text-slate-400 font-sans text-sm">{milestone.description}</p>
                                        </div>
                                    </div>
                                    <div className="hidden lg:flex w-4 h-4 rounded-full bg-warm border-4 border-white dark:border-slate-900 shadow-lg relative z-10" />
                                    <div className="lg:w-1/2" />
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    )
}
