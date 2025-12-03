import {BrowserRouter,Routes,Route } from "react-router"



import Layout from "./Layout"
import Services from "./Services"
import Contact from "./Contact"
const App = () => {
  return (
    <>
  <BrowserRouter>
  <Routes>
   <Route>
    <Route path="/" element={<Services/>}/>
    <Route index element={<Layout/>}/>
    <Route path="contact" element={<Contact/>}/>
    
  </Route>
  <Route>
    
  </Route>
 </Routes>
  </BrowserRouter>

    </>
  )
}

export default App