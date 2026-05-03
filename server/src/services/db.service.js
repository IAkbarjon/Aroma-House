import { Pool } from 'pg'

const pool = new Pool({
    host: 'localhost',
    port: 5432,
    database: 'aroma_dom',
    user: 'postgres',
    password: 'postgres',
    max: 20
})

pool.connect()
    .catch(console.error)

export default pool
