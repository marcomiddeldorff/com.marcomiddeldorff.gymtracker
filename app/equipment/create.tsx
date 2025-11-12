import { Button, ButtonText } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { FormControl, FormControlLabel, FormControlLabelText } from "@/components/ui/form-control";
import { Input, InputField } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { database } from "@/db";
import Equipment from "@/db/models/Equipment";
import { Stack, useRouter } from "expo-router";
import { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";



export default function EquipmentCreateScreen() {
    const [name, setName] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const router = useRouter();

    const onSubmit = async () => {
        setIsLoading(true);

        if (name.length === 0 || name.length > 255) {
            return;
        }

        const equipments = await database.get<Equipment>('equipment');

        await database.write(async () => {
            await equipments.create(equip => {
                equip.name = name;
            });
        })

        setIsLoading(false);

        router.back();

    }

    return (
        <SafeAreaView style={{ paddingHorizontal: 16, paddingVertical: 10 }}>
            <Stack.Screen options={{ title: 'Neues Gerät erstellen' }} />

            <Card style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <FormControl isRequired={true}>
                    <FormControlLabel>
                        <FormControlLabelText>
                            Gerät-Name
                        </FormControlLabelText>
                    </FormControlLabel>
                    <Input>
                        <InputField type="text" value={name} onChangeText={setName} />
                    </Input>
                </FormControl>

                <Button onPress={onSubmit} isDisabled={isLoading || name.length === 0}>
                    {!isLoading ? (
                        <ButtonText>
                        Gerät speichern
                    </ButtonText>
                    ) : (
                        <Spinner />
                    )}
                </Button>
            </Card>
        </SafeAreaView>
    );
}