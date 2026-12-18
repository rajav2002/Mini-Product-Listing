import { create } from 'zustand';

export const useFilters = create((set) => ({
  search: '',
  category: '',
  setSearch: (search) => set({ search }),
  setCategory: (category) => set({ category }),
  clearFilters: () => set({ search: '', category: '' }),
}));
