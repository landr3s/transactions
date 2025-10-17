'use server'
import { auth } from '@clerk/nextjs/server'
import prisma from '@/lib/db'
import { revalidatePath } from 'next/cache'

export const deleteTransaction = async (
  transactionId: string
): Promise<{ message?: string; error?: string }> => {
  const { userId } = await auth()
  if (!userId) return { error: 'User not found' }

  try {
    await prisma.transaction.delete({
      where: { id: transactionId, userId }
    })

    revalidatePath('/')

    return { message: 'Transaction deleted' }
  } catch (error) {
    return { error: 'Database error' }
  }
}
