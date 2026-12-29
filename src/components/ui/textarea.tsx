import type { ComponentPropsWithRef } from "react";
import { inputStyles } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type TextareaProps = ComponentPropsWithRef<"textarea">;

function Textarea({ className, ...props }: TextareaProps) {
	return (
		<textarea
			className={cn(inputStyles, "resize-none", className)}
			{...props}
		/>
	);
}

export { Textarea, type TextareaProps };
