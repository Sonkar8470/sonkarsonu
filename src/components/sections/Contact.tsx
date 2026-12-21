import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { ArrowUpRight, Check, Copy, Download, Loader2 } from "lucide-react";
import { getEmailAddress, getWhatsAppHref, personalInfo } from "@/lib/data";
import { Reveal } from "@/components/Reveal";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name."),
  email: z.string().trim().email("Please enter a valid email address."),
  subject: z.string().trim().min(3, "Please add a short subject."),
  message: z.string().trim().min(10, "Tell me a little more (10+ characters)."),
  botcheck: z.string().optional(),
});

type ContactFormValues = z.infer<typeof contactSchema>;

const fieldClass =
  "w-full rounded-xl border border-[var(--border-hover)] bg-transparent px-4 py-3.5 text-[16px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--accent)] focus:outline-none";

export function Contact() {
  const [copied, setCopied] = useState(false);
  const email = getEmailAddress();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", subject: "", message: "", botcheck: "" },
  });

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      toast.success("Email copied");
      setTimeout(() => setCopied(false), 1800);
    } catch {
      toast.error("Could not copy. Please select the address instead.");
    }
  };

  const onSubmit = async (values: ContactFormValues) => {
    if (values.botcheck?.trim()) {
      reset();
      return;
    }
    try {
      const res = await fetch(personalInfo.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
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
      if (!res.ok || !data.success) throw new Error(data.message || "Failed to send message.");
      toast.success("Message sent. I'll get back to you soon.");
      reset();
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Could not send message.";
      toast.error(`${msg} You can also email me directly.`);
    }
  };

  const socials = [
    { label: "LinkedIn", href: personalInfo.linkedin },
    { label: "GitHub", href: personalInfo.github },
    { label: "WhatsApp", href: getWhatsAppHref() },
  ];

  return (
    <section id="contact" className="wrap pb-12 pt-28 sm:pt-32">
      <Reveal>
        <p className="eyebrow mb-6">Got a project in mind?</p>
        <h2 className="display text-[clamp(52px,9vw,140px)] font-extrabold leading-[0.92] tracking-[-0.045em]">
          Let's build
          <br />
          something <span className="text-[var(--accent)]">real.</span>
        </h2>
      </Reveal>

      <div className="mt-14 grid gap-14 lg:grid-cols-[1fr_minmax(0,520px)]">
        <Reveal>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={`mailto:${email}`}
              className="u-link display break-all text-[clamp(24px,3vw,40px)] font-bold tracking-[-0.02em] hover:text-[var(--accent)]"
            >
              {email}
            </a>
            <button type="button" onClick={copyEmail} className="pill" aria-live="polite">
              {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
              {copied ? "Copied" : "Copy email"}
            </button>
          </div>

          <ul className="mt-10 flex flex-wrap gap-3">
            {socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="pill">
                  {s.label} <ArrowUpRight size={16} aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            ))}
            <li>
              <a href={personalInfo.resumeUrl} download className="pill-solid">
                Download résumé <Download size={16} aria-hidden="true" />
              </a>
            </li>
          </ul>

          <p className="mt-10 max-w-[420px] text-[16px] leading-relaxed text-[var(--text-secondary)]">
            Open to full stack, frontend and backend roles, and to freelance projects.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="rounded-[20px] border border-[var(--border)] bg-[var(--surface-1)] p-6 sm:p-8"
          >
            <input type="text" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" {...register("botcheck")} />
            <div className="grid gap-5 sm:grid-cols-2">
              {(
                [
                  { name: "name", label: "Name", type: "text", auto: "name" },
                  { name: "email", label: "Email", type: "email", auto: "email" },
                ] as const
              ).map((f) => (
                <div key={f.name}>
                  <label htmlFor={`c-${f.name}`} className="eyebrow mb-2 block">
                    {f.label}
                  </label>
                  <input
                    id={`c-${f.name}`}
                    type={f.type}
                    autoComplete={f.auto}
                    aria-invalid={!!errors[f.name]}
                    aria-describedby={errors[f.name] ? `e-${f.name}` : undefined}
                    className={fieldClass}
                    {...register(f.name)}
                  />
                  {errors[f.name] && (
                    <p id={`e-${f.name}`} className="mt-1.5 text-sm text-[#ff8f6b]">
                      {errors[f.name]?.message}
                    </p>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-5">
              <label htmlFor="c-subject" className="eyebrow mb-2 block">
                Subject
              </label>
              <input
                id="c-subject"
                type="text"
                aria-invalid={!!errors.subject}
                aria-describedby={errors.subject ? "e-subject" : undefined}
                className={fieldClass}
                {...register("subject")}
              />
              {errors.subject && (
                <p id="e-subject" className="mt-1.5 text-sm text-[#ff8f6b]">
                  {errors.subject.message}
                </p>
              )}
            </div>

            <div className="mt-5">
              <label htmlFor="c-message" className="eyebrow mb-2 block">
                What are you building?
              </label>
              <textarea
                id="c-message"
                rows={5}
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? "e-message" : undefined}
                className={`${fieldClass} resize-y`}
                {...register("message")}
              />
              {errors.message && (
                <p id="e-message" className="mt-1.5 text-sm text-[#ff8f6b]">
                  {errors.message.message}
                </p>
              )}
            </div>

            <button type="submit" disabled={isSubmitting} className="pill-accent mt-6 w-full disabled:opacity-60">
              {isSubmitting ? <Loader2 size={16} className="animate-spin" aria-hidden="true" /> : null}
              {isSubmitting ? "Sending…" : "Send message"}
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
