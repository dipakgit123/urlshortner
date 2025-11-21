import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import LinkStats from './pages/LinkStats'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={ <Dashboard /> } />
        <Route path="/code/:code" element={ <LinkStats /> } />
      </Routes>
    </BrowserRouter>
  )
}
