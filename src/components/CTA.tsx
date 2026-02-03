"use client"

import { ArrowRight } from "lucide-react"

export const CTA = () => {
    return (
        <section className="py-24 px-6 lg:px-8 bg-muted">
            <div className="max-w-7xl mx-auto">
                <div className="relative rounded-[24px] lg:rounded-[40px] overflow-hidden bg-slate-900 px-6 py-12 sm:px-12 sm:py-20 lg:px-16 lg:py-28 text-center">
                    {/* Background Pattern */}
                    <div className="absolute inset-0 opacity-10 bg-cta-pattern" />
                    <div className="relative mx-auto max-w-2xl flex flex-col items-center">
                        <span className="inline-block py-1 px-3 rounded-full border border-white/20 bg-white/10 text-white text-xs font-bold tracking-wider uppercase font-sans mb-6">
                            24/7 EMERGENCY SERVICES
                        </span>
                        <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl font-serif mb-6">
                            Need Immediate Medical Attention?
                        </h2>
                        <p className="text-slate-300 mb-10 font-sans">
                            Our emergency department is open 24/7 with rapid response teams ready to help.
                        </p>
                        <div className="flex flex-wrap gap-4 justify-center">
                            <button className="btn-warm rounded-full px-8 py-4 text-sm font-bold text-white font-sans flex items-center gap-2 cursor-pointer">
                                Call Ambulance <ArrowRight size={16} />
                            </button>
                            <button className="rounded-full bg-transparent border-2 border-white px-8 py-4 text-sm font-bold text-white hover:bg-white hover:text-slate-900 font-sans transition-all duration-200 cursor-pointer">
                                Book Appointment
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
