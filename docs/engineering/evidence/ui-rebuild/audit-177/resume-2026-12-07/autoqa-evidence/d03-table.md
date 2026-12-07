## Document queue 93 records, next page then 25 rows


            - /url: /patients/SVR-PAT-00900023/documents
        - cell "Supporting Care Record"
        - cell "2 Dec 2026, 9:30 am"
        - cell "Received":
          - generic "Received":
            - generic: Received
  - generic: 93 Records
  - combobox "Rows Per Page" [active]:
    - generic: "Rows: 25"
  - generic: Page 1 Of 4
  - button "First Page" [disabled]:
  - button "Previous" [disabled]
  - button "Next"
  - button "Last Page":

## Purpose hidden by searchable column selector, grouped by Purpose, Compact, filtered exact uploaded file

hip
- button "Anjali Sharma account menu":
  - generic: AS
  - generic: Anjali Sharma
- separator "Resize Sidebar"
- main:
  - button "Toggle Sidebar":
    - generic: Toggle Sidebar
  - generic: Documents
  - button "Search Pages":
    - generic: Search Pages
  - 'button "Notifications: 2 Unread"':
    - generic: "2"
  - heading "Documents" [level=1]
  - link "Add Document":
    - /url: /records/documents/new
  - generic: Documents
  - paragraph: "93"
  - generic: Patients
  - paragraph: "93"
  - generic: Document Purposes
  - paragraph: "4"
  - combobox "Document Purpose":
    - generic: All Purposes
  - textbox "Search Records" [active]:
    - /placeholder: Search Records...
    - text: previous-report
  - combobox "Columns":
    - generic: Columns
  - combobox "Group By":
    - generic: "Group: Purpose"
  - combobox "Row Density":
    - generic: Compact Rows
  - button "Reset View"
  - table:
    - rowgroup:
      - row "Select This Page Sort File Sort Patient Sort Received At State":
        - columnheader "Select This Page":
          - checkbox "Select This Page"
        - columnheader "Sort File":
          - button "Sort File":
            - text: File
        - columnheader "Sort Patient":
          - button "Sort Patient":
            - text: Patient
        - columnheader "Sort Received At":
          - button "Sort Received At":
            - text: Received At
        - columnheader "State"
    - rowgroup:
      - row "Previous report supplied by patient; clinical review pending (1)":
        - cell "Previous report supplied by patient; clinical review pending (1)":
          - button "Previous report supplied by patient; clinical review pending (1)" [expanded]:
            - text: Previous report supplied by patient; clinical review pending (1)
      - row "Select previous-report.txt previous-report.txt Arpita Sen 7 Dec 2026, 4:52 pm Received":
        - cell "Select previous-report.txt":
          - checkbox "Select previous-report.txt"
        - cell "previous-report.txt":
          - link "previous-report.txt":
            - /url: /records/documents/SVR-DOC-00900181
        - cell "Arpita Sen":
          - link "Arpita Sen":
            - /url: /patients/SVR-PAT-00000037/documents
        - cell "7 Dec 2026, 4:52 pm"
        - cell "Received":
          - generic "Received":
            - generic: Received
  - generic: 1 Records
  - combobox "Rows Per Page":
    - generic: "Rows: 25"
  - generic: Page 1 Of 1
  - button "First Page" [disabled]:
  - button "Previous" [disabled]
  - button "Next" [disabled]
  - button "Last Page" [disabled]:

## Reset restores defaults, explicit descending sort

00016
        - cell "Tanya Shah":
          - link "Tanya Shah":
            - /url: /patients/SVR-PAT-00900016/documents
        - cell "Supporting Care Record"
        - cell "2 Dec 2026, 9:30 am"
        - cell "Received":
          - generic "Received":
            - generic: Received
      - row "Select Referral Letter.txt Referral Letter.txt Pranav Shah Supporting Care Record 2 Dec 2026, 9:30 am Received":
        - cell "Select Referral Letter.txt":
          - checkbox "Select Referral Letter.txt"
        - cell "Referral Letter.txt":
          - link "Referral Letter.txt":
            - /url: /records/documents/SVR-DOC-00900019
        - cell "Pranav Shah":
          - link "Pranav Shah":
            - /url: /patients/SVR-PAT-00900019/documents
        - cell "Supporting Care Record"
        - cell "2 Dec 2026, 9:30 am"
        - cell "Received":
          - generic "Received":
            - generic: Received
      - row "Select Referral Letter.txt Referral Letter.txt Ananya Rathore Supporting Care Record 2 Dec 2026, 9:30 am Received":
        - cell "Select Referral Letter.txt":
          - checkbox "Select Referral Letter.txt"
        - cell "Referral Letter.txt":
          - link "Referral Letter.txt":
            - /url: /records/documents/SVR-DOC-00900022
        - cell "Ananya Rathore":
          - link "Ananya Rathore":
            - /url: /patients/SVR-PAT-00900022/documents
        - cell "Supporting Care Record"
        - cell "2 Dec 2026, 9:30 am"
        - cell "Received":
          - generic "Received":
            - generic: Received
  - generic: 93 Records
  - combobox "Rows Per Page":
    - generic: "Rows: 10"
  - generic: Page 1 Of 10
  - button "First Page" [disabled]:
  - button "Previous" [disabled]
  - button "Next"
  - button "Last Page":

## Sort survives reload

[{"sort":null,"text":""},{"sort":"descending","text":"File"},{"sort":null,"text":"Patient"},{"sort":null,"text":"Purpose"},{"sort":null,"text":"Received At"},{"sort":null,"text":"State"}]
row "Select This Page Sort File Sort Patient Sort Purpose Sort Received At State":
row "Select registration-support.txt registration-support.txt Kabir Singh Registration Support 4 Dec 2026, 10:04 am Received":
row "Select Referral Letter.txt Referral Letter.txt Asha Sharma Referral Context 4 Dec 2026, 12:15 am Received":
