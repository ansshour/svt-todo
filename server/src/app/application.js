import express from "express";
import { z } from "zod";
import { HttpError } from "../http-error.js";
import { Routes } from "../routes/index.js";

export class Application {
	#app = express();

	constructor(handlers) {
		z.config(z.locales.ru());
		this.#app.disable("x-powered-by");
		Routes.register(this.#app, handlers);
		this.#app.use(Application.handleError);
	}

	listen(port) {
		return this.#app.listen(port);
	}

	static handleError(err, _req, res, _next) {
		if (err instanceof z.ZodError) {
			return res.status(400).json({ error: err.issues[0].message });
		}
		if (err instanceof HttpError) {
			return res.status(err.status).json({ error: err.message });
		}
		if (err.status >= 400 && err.status < 500) {
			return res.status(err.status).json({ error: "Некорректный запрос" });
		}
		res.status(500).json({ error: "Внутренняя ошибка сервера" });
	}
}
