export type RecipeType = {
  id: number,
  name: string,
  cuisine: string,
  difficulty: string,
  cookingTime: string,
  image: string,
  categoryId: number,
  category: Pick<CategoryType, 'id' | 'name'>
}

export type RecipeCreateType = Omit<RecipeType, 'id' | 'image' | 'category'>