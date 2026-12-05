# Project guide

Shiksha Path is a free educational resource built on the TanStack Start basic scaffold, with React and TypeScript.

## Architecture

- `src/routes/index.tsx`: homepage, class and board selectors, subject navigation, lesson library, accessible Radix notes/quiz dialog, and resource links.
- `src/lib/learning.ts`: typed original bilingual lesson content and quiz answer explanations. Mathematics has grade-specific starter concepts; other subjects have foundation and intermediate concept lessons.
- `src/components/study/Class10Study.tsx`: Class 10 board/course filters, chapter guides, MCQ answers, scored practice tests, official paper links, and printable study packs.
- `src/lib/class10.ts`, `src/lib/class10-language.ts`, `src/lib/class10-questions.ts`: original Class 10 revision content and shared core/foundation question banks. Preserve the explicit distinction between revision notes and literature reading guides.
- `public/study-sources/` and `docs/class10-sources.md`: unmodified official 2026–27 syllabus PDFs and source provenance. Do not describe shared practice banks as complete course-specific board papers.
- `src/routes/__root.tsx`: document shell and social metadata.
- `src/styles.css`: responsive visual system, mobile navigation, dialogs, and print styles.
- `public/`: static assets. Hero illustration is a code-native inline SVG in the home route.

Use functional React components and typed lesson data. Preserve accessible labels, keyboard focus styles, reduced motion, and responsive behavior. Keep all learning resources free. Board selectors supply learning context; lessons are shared concepts, not a claim of exact textbook alignment. Clearly label content scope and link only to authentic official exam resources.

No database is necessary for this version. Quiz state is ephemeral React state and resets on a new session. Future persisted features must use Netlify storage primitives. No build or local validation commands were run during initial creation, as the platform handles validation.
