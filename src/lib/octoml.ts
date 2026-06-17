import { PUBLIC_OCTOML_TOKEN } from '$env/static/public';
import { Client } from '@octoai/client';
export const client = new Client(PUBLIC_OCTOML_TOKEN);
