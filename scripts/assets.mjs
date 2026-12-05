import {writeFile,mkdir} from 'node:fs/promises';
await mkdir('public/images',{recursive:true});
const photos={team:'photo-1559839734-2b71ea197ec2',interior:'photo-1519494026892-80bbd2d6fd0d',care:'photo-1576091160550-2173dba999ef',diagnostics:'photo-1584982751601-97dcc096659c',wellness:'photo-1506126613408-eca07ce68773'};
await Promise.all(Object.entries(photos).map(async([name,id])=>{const r=await fetch('https://images.unsplash.com/'+id+'?auto=format&fit=crop&w=1400&q=82');if(!r.ok)throw Error(name+': '+r.status);await writeFile('public/images/'+name+'.jpg',Buffer.from(await r.arrayBuffer()));console.log(name+' downloaded');}));
