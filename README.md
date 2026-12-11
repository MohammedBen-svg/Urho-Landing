# Urho Creative Studio

Urho is a responsive creative agency landing page. The page presents the agency, its services, portfolio, clients, testimonials and recent news in a clean blue and dark visual style.

## Page sections

- **Hero** – Main message, navigation, quote button and call to action.
- **About** – Introduction to the agency and its main capabilities.
- **Banner** – Short content blocks about branding and website design.
- **Features** – Main advantages of working with the agency.
- **Portfolio** – Selected project presentation.
- **Highlights** – Agency information, results and services.
- **Technology** – Presentation of the tools and technologies used.
- **Clients** – Client and partner logos.
- **Testimonials** – Customer feedback and recommendations.
- **Blog** – Recent news with clickable titles and thumbnails.
- **Social bar and footer** – Social links, contact information and navigation.

## Technologies used

- HTML5 for the page structure and semantic sections.
- CSS3 for layout, colors, typography, responsive design and hover effects.
- JavaScript for the mobile menu and small click interactions.
- GSAP for entrance animations, scroll reveals and floating decorative shapes.
- Google Fonts with the Hind typeface.

## Main features

- Responsive layout for desktop, tablet and mobile screens.
- Internal navigation with anchor links between sections.
- Mobile navigation menu with accessible `aria-expanded` state.
- Clickable buttons, navigation links, blog titles and thumbnails.
- Hover, focus and pressed states for interactive elements.
- Smooth GSAP animations for the hero, images, logos and content sections.
- Support for users who prefer reduced motion.

## Project files

```text
urho_landing/
├── index.html       Page structure and content
├── index.css        Layout, styles and responsive rules
├── index.js         Menu behavior and animations
└── assets/          Images, icons and logos
```

## How to run

Open `index.html` directly in a browser, or use the Live Server extension in Visual Studio Code.

GSAP is loaded from a CDN, so an internet connection is recommended when viewing the animations.

## Possible improvements

The placeholder portfolio and blog images could be replaced with real project images. The blog links could also be connected to individual article pages or a CMS in a future version.
