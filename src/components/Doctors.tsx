"use client"

import { useState } from "react"

import { motion } from "framer-motion"
import Image from "next/image"
import { Facebook, Twitter, Instagram, ArrowRight, ArrowLeft } from "lucide-react"

const doctors = [
    {
        name: "Dr. Neetu Shah",
        role: "Cardiologist",
        image: "/images/doctor-1.png",
    },
    {
        name: "Dr. Nayra Patel",
        role: "Neurologist",
        image: "/images/doctor-2.png",
    },
    {
        name: "Dr. Ritika Sharma",
        role: "Radiologist",
        image: "/images/doctor-3.png",
    },
    {
        name: "Dr. Nitya Desai",
        role: "Dentist",
        image: "/images/doctor-3.png",
    },
]

export const Doctors = () => {
    const [currentIndex, setCurrentIndex] = useState(0)

    const handleNext = () => {
        setCurrentIndex((prev) => (prev + 1) % doctors.length)
    }

    const handlePrev = () => {
        setCurrentIndex((prev) => (prev - 1 + doctors.length) % doctors.length)
    }

    return (
        <section id="doctors" className="py-24 bg-slate-100 dark:bg-slate-800">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="grid lg:grid-cols-12 gap-12 items-center">
                    <div className="lg:col-span-5">
                        <span className="inline-block py-1 px-3 rounded-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 text-xs font-bold tracking-wider uppercase font-sans mb-4">
                            OUR MEDICAL TEAM
                        </span>
                        <h2 className="text-4xl font-bold text-slate-900 dark:text-white font-serif mb-6">
                            Meet Our Specialists
                        </h2>
                        <p className="text-slate-600 dark:text-slate-400 font-sans mb-8 leading-relaxed">
                            Our team of highly qualified doctors and surgeons is dedicated to providing the best medical care with expertise and compassion.
                        </p>
                        <button className="bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-white px-6 py-2.5 rounded-full text-sm font-bold hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors font-sans">
                            View All Doctors
                        </button>

                        <div className="flex gap-4 mt-12">
                            <button
                                onClick={handlePrev}
                                className="w-12 h-12 rounded-full border border-slate-300 dark:border-slate-600 flex items-center justify-center hover:bg-white dark:hover:bg-slate-700 transition-colors text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                                aria-label="Previous doctor"
                            >
                                <ArrowLeft size={20} />
                            </button>
                            <button
                                onClick={handleNext}
                                className="w-12 h-12 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 flex items-center justify-center hover:bg-slate-800 dark:hover:bg-slate-100 transition-colors"
                                aria-label="Next doctor"
                            >
                                <ArrowRight size={20} />
                            </button>
                        </div>
                    </div>

                    <div className="lg:col-span-7 overflow-hidden">
                        <motion.div
                            className="flex gap-6 cursor-grab active:cursor-grabbing"
                            drag="x"
                            dragConstraints={{ right: 0, left: -((doctors.length - 2) * 300) }}
                            animate={{ x: `-${currentIndex * 50}%` }}
                            transition={{ type: "spring", stiffness: 150, damping: 25, mass: 1 }}
                        >
                            {doctors.map((doctor, index) => (
                                <motion.div
                                    key={index}
                                    className="group min-w-[85%] sm:min-w-[calc(50%-12px)]"
                                >
                                    <div className="bg-slate-900 rounded-2xl overflow-hidden aspect-4/5 relative mb-4">
                                        <div className="absolute inset-0 bg-dot-pattern z-0 opacity-30" />
                                        <Image
                                            src={doctor.image}
                                            alt={doctor.name}
                                            fill
                                            className="object-cover z-10"
                                        />
                                        <div className="absolute inset-0 bg-linear-to-t from-black/40 to-transparent z-20" />
                                    </div>
                                    <h3 className="text-lg font-bold text-slate-900 dark:text-white font-serif">{doctor.name}</h3>
                                    <p className="text-sm text-slate-600 dark:text-slate-400 font-sans mb-3">{doctor.role}</p>
                                    <div className="flex gap-3">
                                        <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-slate-900 dark:hover:bg-white hover:text-white dark:hover:text-slate-900 transition-colors cursor-pointer">
                                            <Facebook size={14} />
                                        </div>
                                        <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-slate-900 dark:hover:bg-white hover:text-white dark:hover:text-slate-900 transition-colors cursor-pointer">
                                            <Twitter size={14} />
                                        </div>
                                        <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-slate-900 dark:hover:bg-white hover:text-white dark:hover:text-slate-900 transition-colors cursor-pointer">
                                            <Instagram size={14} />
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    )
}
