import {
    Code2,
    Rocket,
    Users,
    Lightbulb,
    Server,
    Network,
    Database,
    Brain
} from "lucide-react";

const highlights = [
    // {
    //     icon: Code2,
    //     title: "Clean Code",
    //     description: "Writing maintainable, scalable code that stands the test of time."
    // },
    {
        icon: Rocket,
        title: "Performance",
        description: "Optimizing applications for speed, efficiency, and delivering seamless user experiences."
    },
    {
        icon: Users,
        title: "Collaboration",
        description: "Working closely with teams, sharing ideas, and turning concepts into meaningful solutions."
    },
    {
        icon: Lightbulb,
        title: "Innovation",
        description: "Continuously exploring new technologies and better approaches to solve real-world problems."
    },
    // {
    //     icon: Server,
    //     title: "Backend Engineering",
    //     description: "Building robust backend services and scalable APIs with a focus on reliability and maintainability."
    // },
    // {
    //     icon: Network,
    //     title: "System Design",
    //     description: "Designing modular, distributed systems that balance scalability, performance, and reliability."
    // },
    // {
    //     icon: Database,
    //     title: "Data Management",
    //     description: "Designing efficient data models and optimizing database operations for consistency and performance."
    // },
    {
        icon: Brain,
        title: "Problem Solving",
        description: "Breaking down complex challenges and developing logical, efficient solutions through analytical thinking."
    }
];


export const About = () => {
    return <section id="about" className="py-32 relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
                {/* Left column */}
                <div className="space-y-8">
                    <div className="animate-fade-in">
                        <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">About me</span>
                    </div>


                    {/* Headline */}
                    <h2 className="text-4xl md:text-5xl font-bold leading-tight animate-fade-in animation-delay-100 text-secondary-foreground">
                        From architecture
                        <span className="font-serif italic font-normal text-heading">
                            {" "}to experience.
                        </span>
                    </h2>

                    {/* Description */}
                    <div className="space-y-4 text-muted-foreground animate-fade-in animation-delay-200">
                        <p>
                            I'm a software developer passionate about engineering
                            solutions that are as robust under the hood as they
                            are intuitive on the surface. I enjoy working across
                            the stack, turning complex requirements into scalable
                            systems and meaningful digital experiences.
                        </p>

                        <p>
                            My work spans backend engineering with Java, Spring Boot,
                            and microservices, alongside frontend development with
                            React and modern web technologies. From designing APIs
                            and distributed systems to building responsive interfaces,
                            I enjoy bringing every layer of an application together.
                        </p>

                        <p>
                            I believe great software is built on thoughtful architecture,
                            clean code, and attention to detail. I'm driven by continuous
                            learning, solving challenging problems, and creating
                            technology that makes a real difference.
                        </p>
                    </div>

                    <div className="glass rounded-2xl p-6 glow-border animate-fade-in animation-delay-300">
                        <p className="text-lg font-medium italic text-foreground">
                            "I believe great software is built where thoughtful
                            engineering meets purposeful design — creating
                            solutions that are scalable by architecture,
                            intuitive by experience, and meaningful by impact."
                        </p>
                    </div>
                </div>

                {/* Right column */}

                <div className="grid sm:grid-cols-2 gap-6">
                    {
                        highlights.map((item, idx) => (
                            <div key={idx} className="glass p-6 rounded-2xl animate-fade-in"
                                style={{ animationDelay: `${(idx + 1) * 100}ms` }}>
                                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 hover:bg-primary/20">
                                    <item.icon className="w-6 h-6 text-primary" />
                                </div>
                                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                                <p className="text-sm text-muted-foreground">{item.description}</p>
                            </div>
                        ))
                    }
                </div>


            </div>
        </div>
    </section>
};