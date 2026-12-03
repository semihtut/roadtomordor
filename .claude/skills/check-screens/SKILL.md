---
name: check-screens
description: Take phone screenshots of every screen in English and Russian and review them. Use after any visible UI change and before showing work to the owner.
---

# Check the screens

1. `npm run build`
2. `npm run screens` and `npm run screens -- --lang ru` → `.data/screens/{en,ru}-{1-journey,2-map,3-journal,4-settings,5-guide,6-arrival,7-finale}.png`
   The script seeds a ~2-month sample journey and a finished one, on port 3100, and deletes its data file afterwards.
3. Read every image. Check: text clipped or overflowing (Russian is longer), untranslated text, overlap with the tab bar, numbers that look wrong, images missing.
4. Fix, rebuild, repeat.
5. Send the owner the relevant screenshots with SendUserFile (combine them side by side with sharp when there are many).
