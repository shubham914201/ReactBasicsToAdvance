const Favourite = ({fav}) => {
  return (
    <div>
    <h1>Favourite List</h1>
     {fav.map((item)=>{
        return (
                 <div key={item.id} className="C">
                  <h3>{item.id}</h3>
                  <img src={item.thumbnail} height={100} width={100}/>
                  <h3>{item.title}</h3>
                  <h3>{item.description}</h3>
                  <h3>{item.price}</h3>
                  <h3>{item.rating}</h3>
                </div>
        )
     })}
    </div>
  )
}

export default Favourite