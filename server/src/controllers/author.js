export class AuthorController {
	constructor(author) {
		this.author = author;
	}

	login = (_req, res) => res.type("text/plain").send(this.author.login);
	profile = (_req, res) => res.json(this.author);
}
