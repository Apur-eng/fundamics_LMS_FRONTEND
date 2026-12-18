# Student dashboard design system

Use [the approved dashboard reference](fundemics_visual_final.png) for student home and the shared student tab bar. Its composition spans one continuous scrolling page. The hero pairs the official website?s transparent emblem with its light Fundemics Tutorials LLP wordmark.

## Surfaces and type

The native theme tokens live in [studentDashboard.ts](src/theme/studentDashboard.ts). The student home provider scopes them to the dashboard and its detail sheet.

| Use | Token or value |
| --- | --- |
| Scrolling canvas | Existing student paper, `#F7F8F5` |
| Hero and arcs | Midnight navy `#101827`, muted arc `#22364A` |
| Attendance | Graphite `#252F3D` to `#1B2532`, light text `#FFFFFF` and `#C7D0DC` |
| Warning and absence | Ring `#E86464`, absent day `#C96363`, warning panel `#743F45` |
| Notice and exam rows | `#E5E8ED` and `#E8EBEF` with graphite icon tiles |
| Academic summary and plot | Mineral `#B8C4C9`, pale mineral `#E4EAED`, dividers `#A3B0B8` |
| Academic chart | Line and point outlines `#008F70`, area fill at 9% opacity |
| Core text | `#111827`, mineral ink `#18232D`, secondary `#46545F` |
| Student tabs | White surface, active midnight navy `#172433`, inactive slate `#46545F` |

Use the bundled Plus Jakarta Sans regular, semibold and bold faces. In mobile logical units the student name uses 28, section headings use 20 and compact card titles use 16. The average uses 28–36, other academic metrics use 24, and supporting text uses 11–14. Keep text scaling enabled and allow headings, names and descriptions to wrap. The notice title previews up to two lines and its description previews one. The full notice opens on press.

## Layout

The off-white sheet overlaps the full-width hero by 30 units with rounded upper corners. Use the existing 4, 8, 12, 16, 20, 24 and 32 spacing scale. Mobile gutters are 16 plus safe-area insets. Center the reading column at up to 760 units on wider screens, while the hero and sheet extend to the edges. Use 22-unit feature corners, 13-unit rows and 9-unit daily indicators. Reserve the strongest shadow for the tab bar.

The hero introduces the signed-in student. Below it, show notices, attendance overview, weekly attendance activity, academic summary and chart, then recent examinations. Let the final row scroll fully above the fixed navigation.

## Data and interaction

- Use Ionicons across home, with filled icons on the active tab. Every control has a readable name. Use text or a distinct symbol alongside status colour.
- Draw the attendance ring from the summary percentage. Use the service's existing warning status when working days have been recorded. Zero recorded days get an empty ring. The percentage moves outside the ring at larger font scales.
- The weekly strip uses local calendar dates from Monday to Sunday. This week and last week select genuine month-scoped records. Keep lateness, excused attendance, confirmed holidays, unrecorded dates and future dates distinguishable. The legend moves beside the strip on wider layouts.
- Keep the summary directly above the graph. The average and highest score use published, valid percentages. The line connects up to the latest five dated assessments. Display the percentage axis and date labels even when the scale narrows. Keep equal-date assessments individually selectable. A single score gets one point.
- Show the selected assessment's name, date, marks and percentage inside the chart panel. Empty and failed requests have distinct messages. Honour reduced motion for the graph, attendance ring, skeleton and tab transition.
- Retain five destinations in the shared tab bar. Use the route state for the selected pill, 12–16-unit screen margins, a 70–72-unit outer height and safe-area clearance. Keep the whole tab pressable, the full label visible, and the active animation at 220 ms.

## Student attendance analytics

The dedicated Attendance screen shares Home’s branded navy hero frame, typography, graphite ring and floating tab bar. Its shorter hero leads into the overall summary and two mineral period cards. The central reading column caps at 760 logical pixels. The recent strip scrolls independently and opens at today. The seven-column calendar and filtered register remain stacked at phone widths, with bottom clearance for navigation.

Graphite with a check marks present, muted coral with a cross marks absent, and slate with a clock marks late. Mixed days use a layered icon. Confirmed closures, excused sessions, unrecorded dates and upcoming dates have separate labels. Selecting a date reveals published details. The six-month bar chart uses a proportional 0–100% scale, a dashed minimum, and an explicit missing-data mark. Selecting a bar reveals counts and changes the calendar and history month.

Overall attendance comes from the signed-in student summary. Period rates use dated session counts, with present and late in the numerator and present, late, absent and excused in the denominator. The campus day uses Asia/Kolkata. Weeks start on Monday. Comparisons use the same elapsed portion of the previous week or month and require records in both periods. A shorter previous month can make a month-to-date comparison unavailable. Recovery uses the established 75% minimum and assumes every additional session is attended. Inconsistent counts or percentages suppress the estimate.
 
## Student Results

Results pairs the compact branded hero with a mineral overview, a pale plot and a three-unit emerald line (#008F70). The overall score averages evaluated exam percentages with equal weight. It includes valid undated results in the summary and limits chronological comparisons to unambiguous dates. A single point stands alone. Larger histories page horizontally in time using Earlier and Later controls. Selection reveals details below the graph. Subject filtering affects the graph only.

Subject percentages use the sum of published marks divided by the sum of their maxima. Combined totals alone cannot establish subject performance. The graphite latest result, searchable history and document library stack vertically. The detail sheet shows published remarks and an earlier exam with the same subjects when available. Attachments use neutral document labels because the API lacks a document subtype. Unavailable statistics use a dash and failed reads offer retry.

## Student Notices

The shared compact navy hero omits its own bell on Notices. The off-white sheet contains horizontally scrollable 44-unit category controls, a priority group and a regular feed. Priority cards use graphite with light type. Only URGENT receives the coral heading accent and text badge. HIGH retains priority placement. Regular rows pair a graphite icon with an examination-grey surface and neutral category label. The scrollable reading sheet keeps its close control above the full text.

The service retains the existing audience and title classification for Academic, Examinations, Schedules and Administrative. It deduplicates by notice ID and sorts by publication time descending with ID as a tie breaker. The page renders sender, unread and attachment information only when supplied. Empty categories offer a reset. Failed reads retain retry and stay distinct from a successful empty feed.

## Teacher workspace

Overview and My Attendance are the primary destinations. The teacher tab navigator uses a 224-unit white rail from 820 units wide. On phones, More opens the five supporting destinations. The compact branded hero shares the student palette, Jakarta typography and safe areas. The faculty content width caps at 1100. Today’s graphite card and the mineral monthly summary share a row from 960 units. The register switches from expandable rows to aligned columns at 940 units.

FacultyProvider shares teacher-only reads across screens and resets with the user identity. Today, Monthly, Summaries, HoursChart, Calendar and Register consume the same processed daily records. The institution uses Asia/Kolkata. The week follows the student Monday-to-date convention. The selected month controls the overview, previous-month comparison when available, chart end date, calendar and register. This Week and This Month always refer to the current campus date. Select dates in the calendar to set an inclusive range within the selected month.

Use the server’s served_minutes for completed intervals. The biometric service processes multiple punches and floors elapsed seconds to minutes. A missing duration with a valid pair uses the same whole-minute interval rule. Sum integer minutes and divide by the number of valid completed dates for the daily average. Missing punches, absent days, holidays, incomplete and conflicting records contribute no duration. Duplicate IDs on a date count once. Distinct records on one date require review. No recorded duration displays a dash. An explicit zero on a complete interval displays 0h 00m. The graph starts at zero and separates missing values from zero.

Punctuality requires a published status or an institutional reporting policy. Reserve coral for confirmed late arrivals. Keep hours independent of punctuality, scheduled class length and breaks. Teacher pages are read-only and expose no payroll, attendance editing or student management controls. Future assignment, schedule and assessment feeds belong in the supporting routes below personal records.
