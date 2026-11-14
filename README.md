# Bulk Email List Cleaner: catch bad addresses before you send

Check an email list for malformed addresses, dead domains, domains with no mail server, disposable providers and typos like gmial.com (with a suggested fix). Cheap enough to run on every list.

This repo is a working example of calling the [Bulk Email List Cleaner](https://apify.com/spellzcode/bulk-email-list-cleaner) Apify actor from Node.js, Python, or without code. The actor runs on Apify's cloud; you pay per result and Apify's free plan includes $5 of monthly credit.

Made by SpellzCode, who also run the actor. Not affiliated with any site named here.

## What people use it for

- Clean a list before a campaign to protect sender reputation
- Validate sign-up emails in batch
- Fix typo domains instead of losing the contact

## Quick start without code

1. Open **[the actor on Apify](https://apify.com/spellzcode/bulk-email-list-cleaner)** and sign in (free).
2. Paste your inputs, press **Start**.
3. Download the results as CSV, Excel or JSON, or connect them to Google Sheets, Make, Zapier or n8n.

## Quick start with code

Get an API token at [console.apify.com/settings/integrations](https://console.apify.com/settings/integrations), then:

```bash
git clone https://github.com/Nutshell2000/bulk-email-list-cleaner.git
cd bulk-email-list-cleaner
npm install
APIFY_TOKEN=your_token node example.mjs
```

Node.js ([example.mjs](example.mjs)):

```js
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
```

Python ([example.py](example.py)):

```python
import os
from apify_client import ApifyClient

client = ApifyClient(os.environ["APIFY_TOKEN"])

run_input = {
    "emails": [
        "hello@apify.com",
        "someone@gmial.com",
        "test@mailinator.com",
        "not-an-email"
    ]
}

run = client.actor("spellzcode/bulk-email-list-cleaner").call(run_input=run_input)
for e in client.dataset(run["defaultDatasetId"]).iterate_items():
    print(e.get('email'), e.get('verdict'), e.get('reason'), e.get('didYouMean'))
```

## Input

```json
{
  "emails": [
    "hello@apify.com",
    "someone@gmial.com",
    "test@mailinator.com",
    "not-an-email"
  ]
}
```

All fields are described on the actor's **Input** tab.

## Output (one row)

```json
{
  "input": "someone@gmial.com",
  "email": "someone@gmial.com",
  "domain": "gmial.com",
  "verdict": "invalid",
  "reason": "domain-typo",
  "didYouMean": "someone@gmail.com",
  "isRole": false,
  "isFreeProvider": false,
  "isDisposable": true,
  "mailServerFound": false
}
```

## Price

$0.50 per 1,000 emails checked. Apify's paid plans get 10% to 30% off. Each run also has Apify's standard $0.00005 start charge.

## Limits

- Checks syntax, the domain's mail server (MX) and known disposable and typo domains. It does not open an SMTP session with the mailbox, which many servers refuse or answer falsely.

## More tools

[All SpellzCode Apify actors](https://github.com/Nutshell2000/spellzcode-apify-actors): LinkedIn, TikTok and Threads profiles, company registers, contact details, email cleaning, PDFs, jobs, reviews and SEO.

## License

The example code in this repo is MIT licensed.
