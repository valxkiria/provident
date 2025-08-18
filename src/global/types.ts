import { store } from "../store";

 // Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch


export type ColorValue =  keyof({
    50: string,
    100: string,
    200: string,
    300: string,
    400: string,
    500: string,
    600: string,
    700: string,
    800: string,
    900: string,
    950: string
})

export type CategoryType = "income" | "expenses"

export type Category = {
    id: string,
    title: string,
    type: CategoryType,
    currency: string,
    color: ColorValue,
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
