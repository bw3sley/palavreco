/** The game's name, with the chameleon's eye as the last letter. */
export function Logo() {
	return (
		<h1
			aria-label="Palavreco"
			className="pt-2 font-display text-3xl font-extrabold tracking-[-0.03em] whitespace-nowrap"
		>
			Palavrec
			<svg
				viewBox="0 0 80 80"
				aria-hidden="true"
				className="-mb-[0.045em] ml-[0.055em] inline-block size-[0.62em] align-baseline"
			>
				<circle cx="40" cy="40" r="40" className="fill-primary" />
				<circle cx="40" cy="40" r="31" fill="#FFFFFF" />
				<circle cx="50" cy="43" r="13" fill="#17201B" />
				<circle cx="54" cy="38" r="3.6" fill="#FFFFFF" />
				<path
					d="M8.4 38A31.6 31.6 0 0 1 71.6 38Z"
					transform="rotate(8 40 40)"
					className="fill-primary-edge"
				/>
			</svg>
		</h1>
	);
}
