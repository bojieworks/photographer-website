'use client'
import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import {usePathname} from "next/navigation";

export function Navigation() {
    const pathname = usePathname();
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        setMobileMenuOpen(false);
    }, [pathname]);

    useEffect(() => {
        if (mobileMenuOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
        return () => {
            document.body.style.overflow = "";
        };
    }, [mobileMenuOpen]);

    const isHome = pathname === "/";

    const navLinks = [
        { to: "/journal", label: "Journal" },
        { to: "/stories", label: "Stories" },
        { to: "/about", label: "About" },
        { to: "/prints", label: "Prints" },
        { to: "/contact", label: "Contact" },
    ];

    return (
        <>
            <nav
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
                    scrolled || !isHome ? "bg-background/95 backdrop-blur-sm border-b border-border" : ""
                }`}
            >
                <div className="max-w-[1800px] mx-auto px-6 md:px-8 py-6 flex items-center justify-between">
                    <Link href="/" className="tracking-wide" style={{ fontFamily: "'Crimson Pro', serif", fontSize: "20px", fontWeight: 400 }}>
                        Alex Chen
                    </Link>

                    <div className="hidden md:flex items-center gap-10" style={{ fontSize: "13px", letterSpacing: "0.5px" }}>
                        {navLinks.map((link) => (
                            <Link key={link.to} href={link.to} className="hover:opacity-60 transition-opacity duration-300">
                                {link.label}
                            </Link>
                        ))}
                    </div>

                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="md:hidden hover:opacity-60 transition-opacity duration-300"
                        aria-label="Toggle menu"
                    >
                        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </nav>

            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.4 }}
                        className="fixed inset-0 z-40 bg-background md:hidden"
                    >
                        <div className="flex flex-col items-center justify-center h-full space-y-8">
                            {navLinks.map((link, index) => (
                                <motion.div
                                    key={link.to}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: 20 }}
                                    transition={{ delay: index * 0.1, duration: 0.4 }}
                                >
                                    <Link
                                        href={link.to}
                                        className="hover:opacity-60 transition-opacity duration-300"
                                        style={{
                                            fontFamily: "'Crimson Pro', serif",
                                            fontSize: "32px",
                                            fontWeight: 300,
                                            letterSpacing: "-0.5px",
                                        }}
                                    >
                                        {link.label}
                                    </Link>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
