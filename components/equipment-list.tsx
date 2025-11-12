import React from 'react';
import { FlatList, ListRenderItemInfo, StyleSheet } from 'react-native';
import Equipment from '../db/models/Equipment'; // Importiere dein Model (für den Typ)
import { SwipeableCard } from './swipeable-card'; // Deine Swipeable-Komponente
import { Text } from './ui/text';

// 1. Definiere die Props, die diese Komponente erwartet.
//    'equipment' ist ein Array von Equipment-Model-Instanzen.
interface EquipmentListProps {
  equipment: Equipment[];
  onDeleteItem: (id: string) => void;
  onEditItem: (id: string) => void;
}

// 2. Eine separate Komponente für das Rendering jedes Listeneintrags
const EquipmentItem: React.FC<{ 
  item: Equipment;
  onDelete: (id: string) => void;
  onEdit: (id: string) => void;
}> = ({ item, onDelete, onEdit }) => {
  return (
    <SwipeableCard
      item={item} // WatermelonDB-Objekte haben immer eine 'id'
      onDelete={onDelete}
      onEdit={onEdit}
    >
      {/* Greife auf die Felder zu, als wären sie normale Eigenschaften */}
      <Text style={styles.itemName}>{item.name}</Text>
    </SwipeableCard>
  );
};

// 3. Die Haupt-Listenkomponente
const EquipmentList: React.FC<EquipmentListProps> = ({ 
  equipment, 
  onDeleteItem, 
  onEditItem 
}) => {

  const renderItem = ({ item }: ListRenderItemInfo<Equipment>) => (
    <EquipmentItem 
      item={item} 
      onDelete={onDeleteItem} 
      onEdit={onEditItem} 
    />
  );

  return (
    <FlatList
      data={equipment}
      keyExtractor={(item) => item.id}
      renderItem={renderItem}
      ListEmptyComponent={<Text style={styles.emptyText}>Keine Ausrüstung vorhanden.</Text>}
    />
  );
};

export default EquipmentList;

const styles = StyleSheet.create({
  itemName: {
    fontSize: 18,
    padding: 10,
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 20,
    color: 'gray',
  },
});