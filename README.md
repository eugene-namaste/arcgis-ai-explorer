# MSO AI Explorer v0.2
Static proof of concept using ArcGIS Maps SDK 5.2 and native AI components (beta). No backend or build step.

## Deploy
1. Extract ZIP. Upload all files and the configs directory to the root of `arcgis-ai-explorer` repository on branch main.
2. GitHub Settings > Pages > Deploy from a branch > main > /(root) > Save.
3. Visit https://eugene-namaste.github.io/arcgis-ai-explorer/ (use this exact URL, including trailing slash).
4. Confirm map loads anonymously. Click Sign in and use an eligible organizational account. Check AI prompts.

OAuth redirect must match the deployed URL. Client ID is public; never include client secrets or tokens. Organization AI privileges and access to embeddings still apply. Public map sharing does not grant AI access. Test external customer accounts separately.

## Smoke tests
Ask for total offense records, common offense types, district breakdown, then a burglary filter. Compare with hosted feature layer query results. Reset viewer reloads the map and clears conversation state. The native data agent returns text and may filter the map; charts are not promised. AI outputs may be wrong. Use approved sanitized data only.

## Troubleshooting
If sign-in fails, check redirect registration and browser console. If map is blank, verify public sharing of both map and layers. If assistant fails, check organizational AI access, embeddings and feature-layer metadata. This implementation has not been tested against a live authenticated session.

Change the JSON profiles for reuse. Register matching OAuth redirects for each deployment.

References: https://developers.arcgis.com/javascript/latest/sample-code/ai-assistant/ and https://developers.arcgis.com/javascript/latest/references/ai-components/

## v0.2 — Multiple profiles
Upload all files including the configs directory. The default URL remains MSO. Use `?app=mso` or `?app=neris-mi` to select a profile. Edit configs/neris-mi.json and supply the Michigan web map ID before opening it. Prepare layer descriptions and embeddings first. Both profiles initially use the existing HAPS OAuth registration; verify the redirect flow with each profile, including sign-in from a fresh browser. If the SDK uses the full query URL as redirect URI, register the exact profile URLs as additional redirect URIs. The profile restoration code is not live-tested. Only approved data should be exposed to cloud AI. No changes to the Michigan ETL are required. Add future profile names to the allowlist in config.js and create corresponding JSON files. Validate Michigan prompts against actual published fields and incident counts; suggested prompts are examples, not verified results.

## V4.7a — NASFM Michigan Operational Pilot

Deploy to the existing repository root, preserving all profiles. Open:
https://eugene-namaste.github.io/arcgis-ai-explorer/?app=nasfm-mi-v4

The new profile uses the HAPS development snapshot, ten-layer AI-enabled web map and existing HAPS OAuth client. The featureServiceItemId is informational; the web map controls the actual layers. No service edits or ETL changes are made. Keep the data restricted to authorized accounts; do not make it public for testing. Sign in with an eligible HAPS account. If OAuth redirect fails, verify the registered root and exact profile URL in the OAuth application settings.

The existing MSO default and earlier Michigan profile remain unchanged. No additional semantic metadata is applied in this baseline. Suggested questions are unvalidated; compare incident totals using the flattened layer, not the sum of all layers. Test sign-in, map loading, assistant initialization and each prompt in the browser. Live authenticated testing was not performed during packaging.

## V4.7b experimental spatial tools
Full replacement. NASFM profile only; existing other profiles unchanged. Updated NASFM OAuth client ID to sdOv1MzzdnW2LFsa as supplied in conversation. Verify registered GitHub redirect and permissions. Use `?app=nasfm-mi-v4` and hard refresh. Leave source layers OFF in web map for uncluttered results. The custom SkillAgent is added alongside native agents; automatic routing is beta. If routing chooses the wrong agent, explicitly select/request Spatial Analysis. Clear results removes independent graphics; native assistant effects are separate.

Test the three new suggested questions in order. Expect threshold count and mapped count, then resolved city/coordinates/radius/count and recent records, then district/subcategory counts plus missing/outside/ambiguous totals. District source and NAME field are provisional until live validation; boundary vintage must be verified. Date is dispatch call creation, not last modified. A city result must be a high-confidence locality match. Uses geodesic buffer in miles and accepted geometry only for proximity/assignment. Overlapping district matches are excluded and reported. Only whitelisted fields are retrieved. Queries are read-only; 10,000-record demo cap, not national-scale architecture. Graphics are independent of visibility; popups use selected fields. Native agent answers not intercepted; custom graphics are produced only by custom tools. SDK and authenticated service execution require a live browser; static syntax checks are not integration tests. Geocoding may require privileges/credits. No service updates or new server infrastructure.
