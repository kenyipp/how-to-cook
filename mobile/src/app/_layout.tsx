import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { View } from 'react-native';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';

import { FeedProvider } from '@/feed/FeedProvider';
import { useTimerAlarm } from '@/timers/useTimerAlarm';
import { useTheme } from '@/ui/theme';
import { TimerBar } from '@/ui/TimerBar';

// the timers sit above every screen, so they stay in view and ring wherever the person is
function Screens() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  useTimerAlarm();

  return (
    <View style={{ flex: 1, paddingTop: insets.top, backgroundColor: theme.bg }}>
      <StatusBar style="auto" />
      <TimerBar />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: theme.bg } }} />
    </View>
  );
}

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <FeedProvider>
        <Screens />
      </FeedProvider>
    </SafeAreaProvider>
  );
}
