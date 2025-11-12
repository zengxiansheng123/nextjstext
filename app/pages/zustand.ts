// store.js
import { create } from 'zustand'

export const useStore = create(set => ({
  count: 1,
  inc: (num:number) => set((s:any) => ({ count: s.count =num }))
}))