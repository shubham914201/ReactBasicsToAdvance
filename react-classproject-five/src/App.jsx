import './App.css'
import './components/Card01'
import Card01 from './components/Card01'
import Card02 from './components/Card02'
import Grocery from './components/Grocery'
function App() {
     const products= [
             {
              item: "My Home"
              },
              {
                item:"Groceries"
              },
              {
                item:'Mobiles'
              },
              {
                item:'Electronics'
              },
              {
                item:'Appliances'
              }
     ] 
     
     const Grocerys=[
      {
        item: "Ground Nuts",
        image:"https://m.media-amazon.com/images/I/7153N6DNQDL._SX679_.jpg"
      },
      {
         item:"salt & sugar",
         image:"https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcQ_UBaCGSsFFWs13S_dmZAshzmWHGlI55D93NxtkkESX8MbVpZmeW5gqKAnjLrACND4yJwK5flslu48dNiQoU1HTLjKuUeff7zIdNugdY2D3MkrvMsrGYUmcno"
      },
      {
        item:"popcorns",
        image:"https://m.media-amazon.com/images/I/713XIJ9Eu6L._SY879_.jpg"
      },
      {
        item:"puffed rice",
        image:"https://tiimg.tistatic.com/fp/1/009/347/puffed-rice-packaging-pouch-760.jpg"
      },
      {
        item:"poha",
        image:"https://nourish-public-media.s3.amazonaws.com/POHA%20(1)-1721810741941.webp"
      },
      {
        item: "spices",
        image:"https://mir-s3-cdn-cf.behance.net/projects/404/d28536203093835.Y3JvcCwxNjAxLDEyNTMsOTksMA.jpg"
      }
     ]
  return (
    <div>
       
       <Card01></Card01>
       <div className='card02-container'>
         {products.map((product)=>(
            <Card02 item={product.item} />
         ))}
       </div>

       <div className='card02-container02'>
        {Grocerys.map((grocery)=>(
          <Grocery item={grocery.item} image={grocery.image}/>
        ))}
       </div>

       <div id='card02-backgrd'>
       <Grocery/>
       </div>
       
    </div>
  )

  
}

export default App
