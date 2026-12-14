import './UserCard.css'
const UserCard = (props) => {
  return (
    <div className='userContainer' style={props.style}>
        <p id='userName'>{props.name}
            
            
            </p>  <br />
        <img id='userImg'  src={props.image} alt="shub" />
        <p id='userDesc'>{props.desc}</p>
    </div>
  )
}

export default UserCard