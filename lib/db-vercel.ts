import { supabase } from "@/lib/supabase";

const cache = new Map<string, { data: unknown; at: number }>();
const CACHE_TTL = 60_000;

function getCached<T>(key: string, fetchFn: () => Promise<T>): Promise<T> {
  const hit = cache.get(key);
  if (hit && Date.now() - hit.at < CACHE_TTL)
    return Promise.resolve(hit.data as T);
  return fetchFn().then((data) => {
    cache.set(key, { data, at: Date.now() });
    return data;
  });
}

function clearCache(...keys: string[]) {
  if (keys.length === 0) cache.clear();
  for (const key of keys) cache.delete(key);
}

export interface Admin {
  id: number;
  admin: string;
  password: string;
  created_at?: string;
}

export interface Service {
  id: number;
  name: string;
  description: string;
  price: number;
  img_url?: string;
}

export interface Product {
  id: number;
  nombre: string;
  price: number;
  description: string;
  img_url?: string;
  material: string;
}

export interface Photo {
  id: number;
  fecha: string;
  img_url: string;
  description: string;
  created_at?: string;
}

export const database = {
  // ADMIN
  getAdminByUsername: async (username: string): Promise<Admin | null> => {
    const { data, error } = await supabase
      .from("blue-moon-admin")
      .select("*")
      .eq("admin", username)
      .single();

    if (error) {
      console.error("❌ Error fetching admin:", error.message);
      return null;
    }

    return data;
  },

  // SERVICIOS
  getServices: async (): Promise<Service[]> => {
    return getCached("services", async () => {
      const { data, error } = await supabase
        .from("blue-moon-services")
        .select("*")
        .order("id", { ascending: false });

      if (error) {
        console.error("❌ Error fetching services:", error.message);
        throw new Error("Error al obtener servicios");
      }

      return data;
    });
  },

  createService: async (
    service: Omit<Service, "id" | "created_at" | "updated_at">,
  ): Promise<Service> => {
    const { data, error } = await supabase
      .from("blue-moon-services")
      .insert(service)
      .select()
      .single();

    if (error) {
      console.error("❌ Error creando servicio:", error.message);
      throw new Error("Error al crear servicio");
    }

    clearCache("services");
    return data;
  },

  updateService: async (
    id: number,
    service: Partial<Service>,
  ): Promise<Service> => {
    const { data, error } = await supabase
      .from("blue-moon-services")
      .update({ ...service })
      .eq("id", id)
      .select()
      .single();

    if (error) {
      throw new Error("Error al actualizar servicio");
    }

    clearCache("services");
    return data;
  },

  deleteService: async (id: number): Promise<void> => {
    const { error } = await supabase
      .from("blue-moon-services")
      .delete()
      .eq("id", id);

    if (error) {
      console.error("❌ Error eliminando servicio:", error.message);
      throw new Error("Error al eliminar servicio");
    }

    clearCache("services");
  },

  // PRODUCTOS
  getProducts: async (): Promise<Product[]> => {
    return getCached("products", async () => {
      const { data, error } = await supabase
        .from("blue-moon-productos")
        .select("*")
        .order("id", { ascending: false });

      if (error) {
        console.error("❌ Error fetching productos:", error.message);
        throw new Error("Error al obtener productos");
      }

      return data;
    });
  },

  createProduct: async (
    product: Omit<Product, "id" | "created_at" | "updated_at">,
  ): Promise<Product> => {
    const { data, error } = await supabase
      .from("blue-moon-productos")
      .insert(product)
      .select()
      .single();

    if (error) {
      console.error("❌ Error creando producto:", error.message);
      throw new Error("Error al crear producto");
    }

    clearCache("products");
    return data;
  },

  updateProduct: async (
    id: number,
    product: Partial<Product>,
  ): Promise<Product> => {
    const { data, error } = await supabase
      .from("blue-moon-productos")
      .update({ ...product })
      .eq("id", id)
      .select()
      .single();

    if (error) {
      throw new Error("Error al actualizar producto");
    }

    clearCache("products");
    return data;
  },

  deleteProduct: async (id: number): Promise<void> => {
    const { error } = await supabase
      .from("blue-moon-productos")
      .delete()
      .eq("id", id);

    if (error) {
      console.error("❌ Error eliminando producto:", error.message);
      throw new Error("Error al eliminar producto");
    }

    clearCache("products");
  },

  createProduct: async (
    product: Omit<Product, "id" | "created_at" | "updated_at">,
  ): Promise<Product> => {
    const { data, error } = await supabase
      .from("blue-moon-productos")
      .insert(product)
      .select()
      .single();

    if (error) {
      console.error("❌ Error creando producto:", error.message);
      throw new Error("Error al crear producto");
    }

    return data;
  },

  updateProduct: async (
    id: number,
    product: Partial<Product>,
  ): Promise<Product> => {
    const { data, error } = await supabase
      .from("blue-moon-productos")
      .update({ ...product })
      .eq("id", id)
      .select()
      .single();

    if (error) {
      console.error("❌ Error actualizando producto:", error.message);
      throw new Error("Error al actualizar producto");
    }

    return data;
  },

  deleteProduct: async (id: number): Promise<void> => {
    const { error } = await supabase
      .from("blue-moon-productos")
      .delete()
      .eq("id", id);

    if (error) {
      console.error("❌ Error eliminando producto:", error.message);
      throw new Error("Error al eliminar producto");
    }
  },

  // FOTOS / GALERÍA
  getPhotos: async (limit?: number): Promise<Photo[]> => {
    const key = limit ? `photos-${limit}` : "photos";
    return getCached(key, async () => {
      const query = supabase
        .from("blue-moon-fotos")
        .select("*")
        .order("fecha", { ascending: false })
        .order("id", { ascending: false });

      if (limit) query.limit(limit);

      const { data, error } = await query;

      if (error) {
        console.error("❌ Error fetching fotos:", error.message);
        throw new Error("Error al obtener fotos");
      }

      return data;
    });
  },

  createPhoto: async (
    photo: Omit<Photo, "id" | "created_at">,
  ): Promise<Photo> => {
    const { data, error } = await supabase
      .from("blue-moon-fotos")
      .insert(photo)
      .select()
      .single();

    if (error) {
      console.error("❌ Error creando foto:", error.message);
      throw new Error("Error al crear foto");
    }

    clearCache("photos");
    return data;
  },

  deletePhoto: async (id: number): Promise<void> => {
    const { error } = await supabase
      .from("blue-moon-fotos")
      .delete()
      .eq("id", id);

    if (error) {
      console.error("❌ Error eliminando foto:", error.message);
      throw new Error("Error al eliminar foto");
    }

    clearCache("photos");
  },

  // ESTADÍSTICAS
  getStats: async () => {
    try {
      const [services, products, photos] = await Promise.all([
        supabase.from("blue-moon-services").select("id"),
        supabase.from("blue-moon-productos").select("id"),
        supabase.from("blue-moon-fotos").select("id"),
      ]);

      if (services.error || products.error || photos.error) {
        throw new Error("Error al contar registros");
      }

      const stats = {
        services: services.data.length,
        products: products.data.length,
        photos: photos.data.length,
      };

      return stats;
    } catch (error) {
      console.error("❌ Error obteniendo estadísticas:", error);
      throw new Error("Error al obtener estadísticas");
    }
  },
};
