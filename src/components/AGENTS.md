# Components

`ui/` holds generic primitives. Anything that knows about the game belongs outside it, and full pages belong in `src/pages/`.

## Page Frame

- Every page renders `Layout` and passes `header`, `title`, `panel`, and `footer`. Don't rebuild spacing or panels in a page. The countdown is the exception: it fills the screen.
- The page's buttons go in `footer`, which keeps them within thumb reach on phones.
- `Layout` moves the focus to the title when it changes, so screen readers announce the page.
- `panel` only shows on desktop, and only with what everybody can see: `MascotPanel` or `PlayersPanel`. When it shows the mascot, hide the one in the page with `useDesktop()`.

## Primitives

| Rule | Detail |
|---|---|
| **Exports** | One `export { … }` at the end, with the component, its variants, and its prop types |
| **Styling** | `tv` from `tailwind-variants` when there are variants, only `cn()` when there are none. Semantic tokens only |
| **Variants** | Add only the options that the UI uses |
| **Types** | Extend `ComponentPropsWithRef<"element">` or `ComponentPropsWithRef<typeof Primitive.X>`. No `forwardRef` |
| **Overrides** | `cn(xVariants({ variant, size }), className)`, in that order, so the consumer wins |
| **Accessibility** | Radix, from the `radix-ui` package, when there is a primitive for it. Native element otherwise, as in `Input` |
| **Icons** | `lucide-react` only |

- **Extending variants:** a class in `base` loses to the parent's `size`. Put it in the matching `size` instead, as `ToggleGroupItem` does with its padding.
- **Slots:** use `slots` when several nodes share variants, as in `FlipCard`. `className` goes to the outermost element.
- **Variant names:** `default`, `outline`, `destructive`, `ghost`, `link`. **Sizes:** `sm`, `md` (default), `icon`, `icon-lg`. Reuse them before adding a new one.

## Accessibility

- The focus ring is global, in `src/index.css`. Don't add one per component.
- Disabled buttons use `bg-secondary` and `text-disabled`, not opacity.
- Invalid fields set `aria-invalid` and point to a `FieldError` with `aria-describedby`.
- `ToggleGroup` with `type="single"` sends an empty value when the selected item is pressed again. Ignore it when one option must stay selected.

## Dialogs

- There is a single dialog, `ActiveDialog`, opened with `openDialog()` from `ui-store`. Files in `dialogs/` only render its contents, starting with a `DialogTitle`.
- Dialogs have no Radix `Trigger`, so `DialogContent` gives the focus back to the opener by itself.

To add a dialog:

1. Add its id to `DialogId` in `src/stores/ui-store.ts`.
2. Create its contents in `dialogs/`, or use `ConfirmDialog` for an action that loses the match.
3. Render it in `dialogs/active-dialog.tsx`.

## Pitfalls

- `Mascot` redraws its SVG on every frame, so a click that starts on it would be lost. Keep its `pointer-events-none`.
- `useBanner` must stay in `App`: the browser offers the installation only once.
- Give effects a body with braces. In newer browsers `window.scrollTo` returns a Promise, and React would take it as a cleanup.
