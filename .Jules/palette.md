# Palette's Journal

## 2026-03-05 - Interactive Element Keyboard Accessibility
**Learning:** Pure HTML/CSS landings often use standard `div` tags for interactive components (like tabs, accordion steps, or cards) without assigning keyboard-focusable attributes (`tabindex="0"`), accessible roles (`role="button"`), or keypress handlers (`onkeydown`). This completely locks out keyboard-only and screen-reader users from fully experiencing or interacting with key features.
**Action:** When working with custom components made of native non-interactive tags, always ensure they are focusable, styled via `:focus-visible`, have appropriate ARIA attributes, and handle standard action keys (Enter and Space).
