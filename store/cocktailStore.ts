import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Cocktail } from '@/lib/types';
import { supabase } from '@/lib/supabase';

interface CocktailStore {
  cocktails: Cocktail[];
  loading: boolean;
  filter: string;
  searchQuery: string;
  setFilter: (f: string) => void;
  setSearchQuery: (q: string) => void;
  setCocktails: (c: Cocktail[]) => void;
  addCocktail: (c: Cocktail) => void;
  updateCocktail: (c: Cocktail) => void;
  removeCocktail: (id: string) => void;
  filteredCocktails: () => Cocktail[];
  fetchAll: () => Promise<void>;
}

const normalize = (v: string) => v.toLowerCase().trim();

export const useCocktailStore = create<CocktailStore>()(
  persist(
    (set, get) => ({
      cocktails: [],
      loading: false,
      filter: 'All',
      searchQuery: '',
      setFilter: (filter) => set({ filter }),
      setSearchQuery: (searchQuery) => set({ searchQuery }),
      setCocktails: (cocktails) => set({ cocktails }),
      addCocktail: (cocktail) =>
        set((state) => {
          if (state.cocktails.some((c) => c.id === cocktail.id)) return state;
          return { cocktails: [cocktail, ...state.cocktails] };
        }),
      updateCocktail: (cocktail) =>
        set((state) => ({
          cocktails: state.cocktails.map((c) => (c.id === cocktail.id ? cocktail : c)),
        })),
      removeCocktail: (id) =>
        set((state) => ({
          cocktails: state.cocktails.filter((c) => c.id !== id),
        })),
      filteredCocktails: () => {
        const { cocktails, filter, searchQuery } = get();
        const q = normalize(searchQuery);
        return cocktails.filter((c) => {
          const matchesSearch =
            q.length === 0 ||
            normalize(c.name).includes(q) ||
            c.ingredients.some((i) => normalize(i).includes(q));

          const prep = c.preparation;
          const matchesFilter =
            filter === 'All' ||
            (filter === 'Shake' && prep === 'shake') ||
            (filter === 'Build' && prep === 'build') ||
            (filter === 'Dirty Shake' && prep === 'dirty shake') ||
            (filter === 'Others' && !['shake', 'build', 'dirty shake'].includes(prep));

          return matchesSearch && matchesFilter;
        });
      },
      fetchAll: async () => {
        set({ loading: true });
        try {
          const { data, error } = await supabase
            .from('cocktails')
            .select('*')
            .order('name', { ascending: true });
          if (error) throw error;
          set({ cocktails: (data ?? []) as Cocktail[] });
        } finally {
          set({ loading: false });
        }
      },
    }),
    {
      name: 'cocktail-book-cache',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ cocktails: state.cocktails }),
    },
  ),
);
