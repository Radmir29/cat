import type { RecipeType } from "entities/Recipes/types/types"

export type CategoryType = {
  id: number,
  name: string,
  description: string,
  recipes: Pick<RecipeType, 'id' | 'name' | 'cuisine' | 'difficulty' | 'cookingTime'>[]
}

export type CategoryCreateType = Pick<CategoryType, 'name' | 'description'>