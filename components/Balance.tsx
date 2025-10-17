import { getBalance } from '@/actions/getBalance'
async function Balance() {
  const { balance } = await getBalance()
  return (
    <div>
      <h3>Your balance</h3>
      {balance ?? 0}
    </div>
  )
}

export default Balance
