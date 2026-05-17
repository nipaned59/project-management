// import 'dotenv/config'
// import { defineConfig } from 'prisma/config'

// export default defineConfig({
//   schema: 'prisma/schema.prisma',
//   migrations: {
//     path: 'prisma/migrations',
//   },
//   engine: 'binary',
//   datasource: {
//     url: process.env.DATABASE_URL,
//   },
// })

// import 'dotenv/config'
// import { defineConfig, env } from 'prisma/config'

// export default defineConfig({
//   schema: 'prisma/schema.prisma',
//   datasource: {
//     url: env('DIRECT_URL'),
//   },
// })

// import 'dotenv/config'
// import { defineConfig } from 'prisma/config'

// export default defineConfig({
//   schema: 'prisma/schema.prisma',
// })

import 'dotenv/config'
import { defineConfig } from 'prisma/config'

export default defineConfig({
  schema: 'prisma/schema.prisma',
  engine: 'binary',
  datasource: {
    url: process.env.DATABASE_URL,
  },
})