# Homepage redesign brief
 
## Goal
Replace the current look of my homepage and its fictional content with my real content below.
 
## Keep
- Nothing from the current content: its bio, jobs, projects, stats, skills, social links and email are all fictional. Remove them and use only the content below.
 
## My content and data models
_Source: my CV, LinkedIn and my own notes. Anything in [brackets] is still open._
 
Rules for Claude:
- This section is the only source for facts about me. Do not carry over or invent bios, jobs, projects, numbers or testimonials.
- Never show anything in [brackets] on the page, leave out sections that have no entries, and list what is missing at the end.
- Keep each data model in one place, separate from the layout, so I can add or change entries without touching the design.
- The client banks may be named in text. Do not use their logos or imply they endorse me.
 
### Languages of the site
- English (default) and German, with a visible language switch. Use the EN and DE texts below.
- Store every text per language (en, de, optional tr), so Turkish can be added later. Show Turkish in the switch only once its texts exist.
- Set the correct `lang` attribute for each version. Names, tech terms and dates are shared.
 
### About the site
- What it is for: personal homepage of Ilyas Aydin, Software Engineer
- Who visits it: recruiters and engineers arriving from my LinkedIn profile
- What visitors should do: understand within 10 seconds who I am and what I build, then view my projects or contact me
- Open to: permanent roles, freelance work and networking, with no priority between them
 
### Page sections, in order
| # | EN | DE | Shows |
|---|---|---|---|
| 1 | (Hero) | (Hero) | see below |
| 2 | Profile | Profil | Profile text |
| 3 | Experience | Berufserfahrung | Job |
| 4 | Projects | Projekte | Project, Campuson first |
| 5 | Skills | Technische Kenntnisse | SkillGroup |
| 6 | Education | Studium | Education |
| 7 | Certificates & Courses | Zertifikate & Kurse | Certificate |
| 8 | Languages | Sprachen | Language |
| 9 | Contact | Kontakt | Contact |
 
Hero:
- Name: Ilyas Aydin
- Title: Software Engineer
- Subline EN: Full-stack developer (Java/Spring Boot & React)
- Subline DE: Full-Stack-Entwickler (Java/Spring Boot & React)
- Button to projects: EN "View my projects", DE "Meine Projekte ansehen"
- Button to contact: EN "Contact me", DE "Kontakt aufnehmen"
 
### Data model: Contact
Fields: type, value, public (yes/no). Show only entries with public = yes.
 
- Email | ilyas.aydin.ce@gmail.com | yes
- GitHub | https://github.com/[username] (placeholder) | no, until the real link is here
- LinkedIn | [URL] | no, until the real link is here
 
### Text: Profile
EN: Full-stack developer (Java/Spring Boot & React) with a strong focus on cloud-native applications, data integration and microservice architectures. Over three years of experience developing backend systems for FinTech projects. Passionate about clean code, automation and scalable cloud solutions. Particularly interested in advancing data-driven systems and modern connected-vehicle technologies.
 
DE: Full-Stack-Entwickler (Java/Spring Boot & React) mit starkem Fokus auf Cloud-native Anwendungen, Datenintegration und Microservice-Architekturen. Über drei Jahre Erfahrung in der Entwicklung von Backend-Systemen für FinTech-Projekte. Leidenschaft für sauberen Code, Automatisierung und skalierbare Cloud-Lösungen. Besonders interessiert an der Weiterentwicklung datengetriebener Systeme und moderner Connected-Vehicle-Technologien.
 
### Data model: Job
Fields: role, company, country, start, end (empty = present / heute), note (optional), highlights (list). Newest first.
 
**Entry 1**
- role: EN Full-Stack Developer (Java/React) | DE Full-Stack-Entwickler (Java/React)
- company: 32 Bit Bilgisayar Hizmetleri San. ve Tic. Ltd. Şti.
- country: EN Türkiye | DE Türkei
- start: 08/2023
- end: (empty)
- note EN: Part-time during my studies, full-time during semester breaks, permanent full-time since 07/2025
- note DE: Teilzeit während der Studienzeit, Vollzeit in den Semesterferien, seit 07/2025 in Vollzeit angestellt
- highlights EN:
  - Developed and optimized foreign exchange trading applications for Garanti Bank, Odea Bank and Hayat Bank with Spring Boot (backend) and React TypeScript (frontend)
  - Built an auditing and monitoring system with AOP, RabbitMQ and dashboards for centralized error analysis and runtime monitoring
  - Introduced Micrometer Tracing (trace/span IDs) and extended the Spring Cloud Config Server with runtime updates (@RefreshScope)
  - Implemented secure session management with WebSocket authentication (Bearer) and a Hazelcast connection manager
  - Enhanced admin features (monitoring, bug fixes, usability improvements)
  - Work in an agile Scrum team, actively contributing to sprint planning, reviews and retrospectives
- highlights DE:
  - Entwicklung und Optimierung von Devisenhandelsanwendungen für Garanti Bank, Odea Bank und Hayat Bank mit Spring Boot (Backend) und React TypeScript (Frontend)
  - Aufbau eines Auditing- und Monitoring-Systems mit AOP, RabbitMQ und Dashboards zur zentralen Fehleranalyse und Laufzeitüberwachung
  - Einführung von Micrometer Tracing (Trace-/Span-IDs) und Erweiterung des Spring Cloud Config Servers um Runtime-Updates (@RefreshScope)
  - Umsetzung eines sicheren Session-Managements durch WebSocket-Authentifizierung (Bearer) und Hazelcast-Connection-Manager
  - Weiterentwicklung von Admin-Funktionalitäten (Monitoring, Bugfixes, Usability-Verbesserungen)
  - Mitarbeit im agilen Scrum-Team mit aktiver Beteiligung an Sprint Planning, Reviews und Retrospektiven
 
### Data model: Project
Fields: title, period, context, summary, features (list, optional), my role (list, optional), tech (list), image (optional), link (optional). Leave out optional fields that are empty. The design must look complete without images and links; I will add them later.
 
**Entry 1: Campuson**
- period: 2025
- context: EN University team project | DE Teamprojekt im Studium
- summary EN: A social media platform inspired by apps like Instagram, with a Spring Boot backend and a React Native mobile app.
- summary DE: Eine Social-Media-Plattform nach dem Vorbild von Apps wie Instagram, mit Spring-Boot-Backend und mobiler App in React Native.
- features: EN Messaging, posts, stories | DE Nachrichten, Beiträge, Storys
- my role EN:
  - Led the project and worked hands-on on the backend and mobile app
  - Provisioned the DigitalOcean Droplet, built the Kubernetes setup and configured the VPN
- my role DE:
  - Leitung des Projekts und aktive Entwicklung von Backend und mobiler App
  - Bereitstellung des DigitalOcean Droplets, Aufbau der Kubernetes-Umgebung und Einrichtung des VPN
- tech: Spring Boot, React Native, Kafka, WebSocket, Kubernetes, DigitalOcean
- image: (later)
- link: (none for now, the repository is private)
- wording: present it as a 2025 university project. Do not describe it as live or launched, and do not mention users or its release status.
 
**Entry 2: CVQS**
- period: 05/2023 – 07/2023
- context: Sakarya University
- summary EN: A sample microservices project built with Spring Boot for tracking vehicle errors. Each service is responsible for a specific function and communicates with the others through RESTful APIs.
- summary DE: Ein Microservices-Beispielprojekt mit Spring Boot zur Erfassung von Fahrzeugfehlern. Jeder Service übernimmt eine bestimmte Funktion und kommuniziert über RESTful APIs mit den anderen.
- my role: EN Solo project, designed and developed on my own | DE Einzelprojekt, eigenständig konzipiert und entwickelt
- tech: Spring Boot, Hibernate, REST APIs, [3 more skills listed on LinkedIn]
- image: (later)
- link: (none for now)
 
### Data model: SkillGroup
Fields: name, skills (list). Show no percentages or skill bars.
 
- EN Programming languages | DE Programmiersprachen: Java (EN main focus, DE Schwerpunkt), TypeScript, JavaScript; EN basic knowledge, DE Grundkenntnisse: C++, C#, Python, C
- Frameworks & Messaging: Spring Boot, Hibernate, Spring Cloud, React, REST APIs, WebSockets, RabbitMQ, Hazelcast, Kafka, Redis
- EN Databases | DE Datenbanken: PostgreSQL, MSSQL, MySQL; EN SQL programming, database design, SQL queries; DE SQL-Programmierung, Datenbankdesign, SQL-Abfragen
- DevOps & Cloud: Git, Docker, Kubernetes (k3s), AWS (S3), Linux, CI/CD (GitLab, GitHub Actions)
- Observability: Micrometer Tracing, AOP auditing, EN centralized logging, DE zentrales Logging (RabbitMQ), Dashboards
- Testing: JUnit 5, Mockito
 
### Data model: Education
Fields: degree, school, country, start, end, grade (optional).
 
- Bachelor of Science – Computer Engineering | Sakarya University | EN Türkiye, DE Türkei | 08/2021 | 06/2025 | EN Final grade: 1.5 (very good, German scale), DE Abschlussnote: 1,5 (sehr gut)
 
### Data model: Certificate
Fields: title, issuer, year, type (award or course). Awards first, then newest first.
 
- EN 1st place at Sakarya University, CodeMasters Competition 2023; DE 1. Platz an der Sakarya University beim CodeMasters Wettbewerb 2023 | OBSS | 2023 | award
- Machine Learning Specialization (Andrew Ng) | Coursera | 2023 | course
- Data Structures and Algorithms: Deep Dive Using Java | Udemy | 2022 | course
- Complete C# Masterclass | Udemy | 2021 | course
 
### Data model: Language
Fields: name, level.
 
- EN German, native | DE Deutsch, Muttersprache
- EN Turkish, native | DE Türkisch, Muttersprache
- EN English, B2 | DE Englisch, B2
 
## Look and feel
- Modern and futuristic
- One memorable animated hero
- Bold typography
- Subtle scroll animations with GSAP
- Avoid the usual neon and purple gradient look
 
## Requirements
- Keep it fast
- Readable on phones
- Respect `prefers-reduced-motion`
 
## Check before finishing
- Use `playwright-cli` to check the page at 390px and 1440px wide
- Fix what looks wrong
 