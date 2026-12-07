import { useCallback, useEffect, useState } from "react";
import { fetchSession } from "../api.js";

const tokenKey = "todo.accessToken";

export const useSession = () => {
	const [restoreToken, setRestoreToken] = useState(() =>
		localStorage.getItem(tokenKey),
	);
	const [session, setSession] = useState(null);
	const [error, setError] = useState("");
	const [busy, setBusy] = useState(false);

	const signOut = useCallback(() => {
		localStorage.removeItem(tokenKey);
		setRestoreToken(null);
		setSession(null);
		setError("");
	}, []);

	const reportError = useCallback(
		(error) => {
			if (error.status === 401) signOut();
			setError(error.message);
		},
		[signOut],
	);

	useEffect(() => {
		if (!restoreToken) return;

		let active = true;
		fetchSession(restoreToken).then(
			(session) => {
				if (active) setSession(session);
			},
			(error) => {
				if (active) reportError(error);
			},
		);

		return () => {
			active = false;
		};
	}, [restoreToken, reportError]);

	const run = async (action) => {
		setBusy(true);
		setError("");
		try {
			await action();
			return true;
		} catch (error) {
			reportError(error);
			return false;
		} finally {
			setBusy(false);
		}
	};

	const signIn = (value) =>
		run(async () => {
			const session = await fetchSession(value.trim());
			localStorage.setItem(tokenKey, session.token);
			setSession(session);
		});

	return { session, restoreToken, busy, error, signIn, signOut, run };
};
