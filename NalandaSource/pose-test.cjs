const srcText=require("fs").readFileSync(__dirname+"/run-test.cjs","utf8")
const setup=srcText.slice(0,srcText.indexOf("await ev(()=>{advance(1)"))
eval(setup+`
await ev(()=>{window.show=true;advance(1)})
await wait(650)
for(let i=0;i<24;i++){
 if(i===7)await press('ArrowUp')
 if(i===13)await press('ArrowDown')
 if(i===20)await press('ArrowUp')
 await w.evaluate(i=>advance(i*80+1),i)
 await w.screenshot({path:'NalandaSource/P'+i+'.jpg',clip:{x:374,y:144,width:212,height:300},quality:95})
}
`+srcText.slice(srcText.indexOf('assert.deepEqual(errors')))

