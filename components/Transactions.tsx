import getTransactions from '@/actions/getTransactions'
import React from 'react'
import TransactionItem from './TransactionItem'
import { Transaction } from '@/types/Transaction'
async function Transactions() {
  const { transactions, error } = await getTransactions()

  if (error) return <p>Error: {error}</p>

  return (
    <ul>
      {transactions &&
        transactions.map((transaction: Transaction) => (
          <TransactionItem
            key={transaction.id}
            transaction={transaction}
          />
        ))}
    </ul>
  )
}

export default Transactions
