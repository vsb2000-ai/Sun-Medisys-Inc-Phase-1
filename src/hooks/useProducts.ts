import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";

// --- Types matching Supabase schema ---
export interface DbCategory {
  id: string;
  name: string;
  description: string;
  image: string;
  featured: boolean | null;
  display_order: number;
  visible: boolean;
  created_at: string;
}

export interface DbSeries {
  id: string;
  name: string;
  description: string;
  color: string;
  created_at: string;
}

export interface DbProduct {
  id: string;
  name: string;
  category_id: string;
  series_id: string;
  description: string;
  image: string;
  usps: string[];
  featured: boolean;
  created_at: string;
  manual_url?: string | null;
  brochure_url?: string | null;
  video_url?: string | null;
  gallery?: string[] | null;
}

// --- Query hooks ---

export function useCategories() {
  return useQuery({
    queryKey: ["categories"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("categories")
        .select("*")
        .eq("visible", true)
        .order("display_order");
      if (error) throw error;
      return data as DbCategory[];
    },
  });
}

export function useSeries() {
  return useQuery({
    queryKey: ["series"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("series")
        .select("*")
        .order("name");
      if (error) throw error;
      return data as DbSeries[];
    },
  });
}

export function useProducts(categoryId?: string) {
  return useQuery({
    queryKey: ["products", categoryId],
    queryFn: async () => {
      let query = supabase.from("products").select("*").order("name");
      if (categoryId && categoryId !== "all") {
        query = query.eq("category_id", categoryId);
      }
      const { data, error } = await query;
      if (error) throw error;
      return data as DbProduct[];
    },
  });
}

export function useProductsBySeries(seriesId: string | undefined) {
  return useQuery({
    queryKey: ["products", "series", seriesId],
    enabled: !!seriesId,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .eq("series_id", seriesId!)
        .order("name");
      if (error) throw error;
      return data as DbProduct[];
    },
  });
}

// --- Helper: get series by id from a fetched list ---
export function getSeriesFromList(seriesList: DbSeries[], id: string) {
  return seriesList.find((s) => s.id === id);
}

// --- Helper: get categories represented in a product list ---
export function getCategoriesFromProducts(
  products: DbProduct[],
  categories: DbCategory[]
) {
  const catIds = [...new Set(products.map((p) => p.category_id))];
  return categories.filter((c) => catIds.includes(c.id));
}
