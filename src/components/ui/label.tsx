import { Label as LabelPrimitive } from "radix-ui";
import type { ComponentPropsWithRef } from "react";
import { cn } from "@/lib/utils";

type LabelProps = ComponentPropsWithRef<typeof LabelPrimitive.Root>;

function Label({ className, ...props }: LabelProps) {
	return (
		<LabelPrimitive.Root
			className={cn("text-sm font-medium", className)}
			{...props}
		/>
	);
}

export { Label, type LabelProps };
