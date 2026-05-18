import { create } from 'zustand';

// categorías permitidas
export type GroceryCategory = 'Produce' | 'Dairy' | 'Bakery' | 'Pantry' | 'Snacks';

// prioridades permitidas
export type GroceryPriority = 'low' | 'medium' | 'high';

// estructura de un producto
export type GroceryItem = {
  id: string;
  name: string;
  category: GroceryCategory;
  quantity: number;
  purchased: boolean;
  priority: GroceryPriority;
};

// datos necesarios para crear producto
export type CreateItemInput = {
  name: string;
  category: GroceryCategory;
  quantity: number;
  priority: GroceryPriority;
};

// respuesta lista de productos
type ItemsResponse = {
  items: GroceryItem[];
};

// respuesta un producto
type ItemResponse = {
  item: GroceryItem;
};

// estructura completa del store
type GroceryStore = {
  // estados
  items: GroceryItem[];

  isLoading: boolean;

  error: string | null;

  // funciones
  loadItems: () => Promise<void>;

  addItem: (input: CreateItemInput) => Promise<GroceryItem | void>;

  updateQuantity: (id: string, quantity: number) => Promise<void>;

  togglePurchased: (id: string) => Promise<void>;

  removeItem: (id: string) => Promise<void>;

  clearPurchased: () => Promise<void>;
};

// creación del store global
export const useGroceryStore = create<GroceryStore>((set, get) => ({
  // estado inicial
  items: [],

  isLoading: false,

  error: null,

  // cargar productos
  loadItems: async () => {
    // activa loading
    set({
      isLoading: true,
      error: null,
    });

    try {
      // petición GET
      const res = await fetch('/api/items');

      // convierte respuesta JSON
      const payload = (await res.json()) as ItemsResponse;

      // valida respuesta
      if (!res.ok) {
        throw new Error(`Request failed (${res.status})`);
      }

      // guarda productos
      set({
        items: payload.items,
      });
    } catch (error) {
      console.error('Error loading items:', error);

      // guarda error
      set({
        error: 'Algo salió mal',
      });
    } finally {
      // desactiva loading
      set({
        isLoading: false,
      });
    }
  },

  // agregar producto
  addItem: async (input) => {
    set({
      error: null,
    });

    try {
      // petición POST
      const res = await fetch('/api/items', {
        method: 'POST',

        headers: {
          'Content-Type': 'application/json',
        },

        // datos enviados
        body: JSON.stringify({
          name: input.name,

          category: input.category,

          quantity: Math.max(1, input.quantity),

          priority: input.priority,
        }),
      });

      // respuesta JSON
      const payload = (await res.json()) as ItemResponse;

      // valida respuesta
      if (!res.ok) {
        throw new Error(`Request failed (${res.status})`);
      }

      // agrega producto al inicio
      set((state) => ({
        items: [payload.item, ...state.items],
      }));

      return payload.item;
    } catch (error) {
      console.error('Error adding item:', error);

      set({
        error: 'Algo salió mal',
      });
    }
  },

  // actualizar cantidad
  updateQuantity: async (id, quantity) => {
    // evita números menores a 1
    const nextQuantity = Math.max(1, quantity);

    set({
      error: null,
    });

    try {
      // petición PATCH
      const res = await fetch(`/api/items/${id}`, {
        method: 'PATCH',

        headers: {
          'Content-Type': 'application/json',
        },

        body: JSON.stringify({
          quantity: nextQuantity,
        }),
      });

      const payload = (await res.json()) as ItemResponse;

      if (!res.ok) {
        throw new Error(`Request failed (${res.status})`);
      }

      // reemplaza producto actualizado
      set((state) => ({
        items: state.items.map((item) => (item.id === id ? payload.item : item)),
      }));
    } catch (error) {
      console.error('Error updating quantity:', error);

      set({
        error: 'Algo salió mal',
      });
    }
  },

  // marcar comprado/no comprado
  togglePurchased: async (id) => {
    // busca producto actual
    const currentItem = get().items.find((item) => item.id === id);

    // si no existe termina
    if (!currentItem) return;

    // invierte booleano
    const nextPurchased = !currentItem.purchased;

    set({
      error: null,
    });

    try {
      // petición PATCH
      const res = await fetch(`/api/items/${id}`, {
        method: 'PATCH',

        headers: {
          'Content-Type': 'application/json',
        },

        body: JSON.stringify({
          purchased: nextPurchased,
        }),
      });

      const payload = (await res.json()) as ItemResponse;

      if (!res.ok) {
        throw new Error(`Request failed (${res.status})`);
      }

      // actualiza producto
      set((state) => ({
        items: state.items.map((item) => (item.id === id ? payload.item : item)),
      }));
    } catch (error) {
      console.error('Error toggling purchased:', error);

      set({
        error: 'Algo salió mal',
      });
    }
  },

  // eliminar producto
  removeItem: async (id) => {
    set({
      error: null,
    });

    try {
      // petición DELETE
      const res = await fetch(`/api/items/${id}`, {
        method: 'DELETE',
      });

      if (!res.ok) {
        throw new Error(`Request failed (${res.status})`);
      }

      // elimina producto localmente
      set((state) => ({
        items: state.items.filter((item) => item.id !== id),
      }));
    } catch (error) {
      console.error('Error removing item:', error);

      set({
        error: 'Algo salió mal',
      });
    }
  },

  // limpiar productos comprados
  clearPurchased: async () => {
    set({
      error: null,
    });

    try {
      // petición POST
      const res = await fetch('/api/items/clear-purchased', {
        method: 'POST',
      });

      if (!res.ok) {
        throw new Error(`Request failed (${res.status})`);
      }

      // mantiene solo pendientes
      const items = get().items.filter((item) => !item.purchased);

      // actualiza estado
      set({ items });
    } catch (error) {
      console.error('Error clearing purchased:', error);

      set({
        error: 'Algo salió mal',
      });
    }
  },
}));
