import { ChevronLeft, Menu, SunMoon } from "lucide-react";
import { Button } from "@/components/ui/button";

interface TopBarProps {
	text?: string;
	onBack?: () => void;
	onOpenMenu?: () => void;
	onOpenTheme?: () => void;
}

export function Header({ text, onBack, onOpenMenu, onOpenTheme }: TopBarProps) {
	return (
		<div className="flex h-12 shrink-0 items-center justify-between text-sm font-medium text-muted-foreground desktop:absolute desktop:top-6 desktop:right-0 desktop:left-(--panel-width) desktop:px-8">
			{onBack && (
				<Button
					variant="ghost"
					size="icon"
					className="-ml-3"
					aria-label="Voltar"
					onClick={onBack}
				>
					<ChevronLeft />
				</Button>
			)}
			<span>{text}</span>
			{onOpenMenu && (
				<Button
					variant="ghost"
					size="icon"
					className="-mr-3"
					aria-label="Menu da partida"
					onClick={onOpenMenu}
				>
					<Menu />
				</Button>
			)}
			{onOpenTheme && (
				<Button
					variant="ghost"
					size="icon"
					className="-mr-3"
					aria-label="Mudar o tema"
					onClick={onOpenTheme}
				>
					<SunMoon />
				</Button>
			)}
		</div>
	);
}
