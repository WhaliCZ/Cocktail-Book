import { GripVertical, X } from 'lucide-react-native';
import { TextInput, TouchableOpacity, View } from 'react-native';
import { theme } from '@/constants/theme';

type Props = {
  value: string;
  onChange: (v: string) => void;
  onRemove: () => void;
  canRemove: boolean;
  placeholder?: string;
};

export default function IngredientRow({ value, onChange, onRemove, canRemove, placeholder }: Props) {
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        backgroundColor: theme.colors.surfaceElevated,
        borderWidth: 1,
        borderColor: theme.colors.border,
        borderRadius: theme.radius.md,
        paddingHorizontal: theme.spacing.sm,
      }}
    >
      <GripVertical size={18} color={theme.colors.textFaint} />
      <TextInput
        value={value}
        onChangeText={onChange}
        placeholder={placeholder ?? 'Např. 50ml gin'}
        placeholderTextColor={theme.colors.textFaint}
        style={{
          flex: 1,
          color: theme.colors.text,
          paddingVertical: theme.spacing.sm,
        }}
      />
      <TouchableOpacity disabled={!canRemove} onPress={onRemove}>
        <X size={18} color={canRemove ? theme.colors.textMuted : theme.colors.textFaint} />
      </TouchableOpacity>
    </View>
  );
}
