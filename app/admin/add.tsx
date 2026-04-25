import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, View } from 'react-native';
import CocktailForm from '@/components/CocktailForm';
import { theme } from '@/constants/theme';
import { supabase } from '@/lib/supabase';
import type { CocktailInsert } from '@/lib/types';

export default function AddCocktailScreen() {
  const [loading, setLoading] = useState(false);

  const onSubmit = async (values: CocktailInsert) => {
    try {
      setLoading(true);
      const { error } = await supabase.from('cocktails').insert(values);
      if (error) throw error;
      router.back();
    } catch (error) {
      Alert.alert('Chyba', error instanceof Error ? error.message : 'Nepodařilo se uložit drink.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <CocktailForm onSubmit={onSubmit} loading={loading} />
    </View>
  );
}
