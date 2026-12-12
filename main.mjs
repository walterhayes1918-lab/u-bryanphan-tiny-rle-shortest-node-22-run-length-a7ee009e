import*as f from'fs'
f.readdirSync('/input').map(x=>f.writeFileSync('/output/'+x.slice(0,-2)+'out',f.readFileSync('/input/'+x,'utf8').split('\n').slice(1).map(s=>s.replace(/(.)\1*/g,(m,c)=>m.length+c)).join('\n')))
