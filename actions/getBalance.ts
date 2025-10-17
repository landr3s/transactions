'use server'

import { auth } from '@clerk/nextjs/server'
import { prisma } from '../lib/db'

export const getBalance = async (): Promise<{
  balance?: number
  error?: string
}> => {
  const { userId } = await auth()

  if (!userId) return { error: 'User not found' }

  try {
    const transaction = await prisma.transaction.findMany({
      where: { userId }
    })

    const balance = transaction.reduce((acc, value) => acc + value.amount, 0)

    return { balance }
  } catch (error) {
    return { error: 'Database error' }
  }
}
