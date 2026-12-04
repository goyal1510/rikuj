import type { ReviewStates, ReviewPerson } from "./model";
import { reviewAt, reviewDate, reviewId, scopeOf } from "./model";

const firstNames = [
  "Aarav",
  "Ananya",
  "Ishaan",
  "Diya",
  "Vihaan",
  "Saanvi",
  "Aditya",
  "Riya",
  "Arjun",
  "Anika",
  "Rohan",
  "Mira",
  "Kunal",
  "Ira",
  "Nikhil",
  "Tanya",
  "Dev",
  "Naina",
  "Pranav",
  "Sana",
];
const lastNames = [
  "Shah",
  "Rathore",
  "Bansal",
  "Menon",
  "Saxena",
  "Chauhan",
  "Kulkarni",
  "Deshmukh",
  "Sethi",
  "Malik",
  "Verma",
  "Pillai",
];

export function addPatients(states: ReviewStates): ReviewPerson[] {
  const people: ReviewPerson[] = Array.from({ length: 180 }, (_, index) => ({
    publicId: reviewId("PAT", index, index < 150 ? "savera" : "riverbend"),
    recordedName: `${firstNames[index % firstNames.length]} ${lastNames[Math.floor(index / firstNames.length)]}`,
    organizationId: index < 150 ? "savera" : "riverbend",
    facilityId: index < 90 ? "north" : index < 150 ? "hospital" : "riverbend",
    index,
  }));
  for (const person of people) {
    states.patientStore.patients.push({
      revision: 1,
      publicId: person.publicId,
      organizationId: person.organizationId,
      facilityIds: [person.facilityId],
      recordedName: person.recordedName,
      dateOfBirth:
        person.index % 11 === 0
          ? undefined
          : `${1970 + (person.index % 35)}-${String(1 + (person.index % 12)).padStart(2, "0")}-12`,
      sourceGenderText: person.index % 2 ? "Female" : "Male",
      preferredLanguageText: person.index % 3 ? "Hindi" : "English",
      addressText: `${10 + person.index}, ${["Park Road", "Shanti Nagar", "Garden Enclave", "Civil Lines"][person.index % 4]!}, Jaipur`,
      registrationStatus:
        person.index % 9 === 0
          ? "needs_review"
          : person.index % 17 === 0
            ? "provisional"
            : "registered",
      contactPhone:
        person.index % 5
          ? `+91 90000 ${String(40000 + person.index)}`
          : undefined,
      contactPurpose: person.index % 5 ? "Patient Contact" : undefined,
      relatedPeople:
        person.index % 3
          ? []
          : [
              {
                recordedName: `${firstNames[(person.index + 5) % firstNames.length]} ${lastNames[Math.floor(person.index / firstNames.length)]}`,
                relationshipText: "Family Member",
                purpose: "Accompanying Person Contact",
              },
            ],
      createdAt: reviewAt,
      updatedAt: reviewAt,
    });
    states.patientStore.history.push({
      publicId: person.publicId,
      revision: 1,
      actorId: "administrator",
      at: reviewAt,
      action: "registered",
    });
    const scope = scopeOf(person),
      appointmentId = reviewId("APT", person.index, person.organizationId);
    const time = `${String(9 + Math.floor((person.index % 28) / 4)).padStart(2, "0")}:${String((person.index % 4) * 15).padStart(2, "0")}`;
    states.schedulingStore.appointments.push({
      ...scope,
      publicId: appointmentId,
      patientId: person.publicId,
      service: [
        "General Consultation",
        "Dental Consultation",
        "Follow-Up Consultation",
      ][person.index % 3]!,
      clinicianId: "doctor",
      localDate: person.index % 5 === 0 ? "2026-12-03" : reviewDate,
      localTime: time,
      timezone: "Asia/Kolkata",
      revision: 1,
      state: person.index % 13 === 0 ? "cancelled" : "confirmed",
      changes: [
        { at: reviewAt, actorId: "administrator", kind: "confirmed" },
        ...(person.index % 13 === 0
          ? [
              {
                at: reviewAt,
                actorId: "administrator",
                kind: "cancelled" as const,
                reason: "Patient Requested Another Day",
              },
            ]
          : []),
      ],
    });
    if (person.index % 5 !== 0 && person.index % 13 !== 0) {
      states.schedulingStore.attendances.push({
        ...scope,
        publicId: reviewId("ATT", person.index, person.organizationId),
        patientId: person.publicId,
        appointmentId: person.index % 4 ? appointmentId : undefined,
        entryRoute: person.index % 4 ? "booked" : "walk_in",
        recordedAt: reviewAt,
        recordedBy: "administrator",
        destination: "General Consultation",
        clinicianId: "doctor",
        routedAt: reviewAt,
        routedBy: "administrator",
      });
    }
  }
  return people;
}
