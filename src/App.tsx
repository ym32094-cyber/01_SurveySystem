import { useState } from 'react'
import AdminPage from './pages/AdminPage'
import SurveyForm from './pages/SurveyForm'
import './App.css'

function App() {
  const [showAdmin, setShowAdmin] = useState(false)

  return (
    <main>

		{showAdmin ? (
		<AdminPage onBack={() => setShowAdmin(false)} />
		) : (
		<>
			<SurveyForm />

			<button
			type="button"
			onClick={() => setShowAdmin(true)}
			>
			管理者画面へ
			</button>
		</>
		)}


    </main>
  )
}

export default App