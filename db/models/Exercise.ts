import { Model, Relation } from '@nozbe/watermelondb';
import { field, relation } from '@nozbe/watermelondb/decorators';
import Equipment, { IEquipment } from './Equipment';

export interface IExercise {
    id: string;
    equipment_id: string;
    reps: number;
    sets: number;
    created_at: number;

    equipment: IEquipment;
}

export default class Exercise extends Model {
    static table = 'exercises';

    static associations = {
        equipment: { type: 'belongs_to', key: 'equipment_id' },
    } as const; // Wichtig für TypeScript

    @field('equipment_id') equipmentId!: string;
    @field('reps') reps!: number
    @field('sets') sets!: number
    @field('weight') weight!: number;
    @field('created_at') createdAt!: number;


    // Definiert die Relation (wie 'belongsTo' in Laravel)
    @relation('equipment', 'equipment_id') equipment!: Relation<Equipment>;
}