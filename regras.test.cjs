const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const html = fs.readFileSync(path.join(__dirname,'index.html'),'utf8');
const core = html.split('<script id="core">')[1].split('</script>')[0];
const ctx = vm.createContext({});
vm.runInContext(core,ctx);
const step=(name,time,minutes,day=0)=>({name,time,minutes,day});
test('evento de 5h com 15 minutos ao final',()=>{const p=ctx.plan('16:00',300,[step('Recepção','18:30',135)]); assert.equal(p.end,1260);assert.equal(p.tail,15);assert.equal(p.warnings.length,0);});
test('10 minutos após o combinado',()=>{const p=ctx.plan('16:00',300,[step('Recepção','18:30',160)]);assert.equal(p.tail,-10);assert.match(p.warnings[0],/10 min após/);});
test('sinaliza antes da janela, e não sinaliza etapas adjacentes',()=>{const p=ctx.plan('16:00',120,[step('A','15:50',20),step('B','16:10',20)]);assert.equal(p.warnings.length,1);assert.match(p.warnings[0],/10 min antes/);});
test('identifica atividade simultânea',()=>{const p=ctx.plan('16:00',120,[step('A','16:00',30),step('B','16:25',20)]);assert.match(p.warnings[0],/Sobreposição/);});
test('passa da meia-noite sem erro',()=>{const p=ctx.plan('22:00',180,[step('Pista','00:20',40,1)]);assert.equal(p.tail,0);assert.equal(p.warnings.length,0);assert.equal(ctx.formatMinute(p.end),'01:00 (+1 dia)');});
test('rejeita horários e durações inválidos',()=>{assert.throws(()=>ctx.plan('24:00',300,[]));assert.throws(()=>ctx.plan('16:00',300,[step('Festa','17:00',2.5)]));});


const team=(name,time,minutes,team,more={})=>({...step(name,time,minutes),team,...more});
test('equipes diferentes podem trabalhar em paralelo',()=>{
 const p=ctx.plan('17:00',300,[team('Retratos','17:20',40,'photo'),team('Bastidores','17:20',40,'video')]);
 assert.equal(p.warnings.length,0);
});
test('foto e vídeo juntos conflitam com qualquer equipe ocupada',()=>{
 const p=ctx.plan('17:00',300,[team('Retratos','17:20',40,'photo'),team('Bastidores','17:25',30,'video'),team('Cerimônia','17:30',40,'both')]);
 assert.equal(p.warnings.length,2);
});
test('cerimônia às 18h reprova chegada às 18h10',()=>{
 const p=ctx.plan('17:00',300,[team('Chegada da equipe','18:10',10,'both'),team('Cerimônia','20:00',60,'both',{ceremony:true})],{time:'18:00',day:0});
 assert.equal(p.sorted[0].a,1080);
 assert.match(p.warnings.join(' '),/18:10.*18:00/);
});
test('deslocamento que termina às 18h10 conflita com cerimônia às 18h',()=>{
 const p=ctx.plan('17:00',300,[team('Deslocamento','17:50',20,'both'),team('Cerimônia','',60,'both',{ceremony:true})],{time:'18:00',day:0});
 assert.match(p.warnings.join(' '),/18:10.*18:00/);
});
test('evento às 17h com final às 02h e dados da equipe no texto',()=>{
 const p=ctx.plan('17:00',540,[team('Pista','00:30',90,'video',{day:1,owner:'Videomaker',place:'Salão'})]);
 assert.equal(p.warnings.length,0);
 assert.equal(p.tail,0);
 assert.match(ctx.outline(p),/02:00 \(\+1 dia\).*Vídeo.*Resp.: Videomaker.*Local: Salão/);
});
