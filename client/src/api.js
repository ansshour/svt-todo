export const request = async (token, path, method = "GET", body) => {
	const headers = {
		Authorization: `Bearer ${token}`,
	};

	if (body) {
		headers["Content-Type"] = "application/json";
	}

	const response = await fetch("/api/" + path, {
		method,
		headers,
		body: JSON.stringify(body),
	});

	if (!response.ok) {
		const data = await response.json().catch(() => ({}));
		const error = new Error(data.error || `Ошибка сервера (${response.status})`);
		error.status = response.status;
		throw error;
	}

	if (response.status !== 204) {
		return response.json();
	}
};

export const fetchSession = async (token) => {
	const [author, initialTasks] = await Promise.all([
		request(token, "author/"),
		request(token, "tasks/?runId=manual"),
	]);
	return { token, author, initialTasks };
};
