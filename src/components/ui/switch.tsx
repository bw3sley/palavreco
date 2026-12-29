import { Switch as SwitchPrimitive } from "radix-ui";
import type { ComponentPropsWithRef } from "react";
import { cn } from "@/lib/utils";

type SwitchProps = ComponentPropsWithRef<typeof SwitchPrimitive.Root>;

function Switch({ className, ...props }: SwitchProps) {
	return (
		<SwitchPrimitive.Root
			className={cn(
				"h-8 w-14 shrink-0 rounded-full bg-input p-1 transition-colors data-[state=checked]:bg-primary",
				className,
			)}
			{...props}
		>
			<SwitchPrimitive.Thumb className="block size-6 rounded-full bg-background transition-[translate] data-[state=checked]:translate-x-6" />
		</SwitchPrimitive.Root>
	);
}

export { Switch, type SwitchProps };
