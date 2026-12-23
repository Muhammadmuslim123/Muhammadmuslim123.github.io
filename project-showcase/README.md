# Muhammad Muslim · Project showcase

## Linux security research · SSH and HTTP honeypot

For my cybersecurity bachelor’s project, I built a Docker-based environment to observe activity directed at simulated SSH and HTTP services. The system captures security events, stores them in Elasticsearch, and makes them available for inspection in a React dashboard. The dashboard exposes raw event details so a reviewer can check what an alert or summary is based on.

The research question was what a decoy could reveal about activity aimed at internet-facing services. I worked on the sensors, event pipeline and dashboard, and analysed the collected events for the project report. Findings describe traffic observed by the decoys, with the limits of that setup in mind.

[Public source and architecture](https://github.com/Muhammadmuslim123/PoohsHoneyPot)

## OffSec Coach · OSCP study tool

I built a local desktop app for managing authorised security lab sessions over several days. It groups notes and milestones in a timeline and keeps track of where a learner stopped. The stack is Electron, React, TypeScript and SQLite. I added opt-in capture integrations, local storage and redaction so a review can use a small amount of relevant evidence.

![OffSec Coach showing an empty study session, without lab details](assets/offsec-coach.webp)

## Naswari Shell · Kali Linux desktop

I use a custom Hyprland and Quickshell desktop on my main Kali machine. I adapted the upstream Caelestia shell, added controls and automation, and worked on startup, service recovery and display behaviour. I also prepared a portable setup and tested it in an isolated Hyprland session.

![Naswari Shell dashboard controls](assets/naswari-shell.webp)

## Autero.lt · Auto parts storefront

I built a test storefront for a Lithuanian auto parts business. A Node.js supplier integration populated the catalogue. The storefront supports part-number lookup, vehicle fitment, stock display and fit-check requests. The screenshot shows the local staging design.

![Autero local storefront preview](assets/autero.webp)

## Perkuauto.eu · Scrap-car enquiry prototype

I built a responsive prototype for people looking to sell an old, damaged or non-running car. It includes a Lithuanian and English interface, local form validation and a step-by-step explanation of the service. In this demo, form data stays on the page.

[Browse static demo source](perkuauto-demo/) · [Open the HTML source](perkuauto-demo/index.html)

![Perkuauto interface and introductory copy](assets/perkuauto.webp)

## Erospot · WordPress store operations

I worked on the storefront and checkout for a WordPress and WooCommerce shop hosted on OVH. The work included checking the checkout after updates, preparing backups before releases and testing changes across mobile and desktop. This case study describes the work from the project.
