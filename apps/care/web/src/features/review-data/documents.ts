import type { ReviewStates, ReviewPerson } from "./model";
import { reviewAt, reviewId, scopeOf } from "./model";
import { reviewDocumentKey, reviewDocumentText } from "./document-content";

export function addDocuments(states: ReviewStates, people: ReviewPerson[]) {
  for (const person of people)
    states.documentStore.documents.push({
      ...scopeOf(person),
      publicId: reviewId("DOC", person.index, person.organizationId),
      patientId: person.publicId,
      name: ["Referral Letter.txt", "Care Summary.txt", "Previous Report.txt"][
        person.index % 3
      ]!,
      type: "text/plain",
      size: new TextEncoder().encode(reviewDocumentText).length,
      hash: "988817d8af0a80567414c5314d3297ac11188ac374e3d3e407148772d8717f8a",
      purpose: "Supporting Care Record",
      at: reviewAt,
      actorId: "administrator",
      blobKey: reviewDocumentKey,
      commandId: reviewId("UPLOAD", person.index, person.organizationId),
    });
}
