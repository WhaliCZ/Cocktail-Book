import { useLocalSearchParams, router } from 'expo-router';
import { useMemo, useState } from 'react';
import { Alert, Text, View } from 'react-native';
import CocktailForm from '@/components/CocktailForm';
import { theme } from '@/constants/theme';
import { supabase } from '@/lib/supabase';
import type { CocktailInsert } from '@/lib/types';
import { useCocktailStore } from '@/store/cocktailStore';

export default function EditCocktailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const cocktail = useCocktailStore((s) => s.cocktails.find((c) => c.id === id));
  const [loading, setLoading] = useState(false);

  const initial = useMemo<CocktailInsert | undefined>(() => {
    if (!cocktail) return undefined;
    return {
      bar_name: cocktail.bar_name,
      menu_name: cocktail.menu_name,
      menu_photo_uri: cocktail.menu_photo_uri,
      name: cocktail.name,
      preparation: cocktail.preparation,
      glass: cocktail.glass,
      ingredients: cocktail.ingredients,
      garnish: cocktail.garnish,
      notes: cocktail.notes,
    };
  }, [cocktail]);

  if (!cocktail || !initial) {
    return (
      <View style={{ flex: 1, backgroundColor: theme.colors.background, alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ color: theme.colors.textMuted }}>Drink nebyl nalezen.</Text>
      </View>
    );
  }

  const onSubmit = async (values: CocktailInsert) => {
    try {
      setLoading(true);
      const { error } = await supabase.from('cocktails').update(values).eq('id', cocktail.id);
      if (error) throw error;
      router.back();
    } catch (error) {
      Alert.alert('Chyba', error instanceof Error ? error.message : 'Nepodařilo se upravit drink.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <CocktailForm initialValues={initial} onSubmit={onSubmit} loading={loading} />
    </View>
  );
}
