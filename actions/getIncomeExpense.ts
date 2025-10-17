'use server'

import { auth } from '@clerk/nextjs/server'
import prisma from '../lib/db'
export const getIncomeExpense = async (): Promise<{
  income?: number
  expense?: number
  error?: string
}> => {
  const { userId } = await auth()

  if (!userId) return { error: 'User not found' }

  try {
    const transactions = await prisma?.transaction.findMany({
      where: { userId }
    })

    const amount = transactions.map((transaction) => transaction.amount)

    const income = amount
      .filter((amount) => amount > 0)
      .reduce((acc, item) => acc + item, 0)
    const expense = amount
      .filter((amount) => amount < 0)
      .reduce((acc, item) => acc + item, 0)

    return {
      income,
      expense: Math.abs(expense)
    }
  } catch (error) {
    return { error: 'Database error' }
  }
}
