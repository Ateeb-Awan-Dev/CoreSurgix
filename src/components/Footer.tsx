import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";

export default function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="container-main py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <div className="mb-4">
              <BrandLogo to="/" variant="onDark" />
            </div>
            <p className="text-sm text-background/60 leading-relaxed mb-6">
              CoreSurgix brings perioperative teams a calm, audit-ready command layer—from first booking to final claim handoff.
            </p>
            <div className="flex items-center gap-2 flex-wrap">
              {["HIPAA", "ISO 27001", "SOC 2"].map((badge) => (
                <span key={badge} className="px-2.5 py-1 rounded text-xs font-medium bg-white/10 text-cyan-200">{badge}</span>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-heading font-semibold mb-4">Platform</h4>
            <ul className="space-y-2.5">
              {["OR command", "Scheduling", "Analytics", "Billing", "Inventory", "Teams"].map((item) => (
                <li key={item}><Link to="/services" className="text-sm text-background/60 hover:text-cyan-300 transition-colors">{item}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold mb-4">Company</h4>
            <ul className="space-y-2.5">
              {[{ l: "About Us", p: "/about" }, { l: "Our Doctors", p: "/doctors" }, { l: "Blog", p: "/blog" }, { l: "Contact", p: "/contact" }, { l: "Book Demo", p: "/book" }].map((item) => (
                <li key={item.l}><Link to={item.p} className="text-sm text-background/60 hover:text-cyan-300 transition-colors">{item.l}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-background/60"><MapPin className="w-4 h-4 mt-0.5 text-cyan-400 shrink-0" />1200 Meridian Plaza, Suite 480, Chicago, IL 60601</li>
              <li className="flex items-center gap-3 text-sm text-background/60"><Phone className="w-4 h-4 text-cyan-400 shrink-0" />(312) 555-0148</li>
              <li className="flex items-center gap-3 text-sm text-background/60"><Mail className="w-4 h-4 text-cyan-400 shrink-0" />hello@coresurgix.com</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-background/40">© 2026 CoreSurgix. All rights reserved.</p>
          <div className="flex items-center gap-6">
            {["Privacy Policy", "Terms of Service", "HIPAA Notice"].map((item) => (
              <a key={item} href="#" className="text-sm text-background/40 hover:text-cyan-300 transition-colors">{item}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
