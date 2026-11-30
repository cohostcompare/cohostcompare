# Cost and revenue forecast

First written 2 Oct 2026. Reviewed 1 Dec 2026 with two months of real data (below). Rerun with `python3 docs/forecast/model.py`. Next review: 1 Mar 2027 (founding trials end Jan–Feb; A$99 launch fee ends 30 Apr).

## What actually happened, 6 Oct – 30 Nov 2026
- Revenue: A$0. No Pro subscriptions, no success fees. 6 managers claimed (all on the founding Pro trial, ending 9 Jan – mid Feb 2027). 0 paying.
- Quote requests from real owners: 5 (1 in Oct, 4 in Nov). Sources: 2 Google Ads, 2 Google organic, 1 from an email link. They went to 11 managers; 1 quote back (from a claimed manager), 0 accepted. The 8 threads sent to unclaimed managers got no reply.
- Traffic: 477 ad visits over two months (about 240 a month) → 141 searches → 2 requests. Ad visit → request = 0.42% (0.85% in Nov after the mobile fixes and "top 3" button). The forecast assumed 3%. Google organic: 31 visits in Oct, 50 in Nov, 2 requests (2.5%). "Direct" is about 650 a month but mostly our own visits, link checkers and bots.
- Managers: 209 published, 6 claimed (2.9%). Outreach emailed 180; 5 claims came from it (3.3%; forecast 12%), 1 reply, 5 bounces, 4 unsubscribes. The fee-confirmation emails got 3 confirmations in 10 days (better than any other manager email).
- Searches: 163 in Oct, 96 in Nov, across 59–63 postcodes, many outside coverage; ads were narrowed to NSW and VIC on 8 Oct.
- Costs: Google Ads about A$25/day (Ben to confirm spend, clicks and CPC); tools about A$210/month. Setup to date about A$900 plus the November national data would be about A$1,350.

## Assumptions now in the model (changed from October)
- Ads: CPC A$3.2, 0.6% of ad visits request quotes (was 3%). Organic: 2% convert (was 1.5%), but far fewer visits: cap 800/month in current regions (was 1,800), 1,500 nationally (was 2,200), growing over about a year.
- Claims: 3.3% of emailed managers (was 12%); 0% of unclaimed managers who receive a request (was 15%; 0 of 7); 0.4%/month drift from follow-up and fee emails.
- Quotes only come from claimed managers, and owners pick managers without knowing who is claimed, so accepts scale with the claimed share. 2.2 managers per request, half of claimed managers quote, half of quotes accepted.
- Fees (changed 8 Nov): first accepted client free per manager, then A$99 to 30 Apr 2027 and A$400 after. Pro 12% of founding trials, 5% of later claims, 4% monthly churn; one Enterprise from month 18.

## Results, 24 months from Oct 2026 (net A$/month, cumulative in brackets)
| Month | A: current regions, ads on | B: all Australia now, ads | C: all Australia Apr 2027, ads | D: national pages Jan 2027, SEO only, core ads on | E: current regions, ads off | F: national pages Jan 2027, all ads off |
|---|---|---|---|---|---|---|
| 6 (Mar 27) | −880 (−5.6k) | −1,690 (−10.4k) | −880 (−5.6k) | −1,000 (−7.3k) | −130 (−1.1k) | −250 (−2.8k) |
| 12 (Sep 27) | −590 (−9.9k) | −860 (−17.8k) | −1,280 (−16.1k) | −290 (−10.9k) | +110 (−1.1k) | +400 (−2.0k) |
| 18 (Mar 28) | +160 (−11.8k) | +580 (−18.9k) | +60 (−20.2k) | +1,110 (−8.8k) | +820 (+1.1k) | +1,770 (+4.1k) |
| 24 (Sep 28) | +520 (−9.6k) | +1,590 (−11.8k) | +1,130 (−16.1k) | +2,120 (+1.4k) | +1,160 (+7.2k) | +2,760 (+18.2k) |

Requests a month at 24 months: A 15, D 40, F 39. Claimed managers: A 23, D and F 51.

Sensitivity on D: Pro conversion 0 → −0.6k at 24 months (still ahead of A). Ad conversion back to 1.5% → +3.6k. Organic double → +31k. The whole forecast turns on organic traffic and the claimed share, not on ads.

## What the data says
1. Ads at A$25/day buy about 1 request a month for A$760. Even if conversion doubles again, that is A$190 a request, and most requests go to managers who never answer. Ads are the biggest cost and the smallest lever.
2. The binding constraint is claimed managers. 6 of 209 means an owner's request usually reaches nobody who can reply. Every accept, every fee and every Pro subscription needs a claimed manager first.
3. Organic is small but converts (2.5%) and is the only channel that grows without spend. The suburb, ranking and fee pages shipped in late November are not in these numbers yet.
4. The January decision rule (40+ claimed managers and 15+ requests a month) will not be met: on current trend, January looks like 8–10 claimed and 5–8 requests a month. Waiting for the rule would mean waiting past mid-2028.

## Recommendation (1 Dec 2026)
D is no longer the right play as written. F is: publish national pages in January for search traffic only, and turn ads off (or down to A$5/day on the suburb landing pages as a test), because the national data (about A$1,350) costs less than two months of ads and feeds the only channel that is working. The decision rule changes from "40 claimed and 15 requests" to: go national in January regardless; add ads to a region only when its pages produce 5+ organic requests a month.

Put the effort into the claimed share instead of traffic:
- Treat every request to an unclaimed manager as the claim moment: a 48-hour follow-up email and, where a phone number is published, one SMS ("An owner in X has asked you for a quote on CoHostCompare"). Measure claims per request; the model assumes 0 today.
- Keep the fee-confirmation emails going (3 replies in 10 days is the best response rate we have had) and ask for the claim in the same email once the fee is confirmed.
- Extend the founding Pro offer (free 3 months, no card) to new regions as they launch, and to 30 Apr 2027 in current regions.
- Revisit Pro pricing in March when the first trials have ended: if 0 of 6 convert, Pro is the wrong product and the A$99/A$400 success fee is the business.

## Setup and running costs (unchanged)
- Setup to date about A$900 ex GST (AirROI launch data US$455; the rest tooling and testing). National data about US$750–900 (A$1,150–1,400), plus about A$120/month more data refresh.
- Running: tools about A$210/month (Supabase, Vercel, Resend, AirROI estimates, ClickSend, Anthropic, domain); Google Ads A$760/month while on; Stripe about 1.75% + 30c a payment.
