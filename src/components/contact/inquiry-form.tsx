"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Check, LoaderCircle } from "lucide-react";
import Link from "next/link";
import { startTransition, useActionState, useEffect, useRef, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import { submitInquiry } from "@/app/[lang]/contact/actions";
import { Button, buttonVariants } from "@/components/ui/button";
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Textarea } from "@/components/ui/textarea";
import type { Content } from "@/content/types";
import { inquiryBudgets, inquiryCategories, type InquiryCategory } from "@/data/inquiry";
import {
  inquirySchema,
  type Inquiry,
  type InquiryErrorCode,
  type InquiryField,
  type InquiryInput,
  type InquiryState,
} from "@/lib/inquiry-schema";

interface InquiryFormProps {
  text: Content["contact"]["form"];
  success: Content["contact"]["success"];
  countries: { code: string; name: string }[];
  links: { privacy: string; projects: string };
}

const empty = { name: "", company: "", email: "", country: "", category: "", budget: "", message: "" };

export function InquiryForm({ text, success, countries, links }: InquiryFormProps) {
  const [state, submit, pending] = useActionState<InquiryState, FormData>(submitInquiry, { status: "idle" });
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, submitCount, isValid },
  } = useForm<InquiryInput, unknown, Inquiry>({
    resolver: zodResolver(inquirySchema),
    defaultValues: empty as unknown as InquiryInput,
    mode: "onTouched",
  });

  // Links such as /contact?topic=partnership preselect the subject.
  useEffect(() => {
    const topic = new URLSearchParams(window.location.search).get("topic");
    if (inquiryCategories.some((category) => category === topic)) {
      setValue("category", topic as InquiryCategory);
    }
  }, [setValue]);

  // Bring the outcome to the attention of keyboard and screen reader users.
  useEffect(() => {
    if (state.status === "sent") reset(empty as unknown as InquiryInput);
    if (state.status === "sent" || state.status === "failed") statusRef.current?.focus();
  }, [state, reset]);

  const errorFor = (field: InquiryField): string | undefined => {
    const code =
      (errors[field]?.message as InquiryErrorCode | undefined) ??
      (state.status === "invalid" ? state.errors[field] : undefined);
    return code && text.errors[code];
  };

  const control = (field: InquiryField) => {
    const error = errorFor(field);
    return {
      id: field,
      required: true,
      "aria-invalid": error ? true : undefined,
      "aria-describedby": error ? `${field}-error` : undefined,
      ...register(field),
    } as const;
  };

  if (state.status === "sent") {
    return (
      <div
        ref={statusRef}
        tabIndex={-1}
        role="status"
        className="border-t-[3px] border-signal bg-mist p-7 outline-none sm:p-12"
      >
        <span className="flex size-12 items-center justify-center bg-signal text-white">
          <Check aria-hidden className="size-7" strokeWidth={2.5} />
        </span>
        <h2 className="mt-6 text-heading">{success.title}</h2>
        <p className="mt-3 max-w-lg text-lead">
          {success.text}
          {state.email ? (
            <>
              {" "}
              <strong className="font-semibold break-words text-navy">{state.email}</strong>.
            </>
          ) : (
            "."
          )}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href={links.projects} className={buttonVariants()}>
            {success.work}
          </Link>
          {/* A full reload is the simplest way back to an empty form. */}
          <Button variant="outline" onClick={() => window.location.assign(window.location.pathname)}>
            {success.another}
          </Button>
        </div>
      </div>
    );
  }

  const invalid = (submitCount > 0 && !isValid) || state.status === "invalid";

  return (
    <form
      ref={formRef}
      action={submit}
      onSubmit={(event) => {
        event.preventDefault();
        void handleSubmit(() => {
          const data = formRef.current && new FormData(formRef.current);
          if (data) startTransition(() => submit(data));
        })(event);
      }}
      noValidate
      aria-label={text.title}
      className="grid gap-x-6 gap-y-7 sm:grid-cols-2"
    >
      <TextField field="name" label={text.name} error={errorFor("name")}>
        <Input {...control("name")} type="text" autoComplete="name" />
      </TextField>
      <TextField field="company" label={text.company} error={errorFor("company")}>
        <Input {...control("company")} type="text" autoComplete="organization" />
      </TextField>
      <TextField field="email" label={text.email} error={errorFor("email")}>
        <Input {...control("email")} type="email" inputMode="email" autoComplete="email" />
      </TextField>
      <TextField field="country" label={text.country} error={errorFor("country")}>
        <NativeSelect {...control("country")} autoComplete="country">
          <NativeSelectOption value="">{text.choose}</NativeSelectOption>
          {countries.map((country) => (
            <NativeSelectOption key={country.code} value={country.code}>
              {country.name}
            </NativeSelectOption>
          ))}
        </NativeSelect>
      </TextField>
      <TextField field="category" label={text.category} error={errorFor("category")}>
        <NativeSelect {...control("category")}>
          <NativeSelectOption value="">{text.choose}</NativeSelectOption>
          {inquiryCategories.map((category) => (
            <NativeSelectOption key={category} value={category}>
              {text.categories[category]}
            </NativeSelectOption>
          ))}
        </NativeSelect>
      </TextField>
      <TextField field="budget" label={text.budget} error={errorFor("budget")}>
        <NativeSelect {...control("budget")}>
          <NativeSelectOption value="">{text.choose}</NativeSelectOption>
          {inquiryBudgets.map((budget) => (
            <NativeSelectOption key={budget} value={budget}>
              {text.budgets[budget]}
            </NativeSelectOption>
          ))}
        </NativeSelect>
      </TextField>
      <TextField field="message" label={text.message} hint={text.messageHint} error={errorFor("message")} wide>
        <Textarea
          {...control("message")}
          aria-describedby={errorFor("message") ? "message-hint message-error" : "message-hint"}
          rows={7}
          maxLength={6000}
        />
      </TextField>

      {/* Trap for bots. Hidden from people, including those using a screen reader. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">{text.honeypot}</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="sm:col-span-2">
        <div ref={statusRef} tabIndex={-1} role="alert" className="outline-none">
          {state.status === "failed" && !pending && (
            <p className="mb-6 border-l-[3px] border-destructive bg-destructive/5 px-5 py-4 font-medium text-destructive">
              {text.failures[state.reason]}
            </p>
          )}
          {invalid && <p className="mb-6 font-medium text-destructive">{text.errorSummary}</p>}
        </div>
        <Button type="submit" size="lg" disabled={pending} className="w-full sm:w-auto">
          {pending && <LoaderCircle aria-hidden className="size-5 animate-spin" />}
          {pending ? text.submitting : text.submit}
        </Button>
        <p className="mt-5 max-w-lg text-[0.9375rem] text-muted-foreground">
          {text.privacy}{" "}
          <Link href={links.privacy} className="text-link">
            {text.privacyLink}
          </Link>
          .
        </p>
      </div>
    </form>
  );
}

interface TextFieldProps {
  field: InquiryField;
  label: string;
  hint?: string;
  error?: string;
  wide?: boolean;
  children: ReactNode;
}

function TextField({ field, label, hint, error, wide, children }: TextFieldProps) {
  return (
    <Field data-invalid={error ? true : undefined} className={wide ? "sm:col-span-2" : undefined}>
      <FieldLabel htmlFor={field}>{label}</FieldLabel>
      {hint && <FieldDescription id={`${field}-hint`}>{hint}</FieldDescription>}
      {children}
      {error && <FieldError id={`${field}-error`}>{error}</FieldError>}
    </Field>
  );
}
