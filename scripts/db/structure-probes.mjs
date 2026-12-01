// Physical constraint probes use rollback-only fabricated tuples, never Auth identities.
const probeId = '019b0000-0000-7000-8000-000000000001';
const quote = name => '"'+name.replaceAll('"','""')+'"';
const tableName = name => name.split('.').map(quote).join('.');

function tuple(table, overrides = {}) {
  const data = {};
  for (const column of table.columns) {
    if (column.nullable) continue;
    const { name, type } = column;
    if (type === 'uuid') data[name] = probeId;
    else if (type === 'text') data[name] = name === 'reference_kind_key' ? table.name : name === 'public_id' ? 'SYS-PROBE-00000001' : 'structural-probe';
    else if (type.startsWith('timestamptz')) data[name] = '2026-12-01T08:00:00.000000Z';
    else if (type === 'date') data[name] = '2026-12-01';
    else if (type === 'bytea') data[name] = Buffer.alloc(32, 1);
    else if (type === 'text[]') data[name] = ['structural-probe'];
    else if (type === 'jsonb') data[name] = '{}';
    else if (type === 'boolean') data[name] = false;
    else data[name] = '1';
  }
  return { ...data, ...overrides };
}
async function insert(sql, table, overrides) {
  const row = tuple(table, overrides); const names = Object.keys(row);
  await sql.unsafe('INSERT INTO '+tableName(table.name)+' ('+names.map(quote).join(',')+') VALUES ('+names.map((_, i) => '$'+(i+1)).join(',')+')', Object.values(row));
}

export async function physicalProbes(client, tables) {
  const party = tables.find(t => t.name === 'organisation.parties');
  const finding = tables.find(t => t.name === 'clinical.findings');
  let checks = 0;
  const cases = [
    [party, { id: '00000000-0000-4000-8000-000000000001' }],
    [party, { public_sequence: '0' }],
    [party, { created_at: 'infinity', updated_at: 'infinity' }],
    [finding, { value_decimal: 'NaN' }],
  ];
  let probe = 0;
  for (const [table, overrides] of cases) {
    probe++;
    let diagnostic;
    let rejected = false;
    try { await client.begin(async sql => { await sql.unsafe('SET CONSTRAINTS ALL DEFERRED'); await insert(sql, table, overrides); throw new Error('Expected physical rejection'); }); }
    catch (error) { rejected = error.code === '23514'; diagnostic = { code: error.code, constraint: error.constraint_name }; }
    if (!rejected) throw Object.assign(new Error('Physical invalid-value probe failed'), { verificationStage: 'invalid-value-'+probe, verificationDetail: diagnostic });
    checks++;
  }
  let fk = false;
  try {
    await client.begin(async sql => {
      await sql.unsafe('SET CONSTRAINTS ALL DEFERRED'); await insert(sql, party, {});
      const target = party.foreign_keys.find(f => f.columns.length === 1 && f.columns[0] === 'created_by');
      await sql.unsafe('SET CONSTRAINTS '+quote('organisation')+'.'+quote(target.name)+' IMMEDIATE');
      throw new Error('Expected actor FK rejection');
    });
  } catch (error) { fk = error.code === '23503'; }
  if (!fk) throw Object.assign(new Error('Actor foreign-key probe failed'), { verificationStage: 'actor-fk' });
  const sentinel = new Error('ROLLBACK_PROBE');
  let hidden = false;
  try {
    await client.begin(async sql => {
      await sql.unsafe('SET CONSTRAINTS ALL DEFERRED'); await insert(sql, party, {});
      const [ownerRow] = await sql`select count(*)::integer as count from organisation.parties`;
      if (ownerRow.count !== 1) throw new Error('Rollback-only RLS fixture missing');
      await sql.unsafe('SET LOCAL ROLE rikuj_owner');
      await sql.unsafe('GRANT USAGE ON SCHEMA organisation TO rikuj_runtime');
      await sql.unsafe('GRANT SELECT ON organisation.parties TO rikuj_runtime');
      await sql.unsafe('RESET ROLE');
      await sql.unsafe('SET LOCAL ROLE rikuj_runtime');
      const [row] = await sql`select count(*)::integer as count from organisation.parties`;
      hidden = row.count === 0;
      throw sentinel;
    });
  } catch (error) { if (error !== sentinel) throw error; }
  if (!hidden) throw new Error('Default-deny RLS did not hide rollback-only row');
  const [permission] = await client`select has_schema_privilege('rikuj_runtime','organisation','USAGE') as allowed`;
  if (permission.allowed) throw new Error('Probe privilege leaked after rollback');
  return { invalidValueRejections: checks, actorForeignKeyRejection: true, defaultDenyRlsWithUncommittedRow: true, rollbackPreservedPrivileges: true };
}
