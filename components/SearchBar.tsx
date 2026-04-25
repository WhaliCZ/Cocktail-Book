import { Search } from 'lucide-react-native';
import { TextInput, View } from 'react-native';
import { theme } from '@/constants/theme';

type Props = {
  value: string;
  onChange: (value: string) => void;
};

export default function SearchBar({ value, onChange }: Props) {
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        backgroundColor: theme.colors.surface,
        borderWidth: 1,
        borderColor: theme.colors.border,
        borderRadius: theme.radius.lg,
        paddingHorizontal: theme.spacing.md,
      }}
    >
      <Search size={18} color={theme.colors.textMuted} />
      <TextInput
        value={value}
        onChangeText={onChange}
        placeholder="Hledat podle názvu nebo surovin..."
        placeholderTextColor={theme.colors.textFaint}
        style={{ flex: 1, color: theme.colors.text, paddingVertical: theme.spacing.md }}
      />
    </View>
  );
}
