import { downloadSurveyCsv } from '../services/surveyCsv'
import { getSurveyStats } from '../services/surveyStats'
import SatisfactionChart from '../components/SatisfactionChart'

type AdminPageProps = {
  onBack: () => void
}

function AdminPage({ onBack }: AdminPageProps) {
  const stats = getSurveyStats()
	return (
		<main className="admin-page">
			<h1>アンケート管理画面</h1>

			<section>
				<h2>データ管理</h2>

				<button
					type="button"
					onClick={downloadSurveyCsv}
				>
					CSVダウンロード
				</button>
			</section>

			<section>
				<h2>回答集計</h2>

				<p>回答総数：{stats.total} 件</p>
				<p>満足：{stats.satisfied} 件</p>
				<p>普通：{stats.neutral} 件</p>
				<p>不満：{stats.dissatisfied} 件</p>

				<SatisfactionChart
					satisfied={stats.satisfied}
					neutral={stats.neutral}
					dissatisfied={stats.dissatisfied}
				/>
			</section>

			<footer className="admin-footer">
				<button
					type="button"
					onClick={() => window.location.href = 'https://ym32094-cyber.github.io/'}
				>
					Portfolioへ戻る
				</button>

				<button
					type="button"
					onClick={onBack}
					>
					アンケート画面へ戻る
				</button>
			</footer>

		</main>


	)
}

export default AdminPage