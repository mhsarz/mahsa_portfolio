# Mahsa Barzegar — Academic Portfolio

Personal portfolio for master's and job applications: research at the
Virtual Reality & Perception Lab (York University), education, awards,
skills and contact. Built with React + Vite, based on the Figma Make design.

## Updating the content

**All text lives in [`src/content.ts`](src/content.ts).** You can edit it directly
on GitHub (open the file → pencil icon → "Commit changes"); the site redeploys
automatically.

- Leave a value as `""` (or a list as `[]`) and it is **hidden** on the site,
  so nothing unfinished ever shows.
- The **Projects** section and its menu link appear automatically once you add
  your first project to `projects`.
- **CV and photo:** upload the files into the [`public/`](public) folder, then set
  `profile.cv` (e.g. `"Mahsa-Barzegar-CV.pdf"`) and `profile.photo`
  (e.g. `"mahsa.jpg"`). The "Download CV" buttons only show once `cv` is set.

### Still to fill in

- [ ] CV PDF and portrait photo
- [ ] RA start date (`lab.startDate`)
- [ ] Two research projects (`researchProjects`)
- [ ] One sentence on master's research goals (`researchInterests.graduateGoal`)
- [ ] Expected graduation and GPA (`education`)
- [ ] Award years (`awards`); confirm Dean's Honour Roll
- [ ] Email, LinkedIn, GitHub (and Google Scholar, if you have one) (`contact`)
- [ ] Confirm coursework and skills lists match what you have actually done

## Publishing (GitHub Pages)

1. Merge into `main`.
2. In the repository: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Every push to `main` then publishes the site at
   `https://mhsarz.github.io/mahsa_portfolio/`.

## Running locally

```bash
npm install
npm run dev
```
