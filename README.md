# Veylo website

Marketing site and interactive demo dashboard for **Veylo**, the AI operations manager for independent creative agencies.

**More making. Less managing.**

Built with Next.js 15 (App Router) and TypeScript, styled with Tailwind CSS 4. Scroll animation uses GSAP with ScrollTrigger, and icons come from Lucide.

## Pages

| Route | What it is |
| --- | --- |
| `/` | Homepage. It has five parts:<br>• the hero: ambient video, the dashboard set between sky and meadow, parallax depth<br>• the problem section, with messages that sort themselves<br>• the scroll-driven "Into the Open" film<br>• the feedback-to-tasks demo<br>• capabilities, how it works, use case, benefits calculator, integrations, early access, FAQ |
| `/product` | The four capabilities in depth, "Veylo is / is not", human oversight |
| `/how-it-works` | An interactive three-stage walkthrough and the planned early-access onboarding |
| `/integrations` | Planned integrations, each clearly marked as not live, plus a "what should come first" vote |
| `/pricing` | Early access by invitation (no prices), a fit check, the application form and an FAQ |
| `/sign-in` | Sign-in screen. It states plainly that accounts open with early access |
| `/dashboard` | Demonstration workspace for a fictional studio, with the full workflow (below) |

### The dashboard workflow

The dashboard runs this workflow from start to finish:

1. A client message arrives.
2. Veylo extracts the actions in it.
3. The founder reviews them and unticks any that aren't wanted.
4. The founder approves or rejects.
5. The workspace updates.

It also covers every state the brief asked for:

- **Loading:** shown while a message is being read.
- **Error:** the voice note fails the first time, then works on retry.
- **Empty:** shown once the inbox is clear.
- **Success:** confirmation toasts after each action.

**Everything is demonstration only.** There is no backend, no real AI call, no authentication and no live integration, and the interface says so wherever it matters.

## Run it locally

You need Node.js 18.18 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # production build
```

## Deploy on Vercel

1. Push this folder to a GitHub repository, with the files at the root of the repo.
2. In Vercel, choose **Add New → Project** and import the repository. Vercel detects Next.js on its own, so no settings are needed.
3. Optional: set the environment variable `NEXT_PUBLIC_SITE_URL` to your final address, for example `https://veylo.vercel.app`. The canonical links, sitemap and social previews use it.

## Structure

```
public/
  brand/        Original Veylo wordmark, white and black (used unmodified)
  images/       Supplied photography (WebP)
  video/        Living Landscape hero loop and posters
  frames/       Into the Open sequence: 72 frames packed into 6 sheets for scroll playback
src/
  app/
    (site)/     Marketing pages sharing the header, footer and motion layer
    dashboard/  Demo dashboard (own full-screen layout)
    sign-in/    Sign-in screen (own layout)
    layout.tsx  Fonts, metadata, theme colour
    globals.css Brand tokens (Tailwind @theme) and shared component classes
    sitemap.ts, robots.ts, icon.png, opengraph-image.jpg
  components/
    Motion.tsx  All scroll choreography (GSAP + ScrollTrigger), opt-in via data attributes
    Words.tsx   Word-by-word headline reveal and line-by-line paragraph light-up
    home/       Hero, problem chips, scroll film, solution demo, capabilities, calculator
    pages/      Stepper, vote, fit check, sign-in form
    dashboard/  The demo workspace
```

## Brand

| Token | Value |
| --- | --- |
| Forest Ink | `#14271D` |
| Meadow | `#78954A` |
| Fresh Growth | `#DCEBBA` |
| Open Sky | `#C5DFE7` |
| Cloud White | `#F7F8F4` |
| Carbon | `#141614` |

Type is Instrument Serif for display and Geist for body text and the dashboard.

## Motion and accessibility

Pages opt into motion through data attributes on elements:

- `data-words`: headline words rise into view
- `data-lit`: paragraphs light up line by line
- `data-reveal` and `data-stagger`: sections and lists fade and cascade in
- `data-clip` and `data-parallax`: photos unclip and drift
- `data-marquee`: the word band slides with scroll
- `data-big`: the footer wordmark rises

**Reduced motion:** with `prefers-reduced-motion` on, nothing animates. The hero video is hidden, and the scroll film becomes a still image with its final line.

**Without JavaScript:** all content stays visible.

**Accessibility:**
- semantic landmarks and real buttons and links
- keyboard tabs that move with the arrow keys
- visible focus rings
- `aria-live` on changing results
- alt text on content images

## Assets

The supplied files were prepared like this:

- `veylo-02-meadow-foreground.webp` came on a white background and was cut out to transparency, so the dashboard can sit between sky and meadow.
- `veylo-03-winding-path.webp` is a crop of the misty-valley photograph. Replace it with the original Winding Path image when available, using the same file name.
- `icon.png` is the "v" cropped from the original wordmark on Forest Ink. It is not redrawn.
