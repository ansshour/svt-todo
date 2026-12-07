import { validate as isUuid } from "uuid";
import { z } from "zod";

export const taskId = z.string().refine(isUuid, "Некорректный UUID");
export const runId = z
	.string()
	.regex(/^[A-Za-z0-9_-]{1,64}$/, "Некорректный runId");

const title = z
	.string()
	.trim()
	.min(1)
	.max(200)
	.refine((value) => !value.includes("\0"), "Недопустимый символ в названии");

export const createTodo = z.strictObject({ title, runId });
export const updateTodo = z
	.strictObject({ title, done: z.boolean() })
	.partial()
	.refine(
		(changes) => Object.keys(changes).length > 0,
		"Укажите title или done",
	);
