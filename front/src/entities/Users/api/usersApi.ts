import { isAxiosError } from "axios";
import baseApi from "../../../shared/lib/baseApi";
import type { UserTypeResponse, UserTypeWithoutId, UserTypeWithoutIdUsername } from "../types/UserType";

class UsersApi {
  static async registration(user: UserTypeWithoutId): Promise<{
    data: UserTypeResponse | null;
    error: string | number | null;
    message: string;
  }> {
    try {
      const response = await baseApi.post("/auth/register", user);
      return {
        data: response.data,
        error: null,
        message: "success",
      };
    } catch (error) {
      // типа axios
      if (isAxiosError(error)) {
        // throw new  Error ()
        return {
          data: null,
          error: error.response?.data,
          message: "fail",
        };
      }
      if (error instanceof Error) {
        return {
          data: null,
          error: error.message,
          message: "fail",
        };
      }
      return {
        data: null,
        error: "I don't know what happened",
        message: "fail",
      };
    }
  }

  static async login(user: UserTypeWithoutIdUsername): Promise<{
    data: UserTypeResponse | null;
    error: string | number | null;
    message: string;
  }> {
    try {
      const response = await baseApi.post("/auth/login", user);
      return {
        data: response.data,
        error: null,
        message: "success",
      };
    } catch (error) {
      // типа axios
      if (isAxiosError(error)) {
        // throw new  Error ()
        return {
          data: null,
          error: error.response?.data,
          message: "fail",
        };
      }
      if (error instanceof Error) {
        return {
          data: null,
          error: error.message,
          message: "fail",
        };
      }
      return {
        data: null,
        error: "I don't know what happened",
        message: "fail",
      };
    }
  }
}

export default UsersApi;

