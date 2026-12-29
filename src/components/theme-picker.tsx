import { type LucideIcon, Monitor, Moon, Smartphone, Sun } from "lucide-react";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { useDesktop } from "@/hooks/use-desktop";
import { type Theme, useThemeStore } from "@/stores/theme-store";

export function ThemePicker() {
	const { theme, setTheme } = useThemeStore();
	const isDesktop = useDesktop();
	const options: { value: Theme; label: string; icon: LucideIcon }[] = [
		{ value: "light", label: "Claro", icon: Sun },
		{ value: "dark", label: "Escuro", icon: Moon },
		{
			value: "system",
			label: "Automático",
			icon: isDesktop ? Monitor : Smartphone,
		},
	];

	return (
		<ToggleGroup
			type="single"
			aria-label="Tema"
			className="grid-cols-3"
			value={theme}
			onValueChange={(next) => next && setTheme(next as Theme)}
		>
			{options.map(({ value, label, icon: Icon }) => (
				<ToggleGroupItem key={value} value={value} size="tile">
					<Icon />
					{label}
				</ToggleGroupItem>
			))}
		</ToggleGroup>
	);
}
