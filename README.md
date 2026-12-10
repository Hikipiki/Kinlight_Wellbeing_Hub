# Kinlight Wellbeing Hub – working prototype (505IT Part B)

A working HTML, CSS and JavaScript prototype of a Community Wellbeing Hub website for a local council.
It is built from the chosen design (Concept A: card-based layout, 3-step booking wizard and hamburger menu).

## How to run and view it

1. Unzip the folder.
2. Open `index.html` in any modern browser (Chrome, Edge, Firefox or Safari). Double-clicking the file works.
   You do not need a server, an internet connection or any installs.
3. To check how it responds on different screens, open the browser's developer tools (F12),
   turn on the device toolbar (Ctrl+Shift+M), and try 375px (phone), 768px (tablet) and 1280px (desktop).

## Pages

| File | Page | Main features |
|---|---|---|
| `index.html` | Homepage | Task-based "What do you need today?" cards, upcoming events, help strip |
| `services.html` | Service directory | Search box, Mind / Move / Family filter chips, live result count |
| `events.html` | Events | Event cards with date badge, type and date filters, clear filters |
| `booking.html` | Booking form | 3-step wizard, progress bar, calendar that only allows the days each session runs, inline validation, error summary, review step, confirmation |
| `contact.html` | Contact us | Text, email, form or phone contact, urgent help, FAQ accordion |
| `news.html` | News and stories | Story cards, "Show more" button (no infinite scroll) |
| `accessibility.html` | Accessibility statement | WCAG 2.2 AA aims and how to ask for help |
| `privacy.html` | Privacy notice | What details we collect, how we use them, how long we keep them, your rights |

## Things to try

- Press **Tab** on any page. The first stop is "Skip to main content". Every focused item has a yellow and black focus ring.
- On a phone-sized screen, open **Menu**. Press **Esc** to close it.
- On **Events**, press **Book** on an event. The session and date are filled in for you.
- On **Events**, pick a date after the last event. A "More events coming soon" message appears.
- On **Book a place**, choose a session. The calendar only lets you pick the days that session runs, from today to the end of January 2027. Later months say "coming soon".
- On **Book a place**, press **Next** with empty fields. An error summary appears and each field shows its own message.
- Go back and forth between steps. Your answers are kept (sessionStorage), even after a page reload.

## Folder structure

```
index.html  services.html  events.html  booking.html  contact.html  news.html  accessibility.html  privacy.html
images/          kinlight-logo.png (logo designed in Canva, used as exported)
css/styles.css   mobile-first styles, media queries at 768px and 1024px
js/main.js       menu, filters, booking wizard, form validation, show more
```

## Name and logo

"Kinlight" joins "kin" (your people) and "light" (hope). The logo was designed in Canva. It shows two people side by side under one warm light, in the brand raspberry pink and amber. It says "you are not alone", which is the persona's end goal (feel less alone in a new town). It sits top left on every page and always links home.

## Image credits

- Homepage photo: "skylake" on Pexels (pexels.com, free to use). Cropped to fit.
- Services page photo: "fauxels" on Pexels (free to use). Cropped to fit.
- Events page photo: "Ron Lach" on Pexels (free to use). Cropped to fit.
- Book a place photo: "SHVETS production" on Pexels (free to use). Cropped to fit.
- News and stories photo: "Alexy Almond" on Pexels (free to use). Cropped to fit.
- Contact us photo: "Mikhail Nilov" on Pexels (free to use). Cropped to fit.
- Category icons: made in Figma using Google Material Symbols (free, Apache 2.0 licence).

## Notes

- All content, names, phone numbers and stories are sample data. No data is sent anywhere.
- No libraries or frameworks are used. Plain HTML5, CSS3 and JavaScript.
- The site uses a soft pink theme: dark ink text on a blush background, and raspberry pink buttons. Colour contrast for all active text is at least 5.86:1 (WCAG AA needs 4.5:1). Buttons and form fields are at least 44–48px tall.
