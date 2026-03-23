import React from 'react'
import Header from './components/Header'
import Form from './components/Form'
import Card from './components/Card'


const App = () => {
  return (
    <main className='w-full min-h-screen bg-gray-600'>
      <Header />
      <Form />
      {/* <Card /> */}
    </main>
  )
}

export default App