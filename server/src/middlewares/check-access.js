import { HttpError } from "../http-error.js";

export class AccessMiddleware {
	#authorization;

	constructor(token) {
		this.#authorization = `Bearer ${token}`;
	}

	checkAccess = (req, res, next) => {
		res.set("Cache-Control", "no-store");
		if (req.get("Authorization") !== this.#authorization) {
			throw new HttpError(401, "Неверный токен");
		}
		next();
	};
}
