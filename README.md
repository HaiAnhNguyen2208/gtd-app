# Cadence: the live app

This is what runs at the Pages address: the built, static front-end of Cadence. No server, and no data.

- **Don't edit files here by hand.** The Release workflow puts a tested build of the private source here, and
  Go back brings an earlier version back. Both are under Actions.
- **No personal data lives here.** Data stays in each device's `localStorage`
  (and optionally your own OneDrive); none of it is in this repo.

## Install on a phone
Open the Pages URL in Chrome → menu → **Add to Home screen**. Works fully offline
afterwards; data lives on the phone.
