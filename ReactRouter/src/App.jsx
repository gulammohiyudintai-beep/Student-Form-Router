import  {BrowserRouter,Route,Routes} from 'react-router-dom'
import Form from './pages/Form'
import Display from './pages/Display'
import Delete from './pages/Delete'
function App() {
return (
   <>
   <BrowserRouter>
   <Routes>
    <Route path="/" element={<Form/>}/>
    <Route path="/Display" element={<Display/>}/>
    <Route path="/Delete/:id" element={<Delete/>}/>
    <Route path="/Edite/:id" element={<Form/>}/>


    </Routes>
   </BrowserRouter>
</>
   )
}
export default App
