import { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, CheckCircle, Shield, Clock, Phone } from "lucide-react";
import { TrustBadges } from "@/components/SharedSections";

const fadeInUp = { initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.6 } };

export default function Book() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section className="section-padding">
      <div className="container-main">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <motion.div {...fadeInUp}>
            <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">Book a consultation</p>
            <h1 className="text-4xl md:text-5xl font-bold font-heading text-foreground mb-6">
              See CoreSurgix on your data model
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Walk through a live workspace tailored to your OR count, payer mix, and staffing pattern. No generic slides—just the workflows your leaders run every morning.
            </p>
            <div className="space-y-4 mb-8">
              {[
                { icon: Clock, text: "45-minute tailored session with a solutions architect" },
                { icon: Calendar, text: "Sandbox view of scheduling, staffing, and sterile readiness together" },
                { icon: Shield, text: "BAAs and security packet available before day one" },
                { icon: Phone, text: "Direct line to perioperative specialists—not a call center script" },
              ].map((item) => (
                <div key={item.text} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary/15 to-cyan-500/10 flex items-center justify-center shrink-0 border border-primary/10">
                    <item.icon className="w-5 h-5 text-primary" />
                  </div>
                  <p className="text-sm text-foreground">{item.text}</p>
                </div>
              ))}
            </div>
            <TrustBadges />
          </motion.div>

          <motion.div {...fadeInUp} className="card-surface p-8">
            {submitted ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8 text-success" />
                </div>
                <h3 className="text-xl font-semibold font-heading text-foreground mb-2">You are on the calendar</h3>
                <p className="text-muted-foreground">We will confirm your session within one business day with a secure meeting link.</p>
              </div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="space-y-4">
                <h3 className="text-xl font-semibold font-heading text-foreground mb-2">Request your session</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1">First name</label>
                    <input required className="w-full px-4 py-2.5 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1">Last name</label>
                    <input required className="w-full px-4 py-2.5 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Work email</label>
                  <input type="email" required className="w-full px-4 py-2.5 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Organization</label>
                  <input required className="w-full px-4 py-2.5 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Operating rooms</label>
                  <select className="w-full px-4 py-2.5 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary">
                    <option>1-5</option><option>6-10</option><option>11-20</option><option>20+</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Message (optional)</label>
                  <textarea rows={3} className="w-full px-4 py-2.5 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary resize-none" />
                </div>
                <button type="submit" className="w-full py-3 rounded-lg text-primary-foreground font-semibold hover:opacity-95 transition-opacity bg-gradient-to-r from-primary via-violet-600 to-cyan-500">
                  Schedule session
                </button>
                <p className="text-xs text-muted-foreground text-center">By submitting, you agree to our Privacy Policy. HIPAA-aware intake.</p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
