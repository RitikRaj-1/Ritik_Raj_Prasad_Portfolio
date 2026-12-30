import { ArrowRight, Download, ChevronDown } from "lucide-react";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import { Button } from "../components/Button";
import { AnimatedBorderButton } from "../components/AnimatedBorderButton";

const skills = [
    // Backend
    "Java",
    "Spring Boot",
    "Spring Security",
    "Spring Cloud",
    "Spring Data JPA",
    "Hibernate",
    "Microservices",
    "REST APIs",

    // Frontend
    "JavaScript",
    "React",
    "HTML5",
    "CSS3",
    "Tailwind CSS",

    // Database & Messaging
    "PostgreSQL",
    "MySQL",
    "Redis",
    "Apache Kafka",

    // DevOps & Tools
    "Docker",
    "Git",
    "GitHub",
    "Maven",
    "IntelliJ IDEA"
];

export const Hero = () => {
    return <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0">
            <img src="/Hero_bg.png" alt="Hero image"
                className="w-full h-full object-cover hero-bg hero-bg-dark" />
            <img src="/Hero_bg_light.jpg" alt=""
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover hero-bg hero-bg-light" />
            <div className="absolute inset-0 hero-overlay"></div>
        </div>

        {/* Green dots */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {[...Array(30)].map((__dirname, i) => (
                <div key={i} className="absolute w-1.5 h-1.5 rounded-full opacity-60"
                    style={{
                        backgroundColor: "#20B2A6",
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                        animation: `slow-drift ${15 + Math.random() * 20}s ease-in-out infinite`,
                        animationDelay: `${Math.random() * 5}s`
                    }} />
            ))}
        </div>

        {/* Content */}
        <div className="container mx-auto px-6 pt-32 pb-20 relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
                {/* Left Column - Text Column*/}
                <div className="space-y-8">
                    <div className="animate-fade-in">
                        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-primary">
                            <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                            Software Engineer &bull; Full-Stack Developer
                        </span>
                    </div>


                    {/* Headline */}
                    <div className="space-y-4">
                        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight animate-fade-in animation-delay-100">
                            Building <span className="text-primary glow-text">scalable</span>
                            <br />
                            applications with
                            <br />
                            <span className="font-serif italic font-normal text-heading">
                                purpose and precision.
                            </span>
                        </h1>

                        <p className="text-lg text-muted-foreground max-w-lg animate-fade-in animation-delay-200">
                            I'm a software developer who enjoys solving complex
                            problems and building scalable applications. Passionate
                            about backend engineering, distributed systems, and
                            creating seamless full-stack experiences.
                        </p>
                    </div>

                    {/* CTAs */}
                    <div className="flex flex-wrap gap-4 animate-fade-in animation-delay-300">
                        <Button size="lg" className="whitespace-nowrap" href="#contact">
                            <span className="flex items-center gap-2">
                                Contact Me
                                <ArrowRight className="w-5 h-5 shrink-0" />
                            </span>
                        </Button>
                        <AnimatedBorderButton
                            onClick={() => {
                                const link = document.createElement("a");
                                link.href = "/Ritik_Raj_Prasad_Resume.pdf";
                                link.download = "Ritik_Raj_Prasad_Resume.pdf";
                                document.body.appendChild(link);
                                link.click();
                                link.remove();
                            }}
                        >
                            <Download className="w-5 h-5" />
                            Download CV
                        </AnimatedBorderButton>
                    </div>

                    {/* Social links */}
                    <div className="flex items-center gap-4 animate-fade-in animation-delay-400">
                        <span className="text-sm, text-muted-foreground">Follow me: </span>

                        {[
                            { icon: FaGithub, href: "https://github.com/RitikRaj-1" },
                            { icon: FaLinkedin, href: "https://www.linkedin.com/in/ritik-raj-prasad-1531a821b/" },
                            { icon: FaInstagram, href: "https://www.instagram.com/raj_ritik1?dmpr=MTFkM2ZkbTVxcnRhbA==" }
                        ].map((social, idx) => (
                            <a key={idx} href={social.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2 rounded-full glass hover:bg-primary/10 hover:text-primary transition-all duration-300">
                                <social.icon size={20} className="w-5 h-5" />
                            </a>
                        ))}
                    </div>

                </div>
                {/* Right Column - Profile Image*/}
                <div className="relative animate-fade-in animation-delay-300">
                    <div className="relative max-w-md mx-auto">
                        <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/30 via-transparent to-primary/10 blur-2xl animate-pulse" />
                        <div className="relative glass rounded-3xl p-2 glow-border">
                            <img src="/profile_image.jpeg" alt="Ritik Raj Prasad" className="w-full aspect-[4/5] object-cover rounded-2xl"></img>

                            {/* Floating badge */}
                            <div className="absolute -bottom-4 -right-4 glass rounded-xl px-4 py-3 animate-float">
                                <div className="flex items-center gap-3">
                                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                                    <span className="text-sm font-medium">Available for work</span>
                                </div>
                            </div>

                            {/* Stats badge */}
                            <div className="absolute -top-4 -left-4 glass rounded-xl py-3 animate-float animation-delay-200">
                                <div className="text-2xl font-bold text-primary">2+</div>
                                <div className="text-xs text-muted-foreground">Years Exp.</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Skills */}
            <div className="mt-20 animate-fade-in animation-delay-600">
                <p className="text-sm text-muted-foreground mb-6 text-center">
                    Technologies I work with
                </p>
                <div className="relative overflow-hidden">
                    <div
                        className="absolute left-0 top-0 bottom-0 w-32
             bg-gradient-to-r from-background to-transparent z-10"
                    />
                    <div
                        className="absolute right-0 top-0 bottom-0 w-32
             bg-gradient-to-l from-background to-transparent z-10"
                    />
                    <div className="flex animate-marquee">
                        {[...skills, ...skills].map((skill, idx) => (
                            <div key={idx} className="flex-shrink-0 px-8 py-4">
                                <span className="text-xl font-semibold skill-marquee-item transition-colors">
                                    {skill}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>

        <div
            className="absolute bottom-8 left-1/2 -translate-x-1/2 
      animate-fade-in animation-delay-800"
        >
            <a
                href="#about"
                className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors group"
            >
                <span className="text-xs uppercase tracking-wider">Scroll</span>
                <ChevronDown className="w-6 h-6 animate-bounce" />
            </a>
        </div>
    </section>
};