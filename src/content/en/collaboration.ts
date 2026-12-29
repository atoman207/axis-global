import type { Content } from "../types";

export const collaboration: Content["collaboration"] = {
  meta: {
    title: "Technology partner for Dutch companies",
    description:
      "White-label development, startup MVPs, joint products and remote engineering teams for Dutch and European companies. See which form fits yours.",
  },
  title: "A technology partner across the border",
  intro:
    "Good engineers are hard to find, wherever you are based. We work remotely with companies, agencies and founders who need extra knowledge or capacity, and who want to know exactly what they can expect.",
  europe: {
    title: "For companies in the Netherlands and Europe",
    paragraphs: [
      "You work with us in English, directly with the people who build your software. You do not need a technical background to follow what is going on: we explain choices in terms of cost, time and risk.",
      "We are building our network in the Netherlands and the rest of Europe. A small first project is a sensible way to find out whether we work well together.",
    ],
  },
  models: {
    title: "Six ways to work together",
    text: "Find the situation that sounds like yours.",
    columns: { model: "Form", when: "Your situation", how: "How it works" },
    items: [
      {
        model: "White-label development",
        when: "You run an agency and need reliable development under your own name.",
        how: "We build, you stay the contact for your client. We do not approach your client ourselves.",
      },
      {
        model: "Technical partnership",
        when: "You have the clients or the market, and you are looking for technical knowledge.",
        how: "We take care of the technology and advise you when you prepare a proposal.",
      },
      {
        model: "Startup MVP",
        when: "You have an idea and want to test it before you raise or spend serious money.",
        how: "Together we choose the smallest useful version. We build it and you test it with users.",
      },
      {
        model: "Joint product development",
        when: "You know a sector well and see a product that does not exist yet.",
        how: "You bring knowledge of the market, we bring engineering. We agree on costs and ownership first.",
      },
      {
        model: "Remote engineering team",
        when: "Your own team has more work than it can handle.",
        how: "Our engineers join your planning, your tools and your way of working.",
      },
      {
        model: "Long-term partnership",
        when: "Your software is important to the business and needs steady attention.",
        how: "We maintain and improve it continuously, and plan ahead with you.",
      },
    ],
  },
  agreements: {
    title: "Afspraak is afspraak.",
    translation: "Dutch for “a deal is a deal”.",
    text: "Before any work starts, we put these points in writing together. It is a short list, and it prevents most problems.",
    items: [
      { title: "Scope and price", text: "What we will deliver, what it costs, and how we handle changes." },
      { title: "Ownership", text: "Who owns the code, the design and the data." },
      { title: "Contact", text: "Who talks to whom, how often, and during which shared working hours." },
      {
        title: "Privacy",
        text: "Which personal data the software handles and where it is stored, in line with the GDPR (AVG).",
      },
      { title: "Ending", text: "How you can stop, and how the work is handed over if you do." },
    ],
  },
  values: {
    title: "What you will notice",
    items: [
      { title: "Openness", text: "You can see what we are working on, including the parts that are difficult." },
      {
        title: "Flexibility",
        text: "Start small, scale up or take a break. The form can change along with your company.",
      },
      {
        title: "Clear communication",
        text: "Short messages, straight answers, and no jargon where plain words will do.",
      },
      {
        title: "Shared goals",
        text: "We ask what the software should do for your business, and measure our work against that.",
      },
    ],
  },
  closing: {
    title: "Shall we see if it fits?",
    text: "Tell us about your company and what you are looking for in a partner.",
  },
};
