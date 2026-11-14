// Run: npm install && APIFY_TOKEN=... node example.mjs
import { ApifyClient } from 'apify-client';

const client = new ApifyClient({ token: process.env.APIFY_TOKEN });

const input = {
  "emails": [
    "hello@apify.com",
    "someone@gmial.com",
    "test@mailinator.com",
    "not-an-email"
  ]
};

const run = await client.actor('spellzcode/bulk-email-list-cleaner').call(input);
const { items } = await client.dataset(run.defaultDatasetId).listItems();

for (const e of items) console.log(e.email, e.verdict, e.reason ?? '', e.didYouMean ?? '');
