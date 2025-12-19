export type Category = {
  id: string;
  name: string;
  slug: string;
  description?: string;
  image?: string;
  parentId: string | null;
  isActive: boolean;
  order: number;
};

export interface CategoryNode extends Category {
  children: CategoryNode[];
}
