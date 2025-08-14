export type Category = {
    id: string,
    title: string,
    type: string,
    currency: string,
    color: number
}

export type Transaction = {
    id: string,
    categoryId: string,
    title: string,
    date: Date,
    amount: number
}