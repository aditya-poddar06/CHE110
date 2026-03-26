# 🌍 The Air We Breathe

> *"The air you breathe is silently changing your life."*

An immersive, scroll-driven data story about the air pollution crisis — built with vanilla JavaScript, Three.js, GSAP, and Chart.js. No frameworks. No fluff. Just a raw, honest look at one of the most underdiscussed emergencies of our time.

**[Live Demo](#)** &nbsp;|&nbsp; **[Report a Bug](#)** &nbsp;|&nbsp; **[Suggest a Feature](#)**

---

## What Is This?

Every year, 7 million people die from breathing polluted air. That's more than HIV, malaria, and tuberculosis combined. Yet it barely makes the news.

This project is a scrollable, animated web experience that takes you through the crisis chapter by chapter — from the molecular science of what pollution actually does to your body, to real-time AQI data for cities around the world, to a focused deep-dive on India, where 17 of the world's 30 most polluted cities are located.

At the end, you earn a **Certificate of Awareness** — not as a gimmick, but as a small nudge toward caring.

---

## Features

- **Animated 3D Globe** — A Three.js-powered Earth rendered in the hero section, setting the tone before you scroll a single pixel
- **Past / Present / Future Timeline** — A scroll-pinned canvas animation that walks you through the 1970s, today, and a projected 2050 if nothing changes
- **7 Story Chapters** — Each section has its own 3D backdrop scene (floating molecules, factory exhaust, traffic flows, and more), animated with GSAP ScrollTrigger
- **Live AQI Lookup** — Real-time air quality data for any city in the world, powered by the World Air Quality Index API, complete with a visual gauge and pollutant breakdown
- **Interactive Charts** — Chart.js visualizations covering global PM2.5 levels, India's worst-hit cities, pollution sources, and health impacts by disease category
- **Animated Counters** — Numbers that count up as you scroll into view, because raw stats hit harder when you watch them build
- **Certificate Generator** — Enter your name, generate a personalized Certificate of Awareness, and download it as a password-protected PNG

---

## Tech Stack

| Layer | Tools Used |
|---|---|
| 3D Rendering | [Three.js r128](https://threejs.org/) |
| Scroll Animations | [GSAP 3.12 + ScrollTrigger](https://gsap.com/) |
| Charts | [Chart.js 4.4](https://www.chartjs.org/) |
| Fonts | Inter + Outfit via Google Fonts |
| Data Sources | WHO, IQAir, IHME Global Burden of Disease |
| Language | Vanilla HTML, CSS, JavaScript (no build tools) |

---

## Project Structure

```
the-air-we-breathe/
├── index.html       # Full page structure and all section markup
├── style.css        # All styling, animations, and responsive layout
├── script.js        # Core engine: globe, timeline, charts, counters, AQI, certificate
└── scenes.js        # 3D section backdrop scenes (molecules, factory, traffic, etc.)
```

---

## Getting Started

No build tools. No npm install. Just clone and open.

```bash
git clone https://github.com/your-username/the-air-we-breathe.git
cd the-air-we-breathe
```

Then open `index.html` in your browser. That's it.

If you want a local dev server with live reload, you can use:

```bash
npx live-server
# or
python3 -m http.server 8080
```

---

## The Story, Chapter by Chapter

| Chapter | Title | What It Covers |
|---|---|---|
| 01 | The Invisible Killer | PM2.5, NO2, SO2, Ozone, CO, and Lead — what they are and what they do to you |
| 02 | The Global Scale | 7M annual deaths, WHO limit comparisons, global PM2.5 chart |
| Live | Check Your City | Real-time AQI lookup for any city worldwide |
| 03 | India's Urban Reality | Why India is the epicenter, city-by-city PM2.5 breakdown |
| 04 | What's Causing This | Transportation, industry, agriculture, household sources with animated bars |
| 05 | The Human Cost | Health impacts by category, years of life lost, economic burden |
| 06 | There Is a Way Forward | EVs, green energy, sensor networks, regulation, public awareness |
| End | Certificate of Awareness | Generate and download your personal certificate |

---

## Live AQI Feature

The live AQI lookup is powered by the [World Air Quality Index Project API](https://waqi.info/). To use this feature with your own API key:

1. Get a free token at [aqicn.org/data-platform/token](https://aqicn.org/data-platform/token/)
2. In `script.js`, find the `initAQI()` function and replace the token value

Quick-search buttons are pre-loaded for Delhi, Mumbai, Beijing, London, New York, and Tokyo.

---

## Data Sources

All statistics are sourced from peer-reviewed research and established international organizations:

- **WHO** — Global air quality guidelines and mortality estimates
- **IQAir** — City and country-level PM2.5 rankings
- **IHME Global Burden of Disease** — Cause-specific death counts and DALYs

---

## Contributing

Found a bug? Have a suggestion? Want to add more cities or a new chapter? Pull requests are genuinely welcome.

1. Fork the repo
2. Create your branch: `git checkout -b feature/your-idea`
3. Commit your changes: `git commit -m "Add your message here"`
4. Push to the branch: `git push origin feature/your-idea`
5. Open a Pull Request

---

## Why I Built This

Air pollution doesn't look like a crisis. It's invisible. It's gradual. And it disproportionately affects people who have the least ability to move or protect themselves.

This project started as a way to communicate what the data actually means in human terms. Not just charts, but a story you move through. Not just numbers, but lives.

If one person finishes scrolling and thinks differently about the air they breathe, or the policies they support, or the city they live in, then this was worth building.

---

## License

MIT License. Use it, fork it, build on it.

---
