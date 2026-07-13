# Momo Alaradi — Full-Stack Portfolio

[![CI](https://github.com/alaradim95-cyber/momo-portfolio-site/actions/workflows/ci.yml/badge.svg)](https://github.com/alaradim95-cyber/momo-portfolio-site/actions/workflows/ci.yml)

A focused portfolio for Mohamed “Momo” Alaradi, presenting verified work from the SkillsUnion × Tamkeen software-engineering programme.

**Live site:** [momo-alaradi-portfolio.alaradi-m95.chatgpt.site](https://momo-alaradi-portfolio.alaradi-m95.chatgpt.site)

The site leads with [TaskFlow](https://github.com/alaradim95-cyber/taskflow-capstone), a full-stack React, Spring Boot, PostgreSQL, and Docker capstone, then connects it to selected Java, web, mobile, Firebase, and CI/CD projects.

## What the site shows

- Real TaskFlow desktop evidence
- Verified TaskFlow test and security-check results
- Six selected projects with direct repository links
- A concise account of Momo’s working style and technical toolkit
- Responsive layout, keyboard focus states, and reduced-motion support

## Run locally

Requires Node.js `>=22.13.0`.

```bash
npm install
npm run dev
```

## Verify

```bash
npm run lint
npm test
npm audit
```

`npm test` creates the production build and runs server-render checks against the finished portfolio. The dependency tree currently audits with zero known vulnerabilities.

## Project structure

```text
app/        Portfolio page, metadata, and styling
public/     Verified TaskFlow screenshots
tests/      Production-render checks
worker/     Sites-compatible runtime entry point
```

## Built with

Next.js-compatible React, TypeScript, Tailwind CSS, Vinext, Vite, and Cloudflare tooling. Deployment is managed through OpenAI Sites.

## Portfolio links

- [Live portfolio](https://momo-alaradi-portfolio.alaradi-m95.chatgpt.site)
- [GitHub profile](https://github.com/alaradim95-cyber)
- [TaskFlow capstone](https://github.com/alaradim95-cyber/taskflow-capstone)
