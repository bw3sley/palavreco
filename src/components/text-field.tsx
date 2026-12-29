import { FieldError } from "@/components/field-error";
import { Input, type InputProps } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface TextFieldProps extends InputProps {
	id: string;
	label: string;
	error?: string;
}

export function TextField({ id, label, error, ...props }: TextFieldProps) {
	return (
		<div className="flex flex-col gap-2">
			<Label htmlFor={id}>{label}</Label>
			<Input
				id={id}
				maxLength={40}
				autoComplete="off"
				aria-invalid={!!error}
				aria-describedby={`${id}-error`}
				{...props}
			/>
			<FieldError id={`${id}-error`} message={error} />
		</div>
	);
}
