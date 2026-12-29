import type { Content } from "../types";

export const services: Content["services"] = {
  meta: {
    title: "AI engineering and software development",
    description:
      "AI agents, custom software, SaaS platforms, web applications, business automation, integrations and MVPs. What each service gives your business.",
  },
  title: "Software that earns its place in your business",
  intro:
    "We only suggest technology when it solves something. Below you can read what each service delivers, and when it makes sense.",
  indexLabel: "Services on this page",
  outcomesLabel: "What you get",
  fitLabel: "When it fits",
  relatedLabel: "See it in practice",
  closing: {
    title: "Not sure which one you need?",
    text: "That is fine. Describe the problem, and we will suggest where to start.",
  },
  items: {
    "ai-engineering": {
      title: "AI Engineering and AI Agent Development",
      short: "AI that takes over real tasks and fits the way your team works",
      value:
        "AI is useful when it does a specific job well. We build assistants and agents that read documents, answer questions, transcribe speech or prepare decisions, and we connect them to the systems you already use.",
      outcomes: [
        "Less time spent on reading, typing and searching",
        "Answers based on your own data, with the source shown",
        "Clear limits on what the AI may do without a person",
      ],
      fit: "Your team repeats the same knowledge work every day and you can describe what a good result looks like.",
    },
    "custom-software": {
      title: "Custom Software Development",
      short: "Software built around your process, for when standard tools fall short",
      value:
        "Standard software is often the better choice, and we will say so. When your process is what sets you apart, custom software lets you keep it instead of adapting to someone else’s.",
      outcomes: [
        "One system in place of loose spreadsheets and workarounds",
        "Software that can grow along with the company",
        "Documented code that another team could take over",
      ],
      fit: "You pay for several tools and still keep the important information in a spreadsheet.",
    },
    "saas-platforms": {
      title: "SaaS and Digital Platform Development",
      short: "Platforms with accounts, subscriptions and payments, ready for customers",
      value:
        "A platform is more than its main feature. Accounts, roles, subscriptions, payments and administration all have to work from the first paying customer. We build the whole product.",
      outcomes: [
        "A product customers can sign up and pay for themselves",
        "An admin area, so you do not need a developer for daily tasks",
        "A technical basis that supports new plans and features",
      ],
      fit: "You want to sell a digital product, or turn an internal tool into one.",
    },
    "web-applications": {
      title: "Web Application and Full-Stack Development",
      short: "Fast websites and web applications, from the interface to the database",
      value:
        "One team handles the design of the interface, the server and the database. That avoids misunderstandings between suppliers, and it means one party is responsible for the result.",
      outcomes: [
        "Pages that load quickly and work well on a phone",
        "A structure that search engines can read",
        "One point of contact for the entire application",
      ],
      fit: "Your current website or application is slow, dated or hard to change.",
    },
    "process-automation": {
      title: "Business Process Automation",
      short: "Routine work handled automatically, with people in control of exceptions",
      value:
        "We look at how work moves through your company and automate the steps that need no judgement. Your people deal with the exceptions, where their experience counts.",
      outcomes: [
        "Fewer manual steps and fewer copying errors",
        "Shorter waiting times for customers and colleagues",
        "A clear view of where each task stands",
      ],
      fit: "Information is typed over from one system to another, or work waits in someone’s inbox.",
    },
    "api-integration": {
      title: "API and System Integration",
      short: "Your existing systems connected, so data only has to be entered once",
      value:
        "Most companies already have good systems that do not talk to each other. We connect them through APIs, and build an API where one is missing.",
      outcomes: [
        "The same data in your CRM, accounting and webshop",
        "Connections that report it when something fails",
        "Freedom to replace one system without breaking the rest",
      ],
      fit: "Your teams work with different versions of the same information.",
    },
    "mvp-consulting": {
      title: "MVP Development and Technical Consulting",
      short: "A first version you can put in front of customers, and advice before you invest",
      value:
        "Before you invest in a full product, you want to know whether people will use it. We help you choose the smallest version that gives a real answer, and we build it.",
      outcomes: [
        "A working product to test with real users",
        "A realistic view of cost, risk and technology",
        "Code you can build on if the idea works",
      ],
      fit: "You have an idea or an investment proposal and want a technical opinion before you commit.",
    },
    "engineering-partnership": {
      title: "Long-Term Engineering Partnerships",
      short: "Engineers who stay involved and know your product inside out",
      value:
        "Software needs attention after launch. In a long-term partnership we maintain and improve your product, and think ahead with you about what comes next.",
      outcomes: [
        "Knowledge of your product that does not walk out of the door",
        "Regular improvements instead of a costly rebuild every few years",
        "Technical advice when you make business decisions",
      ],
      fit: "You need steady development capacity, but not a full team of your own.",
    },
  },
};
