"use client"

import { Navbar } from "@/components/Navbar"
import { Footer } from "@/components/Footer"
import { motion } from "framer-motion"
import Link from "next/link"
import Image from "next/image"
import { Star, Phone, Calendar } from "lucide-react"

const doctors = [
    {
        id: "dr-rajesh-kumar",
        name: "Dr. Rajesh Kumar",
        specialty: "Cardiology",
        qualification: "MBBS, MD, DM (Cardiology)",
        experience: "25+ Years",
        image: "/images/doctor-1.png",
        rating: 4.9,
        reviews: 250
    },
    {
        id: "dr-priya-sharma",
        name: "Dr. Priya Sharma",
        specialty: "Neurology",
        qualification: "MBBS, MD, DM (Neurology)",
        experience: "20+ Years",
        image: "/images/doctor-2.png",
        rating: 4.8,
        reviews: 180
    },
    {
        id: "dr-amit-singh",
        name: "Dr. Amit Singh",
        specialty: "Orthopedics",
        qualification: "MBBS, MS (Ortho), Fellowship",
        experience: "18+ Years",
        image: "/images/doctor-3.png",
        rating: 4.9,
        reviews: 320
    },
    {
        id: "dr-neha-gupta",
        name: "Dr. Neha Gupta",
        specialty: "Pediatrics",
        qualification: "MBBS, MD (Pediatrics)",
        experience: "15+ Years",
        image: "/images/doctor-4.png",
        rating: 4.7,
        reviews: 200
    },
    {
        id: "dr-vikram-patel",
        name: "Dr. Vikram Patel",
        specialty: "General Surgery",
        qualification: "MBBS, MS, MCh",
        experience: "22+ Years",
        image: "/images/doctor-5.png",
        rating: 4.8,
        reviews: 280
    },
    {
        id: "dr-sunita-reddy",
        name: "Dr. Sunita Reddy",
        specialty: "Oncology",
        qualification: "MBBS, MD, DM (Oncology)",
        experience: "17+ Years",
        image: "/images/doctor-6.png",
        rating: 4.9,
        reviews: 150
    },
    {
        id: "dr-arun-verma",
        name: "Dr. Arun Verma",
        specialty: "Ophthalmology",
        qualification: "MBBS, MS (Ophthalmology)",
        experience: "20+ Years",
        image: "/images/doctor-7.png",
        rating: 4.8,
        reviews: 220
    },
    {
        id: "dr-kavita-joshi",
        name: "Dr. Kavita Joshi",
        specialty: "Dermatology",
        qualification: "MBBS, MD (Dermatology)",
        experience: "12+ Years",
        image: "/images/doctor-8.png",
        rating: 4.7,
        reviews: 160
    }
]

const specialties = ["All", "Cardiology", "Neurology", "Orthopedics", "Pediatrics", "General Surgery", "Oncology", "Ophthalmology", "Dermatology"]

// Container animation for stagger effect
const containerVariants = {
    hidden: { opacity: 1 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.05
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

export default function DoctorsPage() {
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
                        className="text-center max-w-4xl mx-auto"
                    >
                        <span className="inline-block py-1 px-3 rounded-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-xs font-bold tracking-wider uppercase font-sans mb-4">
                            OUR TEAM
                        </span>
                        <h1 className="text-4xl lg:text-6xl font-bold text-slate-900 dark:text-white font-serif mb-6">
                            Meet Our Expert Doctors
                        </h1>
                        <p className="text-lg text-slate-600 dark:text-slate-300 font-sans">
                            Our team of highly qualified specialists brings decades of combined experience to provide you with the best medical care.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Filter Bar */}
            <section className="py-8 border-b border-slate-200 dark:border-slate-700 sticky top-20 bg-white dark:bg-slate-900 z-40">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <div className="flex flex-wrap gap-3 justify-center">
                        {specialties.map((specialty, index) => (
                            <button
                                key={index}
                                className={`px-6 py-2 rounded-full text-sm font-semibold transition-all ${index === 0
                                    ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900'
                                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                                    }`}
                            >
                                {specialty}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Doctors Grid */}
            <section className="py-16">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <motion.div
                        className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                    >
                        {doctors.map((doctor, index) => (
                            <motion.div
                                key={index}
                                variants={itemVariants}
                            >
                                <Link href={`/doctors/${doctor.id}`}>
                                    <div className="bg-white dark:bg-slate-800 rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-xl transition-all duration-300 group">
                                        <div className="aspect-4/5 relative bg-slate-100 dark:bg-slate-700 overflow-hidden">
                                            <Image
                                                src={doctor.image}
                                                alt={doctor.name}
                                                fill
                                                className="object-cover group-hover:scale-105 transition-transform duration-500"
                                            />
                                            <div className="absolute top-4 right-4 bg-white dark:bg-slate-900 rounded-full px-3 py-1 flex items-center gap-1">
                                                <Star className="text-yellow-400 fill-yellow-400" size={14} />
                                                <span className="text-sm font-bold text-slate-900 dark:text-white">{doctor.rating}</span>
                                            </div>
                                        </div>
                                        <div className="p-6">
                                            <div className="text-xs font-semibold text-warm uppercase tracking-wider mb-2">
                                                {doctor.specialty}
                                            </div>
                                            <h3 className="text-xl font-bold text-slate-900 dark:text-white font-serif mb-1">
                                                {doctor.name}
                                            </h3>
                                            <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                                                {doctor.qualification}
                                            </p>
                                            <div className="flex items-center justify-between">
                                                <span className="text-sm font-semibold text-slate-900 dark:text-white">
                                                    {doctor.experience}
                                                </span>
                                                <span className="text-sm text-slate-500 dark:text-slate-400">
                                                    {doctor.reviews} reviews
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-16 bg-slate-100 dark:bg-slate-800">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <div className="bg-slate-900 rounded-3xl p-10 lg:p-16 text-center">
                        <h2 className="text-3xl lg:text-4xl font-bold text-white font-serif mb-4">
                            Can't Find Your Specialist?
                        </h2>
                        <p className="text-slate-300 font-sans mb-8 max-w-xl mx-auto">
                            Call our helpline and we'll connect you with the right doctor for your needs.
                        </p>
                        <div className="flex flex-wrap justify-center gap-4">
                            <Link href="tel:+911202444444" className="btn-warm text-white px-8 py-4 rounded-full font-bold inline-flex items-center gap-2 cursor-pointer">
                                <Phone size={18} /> Call Helpline
                            </Link>
                            <Link href="#" className="bg-white text-slate-900 px-8 py-4 rounded-full font-bold inline-flex items-center gap-2 hover:bg-slate-100 transition-colors cursor-pointer">
                                <Calendar size={18} /> Book Online
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    )
}
