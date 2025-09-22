
import cors from 'cors';

function parseAllowed(originsStr) {
  if (!originsStr) return [];
  return originsStr.split(',').map(s => s.trim()).filter(Boolean);
}

const allowed = parseAllowed(process.env.ALLOWED_ORIGINS);

export const corsMiddleware = cors({
  origin: function (origin, cb) {
    if (!origin) return cb(null, true); // allow curl/postman
    if (allowed.includes(origin)) return cb(null, true);
    return cb(new Error('Not allowed by CORS'));
  },
  credentials: true,
  methods: ['GET','POST','PUT','PATCH','DELETE','OPTIONS'],
  allowedHeaders: ['Content-Type','Authorization']
});
