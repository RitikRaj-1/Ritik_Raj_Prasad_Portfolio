import { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, Code2, Boxes } from "lucide-react";
import { FaCss3Alt, FaJava } from "react-icons/fa";
import {
  SiApachekafka,
  SiApachemaven,
  SiDocker,
  SiGit,
  SiGithub,
  SiHibernate,
  SiHtml5,
  SiJavascript,
  SiMysql,
  SiPostgresql,
  SiReact,
  SiRedis,
  SiSpring,
  SiSpringboot,
  SiSpringsecurity,
  SiTailwindcss,
} from "react-icons/si";

const technologies = [
  { name: "Java", icon: FaJava, color: "#f89820" },
  { name: "Spring Boot", icon: SiSpringboot, color: "#6db33f" },
  { name: "Spring Security", icon: SiSpringsecurity, color: "#6db33f" },
  { name: "Spring Cloud", icon: SiSpring, color: "#6db33f" },
  { name: "Spring Data JPA", icon: SiSpring, color: "#6db33f" },
  { name: "Hibernate", icon: SiHibernate, color: "#bcae79" },
  { name: "Microservices", icon: Boxes, color: "var(--color-foreground)" },
  { name: "REST APIs", icon: Code2, color: "#7dd3fc" },
  { name: "JavaScript", icon: SiJavascript, color: "#f7df1e" },
  { name: "React", icon: SiReact, color: "#61dafb" },
  { name: "HTML5", icon: SiHtml5, color: "#e34f26" },
  { name: "CSS3", icon: FaCss3Alt, color: "#1572b6" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "#38bdf8" },
  { name: "PostgreSQL", icon: SiPostgresql, color: "#4169e1" },
  { name: "MySQL", icon: SiMysql, color: "#4479a1" },
  { name: "Redis", icon: SiRedis, color: "#dc382d" },
  { name: "Apache Kafka", icon: SiApachekafka, color: "var(--color-foreground)" },
  { name: "Docker", icon: SiDocker, color: "#2496ed" },
  { name: "Git", icon: SiGit, color: "#f05032" },
  { name: "GitHub", icon: SiGithub, color: "var(--color-foreground)" },
  { name: "Maven", icon: SiApachemaven, color: "#c71a36" },
  // { name: "IntelliJ IDEA", icon: SiIntellijidea, color: "#fe315d" },
];

const loopedTechnologies = [...technologies, ...technologies];

export const TechCarousel = () => {
  const trackRef = useRef(null);
  const pausedRef = useRef(false);
  const resumeTimerRef = useRef(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    let frameId;
    let lastTime = performance.now();
    const speed = 36;

    const tick = (now) => {
      const delta = (now - lastTime) / 1000;
      lastTime = now;

      if (!pausedRef.current) {
        track.scrollLeft += speed * delta;
        const loopWidth = track.scrollWidth / 2;
        if (loopWidth > 0 && track.scrollLeft >= loopWidth) {
          track.scrollLeft -= loopWidth;
        }
      }

      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frameId);
      if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    };
  }, []);

  const pauseTemporarily = () => {
    pausedRef.current = true;
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = setTimeout(() => {
      pausedRef.current = false;
    }, 1800);
  };

  const scrollByPage = (direction) => {
    const track = trackRef.current;
    if (!track) return;

    pauseTemporarily();

    const loopWidth = track.scrollWidth / 2;
    const distance = Math.max(track.clientWidth * 0.75, 240);

    if (direction < 0 && track.scrollLeft < distance) {
      track.scrollLeft += loopWidth;
    }

    track.scrollBy({
      left: direction * distance,
      behavior: "smooth",
    });
  };

  return (
    <div className="mt-20 animate-fade-in animation-delay-600">
      <div className="mb-6 flex items-center gap-4">
        <div className="h-px flex-1 bg-border" />
        <p className="shrink-0 text-sm text-muted-foreground md:text-base">
          Technologies I work with
        </p>
        <div className="h-px flex-1 bg-border" />
      </div>

      <div
        className="flex items-center gap-3"
        onMouseEnter={() => {
          pausedRef.current = true;
        }}
        onMouseLeave={() => {
          pausedRef.current = false;
        }}
      >
        <button
          type="button"
          aria-label="Scroll technologies left"
          onClick={() => scrollByPage(-1)}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full glass text-foreground hover:bg-primary/10 hover:text-primary transition-all duration-300 cursor-pointer"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <div
          ref={trackRef}
          className="tech-track flex min-w-0 flex-1 gap-3 overflow-x-auto py-1"
        >
          {loopedTechnologies.map((tech, idx) => (
            <div
              key={`${tech.name}-${idx}`}
              className="flex min-w-[104px] shrink-0 flex-col items-center justify-center gap-2 rounded-2xl glass px-3 py-4 md:min-w-[118px] md:px-4"
            >
              <tech.icon className="h-7 w-7" style={{ color: tech.color }} />
              <span className="text-center text-xs font-medium text-foreground md:text-sm">
                {tech.name}
              </span>
            </div>
          ))}
        </div>

        <button
          type="button"
          aria-label="Scroll technologies right"
          onClick={() => scrollByPage(1)}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full glass text-foreground hover:bg-primary/10 hover:text-primary transition-all duration-300 cursor-pointer"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
};
