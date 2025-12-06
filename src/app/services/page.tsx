"use client"

import { Navbar } from "@/components/Navbar"
import { Footer } from "@/components/Footer"
import { motion } from "framer-motion"
import Link from "next/link"
import { Heart, Brain, Bone, Baby, Eye, Pill, Stethoscope, Activity, ArrowRight } from "lucide-react"

const services = [
    {
        icon: Heart,
        title: "Cardiology",
        slug: "cardiology",
        description: "Comprehensive heart care including diagnostics, interventional cardiology, cardiac surgery, and rehabilitation programs.",
        features: ["Cardiac Catheterization", "Heart Surgery", "Pacemaker Implantation", "Cardiac Rehabilitation"]
    },
    {
        icon: Brain,
        title: "Neurology & Neurosurgery",
        slug: "neurology",
        description: "Advanced treatment for brain and spine disorders with state-of-the-art diagnostic and surgical facilities.",
        features: ["Brain Surgery", "Spine Surgery", "Stroke Treatment", "Epilepsy Management"]
    },
    {
        icon: Bone,
        title: "Orthopedics",
        slug: "orthopedics",
        description: "Expert care for bone, joint, and muscle conditions with minimally invasive surgical techniques.",
        features: ["Joint Replacement", "Sports Medicine", "Spine Care", "Trauma Surgery"]
    },
    {
        icon: Baby,
        title: "Pediatrics & Neonatology",
        slug: "pediatrics",
        description: "Specialized healthcare for infants, children, and adolescents with dedicated pediatric ICU.",
        features: ["NICU Care", "Pediatric Surgery", "Vaccination", "Child Development"]
    },
    {
        icon: Eye,
        title: "Ophthalmology",
        slug: "ophthalmology",
        description: "Complete eye care services from routine check-ups to complex surgical procedures.",
        features: ["Cataract Surgery", "LASIK", "Glaucoma Treatment", "Retina Care"]
    },
    {
        icon: Activity,
        title: "Emergency & Trauma",
        slug: "emergency",
        description: "24/7 emergency services with rapid response teams and state-of-the-art trauma center.",
        features: ["24/7 Emergency", "Trauma Care", "Critical Care", "Ambulance Services"]
    },
    {
        icon: Stethoscope,
        title: "General Medicine",
        slug: "general-medicine",
        description: "Primary healthcare services for diagnosis and treatment of various medical conditions.",
        features: ["Health Checkups", "Chronic Disease Management", "Preventive Care", "Vaccinations"]
    },
    {
        icon: Pill,
        title: "Oncology",
        slug: "oncology",
        description: "Comprehensive cancer care with advanced treatment options and supportive care programs.",
        features: ["Chemotherapy", "Radiation Therapy", "Surgical Oncology", "Palliative Care"]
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

export default function ServicesPage() {
    return (
        <main className="min-h-screen bg-white dark:bg-slate-900">
            <Navbar />

            {/* Hero Section */}
            <section className="pt-32 pb-20 bg-slate-100 dark:bg-slate-800">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="text-center max-w-4xl mx-auto"
                    >
                        <span className="inline-block py-1 px-3 rounded-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-xs font-bold tracking-wider uppercase font-sans mb-4">
                            OUR SERVICES
                        </span>
                        <h1 className="text-4xl lg:text-6xl font-bold text-slate-900 dark:text-white font-serif mb-6">
                            World-Class Medical Services
                        </h1>
                        <p className="text-lg text-slate-600 dark:text-slate-300 font-sans mb-8">
                            Comprehensive healthcare solutions delivered by expert teams with cutting-edge technology and compassionate care.
                        </p>
                        <div className="flex flex-wrap justify-center gap-4">
                            <Link href="#" className="btn-warm text-white px-8 py-4 rounded-full font-bold inline-flex items-center gap-2 cursor-pointer">
                                Book Appointment <ArrowRight size={18} />
                            </Link>
                            <Link href="#" className="bg-white dark:bg-slate-700 text-slate-900 dark:text-white px-8 py-4 rounded-full font-bold hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors cursor-pointer">
                                Contact Us
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Services Grid */}
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <motion.div
                        className="grid md:grid-cols-2 gap-8"
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                    >
                        {services.map((service, index) => (
                            <motion.div
                                key={index}
                                variants={itemVariants}
                            >
                                <Link href="#" className="cursor-pointer block">
                                    <div className="bg-white dark:bg-slate-800 rounded-3xl p-8 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-xl hover:border-warm/30 dark:hover:border-warm/30 transition-all duration-300 group h-full">
                                        <div className="flex items-start gap-6">
                                            <div className="w-16 h-16 rounded-2xl bg-slate-100 dark:bg-slate-700 flex items-center justify-center shrink-0 group-hover:bg-warm/10 transition-colors">
                                                <service.icon className="text-slate-700 dark:text-slate-300 group-hover:text-warm transition-colors" size={32} />
                                            </div>
                                            <div className="flex-1">
                                                <h3 className="text-2xl font-bold text-slate-900 dark:text-white font-serif mb-3 group-hover:text-warm transition-colors">
                                                    {service.title}
                                                </h3>
                                                <p className="text-slate-600 dark:text-slate-400 font-sans text-sm mb-4 leading-relaxed">
                                                    {service.description}
                                                </p>
                                                <div className="flex flex-wrap gap-2">
                                                    {service.features.map((feature, i) => (
                                                        <span key={i} className="text-xs font-medium text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-700 px-3 py-1 rounded-full">
                                                            {feature}
                                                        </span>
                                                    ))}
                                                </div>
                                                <div className="mt-6 flex items-center gap-2 text-warm font-semibold text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                                                    Learn More <ArrowRight size={16} />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 bg-slate-900">
                <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.5 }}
                    >
                        <h2 className="text-4xl lg:text-5xl font-bold text-white font-serif mb-6">
                            Need Medical Assistance?
                        </h2>
                        <p className="text-slate-300 font-sans max-w-2xl mx-auto mb-10">
                            Our expert medical team is available 24/7 to help you with any health concerns.
                        </p>
                        <div className="flex flex-wrap justify-center gap-4">
                            <Link href="#" className="btn-warm text-white px-8 py-4 rounded-full font-bold inline-flex items-center gap-2 cursor-pointer">
                                Schedule Appointment
                            </Link>
                            <Link href="tel:102" className="bg-white text-slate-900 px-8 py-4 rounded-full font-bold inline-flex items-center gap-2 hover:bg-slate-100 transition-colors cursor-pointer">
                                Emergency: 102
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>

            <Footer />
        </main>
    )
}
