export type UserType = {
  id: number;
  username: string;
  email: string;
  password: string;
};

export type UserTypeWithoutPassword = Omit<UserType, "password">;

export type UserTypeWithoutId = Omit<UserType, "id">;

export type UserTypeWithoutIdUsername = Omit<UserType, "id" | "username">;

export type UserTypeResponse = {
  accessToken: string;
  refreshToken: string;
  user: UserTypeWithoutPassword;
};

