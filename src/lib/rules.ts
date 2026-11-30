// Plain-English summary of short-term rental rules by state. General information, not legal advice.
// Every point is backed by an official government source (state, territory or council). No blogs or industry sites. Review and update regularly (last checked below).
export const RULES_CHECKED = '1 December 2026';
export const RULES_CHECKED_ISO = '2026-12-01'; // keep in step with RULES_CHECKED
/** Days since the rules were last checked against official sources. Over 45 = overdue for review. */
export const rulesAgeDays = () => Math.floor((Date.now() - new Date(`${RULES_CHECKED_ISO}T00:00:00+10:00`).getTime()) / 86400e3);
export const RULES_STALE_DAYS = 45;

export type StateRules = {
  code: string;
  name: string;
  summary: string;
  points: string[];
  watch?: string[];
  /** Plain questions and answers, restating the points above (same sources; keep in step when the points change). */
  faqs?: [string, string][];
  sources: { label: string; url: string }[];
};

export const RULES: StateRules[] = [
  {
    code: 'nsw', name: 'New South Wales',
    summary: 'Every short-term rental must be registered, meet a fire safety standard and follow a mandatory code of conduct. Unhosted stays are capped at 180 nights a year in Greater Sydney and some regional areas, and 60 nights in most of Byron Shire.',
    points: [
      'Register the property on the NSW Planning Portal short-term rental accommodation (STRA) register before you advertise it. Registration costs $65, with a $25 renewal each year. Show your STRA property ID on online listings.',
      'Unhosted stays (you don’t live there during the stay) are capped at 180 nights a year in Greater Sydney, in the Ballina area, and in parts of Clarence Valley and Muswellbrook. Hosted stays aren’t capped.',
      'Bookings of 21 or more consecutive nights don’t count toward the cap.',
      'In most of Byron Shire, unhosted stays are capped at 60 nights a year, from 23 September 2024 or your first renewal after that. Mapped precincts in and around Byron Bay town centre and Brunswick Heads allow unhosted stays all year.',
      'The property must meet the STRA fire safety standard, including interconnected smoke alarms and an evacuation plan.',
      'Hosts must follow the Fair Trading code of conduct: give guests contact and emergency details, tell direct neighbours how to reach you, hold insurance for third-party injury or death that covers the whole stay, and be contactable from 8 am to 5 pm every day and for emergencies after hours. Serious breaches can put a host or guest on the exclusion register.',
      'Strata schemes can pass a by-law banning short-term rentals in lots that aren’t the owner’s or occupier’s home. Hosted stays can’t be banned this way.',
    ],
    watch: [
      'The NSW Government is reviewing the STRA rules. No changes have been announced as law yet.',
      'In April 2026, City of Sydney council asked for advice on whether it could ban short-term rentals of homes that aren’t someone’s main residence. Options include a time-limited ban, bans in some inner-city suburbs, or a ban tied to rental vacancy rates. No proposal has been made public and nothing has changed yet.',
    ],
    faqs: [
      ['Do I need to register my Airbnb in NSW?', 'Yes. Every short-term rental in NSW must be registered on the NSW Planning Portal’s short-term rental accommodation register before you advertise it.'],
      ['How many nights can I rent out my property in Sydney?', 'Unhosted stays (you don’t live there during the stay) are capped at 180 nights a year in Greater Sydney. Hosted stays aren’t capped, and bookings of 21 or more consecutive nights don’t count toward the cap.'],
      ['What is the night cap in Byron Bay?', 'In most of Byron Shire, unhosted stays are capped at 60 nights a year. Mapped precincts in and around Byron Bay town centre and Brunswick Heads allow unhosted stays all year.'],
      ['Can my strata ban short-term rentals?', 'A strata scheme can pass a by-law banning short-term rentals in lots that aren’t the owner’s or occupier’s home. Hosted stays can’t be banned this way.'],
    ],
    sources: [
      { label: 'NSW Department of Planning, Housing and Infrastructure: short-term rental accommodation', url: 'https://www.planning.nsw.gov.au/the-planning-system/housing/short-term-rental-accommodation' },
      { label: 'NSW Department of Planning, Housing and Infrastructure: Byron Shire', url: 'https://www.planning.nsw.gov.au/the-planning-system/housing/short-term-rental-accommodation/byron-shire' },
      { label: 'NSW Government: host obligations for short-term rental accommodation', url: 'https://www.nsw.gov.au/housing-and-construction/short-term-rental-accommodation/host-obligations' },
      { label: 'NSW Planning Portal: short-term rental accommodation register', url: 'https://www.planningportal.nsw.gov.au/stra' },
      { label: 'City of Sydney: council decision on short-term rental accommodation (April 2026)', url: 'https://meetings.cityofsydney.nsw.gov.au/ieDecisionDetails.aspx?ID=6600' },
    ],
  },
  {
    code: 'vic', name: 'Victoria',
    summary: 'A 7.5% short stay levy applies to stays of less than 28 consecutive days. There is no statewide night cap, but some councils require yearly registration, and apartment and townhouse owners corporations can vote to ban short stays.',
    points: [
      'Since 1 January 2025, a 7.5% levy applies to short stays of less than 28 consecutive days.',
      'If you only take bookings through platforms such as Airbnb or Stayz, the platform registers for and pays the levy. If you take direct bookings, you must register with the State Revenue Office and lodge returns yourself.',
      'The levy doesn’t apply to a stay in the owner’s or renter’s principal place of residence, to hotels, motels, hostels and similar commercial premises, to parts of a home that can’t be lived in separately from the main home, or to houseboats the guest can move. If your property is excluded, give the booking platforms a declaration so they don’t charge the levy.',
      'If you’re unsure whether the levy applies, check the State Revenue Office’s guidance or ask it for a private ruling.',
      'Since 1 January 2025, an owners corporation can ban short stays (bookings of less than 28 days) by special resolution. That needs 75% of lot owners, or 75% of lot entitlements in a ballot. The ban can’t apply to a lot that is the owner’s or occupier’s principal place of residence.',
      'There is no statewide cap on nights.',
      'Some councils make you register a short stay with them. Mornington Peninsula requires registration each year and charges $400 (2026–27). Frankston charges $160 a year. Warrnambool registration lasts 12 months. Bass Coast also requires registration. Check your council’s local laws and planning rules.',
    ],
    watch: ['A Victorian state election was held on 28 November 2026. Before the election, the then Opposition said it would abolish the short stay levy. No law has changed, so the 7.5% levy still applies.'],
    sources: [
      { label: 'State Revenue Office Victoria: short stay levy', url: 'https://www.sro.vic.gov.au/owning-property/short-stay-levy' },
      { label: 'State Revenue Office Victoria: understanding the short stay levy', url: 'https://www.sro.vic.gov.au/owning-property/short-stay-levy/understanding-short-stay-levy' },
      { label: 'State Revenue Office Victoria: short stay levy registration', url: 'https://www.sro.vic.gov.au/news/short-stay-levy-registration-now-open' },
      { label: 'State Revenue Office Victoria: short stay levy applies from 1 January 2025', url: 'https://www.sro.vic.gov.au/news/short-stay-levy-applies-1-january-2025' },
      { label: 'State Revenue Office Victoria: notify that premises are not short stay accommodation', url: 'https://www.sro.vic.gov.au/owning-property/short-stay-levy/notify-premises-are-not-short-stay-accommodation' },
      { label: 'Alpine Resorts Victoria: short stay levy update', url: 'https://www.alpineresorts.vic.gov.au/news/short-stay-levy-update' },
      { label: 'Consumer Affairs Victoria: making rules to ban short stay accommodation', url: 'https://www.consumer.vic.gov.au/housing/owners-corporations/rules/making-rules-to-ban-short-stay-accommodation' },
      { label: 'Bass Coast Shire Council: short stay rental accommodation', url: 'https://www.basscoast.vic.gov.au/community-support-services/local-laws/short-stay-rental-accommodation-ssra' },
      { label: 'Mornington Peninsula Shire: short stay rental accommodation', url: 'https://www.mornpen.vic.gov.au/Online-Forms-and-Services/Short-Stay-Rental-Accommodation' },
      { label: 'Mornington Peninsula Shire: adopted budget 2026–27 (fees)', url: 'https://www.mornpen.vic.gov.au/files/assets/public2/v/1/about-us/strategies-amp-plans/annual-reports-etc/adopted-budget-2026-2027.pdf' },
      { label: 'Frankston City Council: short stay rental accommodation registration', url: 'https://www.frankston.vic.gov.au/Business-and-Growth/Starting-or-growing-your-business/Business-permits-and-regulations/Short-stay-rental-accommodation-registration' },
      { label: 'Warrnambool City Council: Short Stay Accommodation Local Law', url: 'https://www.warrnambool.vic.gov.au/sites/warrnambool.vic.gov.au/files/documents/council/about/governance/Short%20Stay%20Accommodation%20Local%20Law%20adopted%206%20Feb%202023.pdf' },
      { label: 'Premier of Victoria: state election held 28 November 2026', url: 'https://www.premier.vic.gov.au/better-deal-apartment-and-townhouse-owners' },
      { label: 'Parliament of Victoria: Hansard, 13 May 2026 (Opposition pledge on the levy)', url: 'https://www.parliament.vic.gov.au/parliamentary-activity/hansard/hansard-details/HANSARD-2145855009-35606' },
    ],
  },
  {
    code: 'qld', name: 'Queensland',
    summary: 'There is no statewide registration or night cap. Each council sets its own rules, and they vary a lot, so check yours before you list.',
    points: [
      'There are no statewide restrictions or register. A 2023 Queensland Government review found statewide limits wouldn’t suit every area. Councils set their own rules.',
      'Brisbane City Council is not going ahead with its proposed Short Stay Accommodation Local Law 2025 at this time. Existing local laws still apply.',
      'In Brisbane, homes and units let to paying guests are rated as transitory accommodation, which is charged at a higher rate than a standard home.',
      'Noosa requires a local law approval for short stay letting, renewed every year. For a house it costs $1,748 to apply and $800 a year to renew (2026–27 fees). You also need a contact person within 20 km who responds to complaints within 30 minutes, 24/7.',
      'In the Whitsundays, short-term accommodation needs council planning approval in all zones (small home-based stays excepted), plus a local law licence renewed every year.',
      'Since 30 March 2026, new short stays in the Whitsundays’ Low Density Residential zone are generally not supported, except in 10 mapped precincts with a history of holiday homes.',
      'Other councils, including the Gold Coast and Sunshine Coast, have their own planning rules and may rate short-stay homes differently. Check with your council.',
      'In apartments and townhouses, check your body corporate by-laws before listing.',
    ],
    watch: ['Whitsunday Regional Council has proposed changes to its short-term accommodation licence, including showing your licence number on booking sites and set complaint response times for managers. Consultation closed in April 2026 and council is reviewing submissions. No start date has been set.'],
    sources: [
      { label: 'Queensland Department of Planning: short-term rental accommodation review', url: 'https://www.planning.qld.gov.au/planning-issues-and-interests/short-term-rental-accommodation-review' },
      { label: 'Lord Mayor of Brisbane: proposed short stay permits not proceeding at this time (12 May 2026)', url: 'https://www.adrianschrinner.com.au/media-announcements/proposed-short-stay-permits-not-proceeding-at-this-time/' },
      { label: 'Brisbane City Council: proposed Short Stay Accommodation Local Law 2025 (consultation page, not yet updated)', url: 'https://www.brisbane.qld.gov.au/laws-and-permits/local-laws/community-consultation-and-new-local-laws/proposed-short-stay-accommodation-local-law-2025' },
      { label: 'Brisbane City Council: how rates are calculated', url: 'https://www.brisbane.qld.gov.au/about-council/rates-and-payments/how-rates-are-calculated' },
      { label: 'Noosa Council: short stay letting', url: 'https://www.noosa.qld.gov.au/Planning-and-Development/Short-stay-letting-and-home-hosted-accommodation-local-law/Short-stay-letting' },
      { label: 'Noosa Council: short stay applications, fees and renewals', url: 'https://www.noosa.qld.gov.au/Planning-and-Development/Short-stay-letting-and-home-hosted-accommodation-local-law/Applications-fees-and-renewals' },
      { label: 'Whitsunday Regional Council: short-term accommodation', url: 'https://www.whitsundayrc.qld.gov.au/Economic-Development-Business-and-Planning/Building-and-Development/Short-Term-Accommodation' },
      { label: 'Whitsunday Regional Council: notice of amendment to the planning scheme (short-term accommodation)', url: 'https://www.whitsundayrc.qld.gov.au/Our-Council/Publications-and-Media/Latest-News/Notice-of-Amendment-Whitsunday-Planning-Scheme-2017' },
      { label: 'Whitsunday Regional Council: planning scheme amendments', url: 'https://www.whitsundayrc.qld.gov.au/economic-development-business-and-planning/building-and-development/planning/amendments' },
      { label: 'Whitsunday Regional Council: short-term accommodation local law consultation', url: 'https://yoursay.whitsundayrc.qld.gov.au/stalocallaws' },
    ],
  },
  {
    code: 'wa', name: 'Western Australia',
    summary: 'Every short-term rental, hosted or unhosted, must be on the state register. Unhosted homes in Perth need council approval to be let for more than 90 nights a year.',
    points: [
      'Since 1 January 2025, all short-term rentals in WA, hosted and unhosted, must be registered on the state STRA register before you advertise or take bookings. Registration costs $250, then $100 to renew each year.',
      'Your registration number must be clearly shown on every advertisement. The fine for not showing it is $2,000, and the first fine was issued in August 2026.',
      'In the Perth metropolitan area, an unhosted home can be let for up to 90 nights in a 12-month period without planning approval. Beyond that, you need development approval from your council before operating.',
      'Hosted stays (you live there during the stay) don’t need planning approval anywhere in WA, but still need registering.',
      'Outside the Perth metropolitan councils, including in the Peel region, each council decides whether unhosted short stays need planning approval, so check with yours.',
    ],
    watch: ['WA is reviewing its strata laws. A proposal released in October 2026 would make each strata scheme decide its position on short-term rentals, and make it easier to recover costs or damage caused by short-stay guests. Consultation closed on 26 November 2026. Nothing has changed yet.'],
    sources: [
      { label: 'WA Government: short-term rental accommodation register', url: 'https://www.wa.gov.au/organisation/department-of-local-government-industry-regulation-and-safety/short-term-rental-accommodation-register' },
      { label: 'WA Government: STRA register frequently asked questions', url: 'https://www.wa.gov.au/organisation/department-of-local-government-industry-regulation-and-safety/short-term-rental-accommodation-register-frequently-asked-questions' },
      { label: 'WA Government: STRA registration and fees', url: 'https://www.wa.gov.au/organisation/department-of-local-government-industry-regulation-and-safety/registration-and-fees' },
      { label: 'WA Government: STRA advertising requirements', url: 'https://www.wa.gov.au/organisation/department-of-local-government-industry-regulation-and-safety/stra-advertising-requirements' },
      { label: 'Consumer Protection WA: managing short-term rental accommodation', url: 'https://www.consumerprotection.wa.gov.au/managing-short-term-rental-accommodation' },
      { label: 'WA Department of Planning: STRA planning reforms', url: 'https://www.planning.wa.gov.au/planning-reform/short-term-rental-accommodation-planning-reforms' },
      { label: 'WA Government: first infringement issued under WA’s short-stay laws (August 2026)', url: 'https://www.wa.gov.au/government/announcements/first-infringement-issued-under-was-short-stay-laws' },
      { label: 'WA Legislation: Short-Term Rental Accommodation Regulations 2024', url: 'https://www.legislation.wa.gov.au/legislation/statutes.nsf/RedirectURL?OpenAgent=&query=mrdoc_48952.htm' },
      { label: 'WA Government: new reforms to reduce conflict in strata communities (15 October 2026)', url: 'https://www.wa.gov.au/government/media-statements/Cook%20Labor%20Government/New-reforms-to-reduce-conflict-in-strata-communities-20261015' },
    ],
  },
  {
    code: 'tas', name: 'Tasmania',
    summary: 'Letting a home that isn’t your main residence as a short stay generally needs a planning permit. You must give booking platforms your permit or exemption details.',
    points: [
      'You don’t need a planning permit if you let your own home only while you’re on holiday or temporarily away, or if you live there and host guests in no more than four bedrooms.',
      'Otherwise, you generally need a planning permit before operating a short stay in residential and similar zones.',
      'Under the Short Stay Accommodation Act 2019, you must give booking platforms your permit number (or that you’re exempt or have existing use rights), the full address, the number of guest bedrooms and whether it’s your main residence.',
      'In Hobart, check your body corporate rules if the property is in a strata scheme. The council charges a different rate for homes with a planning permit for visitor accommodation.',
      'There is no Tasmanian short stay levy. A proposed 5% levy (the Short Stay Levy Bill 2026) was voted down in Parliament in September 2026.',
    ],
    watch: ['In August 2026, Hobart City Council sent a planning scheme change to the Tasmanian Planning Commission. It would stop new whole-home short stays in the General Residential, Inner Residential and Low Density Residential zones. Existing lawful short stays, hosting in your own home and secondary dwellings where you live on site wouldn’t be affected. The Commission began assessing it in October 2026. It isn’t in force yet, and no hearing date has been published.'],
    sources: [
      { label: 'Tasmanian State Planning Office: short stay accommodation fact sheet (September 2025)', url: 'https://www.stateplanning.tas.gov.au/__data/assets/pdf_file/0009/605718/Short-Stay-Accommodation-fact-sheet-September-2025.PDF' },
      { label: 'Consumer, Building and Occupational Services Tasmania: short and medium term visitor accommodation', url: 'https://cbos.tas.gov.au/topics/housing/short-and-medium-term-visitor-accommodation' },
      { label: 'Tasmanian Department of Treasury and Finance: Short Stay Levy Bill', url: 'https://www.treasury.tas.gov.au/economy/short-stay-levy-bill-2025-consultation' },
      { label: 'Premier of Tasmania: media release on the short stay levy vote (9 September 2026)', url: 'https://www.premier.tas.gov.au/latest-news/2026/september/labor-budget-hypocrisy-on-full-display' },
      { label: 'City of Hobart: report on the visitor accommodation planning scheme amendment (April 2026)', url: 'https://www.hobartcity.com.au/files/assets/public2/v/1/development-and-business/recent-development-activity/current-planning-scheme-amendments/era-advisory_report-on-visitor-accommodation-amendment_final-1-april-2026.pdf' },
      { label: 'City of Hobart: current planning scheme amendments', url: 'https://www.hobartcity.com.au/Development-and-Business/Recent-development-activity/Current-Planning-Scheme-amendments' },
      { label: 'City of Hobart: draft Visitor Accommodation Specific Area Plan (May 2026)', url: 'https://www.hobartcity.com.au/files/assets/public2/v/1/development-and-business/recent-development-activity/current-planning-scheme-amendments/draft-hobart-visitor-accommodation-sap-_25-may-2026.pdf' },
      { label: 'Tasmanian Planning Commission: communique, October 2026 (Hobart PSA-25-3 assessment)', url: 'https://www.planning.tas.gov.au/news/2026/commission-communique-october-2026' },
      { label: 'City of Hobart: visitor accommodation', url: 'https://www.hobartcity.com.au/Development/Planning/Visitor-accommodation' },
      { label: 'Tasmanian Legislation: Short Stay Accommodation Act 2019', url: 'https://www.legislation.tas.gov.au/view/whole/html/inforce/current/act-2019-012' },
    ],
  },
  {
    code: 'sa', name: 'South Australia',
    summary: 'There is currently no statewide short-term rental register or night cap. Check your council and any strata or community corporation rules.',
    points: [
      'Rules are mostly set locally. Some councils, such as the Barossa, say you may need development approval to use your home for short stays. Check with your council.',
      'For apartments and townhouses, check your strata or community corporation’s rules.',
    ],
    watch: ['The SA Government plans a statewide short-stay accommodation register and a code of conduct. Public consultation closed on 30 October 2026 and feedback is being reviewed. It isn’t law yet. No bill has been introduced and no start date has been set.'],
    sources: [
      { label: 'Australian Government (ABLIS): home based business requirements, The Barossa Council', url: 'https://ablis.business.gov.au/service/sa/home-based-business-requirements-the-barossa-council/48421' },
      { label: 'SA Government: community titles', url: 'https://www.sa.gov.au/topics/housing/owning-a-property/certificates-of-title/community-titles' },
      { label: 'YourSAy: short stay accommodation register consultation', url: 'https://yoursay.sa.gov.au/short-stay-accommodation-register' },
      { label: 'Consumer and Business Services: short-term rental register news (17 September 2026)', url: 'https://www.cbs.sa.gov.au/news/short-term-rental-register-to-help-address-rental-supply' },
      { label: 'Parliament of South Australia: Select Committee on the Short Stay Accommodation Sector', url: 'https://parliament.sa.gov.au/en/News/2025/03/05/02/13/SUBMISSIONS-OPEN-Select-Committee-on-Short-Stay-Accommodation-Sector' },
    ],
  },
  {
    code: 'act', name: 'Australian Capital Territory',
    summary: 'A 5% levy applies to unhosted short-term rental bookings made through platforms, rising to 7.5% from 1 July 2027. There is no registration scheme or night cap.',
    points: [
      'Since 1 July 2025, a 5% levy applies to bookings of not more than 28 continuous days for unhosted, self-contained homes made through a booking platform. The rate rises to 7.5% from 1 July 2027.',
      'The booking platform pays the levy, not the owner. Direct bookings with the owner and hosted stays (you stay there at the same time as guests) aren’t covered. There is no general exemption for your principal place of residence. If your home is excluded, give the platform a written declaration saying why.',
      'If the home isn’t your principal place of residence, check whether land tax applies, and check your owners corporation rules for units.',
    ],
    sources: [
      { label: 'ACT Revenue Office: short-term rental accommodation levy', url: 'https://www.revenue.act.gov.au/levies/short-term-rental-accommodation-levy' },
      { label: 'ACT Legislation Register: Short-Term Rental Accommodation Levy Act 2025', url: 'https://www.legislation.act.gov.au/DownloadFile/a/2025-12/current/PDF/2025-12.PDF' },
      { label: 'ACT Revenue Office: ACT Budget 2026–27 updates', url: 'https://www.revenue.act.gov.au/about-the-act-revenue-office/news/act-budget-2026-27-updates' },
      { label: 'ACT Government: short-term rental accommodation levy announcement', url: 'https://www.cmtedd.act.gov.au/open_government/inform/act_government_media_releases/chris-steel-mla-media-releases/2025/short-term-rental-accommodation-levy-to-be-introduced-in-the-act' },
      { label: 'ACT Revenue Office: land tax', url: 'https://www.revenue.act.gov.au/rates-and-property-charges/land-tax/about-land-tax' },
    ],
  },
  {
    code: 'nt', name: 'Northern Territory',
    summary: 'There is no specific short-term rental registration scheme or night cap. Larger operations may need to register as a commercial accommodation business.',
    points: [
      'If you accommodate seven or more paying visitors, you must register as a commercial visitor accommodation business. Small bed and breakfasts are excluded. Registration or renewal costs $372.50 in 2026–27, paid online when you apply, and lasts five years. Register at least 30 days before you open.',
      'Check the NT Planning Scheme for whether your use needs a development permit, and your body corporate rules for units.',
    ],
    sources: [
      { label: 'NT Government: register a commercial visitor accommodation', url: 'https://nt.gov.au/industry/hospitality/accommodation-and-food-businesses/register-accommodation-business' },
      { label: 'NT Government: register a commercial visitor accommodation (online service)', url: 'https://service.nt.gov.au/services/business-industry/food-hospitality/register-commercial-visitor-accommodation' },
      { label: 'Territory Revenue Office: new value of a revenue unit from 1 July 2026', url: 'https://treasury.nt.gov.au/dtf/territory-revenue-office/whats-new/new-value-of-a-revenue-unit-from-1-july-2026' },
      { label: 'NT Government: NT Planning Scheme 2020', url: 'https://nt.gov.au/property/land-planning-and-development/our-planning-system/nt-planning-scheme' },
    ],
  },
];

export function rulesAsText(): string {
  return RULES.map((r) => `## ${r.name} (${r.code.toUpperCase()})\n${r.summary}\n${r.points.map((p) => `- ${p}`).join('\n')}${r.watch ? `\nCaveat: ${r.watch.join(' ')}` : ''}\nSources: ${r.sources.map((s) => `${s.label} <${s.url}>`).join('; ')}`).join('\n\n');
}
