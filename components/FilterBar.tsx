import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { theme } from '@/constants/theme';

const filters = ['All', 'Shake', 'Build', 'Dirty Shake', 'Others'];

type Props = {
  value: string;
  onChange: (v: string) => void;
};

export default function FilterBar({ value, onChange }: Props) {
  return (
    <View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
        {filters.map((filter) => {
          const active = value === filter;
          return (
            <TouchableOpacity
              key={filter}
              onPress={() => onChange(filter)}
              style={{
                borderRadius: theme.radius.full,
                borderWidth: 1,
                borderColor: active ? theme.colors.amber : theme.colors.border,
                backgroundColor: active ? theme.colors.amberPale : theme.colors.surface,
                paddingHorizontal: theme.spacing.md,
                paddingVertical: theme.spacing.sm,
              }}
            >
              <Text style={{ color: active ? theme.colors.amberLight : theme.colors.textMuted, fontWeight: '700' }}>
                {filter}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
}
