import type { ComponentPropsWithRef } from "react";
import { cn } from "@/lib/utils";

/** Shared with `Textarea`. */
const inputStyles =
	"min-h-14 w-full min-w-0 rounded-lg border-2 border-input bg-background px-4 py-3.5 placeholder:text-placeholder aria-invalid:border-destructive";

type InputProps = ComponentPropsWithRef<"input">;

function Input({ className, ...props }: InputProps) {
	return <input className={cn(inputStyles, className)} {...props} />;
}

export { Input, inputStyles, type InputProps };
