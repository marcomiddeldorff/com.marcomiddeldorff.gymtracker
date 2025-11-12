import { Stack } from 'expo-router';

export default function EquipmentLayout() {
  // Dieser Stack ist für alle Screens *innerhalb* von /equipment
  // z.B. /equipment (index.tsx) und /equipment/details (details.tsx)
  return <Stack screenOptions={{ headerShown: true }} />;
}