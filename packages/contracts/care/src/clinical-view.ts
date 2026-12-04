/** Read-only UI projections for fictional local clinical work. Not production persistence schemas. */
export type NoteVersionView = {
  publicId: string;
  version: number;
  bodyText: string;
  kind: "consultation" | "addendum";
  reason?: string;
  previousVersionId?: string;
  authorId: string;
  authoredAt: string;
  attestation?: { actorId: string; at: string };
};
export type ConsultationView = {
  publicId: string;
  organizationId: string;
  facilityId: string;
  patientId: string;
  attendanceId: string;
  clinicianId: string;
  startedAt: string;
  notes: NoteVersionView[];
};
