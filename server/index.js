import express from 'express'
import dotenv from 'dotenv'
import cookieParser from 'cookie-parser'
import cors from 'cors'
import { userRoute } from './routes/userRoute.js'
import { sitesRoute } from './routes/sitesRoute.js'

dotenv.config()

const app = express();

const PORT = process.env.PORT || 8000;

app.use(express.json());
app.use(cookieParser());
app.use(cors());

app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.use('/api/user', userRoute);
app.use('/api/sites', sitesRoute);

// Global JSON error handler (also handles Auth0 JWT bearer errors cleanly)
app.use((err, req, res, next) => {
  const statusCode = err.status || err.statusCode || (res.statusCode >= 400 ? res.statusCode : 500);
  res.status(statusCode).json({
    message: err.message || 'Internal Server Error',
  });
});

if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
}

export default app;




