# Lalith Thota: portfolio

Next.js (App Router), TypeScript, Tailwind, motion, three / React Three Fiber.

The idea: Lalith stands in front of the PepsiCo drinks wall, and each role he's going for is a can. Open one and you get a full profile for that role.

- `npm run dev` to work on it. `npm run build` writes the finished site to `out/`.
- Live at https://laliththota2027-cmyk.github.io/. Every push to `main` rebuilds and publishes it (`.github/workflows/publish.yml`); if a check fails, the last good version stays up.
- Pages: `/`, `/founders-office`, `/people-and-culture`, `/general-management`, the résumé chooser at `/resume`, one page per résumé under it, and case stories at `/work/<slug>`.

## Where to change things

- `src/content/profile.ts`: the three roles (headline, skills with proof, asks, path, first 90 days), phone, email and availability. The cans' labels are printed from the same data.
- `src/content/work.ts`: case stories. `src/content/record.ts`: bio, experience, awards.
- `src/content/resumes.ts`: both résumés. After changing one, open its page, print it to A4 PDF and replace the file in `public/resume/`.
- `src/components/beyond.tsx`: travel, reading, upskilling and badminton. Photos are in `public/photo/`, the ride clip in `public/video/`.
- `src/content/ask.ts`: the "Ask me anything" box. Every answer is written in advance, and typed questions are matched to the closest one by its keywords. Nothing is generated live.
- `src/content/automation.ts`: the HRX demo's sample data.
- `src/lib/can.ts`: how a can is drawn. `src/components/wall.tsx` and `wall-material.ts`: the 3D wall.

Every number should be one Lalith can back up. War of Wits figures come from a case on a fictional company; HRX scores are sample data.
