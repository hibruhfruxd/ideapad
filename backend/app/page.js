export default function Home() {
  return (
    <main>
      <h1>IdeaPad Backend</h1>
      <p>API is running.</p>
      <ul>
        <li>GET /api/content</li>
        <li>PUT /api/content (auth)</li>
        <li>POST /api/upload (auth)</li>
        <li>POST /api/login</li>
      </ul>
      <p>Set Supabase credentials in <code>.env</code> when ready (see <code>.env.example</code>).</p>
    </main>
  );
}
