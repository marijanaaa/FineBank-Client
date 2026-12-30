import { writeFileSync } from 'node:fs';
import https from 'node:https';
import openapiTS, { astToString } from 'openapi-typescript';

const apiUrl = process.env.API_URL ?? 'https://localhost:7443';

const description = await new Promise((resolve, reject) => {
  https
    .get(
      `${apiUrl}/swagger/v1/swagger.json`,
      { rejectUnauthorized: false },
      (response) => {
        if (response.statusCode !== 200) {
          reject(new Error(`The API returned ${response.statusCode}.`));
          response.resume();
          return;
        }
        let body = '';
        response.on('data', (chunk) => (body += chunk));
        response.on('end', () => resolve(JSON.parse(body)));
      },
    )
    .on('error', reject);
});

writeFileSync('src/api/schema.ts', astToString(await openapiTS(description)));
console.log('Updated src/api/schema.ts');
