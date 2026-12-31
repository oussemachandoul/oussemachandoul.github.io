# oussemachandoul.github.io

Source of my portfolio: <https://oussemachandoul.github.io>.

Plain HTML, CSS and JavaScript, no build step and no tracking. English and French (follows the browser,
switchable), light and dark mode, readable without JavaScript, still when the system asks for reduced motion.

```bash
/usr/bin/python3 -m http.server 8000   # then open http://localhost:8000
```

- `index.html`: the page (English text)
- `assets/js/site.js`: French text, language and theme switches, scroll reveals, the animated agent trace
- `assets/css/site.css`: design tokens and layout
- `work/index.html`: standalone English page for Upwork clients. It must stay free of contact details and of links to GitHub or the home page; its only outside link is the Upwork profile

No page may show an email, phone, LinkedIn, GitHub link or contact form. The only call to action is Upwork.
