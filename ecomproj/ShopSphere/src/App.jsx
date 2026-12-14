import './App.css'
import Home from './components/Home'
import Cart from './components/Cart'
function App() {

  return (
    <div>
      <routes>
        <route
        path="/" 
        element={Home}
        >

        </route>
        <route
        path="/Cart"
        element={Cart}
        >

        </route>
      </routes>
    </div>
  )
}

export default App
