import { Button } from "@/components/ui/button";
import type { BannerContent } from "@/hooks/use-banner";

export function Banner({ text, action, onAction }: BannerContent) {
	return (
		<div className="flex items-center justify-between gap-4 rounded-2xl bg-secondary py-2 pr-2 pl-4">
			<span>{text}</span>
			<Button variant="link" size="sm" onClick={onAction}>
				{action}
			</Button>
		</div>
	);
}
