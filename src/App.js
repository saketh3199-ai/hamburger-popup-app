import Header from "./components/Header"
import {Switch,Route} from "react-router-dom"
import Home from "./components/Home"
import About from "./components/About"
import "./App.css"
const App = ()=>
{
  const AllRoutes = 
  <>
    <Header />
    <Switch>
        <Route exact path="/" component={Home} />
        <Route exact path="/about" component={About} />
    </Switch>
  </>
  
  

  return AllRoutes
}

export default App