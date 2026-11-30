# Full-Stack Task Manager: class code

The code from the Full-Stack lectures: a React + Vite client, a Django REST API, and PostgreSQL, run together with Docker Compose behind Nginx.

## One branch per lecture

Each branch is the code at the **end** of that lecture. Start a lecture from the branch before it.

| Branch | Where it ends |
|---|---|
| `start` | Before Lecture 1: the Project Layout template run with the Back-End unit's Docker Compose setup (same code as [task-manager-starter](https://github.com/kabeier/task-manager-starter)) |
| `lecture-1-compose-back-end` | Postgres + Django on Gunicorn in Docker Compose |
| `lecture-2-compose-full-stack` | Nginx serves the React build and proxies `/api/` to Django |
| `lecture-3-authentication` | Sign up, log in, stay logged in after a refresh, log out |
| `lecture-4-crud` | Create, read, update and delete your own tasks |
| `main` | Same as `lecture-4-crud` |

```bash
git clone -b lecture-2-compose-full-stack https://github.com/kabeier/intro-full-stack-code.git task-manager
cd task-manager
```

## Run it

On the `start` branch, run it like the Pokedex: `docker compose up -d --build`, then `docker compose exec backend python manage.py makemigrations` and `... migrate`.

From Lecture 1 on:

```bash
cp server/.env.example server/.env      # the database settings (never commit .env)
cd client && npm install && npm run build && cd ..   # Nginx serves client/dist (Lecture 2 on)
docker compose up -d --build
docker exec -it django-container python manage.py migrate
```

Open http://localhost (Lecture 2 on) or http://localhost:8000/api/v1/test/ (Lecture 1).
While you work on the client: `cd client && npm run watcher`, then refresh the browser.

Stop everything: `docker compose down`. Add `-v` to also delete the database.

## Different from the curriculum

| File | Change | Why |
|---|---|---|
| `server/task_api/settings.py` | `import os` at the top | the settings read `os.environ` |
| `docker-compose.yml` | no `version:` line | Docker Compose ignores it and prints a warning |
| `client/Dockerfile` | `node:24` | Vite needs Node 20.19 or newer |
| `client/.dockerignore` | `node_modules`, `dist` | keeps your laptop's packages out of the image |
| `server/user_app/views.py` | `CreateUser` needs no token | so a new user can sign up |
| `client/src/utilities.jsx` | `validateStatus: () => true` | axios returns every response, so the status checks run |
| `client/src/components/TaskDisplay.jsx` | `import { updateTask as editTask, ... }` | the handler calls `editTask` |
