import type { UserTypeWithoutPassword } from "../types/UserType";

const userStore = {
  // access token
  getAccessToken: () => localStorage.getItem("accessToken"),
  setAccessToken: (token: string) => localStorage.setItem("accessToken", token),
  // refresh token
  getRefreshToken: () => localStorage.getItem("refreshToken"),
  setRefreshToken: (token: string) => localStorage.setItem("refreshToken", token),
  // user
  getUserStore: (): UserTypeWithoutPassword | null => {
    const user = localStorage.getItem("user");
    return user ? JSON.parse(user) : null;
  },
  setUserStore: (user: UserTypeWithoutPassword) => localStorage.setItem("user", JSON.stringify(user))
};

export default userStore;

