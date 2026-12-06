type ReceiptUploadProps = {
  file: File | null
  onChange: (file: File | null) => void
  errors: Record<string, string>
}

function ReceiptUpload({ file, onChange, errors }: ReceiptUploadProps) {
  return (
    <section>
      <h2>購入レシート</h2>

      <label htmlFor="receipt">
        レシート写真を添付してください（必須）
      </label>

      <input
        id="receipt"
        type="file"
        accept="image/*"
        onChange={(e) => onChange(e.target.files?.[0] ?? null)}
      />

      {file && <p>選択中：{file.name}</p>}

      {errors.receipt && (
        <p className="field-error">{errors.receipt}</p>
      )}
    </section>
  )
}

export default ReceiptUpload