import { database } from "@/db";
import Exercise from "@/db/models/Exercise";
import { Q } from "@nozbe/watermelondb";
import { withObservables } from "@nozbe/watermelondb/react";
import { useRouter } from "expo-router";
import ExerciseList from "./exercise-list";

const startOfToday = new Date().setHours(0, 0, 0, 0);

const enhance = withObservables(
    [],
    () => ({
        exercises: database
            .get<Exercise>('exercises')
            .query(
                Q.sortBy('created_at', Q.desc),
                Q.where('created_at', Q.gte(startOfToday))
            )
            .observe(),
    })
)

const ExerciseListContainer = enhance(ExerciseList);

const FinalExerciseList: React.FC = () => {
    const router = useRouter();

    const handleDelete = async (id: string) => {
        await database.write(async () => {
            // Finde den Eintrag anhand der ID
            const itemToDelete = await database.get<Exercise>('exercises').find(id);
            // Lösche ihn
            await itemToDelete.destroyPermanently();
        });
    };

    const handleEdit = (id: string) => {
        router.push(`/exercise/${id}`);
    };

    return (
        <ExerciseListContainer
            onDeleteItem={handleDelete}
            onEditItem={handleEdit}
        />
    );
}

export default FinalExerciseList;