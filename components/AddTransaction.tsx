'use client'
import { toast } from 'react-toastify'
import { addTransaction } from '../actions/addTransaction'
import { useRef } from 'react'

function AddTransaction() {
  const formRef = useRef<HTMLFormElement>(null)
  const clientAction = async (formData: FormData) => {
    const { data, error } = await addTransaction(formData)
    if (error) {
      toast.error(error)
    } else {
      toast.success('Transaction added')
      formRef.current?.reset()
    }
  }
  return (
    <form
      action={clientAction}
      ref={formRef}
    >
      <div>
        <label htmlFor='text'></label>
        <input
          type='text'
          name='text'
          id='text'
          placeholder='Enter text...'
        />
      </div>
      <div>
        <label htmlFor='amount'>Amount:</label>
        <input
          type='number'
          name='amount'
          step={0.01}
          id='amount'
          placeholder='Enter amount...'
        />
      </div>
      <button>Submit</button>
    </form>
  )
}

export default AddTransaction
