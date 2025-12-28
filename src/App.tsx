import './App.css'
import Landing from './components/Landing'
import Topbar from './components/Topbar'
import { useWeb3Auth } from './hooks/useWeb3Auth';

function App() {
  useWeb3Auth();

  return (
    <div className="flex w-full justify-center items-center h-screen bg-black text-white relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/20 via-purple-900/10 to-black z-0 pointer-events-none" />
      <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px] pointer-events-none" />

      <Topbar />
      <Landing />
    </div>
  )
}

export default App
