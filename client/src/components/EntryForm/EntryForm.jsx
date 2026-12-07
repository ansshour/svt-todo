import { Button, Group, TextInput } from "@mantine/core";

export const EntryForm = ({ name, label, buttonText, onSubmit, ...inputProps }) => {
	const submit = async (event) => {
		event.preventDefault();
		const form = event.currentTarget;
		const value = new FormData(form).get(name);
		if (await onSubmit(value)) form.reset();
	};

	return (
		<Group component="form" align="flex-end" gap="xs" onSubmit={submit}>
			<TextInput
				{...inputProps}
				name={name}
				label={label}
				flex="1 1 10rem"
				required
			/>
			<Button type="submit">{buttonText}</Button>
		</Group>
	);
};
