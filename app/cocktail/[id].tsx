import { useLocalSearchParams, router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Pencil, Trash2 } from 'lucide-react-native';
import { Alert, Image, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import PrepBadge from '@/components/PrepBadge';
import { theme } from '@/constants/theme';
import { supabase } from '@/lib/supabase';
import { useCocktailStore } from '@/store/cocktailStore';

export default function CocktailDetailScreen() {
  const params = useLocalSearchParams<{ id: string }>();
  const cocktail = useCocktailStore((s) => s.cocktails.find((c) => c.id === params.id));
  const removeLocal = useCocktailStore((s) => s.removeCocktail);

  if (!cocktail) {
    return (
      <View style={{ flex: 1, backgroundColor: theme.colors.background, alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ color: theme.colors.textMuted }}>Drink nebyl nalezen.</Text>
      </View>
    );
  }

  const handleDelete = () => {
    Alert.alert('Smazat drink?', `Opravdu chceš smazat "${cocktail.name}"?`, [
      { text: 'Zrušit', style: 'cancel' },
      {
        text: 'Smazat',
        style: 'destructive',
        onPress: async () => {
          removeLocal(cocktail.id);
          await supabase.from('cocktails').delete().eq('id', cocktail.id);
          router.back();
        },
      },
    ]);
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: theme.colors.background }} contentContainerStyle={{ paddingBottom: 32 }}>
      <LinearGradient
        colors={[theme.colors.surfaceElevated, theme.colors.background]}
        style={{ padding: theme.spacing.lg, borderBottomWidth: 1, borderBottomColor: theme.colors.border }}
      >
        <View style={{ flexDirection: 'row', justifyContent: 'flex-end', gap: 10, marginBottom: 14 }}>
          <TouchableOpacity
            onPress={() => router.push(`/admin/edit/${cocktail.id}`)}
            style={{
              borderWidth: 1,
              borderColor: theme.colors.border,
              paddingHorizontal: 12,
              paddingVertical: 8,
              borderRadius: theme.radius.md,
              backgroundColor: theme.colors.surface,
              flexDirection: 'row',
              gap: 8,
            }}
          >
            <Pencil size={16} color={theme.colors.text} />
            <Text style={{ color: theme.colors.text }}>Edit</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={handleDelete}
            style={{
              borderWidth: 1,
              borderColor: '#7f1d1d',
              paddingHorizontal: 12,
              paddingVertical: 8,
              borderRadius: theme.radius.md,
              backgroundColor: '#2b0f0f',
              flexDirection: 'row',
              gap: 8,
            }}
          >
            <Trash2 size={16} color="#ef4444" />
            <Text style={{ color: '#ef4444' }}>Delete</Text>
          </TouchableOpacity>
        </View>

        <Text style={{ color: theme.colors.white, fontSize: theme.font.xxl, fontWeight: '900' }}>{cocktail.name}</Text>
        <Text style={{ color: theme.colors.textMuted, marginTop: 6 }}>
          {cocktail.bar_name} • {cocktail.menu_name}
        </Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 10 }}>
          <PrepBadge preparation={cocktail.preparation} />
          <Text style={{ color: theme.colors.textMuted }}>{cocktail.glass}</Text>
        </View>
      </LinearGradient>

      <View style={{ padding: theme.spacing.lg, gap: 14 }}>
        {cocktail.menu_photo_uri ? (
          <Image
            source={{ uri: cocktail.menu_photo_uri }}
            resizeMode="cover"
            style={{
              width: '100%',
              height: 180,
              borderRadius: theme.radius.lg,
              borderWidth: 1,
              borderColor: theme.colors.border,
            }}
          />
        ) : null}

        <Text style={{ color: theme.colors.amberLight, fontWeight: '800', fontSize: theme.font.lg }}>Suroviny</Text>
        <View style={{ gap: 10 }}>
          {cocktail.ingredients.map((ingredient) => (
            <View key={ingredient} style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              <View style={{ width: 7, height: 7, borderRadius: 99, backgroundColor: theme.colors.amber }} />
              <Text style={{ color: theme.colors.text, flex: 1 }}>{ingredient}</Text>
            </View>
          ))}
        </View>

        {cocktail.garnish ? (
          <View
            style={{
              backgroundColor: theme.colors.greenBg,
              borderWidth: 1,
              borderColor: theme.colors.green,
              borderRadius: theme.radius.lg,
              padding: theme.spacing.md,
              gap: 4,
            }}
          >
            <Text style={{ color: theme.colors.green, fontWeight: '800' }}>Ozdoba</Text>
            <Text style={{ color: theme.colors.text }}>{cocktail.garnish}</Text>
          </View>
        ) : null}

        {cocktail.notes ? (
          <View
            style={{
              backgroundColor: theme.colors.surface,
              borderWidth: 1,
              borderColor: theme.colors.border,
              borderRadius: theme.radius.lg,
              padding: theme.spacing.md,
              gap: 4,
            }}
          >
            <Text style={{ color: theme.colors.amberLight, fontWeight: '800' }}>Poznámky</Text>
            <Text style={{ color: theme.colors.textMuted }}>{cocktail.notes}</Text>
          </View>
        ) : null}
      </View>
    </ScrollView>
  );
}
