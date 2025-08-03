import { useState, useEffect } from "react";
import type { ApiResponse, Product } from "../types/api";
import { mockProducts } from "../data/mockProducts";

const API_BASE_URL = "https://fakestoreapi.com";

const sanitizeProduct = (product: Record<string, unknown>): Product => {
  const getWorkingImageUrl = (originalUrl: string): string => {
    if (originalUrl.includes("fakestoreapi.com")) {
      const category = String(product.category || "");
      const productId = Number(product.id) || 1;
      const title = String(product.title || "").toLowerCase();

      if (title.includes("backpack") || title.includes("foldsack")) {
        return "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop&crop=center&auto=format&q=80";
      } else if (
        title.includes("t-shirt") ||
        (title.includes("slim fit") && title.includes("shirt"))
      ) {
        return "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop&crop=center&auto=format&q=80";
      } else if (title.includes("jacket") || title.includes("cotton jacket")) {
        return "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400&h=400&fit=crop&crop=center&auto=format&q=80";
      } else if (title.includes("casual") && title.includes("fit")) {
        return "https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?w=400&h=400&fit=crop&crop=center&auto=format&q=80";
      } else if (
        title.includes("naga") ||
        title.includes("dragon") ||
        title.includes("bracelet")
      ) {
        return "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=400&fit=crop&crop=center&auto=format&q=80";
      } else if (
        title.includes("gold") ||
        title.includes("micropave") ||
        title.includes("ring")
      ) {
        return "https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=400&h=400&fit=crop&crop=center&auto=format&q=80";
      } else if (title.includes("white gold") || title.includes("princess")) {
        return "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400&h=400&fit=crop&crop=center&auto=format&q=80";
      } else if (title.includes("steel") || title.includes("francesca")) {
        return "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=400&h=400&fit=crop&crop=center&auto=format&q=80";
      } else if (
        title.includes("hard drive") ||
        title.includes("ssd") ||
        title.includes("portable")
      ) {
        return "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=400&h=400&fit=crop&crop=center&auto=format&q=80";
      } else if (
        title.includes("gaming") ||
        title.includes("monitor") ||
        title.includes("acer")
      ) {
        return "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&h=400&fit=crop&crop=center&auto=format&q=80";
      }

      if (
        category.includes("clothing") ||
        category.includes("men") ||
        category.includes("women")
      ) {
        const clothingImages = [
          "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=400&fit=crop&crop=center&auto=format&q=80",
          "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=400&h=400&fit=crop&crop=center&auto=format&q=80",
          "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=400&h=400&fit=crop&crop=center&auto=format&q=80",
        ];
        return clothingImages[(productId - 1) % clothingImages.length];
      } else if (category.includes("jewelry")) {
        const jewelryImages = [
          "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=400&fit=crop&crop=center&auto=format&q=80",
          "https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=400&h=400&fit=crop&crop=center&auto=format&q=80",
        ];
        return jewelryImages[(productId - 1) % jewelryImages.length];
      } else if (category.includes("electronics")) {
        const electronicsImages = [
          "https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=400&h=400&fit=crop&crop=center&auto=format&q=80",
          "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=400&h=400&fit=crop&crop=center&auto=format&q=80",
        ];
        return electronicsImages[(productId - 1) % electronicsImages.length];
      }

      return "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=400&fit=crop&crop=center&auto=format&q=80";
    }
    return originalUrl;
  };

  return {
    id: Number(product.id) || 0,
    title: String(product.title || "").slice(0, 100),
    price: Number(product.price) || 0,
    description: String(product.description || "").slice(0, 500),
    category: String(product.category || ""),
    image: getWorkingImageUrl(String(product.image || "")),
    rating: {
      rate: Number((product.rating as Record<string, unknown>)?.rate) || 0,
      count: Number((product.rating as Record<string, unknown>)?.count) || 0,
    },
  };
};

export const useProducts = (limit?: number): ApiResponse<Product[]> => {
  const [data, setData] = useState<Product[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError(null);

        const url = limit
          ? `${API_BASE_URL}/products?limit=${limit}`
          : `${API_BASE_URL}/products`;

        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 1500);

        const response = await fetch(url, {
          signal: controller.signal,
          headers: {
            "Content-Type": "application/json",
          },
        });

        clearTimeout(timeoutId);

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const rawData = await response.json();

        if (!Array.isArray(rawData)) {
          throw new Error("Invalid response format");
        }

        const sanitizedData = rawData.map(sanitizeProduct);
        setData(sanitizedData);
      } catch {
        const fallbackData = limit
          ? mockProducts.slice(0, limit)
          : mockProducts;
        setData(fallbackData);
        setError(null);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [limit]);

  return { data, loading, error };
};
