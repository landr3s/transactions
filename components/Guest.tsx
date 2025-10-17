import { checkUser } from '@/lib/checkUser'
import { SignInButton } from '@clerk/nextjs'
import AddTransaction from './AddTransaction'
import Balance from './Balance'
import UserIncomeExpense from './UserIncomeExpense'
import Transactions from './Transactions'

async function Guest() {
  const user = await checkUser()
  return user ? (
    <div>
      <h3>Welcome {user.name}</h3>
      <UserIncomeExpense />
      <Balance />

      <AddTransaction />

      <Transactions />
    </div>
  ) : (
    <div>
      Log in
      <SignInButton />
    </div>
  )
}

export default Guest
