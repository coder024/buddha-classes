# BUDDHA CLASSES: buddhaclasses.com

Next.js 16 + TypeScript + Tailwind CSS v4, exported as a **fully static site** (fast on mobile networks, free to host on Render).

## Run locally
```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static output in ./out
```

## Edit content
| What | Where |
|---|---|
| Phone, address, domain, form endpoint | `lib/site.ts` |
| Batch timings (Morning / Evening) | `lib/site.ts` → `BATCHES` |
| Mentor names, bios, photos | `components/Mentors.tsx` |
| Exam syllabus tabs | `components/ExamGuide.tsx` |
| Quiz questions | `components/Quiz.tsx` |
| Gallery photos & captions | `components/Gallery.tsx` |
| Photos | `public/images/`: replace the `.svg` placeholders with `.jpg`/`.webp` and update the paths |

## ⚠️ Before going live
1. **Phone number**: the brief gave `+91 72070533377` (11 digits). Indian mobiles are 10 digits. Fix `phoneDisplay` and `phoneDigits` in `lib/site.ts`; this one change updates call buttons, WhatsApp links and the form.
2. **Batch timings** in `lib/site.ts` are sample values.
3. Replace the placeholder photos and the Faculty Member 2 / 3 names.
4. Check the exam question counts in `ExamGuide.tsx` against the latest official notification.

## Admission form
The form opens WhatsApp with a pre-filled message to the institute (no server needed).
To also receive enquiries by email, create a free form at formspree.io and paste its endpoint into `formEndpoint` in `lib/site.ts`.

## Deploy on Render
1. Push this folder to a GitHub repo.
2. Render Dashboard → **New → Blueprint** → choose the repo. `render.yaml` sets up everything: build command, `./out` publish folder, headers, domains.
3. DNS at your domain registrar:
   - `buddhaclasses.com` → **A** record → Render's IP shown in the dashboard (currently `216.24.57.1`)
   - `www.buddhaclasses.com` → **CNAME** → `buddha-classes.onrender.com`
4. Render issues HTTPS certificates automatically once DNS resolves.
