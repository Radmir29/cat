import type { CategoryCreateType } from "entities/Categories/types/types";
import type { ErrorType } from "shared/types/types";

export const CategoriesValidation = (form: CategoryCreateType): ErrorType => {

  if (form.name.length < 1 || form.name.length > 100) {
    return {
      data: true,
      message: 'Uncorrect length',
      typeError: 'name'
    }
  }

  if (form.description.length < 1 || form.name.length > 50) {
    return {
      data: true,
      message: 'Uncorrect length',
      typeError: 'description'
    }
  }

  return {
    data: false,
    message: '',
    typeError: ''
  }
}