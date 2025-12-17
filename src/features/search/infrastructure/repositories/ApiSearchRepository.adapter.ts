import type { SearchRepository, SearchParams, SearchResult } from "@/features/search/domain";

export class ApiSearchRepository implements SearchRepository {
  constructor(private readonly baseUrl: string = "/api") {}

  async search({ query, limit }: SearchParams): Promise<SearchResult[]> {
    const q = query.trim();
    if (!q) return [];

    // реал бэкенд
    return [];
  }
}
