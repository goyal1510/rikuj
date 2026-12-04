import {
  createPageRegistry,
  composePageDefinitions,
} from "../../packages/web/ui/src/lib/page-registry";

const base = {
  layout: "workspace",
  pattern: "detail",
  availability: "enabled",
} as const;
const pages = createPageRegistry(
  {
    list: { ...base, title: "Patients", path: "/patients" },
    detail: { ...base, title: "Patient", path: "/patients/[patient]/detail" },
    nested: {
      ...base,
      title: "Document",
      path: "/patients/[patient]/documents/[document]",
    },
  },
  "Rikuj",
);

pages.build("list");
pages.build("detail", { patient: "PAT-1" });
pages.build("nested", { patient: "PAT-1", document: "DOC-1" });
// @ts-expect-error Unknown page identity must fail before runtime.
pages.build("missing");
// @ts-expect-error A parameter route requires its values.
pages.build("detail");
// @ts-expect-error Parameter names derive from the literal route pattern.
pages.build("detail", { patientId: "PAT-1" });
// @ts-expect-error Static pages cannot accept record parameters.
pages.build("list", { patient: "PAT-1" });
// @ts-expect-error All nested route parameters are required.
pages.build("nested", { patient: "PAT-1" });

const domainPages = createPageRegistry(
  composePageDefinitions(
    { list: { ...base, title: "Records", path: "/records" } },
    { detail: { ...base, title: "Record", path: "/records/[record]" } },
  ),
  "Rikuj",
);
domainPages.build("detail", { record: "REC-1" });
// @ts-expect-error Domain composition must preserve required literal parameters.
domainPages.build("detail");
// @ts-expect-error Domain composition must not widen page keys to arbitrary strings.
domainPages.build("unknown");
// @ts-expect-error A composed static page still cannot accept record parameters.
domainPages.build("list", { record: "REC-1" });
