import { type ReactNode, useEffect, useRef } from "react";
import { useDesktop } from "@/hooks/use-desktop";

interface LayoutProps {
	header?: ReactNode;
	eyebrow?: string;
	title?: string;
	/** the page's buttons, at the bottom on phones, within thumb reach */
	footer?: ReactNode;
	/** the colored side, on desktop only */
	panel: ReactNode;
	children?: ReactNode;
}

/** The frame of every page. */
export function Layout({
	header,
	eyebrow,
	title,
	footer,
	panel,
	children,
}: LayoutProps) {
	const isDesktop = useDesktop();
	const heading = useRef<HTMLHeadingElement>(null);

	// screen readers announce the new page
	useEffect(() => {
		heading.current?.focus({ preventScroll: true });
	}, [title]);

	return (
		<div className="desktop:grid desktop:min-h-dvh desktop:grid-cols-[var(--panel-width)_minmax(0,1fr)]">
			{isDesktop && (
				<aside className="sticky top-0 grid h-dvh place-items-center overflow-hidden bg-primary text-primary-foreground dark:bg-primary-soft dark:text-foreground">
					{panel}
				</aside>
			)}
			<main className="mx-auto flex min-h-dvh w-full max-w-110 min-w-0 flex-col gap-4 px-5 pt-[calc(1rem+env(safe-area-inset-top))] pb-[calc(1.5rem+env(safe-area-inset-bottom))] desktop:justify-center desktop:pt-22 desktop:pb-12 short:gap-3">
				{header}
				{title && (
					<div className="flex flex-col gap-1">
						{eyebrow && <p className="text-muted-foreground">{eyebrow}</p>}
						<h1
							ref={heading}
							tabIndex={-1}
							className="font-display text-2xl font-extrabold outline-none"
						>
							{title}
						</h1>
					</div>
				)}
				<div className="flex flex-1 flex-col gap-4 desktop:flex-none desktop:empty:hidden short:gap-3">
					{children}
				</div>
				{footer && (
					<div className="flex flex-col gap-4 desktop:pt-2 short:gap-3">
						{footer}
					</div>
				)}
			</main>
		</div>
	);
}
