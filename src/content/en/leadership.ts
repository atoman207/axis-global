import type { Content } from "../types";

export const leadership: Content["leadership"] = {
  meta: {
    title: "Leadership: meet our CTO",
    description:
      "AXIS Globalworks is led by a full-stack AI engineer who designs systems and builds them. Read about the expertise, the way of working and selected projects.",
  },
  title: "Technical leadership you can speak to directly",
  intro:
    "AXIS Globalworks is led by its CTO. That means the first conversation about your idea is with someone who can judge whether it will work, and who will be involved when it is built.",
  role: "Chief Technology Officer, AXIS Globalworks",
  profile: {
    title: "Profile",
    paragraphs: [
      "Our CTO is a full-stack AI engineer. The work covers the entire product: the first conversation with the client, the architecture, the interface, the data, the AI and the launch.",
      "That range matters to a client. Decisions about business, design and technology influence each other, and it helps when one person can oversee all three.",
    ],
  },
  background: {
    title: "Background",
    text: "Before AXIS Globalworks, the CTO gained professional experience at Axis Corporation. AXIS Globalworks is a separate, independent venture.",
  },
  expertise: {
    title: "Expertise",
    text: "Six fields, with a live project as an example where we have one to show.",
    items: [
      {
        title: "Full-stack AI engineering",
        text: "Building AI into a product from the model to the screen, including what should happen when the AI gets it wrong.",
        project: "labnote",
      },
      {
        title: "Technical architecture and system design",
        text: "Choosing a structure that is simple enough to maintain and strong enough to grow.",
        project: "retouch-salon",
      },
      {
        title: "AI-powered product development",
        text: "Finding the part of a product where AI truly helps, and leaving it out everywhere else.",
        project: "labnote",
      },
      {
        title: "SaaS and web platform development",
        text: "Accounts, roles, subscriptions and payments that work from the first customer.",
        project: "retouch-salon",
      },
      {
        title: "International project collaboration",
        text: "Working across languages, cultures and time zones, with clear agreements.",
        project: "the-kitchen-connection",
      },
      {
        title: "End-to-end product delivery",
        text: "Taking responsibility from the first sketch until the product is live, and after that.",
      },
    ],
  },
  philosophy: {
    title: "How we lead",
    items: [
      {
        title: "Say it early",
        text: "If something will take longer, cost more or not work, you hear it as soon as we know.",
      },
      {
        title: "Keep it simple",
        text: "The best solution is usually the smallest one that solves the problem properly.",
      },
      {
        title: "Explain the choice",
        text: "You should be able to understand every important technical decision, and disagree with it.",
      },
      {
        title: "Stay responsible",
        text: "A launch is a milestone. The software still has to work the week after, and the year after.",
      },
    ],
  },
  achievements: {
    title: "Selected achievements",
    text: "All live, and open to inspection.",
    items: [
      {
        project: "labnote",
        text: "An AI platform for laboratories, from voice input to a finished report, with paid plans.",
      },
      {
        project: "retouch-salon",
        text: "A sponsorship platform with live figures, monthly payments and self-service for members.",
      },
      {
        project: "the-kitchen-connection",
        text: "A marketplace in two languages for the restaurant trade in Singapore.",
      },
    ],
  },
  closing: {
    title: "Ask the CTO",
    text: "Do you have a technical question, or a plan you want a second opinion on? Send it over.",
  },
};
