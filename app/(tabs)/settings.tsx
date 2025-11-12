import { Button, ButtonText } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";
import { useRouter } from "expo-router";
import { StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";



export default function SettingsScreen() {
    const router = useRouter();

    return (
        <SafeAreaView>
            <View style={styles.container}>
                <View style={styles.cardContainer}>
                    <Card variant="elevated">
                        <Heading size="md" className="mb-1">
                            Geräte
                        </Heading>
                        <Text>
                            Hier kannst du die verfügbaren Geräte verwalten und neue Geräte hinzufügen, mit denen du trainierst.
                        </Text>

                        <Button onPress={() => router.push('/equipment')} variant="link" style={{ marginTop: 12 }}>
                            <ButtonText>
                                Zu den Geräten
                            </ButtonText>
                        </Button>    
                    </Card>

                    <Card variant="elevated">
                        <Heading size="md" className="mb-1">
                            Hilfe
                        </Heading>
                        <Text>
                            Hier kannst du dir Hilfe und Support holen, falls du Fragen oder Probleme hast.
                        </Text>

                        <Button onPress={() => router.push('/help')} variant="link" style={{ marginTop: 12 }}>
                            <ButtonText>
                                Zur Hilfe
                            </ButtonText>
                        </Button>    
                    </Card>
                </View>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        display: 'flex',
        flexDirection: 'column',
        paddingHorizontal: 16,
        height: '100%',
    },
    cardContainer: {
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
    }
});