import './app.css'
import Home from './components/home/home'
import Nabbar from './components/Nabbar/Nabbar'


function App(){
    return(
        <div className='text-sm md:text-lg'>
        <Home/>
        <Nabbar/>
          
        </div>
    )
}

export default App