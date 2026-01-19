import { isAxiosError } from "axios";
import baseApi from "../../../shared/lib/baseApi";
import type { CategoryCreateType, CategoryType } from "../types/types";

class CategoriesApi {

  static async getAll(): Promise<{
    data: CategoryType[] | null;
    error: string | number | null;
    message: string;
  }> {
    try {
      const response = await baseApi.get('/categories');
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

  static async create(category: CategoryCreateType): Promise<{
    data: CategoryType | null;
    error: string | number | null;
    message: string;
  }> {
    try {
      const response = await baseApi.post('/categories', category);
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

  static async update(category: CategoryCreateType, id: number): Promise<{
    data: CategoryType | null;
    error: string | number | null;
    message: string;
  }> {
    try {
      const response = await baseApi.put(`/categories/${id}`, category);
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

  static async delete(id: number): Promise<{
    data: boolean | null;
    error: string | number | null;
    message: string;
  }> {
    try {
      await baseApi.delete(`/categories/${id}`);
      return {
        data: true,
        error: null,
        message: "success",
      };
    } catch (error) {
      // типа axios
      if (isAxiosError(error)) {
        // throw new  Error ()
        return {
          data: false,
          error: error.response?.data,
          message: "fail",
        };
      }
      if (error instanceof Error) {
        return {
          data: false,
          error: error.message,
          message: "fail",
        };
      }
      return {
        data: false,
        error: "I don't know what happened",
        message: "fail",
      };
    }
  }

}

export default CategoriesApi;

