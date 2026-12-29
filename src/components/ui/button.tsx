import { Slot } from "radix-ui";
import type { ComponentPropsWithRef } from "react";
import { tv, type VariantProps } from "tailwind-variants";
import { cn } from "@/lib/utils";

const raised =
	"border-2 border-b-4 active:translate-y-1 active:duration-160 data-[hold=on]:duration-160 active:border-b-transparent data-[hold=on]:translate-y-1 data-[hold=on]:border-transparent data-[hold=on]:bg-border";

const buttonVariants = tv({
	base: "flex shrink-0 items-center justify-center gap-2 rounded-2xl text-center font-bold transition-[translate,background-color] disabled:pointer-events-none disabled:border-transparent disabled:bg-secondary disabled:text-disabled data-hold:touch-none data-hold:[-webkit-touch-callout:none] [&_svg]:shrink-0",
	variants: {
		variant: {
			default: [
				raised,
				"border-x-0 border-t-0 border-primary-edge bg-primary text-primary-foreground hover:bg-[color-mix(in_srgb,var(--primary),var(--primary-edge)_40%)]",
			],
			outline: [raised, "border-input bg-background hover:bg-secondary"],
			destructive: [
				raised,
				"border-input bg-background text-destructive hover:bg-secondary",
			],
			ghost: "text-foreground hover:bg-secondary",
			link: "text-primary-text",
		},
		size: {
			sm: "min-h-12 px-3 text-base",
			md: "min-h-14 px-4 py-2 text-lg",
			icon: "size-12",
			"icon-lg": "size-14",
		},
	},
	defaultVariants: {
		variant: "default",
		size: "md",
	},
});

type ButtonVariants = VariantProps<typeof buttonVariants>;

interface ButtonProps extends ComponentPropsWithRef<"button">, ButtonVariants {
	/** renders the child element with the button's look */
	asChild?: boolean;
}

function Button({
	className,
	variant,
	size,
	asChild = false,
	type = "button",
	...props
}: ButtonProps) {
	const Component = asChild ? Slot.Root : "button";

	return (
		<Component
			className={cn(buttonVariants({ variant, size }), className)}
			type={type}
			{...props}
		/>
	);
}

export { Button, buttonVariants, type ButtonProps, type ButtonVariants };
