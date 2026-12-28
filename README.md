# AI Agent

One chat, many AIs (Gemini, ChatGPT, Claude, OpenRouter, Groq, Grok, DeepSeek, Mistral, Perplexity, custom) with shared history.
**Sort this chat** saves code, links, notes and tasks in separate places in your browser.

## Run
- Simple: open `index.html` (keep `sort.js` beside it).
- Docker: `docker build -t ai-agent .` then `docker run -p 8080:80 ai-agent`, open http://localhost:8080

## Test
`node --test tests/*.test.js`

## Deploy (GitHub Pages)
1. Push these files to the `main` branch of a public repository.
2. Settings → Pages → Source: **GitHub Actions**.
3. Every push to `main` runs tests, then deploys.

Never put API keys in the code. Enter them only in the website.
