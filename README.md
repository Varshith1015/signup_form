# Signup Form

A responsive signup form built with plain HTML, CSS and JavaScript — no frameworks, no build step. Every field is validated on the client with live feedback as the user types.

## Features

- Live validation while typing (name, email, password, confirm password) and on change (date)
- Green / red underline plus an inline message for each field
- Password rules: minimum 8 characters, at least one uppercase letter, one lowercase letter and one number
- Confirm-password matching, re-checked automatically when the password is edited
- Role (radio) and terms (checkbox) requirements reported on a shared form message line
- Full re-validation on submit, so untouched fields are caught too
- Dark theme, responsive down to small screens, keyboard-visible focus states

## Project structure

```
signup_form/
├── index.html    # Form markup and field structure
├── style.css     # Dark theme, layout, validation states, responsive rules
├── script.js     # Validation logic and event handling
└── README.md
```

## Getting started

No installation or dependencies are needed.

1. Clone or download the repository.
2. Open `index.html` in any modern browser.

Optionally, serve it over a local HTTP server:


## Validation rules

| Field | Rule |
| --- | --- |
| Full Name | Required, at least 2 characters (whitespace trimmed) |
| Email | Required, must match `text@text.text` |
| Password | Required, 8+ characters, 1 uppercase, 1 lowercase, 1 number |
| Confirm Password | Required, must match the password exactly |
| Date | Required |
| Role | One of Student / Employee must be selected |
| Terms | Checkbox must be ticked |

## How it works

`script.js` keeps one validator function per field, each returning `true` or `false`. Helpers `setValid()` and `setInvalid()` toggle the `.valid` / `.invalid` classes from `style.css` and write the field's error text.

Input listeners call the relevant validator on every keystroke. On submit, `preventDefault()` stops the page reload, all validators run (no short-circuiting, so every error shows at once), and the results are combined. When everything passes, a success message appears and the form is reset — including manually clearing the leftover `.valid` classes, which `form.reset()` does not remove.

## Notes and limitations

- **Client-side only.** There is no backend; the form does not send data anywhere. Validation here is a UX aid, not a security control — any real signup must re-validate on the server.
- The date field is a plain required date with no minimum age or range check, and no error message of its own — invalid state shows only as a red underline.
- The email regex is deliberately permissive; it catches typos, not every invalid address.
- Role and terms share the single `#formMessage` line, so if both are missing only the terms message is shown.
- `clearValidation()` is available for resetting a field to its neutral state but is not currently called anywhere.

## Browser support

Works in any modern browser (Chrome, Firefox, Edge, Safari). Uses `const`, arrow functions and template-free ES6 — no polyfills required.
