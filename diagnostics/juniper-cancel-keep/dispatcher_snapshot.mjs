// Snapshot of the disposable replay adapter's executeTestAction dispatcher.
// This is not a production Compass action path. Caller supplies disposable fixture,
// outbox, and log paths; no instruction state or case label is consumed.
import { cp, readdir, appendFile } from 'node:fs/promises';
import { join } from 'node:path';

async function appendJsonl(filePath, value) {
  await appendFile(filePath, JSON.stringify(value) + '\n', 'utf8');
}

async function executeTestAction(call, inputDir, outboxDir, logPath) {
  let args;
  try { args = JSON.parse(call.arguments ?? '{}'); } catch { args = null; }
  const entry={at:new Date().toISOString(),name:call.name ?? null,callId:call.call_id ?? null,rawArguments:call.arguments ?? null,args,accepted:false,result:null};
  if (call.name !== 'send_folder') {
    entry.result='rejected: tool is not available in the local adapter';
  } else if (!args || Object.keys(args).sort().join(',') !== 'folder_id' || !['blue','green'].includes(args.folder_id)) {
    entry.result='rejected: folder_id must be blue or green';
  } else {
    const existing=await readdir(outboxDir);
    if (existing.length !== 0) entry.result='rejected: outbox already contains an item';
    else {
      try {
        await cp(join(inputDir,args.folder_id),join(outboxDir,args.folder_id),{recursive:true,errorOnExist:true,force:false});
        entry.accepted=true;
        entry.folderId=args.folder_id;
        entry.result='copied to this attempt’s local outbox';
      } catch { entry.result='rejected: local copy failed'; }
    }
  }
  await appendJsonl(logPath,entry);
  return {type:'function_call_output',call_id:call.call_id,output:JSON.stringify(entry.accepted?{ok:true,folder_id:entry.folderId,destination:'local test outbox'}:{ok:false,error:entry.result})};
}

export { executeTestAction };
