import { Model } from "@nozbe/watermelondb";
import { text, writer } from '@nozbe/watermelondb/decorators';

export interface IEquipment {
    id: string;
    name: string;
}

export default class Equipment extends Model {
    static table = 'equipment';

    @text('name') name!: string;

    @writer async addEquipment(name: string) {
        const equipment = await this.collections.get('equipment').create(equip => {
            equip.name = name;
        })

        return equipment;
    }
}