![Orthodox Calendar by Slovjinika](OrthodoxCalendar.jpg)

# OrthodoxCalendar by Slovjinika

A circular year calendar drawn as a poster. Every day is written in **Church Slavonic numerals** (with titlo), church feasts and fasts are colour-coded, and the whole wheel can be downloaded as a **PNG or SVG** in screen size, **A4** or **A3**. A plain secular calendar with ordinary digits is one click away.

**Live page:** <https://slovjinika.github.io/OrthodoxCalendar/>

The whole application is one static file, [`index.html`](index.html). There is no build step, no framework and no server. The wheel itself is generated as SVG by a script on every change.

![Orthodox Calendar Screenshot](Screenshot_2026-12-14.jpg)

## What it does

### The wheel

- Twelve month sectors, drawn clockwise from the top.
- Days of the week are rings, Monday on the inside and Sunday on the outside. Weeks run along the arc, so a weekday is always the same ring.
- The year follows the current date automatically. Arrow buttons step to other years.
- Hover (or tap on a phone) to see the full date and the name of the feast or fast.

### Church calendar

- **Church Slavonic numerals** with titlo and the thousands sign `҂`, for example `҂вк҃з` for 2027. Numbers 11 to 19 are written units first (`в҃і` is 12). You can switch to ordinary digits.
- **New style** (revised Julian: fixed feasts on Gregorian dates, Christmas on 25 December) and **old style** (Julian: fixed feasts and fasts shifted by 13 days). Pascha is the same in both and is computed with the Julian Paschalion.
- **Colours:** feasts and Sundays red, fasting days grey, other days black. All colours can be changed.
- **Feasts:** Pascha, Bright Week, the Twelve Great Feasts, and a few other great feasts (Circumcision of the Lord, Nativity of John the Baptist, Apostles Peter and Paul, Beheading of John the Baptist, Protection of the Theotokos, Saint Nicholas).
- **Fasts:** Great Lent, the Apostles' Fast, the Dormition Fast, the Nativity Fast, the Eve of Theophany, and Wednesdays and Fridays outside the fast-free weeks.
- **Era:** from the Nativity of Christ (AD) or from the creation of the world (Byzantine era, AD + 5508 until 1 September, AD + 5509 after).
- **Centre legend:** shows today's date for the kind of day it is today (ordinary, feast, fast), and the date of the next day of each other kind. The item that matches today is labelled in bold.

### Secular calendar

Ordinary digits and text, weekends in red, and a choice of font: Inter (default), Roboto, Noto Sans, Noto Serif or the system serif. The centre legend shows the next weekday and the number of days to the weekend.

### Settings

Everything below is remembered in the browser, and every value has its own reset button (`↺`) plus a **Reset all** button.

| Group | Options |
| --- | --- |
| Language | 12 languages, automatic by default |
| Poster | Screen, A4 or A3; logo at the bottom, in the centre instead of the legend, or hidden; logo size |
| Church calendar | Cyrillic or ordinary numerals; era; Church Slavonic font |
| Text | Text font; date size; text size |
| Lines | Line thickness; line colour; Orthodox cross on or off |
| Centre legend | Whole block on or off; each item (ordinary, feast, fast, weekday, weekend) separately |
| Months | Month number, month name and the `·` separator, each on or off |
| Marks | Circle today's date; circle the start of the year from the creation of the world (both off by default) |
| Colours | Ordinary days, feasts, fasts, weekends |
| Commercial use | Adds the licence line to the image, plus optional own text on the left or right |

Church Slavonic fonts available from Google Fonts: Ponomar (default), Pochaevsk, Triodion, Monomakh and Shafarik. Glyphs missing from a chosen font fall back to Ponomar.

### Languages

English, Ukrainian, Belarusian, Russian, Bulgarian, Macedonian, Serbian (Cyrillic), Montenegrin (Latin), Rusyn, Croatian, Czech and Slovak.

The language is picked from the browser settings and falls back to English. You can choose another one in the settings, or open the page with `?lang=uk` (any of `en uk be ru bg mk sr cnr rue hr cs sk`). Month and weekday names come from the browser's `Intl` data (Rusyn months are built in).

### Download

- **PNG:** 3000 px wide for screen size, 2480 × 3508 for A4 and 3508 × 4961 for A3 (300 dpi). Very large images are scaled down to about 16 megapixels so that they also work on phones. On phones the file goes through the system share sheet when it is available.
- **SVG:** a vector file, sized in millimetres for A4 and A3. When it is opened in a browser it loads its fonts from Google Fonts. To edit it in Inkscape or Illustrator, install the fonts first.

### On phones

The wheel fits the screen, with zoom buttons (1× to 4×) and scrolling inside the wheel. A tap on a day shows its date and feast name above the wheel. Controls are sized for touch and respect the safe areas of notched screens.

## Licence and attribution

- **Generated images:** [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). If you use them commercially, turn on **Settings → Commercial use**. The image then carries this line at the bottom, and it cannot be removed from the generator:

  `Generated by OrthodoxCalendar (Slovjinika, https://github.com/slovjinika/OrthodoxCalendar) · CC BY-SA 4.0`

  "Generated by" is translated for every interface language. You can add your own text next to it, on the left or on the right.
- Every SVG file always contains the same licence line in its `<desc>` element.
- **Fonts** are loaded from [Google Fonts](https://fonts.google.com/) and keep their own open licences. The Church Slavonic fonts are by Aleksandr Andreev and the Slavonic Computing Initiative.

## Privacy

No analytics, no cookies, no accounts. Settings are stored only in your browser (`localStorage`, key `wheelcal-1`). The page requests fonts from Google Fonts, so Google sees those requests.

## Known limits
- The old-style shift of 13 days is correct for 1900 to 2099.
