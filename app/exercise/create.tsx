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
import { router, Stack } from "expo-router";
import { useEffect, useState } from "react";
import { FlatList } from "react-native-gesture-handler";
import { SafeAreaView } from "react-native-safe-area-context";



export default function ExerciseCreateScreen() {
    const [equipment, setEquipment] = useState<Equipment[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [sets, setSets] = useState('');
    const [repetitions, setRepetitions] = useState('');
    const [weight, setWeight] = useState('');
    const [isCreating, setIsCreating] = useState(false);
    const [selectedEquipment, setSelectedEquipment] = useState<string | null>(null);

    useEffect(() => {
        async function fetchEquipment() {
            setIsLoading(true);
            const equipmentCollection = await database.get<Equipment>('equipment').query().fetch()

            setEquipment(equipmentCollection);
            setIsLoading(false);
        }

        fetchEquipment();
    }, []);

    const onSubmit = async () => {
        setIsCreating(true);

        if (!canSubmit()) {
            setIsCreating(false);
            return;
        }

        await database.write(async () => {
            await database.get<Exercise>('exercises').create(exercise => {
                exercise.sets = parseInt(sets, 10);
                exercise.reps = parseInt(repetitions, 10);
                exercise.equipmentId = selectedEquipment!;
                exercise.weight = parseInt(weight, 10);
            });
        });
        router.back();
        setIsCreating(false);
    }

    const canSubmit = () => {
        console.log(sets, repetitions, selectedEquipment);
        if (sets.length === 0 || repetitions.length === 0 || !selectedEquipment) {
            return false;
        }

        return true;
    };

    return (
        <SafeAreaView style={{ paddingHorizontal: 16, paddingVertical: 10 }}>
            <Stack.Screen options={{ title: 'Neue Übung' }} />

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
                                Mit welchem Gewicht hast du trainiert? (in kg)
                            </FormControlLabelText>
                        </FormControlLabel>
                        <Input>
                            <InputField inputMode="decimal" value={weight} onChangeText={setWeight} />
                        </Input>
                    </FormControl>

                    <Button onPress={onSubmit}>
                        {isCreating && <ButtonSpinner />}
                        <ButtonText>
                            Übung speichern
                        </ButtonText>
                    </Button>
                </Card>
            )}
        </SafeAreaView>
    );
}