


type SurveyQuestionsProps = {
  values: {
    gender: '' | '男性' | '女性' | '回答しない'
    satisfaction: '' | '満足' | '普通' | '不満'
    impression: string
  }
  onChange: (field: string, value: string) => void
  errors: Record<string, string>
}



function SurveyQuestions({ values, onChange, errors }: SurveyQuestionsProps) {
  return (
    <section>
      <h2>アンケート</h2>

      <fieldset>
        <legend>性別</legend>

        {(['男性', '女性', '回答しない'] as const).map((gender) => (
          <label key={gender} className="radio-option">
            <input
              type="radio"
              name="gender"
              value={gender}
              checked={values.gender === gender}
              onChange={(e) => onChange('gender', e.target.value)}
            />
            {gender}
          </label>
        ))}
      </fieldset>

      <fieldset>
		{errors.satisfaction && (
			<p className="field-error">{errors.satisfaction}</p>
		)}

        <legend>製品満足度（必須）</legend>

        {(['満足', '普通', '不満'] as const).map((satisfaction) => (
          <label key={satisfaction} className="radio-option">
            <input
              type="radio"
              name="satisfaction"
              value={satisfaction}
              checked={values.satisfaction === satisfaction}
              onChange={(e) => onChange('satisfaction', e.target.value)}
            />
            {satisfaction}
          </label>
        ))}
      </fieldset>

      <label htmlFor="impression">製品の感想（50文字以内）</label>
      <textarea
        id="impression"
        maxLength={50}
        value={values.impression}
        onChange={(e) => onChange('impression', e.target.value)}
      />

	  {errors.impression && (
		<p className="field-error">{errors.impression}</p>
	)}

      <p>{values.impression.length} / 50文字</p>
    </section>
  )
}

export default SurveyQuestions
