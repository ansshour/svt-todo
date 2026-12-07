\getenv app_password APP_DB_PASSWORD
\getenv review_password REVIEW_DB_PASSWORD

BEGIN;
CREATE ROLE todo_app LOGIN PASSWORD :'app_password';
CREATE ROLE todo_review LOGIN PASSWORD :'review_password';

REVOKE ALL ON DATABASE todo FROM PUBLIC;
GRANT CONNECT ON DATABASE todo TO todo_app, todo_review;
REVOKE ALL ON SCHEMA public FROM PUBLIC;
GRANT USAGE ON SCHEMA public TO todo_app, todo_review;

CREATE TABLE tasks (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    "ownerLogin" text NOT NULL,
    title text NOT NULL CHECK (char_length(btrim(title)) BETWEEN 1 AND 200),
    done boolean NOT NULL DEFAULT false,
    "runId" text NOT NULL CHECK ("runId" ~ '^[A-Za-z0-9_-]{1,64}$'),
    "createdAt" timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT, INSERT, UPDATE, DELETE ON tasks TO todo_app, todo_review;
COMMIT;
