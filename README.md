# Palavreco

<a href="./LICENSE.md"><img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="License"/></a>

</br>

![Preview Screen](./src/assets/cover.png)

## 💻 About this project

**Palavreco** is a party game for 3 to 12 people and a single phone. Everybody gets the same word, except one person, who gets a similar one and doesn't know it. Talk about your word without giving it away, find out who the chameleon is and vote.

It works offline, can be installed on the phone and doesn't need an account. The interface is in Brazilian Portuguese.

- The app picks the words, or a host types them and coordinates the match
- Open or secret voting, with a tiebreaker round
- Optional questions and notes for each round
- A new color on every match, with light and dark themes

I'll be happy if you could send me any feedback about the project, code, structure or anything that you can report that could make me better as a developer!

And you can use this project as you wish!

## :octocat: Cloning repo

```bash
$ git clone https://github.com/bw3sley/palavreco.git

$ cd palavreco

$ npm install

$ npm run dev
```

Other commands:

```bash
$ npm test            # unit tests
$ npm run lint        # oxlint
$ npm run format      # oxfmt
$ npm run build       # type check and production build
```

## 🐳 Running with Docker

```bash
$ docker build -t palavreco .

$ docker run -p 8080:8080 palavreco
```

The container listens on port `8080` and answers health checks at `/health`. Installing the app and playing offline require HTTPS (or `localhost`).

## 🚀 Built with

- [React](https://react.dev) and [TypeScript](https://www.typescriptlang.org)
- [Vite](https://vite.dev) and [Vite PWA](https://vite-pwa-org.netlify.app)
- [Tailwind CSS](https://tailwindcss.com), [tailwind-variants](https://www.tailwind-variants.org) and [tailwind-merge](https://github.com/dcastil/tailwind-merge)
- [Radix UI](https://www.radix-ui.com) and [Lucide](https://lucide.dev)
- [Zustand](https://zustand.docs.pmnd.rs), [Immer](https://immerjs.github.io/immer) and [react-use](https://github.com/streamich/react-use)
- [Vitest](https://vitest.dev), [Oxlint and Oxfmt](https://oxc.rs)

## 📁 Structure

```
src/
  pages/         # one file per page, and one per match phase
  components/
    ui/          # base components (button, input, switch, dialog...)
    dialogs/     # menu, theme, help and confirmations
    match/       # pieces of the match pages
  constants/     # words, questions, skins and poses
  hooks/
  lib/           # game rules and helpers, no UI
  stores/        # Zustand stores
tests/           # unit tests
```

Code conventions are in [AGENTS.md](./AGENTS.md), and design rules and decisions in [DESIGN.md](./DESIGN.md).

## 📩 Reach me out

- Email: bw3sley@gmail.com
- LinkedIn: https://www.linkedin.com/in/bw3sley

## 📝 License

This project is under the MIT license. See [LICENSE.md](./LICENSE.md) for more information.
