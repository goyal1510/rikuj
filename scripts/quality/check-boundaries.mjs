import { auditWorkspace } from './workspace-audit.mjs';
const result = await auditWorkspace(process.cwd());
if (result.errors.length) {
  console.error(result.errors.join('\n'));
  process.exitCode = 1;
} else console.log(`Boundary checks passed: ${result.workspaces} workspaces / ${result.modules} source modules; declared imports, exports, layers, cycles, client graph and exact source clones checked.`);
