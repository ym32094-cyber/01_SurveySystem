
type PersonalInfoProps = {
  values: {
    lastName: string
    firstName: string
    postalCode: string
    address1: string
    address2: string
    building: string
    phone: string
    email: string
  }
  onChange: (field: string, value: string) => void
  errors: Record<string, string>
}


  


function PersonalInfo({ values, onChange, errors }: PersonalInfoProps) {

	const handlePostalCodeBlur = async () => {
    const postalCode = values.postalCode

    // 半角数字7桁でなければ検索しない
    if (!/^\d{7}$/.test(postalCode)) {
      return
    }

    try {
      const response = await fetch(
        `https://zipcloud.ibsnet.co.jp/api/search?zipcode=${postalCode}`
      )

      if (!response.ok) {
        throw new Error('住所検索に失敗しました')
      }

      const data = await response.json()

      if (!data.results || data.results.length === 0) {
        alert('該当する郵便番号が見つかりませんでした')
        return
      }

      const address = data.results[0]

      // 都道府県 + 市区町村
      onChange(
        'address1',
        address.address1 + address.address2
      )

      // 町域
      onChange('address2', address.address3)

    } catch (error) {
      console.error(error)
      alert('住所を取得できませんでした')
    }
  }
  return (
    <section>
      <h2>お客様情報</h2>

      <div className="form-grid">

        <div className="form-group">
          <label htmlFor="lastName">姓（必須）</label>
          <input
            id="lastName"
            type="text"
            value={values.lastName}
            onChange={(e) => onChange('lastName', e.target.value)}
            required
          />

			{errors.lastName && (
			<p className="field-error">{errors.lastName}</p>
			)}

        </div>

        <div className="form-group">
          <label htmlFor="firstName">名（必須）</label>
          <input
            id="firstName"
            type="text"
            value={values.firstName}
            onChange={(e) => onChange('firstName', e.target.value)}
            required
          />

		  {errors.firstName && (
			<p className="field-error">{errors.firstName}</p>
		  )}
        </div>

        <div className="form-group full-width">
          <label htmlFor="postalCode">郵便番号（必須）</label>
			<input
			id="postalCode"
			type="text"
			inputMode="numeric"
			placeholder="例：5300001"
			value={values.postalCode}
			onChange={(e) => onChange('postalCode', e.target.value)}
			onBlur={handlePostalCodeBlur}
			required
			/>

		  {errors.postalCode && (
			<p className="field-error">{errors.postalCode}</p>
		  )}
        </div>

        <div className="form-group full-width">
          <label htmlFor="address1">住所1（都道府県・市区町村）（必須）</label>
				<input
				id="address1"
				type="text"
				value={values.address1}
				onChange={(e) => onChange('address1', e.target.value)}
				required
				/>
		 {errors.address1 && (
			<p className="field-error">{errors.address1}</p>
		  )}
        </div>

        <div className="form-group full-width">
          <label htmlFor="address2">住所2（町名・番地）（必須）</label>
				<input
				id="address2"
				type="text"
				value={values.address2}
				onChange={(e) => onChange('address2', e.target.value)}
				required
			/>

		    {errors.address2 && (
			 	<p className="field-error">{errors.address2}</p>
		  	)}
        </div>

        <div className="form-group full-width">
          <label htmlFor="building">建物名・部屋番号</label>
          <input
            id="building"
            type="text"
            value={values.building}
            onChange={(e) => onChange('building', e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="phone">電話番号（必須）</label>
          <input
            id="phone"
            type="tel"
            inputMode="numeric"
            placeholder="例：09012345678"
            value={values.phone}
            onChange={(e) => onChange('phone', e.target.value)}
            required
          />

		  	{errors.phone && (
			 	<p className="field-error">{errors.phone}</p>
		  	)}
        </div>

        <div className="form-group">
          <label htmlFor="email">メールアドレス（必須）</label>
          <input
            id="email"
            type="email"
            placeholder="例：sample@example.com"
            value={values.email}
            onChange={(e) => onChange('email', e.target.value)}
            required
          />

		  	{errors.email && (
			 	<p className="field-error">{errors.email}</p>
		  	)}
        </div>

      </div>
    </section>
  )
}

export default PersonalInfo
