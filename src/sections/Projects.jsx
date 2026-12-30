import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { AnimatedBorderButton } from "../components/AnimatedBorderButton";

const projects = [
    {
        title: "Job Portal",
        description:
            "A microservices job marketplace where seekers keep resumes and apply, and employers post openings and review candidates. JWT auth, an API gateway, Eureka, Kafka notifications, Razorpay subscriptions, and Gemini-powered cover letters and screening.",
        image: "/projects/job-portal.jpg",
        tags: ["Java", "Spring Boot", "Microservices", "Kafka", "PostgreSQL", "Redis", "RazorPay"],
        link: "",
        github: "https://github.com/RitikRaj-1/Job-Portal"
    },
    {
        title: "Uber Backend",
        description:
            "A rideshare backend split into ride, location, and matching services. Redis geo queries find nearby drivers, Kafka carries ride-requested and ride-matched events, and fares are estimated from pickup and drop coordinates.",
        image: "/projects/uber-backend.jpg",
        tags: ["Java", "Spring Boot", "Microservices", "Kafka", "Redis", "MySQL"],
        link: "",
        github: "https://github.com/RitikRaj-1/Uber-backend"
    },
    {
        title: "TweetSankat",
        description:
            "A disaster-intelligence API that ingests NDRF or manual tweets, classifies them with Gemini as need, offer, information, or other, and extracts food, medicine, shelter, and location signals for relief teams.",
        image: "/projects/tweet-sankat.jpg",
        tags: ["Java", "Spring Boot", "Gemini", "PostgreSQL", "X API", "Flyway"],
        link: "",
        github: "https://github.com/RitikRaj-1/Tweet-Sankat"
    },
    {
        title: "Student Management System",
        description:
            "A Spring Boot REST API for student records. Create, update, search, and delete students with addresses, generate class-wise reports, and page through results, backed by MySQL.",
        image: "/projects/student-rs.jpg",
        tags: ["Java", "Spring Boot", "REST API", "Spring Data JPA", "MySQL", "Validation"],
        link: "",
        github: "https://github.com/RitikRaj-1/StudentRS"
    },
    {
        title: "URL Shortener",
        description:
            "Shortly turns long URLs into compact shareable links. Users sign in with Spring Security, store mappings in PostgreSQL, track clicks, and manage public links with expiry.",
        image: "/projects/url-shortener.jpg",
        tags: ["Java", "Spring Boot", "Spring Security", "PostgreSQL", "Thymeleaf", "Flyway"],
        link: "",
        github: "https://github.com/RitikRaj-1/URL-shortener"
    },
    {
        title: "NewsSite",
        description:
            "A live news reader that pulls current stories from NewsAPI. Filter by sports, politics, finance, or technology, search any topic, and open the original article from each card.",
        image: "/projects/news-site.jpg",
        tags: ["HTML", "CSS", "JavaScript", "NewsAPI", "Fetch API"],
        link: "",
        github: "https://github.com/RitikRaj-1/NewsSite"
    }
];

export const Projects = () => {
    return <section id="projects" className="py-32 relative overflow-hidden">
        {/* Background glows */}
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-highlight/5 rounded-full blur-3xl" />
        <div className="container mx-auto px-6 relative z-10"></div>

        <div className="container mx-auto px-6 relative z-10">
            {/* Section header */}
            <div className="text-center mx-auto max-w-3xl mb-16">
                <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in">Featured work</span>
                <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
                    Projects that
                    <span className="font-serif italic font-normal text-heading">
                        {" "}
                        make an impact.
                    </span>
                </h2>
                <p className="text-muted-foreground animate-fade-in animation-delay-200">
                    A selection of my work from simple to complex web applications, innovative tools that solve real world problems.
                </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
                {
                    projects.map((project, idx) => (
                        <div key={idx} className="group glass rounded-2xl overflow-hidden animate-fade-in md:row-span-1">
                            <div className="relative overflow-hidden aspect-video">
                                <img src={project.image} alt={project.title}
                                    className="w-full h-full object-cover transition-transform duration-700 duration-700 group-hover:scale-110"
                                    style={{ animationDelay: `${(idx + 1) * 100}ms` }}
                                />
                                <div
                                    className="absolute inset-0 
                                bg-gradient-to-t from-card via-card/50
                                to-transparent project-image-overlay"
                                />
                                {/* Overlay Links */}
                                <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <a
                                        href={project.link}
                                        className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all"
                                    >
                                        <ArrowUpRight className="w-5 h-5" />
                                    </a>
                                    <a
                                        href={project.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`${project.title} on GitHub`}
                                        className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all"
                                    >
                                        <FaGithub className="w-5 h-5" />
                                    </a>
                                </div>
                            </div>
                            {/* Content */}
                            <div className="p-6 space-y-4">
                                <div className="flex items-start justify-between gap-3">
                                    <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
                                        {project.title}
                                    </h3>
                                    <a
                                        href={project.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`${project.title} on GitHub`}
                                        className="p-2 rounded-full glass hover:bg-primary/10 hover:text-primary transition-all duration-300 shrink-0"
                                    >
                                        <FaGithub className="w-5 h-5" />
                                    </a>
                                </div>
                                <p className="text-muted-foreground text-sm">
                                    {project.description}
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    {project.tags.map((tag, tagIdx) => (
                                        <span
                                            key={tagIdx}
                                            className="px-4 py-1.5 rounded-full bg-surface text-xs font-medium border border-border/50 text-muted-foreground hover:border-primary/50 hover:text-primary transition-all duration-300"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))
                }
            </div>
            {/* View All CTA */}
            <div className="text-center mt-12 animate-fade-in animation-delay-500 cursor-pointer">
                <AnimatedBorderButton onClick={() => window.open("https://github.com/RitikRaj-1?tab=repositories", "_blank", "noopener,noreferrer")}>
                    View All Projects
                    <ArrowUpRight className="w-5 h-5" />
                </AnimatedBorderButton>
            </div>
        </div>
    </section>
}