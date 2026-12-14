# Integrating With HubSpot I: Foundations Practicum

This repository is for the Integrating With HubSpot I: Foundations course. This practicum is one of two requirements for receiving your Integrating With HubSpot I: Foundations certification. You must also take the exam and receive a passing grade (at least 75%).

To read the full directions, please go to the [practicum instructions](https://app.hubspot.com/academy/l/tracks/1092124/1093824/5493?language=en).

**HubSpot developer test account custom objects URL (Trails):** https://app-na2.hubspot.com/contacts/248377989/objects/2-273571836/views/all/list

---

## Project Overview

A small Node app (Express, Axios, Pug) that reads and creates records for a **Trails** custom object in a HubSpot developer test account. Each trail is associated with contacts using a "Completed by" label.

**Trails properties**

| Property (internal name) | Type | Notes |
| --- | --- | --- |
| `name` | String | Trail name |
| `distance` | Number | Distance in miles |
| `difficulty` | Dropdown | `easy`, `medium`, or `hard` |

**App routes**

| Method | Route | Purpose |
| --- | --- | --- |
| `GET` | `/` | Homepage. Fetches all trails and renders them in a table (`views/homepage.pug`). |
| `GET` | `/update-cobj` | Renders the form for creating a trail (`views/updates.pug`). |
| `POST` | `/update-cobj` | Creates a trail from the form data, then redirects to `/`. |

---

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a private app in your **developer test account** with these scopes: `crm.schemas.custom`, `crm.objects.custom`, and `crm.objects.contacts` (read and write).

3. Create a `.env` file in the project root and add your private app access token:

   ```text
   PRIVATE_APP_ACCESS=your-token-here
   ```

   `.env` is listed in `.gitignore`. **Never commit your token.**

4. Start the app and open [http://localhost:3000](http://localhost:3000):

   ```bash
   node index.js
   ```

---

## API Examples (curl)

These are the HubSpot API calls the app makes, plus a few extras. They read the token from an environment variable, so it never appears in a command or file.

Load the token into your shell session from the project folder:

```bash
set -a; source .env; set +a
```

The custom object type ID is `2-273571836`. Use only your developer test account.

### List all trails

```bash
curl -s "https://api.hubapi.com/crm/v3/objects/2-273571836?properties=name,distance,difficulty" \
  -H "Authorization: Bearer $PRIVATE_APP_ACCESS" \
  -H "Content-Type: application/json"
```

### Create a trail

```bash
curl -s -X POST "https://api.hubapi.com/crm/v3/objects/2-273571836" \
  -H "Authorization: Bearer $PRIVATE_APP_ACCESS" \
  -H "Content-Type: application/json" \
  -d '{
    "properties": {
      "name": "Mist Trail",
      "distance": "5.4",
      "difficulty": "easy"
    }
  }'
```

### Get one trail by ID

```bash
curl -s "https://api.hubapi.com/crm/v3/objects/2-273571836/TRAIL_ID?properties=name,distance,difficulty" \
  -H "Authorization: Bearer $PRIVATE_APP_ACCESS"
```

### Update a trail

```bash
curl -s -X PATCH "https://api.hubapi.com/crm/v3/objects/2-273571836/TRAIL_ID" \
  -H "Authorization: Bearer $PRIVATE_APP_ACCESS" \
  -H "Content-Type: application/json" \
  -d '{"properties": {"difficulty": "hard"}}'
```

### Delete (archive) a trail

```bash
curl -s -X DELETE "https://api.hubapi.com/crm/v3/objects/2-273571836/TRAIL_ID" \
  -H "Authorization: Bearer $PRIVATE_APP_ACCESS"
```

### Test the local app

With `node index.js` running:

```bash
# Homepage HTML
curl -s http://localhost:3000/

# Submit the form (expects a 302 redirect to /)
curl -i -X POST http://localhost:3000/update-cobj \
  -d "name=Mist Trail" -d "distance=5.4" -d "difficulty=easy"
```

### Common errors

| Status | Likely cause |
| --- | --- |
| `401` | Token is missing, expired, or wrong. |
| `403` | The private app is missing a required scope. |
| `400` | Invalid property value, such as a `difficulty` option that doesn't exist. |
| `429` | Rate limit reached. Wait and retry. |

---

## Tips

- Commit to your repository often. Even if you make small tweaks to your code, it's best to be committing to your repository frequently.
- The subject of the custom object is up to you. Feel free to get creative!
- Please create a test account, but DO NOT include your private app access token in your repo.
- Ensure you re-merge any working branches into the main branch.
- DO NOT ADD YOUR PRIVATE APP TOKEN TO YOUR REPOSITORY.

## Pre-requisites

- Using [Node](https://nodejs.org/en/download) and node packages
- Using [Express](https://expressjs.com/en/starter/installing.html)
- Using [Axios](https://axios-http.com/docs/intro)
- Using [Pug templating system](https://pugjs.org/api/getting-started.html)
- Using the command line
- Using [Git and GitHub](https://product.hubspot.com/blog/git-and-github-tutorial-for-beginners)

## Requirements

- All work must be your own. During the grading process we will check the revision history. Submissions that do not meet this requirement will not be considered.
- You must have at least two new routes in your index.js file and one new pug template for the homepage.
- You must create a developer test account and link to it in your README.md file. Submissions that do not meet this requirement will not be considered.
