import { CircleAlert } from "lucide-react";

/** Always rendered, so screen readers announce the message when it shows up. */
export function FieldError({ id, message }: { id: string; message?: string }) {
	return (
		<span
			id={id}
			role="alert"
			className="flex items-center gap-2 text-sm font-medium text-destructive empty:hidden"
		>
			{message && (
				<>
					<CircleAlert className="size-5 shrink-0" />
					{message}
				</>
			)}
		</span>
	);
}
