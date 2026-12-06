
type CompletePageProps = {
  onTop: () => void
}

function CompletePage({ onTop }: CompletePageProps) {
  return (
    <main>
		<h1>Amino Care Shampoo</h1>

		<h2>ご回答ありがとうございました。</h2>

		<p>
		アンケートへのご協力、誠にありがとうございました。
		</p>

		<button
			type="button"
			onClick={() => window.location.href = 'https://ym32094-cyber.github.io/'}
		>
		Portfolioへ戻る
		</button>

		<button type="button" onClick={onTop}>
		トップへ戻る
		</button>
    </main>
  )
}

export default CompletePage
