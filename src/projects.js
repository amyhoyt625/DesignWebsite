// Every project on the site. Order here = order on the Work page.
//
// Fields
//   id          URL slug → /work/<id>
//   title       Card + page title
//   summary     One line shown on the card
//   description Longer text on the detail page
//   categories  Any of "product", "engineering", "design" (drives the Work filters)
//   type        "web" (landscape cover) or "mobile" (portrait cover, shown uncropped)
//   stack       Tech / tool tags
//   coverImage  Card image
//   images      Images on the detail page
//   link, linkLabel  Optional external link
//   figmaEmbed  Optional Figma prototype embed URL
//   route       Optional custom page instead of /work/<id>
//   featured    Show on the home page
//
// Product case study template (for confidential work — anonymize names and
// internal numbers, use redrawn diagrams instead of screenshots):
// {
//   id: "advisor-forms-automation",
//   title: "Automating internal request workflows",
//   summary: "Replaced a manual request process at a financial services firm.",
//   description: "Context → Problem → My role → Approach & tradeoffs → Impact → What I'd do differently",
//   categories: ["product", "engineering"],
//   type: "web",
//   stack: ["Discovery", "Process design", "Power Automate"],
//   coverImage: "/images/your-redrawn-diagram.png",
//   images: [],
// },

const projects = [
  {
    id: "nearu",
    title: "NearU",
    summary: "App prototype helping Northeastern students find friends nearby.",
    description:
      "NearU is a high-fidelity prototype of an app for Northeastern students to find friends near them while on co-op or study abroad, or simply to meet new people.",
    categories: ["product", "design"],
    type: "mobile",
    stack: ["Figma", "Prototyping", "Mobile app"],
    link: "https://www.figma.com/proto/W6quaYh7tIdbdzsb5c1hGs/high-fidelity?node-id=1-2&scaling=scale-down&content-scaling=fixed&page-id=0%3A1",
    linkLabel: "Open prototype in Figma",
    coverImage: "/images/nearu.png",
    images: [],
    figmaEmbed:
      "https://embed.figma.com/proto/W6quaYh7tIdbdzsb5c1hGs/high-fidelity?node-id=1-2&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&embed-host=share",
    featured: true,
  },
  {
    id: "sharepoint-list-display",
    title: "Custom SharePoint List Display",
    summary: "SPFx web part that renders SharePoint lists as interactive cards.",
    description:
      "Custom SPFx web part written in TypeScript and SCSS that leverages the Microsoft SharePoint API as backend infrastructure, rendering SharePoint lists as interactive cards with integrated form submission, deployed through SharePoint using Gulp and Yeoman.",
    categories: ["engineering"],
    type: "web",
    stack: ["TypeScript", "SPFx", "SCSS", "SharePoint API"],
    coverImage: "/images/sp.png",
    images: ["/images/sp.png"],
    featured: true,
  },
  {
    id: "pawrganizer",
    title: "Pawrganizer",
    summary: "Calendar organizer built during a 24-hour hackathon.",
    description: "Calendar organizer site made during a 24-hour hackathon.",
    categories: ["engineering"],
    type: "web",
    stack: ["Hackathon", "Web app"],
    link: "https://github.com/amyhoyt625/pawrganizer",
    linkLabel: "View on GitHub",
    coverImage: "/images/pawrganizer.png",
    images: ["/images/pawrganizer.png"],
    featured: true,
  },
  {
    id: "queens-board",
    title: "Queens Board",
    summary: "Java card game with AI opponents, built on MVC.",
    description:
      "Queens Board game made in Java using the MVC object-oriented design pattern to create a card game with differing levels of difficulty, as well as options to play against either a human or a computer opponent.",
    categories: ["engineering"],
    type: "web",
    stack: ["Java", "MVC", "OOD"],
    link: "https://github.com/amyhoyt625/QueensBoardCompleted",
    linkLabel: "View on GitHub",
    coverImage: "/images/game.png",
    images: ["/images/game.png"],
  },
  {
    id: "mini-pac-man",
    title: "Mini Pac-Man",
    summary: "Arcade game remake in both Python and JavaScript.",
    description: "A mini Pac-Man game, with versions in both Python and JavaScript on my GitHub.",
    categories: ["engineering"],
    type: "mobile",
    stack: ["Python", "JavaScript"],
    link: "https://github.com/amyhoyt625/Pac-Man",
    linkLabel: "View on GitHub",
    coverImage: "/images/pacmanmini.png",
    images: ["/images/pacmanmini.png"],
  },
  {
    id: "matcha-game",
    title: "Matcha Game",
    summary: "Interactive Figma prototype of a matcha-themed mobile game.",
    description: "A Figma prototype of a matcha-themed mobile game.",
    categories: ["design"],
    type: "mobile",
    stack: ["Figma", "Prototyping"],
    coverImage: "/images/matcha-game-cover.png",
    images: [],
    figmaEmbed:
      "https://embed.figma.com/proto/2PSO8sgzpk0OZgfPnTLswd/Matcha-Game?node-id=2001-15&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=2001%3A15&embed-host=share",
  },
  {
    id: "creative-hub",
    title: "Amy's Creative Hub",
    summary: "Personal creative site hand-built in HTML and CSS.",
    description: "My creative site, created from pure HTML and CSS and hosted on Neocities.",
    categories: ["design", "engineering"],
    type: "web",
    stack: ["HTML", "CSS"],
    link: "https://amyhoyt625.neocities.org/",
    linkLabel: "Visit site",
    coverImage: "/images/amylenna.png",
    images: ["/images/amylenna.png"],
  },
  {
    id: "photo-video",
    title: "Photo & Video",
    summary: "Videography and photography — shot and edited by me.",
    description: "Videography filmed on iPhone and edited in CapCut, plus photography.",
    categories: ["design"],
    type: "web",
    stack: ["CapCut", "Photography"],
    coverImage: "/pics/photo1.jpg",
    images: [],
    route: "/work/photo-video",
  },
];

export const projectPath = (project) => project.route ?? `/work/${project.id}`;

export default projects;
