import Equipment from "@/db/models/Equipment";
import Exercise from "@/db/models/Exercise";
import { withObservables } from "@nozbe/watermelondb/react";
import { View } from "react-native";
import SwipeableCard from "./swipeable-card";
import { Text } from "./ui/text";

interface ExerciseItemProps {
    exercise: Exercise; // Die 'exercise'-Prop wird vom 'enhance'-HOC bereitgestellt
    equipment: Equipment | null; // Die 'equipment'-Prop (Relation) wird auch bereitgestellt
    onDelete: (id: string) => void; // Diese Props werden 1:1 durchgereicht
    onEdit: (id: string) => void;
}


const ExerciseItemUI: React.FC<ExerciseItemProps> = ({
    exercise,
    equipment,
    onDelete,
    onEdit
}) => {
    // Diese Komponente ist jetzt 'synchron' und rendert, was sie bekommt
    return (
        <SwipeableCard item={exercise} onDelete={onDelete} onEdit={onEdit}>
            <View style={{ padding: 12 }}>
                <Text size="lg">
                    {exercise.sets} Sätze x {exercise.reps} Wiederholungen
                </Text>
                <Text size="sm">
                    {/* Zeige den Namen der geladenen Relation an */}
                    bei <Text size="sm" style={{ color: '#02bcffff', fontWeight: 'bold' }}>{equipment ? equipment.name : "Kein Gerät"} - {exercise.weight ?? 0} kg</Text>
                </Text>
                <Text size="xs">
                    {new Date(exercise.createdAt).toLocaleTimeString()}
                </Text>
            </View>
        </SwipeableCard>
    );
}

// --- 2. Der "Enhancer" (Die WatermelonDB-Magie) ---
// Dies ist der Teil, der die Daten holt.

// 'item' ist die Prop, die die Komponente von der FlatList erhält
const enhance = withObservables(
    ['item'], // 1. Beobachte Änderungen an der 'item'-Prop
    ({ item }: { item: Exercise }) => ({ // 2. Nimm die 'item'-Prop entgegen
        
        // 3. Mache 'exercise' zu einer Prop (beobachtet das Objekt selbst)
        exercise: item.observe(), 
        
        // 4. HIER: Lade die Relation und mache sie zur 'equipment'-Prop
        equipment: item.equipment.observe() 
    })
);

// --- 3. Die exportierte Komponente ---
// Wir exportieren die "dumme" UI, die mit dem "Enhancer" verpackt ist.
export default enhance(ExerciseItemUI);