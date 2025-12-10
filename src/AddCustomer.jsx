import React, { useEffect, useRef, useState } from 'react'
import { ViewCustomer } from './ViewCustomer'
import { addCustomer as addCustomerAction} from './Slice/CustomerSlice'
import { useDispatch } from 'react-redux'

export const AddCustomer = () => {
    const inputRef = useRef(null)
   const [input,setInput] =  useState("")
   const [customer,setCustomer] = useState([])

   const dispatch = useDispatch()

   useEffect(() => {
    inputRef.current.focus()
   })

   const addCustomer = () => {
    if(input){
      dispatch(addCustomerAction(input))
        // setCustomer(pre => [...pre,input])
        // console.log(customer);
        setInput("")
    }
   }
  return (
    <div>
        <input type="text" ref={inputRef} value={input} onChange={e=>setInput(e.target.value)}/>
        <button onClick={addCustomer}>ADD</button>
        {/* <ViewCustomer customer={customer}/> */}
    </div>
  )
}
