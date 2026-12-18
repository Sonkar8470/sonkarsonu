import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import {
  Check,
  Copy,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import {
  getEmailAddress,
  getTelHref,
  getWhatsAppHref,
  personalInfo,
} from "@/lib/data";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { SectionHeading } from "./SectionHeading";

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name (at least 2 characters)."),
  email: z.string().trim().email("Please enter a valid email address."),
  subject: z.string().trim().min(3, "Please add a short subject."),
  message: z
    .string()
    .trim()
    .min(10, "Message should be at least 10 characters long."),
  botcheck: z.string().optional(),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export function Contact() {
  const [copied, setCopied] = useState(false);
  const emailAddress = getEmailAddress();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
      botcheck: "",
    },
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(emailAddress);
      setCopied(true);
      toast.success("Email copied to clipboard");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Could not copy email");
    }
  };

  const onSubmit = async (values: ContactFormValues) => {
    if (values.botcheck && values.botcheck.trim().length > 0) {
      reset();
      toast.success("Message received. Thank you!");
      return;
    }

    if (personalInfo.web3formsAccessKey === "YOUR_WEB3FORMS_ACCESS_KEY") {
      const mailtoSubject = encodeURIComponent(`[Portfolio] ${values.subject}`);
      const mailtoBody = encodeURIComponent(
        `Name: ${values.name}\nEmail: ${values.email}\n\n${values.message}`
      );
      window.location.href = `mailto:${emailAddress}?subject=${mailtoSubject}&body=${mailtoBody}`;
      toast.info(
        "Form endpoint placeholder active — opening your email client instead."
      );
      reset();
      return;
    }

    try {
      const res = await fetch(personalInfo.formEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: personalInfo.web3formsAccessKey,
          name: values.name,
          email: values.email,
          subject: `[Portfolio] ${values.subject}`,
          message: values.message,
          botcheck: "",
        }),
      });

      const data = (await res.json()) as { success?: boolean; message?: string };
      if (!res.ok || !data.success) {
        throw new Error(data.message || "Failed to send message.");
      }

      toast.success("Message sent! I'll get back to you soon.");
      reset();
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : "Could not send message.";
      toast.error(`${msg} You can also email or message on WhatsApp directly.`);
    }
  };

  return (
    <section
      id="contact"
      className="ds-section border-t border-[var(--border)]"
    >
      <div className="ds-container">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something together"
          description="Open to full-stack engineering roles, product architecture, and scalable web builds."
        />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-5"
        >
          {/* Direct Contact Cards */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {/* One-Click Copy Email */}
            <SpotlightCard className="p-5">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] border border-[var(--border)] bg-[var(--surface-2)] text-[var(--text-secondary)]">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-xs text-[var(--text-muted)]">
                      Email
                    </p>
                    <p className="text-sm font-medium text-[var(--text-primary)] truncate">
                      <span>{personalInfo.emailUser}</span>
                      <span aria-hidden="true">&#64;</span>
                      <span>{personalInfo.emailDomain}</span>
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-transparent px-3 py-1.5 font-mono text-xs text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors duration-200 shrink-0"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[var(--success)]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>
            </SpotlightCard>

            {/* Click-to-call + WhatsApp */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4">
              <SpotlightCard className="p-5">
                <a
                  href={getTelHref()}
                  aria-label="Call Sonu Sonkar"
                  className="flex items-center gap-3 group"
                >
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] border border-[var(--border)] bg-[var(--surface-2)] text-[var(--text-secondary)]">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-xs text-[var(--text-muted)]">
                      Call
                    </p>
                    <p className="text-xs sm:text-sm font-medium text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors truncate">
                      {personalInfo.phoneDisplay}
                    </p>
                  </div>
                </a>
              </SpotlightCard>

              <SpotlightCard className="p-5">
                <a
                  href={getWhatsAppHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Message Sonu Sonkar on WhatsApp"
                  className="flex items-center gap-3 group"
                >
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] border border-[var(--border)] bg-[var(--surface-2)] text-[var(--text-secondary)]">
                    <MessageCircle className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-xs text-[var(--text-muted)]">
                      WhatsApp
                    </p>
                    <p className="text-xs sm:text-sm font-medium text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors truncate">
                      Chat on wa.me
                    </p>
                  </div>
                </a>
              </SpotlightCard>
            </div>

            {/* Location */}
            <SpotlightCard className="p-5">
              <div className="flex items-center gap-3.5">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] border border-[var(--border)] bg-[var(--surface-2)] text-[var(--text-secondary)]">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-mono text-xs text-[var(--text-muted)]">
                    Location
                  </p>
                  <p className="text-sm font-medium text-[var(--text-primary)]">
                    {personalInfo.shortLocation}
                  </p>
                </div>
              </div>
            </SpotlightCard>

            {/* LinkedIn */}
            <SpotlightCard className="p-5">
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Sonu Sonkar on LinkedIn"
                className="flex items-center gap-3.5 group"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] border border-[var(--border)] bg-[var(--surface-2)] text-[var(--text-secondary)]">
                  <Linkedin className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-mono text-xs text-[var(--text-muted)]">
                    LinkedIn
                  </p>
                  <p className="text-sm font-medium text-[var(--accent)] group-hover:underline">
                    {personalInfo.linkedinDisplay}
                  </p>
                </div>
              </a>
            </SpotlightCard>
          </div>

          {/* Validated Contact Form */}
          <SpotlightCard className="lg:col-span-7 p-6 sm:p-8">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
              {/* Honeypot field */}
              <input
                type="text"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
                {...register("botcheck")}
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-xs text-[var(--text-secondary)] mb-1.5"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    placeholder="Your name"
                    {...register("name")}
                    aria-invalid={Boolean(errors.name)}
                    className="ds-input"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-[var(--error)]">
                      {errors.name.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-xs text-[var(--text-secondary)] mb-1.5"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    placeholder="you@company.com"
                    {...register("email")}
                    aria-invalid={Boolean(errors.email)}
                    className="ds-input"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-[var(--error)]">
                      {errors.email.message}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block font-mono text-xs text-[var(--text-secondary)] mb-1.5"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  placeholder="Full-Stack Role / Project Inquiry"
                  {...register("subject")}
                  aria-invalid={Boolean(errors.subject)}
                  className="ds-input"
                />
                {errors.subject && (
                  <p className="mt-1.5 text-xs text-[var(--error)]">
                    {errors.subject.message}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-xs text-[var(--text-secondary)] mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  placeholder="Tell me about the team, role, or system you're building..."
                  {...register("message")}
                  aria-invalid={Boolean(errors.message)}
                  className="ds-input resize-none"
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-[var(--error)]">
                    {errors.message.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="ds-btn-primary w-full sm:w-auto disabled:opacity-60"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  );
}
