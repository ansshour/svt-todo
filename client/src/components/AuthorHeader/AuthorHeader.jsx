import { Button, Group, Text } from "@mantine/core";

export const AuthorHeader = ({ author, onSignOut }) => (
	<Group component="header" justify="space-between">
		<Text>
			{author.fullName}{" "}
			<Text span c="dimmed" size="sm">
				@{author.login}
			</Text>
		</Text>
		<Button variant="subtle" onClick={onSignOut}>
			Выйти
		</Button>
	</Group>
);
