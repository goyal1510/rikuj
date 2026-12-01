import {mkdtemp,mkdir,writeFile,copyFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {withLocalMaintenance} from '@rikuj/database/local-maintenance';
import {runLocalMigrations} from '@rikuj/database/migrations';
import {localDatabaseUrl} from './local-stack.mjs';
import {checkMigrationFiles} from './migration-files.mjs';

/** Owns only a newly created scratch DB. Refuses any existing database with this name. */
export async function withProofDatabase(beforeGuards,afterGuards) {
  const connection=localDatabaseUrl();const target=new URL(connection);target.pathname='/rikuj_replay_verification';
  const folder=await mkdtemp(path.join(tmpdir(),'rikuj-pre-guard-proof-'));let created=false;
  try {
    const {journal}=await checkMigrationFiles();await mkdir(path.join(folder,'meta'));
    await writeFile(path.join(folder,'meta/_journal.json'),JSON.stringify({...journal,entries:journal.entries.slice(0,3)}));
    for(const entry of journal.entries.slice(0,3))await copyFile('drizzle/'+entry.tag+'.sql',path.join(folder,entry.tag+'.sql'));
    await withLocalMaintenance(connection,async q=>{
      if((await q`select 1 from pg_database where datname='rikuj_replay_verification'`).length)throw Error('Existing proof database; refusing deletion');
      await q.unsafe('CREATE DATABASE rikuj_replay_verification OWNER rikuj_owner TEMPLATE template0');created=true;
    });
    await runLocalMigrations(target.href,'apply','rikuj_replay_verification',folder);
    const state=await withLocalMaintenance(target.href,beforeGuards,'rikuj_replay_verification');
    await runLocalMigrations(target.href,'apply','rikuj_replay_verification');
    return await afterGuards(target.href,state);
  } finally {
    if(created)await withLocalMaintenance(connection,q=>q.unsafe('DROP DATABASE rikuj_replay_verification'));
    await rm(folder,{recursive:true,force:true});
  }
}
