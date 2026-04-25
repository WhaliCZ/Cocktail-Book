import { Text, View } from 'react-native';
import type { Preparation } from '@/lib/types';
import { theme } from '@/constants/theme';

type Props = {
  preparation: Preparation;
};

export default function PrepBadge({ preparation }: Props) {
  const colors = theme.prep[preparation];
  return (
    <View
      style={{
        backgroundColor: colors.bg,
        borderRadius: theme.radius.full,
        paddingHorizontal: theme.spacing.md,
        paddingVertical: theme.spacing.xs,
      }}
    >
      <Text style={{ color: colors.text, fontWeight: '700', textTransform: 'capitalize' }}>{preparation}</Text>
    </View>
  );
}
