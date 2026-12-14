import './App.css';
import NavbarTT from './components/NavbarTT.jsx';
import Product from './components/Product';
function App() {
    
  const products =[
    { 
      item:"Nothing",
      price:20,
      image:"https://rukminim2.flixcart.com/image/2002/2002/xif0q/mobile/n/a/k/-original-imahrf2f6hzf4cqm.jpeg?q=90"
    },
     { 
       item:"sumsumng",
       price:20000,
       image:"https://rukminim2.flixcart.com/image/2002/2002/xif0q/mobile/f/r/p/-original-imahs97uzsxgu84k.jpeg?q=90"
    },
    { 
       item:"OnePlus",
       price:20000,
       image:"https://rukminim2.flixcart.com/image/2002/2002/xif0q/mobile/y/i/x/n6-5g-n6-oneplus-resized-original-imahzvfjuqp6kz8y.jpeg?q=90"
    },
    { 
       item:"OPPO",
       price:20000,
       image:"https://rukminim2.flixcart.com/image/2002/2002/xif0q/mobile/c/d/8/-original-imahscq7cjdjtscz.jpeg?q=90"
    },
    { 
       item:"Infinix",
       price:20000,
       image:"https://rukminim2.flixcart.com/image/2002/2002/xif0q/mobile/n/d/p/-original-imahkr5epjgfrrde.jpeg?q=90"
    },
    { 
       item:"Realme Gt",
       price:20000,
       image:"https://rukminim2.flixcart.com/image/2002/2002/xif0q/mobile/j/0/g/-resized-original-imahmsfytpbszfb4.jpeg?q=90"
    }
  ]
  return (
   <div>
    <NavbarTT/>
    <div className='A1'>
    {products.map((product)=>(
       <Product image={product.image} item={product.item} price={product.price}/>
    ))}
    </div>
   </div>         
  )
}

export default App
