import { Button } from "@/components/Button";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";


const navLinks = [
    {
        label: "About",
        href: "#about"
    },
    {
        label: "Projects",
        href: "#projects"
    },
    {
        label: "Experience",
        href: "#experience"
    },
    {
        label: "Testimonials",
        href: "#testimonials"
    },
    {
        label: "Contact",
        href: "#contact"
    }
];

export const Navbar = () => {

    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50)
        }
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, [])

    return <header className={`fixed top-0 left-0 right-0 transition-all duration-500 ${isScrolled ? "glass-strong py-3" : "bg-transparent py-5"} z-50`}>
        <nav className="container mx-auto px-6 items-center flex justify-between">
            <a
                href="#"
                aria-label="Ritik Raj Prasad home"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-black text-[11px] font-bold tracking-wide text-[#39ffb0] border border-[#39ffb0]/50 shadow-[0_0_14px_rgba(57,255,176,0.45)] hover:shadow-[0_0_20px_rgba(57,255,176,0.7)] transition-all"
                style={{ textShadow: "0 0 8px rgba(57, 255, 176, 0.95)" }}
            >
                RRP
            </a>

            {/* Desktop nav */}
            <div className="hidden md:flex items-center gap-1">
                <div className="glass rounded-full px-2 py-1 items-center gap-1">
                    {navLinks.map((link, index) => (
                        <a href={link.href} key={index} className="px-4 py-2 text-sm text-muted-foreground hover:text-foreground rounded-full">
                            {link.label}
                        </a>
                    ))}
                </div>
            </div>

            <div className="flex items-center gap-2">
                <ThemeToggle />
                <div className="hidden md:block">
                    <Button size="sm" href="#contact">Contact me</Button>
                </div>

                {/* Mobile nav */}
                <button className="md:hidden p-2 text-foreground cursor-pointer" 
                    onClick = {() => setIsMobileMenuOpen((prev) => !prev)}>
                    {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>
        </nav>

        {/* Mobile menu */}
        {isMobileMenuOpen && (<div className="md:hidden glass-strong animate-fade-in">
            <div className="container mx-auto px-6 py-6 flex flex-col gap-4">
                {navLinks.map((link, index) => (
                    <a href={link.href} 
                    key={index} 
                    className="text-lg text-muted-foreground hover:text-foreground py-2"
                    onClick={() => setIsMobileMenuOpen(false)}>
                        {link.label}
                    </a>
                ))}

                <a
                href="#contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="inline-flex items-center justify-center rounded-full bg-primary text-primary-foreground px-6 py-3 font-medium"
                >
        Contact me
      </a>
            </div>
        </div>)}
    </header>
};