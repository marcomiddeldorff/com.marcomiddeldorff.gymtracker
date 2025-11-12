import FinalEquipmentList from "@/components/equipment-list-container";
import { Button, ButtonText } from "@/components/ui/button";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { database } from "@/db";
import Equipment from "@/db/models/Equipment";
import { Q } from '@nozbe/watermelondb';
import { withObservables } from '@nozbe/watermelondb/react';
import { Stack, useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";


export default function EquipmentIndexScreen() {
    const router = useRouter();

    const enhance = withObservables(
        [], // Leeres Array, falls keine eigenen Props benötigt werden
        () => ({
            // 'equipment' wird zur Prop für die 'EquipmentList'-Komponente
            equipment: database
                .get<Equipment>('equipment') // Hole die 'equipment'-Tabelle
                .query(
                    // Optional: Sortiere die Ergebnisse
                    Q.sortBy('name', Q.asc)
                )
                .observe(), // '.observe()' macht die Abfrage reaktiv!
        })
    );

    return (
        <SafeAreaView style={{ paddingHorizontal: 16, paddingVertical: 10 }}>
            <Stack.Screen options={{
                title: 'Geräte', headerRight: () => (
                    <Button variant="link" onPress={() => router.push('/equipment/create')}>
                        <IconSymbol size={20} name="plus" color="#ffffffff" />
                        <ButtonText>
                            Neu
                        </ButtonText>
                    </Button>
                )
            }} />
            <FinalEquipmentList />
        </SafeAreaView>
    );
}