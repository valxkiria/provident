import { createSlice } from "@reduxjs/toolkit";
import { Category, MonthCategorySummary, Transaction } from "../global/types";

const transactionsSlice = createSlice({
    name: "transactionsApi",
    initialState: {
        categories: <Category[]> [],
        monthCategorySumaries: <MonthCategorySummary[]> [],
        transactions: <Transaction[]> []
    },
    reducers: {
        setCurrentCategories: (state, action) => {
            state.categories = action.payload
        },
        addCategory: (state, action) => {
            state.categories = [...state.categories, action.payload]
        },
        editCategory: (state, action) => {
            const categoryIndex = state.categories.findIndex(category => category.id === action.payload.id) 
            state.categories[categoryIndex] = action.payload
        },
        setTransactions: (state, action) => {
            state.transactions = action.payload
        },
        addTransaction: (state, action) => {
            state.transactions = [...state.transactions, action.payload]
            const categoryIndex = state.categories.findIndex(category => category.id === action.payload.categoryId)
            state.categories[categoryIndex].totalAmount += action.payload.amount
        },
        setMonthCategories: (state, action) => {
            state.monthCategorySumaries = action.payload
        }

    }
})

export const {setCurrentCategories, addCategory, editCategory, setTransactions, addTransaction, setMonthCategories} = transactionsSlice.actions

export default transactionsSlice.reducer