import pg from 'pg'
const { Client } = pg
const client = new Client({ connectionString: process.env.DATABASE_URL, ssl: { rejectUnauthorized: false } })
await client.connect()
const { rows } = await client.query('SELECT id, slug, author, source_name, content FROM blog_posts ORDER BY id')
for (const r of rows) {
  console.log(`\n===== #${r.id} [${r.slug}] author=${JSON.stringify(r.author)} source=${JSON.stringify(r.source_name)} =====`)
  console.log(r.content)
}
await client.end()
