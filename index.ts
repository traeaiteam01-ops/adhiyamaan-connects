import 'dotenv/config';
import express from 'express';
import cors from 'cors';

import { router as authRouter } from './routes/auth.js';
import { router as eventsRouter } from './routes/events.js';
import { router as jobsRouter } from './routes/jobs.js';
import { router as newsRouter } from './routes/news.js';
import { router as directoryRouter } from './routes/directory.js';
import { router as postsRouter } from './routes/posts.js';
import { router as adminRouter } from './routes/admin.js';
import { router as connectionsRouter } from './modules/connections/connection.routes.js';
import { router as messagesRouter } from './routes/messages.js';
import { router as notificationsRouter } from './routes/notifications.js';
import { router as socialRouter } from './routes/social.js';
import { analyticsRouter } from './modules/analytics/analytics.routes.js';

const app = express();

app.use(cors({ origin: '*' }));
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/auth', authRouter);
app.use('/api/events', eventsRouter);
app.use('/api/jobs', jobsRouter);
app.use('/api/news', newsRouter);
app.use('/api/directory', directoryRouter);
app.use('/api/posts', postsRouter);
app.use('/api/admin', adminRouter);
app.use('/api/connections', connectionsRouter);
app.use('/api/messages', messagesRouter);
app.use('/api/notifications', notificationsRouter);
app.use('/api/social', socialRouter);
app.use('/api/admin/analytics', analyticsRouter);

const PORT = process.env.PORT ? Number(process.env.PORT) : 4000;
app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});


