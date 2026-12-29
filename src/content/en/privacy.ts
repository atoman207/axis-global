import type { Content } from "../types";

export const privacy: Content["privacy"] = {
  meta: {
    title: "Privacy: how we handle your data",
    description:
      "What AXIS Globalworks does with personal data from the inquiry form. No tracking and no advertising cookies.",
  },
  title: "Privacy",
  intro:
    "This website collects as little as possible. This page explains what we receive, why, and what you can ask of us.",
  sections: [
    {
      title: "No tracking",
      paragraphs: [
        "This website sets no cookies, uses no analytics and loads no advertising. That is why you did not see a cookie banner.",
      ],
    },
    {
      title: "When you send an inquiry",
      paragraphs: [
        "We receive what you enter in the form: your name, company, email address, country, the subject, your budget estimate and your description. It is sent to us by email.",
        "We use it to answer you and, if we decide to work together, to prepare that work. We do not sell it and do not use it for mailing lists.",
        "To prevent abuse, the server briefly keeps a scrambled version of your IP address in memory. It is not stored with your inquiry.",
      ],
    },
    {
      title: "How long we keep it",
      paragraphs: [
        "We keep your inquiry for as long as we need it to deal with your question. If nothing comes of it, you can ask us to delete it at any time.",
      ],
    },
    {
      title: "Your rights",
      paragraphs: [
        "Under the GDPR (in Dutch: AVG) you can ask to see, correct or delete your data, and you can object to our use of it. Send us a message through the contact form.",
        "If you live in the Netherlands and are not satisfied with our answer, you can file a complaint with the Autoriteit Persoonsgegevens, the Dutch data protection authority.",
      ],
    },
  ],
};
