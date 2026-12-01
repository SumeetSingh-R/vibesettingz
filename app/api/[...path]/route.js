// The backend. Each address under /api is answered by the matching handler in api/routes.mjs,
// which runs on Node.js: the chart engine reads its ephemeris files from disk.
import { dispatch } from '../../../api/routes.mjs';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const answer = (request) => dispatch(request);
export { answer as GET, answer as POST, answer as PUT, answer as DELETE };
