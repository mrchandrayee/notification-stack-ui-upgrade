# Notification Stack UI Upgrade

A runnable recreation of the supplied video: Basic Notification Stack and Premium Notification Stack.

## Features
- Basic notification cards with message and like examples, timestamps and dismiss buttons.
- Premium layered / overlapping notification cards with depth, soft shadow and purple accent.
- +N badge to cycle through notifications.
- Pagination dots to jump between stack items.
- Dismiss notifications in both variants.
- Responsive layout for desktop and mobile.
- Vanilla HTML, CSS and JavaScript; no dependencies.

## Run locally
Open `index.html` directly, or run:

```bash
python3 -m http.server 8000
```

Visit http://localhost:8000.

## Structure
```text
notification-stack-ui-upgrade/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── app.js
└── README.md
```

## Source fidelity
The video clearly shows a Basic Notification Stack and Premium Notification Stack. It also shows HTML/CSS/JavaScript code examples, but the code text is too small to recover reliably character-for-character. This project reconstructs the visible UI and its interactions in a complete runnable implementation; it is not claimed to be an exact copy of the original source.
