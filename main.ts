f=require('fs');[a]=f.readdirSync(i='/input/')
f.writeFileSync(`/output/${a.slice(0,~1)}out`,`${f.readFileSync(i+a)}`.replace(/\d+\n|(.)\1*/g,(_,c)=>c?_.length+c:''))