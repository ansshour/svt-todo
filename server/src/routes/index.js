import express from "express";

export class Routes {
	static register(app, { author, todos, access }) {
		app.get("/login/", author.login);

		const api = express.Router();
		api.use(access.checkAccess, express.json());
		api.get("/author/", author.profile);
		api.route("/tasks/").get(todos.list).post(todos.create);
		api
			.route("/tasks/:id/")
			.get(todos.get)
			.patch(todos.update)
			.delete(todos.remove);
		api.use((_req, res) =>
			res.status(404).json({ error: "Маршрут не найден" }),
		);

		app.use("/api", api);
	}
}
