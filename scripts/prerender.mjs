import React from 'react';
import {renderToString} from 'react-dom/server';
import {StaticRouter} from 'react-router-dom';
import ts from 'typescript';
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
await mkdir('.prerender',{recursive:true});
for(const name of ['data','App']){
 const source=await readFile('src/'+name+(name==='App'?'.tsx':'.ts'),'utf8');
 const output=ts.transpileModule(source,{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.ESNext,jsx:ts.JsxEmit.ReactJSX}}).outputText.replace("from './data'","from './data.mjs'");
 await writeFile('.prerender/'+name+'.mjs',output);
}
const {default:App}=await import(pathToFileURL(path.resolve('.prerender/App.mjs')));
const {pageMeta,services,departments,articles,hospital}=await import(pathToFileURL(path.resolve('.prerender/data.mjs')));
const template=await readFile('dist/index.html','utf8');
if(!template.includes('<div id="root"></div>'))throw Error('Static generation requires fresh Vite output. Run npm run build.');
const routes=[...Object.entries(pageMeta).map(([url,meta])=>({url,...meta})),...services.map(s=>({url:'/services/'+s.slug,title:s.name,description:s.description})),...departments.map(s=>({url:'/departments/'+s.slug,title:s.name+' Department',description:s.description})),...articles.map(a=>({url:'/news/'+a.slug,title:a.title,description:a.intro}))];
const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
for(const r of routes){
 const html=renderToString(React.createElement(StaticRouter,{location:r.url},React.createElement(App)));
 let output=template.replace('<div id="root"></div>','<div id="root">'+html+'</div>').replace(/<title>.*?<\/title>/,'<title>'+escape(r.title)+' | Madume Hospital</title>').replace(/<meta name="description" content="[^"]*"\s*\/?>/,'<meta name="description" content="'+escape(r.description)+'"/>').replace(/<meta property="og:title" content="[^"]*"\s*\/?>/,'<meta property="og:title" content="'+escape(r.title)+' | Madume Hospital"/>').replace(/<meta property="og:description" content="[^"]*"\s*\/?>/,'<meta property="og:description" content="'+escape(r.description)+'"/>');
 if(hospital.siteUrl){const url=escape(new URL(r.url,hospital.siteUrl).href);output=output.replace('</head>','<link rel="canonical" href="'+url+'"/><meta property="og:url" content="'+url+'"/></head>').replace(/<meta property="og:image" content="[^"]*"\s*\/?>/,'<meta property="og:image" content="'+escape(new URL('/images/consultation.jpg',hospital.siteUrl).href)+'"/>');}
 const destination=path.join('dist',r.url,'index.html');await mkdir(path.dirname(destination),{recursive:true});await writeFile(destination,output);
 if(r.url!=='/')await writeFile(path.join('dist',r.url+'.html'),output);
}
if(hospital.siteUrl){await writeFile('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+routes.map(r=>'<url><loc>'+escape(new URL(r.url,hospital.siteUrl).href)+'</loc></url>').join('')+'</urlset>');}
const notFound=renderToString(React.createElement(StaticRouter,{location:'/404'},React.createElement(App)));
await writeFile('dist/404.html',template.replace('<div id="root"></div>','<div id="root">'+notFound+'</div>').replace(/<title>.*?<\/title>/,'<title>Page not found | Madume Hospital</title>'));
console.log('Prerendered '+routes.length+' pages and a custom 404 page.');
