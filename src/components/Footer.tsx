"use client"

import Link from "next/link"
import { Facebook, Twitter, Instagram, Linkedin, Youtube } from "lucide-react"

const footerLinks = {
    Departments: [
        { name: "Cardiology", href: "/services" },
        { name: "Neurology", href: "/services" },
        { name: "Orthopedics", href: "/services" },
        { name: "Pediatrics", href: "/services" },
        { name: "All Services", href: "/services" },
    ],
    Company: [
        { name: "About Us", href: "/about" },
        { name: "Our Doctors", href: "/doctors" },
        { name: "Blog", href: "/blog" },
        { name: "FAQs", href: "/faq" },
        { name: "Contact", href: "/contact" },
    ],
    Legal: [
        { name: "Privacy Policy", href: "/privacy" },
        { name: "Terms of Service", href: "/terms" },
        { name: "Book Appointment", href: "/appointment" },
        { name: "Emergency: 102", href: "tel:102" },
        { name: "Helpline", href: "tel:+911202444444" },
    ],
}

const socialLinks = [
    { name: "Facebook", icon: Facebook, href: "#" },
    { name: "Twitter", icon: Twitter, href: "#" },
    { name: "Instagram", icon: Instagram, href: "#" },
    { name: "LinkedIn", icon: Linkedin, href: "#" },
    { name: "YouTube", icon: Youtube, href: "#" },
]

export const Footer = () => {
    return (
        <footer className="bg-slate-100 dark:bg-slate-900 overflow-hidden">
            {/* Main Footer Content */}
            <div className="pt-16 lg:pt-24 pb-16">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
                        {/* CTA Section - 4 columns */}
                        <div className="lg:col-span-4">
                            <h3 className="text-3xl lg:text-5xl font-bold text-slate-900 dark:text-white font-serif mb-6 leading-tight">
                                Your Health,<br />Our Priority
                            </h3>
                            <p className="text-slate-600 dark:text-slate-400 font-sans text-sm mb-8 leading-relaxed">
                                Kailash Hospital is committed to providing affordable, high-quality healthcare with a human touch.
                            </p>
                            <button className="btn-warm text-white px-8 py-4 rounded-full text-sm font-bold font-sans mb-8 cursor-pointer">
                                Book Appointment
                            </button>

                            {/* Social Icons */}
                            <div className="flex items-center gap-3">
                                {socialLinks.map((social) => (
                                    <Link
                                        key={social.name}
                                        href={social.href}
                                        className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-warm hover:text-white transition-all duration-200"
                                        aria-label={social.name}
                                    >
                                        <social.icon size={18} />
                                    </Link>
                                ))}
                            </div>
                        </div>

                        {/* Links Section - 8 columns */}
                        <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-3 gap-8 lg:gap-12">
                            {Object.entries(footerLinks).map(([category, links]) => (
                                <div key={category}>
                                    <h3 className="font-bold text-slate-900 dark:text-white font-sans text-xs mb-6 uppercase tracking-widest">{category}</h3>
                                    <ul className="space-y-4">
                                        {links.map((link) => (
                                            <li key={link.name}>
                                                <Link
                                                    href={link.href}
                                                    className="text-slate-600 dark:text-slate-400 hover:text-warm transition-colors duration-200 font-sans text-sm"
                                                >
                                                    {link.name}
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Large Brand Name - Own Section */}
            {/* <div className="bg-primary/5 py-8 border-t border-primary/10">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <h2 className="font-display font-black text-[clamp(2.5rem,8vw,6rem)] leading-none tracking-tighter text-primary/20 text-center">
                        KAILASH HOSPITAL
                    </h2>
                </div>
            </div> */}

            {/* Bottom Bar - Clean */}
            <div className="bg-slate-900 py-6">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        {/* Logo */}
                        {/* <img
                            src="/kailash-logo-header.svg"
                            alt="Kailash Hospital"
                            className="h-8 w-auto brightness-0 invert"
                        /> */}

                        {/* Address */}
                        <p className="text-slate-400 text-xs font-sans text-center">
                            H-33, Sector 27, Noida, Uttar Pradesh 201301
                        </p>

                        {/* Links & Copyright */}
                        <div className="flex items-center gap-6 text-xs text-slate-400 font-sans">
                            <span>© {new Date().getFullYear()} Kailash Hospital</span>
                            <Link href="#" className="hover:text-white transition-colors">Privacy</Link>
                            <Link href="#" className="hover:text-white transition-colors">Terms</Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    )
}
