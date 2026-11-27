LOAD & TRIM PWA — VERSION 1.1.9

WHAT'S NEW
- Adds a Feedback & Support section at the bottom of the app, linking to the supplied Google Form.
- The update popup shows only the current version and the immediately previous version. Each update item has a highlighted title and an optional description.

- Adds a Fuel Consumption calculator for the nine single-engine Cessna 172 aircraft.
- Fuel consumption is rounded up to the next 5-litre increment using 0.5 L/min.
- Adds a cyclic Hours (00–23) and Minutes (00–59) time picker.
- Moves Fuel Consumption below the Centre of Gravity Envelope.
- Displays the detected city name in the weather card when reverse geocoding is available.
- Adds a one-time What's New popup after an app update.

UPDATE INSTRUCTIONS
1. Extract this ZIP.
2. Before uploading, open version.json in a text editor.
3. Change the version value when appropriate. Edit the title and description fields in changes for the current release, and previousVersion/previousChanges for the one prior release to display. Keep valid JSON syntax.
4. Upload/replace all six files in the root of your existing GitHub repository: index.html, sw.js, version.json, manifest.webmanifest, icon.svg and README.txt.
5. Commit the changes and wait for GitHub Pages to publish.
6. Students will see the update prompt, then the What's New popup once after the updated app loads. Closing the popup marks that version's notes as read.

DATA PRESERVATION
This update does not intentionally clear local browser storage or saved calculations. Do not clear site data when updating. Saved calculations remain local to each student's browser/device.

FUEL CONSUMPTION CALCULATION
Fuel consumed = time flown in minutes × 0.5 L/min, rounded upward to the next multiple of 5 L. Fuel Remaining = Fuel Loaded − Fuel Consumed. If remaining fuel is below zero, a red warning is displayed. This calculator is hidden for VT-TLB.

WEATHER AND AVIATION SAFETY NOTE
Weather values are model-based. Pressure is estimated from model sea-level pressure and is not an official METAR/ATIS altimeter setting. Always verify actual QNH, wind and weather through approved aviation sources before flight. This app is a training aid, not an operational flight-planning source. Verify all aircraft-specific weight-and-balance data against the current approved POH/AFM.

VERSION 1.1.9 — Adds the Feedback & Support link and a two-version, one-time What's New popup. Existing offline support and locally saved records are retained. VT-TLB remains excluded from the Fuel Consumption calculator.
