# Credits

All footage is from [Pexels](https://www.pexels.com) under the
[Pexels licence](https://www.pexels.com/license/): free to use, including
commercially, no attribution required. I'm crediting the people anyway.

The clips are trimmed, graded and cut into frames by `scripts/media.sh`; the
list of what's used, and from where, is in `src/lib/media.json`. None of the
people or products in them have anything to do with Stint, and I picked shots
with no logos on purpose.

| Used for | Pexels clip | By |
|---|---|---|
| Opening, share image | [7534237](https://www.pexels.com/video/7534237/) | Mikhail Nilov |
| Statement | [7534245](https://www.pexels.com/video/7534245/) | Mikhail Nilov |
| Through the day: morning | [7534246](https://www.pexels.com/video/7534246/) | Mikhail Nilov |
| Through the day: afternoon | [7534238](https://www.pexels.com/video/7534238/) | Mikhail Nilov |
| Through the day: night | [7534239](https://www.pexels.com/video/7534239/) | Mikhail Nilov |
| Numbers | [40192956](https://www.pexels.com/video/40192956/) | abdo alshreef |
| Closing | [40192957](https://www.pexels.com/video/40192957/) | abdo alshreef |

## Sound

There are no audio files. Every key press is made in the browser with the Web
Audio API (`src/lib/sound.ts`): a short burst of filtered noise for the body of
the key, a falling tone for it hitting the plate, and a sharp click or a soft
bump on top for the clicky and tactile switches. It's off until you press the
sound button.

## Keyboard drawings

The exploded view and the typing test's board are drawn in CSS from one key
layout (`src/lib/keyboard-layout.ts`). No images.

## Type

Fraunces and Hanken Grotesk, both under the SIL Open Font Licence, loaded through
`next/font`.
