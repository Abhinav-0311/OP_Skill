# Optional Gemini and Google integrations

Use [Google Skills](https://github.com/google/skills) and [Gemini Skills](https://github.com/google-gemini/gemini-skills) as discovery sources when an explicit Google product or Gemini API feature is in scope. Load one relevant entry, then verify models, methods, and auth against current official docs. Don't install the corpus.

Keep secrets and provider calls behind the existing trust boundary. Make failures, retries, rate limits, timeouts and spend limits explicit. Use mocks by default; authorized live checks should use a small fixture without private data. Report whether a provider call actually ran.
