import 'dotenv/config';
import env from 'env-var';

export const envs = {
    port: env.get('PORT').required().asPortNumber(),
    publicDir: env.get('PUBLIC_DIR').required().asString(),
};