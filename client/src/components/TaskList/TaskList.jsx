import { useState } from "react";
import { Stack, Text } from "@mantine/core";
import { request } from "../../api";
import { EntryForm } from "../EntryForm/EntryForm";
import { TaskRow } from "../TaskRow/TaskRow";

export const TaskList = ({ token, initialTasks, run }) => {
	const [tasks, setTasks] = useState(initialTasks);

	const add = (title) =>
		run(async () => {
			const task = await request(token, "tasks/", "POST", {
				title,
				runId: "manual",
			});
			setTasks((list) => [...list, task]);
		});

	const update = (id, changes) =>
		run(async () => {
			const updated = await request(token, `tasks/${id}/`, "PATCH", changes);
			setTasks((list) => list.map((task) => (task.id === id ? updated : task)));
		});

	const remove = (id) =>
		run(async () => {
			await request(token, `tasks/${id}/`, "DELETE");
			setTasks((list) => list.filter((task) => task.id !== id));
		});

	return (
		<>
			<EntryForm
				id="new-task"
				name="title"
				label="Новое дело"
				buttonText="Добавить"
				placeholder="Что нужно сделать?"
				onSubmit={add}
			/>
			{tasks.length ? (
				<Stack component="ul" gap="sm" m={0} p={0}>
					{tasks.map((task) => (
						<TaskRow
							key={task.id}
							task={task}
							onUpdate={update}
							onRemove={remove}
						/>
					))}
				</Stack>
			) : (
				<Text c="dimmed">Список пока пуст.</Text>
			)}
		</>
	);
};
