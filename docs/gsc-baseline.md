# Google Search Console Performance Baseline

**Property:** `https://bentoclayclaytech.com`  
**Baseline Report:** Google Search Console -> *Performance on Search* (Web search only)  
**Baseline Window:** 15 October 2026 to 7 November 2026 (24 days; initial indexing observed 16 October 2026, ~3 weeks post-launch)  
**Recorded:** 9 November 2026  

---

## 1. Overall Baseline Summary (Do Not Alter Baseline Numbers)

| Metric | Baseline Value (15 Oct – 7 Nov 2026) |
|---|---|
| Total Clicks | `2` |
| Total Impressions | `244` |
| Average CTR | `0.8%` |
| Daily Average Position Range | `33` to `83` |
| Best Query | `bentoclay` (`31` impressions, `2` clicks, `6.5%` CTR, avg position `7.2`) |
| Money Page (`/products/api-13a-section-12-attapulgite-powder`) | `2` impressions, `0` clicks, avg position `73` |

---

## 2. Baseline Breakdowns

### Country Breakdown (Top Countries by Impressions)
| Country | Impressions | Clicks | Average Position |
|---|---|---|---|
| United States | `121` | `0` | `68` |
| United Kingdom | `68` | `0` | `72` |
| India | `24` | `2` | `9.8` |

### Device Breakdown
| Device | Impressions | Clicks | Average Position |
|---|---|---|---|
| Desktop | `199` | `0` | `67` |
| Mobile | `44` | `2` | `30` |

### Search Appearance (Rich Results)
| Search Appearance | Impressions | Action Taken |
|---|---|---|
| Review snippet | `157` | Audited & confirmed removed from codebase (`T6` replaced `93606ea` / `5063f80` legacy review schema; clean `Product` JSON-LD verified across all builds) |
| Product snippets | `39` | Clean `Product` JSON-LD retained (`name`, `description`, `image`, `brand`, `manufacturer`, `additionalProperty`; omitted `offers`, `aggregateRating`, `review`) |

---

## 3. Baseline Query Inventory Observed in GSC

### Generic Commercial Queries (`0` clicks, positions `55`–`93` at baseline)
- `attapulgite` (`37` impressions)
- `attapulgite market` (`35` impressions — dropped as commercial target per `P7` / `G7`)
- `attapulgite clay` (`26` impressions)
- `attapulgite powder` (`24` impressions)
- `attapulgite clay suppliers` (`6` impressions)
- `attapulgite clay price` (`4` impressions)
- `attapulgite suppliers` (`4` impressions)

### Informational & Application Long-Tail Queries Observed
- **Drilling & API 13A:** `attapulgite vs bentonite`, `attapulgite clay drilling mud`, `attapulgite salt-contaminated drilling`, `api 13a specification for drilling materials`, `api specification 13a`
- **Coatings, Sealants & Fertilizers:** `attapulgite based adhesives`, `attapulgite waterproofing`, `attapulgite binding agent for fertilizer`
- **Mineral Knowledge & Properties:** `what is attapulgite clay`, `attapulgite uses`, `attapulgite properties`, `attapulgite chemical composition`, `attapulgite chemical formula`, `attapulgite structure`, `attapulgite processing`

---

## 4. Duplicate Host / Slash Signals Observed at Baseline
- **`www` vs non-`www`:** Both `https://bentoclayclaytech.com/...` and `https://www.bentoclayclaytech.com/...` appeared in GSC Pages report (`/products/attapulgite-natural-granules-1-5mm` `68` impressions and `/products/salt-gel-attapulgite-powder` `64` impressions appeared only under `www`). Addressed by `P1` single-hop `www` -> non-`www` `301` consolidation.
- **Trailing slash vs non-slash:** `/products/` had `95` impressions vs `/products` (`18` non-www + `7` www). Addressed by `T1` / `P2` single-hop trailing-slash strip `301` and canonical enforcement.

---

## 5. Post-Deployment Comparison Log (To Complete at Day 30 / 60 / 90)

> Measure identical 28-day windows inside Google Search Console *Performance -> Search results* after deploying the `T1`–`T12` and `P1`–`P10` updates.

| Checkpoint | Review Window | Total Clicks | Total Impressions | Avg Pos (`/products/api-13a-section-12-attapulgite-powder`) | `www` Indexed URLs (Target: `0`) | Review Snippet Impr. (Target: `0`) | Qualified RFQs Submitted | Notes |
|---|---|---|---|---|---|---|---|---|
| **Baseline** | 15 Oct – 7 Nov 2026 | 2 | 244 | 73 (`2` impr) | Present (split host) | 157 | 0 (no form pre-T3) | Pre-T1/P1 deploy baseline |
| **Day 30** | *TBD (+30d post-deploy)* | | | | | | | Check single-host consolidation, Rich Results drop of Review snippets, indexing of all 23 canonical URLs |
| **Day 60** | *TBD (+60d post-deploy)* | | | | | | | Compare US/UK/India query movement for `api 13a` and `attapulgite clay powder` |
| **Day 90** | *TBD (+90d post-deploy)* | | | | | | | Quarterly SEO/RFQ ROI review |
