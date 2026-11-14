# Run: pip install apify-client && APIFY_TOKEN=... python example.py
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
