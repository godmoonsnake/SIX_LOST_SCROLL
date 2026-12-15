const fs=require('fs')
const root='assets/hampi/'
const save=(file,data)=>fs.writeFileSync(root+file+'.json',JSON.stringify(data,null,2))
const names=(base,count)=>Array.from({length:count},(_,i)=>base+(i+1))
const clips={
 idle:names('idle',6),run:names('run',8),jump:['takeoff','jump','fall','land'],
 climb:['grab','climb','stand'],slide:['takeoff','slide','land'],roll:['takeoff','roll','land'],
 interact:['stand','interact','stand'],hurt:['hurt','land'],recover:['land','watch','stand'],
 echo:['watch','echo','stand'],celebration:['watch','celebrate','stand'],
 perch:['perch'],flap:['up','down'],scout:['up','down','up','down'],retrieve:['down','up'],hum:['perch','sing','perch'],
 guideIdle:['guideIdle'],speak:['guideSpeak','guideIdle'],demonstrate:['guideShow','guidePoint','guideShow']
}
const frames=require('../assets/hampi/frames.json')
for(const [key,sequence] of Object.entries(clips)){
 for(const name of sequence)if(!frames[name])throw Error(name)
 clips[key]={frames:sequence,fps:key==='run'?12:key==='idle'?6:key==='flap'?10:5,loop:['idle','run','flap','speak','guideIdle','perch'].includes(key)}
}
clips.retrieve.attach={frame:'key',socket:'beak'}
save('motion',{clips,units:'normalized from top left',sockets:{stand:{shoulder:[.72,.26],hand:[.76,.57]},interact:{hand:[.96,.24]},echo:{hand:[.93,.21]},grab:{tether:[.54,.03]},up:{beak:[.98,.44]},down:{beak:[.95,.1]}},height:{stand:112,guideIdle:118,perch:20},body:[40,102],slideBody:[70,44]})
save('layout',{viewport:[1280,720],units:'logical px, x right y down. Ground spans are inclusive start and exclusive end.',layers:['vista','backdrop','arches','objects','actors','foliage','light','hud'],
 bazaar:{floor:544,spans:[[0,1280]],spawn:108,keeper:845,ledge:[490,448,176,96]},
 hall:{floor:608,spans:[[0,1280]],door:[500,42,280,376],pillars:[428,630,832,1034],height:294,heroHeight:214},
 corridor:{floor:576,spans:[[0,832],[960,2080],[2208,3328]],beam:[1472,456,192,60],repeat:1280,seam:'alternate mirrored repeats, mask joints with column',layers:['vista','arches','floor','actors','vine'],tileWidth:192,landings:[1000,2248]},
 chariot:{floor:592,spans:[[0,1280]],wheels:[[505,468],[773,468]],radius:84,stepDegrees:45,target:[2,6]},
 passage:{floor:576,spans:[[0,1280]],blocker:[978,272,146,290],open:'hide blocker after Echo, emit debris',exit:1050}})
save('story',{title:'The Six Lost Scrolls',chapter:'The Singing Stones',location:'Hampi • Karnataka',recording:'dadu-temp',
 panels:[
 {cue:'01',crop:[0,0,835,469],speaker:'The journal',line:'Legend tells of six travellers who carried the scrolls out of Nalanda by firelight.'},
 {cue:'01',crop:[838,0,834,469],speaker:'Meera',line:'Six scrolls. Six places. Hold on, Dadu. I’m coming.',audio:'dadu-temp',afterAudio:true},
 {cue:'02',crop:[0,472,835,469],speaker:'Venkanna',line:'The stones sing, child, but only for those who listen.'},
 {cue:'03',crop:[838,472,834,469],speaker:'Chotu',line:'One down! Five more, and only a little bit of almost dying.'}],
 lesson:['At the temple we listen to the guide and leave the stone untouched. Here we can play my practice pillars.','Follow the animals as I play. When Chotu finishes, repeat the same path.'],
 notes:['elephant','peacock','lion','bull'],sequence:[1,3,2,4,1],spacingMs:650,
 hints:{order:[['Listen for who sings first.','Did those last two trade places?'],['Replay and trace the order with your finger.','Watch the second flash before choosing the third.']],glyph:[['Which animal made that sound?','Listen again and watch the carving.'],['Try naming each animal as it lights up.','Watch the carving you keep choosing. Does it flash on that beat?']]},
 reward:'Scroll of Sound',power:'Echo Strike',trial:'Use Echo Strike on the cracked barrier.',note:'Venkanna taught me to listen before I touch. I want Dadu to hear this melody.',
 card:{title:'A chariot in the courtyard',fact:'At Hampi, the stone chariot stands in the courtyard of the Vijaya Vithala Temple. The temple’s Ranga Mantapa is known for its musical pillars.',fiction:'Meera’s four practice pillars, the secret melody and Echo Strike belong to this adventure.',action:'Explore the district photo gallery. At the monument, leave the carvings untouched.',source:'https://vijayanagara.nic.in/en/tourist-place/stone-chariot-hampi/',section:'Vijaya Vithala Temple',checked:'2026-12-14',review:'Regional review pending'},
 pins:['Hampi','Dholavira','Alappuzha','Meghalaya','Abhaneri','Konark'],
 menus:{title:['New Game','Continue','Settings','Credits'],pause:['Resume','Restart checkpoint','Settings','Journal','Title'],settings:['Music','Voice','Effects','Captions','High contrast','Text size','Reduced motion','Timing assist','Controls'],prompts:['Listen','Repeat','Replay','Ask Chotu','Jump','Slide','Interact','Turn','Echo Strike'],recording:['Play','Pause','Replay','Transcript'],finish:['Chapter complete','Open journal','Replay Hampi']},
 credits:['The Six Lost Scrolls','Visual development • OpenAI image generation','Music and effects • Leathmind','Opening dialogue • Google Flow','Heritage reference • Vijayanagara District']})
const shapes={
 star:'M32 0L38 25L64 32L38 39L32 64L26 39L0 32L26 25Z',
 heart:'M32 58C-23 22 13 -9 32 14C51 -9 87 22 32 58Z',
 pause:'M15 10H27V54H15ZM37 10H49V54H37Z',
 play:'M17 9L55 32L17 55Z',
 landing:'M3 32L32 20L61 32L32 44Z',
 shelf:'M32 4A28 28 0 1 0 32.1 4M32 10A22 22 0 1 0 32.1 10',
 pin:'M32 62Q-8 19 20 6Q32 0 44 6Q72 19 32 62M32 15A9 9 0 1 0 32.1 15'
}
for(const [key,d] of Object.entries(shapes)){
 const color=key==='heart'?'#fa5043':'#ffcf69'
 fs.writeFileSync(root+key+'.svg','<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path fill="'+color+'" fill-rule="evenodd" stroke="#522c14" stroke-width="2" d="'+d+'"/></svg>')
}
fs.writeFileSync(root+'glow.svg','<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><radialGradient id="g"><stop stop-color="#fffac0"/><stop offset=".3" stop-color="#ffc333" stop-opacity=".55"/><stop offset="1" stop-color="#ff9900" stop-opacity="0"/></radialGradient><circle cx="64" cy="64" r="64" fill="url(#g)"/></svg>')
