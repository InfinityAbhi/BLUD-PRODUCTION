"use client"

export default function TestPage() {
  return (
    <div className="blud-page blud-soft-bg blud-grid-bg flex items-center justify-center px-6">
      <div className="blud-panel p-8 text-center">
        <h1 className="text-2xl font-semibold text-[#10231f]">Test Page Working</h1>
        <p className="mt-2 text-[#6c7a76]">If you can see this, React is working.</p>
        <button onClick={() => alert("Button works!")} className="mt-4 rounded-md bg-[#123b35] px-4 py-2 text-white">
          Test Button
        </button>
      </div>
    </div>
  )
}
