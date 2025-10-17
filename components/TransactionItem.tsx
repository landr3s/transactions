'use client'

import { deleteTransaction } from '@/actions/deleteTransaction'
import { Transaction } from '@/types/Transaction'
import { toast } from 'react-toastify'
function TransactionItem({ transaction }: { transaction: Transaction }) {
  const handleDelete = async (transactionId: string) => {
    const confirmed = window.confirm('Are you sure to delete this transaction')
    if (!confirmed) return
    const { message, error } = await deleteTransaction(transactionId)
    if (error) {
      toast.error(error)
    } else {
      toast.success(message)
    }
  }
  const sign = transaction.amount > 0 ? '+' : '-'
  return (
    <li>
      <p>
        {transaction.text}
        <span>
          {sign}${transaction.amount}
        </span>
      </p>
      <button onClick={() => handleDelete(transaction.id)}>Delete</button>
    </li>
  )
}

export default TransactionItem
