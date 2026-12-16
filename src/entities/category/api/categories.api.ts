import { api } from "@/shared/api/api";
import type { CategoryDto } from "../model/category.types";

export const categoriesApi = {
    async getAll(): Promise<CategoryDto[]> {
        const { data } = await api.get<CategoryDto>('/catalog')

        return data
    },
}