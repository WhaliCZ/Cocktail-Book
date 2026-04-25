import { router } from 'expo-router';
import { Martini, Pencil } from 'lucide-react-native';
import { Alert, Pressable, Text, View } from 'react-native';
import { theme } from '@/constants/theme';
import type { Cocktail } from '@/lib/types';
import PrepBadge from './PrepBadge';

type Props = {
  cocktail: Cocktail;
  onDelete: (id: string) => void;
};

export default function CocktailCard({ cocktail, onDelete }: Props) {
  const shownIngredients = cocktail.ingredients.slice(0, 3);
  const remaining = Math.max(0, cocktail.ingredients.length - shownIngredients.length);

  return (
    <Pressable
      onPress={() => router.push(`/cocktail/${cocktail.id}`)}
      onLongPress={() =>
        Alert.alert(cocktail.name, 'Rychlé akce', [
          { text: 'Editovat', onPress: () => router.push(`/admin/edit/${cocktail.id}`) },
          { text: 'Smazat', style: 'destructive', onPress: () => onDelete(cocktail.id) },
          { text: 'Zrušit', style: 'cancel' },
        ])
      }
      style={{
        flex: 1,
        minHeight: 170,
        borderRadius: theme.radius.lg,
        borderWidth: 1,
        borderColor: theme.colors.border,
        backgroundColor: theme.colors.surface,
        padding: theme.spacing.md,
        overflow: 'hidden',
      }}
    >
      <View
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          bottom: 0,
          width: 3,
          backgroundColor: theme.colors.amber,
        }}
      />
      <Text style={{ color: theme.colors.white, fontWeight: '800', fontSize: theme.font.md, marginBottom: 8 }}>
        {cocktail.name}
      </Text>
      <PrepBadge preparation={cocktail.preparation} />
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 8, marginBottom: 8 }}>
        <Martini size={14} color={theme.colors.textMuted} />
        <Text style={{ color: theme.colors.textMuted, fontSize: theme.font.sm }}>{cocktail.glass}</Text>
      </View>

      {shownIngredients.map((ingredient) => (
        <Text key={ingredient} style={{ color: theme.colors.textMuted, fontSize: theme.font.sm }}>
          {'\u2014'} {ingredient}
        </Text>
      ))}
      {remaining > 0 ? (
        <Text style={{ color: theme.colors.textFaint, fontSize: theme.font.sm, marginTop: 4 }}>+{remaining} more</Text>
      ) : null}

      {cocktail.garnish ? (
        <View
          style={{
            marginTop: 'auto',
            alignSelf: 'flex-start',
            borderRadius: theme.radius.full,
            backgroundColor: theme.colors.greenBg,
            paddingHorizontal: theme.spacing.sm,
            paddingVertical: theme.spacing.xs,
            flexDirection: 'row',
            alignItems: 'center',
            gap: 6,
          }}
        >
          <Pencil size={12} color={theme.colors.green} />
          <Text style={{ color: theme.colors.green, fontSize: theme.font.sm }}>{cocktail.garnish}</Text>
        </View>
      ) : null}
    </Pressable>
  );
}
