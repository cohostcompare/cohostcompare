"""
CoHostCompare forecast model. v2, 1 Dec 2026: assumptions replaced with the first two months of real data
(Oct 6 to Nov 30, 2026) and the fee model changed on 8 Nov (first accepted client free, then A$99 + GST to
30 Apr 2027, A$400 after). Run: python3 docs/forecast/model.py
Month 1 = October 2026.
"""
import math
FX = 1.52                     # A$ per US$
ADS_DAY = 25; ADS_MO = ADS_DAY * 30.4
CPC = 3.2                     # A$; Ben to confirm from Google Ads (240 ad visits a month at A$25/day fits ~A$3.2)
AD_CONV = 0.006               # actual 2 requests / 477 ad visits = 0.42% (Nov alone 0.85%, after the mobile fixes). Was 3%.
ORG_CONV = 0.02               # actual 2 / 81 Google visits = 2.5% (tiny sample). Was 1.5%.
ORG_CAP_CORE = 800            # actual Google visits: 31 (Oct), 50 (Nov). Was 1,800. Suburb/ranking pages shipped late Nov.
ORG_CAP_NAT = 1500            # was 2,200
PICKS = 2.2                   # actual managers per request (11 threads / 5 requests)
QUOTE_RATE = 0.5              # claimed managers who quote a request (1 of 3 so far; unclaimed never quote: 0 of 8)
ACCEPT_GIVEN_QUOTE = 0.5      # was 35% of requests; now: accepts need a quote, and quotes need a claimed manager
CLAIM_EMAIL = 0.033           # actual 6 claims / 180 emailed over 2 months. Was 12%.
CLAIM_REQ = 0.0               # unclaimed managers who claim after a real request: 0 of 7 so far (was 15%); drift covers it
CLAIM_DRIFT = 0.004           # a month, from follow-up emails and demand notes (fee-confirm emails got 3 of ~15 replies)
PRO = 99; ENT = 400
PRO_FOUNDING = 0.12; PRO_LATER = 0.05; PRO_CHURN = 0.04
FEE_LAUNCH = 99; FEE_STD = 400; LAUNCH_END_MONTH = 7   # A$99 until 30 Apr 2027 (month 7), then A$400
TOOLS = 210                   # A$/month: Supabase, Vercel, Resend, AirROI estimates, ClickSend, Anthropic, domain

def ramp(t): return [0, 0.5, 0.8][t] if t < 3 else 1.0
def org(t, cap): return cap * (1 - math.exp(-t / 12)) if t > 0 else 0

def run(nat_start=None, nat_mgrs=260, months=24, ads_core=ADS_MO, ads_nat=ADS_MO, pro_founding=PRO_FOUNDING, ad_conv=AD_CONV, org_mult=1.0):
    regions = {'core': dict(start=1, mgrs=209, contact=0.86, cap=ORG_CAP_CORE * org_mult, ads=ads_core)}
    if nat_start: regions['nat'] = dict(start=nat_start, mgrs=nat_mgrs, contact=0.85, cap=ORG_CAP_NAT * org_mult, ads=ads_nat)
    st = {k: dict(claimed=0.0, accepts=0.0) for k in regions}
    # Real position at the end of month 2 (30 Nov 2026) replaces the model for months 1–2.
    actual = {1: dict(req=1, claimed=4, accepts=0), 2: dict(req=4, claimed=6, accepts=0)}
    pro = 0.0; trials = []
    rows = []; cum = 0; cumrev = 0; cumcost = 0
    for m in range(1, months + 1):
        req = 0; newclaims = 0; cost = TOOLS; adspend = 0; accepts = 0; paid = 0
        for k, r in regions.items():
            t = m - r['start'] + 1
            if t < 1: continue
            if k == 'nat':
                cost += 120
                if t == 1: cost += 1350
            s = st[k]
            if k == 'core' and m in actual:
                q = actual[m]['req']; c = actual[m]['claimed'] - s['claimed']; adspend += r['ads']
            else:
                ads_req = (r['ads'] / CPC) * ad_conv * ramp(min(t, 3) if t < 3 else 3)
                q = ads_req + org(t, r['cap']) * ORG_CONV
                adspend += r['ads']
                unclaimed = r['mgrs'] - s['claimed']
                c = 0
                if t == 1: c += r['mgrs'] * r['contact'] * CLAIM_EMAIL * 0.6
                if t == 2: c += r['mgrs'] * r['contact'] * CLAIM_EMAIL * 0.4
                c += q * PICKS * (unclaimed / r['mgrs']) * CLAIM_REQ
                c += unclaimed * CLAIM_DRIFT
                c = min(c, unclaimed)
            s['claimed'] += c; newclaims += c; req += q
            # Quotes only come from claimed managers; an owner's picks are blind to claimed status.
            claimed_share = s['claimed'] / r['mgrs']
            quotes_per_req = min(PICKS, PICKS * claimed_share * QUOTE_RATE * 3)   # claimed managers answer most of what reaches them
            acc = q * min(0.6, quotes_per_req * ACCEPT_GIVEN_QUOTE)
            if k == 'core' and m in actual: acc = actual[m]['accepts']
            # First accepted client per manager is free; accepts concentrate on active managers.
            lam = s['accepts'] / max(s['claimed'], 1)
            paid_share = 1 - math.exp(-2 * lam)
            paid += acc * paid_share
            s['accepts'] += acc; accepts += acc
        claimed = sum(s['claimed'] for s in st.values())
        if m <= 4: trials.append((m + 3, newclaims * pro_founding))
        else: trials.append((m + 2, newclaims * PRO_LATER))
        pro = pro * (1 - PRO_CHURN) + sum(n for e, n in trials if e == m)
        ent = (1 if m >= 18 else 0)
        fee = FEE_LAUNCH if m <= LAUNCH_END_MONTH else FEE_STD
        rev = pro * PRO + ent * ENT + paid * fee
        fees = rev * 0.0175 + (pro + ent + paid) * 0.30
        total_cost = cost + adspend + fees
        cum += rev - total_cost; cumrev += rev; cumcost += total_cost
        rows.append(dict(m=m, req=req, claimed=claimed, pro=pro, accepts=accepts, paid=paid, rev=rev, cost=total_cost, net=rev - total_cost, cum=cum, cumrev=cumrev, cumcost=cumcost))
    return rows

def show(name, rows):
    print(f"\n== {name}")
    print("m | req/mo | claimed | pro | accepts | paid | rev/mo | cost/mo | net/mo | cum net")
    for r in rows:
        if r['m'] in (3, 6, 9, 12, 18, 24):
            print(f"{r['m']} | {r['req']:.1f} | {r['claimed']:.0f} | {r['pro']:.1f} | {r['accepts']:.1f} | {r['paid']:.1f} | {r['rev']:.0f} | {r['cost']:.0f} | {r['net']:.0f} | {r['cum']:.0f}")

if __name__ == '__main__':
    A = run(); show('A: current regions only, ads A$25/day', A)
    B = run(nat_start=3); show('B: all Australia now (Dec 2026), ads in both', B)
    C = run(nat_start=7); show('C: all Australia Apr 2027, ads in both', C)
    D = run(nat_start=4, ads_nat=0); show('D: national pages Jan 2027, SEO only, core ads continue', D)
    E = run(ads_core=0); show('E: current regions, ads off, SEO + outreach only', E)
    F = run(nat_start=4, ads_nat=0, ads_core=0); show('F: national pages Jan 2027, all ads off', F)
    print('\n-- Sensitivity on D')
    show('D, Pro conversion 0', run(nat_start=4, ads_nat=0, pro_founding=0))
    show('D, ad conversion 1.5%', run(nat_start=4, ads_nat=0, ad_conv=0.015))
    show('D, organic double', run(nat_start=4, ads_nat=0, org_mult=2))
