export class TodoController {
	constructor(service) {
		this.service = service;
	}

	list = async (req, res) => {
		res.json(await this.service.list(req.query.runId));
	};

	create = async (req, res) => {
		const task = await this.service.create(req.body);
		res.status(201).json(task);
	};

	get = async (req, res) => {
		res.json(await this.service.get(req.params.id));
	};

	update = async (req, res) => {
		res.json(await this.service.update(req.params.id, req.body));
	};

	remove = async (req, res) => {
		await this.service.remove(req.params.id);
		res.status(204).end();
	};
}
