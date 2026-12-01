# Patient access foundation

Status: organised research and proposed design; not implemented software. Use the [active checklist](../../product/implementation-checklist.md) for delivery status.

- [Registration, booking, walk-in and arrival flow](registration/README.md)
- [Patient and local-registration model](registration/entities/patient.md)
- [Request, attendance and handoff concepts](registration/entities/request-arrival-and-handoff.md)
- [Source field mappings](registration/field-mappings.md)
- [Contacts, identifiers and related-person dictionary](contact-and-identifier-dictionary.md)
- [Patient/appointment/attendance field definitions](../clinical-care/dictionary/people-and-access.md)

## Selected physical mapping

[Patient tables](../../architecture/database/tables/patient.md) preserve issuer-local registration/current particulars plus immutable revisions and related people. [Identity/contact tables](../../architecture/database/tables/identity.md) and [scheduling](../../architecture/database/tables/scheduling.md) supply purpose-specific holders, ranked requested dates, actual appointments and arrival. No database objects exist yet.
