import FinalExerciseList from '@/components/exercise-list-container';
import { Button, ButtonText } from '@/components/ui/button';
import { router, Stack } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  return (
    <SafeAreaView>
      <View style={{ paddingHorizontal: 16, height: '100%', display: 'flex', flexDirection: 'column' }}>
        <Stack.Screen options={{ title: 'Übungen' }} />

        <View style={{ flex: 1 }}>
          <Button variant='solid' size="lg" style={{ marginVertical: 12 }}>
            <ButtonText onPress={() => router.push('/exercise/create')}>Neuer Satz</ButtonText>
          </Button>

          <FinalExerciseList />
        </View>

        <View>
          <Button onPress={() => router.push('/exercise/history')}>
            <ButtonText>Historie</ButtonText>
          </Button>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
});
