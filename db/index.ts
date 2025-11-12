import { Database } from '@nozbe/watermelondb';
import SQLiteAdapter from '@nozbe/watermelondb/adapters/sqlite';
import migrations from './migrations';
import Equipment from './models/Equipment';
import Exercise from './models/Exercise';
import { mySchema } from './schema';

// 1. Der Adapter (sagt WDB, wie es mit SQLite sprechen soll)
const adapter = new SQLiteAdapter({
  schema: mySchema,
  // (Optional) Zeigt SQL-Queries in der Konsole an
  jsi: true, // <-- WICHTIG: Nutze die JSI-Implementierung!
  // onSetUpError: (error) => { ... }
  migrations: migrations
});

// 2. Die Datenbank-Instanz
export const database = new Database({
  adapter,
  modelClasses: [
    Equipment,
    Exercise,
  ],
});