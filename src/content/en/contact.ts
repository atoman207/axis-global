import type { Content } from "../types";

export const contact: Content["contact"] = {
  meta: {
    title: "Contact: discuss your idea with our CTO",
    description:
      "Tell us about your idea, project or partnership. A short description is enough to start a conversation about AI, software or SaaS development.",
  },
  title: "Tell us what you have in mind",
  intro: "A few sentences are enough. You do not need a specification, and asking costs nothing.",
  next: {
    title: "What happens next",
    steps: [
      { title: "We read your message", text: "It goes to the CTO, not to a sales department." },
      { title: "You get a personal reply", text: "By email, with our first thoughts or a few questions." },
      {
        title: "We talk",
        text: "If it looks like a match, we plan a video call. If it does not, we tell you that too.",
      },
    ],
  },
  direct: "Prefer to contact us directly?",
  form: {
    title: "Your inquiry",
    name: "Full name",
    company: "Company name",
    email: "Business email",
    country: "Country",
    category: "What is it about?",
    budget: "Estimated budget",
    message: "Project description",
    messageHint: "What do you want to achieve, and for whom? Is there a date to keep in mind?",
    choose: "Choose an option",
    submit: "Send inquiry",
    submitting: "Sending",
    privacy: "We use your details only to answer your inquiry.",
    privacyLink: "Read how we handle personal data",
    honeypot: "Leave this field empty",
    errorSummary: "Your inquiry has not been sent yet. Please check the marked fields.",
    categories: {
      idea: "New Business Idea",
      ai: "AI Development",
      software: "Custom Software",
      saas: "SaaS Development",
      partnership: "Technical Partnership",
      other: "Other Business Inquiries",
    },
    budgets: {
      unknown: "I don’t know yet",
      "under-10k": "Less than €10,000",
      "10k-25k": "€10,000 to €25,000",
      "25k-50k": "€25,000 to €50,000",
      "50k-100k": "€50,000 to €100,000",
      "over-100k": "More than €100,000",
    },
    errors: {
      name: "Enter your full name.",
      company: "Enter your company name. No company yet? Enter your own name.",
      email: "Enter an email address like name@company.com.",
      country: "Choose your country.",
      category: "Choose what your inquiry is about.",
      budget: "Choose an estimate. “I don’t know yet” is fine.",
      messageShort: "Tell us a little more, in at least 20 characters.",
      messageLong: "Shorten your description to 5,000 characters or fewer.",
      tooLong: "This is too long. Please shorten it.",
    },
    failures: {
      rate: "You have sent several inquiries in a short time. Please try again in ten minutes.",
      unavailable: "The form is not available at the moment, so your inquiry was not sent. Please try again later.",
      delivery: "Your inquiry could not be delivered. Your text is still here. Please try again in a few minutes.",
    },
  },
  success: {
    title: "Thank you. Your inquiry has arrived.",
    text: "We will read it carefully and reply by email to",
    work: "See our work in the meantime",
    another: "Send another inquiry",
  },
};
