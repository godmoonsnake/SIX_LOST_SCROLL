require('fs').mkdirSync(__dirname+'/evidence',{recursive:true})
const fs=require('fs'),h=fs.readFileSync(__dirname+'/package-test.cjs','utf8')
const setup=h.slice(0,h.indexOf('await w.evaluate(()=>localStorage'))
eval(setup+`
const key='scrolls.hampi.preview.1'
await w.addInitScript(k=>{if(sessionStorage.qa)localStorage.setItem(k,sessionStorage.qa)},key)
const flags=["scroll","rivers","strength","roots","strings","light"],regions=['karnataka','gujarat','kerala','meghalaya','rajasthan','odisha']
const stages=[['lane','round',3],['journal','round',3],['dholavira','desert',11],['kerala','kerala',10],['meghalaya','mountain',9],['abhaneri','well',14],['lane','sun',13]]
const click=a=>w.locator('[data-do="'+a+'"]').first().click()
for(let n=0;n<7;n++){
 const [stage,index,part]=stages[n]
 let data={version:1,stage,round:3,quiet:false,mute:true,slow:false,wardrobe:{equipped:"red",gifts:[]},[index]:part}
 flags.forEach((k,i)=>data[k]=i<n)
 await w.evaluate(d=>sessionStorage.qa=JSON.stringify(d),data)
 await w.reload();await click("continue");await w.waitForSelector('[data-do="map"]')
 const s=await w.evaluate(k=>JSON.parse(localStorage.getItem(k)),key)
 console.log(n,s.stage,s.wardrobe.gifts)
 for(const [i,id] of regions.entries())for(const k of [id,id+'-lane'])assert.equal(s.wardrobe.gifts.includes(k),i<n)
 assert.equal(s.wardrobe.gifts.includes("nalanda"),n===6)
}
await press("m");await click("warp6");await wait(400);await press("e");await click("mirror")
await click("next");await click("next");await click("next");await click("wear-gujarat-lane")
await wait(350);assert.equal(await w.evaluate(k=>JSON.parse(localStorage.getItem(k)).wardrobe.equipped,key),"gujarat-lane")
await w.screenshot({path:"NalandaSource/evidence/wardrobe.jpg"})
assert.deepEqual(errors,[])
`+"`\neval(init+test+s.slice(s.indexOf('}finally{await browser.close()')))")
