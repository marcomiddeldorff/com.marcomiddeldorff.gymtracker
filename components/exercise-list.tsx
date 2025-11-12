import Exercise from "@/db/models/Exercise";
import { ListRenderItemInfo } from "react-native";
import { FlatList } from "react-native-gesture-handler";
import ExerciseItem from "./exercise-item";
import { Text } from "./ui/text";

interface ExerciseListProps {
    exercises: Exercise[];
    onDeleteItem: (id: string) => void;
    onEditItem: (id: string) => void;
}

export default function ExerciseList({ exercises, onDeleteItem, onEditItem }: ExerciseListProps) {

    const renderItem = ({ item }: ListRenderItemInfo<Exercise>) => (
        <ExerciseItem item={item} onDelete={onDeleteItem} onEdit={onEditItem} />
    )

    return (
        <FlatList
            data={exercises}
            renderItem={renderItem}
            keyExtractor={item => item.id}
            ListEmptyComponent={<Text>Kein Satz vorhanden.</Text>}
        />
    );
}