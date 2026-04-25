import { Text, View } from 'react-native';
import type { Cocktail } from '@/lib/types';
import { theme } from '@/constants/theme';
import PrepBadge from './PrepBadge';

type Props = {
  cocktail: Cocktail;
};

export default function CocktailDetailSheet({ cocktail }: Props) {
  return (
    <View
      style={{
        backgroundColor: theme.colors.surface,
        borderWidth: 1,
        borderColor: theme.colors.border,
        borderRadius: theme.radius.xl,
        padding: theme.spacing.lg,
        gap: 12,
      }}
    >
      <Text style={{ color: theme.colors.white, fontSize: theme.font.xl, fontWeight: '800' }}>{cocktail.name}</Text>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
        <PrepBadge preparation={cocktail.preparation} />
        <Text style={{ color: theme.colors.textMuted }}>{cocktail.glass}</Text>
      </View>
      <View>
        {cocktail.ingredients.map((ingredient) => (
          <Text key={ingredient} style={{ color: theme.colors.text }}>
            {'\u2022'} {ingredient}
          </Text>
        ))}
      </View>
    </View>
  );
}
