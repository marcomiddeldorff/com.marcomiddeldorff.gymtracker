import { Input, InputField } from '@/components/ui/input'; // Dein Pfad zu Gluestack
import DateTimePicker, {
    type DateTimePickerEvent
} from '@react-native-community/datetimepicker';
import React, { useState } from 'react';
import { Platform, Pressable, View } from 'react-native';
import { ChevronDownIcon, Icon } from './ui/icon';

// Definiere die Props, die unsere Komponente annehmen soll
interface CustomDatePickerProps {
    value: Date;
    onChange: (newDate: Date) => void;
}

export const CustomDatePicker: React.FC<CustomDatePickerProps> = ({ value, onChange }) => {
    const [showPicker, setShowPicker] = useState(false);

    // Diese Funktion wird vom Picker aufgerufen
    const onDateChange = (
        event: DateTimePickerEvent,
        selectedDate?: Date
    ) => {
        // Auf Android wird der Picker durch "OK" oder "Abbrechen" geschlossen
        // Auf iOS (mit 'spinner') bleibt er offen, daher setzen wir 'showPicker' manuell
        if (Platform.OS === 'android') {
            setShowPicker(false);
        }

        // Wir setzen das Datum nur, wenn der Benutzer eines ausgewählt hat
        // (z.B. nicht, wenn er "Abbrechen" drückt)
        if (selectedDate) {
            onChange(selectedDate);
        }
    };

    // Formatiere das Datum für die Anzeige im Input-Feld
    const formattedDate = value.toLocaleDateString('de-DE', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
    });

    return (
        <View>
            {/* 1. Das "falsche" Input-Feld (als Button) */}
            {/* Pressable wird um das Input gewickelt, um den Klick abzufangen */}
            <Pressable onPress={() => setShowPicker(true)}>
                <Input isReadOnly>
                    <InputField
                        value={formattedDate}
                        placeholder="Datum auswählen"
                        // 'pointerEvents="none"' stellt sicher, dass der Klick 
                        // an 'Pressable' geht, nicht an das InputField
                        pointerEvents="none"
                    />
                    <Icon as={ChevronDownIcon} />
                </Input>
            </Pressable>

            {/* 2. Der eigentliche DatePicker */}
            {/* Er wird nur gerendert, wenn showPicker true ist */}
            {showPicker && (
                <DateTimePicker
                    testID="dateTimePicker"
                    value={value}
                    mode="date"
                    display="default" // 'default' = Modal (Android) / Compact (iOS)
                    onChange={onDateChange}
                />
            )}

            {/* TIPP FÜR iOS: 
        Wenn du auf iOS den alten "Spinner" (das Rad) statt des
        kompakten Kalenders möchtest, kannst du 'display' anpassen
        und den Picker in ein Modal packen.
        
        display="spinner" 
      */}
        </View>
    );
};