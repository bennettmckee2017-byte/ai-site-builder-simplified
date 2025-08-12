
import { useState } from 'react'

export default function Home() {
  const [step, setStep] = useState(0)
  const [form, setForm] = useState({
    purpose: '',
    style: '',
    title: '',
    description: '',
  })
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)

  const purposes = [
    'Business',
    'Portfolio',
    'Blog',
    'E-commerce',
    'Personal',
  ]

  const styles = [
    'Modern',
    'Minimalist',
    'Creative',
    'Professional',
  ]

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  async function generateSite() {
    setLoading(true)
    setResult(null)
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      setResult(data)
    } catch (e) {
      alert('Error generating site: ' + e.message)
    }
    setLoading(false)
  }

  return (
    <main className="max-w-xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">AI Website Builder</h1>

      {step === 0 && (
        <button
          onClick={() => setStep(1)}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg w-full hover:bg-blue-700 transition"
        >
          Build Website
        </button>
      )}

      {step === 1 && (
        <form
          onSubmit={e => {
            e.preventDefault()
            generateSite()
          }}
          className="space-y-4"
        >
          <div>
            <label className="block mb-1 font-semibold">Purpose</label>
            <select
              name="purpose"
              value={form.purpose}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded px-3 py-2"
            >
              <option value="">Select purpose</option>
              {purposes.map(p => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block mb-1 font-semibold">Style</label>
            <select
              name="style"
              value={form.style}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded px-3 py-2"
            >
              <option value="">Select style</option>
              {styles.map(s => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block mb-1 font-semibold">Site Title</label>
            <input
              type="text"
              name="title"
              value={form.title}
              onChange={handleChange}
              required
              placeholder="My Awesome Website"
              className="w-full border border-gray-300 rounded px-3 py-2"
            />
          </div>

          <div>
            <label className="block mb-1 font-semibold">Description</label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              required
              placeholder="Describe your website"
              rows={3}
              className="w-full border border-gray-300 rounded px-3 py-2"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="bg-green-600 text-white px-6 py-3 rounded-lg w-full hover:bg-green-700 transition"
          >
            {loading ? 'Generating...' : 'Generate Website'}
          </button>
        </form>
      )}

      {result && (
        <section className="mt-6 bg-white p-4 rounded shadow">
          <h2 className="text-xl font-bold mb-2">Your AI Generated Website</h2>
          <pre className="bg-gray-100 p-3 rounded max-h-64 overflow-auto whitespace-pre-wrap">
            {result.html}
          </pre>
          <a
            href={`data:text/html;charset=utf-8,${encodeURIComponent(result.html)}`}
            download="generated-website.html"
            className="inline-block mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Download HTML
          </a>
        </section>
      )}
    </main>
  )
}
