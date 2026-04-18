import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Clock, User, CalendarDays } from "lucide-react";
import { blogPosts } from "@/data/mockData";
import { CTASection } from "@/components/SharedSections";

import blog1 from "@/assets/blog/blog-1.jpg";
import blog2 from "@/assets/blog/blog-2.jpg";
import blog3 from "@/assets/blog/blog-3.jpg";
import blog4 from "@/assets/blog/blog-4.jpg";
import blog5 from "@/assets/blog/blog-5.jpg";
import blog6 from "@/assets/blog/blog-6.jpg";

const blogImages = [blog1, blog2, blog3, blog4, blog5, blog6];

const blogContent: Record<number, string> = {
  1: `Most perioperative delays do not start in the OR—they accumulate upstream. When block templates, staffing, and equipment readiness live in different tools, leaders react instead of steering.\n\n## A single operational picture\n\n**1. First-case readiness**\nTrack pre-admission tasks, consent status, and anesthesia clearance in one lane so 7:30 starts are negotiated once—not in the hallway.\n\n**2. Live milestones**\nSurface in-room, close, and wheels-out without chasing updates. Teams align on what "green" means for the next patient.\n\n**3. Turnover with intent**\nPair realistic turnover targets with ownership for anesthesia, nursing, and environmental services so improvements stick.\n\n## Outcomes teams report with CoreSurgix\n\n- Fewer same-day cancellations tied to incomplete prep\n- Shorter hidden queue time between cases\n- Cleaner escalation when a room falls behind`,
  2: `Case length estimates anchor every schedule. When they drift, the whole day compresses—staffing flexes, add-ons wobble, and patients wait.\n\n## Why spreadsheets fail\n\n- **Stale averages**: Last quarter's mean hides today's acuity mix.\n- **Static templates**: Preference cards rarely reflect instrument changes or trainee staffing.\n- **No feedback loop**: Delays rarely update the next forecast automatically.\n\n## A practical forecasting stack\n\n**1. Blend history with context**\nWeight recent cases, surgeon mix, and complexity flags rather than a single magic number.\n\n**2. Confidence bands**\nShow best, expected, and late scenarios so coordinators can buffer without padding every slot.\n\n**3. Closed-loop learning**\nWhen wheels-out slips, capture the reason code once so the model—and the team—get sharper.\n\n## What changes on the floor\n\nSchedulers defend fewer firefights, surgeons see realistic windows, and patients hear consistent arrival times.`,
  3: `Zero trust is not a buzzword for surgical programs—it is how you keep access proportional when vendors, trainees, and rotating staff touch sensitive workflows.\n\n## Controls that clinicians actually use\n\n**1. Role-scoped access**\nGrant the minimum data and actions for the job at hand, with time-bound elevation when emergencies require it.\n\n**2. Continuous verification**\nRe-check device posture and session context for high-risk actions like bulk export or chart amendments.\n\n**3. Immutable audit trails**\nCapture who touched what, from which workstation, with tamper-evident logging suitable for internal review.\n\n## Implementation checklist\n\n1. Map critical workflows to roles and break-glass paths\n2. Require MFA for remote access and privileged actions\n3. Automate access reviews quarterly with owner attestation\n4. Pair logging with plain-language summaries for unit leaders`,
  4: `Sterility is a process, not a sticker. Regulators and patients expect evidence that instruments, implants, and consumables were handled correctly every time.\n\n## Where programs leak risk\n\n**1. Shadow carts**\nSubstitutions that never make it back to the preference card.\n\n**2. Slow recalls**\nLot numbers trapped in paper tickets when speed matters.\n\n**3. Silent stockouts**\nPar levels that look fine on a spreadsheet but not on the shelf.\n\n## Build an evidence-first chain\n\n1. Tie each set to a verified sterilization cycle with operator and load ID\n2. Scan implants to the patient record before incision time\n3. Alert on upcoming expirations with owner and disposition\n4. Reconcile exceptions the same day with a single accountable role`,
  5: `OR leadership does not require endless meetings. Short, structured touchpoints beat marathon slide decks when the goal is safe throughput.\n\n## A ten-minute cadence\n\n**Minutes 0–2: Safety lens**\nAnticipated complexity, equipment quirks, and staffing gaps for the block.\n\n**Minutes 3–6: Flow lens**\nWhich rooms are trending late and what single action clears the next patient.\n\n**Minutes 7–10: Support lens**\nWhat procurement, IT, or environmental services must hear before noon.\n\n## Metrics worth a glance\n\n- First-case on-time start rate\n- Add-on insertions without bumping elective safety\n- Same-day communication defects (wrong site, wrong consent, missing implant)\n\n## Culture note\n\nCelebrate fixes, not blame. When teams see leadership logging issues and closing loops, the huddle becomes a habit—not a performance.`,
  6: `Ambulatory surgical centers live in the margin between speed and accuracy. Revenue leaks when documentation, coding, and payer rules diverge late in the episode.\n\n## Common leakage points\n\n- **Auth drift**: Approvals expire or do not match the booked CPT set.\n- **Charge lag**: Operative notes arrive after the billing window tightens.\n- **Denial patterns**: Payers reject the same combination of codes month after month.\n\n## Tighter handoffs\n\n**1. Pre-day eligibility snapshot**\nSurface authorization status next to the schedule so front desk and clinical teams share one truth.\n\n**2. Same-day charge capture prompts**\nNudge surgeons and circulators while memory is fresh—not three nights later.\n\n**3. Denial analytics by root cause**\nRoute education to the service line that needs it, not a generic inbox.\n\n## Finance partnership\n\nWhen perioperative and revenue teams read the same dashboard, cash posting accelerates without compromising compliance.`,
};

export default function BlogPost() {
  const { id } = useParams<{ id: string }>();
  const postIndex = blogPosts.findIndex(p => p.id === Number(id));
  const post = blogPosts[postIndex];

  if (!post) {
    return (
      <section className="section-padding">
        <div className="container-main text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Blog post not found</h1>
          <Link to="/blog" className="text-primary hover:underline">← Back to Blog</Link>
        </div>
      </section>
    );
  }

  const content = blogContent[post.id] || post.excerpt;

  return (
    <>
      <section className="section-padding bg-gradient-to-br from-background via-primary/5 to-background">
        <div className="container-main">
          <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-primary hover:underline mb-6">
            <ArrowLeft className="w-4 h-4" /> Back to Blog
          </Link>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold">{post.category}</span>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold font-heading text-foreground mt-4 mb-6 leading-tight">{post.title}</h1>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5"><User className="w-4 h-4" /> {post.author}</span>
              <span className="flex items-center gap-1.5"><CalendarDays className="w-4 h-4" /> {post.date}</span>
              <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> {post.readTime}</span>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="pb-8">
        <div className="container-main">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="rounded-2xl overflow-hidden max-w-4xl mx-auto shadow-lg">
            <img src={blogImages[postIndex]} alt={post.title} className="w-full h-64 md:h-96 object-cover" loading="lazy" width={1200} height={600} />
          </motion.div>
        </div>
      </section>

      <section className="section-padding pt-4">
        <div className="container-main">
          <motion.article initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="max-w-3xl mx-auto prose prose-lg dark:prose-invert prose-headings:font-heading prose-headings:text-foreground prose-p:text-muted-foreground prose-strong:text-foreground prose-li:text-muted-foreground">
            {content.split('\n\n').map((paragraph, i) => {
              if (paragraph.startsWith('## ')) {
                return <h2 key={i} className="text-xl md:text-2xl font-bold font-heading text-foreground mt-8 mb-4">{paragraph.replace('## ', '')}</h2>;
              }
              if (paragraph.startsWith('**') && paragraph.includes('**:')) {
                return <p key={i} className="text-muted-foreground leading-relaxed mb-4" dangerouslySetInnerHTML={{ __html: paragraph.replace(/\*\*(.*?)\*\*/g, '<strong class="text-foreground">$1</strong>') }} />;
              }
              if (paragraph.startsWith('- ')) {
                return (
                  <ul key={i} className="list-disc pl-6 space-y-1 mb-4">
                    {paragraph.split('\n').map((item, j) => (
                      <li key={j} className="text-muted-foreground" dangerouslySetInnerHTML={{ __html: item.replace('- ', '').replace(/\*\*(.*?)\*\*/g, '<strong class="text-foreground">$1</strong>') }} />
                    ))}
                  </ul>
                );
              }
              if (/^\d+\./.test(paragraph)) {
                return (
                  <ol key={i} className="list-decimal pl-6 space-y-1 mb-4">
                    {paragraph.split('\n').map((item, j) => (
                      <li key={j} className="text-muted-foreground">{item.replace(/^\d+\.\s*/, '')}</li>
                    ))}
                  </ol>
                );
              }
              return <p key={i} className="text-muted-foreground leading-relaxed mb-4" dangerouslySetInnerHTML={{ __html: paragraph.replace(/\*\*(.*?)\*\*/g, '<strong class="text-foreground">$1</strong>') }} />;
            })}
          </motion.article>
        </div>
      </section>

      <CTASection />
    </>
  );
}
