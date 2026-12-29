import { Dialog as DialogPrimitive } from "radix-ui";
import { type ComponentPropsWithRef, useRef } from "react";
import { cn } from "@/lib/utils";

const Dialog = DialogPrimitive.Root;

type DialogContentProps = ComponentPropsWithRef<typeof DialogPrimitive.Content>;
type DialogTitleProps = ComponentPropsWithRef<typeof DialogPrimitive.Title>;
type DialogDescriptionProps = ComponentPropsWithRef<
	typeof DialogPrimitive.Description
>;

/** A sheet at the bottom on phones, centered on desktop. */
function DialogContent({ className, ...props }: DialogContentProps) {
	const opener = useRef<Element | null>(null);

	return (
		<DialogPrimitive.Portal>
			<DialogPrimitive.Overlay className="fixed inset-0 animate-backdrop bg-overlay" />
			<DialogPrimitive.Content
				className={cn(
					"fixed inset-x-0 bottom-0 mx-auto flex max-h-[90dvh] w-full max-w-110 animate-sheet flex-col gap-3 overflow-auto rounded-t-3xl bg-background px-5 pt-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))] outline-none desktop:inset-0 desktop:m-auto desktop:h-fit desktop:animate-modal desktop:rounded-3xl",
					className,
				)}
				// Radix only gives the focus back to a Trigger, and our dialogs open from the store
				onOpenAutoFocus={() => {
					opener.current = document.activeElement;
				}}
				onCloseAutoFocus={(event) => {
					event.preventDefault();
					if (opener.current instanceof HTMLElement) {
						opener.current.focus();
					}
				}}
				{...props}
			/>
		</DialogPrimitive.Portal>
	);
}

function DialogTitle({ className, ...props }: DialogTitleProps) {
	return (
		<DialogPrimitive.Title
			className={cn("pb-1 font-display text-2xl font-extrabold", className)}
			{...props}
		/>
	);
}

function DialogDescription({ className, ...props }: DialogDescriptionProps) {
	return (
		<DialogPrimitive.Description
			className={cn("text-muted-foreground", className)}
			{...props}
		/>
	);
}

export {
	Dialog,
	DialogContent,
	DialogTitle,
	DialogDescription,
	type DialogContentProps,
	type DialogTitleProps,
	type DialogDescriptionProps,
};
