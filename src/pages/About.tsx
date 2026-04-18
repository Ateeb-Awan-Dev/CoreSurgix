import { motion } from "framer-motion";
import { Target, Heart, Award, Users, Globe, ShieldCheck } from "lucide-react";
import { StatsSection, TestimonialsSection, CTASection } from "@/components/SharedSections";

const fadeInUp = { initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.6 } };

export default function About() {
  return (
    <>
      <section className="section-padding bg-gradient-to-br from-background via-primary/[0.07] to-cyan-500/[0.06]">
        <div className="container-main">
          <motion.div {...fadeInUp} className="max-w-3xl">
            <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">About CoreSurgix</p>
            <h1 className="text-4xl md:text-5xl font-bold font-heading text-foreground mb-6">
              Built where surgical volume meets operational discipline
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              CoreSurgix was founded by perioperative operators, clinical informaticists, and enterprise engineers who tired of heroic recoveries after fragmented tools failed the day. Our mission is simple: give every surgical program a calm, accountable command layer.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-main">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div {...fadeInUp}>
              <h2 className="text-3xl font-bold font-heading text-foreground mb-6">Our mission</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Help hospitals and ASCs orchestrate safe throughput—first case through discharge documentation—without burning out coordinators or hiding risk in spreadsheets.
              </p>
              <div className="space-y-4">
                {[
                  { icon: Target, text: "Operational truth first: schedules, staffing, and sterile assets in one timeline" },
                  { icon: Heart, text: "Patient-centered defaults: consent, readiness, and recovery checkpoints baked in" },
                  { icon: Award, text: "Governance that scales: audit trails, break-glass, and policy packs for modern compliance" },
                ].map((item) => (
                  <div key={item.text} className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <item.icon className="w-5 h-5 text-primary" />
                    </div>
                    <p className="text-sm text-foreground mt-2">{item.text}</p>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div {...fadeInUp} className="grid grid-cols-2 gap-4">
              {[
                { value: "2019", label: "Founded" },
                { value: "180+", label: "Programs live" },
                { value: "32", label: "Countries" },
                { value: "420+", label: "Core team" },
              ].map((stat) => (
                <div key={stat.label} className="stat-card text-center">
                  <p className="text-2xl font-bold font-heading text-primary">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-muted/30">
        <div className="container-main">
          <motion.div {...fadeInUp} className="text-center mb-12">
            <h2 className="text-3xl font-bold font-heading text-foreground">What we protect</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: ShieldCheck, title: "Security without theater", desc: "Least-privilege access, continuous verification patterns, and logging that tells a coherent story to auditors." },
              { icon: Globe, title: "Resilience by design", desc: "Regional hosting options, disciplined release trains, and observability that catches issues before nurses do." },
              { icon: Users, title: "Clinician-shaped UX", desc: "Co-designed with charge nurses, anesthesiologists, and surgeons so the product fits gloves-on workflows." },
            ].map((item, i) => (
              <motion.div key={item.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="card-surface p-8 text-center">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-lg font-semibold font-heading text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <StatsSection />
      <TestimonialsSection />
      <CTASection />
    </>
  );
}
