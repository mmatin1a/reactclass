 
import './App.css'
import { Routes, Route} from 'react-router-dom'
import RootLayout from './layout/RootLayout'
import Home from './pages/Home'
import About from './pages/About'
import Error from './pages/Error'
import Skills from './pages/Skills'
import Projects from './pages/Projects'
import Experience from './pages/Experience'
import Contact from './pages/Contact'
 
 



function App() {
 

  return (
    
    <div> 
      <Routes>
        <Route path='/' element={<RootLayout/>}>
        <Route index element={<Home />} />
        <Route path='about' element={<About/>} />
        <Route path='skills' element={<Skills />} /> 
        <Route path='projects' element={<Projects />} /> 
        <Route path='experience' element={<Experience />} /> 
        <Route path='contact' element={<Contact />} />  
        <Route path='*' element={<Error/>} /> 


        </Route>
      </Routes>

    </div>
     
  )
}

export default App
