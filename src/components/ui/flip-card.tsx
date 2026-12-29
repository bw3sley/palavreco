import type { ComponentPropsWithRef } from "react";
import { tv, type VariantProps } from "tailwind-variants";
import { cn } from "@/lib/utils";

const flipCardVariants = tv({
	slots: {
		root: "group/card flex w-full rounded-3xl text-foreground perspective-[1200px] data-hold:touch-none data-hold:[-webkit-touch-callout:none] desktop:min-h-100 desktop:flex-none",
		face: "flex w-full flex-col items-center rounded-3xl border-2 border-b-8 px-6 py-8 text-center transition-[translate]",
	},
	variants: {
		side: {
			front: { face: "justify-between border-input bg-background" },
			back: {
				face: "justify-center gap-6 border-primary border-b-primary-edge bg-primary text-primary-foreground",
			},
		},
		size: {
			md: { root: "mt-2 min-h-[clamp(300px,100dvh-300px,480px)] flex-none" },
			/** takes the space left on the page */
			fill: { root: "flex-[1_1_300px]" },
		},
		pressable: {
			true: { face: "group-active/card:translate-y-1" },
		},
	},
	defaultVariants: {
		side: "front",
		size: "md",
	},
});

type FlipCardVariants = Omit<
	VariantProps<typeof flipCardVariants>,
	"pressable"
>;

type FlipCardProps = ComponentPropsWithRef<"div"> & FlipCardVariants;
type FlipCardButtonProps = ComponentPropsWithRef<"button"> &
	FlipCardVariants & { flip?: boolean };

function FlipCard({
	className,
	side,
	size,
	children,
	...props
}: FlipCardProps) {
	const { root, face } = flipCardVariants({ side, size });

	return (
		<div className={cn(root(), className)} {...props}>
			<div className={face()}>{children}</div>
		</div>
	);
}

/** The whole card is the click target. */
function FlipCardButton({
	flip,
	className,
	side,
	size,
	children,
	...props
}: FlipCardButtonProps) {
	const { root, face } = flipCardVariants({ side, size, pressable: true });

	return (
		<button type="button" className={cn(root(), className)} {...props}>
			<span className={face({ className: flip && "animate-flip" })}>
				{children}
			</span>
		</button>
	);
}

export {
	FlipCard,
	FlipCardButton,
	flipCardVariants,
	type FlipCardProps,
	type FlipCardButtonProps,
};
