# Coefficient

A vocabulary app built around short daily practice: recognise a word, recall it, then use it in a sentence.

![The swipe deck, one of the practice modes](docs/screenshot.png)

## Practice modes

| Mode | What you do |
|------|-------------|
| Swipe Deck | Go through 5 words a day. Swipe right if you know the word, left to review it. |
| Lekto Matrix | Find a hidden word from today's deck in 6 guesses, with Wordle-style letter hints. |
| Sentence Forge | Write a sentence with a word from a short prompt and get instant feedback. |
| Speed Drill | Pick the correct definition, question after question, and watch your score. |
| Word Library | Search 200+ words by name or length, with definitions, synonyms and examples. |

## How it works

- **The daily deck needs no server state.** The date is turned into a number that picks the words, so everyone gets the same deck on the same day (UTC).
- **All five daily words have the same length,** so any of them is a valid guess in the Matrix.
- **Repeated letters are scored properly in the Matrix.** Exact matches are counted first, then misplaced letters, and each letter in the answer is used only once.
- **Sentence Forge checks form, not meaning.** It looks for a long enough sentence, end punctuation and the exact word.

## Run it

You need Node.js 20.9 or newer.

```bash
git clone https://github.com/N9601/coefficient.git
cd coefficient
npm install
npm run dev
```

Then open http://localhost:3000. There are no accounts, API keys or database to set up.

Other commands: `npm run build` for a production build, `npm run lint` to check the code.

## Project layout

```text
app/          pages, one folder per practice mode
components/   landing page, layout and swipe card
lib/          word bank, daily deck and sentence checks
```

## Limits

- Progress is not saved: scores and swipes reset when you reload the page.
- There are no automated tests yet.

## Built with

Next.js 16, React 19, TypeScript, Tailwind CSS 4 and Framer Motion.
