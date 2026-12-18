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
| Hero, listen photo | [8103046](https://www.pexels.com/video/8103046/) | Ron Lach |
| Step: close it off | [8103053](https://www.pexels.com/video/8103053/) | Ron Lach |
| Step: put them on | [31664018](https://www.pexels.com/video/31664018/) | Ali Pli |
| Statement | [35331905](https://www.pexels.com/video/35331905/) | Tom Shutkin |
| Closing | [35331900](https://www.pexels.com/video/35331900/) | Tom Shutkin |
| Step: stay there | [35331908](https://www.pexels.com/video/35331908/) | see the Pexels page |

## Sound

There are no audio files. The café, the room and the clicks are made in the
browser with the Web Audio API (`src/lib/sound.ts`): filtered noise for the
room and voices, two short tones for cups, and a soft chord underneath. It's
off until you press the sound button.

## Type

Fraunces and Hanken Grotesk, both under the SIL Open Font Licence, loaded through
`next/font`.
