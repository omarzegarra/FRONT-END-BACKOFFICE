"use client"
import { TransactionMaintenance } from '../TransactionMaintenance'
import { TransactionProvider } from '../../provider/TransactionProvider'

export const TransactionLayout = () => {
  return (
    <TransactionProvider>
      <TransactionMaintenance/>
    </TransactionProvider>
  )
}
