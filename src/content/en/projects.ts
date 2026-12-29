import type { Content } from "../types";

export const projects: Content["projects"] = {
  meta: {
    title: "Projects: software you can try",
    description:
      "Eight live projects from Japan and Singapore, from an AI lab notebook to a B2B marketplace. See what each one does and how it was built.",
  },
  title: "Work you can open and try",
  intro:
    "Every project here is live. You can visit it, click through it and judge it for yourself. Most are in Japanese, so we explain what each one does and why it was built that way.",
  platforms: {
    title: "Platforms",
    text: "Products with accounts, data and payments behind them.",
  },
  websites: {
    title: "Business websites",
    text: "Sites that have to explain a service clearly and bring in inquiries.",
  },
  readCase: "Read the case",
  visit: "Visit the website",
  newTab: "opens in a new tab",
  labels: {
    overview: "What it is",
    objectives: "Business objectives",
    challenge: "The challenge",
    solution: "The solution",
    scope: "What was developed",
    architecture: "Technical architecture",
    implementation: "How it was put together",
    tech: "Technologies",
    results: "Result",
    resultsNote: "We publish business figures only when the client has confirmed them.",
    lesson: "What we take from it",
    sector: "Sector",
    location: "Location",
    website: "Website",
    related: "Related projects",
    back: "All projects",
  },
  closing: {
    title: "Is there a project like this on your list?",
    text: "Tell us what it should do and who it is for. We will tell you how we would approach it.",
  },
  items: {
    labnote: {
      sector: "AI software for research",
      summary: "A lab notebook that turns spoken notes into structured records, statistics and a finished PDF report.",
      overview:
        "Labnote is a subscription platform for research groups in Japan. Researchers describe an experiment out loud while they work. Labnote writes it down, links it to the reagents that were used, finds related papers and produces a PDF report.",
      objectives: [
        "Bring recording, analysis and literature search into one workflow",
        "Keep records that can be defended years later",
        "Offer plans that suit one researcher as well as a whole university",
      ],
      challenge:
        "Lab records tend to be spread over notebooks, instrument files and separate statistics software. That costs time, and it makes it hard to show afterwards what was done, when and by whom.",
      solution:
        "A wizard of five steps covers the experiment, reagents, template, notes and literature. Finishing it creates the report. Statistics, scientific figures and an AI review of draft papers all work from the same records.",
      scope: [
        "Recording wizard with voice input",
        "Reagent and lot number management",
        "Statistics and figure tools",
        "AI review of research papers",
        "Lab accounts, roles and invitations",
        "Subscriptions and pay-per-use credits",
      ],
      architecture: [
        { layer: "Interface", detail: "Next.js web app with voice input in the browser" },
        { layer: "AI services", detail: "Speech, figure generation, and three separate AI reviewers" },
        {
          layer: "Data",
          detail: "Supabase, with roles per lab, locked records and an audit log that can only be added to",
        },
        { layer: "Connections", detail: "PubMed and Crossref for literature, Stripe for payments" },
      ],
      implementation: [
        {
          title: "A fixed route through each record",
          text: "The five steps always come in the same order. Earlier choices stay in view, and you can go back to any of them.",
        },
        {
          title: "Three opinions on a paper",
          text: "Separate AI reviewers assess the methods, the novelty and the structure, so authors see where the opinions differ.",
        },
        {
          title: "Records that stay as they were",
          text: "The database itself refuses changes to finalised notes. Hiding an edit button would not be enough.",
        },
      ],
      outcome:
        "Labnote went live in August 2026 with a free plan and three paid plans, for individuals, labs and universities.",
      lesson:
        "In research, people need to trust a record before they care how quickly it was made. The audit log matters as much as the AI.",
      alt: {
        cover: "Labnote homepage in Japanese, showing the recording steps and the four price plans",
        detail: "Overview of Labnote features, including the recording wizard, voice input and statistics",
        mobile: "Labnote on a phone",
      },
    },
    "retouch-salon": {
      sector: "Membership and donations",
      summary: "A membership platform where people sponsor retired racehorses and manage their own support online.",
      overview:
        "Retouch is a Japanese organisation that takes in retired racehorses and finds them a new role. Retouch Salon is where its supporters choose a horse, sponsor it every month and keep track of their contributions.",
      objectives: [
        "Make it clear which horses still need sponsors",
        "Let supporters manage their own payments and visits",
        "Accept one-off gifts without requiring an account",
      ],
      challenge:
        "A horse can stay with Retouch once it has eight monthly sponsorship shares. Supporters need to see which horses are still short. Retouch needs monthly payments, visits and one-off gifts to run in one place.",
      solution:
        "The platform shows the current number of shares for each horse. Members pick a horse, pay monthly and arrange everything else from a personal page. The homepage counts down the shares needed before the next horse can be taken in.",
      scope: [
        "Public site with live sponsorship figures",
        "Member registration and personal page",
        "Monthly sponsorship per horse",
        "One-off donations by card or bank transfer",
        "Online booking of visits",
        "News for members",
      ],
      architecture: [
        { layer: "Interface", detail: "Next.js, with public pages and a members’ area" },
        { layer: "Accounts and data", detail: "Supabase for members, horses and sponsorship shares" },
        { layer: "Payments", detail: "Stripe checkout. Card details are never stored on the site" },
      ],
      implementation: [
        {
          title: "Sponsorship per horse",
          text: "Supporters can take a full or a half share. The total is visible to everyone, so it is clear where help is needed.",
        },
        {
          title: "Self-service for members",
          text: "Members can see their next payment date, book a visit and change their address or card without contacting anyone.",
        },
        {
          title: "A short route for one-off gifts",
          text: "Anyone can donate from 100 yen upwards. An email address is enough.",
        },
      ],
      outcome: "The platform is live. Its homepage publishes the current number of horses, sponsors and shares.",
      lesson:
        "Showing how far away the next goal is works as a request in itself. People can see what their share will do.",
      alt: {
        cover:
          "Retouch Salon homepage with the number of horses, sponsors and shares, and a progress bar to the next goal",
        detail: "Donation page of Retouch Salon with a choice of amounts",
        mobile: "The Retouch Salon donation page on a phone",
      },
    },
    "the-kitchen-connection": {
      sector: "B2B marketplace",
      summary:
        "A portal in two languages where Singapore’s restaurants find suppliers, used equipment, staff and premises.",
      overview:
        "The Kitchen Connection brings the restaurant trade in Singapore together on one site. Owners and chefs can look up suppliers, trade used kitchen equipment, post jobs and find premises to take over.",
      objectives: [
        "Give restaurants one place to find suppliers and equipment",
        "Give suppliers different levels of visibility",
        "Serve the Japanese restaurant community in its own language",
      ],
      challenge:
        "Running a restaurant means dealing with suppliers, equipment, staff and leases, and each has its own channels. For Japanese owners in Singapore, language is an extra hurdle.",
      solution:
        "One portal combines a supplier directory, a marketplace, a job board, shop takeovers, news and a community section. Visitors can switch between English and Japanese.",
      scope: [
        "Supplier directory with three profile levels",
        "Marketplace for used kitchen equipment",
        "Job board and shop takeover listings",
        "News and community sections",
        "Member accounts",
        "English and Japanese versions",
      ],
      architecture: [
        { layer: "Interface", detail: "Next.js, in English and Japanese" },
        { layer: "Listings", detail: "Search and filters by category, plan and condition" },
        { layer: "Accounts and data", detail: "Supabase for members, suppliers and listings" },
        { layer: "Contact", detail: "Direct contact with suppliers through WhatsApp" },
      ],
      implementation: [
        {
          title: "Suppliers you can filter",
          text: "Restaurants narrow the list by type of product and profile, then contact a supplier directly.",
        },
        {
          title: "A marketplace that works both ways",
          text: "Members can offer equipment for sale or say what they are looking for, with the condition stated up front.",
        },
        {
          title: "Clear rules for job listings",
          text: "Structured fields for pay, location and contract type keep listings comparable. An administrator publishes them.",
        },
      ],
      outcome: "The portal is live in English and Japanese.",
      lesson:
        "A new marketplace starts out empty. News and jobs give people a reason to return while the listings grow.",
      alt: {
        cover: "The Kitchen Connection homepage with a search field for food and beverage suppliers",
        detail: "Marketplace page with used kitchen equipment for sale",
        mobile: "The Kitchen Connection on a phone",
      },
    },
    "wh-sanchoku": {
      sector: "Fresh produce distribution",
      summary: "A company website for a Japanese distributor of fresh and pre-cut vegetables.",
      overview:
        "W·H supplies vegetables straight from growers, whole or pre-cut, to business customers across Japan. The website introduces the company, its services and the farms it works with.",
      objectives: [
        "Convince professional buyers that supply is reliable",
        "Introduce the farms behind the products",
        "Reach job applicants as well as customers",
      ],
      challenge:
        "Professional buyers have three questions before they call: is the supply stable, is the quality checked, and is the price fair? Growers and job applicants visit the same site with other questions.",
      solution:
        "The site answers those three questions first. Growers, careers and news each have their own section, and the contact form asks what kind of inquiry it is.",
      scope: [
        "Company website with six main sections",
        "Pages about growers and careers",
        "News section",
        "Contact form for quotes and trade inquiries",
        "Page content the company can manage",
      ],
      architecture: [
        { layer: "Interface", detail: "Next.js, with large photography and Japanese typography" },
        { layer: "Content", detail: "Page sections and news stored in Supabase" },
        { layer: "Hosting", detail: "The company’s own server, running Nginx" },
      ],
      implementation: [
        {
          title: "Three reasons, each with its own proof",
          text: "Stable supply, quality control and fair pricing are explained separately, with photos from the work floor.",
        },
        {
          title: "Inquiries that arrive sorted",
          text: "Visitors choose between a quote, trade or a general question, and leave the details needed for a reply.",
        },
      ],
      outcome: "The website is live and covers the company, its services, its growers, careers and news.",
      lesson: "In wholesale, three clear answers do more than a long company history.",
      alt: {
        cover: "WH Sanchoku homepage with rows of crops in a field",
        detail: "Services page of WH Sanchoku, showing crates in a packing area",
        mobile: "WH Sanchoku on a phone",
      },
    },
    "retouch-news": {
      sector: "Information and campaigning",
      summary: "The public website of an organisation that gives retired racehorses a second life.",
      overview:
        "Retouch News explains why Retouch exists, what it does and how people can help. It is the public counterpart of the Retouch Salon membership platform.",
      objectives: [
        "Explain a little-known problem with care",
        "Show the individual horses and their stories",
        "Give sponsors, media and municipalities their own way in",
      ],
      challenge:
        "What happens to racehorses after their career is unfamiliar to most people, and uncomfortable to read about. Visitors need the facts before anyone asks them for support.",
      solution:
        "The site takes visitors from the problem to the approach, then to the results and the ways to help. Every horse has its own page, linked to its current sponsorship on Retouch Salon.",
      scope: [
        "Information site with ten sections",
        "Profile pages for the horses",
        "Media and partner pages",
        "Contact form for different audiences",
        "Links to live sponsorship data",
      ],
      architecture: [
        { layer: "Interface", detail: "Next.js, built around photography and long-form text" },
        { layer: "Content", detail: "Horse profiles and images stored in Supabase" },
        { layer: "Connections", detail: "Links per horse to the Retouch Salon platform" },
      ],
      implementation: [
        {
          title: "Facts first",
          text: "The problem has its own section, before any request for a donation.",
        },
        {
          title: "Two sites, one organisation",
          text: "Information lives here. Accounts and payments live on Retouch Salon. Each can change without disturbing the other.",
        },
      ],
      outcome: "The website is live and sends supporters to Retouch Salon to sponsor a horse or make a donation.",
      lesson: "With a sensitive subject, the order of the story matters more than the design around it.",
      alt: {
        cover: "Retouch News homepage with horses and supporters",
        detail: "Mission section of Retouch News with a portrait of the founder and a horse",
        mobile: "Retouch News on a phone",
      },
    },
    "i-m-service": {
      sector: "Specialist transport",
      summary: "A website for a specialist that moves, installs, sells and repairs safes across Japan.",
      overview:
        "I-M Service handles safes and fireproof cabinets for companies and private customers. The website explains what the company can do and makes it easy to ask for a quote.",
      objectives: [
        "Show that heavy, awkward jobs are in good hands",
        "Explain four services on one page",
        "Make requesting a quote quick",
      ],
      challenge:
        "Getting a safe of several hundred kilos up a staircase takes trust. Customers want to see that a company can do it before they ask for a price.",
      solution:
        "The site leads with evidence: the services, examples of past jobs, the makes it works with and how quotes are calculated. Customers can phone, use the form or send photos through LINE, Japan’s most used messaging app.",
      scope: [
        "One-page website with clear sections",
        "Examples of past jobs",
        "Frequently asked questions",
        "Quote request form",
        "LINE contact for photos and questions",
      ],
      architecture: [
        { layer: "Interface", detail: "Next.js, on a single fast page" },
        { layer: "Contact", detail: "Quote form with its own server endpoint, phone and LINE" },
      ],
      implementation: [
        {
          title: "Proof before price",
          text: "Real jobs are described by weight, floor and crew size, so customers can compare them with their own situation.",
        },
        {
          title: "A photo is enough to start",
          text: "Customers can send a picture of the safe for a first estimate.",
        },
      ],
      outcome: "The website is live and offers three ways to ask for a quote.",
      lesson: "For specialist work, one concrete example says more than a list of qualities.",
      alt: {
        cover: "I-M Service homepage with a large safe being prepared for transport",
        detail: "Section about the sale and selection of safes",
        mobile: "I-M Service on a phone",
      },
    },
    "baji-gakuin": {
      sector: "Vocational education",
      summary: "A recruitment website for a school that trains people to work with racehorses.",
      overview:
        "Baji Gakuin teaches horse care and riding to people who want to work in racing. The website helps future students decide whether this career, and this school, suits them.",
      objectives: [
        "Explain an unusual profession to newcomers",
        "Encourage visits to the school",
        "Answer practical questions about courses and costs",
      ],
      challenge:
        "Most new students have never worked with horses. The school has to explain the profession, a two-year course and the admission process to people who are new to all of it.",
      solution:
        "The site follows the questions an applicant would ask: what is the job, what will I learn, what does it cost and how do I apply? A visit or a brochure can be requested from every page.",
      scope: [
        "Website with separate pages for courses, admission and careers",
        "Open day and brochure requests",
        "News and blog links",
        "Frequently asked questions",
        "Chat for quick questions",
      ],
      architecture: [
        { layer: "Interface", detail: "Next.js, with motion by Framer Motion" },
        { layer: "Contact", detail: "Server endpoints for the inquiry form and the chat" },
      ],
      implementation: [
        {
          title: "Written for beginners",
          text: "The course pages start from the assumption that the reader has never touched a horse.",
        },
        {
          title: "Always one step from a visit",
          text: "On a phone, buttons for calling, brochures and visits stay at the bottom of the screen.",
        },
      ],
      outcome: "The website is live and supports recruitment for the school’s next intake.",
      lesson:
        "A school website works best when it follows the student’s questions instead of the school’s departments.",
      alt: {
        cover: "Baji Gakuin homepage with two riders on horseback",
        detail: "Curriculum page with students and key facts about the course",
        mobile: "Baji Gakuin on a phone",
      },
    },
    "aircon-clean-navi": {
      sector: "Home services",
      summary: "A website that puts households around Tokyo in touch with air conditioner cleaning professionals.",
      overview:
        "Aircon Clean Navi arranges professional cleaning of air conditioners in the Kanto region. Visitors see what the cleaning involves and what it costs, and are matched with a partner nearby.",
      objectives: [
        "Turn visitors into quote requests",
        "Be open about prices",
        "Explain a service most people never see up close",
      ],
      challenge:
        "People look for this service when their air conditioner smells or no longer cools well. They want to know quickly what is wrong, what it costs and who will come.",
      solution:
        "One page covers the problem, the cleaning, the starting prices and the five steps from request to payment. Visitors can call, fill in the form or open a LINE chat at any point.",
      scope: [
        "One-page website focused on inquiries",
        "Price overview",
        "Explanation of the process in five steps",
        "Quote form",
        "LINE contact page",
      ],
      architecture: [
        { layer: "Interface", detail: "Next.js, on a single page made for quick decisions" },
        { layer: "Contact", detail: "Quote form with its own server endpoint, phone and LINE" },
      ],
      implementation: [
        {
          title: "Prices in plain sight",
          text: "Starting prices for the main types of air conditioner are on the page itself, with the extras listed separately.",
        },
        {
          title: "Contact within reach",
          text: "Phone, form and chat return after every section, so nobody has to scroll back.",
        },
      ],
      outcome: "The website is live and offers phone, form and LINE as ways to request a quote.",
      lesson: "When a customer has a problem right now, a visible price removes the biggest reason to hesitate.",
      alt: {
        cover: "Aircon Clean Navi homepage with a technician opening a ceiling unit",
        detail: "Price overview for cleaning different types of air conditioner",
        mobile: "Aircon Clean Navi on a phone",
      },
    },
  },
};
