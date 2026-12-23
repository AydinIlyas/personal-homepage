# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Recruiters and engineers arriving from Ilyas Aydin's LinkedIn profile, often on a phone and between other tasks. Their job: decide quickly whether this is someone to talk to.

## Product Purpose

The personal homepage of Ilyas Aydin, Software Engineer. Within 10 seconds a visitor should understand who he is and what he builds, then view his projects or contact him. He is open to permanent roles, freelance work and networking, with no priority between them.

## Positioning

Full-stack developer (Java/Spring Boot & React) with over three years of experience on backend systems for FinTech projects, including foreign exchange trading applications for Garanti Bank, Odea Bank and Hayat Bank.

## Operating Context

- Entry point is the LinkedIn profile, so the visitor has already seen a name and a job title.
- The site is bilingual: English (default) and German. Turkish may follow; it appears in the language switch only once all its texts exist.

## Capabilities and Constraints

- Sections in order: Hero, Profile, Experience, Projects, Skills, Education, Certificates & Courses, Languages, Contact.
- Each data model lives in one place, separate from the layout. Every text is stored per language (en, de, optional tr).
- Optional fields that are empty are left out; the design must look complete without project images and links.
- Must be fast, readable on phones and respect `prefers-reduced-motion`.
- No skill percentages or skill bars.
- Open: production domain (needed for absolute link-preview and language-alternate URLs), project images and links, Turkish texts.

## Brand Commitments

- Name: Ilyas Aydin. Title: Software Engineer.
- Buttons: "View my projects" / "Meine Projekte ansehen" and "Contact me" / "Kontakt aufnehmen".
- Requested by the owner: modern and futuristic, one memorable animated hero, bold typography, subtle GSAP scroll animations, and no neon or purple-gradient look.

## Evidence on Hand

- All facts and texts: `homepage-brief.md`. It is the only source for facts about Ilyas.
- Portrait: `src/assets/My-Photo.jpg`.
- Campuson is presented as a 2025 university team project. Never describe it as live or launched, and never mention users or release status.
- The client banks may be named in text only: no logos, no implied endorsement.
- There are no testimonials, metrics or project screenshots. Do not fabricate them.

## Product Principles

1. Clear within 10 seconds: who he is and what he builds come first.
2. Real evidence only; a missing fact stays missing.
3. Projects and contact are always easy to reach.
4. Speed and readability come before effects.
5. Both languages are equals: neither is a reduced version of the other.
