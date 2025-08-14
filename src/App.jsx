// import Form from './components/Form'
// import './App.css'

// function App() {

//   return (
//     <>
//      <Form/>
//     </>
//   )
// }

// export default App




import './App.css'
import { BrowserRouter, Link ,Routes,Route} from 'react-router-dom';
import Contact from './Pages/Contact.jsx';
import Content from './Pages/Content.jsx';
import About from './Pages/About.jsx';
function App(){
  return(
  <>
  <BrowserRouter>
  <nav>
<ul>
  <li><Link to="/about">About</Link></li>
  <li><Link to="/content">Content</Link></li>
  <li><Link to="/contact">Contact</Link></li>
</ul>
</nav>
<Routes>
  <Route path="/about" element={<About/>}/>
  <Route path="/contact" element={<Contact/>}/>
  <Route path="/content" element={<Content/>}/>
</Routes>
  </BrowserRouter>
  </>
  )
}
export default App