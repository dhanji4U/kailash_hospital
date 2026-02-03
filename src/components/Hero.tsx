"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { ArrowRight } from "lucide-react"

export const Hero = () => {
    return (
        <section className="relative pt-32 pb-20 lg:pb-12 overflow-hidden bg-background">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="max-w-2xl"
                    >
                        <div className="flex items-center gap-3 mb-8">
                            <div className="flex -space-x-3">
                                <div className="w-10 h-10 rounded-full border-2 border-background overflow-hidden relative">
                                    <Image
                                        src="/images/doctor-1.png"
                                        alt="Client 1"
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                                <div className="w-10 h-10 rounded-full border-2 border-background overflow-hidden relative">
                                    <Image
                                        src="/images/doctor-2.png"
                                        alt="Client 2"
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                                <div className="w-10 h-10 rounded-full border-2 border-background overflow-hidden relative">
                                    <Image
                                        src="/images/doctor-3.png"
                                        alt="Client 3"
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                            </div>
                            <div>
                                <span className="block text-lg font-bold text-primary font-serif">50k+</span>
                                <span className="text-sm text-muted-foreground font-sans">Patients Treated</span>
                            </div>
                        </div>

                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-primary mb-6 lg:mb-8 font-serif leading-[1.1]">
                            World-Class Healthcare at <span className="relative inline-block px-2 my-2">
                                <span className="relative z-10">Kailash</span>
                                <span className="absolute inset-0 bg-secondary z-0 rounded-lg transform -rotate-1"></span>
                            </span> Hospital
                        </h1>

                        <p className="text-lg text-muted-foreground mb-10 leading-relaxed font-sans max-w-lg">
                            Advanced medical care with a human touch. 24/7 Emergency, Multi-Specialty OPD, and Expert Surgeons dedicated to your well-being.
                        </p>

                        <div className="flex flex-wrap gap-4">
                            <button className="btn-warm text-white px-8 py-4 rounded-full text-base font-semibold font-sans flex items-center gap-2 cursor-pointer">
                                Book Appointment <ArrowRight size={18} />
                            </button>
                            <button className="btn-secondary text-primary px-8 py-4 rounded-full hover:text-white text-base font-semibold font-sans cursor-pointer">
                                Emergency: 102
                            </button>
                        </div>

                        <div className="mt-16 flex items-center gap-16 border-t border-border pt-8">
                            <div>
                                <div className="text-3xl font-bold text-primary font-serif">25+</div>
                                <div className="text-sm text-muted-foreground font-sans">Years of Service</div>
                            </div>
                            <div>
                                <div className="text-3xl font-bold text-primary font-serif">100+</div>
                                <div className="text-sm text-muted-foreground font-sans">Expert Doctors</div>
                            </div>
                            <div>
                                <div className="text-3xl font-bold text-primary font-serif">24/7</div>
                                <div className="text-sm text-muted-foreground font-sans">Emergency Care</div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="relative h-[500px] lg:h-[750px] w-full mt-12 lg:mt-0"
                    >
                        {/* Background Shape */}
                        <div className="absolute top-0 right-0 w-[90%] h-full bg-primary rounded-[40px] overflow-hidden z-0">
                            <div className="absolute inset-0 bg-dot-pattern z-0" />
                            <Image
                                src="/images/doctor-hero.jpg"
                                alt="Doctor Portrait"
                                fill
                                className="object-cover object-top mix-blend-normal opacity-90 relative z-10"
                                priority
                            />
                        </div>

                        {/* Floating Card 1 - Always On */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.8 }}
                            className="absolute bottom-24 lg:bottom-32 left-4 lg:left-0 bg-card p-4 rounded-2xl shadow-xl max-w-[200px] lg:max-w-[240px] border border-border z-20"
                        >
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-muted rounded-full overflow-hidden relative shrink-0">
                                    <Image
                                        src="/images/doctor-1.png"
                                        alt="Doctor"
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                                <div>
                                    <div className="font-bold text-primary font-sans text-sm">24/7 Emergency</div>
                                    <div className="text-xs text-muted-foreground font-sans">Support Available</div>
                                </div>
                            </div>
                            <div className="mt-3 inline-block bg-secondary px-3 py-1 rounded-md text-xs font-bold text-primary">
                                Ambulance
                            </div>
                        </motion.div>

                        {/* Floating Card 2 - Fast Access */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 1.0 }}
                            className="absolute bottom-6 lg:bottom-10 right-4 lg:right-12 bg-card p-3 rounded-xl shadow-lg flex items-center gap-3 border border-border z-20"
                        >
                            <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center text-primary shrink-0">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                                    <polyline points="22 4 12 14.01 9 11.01"></polyline>
                                </svg>
                            </div>
                            <span className="text-sm font-bold text-primary font-sans">Expert Surgeons & OPD</span>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
