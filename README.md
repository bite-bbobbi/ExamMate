# ExamMate

A responsive, client-side Chemistry quiz website built with HTML, CSS, and JavaScript.

## Features
- Choose quiz difficulty: Easy, Medium, or Hard
- Choose 5, 10, or 20 questions
- Multiple-choice questions with four options
- Question progress indicator and previous/next navigation
- Automatic grading and score calculation
- Answer explanations and wrong-answer review
- Retry all questions or retry incorrect answers
- Responsive layout for desktop and mobile

## Run locally
1. Download or clone this repository.
2. Open `index.html` in a modern web browser.

No build step, backend, database, or account is required.

## Deploy with Vercel
1. Push the project files to a GitHub repository.
2. In Vercel, select **Add New → Project** and import the GitHub repository.
3. Keep the framework preset as **Other**.
4. Leave the build command and output directory empty/default for this static site.
5. Deploy. Vercel will provide a public URL.

## Project structure
- `index.html` — Home and quiz setup page
- `quiz.html` — Interactive quiz page
- `results.html` — Score and answer review page
- `styles.css` — Shared responsive styling
- `app.js` — Question bank and quiz logic

## Notes
This MVP stores questions in `app.js` and keeps the active quiz session in browser `sessionStorage`. It does not include user accounts or permanent learning-history storage. Chemistry is the only implemented subject in this version.
