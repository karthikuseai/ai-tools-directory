import { supabase } from '../lib/supabase'
import ToolCard from '../components/ToolCard'

export default function Home({ tools }) {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-3xl font-bold mb-6">AI Tools Directory</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {tools.map((tool, idx) => (
          <ToolCard key={idx} tool={tool} />
        ))}
      </div>
    </div>
  )
}

export async function getServerSideProps() {
  const { data } = await supabase.from('tools').select('*')
  return { props: { tools: data || [] } }
}
