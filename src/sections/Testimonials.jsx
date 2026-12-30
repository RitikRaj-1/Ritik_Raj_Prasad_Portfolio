import { Award, ChevronLeft, ChevronRight, ExternalLink, FileText, Quote } from "lucide-react";
import { useState } from "react";


const testimonials = [
  {
    quote:
      "Ritik has consistently demonstrated exceptional dedication, ownership, and accountability. His ability to deliver quality work under tight deadlines, navigate complex requirements, and contribute to critical project milestones has made a meaningful impact on the team.",
    author: "Sumanta Sarkar",
    role: "Product Manager",
    avatar:
      "https://ui-avatars.com/api/?name=Sumanta+Sarkar&background=243b53&color=ffffff&size=128",
    evidence: [
      {
        title: "Emails & Gratitude Recognition",
        link: "https://drive.google.com/file/d/1lEvrQHCi1ipajW8-tAFgjIqcPLMSks8a/view?usp=drive_link",
      },
    ],
  },
  {
    quote:
      "Thank you for the great work on the proof of concept for the drag-and-drop column implementation. Your contribution and effort are truly appreciated.",
    author: "Anwesha Kar",
    role: "Scrum Master, RS Software India Limited",
    avatar:
      "https://ui-avatars.com/api/?name=Anwesha+Kar&background=754c78&color=ffffff&size=128",
    evidence: [
      {
        title: "Thank You Certificate",
        link: "https://drive.google.com/file/d/1lEvrQHCi1ipajW8-tAFgjIqcPLMSks8a/view?usp=drive_link",
      },
    ],
  },
];

const recognitions = [
  {
    title: "Rising Star Award",
    issuer: "RS Software",
    period: "Q2 FY26",
    detail: "Presented by Raj Jain, CEO & Managing Director",
    link: "https://drive.google.com/file/d/1Y5kC_tbBeqyggVdNwl2GVdPdQttvff0i/view?usp=drive_link",
  },
];


export const Testimonials = () => {
  const [activeIdx, setActiveIdx] = useState(0);

  const next = () => {
    setActiveIdx((prev) => (prev + 1) % testimonials.length);
  };

  const previous = () => {
    setActiveIdx(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };
  return (
    <section id="testimonials" className="py-32 relative overflow-hidden">
      <div
        className="absolute top-1/2 left-1/2
       w-[800px] h-[800px] bg-primary/5
        rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"
      />
      <div
        className="container mx-auto 
      px-6 relative z-10"
      >
        {/* Section Header */}
        <div
          className="text-center max-w-3xl 
        mx-auto mb-16"
        >
          <span
            className="text-secondary-foreground 
          text-sm font-medium tracking-wider 
          uppercase animate-fade-in"
          >
            What People Say
          </span>
          <h2
            className="text-4xl md:text-5xl 
          font-bold mt-4 mb-6 animate-fade-in 
          animation-delay-100 text-secondary-foreground"
          >
            Kind words from{" "}
            <span
              className="font-serif italic 
            font-normal text-heading"
            >
              amazing people.
            </span>
          </h2>
        </div>

        {/* Testimonial Carousel */}
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Main Testimonial */}
            <div className="glass p-8 rounded-3xl md:p-12 glow-border animate-fade-in animation-delay-200">
              <div className="absolute -top-4 left-8 w-12 h-12 rounded-full bg-primary flex items-center justify-center">
                <Quote className="w-6 h-6 text-primary-foreground" />
              </div>

              <blockquote className="text-xl md:text-2xl font-medium leading-relaxed mb-8 pt-4">
                "{testimonials[activeIdx].quote}"
              </blockquote>

              <div className="border-t border-border/60 pt-6 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                <div className="flex items-center gap-4">
                  <img
                    src={testimonials[activeIdx].avatar}
                    alt={testimonials[activeIdx].author}
                    className="w-14 h-14 rounded-full object-cover ring-2 ring-primary/20"
                  />
                  <div>
                    <div className="font-semibold">
                      {testimonials[activeIdx].author}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {testimonials[activeIdx].role}
                    </div>
                  </div>
                </div>

                {testimonials[activeIdx].evidence?.length > 0 && (
                  <div className="flex flex-col gap-2 md:items-end">
                    <span className="text-[11px] font-medium tracking-wider uppercase text-muted-foreground">
                      Supporting document
                    </span>
                    <div className="flex flex-wrap gap-2 md:justify-end">
                      {testimonials[activeIdx].evidence.map((item) => (
                        <a
                          key={item.link + item.title}
                          href={item.link}
                          target="_blank"
                          rel="noreferrer"
                          className="group inline-flex items-center gap-2 rounded-full glass px-3 py-2 text-sm text-muted-foreground hover:bg-primary/10 hover:text-primary transition-all duration-300"
                        >
                          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/10 text-primary">
                            <FileText className="w-3.5 h-3.5" />
                          </span>
                          <span className="text-foreground group-hover:text-primary">
                            {item.title}
                          </span>
                          <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Testimonials Navigation */}
            <div className="flex items-center justify-center gap-4 mt-8">
              <button
                className="p-3 rounded-full glass hover:bg-primary/10 hover:text-primary transition-all"
                onClick={previous}
              >
                <ChevronLeft />
              </button>

              <div className="flex gap-2">
                {testimonials.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveIdx(idx)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      idx === activeIdx
                        ? "w-8 bg-primary"
                        : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={next}
                className="p-3 rounded-full glass hover:bg-primary/10 hover:text-primary transition-all"
              >
                <ChevronRight />
              </button>
            </div>
          </div>
        </div>

        {recognitions.length > 0 && (
          <div className="max-w-4xl mx-auto mt-10 space-y-4">
            {recognitions.map((item) => (
              <a
                key={item.link}
                href={item.link}
                target="_blank"
                rel="noreferrer"
                className="group glass rounded-3xl p-6 md:p-8 flex flex-col gap-5 md:flex-row md:items-center md:justify-between hover:bg-primary/5 transition-all duration-300 animate-fade-in animation-delay-300"
              >
                <div className="flex items-start gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <Award className="w-6 h-6" />
                  </span>
                  <div>
                    <span className="text-[11px] font-medium tracking-wider uppercase text-muted-foreground">
                      Recognition
                    </span>
                    <h3 className="text-xl font-semibold mt-1 group-hover:text-primary transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      {item.period} · {item.issuer}
                    </p>
                    <p className="text-sm text-muted-foreground mt-1">
                      {item.detail}
                    </p>
                  </div>
                </div>

                <span className="inline-flex items-center gap-2 self-start md:self-center rounded-full glass px-3 py-2 text-sm text-muted-foreground group-hover:bg-primary/10 group-hover:text-primary transition-all duration-300">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <FileText className="w-3.5 h-3.5" />
                  </span>
                  <span className="text-foreground group-hover:text-primary">
                    View certificate
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                </span>
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};