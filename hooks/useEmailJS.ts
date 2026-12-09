"use client";

import { useState, useCallback } from "react";
import { sendEmail } from "@/lib/emailjs";
import type { ContactFormValues } from "@/lib/validations";

export type SendStatus = "idle" | "loading" | "success" | "error";

interface UseEmailJSReturn {
  send:   (data: ContactFormValues) => Promise<boolean>;
  status: SendStatus;
  reset:  () => void;
}

export function useEmailJS(): UseEmailJSReturn {
  const [status, setStatus] = useState<SendStatus>("idle");

  const send = useCallback(async (data: ContactFormValues): Promise<boolean> => {
    setStatus("loading");
    try {
      await sendEmail(data);
      setStatus("success");
      return true;
    } catch {
      setStatus("error");
      return false;
    }
  }, []);

  const reset = useCallback(() => setStatus("idle"), []);

  return { send, status, reset };
}
