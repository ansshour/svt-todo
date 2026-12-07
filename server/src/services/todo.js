import { HttpError } from "../http-error.js";
import * as schema from "../schemas/todo.js";

export class TodoService {
	constructor(repository) {
		this.repository = repository;
	}

	list(runId) {
		return this.repository.list(schema.runId.parse(runId));
	}

	create(body) {
		const { title, runId } = schema.createTodo.parse(body);
		return this.repository.create(title, runId);
	}

	async get(id) {
		const task = await this.repository.get(schema.taskId.parse(id));
		return this.#requireTask(task);
	}

	async update(id, body) {
		const { title, done } = schema.updateTodo.parse(body);
		const task = await this.repository.update(
			schema.taskId.parse(id),
			title,
			done,
		);
		return this.#requireTask(task);
	}

	async remove(id) {
		const deleted = await this.repository.remove(schema.taskId.parse(id));
		this.#requireTask(deleted);
	}

	#requireTask(task) {
		if (!task) throw new HttpError(404, "Дело не найдено");
		return task;
	}
}
