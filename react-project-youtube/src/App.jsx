import "./App.css";
import Home from "./components/pages/Home";
import {Routes,Route} from "react-router-dom"
import Live from "./components/pages/LIve";
import Shorts from "./components/pages/Shorts";
import Gaming from "./components/pages/Gaming";
import Subscription from "./components/pages/Subscription";
function App(){

  return (
    <div>
         <Home />
         <Routes>
          <Route path="/" element={<Home />}/>
            <Route path="/shorts" element={<Shorts />}/>

          <Route path="/live" element={<Live />}/>
          <Route path="/gaming" element={<Gaming/>}></Route>
          <Route path="/subscription" element={<Subscription/>}> </Route>
         </Routes>
     </div>
  );
}
export default App;
