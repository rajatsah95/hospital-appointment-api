# Hospital Appointment API

Node.js + TypeScript + Prisma 7 CRUD module for patients, doctors, and appointments.

## Assumed database shape

This project includes `prisma/init.sql` defining the tables and columns expected by the TypeScript code. If your lesson's Block 1 DDL differs, update the SQL and schema mappings to match it before running CRUD tests.

## Setup

1. Create a PostgreSQL database named `hospital_api`.
2. Run `prisma/init.sql` against that database.
3. Copy `.env.example` to `.env` and set your PostgreSQL credentials.
4. Install and generate:

```bash
npm install
npx prisma generate
```

5. Seed and test:

```bash
npx prisma db seed
npx tsx src/test.ts
```

## Prisma 7 config filename

Prisma CLI auto-discovers `prisma.config.ts`. The assignment text calls this `prisma7.config.ts`; if your installed Prisma CLI does not discover that filename, rename it to `prisma.config.ts` (and update `tsconfig.json` include). The config contents are the same.

## Introspection workflow

If following the lesson's introspection requirement, after running the SQL DDL:

```bash
npx prisma db pull
```

Then compare the introspected schema with `prisma/schema.prisma`, preserving the model/field mappings and native date/time types. Run `npx prisma generate` again.

## Notes

- `.env` is intentionally not included. Never commit database credentials.
- `generated/prisma/` is generated locally and ignored by Git.
- `appointmentTime` uses PostgreSQL `TIME(6)`, represented by Prisma as `DateTime @db.Time(6)`.
- The seed script clears existing appointment, patient, and doctor rows before inserting its sample data. Use only on a disposable development database.
