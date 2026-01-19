import { isAxiosError } from "axios";
import baseApi from "../../../shared/lib/baseApi";
import type { RecipeCreateType, RecipeType } from "../types/types";

class RecipesApi {

  static async getAll(): Promise<{
    data: RecipeType[] | null;
    error: string | number | null;
    message: string;
  }> {
    try {
      const response = await baseApi.get('/recipes');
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

  static async create(recipe: RecipeCreateType): Promise<{
    data: RecipeType | null;
    error: string | number | null;
    message: string;
  }> {
    try {
      const response = await baseApi.post('/recipes', recipe);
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

  static async update(recipe: RecipeCreateType, id: number): Promise<{
    data: RecipeType | null;
    error: string | number | null;
    message: string;
  }> {
    try {
      const response = await baseApi.put(`/recipes/${id}`, recipe);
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
      await baseApi.delete(`/recipes/${id}`);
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

export default RecipesApi;

