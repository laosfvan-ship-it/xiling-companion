import worker from '../../.netlify-build/gateway.mjs';

export default async (request) => worker.fetch(request, process.env);
export const config = { path: '/api/companion/*' };
