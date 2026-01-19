import { createContext } from "react";
import type { CategoryType } from "entities/Categories/types/types";

// типизация начального значения нашего контекста
type CategoryContextType = {
  categories: CategoryType[] | []
  setCategories: () => void
};

// начальное значение нашего контекста
const defaultCategories: CategoryContextType = {
  categories: [],
  setCategories: () => {}
};

const UserContext = createContext(defaultCategories);
export default UserContext;

