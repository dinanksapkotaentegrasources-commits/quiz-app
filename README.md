# Quiz App

A lightweight, browser-based quiz application built with HTML, CSS, and JavaScript. It presents 10 web-development questions, highlights correct and incorrect answers, tracks the score, and allows restarting the quiz.

## Features

- Start and restart the quiz
- Progress indicator for each question
- Multiple-choice answers
- Immediate correct and incorrect answer feedback
- Final score display
- Responsive, centered interface
- Questions loaded from a separate JSON file

## Getting Started

No installation or build step is required.

### Run locally

Because the app loads `questions.json` with `fetch`, serve the project through a local web server rather than opening `index.html` directly.

Using Python:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000> in your browser.

With Node.js and `npx`:

```bash
npx serve .
```

## How to Use

1. Open the app in your browser.
2. Select **Start Quiz**.
3. Choose one answer for each question.
4. Use **Next** to continue, or **Finish** on the final question.
5. View your final score and select **Restart Quiz** to play again.

## Project Structure

```text
quiz-app/
├── index.html      # Application markup
├── style.css       # Layout and visual states
├── script.js       # Quiz flow and answer handling
├── questions.json  # Quiz questions and answers
└── README.md
```

## Customizing Questions

Update `questions.json` to add, remove, or replace questions. Each question uses this structure:

```json
{
  "question": "What does HTML stand for?",
  "options": [
    "Hyper Text Markup Language",
    "High Tech Modern Language",
    "Hyper Transfer Markup Link",
    "Home Tool Markup Language"
  ],
  "answer": 0
}
```

- `question`: The text shown to the player.
- `options`: An array of possible answers.
- `answer`: The zero-based index of the correct answer.

For example, `"answer": 0` selects the first item in `options`.
