import { createClient } from 'next-sanity';
import { apiVersion, dataset, projectId } from '../env';

/** Server only: can write and read private documents. Never import it from a client component. */
export function getWriteClient() {
  const token = process.env.SANITY_API_WRITE_TOKEN;
  if (!projectId || !token) {
    throw new Error('Missing environment variable: SANITY_API_WRITE_TOKEN');
  }
  return createClient({ projectId, dataset, apiVersion, token, useCdn: false });
}
