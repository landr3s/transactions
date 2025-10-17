import { getIncomeExpense } from '@/actions/getIncomeExpense'

async function UserIncomeExpense() {
  const { income, expense } = await getIncomeExpense()
  return (
    <div>
      <div>
        <h2>Income</h2>
        {income}
      </div>
      <div>
        <h3>Expense</h3>
        {expense}
      </div>
    </div>
  )
}

export default UserIncomeExpense
