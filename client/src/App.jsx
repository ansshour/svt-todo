import { Alert, Button, Container, Fieldset, Stack, Text, Title } from "@mantine/core";
import { AuthorHeader } from "./components/AuthorHeader/AuthorHeader";
import { EntryForm } from "./components/EntryForm/EntryForm";
import { TaskList } from "./components/TaskList/TaskList";
import { useSession } from "./hooks/useSession";

export const App = () => {
	const { session, restoreToken, busy, error, signIn, signOut, run } = useSession();

	let content;
	if (session) {
		content = (
			<Stack gap="lg">
				<AuthorHeader author={session.author} onSignOut={signOut} />
				<TaskList token={session.token} initialTasks={session.initialTasks} run={run} />
			</Stack>
		);
	} else if (restoreToken) {
		content = error ? (
			<Button onClick={() => signIn(restoreToken)}>Повторить</Button>
		) : (
			<Text role="status">Загружаем список дел…</Text>
		);
	} else {
		content = (
			<EntryForm
				id="token"
				name="token"
				type="password"
				autoComplete="off"
				label="Токен доступа"
				buttonText="Войти"
				onSubmit={signIn}
			/>
		);
	}

	return (
		<Container
			component="main"
			size="sm"
			py={{ base: "xl", sm: 64 }}
			style={{ overflowWrap: "anywhere" }}
		>
			<Stack gap="lg">
				<Title>Список дел</Title>
				<Fieldset disabled={busy}>{content}</Fieldset>
				{error && <Alert color="red">{error}</Alert>}
			</Stack>
		</Container>
	);
};
