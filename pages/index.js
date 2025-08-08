import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
)

export default function Home({ data }) {
  return (
    <main style={{ fontFamily: 'sans-serif', padding: 20 }}>
      <h1>🟢 TikTok Live Tracker</h1>
      <p>Tracking {data.length} creators</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: 20 }}>
        {data.map((creator) => (
          <div key={creator.username} style={{ border: '1px solid #ddd', borderRadius: 8, padding: 16 }}>
            <h3>@{creator.username}</h3>
            <p>Status: {creator.is_live ? '🔴 LIVE' : '⚪️ Offline'}</p>
            <p>Followers: {creator.followers ?? '--'}</p>
            <p>Viewers: {creator.viewer_count ?? '--'}</p>
            <p>Last updated: {new Date(creator.updated_at).toLocaleTimeString()}</p>
          </div>
        ))}
      </div>
    </main>
  )
}

export async function getServerSideProps() {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
  const { data } = await supabase.from('creators').select('*')
  return { props: { data } }
}
