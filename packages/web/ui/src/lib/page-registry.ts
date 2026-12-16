/** Sidebar display convention only. Never apply this to stored names or page metadata. */
export const formatSidebarLabel = (label: string) =>
  label.replace(/\band\b/gi, "&");

/** Declarative display contracts. These never grant server-side record access. */
export type PageDefinition = {
  readonly title: string;
  /** Concise navigation text; full titles, metadata and routes remain independent. */
  readonly sidebarLabel?: string;
  /** Short domain label for related-record links; distinct from a page or version heading. */
  readonly recordLabel?: string;
  readonly path: string;
  readonly parent?: string;
  readonly breadcrumb?: string;
  readonly layout: "standalone" | "workspace";
  readonly pattern:
    "blank" | "reference" | "dashboard" | "list" | "detail" | "form";
  readonly availability: "enabled" | "development" | "planned" | "coming-soon";
  readonly navigation?: {
    readonly group: string;
    readonly order: number;
    readonly icon: string;
  };
  readonly access?: {
    readonly allOf?: readonly string[];
    readonly anyOf?: readonly string[];
    /** A permitted query preset is separate from the underlying read capability. */
    readonly preset?: string;
  };
  readonly module?: string;
  readonly content?: {
    readonly width: "standard" | "wide" | "full";
    readonly density: "comfortable" | "compact";
  };
  readonly actions?: readonly string[];
  readonly viewPreferenceKey?: string;
  /** One record-family owner; descendants inherit its contextual navigation. Display metadata only. */
  readonly recordNavigation?: {
    readonly family: string;
    readonly parameter: string;
    readonly index: string | readonly string[];
    readonly groups?: readonly {
      readonly key: string;
      readonly title: string;
      readonly icon: string;
    }[];
    readonly sections: readonly {
      readonly page: string;
      readonly icon: string;
      readonly group?: string;
    }[];
  };
};

/** Legacy redirects share destination display restrictions without adding a second navigation item or copying record actions. */
export function createLegacyPage<
  const Path extends string,
  const Parent extends string,
>(destination: PageDefinition, parent: Parent, path: Path) {
  return {
    title: destination.title,
    path,
    parent,
    layout: destination.layout,
    pattern: "blank" as const,
    availability: destination.availability,
    module: destination.module,
    access: destination.access,
  };
}

type ParameterNames<Path extends string> =
  Path extends `${string}[${infer Key}]${infer Rest}`
    ? Key | ParameterNames<Rest>
    : never;
type PathArguments<Path extends string> = [ParameterNames<Path>] extends [never]
  ? [parameters?: never]
  : [parameters: Record<ParameterNames<Path>, string>];
export type DisplayContext = {
  readonly development?: boolean;
  readonly capabilities: ReadonlySet<string>;
  readonly modules: ReadonlySet<string>;
  readonly presets?: ReadonlySet<string>;
};

const parameter = /^\[([A-Za-z][A-Za-z0-9_]*)\]$/;
const segments = (path: string) =>
  path === "/" ? [] : path.slice(1).split("/");
const names = (path: string) =>
  segments(path).flatMap((segment) => parameter.exec(segment)?.[1] ?? []);

function validParameter(value: unknown): value is string {
  return (
    typeof value === "string" &&
    Boolean(value.trim()) &&
    value !== "." &&
    value !== ".." &&
    !/\p{Cc}/u.test(value)
  );
}

function pathFor(
  definition: PageDefinition,
  values: Record<string, string> = {},
) {
  const expected = names(definition.path);
  if (Object.keys(values).some((key) => !expected.includes(key)))
    throw new Error("Unexpected route parameter");
  return (
    "/" +
    segments(definition.path)
      .map((segment) => {
        const name = parameter.exec(segment)?.[1];
        if (!name) return segment;
        const value = values[name];
        if (!validParameter(value))
          throw new Error(`Missing or invalid route parameter: ${name}`);
        return encodeURIComponent(value);
      })
      .join("/")
  );
}

export function createPageRegistry<
  const Definitions extends Record<string, PageDefinition>,
>(definitions: Definitions, applicationTitle: string) {
  type Key = Extract<keyof Definitions, string>;
  type NavigationKey = {
    [K in Key]: Definitions[K] extends { readonly navigation: object }
      ? K
      : never;
  }[Key];
  const pages = Object.fromEntries(
    Object.entries(definitions).map(([key, value]) => [
      key,
      Object.freeze({ ...value }),
    ]),
  ) as Definitions;
  Object.freeze(pages);
  const entries = Object.entries(pages) as [Key, PageDefinition][];
  const shapes = new Set<string>();
  for (const [key, page] of entries) {
    if (
      !page.title.trim() ||
      !page.path.startsWith("/") ||
      /[?#]/.test(page.path) ||
      (page.path !== "/" && page.path.endsWith("/"))
    )
      throw new Error(`Invalid page definition: ${key}`);
    const parts = segments(page.path);
    if (
      parts.some(
        (part) =>
          !part ||
          part === "." ||
          part === ".." ||
          (/[\[\]]/.test(part) && !parameter.test(part)),
      )
    )
      throw new Error(`Unsupported route pattern: ${key}`);
    const parameters = names(page.path);
    if (parameters.length && page.navigation)
      throw new Error(`Record routes cannot be global navigation: ${key}`);
    if (new Set(parameters).size !== parameters.length)
      throw new Error(`Repeated route parameter: ${key}`);
    const shape = parts
      .map((part) => (parameter.test(part) ? "[]" : part))
      .join("/");
    if (shapes.has(shape))
      throw new Error(`Duplicate or ambiguous route: ${key}`);
    shapes.add(shape);
    if (page.parent && !Object.hasOwn(pages, page.parent))
      throw new Error(`Unknown page parent: ${key}`);
    const visited = new Set<string>([key]);
    let parent = page.parent;
    while (parent) {
      if (visited.has(parent)) throw new Error(`Page parent cycle: ${key}`);
      visited.add(parent);
      parent = pages[parent]?.parent;
    }
    if (page.recordNavigation) {
      const record = page.recordNavigation;
      if (!record.family.trim() || !parameters.includes(record.parameter))
        throw new Error(`Invalid record navigation parameter: ${key}`);
      const indexes =
        typeof record.index === "string" ? [record.index] : record.index;
      if (
        !indexes.length ||
        new Set(indexes).size !== indexes.length ||
        indexes.some(
          (index) =>
            !Object.hasOwn(pages, index) || names(pages[index]!.path).length,
        )
      )
        throw new Error(`Invalid record directory: ${key}`);
      const groupKeys = (record.groups ?? []).map((group) => group.key);
      if (
        new Set(groupKeys).size !== groupKeys.length ||
        (record.groups ?? []).some(
          (group) =>
            !group.key.trim() || !group.title.trim() || !group.icon.trim(),
        )
      )
        throw new Error(`Invalid record navigation groups: ${key}`);
      if (
        record.sections.some(
          (section) =>
            section.group !== undefined && !groupKeys.includes(section.group),
        )
      )
        throw new Error(`Unknown record navigation group: ${key}`);
      const sectionKeys = record.sections.map((item) => item.page);
      if (
        !sectionKeys.includes(key) ||
        new Set(sectionKeys).size !== sectionKeys.length
      )
        throw new Error(`Invalid record sections: ${key}`);
      for (const section of record.sections) {
        const target = pages[section.page];
        if (!target || !names(target.path).includes(record.parameter))
          throw new Error(
            `Invalid record section route: ${key}/${section.page}`,
          );
        let ancestor: string | undefined = section.page;
        const seen = new Set<string>();
        while (ancestor && ancestor !== key && !seen.has(ancestor)) {
          seen.add(ancestor);
          ancestor = pages[ancestor]?.parent;
        }
        if (ancestor !== key)
          throw new Error(
            `Record section is outside its owner: ${section.page}`,
          );
      }
    }
  }
  function get<K extends Key>(key: K): Definitions[K] {
    if (!Object.hasOwn(pages, key)) throw new Error(`Unknown page: ${key}`);
    return pages[key];
  }
  function isVisible(key: Key, context: DisplayContext) {
    const page: PageDefinition = get(key);
    if (
      page.availability === "planned" ||
      (page.availability === "development" && !context.development)
    )
      return false;
    if (page.module && !context.modules.has(page.module)) return false;
    if (
      page.access?.preset !== undefined &&
      !context.presets?.has(page.access.preset)
    )
      return false;
    if (
      page.access?.allOf &&
      !page.access.allOf.every((capability) =>
        context.capabilities.has(capability),
      )
    )
      return false;
    if (
      page.access?.anyOf &&
      !page.access.anyOf.some((capability) =>
        context.capabilities.has(capability),
      )
    )
      return false;
    return true;
  }
  // Specific literal segments take precedence, independent of declaration order.
  const matchOrder = [...entries].sort(([, a], [, b]) => {
    const left = segments(a.path),
      right = segments(b.path);
    for (let i = 0; i < Math.max(left.length, right.length); i++) {
      const difference =
        Number(parameter.test(left[i] ?? "")) -
        Number(parameter.test(right[i] ?? ""));
      if (difference) return difference;
    }
    return 0;
  });
  return {
    get,
    pages() {
      return entries.map(([key, page]) => ({ ...page, key })) as Array<
        PageDefinition & { key: Key }
      >;
    },
    build<K extends Key>(
      key: K,
      ...args: PathArguments<Definitions[K]["path"]>
    ) {
      return pathFor(get(key), args[0]);
    },
    recordLabel(key: Key) {
      const page: PageDefinition = get(key);
      return page.recordLabel ?? page.title;
    },
    sidebarLabel(key: Key, fallback?: string) {
      const page: PageDefinition = get(key);
      return formatSidebarLabel(page.sidebarLabel ?? fallback ?? page.title);
    },
    browserTitle(key: Key) {
      const title = get(key).title;
      return title === applicationTitle
        ? title
        : `${title} | ${applicationTitle}`;
    },
    match(pathname: string) {
      if (!pathname.startsWith("/") || pathname.startsWith("//"))
        return undefined;
      const clean = pathname.split(/[?#]/, 1)[0]!.replace(/\/$/, "") || "/";
      let incoming: string[];
      try {
        incoming = segments(clean).map(decodeURIComponent);
      } catch {
        return undefined;
      }
      for (const [key, page] of matchOrder) {
        const parts = segments(page.path);
        if (parts.length !== incoming.length) continue;
        const params: Record<string, string> = {};
        const matches = parts.every((part, index) => {
          const name = parameter.exec(part)?.[1];
          if (!name) return part === incoming[index];
          const value = incoming[index]!;
          if (!validParameter(value)) return false;
          params[name] = value;
          return true;
        });
        if (matches) return { key, params };
      }
      return undefined;
    },
    breadcrumbs(
      key: Key,
      values: Record<string, string> = {},
      labels: Partial<Record<Key, string>> = {},
    ) {
      const chain: Key[] = [];
      let current: Key | undefined = key;
      while (current) {
        chain.unshift(current);
        current = get(current).parent as Key | undefined;
      }
      return chain.map((item) => {
        const page: PageDefinition = get(item);
        const parameters = Object.fromEntries(
          names(page.path)
            .filter((name) => values[name] !== undefined)
            .map((name) => [name, values[name]!]),
        );
        let path: string | null;
        try {
          path = pathFor(page, parameters);
        } catch {
          path = null;
        }
        return {
          key: item,
          title: labels[item] ?? page.breadcrumb ?? page.title,
          path,
        };
      });
    },
    isVisible,
    /** Resolve navigation from the current route and metadata, without reading or granting record data. */
    recordNavigation(
      key: Key,
      values: Record<string, string>,
      context: DisplayContext,
    ) {
      if (!isVisible(key, context)) return undefined;
      const chain: Key[] = [];
      let current: Key | undefined = key;
      while (current) {
        chain.push(current);
        const definition: PageDefinition = get(current);
        if (definition.recordNavigation) {
          const record = definition.recordNavigation;
          const recordId = values[record.parameter];
          if (!validParameter(recordId) || !isVisible(current, context))
            return undefined;
          const sectionForRoute = chain.find((ancestor) =>
            record.sections.some((section) => section.page === ancestor),
          );
          const routeTitle: PageDefinition = get(key);
          if (
            names(routeTitle.path).some((name) => !validParameter(values[name]))
          )
            return undefined;
          const buildSection = (sectionKey: string) => {
            const section: PageDefinition = get(sectionKey as Key);
            return pathFor(
              section,
              Object.fromEntries(
                names(section.path).map((name) => [name, values[name]!]),
              ),
            );
          };
          const indexes =
            typeof record.index === "string" ? [record.index] : record.index;
          const directory = indexes.find((index) =>
            isVisible(index as Key, context),
          );
          return {
            pageKey: key,
            parameters: Object.fromEntries(
              names(routeTitle.path).map((name) => [name, values[name]!]),
            ),
            family: record.family,
            recordId,
            ownerKey: current,
            ownerHref: buildSection(current),
            sectionTitle: routeTitle.breadcrumb ?? routeTitle.title,
            directory: directory
              ? {
                  title: get(directory as Key).title,
                  href: pathFor(get(directory as Key)),
                }
              : undefined,
            groups: (record.groups ?? []).filter((group) =>
              record.sections.some(
                (section) =>
                  section.group === group.key &&
                  isVisible(section.page as Key, context),
              ),
            ),
            sections: record.sections
              .filter((section) => isVisible(section.page as Key, context))
              .map((section) => {
                const target: PageDefinition = get(section.page as Key);
                return {
                  key: section.page as Key,
                  title: target.breadcrumb ?? target.title,
                  href: buildSection(section.page),
                  icon: section.icon,
                  active: section.page === sectionForRoute,
                  ...(section.group ? { group: section.group } : {}),
                };
              }),
          };
        }
        current = definition.parent as Key | undefined;
      }
      return undefined;
    },
    /** Select one closest visible sidebar destination, even when several ancestors are also navigation entries. */
    navigationOwner(key: Key, context: DisplayContext): Key | undefined {
      let current: Key | undefined = key;
      while (current) {
        const page: PageDefinition = get(current);
        if (page.navigation && isVisible(current, context)) return current;
        current = page.parent as Key | undefined;
      }
      return undefined;
    },
    navigation(context: DisplayContext) {
      return entries
        .filter(([key, page]) => page.navigation && isVisible(key, context))
        .sort(([, a], [, b]) => a.navigation!.order - b.navigation!.order)
        .map(([key, page]) => ({ ...page, key })) as Array<
        PageDefinition & {
          key: NavigationKey;
          navigation: NonNullable<PageDefinition["navigation"]>;
        }
      >;
    },
  };
}

type PageGroup = Readonly<Record<string, PageDefinition>>;
type MergedPageGroups<Groups extends readonly PageGroup[]> =
  Groups extends readonly [
    infer First extends PageGroup,
    ...infer Rest extends readonly PageGroup[],
  ]
    ? First & MergedPageGroups<Rest>
    : Record<never, never>;
/** Combine domain metadata once; duplicate page keys are errors rather than silent spread overwrites. */
export function composePageDefinitions<
  const Groups extends readonly PageGroup[],
>(...groups: Groups): MergedPageGroups<Groups> {
  const definitions: Record<string, PageDefinition> = Object.create(null);
  for (const group of groups)
    for (const [key, value] of Object.entries(group)) {
      if (Object.hasOwn(definitions, key))
        throw new Error("Duplicate page key: " + key);
      definitions[key] = value;
    }
  return Object.freeze(definitions) as MergedPageGroups<Groups>;
}
