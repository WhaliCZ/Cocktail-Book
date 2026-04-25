import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, Controller, useFieldArray } from 'react-hook-form';
import { ActivityIndicator, Pressable, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { z } from 'zod';
import { theme } from '@/constants/theme';
import type { CocktailInsert, Preparation } from '@/lib/types';
import IngredientRow from './IngredientRow';

const preparationOptions: Preparation[] = ['shake', 'build', 'dirty shake', 'throw', 'swizzle', 'stir'];
const glassSuggestions = ['coupette', 'highball', 'old-fashioned', 'wine', 'velká coupette'];

const schema = z.object({
  name: z.string().min(1, 'Název je povinný'),
  preparation: z.enum(preparationOptions),
  glass: z.string().min(1, 'Sklenice je povinná'),
  ingredients: z.array(z.string().min(1, 'Ingredience nesmí být prázdná')).min(1, 'Alespoň jedna ingredience'),
  garnish: z.string().optional().default(''),
  notes: z.string().optional().default(''),
});

type FormData = z.infer<typeof schema>;

type Props = {
  initialValues?: CocktailInsert;
  onSubmit: (values: CocktailInsert) => Promise<void>;
  loading?: boolean;
};

export default function CocktailForm({ initialValues, onSubmit, loading }: Props) {
  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: initialValues?.name ?? '',
      preparation: initialValues?.preparation ?? 'shake',
      glass: initialValues?.glass ?? '',
      ingredients: initialValues?.ingredients?.length ? initialValues.ingredients : [''],
      garnish: initialValues?.garnish ?? '',
      notes: initialValues?.notes ?? '',
    },
  });

  const { fields, append, remove } = useFieldArray({ control, name: 'ingredients' });

  const submit = handleSubmit(async (values) => {
    await onSubmit({
      name: values.name.trim(),
      preparation: values.preparation,
      glass: values.glass.trim(),
      ingredients: values.ingredients.map((i) => i.trim()).filter(Boolean),
      garnish: values.garnish?.trim() ?? '',
      notes: values.notes?.trim() ?? '',
    });
  });

  return (
    <ScrollView contentContainerStyle={{ padding: theme.spacing.lg, gap: theme.spacing.md }}>
      <Text style={{ color: theme.colors.text, fontWeight: '700' }}>Název</Text>
      <Controller
        control={control}
        name="name"
        render={({ field: { value, onChange } }) => (
          <TextInput
            value={value}
            onChangeText={onChange}
            placeholder="Název drinku"
            placeholderTextColor={theme.colors.textFaint}
            style={inputStyle}
          />
        )}
      />
      {errors.name ? <Text style={errorStyle}>{errors.name.message}</Text> : null}

      <Text style={{ color: theme.colors.text, fontWeight: '700' }}>Příprava</Text>
      <Controller
        control={control}
        name="preparation"
        render={({ field: { value, onChange } }) => (
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            {preparationOptions.map((option) => {
              const active = value === option;
              return (
                <TouchableOpacity
                  key={option}
                  onPress={() => onChange(option)}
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
                    {option}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        )}
      />

      <Text style={{ color: theme.colors.text, fontWeight: '700' }}>Sklenice</Text>
      <Controller
        control={control}
        name="glass"
        render={({ field: { value, onChange } }) => (
          <View style={{ gap: 8 }}>
            <TextInput
              value={value}
              onChangeText={onChange}
              placeholder="Typ sklenice"
              placeholderTextColor={theme.colors.textFaint}
              style={inputStyle}
            />
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
              {glassSuggestions.map((g) => (
                <TouchableOpacity
                  key={g}
                  onPress={() => setValue('glass', g, { shouldValidate: true })}
                  style={{
                    borderWidth: 1,
                    borderColor: theme.colors.border,
                    borderRadius: theme.radius.full,
                    paddingHorizontal: theme.spacing.md,
                    paddingVertical: theme.spacing.xs,
                    backgroundColor: theme.colors.surface,
                  }}
                >
                  <Text style={{ color: theme.colors.textMuted }}>{g}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}
      />
      {errors.glass ? <Text style={errorStyle}>{errors.glass.message}</Text> : null}

      <Text style={{ color: theme.colors.text, fontWeight: '700' }}>Suroviny</Text>
      <View style={{ gap: 8 }}>
        {fields.map((field, index) => (
          <Controller
            key={field.id}
            control={control}
            name={`ingredients.${index}`}
            render={({ field: ingredientField }) => (
              <IngredientRow
                value={ingredientField.value}
                onChange={ingredientField.onChange}
                canRemove={fields.length > 1}
                onRemove={() => remove(index)}
              />
            )}
          />
        ))}
        <TouchableOpacity
          onPress={() => append('')}
          style={{
            alignSelf: 'flex-start',
            borderWidth: 1,
            borderColor: theme.colors.border,
            borderRadius: theme.radius.md,
            paddingHorizontal: theme.spacing.md,
            paddingVertical: theme.spacing.sm,
            backgroundColor: theme.colors.surface,
          }}
        >
          <Text style={{ color: theme.colors.amberLight, fontWeight: '700' }}>Přidat ingredienci</Text>
        </TouchableOpacity>
      </View>
      {errors.ingredients ? <Text style={errorStyle}>{errors.ingredients.message as string}</Text> : null}

      <Text style={{ color: theme.colors.text, fontWeight: '700' }}>Ozdoba</Text>
      <Controller
        control={control}
        name="garnish"
        render={({ field: { value, onChange } }) => (
          <TextInput
            value={value ?? ''}
            onChangeText={onChange}
            placeholder="Volitelné"
            placeholderTextColor={theme.colors.textFaint}
            style={inputStyle}
          />
        )}
      />

      <Text style={{ color: theme.colors.text, fontWeight: '700' }}>Poznámky</Text>
      <Controller
        control={control}
        name="notes"
        render={({ field: { value, onChange } }) => (
          <TextInput
            value={value ?? ''}
            onChangeText={onChange}
            multiline
            numberOfLines={5}
            textAlignVertical="top"
            placeholder="Volitelné poznámky"
            placeholderTextColor={theme.colors.textFaint}
            style={[inputStyle, { minHeight: 110 }]}
          />
        )}
      />

      <Pressable
        onPress={submit}
        disabled={loading}
        style={{
          marginTop: 12,
          borderRadius: theme.radius.lg,
          backgroundColor: theme.colors.amber,
          paddingVertical: 14,
          alignItems: 'center',
        }}
      >
        {loading ? (
          <ActivityIndicator color={theme.colors.background} />
        ) : (
          <Text style={{ color: theme.colors.background, fontWeight: '900', fontSize: 16 }}>Uložit drink</Text>
        )}
      </Pressable>
    </ScrollView>
  );
}

const inputStyle = {
  color: theme.colors.text,
  borderRadius: theme.radius.md,
  borderWidth: 1,
  borderColor: theme.colors.border,
  backgroundColor: theme.colors.surface,
  paddingHorizontal: theme.spacing.md,
  paddingVertical: theme.spacing.sm,
};

const errorStyle = {
  color: '#ef4444',
  marginTop: -6,
};
