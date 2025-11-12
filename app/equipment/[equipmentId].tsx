import { Button, ButtonText } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { FormControl, FormControlLabel, FormControlLabelText } from "@/components/ui/form-control";
import { Input, InputField } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { database } from "@/db";
import Equipment from "@/db/models/Equipment";
import { router, Stack, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";


export default function EquipmentEditScreen() {
    const [name, setName] = useState('');
    const [isLoading, setIsLoading] = useState(true);
    const [equipment, setEquipment] = useState<Equipment | null>(null);
    const [isUpdating, setIsUpdating] = useState(false);

    const param = useLocalSearchParams();

    useEffect(() => {
        async function fetchEquipment() {
            const equipmentId = param.equipmentId;

            const equip = await database.get<Equipment>('equipment').find(equipmentId as string);

            if (equip) {
                setEquipment(equip);
                setName(equip.name);
            }
            setIsLoading(false);
        }

        fetchEquipment();
    }, []);

    const onSubmit = async () => {
        setIsUpdating(true);

        if (name.length === 0 || name.length > 255 || !equipment) {
            return;
        }

        await database.write(async () => {
            await equipment.update(equip => {
                equip.name = name;
            });
        })
        setIsUpdating(false);
        router.back();
    }

    return (
        <SafeAreaView style={{ paddingHorizontal: 16, paddingVertical: 10 }}>
            <Stack.Screen options={{ title: equipment?.name }} />

            {isLoading ? (
                <Spinner />
            ) : (
                <Card style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                    <FormControl>
                        <FormControlLabel>
                            <FormControlLabelText>
                                Name
                            </FormControlLabelText>
                        </FormControlLabel>
                        <Input>
                            <InputField value={name} onChangeText={setName} />
                        </Input>
                    </FormControl>

                    <Button onPress={onSubmit} isDisabled={isLoading || name.length === 0}>
                    {!isUpdating ? (
                        <ButtonText>
                            Gerät aktualisieren
                        </ButtonText>
                    ) : (
                        <Spinner />
                    )}
                </Button>
                </Card>
            )}
        </SafeAreaView>
    );
}