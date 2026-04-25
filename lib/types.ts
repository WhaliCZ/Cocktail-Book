export type Preparation = 'shake' | 'build' | 'dirty shake' | 'throw' | 'swizzle' | 'stir';

export interface Cocktail {
  id: string;
  bar_name: string;
  menu_name: string;
  menu_photo_uri: string;
  name: string;
  preparation: Preparation;
  glass: string;
  ingredients: string[];
  garnish: string;
  notes: string;
  created_at: string;
  updated_at: string;
}

export type CocktailInsert = Omit<Cocktail, 'id' | 'created_at' | 'updated_at'>;
