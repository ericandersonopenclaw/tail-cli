#!/usr/bin/env bun
const input = await new Promise(r => {let d='';process.stdin.on('data',c=>d+=c).on('end',()=>r(d))});
const n = parseInt(process.argv[2]) || 10;
console.log(input.split('\n').slice(-n).join('\n'));
