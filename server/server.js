import express from 'express';
import 'dotenv/config';
import cors from 'cors';
import { clerkMiddleware } from '@clerk/express'
import { serve } from "inngest/express";
import { inngest, functions } from "./inngest/index.js";
// import fnA from "./src/inngest/fnA"; // Your own function

const app = express();

app.use(express.json());
app.use(cors());
app.use(clerkMiddleware());

app.get('/', (req, res) => res.send('Server is live!'));

app.use(
    // Expose the middleware on our recommended path at `/api/inngest`.
    "/api/inngest",
    serve({ client: inngest, functions: [fnA] })
  );

const PORT = process.env.PORT || 5001;

const server = app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`Test it: http://localhost:${PORT}`);
});

// Handle server errors
server.on('error', (err) => {
    console.error('Server error:', err);
    process.exit(1);
});

// Keep process alive
process.on('SIGTERM', () => {
    console.log('Server shutting down');
    process.exit(0);
});

console.log('Server script loaded');


// import express from 'express';
// import 'dotenv/config';
// import cors from 'cors';

// const app = express();

// app.use(express.json());
// app.use(cors());

// app.get('/', (req, res) => res.send('Server is live!'));

// const PORT = process.env.PORT || 5000;

// app.listen(PORT, () => {
//     console.log(`Server running on port ${PORT}`);
// });

// // Keep server running
// process.on('SIGTERM', () => {
//     console.log('Server shutting down');
//     process.exit(0);
// });

// import express from 'express';
// import 'dotenv/config';
// import cors from 'cors';

// const app = express();

// app.use(express.json());
// app.use(cors());

// app.get('/', (req, res) => res.send('Server is live!'));

// const PORT = process.env.PORT || 5000;

// app.listen(PORT, () => console.log(`Server running on port ${PORT}`));


// import express from 'express';
// import 'dotenv/config';
// import cors from 'cors';

// const app = express();

// app.use(express.json());
// app.use(cors())

// app.get('/', (req, res)=> res.send(`Server is live!`));

// const PORT = process.env.PORT || 5000

// app.listen(PORT, ()=> console.log(`Server running on port ${PORT}`))

// import express from 'express';
// import 'dotenv/config';
// import cors from 'cors';

// console.log("SERVER STARTED");

// const app = express();

// app.use(express.json());
// app.use(cors());

// app.get('/', (req, res) => {
//   console.log("Route hit");
//   res.send('Server is live!');
// });

// const PORT = process.env.PORT || 5000;

// app.listen(PORT, () => {
//   console.log(`Listening on port ${PORT}`);
// });

// // KEEP PROCESS ALIVE TEST
// setInterval(() => {
//   console.log(" Server still alive...");
// }, 5000);