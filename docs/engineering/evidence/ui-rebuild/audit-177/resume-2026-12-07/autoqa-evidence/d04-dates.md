## Invalid URL start date has explicit error and no dated patient-flow metrics

 [level=1]
  - heading "Patient Flow" [level=2]
  - generic: From
  - textbox "From"
  - generic: Through
  - textbox "Through": 2026-12-08
  - button "Apply Range"
  - alert:
    - paragraph: Enter A Valid Start Date
  - paragraph: Asia/Kolkata
  - heading "Current Work Backlog" [level=2]
  - generic: Open Follow-Up Records
  - paragraph:
    - link "43 Open Follow-Up Records — Open Report":
      - /url: /reports/work?cohort=open_followup
      - text: "43"
      - generic: Open Follow-Up Records — Open Report
  - button "Definition For Open Follow-Up Records": Definition
  - generic: Awaiting Follow-Up Acceptance
  - paragraph:
    - link "29 Awaiting Follow-Up Acceptance — Open Report":
      - /url: /reports/work?cohort=proposed
      - text: "29"
      - generic: Awaiting Follow-Up Acceptance — Open Report
  - button "Definition For Awaiting Follow-Up Acceptance": Definition
  - generic: Deferred Follow-Up Records
  - paragraph:
    - link "0 Deferred Follow-Up Records — Open Report":
      - /url: /reports/work?cohort=deferred
      - text: "0"
      - generic: Deferred Follow

## Back restores7–8Dec valid range and cohort counts
URL: http://localhost:3191/reports/overview?from=2026-12-07&through=2026-12-08
 [level=1]
  - heading "Patient Flow" [level=2]
  - generic: From
  - textbox "From": 2026-12-07
  - generic: Through
  - textbox "Through": 2026-12-08
  - button "Apply Range"
  - paragraph: Asia/Kolkata
  - generic: Confirmed Appointments
  - paragraph:
    - link "0 Confirmed Appointments — Open Report":
      - /url: /reports/patient-flow?from=2026-12-07&through=2026-12-08&cohort=appointments
      - text: "0"
      - generic: Confirmed Appointments — Open Report
  - button "Definition For Confirmed Appointments": Definition
  - generic: Recorded Arrivals
  - paragraph:
    - link "1 Recorded Arrivals — Open Report":
      - /url: /reports/patient-flow?from=2026-12-07&through=2026-12-08&cohort=arrivals
      - text: "1"
      - generic: Recorded Arrivals — Open Report
  - button "Definition For Recorded Arrivals": Definition
  - generic: Consultations Started
  - paragraph:
    - link "1 Consultations Started — Open Report":
      - /url: /reports/patient-flow?from=2026-12-07&through=2026-12-08&cohort=consultations
      - text: "1"
      - generic: Consultations Started — Open Report
  - button "Definition For Consultations Started": Definition
  - generic: Unsigned Latest Notes
  - paragraph:
    - link "0 Unsigned Latest Notes — Open Report":
      - /url: /reports/patient-flow?from=2026-12-07&through=2026-12-08&cohort=unsigned
      - text: "0"
      - generic: Unsigned Latest Notes — Open Report
  - button "Definition For Unsigned Latest Notes": Definition
  - link "Open Report":
    - /url: /reports/patient-flow?from=2026-12-07&through=2026-12-08&cohort=all
  - he

## Reversed range explicit error

 [level=1]
  - heading "Patient Flow" [level=2]
  - generic: From
  - textbox "From": 2026-12-09
  - generic: Through
  - textbox "Through": 2026-12-08
  - button "Apply Range" [active]
  - alert:
    - paragraph: End Date Must Not Precede Start Date
  - paragraph: Asia/Kolkata
  - status: Showing 07 Dec 2026 – 08 Dec 2026; Apply Range To Use Selection
  - generic: Confirmed Appointments
  - paragraph:
    - link "0 Confirmed Appointments — Open Report":
      - /url: /reports/patient-flow?from=2026-12-07&through=2026-12-08&cohort=appointments
      - text: "0"
      - generic: Confirmed Appointments — Open Report
  - button "Definition For Confirmed Appointments": Definition
  - generic: Re
