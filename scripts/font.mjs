import {mkdir,writeFile} from 'node:fs/promises';
await mkdir('public/fonts',{recursive:true});const r=await fetch('https://fonts.gstatic.com/s/manrope/v23/xn7gYHE41ni1AdIRggexSg.woff2');if(!r.ok)throw Error(r.status);await writeFile('public/fonts/manrope.woff2',Buffer.from(await r.arrayBuffer()));
const license=await fetch('https://raw.githubusercontent.com/google/fonts/main/ofl/manrope/OFL.txt');if(!license.ok)throw Error(license.status);await writeFile('public/fonts/OFL.txt',await license.text());console.log('Font and open font licence saved');
