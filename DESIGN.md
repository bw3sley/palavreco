# DESIGN.md · Palavreco

> If this file and the code disagree, the code wins until a person decides. Write the conflict down in Open questions.

## Product

A party game, as a PWA, for friends and family in the same place, with **a single phone** passed around. Everybody gets the same word except the chameleon, who gets a similar one (horta / floresta). Nobody is told who the chameleon is, not even the chameleon.

Main job of the most used screen: see your own word in secret and pass the phone on.

**Setup**
- 3 to 12 players, always 1 chameleon. The host, if any, is one more person.
- Host mode: types both words, coordinates, doesn't play or vote. The app draws the chameleon and which word they get. The host can hold a button to see the result.
- Random mode: the app uses about 100 ready-made pairs, without repeating the used ones.
- Questions: on by default with a host, off in random mode. The host asks out loud and can open “Dicas” for the pair’s 5 questions or 3 of the 15 general questions drawn once per match for custom pairs. Random mode cycles through the pair’s 5 questions in the same shuffled order across rounds, tiebreakers and resumed games.
- Notes: off by default. When on, each answer is typed or optionally dictated in Brazilian Portuguese on supported browsers (voice may require a network connection) and the list shows up before voting.
- Voting: open (default) or secret.

**Match**
1. The phone goes around and each person sees their word.
2. By default, the app draws who starts the first round and rotates the starting player each round. With the draw off, the first person to see the word starts every round, including a tiebreaker. One at a time, everybody answers the same question out loud or, without questions, says something related to the word. On their turn, a person can hold a button to see the word again.
3. The host (or the group) chooses between another round and voting. There is no round limit.
4. Open voting: "3, 2, 1", everybody points, and someone marks the most voted or the tied ones. Secret: the phone goes around and each person votes, never for themselves.
5. Tie: one more round and a second vote among the tied only. Another tie: the chameleon wins.
6. The end reveals the chameleon, both words and, in secret voting, the votes. "Jogar de novo" keeps the names. No scoreboard.

An interrupted match resumes where it stopped, always with the word hidden.

## Audience and voice

Friends and family of all ages, not technical. The interface is in Brazilian Portuguese, "você", short spoken sentences ("Passe para Ana"). Never put "a" or "o" before a name: the app doesn't know the person's gender. Light humor, never at a player's expense.

## Mood

Words: fun, mysterious, illustrated.
Never look like: a kids' app, a corporate app, a horror game, casino or neon.

## Brand

- **Changing color:** the accent color changes on every match, like a chameleon. It is the same for everybody during the whole match and never hints at a role or word.
- White background in the light theme.
- Mascot: an expressive chameleon, flat illustration, round shapes, few colors.
- Raised buttons: a darker bottom edge that sinks when pressed.
- Fonts: Bricolage Grotesque 800 (name, titles, word) and Figtree (everything else).

## References

- Duolingo. Take: expressive mascot, simple illustration, raised buttons. Avoid: the childish look.
- The werewolf app the group uses. Take: passing the phone, voting, character cards. Avoid: the horror mood.

## Constraints

- One phone, portrait, PWA, works offline.
- The theme follows the phone, and can be changed by hand.
- The word screen looks the same for everybody, so nobody finds out anything from a distance.
- Reference width 390 px, minimum 360 px.
- WCAG AA contrast and touch targets of at least 48 px.
- Motion only on the flipping card, buttons, mascot, countdown, dialogs and final reveal, respecting reduced motion.
- A single set of outline icons (Lucide).

## Implementation

**Paper is the reference for visuals and copy.** File "Camaleão · Jogo": https://app.paper.design/file/01MAZ3M1RY4EYGGZX7DSMKHWPK

**Where things live**
- `src/index.css`: neutral tokens for both themes, type scale, breakpoints and animations.
- `src/constants/skins.ts`: the five skins, light and dark. `src/lib/skin.ts` writes them to the `--primary*` tokens on every match.
- `src/components/layout.tsx`: the frame of every page. Code rules for components are in `src/components/AGENTS.md`.
- `src/constants/poses.ts` and `src/lib/mascot-drawing.ts`: the mascot, drawn in code.

**Skins** (main / edge / soft / text; text over the main color)
- leaf #1B8040 / #14622E / #E3F5E8 / #17703A; #FFFFFF
- macaw #1F6FD6 / #144E9B / #E4EFFC / #1A5FB8; #FFFFFF
- grape #7B45C6 / #562C90 / #F0E8FB / #6B38B2; #FFFFFF
- cherry #D1365A / #96213D / #FDE8ED / #B52A4B; #FFFFFF
- mango #FFB81F / #C78500 / #FFF3D6 / #8A5A00; #17201B

**Type** (Tailwind class: size/line): `3xl` word 40/44, `2xl` title 30/34, `xl` subtitle 22/28, in Bricolage 800; `lg` label 18/24 700, `base` body 16/24, `sm` small 14/20 500, in Figtree. A word that doesn't fit uses the title size.

**Sizes:** spacing 4, 8, 12, 16, 20, 24, 32, 48; radius 8, 16, 24; side margin 20; column up to 440 px; buttons 56 px, including the 4 px edge; cards normally reach 480 px on phones and 400 on desktop, growing as needed for enlarged text. Player names wrap in full in both lists.

**Interaction:** 120 ms for release, 160 ms for pressing, 240 ms for reveals and dialogs, and 250 ms for mascot poses. Camouflage takes 900 ms, linear. Each turn starts the same sequence of glances, blinks and pauses. Result reactions play once. Only the initial tap flips the word card. Holding and hiding are immediate. The result reveals the name, words and votes at 0, 80 and 140 ms. Pressed goes down 4 px. Focus: 3 px ring in the text color, 3 px away. Hover: 40% towards the edge color.

**Desktop** (960 px and up): a 576 px panel on the left and the 440 px column on the right. "Passe para" becomes "Chame", "Toque" becomes "Clique", and holding also works with the space bar.

**Behavior**
- Switching apps or locking the screen hides the word right away.
- Open voting: 1 second per number; marking two or more names is a tie.
- Last person to see the word: "Começar a rodada" or, with a host on a phone, "Devolver para <host>".
- Dialogs give the focus back to the button that opened them.

**Deploy:** multi-stage Docker with nginx and a health check, on a VPS with Coolify.

## Decisions log

- 2026-12-28 — One phone, no backend: it's how the group plays.
- 2026-12-28 — The chameleon isn't told: the fun is suspecting even yourself.
- 2026-12-28 — The host doesn't play or vote: they only coordinate.
- 2026-12-28 — The accent color changes per match, not per player: a color per player could look like a clue.
- 2026-12-28 — Mascot: C-shaped body, two colors, big eye, spiral tail and camouflage. Approved for now, to be improved later.
- 2026-12-28 — The mascot never appears with the word, and has the same pose and timing for everybody: it can't become a clue.
- 2026-12-28 — In the second vote everybody votes, only for the tied. When the pairs run out, the list restarts. Words that only differ in accents or case count as equal.
- 2026-12-28 — The menu has "Recomeçar com outras palavras" and "Encerrar partida": removing one person midway could reveal the chameleon. Both ask for confirmation, since they lose the match.
- 2026-12-28 — Seeing the word: a card, one tap flips it and another hides it. Chosen for being the easiest to understand.
- 2026-12-28 — Desktop: the skin panel on the left shows only what is public. The computer stays still, so "Passe para" becomes "Chame".
- 2026-12-28 — Theme: Claro, Escuro and Automático side by side, in the match menu and on the home screen.
- 2026-12-28 — Lucide icons instead of hand-drawn ones.
- 2026-12-28 — The game is called Palavreco. The chameleon stays as the mascot and as the name of who has the different word.
- 2026-12-28 — Logo: the name in Bricolage 800, with the chameleon's half-closed eye as the last "o", in the skin of the match. Chosen for staying readable when small.
- 2026-12-28 — Code in English, interface in Brazilian Portuguese. Tailwind, Radix, tailwind-variants, Zustand and react-use, following the slidown conventions.

## Open questions

- Which werewolf app does the group use? A screenshot would help to refine the voting and the cards.
