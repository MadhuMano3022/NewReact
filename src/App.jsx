import { useState } from 'react'
import './App.css'
import { AddCustomer } from './AddCustomer'
import { Provider } from 'react-redux'
import { Store } from './Store'
import { ViewCustomer } from './ViewCustomer'

function App() {
  return (
    <>
      <h1>Welcome to Vite React Application</h1>
      <h2>Add Customer Application</h2>
      <Provider store={Store}>
      <AddCustomer/>
      <ViewCustomer/>
      </Provider>
    </>
  )
}

export default App
