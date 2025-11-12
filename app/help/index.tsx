import { Accordion, AccordionContent, AccordionContentText, AccordionHeader, AccordionItem, AccordionTitleText, AccordionTrigger } from "@/components/ui/accordion";
import { Text } from "@/components/ui/text";
import { Stack } from "expo-router";
import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";



export default function HelpIndexScreen() {
    return (
        <SafeAreaView style={{ paddingHorizontal: 16, paddingVertical: 10 }}>
            <Stack.Screen options={{ title: 'Hilfe' }} />

            <View style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <Accordion>
                    <AccordionItem value="a">
                        <AccordionHeader>
                            <AccordionTrigger>
                                <AccordionTitleText>
                                    Wie funktioniert diese App?
                                </AccordionTitleText>
                            </AccordionTrigger>
                        </AccordionHeader>
                        <AccordionContent>
                            <AccordionContentText>
                                Diese App hilft dir dabei, deine Trainingseinheiten zu verfolgen und deine Fortschritte im Fitnessstudio zu dokumentieren. Du kannst Geräte hinzufügen, deine Reps und Sets eingeben und deine Leistungen analysieren.
                            </AccordionContentText>
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="b">
                        <AccordionHeader>
                            <AccordionTrigger>
                                <AccordionTitleText>
                                    Hat die App sonst einen weiteren Nutzen?
                                </AccordionTitleText>
                            </AccordionTrigger>
                        </AccordionHeader>
                        <AccordionContent>
                            <AccordionContentText>
                                Nein. Die App entstand aus der Idee, das Training im Fitnessstudio besser zu dokumentieren und den Fortschritt zu verfolgen. Es gibt keine weiteren versteckten Funktionen oder Zwecke. 
                            </AccordionContentText>
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="c">
                        <AccordionHeader>
                            <AccordionTrigger>
                                <AccordionTitleText>
                                    Wie kann ich Vorschläge und Anregungen für die App einreichen?
                                </AccordionTitleText>
                            </AccordionTrigger>
                        </AccordionHeader>
                        <AccordionContent>
                            <AccordionContentText>
                                Du kannst Vorschläge und Anregungen für die App einreichen, indem du uns eine E-Mail an <Text style={{ color: 'lightblue' }}>marco@marco-middeldorff.de</Text> sendest. Wir freuen uns über dein Feedback!
                            </AccordionContentText>
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </View>
        </SafeAreaView>
    );
}