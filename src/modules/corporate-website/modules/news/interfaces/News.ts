export interface News {
  id: string;
  title: string;
  category: string;
  labels?: string[];
  company: string;
  publishDate: string;
  isPublished: boolean;
  content?: string;
  image?: string | null;
}

export interface NewsFilters {
  search: string;
  company: string;
}
