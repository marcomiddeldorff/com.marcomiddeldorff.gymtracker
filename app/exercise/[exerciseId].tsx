import { Button, ButtonSpinner, ButtonText } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { FormControl, FormControlLabel, FormControlLabelText } from "@/components/ui/form-control";
import { ChevronDownIcon } from "@/components/ui/icon";
import { Input, InputField } from "@/components/ui/input";
import { Select, SelectBackdrop, SelectContent, SelectDragIndicator, SelectDragIndicatorWrapper, SelectIcon, SelectInput, SelectItem, SelectPortal, SelectTrigger } from "@/components/ui/select";
import { Spinner } from "@/components/ui/spinner";
import { database } from "@/db";
import Equipment from "@/db/models/Equipment";
import Exercise from "@/db/models/Exercise";
import { router, Stack, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { FlatList } from "react-native-gesture-handler";
import { SafeAreaView } from "react-native-safe-area-context";



export default function ExerciseEditScreen() {
    const [equipment, setEquipment] = useState<Equipment[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [sets, setSets] = useState('');
    const [repetitions, setRepetitions] = useState('');
    const [weight, setWeight] = useState('');
    const [isCreating, setIsCreating] = useState(false);
    const [selectedEquipment, setSelectedEquipment] = useState<string | null>(null);

    const params = useLocalSearchParams();

    useEffect(() => {
        async function fetchEquipment() {
            const equipmentCollection = await database.get<Equipment>('equipment').query().fetch()

            setEquipment(equipmentCollection);
            setIsLoading(false);
        }

        async function fetchExercise() {
            setIsLoading(true);

            const exercise = await database.get<Exercise>('exercises').find(params.exerciseId as string);

            if (!exercise) {
                router.back();

                return;
            }

            setSelectedEquipment(exercise.equipmentId);
            setSets(exercise.sets.toString());
            setRepetitions(exercise.reps.toString());
            setWeight(exercise.weight ? exercise.weight.toString() : '');
        }

        fetchExercise();
        fetchEquipment();
    }, []);

    const onSubmit = async () => {
        setIsCreating(true);

        if (!canSubmit()) {
            setIsCreating(false);
            return;
        }

        await database.write(async () => {
            const exercise = await database.get<Exercise>('exercises').find(params.exerciseId as string)
        

            await exercise.update(exercise => {
                exercise.sets = parseInt(sets, 10);
                exercise.reps = parseInt(repetitions, 10);
                exercise.equipmentId = selectedEquipment!;
                exercise.weight = Number(weight);
            });
        });
        router.back();
        setIsCreating(false);
    }

    const canSubmit = () => {
        if (sets.length === 0 || repetitions.length === 0 || !selectedEquipment || weight.length === 0) {
            return false;
        }

        return true;
    };

    return (
        <SafeAreaView style={{ paddingHorizontal: 16, paddingVertical: 10 }}>
            <Stack.Screen options={{ title: 'Übung bearbeiten' }} />

            {isLoading ? (
                <Spinner />
            ) : (
                <Card style={{ flexDirection: 'column', gap: 12 }}>
                    <FormControl>
                        <FormControlLabel>
                            <FormControlLabelText>
                                Wähle das Gerät aus, das du für diese Übung verwenden möchtest:
                            </FormControlLabelText>
                        </FormControlLabel>

                        <Select selectedValue={selectedEquipment} onValueChange={setSelectedEquipment}>
                            <SelectTrigger>
                                <SelectInput style={{ flex: 1 }}
                                    placeholder="Gerät auswählen" />
                                <SelectIcon as={ChevronDownIcon} />
                            </SelectTrigger>
                            <SelectPortal>
                                <SelectBackdrop />
                                <SelectContent>
                                    <SelectDragIndicatorWrapper>
                                        <SelectDragIndicator />
                                    </SelectDragIndicatorWrapper>
                                    <FlatList data={equipment} keyExtractor={(item) => item.id.toString()} renderItem={({ item }) => (
                                        <SelectItem style={{ width: '100%' }} label={item.name} value={item.id.toString()} />
                                    )}>
                                    </FlatList>
                                </SelectContent>
                            </SelectPortal>
                        </Select>
                    </FormControl>

                    <FormControl>
                        <FormControlLabel>
                            <FormControlLabelText>
                                Wie viele Sätze hast du gemacht?
                            </FormControlLabelText>
                        </FormControlLabel>
                        <Input>
                            <InputField inputMode="decimal" value={sets} onChangeText={setSets} />
                        </Input>
                    </FormControl>

                    <FormControl>
                        <FormControlLabel>
                            <FormControlLabelText>
                                Wie viele Wiederholungen hast du gemacht?
                            </FormControlLabelText>
                        </FormControlLabel>
                        <Input>
                            <InputField inputMode="decimal" value={repetitions} onChangeText={setRepetitions} />
                        </Input>
                    </FormControl>

                    <FormControl>
                        <FormControlLabel>
                            <FormControlLabelText>
                                Mit wie viel Gewicht hast du trainiert? (in kg)
                            </FormControlLabelText>
                        </FormControlLabel>
                        <Input>
                            <InputField inputMode="decimal" value={weight} onChangeText={setWeight} />
                        </Input>
                    </FormControl>

                    <Button onPress={onSubmit}>
                        {isCreating && <ButtonSpinner />}
                        <ButtonText>
                            Übung aktualisieren
                        </ButtonText>
                    </Button>
                </Card>
            )}
        </SafeAreaView>
    );
}