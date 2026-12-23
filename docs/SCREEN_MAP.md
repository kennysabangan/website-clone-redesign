# Screen map

Every route and interactive state, captured from a production build at 1280 by 800 and 390 by 844, then checked by script and by eye.

- **6 pages**: `/`, `/original`, `/redesign`, `/clone`, `/clone/compare` and the not-found page. `/before` and `/after` redirect to `/original` and `/redesign`.
- **40 states**, 78 captures, 156 screenshots in [`docs/screen-map/`](screen-map). Each link below has a full-page twin ending in `-full.jpg`.
- **Checks**: no console errors or warnings, failed requests, broken images, sideways scrolling, clipped headers or text under 11px. On phones, tap targets are at least 44px (`/original` is exempt).

To capture and check again, with `npm start` running: `node scripts/screen-map.cjs`.

## User paths

```mermaid
flowchart LR
  Visitor([Visitor]) --> Home["/ case study"]
  Home -->|Drag the handle| Compare["Old and new side by side"]
  Compare -->|Desktop or Phone| Compare
  Home --> Tour["Phone tour, 5 steps"]
  Home -->|View new site| New["/redesign"]
  Home -->|View old site| Old["/original"]
  Home -->|Hire Kenneth or Email Kenneth| Mail(["Email to hello@scalesolving.com"])
  Old <-->|Demo bar| New
  Old -->|Back to case study| Home
  New -->|Back to case study| Home

  New -->|Menu button on phones| Nav["Mobile menu"] --> Section["Menu, About, Events, Gallery, Visit"]
  New -->|Party, date, time| Pickers["Booking bar pickers"]
  Pickers -->|Reserve a Table| Reserve["Reservation dialog"]
  New -->|Reserve| Reserve
  Reserve -->|Pick a time| Details["Guest details"]
  Details -->|Missing field| Error["Field error"] --> Details
  Details -->|Confirm reservation| Booked(["Table booked"])
  Booked --> Calendar(["Calendar file"])
  New -->|Inquire| Inquiry["Private event form"] --> Sent(["Inquiry confirmed"])
  New -->|Sign up| News(["Newsletter confirmed"])

  Direct([Direct link]) --> Clone["/clone"] <--> CloneCompare["/clone/compare"]
  Clone --> Home
  Unknown([Unknown address]) --> Missing["Not found"] --> Home
  Missing --> New
```

## Screens and states

### Case study

| Route or state | Main action | Desktop | Mobile | Status | Found and fixed |
| --- | --- | --- | --- | --- | --- |
| `/` | View new site, or Hire Kenneth | [desktop](screen-map/home-desktop.jpg) | [mobile](screen-map/home-mobile.jpg) | FIXED | Text was invisible until scripts ran; two equal buttons gave no clear next step; "almost instantly" contradicted the measured 4 seconds; numbered steps removed; unused preload warning in the console. |
| `/` before scripts run | Read the headline | [desktop](screen-map/home-loading-desktop.jpg) | [mobile](screen-map/home-loading-mobile.jpg) | FIXED | Headline, intro and every section were hidden without scripts. All text now shows straight away. |
| Desktop frame, handle at 0% | Compare | [desktop](screen-map/home-desktop-frame-0-desktop.jpg) | [mobile](screen-map/home-desktop-frame-0-mobile.jpg) | FIXED | Handle grew when dragged; now stays still. Icon moved to Lucide. |
| Desktop frame, handle at 50% | Drag the handle | [desktop](screen-map/home-desktop-frame-50-desktop.jpg) | [mobile](screen-map/home-desktop-frame-50-mobile.jpg) | FIXED | Same handle and frame color fixes. |
| Desktop frame, handle at 100% | Compare | [desktop](screen-map/home-desktop-frame-100-desktop.jpg) | [mobile](screen-map/home-desktop-frame-100-mobile.jpg) | FIXED | Same handle and frame color fixes. |
| Phone frame, handle at 0% | Compare | [desktop](screen-map/home-phone-frame-0-desktop.jpg) | [mobile](screen-map/home-phone-frame-0-mobile.jpg) | FIXED | Springy resize replaced with a 200ms ease. |
| Phone frame, handle at 50% | Drag the handle | [desktop](screen-map/home-phone-frame-50-desktop.jpg) | [mobile](screen-map/home-phone-frame-50-mobile.jpg) | FIXED | Same as above. |
| Phone frame, handle at 100% | Compare | [desktop](screen-map/home-phone-frame-100-desktop.jpg) | [mobile](screen-map/home-phone-frame-100-mobile.jpg) | FIXED | Same as above. |
| Phone tour, step 1 | Pause the tour, or pick a step | [desktop](screen-map/home-walkthrough-land-desktop.jpg) | [mobile](screen-map/home-walkthrough-land-mobile.jpg) | FIXED | The tour moved on by itself with no pause button. Added Pause and Play. |
| Phone tour, booking a table | Pick a step | [desktop](screen-map/home-walkthrough-reserve-desktop.jpg) | [mobile](screen-map/home-walkthrough-reserve-mobile.jpg) | FIXED | Same as above. |
| Phone tour, reading the menu | Pick a step | [desktop](screen-map/home-walkthrough-menu-desktop.jpg) | [mobile](screen-map/home-walkthrough-menu-mobile.jpg) | FIXED | Same as above. |
| Phone tour, planning a party | Pick a step | [desktop](screen-map/home-walkthrough-events-desktop.jpg) | [mobile](screen-map/home-walkthrough-events-mobile.jpg) | FIXED | Same as above. |
| Phone tour, finding the door | Pick a step | [desktop](screen-map/home-walkthrough-visit-desktop.jpg) | [mobile](screen-map/home-walkthrough-visit-mobile.jpg) | FIXED | Same as above. |

### Old site

| Route or state | Main action | Desktop | Mobile | Status | Found and fixed |
| --- | --- | --- | --- | --- | --- |
| `/original` | See the new site | [desktop](screen-map/original-desktop.jpg) | [mobile](screen-map/original-mobile.jpg) | FIXED | The bar back to the case study was unreadable on phones; the page overflowed in narrow desktop windows; 10px text raised to 11px. The 2009 look is deliberate and unchanged. |

### New restaurant site

| Route or state | Main action | Desktop | Mobile | Status | Found and fixed |
| --- | --- | --- | --- | --- | --- |
| `/redesign` | Reserve a Table | [desktop](screen-map/redesign-desktop.jpg) | [mobile](screen-map/redesign-mobile.jpg) | FIXED | Fixed: terracotta accent, cream surface and serif type replaced; 10px tagline raised to 12px; header and footer tap targets raised to 44px. Black footer is now light. Slow photo zoom, drift and hover zoom removed. |
| Mobile menu open | Pick a section, or call | Phone only | [mobile](screen-map/redesign-mobile-nav-mobile.jpg) | FIXED | Menu and close icons moved to Lucide; type matched to the site. |
| Sticky Reserve bar on phones | Reserve a Table | Phone only | [mobile](screen-map/redesign-sticky-reserve-mobile.jpg) | FIXED | Springy entrance replaced with a 200ms ease. |
| Party size picker | Choose a number | [desktop](screen-map/redesign-party-desktop.jpg) | [mobile](screen-map/redesign-party-mobile.jpg) | FIXED | Header and type fixes above. |
| Date picker | Choose a day | [desktop](screen-map/redesign-calendar-desktop.jpg) | [mobile](screen-map/redesign-calendar-mobile.jpg) | FIXED | Days were 41 by 40px on phones, now 44 by 44. Text arrows replaced with icons. Unavailable days darkened. |
| Date picker, next month | Choose a day | [desktop](screen-map/redesign-calendar-next-desktop.jpg) | [mobile](screen-map/redesign-calendar-next-mobile.jpg) | FIXED | Same as above. Six-week months still fit below the header. |
| Time picker | Choose a time | [desktop](screen-map/redesign-time-desktop.jpg) | [mobile](screen-map/redesign-time-mobile.jpg) | FIXED | Header and type fixes above; times use tabular figures. |
| Menu: Antipasti | Read dishes and prices | [desktop](screen-map/redesign-menu-antipasti-desktop.jpg) | [mobile](screen-map/redesign-menu-antipasti-mobile.jpg) | FIXED | Tabs were 11 to 12px spaced capitals as narrow as 35px. Now 15px and at least 44px wide. |
| Menu: Pasta (default) | Read dishes and prices | [desktop](screen-map/redesign-menu-pasta-desktop.jpg) | [mobile](screen-map/redesign-menu-pasta-mobile.jpg) | FIXED | Same as above. |
| Menu: Secondi | Read dishes and prices | [desktop](screen-map/redesign-menu-secondi-desktop.jpg) | [mobile](screen-map/redesign-menu-secondi-mobile.jpg) | FIXED | Same as above. |
| Menu: Dolci | Read dishes and prices | [desktop](screen-map/redesign-menu-dolci-desktop.jpg) | [mobile](screen-map/redesign-menu-dolci-mobile.jpg) | FIXED | Same as above. |
| Menu: Wine | Read dishes and prices | [desktop](screen-map/redesign-menu-wine-desktop.jpg) | [mobile](screen-map/redesign-menu-wine-mobile.jpg) | FIXED | Same as above. |
| Reservation dialog | Pick a time | [desktop](screen-map/redesign-reserve-desktop.jpg) | [mobile](screen-map/redesign-reserve-mobile.jpg) | FIXED | Phone number broke across two lines and was not a link. Now a tap-to-call link kept on one line. |
| Reservation, guest details | Confirm reservation | [desktop](screen-map/redesign-reserve-details-desktop.jpg) | [mobile](screen-map/redesign-reserve-details-mobile.jpg) | FIXED | Title and close button scrolled out of view on phones. They now stay at the top. |
| Reservation, missing name | Fill in the field | [desktop](screen-map/redesign-reserve-error-desktop.jpg) | [mobile](screen-map/redesign-reserve-error-mobile.jpg) | FIXED | Same as above. The browser names the missing field and focuses it. |
| Reservation confirmed | Add to calendar, or Done | [desktop](screen-map/redesign-reserve-confirmed-desktop.jpg) | [mobile](screen-map/redesign-reserve-confirmed-mobile.jpg) | FIXED | Slow drawn-on tick replaced with a standard icon. |
| Private event form | Send inquiry | [desktop](screen-map/redesign-inquiry-desktop.jpg) | [mobile](screen-map/redesign-inquiry-mobile.jpg) | FIXED | Title and close button now stay in view. |
| Private event form sent | Done | [desktop](screen-map/redesign-inquiry-sent-desktop.jpg) | [mobile](screen-map/redesign-inquiry-sent-mobile.jpg) | FIXED | Type matched to the site. |
| Newsletter confirmed | None, confirmation only | [desktop](screen-map/redesign-newsletter-sent-desktop.jpg) | [mobile](screen-map/redesign-newsletter-sent-mobile.jpg) | FIXED | Header and type fixes above. |

### Design-to-page exercise (not linked from the case study)

| Route or state | Main action | Desktop | Mobile | Status | Found and fixed |
| --- | --- | --- | --- | --- | --- |
| `/clone` | Book a free tour | [desktop](screen-map/clone-desktop.jpg) | [mobile](screen-map/clone-mobile.jpg) | FIXED | Cream sections, small labels above headings, made-up rating and member stats, and the "Most popular" badge removed, in the design file too. Price label contrast raised. |
| `/clone/compare` | Open the page | [desktop](screen-map/clone-compare-desktop.jpg) | [mobile](screen-map/clone-compare-mobile.jpg) | FIXED | Four identical stat cards became one plain row; 01/02/03 labels, arrow, blurred header and jargon removed; page name and controls raised to 44px. |
| Side by side, desktop | Scroll to compare | [desktop](screen-map/clone-compare-side-desktop-desktop.jpg) | [mobile](screen-map/clone-compare-side-desktop-mobile.jpg) | FIXED | The scrolling panes could not be reached by keyboard. Images retaken after the design change. |
| Side by side, phone | Scroll to compare | [desktop](screen-map/clone-compare-side-mobile-desktop.jpg) | [mobile](screen-map/clone-compare-side-mobile-mobile.jpg) | FIXED | Same as above. |
| Swipe | Move the slider | [desktop](screen-map/clone-compare-swipe-desktop.jpg) | [mobile](screen-map/clone-compare-swipe-mobile.jpg) | FIXED | Same as above; labels in plain words. |
| Differences | Read the note | [desktop](screen-map/clone-compare-diff-desktop.jpg) | [mobile](screen-map/clone-compare-diff-mobile.jpg) | FIXED | Same as above; note rewritten without jargon. |

### Everything else

| Route or state | Main action | Desktop | Mobile | Status | Found and fixed |
| --- | --- | --- | --- | --- | --- |
| Any unknown address | Go to the case study | [desktop](screen-map/not-found-desktop.jpg) | [mobile](screen-map/not-found-mobile.jpg) | FIXED | The built-in 404 turned dark on phones and computers set to dark mode and had no links. Replaced with a light page and two ways onward. |

## Nine passes

| Pass | Found and fixed |
| --- | --- |
| 1. Spacing | Dialog title rows, tabs and footer rebuilt to one rhythm; popovers widened so days are not cramped. |
| 2. Color | Terracotta, cream and warm black replaced with white, `#F7F8F9`, `#E5E7EB`, `#111827`, `#4B5563` and one red accent, `#B3202C`. Black footer removed. Dark-mode 404 replaced. One contrast failure fixed. |
| 3. Icons | Hand-drawn icons and text arrows replaced with `lucide-react` at 16 to 18px, 1.5 stroke. |
| 4. Copy | Jargon, made-up ratings and dot-separated labels removed. Speed copy now matches the measured numbers. |
| 5. Typography | Serif and spaced capitals removed; Inter throughout. Tabular figures on prices, times, dates and counts. Single words no longer sit alone on the last line. |
| 6. Layout | `/original` fits narrow desktop windows. One primary button under the comparison. |
| 7. Details | 44px tap targets, sticky dialog headers, keyboard-scrollable comparison panes, pause button on the tour. |
| 8. Visuals | Comparison and detail photos retaken from the new build. Three unused portraits deleted. |
| 9. Motion | Springs, slow fades, photo zoom and drift replaced with 200ms eases. Hover zoom removed. |

## Deliberate exceptions

- `/original` keeps its 2009 colors, fonts, ticker and dead links. It is the "before" exhibit. On phones it shows the full 980px page shrunk to fit, as a site of that age would.
- The phone frames keep a dark bezel, and the hero photo keeps a dark fade so white text stays readable.
- The comparison handle moves once, for under two seconds, to show that it can be dragged. The phone tour moves on every five seconds until paused. Both stop when a visitor asks for reduced motion.
- `/clone` keeps green, the color of its own fictional brand.
