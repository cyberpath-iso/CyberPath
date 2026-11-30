# Server

All server code lives here, grouped by feature.

Two ground rules:

1. Only code under `src/server` touches the database.
2. Features ask each other for data. They never read each other's tables.
