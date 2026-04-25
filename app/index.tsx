import { router } from 'expo-router';
import { ChevronDown, ChevronRight, Plus, Martini } from 'lucide-react-native';
import { useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  RefreshControl,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import CocktailCard from '@/components/CocktailCard';
import FilterBar from '@/components/FilterBar';
import SearchBar from '@/components/SearchBar';
import { theme } from '@/constants/theme';
import { supabase } from '@/lib/supabase';
import { useCocktailStore } from '@/store/cocktailStore';

export default function HomeScreen() {
  const cocktails = useCocktailStore((s) => s.filteredCocktails());
  const loading = useCocktailStore((s) => s.loading);
  const searchQuery = useCocktailStore((s) => s.searchQuery);
  const filter = useCocktailStore((s) => s.filter);
  const setSearchQuery = useCocktailStore((s) => s.setSearchQuery);
  const setFilter = useCocktailStore((s) => s.setFilter);
  const fetchAll = useCocktailStore((s) => s.fetchAll);
  const removeLocal = useCocktailStore((s) => s.removeCocktail);
  const [expandedMenus, setExpandedMenus] = useState<Record<string, boolean>>({});

  const grouped = useMemo(() => {
    const groupedBars: Record<string, Record<string, typeof cocktails>> = {};
    for (const cocktail of cocktails) {
      const barName = cocktail.bar_name || 'Neznámý bar';
      const menuName = cocktail.menu_name || 'Hlavní menu';
      if (!groupedBars[barName]) groupedBars[barName] = {};
      if (!groupedBars[barName][menuName]) groupedBars[barName][menuName] = [];
      groupedBars[barName][menuName].push(cocktail);
    }
    return groupedBars;
  }, [cocktails]);

  const deleteCocktail = async (id: string) => {
    removeLocal(id);
    await supabase.from('cocktails').delete().eq('id', id);
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <ScrollView
        contentContainerStyle={{ padding: theme.spacing.lg, gap: 12, paddingBottom: 100 }}
        refreshControl={<RefreshControl tintColor={theme.colors.amber} refreshing={loading} onRefresh={fetchAll} />}
      >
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
              <Text style={{ color: theme.colors.textMuted, fontWeight: '700' }}>{cocktails.length} drinků</Text>
            </View>
          </View>
          <SearchBar value={searchQuery} onChange={setSearchQuery} />
          <FilterBar value={filter} onChange={setFilter} />
        </View>

        {Object.entries(grouped).length === 0 ? (
          <View style={{ alignItems: 'center', justifyContent: 'center', paddingVertical: 80, gap: 10 }}>
            {loading ? <ActivityIndicator color={theme.colors.amber} /> : <Martini size={48} color={theme.colors.textFaint} />}
            <Text style={{ color: theme.colors.textMuted, fontSize: theme.font.md }}>Žádné drinky neodpovídají filtru.</Text>
          </View>
        ) : (
          Object.entries(grouped).map(([barName, menus]) => (
            <View key={barName} style={{ gap: 8, marginBottom: theme.spacing.md }}>
              <Text
                style={{
                  color: theme.colors.amberLight,
                  fontSize: theme.font.lg,
                  fontWeight: '900',
                }}
              >
                {barName}
              </Text>

              {Object.entries(menus).map(([menuName, menuCocktails]) => {
                const menuKey = `${barName}::${menuName}`;
                const isExpanded = expandedMenus[menuKey] ?? true;
                const photoUri = menuCocktails.find((c) => c.menu_photo_uri)?.menu_photo_uri;

                return (
                  <View
                    key={menuKey}
                    style={{
                      borderWidth: 1,
                      borderColor: theme.colors.border,
                      borderRadius: theme.radius.lg,
                      backgroundColor: theme.colors.surface,
                      overflow: 'hidden',
                    }}
                  >
                    <TouchableOpacity
                      onPress={() =>
                        setExpandedMenus((prev) => ({
                          ...prev,
                          [menuKey]: !isExpanded,
                        }))
                      }
                      style={{
                        padding: theme.spacing.md,
                        flexDirection: 'row',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                      }}
                    >
                      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, flex: 1 }}>
                        {isExpanded ? (
                          <ChevronDown size={16} color={theme.colors.textMuted} />
                        ) : (
                          <ChevronRight size={16} color={theme.colors.textMuted} />
                        )}
                        <View style={{ flex: 1 }}>
                          <Text style={{ color: theme.colors.text, fontWeight: '800' }}>{menuName}</Text>
                          <Text style={{ color: theme.colors.textMuted, fontSize: theme.font.sm }}>
                            {menuCocktails.length} drinků
                          </Text>
                        </View>
                      </View>
                    </TouchableOpacity>

                    {isExpanded ? (
                      <View style={{ padding: theme.spacing.md, paddingTop: 0, gap: 10 }}>
                        {photoUri ? (
                          <Image
                            source={{ uri: photoUri }}
                            resizeMode="cover"
                            style={{
                              width: '100%',
                              height: 140,
                              borderRadius: theme.radius.md,
                              borderWidth: 1,
                              borderColor: theme.colors.border,
                            }}
                          />
                        ) : null}
                        {menuCocktails.map((item) => (
                          <CocktailCard key={item.id} cocktail={item} onDelete={deleteCocktail} />
                        ))}
                      </View>
                    ) : null}
                  </View>
                );
              })}
            </View>
          ))
        )}
      </ScrollView>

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
