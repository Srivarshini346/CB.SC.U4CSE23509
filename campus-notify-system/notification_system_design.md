# Notification System Design (Stage 1 & 2)

## Terms & Conditions (summary)
- Confidentiality and non-tampering: use this material only for the evaluation.
- Mandatory Logging Integration: use the `logging_middleware` package created in this repo. Built-in language loggers or console-only logging is not allowed for evaluation.
- Authentication: for this evaluation assume pre-authorised access. Your app must not require user registration/login.

## Deliverables (summary)
- Create `logging_middleware` reusable package.
- Implement Stage 1: Priority Inbox logic (server-side or small program) that selects top `n` notifications.
- Implement Stage 2: Frontend (React/Next) that fetches notifications and displays all + priority notifications.
- All code and screenshots must be pushed to this repository.

## Registration & Auth (Test Server)
- Registration API (POST): `http://20.207.122.201/evaluation-service/register`
- Auth API (POST): `http://20.207.122.201/evaluation-service/auth`
- Save `clientID` and `clientSecret` returned by registration. Use the auth endpoint to obtain `access_token` for protected routes.

Example registration request body:

```
{
	"email": "ramkrishna@abc.edu",
	"name": "Ram Krishna",
	"mobileNo": "9999999999",
	"githubUsername": "github",
	"rollNo": "aa1bb",
	"accessCode": "xgAsNC"
}
```

## Notification API (Stage 1)
- GET `http://20.207.122.201/evaluation-service/notifications`
- Protected route (requires Authorization token)
- Response contains `notifications` array where each item includes `ID`, `Type`, `Message`, and `Timestamp`.

Example notification types: `Event`, `Result`, `Placement`.

## Priority Inbox (Stage 1)
- Produce top `n` unread notifications by combining:
	- Weight (placement > result > event)
	- Recency
- Implementation may be in any language; DB is not required. New notifications will keep coming; maintain top list efficiently.

## Logging Middleware (requirements)
- Provide a reusable function `Log(stack, level, package, message)` that calls the Test Server Log API:
	- POST `http://20.207.122.201/evaluation-service/logs`
- Constraints:
	- API is a protected route (use access token)
	- Acceptable lower-case values:
		- `stack`: `backend`, `frontend`
		- `level`: `debug`, `info`, `warn`, `error`, `fatal`
		- `package`: backend-only packages (`cache`,`controller`,`cron_job`,`db`,`domain`,`handler`,`repository`,`route`,`service`), frontend-only packages (`api`,`component`,`hook`,`page`,`state`,`style`), and common packages (`auth`,`config`,`middleware`,`utils`)

Example Log body:

```
{
	"stack":"backend",
	"level":"error",
	"package":"handler",
	"message":"received string, expected bool"
}
```

Example Log usage:

```
Log("backend", "error", "handler", "received string, expected bool")
```

## Stage 2 (Frontend)
- Build a responsive React/Next app that displays all notifications and priority notifications.
- The notifications API now supports query parameters: `limit`, `page`, `notification_type`.
- Use Material UI for styling (native CSS only is allowed but Material UI preferred). App should run at `http://localhost:3000` for evaluation.

---

Place your stage explanation and screenshots under the heading `Stage 1` / `Stage 2` in this file when submitting.
