import { Q } from '@nozbe/watermelondb'; // Import für Query-Tools
import { withObservables } from '@nozbe/watermelondb/react';
import { useRouter } from 'expo-router';
import { database } from '../db'; // Deine DB-Verbindung
import Equipment from '../db/models/Equipment';
import EquipmentList from './equipment-list'; // Unsere "dumme" UI-Komponente

// --- 1. Die Logik zum Erstellen und Löschen ---

// --- 2. Die Reaktivität (Der "Zauber") ---

// 'withObservables' verbindet WDB mit React-Props.
const enhance = withObservables(
  [], // Leeres Array, falls keine eigenen Props benötigt werden
  () => ({
    // 'equipment' wird zur Prop für die 'EquipmentList'-Komponente
    equipment: database
      .get<Equipment>('equipment') // Hole die 'equipment'-Tabelle
      .query(
        Q.sortBy('name', Q.asc)
      )
      .observe(), // '.observe()' macht die Abfrage reaktiv!
  })
);

// --- 3. Der Container ---

// Wende den 'enhance'-HOC auf deine 'EquipmentList'-UI an
const EquipmentListContainer = enhance(EquipmentList);

// Füge die Delete/Edit-Handler hinzu (oder übergib sie im 'enhance')
// Wir machen es hier einfach und erstellen einen finalen Wrapper:
const FinalEquipmentList: React.FC = () => {
  const router = useRouter();

  const handleDelete = async (id: string) => {
    await database.write(async () => {
      // Finde den Eintrag anhand der ID
      const itemToDelete = await database.get<Equipment>('equipment').find(id);
      // Lösche ihn
      await itemToDelete.destroyPermanently();
    });
  };

  const handleEdit = (id: string) => {
    router.push(`/equipment/${id}`);
    // Hier würdest du z.B. zu einem Edit-Screen navigieren
    // router.push(`/equipment/edit/${id}`);
  };

  return (
    <EquipmentListContainer
      onDeleteItem={handleDelete}
      onEditItem={handleEdit}
    />
  );
};

export default FinalEquipmentList;