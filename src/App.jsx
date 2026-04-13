import { Route, Routes } from 'react-router-dom'
import { Navbar } from './components/Navbar'
import { Create } from './pages/Create'
import { Edit } from './pages/Edit'
import { Home } from './pages/Home'
import { Login } from './pages/Login'
import { Register } from './pages/Register'
import './App.css'

function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/create" element={<Create />} />
          <Route path="/edit/:id" element={<Edit />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/signup" element={<Register />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
