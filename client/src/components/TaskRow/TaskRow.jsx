import { useState } from "react";
import { Button, Checkbox, Group, Text, TextInput } from "@mantine/core";

export const TaskRow = ({ task, onUpdate, onRemove }) => {
	const [editing, setEditing] = useState(false);

	const save = async (event) => {
		event.preventDefault();
		const title = new FormData(event.currentTarget).get("title");
		if (await onUpdate(task.id, { title })) setEditing(false);
	};

	return (
		<Group component="li" gap="xs" align="flex-start" wrap="nowrap">
			<Checkbox
				mt={7}
				checked={task.done}
				aria-label={`Выполнено: ${task.title}`}
				onChange={(event) => onUpdate(task.id, { done: event.target.checked })}
			/>
			{editing ? (
				<Group component="form" gap="xs" flex={1} miw={0} onSubmit={save}>
					<TextInput
						flex="1 1 12rem"
						name="title"
						aria-label="Новое название"
						defaultValue={task.title}
						autoFocus
						required
					/>
					<Button type="submit">Сохранить</Button>
					<Button variant="subtle" onClick={() => setEditing(false)}>
						Отмена
					</Button>
				</Group>
			) : (
				<Group gap="xs" flex={1} miw={0}>
					<Text
						span
						flex="1 1 12rem"
						td={task.done ? "line-through" : undefined}
						c={task.done ? "dimmed" : undefined}
					>
						{task.title}
					</Text>
					<Group gap={0}>
						<Button variant="subtle" onClick={() => setEditing(true)}>
							Изменить
						</Button>
						<Button
							variant="subtle"
							color="red"
							onClick={() => onRemove(task.id)}
						>
							Удалить
						</Button>
					</Group>
				</Group>
			)}
		</Group>
	);
};
