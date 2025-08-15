import { store } from "../store";

 // Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch


export type Category = {
    id: string,
    title: string,
    type: string,
    currency: string,
    color: number,
    totalAmount: number
}

export type MonthCategorySummary = {
    id: string,
    totalAmount: number,
    year: number,
    month: number
}

export type Transaction = {
    id: string,
    categoryId: string,
    title: string,
    date: Date,
    amount: number
}