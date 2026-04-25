import { router } from 'expo-router';
import { Plus, Martini } from 'lucide-react-native';
import { useMemo } from 'react';
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from 'react-native';
import CocktailCard from '@/components/CocktailCard';
import FilterBar from '@/components/FilterBar';
import SearchBar from '@/components/SearchBar';
import { theme } from '@/constants/theme';
import { supabase } from '@/lib/supabase';
import { useCocktailStore } from '@/store/cocktailStore';

export default function HomeScreen() {
  const { width } = useWindowDimensions();
  const cocktails = useCocktailStore((s) => s.filteredCocktails());
  const loading = useCocktailStore((s) => s.loading);
  const searchQuery = useCocktailStore((s) => s.searchQuery);
  const filter = useCocktailStore((s) => s.filter);
  const setSearchQuery = useCocktailStore((s) => s.setSearchQuery);
  const setFilter = useCocktailStore((s) => s.setFilter);
  const fetchAll = useCocktailStore((s) => s.fetchAll);
  const removeLocal = useCocktailStore((s) => s.removeCocktail);

  const columns = useMemo(() => {
    if (width > 1200) return 4;
    if (width > 768) return 3;
    return 2;
  }, [width]);

  const deleteCocktail = async (id: string) => {
    removeLocal(id);
    await supabase.from('cocktails').delete().eq('id', id);
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <FlatList
        data={cocktails}
        key={columns}
        numColumns={columns}
        contentContainerStyle={{ padding: theme.spacing.lg, gap: 12, paddingBottom: 100 }}
        columnWrapperStyle={columns > 1 ? { gap: 12 } : undefined}
        refreshControl={<RefreshControl tintColor={theme.colors.amber} refreshing={loading} onRefresh={fetchAll} />}
        ListHeaderComponent={
          <View style={{ gap: theme.spacing.md, marginBottom: theme.spacing.lg }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <Text
                style={{
                  color: theme.colors.amber,
                  fontSize: theme.font.xxl,
                  fontWeight: '900',
                  letterSpacing: 0.5,
                }}
              >
                Cocktail Book
              </Text>
              <View
                style={{
                  borderRadius: theme.radius.full,
                  borderWidth: 1,
                  borderColor: theme.colors.border,
                  backgroundColor: theme.colors.surface,
                  paddingHorizontal: 10,
                  paddingVertical: 4,
                }}
              >
                <Text style={{ color: theme.colors.textMuted, fontWeight: '700' }}>23 drinků</Text>
              </View>
            </View>
            <SearchBar value={searchQuery} onChange={setSearchQuery} />
            <FilterBar value={filter} onChange={setFilter} />
          </View>
        }
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <CocktailCard cocktail={item} onDelete={deleteCocktail} />}
        ListEmptyComponent={
          <View style={{ alignItems: 'center', justifyContent: 'center', paddingVertical: 80, gap: 10 }}>
            {loading ? <ActivityIndicator color={theme.colors.amber} /> : <Martini size={48} color={theme.colors.textFaint} />}
            <Text style={{ color: theme.colors.textMuted, fontSize: theme.font.md }}>Žádné drinky neodpovídají filtru.</Text>
          </View>
        }
      />

      <TouchableOpacity
        onPress={() => router.push('/admin/add')}
        style={{
          position: 'absolute',
          right: 20,
          bottom: 28,
          height: 56,
          width: 56,
          borderRadius: theme.radius.full,
          backgroundColor: theme.colors.amber,
          alignItems: 'center',
          justifyContent: 'center',
          shadowColor: '#000',
          shadowOpacity: 0.4,
          shadowRadius: 8,
          elevation: 6,
        }}
      >
        <Plus size={28} color={theme.colors.background} />
      </TouchableOpacity>
    </View>
  );
}
