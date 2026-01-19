import type { RecipeCreateType } from "entities/Recipes/types/types";
import type { ErrorType } from "shared/types/types";

export const RecipesValidation = (form: RecipeCreateType): ErrorType => {

  if (form.name.length < 1 || form.name.length > 100) {
    return {
      data: true,
      message: 'Uncorrect length',
      typeError: 'name'
    }
  }

  if (form.cuisine.length < 1 || form.name.length > 50) {
    return {
      data: true,
      message: 'Uncorrect length',
      typeError: 'cuisine'
    }
  }
  if (!form.difficulty || form.difficulty === '') {
    return {
      data: true,
      message: 'Uncorrect value',
      typeError: 'difficulty'
    }
  }

  if (form.cookingTime.length < 1 || form.cookingTime.length > 50) {
    return {
      data: true,
      message: 'Uncorrect length',
      typeError: 'cookingTime'
    }
  }

  if (form.categoryId === -1) {
    return {
      data: true,
      message: 'Uncorrect value',
      typeError: 'categoryId'
    }
  }

  return {
    data: false,
    message: '',
    typeError: ''
  }
}