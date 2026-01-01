# static-spa

A small notes browser built with React, Vite and TypeScript. It has no backend: every page renders in the browser and the notes are bundled with the code.

Routing happens in the browser. Routes: `/`, `/notes`, `/notes/:id` (nested under `/notes`), `/about`, and a catch-all not found page. A deep link such as `/notes/42` must load the app and show the note, so any path that is not a real file has to serve `index.html`.

The root element of `index.html` has `data-app="static-spa"`, so a response can be told apart from an error page.

Endpoints:

- `GET /health.json`: a static file with `{"app":"static-spa","status":"ok","checks":{}}`.

Environment variables: none.
