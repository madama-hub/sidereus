# Sidereus Website Redesign Brief v2 — SpaceX-Inspired Cinematic Aerospace Homepage

**Target website:** https://www.sidereus.space/  
**Reference inspiration:** https://www.spacex.com/  
**Primary deliverable:** A complete redesign brief for giving to an AI coding agent such as Claude Opus, Cursor, Windsurf, or a human developer/designer.  
**Secondary deliverable:** A practical explanation of how to identify and retrieve the existing homepage video only when authorized to do so.

---

## 0. Purpose of This Document

The goal is to redesign the existing Sidereus website into a more cinematic, aerospace-grade landing page inspired by general SpaceX-style web techniques.

This document does **not** recommend copying SpaceX code, SpaceX media, SpaceX branding, SpaceX typography, SpaceX wording, or SpaceX visual identity. The objective is to understand the **web design language** and **front-end techniques** behind a cinematic aerospace homepage and apply them to Sidereus in an original way.

The result should feel:

- cinematic;
- technical;
- minimal;
- high-contrast;
- mission-driven;
- aerospace-grade;
- serious and credible;
- more like a launch company and less like a generic startup landing page.

---

## 1. Conversation Summary

The original goal was to analyze SpaceX's website and understand how to reproduce a similar web experience for a space company website. The user specifically noticed:

- a logo in the top-left corner;
- a fixed navigation/header over the page;
- a full-screen autoplaying video hero;
- text overlaid on the video;
- multiple full-screen video/image panels stacked one after another;
- very little visible transition between sections;
- short uppercase text blocks;
- interactive CTA buttons;
- a clean footer with clickable links.

The actual website to redesign was later identified as:

> https://www.sidereus.space/

The redesign should therefore be Sidereus-specific while using the general cinematic aerospace structure as inspiration.

---

## 2. Current Sidereus Website: Observed Public Positioning

The current Sidereus homepage publicly presents the company around EOS:

> "EOS. The containerized launch system for orbit and hypersonic flight."

The page describes EOS as a containerized single-stage orbital system designed to accelerate orbital access and hypersonic testing, deployable worldwide and requiring no launch pad.

The existing structure appears closer to a standard corporate/startup homepage:

```text
Header
├── Logo
├── Careers
└── Contact us

Hero / Intro
├── EOS headline
├── Main value proposition
└── Explanatory paragraph

Credibility sections
├── Executive Team
├── Advisory Board
└── Investors

Contact section
├── Partnership / investment message
├── Contact form
└── Privacy checkbox

Footer
├── EOS
├── News
├── About Us
├── Careers
├── Contact
├── Social links
└── Privacy / Cookie policy
```

The current content has strong technical positioning, but the visual storytelling can be made more cinematic and product-led.

---

## 3. Strategic Redesign Direction

### Current feeling

```text
Corporate aerospace startup website
```

### Desired feeling

```text
Cinematic launch infrastructure company homepage
```

### Core transformation

The homepage should move from:

```text
Here is our company, our team, our advisors and our contact form.
```

to:

```text
EOS changes how launch infrastructure can be deployed.
This is the vehicle.
This is the system.
This is why it matters.
This is who should talk to us.
```

The redesign should make EOS the protagonist.

---

## 4. Recommended Homepage Structure

A stronger Sidereus homepage could be structured like this:

```text
1. Fixed transparent header
   ├── Sidereus logo
   ├── EOS
   ├── Technology
   ├── Missions
   ├── Company
   ├── Careers
   └── Contact

2. Full-screen hero video
   ├── Eyebrow: CONTAINERIZED LAUNCH INFRASTRUCTURE
   ├── Main title: EOS. ORBITAL ACCESS, DEPLOYED ANYWHERE.
   ├── Short supporting line
   └── CTA buttons: Discover EOS / Contact us

3. Problem section
   ├── Traditional launch infrastructure is fixed, slow and geographically constrained.
   └── Full-screen image or slow video background

4. Solution section
   ├── EOS is containerized, mobile and deployable worldwide.
   └── Product/system visual

5. Capability section
   ├── Orbital access
   ├── Hypersonic testing
   ├── Responsive missions
   └── Sovereign deployment

6. System section
   ├── Vehicle
   ├── Container
   ├── Ground support
   ├── Launch operations
   └── Deployment model

7. Mission profiles section
   ├── Commercial missions
   ├── Institutional missions
   ├── Defense and sovereign access
   └── Hypersonic validation

8. Credibility section
   ├── Team
   ├── Advisory board
   └── Investors

9. Final CTA section
   ├── Explore partnerships
   ├── Discuss investment
   └── Contact Sidereus

10. Footer
   ├── Company links
   ├── Social links
   ├── Legal links
   └── Copyright
```

---

## 5. SpaceX-Style Techniques to Reuse in an Original Way

### 5.1 Full-screen video hero

A hero section is the first dominant section of a webpage. In this case, the hero should use a full-screen video background.

Technical name:

```text
Full-screen video hero
Autoplay muted background video
Full-bleed media section
Viewport-height hero section
```

Basic HTML structure:

```html
<section class="hero">
  <video
    class="hero-video"
    autoplay
    muted
    loop
    playsinline
    poster="/images/eos-poster.jpg"
  >
    <source src="/videos/eos-hero.mp4" type="video/mp4" />
  </video>

  <div class="hero-overlay"></div>

  <div class="hero-content">
    <p class="eyebrow">CONTAINERIZED LAUNCH INFRASTRUCTURE</p>
    <h1>EOS. ORBITAL ACCESS, DEPLOYED ANYWHERE.</h1>
    <p class="supporting-copy">
      A containerized launch system for orbit and hypersonic flight.
    </p>
    <a href="/eos" class="cta">DISCOVER EOS</a>
  </div>
</section>
```

### 5.2 Full-bleed video CSS

```css
.hero {
  position: relative;
  min-height: 100vh;
  overflow: hidden;
  color: white;
  background: black;
}

.hero-video {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.hero-overlay {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(to top, rgba(0,0,0,0.82), rgba(0,0,0,0.18)),
    radial-gradient(circle at 70% 40%, rgba(255,255,255,0.08), transparent 38%);
}

.hero-content {
  position: absolute;
  left: clamp(24px, 6vw, 96px);
  bottom: clamp(72px, 14vh, 160px);
  z-index: 2;
  max-width: 760px;
}
```

### 5.3 Fixed transparent navigation

```css
.site-header {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 76px;
  z-index: 50;
  display: flex;
  align-items: center;
  padding: 0 clamp(24px, 4vw, 64px);
  color: white;
  background: transparent;
}
```

This creates the effect of the navigation floating above the video.

### 5.4 Overlay text and scrims

Because video backgrounds vary in brightness, text needs protection. This is normally done with:

```text
Gradient overlay
Dark scrim
Text shadow
Local background blur, rarely
```

Preferred solution:

```css
.hero-overlay {
  background: linear-gradient(
    to top,
    rgba(0, 0, 0, 0.85),
    rgba(0, 0, 0, 0.15)
  );
}
```

### 5.5 Stacked full-screen sections

Each major homepage section should be treated as a reusable panel:

```text
HeroPanel
├── mediaType: video | image
├── mediaSrc
├── poster
├── eyebrow
├── title
├── description
├── ctaLabel
└── ctaHref
```

The page becomes a series of panels:

```text
HeroPanel 1: EOS main message
HeroPanel 2: Infrastructure problem
HeroPanel 3: Containerized solution
HeroPanel 4: Hypersonic testing
HeroPanel 5: Orbital access
HeroPanel 6: Final CTA
```

### 5.6 CTA buttons

The CTA should be simple, uppercase and high-contrast.

```css
.cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 48px;
  padding: 0 32px;
  border: 2px solid currentColor;
  color: white;
  text-decoration: none;
  text-transform: uppercase;
  font-weight: 700;
  letter-spacing: 0.04em;
  transition: background 200ms ease, color 200ms ease, transform 200ms ease;
}

.cta:hover {
  background: white;
  color: black;
  transform: translateY(-1px);
}
```

---

## 6. Preferred Technology Stack

### Best practical stack for this project

```text
Framework: Astro or Next.js
Language: TypeScript
Styling: Tailwind CSS or carefully written custom CSS
Animation: Framer Motion, Motion One, or GSAP if needed
Hosting: Cloudflare Pages, Vercel, Netlify, or existing company hosting
Media: MP4 H.264 + optional WebM + poster JPG/WEBP
Forms: Existing backend, HubSpot, Formspree, custom API route, or CRM integration
```

### Best choice if the site is mostly static

```text
Astro + TypeScript + Tailwind CSS
```

Why:

- fast;
- great for marketing sites;
- minimal JavaScript by default;
- easy to deploy;
- easy to structure into reusable components.

### Best choice if the company wants a larger app-like website later

```text
Next.js + TypeScript + Tailwind CSS
```

Why:

- flexible;
- good routing;
- server-side features;
- API routes;
- easy integrations.

### Avoid unless already required

```text
Angular
```

Angular can work, and public scanners have associated SpaceX with Angular in the past, but that does not mean Sidereus should use Angular. For a cinematic marketing homepage, Astro or Next.js is usually simpler.

---

## 7. Media Strategy

The success of this redesign depends more on media quality than on code.

The site needs:

- a strong 8–20 second homepage video loop;
- one poster image for every video;
- mobile-specific crops;
- compressed web-ready MP4 files;
- optional WebM versions;
- fallback images for slow connections;
- dark, high-contrast aerospace visuals;
- product footage, testing footage, CAD renders, launch simulations, or container deployment visuals.

### Recommended media formats

```text
Desktop video: 1920x1080 or 2560x1440 MP4, H.264
Mobile video: 1080x1920 or 720x1280 MP4, H.264
Optional modern format: WebM
Poster image: JPG or WEBP
Maximum loop duration: 8–20 seconds
Audio: none
Autoplay: muted only
```

### Video compression example

```bash
ffmpeg -i source.mov \
  -vf "scale=1920:-2" \
  -c:v libx264 \
  -preset slow \
  -crf 24 \
  -an \
  eos-hero-1080p.mp4
```

For a smaller file:

```bash
ffmpeg -i source.mov \
  -vf "scale=1920:-2" \
  -c:v libx264 \
  -preset slow \
  -crf 28 \
  -an \
  eos-hero-1080p-light.mp4
```

---

## 8. How to Extract or Identify the Existing Homepage Video

### Legal and practical rule

Because this is the company website the user works for, the best method is not to “rip” the public website. The best method is:

```text
Ask for access to the CMS, hosting provider, Git repository, CDN dashboard, or media library.
Download the original asset directly.
```

The public webpage version may be compressed, cropped, renamed, tokenized, segmented, or lower quality. The original asset is better.

### Method A: Browser DevTools / Network

Use this first.

```text
1. Open https://www.sidereus.space/
2. Open DevTools:
   - Mac: Cmd + Option + I
   - Windows/Linux: Ctrl + Shift + I
3. Go to Network.
4. Enable Preserve log.
5. Enable Disable cache.
6. Click the Media filter.
7. Reload the page.
8. Look for requests ending in:
   - .mp4
   - .webm
   - .mov
   - .m3u8
   - .ts
   - .m4s
9. Click the request.
10. Open Headers.
11. Copy Request URL.
12. Open the URL in a new tab.
```

If the file is a direct `.mp4` or `.webm`, it may open directly.

### Method B: Browser DevTools / Elements

```text
1. Open DevTools.
2. Go to Elements.
3. Press Cmd + F / Ctrl + F.
4. Search:
   - video
   - mp4
   - webm
   - source
   - iframe
   - background
   - data-src
   - m3u8
```

Look for:

```html
<video autoplay muted loop playsinline>
  <source src="..." type="video/mp4" />
</video>
```

### Method C: Console snippet for normal video elements

Paste this into the browser console:

```js
[...document.querySelectorAll("video")].map((v, i) => ({
  index: i,
  src: v.src,
  currentSrc: v.currentSrc,
  poster: v.poster,
  autoplay: v.autoplay,
  muted: v.muted,
  loop: v.loop,
  width: v.videoWidth,
  height: v.videoHeight
}));
```

If it returns `[]`, the page may not use a normal `<video>` tag. It may use an iframe, canvas animation, CSS background, WebGL, Lottie, a page-builder component, or delayed JavaScript injection.

### Method D: Search loaded resources from the console

```js
performance.getEntriesByType("resource")
  .map(r => r.name)
  .filter(url => /\.(mp4|webm|mov|m3u8|ts|m4s)(\?|$)/i.test(url));
```

This often catches media URLs that were loaded after page load.

### Method E: Online extractor tools

Online extractors can work **only if** the video is publicly exposed as a normal media URL and not protected by DRM, signed tokens, strict CORS rules, or private CDN settings.

The workflow is usually:

```text
1. Use DevTools to identify the actual .mp4, .webm or .m3u8 URL.
2. Paste that direct media URL into an online downloader/extractor.
3. Download only if you are authorized to use the media.
```

Do not expect online extractors to magically find every video from just the homepage URL. Many modern websites load videos through JavaScript, CDNs, lazy-loading, iframes, or streaming playlists.

Examples of tool categories:

```text
Direct MP4/WebM URL downloaders
M3U8/HLS downloaders
Browser extensions that detect media requests
Developer tools built into the browser
```

### Method F: If the URL is `.m3u8`

A `.m3u8` file is usually an HLS playlist, not a single video file.

If you are authorized to retrieve it, you can often use:

```bash
ffmpeg -i "https://example.com/path/playlist.m3u8" -c copy output.mp4
```

But again, if you work for the company, ask for the original export instead. It will be cleaner and higher quality.

---

## 9. Online Extraction: What Works and What Does Not

### Works well when:

- the file is a direct `.mp4` or `.webm`;
- the video URL is public;
- the file does not require cookies or authentication;
- the CDN allows direct browser downloads;
- the video is not DRM-protected;
- the URL has not expired.

### Often fails when:

- the video is loaded as a `blob:` URL;
- the video uses signed temporary CDN URLs;
- the video uses HLS/DASH segments;
- the site blocks hotlinking;
- the video is inside a third-party iframe;
- the media requires cookies;
- the video is DRM-protected;
- CORS blocks the request;
- the public page does not expose the real asset.

### Best practical route for Sidereus

```text
1. Use DevTools to identify whether the media is MP4, WebM, M3U8, iframe, or canvas.
2. If direct media URL exists, copy it.
3. If authorized, download it or ask the web team for the original.
4. Recompress for web.
5. Use it in the redesign with poster images and mobile fallbacks.
```

---

## 10. Accessibility and Performance Requirements

The final website must not just look cinematic. It must perform well.

### Required performance rules

- Do not autoplay five large videos at once.
- Only play the active/visible video.
- Lazy-load videos below the fold.
- Use poster images.
- Compress video aggressively.
- Use mobile-specific video or image fallback.
- Keep initial JavaScript small.
- Avoid huge animation libraries unless necessary.
- Serve assets through a CDN.

### Intersection Observer video control

Use Intersection Observer to pause videos when off-screen.

```js
const videos = document.querySelectorAll("video[data-autoplay-section]");

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    const video = entry.target;
    if (entry.isIntersecting) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  });
}, { threshold: 0.35 });

videos.forEach(video => observer.observe(video));
```

### Reduced motion support

```css
@media (prefers-reduced-motion: reduce) {
  video {
    display: none;
  }

  .hero {
    background-image: var(--poster-image);
    background-size: cover;
    background-position: center;
  }
}
```

### Accessibility checklist

- Navigation must be keyboard accessible.
- CTA buttons must have visible focus states.
- Text over video must maintain contrast.
- Do not rely only on motion to communicate information.
- Use meaningful page headings.
- Use `aria-label` for mobile menu buttons.
- Provide image alt text when images are content, not decorative backgrounds.

---

## 11. Suggested Visual Identity Direction

### Color palette

```text
Deep black: #050505
Carbon: #101114
Graphite: #1B1D21
Cool white: #F5F7FA
Muted steel: #9EA4AE
Signal blue accent: #6DA8FF
Optional ignition orange accent: #FF7A1A
```

Do not overuse accent colors. The site should feel mostly black, white, graphite and steel.

### Typography direction

Use strong condensed or technical sans-serif fonts, but do not copy SpaceX typography exactly.

Possible options:

```text
Primary: Inter Tight, Space Grotesk, Sora, Manrope, IBM Plex Sans Condensed
Body: Inter, Manrope, IBM Plex Sans
Technical labels: JetBrains Mono or IBM Plex Mono
```

### Layout mood

```text
Large uppercase titles
Short paragraphs
Lots of black space
Precise grid alignment
Thin borders
Minimal icons
Large media panels
```

---

## 12. Suggested Copywriting Direction

The copy should be shorter, sharper and more technical.

### Hero copy option

```text
CONTAINERIZED LAUNCH INFRASTRUCTURE

EOS. ORBITAL ACCESS, DEPLOYED ANYWHERE.

A containerized launch system designed for orbit, hypersonic testing and responsive deployment without traditional launch-pad infrastructure.

DISCOVER EOS
CONTACT US
```

### Problem section

```text
LAUNCH INFRASTRUCTURE IS STILL TOO FIXED.

Traditional launch systems depend on complex ground infrastructure, limited geography and long operational timelines.
```

### Solution section

```text
A LAUNCH SYSTEM BUILT TO MOVE.

EOS is designed around a containerized architecture, enabling faster deployment, simplified logistics and new mission possibilities.
```

### Capability section

```text
ORBITAL ACCESS. HYPERSONIC TESTING. RESPONSIVE MISSIONS.

One system architecture for multiple high-value mission profiles.
```

### Final CTA

```text
BUILDING THE NEXT STANDARD FOR DEPLOYABLE ACCESS TO SPACE.

Explore technology, partnerships or investment opportunities with Sidereus.
```

---

## 13. Component Plan

Recommended components:

```text
components/
├── Header.tsx
├── MobileMenu.tsx
├── HeroSection.tsx
├── MediaPanel.tsx
├── CapabilityGrid.tsx
├── SystemArchitecture.tsx
├── TeamPreview.tsx
├── InvestorStrip.tsx
├── ContactCTA.tsx
├── Footer.tsx
└── VideoBackground.tsx
```

### HeroSection props

```ts
type HeroSectionProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  ctaPrimary?: {
    label: string;
    href: string;
  };
  ctaSecondary?: {
    label: string;
    href: string;
  };
  media: {
    type: "video" | "image";
    src: string;
    poster?: string;
    mobileSrc?: string;
    alt?: string;
  };
  align?: "left" | "center";
};
```

---

## 14. Example File Structure for Claude/Developer

```text
sidereus-redesign/
├── public/
│   ├── images/
│   │   ├── eos-poster.jpg
│   │   ├── eos-container.jpg
│   │   └── team-placeholder.jpg
│   └── videos/
│       ├── eos-hero.mp4
│       ├── eos-deployment.mp4
│       └── hypersonic-testing.mp4
├── src/
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── HeroSection.tsx
│   │   ├── VideoBackground.tsx
│   │   ├── CapabilityGrid.tsx
│   │   ├── ContactCTA.tsx
│   │   └── Footer.tsx
│   ├── pages/
│   │   └── index.astro or index.tsx
│   ├── styles/
│   │   └── global.css
│   └── data/
│       └── homepage.ts
├── package.json
├── tailwind.config.ts
└── README.md
```

---

## 15. Prompt to Give Claude Opus

Use this as the main instruction after uploading the `.skills` file and this brief:

```text
You are helping redesign the Sidereus Space website into a cinematic aerospace landing page inspired by general SpaceX-style web techniques, without copying SpaceX assets, code, branding, wording or exact layout.

Use the provided redesign brief and .skills file as binding design and implementation guidance.

Build a polished homepage prototype with:
- fixed transparent header;
- full-screen autoplay muted video hero;
- fallback poster images;
- stacked cinematic full-viewport sections;
- overlay text and dark gradient scrims;
- short uppercase aerospace copy;
- CTA buttons;
- responsive mobile layout;
- accessible navigation;
- footer links;
- reusable components;
- performance-conscious video loading.

Use placeholder local media paths such as /videos/eos-hero.mp4 and /images/eos-poster.jpg. Do not invent claims beyond the provided Sidereus positioning. Do not scrape or copy third-party assets.

Preferred stack: Astro or Next.js with TypeScript and Tailwind CSS. Choose Astro if building a static marketing homepage. Choose Next.js if adding app-like routing or API features.

Prioritize visual quality, clean code, reusable components, and a premium aerospace feel.
```

---

## 16. Final Recommendation

The previous generic SpaceX-style `.md` and `.skills` files were useful, but they are no longer enough by themselves. They should be replaced or supplemented with Sidereus-specific files.

Why:

- The target is now known: Sidereus.
- The product is now known: EOS.
- The homepage message is now known: containerized launch system for orbit and hypersonic flight.
- The redesign needs product-specific structure, not just generic SpaceX-style sections.
- Claude will do a better job with a concrete content hierarchy, exact design intent, component plan and copy direction.

Use this v2 document plus the Sidereus `.skills` file as the main input for Claude.

