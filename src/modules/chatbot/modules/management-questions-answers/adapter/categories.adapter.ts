import { CategoriesApi, CategoryFormat, CategoryApi } from "../interface/response/response-categories.interface";

export const formatCategories = (categories: CategoryApi[]): CategoryFormat[] => {
  console.log("----formatCategories1", categories);

  return categories.map((cat) => ({
    id: cat.id,
    name: cat.name,
    createdBy: cat.createdBy,
    questionCount: cat.questionCount,

    faq: "",
    responsible: "",
    state: true,
    status: true,
  }));
};


export const formatCategoriesResponse = (response: CategoriesApi): CategoryFormat[] => {
  console.log("----formatCategoriesResponse", response.categories);
  return response.categories.map((cat) => ({
    id: cat.id,
    name: cat.name,
    createdBy: cat.createdBy,
    questionCount: cat.questionCount,

    faq: "",
    responsible: "",
    state: true,
    status: true,
  }));
};
