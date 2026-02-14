# Specification

## Summary
**Goal:** Update the “Yes” success view to keep the existing meme and “Good choice” heading while adding two romantic message lines (“I love you” and “Sorry for wishing you late.”) with safe, readable layout on iPhone/iPad.

**Planned changes:**
- Keep rendering the existing success meme image at `/assets/generated/valentine-meme-good-choice.dim_1200x1200.png` and the heading text “Good choice”.
- Add two additional English text lines to the success content: “I love you” and “Sorry for wishing you late.”
- Adjust success-view spacing/typography so the added text remains readable on iPhone Safari and iPad Chrome without overlapping the footer or being clipped by safe-area insets.

**User-visible outcome:** After clicking “Yes”, the user sees the same meme image and “Good choice” heading, plus the added messages “I love you” and “Sorry for wishing you late.” displayed clearly on mobile/tablet.
