import { Check } from "lucide-react";
import { ToggleGroup as ToggleGroupPrimitive } from "radix-ui";
import type { ComponentPropsWithRef } from "react";
import { tv, type VariantProps } from "tailwind-variants";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const toggleGroupItemVariants = tv({
	extend: buttonVariants,
	base: "group/item min-w-0 data-[state=on]:border-primary-text data-[state=on]:bg-primary-soft active:data-[state=on]:border-b-transparent",
	variants: {
		size: {
			md: "px-2",
			tile: "min-h-19 flex-col gap-1 px-2 py-2 text-base leading-5",
		},
	},
	defaultVariants: {
		variant: "outline",
	},
});

type ToggleGroupItemVariants = VariantProps<typeof toggleGroupItemVariants>;

type ToggleGroupProps = ComponentPropsWithRef<typeof ToggleGroupPrimitive.Root>;

type ToggleGroupItemProps = ComponentPropsWithRef<
	typeof ToggleGroupPrimitive.Item
> &
	ToggleGroupItemVariants;

function ToggleGroup({ className, ...props }: ToggleGroupProps) {
	return (
		<ToggleGroupPrimitive.Root
			className={cn("grid auto-cols-fr gap-2", className)}
			{...props}
		/>
	);
}

function ToggleGroupItem({
	className,
	variant,
	size,
	...props
}: ToggleGroupItemProps) {
	return (
		<ToggleGroupPrimitive.Item
			className={cn(toggleGroupItemVariants({ variant, size }), className)}
			{...props}
		/>
	);
}

/** Check mark shown only while its item is selected. */
function ToggleGroupIndicator() {
	return (
		<Check className="hidden size-5 text-primary-text group-data-[state=on]/item:block" />
	);
}

export {
	ToggleGroup,
	ToggleGroupItem,
	ToggleGroupIndicator,
	toggleGroupItemVariants,
	type ToggleGroupProps,
	type ToggleGroupItemProps,
};
