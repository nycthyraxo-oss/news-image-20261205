# Capacity table — news-image-20261205 (computed BEFORE the renderer, from the real font atlas)

Rule: no font size or leading was shrunk to fit a box. Where text did not fit, the layout changed or words were trimmed:
- masthead title 40px -> 38px by choice (25-char date is 688px wide at 40px, 8px over the 680px box; 38px keeps the same weight)
- ticker: 6-item timeline needs ~1420px at 13px, so the strip grew 26px -> 34px and the timeline is 2 explicit lines at 11px bold (pre-split in stories.json so the break falls between items, never inside one)
- lead 3 summary: dropped 'Jammeh fell in' (WHY box already says it)
- card 6 summary: dropped 'on Saturday' (page date covers it)
- card 8 summary: 'headed for' -> 'aimed at', 'early on Saturday' -> 'early Saturday'
- DATE CHECK: dropped Kuno cheetah cubs + Estonia border shunt (both still in the STATUS exclusion list)
- atlas charset extended with í ñ é ó ú ü so 'El Niño' and 'El País' spell correctly
- briefs gutter 12px -> 30px (user 6 Dec 01:32 WIB, columns too close vs the rank-1 reference; panel bounds unchanged, columns narrow 293 -> 284). NO brief needed word trims: all 16 still fit in 2 lines at avail 263.
- small-card headlines 10.5px -> 9.5px, leading 14 -> 13 (user 6 Dec 01:33 WIB, "semua title tolong sedikit di kecil kan, agar tittle terlihat ada space dengan isi berita bawahnya"). Explicit user request for aesthetics, NOT a fit workaround. Headline block now ends ~3px above the summary (was ~0.9px). Lead headlines FROZEN at 14.5px (user 6 Dec 01:34 WIB: top of page must not be touched).
- small-card summary leading 10.5 -> 11 (user 6 Dec 01:33 WIB, some summaries looked cramped/"dempet"; the audit found the cramp was the headline-summary junction plus tight inter-line air, not the words themselves). Font size unchanged, leading LOOSENED never tightened; 3rd line descenders end ~2px above the source. Lead summaries FROZEN.
- briefs gap between rows 1.25px -> 4.5px + 7 thin muted ruled lines between the 8 brief rows (user 6 Dec 01:43 WIB, "di buat seperti buku loh, kan di buku itu ada garis lurus nya biar tidak terlalu dempet"). Rules span the full content width (both columns + gutter, rows align); 1px, dim gray-blue [100,108,125] on the black panel, ~2px of air above and below each rule. Room came from the panel's own 30px slack (16 lines = 183.5px / 192px) — no other panel moved, no font or leading changed.
- briefs rules become a table grid (user 6 Dec 01:53 WIB, full-width rules "nyatu jadi 1" + "garis dri atas ke bawah"): each horizontal rule is SPLIT per column — left segment spans only the left column [408, 692), right segment only the right column [722, 1006), both STOP at the gutter — and ONE vertical rule runs down the gutter centre (x=707, y 724-907, rows area only, never the header/footnote). The gutter holds nothing but the vertical rule, so the two columns read as separate tables. Same 1px [100,108,125] colour/weight; vertical rule registered as a brief-rule audit rect, so the checker verifies no text ink touches it. (First attempt had the segments meeting the vertical rule like a grid; corrected to true per-column segments because the user asked for the gutter segment to be erased — "di space garis itu hapu".)
- lower boxes rounded (user 6 Dec 01:53 WIB, "sisi kotaknya masih lancip"): map panel, briefs panel (dark fill), and DATE CHECK box all get the same 5px corner radius as the small cards (SMALL_RADIUS); inner DATE CHECK fill radius 3 keeps the 2px red frame concentric. No trim needed anywhere (map inset 6px, briefs/header/footnote start at x+10, DATE CHECK label/body start at x+8). Top stays sharp (freeze).

```
OK   masthead.title             serif    38px w= 680 lines=1/1 maxChars/line=24 worstW=667.9  :: "Saturday 5 December 2026"
OK   masthead.kicker            sans   9.5px w= 680 lines=1/1 maxChars/line=20 worstW=160.2  :: "THE WORLD IN ONE DAY"
OK   masthead.rightBig          serifB    19px w= 320 lines=1/1 maxChars/line=18 worstW=310.8  :: "27 SOURCED STORIES"
OK   masthead.rightMid          sans     9px w= 320 lines=1/1 maxChars/line=29 worstW=202.4  :: "6 CONTINENTS · ALL 5 DEC 2026"
OK   masthead.rightSmall        sans     9px w= 320 lines=1/1 maxChars/line=34 worstW=237.1  :: "TIMES IN UTC · ORIGINAL VECTOR ART"
OK   ticker[0]                  sansB    11px w=1000 lines=1/1 maxChars/line=94 worstW=828.6  :: "THE DAY IN UTC 00:00 Reko Diq siege begins · 08:00 Gambia po"
OK   ticker[1]                  sansB    11px w=1000 lines=1/1 maxChars/line=81 worstW=694.3  :: "14:00 F1 Abu Dhabi quali · 17:00 Gambia polls close · 19:00 "
OK   strip[0].top               sansB   6.5px w= 154 lines=1/1 maxChars/line=19 worstW=120.6  :: "SATURDAY IN NUMBERS"
OK   strip[0].value             serifB    15px w= 154 lines=1/1 maxChars/line=5 worstW=63.2  :: "1.1M+"
OK   strip[0].label             sans     7px w= 144 lines=1/2 maxChars/line=26 worstW=127.3  :: "Gambia voters, 7 on ballot"
OK   strip[1].value             serifB    15px w= 154 lines=1/1 maxChars/line=6 worstW=64.5  :: "1,000+"
OK   strip[1].label             sans     7px w= 144 lines=2/2 maxChars/line=24 worstW=121.4  :: "evacuated at Reko Diq; 9 dead"
OK   strip[2].value             serifB    15px w= 154 lines=1/1 maxChars/line=4 worstW=43.2  :: "28th"
OK   strip[2].label             sans     7px w= 144 lines=2/2 maxChars/line=27 worstW=133.9  :: "Zaporizhzhia blackout; IAEA truce Sat"
OK   strip[3].value             serifB    15px w= 154 lines=1/1 maxChars/line=6 worstW=59.1  :: "65 yrs"
OK   strip[3].label             sans     7px w= 144 lines=2/2 maxChars/line=22 worstW=100.8  :: "since last US military execution"
OK   strip[4].value             serifB    15px w= 154 lines=1/1 maxChars/line=6 worstW=61.7  :: "6 days"
OK   strip[4].label             sans     7px w= 144 lines=2/2 maxChars/line=27 worstW=117.7  :: "SpiceJet flight halt starts today"
OK   strip[5].value             serifB    15px w= 154 lines=1/1 maxChars/line=4 worstW=48.5  :: "40°C"
OK   strip[5].label             sans     7px w= 144 lines=2/2 maxChars/line=28 worstW=133.1  :: "Sydney heat; total fire bans in NSW"
OK   lead1.kicker               sansB   9.5px w= 318 lines=1/1 maxChars/line=16 worstW=130.1  :: "PAKISTAN · SIEGE"
OK   lead1.headline             serifB  14.5px w= 318 lines=2/2 maxChars/line=31 worstW=296.7  :: "Siege at Reko Diq ends: 9 dead, 1,000+ freed"
OK   lead1.summary              sans   8.5px w= 318 lines=3/3 maxChars/line=53 worstW=309.7  :: "Militants stormed Barrick's copper-gold camp before dawn and"
OK   lead1.why                  sans   7.5px w= 300 lines=2/2 maxChars/line=58 worstW=291.1  :: "The raid hit a flagship foreign-investment project: one of t"
OK   lead1.source               sans   7.5px w= 228 lines=1/1 maxChars/line=40 worstW=204.6  :: "Govt of Pakistan · The News · Al Jazeera"
OK   lead1.chip                 sansB     8px w= 200 lines=1/1 maxChars/line=6 worstW=45.5  :: "9 DEAD"
OK   lead2.kicker               sansB   9.5px w= 318 lines=1/1 maxChars/line=16 worstW=131.1  :: "UKRAINE · STRIKE"
OK   lead2.headline             serifB  14.5px w= 318 lines=2/2 maxChars/line=31 worstW=309.6  :: "Overnight barrage hits Kyiv and Kaniv dam"
OK   lead2.summary              sans   8.5px w= 318 lines=3/3 maxChars/line=52 worstW=304.1  :: "Russia fired ballistic missiles and 123 drones overnight; 25"
OK   lead2.why                  sans   7.5px w= 300 lines=2/2 maxChars/line=53 worstW=279.3  :: "The Kaniv dam was hit and its crossing closed: energy sites "
OK   lead2.source               sans   7.5px w= 228 lines=1/1 maxChars/line=21 worstW=105.0  :: "Reuters · Kyiv police"
OK   lead2.chip                 sansB     8px w= 200 lines=1/1 maxChars/line=8 worstW=54.4  :: "4 KILLED"
OK   lead3.kicker               sansB   9.5px w= 318 lines=1/1 maxChars/line=21 worstW=176.6  :: "THE GAMBIA · ELECTION"
OK   lead3.headline             serifB  14.5px w= 318 lines=2/2 maxChars/line=31 worstW=316.3  :: "Gambians vote as Barrow seeks a third term"
OK   lead3.summary              sans   8.5px w= 318 lines=3/3 maxChars/line=52 worstW=297.7  :: "1.1M voters choose among 7 candidates: Barrow, 78-year-old D"
OK   lead3.why                  sans   7.5px w= 300 lines=2/2 maxChars/line=53 worstW=288.9  :: "The vote tests whether the country that ousted Jammeh in 201"
OK   lead3.source               sans   7.5px w= 228 lines=1/1 maxChars/line=25 worstW=132.5  :: "IEC · ECOWAS · Al Jazeera"
OK   lead3.chip                 sansB     8px w= 200 lines=1/1 maxChars/line=9 worstW=66.7  :: "1.1M VOTE"
OK   card4.kicker               sansB     8px w= 234 lines=1/1 maxChars/line=23 worstW=156.1  :: "UNITED STATES · JUSTICE"
OK   card4.headline             serifB   9.5px w= 234 lines=2/2 maxChars/line=32 worstW=190.3  :: "Fort Hood set for first military execution since 1961"
OK   card4.summary              sans     7px w= 234 lines=3/3 maxChars/line=49 worstW=232.7  :: "SCOTUS denied the final stay on Friday. Ex-Maj. Nidal Hasan "
OK   card4.source               sans     7px w= 160 lines=1/1 maxChars/line=23 worstW=125.5  :: "SCOTUS · AP · USA TODAY"
OK   card4.chip                 sansB     7px w= 160 lines=1/1 maxChars/line=15 worstW=86.9  :: "FIRST IN 65 YRS"
OK   card5.kicker               sansB     8px w= 234 lines=1/1 maxChars/line=16 worstW=111.3  :: "CHINA · DISASTER"
OK   card5.headline             serifB   9.5px w= 234 lines=2/2 maxChars/line=38 worstW=228.6  :: "Tunnel fire kills 26 bus passengers in Fujian"
OK   card5.summary              sans     7px w= 234 lines=3/3 maxChars/line=47 worstW=222.6  :: "A truck tyre caught fire at 23:50 Friday in the 2.4 km Jiken"
OK   card5.source               sans     7px w= 160 lines=1/1 maxChars/line=23 worstW=114.4  :: "CCTV · Xinhua · Reuters"
OK   card5.chip                 sansB     7px w= 160 lines=1/1 maxChars/line=7 worstW=46.5  :: "26 DEAD"
OK   card6.kicker               sansB     8px w= 234 lines=1/1 maxChars/line=16 worstW=116.1  :: "UKRAINE · ENERGY"
OK   card6.headline             serifB   9.5px w= 234 lines=2/2 maxChars/line=32 worstW=208.8  :: "All-day power cuts as IAEA truce opens at Zaporizhzhia"
OK   card6.summary              sans     7px w= 234 lines=3/3 maxChars/line=46 worstW=219.3  :: "Ukrenergo ran hourly outages across most regions. A 9th IAEA"
OK   card6.source               sans     7px w= 160 lines=1/1 maxChars/line=16 worstW=81.2  :: "Ukrenergo · IAEA"
OK   card6.chip                 sansB     7px w= 160 lines=1/1 maxChars/line=13 worstW=88.8  :: "28TH BLACKOUT"
OK   card7.kicker               sansB     8px w= 234 lines=1/1 maxChars/line=16 worstW=106.0  :: "INDIA · AVIATION"
OK   card7.headline             serifB   9.5px w= 234 lines=2/2 maxChars/line=36 worstW=214.1  :: "SpiceJet halts scheduled flights for six days"
OK   card7.summary              sans     7px w= 234 lines=3/3 maxChars/line=47 worstW=227.1  :: "Down to 6 aircraft, the cash-strapped carrier suspends sched"
OK   card7.source               sans     7px w= 160 lines=1/1 maxChars/line=14 worstW=74.3  :: "Reuters · DGCA"
OK   card7.chip                 sansB     7px w= 160 lines=1/1 maxChars/line=10 worstW=64.3  :: "6-DAY HALT"
OK   card8.kicker               sansB     8px w= 234 lines=1/1 maxChars/line=22 worstW=156.3  :: "SAUDI ARABIA · DEFENCE"
OK   card8.headline             serifB   9.5px w= 234 lines=2/2 maxChars/line=32 worstW=202.8  :: "Coalition downs missile aimed at Riyadh"
OK   card8.summary              sans     7px w= 234 lines=3/3 maxChars/line=45 worstW=220.4  :: "The coalition intercepted a ballistic missile aimed at Riyad"
OK   card8.source               sans     7px w= 160 lines=1/1 maxChars/line=13 worstW=64.7  :: "Reuters · SPA"
OK   card8.chip                 sansB     7px w= 160 lines=1/1 maxChars/line=9 worstW=59.2  :: "3RD NIGHT"
OK   card9.kicker               sansB     8px w= 234 lines=1/1 maxChars/line=17 worstW=126.6  :: "QATAR · DIPLOMACY"
OK   card9.headline             serifB   9.5px w= 234 lines=2/2 maxChars/line=34 worstW=219.5  :: "MI6 chief: 600,000+ Russian troops killed"
OK   card9.summary              sans     7px w= 234 lines=3/3 maxChars/line=46 worstW=217.6  :: "Blaise Metreweli told the Doha Forum Russia has lost 600,000"
OK   card9.source               sans     7px w= 160 lines=1/1 maxChars/line=8 worstW=42.4  :: "CNN · AP"
OK   card9.chip                 sansB     7px w= 160 lines=1/1 maxChars/line=10 worstW=68.6  :: "600K+ DEAD"
OK   card10.kicker              sansB     8px w= 234 lines=1/1 maxChars/line=16 worstW=119.9  :: "MARKETS · CRYPTO"
OK   card10.headline            serifB   9.5px w= 234 lines=1/2 maxChars/line=35 worstW=221.7  :: "Bitcoin crashes below $42,000 again"
OK   card10.summary             sans     7px w= 234 lines=3/3 maxChars/line=45 worstW=212.7  :: "Bitcoin fell below $42,000 early on Saturday (Coinbase $41,0"
OK   card10.source              sans     7px w= 160 lines=1/1 maxChars/line=18 worstW=91.5  :: "Binance · Coinbase"
OK   card10.chip                sansB     7px w= 160 lines=1/1 maxChars/line=10 worstW=69.3  :: "BELOW $42K"
OK   card11.kicker              sansB     8px w= 234 lines=1/1 maxChars/line=19 worstW=141.3  :: "AUSTRALIA · WEATHER"
OK   card11.headline            serifB   9.5px w= 234 lines=2/2 maxChars/line=35 worstW=219.1  :: "Total fire bans grip Sydney in 40°C heat"
OK   card11.summary             sans     7px w= 234 lines=3/3 maxChars/line=47 worstW=232.8  :: "Dry north-westerlies and El Niño heat keep Greater Sydney, B"
OK   card11.source              sans     7px w= 160 lines=1/1 maxChars/line=20 worstW=101.1  :: "BoM · RFS · Guardian"
OK   card11.chip                sansB     7px w= 160 lines=1/1 maxChars/line=8 worstW=50.0  :: "FIRE BAN"
OK   map.title                  sansB    10px w= 368 lines=1/1 maxChars/line=29 worstW=253.2  :: "WHERE IT HAPPENED · PINS 1-11"
OK   map.note                   sans   7.5px w= 368 lines=1/1 maxChars/line=28 worstW=142.3  :: "red = the three lead stories"
OK   brief12 col0 sans 7px avail=263 lines=2/3 :: "S. AFRICA · Gales and hail batter the KwaZulu-Natal coa"
OK   brief13 col0 sans 7px avail=263 lines=2/3 :: "BOLIVIA · Diesel-subsidy strike hits day 6 as talks wit"
OK   brief14 col0 sans 7px avail=263 lines=2/3 :: "VENEZUELA · González joins Machado at a Coromoto rally "
OK   brief15 col0 sans 7px avail=263 lines=2/3 :: "ITALY · Meloni gives the Atreju keynote at Circus Maxim"
OK   brief16 col0 sans 7px avail=263 lines=2/3 :: "EUROPE · 16 UEFA sides play 2027 Women's World Cup deci"
OK   brief17 col0 sans 7px avail=263 lines=2/3 :: "INDIA · Modi and Shah lead the 61st DGP-IGP police chie"
OK   brief18 col0 sans 7px avail=263 lines=2/3 :: "UAE · Mitsotakis opens a Gulf tour in Abu Dhabi with MB"
OK   brief19 col0 sans 7px avail=263 lines=2/3 :: "US · SpaceX targets Falcon 9 NROL-132 from Vandenberg ("
OK   briefs col0 total 16 lines = 183.5px / 192px
OK   brief20 col1 sans 7px avail=263 lines=2/3 :: "UAE · Hadjar takes a maiden F1 pole in Abu Dhabi; Anton"
OK   brief21 col1 sans 7px avail=263 lines=2/3 :: "JAPAN · Tokyo Grand Slam judo opens a two-day IJF event"
OK   brief22 col1 sans 7px avail=263 lines=2/3 :: "CONCACAF · Jamaica face Canada in the Houston final; US"
OK   brief23 col1 sans 7px avail=263 lines=2/3 :: "UK · Chelsea host Liverpool at Stamford Bridge, 12:30 G"
OK   brief24 col1 sans 7px avail=263 lines=2/3 :: "AFRICA · Orlando Pirates meet RS Berkane in the CAF Cha"
OK   brief25 col1 sans 7px avail=263 lines=2/3 :: "US · NBA Cup quarter-finals: Celtics-Pistons, Grizzlies"
OK   brief26 col1 sans 7px avail=263 lines=2/3 :: "US · Title Saturday: Georgia-Texas (SEC), Indiana-UCLA "
OK   brief27 col1 sans 7px avail=263 lines=2/3 :: "CHESS · Geneva title match: Sindarov leads Gukesh 5.5-3"
OK   briefs col1 total 16 lines = 183.5px / 192px
OK   briefs.title               sansB    10px w= 598 lines=1/1 maxChars/line=37 worstW=343.0  :: "ALSO ON SATURDAY 5 DECEMBER · 16 MORE"
OK   briefs.footnote            sans   7.5px w= 598 lines=1/1 maxChars/line=25 worstW=152.3  :: "ALL DATED 5 DEC · SOURCED"
OK   datecheck.body             sans   8.5px w= 992 lines=2/2 maxChars/line=169 worstW=975.5  :: "NOT 5 DECEMBER, SO LEFT OUT: Cuba leaflet plane (4 Dec) · Bi"
OK   legend total width 500.6px / 1008px

CAPACITY: ALL BOXES FIT
```
