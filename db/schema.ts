import { appSchema, tableSchema } from '@nozbe/watermelondb';

export const mySchema = appSchema({
  version: 2,
  tables: [
    tableSchema({
      name: 'equipment',
      columns: [
        { name: 'name', type: 'string' },
      ],
    }),
    tableSchema({
      name: 'exercises',
      columns: [
        { name: 'equipment_id', type: 'string', isIndexed: true },
        { name: 'reps', type: 'number' },
        { name: 'sets', type: 'number' },
        { name: 'weight', type: 'number', },
        { name: 'created_at', type: 'number', isIndexed: true }
      ],
    }),
  ],
});