# Krashen ESL Bot MVP

A text-first MVP for independent ESL tutors. Students practice between lessons, and the tutor gets simple insight for the next lesson.

## Local Demo

```bash
npm install
npm run build
npm run start
```

Open:

- `http://localhost:3000/teacher/dashboard`
- `http://localhost:3000/student/maya/chat`
- `http://localhost:3000/pilot`

## Deploy to GitHub Pages

1. Create a public GitHub repo, for example `krashen-esl-bot`.
2. Push this project to the repo.
3. In GitHub, open `Settings` -> `Pages`.
4. Under `Build and deployment`, choose `Deploy from a branch`.
5. Choose the `gh-pages` branch and `/ (root)`.
6. Save.

Your public demo link will look like:

```text
https://YOUR-GITHUB-USERNAME.github.io/krashen-esl-bot/
```

For this repository, the demo branch is built with:

```bash
GITHUB_PAGES=true NEXT_PUBLIC_BASE_PATH=/esl-bot npm run build
```

## Demo Flow for a Non-Technical ESL Tutor

1. Open `/pilot`.
2. Follow the 3-minute demo script.
3. Show Dashboard -> Maya Profile -> Student Chat -> Weekly Report.
4. Ask whether they would test it with 2-5 real students for 30 days.

## Notes

- No paid AI API is required for this MVP.
- Chat state is stored in the browser with `localStorage`.
- This version is for validation before adding Supabase, login, real student invite links, and API-backed AI chat.
