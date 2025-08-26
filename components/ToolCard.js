export default function ToolCard({ tool }) {
  return (
    <div className="bg-white shadow rounded-lg p-4 hover:shadow-lg transition">
      <h2 className="text-xl font-semibold">{tool.name}</h2>
      <p className="text-gray-600">{tool.description}</p>
      <a href={tool.url} target="_blank" rel="noreferrer" className="text-blue-600 mt-2 inline-block">
        Visit
      </a>
    </div>
  )
}
