"use client"

import { motion } from "framer-motion"
import { Shield, Clock, Video, Activity, Users, Smartphone } from "lucide-react"
import clsx from "clsx"

const features = [
    {
        icon: Shield,
        title: "24/7 Emergency Care",
        description: "Fully equipped emergency department with trauma center and rapid response teams for critical care.",
    },
    {
        icon: Activity,
        title: "Cardiology Center",
        description: "Comprehensive heart care including diagnostics, interventional cardiology, and cardiac surgery.",
    },
    {
        icon: Users,
        title: "Neurology & Neurosurgery",
        description: "Advanced treatment for brain and spine disorders with state-of-the-art neuro-critical care units.",
    },
    {
        icon: Users,
        title: "Orthopedics & Joint Replacement",
        description: "Specialized care for bone and joint issues, including trauma surgery and total joint replacements.",
    },
    {
        icon: Users,
        title: "Pediatrics & Neonatology",
        description: "Dedicated child care services with specialized NICU and pediatric intensive care units.",
    },
    {
        icon: Video,
        title: "Advanced Diagnostics",
        description: "High-precision imaging and pathology services including MRI, CT Scan, and automated labs.",
    },
]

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

export const Features = () => {
    return (
        <section id="departments" className="py-24 bg-background">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <motion.div
                    className="text-center max-w-3xl mx-auto mb-16"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <span className="inline-block py-1 px-3 rounded-full border border-border bg-background text-muted-foreground text-xs font-bold tracking-wider uppercase font-sans mb-4">
                        CENTERS OF EXCELLENCE
                    </span>
                    <h2 className="text-4xl font-bold text-primary font-serif">
                        Specialized Medical Departments
                    </h2>
                    <p className="mt-4 text-muted-foreground font-sans">
                        Comprehensive healthcare services delivered by expert teams using advanced technology.
                    </p>
                </motion.div>

                <motion.div
                    className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            variants={itemVariants}
                            className={clsx(
                                "p-8 rounded-xl border transition-colors duration-300 group bg-card border-border hover:border-accent hover:bg-secondary"
                            )}
                        >
                            <div className={clsx(
                                "w-10 h-10 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300",
                                "text-primary bg-muted"
                            )}>
                                <feature.icon size={24} />
                            </div>
                            <h3 className="text-lg font-bold text-primary mb-3 font-serif">{feature.title}</h3>
                            <p className="text-sm font-sans leading-relaxed text-muted-foreground">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    )
}
