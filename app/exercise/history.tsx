import { CustomDatePicker } from "@/components/date-picker";
import { Card } from "@/components/ui/card";
import { ChevronDownIcon } from "@/components/ui/icon";
import { Select, SelectBackdrop, SelectContent, SelectDragIndicator, SelectDragIndicatorWrapper, SelectIcon, SelectInput, SelectItem, SelectPortal, SelectTrigger } from "@/components/ui/select";
import Exercise from "@/db/models/Exercise";
import { Q } from "@nozbe/watermelondb";
import { Stack } from "expo-router";
import { useEffect, useState } from "react";
import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const timePeriodLabels: { [key: TimePeriodValue]: string } = {
    today: 'Heute',
    yesterday: 'Gestern',
    current_month: 'Dieser Monat',
    current_year: 'Dieses Jahr',
    custom: 'Eigener Zeitraum'
}

type TimePeriodValue = "today" | "yesterday" | "current_month" | "current_year" | "custom";

const now = new Date();

// 1. Start und Ende des HEUTIGEN Tages
// Klonen Sie 'now', um das Original nicht zu verändern
const startOfToday = new Date(now);
startOfToday.setHours(0, 0, 0, 0);

const endOfToday = new Date(now);
endOfToday.setHours(23, 59, 59, 999); // 23:59:59.999

// 2. Start und Ende des GESTRIGEN Tages
const yesterday = new Date(now);
yesterday.setDate(now.getDate() - 1); // Wichtig: Einen Tag zurück!

const startOfYesterday = new Date(yesterday);
startOfYesterday.setHours(0, 0, 0, 0); // Gestern 00:00:00.000

const endOfYesterday = new Date(yesterday);
endOfYesterday.setHours(23, 59, 59, 999);

export default function ExerciseHistoryScreen() {
    const [timePeriod, setTimePeriod] = useState<TimePeriodValue>("today");
    const [startPeriod, setStartPeriod] = useState<Date | undefined>(undefined);
    const [endPeriod, setEndPeriod] = useState<Date | undefined>(undefined);
    const [exercises, setExercises] = useState<Exercise[]>([]);

    useEffect(() => {
        let queries = {};

        const currentDate = new Date();

        switch (timePeriod) {
            case 'today':
                queries = Q.and(
                    Q.where('created_at', Q.gte(startOfToday.getTime())),
                    Q.where('created_at', Q.lte(endOfToday.getTime()))
                );
                break;
            case 'yesterday':
                queries = Q.and(
                    Q.where('created_at', Q.lte(new Date().setHours(0, 0, 0, 0))),
                    Q.where('created_at', Q.gte(new Date().setHours(23, 59, 59, 59)))
                )
        }
    
    }, [timePeriod]);

    return (
        <SafeAreaView style={{ paddingHorizontal: 10 }}>
            <Stack.Screen options={{ title: 'Historie' }} />

            <View style={{ gap: 12 }}>
                <Card style={{ gap: 8 }}>
                    <Select selectedValue={timePeriod}
                        selectedLabel={timePeriodLabels[timePeriod]}
                        onValueChange={setTimePeriod}>
                        <SelectTrigger>
                            <SelectInput style={{ flex: 1 }} placeholder="Zeitraum auswählen" />
                            <SelectIcon as={ChevronDownIcon} />
                        </SelectTrigger>
                        <SelectPortal>
                            <SelectBackdrop />
                            <SelectContent>
                                <SelectDragIndicatorWrapper>
                                    <SelectDragIndicator />
                                </SelectDragIndicatorWrapper>
                                <SelectItem label="Heute" value="today" />
                                <SelectItem label="Gestern" value="yesterday" />
                                <SelectItem label="Dieser Monat" value="current_month" />
                                <SelectItem label="Dieses Jahr" value="current_year" />
                                {/* <SelectItem label="Eigener Zeitraum" value="custom" /> */}
                            </SelectContent>
                        </SelectPortal>
                    </Select>

                    {timePeriod === "custom" && (
                        <View>
                            <CustomDatePicker value={startPeriod} onChange={setStartPeriod} />
                        </View>
                    )}
                </Card>
            </View>
        </SafeAreaView>
    );
}