# Campus Notify System

This repository contains the frontend, backend and a reusable `logging_middleware` used for the Campus Hiring Evaluation.

Logging middleware:

- `logging_middleware/index.js` exports `Log(stack, level, package, message, opts)` which posts logs to the evaluation server.
- Frontend wrapper: `notification_app_fe/src/services/log.js` exports `log()` for use in React components.
- Example backend usage is in `notification_app_be/routes/notifications.js` and `notification_app_be/services/priorityService.js`.

See `notification_system_design.md` for stage descriptions, API details and submission notes.

