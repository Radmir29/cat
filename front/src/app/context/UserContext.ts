import { createContext } from "react";
import type {
  UserTypeWithoutId,
  UserTypeWithoutIdUsername,
  UserTypeWithoutPassword,
} from "../../entities/Users/types/UserType";

// типизация начального значения нашего контекста
type UserContextType = {
  user: null | UserTypeWithoutPassword;
  setUser: React.Dispatch<React.SetStateAction<UserTypeWithoutPassword | null>>;
  auth: (user: UserTypeWithoutIdUsername) => Promise<boolean>;
  reg: (user: UserTypeWithoutId) => Promise<boolean>;
  logout: () => Promise<void>;
};

// начальное значение нашего контекста
const defaultUser: UserContextType = {
  user: null,
  setUser: async () => {},
  auth: async () => false,
  reg: async () => false,
  logout: async () => {},
};

const UserContext = createContext(defaultUser);
export default UserContext;

