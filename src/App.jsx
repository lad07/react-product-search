import React from 'react'
import ProductList from './components/ProductList'

const App = () => {
  return (
    <div style={styles.container}>
      <ProductList />
    </div>
  )
}


const styles = {
  container: {
    padding: "20px",
    textAlign: "center"
  }
}

export default App