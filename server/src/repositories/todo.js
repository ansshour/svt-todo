import { HttpError } from "../http-error.js";

const byId = 'WHERE "ownerLogin" = $1 AND id = $2';

export class TodoRepository {
	constructor(pool, ownerLogin) {
		this.pool = pool;
		this.ownerLogin = ownerLogin;
	}

	list(runId) {
		return this.#query(
			`
      SELECT * FROM tasks WHERE "ownerLogin" = $1 AND "runId" = $2
      ORDER BY "createdAt", id
    `,
			runId,
		);
	}

	async create(title, runId) {
		const [task] = await this.#query(
			`
      INSERT INTO tasks ("ownerLogin", title, "runId") VALUES ($1, $2, $3) RETURNING *
    `,
			title,
			runId,
		);
		return task;
	}

	async get(id) {
		const [task] = await this.#query(`SELECT * FROM tasks ${byId}`, id);
		return task;
	}

	async update(id, title, done) {
		const [task] = await this.#query(
			`
      UPDATE tasks SET title = COALESCE($3, title), done = COALESCE($4, done)
      ${byId} RETURNING *
    `,
			id,
			title,
			done,
		);
		return task;
	}

	async remove(id) {
		const [task] = await this.#query(
			`DELETE FROM tasks ${byId} RETURNING id`,
			id,
		);
		return task;
	}

	async #query(sql, ...params) {
		try {
			const { rows } = await this.pool.query(sql, [this.ownerLogin, ...params]);
			return rows;
		} catch (error) {
			console.error("Ошибка запроса к PostgreSQL:", error.code);
			throw new HttpError(503, "База данных недоступна");
		}
	}
}
