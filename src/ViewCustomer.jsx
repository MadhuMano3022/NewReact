import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { deleteCustomer } from './Slice/CustomerSlice'

export const ViewCustomer = (props) => {
    // const {customer} = props
    const customer = useSelector(state => state.customers)
    const dispatch = useDispatch()

    const removeCustomer = (index) => {
      dispatch(deleteCustomer(index))
    }
  return (
    <div className='view'>
        <ul style={{listStyle:"none"}}>
            {customer.map((customer,index) => <li>{customer}<button onClick={() => removeCustomer(index)} style={{fontSize:'.8em'}}>Delete</button> </li>)}
        </ul>
    </div>
  )
}
