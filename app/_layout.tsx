import '../global.css';
import { Stack } from 'expo-router';
import { useEffect } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { supabase } from '@/lib/supabase';
import type { Cocktail } from '@/lib/types';
import { theme } from '@/constants/theme';
import { useCocktailStore } from '@/store/cocktailStore';

export default function RootLayout() {
  const store = useCocktailStore();
  const fetchAll = useCocktailStore((s) => s.fetchAll);

  useEffect(() => {
    fetchAll().catch(() => null);
  }, [fetchAll]);

  useEffect(() => {
    const channel = supabase
      .channel('cocktails-changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'cocktails' }, (payload) => {
        if (payload.eventType === 'INSERT') store.addCocktail(payload.new as Cocktail);
        if (payload.eventType === 'UPDATE') store.updateCocktail(payload.new as Cocktail);
        if (payload.eventType === 'DELETE') store.removeCocktail(String(payload.old.id));
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [store]);

  return (
    <GestureHandlerRootView style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <SafeAreaProvider>
        <StatusBar style="light" />
        <Stack
          screenOptions={{
            headerStyle: { backgroundColor: theme.colors.surface },
            headerTintColor: theme.colors.text,
            contentStyle: { backgroundColor: theme.colors.background },
          }}
        >
          <Stack.Screen name="index" options={{ title: 'Cocktail Book' }} />
          <Stack.Screen name="cocktail/[id]" options={{ title: 'Detail drinku' }} />
          <Stack.Screen name="admin/add" options={{ title: 'Přidat drink' }} />
          <Stack.Screen name="admin/edit/[id]" options={{ title: 'Upravit drink' }} />
        </Stack>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
