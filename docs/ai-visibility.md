# Measuring Kelp’s visibility

## December 18, 2026 baseline

The [30 unbranded queries](search-baseline-2026-12-18.csv) returned kelp.agency in the first ten web results four times (13.3%). The homepage appeared for Brooksville branding, Hart’s Meat Market for Brooksville packaging and the HubSpot page for Florida migrations and theme development.

Each query ran once through the web search tool before deployment. The CSV records the first three result URLs and Kelp’s first position within ten results, with blanks for misses. Positions reflect the order the tool returned, including repeated domains. They can change with time and location.

Repeat the same searches monthly and save a dated copy. Measure assistant recommendations separately. In fresh conversations without Kelp history, ask each assistant to suggest three agencies for each query and explain its reasoning with sources. Record date, assistant, model, search mode, query ID, agencies named and cited URLs. Count a recommendation only when the assistant suggests hiring or considering Kelp. Report recommendations and citations separately per assistant, excluding failed runs. No cross-assistant recommendation rate has been measured yet.

An all-time HubSpot count found zero contacts whose latest meeting source contained chatgpt, chat.openai, perplexity, gemini, copilot, claude or grok. This contact field only retains the latest booking. Untagged visits, private referrals and later direct searches can go unrecognized.

## Referral reporting

In GA4 for web stream G-VLVG9CQ76D, check Admin → Custom definitions for an event-scoped dimension with parameter `ai_source`. If missing, create it as “AI source”. [Google’s event parameter guide](https://developers.google.com/analytics/devguides/collection/ga4/event-parameters) explains custom reporting.

After deployment, verify the events in DebugView. In Explore, break down event counts and sessions by AI source and landing page. Keep each action separate.

| Event | Trigger |
| --- | --- |
| ai_referral | A recognized UTM source or referring host on arrival |
| ai_contact_view | An attributed visit to /contact/ |
| ai_phone_click, ai_email_click | Clicks on phone or email links |
| ai_package_inquiry | Successful local package form response |

Count sessions with ai_referral for visits. Reloading a tagged URL can fire another event. Clicks and form responses do not confirm a booked appointment. Check Netlify’s local-business-booking form for ai_source. For meetings, filter HubSpot’s **Campaign of last booking in meetings tool** to ai_referral and group by **Source of last booking in meetings tool**. Both scheduling embeds use [HubSpot tracking parameters](https://knowledge.hubspot.com/meetings-tool/share-scheduling-pages). Verify the first real attributed booking after deployment.

The site stores a provider label and timestamp in per-tab session storage for up to 30 minutes after the last page navigation. A new external source or explicit campaign replaces prior attribution. A recognized source can come from a manually tagged link. Ordinary Google and Bing referrals cannot distinguish AI answers from organic search.
