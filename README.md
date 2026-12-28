# Robot Maze
Run from this folder: `python -m http.server 8000`, then open http://localhost:8000
(Opening index.html directly won't work. Internet is needed for Pyodide and Tailwind.)
Test all levels: `npm i pyodide@0.26.4 && node test/test.js`

Styling is Tailwind only. After editing `src/input.css` or adding classes, rebuild:
`npx tailwindcss@3 -i src/input.css -o css/tailwind.css --minify`
