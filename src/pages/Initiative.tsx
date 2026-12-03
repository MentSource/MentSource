import { ArrowRight, BookOpen, Code, Globe, GraduationCap, Heart, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { navigateTo } from "@/lib/utils";

const initiatives = [
  {
    icon: GraduationCap,
    title: "AI Labs in Universities",
    description:
      "We run AI Labs across universities, giving students hands-on training in AI, open-source projects, and collaboration with mentors and peers.",
    focus: "Universities",
    color: "primary",
  },
  {
    icon: BookOpen,
    title: "AI Labs in Secondary Schools",
    description:
      "We run AI Labs across secondary schools, introducing students to technology, AI, and open source early — regardless of background or experience level.",
    focus: "Secondary Schools",
    color: "secondary",
  },
  {
    icon: Code,
    title: "Hands-on AI Training",
    description:
      "Practical training inside the labs — building, experimenting, and learning by doing rather than just theory.",
    focus: "Training",
    color: "accent",
  },
  {
    icon: Globe,
    title: "Open-Source Education",
    description:
      "All lab learning is built on open source — open materials, open projects, and community-driven collaboration.",
    focus: "Open Source",
    color: "primary",
  },
  {
    icon: Users,
    title: "Mentorship in the Labs",
    description:
      "Mentors guide learners one-on-one in universities and secondary schools, supporting projects, questions, and growth.",
    focus: "Mentorship",
    color: "secondary",
  },
  {
    icon: Heart,
    title: "Collaboration Opportunities",
    description:
      "Students collaborate across schools and universities, contribute to real projects, and build a global network of innovators.",
    focus: "Collaboration",
    color: "accent",
  },
];

function SourceSpringLogo({ className = "h-14 w-14" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center justify-center overflow-hidden rounded-2xl bg-white p-1 shrink-0 ${className}`}
    >
      <img
        src="/sourcespring-ai.png"
        alt="SourceSpring AI logo"
        className="h-full w-full object-contain"
      />
    </span>
  );
}

const steps = [
  {
    number: "01",
    title: "Explore the Docs",
    description: "Read our documentation to understand the platform, learning paths, and how to get involved.",
  },
  {
    number: "02",
    title: "Pick an Initiative",
    description: "Choose the initiative that matches your interests, skills, and goals — self-paced and community-driven.",
  },
  {
    number: "03",
    title: "Start Building & Learning",
    description: "Follow the guides, work on real projects with mentor support, and learn by doing.",
  },
];

const Initiative = () => {
  return (
    <>
      {/* Hero — SourceSpring AI (brand teal + logo) */}
      <section
        className="section-padding py-20"
        style={{ background: "linear-gradient(135deg, #14B8A6 0%, #0EA5A0 55%, #0D9488 100%)" }}
      >
        <div className="container-main">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/20 border border-white/40 text-white text-sm font-medium mb-6">
              A Child Brand of MentSource
            </span>
            <div className="flex items-center justify-center gap-3 sm:gap-4 mb-4">
              <SourceSpringLogo className="h-12 w-12 sm:h-16 sm:w-16 shrink-0" />
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white text-left leading-tight">
                SourceSpring AI
              </h1>
            </div>
            <div className="h-1 w-40 sm:w-56 bg-[#FF8A3D] rounded-full mx-auto mb-6" aria-hidden />
            <p className="text-sm font-medium tracking-wide text-white mb-6">
              Technology, Education, Open Source, AI
            </p>
            <p className="text-lg text-white leading-relaxed mb-4">
              SourceSpring AI is a child brand of MentSource. It is an initiative that provides AI trainings, open-source education, collaboration opportunities, and mentorship, all accessible to everyone, regardless of background or experience level in tech.
            </p>
            <p className="text-white/90 italic leading-relaxed">
              &ldquo;SourceSpring AI transforms data into intelligent insights through continuous learning, connection, and innovation.&rdquo;
            </p>
  
          </div>
        </div>
      </section>

      {/* Initiatives */}
      <section className="section-padding">
        <div className="container-main">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
              What We Run
            </h2>
            <p className="text-muted-foreground">
              SourceSpring AI runs AI Labs across Universities and Secondary Schools — bringing training, open-source education, collaboration opportunities, and mentorship to every learner.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {initiatives.map((initiative) => (
              <div key={initiative.title} className="group p-6 rounded-2xl bg-card border border-border/50 card-hover">
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110 ${
                    initiative.color === "primary"
                      ? "bg-primary-light text-primary"
                      : initiative.color === "secondary"
                        ? "bg-secondary-light text-secondary"
                        : "bg-accent-light text-accent"
                  }`}
                >
                  <initiative.icon className="h-6 w-6" />
                </div>
                <h3 className="font-display text-lg font-semibold text-foreground mb-2">{initiative.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">{initiative.description}</p>
                <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-muted text-muted-foreground">
                  {initiative.focus}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How to join */}
      <section className="section-padding bg-gradient-soft">
        <div className="container-main">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
              How to Get Involved
            </h2>
            <p className="text-muted-foreground">
              Three simple steps to join an initiative and start making meaningful contributions.
            </p>
          </div>
          <div className="grid sm:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {steps.map((step) => (
              <div key={step.number} className="p-6 rounded-2xl bg-card border border-border/50 card-hover text-center">
                <span className="text-primary font-bold text-lg">{step.number}</span>
                <h3 className="font-display font-semibold text-foreground mt-2 mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.description}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Button size="lg" asChild>
              <div onClick={() => navigateTo("/documentation")} className="cursor-pointer">
                Explore our doc
                <ArrowRight className="h-4 w-4" />
              </div>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="section-padding relative overflow-hidden py-16"
        style={{ background: "linear-gradient(135deg, #14B8A6 0%, #0EA5A0 55%, #0D9488 100%)" }}
      >
        <div className="container-main text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <SourceSpringLogo className="h-10 w-10 shrink-0" />
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
              Ready to Join an Initiative?
            </h2>
          </div>
          <p className="text-white/90 mb-8 max-w-2xl mx-auto">
            Whether you want to learn, teach, or contribute — there&apos;s a place for you in the MentSource community.
          </p>
          <Button variant="hero-outline" size="lg" asChild>
            <div onClick={() => navigateTo("/contact")} className="cursor-pointer">
              Get in Touch
            </div>
          </Button>
        </div>
      </section>
    </>
  );
};

export default Initiative;
