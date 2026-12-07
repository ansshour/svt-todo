import { Pool } from "pg";
import { Application } from "./application.js";
import { AuthorController } from "../controllers/author.js";
import { TodoController } from "../controllers/todo.js";
import { AccessMiddleware } from "../middlewares/check-access.js";
import { TodoRepository } from "../repositories/todo.js";
import { TodoService } from "../services/todo.js";

const {
	COURSE_LOGIN: login,
	COURSE_FULL_NAME: fullName,
	API_TOKEN: token,
} = process.env;
if (!login || !fullName || !token)
	throw new Error("Заполните данные автора и API_TOKEN в .env");

const pool = new Pool({ connectionTimeoutMillis: 3000 });
pool.on("error", (error) =>
	console.error("Ошибка соединения с PostgreSQL:", error.code),
);

const repository = new TodoRepository(pool, login);
const service = new TodoService(repository);
const app = new Application({
	author: new AuthorController({ login, fullName }),
	todos: new TodoController(service),
	access: new AccessMiddleware(token),
});

app.listen(3000);
