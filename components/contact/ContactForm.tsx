"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import {
  FiSend,
  FiLoader,
  FiCheckCircle,
  FiAlertCircle,
  FiRefreshCw,
  FiUser,
  FiMail,
  FiMessageSquare,
  FiBookmark,
} from "react-icons/fi";
import { contactSchema, type ContactFormValues } from "@/lib/validations";
import { useEmailJS } from "@/hooks/useEmailJS";
import { cn } from "@/lib/utils";

// ── Variants ──────────────────────────────────────────────────────────────────
const formVariant: Variants = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.3, ease: "easeOut" } },
  exit:    { opacity: 0, scale: 0.97, transition: { duration: 0.25, ease: "easeIn" } },
};

const successVariant: Variants = {
  hidden:  { opacity: 0, scale: 0.92, y: 24 },
  visible: {
    opacity: 1, scale: 1, y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
  exit:    { opacity: 0, transition: { duration: 0.2 } },
};

const checkVariant: Variants = {
  hidden:  { scale: 0, opacity: 0 },
  visible: {
    scale: 1, opacity: 1,
    transition: { type: "spring", stiffness: 260, damping: 20, delay: 0.15 },
  },
};

const fieldContainer: Variants = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
};

const fieldItem: Variants = {
  hidden:  { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

// ── Field wrapper ─────────────────────────────────────────────────────────────
interface FieldProps {
  label:       string;
  htmlFor:     string;
  icon:        React.ElementType;
  error?:      string;
  children:    React.ReactNode;
}

function Field({ label, htmlFor, icon: Icon, error, children }: FieldProps) {
  return (
    <motion.div variants={fieldItem} className="flex flex-col gap-1.5">
      <label
        htmlFor={htmlFor}
        className="flex items-center gap-1.5 text-sm font-medium text-neutral-700 dark:text-neutral-300"
      >
        <Icon size={13} className="text-neutral-400" aria-hidden="true" />
        {label}
      </label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            role="alert"
            className="flex items-center gap-1 text-xs text-red-500"
          >
            <FiAlertCircle size={11} aria-hidden="true" />
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ── Shared input class builder ────────────────────────────────────────────────
function inputCls(hasError: boolean) {
  return cn(
    "w-full rounded-xl border bg-white px-4 py-3 text-sm outline-none",
    "text-neutral-900 placeholder:text-neutral-400",
    "transition-all duration-200",
    "focus:ring-2 focus:ring-offset-0",
    "dark:bg-neutral-900/60 dark:text-neutral-100",
    hasError
      ? "border-red-400 focus:border-red-400 focus:ring-red-400/20"
      : "border-neutral-200 focus:border-brand-400 focus:ring-brand-400/20 dark:border-neutral-700 dark:focus:border-brand-500"
  );
}

// ── Success state ─────────────────────────────────────────────────────────────
function SuccessState({ onReset }: { onReset: () => void }) {
  return (
    <motion.div
      variants={successVariant}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="flex flex-col items-center gap-6 py-12 text-center"
    >
      {/* Animated check circle */}
      <motion.div
        variants={checkVariant}
        className={cn(
          "flex h-20 w-20 items-center justify-center rounded-full",
          "bg-emerald-100 dark:bg-emerald-950/60",
          "ring-8 ring-emerald-50 dark:ring-emerald-950/20"
        )}
      >
        <FiCheckCircle size={36} className="text-emerald-500" aria-hidden="true" />
      </motion.div>

      <div className="flex flex-col gap-2">
        <motion.h3
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3, ease: "easeOut" }}
          className="font-display text-xl font-bold text-neutral-900 dark:text-neutral-100"
        >
          Message sent!
        </motion.h3>
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.4, ease: "easeOut" }}
          className="text-sm text-neutral-500 dark:text-neutral-400"
        >
          Thanks for reaching out. I&apos;ll get back to you within 24 hours.
        </motion.p>
      </div>

      <motion.button
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.5, ease: "easeOut" }}
        onClick={onReset}
        className={cn(
          "flex items-center gap-2 rounded-xl border border-neutral-200 px-5 py-2.5",
          "text-sm font-semibold text-neutral-600 transition-all",
          "hover:border-brand-300 hover:text-brand-600",
          "dark:border-neutral-700 dark:text-neutral-400"
        )}
      >
        <FiRefreshCw size={14} aria-hidden="true" />
        Send another message
      </motion.button>
    </motion.div>
  );
}

// ── Main form ─────────────────────────────────────────────────────────────────
export function ContactForm() {
  const { send, status, reset } = useEmailJS();
  const isLoading = status === "loading";

  const {
    register,
    handleSubmit,
    reset: resetForm,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  async function onSubmit(data: ContactFormValues) {
    const ok = await send(data);
    if (ok) resetForm();
  }

  function handleReset() {
    reset();
    resetForm();
  }

  return (
    <div
      className={cn(
        "rounded-2xl border border-neutral-200 bg-white",
        "shadow-sm dark:border-neutral-800 dark:bg-neutral-900/60",
        "overflow-hidden"
      )}
    >
      {/* Card header strip */}
      <div className="border-b border-neutral-100 bg-neutral-50/80 px-6 py-4 dark:border-neutral-800 dark:bg-neutral-900/80">
        <p className="text-sm font-semibold text-neutral-700 dark:text-neutral-300">
          Send a message
        </p>
        <p className="mt-0.5 text-xs text-neutral-400">
          All fields are required
        </p>
      </div>

      <div className="p-6">
        <AnimatePresence mode="wait">
          {status === "success" ? (
            <SuccessState key="success" onReset={handleReset} />
          ) : (
            <motion.form
              key="form"
              variants={formVariant}
              initial="hidden"
              animate="visible"
              exit="exit"
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              aria-label="Contact form"
            >
              <motion.div
                variants={fieldContainer}
                initial="hidden"
                animate="visible"
                className="flex flex-col gap-5"
              >
                {/* Name + Email — side by side on md+ */}
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field
                    label="Full Name"
                    htmlFor="name"
                    icon={FiUser}
                    error={errors.name?.message}
                  >
                    <input
                      id="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Mohamed Nihaal"
                      disabled={isLoading}
                      className={inputCls(!!errors.name)}
                      {...register("name")}
                    />
                  </Field>

                  <Field
                    label="Email Address"
                    htmlFor="email"
                    icon={FiMail}
                    error={errors.email?.message}
                  >
                    <input
                      id="email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      disabled={isLoading}
                      className={inputCls(!!errors.email)}
                      {...register("email")}
                    />
                  </Field>
                </div>

                {/* Subject */}
                <Field
                  label="Subject"
                  htmlFor="subject"
                  icon={FiBookmark}
                  error={errors.subject?.message}
                >
                  <input
                    id="subject"
                    type="text"
                    placeholder="Job opportunity / Project collaboration / Just saying hi"
                    disabled={isLoading}
                    className={inputCls(!!errors.subject)}
                    {...register("subject")}
                  />
                </Field>

                {/* Message */}
                <Field
                  label="Message"
                  htmlFor="message"
                  icon={FiMessageSquare}
                  error={errors.message?.message}
                >
                  <textarea
                    id="message"
                    rows={5}
                    placeholder="Tell me about the role, project, or anything you'd like to discuss..."
                    disabled={isLoading}
                    className={cn(inputCls(!!errors.message), "resize-none")}
                    {...register("message")}
                  />
                </Field>

                {/* Error banner */}
                <AnimatePresence>
                  {status === "error" && (
                    <motion.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className={cn(
                        "flex items-center gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3",
                        "dark:border-red-900/40 dark:bg-red-950/30"
                      )}
                      role="alert"
                    >
                      <FiAlertCircle size={16} className="shrink-0 text-red-500" aria-hidden="true" />
                      <p className="text-sm text-red-600 dark:text-red-400">
                        Something went wrong. Please try again or email me directly at{" "}
                        <a
                          href="mailto:mohamednihaal25@gmail.com"
                          className="font-semibold underline"
                        >
                          mohamednihaal25@gmail.com
                        </a>
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Submit button */}
                <motion.button
                  variants={fieldItem}
                  type="submit"
                  disabled={isLoading}
                  className={cn(
                  "relative flex w-full items-center justify-center gap-3 overflow-hidden",
                  "rounded-xl px-6 py-4 min-h-[56px] text-base font-bold tracking-wide text-white",
                  "bg-brand-500 transition-all duration-200",
                  "hover:-translate-y-0.5 hover:bg-brand-600 hover:shadow-xl hover:shadow-brand-500/25",
                  "active:translate-y-0 active:scale-[0.99]",
                  "disabled:cursor-not-allowed disabled:opacity-70",
                  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500"
                )}
                >
                  {/* Shimmer on hover */}
                  <span className="absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/10 to-transparent transition-transform duration-700 hover:translate-x-full" aria-hidden="true" />

                  <AnimatePresence mode="wait" initial={false}>
                    {isLoading ? (
                      <motion.span
                        key="loading"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.15 }}
                        className="flex items-center gap-2"
                      >
                        <motion.span
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          className="inline-block"
                        >
                          <FiSend size={18} aria-hidden="true" />
                        </motion.span>
                        Sending your message…
                      </motion.span>
                    ) : (
                      <motion.span
                        key="idle"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.15 }}
                        className="flex items-center gap-2"
                      >
                        <FiSend size={18} aria-hidden="true" />
                        Send Message
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.button>
              </motion.div>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
