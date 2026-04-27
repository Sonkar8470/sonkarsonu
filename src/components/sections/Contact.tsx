import { motion } from "framer-motion";
import { useState } from "react";
import { Mail, Phone, Github, Linkedin, Copy, Check, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { personalInfo } from "@/lib/data";
import { SectionHeading } from "./SectionHeading";

export const Contact = () => {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    toast.success("Email copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = data.get("name");
    const email = data.get("email");
    const message = data.get("message");
    const body = `Hi Sonu,%0D%0A%0D%0A${message}%0D%0A%0D%0A— ${name} (${email})`;
    window.location.href = `mailto:${personalInfo.email}?subject=Portfolio Inquiry from ${name}&body=${body}`;
    toast.success("Opening your email client...");
  };

  return (
    <section id="contact" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-glow opacity-50" />
      <div className="container max-w-6xl relative z-10">
        <SectionHeading
          eyebrow="06 / Contact"
          title="Let's Build Together"
          description="Open to full-time roles, freelance work, or collaborations. Let's talk."
        />

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            <button
              onClick={copyEmail}
              className="w-full glass-card p-5 flex items-center gap-4 hover:border-primary/40 transition-all text-left group"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center shadow-glow shrink-0">
                <Mail className="w-5 h-5 text-primary-foreground" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-muted-foreground">Email</p>
                <p className="text-sm font-medium truncate">{personalInfo.email}</p>
              </div>
              {copied ? (
                <Check className="w-5 h-5 text-emerald-400" />
              ) : (
                <Copy className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
              )}
            </button>

            <a
              href={`tel:${personalInfo.phone}`}
              className="w-full glass-card p-5 flex items-center gap-4 hover:border-primary/40 transition-all group"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center shadow-glow shrink-0">
                <Phone className="w-5 h-5 text-primary-foreground" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs text-muted-foreground">Phone</p>
                <p className="text-sm font-medium truncate">{personalInfo.phone}</p>
              </div>
            </a>

            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full glass-card p-5 flex items-center gap-4 hover:border-primary/40 transition-all"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center shadow-glow shrink-0">
                <Linkedin className="w-5 h-5 text-primary-foreground" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs text-muted-foreground">LinkedIn</p>
                <p className="text-sm font-medium truncate">linkedin.com/in/sonkarsonu</p>
              </div>
            </a>

            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full glass-card p-5 flex items-center gap-4 hover:border-primary/40 transition-all"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center shadow-glow shrink-0">
                <Github className="w-5 h-5 text-primary-foreground" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs text-muted-foreground">GitHub</p>
                <p className="text-sm font-medium truncate">github.com/Sonkar8470</p>
              </div>
            </a>
          </motion.div>

          <motion.form
            onSubmit={onSubmit}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-card p-6 md:p-8 space-y-4"
          >
            <div>
              <label htmlFor="name" className="text-sm font-medium mb-2 block">Name</label>
              <Input id="name" name="name" required placeholder="Your name" className="bg-background/40 border-white/10 focus:border-primary" />
            </div>
            <div>
              <label htmlFor="email" className="text-sm font-medium mb-2 block">Email</label>
              <Input id="email" name="email" type="email" required placeholder="you@example.com" className="bg-background/40 border-white/10 focus:border-primary" />
            </div>
            <div>
              <label htmlFor="message" className="text-sm font-medium mb-2 block">Message</label>
              <Textarea id="message" name="message" required rows={5} placeholder="Tell me about your project or opportunity..." className="bg-background/40 border-white/10 focus:border-primary resize-none" />
            </div>
            <Button type="submit" variant="hero" size="lg" className="w-full">
              <Send className="w-4 h-4" />
              Send Message
            </Button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};
