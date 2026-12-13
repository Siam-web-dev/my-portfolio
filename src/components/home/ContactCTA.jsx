import { ArrowRight, Mail } from "lucide-react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

export default function ContactCTA() {
  return (
    <section className="py-20 bg-gradient-to-b from-[#0B0D0F] to-[#121417] border-t border-white/[0.06] relative overflow-hidden">
      {/* Radial glow background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#F5C542]/10 blur-[100px] rounded-full pointer-events-none -z-10" />

      <Container className="text-center max-w-3xl relative z-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider text-[#F5F2E9] bg-[#F5F2E9]/10 border border-[#F5F2E9]/25 mb-6">
          <span>Let&apos;s Connect</span>
        </div>

        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#F5F2E9] mb-6">
          Ready to build something{" "}
          <span className="bg-gradient-to-r from-[#F5C542] to-[#F5F2E9] bg-clip-text text-transparent">
            meaningful together?
          </span>
        </h2>

        <p className="text-base sm:text-lg text-[#A5A5A5] leading-relaxed mb-10 max-w-xl mx-auto">
          Whether you have an upcoming project, an engineering role, or just want to chat
          about web architecture and modern React patterns, my inbox is open.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            href="/contact"
            variant="primary"
            size="lg"
            icon={Mail}
            iconPosition="left"
          >
            Get In Touch
          </Button>
          <Button
            href="/projects"
            variant="secondary"
            size="lg"
            icon={ArrowRight}
          >
            Browse My Work
          </Button>
        </div>
      </Container>
    </section>
  );
}
