# MSO AI Explorer v0.1
Static proof of concept using ArcGIS Maps SDK 5.2 and native AI components (beta). No backend or build step.

## Deploy
1. Extract ZIP. Upload all five files to the root of `arcgis-ai-explorer` repository on branch main.
2. GitHub Settings > Pages > Deploy from a branch > main > /(root) > Save.
3. Visit https://eugene-namaste.github.io/arcgis-ai-explorer/ (use this exact URL, including trailing slash).
4. Confirm map loads anonymously. Click Sign in and use an eligible organizational account. Check AI prompts.

OAuth redirect must match the deployed URL. Client ID is public; never include client secrets or tokens. Organization AI privileges and access to embeddings still apply. Public map sharing does not grant AI access. Test external customer accounts separately.

## Smoke tests
Ask for total offense records, common offense types, district breakdown, then a burglary filter. Compare with hosted feature layer query results. Reset viewer reloads the map and clears conversation state. The native data agent returns text and may filter the map; charts are not promised. AI outputs may be wrong. Use approved sanitized data only.

## Troubleshooting
If sign-in fails, check redirect registration and browser console. If map is blank, verify public sharing of both map and layers. If assistant fails, check organizational AI access, embeddings and feature-layer metadata. This implementation has not been tested against a live authenticated session.

Change config.js for reuse. Register matching OAuth redirects for each deployment.

References: https://developers.arcgis.com/javascript/latest/sample-code/ai-assistant/ and https://developers.arcgis.com/javascript/latest/references/ai-components/
