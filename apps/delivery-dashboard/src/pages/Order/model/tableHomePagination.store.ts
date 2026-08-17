import { create } from 'zustand'
import { persist } from "zustand/middleware"

type TablePagination = {
  currentPage: number,
  itemsPerPage: number,
  setCurrentPage: (token: number) => void
}

export const useTablePagination = create<TablePagination>()(persist(
  (set) => ({
    currentPage: 0,
    itemsPerPage: 3,
    setCurrentPage: (page) => set({ currentPage: page })
  }),
  {
    name: "table-pagination-store"
  }
))