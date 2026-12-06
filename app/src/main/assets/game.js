(()=>{var R0=Object.defineProperty;var Rf=(i,t)=>{for(var e in t)R0(i,e,{get:t[e],enumerable:!0})};var _e=[0,46,62,78,94,110,126,140,152],ke=8,un=[null,{name:"Royal Meadow",c1:8175694,c2:6268988,deco:["tree","tree","bush","flowers"]},{name:"Whispering Woods",c1:5216832,c2:4031026,deco:["pine","pine","tree","mushroom"]},{name:"Golden Fields",c1:14073948,c2:12559686,deco:["wheat","hay","tree","wheat"]},{name:"Sunscorch Dunes",c1:15321482,c2:14003561,deco:["cactus","rock","cactus","bones"]},{name:"Frostpeak Tundra",c1:15266039,c2:13228262,deco:["snowpine","snowpine","iceRock"]},{name:"Murkroot Swamp",c1:6453834,c2:4939577,deco:["deadtree","mushroom","bush","deadtree"]},{name:"Crystal Caverns",c1:7170728,c2:5657484,deco:["crystal","rock","crystal"]},{name:"Carrot Volcano",c1:6244930,c2:4601136,deco:["lavaRock","rock","lavaRock"]}],si={grunt:{name:"Carrot",hp:20,spd:5.2,dmg:4,coin:3,sz:1,ring:1,w:8,col:16747050},runner:{name:"Baby Carrot",hp:11,spd:9.5,dmg:3,coin:2,sz:.75,ring:1,w:4,col:16752704},brute:{name:"Giant Carrot",hp:110,spd:3.4,dmg:12,coin:12,sz:1.7,ring:2,w:1.5,col:15755802,helmet:!0},spitter:{name:"Seed Spitter",hp:26,spd:4.6,dmg:5,coin:6,sz:1,ring:3,w:2,col:15239738,ranged:18},flyer:{name:"Copter Carrot",hp:18,spd:7,dmg:4,coin:5,sz:.9,ring:3,w:2,col:16757322,air:!0},shield:{name:"Potato Guard",hp:50,spd:4.4,dmg:6,coin:7,sz:1.15,ring:4,w:2,col:14184478,armor:.5},healer:{name:"Purple Healer",hp:36,spd:4.6,dmg:3,coin:9,sz:1,ring:5,w:1,col:10902230,heal:!0},bomber:{name:"Bomb Carrot",hp:30,spd:6.6,dmg:20,coin:8,sz:1.05,ring:5,w:1.5,col:16734778,bomb:!0},splitter:{name:"Carrot Bunch",hp:60,spd:4.2,dmg:6,coin:8,sz:1.3,ring:6,w:1.2,col:16751162,split:!0},golem:{name:"Root Golem",hp:400,spd:2.6,dmg:30,coin:40,sz:2.4,ring:7,w:.4,col:12079130,helmet:!0},boss:{name:"Raid Boss",hp:1500,spd:2.8,dmg:40,coin:250,sz:3.2,ring:99,w:0,col:14696474,boss:!0},king:{name:"The Carrot King",hp:3e4,spd:2,dmg:80,coin:5e3,sz:4.8,ring:99,w:0,col:12595210,boss:!0,king:!0}},Oc=Object.keys(si),Gn={archer:{name:"Archer Tower",icon:"\u{1F3F9}",dmg:8,rate:1.5,range:23,ring:1,col:3832831,air:!0},cannon:{name:"Cannon Tower",icon:"\u{1F4A3}",dmg:30,rate:.6,range:22,ring:2,col:5923184,splash:7},frost:{name:"Frost Spire",icon:"\u2744\uFE0F",dmg:6,rate:1.2,range:20,ring:3,col:6280191,air:!0,slow:.5,splash:6},flame:{name:"Flame Tower",icon:"\u{1F525}",dmg:5,rate:8,range:16,ring:4,col:16738858,air:!0,burn:6},tesla:{name:"Tesla Coil",icon:"\u26A1",dmg:28,rate:1,range:22,ring:5,col:16769354,air:!0,chain:4},mortar:{name:"Mortar",icon:"\u{1F386}",dmg:90,rate:.35,range:38,ring:6,col:9071178,splash:11},laser:{name:"Laser Tower",icon:"\u{1F506}",dmg:45,rate:3,range:28,ring:7,col:16726696,air:!0},missile:{name:"Missile Battery",icon:"\u{1F680}",dmg:70,rate:1.2,range:36,ring:8,col:13687016,air:!0,splash:8,multi:3}},Hc=["archer","cannon","frost","flame","tesla","mortar","laser","missile"],ya=[{name:"Longbow",icon:"\u{1F3F9}",dmg:7,rate:2.2,k:"arrow",spd:60,range:26},{name:"Crossbow",icon:"\u{1F3AF}",dmg:14,rate:2,k:"bolt",spd:75,range:28,pierce:1},{name:"Musket",icon:"\u{1F52B}",dmg:42,rate:1.2,k:"bullet",spd:95,range:30},{name:"Twin Pistols",icon:"\u{1F52B}",dmg:22,rate:5,k:"bullet",spd:95,range:28},{name:"Shotgun",icon:"\u{1F4A5}",dmg:15,rate:1.7,k:"pellet",spd:80,range:22,pellets:7},{name:"Minigun",icon:"\u2699\uFE0F",dmg:14,rate:14,k:"bullet",spd:100,range:30},{name:"Rocket Launcher",icon:"\u{1F680}",dmg:120,rate:1.1,k:"rocket",spd:42,range:34,splash:8},{name:"Plasma Laser",icon:"\u{1F506}",dmg:60,rate:6,k:"laser",range:38}],Wn=[{name:"Spearmen",hp:60,dmg:7,rate:1.2,range:0,col:3828440,weapon:"spear"},{name:"Archers",hp:55,dmg:9,rate:1.1,range:21,col:3054170,weapon:"bow"},{name:"Knights",hp:180,dmg:26,rate:1.1,range:0,col:9083568,weapon:"sword"},{name:"Musketeers",hp:140,dmg:40,rate:.9,range:25,col:11549242,weapon:"musket"},{name:"Riflemen",hp:220,dmg:30,rate:2.5,range:28,col:4868698,weapon:"rifle"}],Ma={tower:{max:10,base:40,g:1.4},mine:{max:10,base:70,g:1.42,name:"Gold Mine",icon:"\u26CF\uFE0F"},armory:{max:39,base:45,g:1.235,name:"Armory",icon:"\u{1F52B}"},barracks:{max:30,base:60,g:1.29,name:"Barracks",icon:"\u2694\uFE0F"},stable:{max:10,base:90,g:1.8,name:"Royal Stable",icon:"\u{1F40E}"},smith:{max:15,base:70,g:1.52,name:"Blacksmith",icon:"\u{1F6E1}\uFE0F"},castle:{max:10,base:120,g:1.8,name:"Castle Walls",icon:"\u{1F3F0}"},shrine:{max:10,base:150,g:1.75,name:"Storm Shrine",icon:"\u26A1"},expand:{max:1,name:"Expand Kingdom",icon:"\u{1F6A9}"},king:{max:1,name:"Carrot King's Throne",icon:"\u{1F451}"}},Cf=[0,0,600,3200,11e3,28e3,6e4,115e3,2e5],If=[{id:"hdmg",name:"Sharpshooter",desc:"+10% hero damage",max:10,icon:"\u{1F3AF}"},{id:"gold",name:"Golden Touch",desc:"+10% coins from everything",max:10,icon:"\u{1FA99}"},{id:"tdmg",name:"Master Builders",desc:"+10% tower damage",max:10,icon:"\u{1F5FC}"},{id:"army",name:"Veteran Army",desc:"+10% army damage and health",max:10,icon:"\u2694\uFE0F"},{id:"spd",name:"Swift Saddle",desc:"+5% riding speed",max:5,icon:"\u{1F40E}"},{id:"fort",name:"Fortress",desc:"+15% castle health",max:5,icon:"\u{1F3F0}"},{id:"mag",name:"Gem Magnet",desc:"+20% coin pickup range",max:5,icon:"\u{1F9F2}"},{id:"storm",name:"Storm Lord",desc:"-6% storm cooldown",max:5,icon:"\u{1F329}\uFE0F"}],Pf=i=>Math.round(12*Math.pow(1.45,i)),Lf={xylof:{coins:5e8,msg:"+500,000,000 coins!"},plof:{gems:5e3,msg:"+5,000 gems!"},gamer:{coins:1e6,msg:"+1,000,000 coins!"}},ba=300,Vc=.68,dn=[{name:"Common",col:"#c8ccd4",hex:13159636,mult:1,affixes:1,w:60},{name:"Uncommon",col:"#5fe36a",hex:6284138,mult:1.6,affixes:2,w:26},{name:"Rare",col:"#4aa8ff",hex:4892927,mult:2.5,affixes:2,w:10},{name:"Epic",col:"#c070ff",hex:12611839,mult:3.8,affixes:3,w:3.4},{name:"Legendary",col:"#ffa531",hex:16753969,mult:6,affixes:4,w:.6}],Ji=[{id:"helm",name:"Helmet",icon:"\u26D1\uFE0F",bases:["Iron Helm","Knight Visor","War Crown","Dragon Helm"]},{id:"armor",name:"Armor",icon:"\u{1F6E1}\uFE0F",bases:["Chainmail","Plate Armor","Royal Cuirass","Dragonscale"]},{id:"gloves",name:"Gloves",icon:"\u{1F9E4}",bases:["Leather Gloves","Iron Gauntlets","Archer Bracers"]},{id:"boots",name:"Boots",icon:"\u{1F462}",bases:["Riding Boots","Steel Greaves","Wind Striders"]},{id:"amulet",name:"Amulet",icon:"\u{1F4FF}",bases:["Amulet","Talisman","Pendant"]},{id:"ring",name:"Ring",icon:"\u{1F48D}",bases:["Ring","Signet","Band"]}],Us={dmg:{name:"Damage",v:6,suffix:"of Fury"},rate:{name:"Fire rate",v:4,suffix:"of Haste"},crit:{name:"Crit chance",v:1.5,suffix:"of Precision"},critD:{name:"Crit damage",v:10,suffix:"of Ruin"},hp:{name:"Health",v:8,suffix:"of the Bear"},spd:{name:"Ride speed",v:3,suffix:"of the Wind"},coin:{name:"Coin bonus",v:5,suffix:"of Greed"},mag:{name:"Magnet range",v:6,suffix:"of Pull"},tdmg:{name:"Tower damage",v:6,suffix:"of the Builder"},army:{name:"Army damage",v:6,suffix:"of Command"},xp:{name:"XP gain",v:5,suffix:"of Wisdom"},cdr:{name:"Ability cooldown",v:2.5,suffix:"of Focus"}},lr=[{id:"sharp",tree:"Ranger",name:"Sharp Eye",icon:"\u{1F3AF}",max:5,desc:"+8% hero damage per rank",st:{dmg:8}},{id:"quick",tree:"Ranger",name:"Quick Hands",icon:"\u26A1",max:5,desc:"+6% fire rate per rank",st:{rate:6}},{id:"critc",tree:"Ranger",name:"Deadly Aim",icon:"\u{1F4A5}",max:5,desc:"+3% crit chance per rank",st:{crit:3}},{id:"critd",tree:"Ranger",name:"Executioner",icon:"\u2620\uFE0F",max:5,desc:"+20% crit damage per rank",st:{critD:20}},{id:"multi",tree:"Ranger",name:"Multishot",icon:"\u{1F3F9}",max:3,desc:"+1 extra projectile per rank",st:{multi:1},req:5},{id:"iron",tree:"Warrior",name:"Iron Hide",icon:"\u{1F6E1}\uFE0F",max:5,desc:"+12% health per rank",st:{hp:12}},{id:"vamp",tree:"Warrior",name:"Vampiric",icon:"\u{1FA78}",max:5,desc:"Heal 1% health per kill per rank",st:{vamp:1}},{id:"chargeM",tree:"Warrior",name:"Lance Master",icon:"\u{1F40E}",max:5,desc:"+30% Charge damage, -0.5s cooldown",st:{chargeD:30}},{id:"slamM",tree:"Warrior",name:"Earthshaker",icon:"\u{1F4A2}",max:5,desc:"+30% Slam damage and bigger radius",st:{slamD:30}},{id:"rage",tree:"Warrior",name:"Battle Rage",icon:"\u{1F624}",max:3,desc:"War Cry lasts +3s per rank",st:{cryT:3},req:5},{id:"cmd",tree:"Lord",name:"Commander",icon:"\u2694\uFE0F",max:5,desc:"+10% army damage per rank",st:{army:10}},{id:"arch",tree:"Lord",name:"Architect",icon:"\u{1F5FC}",max:5,desc:"+8% tower damage per rank",st:{tdmg:8}},{id:"greed",tree:"Lord",name:"Greed",icon:"\u{1FA99}",max:5,desc:"+8% coins per rank",st:{coin:8}},{id:"lucky",tree:"Lord",name:"Lucky Star",icon:"\u{1F340}",max:5,desc:"+20% loot chance per rank",st:{luck:20}},{id:"focus",tree:"Lord",name:"Focus",icon:"\u{1F9D8}",max:3,desc:"-8% ability cooldowns per rank",st:{cdr:8},req:5}],Sa=[null,{name:"Big Bad Carrot",col:14696474,atk:["slam"]},{name:"Root Warden",col:9067050,atk:["slam","summon"]},{name:"Harvest Reaper",col:14196778,atk:["charge","slam"]},{name:"Dune Spitter",col:15249504,atk:["fan","charge"]},{name:"Frost Carrot",col:8046847,atk:["fan","slam","summon"]},{name:"Swamp Hag",col:8036426,atk:["meteor","summon","fan"]},{name:"Crystal Colossus",col:10517247,atk:["fan","charge","meteor"]},{name:"Magma Carrot",col:16726544,atk:["meteor","slam","fan","charge"]}],Df={charge:{name:"Charge",icon:"\u{1F40E}",cd:6,desc:"Dash forward, trample carrots"},slam:{name:"Leap Slam",icon:"\u{1F4A5}",cd:10,desc:"Jump and smash, stuns carrots"},cry:{name:"War Cry",icon:"\u{1F4EF}",cd:28,desc:"+50% damage for you and your army"},storm:{name:"Arrow Storm",icon:"\u26A1",cd:28,desc:"Rain of arrows around you"}},Io=[{coins:10,label:"Coins"},{gems:25},{coins:20,label:"Coins"},{spins:2},{coins:40},{gems:75},{gems:150,item:3,label:"Epic gear"}],Ns=[{t:"coins",m:5,label:"Coins",col:"#ffc83a"},{t:"gems",v:10,label:"10 \u{1F48E}",col:"#4ad0ff"},{t:"coins",m:15,label:"Big coins",col:"#ff9a3a"},{t:"item",v:2,label:"Rare gear",col:"#4aa8ff"},{t:"gems",v:40,label:"40 \u{1F48E}",col:"#5ae0c0"},{t:"coins",m:40,label:"Huge coins",col:"#ffd23a"},{t:"item",v:3,label:"Epic gear",col:"#c070ff"},{t:"item",v:4,label:"LEGENDARY",col:"#ffa531",w:.3}],Po=[{id:"starter",tab:"deals",name:"Starter Pack",icon:"\u{1F381}",desc:"500 \u{1F48E} + Epic gear + 30 min of coins",price:"\u20AC0.99",gems:500,coinMin:30,item:3,once:!0,tag:"BEST VALUE"},{id:"deal1",tab:"deals",name:"Knight Bundle",icon:"\u2694\uFE0F",desc:"1,200 \u{1F48E} + Legendary gear",price:"\u20AC4.99",gems:1200,item:4,timed:!0,tag:"LIMITED"},{id:"deal2",tab:"deals",name:"Gold Rush",icon:"\u{1F4B0}",desc:"3 hours of coins + 5 spins",price:"\u20AC2.99",coinMin:180,spins:5,timed:!0,tag:"LIMITED"},{id:"noads",tab:"deals",name:"No Ads",icon:"\u{1F6AB}",desc:"Removes all ads forever",price:"\u20AC2.99",noads:!0,once:!0},{id:"g1",tab:"gems",name:"Pouch of Gems",icon:"\u{1F48E}",desc:"100 gems",price:"\u20AC0.99",gems:100},{id:"g2",tab:"gems",name:"Bag of Gems",icon:"\u{1F48E}",desc:"550 gems",price:"\u20AC4.99",gems:550,tag:"+10%"},{id:"g3",tab:"gems",name:"Box of Gems",icon:"\u{1F48E}",desc:"1,200 gems",price:"\u20AC9.99",gems:1200,tag:"+20%"},{id:"g4",tab:"gems",name:"Chest of Gems",icon:"\u{1F48E}",desc:"2,600 gems",price:"\u20AC19.99",gems:2600,tag:"POPULAR"},{id:"g5",tab:"gems",name:"Vault of Gems",icon:"\u{1F48E}",desc:"7,000 gems",price:"\u20AC49.99",gems:7e3,tag:"+40%"},{id:"g6",tab:"gems",name:"Dragon Hoard",icon:"\u{1F409}",desc:"15,000 gems",price:"\u20AC99.99",gems:15e3,tag:"BEST"},{id:"c1",tab:"coins",name:"Coin Stack",icon:"\u{1FA99}",desc:"10 min of earnings",gemCost:20,coinMin:10},{id:"c2",tab:"coins",name:"Coin Sack",icon:"\u{1F4B0}",desc:"1 hour of earnings",gemCost:100,coinMin:60},{id:"c3",tab:"coins",name:"Coin Cart",icon:"\u{1F6D2}",desc:"4 hours of earnings",gemCost:350,coinMin:240},{id:"c4",tab:"coins",name:"Royal Treasury",icon:"\u{1F3E6}",desc:"12 hours of earnings",gemCost:900,coinMin:720},{id:"i1",tab:"items",name:"Rare Gear Box",icon:"\u{1F4E6}",desc:"Random Rare gear",gemCost:60,item:2},{id:"i2",tab:"items",name:"Epic Gear Box",icon:"\u{1F381}",desc:"Random Epic gear",gemCost:200,item:3},{id:"i3",tab:"items",name:"Legendary Box",icon:"\u{1F451}",desc:"Random Legendary gear",gemCost:650,item:4},{id:"s1",tab:"items",name:"Spin Tokens",icon:"\u{1F3A1}",desc:"5 extra spins",gemCost:50,spins:5}];var dh={};Rf(dh,{G:()=>m,ROAD_ANG:()=>Wf,abilityCd:()=>uh,abilityMax:()=>Wo,armyInfo:()=>Yn,buildDeco:()=>rh,buildPads:()=>Gf,buyPerk:()=>J0,castleStats:()=>ai,clamp:()=>U0,comboCoinMul:()=>Ho,comboMul:()=>Yf,damage:()=>pn,earnRate:()=>Pn,heroStats:()=>Qe,initGame:()=>Oo,levelUp:()=>ih,lv:()=>Xn,minRemaining:()=>ko,mineRate:()=>pr,newSave:()=>Ia,onRoad:()=>fr,padCost:()=>Ei,padMax:()=>Dn,padOf:()=>qf,padVisible:()=>ri,perk:()=>Ln,progress:()=>$n,questProgress:()=>Go,rand:()=>zt,redeem:()=>hh,roadOffset:()=>Xf,serialize:()=>sh,spawnChest:()=>Vo,spawnEnemy:()=>wi,stormStats:()=>mr,towerStats:()=>Pa,update:()=>ch,useAbility:()=>Fs,useStorm:()=>Zf,weapon:()=>qn});function C0(i){return function(){i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var Ie={lakes:[],river:[],width:4.5,bridges:[],ready:!1};function I0(i,t,e,n,s,r){let a=s-e,o=r-n,l=a*a+o*o,c=l?((i-e)*a+(t-n)*o)/l:0;return c=Math.max(0,Math.min(1,c)),Math.hypot(i-e-a*c,t-n-o*c)}function Uf(i,t){if(Ie.ready)return Ie;let e=C0(77777),n=(a,o,l)=>i.some(c=>Math.hypot(c.x-a,c.z-o)<l||Math.hypot(c.dx-a,c.dz-o)<l),s=0;for(;Ie.lakes.length<7&&s++<600;){let a=e()*Math.PI*2,o=55+e()*95,l=Math.cos(a)*o,c=Math.sin(a)*o,h=6+e()*6;n(l,c,h+9)||t(l,c,h+4)||Ie.lakes.some(u=>Math.hypot(u.x-l,u.z-c)<u.r+h+20)||Ie.lakes.push({x:l,z:c,r:h})}let r=Ie.lakes.slice().sort((a,o)=>Math.hypot(o.x,o.z)-Math.hypot(a.x,a.z))[0];if(r){for(let o=0;o<40;o++){let l=Math.atan2(r.z,r.x)+(e()-.5)*1.6,c=Math.cos(l)*215,h=Math.sin(l)*215,u=[],d=80,f=e()*6,g=6+e()*6;for(let v=0;v<=d;v++){let x=v/d,p=c+(r.x-c)*x,b=h+(r.z-h)*x,E=r.x-c,_=r.z-h,D=Math.hypot(E,_),T=-_/D,C=E/D,P=Math.sin(x*9+f)*g*Math.sin(x*Math.PI);u.push({x:p+T*P,z:b+C*P})}if(!u.some(v=>n(v.x,v.z,Ie.width+7)||Math.hypot(v.x,v.z)<45)){Ie.river=u;break}}let a=-99;Ie.river.forEach((o,l)=>{if(!(l<1||l>Ie.river.length-2)&&t(o.x,o.z,1.5)&&l-a>6){a=l;let c=Ie.river[l-1],h=Ie.river[l+1];Ie.bridges.push({x:o.x,z:o.z,ang:Math.atan2(h.z-c.z,h.x-c.x)})}})}return Ie.ready=!0,Ie}function Lo(i,t){let e=0;for(let s of Ie.lakes){let r=Math.hypot(i-s.x,t-s.z);r<s.r+3&&(e=Math.max(e,Math.min(1,(s.r+3-r)/5)))}let n=Ie.river;if(n.length&&Math.hypot(i,t)>40)for(let r=0;r<n.length-1;r+=1){let a=n[r],o=n[r+1];if(Math.abs(a.x-i)>14&&Math.abs(o.x-i)>14||Math.abs(a.z-t)>14&&Math.abs(o.z-t)>14)continue;let l=I0(i,t,a.x,a.z,o.x,o.z);l<Ie.width+2&&(e=Math.max(e,Math.min(1,(Ie.width+2-l)/4)))}return e}var th={};Rf(th,{addItem:()=>Ta,addXP:()=>qc,canLearn:()=>zo,claimDaily:()=>Zc,dailyState:()=>hr,doSpin:()=>Jc,equip:()=>Gc,gearPower:()=>Xc,itemScore:()=>Si,learn:()=>Yc,makeItem:()=>zs,offlineEarnings:()=>Qc,recalcBonus:()=>Ki,resetSkills:()=>$c,rollRarity:()=>Ea,salvage:()=>No,salvageJunk:()=>Wc,salvageValue:()=>Aa,shopBuy:()=>jc,shopDealsReset:()=>Kc,skillRank:()=>cr,spinAvailable:()=>Ca,treePoints:()=>Ra,xpNeed:()=>wa});var P0=Object.keys(Us),L0=(i,t)=>i+Math.random()*(t-i),Do=(i,t)=>m.events.push([i,t]);function Ea(i=0,t=0){let e=dn.map((r,a)=>a<i?0:r.w*(a>=2?1+t/100:1)),n=e.reduce((r,a)=>r+a,0),s=Math.random()*n;for(let r=0;r<e.length;r++)if(s-=e[r],s<=0)return r;return 0}var D0=1;function zs(i,t){let e=Ji[Math.floor(Math.random()*Ji.length)],n=dn[i],s=Math.max(1,t||m.S.ring),r=n.mult*(1+(s-1)*.35),a=P0.slice().sort(()=>Math.random()-.5).slice(0,n.affixes),o={};for(let h of a)o[h]=Math.round(Us[h].v*r*L0(.8,1.2)*10)/10;let l=e.bases[Math.min(e.bases.length-1,Math.floor((s-1)/2.2)+(Math.random()<.3?1:0))],c=(i>=3?["Mythic","Ancient","Royal","Blazing","Storm"][Math.floor(Math.random()*5)]+" ":"")+l+" "+Us[a[0]].suffix;return{id:Date.now().toString(36)+D0++,slot:e.id,r:i,lvl:s,name:c,st:o}}function Si(i){if(!i)return 0;let t=0;for(let e in i.st)t+=i.st[e]/Us[e].v;return t}function Ta(i,t){let e=m.S;if(e.inv=e.inv||[],e.inv.length>=60){let s=Aa(i);e.coins+=s,t||Do("toast",{text:"\u{1F392} Bag full: auto-salvaged "+i.name});return}e.inv.push(i),e.st.loot=(e.st.loot||0)+1,e.st["loot"+i.r]=(e.st["loot"+i.r]||0)+1;let n=e.eq[i.slot]&&e.inv.find(s=>s.id===e.eq[i.slot]);e.set.autoEquip!==!1&&Si(i)>Si(n)&&(e.eq[i.slot]=i.id,Ki(),t||Do("equip",{it:i})),t||Do("loot",{it:i})}function Gc(i){let t=m.S.inv.find(e=>e.id===i);t&&(m.S.eq[t.slot]=t.id,Ki())}function Aa(i){return Math.round(Pn()*(10+25*i.r)*(1+i.r))}function No(i){let t=m.S,e=t.inv.findIndex(r=>r.id===i);if(e<0)return 0;let n=t.inv[e];t.eq[n.slot]===i&&delete t.eq[n.slot],t.inv.splice(e,1);let s=Aa(n);return t.coins+=s,n.r>=3&&(t.gems+=n.r*3),Ki(),s}function Wc(){let i=0,t=0;for(let e of m.S.inv.slice())e.r<=1&&m.S.eq[e.slot]!==e.id&&(t+=No(e.id),i++);return{n:i,v:t}}function Ki(){let i=m.S,t={dmg:0,rate:0,crit:5,critD:50,hp:0,spd:0,coin:0,mag:0,tdmg:0,army:0,xp:0,cdr:0,multi:0,vamp:0,chargeD:0,slamD:0,cryT:0,luck:0};for(let e in i.eq){let n=(i.inv||[]).find(s=>s.id===i.eq[e]);if(n)for(let s in n.st)t[s]=(t[s]||0)+n.st[s]}for(let e of lr){let n=(i.skills||{})[e.id]||0;if(n)for(let s in e.st)t[s]=(t[s]||0)+e.st[s]*n}return t.cdr=Math.min(60,t.cdr),t.crit=Math.min(75,t.crit),m.B=t,t}function Xc(){let i=0;for(let t in m.S.eq)i+=Si(m.S.inv.find(e=>e.id===m.S.eq[t]));return Math.round(i*10)}var wa=i=>Math.round(60*Math.pow(i,1.65));function qc(i){let t=m.S;t.xp+=i*(1+(m.B.xp||0)/100);let e=0;for(;t.xp>=wa(t.hlvl);)t.xp-=wa(t.hlvl),t.hlvl++,t.sp++,e++;e&&(Do("hlevel",{lvl:t.hlvl}),m.hero.hp=Math.max(m.hero.hp,1))}function cr(i){return(m.S.skills||{})[i]||0}function Ra(i){return lr.filter(t=>t.tree===i).reduce((t,e)=>t+cr(e.id),0)}function zo(i){return m.S.sp>0&&cr(i.id)<i.max&&(!i.req||Ra(i.tree)>=i.req)}function Yc(i){let t=lr.find(e=>e.id===i);return!t||!zo(t)?!1:(m.S.skills[i]=cr(i)+1,m.S.sp--,Ki(),!0)}function $c(){let i=0;for(let t in m.S.skills)i+=m.S.skills[t];m.S.skills={},m.S.sp+=i,Ki()}var Uo=i=>i.getFullYear()*1e4+(i.getMonth()+1)*100+i.getDate();function hr(){let i=m.S,t=Uo(new Date),e=new Date;e.setDate(e.getDate()-1);let n=i.daily||(i.daily={last:0,streak:0}),s=n.last===t,r=n.streak%7;return!s&&n.last!==Uo(e)&&(r=0),{claimed:s,day:s?(n.streak-1)%7:r,today:t}}function Zc(){let i=hr();if(i.claimed)return null;let t=m.S,e=t.daily,n=Io[i.day];e.streak=i.day+1,e.last=i.today;let s=Nf(n);return{day:i.day,got:s}}function Nf(i){let t=m.S,e=[];if(i.coins){let n=Math.round(Pn()*60*i.coins);t.coins+=n,e.push("+"+n+" \u{1FA99}")}if(i.coinMin){let n=Math.round(Pn()*60*i.coinMin);t.coins+=n,e.push("+"+n+" \u{1FA99}")}if(i.gems&&(t.gems+=i.gems,e.push("+"+i.gems+" \u{1F48E}")),i.spins&&(t.spin.tokens+=i.spins,e.push("+"+i.spins+" spins")),i.item!==void 0){let n=zs(i.item);Ta(n),e.push(n.name)}return i.noads&&(t.noAds=!0,e.push("No ads")),e}function Ca(){let i=m.S,t=Uo(new Date);return i.spin.lastFree!==t||i.spin.tokens>0}function Jc(){let i=m.S,t=Uo(new Date);if(i.spin.lastFree!==t)i.spin.lastFree=t;else if(i.spin.tokens>0)i.spin.tokens--;else return null;let e=Ns.map(l=>l.w||1),n=e.reduce((l,c)=>l+c,0),s=Math.random()*n,r=0;for(let l=0;l<e.length;l++)if(s-=e[l],s<=0){r=l;break}let a=Ns[r],o;if(a.t==="coins"){let l=Math.round(Pn()*60*a.m);i.coins+=l,o="+"+l.toLocaleString("en")+" coins"}else if(a.t==="gems")i.gems+=a.v,o="+"+a.v+" gems";else{let l=zs(a.v);Ta(l),o=l.name}return i.st.spins=(i.st.spins||0)+1,{idx:r,got:o}}function Kc(){return 216e5-Date.now()%216e5}function jc(i){let t=m.S,e=Po.find(s=>s.id===i);if(!e)return null;if(t.shop=t.shop||{},e.once&&t.shop[i])return{ok:!1,msg:"Already owned"};if(e.timed){let s=Math.floor(Date.now()/216e5);if(t.shop[i]===s)return{ok:!1,msg:"Come back when the deal refreshes"};t.shop[i]=s}if(e.gemCost){if(t.gems<e.gemCost)return{ok:!1,msg:"Not enough gems"};t.gems-=e.gemCost}return e.once&&(t.shop[i]=!0),{ok:!0,msg:Nf(e).join(", ")}}function Qc(){let i=m.S;if(!i.lastSeen)return null;let t=Math.min(12*3600,(Date.now()-i.lastSeen)/1e3);return t<120||m.income<=0?null:{secs:t,coins:Math.round(m.income*t*.5)}}var zt=(i,t)=>i+Math.random()*(t-i),U0=(i,t,e)=>i<t?t:i>e?e:i,te=(i,t,e,n)=>(i-e)*(i-e)+(t-n)*(t-n);function Of(i){return function(){i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var m={S:null,pads:[],hero:null,castle:null,enemies:[],soldiers:[],proj:[],eproj:[],drops:[],chests:[],events:[],time:0,over:!1,raid:null,raidT:150,spawnT:2,chestT:30,mineT:0,questT:0,stormCd:0,kingActive:!1,padT:0,curPad:null,totalMax:0,guide:null,joy:{x:0,z:0},aimStick:{x:0,z:0},income:0,tod:.3,combo:{n:0,t:0},ab:{charge:0,slam:0,cry:0},cryT:0,tele:[],loot:[],B:{}},yt=(i,t)=>{m.events.length<600&&m.events.push([i,t])};function Ia(){return{v:3,coins:60,gems:0,ring:1,pl:[],perks:{},time:0,codes:{},kingBeaten:!1,finished:!1,st:{kills:0,kt:{},upgrades:0,towerUps:0,coinsEarned:0,raids:0,chests:0,bosses:0,bestCombo:0},quests:[],tut:0,saved:0,xp:0,hlvl:1,sp:0,skills:{},inv:[],eq:{},daily:null,spin:{tokens:1,lastFree:0},shop:{},lastSeen:0,noAds:!1,tod:.3,set:{quality:"high",music:.5,sfx:.8,manualAim:!1,autoEquip:!0}}}function sh(){return Vf(),m.S.saved=Date.now(),m.S.lastSeen=Date.now(),JSON.stringify(m.S)}function Hf(){m.costMul=1+9*Math.pow($n(),1.1)}function Vf(){m.S.pl=m.pads.map(i=>[i.l,Math.round(i.paid)])}function fn(i,t){let e=t*Math.PI/180;return[Math.cos(e)*i,Math.sin(e)*i]}function Gf(){let i=Of(424242),t=[],e=0,n=(s,r,a,o,l)=>{let c=Object.assign({id:e++,kind:s,ring:r,x:a,z:o,l:0,paid:0,cd:0,ang:0,tgt:null},l||{});return s==="expand"||s==="king"?(c.dx=a,c.dz=o):(c.dx=a,c.dz=o+6),t.push(c),c};n("armory",1,...fn(24,205)),n("barracks",1,...fn(24,335)),n("smith",1,...fn(25,150)),n("stable",1,...fn(25,30)),n("castle",1,...fn(21,90)),n("shrine",1,...fn(24,255)),n("tower",1,...fn(37,180),{tt:"archer"}),n("tower",1,...fn(37,0),{tt:"archer"}),n("tower",1,...fn(38,120),{tt:"archer"}),n("mine",1,...fn(38,60)),n("expand",1,...fn(_e[1]-6,280));for(let s=2;s<=ke;s++){let r=2+Math.ceil(s/2),a=[];for(let u=0;u<r;u++)a.push("tower");a.push("mine"),s>=5&&a.push("mine");let o=Hc.slice(0,s),l=s<ke?280+s*47:null;s<ke&&n("expand",s,...fn(_e[s]-6,l)),s===ke&&n("king",s,...fn(_e[s]-7,270));let c=i()*360,h=0;a.forEach((u,d)=>{let f=0,g,v;do{let x=c+d*360/a.length+(i()-.5)*20+f*7,p=_e[s-1]+7+i()*(_e[s]-_e[s-1]-17);[g,v]=fn(p,x),f++}while(f<40&&t.some(x=>te(x.x,x.z,g,v)<15*15||te(x.dx,x.dz,g,v+6)<12*12));if(u==="tower"){let x=h===0?Hc[s-1]:o[Math.floor(i()*o.length)];h++,n("tower",s,g,v,{tt:x})}else n("mine",s,g,v)})}return t}function rh(){let i=Of(99173),t=[];for(let e=1;e<=ke+1;e++){let n=e===1?17:_e[e-1],s=e<=ke?_e[e]:200,r=Math.min(e,ke),a=e===1?26:e<=ke?26+e*7:160;for(let o=0;o<a;o++){let l=i()*Math.PI*2,c=n+2+i()*(s-n-4),h=Math.cos(l)*c,u=Math.sin(l)*c;if(m.pads.some(f=>te(f.x,f.z,h,u)<8*8||te(f.dx,f.dz,h,u)<6*6)||fr(h,u,4)||Lo(h,u)>0)continue;let d=un[r].deco;t.push({x:h,z:u,k:d[Math.floor(i()*d.length)],s:.7+i()*.7,rot:i()*6.28,ring:r})}}return t}var Wf=[Math.PI*.5,Math.PI*1.5,0,Math.PI];function Xf(i,t){return Math.sin(i*.06+t*2)*5}function fr(i,t,e){if(Math.hypot(i,t)<16)return!1;for(let s=0;s<4;s++){let r=Wf[s],a=-Math.sin(r),o=Math.cos(r),l=i*Math.cos(r)+t*Math.sin(r);if(l<0)continue;let c=i*a+t*o-Xf(l,s);if(Math.abs(c)<e)return!0}return!1}var qf=i=>m.pads.find(t=>t.kind===i),Xn=i=>qf(i).l,Ln=i=>m.S.perks[i]||0;function ri(i){return i.ring>m.S.ring?!1:i.kind==="expand"?i.ring===m.S.ring&&m.S.ring<ke:i.kind==="king"?m.S.ring>=ke&&!m.S.kingBeaten&&!m.kingActive:!0}function Dn(i){return Ma[i.kind].max}function Ei(i){if(i.kind==="expand")return Math.round(Cf[i.ring+1]*(1+3*$n()));if(i.kind==="king")return 0;let t=Ma[i.kind],e=t.base*Math.pow(t.g,i.l);return(i.kind==="tower"||i.kind==="mine")&&(e*=Math.pow(2.35,i.ring-1)),e*=m.costMul||1,Math.round(e)}function $n(){let i=0;for(let t of m.pads)i+=t.l;return i/m.totalMax}function qn(){let i=Xn("armory"),t=Math.min(7,Math.floor(i/5)),e=i%5+(t===7&&i>=35,0),n=ya[t],s=m.B||{},r=m.cryT>0;return{...n,tier:t,sub:e,lvl:i+1,dmg:n.dmg*(1+.3*e)*(1+.1*Ln("hdmg"))*(1+(s.dmg||0)/100)*(r?1.5:1),rate:n.rate*(1+(s.rate||0)/100)*(r?1.3:1)}}function Qe(){let i=Xn("stable"),t=Xn("smith"),e=m.B||{};return{spd:13*(1+.07*i)*(1+.05*Ln("spd"))*(1+(e.spd||0)/100),mag:(9+1.5*i)*(1+.2*Ln("mag"))*(1+(e.mag||0)/100),maxhp:Math.round(100*(1+.4*t)*(1+(e.hp||0)/100)*(1+.04*(m.S.hlvl-1))),armor:Math.min(.5,.03*t)}}function ai(){let i=Xn("castle");return{maxhp:Math.round(400*(1+.6*i)*(1+.15*Ln("fort"))),dmg:10*(1+.7*i)*(1+.04*m.S.ring),rate:1.5+.12*i,range:30}}function Pa(i){let t=Gn[i.tt],e=Math.max(1,i.l);return{dmg:t.dmg*(1+.5*(e-1))*Math.pow(1.6,i.ring-1)*(1+.1*Ln("tdmg"))*(1+(m.B&&m.B.tdmg||0)/100),range:t.range*(1+.03*(e-1)),rate:t.rate*(1+.05*(e-1))}}function pr(i){return i.l*.35*(1+.5*(i.ring-1))*(1+.1*Ln("gold"))*(1+(m.B&&m.B.coin||0)/100)}function Yn(){let i=Xn("barracks");if(!i)return{count:0,tier:0,mul:1};let t=Math.min(4,Math.floor((i-1)/6)),e=(i-1)%6;return{count:Math.min(24,1+Math.ceil(i*.77)),tier:t,mul:(1+.22*e)*(1+.1*Ln("army"))*(1+(m.B&&m.B.army||0)/100)*(m.cryT>0?1.5:1)}}function mr(){let i=Xn("shrine"),t=qn();return{cd:28*(1-.045*i)*(1-.06*Ln("storm")),n:16+4*i,dmg:t.dmg*t.rate*(t.pellets||1)*.8*(1+.15*i)}}function Fo(){let i=$n(),t=m.S.ring;return{hp:(1+.3*(t-1))*(1+20*Math.pow(i,1.5)),dmg:(1+.25*(t-1))*(1+5*i)}}function ah(){let i=0;for(let t of m.pads)t.kind==="mine"&&t.l>0&&ri(t)&&(i+=pr(t));return i}function Pn(){return Math.max(2,m.S.ern||2)}function ko(){let i=null,t=1e18;for(let e of m.pads){if(!ri(e)||e.l>=Dn(e)||e.kind==="king")continue;let n=Ei(e)-e.paid;n<t&&(t=n,i=e)}return{pad:i,cost:i?t:0}}function Oo(i){m.S=Object.assign(Ia(),i||{}),m.S.st=Object.assign(Ia().st,m.S.st||{}),m.S.set=Object.assign(Ia().set,m.S.set||{}),m.S.spin=Object.assign(Ia().spin,m.S.spin||{}),m.S.inv=m.S.inv||[],m.S.eq=m.S.eq||{},m.S.skills=m.S.skills||{},Ki(),m.pads=Gf(),Uf(m.pads,fr),m.totalMax=m.pads.reduce((n,s)=>n+Dn(s),0),(m.S.pl||[]).forEach((n,s)=>{m.pads[s]&&(m.pads[s].l=n[0],m.pads[s].paid=n[1]||0)});let t=Qe();m.hero={x:0,z:16,face:0,aim:0,hp:t.maxhp,dead:!1,respT:0,cd:0,moving:!1,anim:0,hurtT:9};let e=ai();if(m.castle={x:0,z:0,hp:e.maxhp,cd:0,hurtT:9},m.enemies=[],m.soldiers=[],m.proj=[],m.eproj=[],m.drops=[],m.chests=[],m.events=[],m.time=0,m.over=!1,m.raid=null,m.raidT=150,m.spawnT=3,m.chestT=25,m.stormCd=0,m.kingActive=!1,m.padT=0,m.curPad=null,m.tod=m.S.tod||.3,m.combo={n:0,t:0},m.ab={charge:0,slam:0,cry:0},m.cryT=0,m.tele=[],m.loot=[],m.raidT=((Vc-m.tod)%1+1)%1*ba,Hf(),oh(!0),!m.S.quests||!m.S.quests.length){m.S.quests=[];for(let n=0;n<3;n++)m.S.quests.push(Kf(n))}m.income=ah()}function oh(i){let t=Yn(),e=Wn[t.tier];for(;m.soldiers.length>t.count;)m.soldiers.pop();for(let n of m.soldiers)n.tier!==t.tier&&(n.tier=t.tier,n.dead=!1),n.max=Math.round(e.hp*t.mul),n.hp=n.max;for(;m.soldiers.length<t.count;){let n=m.soldiers.length;m.soldiers.push({i:n,tier:t.tier,x:i?m.hero.x+zt(-3,3):zt(-4,4),z:i?m.hero.z+zt(2,5):10,hp:Math.round(e.hp*t.mul),max:Math.round(e.hp*t.mul),dead:!1,respT:0,cd:zt(0,1),tgt:null,retT:0,face:0,anim:zt(0,6),moving:!1})}}function N0(i){let t=Math.floor(i/8),e=i%8/8*Math.PI*2+t*.4,n=4.5+t*2.8;return[m.hero.x+Math.cos(e)*n,m.hero.z+Math.sin(e)*n]}var ur=10,Bo=new Map;function z0(){Bo.clear();for(let i of m.enemies){if(i.dead)continue;let t=((i.x+400)/ur|0)*4096+((i.z+400)/ur|0),e=Bo.get(t);e||(e=[],Bo.set(t,e)),e.push(i)}}function mn(i,t,e,n){let s=(i-e+400)/ur|0,r=(i+e+400)/ur|0,a=(t-e+400)/ur|0,o=(t+e+400)/ur|0;for(let l=s;l<=r;l++)for(let c=a;c<=o;c++){let h=Bo.get(l*4096+c);if(h){for(let u of h)if(!u.dead&&n(u)===!0)return}}}function dr(i,t,e,n=!0){let s=null,r=e*e;return mn(i,t,e,a=>{if(a.air&&!n)return;let o=te(i,t,a.x,a.z);o<r&&(r=o,s=a)}),s}function F0(i,t,e,n){let s=null,r=1e12,a=e*e;return mn(i,t,e,o=>{if(o.air&&!n||te(i,t,o.x,o.z)>a)return;let l=o.x*o.x+o.z*o.z;l<r&&(r=l,s=o)}),s}function eh(){let i=[],t=0;for(let n of Oc){let s=si[n];s.ring<=m.S.ring&&s.w>0&&(i.push(n),t+=s.w)}let e=Math.random()*t;for(let n of i)if(e-=si[n].w,e<=0)return n;return"grunt"}function wi(i,t,e){let n=si[i],s=Fo(),r=_e[m.S.ring]+8,a=n.hp*s.hp;i==="king"&&(a=n.hp*(1+3*$n()));let o={k:i,T:n,x:Math.cos(t)*r,z:Math.sin(t)*r,hp:a,max:a,spd:n.spd*zt(.9,1.1),dmg:n.dmg*s.dmg,sz:n.sz,r:n.sz*.9,air:!!n.air,face:t+Math.PI,tgt:null,retT:0,acd:zt(.3,1),slowT:0,slowA:0,burnT:0,burn:0,hitT:0,anim:zt(0,6),dead:!1,healT:2,raid:!1};return Object.assign(o,e||{}),m.enemies.push(o),o}function B0(){let i=zt(0,Math.PI*2),t=$n(),e=m.S.ring,n=Math.round((14+6*e+30*t)*1.35);m.raid={ang:i,queue:n,t:0,alive:0,boss:e>=3},yt("raidStart",{ang:i,n})}function k0(i){if(m.kingActive){m.spawnT-=i,m.spawnT<=0&&(m.spawnT=.6,m.enemies.length<160&&wi(eh(),zt(-2.3,-.8)));return}let t=$n(),e=m.S.ring;if(m.spawnT-=i,m.spawnT<=0&&(m.spawnT=1.5/((1+.2*(e-1))*(1+1.2*t))*zt(.7,1.3)*(m.raid?2.5:1),m.enemies.length<160&&wi(eh(),zt(0,Math.PI*2))),m.raid){let n=m.raid;for(n.t+=i;n.queue>0&&n.t>.12;){n.t-=.12,n.queue--;let s=wi(eh(),n.ang+zt(-.45,.45),{raid:!0})}if(n.queue===0&&n.boss){n.boss=!1;let s=m.S.ring,r=wi("boss",n.ang,{raid:!0,bk:s,col:Sa[s].col,bt:4});yt("banner",{icon:"\u{1F480}",title:Sa[s].name+" appears!",sub:"Watch the red circles and dodge!",small:!0})}n.queue===0&&!n.boss&&!m.enemies.some(s=>s.raid&&!s.dead)&&(m.raid=null,m.S.st.raids++,m.S.gems+=10,Vo(0+zt(-6,6),12+zt(0,4),!0),yt("raidEnd",{}),yt("checkpoint",{auto:!0}))}else{let n=m.raidT;m.raidT=((Vc-m.tod)%1+1)%1*ba,n>20&&m.raidT<=20&&yt("raidWarn",{}),n<4&&m.raidT>ba-4&&B0()}}function pn(i,t,e,n){if(i.dead)return;i.T.armor&&!e&&(t*=1-i.T.armor);let s=!1;n==="hero"&&Math.random()<(m.B.crit||0)/100&&(s=!0,t*=1+(m.B.critD||50)/100),i.hp-=t,i.hitT=.12,n==="hero"&&(s||Math.random()<.2)&&yt("dmg",{x:i.x,z:i.z,y:i.sz*2.4+(i.air?4:0),v:Math.round(t),crit:s}),i.hp<=0&&nh(i)}function Yf(){return 1+Math.min(m.combo.n,150)*.02}function Ho(){return 1+Math.min(m.combo.n,100)*.004}function nh(i){i.dead=!0;let t=m.S;t.st.kills++,t.st.kt[i.k]=(t.st.kt[i.k]||0)+1,m.combo.n++,m.combo.t=2.6,m.combo.n>t.st.bestCombo&&(t.st.bestCombo=m.combo.n),[10,25,50,100,200,300,500].includes(m.combo.n)&&(yt("combo",{n:m.combo.n}),t.coins+=Math.round(Pn()*m.combo.n*.25)),qc((i.T.coin*2+2)*(1+.5*(t.ring-1))*Yf()),m.B.vamp&&!m.hero.dead&&(m.hero.hp=Math.min(Qe().maxhp,m.hero.hp+Qe().maxhp*m.B.vamp/100));let e=i.T.boss?1:.012*(1+(m.B.luck||0)/100);if(Math.random()<e){let a=Ea(i.k==="king"?4:i.T.boss?3:0,m.B.luck||0);m.loot.push({it:zs(a),x:i.x,z:i.z,t:0}),i.T.boss&&m.loot.push({it:zs(Ea(2,m.B.luck||0)),x:i.x+2,z:i.z+1,t:0})}let n=Fo(),s=i.T.coin*Math.pow(n.hp,.35)*(1+.1*Ln("gold"))*(1+(m.B.coin||0)/100)*Ho();i.k==="king"&&(s=i.T.coin),s=Math.max(1,Math.round(s));let r=Math.min(i.T.boss?24:s>30?4:s>6?3:s>2?2:1,s);for(let a=0;a<r;a++){let o=Math.random()*6.28,l=zt(3,9);m.drops.push({x:i.x,z:i.z,y:1+(i.air?4:0),vx:Math.cos(o)*l,vz:Math.sin(o)*l,vy:zt(6,11),v:Math.floor(s/r)+(a<s%r?1:0),t:0})}if(yt("kill",{x:i.x,z:i.z,y:i.air?4:0,sz:i.sz,col:i.col||i.T.col,boss:!!i.T.boss,face:i.face}),i.T.boss&&(t.st.bosses++,t.gems+=i.k==="king"?300:20,Vo(i.x,i.z,!0),i.k==="king"?(t.kingBeaten=!0,m.kingActive=!1,yt("victory",{}),yt("checkpoint",{auto:!0})):yt("banner",{icon:"\u{1F480}",title:"Boss defeated!",sub:"+20 \u{1F48E} and a golden chest"})),i.T.split)for(let a=0;a<3;a++)wi("runner",0,{x:i.x+zt(-2,2),z:i.z+zt(-2,2),raid:i.raid,hp:si.runner.hp*Fo().hp*1.4,max:si.runner.hp*Fo().hp*1.4});i.T.bomb&&O0(i)}function O0(i){yt("explode",{x:i.x,z:i.z,r:6,col:16742954});let t=36,e=m.hero;!e.dead&&te(e.x,e.z,i.x,i.z)<t&&La(i.dmg);for(let n of m.soldiers)!n.dead&&te(n.x,n.z,i.x,i.z)<t&&Da(n,i.dmg);te(0,0,i.x,i.z)<15**2&&lh(i.dmg)}function La(i){let t=m.hero,e=Qe();t.dead||t.inv>0||(t.hp-=i*(1-e.armor),t.hurtT=0,yt("heroHurt",{}),t.hp<=0&&(t.hp=0,t.dead=!0,t.respT=4,yt("heroDown",{})))}function Da(i,t){i.hp-=t,i.hp<=0&&(i.dead=!0,i.respT=9,yt("soldierDown",{x:i.x,z:i.z}))}function lh(i){let t=m.castle;t.hp-=i,t.hurtT=0,yt("castleHurt",{}),t.hp<=0&&!m.over&&(t.hp=0,m.over=!0,yt("defeat",{}))}function H0(i){let t=m.hero;if(t.dead)return;let e=qn();t.cd-=i;let n=m.S.set.manualAim&&(m.aimStick.x||m.aimStick.z),s=n?dr(t.x,t.z,e.range)||{x:t.x+m.aimStick.x,z:t.z+m.aimStick.z}:dr(t.x,t.z,e.range);if(n)t.aim=Math.atan2(m.aimStick.z,m.aimStick.x);else if(s){let a=Math.hypot(s.x-t.x,s.z-t.z)/(e.spd||999);t.aim=Math.atan2(s.z+(s.vz||0)*a-t.z,s.x+(s.vx||0)*a-t.x)}else{t.cd<0&&(t.cd=0);return}let r=0;for(;t.cd<=0&&r++<4;){t.cd+=1/e.rate;let a=2.6,o=t.aim;if(e.k==="laser"){$f(t.x,t.z,o,e.range,e.dmg,"hero"),yt("beam",{x1:t.x,z1:t.z,y:a,a:o,len:e.range,col:8057087,w:.35}),yt("shoot",{k:"laser"});continue}let l=(e.pellets||1)+(m.B.multi||0);for(let c=0;c<l;c++){let h=o+(l>1?(c-(l-1)/2)*.08+zt(-.03,.03):e.k==="bullet"&&e.rate>4?zt(-.05,.05):0);m.proj.push({k:e.k,src:"hero",x:t.x+Math.cos(h)*1.5,z:t.z+Math.sin(h)*1.5,y:a,vx:Math.cos(h)*e.spd,vz:Math.sin(h)*e.spd,vy:0,dmg:e.dmg,pierce:e.pierce||0,hit:[],life:e.range/e.spd+.05,splash:e.splash||0,tg:e.k==="rocket"?s:null,spd:e.spd})}yt("shoot",{k:e.k,x:t.x,z:t.z,a:o})}}function $f(i,t,e,n,s,r){let a=i+Math.cos(e)*n,o=t+Math.sin(e)*n,l=a-i,c=o-t,h=l*l+c*c,u=(i+a)/2,d=(t+o)/2;mn(u,d,n/2+3,f=>{let g=((f.x-i)*l+(f.z-t)*c)/h;if(g<0||g>1)return;let v=i+l*g,x=t+c*g;te(v,x,f.x,f.z)<(f.r+.8)**2&&pn(f,s,!0,r)})}function Zf(){if(m.stormCd>0||m.hero.dead||m.over)return!1;let i=mr();m.stormCd=i.cd;let t=m.hero,e=[];mn(t.x,t.z,30,n=>{e.push(n)});for(let n=0;n<i.n;n++){let s,r;if(e.length&&Math.random()<.8){let a=e[Math.floor(Math.random()*e.length)];s=a.x+zt(-1.5,1.5),r=a.z+zt(-1.5,1.5)}else{let a=zt(0,6.28),o=zt(0,22);s=t.x+Math.cos(a)*o,r=t.z+Math.sin(a)*o}m.proj.push({k:"storm",src:"hero",x:s,z:r,y:zt(28,40),vx:0,vz:0,vy:-55,delay:zt(0,.8),dmg:i.dmg,splash:3.2,life:4,hit:[]})}return yt("storm",{x:t.x,z:t.z}),!0}function V0(i,t){let e=Gn[i.tt],n=Pa(i);i.cd-=t,(i.retT===void 0||(i.retT-=t)<=0||!i.tgt||i.tgt.dead)&&(i.retT=.2,i.tgt=F0(i.x,i.z,n.range,!!e.air));let s=i.tgt;if(!s||s.dead||te(i.x,i.z,s.x,s.z)>n.range*n.range){i.tgt=null;return}if(i.ang=Math.atan2(s.z-i.z,s.x-i.x),i.cd>0)return;i.cd+=1/n.rate,i.cd<0&&(i.cd=0);let r=7+i.l*.25,a=s.air?5:s.sz;switch(i.fire=.15,i.tt){case"archer":if(m.proj.push({k:"tarrow",x:i.x,z:i.z,y:r,tg:s,spd:45,dmg:n.dmg,life:2}),i.l>=5){let o=dr(i.x,i.z,n.range)||s;m.proj.push({k:"tarrow",x:i.x,z:i.z,y:r,tg:o,spd:45,dmg:n.dmg*.7,life:2})}break;case"cannon":{let o=Math.hypot(s.x-i.x,s.z-i.z)/30;m.proj.push({k:"shell",x:i.x,z:i.z,y:r,sx:i.x,sz:i.z,tx:s.x+(s.vx||0)*o,tz:s.z+(s.vz||0)*o,T:o,t:0,h:3,dmg:n.dmg,splash:e.splash*(1+.05*i.l),life:5}),yt("shoot",{k:"cannon",x:i.x,z:i.z});break}case"mortar":{let o=Math.hypot(s.x-i.x,s.z-i.z)/18;m.proj.push({k:"shell",big:!0,x:i.x,z:i.z,y:r,sx:i.x,sz:i.z,tx:s.x+(s.vx||0)*o,tz:s.z+(s.vz||0)*o,T:o,t:0,h:14,dmg:n.dmg,splash:e.splash,life:6}),yt("shoot",{k:"cannon",x:i.x,z:i.z});break}case"frost":m.proj.push({k:"ice",x:i.x,z:i.z,y:r,tg:s,spd:38,dmg:n.dmg,slow:Math.min(.75,e.slow+.025*i.l),splash:e.splash,life:2});break;case"flame":m.proj.push({k:"flame",x:i.x,z:i.z,y:r-1,tg:s,spd:30,dmg:n.dmg,burn:e.burn*(1+.5*(i.l-1))*Math.pow(1.6,i.ring-1),life:1.2});break;case"tesla":{let o=[s],l=s,c=e.chain+Math.floor(i.l/3);for(let u=1;u<c;u++){let d=null,f=12*12;if(mn(l.x,l.z,12,g=>{if(o.includes(g))return;let v=te(l.x,l.z,g.x,g.z);v<f&&(f=v,d=g)}),!d)break;o.push(d),l=d}let h=[[i.x,r+1,i.z]];o.forEach((u,d)=>{h.push([u.x,u.air?5:u.sz*1.2,u.z]),pn(u,n.dmg*Math.pow(.85,d),!0)}),yt("bolt",{pts:h}),yt("shoot",{k:"zap"});break}case"laser":$f(i.x,i.z,i.ang,n.range,n.dmg,"tower"),yt("beam",{x1:i.x,z1:i.z,y:r+.5,a:i.ang,len:n.range,col:16730808,w:.3});break;case"missile":for(let o=0;o<e.multi;o++){let l=o===0?s:dr(i.x+zt(-8,8),i.z+zt(-8,8),n.range)||s;m.proj.push({k:"missile",x:i.x+zt(-1,1),z:i.z+zt(-1,1),y:r,vx:zt(-6,6),vz:zt(-6,6),vy:18,tg:l,spd:34,dmg:n.dmg,splash:e.splash,life:4,hit:[]})}yt("shoot",{k:"rocket",x:i.x,z:i.z});break}}function zf(i,t,e,n,s,r){mn(i,t,e+3,a=>{a.air&&!s||te(i,t,a.x,a.z)<(e+a.r)**2&&pn(a,n,r)}),yt("explode",{x:i,z:t,r:e,col:16752714})}function G0(i){for(let e of m.proj){if(e.life-=i,e.life<=0){e.done=!0;continue}switch(e.k){case"arrow":case"bolt":case"bullet":case"pellet":{e.x+=e.vx*i,e.z+=e.vz*i,mn(e.x,e.z,4,n=>{if(!e.hit.includes(n)&&te(e.x,e.z,n.x,n.z)<(n.r+.6)**2&&(e.hit.push(n),pn(n,e.dmg,!1,"hero"),yt("hit",{x:e.x,z:e.z,y:n.air?5:n.sz,col:16773296}),e.hit.length>e.pierce))return e.done=!0,!0});break}case"rocket":case"missile":{if(e.tg&&!e.tg.dead){let s=e.tg.x-e.x,r=e.tg.z-e.z,a=(e.tg.air?5:1)-e.y,o=Math.hypot(s,r,a)||1,l=e.spd||40,c=Math.min(1,i*(e.k==="missile"?4:8));e.vx+=(s/o*l-e.vx)*c,e.vz+=(r/o*l-e.vz)*c,e.vy+=(a/o*l-e.vy)*c}else e.k==="missile"&&(e.vy-=30*i);e.x+=e.vx*i,e.z+=e.vz*i,e.y+=(e.vy||0)*i;let n=e.y<=.3;n||mn(e.x,e.z,4,s=>{if(te(e.x,e.z,s.x,s.z)<(s.r+.8)**2)return n=!0,!0}),n&&(e.done=!0,zf(e.x,e.z,e.splash,e.dmg,!0,!1));break}case"tarrow":case"ice":case"flame":{let n=e.tg;if(!n||n.dead){e.done=!0;break}let s=n.air?5:n.sz*1.1,r=n.x-e.x,a=n.z-e.z,o=s-e.y,l=Math.hypot(r,o,a),c=e.spd*i;l<=c+n.r*.5?(e.done=!0,e.k==="tarrow"?pn(n,e.dmg,!1):e.k==="ice"?(mn(n.x,n.z,e.splash+3,h=>{te(n.x,n.z,h.x,h.z)<(e.splash+h.r)**2&&(pn(h,e.dmg,!0),h.slowT=2.2,h.slowA=Math.max(h.slowA,e.slow))}),yt("frost",{x:n.x,z:n.z,r:e.splash})):(pn(n,e.dmg,!0),n.burnT=3,n.burn=Math.max(n.burn,e.burn))):(e.vx=r/l*e.spd,e.vy=o/l*e.spd,e.vz=a/l*e.spd,e.x+=e.vx*i,e.y+=e.vy*i,e.z+=e.vz*i);break}case"shell":{e.t+=i;let n=Math.min(1,e.t/e.T);e.x=e.sx+(e.tx-e.sx)*n,e.z=e.sz+(e.tz-e.sz)*n,e.y=7*(1-n)+Math.sin(n*Math.PI)*e.h,n>=1&&(e.done=!0,zf(e.tx,e.tz,e.splash,e.dmg,!1,!1));break}case"storm":{if(e.delay>0){e.delay-=i;break}e.y+=e.vy*i,e.y<=0&&(e.done=!0,mn(e.x,e.z,e.splash+3,n=>{te(e.x,e.z,n.x,n.z)<(e.splash+n.r)**2&&pn(n,e.dmg,!0)}),yt("explode",{x:e.x,z:e.z,r:e.splash,col:10475775,small:!0}));break}case"carrow":{let n=e.tg;if(!n||n.dead){e.done=!0;break}let s=n.air?5:n.sz,r=n.x-e.x,a=n.z-e.z,o=s-e.y,l=Math.hypot(r,o,a),c=e.spd*i;l<=c+.5?(e.done=!0,pn(n,e.dmg,!1)):(e.vx=r/l*e.spd,e.vy=o/l*e.spd,e.vz=a/l*e.spd,e.x+=e.vx*i,e.y+=e.vy*i,e.z+=e.vz*i);break}case"sarrow":{let n=e.tg;if(!n||n.dead){e.done=!0;break}let s=n.air?5:n.sz,r=n.x-e.x,a=n.z-e.z,o=s-e.y,l=Math.hypot(r,o,a),c=e.spd*i;l<=c+.5?(e.done=!0,pn(n,e.dmg,!1)):(e.vx=r/l*e.spd,e.vy=o/l*e.spd,e.vz=a/l*e.spd,e.x+=e.vx*i,e.y+=e.vy*i,e.z+=e.vz*i);break}}}m.proj=m.proj.filter(e=>!e.done);let t=m.hero;for(let e of m.eproj){if(e.life-=i,e.x+=e.vx*i,e.z+=e.vz*i,e.life<=0){e.done=!0;continue}if(!t.dead&&te(e.x,e.z,t.x,t.z)<2.2){e.done=!0,La(e.dmg);continue}for(let n of m.soldiers)if(!n.dead&&te(e.x,e.z,n.x,n.z)<1.6){e.done=!0,Da(n,e.dmg);break}!e.done&&e.x*e.x+e.z*e.z<100&&(e.done=!0,lh(e.dmg))}m.eproj=m.eproj.filter(e=>!e.done)}function W0(i){let t=m.hero;for(let e of m.enemies){if(e.dead)continue;if(e.anim+=i,e.hitT-=i,e.slowT>0&&(e.slowT-=i,e.slowT<=0&&(e.slowA=0)),e.burnT>0&&(e.burnT-=i,e.hp-=e.burn*i,e.hp<=0)){nh(e);continue}if(e.stunT>0){e.stunT-=i,e.vx=e.vz=0;continue}if(e.T.boss&&Q0(e,i)){e.vx=e.vz=0;continue}if(e.T.heal&&(e.healT-=i,e.healT<=0&&(e.healT=2.4,yt("heal",{x:e.x,z:e.z}),mn(e.x,e.z,9,d=>{d!==e&&te(d.x,d.z,e.x,e.z)<81&&(d.hp=Math.min(d.max,d.hp+d.max*.1))}))),e.retT-=i,e.retT<=0&&(e.retT=.35,e.tgt=null,!e.air&&!e.T.king)){let d=e.T.ranged?20:8,f=d*d;if(!t.dead){let g=te(e.x,e.z,t.x,t.z);g<f&&(f=g,e.tgt=t)}for(let g of m.soldiers){if(g.dead)continue;let v=te(e.x,e.z,g.x,g.z);v<f&&(f=v,e.tgt=g)}}let n=e.tgt;n&&n.dead&&(n=e.tgt=null);let s=n?n.x:0,r=n?n.z:0,a=n?e.T.ranged?e.T.ranged:e.r+1.3:e.T.ranged?Math.max(e.T.ranged,10+e.r):9.5+e.r,o=s-e.x,l=r-e.z,c=Math.hypot(o,l)||1,h=e.x,u=e.z;if(c>a){let d=e.spd*(e.slowT>0?1-e.slowA:1)*i;e.x+=o/c*d,e.z+=l/c*d,e.face=Math.atan2(l,o)}else if(e.face=Math.atan2(l,o),e.acd-=i,e.acd<=0){if(e.acd=e.T.ranged?1.6:1,e.atk=.25,e.T.bomb){e.hp=0,nh(e);continue}if(e.T.ranged){let d=Math.atan2(l,o);m.eproj.push({x:e.x,z:e.z,y:1.6,vx:Math.cos(d)*22,vz:Math.sin(d)*22,dmg:e.dmg,life:1.4})}else n?n===t?La(e.dmg):Da(n,e.dmg):lh(e.dmg)}e.atk>0&&(e.atk-=i),e.vx=(e.x-h)/i,e.vz=(e.z-u)/i}if(!(m.frame&1))for(let e of m.enemies)e.dead||e.T.boss||mn(e.x,e.z,3,n=>{if(n===e||n.air!==e.air)return;let s=e.x-n.x,r=e.z-n.z,a=Math.hypot(s,r),o=(e.r+n.r)*.85;if(a>.01&&a<o){let l=(o-a)*.25;e.x+=s/a*l,e.z+=r/a*l}});m.enemies=m.enemies.filter(e=>!e.dead)}function X0(i){let t=Yn(),e=Wn[t.tier],n=m.hero,s=Qe();for(let r of m.soldiers){if(r.dead){r.respT-=i,r.respT<=0&&(r.dead=!1,r.hp=r.max,r.x=zt(-3,3),r.z=10,yt("soldierUp",{}));continue}if(r.anim+=i,r.cd-=i,r.retT-=i,r.retT<=0){r.retT=.3;let d=dr(r.x,r.z,e.range?e.range:10);r.tgt=d&&te(d.x,d.z,n.x,n.z)<30*30?d:null}let a,o,l;r.tgt&&!r.tgt.dead?(a=r.tgt.x,o=r.tgt.z,l=e.range?e.range*.9:r.tgt.r+1):(r.tgt=null,[a,o]=N0(r.i),l=.6);let c=a-r.x,h=o-r.z,u=Math.hypot(c,h)||1;if(r.moving=u>l,r.moving){let d=s.spd*(u>15?1.35:1.05)*i,f=Math.min(d,u-l);r.x+=c/u*f,r.z+=h/u*f,r.face=Math.atan2(h,c)}else if(r.tgt){if(r.face=Math.atan2(h,c),r.cd<=0){r.cd=1/e.rate,r.atk=.2;let d=e.dmg*t.mul*Math.pow(1.25,m.S.ring-1);e.range?(m.proj.push({k:"sarrow",st:t.tier,x:r.x,z:r.z,y:1.6,tg:r.tgt,spd:50,dmg:d,life:2}),t.tier>=3&&yt("shoot",{k:"musket",x:r.x,z:r.z})):(pn(r.tgt,d,!1),yt("hit",{x:r.tgt.x,z:r.tgt.z,y:1,col:16777215}))}}else r.moving||(r.face=n.face);r.atk>0&&(r.atk-=i)}}function q0(i){let t=m.hero,e=null;if(!t.dead){for(let n of m.pads)if(ri(n)&&te(n.dx,n.dz,t.x,t.z)<3.4*3.4){e=n;break}}if(e!==m.curPad&&(m.curPad=e,m.padT=0),e&&e.l<Dn(e)&&(m.padT+=i,m.padT>.25)){let n=Ei(e);if(n===0)ih(e);else if(m.S.coins>0){let s=Math.max(n/1,30),r=Math.min(s*i,m.S.coins,n-e.paid);m.S.coins-=r,e.paid+=r,m.paying=.15,e.paid>=n-.001&&ih(e)}}m.paying>0&&(m.paying-=i);for(let n of m.pads)!n.l||!ri(n)||n.kind==="tower"&&(V0(n,i),n.fire>0&&(n.fire-=i))}function ih(i){let t=m.S,e=i.l,n=i.kind==="armory"?qn().tier:0,s=i.kind==="barracks"?Yn().tier:0;switch(i.l++,i.paid=0,t.st.upgrades++,i.kind==="tower"&&t.st.towerUps++,Vf(),yt("levelup",{pad:i,before:e}),i.kind){case"expand":t.ring++,t.gems+=25,yt("banner",{icon:"\u{1F6A9}",title:"New land: "+un[t.ring].name,sub:"New towers, mines and stronger carrots ahead! +25 \u{1F48E}"}),yt("expand",{ring:t.ring}),yt("checkpoint",{auto:!0}),t.ring===6||t.ring===2||t.ring;break;case"king":m.kingActive=!0,wi("king",-Math.PI/2,{bk:8,bt:3});for(let r=0;r<6;r++)wi("golem",-Math.PI/2+zt(-.6,.6));yt("banner",{icon:"\u{1F451}",title:"The Carrot King awakens!",sub:"Defeat him to save the kingdom"});break;case"armory":{let r=qn();r.tier!==n&&yt("banner",{icon:r.icon,title:"NEW WEAPON: "+r.name+"!",sub:"Your knight is way stronger now"});break}case"barracks":{oh(!1);let r=Yn();e===0?yt("banner",{icon:"\u2694\uFE0F",title:"Your army joins you!",sub:"Soldiers ride with you and fight"}):r.tier!==s&&yt("banner",{icon:"\u2694\uFE0F",title:"Army upgraded: "+Wn[r.tier].name+"!",sub:r.count+" soldiers fight by your side"});break}case"smith":{let r=Qe();m.hero.hp=r.maxhp;break}case"castle":{let r=ai();m.castle.hp=r.maxhp;break}case"stable":(i.l===4||i.l===7||i.l===10)&&yt("banner",{icon:"\u{1F40E}",title:["","","","","White Stallion!","","","Armored Warhorse!","","","Golden Unicorn!"][i.l],sub:"Faster riding, bigger coin magnet"});break;case"tower":e===0?yt("banner",{icon:Gn[i.tt].icon,title:Gn[i.tt].name+" built!",sub:"Stand on its pad again to upgrade it",small:!0}):i.l===10&&yt("banner",{icon:"\u2B50",title:Gn[i.tt].name+" MAXED!",sub:"",small:!0});break;case"mine":e===0&&yt("banner",{icon:"\u26CF\uFE0F",title:"Gold mine opened!",sub:"Earns coins all the time",small:!0});break}m.income=ah(),Hf(),$n()>=1&&t.kingBeaten&&!t.finished&&(t.finished=!0,yt("finished",{}))}function Vo(i,t,e){let n=ko().cost,s=Math.max(60,Pn()*25);e&&(s*=2.5),m.chests.push({x:i,z:t,v:Math.round(s*(1+.1*Ln("gold"))),gold:!!e,t:0})}function Y0(i){let t=m.hero,e=Qe().mag;for(let n of m.drops){if(n.t+=i,n.vy-=30*i,n.y+=n.vy*i,n.y<.4&&(n.y=.4,n.vy=Math.abs(n.vy)*.35,n.vx*=.6,n.vz*=.6),t.dead){n.x+=n.vx*i,n.z+=n.vz*i;continue}let s=t.x-n.x,r=t.z-n.z,a=Math.hypot(s,r)||1;if(a<e){n.got=!0,m.S.coins+=n.v,m.S.st.coinsEarned+=n.v,n.bonus||(m.baseEarned=(m.baseEarned||0)+n.v),yt("coin",{v:n.v,x:n.x,z:n.z});continue}if(n.t>8){let o=n.t>8?60:40+(e-a)*3;n.vx+=s/a*o*i*5,n.vz+=r/a*o*i*5;let l=Math.hypot(n.vx,n.vz),c=55;l>c&&(n.vx*=c/l,n.vz*=c/l)}else n.vx*=Math.pow(.05,i),n.vz*=Math.pow(.05,i);n.x+=n.vx*i,n.z+=n.vz*i,a<1.8&&n.t>.25&&(n.got=!0,m.S.coins+=n.v,m.S.st.coinsEarned+=n.v,n.bonus||(m.baseEarned=(m.baseEarned||0)+n.v),yt("coin",{v:n.v}))}if(m.drops=m.drops.filter(n=>!n.got),m.chestT-=i,m.chestT<=0&&(m.chestT=zt(45,75),m.chests.length<3)){let n=zt(0,6.28),s=zt(22,_e[m.S.ring]-6);Vo(Math.cos(n)*s,Math.sin(n)*s,Math.random()<.15),yt("toast",{text:"\u{1F381} A treasure chest appeared!"})}for(let n of m.chests)if(n.t+=i,!t.dead&&te(n.x,n.z,t.x,t.z)<3.5*3.5){n.done=!0,m.S.st.chests++,n.gold&&(m.S.gems+=3),Math.random()<(n.gold?.85:.3)&&m.loot.push({it:zs(Ea(n.gold?2:0,m.B.luck||0)),x:n.x+1.5,z:n.z+1.5,t:0});let s=Math.min(20,Math.max(4,Math.round(n.v/15)));for(let r=0;r<s;r++){let a=zt(0,6.28),o=zt(3,9);m.drops.push({bonus:!0,x:n.x,z:n.z,y:1.5,vx:Math.cos(a)*o,vz:Math.sin(a)*o,vy:zt(10,16),v:Math.floor(n.v/s)+(r<n.v%s?1:0),t:0})}yt("chest",{x:n.x,z:n.z,gold:n.gold,v:n.v})}m.chests=m.chests.filter(n=>!n.done);for(let n of m.loot)n.t+=i,!t.dead&&n.t>.4&&te(n.x,n.z,t.x,t.z)<e*e&&(n.done=!0,Ta(n.it));m.loot=m.loot.filter(n=>!n.done)}function Jf(i){let t=m.S.st;return i.startsWith("kt:")?t.kt[i.slice(3)]||0:t[i]||0}function Kf(i){let t=m.S,e=t.ring,n=Math.max(80,ko().cost),s=Oc.filter(c=>si[c].ring<=e&&c!=="grunt"&&si[c].w>0),r=[()=>({t:"kills",n:25+8*e,txt:"Smash {n} carrots"}),()=>({t:"upgrades",n:4+e,txt:"Upgrade anything {n} times"}),()=>({t:"towerUps",n:3+Math.ceil(e/2),txt:"Upgrade towers {n} times"}),()=>({t:"coinsEarned",n:Math.round(n*2.5/10)*10,txt:"Collect {n} coins"}),()=>({t:"chests",n:2,txt:"Open {n} treasure chests"}),()=>({t:"raids",n:1,txt:"Survive the next night raid"})];s.length&&r.push(()=>{let c=s[Math.floor(Math.random()*s.length)];return{t:"kt:"+c,n:6+2*e,txt:"Defeat {n} "+si[c].name+"s"}}),e>=3&&r.push(()=>({t:"bosses",n:1,txt:"Defeat a raid boss"}));let a=(t.quests||[]).map(c=>c.t),o,l=0;do o=r[Math.floor(Math.random()*r.length)](),l++;while(a.includes(o.t)&&l<20);return o.base=Jf(o.t),o.txt=o.txt.replace("{n}",o.n.toLocaleString("en")),o.coins=Math.round(Math.max(80,Pn()*45)/5)*5,o.gems=4+e,o}function Go(i){return Math.min(i.n,Jf(i.t)-i.base)}function $0(){let i=m.S;i.quests.forEach((t,e)=>{Go(t)>=t.n&&(i.coins+=t.coins,i.gems+=t.gems,yt("quest",{q:t}),i.quests[e]=Kf(e))})}function Z0(){let i=m.S;i.tut===0&&m.time>1?(i.tut=1,yt("tip",{text:"Drag anywhere to ride your horse. Your knight shoots by himself!"})):i.tut===1&&m.time>7?(i.tut=2,yt("tip",{text:"Ride onto a glowing pad to build. Follow the bouncing arrow!"})):i.tut===2&&i.st.upgrades>=1?(i.tut=3,yt("tip",{text:"Carrots drop coins. Smash them and keep building!"})):i.tut===3&&i.st.upgrades>=5?(i.tut=4,yt("tip",{text:"Tip: the Barracks gives you an army that rides with you."})):i.tut===4&&m.raidT<25&&m.raidT>20&&(i.tut=5,yt("tip",{text:"Night raids come every few minutes. Protect the castle!"}))}function ch(i){if(m.over)return;m.time+=i,m.S.time+=i,m.frame=(m.frame||0)+1,m.tod=(m.tod+i/ba)%1,m.S.tod=m.tod,m.combo.n&&(m.combo.t-=i,m.combo.t<=0&&(m.combo.n=0)),m.cryT>0&&(m.cryT-=i);for(let s in m.ab)m.ab[s]>0&&(m.ab[s]-=i);let t=m.hero,e=Qe();if(t.inv>0&&(t.inv-=i),(t.dashT>0||t.jumpT>0)&&j0(i),t.dead)t.respT-=i,t.respT<=0&&(t.dead=!1,t.hp=e.maxhp,t.x=0,t.z=14,yt("heroUp",{}));else if(!(t.dashT>0||t.jumpT>0)){let s=m.joy.x,r=m.joy.z,a=Math.hypot(s,r);a>1&&(s/=a,r/=a),t.moving=a>.1,t.moving&&(t.x+=s*e.spd*i,t.z+=r*e.spd*i,t.face=Math.atan2(r,s),t.anim+=i);let o=_e[m.S.ring]-1.5,l=Math.hypot(t.x,t.z);if(l>o&&(t.x*=o/l,t.z*=o/l),l<10.5){let c=10.5/Math.max(l,.01);t.x*=c,t.z*=c}t.hurtT+=i,t.hurtT>4&&(t.hp=Math.min(e.maxhp,t.hp+e.maxhp*.06*i))}m.castle.hurtT+=i,z0(),H0(i),m.stormCd>0&&(m.stormCd-=i);let n=ai();if(m.castle.cd-=i,m.castle.cd<=0){let s=dr(0,0,n.range);if(s){m.castle.cd=1/n.rate;for(let r of[-6,6])m.proj.push({k:"carrow",x:r,z:-2,y:12,tg:s,spd:50,dmg:n.dmg,life:2})}}if(m.castle.hurtT>6&&(m.castle.hp=Math.min(n.maxhp,m.castle.hp+n.maxhp*.01*i)),q0(i),X0(i),k0(i),W0(i),G0(i),Y0(i),tg(i),m.mineT+=i,m.income>0){let s=m.income*i;m.S.coins+=s,m.S.st.coinsEarned+=s,m.baseEarned=(m.baseEarned||0)+s}if(m.mineT>4){m.mineT=0;for(let s of m.pads)s.kind==="mine"&&s.l&&ri(s)&&yt("mineTick",{pad:s,v:Math.round(pr(s)*4)})}if(m.ernT=(m.ernT||0)+i,m.ernT>=5){let s=m.baseEarned-(m.ernLast??m.baseEarned);m.ernLast=m.baseEarned,m.S.ern=(m.S.ern||2)*.9+s/m.ernT*.1,m.ernT=0}m.questT+=i,m.questT>.5&&(m.questT=0,$0(),Z0(),m.guide=ko())}function J0(i){let t=If.find(s=>s.id===i),e=Ln(i);if(!t||e>=t.max)return!1;let n=Pf(e);return m.S.gems<n?!1:(m.S.gems-=n,m.S.perks[i]=e+1,m.income=ah(),i==="fort"&&(m.castle.hp=ai().maxhp),i==="army"&&oh(!1),!0)}function hh(i){i=(i||"").trim().toLowerCase();let t=Lf[i];return t?m.S.codes[i]?{ok:!1,msg:"Code already used on this save"}:(m.S.codes[i]=!0,t.coins&&(m.S.coins+=t.coins),t.gems&&(m.S.gems+=t.gems),{ok:!0,msg:t.msg}):{ok:!1,msg:"Unknown code"}}function Ff(){let i=qn();return i.dmg*i.rate*(i.pellets||1)*(1+(m.B.multi||0)*.6)}var K0=()=>1-(m.B.cdr||0)/100;function Bf(){let i=m.hero;return Math.hypot(m.joy.x,m.joy.z)>.15?Math.atan2(m.joy.z,m.joy.x):i.face}function uh(i){return i==="storm"?m.stormCd:m.ab[i]}function Wo(i){if(i==="storm")return mr().cd;let t=m.S.skills||{};return(Df[i].cd-(i==="charge"?.5*(t.chargeM||0):0))*K0()}function Fs(i){let t=m.hero;if(t.dead||m.over)return!1;if(i==="storm")return Zf();if(m.ab[i]>0||t.dashT>0||t.jumpT>0)return!1;if(m.ab[i]=Wo(i),i==="charge")t.dashT=.38,t.dashA=Bf(),t.face=t.dashA,t.inv=.45,t.hitSet=[],yt("charge",{});else if(i==="slam"){let e=Bf(),n=11;t.jumpT=.6,t.jumpMax=.6,t.jx0=t.x,t.jz0=t.z,t.jx1=t.x+Math.cos(e)*n,t.jz1=t.z+Math.sin(e)*n,t.inv=.7,t.face=e,yt("jump",{})}else if(i==="cry"){m.cryT=8+(m.B.cryT||0);let e=Qe();t.hp=Math.min(e.maxhp,t.hp+e.maxhp*.25);for(let n of m.soldiers)n.dead||(n.hp=Math.min(n.max,n.hp+n.max*.4));yt("cry",{x:t.x,z:t.z})}return!0}function kf(){let i=m.hero,t=_e[m.S.ring]-1.5,e=Math.hypot(i.x,i.z);if(e>t&&(i.x*=t/e,i.z*=t/e),e<10.5){let n=10.5/Math.max(e,.01);i.x*=n,i.z*=n}}function j0(i){let t=m.hero;if(t.dashT>0){t.dashT-=i;let e=55;t.x+=Math.cos(t.dashA)*e*i,t.z+=Math.sin(t.dashA)*e*i,t.anim+=i*2,t.moving=!0,kf();let n=Ff()*1.6*(1+(m.B.chargeD||0)/100);mn(t.x,t.z,5,s=>{t.hitSet.includes(s)||s.air||te(t.x,t.z,s.x,s.z)<(3+s.r)**2&&(t.hitSet.push(s),pn(s,n,!1,"hero"),s.T.boss||(s.x+=Math.cos(t.dashA)*4+Math.cos(t.dashA+Math.PI/2)*(Math.random()-.5)*6,s.z+=Math.sin(t.dashA)*4,s.stunT=.6))})}else if(t.jumpT>0){t.jumpT-=i;let e=1-Math.max(0,t.jumpT)/t.jumpMax;if(t.x=t.jx0+(t.jx1-t.jx0)*e,t.z=t.jz0+(t.jz1-t.jz0)*e,t.jy=Math.sin(e*Math.PI)*7,kf(),t.jumpT<=0){t.jy=0;let n=7.5*(1+(m.B.slamD||0)/200),s=Ff()*2.6*(1+(m.B.slamD||0)/100);mn(t.x,t.z,n+3,r=>{if(te(t.x,t.z,r.x,r.z)<(n+r.r)**2)if(pn(r,s,!0,"hero"),r.T.boss)r.stunT=.5;else{r.stunT=1.8;let a=Math.atan2(r.z-t.z,r.x-t.x);r.x+=Math.cos(a)*3,r.z+=Math.sin(a)*3}}),yt("slam",{x:t.x,z:t.z,r:n})}}}function Q0(i,t){let e=m.hero,n=Sa[i.bk||Math.min(8,m.S.ring)]||Sa[1];if(i.dashT>0){i.dashT-=t,i.x+=Math.cos(i.dashA)*32*t,i.z+=Math.sin(i.dashA)*32*t,i.anim+=t*3,!e.dead&&te(i.x,i.z,e.x,e.z)<(i.r+2.5)**2&&!i.dashHit&&(i.dashHit=!0,La(i.dmg*1.2));for(let o of m.soldiers)!o.dead&&te(i.x,i.z,o.x,o.z)<(i.r+1.5)**2&&Da(o,i.dmg);return!0}if(i.windT>0){if(i.windT-=t,i.windT<=0&&i.pending){let o=i.pending;if(i.pending=null,o==="charge"&&(i.dashT=.9,i.dashHit=!1),o==="fan"){for(let l=0;l<20;l++){let c=l/20*Math.PI*2+i.anim;m.eproj.push({x:i.x,z:i.z,y:2,vx:Math.cos(c)*18,vz:Math.sin(c)*18,dmg:i.dmg*.5,life:2.2,big:!0})}yt("bossFan",{x:i.x,z:i.z})}}return!0}if(i.bt=(i.bt===void 0?3:i.bt)-t,i.bt>0)return!1;let s=!e.dead&&te(i.x,i.z,e.x,e.z)<40*40,r=i.k==="king"?["slam","fan","summon","charge","meteor"]:n.atk,a=r[Math.floor(Math.random()*r.length)];if(i.bt=(i.k==="king"?3:4.5)+Math.random()*2,a==="slam")m.tele.push({k:"circle",x:i.x,z:i.z,r:8+i.r,t:0,T:1.3,dmg:i.dmg*1.4}),i.windT=1.3;else if(a==="summon"){for(let o=0;o<5;o++)wi("runner",0,{x:i.x+zt(-4,4),z:i.z+zt(-4,4),raid:i.raid});yt("summon",{x:i.x,z:i.z})}else if(a==="fan")i.windT=.8,i.pending="fan",m.tele.push({k:"circle",x:i.x,z:i.z,r:i.r+3,t:0,T:.8,dmg:0});else if(a==="charge"&&s)i.dashA=Math.atan2(e.z-i.z,e.x-i.x),i.face=i.dashA,i.windT=1,i.pending="charge",m.tele.push({k:"line",x:i.x,z:i.z,a:i.dashA,len:30,w:i.r*2+1,t:0,T:1,dmg:0});else if(a==="meteor"&&s)for(let o=0;o<6;o++)m.tele.push({k:"circle",x:e.x+zt(-9,9),z:e.z+zt(-9,9),r:4,t:-o*.15,T:1.4,dmg:i.dmg*.9,meteor:!0});else m.tele.push({k:"circle",x:i.x,z:i.z,r:8+i.r,t:0,T:1.3,dmg:i.dmg*1.4}),i.windT=1.3;return!0}function tg(i){let t=m.hero;for(let e of m.tele)if(e.t+=i,!(e.t<e.T)&&(e.done=!0,!(e.k!=="circle"||!e.dmg))){!t.dead&&te(t.x,t.z,e.x,e.z)<e.r*e.r&&La(e.dmg);for(let n of m.soldiers)!n.dead&&te(n.x,n.z,e.x,e.z)<e.r*e.r&&Da(n,e.dmg);yt("explode",{x:e.x,z:e.z,r:e.r,col:e.meteor?16734746:16747082})}m.tele=m.tele.filter(e=>!e.done)}var pd="170";var eg=0,jf=1,ng=2;var lm=1,md=2,Pi=3,os=0,qe=1,bn=2,hi=0,zr=1,gn=2,Qf=3,tp=4,ig=5,Xs=100,sg=101,rg=102,ag=103,og=104,lg=200,cg=201,hg=202,ug=203,qh=204,Yh=205,dg=206,fg=207,pg=208,mg=209,gg=210,xg=211,vg=212,_g=213,yg=214,$h=0,Zh=1,Jh=2,Or=3,Kh=4,jh=5,Qh=6,tu=7,cm=0,Mg=1,bg=2,as=0,gd=1,xd=2,vd=3,ro=4,Sg=5,_d=6,yd=7;var hm=300,Hr=301,Vr=302,eu=303,nu=304,Ql=306,Ja=1e3,Di=1001,iu=1002,Sn=1003,wg=1004;var Xo=1005;var li=1006,fh=1007;var Ui=1008;var Bi=1009,um=1010,dm=1011,Ka=1012,Md=1013,Ys=1014,ci=1015,ei=1016,bd=1017,Sd=1018,Gr=1020,fm=35902,pm=1021,mm=1022,Qn=1023,gm=1024,xm=1025,Fr=1026,Wr=1027,wd=1028,Ed=1029,vm=1030,Td=1031;var Ad=1033,yl=33776,Ml=33777,bl=33778,Sl=33779,su=35840,ru=35841,au=35842,ou=35843,lu=36196,cu=37492,hu=37496,uu=37808,du=37809,fu=37810,pu=37811,mu=37812,gu=37813,xu=37814,vu=37815,_u=37816,yu=37817,Mu=37818,bu=37819,Su=37820,wu=37821,wl=36492,Eu=36494,Tu=36495,_m=36283,Au=36284,Ru=36285,Cu=36286;var El=2300,Iu=2301,ph=2302,ep=2400,np=2401,ip=2402;var Eg=3200,Tg=3201;var ym=0,Ag=1,ss="",We="srgb",jr="srgb-linear",tc="linear",ae="srgb";var gr=7680;var sp=519,Rg=512,Cg=513,Ig=514,Mm=515,Pg=516,Lg=517,Dg=518,Ug=519,Pu=35044,bm=35048;var rp="300 es",Ni=2e3,Tl=2001,ls=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ap=1234567,Xa=Math.PI/180,ja=180/Math.PI;function zi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]+"-"+tn[t&255]+tn[t>>8&255]+"-"+tn[t>>16&15|64]+tn[t>>24&255]+"-"+tn[e&63|128]+tn[e>>8&255]+"-"+tn[e>>16&255]+tn[e>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function Xe(i,t,e){return Math.max(t,Math.min(e,i))}function Rd(i,t){return(i%t+t)%t}function Ng(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function zg(i,t,e){return i!==t?(e-i)/(t-i):0}function qa(i,t,e){return(1-e)*i+e*t}function Fg(i,t,e,n){return qa(i,t,1-Math.exp(-e*n))}function Bg(i,t=1){return t-Math.abs(Rd(i,t*2)-t)}function kg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Og(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Hg(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Vg(i,t){return i+Math.random()*(t-i)}function Gg(i){return i*(.5-Math.random())}function Wg(i){i!==void 0&&(ap=i);let t=ap+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Xg(i){return i*Xa}function qg(i){return i*ja}function Yg(i){return(i&i-1)===0&&i!==0}function $g(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Zg(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Jg(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),d=a((t-n)/2),f=r((n-t)/2),g=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function jn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ue(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Sm={DEG2RAD:Xa,RAD2DEG:ja,generateUUID:zi,clamp:Xe,euclideanModulo:Rd,mapLinear:Ng,inverseLerp:zg,lerp:qa,damp:Fg,pingpong:Bg,smoothstep:kg,smootherstep:Og,randInt:Hg,randFloat:Vg,randFloatSpread:Gg,seededRandom:Wg,degToRad:Xg,radToDeg:qg,isPowerOfTwo:Yg,ceilPowerOfTwo:$g,floorPowerOfTwo:Zg,setQuaternionFromProperEuler:Jg,normalize:ue,denormalize:jn},rt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Gt=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],v=s[0],x=s[3],p=s[6],b=s[1],E=s[4],_=s[7],D=s[2],T=s[5],C=s[8];return r[0]=a*v+o*b+l*D,r[3]=a*x+o*E+l*T,r[6]=a*p+o*_+l*C,r[1]=c*v+h*b+u*D,r[4]=c*x+h*E+u*T,r[7]=c*p+h*_+u*C,r[2]=d*v+f*b+g*D,r[5]=d*x+f*E+g*T,r[8]=d*p+f*_+g*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=u*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=d*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(mh.makeScale(t,e)),this}rotate(t){return this.premultiply(mh.makeRotation(-t)),this}translate(t,e){return this.premultiply(mh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},mh=new Gt;function wm(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Al(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Kg(){let i=Al("canvas");return i.style.display="block",i}var op={};function Ga(i){i in op||(op[i]=!0,console.warn(i))}function jg(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Qg(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function tx(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Zt={enabled:!0,workingColorSpace:jr,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ae&&(i.r=Fi(i.r),i.g=Fi(i.g),i.b=Fi(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ae&&(i.r=Br(i.r),i.g=Br(i.g),i.b=Br(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ss?tc:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Fi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Br(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var lp=[.64,.33,.3,.6,.15,.06],cp=[.2126,.7152,.0722],hp=[.3127,.329],up=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dp=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Zt.define({[jr]:{primaries:lp,whitePoint:hp,transfer:tc,toXYZ:up,fromXYZ:dp,luminanceCoefficients:cp,workingColorSpaceConfig:{unpackColorSpace:We},outputColorSpaceConfig:{drawingBufferColorSpace:We}},[We]:{primaries:lp,whitePoint:hp,transfer:ae,toXYZ:up,fromXYZ:dp,luminanceCoefficients:cp,outputColorSpaceConfig:{drawingBufferColorSpace:We}}});var xr,Lu=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{xr===void 0&&(xr=Al("canvas")),xr.width=t.width,xr.height=t.height;let n=xr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=xr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Al("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Fi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Fi(e[n]/255)*255):e[n]=Fi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ex=0,Rl=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ex++}),this.uuid=zi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(gh(s[a].image)):r.push(gh(s[a]))}else r=gh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function gh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Lu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var nx=0,xn=class i extends ls{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Di,s=Di,r=li,a=Ui,o=Qn,l=Bi,c=i.DEFAULT_ANISOTROPY,h=ss){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nx++}),this.uuid=zi(),this.name="",this.source=new Rl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==hm)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ja:t.x=t.x-Math.floor(t.x);break;case Di:t.x=t.x<0?0:1;break;case iu:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ja:t.y=t.y-Math.floor(t.y);break;case Di:t.y=t.y<0?0:1;break;case iu:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=hm;xn.DEFAULT_ANISOTROPY=1;var De=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],v=l[2],x=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-x)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+x)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,_=(f+1)/2,D=(p+1)/2,T=(h+d)/4,C=(u+v)/4,P=(g+x)/4;return E>_&&E>D?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=T/n,r=C/n):_>D?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=T/s,r=P/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=C/r,s=P/r),this.set(n,s,r,e),this}let b=Math.sqrt((x-g)*(x-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(x-g)/b,this.y=(u-v)/b,this.z=(d-h)/b,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Du=class extends ls{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new De(0,0,t,e),this.scissorTest=!1,this.viewport=new De(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:li,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new xn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Rl(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},on=class extends Du{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Cl=class extends xn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Uu=class extends xn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],g=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==d||c!==f||h!==g){let x=1-o,p=l*d+c*f+h*g+u*v,b=p>=0?1:-1,E=1-p*p;if(E>Number.EPSILON){let D=Math.sqrt(E),T=Math.atan2(D,p*b);x=Math.sin(x*T)/D,o=Math.sin(o*T)/D}let _=o*b;if(l=l*x+d*_,c=c*x+f*_,h=h*x+g*_,u=u*x+v*_,x===1-o){let D=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=D,c*=D,h*=D,u*=D}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-o*f,t[e+2]=c*g+h*f+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Xe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(fp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(fp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return xh.copy(this).projectOnVector(t),this.sub(xh)}reflect(t){return this.sub(xh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xh=new I,fp=new vn,ki=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Zn):Zn.fromBufferAttribute(r,a),Zn.applyMatrix4(t.matrixWorld),this.expandByPoint(Zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),qo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),qo.copy(n.boundingBox)),qo.applyMatrix4(t.matrixWorld),this.union(qo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Zn),Zn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ua),Yo.subVectors(this.max,Ua),vr.subVectors(t.a,Ua),_r.subVectors(t.b,Ua),yr.subVectors(t.c,Ua),ji.subVectors(_r,vr),Qi.subVectors(yr,_r),Bs.subVectors(vr,yr);let e=[0,-ji.z,ji.y,0,-Qi.z,Qi.y,0,-Bs.z,Bs.y,ji.z,0,-ji.x,Qi.z,0,-Qi.x,Bs.z,0,-Bs.x,-ji.y,ji.x,0,-Qi.y,Qi.x,0,-Bs.y,Bs.x,0];return!vh(e,vr,_r,yr,Yo)||(e=[1,0,0,0,1,0,0,0,1],!vh(e,vr,_r,yr,Yo))?!1:($o.crossVectors(ji,Qi),e=[$o.x,$o.y,$o.z],vh(e,vr,_r,yr,Yo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ti),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Ti=[new I,new I,new I,new I,new I,new I,new I,new I],Zn=new I,qo=new ki,vr=new I,_r=new I,yr=new I,ji=new I,Qi=new I,Bs=new I,Ua=new I,Yo=new I,$o=new I,ks=new I;function vh(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ks.fromArray(i,r);let o=s.x*Math.abs(ks.x)+s.y*Math.abs(ks.y)+s.z*Math.abs(ks.z),l=t.dot(ks),c=e.dot(ks),h=n.dot(ks);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var ix=new ki,Na=new I,_h=new I,cs=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):ix.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Na.subVectors(t,this.center);let e=Na.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Na,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(_h.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Na.copy(t.center).add(_h)),this.expandByPoint(Na.copy(t.center).sub(_h))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ai=new I,yh=new I,Zo=new I,ts=new I,Mh=new I,Jo=new I,bh=new I,Il=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ai)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ai.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ai.copy(this.origin).addScaledVector(this.direction,e),Ai.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){yh.copy(t).add(e).multiplyScalar(.5),Zo.copy(e).sub(t).normalize(),ts.copy(this.origin).sub(yh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Zo),o=ts.dot(this.direction),l=-ts.dot(Zo),c=ts.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let v=1/h;u*=v,d*=v,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(yh).addScaledVector(Zo,d),f}intersectSphere(t,e){Ai.subVectors(t.center,this.origin);let n=Ai.dot(this.direction),s=Ai.dot(Ai)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ai)!==null}intersectTriangle(t,e,n,s,r){Mh.subVectors(e,t),Jo.subVectors(n,t),bh.crossVectors(Mh,Jo);let a=this.direction.dot(bh),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ts.subVectors(this.origin,t);let l=o*this.direction.dot(Jo.crossVectors(ts,Jo));if(l<0)return null;let c=o*this.direction.dot(Mh.cross(ts));if(c<0||l+c>a)return null;let h=-o*ts.dot(bh);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ne=class i{constructor(t,e,n,s,r,a,o,l,c,h,u,d,f,g,v,x){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,d,f,g,v,x)}set(t,e,n,s,r,a,o,l,c,h,u,d,f,g,v,x){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Mr.setFromMatrixColumn(t,0).length(),r=1/Mr.setFromMatrixColumn(t,1).length(),a=1/Mr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-v*c,e[9]=-o*l,e[2]=v-d*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,v=c*u;e[0]=d+v*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=v+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,v=c*u;e[0]=d-v*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=v-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+v,e[1]=l*u,e[5]=v*c+d,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=v-d*u,e[8]=g*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-v*u}else if(t.order==="XZY"){let d=a*l,f=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+v,e[5]=a*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(sx,t,rx)}lookAt(t,e,n){let s=this.elements;return yn.subVectors(t,e),yn.lengthSq()===0&&(yn.z=1),yn.normalize(),es.crossVectors(n,yn),es.lengthSq()===0&&(Math.abs(n.z)===1?yn.x+=1e-4:yn.z+=1e-4,yn.normalize(),es.crossVectors(n,yn)),es.normalize(),Ko.crossVectors(yn,es),s[0]=es.x,s[4]=Ko.x,s[8]=yn.x,s[1]=es.y,s[5]=Ko.y,s[9]=yn.y,s[2]=es.z,s[6]=Ko.z,s[10]=yn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],v=n[6],x=n[10],p=n[14],b=n[3],E=n[7],_=n[11],D=n[15],T=s[0],C=s[4],P=s[8],w=s[12],M=s[1],L=s[5],V=s[9],k=s[13],Y=s[2],et=s[6],q=s[10],it=s[14],X=s[3],lt=s[7],R=s[11],N=s[15];return r[0]=a*T+o*M+l*Y+c*X,r[4]=a*C+o*L+l*et+c*lt,r[8]=a*P+o*V+l*q+c*R,r[12]=a*w+o*k+l*it+c*N,r[1]=h*T+u*M+d*Y+f*X,r[5]=h*C+u*L+d*et+f*lt,r[9]=h*P+u*V+d*q+f*R,r[13]=h*w+u*k+d*it+f*N,r[2]=g*T+v*M+x*Y+p*X,r[6]=g*C+v*L+x*et+p*lt,r[10]=g*P+v*V+x*q+p*R,r[14]=g*w+v*k+x*it+p*N,r[3]=b*T+E*M+_*Y+D*X,r[7]=b*C+E*L+_*et+D*lt,r[11]=b*P+E*V+_*q+D*R,r[15]=b*w+E*k+_*it+D*N,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],v=t[7],x=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*o*d+n*c*d+s*o*f-n*l*f)+v*(+e*l*f-e*c*d+r*a*d-s*a*f+s*c*h-r*l*h)+x*(+e*c*u-e*o*f-r*a*u+n*a*f+r*o*h-n*c*h)+p*(-s*o*h-e*l*u+e*o*d+s*a*u-n*a*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],v=t[13],x=t[14],p=t[15],b=u*x*c-v*d*c+v*l*f-o*x*f-u*l*p+o*d*p,E=g*d*c-h*x*c-g*l*f+a*x*f+h*l*p-a*d*p,_=h*v*c-g*u*c+g*o*f-a*v*f-h*o*p+a*u*p,D=g*u*l-h*v*l-g*o*d+a*v*d+h*o*x-a*u*x,T=e*b+n*E+s*_+r*D;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/T;return t[0]=b*C,t[1]=(v*d*r-u*x*r-v*s*f+n*x*f+u*s*p-n*d*p)*C,t[2]=(o*x*r-v*l*r+v*s*c-n*x*c-o*s*p+n*l*p)*C,t[3]=(u*l*r-o*d*r-u*s*c+n*d*c+o*s*f-n*l*f)*C,t[4]=E*C,t[5]=(h*x*r-g*d*r+g*s*f-e*x*f-h*s*p+e*d*p)*C,t[6]=(g*l*r-a*x*r-g*s*c+e*x*c+a*s*p-e*l*p)*C,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*f+e*l*f)*C,t[8]=_*C,t[9]=(g*u*r-h*v*r-g*n*f+e*v*f+h*n*p-e*u*p)*C,t[10]=(a*v*r-g*o*r+g*n*c-e*v*c-a*n*p+e*o*p)*C,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*f-e*o*f)*C,t[12]=D*C,t[13]=(h*v*s-g*u*s+g*n*d-e*v*d-h*n*x+e*u*x)*C,t[14]=(g*o*s-a*v*s-g*n*l+e*v*l+a*n*x-e*o*x)*C,t[15]=(a*u*s-h*o*s+h*n*l-e*u*l-a*n*d+e*o*d)*C,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,g=r*u,v=a*h,x=a*u,p=o*u,b=l*c,E=l*h,_=l*u,D=n.x,T=n.y,C=n.z;return s[0]=(1-(v+p))*D,s[1]=(f+_)*D,s[2]=(g-E)*D,s[3]=0,s[4]=(f-_)*T,s[5]=(1-(d+p))*T,s[6]=(x+b)*T,s[7]=0,s[8]=(g+E)*C,s[9]=(x-b)*C,s[10]=(1-(d+v))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Mr.set(s[0],s[1],s[2]).length(),a=Mr.set(s[4],s[5],s[6]).length(),o=Mr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Jn.copy(this);let c=1/r,h=1/a,u=1/o;return Jn.elements[0]*=c,Jn.elements[1]*=c,Jn.elements[2]*=c,Jn.elements[4]*=h,Jn.elements[5]*=h,Jn.elements[6]*=h,Jn.elements[8]*=u,Jn.elements[9]*=u,Jn.elements[10]*=u,e.setFromRotationMatrix(Jn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Ni){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),f,g;if(o===Ni)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Tl)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Ni){let l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(a-r),d=(e+t)*c,f=(n+s)*h,g,v;if(o===Ni)g=(a+r)*u,v=-2*u;else if(o===Tl)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Mr=new I,Jn=new ne,sx=new I(0,0,0),rx=new I(1,1,1),es=new I,Ko=new I,yn=new I,pp=new ne,mp=new vn,wn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Xe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Xe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Xe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return pp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(pp,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return mp.setFromEuler(this),this.setFromQuaternion(mp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wn.DEFAULT_ORDER="XYZ";var Pl=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ax=0,gp=new I,br=new vn,Ri=new ne,jo=new I,za=new I,ox=new I,lx=new vn,xp=new I(1,0,0),vp=new I(0,1,0),_p=new I(0,0,1),yp={type:"added"},cx={type:"removed"},Sr={type:"childadded",child:null},Sh={type:"childremoved",child:null},Je=class i extends ls{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ax++}),this.uuid=zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new I,e=new wn,n=new vn,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ne},normalMatrix:{value:new Gt}}),this.matrix=new ne,this.matrixWorld=new ne,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Pl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return br.setFromAxisAngle(t,e),this.quaternion.multiply(br),this}rotateOnWorldAxis(t,e){return br.setFromAxisAngle(t,e),this.quaternion.premultiply(br),this}rotateX(t){return this.rotateOnAxis(xp,t)}rotateY(t){return this.rotateOnAxis(vp,t)}rotateZ(t){return this.rotateOnAxis(_p,t)}translateOnAxis(t,e){return gp.copy(t).applyQuaternion(this.quaternion),this.position.add(gp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(xp,t)}translateY(t){return this.translateOnAxis(vp,t)}translateZ(t){return this.translateOnAxis(_p,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?jo.copy(t):jo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),za.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(za,jo,this.up):Ri.lookAt(jo,za,this.up),this.quaternion.setFromRotationMatrix(Ri),s&&(Ri.extractRotation(s.matrixWorld),br.setFromRotationMatrix(Ri),this.quaternion.premultiply(br.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(yp),Sr.child=t,this.dispatchEvent(Sr),Sr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(cx),Sh.child=t,this.dispatchEvent(Sh),Sh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(yp),Sr.child=t,this.dispatchEvent(Sr),Sr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(za,t,ox),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(za,lx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Je.DEFAULT_UP=new I(0,1,0);Je.DEFAULT_MATRIX_AUTO_UPDATE=!0;Je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Kn=new I,Ci=new I,wh=new I,Ii=new I,wr=new I,Er=new I,Mp=new I,Eh=new I,Th=new I,Ah=new I,Rh=new De,Ch=new De,Ih=new De,rs=class i{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Kn.subVectors(t,e),s.cross(Kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Kn.subVectors(s,e),Ci.subVectors(n,e),wh.subVectors(t,e);let a=Kn.dot(Kn),o=Kn.dot(Ci),l=Kn.dot(wh),c=Ci.dot(Ci),h=Ci.dot(wh),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ii.x),l.addScaledVector(a,Ii.y),l.addScaledVector(o,Ii.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Rh.setScalar(0),Ch.setScalar(0),Ih.setScalar(0),Rh.fromBufferAttribute(t,e),Ch.fromBufferAttribute(t,n),Ih.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Rh,r.x),a.addScaledVector(Ch,r.y),a.addScaledVector(Ih,r.z),a}static isFrontFacing(t,e,n,s){return Kn.subVectors(n,e),Ci.subVectors(t,e),Kn.cross(Ci).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Kn.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),Kn.cross(Ci).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;wr.subVectors(s,n),Er.subVectors(r,n),Eh.subVectors(t,n);let l=wr.dot(Eh),c=Er.dot(Eh);if(l<=0&&c<=0)return e.copy(n);Th.subVectors(t,s);let h=wr.dot(Th),u=Er.dot(Th);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(wr,a);Ah.subVectors(t,r);let f=wr.dot(Ah),g=Er.dot(Ah);if(g>=0&&f<=g)return e.copy(r);let v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Er,o);let x=h*g-f*u;if(x<=0&&u-h>=0&&f-g>=0)return Mp.subVectors(r,s),o=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(Mp,o);let p=1/(x+v+d);return a=v*p,o=d*p,e.copy(n).addScaledVector(wr,a).addScaledVector(Er,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Em={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ns={h:0,s:0,l:0},Qo={h:0,s:0,l:0};function Ph(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ut=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=We){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Zt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Zt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Zt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Zt.workingColorSpace){if(t=Rd(t,1),e=Xe(e,0,1),n=Xe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ph(a,r,t+1/3),this.g=Ph(a,r,t),this.b=Ph(a,r,t-1/3)}return Zt.toWorkingColorSpace(this,s),this}setStyle(t,e=We){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=We){let n=Em[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Fi(t.r),this.g=Fi(t.g),this.b=Fi(t.b),this}copyLinearToSRGB(t){return this.r=Br(t.r),this.g=Br(t.g),this.b=Br(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=We){return Zt.fromWorkingColorSpace(en.copy(this),t),Math.round(Xe(en.r*255,0,255))*65536+Math.round(Xe(en.g*255,0,255))*256+Math.round(Xe(en.b*255,0,255))}getHexString(t=We){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Zt.workingColorSpace){Zt.fromWorkingColorSpace(en.copy(this),e);let n=en.r,s=en.g,r=en.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Zt.workingColorSpace){return Zt.fromWorkingColorSpace(en.copy(this),e),t.r=en.r,t.g=en.g,t.b=en.b,t}getStyle(t=We){Zt.fromWorkingColorSpace(en.copy(this),t);let e=en.r,n=en.g,s=en.b;return t!==We?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ns),this.setHSL(ns.h+t,ns.s+e,ns.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ns),t.getHSL(Qo);let n=qa(ns.h,Qo.h,e),s=qa(ns.s,Qo.s,e),r=qa(ns.l,Qo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},en=new ut;ut.NAMES=Em;var hx=0,Oi=class extends ls{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hx++}),this.uuid=zi(),this.name="",this.blending=zr,this.side=os,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qh,this.blendDst=Yh,this.blendEquation=Xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ut(0,0,0),this.blendAlpha=0,this.depthFunc=Or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gr,this.stencilZFail=gr,this.stencilZPass=gr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==zr&&(n.blending=this.blending),this.side!==os&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==qh&&(n.blendSrc=this.blendSrc),this.blendDst!==Yh&&(n.blendDst=this.blendDst),this.blendEquation!==Xs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Or&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==sp&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==gr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==gr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==gr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},de=class extends Oi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=cm,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ze=new I,tl=new rt,Re=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Pu,this.updateRanges=[],this.gpuType=ci,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)tl.fromBufferAttribute(this,e),tl.applyMatrix3(t),this.setXY(e,tl.x,tl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix3(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=jn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ue(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=jn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=jn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=jn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=jn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),s=ue(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),s=ue(s,this.array),r=ue(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Pu&&(t.usage=this.usage),t}};var Ll=class extends Re{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Dl=class extends Re{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var qt=class extends Re{constructor(t,e,n){super(new Float32Array(t),e,n)}},ux=0,Un=new ne,Lh=new Je,Tr=new I,Mn=new ki,Fa=new ki,Ge=new I,Ce=class i extends ls{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ux++}),this.uuid=zi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(wm(t)?Dl:Ll)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Gt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Un.makeRotationFromQuaternion(t),this.applyMatrix4(Un),this}rotateX(t){return Un.makeRotationX(t),this.applyMatrix4(Un),this}rotateY(t){return Un.makeRotationY(t),this.applyMatrix4(Un),this}rotateZ(t){return Un.makeRotationZ(t),this.applyMatrix4(Un),this}translate(t,e,n){return Un.makeTranslation(t,e,n),this.applyMatrix4(Un),this}scale(t,e,n){return Un.makeScale(t,e,n),this.applyMatrix4(Un),this}lookAt(t){return Lh.lookAt(t),Lh.updateMatrix(),this.applyMatrix4(Lh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Tr).negate(),this.translate(Tr.x,Tr.y,Tr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new qt(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ki);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ge.addVectors(this.boundingBox.min,Mn.min),this.boundingBox.expandByPoint(Ge),Ge.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint(Ge)):(this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(Mn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Fa.setFromBufferAttribute(o),this.morphTargetsRelative?(Ge.addVectors(Mn.min,Fa.min),Mn.expandByPoint(Ge),Ge.addVectors(Mn.max,Fa.max),Mn.expandByPoint(Ge)):(Mn.expandByPoint(Fa.min),Mn.expandByPoint(Fa.max))}Mn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ge.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ge));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ge.fromBufferAttribute(o,c),l&&(Tr.fromBufferAttribute(t,c),Ge.add(Tr)),s=Math.max(s,n.distanceToSquared(Ge))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Re(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<n.count;P++)o[P]=new I,l[P]=new I;let c=new I,h=new I,u=new I,d=new rt,f=new rt,g=new rt,v=new I,x=new I;function p(P,w,M){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,M),d.fromBufferAttribute(r,P),f.fromBufferAttribute(r,w),g.fromBufferAttribute(r,M),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let L=1/(f.x*g.y-g.x*f.y);isFinite(L)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(L),x.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(L),o[P].add(v),o[w].add(v),o[M].add(v),l[P].add(x),l[w].add(x),l[M].add(x))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let P=0,w=b.length;P<w;++P){let M=b[P],L=M.start,V=M.count;for(let k=L,Y=L+V;k<Y;k+=3)p(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let E=new I,_=new I,D=new I,T=new I;function C(P){D.fromBufferAttribute(s,P),T.copy(D);let w=o[P];E.copy(w),E.sub(D.multiplyScalar(D.dot(w))).normalize(),_.crossVectors(T,w);let L=_.dot(l[P])<0?-1:1;a.setXYZW(P,E.x,E.y,E.z,L)}for(let P=0,w=b.length;P<w;++P){let M=b[P],L=M.start,V=M.count;for(let k=L,Y=L+V;k<Y;k+=3)C(t.getX(k+0)),C(t.getX(k+1)),C(t.getX(k+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Re(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new I,r=new I,a=new I,o=new I,l=new I,c=new I,h=new I,u=new I;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),v=t.getX(d+1),x=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,x),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,x),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ge.fromBufferAttribute(t,e),Ge.normalize(),t.setXYZ(e,Ge.x,Ge.y,Ge.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let v=0,x=l.length;v<x;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new Re(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},bp=new ne,Os=new Il,el=new cs,Sp=new I,nl=new I,il=new I,sl=new I,Dh=new I,rl=new I,wp=new I,al=new I,Tt=class extends Je{constructor(t=new Ce,e=new de){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){rl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Dh.fromBufferAttribute(u,t),a?rl.addScaledVector(Dh,h):rl.addScaledVector(Dh.sub(e),h))}e.add(rl)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),el.copy(n.boundingSphere),el.applyMatrix4(r),Os.copy(t.ray).recast(t.near),!(el.containsPoint(Os.origin)===!1&&(Os.intersectSphere(el,Sp)===null||Os.origin.distanceToSquared(Sp)>(t.far-t.near)**2))&&(bp.copy(r).invert(),Os.copy(t.ray).applyMatrix4(bp),!(n.boundingBox!==null&&Os.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Os)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let x=d[g],p=a[x.materialIndex],b=Math.max(x.start,f.start),E=Math.min(o.count,Math.min(x.start+x.count,f.start+f.count));for(let _=b,D=E;_<D;_+=3){let T=o.getX(_),C=o.getX(_+1),P=o.getX(_+2);s=ol(this,p,t,n,c,h,u,T,C,P),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let x=g,p=v;x<p;x+=3){let b=o.getX(x),E=o.getX(x+1),_=o.getX(x+2);s=ol(this,a,t,n,c,h,u,b,E,_),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let x=d[g],p=a[x.materialIndex],b=Math.max(x.start,f.start),E=Math.min(l.count,Math.min(x.start+x.count,f.start+f.count));for(let _=b,D=E;_<D;_+=3){let T=_,C=_+1,P=_+2;s=ol(this,p,t,n,c,h,u,T,C,P),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let x=g,p=v;x<p;x+=3){let b=x,E=x+1,_=x+2;s=ol(this,a,t,n,c,h,u,b,E,_),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function dx(i,t,e,n,s,r,a,o){let l;if(t.side===qe?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===os,o),l===null)return null;al.copy(o),al.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(al);return c<e.near||c>e.far?null:{distance:c,point:al.clone(),object:i}}function ol(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,nl),i.getVertexPosition(l,il),i.getVertexPosition(c,sl);let h=dx(i,t,e,n,nl,il,sl,wp);if(h){let u=new I;rs.getBarycoord(wp,nl,il,sl,u),s&&(h.uv=rs.getInterpolatedAttribute(s,o,l,c,u,new rt)),r&&(h.uv1=rs.getInterpolatedAttribute(r,o,l,c,u,new rt)),a&&(h.normal=rs.getInterpolatedAttribute(a,o,l,c,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new I,materialIndex:0};rs.getNormal(nl,il,sl,d.normal),h.face=d,h.barycoord=u}return h}var En=class i extends Ce{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new qt(c,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(u,2));function g(v,x,p,b,E,_,D,T,C,P,w){let M=_/C,L=D/P,V=_/2,k=D/2,Y=T/2,et=C+1,q=P+1,it=0,X=0,lt=new I;for(let R=0;R<q;R++){let N=R*L-k;for(let bt=0;bt<et;bt++){let Ot=bt*M-V;lt[v]=Ot*b,lt[x]=N*E,lt[p]=Y,c.push(lt.x,lt.y,lt.z),lt[v]=0,lt[x]=0,lt[p]=T>0?1:-1,h.push(lt.x,lt.y,lt.z),u.push(bt/C),u.push(1-R/P),it+=1}}for(let R=0;R<P;R++)for(let N=0;N<C;N++){let bt=d+N+et*R,Ot=d+N+et*(R+1),O=d+(N+1)+et*(R+1),K=d+(N+1)+et*R;l.push(bt,Ot,K),l.push(Ot,O,K),X+=6}o.addGroup(f,X,w),f+=X,d+=it}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Xr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function an(i){let t={};for(let e=0;e<i.length;e++){let n=Xr(i[e]);for(let s in n)t[s]=n[s]}return t}function fx(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Tm(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Zt.workingColorSpace}var ps={clone:Xr,merge:an},px=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ee=class extends Oi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=px,this.fragmentShader=mx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Xr(t.uniforms),this.uniformsGroups=fx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ul=class extends Je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ne,this.projectionMatrix=new ne,this.projectionMatrixInverse=new ne,this.coordinateSystem=Ni}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},is=new I,Ep=new rt,Tp=new rt,Ze=class extends Ul{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ja*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Xa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ja*2*Math.atan(Math.tan(Xa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(is.x,is.y).multiplyScalar(-t/is.z),is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(is.x,is.y).multiplyScalar(-t/is.z)}getViewSize(t,e){return this.getViewBounds(t,Ep,Tp),e.subVectors(Tp,Ep)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Xa*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ar=-90,Rr=1,Nu=class extends Je{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ze(Ar,Rr,t,e);s.layers=this.layers,this.add(s);let r=new Ze(Ar,Rr,t,e);r.layers=this.layers,this.add(r);let a=new Ze(Ar,Rr,t,e);a.layers=this.layers,this.add(a);let o=new Ze(Ar,Rr,t,e);o.layers=this.layers,this.add(o);let l=new Ze(Ar,Rr,t,e);l.layers=this.layers,this.add(l);let c=new Ze(Ar,Rr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Ni)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Tl)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Nl=class extends xn{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Hr,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},zu=class extends on{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Nl(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:li}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new En(5,5,5),r=new Ee({name:"CubemapFromEquirect",uniforms:Xr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qe,blending:hi});r.uniforms.tEquirect.value=e;let a=new Tt(s,r),o=e.minFilter;return e.minFilter===Ui&&(e.minFilter=li),new Nu(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Uh=new I,gx=new I,xx=new Gt,Li=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Uh.subVectors(n,e).cross(gx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Uh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||xx.getNormalMatrix(t),s=this.coplanarPoint(Uh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Hs=new cs,ll=new I,Qa=class{constructor(t=new Li,e=new Li,n=new Li,s=new Li,r=new Li,a=new Li){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ni){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],v=s[10],x=s[11],p=s[12],b=s[13],E=s[14],_=s[15];if(n[0].setComponents(l-r,d-c,x-f,_-p).normalize(),n[1].setComponents(l+r,d+c,x+f,_+p).normalize(),n[2].setComponents(l+a,d+h,x+g,_+b).normalize(),n[3].setComponents(l-a,d-h,x-g,_-b).normalize(),n[4].setComponents(l-o,d-u,x-v,_-E).normalize(),e===Ni)n[5].setComponents(l+o,d+u,x+v,_+E).normalize();else if(e===Tl)n[5].setComponents(o,u,v,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Hs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Hs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Hs)}intersectsSprite(t){return Hs.center.set(0,0,0),Hs.radius=.7071067811865476,Hs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Hs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ll.x=s.normal.x>0?t.max.x:t.min.x,ll.y=s.normal.y>0?t.max.y:t.min.y,ll.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ll)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Am(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function vx(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let v=u[f];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Nn=class i extends Ce{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],g=[],v=[],x=[];for(let p=0;p<h;p++){let b=p*d-a;for(let E=0;E<c;E++){let _=E*u-r;g.push(_,-b,0),v.push(0,0,1),x.push(E/o),x.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<o;b++){let E=b+c*p,_=b+c*(p+1),D=b+1+c*(p+1),T=b+1+c*p;f.push(E,_,T),f.push(_,D,T)}this.setIndex(f),this.setAttribute("position",new qt(g,3)),this.setAttribute("normal",new qt(v,3)),this.setAttribute("uv",new qt(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},_x=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yx=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Mx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ex=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Tx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ax=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Rx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ix=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Px=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Lx=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Dx=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Ux=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Nx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,kx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ox=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Hx=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Vx=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Gx=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Wx=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Xx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$x=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Kx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,jx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Qx=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,tv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ev=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,nv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,iv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,av=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,ov=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cv=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hv=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,uv=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,dv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fv=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mv=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gv=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,xv=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,vv=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,_v=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,yv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bv=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sv=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wv=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ev=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Av=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Rv=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Iv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Lv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Dv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Uv=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Nv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Fv=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Bv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ov=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Hv=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Vv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Yv=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,$v=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Kv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,t_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,e_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,n_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,i_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,s_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,r_=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,a_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,o_=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,l_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,c_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,h_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,u_=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,d_=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,f_=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,p_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,m_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,g_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,x_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,v_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,__=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,M_=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,b_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,E_=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,T_=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,A_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,R_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,C_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I_=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,P_=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,L_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,D_=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,U_=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,N_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,z_=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,F_=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,B_=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,k_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,O_=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,H_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,V_=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,G_=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,W_=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,X_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,q_=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Y_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,$_=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Z_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,J_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,K_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Xt={alphahash_fragment:_x,alphahash_pars_fragment:yx,alphamap_fragment:Mx,alphamap_pars_fragment:bx,alphatest_fragment:Sx,alphatest_pars_fragment:wx,aomap_fragment:Ex,aomap_pars_fragment:Tx,batching_pars_vertex:Ax,batching_vertex:Rx,begin_vertex:Cx,beginnormal_vertex:Ix,bsdfs:Px,iridescence_fragment:Lx,bumpmap_pars_fragment:Dx,clipping_planes_fragment:Ux,clipping_planes_pars_fragment:Nx,clipping_planes_pars_vertex:zx,clipping_planes_vertex:Fx,color_fragment:Bx,color_pars_fragment:kx,color_pars_vertex:Ox,color_vertex:Hx,common:Vx,cube_uv_reflection_fragment:Gx,defaultnormal_vertex:Wx,displacementmap_pars_vertex:Xx,displacementmap_vertex:qx,emissivemap_fragment:Yx,emissivemap_pars_fragment:$x,colorspace_fragment:Zx,colorspace_pars_fragment:Jx,envmap_fragment:Kx,envmap_common_pars_fragment:jx,envmap_pars_fragment:Qx,envmap_pars_vertex:tv,envmap_physical_pars_fragment:uv,envmap_vertex:ev,fog_vertex:nv,fog_pars_vertex:iv,fog_fragment:sv,fog_pars_fragment:rv,gradientmap_pars_fragment:av,lightmap_pars_fragment:ov,lights_lambert_fragment:lv,lights_lambert_pars_fragment:cv,lights_pars_begin:hv,lights_toon_fragment:dv,lights_toon_pars_fragment:fv,lights_phong_fragment:pv,lights_phong_pars_fragment:mv,lights_physical_fragment:gv,lights_physical_pars_fragment:xv,lights_fragment_begin:vv,lights_fragment_maps:_v,lights_fragment_end:yv,logdepthbuf_fragment:Mv,logdepthbuf_pars_fragment:bv,logdepthbuf_pars_vertex:Sv,logdepthbuf_vertex:wv,map_fragment:Ev,map_pars_fragment:Tv,map_particle_fragment:Av,map_particle_pars_fragment:Rv,metalnessmap_fragment:Cv,metalnessmap_pars_fragment:Iv,morphinstance_vertex:Pv,morphcolor_vertex:Lv,morphnormal_vertex:Dv,morphtarget_pars_vertex:Uv,morphtarget_vertex:Nv,normal_fragment_begin:zv,normal_fragment_maps:Fv,normal_pars_fragment:Bv,normal_pars_vertex:kv,normal_vertex:Ov,normalmap_pars_fragment:Hv,clearcoat_normal_fragment_begin:Vv,clearcoat_normal_fragment_maps:Gv,clearcoat_pars_fragment:Wv,iridescence_pars_fragment:Xv,opaque_fragment:qv,packing:Yv,premultiplied_alpha_fragment:$v,project_vertex:Zv,dithering_fragment:Jv,dithering_pars_fragment:Kv,roughnessmap_fragment:jv,roughnessmap_pars_fragment:Qv,shadowmap_pars_fragment:t_,shadowmap_pars_vertex:e_,shadowmap_vertex:n_,shadowmask_pars_fragment:i_,skinbase_vertex:s_,skinning_pars_vertex:r_,skinning_vertex:a_,skinnormal_vertex:o_,specularmap_fragment:l_,specularmap_pars_fragment:c_,tonemapping_fragment:h_,tonemapping_pars_fragment:u_,transmission_fragment:d_,transmission_pars_fragment:f_,uv_pars_fragment:p_,uv_pars_vertex:m_,uv_vertex:g_,worldpos_vertex:x_,background_vert:v_,background_frag:__,backgroundCube_vert:y_,backgroundCube_frag:M_,cube_vert:b_,cube_frag:S_,depth_vert:w_,depth_frag:E_,distanceRGBA_vert:T_,distanceRGBA_frag:A_,equirect_vert:R_,equirect_frag:C_,linedashed_vert:I_,linedashed_frag:P_,meshbasic_vert:L_,meshbasic_frag:D_,meshlambert_vert:U_,meshlambert_frag:N_,meshmatcap_vert:z_,meshmatcap_frag:F_,meshnormal_vert:B_,meshnormal_frag:k_,meshphong_vert:O_,meshphong_frag:H_,meshphysical_vert:V_,meshphysical_frag:G_,meshtoon_vert:W_,meshtoon_frag:X_,points_vert:q_,points_frag:Y_,shadow_vert:$_,shadow_frag:Z_,sprite_vert:J_,sprite_frag:K_},ft={common:{diffuse:{value:new ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new ut(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},oi={basic:{uniforms:an([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:an([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new ut(0)}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:an([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new ut(0)},specular:{value:new ut(1118481)},shininess:{value:30}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:an([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:an([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new ut(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:an([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:an([ft.points,ft.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:an([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:an([ft.common,ft.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:an([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:an([ft.sprite,ft.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distanceRGBA:{uniforms:an([ft.common,ft.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distanceRGBA_vert,fragmentShader:Xt.distanceRGBA_frag},shadow:{uniforms:an([ft.lights,ft.fog,{color:{value:new ut(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};oi.physical={uniforms:an([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new ut(0)},specularColor:{value:new ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};var cl={r:0,b:0,g:0},Vs=new wn,j_=new ne;function Q_(i,t,e,n,s,r,a){let o=new ut(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(b){let E=b.isScene===!0?b.background:null;return E&&E.isTexture&&(E=(b.backgroundBlurriness>0?e:t).get(E)),E}function v(b){let E=!1,_=g(b);_===null?p(o,l):_&&_.isColor&&(p(_,1),E=!0);let D=i.xr.getEnvironmentBlendMode();D==="additive"?n.buffers.color.setClear(0,0,0,1,a):D==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||E)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(b,E){let _=g(E);_&&(_.isCubeTexture||_.mapping===Ql)?(h===void 0&&(h=new Tt(new En(1,1,1),new Ee({name:"BackgroundCubeMaterial",uniforms:Xr(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:qe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(D,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Vs.copy(E.backgroundRotation),Vs.x*=-1,Vs.y*=-1,Vs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Vs.y*=-1,Vs.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(j_.makeRotationFromEuler(Vs)),h.material.toneMapped=Zt.getTransfer(_.colorSpace)!==ae,(u!==_||d!==_.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=_,d=_.version,f=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Tt(new Nn(2,2),new Ee({name:"BackgroundMaterial",uniforms:Xr(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:os,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=Zt.getTransfer(_.colorSpace)!==ae,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,f=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function p(b,E){b.getRGB(cl,Tm(i)),n.buffers.color.setClear(cl.r,cl.g,cl.b,E,a)}return{getClearColor:function(){return o},setClearColor:function(b,E=1){o.set(b),l=E,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(o,l)},render:v,addToRenderList:x}}function ty(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(M,L,V,k,Y){let et=!1,q=u(k,V,L);r!==q&&(r=q,c(r.object)),et=f(M,k,V,Y),et&&g(M,k,V,Y),Y!==null&&t.update(Y,i.ELEMENT_ARRAY_BUFFER),(et||a)&&(a=!1,_(M,L,V,k),Y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,L,V){let k=V.wireframe===!0,Y=n[M.id];Y===void 0&&(Y={},n[M.id]=Y);let et=Y[L.id];et===void 0&&(et={},Y[L.id]=et);let q=et[k];return q===void 0&&(q=d(l()),et[k]=q),q}function d(M){let L=[],V=[],k=[];for(let Y=0;Y<e;Y++)L[Y]=0,V[Y]=0,k[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:V,attributeDivisors:k,object:M,attributes:{},index:null}}function f(M,L,V,k){let Y=r.attributes,et=L.attributes,q=0,it=V.getAttributes();for(let X in it)if(it[X].location>=0){let R=Y[X],N=et[X];if(N===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(N=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(N=M.instanceColor)),R===void 0||R.attribute!==N||N&&R.data!==N.data)return!0;q++}return r.attributesNum!==q||r.index!==k}function g(M,L,V,k){let Y={},et=L.attributes,q=0,it=V.getAttributes();for(let X in it)if(it[X].location>=0){let R=et[X];R===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(R=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(R=M.instanceColor));let N={};N.attribute=R,R&&R.data&&(N.data=R.data),Y[X]=N,q++}r.attributes=Y,r.attributesNum=q,r.index=k}function v(){let M=r.newAttributes;for(let L=0,V=M.length;L<V;L++)M[L]=0}function x(M){p(M,0)}function p(M,L){let V=r.newAttributes,k=r.enabledAttributes,Y=r.attributeDivisors;V[M]=1,k[M]===0&&(i.enableVertexAttribArray(M),k[M]=1),Y[M]!==L&&(i.vertexAttribDivisor(M,L),Y[M]=L)}function b(){let M=r.newAttributes,L=r.enabledAttributes;for(let V=0,k=L.length;V<k;V++)L[V]!==M[V]&&(i.disableVertexAttribArray(V),L[V]=0)}function E(M,L,V,k,Y,et,q){q===!0?i.vertexAttribIPointer(M,L,V,Y,et):i.vertexAttribPointer(M,L,V,k,Y,et)}function _(M,L,V,k){v();let Y=k.attributes,et=V.getAttributes(),q=L.defaultAttributeValues;for(let it in et){let X=et[it];if(X.location>=0){let lt=Y[it];if(lt===void 0&&(it==="instanceMatrix"&&M.instanceMatrix&&(lt=M.instanceMatrix),it==="instanceColor"&&M.instanceColor&&(lt=M.instanceColor)),lt!==void 0){let R=lt.normalized,N=lt.itemSize,bt=t.get(lt);if(bt===void 0)continue;let Ot=bt.buffer,O=bt.type,K=bt.bytesPerElement,ht=O===i.INT||O===i.UNSIGNED_INT||lt.gpuType===Md;if(lt.isInterleavedBufferAttribute){let nt=lt.data,dt=nt.stride,vt=lt.offset;if(nt.isInstancedInterleavedBuffer){for(let Nt=0;Nt<X.locationSize;Nt++)p(X.location+Nt,nt.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let Nt=0;Nt<X.locationSize;Nt++)x(X.location+Nt);i.bindBuffer(i.ARRAY_BUFFER,Ot);for(let Nt=0;Nt<X.locationSize;Nt++)E(X.location+Nt,N/X.locationSize,O,R,dt*K,(vt+N/X.locationSize*Nt)*K,ht)}else{if(lt.isInstancedBufferAttribute){for(let nt=0;nt<X.locationSize;nt++)p(X.location+nt,lt.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let nt=0;nt<X.locationSize;nt++)x(X.location+nt);i.bindBuffer(i.ARRAY_BUFFER,Ot);for(let nt=0;nt<X.locationSize;nt++)E(X.location+nt,N/X.locationSize,O,R,N*K,N/X.locationSize*nt*K,ht)}}else if(q!==void 0){let R=q[it];if(R!==void 0)switch(R.length){case 2:i.vertexAttrib2fv(X.location,R);break;case 3:i.vertexAttrib3fv(X.location,R);break;case 4:i.vertexAttrib4fv(X.location,R);break;default:i.vertexAttrib1fv(X.location,R)}}}}b()}function D(){P();for(let M in n){let L=n[M];for(let V in L){let k=L[V];for(let Y in k)h(k[Y].object),delete k[Y];delete L[V]}delete n[M]}}function T(M){if(n[M.id]===void 0)return;let L=n[M.id];for(let V in L){let k=L[V];for(let Y in k)h(k[Y].object),delete k[Y];delete L[V]}delete n[M.id]}function C(M){for(let L in n){let V=n[L];if(V[M.id]===void 0)continue;let k=V[M.id];for(let Y in k)h(k[Y].object),delete k[Y];delete V[M.id]}}function P(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:w,dispose:D,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:x,disableUnusedAttributes:b}}function ey(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function ny(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==Qn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let P=C===ei&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Bi&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==ci&&!P)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:b,maxVaryings:E,maxFragmentUniforms:_,vertexTextures:D,maxSamples:T}}function iy(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Li,o=new Gt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,v=u.clipIntersection,x=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!x)r?h(null):c();else{let b=r?0:n,E=b*4,_=p.clippingState||null;l.value=_,_=h(g,d,E,f);for(let D=0;D!==E;++D)_[D]=e[D];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){let v=u!==null?u.length:0,x=null;if(v!==0){if(x=l.value,g!==!0||x===null){let p=f+v*4,b=d.matrixWorldInverse;o.getNormalMatrix(b),(x===null||x.length<p)&&(x=new Float32Array(p));for(let E=0,_=f;E!==v;++E,_+=4)a.copy(u[E]).applyMatrix4(b,o),a.normal.toArray(x,_),x[_+3]=a.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,x}}function sy(i){let t=new WeakMap;function e(a,o){return o===eu?a.mapping=Hr:o===nu&&(a.mapping=Vr),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===eu||o===nu)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new zu(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var qr=class extends Ul{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Nr=4,Ap=[.125,.215,.35,.446,.526,.582],qs=20,Nh=new qr,Rp=new ut,zh=null,Fh=0,Bh=0,kh=!1,Ws=(1+Math.sqrt(5))/2,Cr=1/Ws,Cp=[new I(-Ws,Cr,0),new I(Ws,Cr,0),new I(-Cr,0,Ws),new I(Cr,0,Ws),new I(0,Ws,-Cr),new I(0,Ws,Cr),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],zl=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){zh=this._renderer.getRenderTarget(),Fh=this._renderer.getActiveCubeFace(),Bh=this._renderer.getActiveMipmapLevel(),kh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(zh,Fh,Bh),this._renderer.xr.enabled=kh,t.scissorTest=!1,hl(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Hr||t.mapping===Vr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),zh=this._renderer.getRenderTarget(),Fh=this._renderer.getActiveCubeFace(),Bh=this._renderer.getActiveMipmapLevel(),kh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:li,minFilter:li,generateMipmaps:!1,type:ei,format:Qn,colorSpace:jr,depthBuffer:!1},s=Ip(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ip(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ry(r)),this._blurMaterial=ay(r,t,e)}return s}_compileMaterial(t){let e=new Tt(this._lodPlanes[0],t);this._renderer.compile(e,Nh)}_sceneToCubeUV(t,e,n,s){let o=new Ze(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Rp),h.toneMapping=as,h.autoClear=!1;let f=new de({name:"PMREM.Background",side:qe,depthWrite:!1,depthTest:!1}),g=new Tt(new En,f),v=!1,x=t.background;x?x.isColor&&(f.color.copy(x),t.background=null,v=!0):(f.color.copy(Rp),v=!0);for(let p=0;p<6;p++){let b=p%3;b===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):b===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let E=this._cubeSize;hl(s,b*E,p>2?E:0,E,E),h.setRenderTarget(s),v&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=x}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Hr||t.mapping===Vr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Pp());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Tt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;hl(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Nh)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Cp[(s-r-1)%Cp.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Tt(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*qs-1),v=r/g,x=isFinite(r)?1+Math.floor(h*v):qs;x>qs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${qs}`);let p=[],b=0;for(let C=0;C<qs;++C){let P=C/v,w=Math.exp(-P*P/2);p.push(w),C===0?b+=w:C<x&&(b+=2*w)}for(let C=0;C<p.length;C++)p[C]=p[C]/b;d.envMap.value=t.texture,d.samples.value=x,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:E}=this;d.dTheta.value=g,d.mipInt.value=E-n;let _=this._sizeLods[s],D=3*_*(s>E-Nr?s-E+Nr:0),T=4*(this._cubeSize-_);hl(e,D,T,3*_,2*_),l.setRenderTarget(e),l.render(u,Nh)}};function ry(i){let t=[],e=[],n=[],s=i,r=i-Nr+1+Ap.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-Nr?l=Ap[a-i+Nr-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,v=3,x=2,p=1,b=new Float32Array(v*g*f),E=new Float32Array(x*g*f),_=new Float32Array(p*g*f);for(let T=0;T<f;T++){let C=T%3*2/3-1,P=T>2?0:-1,w=[C,P,0,C+2/3,P,0,C+2/3,P+1,0,C,P,0,C+2/3,P+1,0,C,P+1,0];b.set(w,v*g*T),E.set(d,x*g*T);let M=[T,T,T,T,T,T];_.set(M,p*g*T)}let D=new Ce;D.setAttribute("position",new Re(b,v)),D.setAttribute("uv",new Re(E,x)),D.setAttribute("faceIndex",new Re(_,p)),t.push(D),s>Nr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ip(i,t,e){let n=new on(i,t,e);return n.texture.mapping=Ql,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function hl(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function ay(i,t,e){let n=new Float32Array(qs),s=new I(0,1,0);return new Ee({name:"SphericalGaussianBlur",defines:{n:qs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Cd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:hi,depthTest:!1,depthWrite:!1})}function Pp(){return new Ee({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Cd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:hi,depthTest:!1,depthWrite:!1})}function Lp(){return new Ee({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Cd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:hi,depthTest:!1,depthWrite:!1})}function Cd(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function oy(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===eu||l===nu,h=l===Hr||l===Vr;if(c||h){let u=t.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new zl(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new zl(i)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function ly(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ga("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function cy(i,t,e,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let v=d.morphAttributes[g];for(let x=0,p=v.length;x<p;x++)t.remove(v[x])}d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)t.update(d[g],i.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let v=f[g];for(let x=0,p=v.length;x<p;x++)t.update(v[x],i.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,g=u.attributes.position,v=0;if(f!==null){let b=f.array;v=f.version;for(let E=0,_=b.length;E<_;E+=3){let D=b[E+0],T=b[E+1],C=b[E+2];d.push(D,T,T,C,C,D)}}else if(g!==void 0){let b=g.array;v=g.version;for(let E=0,_=b.length/3-1;E<_;E+=3){let D=E+0,T=E+1,C=E+2;d.push(D,T,T,C,C,D)}}else return;let x=new(wm(d)?Dl:Ll)(d,1);x.version=v;let p=r.get(u);p&&t.remove(p),r.set(u,x)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function hy(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*a),e.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*a,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let x=0;for(let p=0;p<g;p++)x+=f[p];e.update(x,n,1)}function u(d,f,g,v){if(g===0)return;let x=t.get("WEBGL_multi_draw");if(x===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],v[p]);else{x.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,v,0,g);let p=0;for(let b=0;b<g;b++)p+=f[b]*v[b];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function uy(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function dy(i,t,e){let n=new WeakMap,s=new De;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let w=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],E=0;f===!0&&(E=1),g===!0&&(E=2),v===!0&&(E=3);let _=o.attributes.position.count*E,D=1;_>t.maxTextureSize&&(D=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let T=new Float32Array(_*D*4*u),C=new Cl(T,_,D,u);C.type=ci,C.needsUpdate=!0;let P=E*4;for(let M=0;M<u;M++){let L=x[M],V=p[M],k=b[M],Y=_*D*4*M;for(let et=0;et<L.count;et++){let q=et*P;f===!0&&(s.fromBufferAttribute(L,et),T[Y+q+0]=s.x,T[Y+q+1]=s.y,T[Y+q+2]=s.z,T[Y+q+3]=0),g===!0&&(s.fromBufferAttribute(V,et),T[Y+q+4]=s.x,T[Y+q+5]=s.y,T[Y+q+6]=s.z,T[Y+q+7]=0),v===!0&&(s.fromBufferAttribute(k,et),T[Y+q+8]=s.x,T[Y+q+9]=s.y,T[Y+q+10]=s.z,T[Y+q+11]=k.itemSize===4?s.w:1)}}d={count:u,texture:C,size:new rt(_,D)},n.set(o,d),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function fy(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Fl=class extends xn{constructor(t,e,n,s,r,a,o,l,c,h=Fr){if(h!==Fr&&h!==Wr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Fr&&(n=Ys),n===void 0&&h===Wr&&(n=Gr),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Sn,this.minFilter=l!==void 0?l:Sn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Rm=new xn,Dp=new Fl(1,1),Cm=new Cl,Im=new Uu,Pm=new Nl,Up=[],Np=[],zp=new Float32Array(16),Fp=new Float32Array(9),Bp=new Float32Array(4);function Qr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Up[s];if(r===void 0&&(r=new Float32Array(s),Up[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Oe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function He(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ec(i,t){let e=Np[t];e===void 0&&(e=new Int32Array(t),Np[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function py(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function my(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2fv(this.addr,t),He(e,t)}}function gy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Oe(e,t))return;i.uniform3fv(this.addr,t),He(e,t)}}function xy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4fv(this.addr,t),He(e,t)}}function vy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(Oe(e,n))return;Bp.set(n),i.uniformMatrix2fv(this.addr,!1,Bp),He(e,n)}}function _y(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(Oe(e,n))return;Fp.set(n),i.uniformMatrix3fv(this.addr,!1,Fp),He(e,n)}}function yy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(Oe(e,n))return;zp.set(n),i.uniformMatrix4fv(this.addr,!1,zp),He(e,n)}}function My(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function by(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2iv(this.addr,t),He(e,t)}}function Sy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3iv(this.addr,t),He(e,t)}}function wy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4iv(this.addr,t),He(e,t)}}function Ey(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Ty(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2uiv(this.addr,t),He(e,t)}}function Ay(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3uiv(this.addr,t),He(e,t)}}function Ry(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4uiv(this.addr,t),He(e,t)}}function Cy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Dp.compareFunction=Mm,r=Dp):r=Rm,e.setTexture2D(t||r,s)}function Iy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Im,s)}function Py(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Pm,s)}function Ly(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Cm,s)}function Dy(i){switch(i){case 5126:return py;case 35664:return my;case 35665:return gy;case 35666:return xy;case 35674:return vy;case 35675:return _y;case 35676:return yy;case 5124:case 35670:return My;case 35667:case 35671:return by;case 35668:case 35672:return Sy;case 35669:case 35673:return wy;case 5125:return Ey;case 36294:return Ty;case 36295:return Ay;case 36296:return Ry;case 35678:case 36198:case 36298:case 36306:case 35682:return Cy;case 35679:case 36299:case 36307:return Iy;case 35680:case 36300:case 36308:case 36293:return Py;case 36289:case 36303:case 36311:case 36292:return Ly}}function Uy(i,t){i.uniform1fv(this.addr,t)}function Ny(i,t){let e=Qr(t,this.size,2);i.uniform2fv(this.addr,e)}function zy(i,t){let e=Qr(t,this.size,3);i.uniform3fv(this.addr,e)}function Fy(i,t){let e=Qr(t,this.size,4);i.uniform4fv(this.addr,e)}function By(i,t){let e=Qr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ky(i,t){let e=Qr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Oy(i,t){let e=Qr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Hy(i,t){i.uniform1iv(this.addr,t)}function Vy(i,t){i.uniform2iv(this.addr,t)}function Gy(i,t){i.uniform3iv(this.addr,t)}function Wy(i,t){i.uniform4iv(this.addr,t)}function Xy(i,t){i.uniform1uiv(this.addr,t)}function qy(i,t){i.uniform2uiv(this.addr,t)}function Yy(i,t){i.uniform3uiv(this.addr,t)}function $y(i,t){i.uniform4uiv(this.addr,t)}function Zy(i,t,e){let n=this.cache,s=t.length,r=ec(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Rm,r[a])}function Jy(i,t,e){let n=this.cache,s=t.length,r=ec(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Im,r[a])}function Ky(i,t,e){let n=this.cache,s=t.length,r=ec(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Pm,r[a])}function jy(i,t,e){let n=this.cache,s=t.length,r=ec(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Cm,r[a])}function Qy(i){switch(i){case 5126:return Uy;case 35664:return Ny;case 35665:return zy;case 35666:return Fy;case 35674:return By;case 35675:return ky;case 35676:return Oy;case 5124:case 35670:return Hy;case 35667:case 35671:return Vy;case 35668:case 35672:return Gy;case 35669:case 35673:return Wy;case 5125:return Xy;case 36294:return qy;case 36295:return Yy;case 36296:return $y;case 35678:case 36198:case 36298:case 36306:case 35682:return Zy;case 35679:case 36299:case 36307:return Jy;case 35680:case 36300:case 36308:case 36293:return Ky;case 36289:case 36303:case 36311:case 36292:return jy}}var Fu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Dy(e.type)}},Bu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Qy(e.type)}},ku=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Oh=/(\w+)(\])?(\[|\.)?/g;function kp(i,t){i.seq.push(t),i.map[t.id]=t}function tM(i,t,e){let n=i.name,s=n.length;for(Oh.lastIndex=0;;){let r=Oh.exec(n),a=Oh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){kp(e,c===void 0?new Fu(o,i,t):new Bu(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new ku(o),kp(e,u)),e=u}}}var kr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);tM(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Op(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var eM=37297,nM=0;function iM(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Hp=new Gt;function sM(i){Zt._getMatrix(Hp,Zt.workingColorSpace,i);let t=`mat3( ${Hp.elements.map(e=>e.toFixed(4))} )`;switch(Zt.getTransfer(i)){case tc:return[t,"LinearTransferOETF"];case ae:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Vp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+iM(i.getShaderSource(t),a)}else return s}function rM(i,t){let e=sM(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function aM(i,t){let e;switch(t){case gd:e="Linear";break;case xd:e="Reinhard";break;case vd:e="Cineon";break;case ro:e="ACESFilmic";break;case _d:e="AgX";break;case yd:e="Neutral";break;case Sg:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ul=new I;function oM(){Zt.getLuminanceCoefficients(ul);let i=ul.x.toFixed(4),t=ul.y.toFixed(4),e=ul.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wa).join(`
`)}function cM(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function hM(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Wa(i){return i!==""}function Gp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Wp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var uM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ou(i){return i.replace(uM,fM)}var dM=new Map;function fM(i,t){let e=Xt[t];if(e===void 0){let n=dM.get(t);if(n!==void 0)e=Xt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ou(e)}var pM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xp(i){return i.replace(pM,mM)}function mM(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function qp(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function gM(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===lm?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===md?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Pi&&(t="SHADOWMAP_TYPE_VSM"),t}function xM(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Hr:case Vr:t="ENVMAP_TYPE_CUBE";break;case Ql:t="ENVMAP_TYPE_CUBE_UV";break}return t}function vM(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Vr:t="ENVMAP_MODE_REFRACTION";break}return t}function _M(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case cm:t="ENVMAP_BLENDING_MULTIPLY";break;case Mg:t="ENVMAP_BLENDING_MIX";break;case bg:t="ENVMAP_BLENDING_ADD";break}return t}function yM(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function MM(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=gM(e),c=xM(e),h=vM(e),u=_M(e),d=yM(e),f=lM(e),g=cM(r),v=s.createProgram(),x,p,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Wa).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Wa).join(`
`),p.length>0&&(p+=`
`)):(x=[qp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wa).join(`
`),p=[qp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==as?"#define TONE_MAPPING":"",e.toneMapping!==as?Xt.tonemapping_pars_fragment:"",e.toneMapping!==as?aM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,rM("linearToOutputTexel",e.outputColorSpace),oM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Wa).join(`
`)),a=Ou(a),a=Gp(a,e),a=Wp(a,e),o=Ou(o),o=Gp(o,e),o=Wp(o,e),a=Xp(a),o=Xp(o),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===rp?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===rp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let E=b+x+a,_=b+p+o,D=Op(s,s.VERTEX_SHADER,E),T=Op(s,s.FRAGMENT_SHADER,_);s.attachShader(v,D),s.attachShader(v,T),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function C(L){if(i.debug.checkShaderErrors){let V=s.getProgramInfoLog(v).trim(),k=s.getShaderInfoLog(D).trim(),Y=s.getShaderInfoLog(T).trim(),et=!0,q=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(et=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,D,T);else{let it=Vp(s,D,"vertex"),X=Vp(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+V+`
`+it+`
`+X)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(k===""||Y==="")&&(q=!1);q&&(L.diagnostics={runnable:et,programLog:V,vertexShader:{log:k,prefix:x},fragmentShader:{log:Y,prefix:p}})}s.deleteShader(D),s.deleteShader(T),P=new kr(s,v),w=hM(s,v)}let P;this.getUniforms=function(){return P===void 0&&C(this),P};let w;this.getAttributes=function(){return w===void 0&&C(this),w};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(v,eM)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=nM++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=D,this.fragmentShader=T,this}var bM=0,Hu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Vu(t),e.set(t,n)),n}},Vu=class{constructor(t){this.id=bM++,this.code=t,this.usedTimes=0}};function SM(i,t,e,n,s,r,a){let o=new Pl,l=new Hu,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return c.add(w),w===0?"uv":`uv${w}`}function x(w,M,L,V,k){let Y=V.fog,et=k.geometry,q=w.isMeshStandardMaterial?V.environment:null,it=(w.isMeshStandardMaterial?e:t).get(w.envMap||q),X=it&&it.mapping===Ql?it.image.height:null,lt=g[w.type];w.precision!==null&&(f=s.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));let R=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,N=R!==void 0?R.length:0,bt=0;et.morphAttributes.position!==void 0&&(bt=1),et.morphAttributes.normal!==void 0&&(bt=2),et.morphAttributes.color!==void 0&&(bt=3);let Ot,O,K,ht;if(lt){let he=oi[lt];Ot=he.vertexShader,O=he.fragmentShader}else Ot=w.vertexShader,O=w.fragmentShader,l.update(w),K=l.getVertexShaderID(w),ht=l.getFragmentShaderID(w);let nt=i.getRenderTarget(),dt=i.state.buffers.depth.getReversed(),vt=k.isInstancedMesh===!0,Nt=k.isBatchedMesh===!0,Yt=!!w.map,kt=!!w.matcap,ce=!!it,F=!!w.aoMap,sn=!!w.lightMap,$t=!!w.bumpMap,Kt=!!w.normalMap,Dt=!!w.displacementMap,be=!!w.emissiveMap,Lt=!!w.metalnessMap,A=!!w.roughnessMap,y=w.anisotropy>0,H=w.clearcoat>0,Q=w.dispersion>0,st=w.iridescence>0,J=w.sheen>0,It=w.transmission>0,mt=y&&!!w.anisotropyMap,St=H&&!!w.clearcoatMap,Qt=H&&!!w.clearcoatNormalMap,at=H&&!!w.clearcoatRoughnessMap,wt=st&&!!w.iridescenceMap,Ut=st&&!!w.iridescenceThicknessMap,Ft=J&&!!w.sheenColorMap,Et=J&&!!w.sheenRoughnessMap,jt=!!w.specularMap,Wt=!!w.specularColorMap,xe=!!w.specularIntensityMap,U=It&&!!w.transmissionMap,pt=It&&!!w.thicknessMap,$=!!w.gradientMap,tt=!!w.alphaMap,_t=w.alphaTest>0,gt=!!w.alphaHash,Ht=!!w.extensions,Le=as;w.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(Le=i.toneMapping);let je={shaderID:lt,shaderType:w.type,shaderName:w.name,vertexShader:Ot,fragmentShader:O,defines:w.defines,customVertexShaderID:K,customFragmentShaderID:ht,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:Nt,batchingColor:Nt&&k._colorsTexture!==null,instancing:vt,instancingColor:vt&&k.instanceColor!==null,instancingMorph:vt&&k.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:nt===null?i.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:jr,alphaToCoverage:!!w.alphaToCoverage,map:Yt,matcap:kt,envMap:ce,envMapMode:ce&&it.mapping,envMapCubeUVHeight:X,aoMap:F,lightMap:sn,bumpMap:$t,normalMap:Kt,displacementMap:d&&Dt,emissiveMap:be,normalMapObjectSpace:Kt&&w.normalMapType===Ag,normalMapTangentSpace:Kt&&w.normalMapType===ym,metalnessMap:Lt,roughnessMap:A,anisotropy:y,anisotropyMap:mt,clearcoat:H,clearcoatMap:St,clearcoatNormalMap:Qt,clearcoatRoughnessMap:at,dispersion:Q,iridescence:st,iridescenceMap:wt,iridescenceThicknessMap:Ut,sheen:J,sheenColorMap:Ft,sheenRoughnessMap:Et,specularMap:jt,specularColorMap:Wt,specularIntensityMap:xe,transmission:It,transmissionMap:U,thicknessMap:pt,gradientMap:$,opaque:w.transparent===!1&&w.blending===zr&&w.alphaToCoverage===!1,alphaMap:tt,alphaTest:_t,alphaHash:gt,combine:w.combine,mapUv:Yt&&v(w.map.channel),aoMapUv:F&&v(w.aoMap.channel),lightMapUv:sn&&v(w.lightMap.channel),bumpMapUv:$t&&v(w.bumpMap.channel),normalMapUv:Kt&&v(w.normalMap.channel),displacementMapUv:Dt&&v(w.displacementMap.channel),emissiveMapUv:be&&v(w.emissiveMap.channel),metalnessMapUv:Lt&&v(w.metalnessMap.channel),roughnessMapUv:A&&v(w.roughnessMap.channel),anisotropyMapUv:mt&&v(w.anisotropyMap.channel),clearcoatMapUv:St&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:Qt&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:wt&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:Ut&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ft&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:Et&&v(w.sheenRoughnessMap.channel),specularMapUv:jt&&v(w.specularMap.channel),specularColorMapUv:Wt&&v(w.specularColorMap.channel),specularIntensityMapUv:xe&&v(w.specularIntensityMap.channel),transmissionMapUv:U&&v(w.transmissionMap.channel),thicknessMapUv:pt&&v(w.thicknessMap.channel),alphaMapUv:tt&&v(w.alphaMap.channel),vertexTangents:!!et.attributes.tangent&&(Kt||y),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!et.attributes.uv&&(Yt||tt),fog:!!Y,useFog:w.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:dt,skinning:k.isSkinnedMesh===!0,morphTargets:et.morphAttributes.position!==void 0,morphNormals:et.morphAttributes.normal!==void 0,morphColors:et.morphAttributes.color!==void 0,morphTargetsCount:N,morphTextureStride:bt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:Le,decodeVideoTexture:Yt&&w.map.isVideoTexture===!0&&Zt.getTransfer(w.map.colorSpace)===ae,decodeVideoTextureEmissive:be&&w.emissiveMap.isVideoTexture===!0&&Zt.getTransfer(w.emissiveMap.colorSpace)===ae,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===bn,flipSided:w.side===qe,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Ht&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&w.extensions.multiDraw===!0||Nt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return je.vertexUv1s=c.has(1),je.vertexUv2s=c.has(2),je.vertexUv3s=c.has(3),c.clear(),je}function p(w){let M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(let L in w.defines)M.push(L),M.push(w.defines[L]);return w.isRawShaderMaterial===!1&&(b(M,w),E(M,w),M.push(i.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function b(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function E(w,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),w.push(o.mask)}function _(w){let M=g[w.type],L;if(M){let V=oi[M];L=ps.clone(V.uniforms)}else L=w.uniforms;return L}function D(w,M){let L;for(let V=0,k=h.length;V<k;V++){let Y=h[V];if(Y.cacheKey===M){L=Y,++L.usedTimes;break}}return L===void 0&&(L=new MM(i,M,w,r),h.push(L)),L}function T(w){if(--w.usedTimes===0){let M=h.indexOf(w);h[M]=h[h.length-1],h.pop(),w.destroy()}}function C(w){l.remove(w)}function P(){l.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:_,acquireProgram:D,releaseProgram:T,releaseShaderCache:C,programs:h,dispose:P}}function wM(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function EM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Yp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function $p(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,d,f,g,v,x){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:x},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=x),t++,p}function o(u,d,f,g,v,x){let p=a(u,d,f,g,v,x);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,g,v,x){let p=a(u,d,f,g,v,x);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||EM),n.length>1&&n.sort(d||Yp),s.length>1&&s.sort(d||Yp)}function h(){for(let u=t,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function TM(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new $p,i.set(n,[a])):s>=r.length?(a=new $p,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function AM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new ut};break;case"SpotLight":e={position:new I,direction:new I,color:new ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new ut,groundColor:new ut};break;case"RectAreaLight":e={color:new ut,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function RM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var CM=0;function IM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function PM(i){let t=new AM,e=RM(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);let s=new I,r=new ne,a=new ne;function o(c){let h=0,u=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,g=0,v=0,x=0,p=0,b=0,E=0,_=0,D=0,T=0,C=0;c.sort(IM);for(let w=0,M=c.length;w<M;w++){let L=c[w],V=L.color,k=L.intensity,Y=L.distance,et=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=V.r*k,u+=V.g*k,d+=V.b*k;else if(L.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(L.sh.coefficients[q],k);C++}else if(L.isDirectionalLight){let q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let it=L.shadow,X=e.get(L);X.shadowIntensity=it.intensity,X.shadowBias=it.bias,X.shadowNormalBias=it.normalBias,X.shadowRadius=it.radius,X.shadowMapSize=it.mapSize,n.directionalShadow[f]=X,n.directionalShadowMap[f]=et,n.directionalShadowMatrix[f]=L.shadow.matrix,b++}n.directional[f]=q,f++}else if(L.isSpotLight){let q=t.get(L);q.position.setFromMatrixPosition(L.matrixWorld),q.color.copy(V).multiplyScalar(k),q.distance=Y,q.coneCos=Math.cos(L.angle),q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),q.decay=L.decay,n.spot[v]=q;let it=L.shadow;if(L.map&&(n.spotLightMap[D]=L.map,D++,it.updateMatrices(L),L.castShadow&&T++),n.spotLightMatrix[v]=it.matrix,L.castShadow){let X=e.get(L);X.shadowIntensity=it.intensity,X.shadowBias=it.bias,X.shadowNormalBias=it.normalBias,X.shadowRadius=it.radius,X.shadowMapSize=it.mapSize,n.spotShadow[v]=X,n.spotShadowMap[v]=et,_++}v++}else if(L.isRectAreaLight){let q=t.get(L);q.color.copy(V).multiplyScalar(k),q.halfWidth.set(L.width*.5,0,0),q.halfHeight.set(0,L.height*.5,0),n.rectArea[x]=q,x++}else if(L.isPointLight){let q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),q.distance=L.distance,q.decay=L.decay,L.castShadow){let it=L.shadow,X=e.get(L);X.shadowIntensity=it.intensity,X.shadowBias=it.bias,X.shadowNormalBias=it.normalBias,X.shadowRadius=it.radius,X.shadowMapSize=it.mapSize,X.shadowCameraNear=it.camera.near,X.shadowCameraFar=it.camera.far,n.pointShadow[g]=X,n.pointShadowMap[g]=et,n.pointShadowMatrix[g]=L.shadow.matrix,E++}n.point[g]=q,g++}else if(L.isHemisphereLight){let q=t.get(L);q.skyColor.copy(L.color).multiplyScalar(k),q.groundColor.copy(L.groundColor).multiplyScalar(k),n.hemi[p]=q,p++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ft.LTC_FLOAT_1,n.rectAreaLTC2=ft.LTC_FLOAT_2):(n.rectAreaLTC1=ft.LTC_HALF_1,n.rectAreaLTC2=ft.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let P=n.hash;(P.directionalLength!==f||P.pointLength!==g||P.spotLength!==v||P.rectAreaLength!==x||P.hemiLength!==p||P.numDirectionalShadows!==b||P.numPointShadows!==E||P.numSpotShadows!==_||P.numSpotMaps!==D||P.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=x,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=_+D-T,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=C,P.directionalLength=f,P.pointLength=g,P.spotLength=v,P.rectAreaLength=x,P.hemiLength=p,P.numDirectionalShadows=b,P.numPointShadows=E,P.numSpotShadows=_,P.numSpotMaps=D,P.numLightProbes=C,n.version=CM++)}function l(c,h){let u=0,d=0,f=0,g=0,v=0,x=h.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){let E=c[p];if(E.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(x),u++}else if(E.isSpotLight){let _=n.spot[f];_.position.setFromMatrixPosition(E.matrixWorld),_.position.applyMatrix4(x),_.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(x),f++}else if(E.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(E.matrixWorld),_.position.applyMatrix4(x),a.identity(),r.copy(E.matrixWorld),r.premultiply(x),a.extractRotation(r),_.halfWidth.set(E.width*.5,0,0),_.halfHeight.set(0,E.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(E.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(E.matrixWorld),_.position.applyMatrix4(x),d++}else if(E.isHemisphereLight){let _=n.hemi[v];_.direction.setFromMatrixPosition(E.matrixWorld),_.direction.transformDirection(x),v++}}}return{setup:o,setupView:l,state:n}}function Zp(i){let t=new PM(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function LM(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Zp(i),t.set(s,[o])):r>=a.length?(o=new Zp(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Gu=class extends Oi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Eg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Wu=class extends Oi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},DM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,UM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function NM(i,t,e){let n=new Qa,s=new rt,r=new rt,a=new De,o=new Gu({depthPacking:Tg}),l=new Wu,c={},h=e.maxTextureSize,u={[os]:qe,[qe]:os,[bn]:bn},d=new Ee({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:DM,fragmentShader:UM}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Ce;g.setAttribute("position",new Re(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Tt(g,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=lm;let p=this.type;this.render=function(T,C,P){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||T.length===0)return;let w=i.getRenderTarget(),M=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),V=i.state;V.setBlending(hi),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let k=p!==Pi&&this.type===Pi,Y=p===Pi&&this.type!==Pi;for(let et=0,q=T.length;et<q;et++){let it=T[et],X=it.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",it,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let lt=X.getFrameExtents();if(s.multiply(lt),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/lt.x),s.x=r.x*lt.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/lt.y),s.y=r.y*lt.y,X.mapSize.y=r.y)),X.map===null||k===!0||Y===!0){let N=this.type!==Pi?{minFilter:Sn,magFilter:Sn}:{};X.map!==null&&X.map.dispose(),X.map=new on(s.x,s.y,N),X.map.texture.name=it.name+".shadowMap",X.camera.updateProjectionMatrix()}i.setRenderTarget(X.map),i.clear();let R=X.getViewportCount();for(let N=0;N<R;N++){let bt=X.getViewport(N);a.set(r.x*bt.x,r.y*bt.y,r.x*bt.z,r.y*bt.w),V.viewport(a),X.updateMatrices(it,N),n=X.getFrustum(),_(C,P,X.camera,it,this.type)}X.isPointLightShadow!==!0&&this.type===Pi&&b(X,P),X.needsUpdate=!1}p=this.type,x.needsUpdate=!1,i.setRenderTarget(w,M,L)};function b(T,C){let P=t.update(v);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new on(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(C,null,P,d,v,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(C,null,P,f,v,null)}function E(T,C,P,w){let M=null,L=P.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)M=L;else if(M=P.isPointLight===!0?l:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let V=M.uuid,k=C.uuid,Y=c[V];Y===void 0&&(Y={},c[V]=Y);let et=Y[k];et===void 0&&(et=M.clone(),Y[k]=et,C.addEventListener("dispose",D)),M=et}if(M.visible=C.visible,M.wireframe=C.wireframe,w===Pi?M.side=C.shadowSide!==null?C.shadowSide:C.side:M.side=C.shadowSide!==null?C.shadowSide:u[C.side],M.alphaMap=C.alphaMap,M.alphaTest=C.alphaTest,M.map=C.map,M.clipShadows=C.clipShadows,M.clippingPlanes=C.clippingPlanes,M.clipIntersection=C.clipIntersection,M.displacementMap=C.displacementMap,M.displacementScale=C.displacementScale,M.displacementBias=C.displacementBias,M.wireframeLinewidth=C.wireframeLinewidth,M.linewidth=C.linewidth,P.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let V=i.properties.get(M);V.light=P}return M}function _(T,C,P,w,M){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===Pi)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,T.matrixWorld);let k=t.update(T),Y=T.material;if(Array.isArray(Y)){let et=k.groups;for(let q=0,it=et.length;q<it;q++){let X=et[q],lt=Y[X.materialIndex];if(lt&&lt.visible){let R=E(T,lt,w,M);T.onBeforeShadow(i,T,C,P,k,R,X),i.renderBufferDirect(P,null,k,R,T,X),T.onAfterShadow(i,T,C,P,k,R,X)}}}else if(Y.visible){let et=E(T,Y,w,M);T.onBeforeShadow(i,T,C,P,k,et,null),i.renderBufferDirect(P,null,k,et,T,null),T.onAfterShadow(i,T,C,P,k,et,null)}}let V=T.children;for(let k=0,Y=V.length;k<Y;k++)_(V[k],C,P,w,M)}function D(T){T.target.removeEventListener("dispose",D);for(let P in c){let w=c[P],M=T.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}var zM={[$h]:Zh,[Jh]:Qh,[Kh]:tu,[Or]:jh,[Zh]:$h,[Qh]:Jh,[tu]:Kh,[jh]:Or};function FM(i,t){function e(){let U=!1,pt=new De,$=null,tt=new De(0,0,0,0);return{setMask:function(_t){$!==_t&&!U&&(i.colorMask(_t,_t,_t,_t),$=_t)},setLocked:function(_t){U=_t},setClear:function(_t,gt,Ht,Le,je){je===!0&&(_t*=Le,gt*=Le,Ht*=Le),pt.set(_t,gt,Ht,Le),tt.equals(pt)===!1&&(i.clearColor(_t,gt,Ht,Le),tt.copy(pt))},reset:function(){U=!1,$=null,tt.set(-1,0,0,0)}}}function n(){let U=!1,pt=!1,$=null,tt=null,_t=null;return{setReversed:function(gt){if(pt!==gt){let Ht=t.get("EXT_clip_control");pt?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT);let Le=_t;_t=null,this.setClear(Le)}pt=gt},getReversed:function(){return pt},setTest:function(gt){gt?nt(i.DEPTH_TEST):dt(i.DEPTH_TEST)},setMask:function(gt){$!==gt&&!U&&(i.depthMask(gt),$=gt)},setFunc:function(gt){if(pt&&(gt=zM[gt]),tt!==gt){switch(gt){case $h:i.depthFunc(i.NEVER);break;case Zh:i.depthFunc(i.ALWAYS);break;case Jh:i.depthFunc(i.LESS);break;case Or:i.depthFunc(i.LEQUAL);break;case Kh:i.depthFunc(i.EQUAL);break;case jh:i.depthFunc(i.GEQUAL);break;case Qh:i.depthFunc(i.GREATER);break;case tu:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}tt=gt}},setLocked:function(gt){U=gt},setClear:function(gt){_t!==gt&&(pt&&(gt=1-gt),i.clearDepth(gt),_t=gt)},reset:function(){U=!1,$=null,tt=null,_t=null,pt=!1}}}function s(){let U=!1,pt=null,$=null,tt=null,_t=null,gt=null,Ht=null,Le=null,je=null;return{setTest:function(he){U||(he?nt(i.STENCIL_TEST):dt(i.STENCIL_TEST))},setMask:function(he){pt!==he&&!U&&(i.stencilMask(he),pt=he)},setFunc:function(he,Hn,Mi){($!==he||tt!==Hn||_t!==Mi)&&(i.stencilFunc(he,Hn,Mi),$=he,tt=Hn,_t=Mi)},setOp:function(he,Hn,Mi){(gt!==he||Ht!==Hn||Le!==Mi)&&(i.stencilOp(he,Hn,Mi),gt=he,Ht=Hn,Le=Mi)},setLocked:function(he){U=he},setClear:function(he){je!==he&&(i.clearStencil(he),je=he)},reset:function(){U=!1,pt=null,$=null,tt=null,_t=null,gt=null,Ht=null,Le=null,je=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,v=!1,x=null,p=null,b=null,E=null,_=null,D=null,T=null,C=new ut(0,0,0),P=0,w=!1,M=null,L=null,V=null,k=null,Y=null,et=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,it=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(X)[1]),q=it>=1):X.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),q=it>=2);let lt=null,R={},N=i.getParameter(i.SCISSOR_BOX),bt=i.getParameter(i.VIEWPORT),Ot=new De().fromArray(N),O=new De().fromArray(bt);function K(U,pt,$,tt){let _t=new Uint8Array(4),gt=i.createTexture();i.bindTexture(U,gt),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ht=0;Ht<$;Ht++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(pt,0,i.RGBA,1,1,tt,0,i.RGBA,i.UNSIGNED_BYTE,_t):i.texImage2D(pt+Ht,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_t);return gt}let ht={};ht[i.TEXTURE_2D]=K(i.TEXTURE_2D,i.TEXTURE_2D,1),ht[i.TEXTURE_CUBE_MAP]=K(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ht[i.TEXTURE_2D_ARRAY]=K(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ht[i.TEXTURE_3D]=K(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),nt(i.DEPTH_TEST),a.setFunc(Or),$t(!1),Kt(jf),nt(i.CULL_FACE),F(hi);function nt(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function dt(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function vt(U,pt){return u[U]!==pt?(i.bindFramebuffer(U,pt),u[U]=pt,U===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=pt),U===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=pt),!0):!1}function Nt(U,pt){let $=f,tt=!1;if(U){$=d.get(pt),$===void 0&&($=[],d.set(pt,$));let _t=U.textures;if($.length!==_t.length||$[0]!==i.COLOR_ATTACHMENT0){for(let gt=0,Ht=_t.length;gt<Ht;gt++)$[gt]=i.COLOR_ATTACHMENT0+gt;$.length=_t.length,tt=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,tt=!0);tt&&i.drawBuffers($)}function Yt(U){return g!==U?(i.useProgram(U),g=U,!0):!1}let kt={[Xs]:i.FUNC_ADD,[sg]:i.FUNC_SUBTRACT,[rg]:i.FUNC_REVERSE_SUBTRACT};kt[ag]=i.MIN,kt[og]=i.MAX;let ce={[lg]:i.ZERO,[cg]:i.ONE,[hg]:i.SRC_COLOR,[qh]:i.SRC_ALPHA,[gg]:i.SRC_ALPHA_SATURATE,[pg]:i.DST_COLOR,[dg]:i.DST_ALPHA,[ug]:i.ONE_MINUS_SRC_COLOR,[Yh]:i.ONE_MINUS_SRC_ALPHA,[mg]:i.ONE_MINUS_DST_COLOR,[fg]:i.ONE_MINUS_DST_ALPHA,[xg]:i.CONSTANT_COLOR,[vg]:i.ONE_MINUS_CONSTANT_COLOR,[_g]:i.CONSTANT_ALPHA,[yg]:i.ONE_MINUS_CONSTANT_ALPHA};function F(U,pt,$,tt,_t,gt,Ht,Le,je,he){if(U===hi){v===!0&&(dt(i.BLEND),v=!1);return}if(v===!1&&(nt(i.BLEND),v=!0),U!==ig){if(U!==x||he!==w){if((p!==Xs||_!==Xs)&&(i.blendEquation(i.FUNC_ADD),p=Xs,_=Xs),he)switch(U){case zr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gn:i.blendFunc(i.ONE,i.ONE);break;case Qf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case tp:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case zr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Qf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case tp:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}b=null,E=null,D=null,T=null,C.set(0,0,0),P=0,x=U,w=he}return}_t=_t||pt,gt=gt||$,Ht=Ht||tt,(pt!==p||_t!==_)&&(i.blendEquationSeparate(kt[pt],kt[_t]),p=pt,_=_t),($!==b||tt!==E||gt!==D||Ht!==T)&&(i.blendFuncSeparate(ce[$],ce[tt],ce[gt],ce[Ht]),b=$,E=tt,D=gt,T=Ht),(Le.equals(C)===!1||je!==P)&&(i.blendColor(Le.r,Le.g,Le.b,je),C.copy(Le),P=je),x=U,w=!1}function sn(U,pt){U.side===bn?dt(i.CULL_FACE):nt(i.CULL_FACE);let $=U.side===qe;pt&&($=!$),$t($),U.blending===zr&&U.transparent===!1?F(hi):F(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let tt=U.stencilWrite;o.setTest(tt),tt&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),be(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?nt(i.SAMPLE_ALPHA_TO_COVERAGE):dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function $t(U){M!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),M=U)}function Kt(U){U!==eg?(nt(i.CULL_FACE),U!==L&&(U===jf?i.cullFace(i.BACK):U===ng?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):dt(i.CULL_FACE),L=U}function Dt(U){U!==V&&(q&&i.lineWidth(U),V=U)}function be(U,pt,$){U?(nt(i.POLYGON_OFFSET_FILL),(k!==pt||Y!==$)&&(i.polygonOffset(pt,$),k=pt,Y=$)):dt(i.POLYGON_OFFSET_FILL)}function Lt(U){U?nt(i.SCISSOR_TEST):dt(i.SCISSOR_TEST)}function A(U){U===void 0&&(U=i.TEXTURE0+et-1),lt!==U&&(i.activeTexture(U),lt=U)}function y(U,pt,$){$===void 0&&(lt===null?$=i.TEXTURE0+et-1:$=lt);let tt=R[$];tt===void 0&&(tt={type:void 0,texture:void 0},R[$]=tt),(tt.type!==U||tt.texture!==pt)&&(lt!==$&&(i.activeTexture($),lt=$),i.bindTexture(U,pt||ht[U]),tt.type=U,tt.texture=pt)}function H(){let U=R[lt];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Q(){try{i.compressedTexImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function st(){try{i.compressedTexImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function J(){try{i.texSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function It(){try{i.texSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function mt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function St(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Qt(){try{i.texStorage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function at(){try{i.texStorage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function wt(){try{i.texImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ut(){try{i.texImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ft(U){Ot.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),Ot.copy(U))}function Et(U){O.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),O.copy(U))}function jt(U,pt){let $=c.get(pt);$===void 0&&($=new WeakMap,c.set(pt,$));let tt=$.get(U);tt===void 0&&(tt=i.getUniformBlockIndex(pt,U.name),$.set(U,tt))}function Wt(U,pt){let tt=c.get(pt).get(U);l.get(pt)!==tt&&(i.uniformBlockBinding(pt,tt,U.__bindingPointIndex),l.set(pt,tt))}function xe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},lt=null,R={},u={},d=new WeakMap,f=[],g=null,v=!1,x=null,p=null,b=null,E=null,_=null,D=null,T=null,C=new ut(0,0,0),P=0,w=!1,M=null,L=null,V=null,k=null,Y=null,Ot.set(0,0,i.canvas.width,i.canvas.height),O.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:nt,disable:dt,bindFramebuffer:vt,drawBuffers:Nt,useProgram:Yt,setBlending:F,setMaterial:sn,setFlipSided:$t,setCullFace:Kt,setLineWidth:Dt,setPolygonOffset:be,setScissorTest:Lt,activeTexture:A,bindTexture:y,unbindTexture:H,compressedTexImage2D:Q,compressedTexImage3D:st,texImage2D:wt,texImage3D:Ut,updateUBOMapping:jt,uniformBlockBinding:Wt,texStorage2D:Qt,texStorage3D:at,texSubImage2D:J,texSubImage3D:It,compressedTexSubImage2D:mt,compressedTexSubImage3D:St,scissor:Ft,viewport:Et,reset:xe}}function Jp(i,t,e,n){let s=BM(n);switch(e){case pm:return i*t;case gm:return i*t;case xm:return i*t*2;case wd:return i*t/s.components*s.byteLength;case Ed:return i*t/s.components*s.byteLength;case vm:return i*t*2/s.components*s.byteLength;case Td:return i*t*2/s.components*s.byteLength;case mm:return i*t*3/s.components*s.byteLength;case Qn:return i*t*4/s.components*s.byteLength;case Ad:return i*t*4/s.components*s.byteLength;case yl:case Ml:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case bl:case Sl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ru:case ou:return Math.max(i,16)*Math.max(t,8)/4;case su:case au:return Math.max(i,8)*Math.max(t,8)/2;case lu:case cu:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case hu:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case uu:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case du:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case fu:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case pu:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case mu:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case gu:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case xu:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case vu:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case _u:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case yu:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Mu:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case bu:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Su:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case wu:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case wl:case Eu:case Tu:return Math.ceil(i/4)*Math.ceil(t/4)*16;case _m:case Au:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ru:case Cu:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function BM(i){switch(i){case Bi:case um:return{byteLength:1,components:1};case Ka:case dm:case ei:return{byteLength:2,components:1};case bd:case Sd:return{byteLength:2,components:4};case Ys:case Md:case ci:return{byteLength:4,components:1};case fm:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function kM(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new rt,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,y){return f?new OffscreenCanvas(A,y):Al("canvas")}function v(A,y,H){let Q=1,st=Lt(A);if((st.width>H||st.height>H)&&(Q=H/Math.max(st.width,st.height)),Q<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let J=Math.floor(Q*st.width),It=Math.floor(Q*st.height);u===void 0&&(u=g(J,It));let mt=y?g(J,It):u;return mt.width=J,mt.height=It,mt.getContext("2d").drawImage(A,0,0,J,It),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+J+"x"+It+")."),mt}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),A;return A}function x(A){return A.generateMipmaps}function p(A){i.generateMipmap(A)}function b(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(A,y,H,Q,st=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let J=y;if(y===i.RED&&(H===i.FLOAT&&(J=i.R32F),H===i.HALF_FLOAT&&(J=i.R16F),H===i.UNSIGNED_BYTE&&(J=i.R8)),y===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(J=i.R8UI),H===i.UNSIGNED_SHORT&&(J=i.R16UI),H===i.UNSIGNED_INT&&(J=i.R32UI),H===i.BYTE&&(J=i.R8I),H===i.SHORT&&(J=i.R16I),H===i.INT&&(J=i.R32I)),y===i.RG&&(H===i.FLOAT&&(J=i.RG32F),H===i.HALF_FLOAT&&(J=i.RG16F),H===i.UNSIGNED_BYTE&&(J=i.RG8)),y===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(J=i.RG8UI),H===i.UNSIGNED_SHORT&&(J=i.RG16UI),H===i.UNSIGNED_INT&&(J=i.RG32UI),H===i.BYTE&&(J=i.RG8I),H===i.SHORT&&(J=i.RG16I),H===i.INT&&(J=i.RG32I)),y===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(J=i.RGB8UI),H===i.UNSIGNED_SHORT&&(J=i.RGB16UI),H===i.UNSIGNED_INT&&(J=i.RGB32UI),H===i.BYTE&&(J=i.RGB8I),H===i.SHORT&&(J=i.RGB16I),H===i.INT&&(J=i.RGB32I)),y===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),H===i.UNSIGNED_INT&&(J=i.RGBA32UI),H===i.BYTE&&(J=i.RGBA8I),H===i.SHORT&&(J=i.RGBA16I),H===i.INT&&(J=i.RGBA32I)),y===i.RGB&&H===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),y===i.RGBA){let It=st?tc:Zt.getTransfer(Q);H===i.FLOAT&&(J=i.RGBA32F),H===i.HALF_FLOAT&&(J=i.RGBA16F),H===i.UNSIGNED_BYTE&&(J=It===ae?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function _(A,y){let H;return A?y===null||y===Ys||y===Gr?H=i.DEPTH24_STENCIL8:y===ci?H=i.DEPTH32F_STENCIL8:y===Ka&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Ys||y===Gr?H=i.DEPTH_COMPONENT24:y===ci?H=i.DEPTH_COMPONENT32F:y===Ka&&(H=i.DEPTH_COMPONENT16),H}function D(A,y){return x(A)===!0||A.isFramebufferTexture&&A.minFilter!==Sn&&A.minFilter!==li?Math.log2(Math.max(y.width,y.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?y.mipmaps.length:1}function T(A){let y=A.target;y.removeEventListener("dispose",T),P(y),y.isVideoTexture&&h.delete(y)}function C(A){let y=A.target;y.removeEventListener("dispose",C),M(y)}function P(A){let y=n.get(A);if(y.__webglInit===void 0)return;let H=A.source,Q=d.get(H);if(Q){let st=Q[y.__cacheKey];st.usedTimes--,st.usedTimes===0&&w(A),Object.keys(Q).length===0&&d.delete(H)}n.remove(A)}function w(A){let y=n.get(A);i.deleteTexture(y.__webglTexture);let H=A.source,Q=d.get(H);delete Q[y.__cacheKey],a.memory.textures--}function M(A){let y=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(y.__webglFramebuffer[Q]))for(let st=0;st<y.__webglFramebuffer[Q].length;st++)i.deleteFramebuffer(y.__webglFramebuffer[Q][st]);else i.deleteFramebuffer(y.__webglFramebuffer[Q]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[Q])}else{if(Array.isArray(y.__webglFramebuffer))for(let Q=0;Q<y.__webglFramebuffer.length;Q++)i.deleteFramebuffer(y.__webglFramebuffer[Q]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let Q=0;Q<y.__webglColorRenderbuffer.length;Q++)y.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[Q]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let H=A.textures;for(let Q=0,st=H.length;Q<st;Q++){let J=n.get(H[Q]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),a.memory.textures--),n.remove(H[Q])}n.remove(A)}let L=0;function V(){L=0}function k(){let A=L;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),L+=1,A}function Y(A){let y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function et(A,y){let H=n.get(A);if(A.isVideoTexture&&Dt(A),A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){let Q=A.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{O(H,A,y);return}}e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+y)}function q(A,y){let H=n.get(A);if(A.version>0&&H.__version!==A.version){O(H,A,y);return}e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+y)}function it(A,y){let H=n.get(A);if(A.version>0&&H.__version!==A.version){O(H,A,y);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+y)}function X(A,y){let H=n.get(A);if(A.version>0&&H.__version!==A.version){K(H,A,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+y)}let lt={[Ja]:i.REPEAT,[Di]:i.CLAMP_TO_EDGE,[iu]:i.MIRRORED_REPEAT},R={[Sn]:i.NEAREST,[wg]:i.NEAREST_MIPMAP_NEAREST,[Xo]:i.NEAREST_MIPMAP_LINEAR,[li]:i.LINEAR,[fh]:i.LINEAR_MIPMAP_NEAREST,[Ui]:i.LINEAR_MIPMAP_LINEAR},N={[Rg]:i.NEVER,[Ug]:i.ALWAYS,[Cg]:i.LESS,[Mm]:i.LEQUAL,[Ig]:i.EQUAL,[Dg]:i.GEQUAL,[Pg]:i.GREATER,[Lg]:i.NOTEQUAL};function bt(A,y){if(y.type===ci&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===li||y.magFilter===fh||y.magFilter===Xo||y.magFilter===Ui||y.minFilter===li||y.minFilter===fh||y.minFilter===Xo||y.minFilter===Ui)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,lt[y.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,lt[y.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,lt[y.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,R[y.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,R[y.minFilter]),y.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,N[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Sn||y.minFilter!==Xo&&y.minFilter!==Ui||y.type===ci&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Ot(A,y){let H=!1;A.__webglInit===void 0&&(A.__webglInit=!0,y.addEventListener("dispose",T));let Q=y.source,st=d.get(Q);st===void 0&&(st={},d.set(Q,st));let J=Y(y);if(J!==A.__cacheKey){st[J]===void 0&&(st[J]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),st[J].usedTimes++;let It=st[A.__cacheKey];It!==void 0&&(st[A.__cacheKey].usedTimes--,It.usedTimes===0&&w(y)),A.__cacheKey=J,A.__webglTexture=st[J].texture}return H}function O(A,y,H){let Q=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(Q=i.TEXTURE_3D);let st=Ot(A,y),J=y.source;e.bindTexture(Q,A.__webglTexture,i.TEXTURE0+H);let It=n.get(J);if(J.version!==It.__version||st===!0){e.activeTexture(i.TEXTURE0+H);let mt=Zt.getPrimaries(Zt.workingColorSpace),St=y.colorSpace===ss?null:Zt.getPrimaries(y.colorSpace),Qt=y.colorSpace===ss||mt===St?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt);let at=v(y.image,!1,s.maxTextureSize);at=be(y,at);let wt=r.convert(y.format,y.colorSpace),Ut=r.convert(y.type),Ft=E(y.internalFormat,wt,Ut,y.colorSpace,y.isVideoTexture);bt(Q,y);let Et,jt=y.mipmaps,Wt=y.isVideoTexture!==!0,xe=It.__version===void 0||st===!0,U=J.dataReady,pt=D(y,at);if(y.isDepthTexture)Ft=_(y.format===Wr,y.type),xe&&(Wt?e.texStorage2D(i.TEXTURE_2D,1,Ft,at.width,at.height):e.texImage2D(i.TEXTURE_2D,0,Ft,at.width,at.height,0,wt,Ut,null));else if(y.isDataTexture)if(jt.length>0){Wt&&xe&&e.texStorage2D(i.TEXTURE_2D,pt,Ft,jt[0].width,jt[0].height);for(let $=0,tt=jt.length;$<tt;$++)Et=jt[$],Wt?U&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,Et.width,Et.height,wt,Ut,Et.data):e.texImage2D(i.TEXTURE_2D,$,Ft,Et.width,Et.height,0,wt,Ut,Et.data);y.generateMipmaps=!1}else Wt?(xe&&e.texStorage2D(i.TEXTURE_2D,pt,Ft,at.width,at.height),U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,at.width,at.height,wt,Ut,at.data)):e.texImage2D(i.TEXTURE_2D,0,Ft,at.width,at.height,0,wt,Ut,at.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Wt&&xe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,pt,Ft,jt[0].width,jt[0].height,at.depth);for(let $=0,tt=jt.length;$<tt;$++)if(Et=jt[$],y.format!==Qn)if(wt!==null)if(Wt){if(U)if(y.layerUpdates.size>0){let _t=Jp(Et.width,Et.height,y.format,y.type);for(let gt of y.layerUpdates){let Ht=Et.data.subarray(gt*_t/Et.data.BYTES_PER_ELEMENT,(gt+1)*_t/Et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,gt,Et.width,Et.height,1,wt,Ht)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,Et.width,Et.height,at.depth,wt,Et.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,$,Ft,Et.width,Et.height,at.depth,0,Et.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Wt?U&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,Et.width,Et.height,at.depth,wt,Ut,Et.data):e.texImage3D(i.TEXTURE_2D_ARRAY,$,Ft,Et.width,Et.height,at.depth,0,wt,Ut,Et.data)}else{Wt&&xe&&e.texStorage2D(i.TEXTURE_2D,pt,Ft,jt[0].width,jt[0].height);for(let $=0,tt=jt.length;$<tt;$++)Et=jt[$],y.format!==Qn?wt!==null?Wt?U&&e.compressedTexSubImage2D(i.TEXTURE_2D,$,0,0,Et.width,Et.height,wt,Et.data):e.compressedTexImage2D(i.TEXTURE_2D,$,Ft,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Wt?U&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,Et.width,Et.height,wt,Ut,Et.data):e.texImage2D(i.TEXTURE_2D,$,Ft,Et.width,Et.height,0,wt,Ut,Et.data)}else if(y.isDataArrayTexture)if(Wt){if(xe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,pt,Ft,at.width,at.height,at.depth),U)if(y.layerUpdates.size>0){let $=Jp(at.width,at.height,y.format,y.type);for(let tt of y.layerUpdates){let _t=at.data.subarray(tt*$/at.data.BYTES_PER_ELEMENT,(tt+1)*$/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,tt,at.width,at.height,1,wt,Ut,_t)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,wt,Ut,at.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ft,at.width,at.height,at.depth,0,wt,Ut,at.data);else if(y.isData3DTexture)Wt?(xe&&e.texStorage3D(i.TEXTURE_3D,pt,Ft,at.width,at.height,at.depth),U&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,wt,Ut,at.data)):e.texImage3D(i.TEXTURE_3D,0,Ft,at.width,at.height,at.depth,0,wt,Ut,at.data);else if(y.isFramebufferTexture){if(xe)if(Wt)e.texStorage2D(i.TEXTURE_2D,pt,Ft,at.width,at.height);else{let $=at.width,tt=at.height;for(let _t=0;_t<pt;_t++)e.texImage2D(i.TEXTURE_2D,_t,Ft,$,tt,0,wt,Ut,null),$>>=1,tt>>=1}}else if(jt.length>0){if(Wt&&xe){let $=Lt(jt[0]);e.texStorage2D(i.TEXTURE_2D,pt,Ft,$.width,$.height)}for(let $=0,tt=jt.length;$<tt;$++)Et=jt[$],Wt?U&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,wt,Ut,Et):e.texImage2D(i.TEXTURE_2D,$,Ft,wt,Ut,Et);y.generateMipmaps=!1}else if(Wt){if(xe){let $=Lt(at);e.texStorage2D(i.TEXTURE_2D,pt,Ft,$.width,$.height)}U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,wt,Ut,at)}else e.texImage2D(i.TEXTURE_2D,0,Ft,wt,Ut,at);x(y)&&p(Q),It.__version=J.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function K(A,y,H){if(y.image.length!==6)return;let Q=Ot(A,y),st=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+H);let J=n.get(st);if(st.version!==J.__version||Q===!0){e.activeTexture(i.TEXTURE0+H);let It=Zt.getPrimaries(Zt.workingColorSpace),mt=y.colorSpace===ss?null:Zt.getPrimaries(y.colorSpace),St=y.colorSpace===ss||It===mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);let Qt=y.isCompressedTexture||y.image[0].isCompressedTexture,at=y.image[0]&&y.image[0].isDataTexture,wt=[];for(let tt=0;tt<6;tt++)!Qt&&!at?wt[tt]=v(y.image[tt],!0,s.maxCubemapSize):wt[tt]=at?y.image[tt].image:y.image[tt],wt[tt]=be(y,wt[tt]);let Ut=wt[0],Ft=r.convert(y.format,y.colorSpace),Et=r.convert(y.type),jt=E(y.internalFormat,Ft,Et,y.colorSpace),Wt=y.isVideoTexture!==!0,xe=J.__version===void 0||Q===!0,U=st.dataReady,pt=D(y,Ut);bt(i.TEXTURE_CUBE_MAP,y);let $;if(Qt){Wt&&xe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,pt,jt,Ut.width,Ut.height);for(let tt=0;tt<6;tt++){$=wt[tt].mipmaps;for(let _t=0;_t<$.length;_t++){let gt=$[_t];y.format!==Qn?Ft!==null?Wt?U&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,_t,0,0,gt.width,gt.height,Ft,gt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,_t,jt,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Wt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,_t,0,0,gt.width,gt.height,Ft,Et,gt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,_t,jt,gt.width,gt.height,0,Ft,Et,gt.data)}}}else{if($=y.mipmaps,Wt&&xe){$.length>0&&pt++;let tt=Lt(wt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,pt,jt,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(at){Wt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,wt[tt].width,wt[tt].height,Ft,Et,wt[tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,jt,wt[tt].width,wt[tt].height,0,Ft,Et,wt[tt].data);for(let _t=0;_t<$.length;_t++){let Ht=$[_t].image[tt].image;Wt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,_t+1,0,0,Ht.width,Ht.height,Ft,Et,Ht.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,_t+1,jt,Ht.width,Ht.height,0,Ft,Et,Ht.data)}}else{Wt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Ft,Et,wt[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,jt,Ft,Et,wt[tt]);for(let _t=0;_t<$.length;_t++){let gt=$[_t];Wt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,_t+1,0,0,Ft,Et,gt.image[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,_t+1,jt,Ft,Et,gt.image[tt])}}}x(y)&&p(i.TEXTURE_CUBE_MAP),J.__version=st.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function ht(A,y,H,Q,st,J){let It=r.convert(H.format,H.colorSpace),mt=r.convert(H.type),St=E(H.internalFormat,It,mt,H.colorSpace),Qt=n.get(y),at=n.get(H);if(at.__renderTarget=y,!Qt.__hasExternalTextures){let wt=Math.max(1,y.width>>J),Ut=Math.max(1,y.height>>J);st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?e.texImage3D(st,J,St,wt,Ut,y.depth,0,It,mt,null):e.texImage2D(st,J,St,wt,Ut,0,It,mt,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),Kt(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,st,at.__webglTexture,0,$t(y)):(st===i.TEXTURE_2D||st>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,st,at.__webglTexture,J),e.bindFramebuffer(i.FRAMEBUFFER,null)}function nt(A,y,H){if(i.bindRenderbuffer(i.RENDERBUFFER,A),y.depthBuffer){let Q=y.depthTexture,st=Q&&Q.isDepthTexture?Q.type:null,J=_(y.stencilBuffer,st),It=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=$t(y);Kt(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt,J,y.width,y.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt,J,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,J,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,It,i.RENDERBUFFER,A)}else{let Q=y.textures;for(let st=0;st<Q.length;st++){let J=Q[st],It=r.convert(J.format,J.colorSpace),mt=r.convert(J.type),St=E(J.internalFormat,It,mt,J.colorSpace),Qt=$t(y);H&&Kt(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qt,St,y.width,y.height):Kt(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qt,St,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,St,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function dt(A,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=n.get(y.depthTexture);Q.__renderTarget=y,(!Q.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),et(y.depthTexture,0);let st=Q.__webglTexture,J=$t(y);if(y.depthTexture.format===Fr)Kt(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,st,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,st,0);else if(y.depthTexture.format===Wr)Kt(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,st,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function vt(A){let y=n.get(A),H=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){let Q=A.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),Q){let st=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,Q.removeEventListener("dispose",st)};Q.addEventListener("dispose",st),y.__depthDisposeCallback=st}y.__boundDepthTexture=Q}if(A.depthTexture&&!y.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");dt(y.__webglFramebuffer,A)}else if(H){y.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[Q]),y.__webglDepthbuffer[Q]===void 0)y.__webglDepthbuffer[Q]=i.createRenderbuffer(),nt(y.__webglDepthbuffer[Q],A,!1);else{let st=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=y.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,J)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),nt(y.__webglDepthbuffer,A,!1);else{let Q=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,st),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,st)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Nt(A,y,H){let Q=n.get(A);y!==void 0&&ht(Q.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&vt(A)}function Yt(A){let y=A.texture,H=n.get(A),Q=n.get(y);A.addEventListener("dispose",C);let st=A.textures,J=A.isWebGLCubeRenderTarget===!0,It=st.length>1;if(It||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=y.version,a.memory.textures++),J){H.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(y.mipmaps&&y.mipmaps.length>0){H.__webglFramebuffer[mt]=[];for(let St=0;St<y.mipmaps.length;St++)H.__webglFramebuffer[mt][St]=i.createFramebuffer()}else H.__webglFramebuffer[mt]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){H.__webglFramebuffer=[];for(let mt=0;mt<y.mipmaps.length;mt++)H.__webglFramebuffer[mt]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(It)for(let mt=0,St=st.length;mt<St;mt++){let Qt=n.get(st[mt]);Qt.__webglTexture===void 0&&(Qt.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&Kt(A)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let mt=0;mt<st.length;mt++){let St=st[mt];H.__webglColorRenderbuffer[mt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[mt]);let Qt=r.convert(St.format,St.colorSpace),at=r.convert(St.type),wt=E(St.internalFormat,Qt,at,St.colorSpace,A.isXRRenderTarget===!0),Ut=$t(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ut,wt,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,H.__webglColorRenderbuffer[mt])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),nt(H.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),bt(i.TEXTURE_CUBE_MAP,y);for(let mt=0;mt<6;mt++)if(y.mipmaps&&y.mipmaps.length>0)for(let St=0;St<y.mipmaps.length;St++)ht(H.__webglFramebuffer[mt][St],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,St);else ht(H.__webglFramebuffer[mt],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);x(y)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(It){for(let mt=0,St=st.length;mt<St;mt++){let Qt=st[mt],at=n.get(Qt);e.bindTexture(i.TEXTURE_2D,at.__webglTexture),bt(i.TEXTURE_2D,Qt),ht(H.__webglFramebuffer,A,Qt,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,0),x(Qt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let mt=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(mt=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(mt,Q.__webglTexture),bt(mt,y),y.mipmaps&&y.mipmaps.length>0)for(let St=0;St<y.mipmaps.length;St++)ht(H.__webglFramebuffer[St],A,y,i.COLOR_ATTACHMENT0,mt,St);else ht(H.__webglFramebuffer,A,y,i.COLOR_ATTACHMENT0,mt,0);x(y)&&p(mt),e.unbindTexture()}A.depthBuffer&&vt(A)}function kt(A){let y=A.textures;for(let H=0,Q=y.length;H<Q;H++){let st=y[H];if(x(st)){let J=b(A),It=n.get(st).__webglTexture;e.bindTexture(J,It),p(J),e.unbindTexture()}}}let ce=[],F=[];function sn(A){if(A.samples>0){if(Kt(A)===!1){let y=A.textures,H=A.width,Q=A.height,st=i.COLOR_BUFFER_BIT,J=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,It=n.get(A),mt=y.length>1;if(mt)for(let St=0;St<y.length;St++)e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let St=0;St<y.length;St++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(st|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(st|=i.STENCIL_BUFFER_BIT)),mt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,It.__webglColorRenderbuffer[St]);let Qt=n.get(y[St]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Qt,0)}i.blitFramebuffer(0,0,H,Q,0,0,H,Q,st,i.NEAREST),l===!0&&(ce.length=0,F.length=0,ce.push(i.COLOR_ATTACHMENT0+St),A.depthBuffer&&A.resolveDepthBuffer===!1&&(ce.push(J),F.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,F)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ce))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),mt)for(let St=0;St<y.length;St++){e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,It.__webglColorRenderbuffer[St]);let Qt=n.get(y[St]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,Qt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let y=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function $t(A){return Math.min(s.maxSamples,A.samples)}function Kt(A){let y=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Dt(A){let y=a.render.frame;h.get(A)!==y&&(h.set(A,y),A.update())}function be(A,y){let H=A.colorSpace,Q=A.format,st=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||H!==jr&&H!==ss&&(Zt.getTransfer(H)===ae?(Q!==Qn||st!==Bi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),y}function Lt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=V,this.setTexture2D=et,this.setTexture2DArray=q,this.setTexture3D=it,this.setTextureCube=X,this.rebindTextures=Nt,this.setupRenderTarget=Yt,this.updateRenderTargetMipmap=kt,this.updateMultisampleRenderTarget=sn,this.setupDepthRenderbuffer=vt,this.setupFrameBufferTexture=ht,this.useMultisampledRTT=Kt}function OM(i,t){function e(n,s=ss){let r,a=Zt.getTransfer(s);if(n===Bi)return i.UNSIGNED_BYTE;if(n===bd)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Sd)return i.UNSIGNED_SHORT_5_5_5_1;if(n===fm)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===um)return i.BYTE;if(n===dm)return i.SHORT;if(n===Ka)return i.UNSIGNED_SHORT;if(n===Md)return i.INT;if(n===Ys)return i.UNSIGNED_INT;if(n===ci)return i.FLOAT;if(n===ei)return i.HALF_FLOAT;if(n===pm)return i.ALPHA;if(n===mm)return i.RGB;if(n===Qn)return i.RGBA;if(n===gm)return i.LUMINANCE;if(n===xm)return i.LUMINANCE_ALPHA;if(n===Fr)return i.DEPTH_COMPONENT;if(n===Wr)return i.DEPTH_STENCIL;if(n===wd)return i.RED;if(n===Ed)return i.RED_INTEGER;if(n===vm)return i.RG;if(n===Td)return i.RG_INTEGER;if(n===Ad)return i.RGBA_INTEGER;if(n===yl||n===Ml||n===bl||n===Sl)if(a===ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===yl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ml)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===bl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Sl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===yl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ml)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===bl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Sl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===su||n===ru||n===au||n===ou)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===su)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ru)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===au)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ou)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===lu||n===cu||n===hu)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===lu||n===cu)return a===ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===hu)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===uu||n===du||n===fu||n===pu||n===mu||n===gu||n===xu||n===vu||n===_u||n===yu||n===Mu||n===bu||n===Su||n===wu)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===uu)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===du)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===fu)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===pu)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===mu)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===gu)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===xu)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===vu)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===_u)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===yu)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Mu)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===bu)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Su)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wu)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wl||n===Eu||n===Tu)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===wl)return a===ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Eu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Tu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_m||n===Au||n===Ru||n===Cu)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===wl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Au)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ru)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Cu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Gr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Xu=class extends Ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ue=class extends Je{constructor(){super(),this.isGroup=!0,this.type="Group"}},HM={type:"move"},Ya=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ue,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ue,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ue,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let x=e.getJointPose(v,n),p=this._getHandJoint(c,v);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(HM)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ue;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},VM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,GM=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,qu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new xn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ee({vertexShader:VM,fragmentShader:GM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Tt(new Nn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Yu=class extends ls{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,v=new qu,x=e.getContextAttributes(),p=null,b=null,E=[],_=[],D=new rt,T=null,C=new Ze;C.viewport=new De;let P=new Ze;P.viewport=new De;let w=[C,P],M=new Xu,L=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let K=E[O];return K===void 0&&(K=new Ya,E[O]=K),K.getTargetRaySpace()},this.getControllerGrip=function(O){let K=E[O];return K===void 0&&(K=new Ya,E[O]=K),K.getGripSpace()},this.getHand=function(O){let K=E[O];return K===void 0&&(K=new Ya,E[O]=K),K.getHandSpace()};function k(O){let K=_.indexOf(O.inputSource);if(K===-1)return;let ht=E[K];ht!==void 0&&(ht.update(O.inputSource,O.frame,c||a),ht.dispatchEvent({type:O.type,data:O.inputSource}))}function Y(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",et);for(let O=0;O<E.length;O++){let K=_[O];K!==null&&(_[O]=null,E[O].disconnect(K))}L=null,V=null,v.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,b=null,Ot.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){r=O,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){o=O,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(O){c=O},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(O){if(s=O,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",et),x.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(D),s.renderState.layers===void 0){let K={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,K),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new on(f.framebufferWidth,f.framebufferHeight,{format:Qn,type:Bi,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil})}else{let K=null,ht=null,nt=null;x.depth&&(nt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,K=x.stencil?Wr:Fr,ht=x.stencil?Gr:Ys);let dt={colorFormat:e.RGBA8,depthFormat:nt,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(dt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),b=new on(d.textureWidth,d.textureHeight,{format:Qn,type:Bi,depthTexture:new Fl(d.textureWidth,d.textureHeight,ht,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ot.setContext(s),Ot.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function et(O){for(let K=0;K<O.removed.length;K++){let ht=O.removed[K],nt=_.indexOf(ht);nt>=0&&(_[nt]=null,E[nt].disconnect(ht))}for(let K=0;K<O.added.length;K++){let ht=O.added[K],nt=_.indexOf(ht);if(nt===-1){for(let vt=0;vt<E.length;vt++)if(vt>=_.length){_.push(ht),nt=vt;break}else if(_[vt]===null){_[vt]=ht,nt=vt;break}if(nt===-1)break}let dt=E[nt];dt&&dt.connect(ht)}}let q=new I,it=new I;function X(O,K,ht){q.setFromMatrixPosition(K.matrixWorld),it.setFromMatrixPosition(ht.matrixWorld);let nt=q.distanceTo(it),dt=K.projectionMatrix.elements,vt=ht.projectionMatrix.elements,Nt=dt[14]/(dt[10]-1),Yt=dt[14]/(dt[10]+1),kt=(dt[9]+1)/dt[5],ce=(dt[9]-1)/dt[5],F=(dt[8]-1)/dt[0],sn=(vt[8]+1)/vt[0],$t=Nt*F,Kt=Nt*sn,Dt=nt/(-F+sn),be=Dt*-F;if(K.matrixWorld.decompose(O.position,O.quaternion,O.scale),O.translateX(be),O.translateZ(Dt),O.matrixWorld.compose(O.position,O.quaternion,O.scale),O.matrixWorldInverse.copy(O.matrixWorld).invert(),dt[10]===-1)O.projectionMatrix.copy(K.projectionMatrix),O.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let Lt=Nt+Dt,A=Yt+Dt,y=$t-be,H=Kt+(nt-be),Q=kt*Yt/A*Lt,st=ce*Yt/A*Lt;O.projectionMatrix.makePerspective(y,H,Q,st,Lt,A),O.projectionMatrixInverse.copy(O.projectionMatrix).invert()}}function lt(O,K){K===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(K.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(s===null)return;let K=O.near,ht=O.far;v.texture!==null&&(v.depthNear>0&&(K=v.depthNear),v.depthFar>0&&(ht=v.depthFar)),M.near=P.near=C.near=K,M.far=P.far=C.far=ht,(L!==M.near||V!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),L=M.near,V=M.far),C.layers.mask=O.layers.mask|2,P.layers.mask=O.layers.mask|4,M.layers.mask=C.layers.mask|P.layers.mask;let nt=O.parent,dt=M.cameras;lt(M,nt);for(let vt=0;vt<dt.length;vt++)lt(dt[vt],nt);dt.length===2?X(M,C,P):M.projectionMatrix.copy(C.projectionMatrix),R(O,M,nt)};function R(O,K,ht){ht===null?O.matrix.copy(K.matrixWorld):(O.matrix.copy(ht.matrixWorld),O.matrix.invert(),O.matrix.multiply(K.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(K.projectionMatrix),O.projectionMatrixInverse.copy(K.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=ja*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(O){l=O,d!==null&&(d.fixedFoveation=O),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=O)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let N=null;function bt(O,K){if(h=K.getViewerPose(c||a),g=K,h!==null){let ht=h.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let nt=!1;ht.length!==M.cameras.length&&(M.cameras.length=0,nt=!0);for(let vt=0;vt<ht.length;vt++){let Nt=ht[vt],Yt=null;if(f!==null)Yt=f.getViewport(Nt);else{let ce=u.getViewSubImage(d,Nt);Yt=ce.viewport,vt===0&&(t.setRenderTargetTextures(b,ce.colorTexture,d.ignoreDepthValues?void 0:ce.depthStencilTexture),t.setRenderTarget(b))}let kt=w[vt];kt===void 0&&(kt=new Ze,kt.layers.enable(vt),kt.viewport=new De,w[vt]=kt),kt.matrix.fromArray(Nt.transform.matrix),kt.matrix.decompose(kt.position,kt.quaternion,kt.scale),kt.projectionMatrix.fromArray(Nt.projectionMatrix),kt.projectionMatrixInverse.copy(kt.projectionMatrix).invert(),kt.viewport.set(Yt.x,Yt.y,Yt.width,Yt.height),vt===0&&(M.matrix.copy(kt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),nt===!0&&M.cameras.push(kt)}let dt=s.enabledFeatures;if(dt&&dt.includes("depth-sensing")){let vt=u.getDepthInformation(ht[0]);vt&&vt.isValid&&vt.texture&&v.init(t,vt,s.renderState)}}for(let ht=0;ht<E.length;ht++){let nt=_[ht],dt=E[ht];nt!==null&&dt!==void 0&&dt.update(nt,K,c||a)}N&&N(O,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),g=null}let Ot=new Am;Ot.setAnimationLoop(bt),this.setAnimationLoop=function(O){N=O},this.dispose=function(){}}},Gs=new wn,WM=new ne;function XM(i,t){function e(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function n(x,p){p.color.getRGB(x.fogColor.value,Tm(i)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function s(x,p,b,E,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(x,p):p.isMeshToonMaterial?(r(x,p),u(x,p)):p.isMeshPhongMaterial?(r(x,p),h(x,p)):p.isMeshStandardMaterial?(r(x,p),d(x,p),p.isMeshPhysicalMaterial&&f(x,p,_)):p.isMeshMatcapMaterial?(r(x,p),g(x,p)):p.isMeshDepthMaterial?r(x,p):p.isMeshDistanceMaterial?(r(x,p),v(x,p)):p.isMeshNormalMaterial?r(x,p):p.isLineBasicMaterial?(a(x,p),p.isLineDashedMaterial&&o(x,p)):p.isPointsMaterial?l(x,p,b,E):p.isSpriteMaterial?c(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,e(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===qe&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,e(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===qe&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,e(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,e(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);let b=t.get(p),E=b.envMap,_=b.envMapRotation;E&&(x.envMap.value=E,Gs.copy(_),Gs.x*=-1,Gs.y*=-1,Gs.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Gs.y*=-1,Gs.z*=-1),x.envMapRotation.value.setFromMatrix4(WM.makeRotationFromEuler(Gs)),x.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,x.aoMapTransform))}function a(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform))}function o(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function l(x,p,b,E){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*b,x.scale.value=E*.5,p.map&&(x.map.value=p.map,e(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function c(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function h(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function u(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function d(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function f(x,p,b){x.ior.value=p.ior,p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===qe&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=b.texture,x.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,x.specularIntensityMapTransform))}function g(x,p){p.matcap&&(x.matcap.value=p.matcap)}function v(x,p){let b=t.get(p).light;x.referencePosition.value.setFromMatrixPosition(b.matrixWorld),x.nearDistance.value=b.shadow.camera.near,x.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function qM(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,E){let _=E.program;n.uniformBlockBinding(b,_)}function c(b,E){let _=s[b.id];_===void 0&&(g(b),_=h(b),s[b.id]=_,b.addEventListener("dispose",x));let D=E.program;n.updateUBOMapping(b,D);let T=t.render.frame;r[b.id]!==T&&(d(b),r[b.id]=T)}function h(b){let E=u();b.__bindingPointIndex=E;let _=i.createBuffer(),D=b.__size,T=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,D,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,_),_}function u(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){let E=s[b.id],_=b.uniforms,D=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let T=0,C=_.length;T<C;T++){let P=Array.isArray(_[T])?_[T]:[_[T]];for(let w=0,M=P.length;w<M;w++){let L=P[w];if(f(L,T,w,D)===!0){let V=L.__offset,k=Array.isArray(L.value)?L.value:[L.value],Y=0;for(let et=0;et<k.length;et++){let q=k[et],it=v(q);typeof q=="number"||typeof q=="boolean"?(L.__data[0]=q,i.bufferSubData(i.UNIFORM_BUFFER,V+Y,L.__data)):q.isMatrix3?(L.__data[0]=q.elements[0],L.__data[1]=q.elements[1],L.__data[2]=q.elements[2],L.__data[3]=0,L.__data[4]=q.elements[3],L.__data[5]=q.elements[4],L.__data[6]=q.elements[5],L.__data[7]=0,L.__data[8]=q.elements[6],L.__data[9]=q.elements[7],L.__data[10]=q.elements[8],L.__data[11]=0):(q.toArray(L.__data,Y),Y+=it.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,V,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(b,E,_,D){let T=b.value,C=E+"_"+_;if(D[C]===void 0)return typeof T=="number"||typeof T=="boolean"?D[C]=T:D[C]=T.clone(),!0;{let P=D[C];if(typeof T=="number"||typeof T=="boolean"){if(P!==T)return D[C]=T,!0}else if(P.equals(T)===!1)return P.copy(T),!0}return!1}function g(b){let E=b.uniforms,_=0,D=16;for(let C=0,P=E.length;C<P;C++){let w=Array.isArray(E[C])?E[C]:[E[C]];for(let M=0,L=w.length;M<L;M++){let V=w[M],k=Array.isArray(V.value)?V.value:[V.value];for(let Y=0,et=k.length;Y<et;Y++){let q=k[Y],it=v(q),X=_%D,lt=X%it.boundary,R=X+lt;_+=lt,R!==0&&D-R<it.storage&&(_+=D-R),V.__data=new Float32Array(it.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=_,_+=it.storage}}}let T=_%D;return T>0&&(_+=D-T),b.__size=_,b.__cache={},this}function v(b){let E={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(E.boundary=4,E.storage=4):b.isVector2?(E.boundary=8,E.storage=8):b.isVector3||b.isColor?(E.boundary=16,E.storage=12):b.isVector4?(E.boundary=16,E.storage=16):b.isMatrix3?(E.boundary=48,E.storage=48):b.isMatrix4?(E.boundary=64,E.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),E}function x(b){let E=b.target;E.removeEventListener("dispose",x);let _=a.indexOf(E.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function p(){for(let b in s)i.deleteBuffer(s[b]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Bl=class{constructor(t={}){let{canvas:e=Kg(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let g=new Uint32Array(4),v=new Int32Array(4),x=null,p=null,b=[],E=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=We,this.toneMapping=as,this.toneMappingExposure=1;let _=this,D=!1,T=0,C=0,P=null,w=-1,M=null,L=new De,V=new De,k=null,Y=new ut(0),et=0,q=e.width,it=e.height,X=1,lt=null,R=null,N=new De(0,0,q,it),bt=new De(0,0,q,it),Ot=!1,O=new Qa,K=!1,ht=!1,nt=new ne,dt=new ne,vt=new I,Nt=new De,Yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},kt=!1;function ce(){return P===null?X:1}let F=n;function sn(S,z){return e.getContext(S,z)}try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${pd}`),e.addEventListener("webglcontextlost",tt,!1),e.addEventListener("webglcontextrestored",_t,!1),e.addEventListener("webglcontextcreationerror",gt,!1),F===null){let z="webgl2";if(F=sn(z,S),F===null)throw sn(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let $t,Kt,Dt,be,Lt,A,y,H,Q,st,J,It,mt,St,Qt,at,wt,Ut,Ft,Et,jt,Wt,xe,U;function pt(){$t=new ly(F),$t.init(),Wt=new OM(F,$t),Kt=new ny(F,$t,t,Wt),Dt=new FM(F,$t),Kt.reverseDepthBuffer&&d&&Dt.buffers.depth.setReversed(!0),be=new uy(F),Lt=new wM,A=new kM(F,$t,Dt,Lt,Kt,Wt,be),y=new sy(_),H=new oy(_),Q=new vx(F),xe=new ty(F,Q),st=new cy(F,Q,be,xe),J=new fy(F,st,Q,be),Ft=new dy(F,Kt,A),at=new iy(Lt),It=new SM(_,y,H,$t,Kt,xe,at),mt=new XM(_,Lt),St=new TM,Qt=new LM($t),Ut=new Q_(_,y,H,Dt,J,f,l),wt=new NM(_,J,Kt),U=new qM(F,be,Kt,Dt),Et=new ey(F,$t,be),jt=new hy(F,$t,be),be.programs=It.programs,_.capabilities=Kt,_.extensions=$t,_.properties=Lt,_.renderLists=St,_.shadowMap=wt,_.state=Dt,_.info=be}pt();let $=new Yu(_,F);this.xr=$,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let S=$t.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=$t.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(S){S!==void 0&&(X=S,this.setSize(q,it,!1))},this.getSize=function(S){return S.set(q,it)},this.setSize=function(S,z,G=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=S,it=z,e.width=Math.floor(S*X),e.height=Math.floor(z*X),G===!0&&(e.style.width=S+"px",e.style.height=z+"px"),this.setViewport(0,0,S,z)},this.getDrawingBufferSize=function(S){return S.set(q*X,it*X).floor()},this.setDrawingBufferSize=function(S,z,G){q=S,it=z,X=G,e.width=Math.floor(S*G),e.height=Math.floor(z*G),this.setViewport(0,0,S,z)},this.getCurrentViewport=function(S){return S.copy(L)},this.getViewport=function(S){return S.copy(N)},this.setViewport=function(S,z,G,W){S.isVector4?N.set(S.x,S.y,S.z,S.w):N.set(S,z,G,W),Dt.viewport(L.copy(N).multiplyScalar(X).round())},this.getScissor=function(S){return S.copy(bt)},this.setScissor=function(S,z,G,W){S.isVector4?bt.set(S.x,S.y,S.z,S.w):bt.set(S,z,G,W),Dt.scissor(V.copy(bt).multiplyScalar(X).round())},this.getScissorTest=function(){return Ot},this.setScissorTest=function(S){Dt.setScissorTest(Ot=S)},this.setOpaqueSort=function(S){lt=S},this.setTransparentSort=function(S){R=S},this.getClearColor=function(S){return S.copy(Ut.getClearColor())},this.setClearColor=function(){Ut.setClearColor.apply(Ut,arguments)},this.getClearAlpha=function(){return Ut.getClearAlpha()},this.setClearAlpha=function(){Ut.setClearAlpha.apply(Ut,arguments)},this.clear=function(S=!0,z=!0,G=!0){let W=0;if(S){let B=!1;if(P!==null){let ot=P.texture.format;B=ot===Ad||ot===Td||ot===Ed}if(B){let ot=P.texture.type,xt=ot===Bi||ot===Ys||ot===Ka||ot===Gr||ot===bd||ot===Sd,At=Ut.getClearColor(),Rt=Ut.getClearAlpha(),Bt=At.r,Vt=At.g,Ct=At.b;xt?(g[0]=Bt,g[1]=Vt,g[2]=Ct,g[3]=Rt,F.clearBufferuiv(F.COLOR,0,g)):(v[0]=Bt,v[1]=Vt,v[2]=Ct,v[3]=Rt,F.clearBufferiv(F.COLOR,0,v))}else W|=F.COLOR_BUFFER_BIT}z&&(W|=F.DEPTH_BUFFER_BIT),G&&(W|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",tt,!1),e.removeEventListener("webglcontextrestored",_t,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),St.dispose(),Qt.dispose(),Lt.dispose(),y.dispose(),H.dispose(),J.dispose(),xe.dispose(),U.dispose(),It.dispose(),$.dispose(),$.removeEventListener("sessionstart",yf),$.removeEventListener("sessionend",Mf),Ds.stop()};function tt(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function _t(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;let S=be.autoReset,z=wt.enabled,G=wt.autoUpdate,W=wt.needsUpdate,B=wt.type;pt(),be.autoReset=S,wt.enabled=z,wt.autoUpdate=G,wt.needsUpdate=W,wt.type=B}function gt(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Ht(S){let z=S.target;z.removeEventListener("dispose",Ht),Le(z)}function Le(S){je(S),Lt.remove(S)}function je(S){let z=Lt.get(S).programs;z!==void 0&&(z.forEach(function(G){It.releaseProgram(G)}),S.isShaderMaterial&&It.releaseShaderCache(S))}this.renderBufferDirect=function(S,z,G,W,B,ot){z===null&&(z=Yt);let xt=B.isMesh&&B.matrixWorld.determinant()<0,At=E0(S,z,G,W,B);Dt.setMaterial(W,xt);let Rt=G.index,Bt=1;if(W.wireframe===!0){if(Rt=st.getWireframeAttribute(G),Rt===void 0)return;Bt=2}let Vt=G.drawRange,Ct=G.attributes.position,ee=Vt.start*Bt,ve=(Vt.start+Vt.count)*Bt;ot!==null&&(ee=Math.max(ee,ot.start*Bt),ve=Math.min(ve,(ot.start+ot.count)*Bt)),Rt!==null?(ee=Math.max(ee,0),ve=Math.min(ve,Rt.count)):Ct!=null&&(ee=Math.max(ee,0),ve=Math.min(ve,Ct.count));let Se=ve-ee;if(Se<0||Se===1/0)return;xe.setup(B,W,At,G,Rt);let hn,se=Et;if(Rt!==null&&(hn=Q.get(Rt),se=jt,se.setIndex(hn)),B.isMesh)W.wireframe===!0?(Dt.setLineWidth(W.wireframeLinewidth*ce()),se.setMode(F.LINES)):se.setMode(F.TRIANGLES);else if(B.isLine){let Pt=W.linewidth;Pt===void 0&&(Pt=1),Dt.setLineWidth(Pt*ce()),B.isLineSegments?se.setMode(F.LINES):B.isLineLoop?se.setMode(F.LINE_LOOP):se.setMode(F.LINE_STRIP)}else B.isPoints?se.setMode(F.POINTS):B.isSprite&&se.setMode(F.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)se.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if($t.get("WEBGL_multi_draw"))se.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Pt=B._multiDrawStarts,bi=B._multiDrawCounts,re=B._multiDrawCount,Vn=Rt?Q.get(Rt).bytesPerElement:1,or=Lt.get(W).currentProgram.getUniforms();for(let _n=0;_n<re;_n++)or.setValue(F,"_gl_DrawID",_n),se.render(Pt[_n]/Vn,bi[_n])}else if(B.isInstancedMesh)se.renderInstances(ee,Se,B.count);else if(G.isInstancedBufferGeometry){let Pt=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,bi=Math.min(G.instanceCount,Pt);se.renderInstances(ee,Se,bi)}else se.render(ee,Se)};function he(S,z,G){S.transparent===!0&&S.side===bn&&S.forceSinglePass===!1?(S.side=qe,S.needsUpdate=!0,Co(S,z,G),S.side=os,S.needsUpdate=!0,Co(S,z,G),S.side=bn):Co(S,z,G)}this.compile=function(S,z,G=null){G===null&&(G=S),p=Qt.get(G),p.init(z),E.push(p),G.traverseVisible(function(B){B.isLight&&B.layers.test(z.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),S!==G&&S.traverseVisible(function(B){B.isLight&&B.layers.test(z.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();let W=new Set;return S.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let ot=B.material;if(ot)if(Array.isArray(ot))for(let xt=0;xt<ot.length;xt++){let At=ot[xt];he(At,G,B),W.add(At)}else he(ot,G,B),W.add(ot)}),E.pop(),p=null,W},this.compileAsync=function(S,z,G=null){let W=this.compile(S,z,G);return new Promise(B=>{function ot(){if(W.forEach(function(xt){Lt.get(xt).currentProgram.isReady()&&W.delete(xt)}),W.size===0){B(S);return}setTimeout(ot,10)}$t.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let Hn=null;function Mi(S){Hn&&Hn(S)}function yf(){Ds.stop()}function Mf(){Ds.start()}let Ds=new Am;Ds.setAnimationLoop(Mi),typeof self<"u"&&Ds.setContext(self),this.setAnimationLoop=function(S){Hn=S,$.setAnimationLoop(S),S===null?Ds.stop():Ds.start()},$.addEventListener("sessionstart",yf),$.addEventListener("sessionend",Mf),this.render=function(S,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(z),z=$.getCamera()),S.isScene===!0&&S.onBeforeRender(_,S,z,P),p=Qt.get(S,E.length),p.init(z),E.push(p),dt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),O.setFromProjectionMatrix(dt),ht=this.localClippingEnabled,K=at.init(this.clippingPlanes,ht),x=St.get(S,b.length),x.init(),b.push(x),$.enabled===!0&&$.isPresenting===!0){let ot=_.xr.getDepthSensingMesh();ot!==null&&kc(ot,z,-1/0,_.sortObjects)}kc(S,z,0,_.sortObjects),x.finish(),_.sortObjects===!0&&x.sort(lt,R),kt=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,kt&&Ut.addToRenderList(x,S),this.info.render.frame++,K===!0&&at.beginShadows();let G=p.state.shadowsArray;wt.render(G,S,z),K===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=x.opaque,B=x.transmissive;if(p.setupLights(),z.isArrayCamera){let ot=z.cameras;if(B.length>0)for(let xt=0,At=ot.length;xt<At;xt++){let Rt=ot[xt];Sf(W,B,S,Rt)}kt&&Ut.render(S);for(let xt=0,At=ot.length;xt<At;xt++){let Rt=ot[xt];bf(x,S,Rt,Rt.viewport)}}else B.length>0&&Sf(W,B,S,z),kt&&Ut.render(S),bf(x,S,z);P!==null&&(A.updateMultisampleRenderTarget(P),A.updateRenderTargetMipmap(P)),S.isScene===!0&&S.onAfterRender(_,S,z),xe.resetDefaultState(),w=-1,M=null,E.pop(),E.length>0?(p=E[E.length-1],K===!0&&at.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?x=b[b.length-1]:x=null};function kc(S,z,G,W){if(S.visible===!1)return;if(S.layers.test(z.layers)){if(S.isGroup)G=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(z);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||O.intersectsSprite(S)){W&&Nt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(dt);let xt=J.update(S),At=S.material;At.visible&&x.push(S,xt,At,G,Nt.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||O.intersectsObject(S))){let xt=J.update(S),At=S.material;if(W&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Nt.copy(S.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),Nt.copy(xt.boundingSphere.center)),Nt.applyMatrix4(S.matrixWorld).applyMatrix4(dt)),Array.isArray(At)){let Rt=xt.groups;for(let Bt=0,Vt=Rt.length;Bt<Vt;Bt++){let Ct=Rt[Bt],ee=At[Ct.materialIndex];ee&&ee.visible&&x.push(S,xt,ee,G,Nt.z,Ct)}}else At.visible&&x.push(S,xt,At,G,Nt.z,null)}}let ot=S.children;for(let xt=0,At=ot.length;xt<At;xt++)kc(ot[xt],z,G,W)}function bf(S,z,G,W){let B=S.opaque,ot=S.transmissive,xt=S.transparent;p.setupLightsView(G),K===!0&&at.setGlobalState(_.clippingPlanes,G),W&&Dt.viewport(L.copy(W)),B.length>0&&Ro(B,z,G),ot.length>0&&Ro(ot,z,G),xt.length>0&&Ro(xt,z,G),Dt.buffers.depth.setTest(!0),Dt.buffers.depth.setMask(!0),Dt.buffers.color.setMask(!0),Dt.setPolygonOffset(!1)}function Sf(S,z,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new on(1,1,{generateMipmaps:!0,type:$t.has("EXT_color_buffer_half_float")||$t.has("EXT_color_buffer_float")?ei:Bi,minFilter:Ui,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Zt.workingColorSpace}));let ot=p.state.transmissionRenderTarget[W.id],xt=W.viewport||L;ot.setSize(xt.z,xt.w);let At=_.getRenderTarget();_.setRenderTarget(ot),_.getClearColor(Y),et=_.getClearAlpha(),et<1&&_.setClearColor(16777215,.5),_.clear(),kt&&Ut.render(G);let Rt=_.toneMapping;_.toneMapping=as;let Bt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),K===!0&&at.setGlobalState(_.clippingPlanes,W),Ro(S,G,W),A.updateMultisampleRenderTarget(ot),A.updateRenderTargetMipmap(ot),$t.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let Ct=0,ee=z.length;Ct<ee;Ct++){let ve=z[Ct],Se=ve.object,hn=ve.geometry,se=ve.material,Pt=ve.group;if(se.side===bn&&Se.layers.test(W.layers)){let bi=se.side;se.side=qe,se.needsUpdate=!0,wf(Se,G,W,hn,se,Pt),se.side=bi,se.needsUpdate=!0,Vt=!0}}Vt===!0&&(A.updateMultisampleRenderTarget(ot),A.updateRenderTargetMipmap(ot))}_.setRenderTarget(At),_.setClearColor(Y,et),Bt!==void 0&&(W.viewport=Bt),_.toneMapping=Rt}function Ro(S,z,G){let W=z.isScene===!0?z.overrideMaterial:null;for(let B=0,ot=S.length;B<ot;B++){let xt=S[B],At=xt.object,Rt=xt.geometry,Bt=W===null?xt.material:W,Vt=xt.group;At.layers.test(G.layers)&&wf(At,z,G,Rt,Bt,Vt)}}function wf(S,z,G,W,B,ot){S.onBeforeRender(_,z,G,W,B,ot),S.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),B.onBeforeRender(_,z,G,W,S,ot),B.transparent===!0&&B.side===bn&&B.forceSinglePass===!1?(B.side=qe,B.needsUpdate=!0,_.renderBufferDirect(G,z,W,B,S,ot),B.side=os,B.needsUpdate=!0,_.renderBufferDirect(G,z,W,B,S,ot),B.side=bn):_.renderBufferDirect(G,z,W,B,S,ot),S.onAfterRender(_,z,G,W,B,ot)}function Co(S,z,G){z.isScene!==!0&&(z=Yt);let W=Lt.get(S),B=p.state.lights,ot=p.state.shadowsArray,xt=B.state.version,At=It.getParameters(S,B.state,ot,z,G),Rt=It.getProgramCacheKey(At),Bt=W.programs;W.environment=S.isMeshStandardMaterial?z.environment:null,W.fog=z.fog,W.envMap=(S.isMeshStandardMaterial?H:y).get(S.envMap||W.environment),W.envMapRotation=W.environment!==null&&S.envMap===null?z.environmentRotation:S.envMapRotation,Bt===void 0&&(S.addEventListener("dispose",Ht),Bt=new Map,W.programs=Bt);let Vt=Bt.get(Rt);if(Vt!==void 0){if(W.currentProgram===Vt&&W.lightsStateVersion===xt)return Tf(S,At),Vt}else At.uniforms=It.getUniforms(S),S.onBeforeCompile(At,_),Vt=It.acquireProgram(At,Rt),Bt.set(Rt,Vt),W.uniforms=At.uniforms;let Ct=W.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ct.clippingPlanes=at.uniform),Tf(S,At),W.needsLights=A0(S),W.lightsStateVersion=xt,W.needsLights&&(Ct.ambientLightColor.value=B.state.ambient,Ct.lightProbe.value=B.state.probe,Ct.directionalLights.value=B.state.directional,Ct.directionalLightShadows.value=B.state.directionalShadow,Ct.spotLights.value=B.state.spot,Ct.spotLightShadows.value=B.state.spotShadow,Ct.rectAreaLights.value=B.state.rectArea,Ct.ltc_1.value=B.state.rectAreaLTC1,Ct.ltc_2.value=B.state.rectAreaLTC2,Ct.pointLights.value=B.state.point,Ct.pointLightShadows.value=B.state.pointShadow,Ct.hemisphereLights.value=B.state.hemi,Ct.directionalShadowMap.value=B.state.directionalShadowMap,Ct.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Ct.spotShadowMap.value=B.state.spotShadowMap,Ct.spotLightMatrix.value=B.state.spotLightMatrix,Ct.spotLightMap.value=B.state.spotLightMap,Ct.pointShadowMap.value=B.state.pointShadowMap,Ct.pointShadowMatrix.value=B.state.pointShadowMatrix),W.currentProgram=Vt,W.uniformsList=null,Vt}function Ef(S){if(S.uniformsList===null){let z=S.currentProgram.getUniforms();S.uniformsList=kr.seqWithValue(z.seq,S.uniforms)}return S.uniformsList}function Tf(S,z){let G=Lt.get(S);G.outputColorSpace=z.outputColorSpace,G.batching=z.batching,G.batchingColor=z.batchingColor,G.instancing=z.instancing,G.instancingColor=z.instancingColor,G.instancingMorph=z.instancingMorph,G.skinning=z.skinning,G.morphTargets=z.morphTargets,G.morphNormals=z.morphNormals,G.morphColors=z.morphColors,G.morphTargetsCount=z.morphTargetsCount,G.numClippingPlanes=z.numClippingPlanes,G.numIntersection=z.numClipIntersection,G.vertexAlphas=z.vertexAlphas,G.vertexTangents=z.vertexTangents,G.toneMapping=z.toneMapping}function E0(S,z,G,W,B){z.isScene!==!0&&(z=Yt),A.resetTextureUnits();let ot=z.fog,xt=W.isMeshStandardMaterial?z.environment:null,At=P===null?_.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:jr,Rt=(W.isMeshStandardMaterial?H:y).get(W.envMap||xt),Bt=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Vt=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ct=!!G.morphAttributes.position,ee=!!G.morphAttributes.normal,ve=!!G.morphAttributes.color,Se=as;W.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Se=_.toneMapping);let hn=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,se=hn!==void 0?hn.length:0,Pt=Lt.get(W),bi=p.state.lights;if(K===!0&&(ht===!0||S!==M)){let In=S===M&&W.id===w;at.setState(W,S,In)}let re=!1;W.version===Pt.__version?(Pt.needsLights&&Pt.lightsStateVersion!==bi.state.version||Pt.outputColorSpace!==At||B.isBatchedMesh&&Pt.batching===!1||!B.isBatchedMesh&&Pt.batching===!0||B.isBatchedMesh&&Pt.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Pt.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Pt.instancing===!1||!B.isInstancedMesh&&Pt.instancing===!0||B.isSkinnedMesh&&Pt.skinning===!1||!B.isSkinnedMesh&&Pt.skinning===!0||B.isInstancedMesh&&Pt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Pt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Pt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Pt.instancingMorph===!1&&B.morphTexture!==null||Pt.envMap!==Rt||W.fog===!0&&Pt.fog!==ot||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==at.numPlanes||Pt.numIntersection!==at.numIntersection)||Pt.vertexAlphas!==Bt||Pt.vertexTangents!==Vt||Pt.morphTargets!==Ct||Pt.morphNormals!==ee||Pt.morphColors!==ve||Pt.toneMapping!==Se||Pt.morphTargetsCount!==se)&&(re=!0):(re=!0,Pt.__version=W.version);let Vn=Pt.currentProgram;re===!0&&(Vn=Co(W,z,B));let or=!1,_n=!1,va=!1,we=Vn.getUniforms(),ii=Pt.uniforms;if(Dt.useProgram(Vn.program)&&(or=!0,_n=!0,va=!0),W.id!==w&&(w=W.id,_n=!0),or||M!==S){Dt.buffers.depth.getReversed()?(nt.copy(S.projectionMatrix),Qg(nt),tx(nt),we.setValue(F,"projectionMatrix",nt)):we.setValue(F,"projectionMatrix",S.projectionMatrix),we.setValue(F,"viewMatrix",S.matrixWorldInverse);let $i=we.map.cameraPosition;$i!==void 0&&$i.setValue(F,vt.setFromMatrixPosition(S.matrixWorld)),Kt.logarithmicDepthBuffer&&we.setValue(F,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&we.setValue(F,"isOrthographic",S.isOrthographicCamera===!0),M!==S&&(M=S,_n=!0,va=!0)}if(B.isSkinnedMesh){we.setOptional(F,B,"bindMatrix"),we.setOptional(F,B,"bindMatrixInverse");let In=B.skeleton;In&&(In.boneTexture===null&&In.computeBoneTexture(),we.setValue(F,"boneTexture",In.boneTexture,A))}B.isBatchedMesh&&(we.setOptional(F,B,"batchingTexture"),we.setValue(F,"batchingTexture",B._matricesTexture,A),we.setOptional(F,B,"batchingIdTexture"),we.setValue(F,"batchingIdTexture",B._indirectTexture,A),we.setOptional(F,B,"batchingColorTexture"),B._colorsTexture!==null&&we.setValue(F,"batchingColorTexture",B._colorsTexture,A));let _a=G.morphAttributes;if((_a.position!==void 0||_a.normal!==void 0||_a.color!==void 0)&&Ft.update(B,G,Vn),(_n||Pt.receiveShadow!==B.receiveShadow)&&(Pt.receiveShadow=B.receiveShadow,we.setValue(F,"receiveShadow",B.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(ii.envMap.value=Rt,ii.flipEnvMap.value=Rt.isCubeTexture&&Rt.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&z.environment!==null&&(ii.envMapIntensity.value=z.environmentIntensity),_n&&(we.setValue(F,"toneMappingExposure",_.toneMappingExposure),Pt.needsLights&&T0(ii,va),ot&&W.fog===!0&&mt.refreshFogUniforms(ii,ot),mt.refreshMaterialUniforms(ii,W,X,it,p.state.transmissionRenderTarget[S.id]),kr.upload(F,Ef(Pt),ii,A)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(kr.upload(F,Ef(Pt),ii,A),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&we.setValue(F,"center",B.center),we.setValue(F,"modelViewMatrix",B.modelViewMatrix),we.setValue(F,"normalMatrix",B.normalMatrix),we.setValue(F,"modelMatrix",B.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let In=W.uniformsGroups;for(let $i=0,Zi=In.length;$i<Zi;$i++){let Af=In[$i];U.update(Af,Vn),U.bind(Af,Vn)}}return Vn}function T0(S,z){S.ambientLightColor.needsUpdate=z,S.lightProbe.needsUpdate=z,S.directionalLights.needsUpdate=z,S.directionalLightShadows.needsUpdate=z,S.pointLights.needsUpdate=z,S.pointLightShadows.needsUpdate=z,S.spotLights.needsUpdate=z,S.spotLightShadows.needsUpdate=z,S.rectAreaLights.needsUpdate=z,S.hemisphereLights.needsUpdate=z}function A0(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(S,z,G){Lt.get(S.texture).__webglTexture=z,Lt.get(S.depthTexture).__webglTexture=G;let W=Lt.get(S);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=G===void 0,W.__autoAllocateDepthBuffer||$t.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,z){let G=Lt.get(S);G.__webglFramebuffer=z,G.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(S,z=0,G=0){P=S,T=z,C=G;let W=!0,B=null,ot=!1,xt=!1;if(S){let Rt=Lt.get(S);if(Rt.__useDefaultFramebuffer!==void 0)Dt.bindFramebuffer(F.FRAMEBUFFER,null),W=!1;else if(Rt.__webglFramebuffer===void 0)A.setupRenderTarget(S);else if(Rt.__hasExternalTextures)A.rebindTextures(S,Lt.get(S.texture).__webglTexture,Lt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Ct=S.depthTexture;if(Rt.__boundDepthTexture!==Ct){if(Ct!==null&&Lt.has(Ct)&&(S.width!==Ct.image.width||S.height!==Ct.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(S)}}let Bt=S.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(xt=!0);let Vt=Lt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Vt[z])?B=Vt[z][G]:B=Vt[z],ot=!0):S.samples>0&&A.useMultisampledRTT(S)===!1?B=Lt.get(S).__webglMultisampledFramebuffer:Array.isArray(Vt)?B=Vt[G]:B=Vt,L.copy(S.viewport),V.copy(S.scissor),k=S.scissorTest}else L.copy(N).multiplyScalar(X).floor(),V.copy(bt).multiplyScalar(X).floor(),k=Ot;if(Dt.bindFramebuffer(F.FRAMEBUFFER,B)&&W&&Dt.drawBuffers(S,B),Dt.viewport(L),Dt.scissor(V),Dt.setScissorTest(k),ot){let Rt=Lt.get(S.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+z,Rt.__webglTexture,G)}else if(xt){let Rt=Lt.get(S.texture),Bt=z||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,Rt.__webglTexture,G||0,Bt)}w=-1},this.readRenderTargetPixels=function(S,z,G,W,B,ot,xt){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=Lt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&xt!==void 0&&(At=At[xt]),At){Dt.bindFramebuffer(F.FRAMEBUFFER,At);try{let Rt=S.texture,Bt=Rt.format,Vt=Rt.type;if(!Kt.textureFormatReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Kt.textureTypeReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=S.width-W&&G>=0&&G<=S.height-B&&F.readPixels(z,G,W,B,Wt.convert(Bt),Wt.convert(Vt),ot)}finally{let Rt=P!==null?Lt.get(P).__webglFramebuffer:null;Dt.bindFramebuffer(F.FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(S,z,G,W,B,ot,xt){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=Lt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&xt!==void 0&&(At=At[xt]),At){let Rt=S.texture,Bt=Rt.format,Vt=Rt.type;if(!Kt.textureFormatReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Kt.textureTypeReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(z>=0&&z<=S.width-W&&G>=0&&G<=S.height-B){Dt.bindFramebuffer(F.FRAMEBUFFER,At);let Ct=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Ct),F.bufferData(F.PIXEL_PACK_BUFFER,ot.byteLength,F.STREAM_READ),F.readPixels(z,G,W,B,Wt.convert(Bt),Wt.convert(Vt),0);let ee=P!==null?Lt.get(P).__webglFramebuffer:null;Dt.bindFramebuffer(F.FRAMEBUFFER,ee);let ve=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await jg(F,ve,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Ct),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ot),F.deleteBuffer(Ct),F.deleteSync(ve),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,z=null,G=0){S.isTexture!==!0&&(Ga("WebGLRenderer: copyFramebufferToTexture function signature has changed."),z=arguments[0]||null,S=arguments[1]);let W=Math.pow(2,-G),B=Math.floor(S.image.width*W),ot=Math.floor(S.image.height*W),xt=z!==null?z.x:0,At=z!==null?z.y:0;A.setTexture2D(S,0),F.copyTexSubImage2D(F.TEXTURE_2D,G,0,0,xt,At,B,ot),Dt.unbindTexture()},this.copyTextureToTexture=function(S,z,G=null,W=null,B=0){S.isTexture!==!0&&(Ga("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,S=arguments[1],z=arguments[2],B=arguments[3]||0,G=null);let ot,xt,At,Rt,Bt,Vt,Ct,ee,ve,Se=S.isCompressedTexture?S.mipmaps[B]:S.image;G!==null?(ot=G.max.x-G.min.x,xt=G.max.y-G.min.y,At=G.isBox3?G.max.z-G.min.z:1,Rt=G.min.x,Bt=G.min.y,Vt=G.isBox3?G.min.z:0):(ot=Se.width,xt=Se.height,At=Se.depth||1,Rt=0,Bt=0,Vt=0),W!==null?(Ct=W.x,ee=W.y,ve=W.z):(Ct=0,ee=0,ve=0);let hn=Wt.convert(z.format),se=Wt.convert(z.type),Pt;z.isData3DTexture?(A.setTexture3D(z,0),Pt=F.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(A.setTexture2DArray(z,0),Pt=F.TEXTURE_2D_ARRAY):(A.setTexture2D(z,0),Pt=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,z.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,z.unpackAlignment);let bi=F.getParameter(F.UNPACK_ROW_LENGTH),re=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Vn=F.getParameter(F.UNPACK_SKIP_PIXELS),or=F.getParameter(F.UNPACK_SKIP_ROWS),_n=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,Se.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Se.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Rt),F.pixelStorei(F.UNPACK_SKIP_ROWS,Bt),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Vt);let va=S.isDataArrayTexture||S.isData3DTexture,we=z.isDataArrayTexture||z.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){let ii=Lt.get(S),_a=Lt.get(z),In=Lt.get(ii.__renderTarget),$i=Lt.get(_a.__renderTarget);Dt.bindFramebuffer(F.READ_FRAMEBUFFER,In.__webglFramebuffer),Dt.bindFramebuffer(F.DRAW_FRAMEBUFFER,$i.__webglFramebuffer);for(let Zi=0;Zi<At;Zi++)va&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Lt.get(S).__webglTexture,B,Vt+Zi),S.isDepthTexture?(we&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Lt.get(z).__webglTexture,B,ve+Zi),F.blitFramebuffer(Rt,Bt,ot,xt,Ct,ee,ot,xt,F.DEPTH_BUFFER_BIT,F.NEAREST)):we?F.copyTexSubImage3D(Pt,B,Ct,ee,ve+Zi,Rt,Bt,ot,xt):F.copyTexSubImage2D(Pt,B,Ct,ee,ve+Zi,Rt,Bt,ot,xt);Dt.bindFramebuffer(F.READ_FRAMEBUFFER,null),Dt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else we?S.isDataTexture||S.isData3DTexture?F.texSubImage3D(Pt,B,Ct,ee,ve,ot,xt,At,hn,se,Se.data):z.isCompressedArrayTexture?F.compressedTexSubImage3D(Pt,B,Ct,ee,ve,ot,xt,At,hn,Se.data):F.texSubImage3D(Pt,B,Ct,ee,ve,ot,xt,At,hn,se,Se):S.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,B,Ct,ee,ot,xt,hn,se,Se.data):S.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,B,Ct,ee,Se.width,Se.height,hn,Se.data):F.texSubImage2D(F.TEXTURE_2D,B,Ct,ee,ot,xt,hn,se,Se);F.pixelStorei(F.UNPACK_ROW_LENGTH,bi),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,re),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Vn),F.pixelStorei(F.UNPACK_SKIP_ROWS,or),F.pixelStorei(F.UNPACK_SKIP_IMAGES,_n),B===0&&z.generateMipmaps&&F.generateMipmap(Pt),Dt.unbindTexture()},this.copyTextureToTexture3D=function(S,z,G=null,W=null,B=0){return S.isTexture!==!0&&(Ga("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,W=arguments[1]||null,S=arguments[2],z=arguments[3],B=arguments[4]||0),Ga('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,z,G,W,B)},this.initRenderTarget=function(S){Lt.get(S).__webglFramebuffer===void 0&&A.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?A.setTextureCube(S,0):S.isData3DTexture?A.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?A.setTexture2DArray(S,0):A.setTexture2D(S,0),Dt.unbindTexture()},this.resetState=function(){T=0,C=0,P=null,Dt.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Zt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Zt._getUnpackColorSpace()}},kl=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new ut(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Ol=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ut(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Yr=class extends Je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wn,this.environmentIntensity=1,this.environmentRotation=new wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Hl=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Pu,this.updateRanges=[],this.version=0,this.uuid=zi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},rn=new I,to=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix4(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyNormalMatrix(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.transformDirection(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=jn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ue(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=jn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=jn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=jn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=jn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),s=ue(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),s=ue(s,this.array),r=ue(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Re(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},eo=class extends Oi{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new ut(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ir,Ba=new I,Pr=new I,Lr=new I,Dr=new rt,ka=new rt,Lm=new ne,dl=new I,Oa=new I,fl=new I,Kp=new rt,Hh=new rt,jp=new rt,Vl=class extends Je{constructor(t=new eo){if(super(),this.isSprite=!0,this.type="Sprite",Ir===void 0){Ir=new Ce;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Hl(e,5);Ir.setIndex([0,1,2,0,2,3]),Ir.setAttribute("position",new to(n,3,0,!1)),Ir.setAttribute("uv",new to(n,2,3,!1))}this.geometry=Ir,this.material=t,this.center=new rt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Pr.setFromMatrixScale(this.matrixWorld),Lm.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Lr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Pr.multiplyScalar(-Lr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;pl(dl.set(-.5,-.5,0),Lr,a,Pr,s,r),pl(Oa.set(.5,-.5,0),Lr,a,Pr,s,r),pl(fl.set(.5,.5,0),Lr,a,Pr,s,r),Kp.set(0,0),Hh.set(1,0),jp.set(1,1);let o=t.ray.intersectTriangle(dl,Oa,fl,!1,Ba);if(o===null&&(pl(Oa.set(-.5,.5,0),Lr,a,Pr,s,r),Hh.set(0,1),o=t.ray.intersectTriangle(dl,fl,Oa,!1,Ba),o===null))return;let l=t.ray.origin.distanceTo(Ba);l<t.near||l>t.far||e.push({distance:l,point:Ba.clone(),uv:rs.getInterpolation(Ba,dl,Oa,fl,Kp,Hh,jp,new rt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function pl(i,t,e,n,s,r){Dr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(ka.x=r*Dr.x-s*Dr.y,ka.y=s*Dr.x+r*Dr.y):ka.copy(Dr),i.copy(t),i.x+=ka.x,i.y+=ka.y,i.applyMatrix4(Lm)}var $u=class extends xn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Sn,h=Sn,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $s=class extends Re{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ur=new ne,Qp=new ne,ml=[],tm=new ki,YM=new ne,Ha=new Tt,Va=new cs,hs=class extends Tt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new $s(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,YM)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ki),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ur),tm.copy(t.boundingBox).applyMatrix4(Ur),this.boundingBox.union(tm)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new cs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ur),Va.copy(t.boundingSphere).applyMatrix4(Ur),this.boundingSphere.union(Va)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ha.geometry=this.geometry,Ha.material=this.material,Ha.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Va.copy(this.boundingSphere),Va.applyMatrix4(n),t.ray.intersectsSphere(Va)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ur),Qp.multiplyMatrices(n,Ur),Ha.matrixWorld=Qp,Ha.raycast(t,ml);for(let a=0,o=ml.length;a<o;a++){let l=ml[a];l.instanceId=r,l.object=this,e.push(l)}ml.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new $s(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new $u(new Float32Array(s*this.count),s,this.count,wd,ci));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var no=class extends Oi{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new ut(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},em=new ne,Zu=new Il,gl=new cs,xl=new I,Gl=class extends Je{constructor(t=new Ce,e=new no){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),gl.copy(n.boundingSphere),gl.applyMatrix4(s),gl.radius+=r,t.ray.intersectsSphere(gl)===!1)return;em.copy(s).invert(),Zu.copy(t.ray).applyMatrix4(em);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=d,v=f;g<v;g++){let x=c.getX(g);xl.fromBufferAttribute(u,x),nm(xl,x,l,s,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,v=f;g<v;g++)xl.fromBufferAttribute(u,g),nm(xl,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function nm(i,t,e,n,s,r,a){let o=Zu.distanceSqToPoint(i);if(o<e){let l=new I;Zu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var us=class extends xn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new rt:new I);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new I,s=[],r=[],a=[],o=new I,l=new ne;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new I)}r[0]=new I,a[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Xe(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Xe(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},io=class extends zn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new rt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ju=class extends io{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Id(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var vl=new I,Vh=new Id,Gh=new Id,Wh=new Id,$r=class extends zn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new I){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(vl.subVectors(s[0],s[1]).add(s[0]),c=vl);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(vl.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=vl),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),x<1e-4&&(x=v),Vh.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,v,x),Gh.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,v,x),Wh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,v,x)}else this.curveType==="catmullrom"&&(Vh.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Gh.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Wh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Vh.calc(l),Gh.calc(l),Wh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function im(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function $M(i,t){let e=1-i;return e*e*t}function ZM(i,t){return 2*(1-i)*i*t}function JM(i,t){return i*i*t}function $a(i,t,e,n){return $M(i,t)+ZM(i,e)+JM(i,n)}function KM(i,t){let e=1-i;return e*e*e*t}function jM(i,t){let e=1-i;return 3*e*e*i*t}function QM(i,t){return 3*(1-i)*i*i*t}function t1(i,t){return i*i*i*t}function Za(i,t,e,n,s){return KM(i,t)+jM(i,e)+QM(i,n)+t1(i,s)}var Wl=class extends zn{constructor(t=new rt,e=new rt,n=new rt,s=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new rt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Za(t,s.x,r.x,a.x,o.x),Za(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ku=class extends zn{constructor(t=new I,e=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Za(t,s.x,r.x,a.x,o.x),Za(t,s.y,r.y,a.y,o.y),Za(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Xl=class extends zn{constructor(t=new rt,e=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new rt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ju=class extends zn{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ql=class extends zn{constructor(t=new rt,e=new rt,n=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new rt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set($a(t,s.x,r.x,a.x),$a(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qu=class extends zn{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set($a(t,s.x,r.x,a.x),$a(t,s.y,r.y,a.y),$a(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yl=class extends zn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new rt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(im(o,l.x,c.x,h.x,u.x),im(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new rt().fromArray(s))}return this}},sm=Object.freeze({__proto__:null,ArcCurve:Ju,CatmullRomCurve3:$r,CubicBezierCurve:Wl,CubicBezierCurve3:Ku,EllipseCurve:io,LineCurve:Xl,LineCurve3:ju,QuadraticBezierCurve:ql,QuadraticBezierCurve3:Qu,SplineCurve:Yl}),td=class extends zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new sm[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new sm[s.type]().fromJSON(s))}return this}},ed=class extends td{constructor(t){super(),this.type="Path",this.currentPoint=new rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Xl(this.currentPoint.clone(),new rt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ql(this.currentPoint.clone(),new rt(t,e),new rt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Wl(this.currentPoint.clone(),new rt(t,e),new rt(n,s),new rt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Yl(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new io(t,e,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Zs=class i extends Ce{constructor(t=[new rt(0,-.5),new rt(.5,0),new rt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Xe(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new I,d=new rt,f=new I,g=new I,v=new I,x=0,p=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:x=t[b+1].x-t[b].x,p=t[b+1].y-t[b].y,f.x=p*1,f.y=-x,f.z=p*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:x=t[b+1].x-t[b].x,p=t[b+1].y-t[b].y,f.x=p*1,f.y=-x,f.z=p*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(g)}for(let b=0;b<=e;b++){let E=n+b*h*s,_=Math.sin(E),D=Math.cos(E);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*_,u.y=t[T].y,u.z=t[T].x*D,a.push(u.x,u.y,u.z),d.x=b/e,d.y=T/(t.length-1),o.push(d.x,d.y);let C=l[3*T+0]*_,P=l[3*T+1],w=l[3*T+0]*D;c.push(C,P,w)}}for(let b=0;b<e;b++)for(let E=0;E<t.length-1;E++){let _=E+b*t.length,D=_,T=_+t.length,C=_+t.length+1,P=_+1;r.push(D,T,P),r.push(C,P,T)}this.setIndex(r),this.setAttribute("position",new qt(a,3)),this.setAttribute("uv",new qt(o,2)),this.setAttribute("normal",new qt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},Hi=class i extends Zs{constructor(t=1,e=1,n=4,s=8){let r=new ed;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new i(t.radius,t.length,t.capSegments,t.radialSegments)}},so=class i extends Ce{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new I,h=new rt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new qt(a,3)),this.setAttribute("normal",new qt(o,3)),this.setAttribute("uv",new qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ui=class i extends Ce{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,v=[],x=n/2,p=0;b(),a===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new qt(u,3)),this.setAttribute("normal",new qt(d,3)),this.setAttribute("uv",new qt(f,2));function b(){let _=new I,D=new I,T=0,C=(e-t)/n;for(let P=0;P<=r;P++){let w=[],M=P/r,L=M*(e-t)+t;for(let V=0;V<=s;V++){let k=V/s,Y=k*l+o,et=Math.sin(Y),q=Math.cos(Y);D.x=L*et,D.y=-M*n+x,D.z=L*q,u.push(D.x,D.y,D.z),_.set(et,C,q).normalize(),d.push(_.x,_.y,_.z),f.push(k,1-M),w.push(g++)}v.push(w)}for(let P=0;P<s;P++)for(let w=0;w<r;w++){let M=v[w][P],L=v[w+1][P],V=v[w+1][P+1],k=v[w][P+1];(t>0||w!==0)&&(h.push(M,L,k),T+=3),(e>0||w!==r-1)&&(h.push(L,V,k),T+=3)}c.addGroup(p,T,0),p+=T}function E(_){let D=g,T=new rt,C=new I,P=0,w=_===!0?t:e,M=_===!0?1:-1;for(let V=1;V<=s;V++)u.push(0,x*M,0),d.push(0,M,0),f.push(.5,.5),g++;let L=g;for(let V=0;V<=s;V++){let Y=V/s*l+o,et=Math.cos(Y),q=Math.sin(Y);C.x=w*q,C.y=x*M,C.z=w*et,u.push(C.x,C.y,C.z),d.push(0,M,0),T.x=et*.5+.5,T.y=q*.5*M+.5,f.push(T.x,T.y),g++}for(let V=0;V<s;V++){let k=D+V,Y=L+V;_===!0?h.push(Y,Y+1,k):h.push(Y+1,Y,k),P+=3}c.addGroup(p,P,_===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},di=class i extends ui{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},$l=class i extends Ce{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new qt(r,3)),this.setAttribute("normal",new qt(r.slice(),3)),this.setAttribute("uv",new qt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let E=new I,_=new I,D=new I;for(let T=0;T<e.length;T+=3)f(e[T+0],E),f(e[T+1],_),f(e[T+2],D),l(E,_,D,b)}function l(b,E,_,D){let T=D+1,C=[];for(let P=0;P<=T;P++){C[P]=[];let w=b.clone().lerp(_,P/T),M=E.clone().lerp(_,P/T),L=T-P;for(let V=0;V<=L;V++)V===0&&P===T?C[P][V]=w:C[P][V]=w.clone().lerp(M,V/L)}for(let P=0;P<T;P++)for(let w=0;w<2*(T-P)-1;w++){let M=Math.floor(w/2);w%2===0?(d(C[P][M+1]),d(C[P+1][M]),d(C[P][M])):(d(C[P][M+1]),d(C[P+1][M+1]),d(C[P+1][M]))}}function c(b){let E=new I;for(let _=0;_<r.length;_+=3)E.x=r[_+0],E.y=r[_+1],E.z=r[_+2],E.normalize().multiplyScalar(b),r[_+0]=E.x,r[_+1]=E.y,r[_+2]=E.z}function h(){let b=new I;for(let E=0;E<r.length;E+=3){b.x=r[E+0],b.y=r[E+1],b.z=r[E+2];let _=x(b)/2/Math.PI+.5,D=p(b)/Math.PI+.5;a.push(_,1-D)}g(),u()}function u(){for(let b=0;b<a.length;b+=6){let E=a[b+0],_=a[b+2],D=a[b+4],T=Math.max(E,_,D),C=Math.min(E,_,D);T>.9&&C<.1&&(E<.2&&(a[b+0]+=1),_<.2&&(a[b+2]+=1),D<.2&&(a[b+4]+=1))}}function d(b){r.push(b.x,b.y,b.z)}function f(b,E){let _=b*3;E.x=t[_+0],E.y=t[_+1],E.z=t[_+2]}function g(){let b=new I,E=new I,_=new I,D=new I,T=new rt,C=new rt,P=new rt;for(let w=0,M=0;w<r.length;w+=9,M+=6){b.set(r[w+0],r[w+1],r[w+2]),E.set(r[w+3],r[w+4],r[w+5]),_.set(r[w+6],r[w+7],r[w+8]),T.set(a[M+0],a[M+1]),C.set(a[M+2],a[M+3]),P.set(a[M+4],a[M+5]),D.copy(b).add(E).add(_).divideScalar(3);let L=x(D);v(T,M+0,b,L),v(C,M+2,E,L),v(P,M+4,_,L)}}function v(b,E,_,D){D<0&&b.x===1&&(a[E]=b.x-1),_.x===0&&_.z===0&&(a[E]=D/2/Math.PI+.5)}function x(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Vi=class i extends $l{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Fn=class i extends $l{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Zr=class i extends Ce{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=t,d=(e-t)/s,f=new I,g=new rt;for(let v=0;v<=s;v++){for(let x=0;x<=n;x++){let p=r+x/n*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let v=0;v<s;v++){let x=v*(n+1);for(let p=0;p<n;p++){let b=p+x,E=b,_=b+n+1,D=b+n+2,T=b+1;o.push(E,_,T),o.push(_,D,T)}}this.setIndex(o),this.setAttribute("position",new qt(l,3)),this.setAttribute("normal",new qt(c,3)),this.setAttribute("uv",new qt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var ds=class i extends Ce{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new I,d=new I,f=[],g=[],v=[],x=[];for(let p=0;p<=n;p++){let b=[],E=p/n,_=0;p===0&&a===0?_=.5/e:p===n&&l===Math.PI&&(_=-.5/e);for(let D=0;D<=e;D++){let T=D/e;u.x=-t*Math.cos(s+T*r)*Math.sin(a+E*o),u.y=t*Math.cos(a+E*o),u.z=t*Math.sin(s+T*r)*Math.sin(a+E*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),x.push(T+_,1-E),b.push(c++)}h.push(b)}for(let p=0;p<n;p++)for(let b=0;b<e;b++){let E=h[p][b+1],_=h[p][b],D=h[p+1][b],T=h[p+1][b+1];(p!==0||a>0)&&f.push(E,_,T),(p!==n-1||l<Math.PI)&&f.push(_,D,T)}this.setIndex(f),this.setAttribute("position",new qt(g,3)),this.setAttribute("normal",new qt(v,3)),this.setAttribute("uv",new qt(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Gi=class i extends Ce{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new I,u=new I,d=new I;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){let v=g/s*r,x=f/n*Math.PI*2;u.x=(t+e*Math.cos(x))*Math.cos(v),u.y=(t+e*Math.cos(x))*Math.sin(v),u.z=e*Math.sin(x),o.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){let v=(s+1)*f+g-1,x=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,b=(s+1)*f+g;a.push(v,x,b),a.push(x,p,b)}this.setIndex(a),this.setAttribute("position",new qt(o,3)),this.setAttribute("normal",new qt(l,3)),this.setAttribute("uv",new qt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Zl=class extends Ee{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}},fe=class extends Oi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ym,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function _l(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function e1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Jr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},nd=class extends Jr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ep,endingEnd:ep}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case np:r=t,o=2*e-n;break;case ip:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case np:a=t,l=2*n-e;break;case ip:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),v=g*g,x=v*g,p=-d*x+2*d*v-d*g,b=(1+d)*x+(-1.5-2*d)*v+(-.5+d)*g+1,E=(-1-f)*x+(1.5+f)*v+.5*g,_=f*x-f*v;for(let D=0;D!==o;++D)r[D]=p*a[h+D]+b*a[c+D]+E*a[l+D]+_*a[u+D];return r}},id=class extends Jr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},sd=class extends Jr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ti=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=_l(e,this.TimeBufferType),this.values=_l(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:_l(t.times,Array),values:_l(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new sd(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new id(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new nd(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case El:e=this.InterpolantFactoryMethodDiscrete;break;case Iu:e=this.InterpolantFactoryMethodLinear;break;case ph:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return El;case this.InterpolantFactoryMethodLinear:return Iu;case this.InterpolantFactoryMethodSmooth:return ph}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&e1(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ph,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let v=e[u+g];if(v!==e[d+g]||v!==e[f+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ti.prototype.TimeBufferType=Float32Array;ti.prototype.ValueBufferType=Float32Array;ti.prototype.DefaultInterpolation=Iu;var Js=class extends ti{constructor(t,e,n){super(t,e,n)}};Js.prototype.ValueTypeName="bool";Js.prototype.ValueBufferType=Array;Js.prototype.DefaultInterpolation=El;Js.prototype.InterpolantFactoryMethodLinear=void 0;Js.prototype.InterpolantFactoryMethodSmooth=void 0;var rd=class extends ti{};rd.prototype.ValueTypeName="color";var ad=class extends ti{};ad.prototype.ValueTypeName="number";var od=class extends Jr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)vn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Jl=class extends ti{InterpolantFactoryMethodLinear(t){return new od(this.times,this.values,this.getValueSize(),t)}};Jl.prototype.ValueTypeName="quaternion";Jl.prototype.InterpolantFactoryMethodSmooth=void 0;var Ks=class extends ti{constructor(t,e,n){super(t,e,n)}};Ks.prototype.ValueTypeName="string";Ks.prototype.ValueBufferType=Array;Ks.prototype.DefaultInterpolation=El;Ks.prototype.InterpolantFactoryMethodLinear=void 0;Ks.prototype.InterpolantFactoryMethodSmooth=void 0;var ld=class extends ti{};ld.prototype.ValueTypeName="vector";var cd=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},n1=new cd,hd=class{constructor(t){this.manager=t!==void 0?t:n1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};hd.DEFAULT_MATERIAL_NAME="__DEFAULT";var Kl=class extends Je{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ut(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Kr=class extends Kl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Xh=new ne,rm=new I,am=new I,ud=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.map=null,this.mapPass=null,this.matrix=new ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qa,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new De(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;rm.setFromMatrixPosition(t.matrixWorld),e.position.copy(rm),am.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(am),e.updateMatrixWorld(),Xh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Xh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var dd=class extends ud{constructor(){super(new qr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},fs=class extends Kl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.target=new Je,this.shadow=new dd}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var jl=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=om(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=om();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function om(){return performance.now()}var Pd="\\[\\]\\.:\\/",i1=new RegExp("["+Pd+"]","g"),Ld="[^"+Pd+"]",s1="[^"+Pd.replace("\\.","")+"]",r1=/((?:WC+[\/:])*)/.source.replace("WC",Ld),a1=/(WCOD+)?/.source.replace("WCOD",s1),o1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ld),l1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ld),c1=new RegExp("^"+r1+a1+o1+l1+"$"),h1=["material","materials","bones","map"],fd=class{constructor(t,e,n){let s=n||Ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ae=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(i1,"")}static parseTrackName(t){let e=c1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);h1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ae.Composite=fd;Ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ae.prototype.GetterByBindingType=[Ae.prototype._getValue_direct,Ae.prototype._getValue_array,Ae.prototype._getValue_arrayElement,Ae.prototype._getValue_toArray];Ae.prototype.SetterByBindingTypeAndVersioning=[[Ae.prototype._setValue_direct,Ae.prototype._setValue_direct_setNeedsUpdate,Ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_array,Ae.prototype._setValue_array_setNeedsUpdate,Ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_arrayElement,Ae.prototype._setValue_arrayElement_setNeedsUpdate,Ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_fromArray,Ae.prototype._setValue_fromArray_setNeedsUpdate,Ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Lb=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:pd}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=pd);function Dd(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Ce,c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Dm(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let v=0;v<a[h].length;++v)f.push(a[h][v][d]);let g=Dm(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Dm(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Re(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){let v=h.getComponent(d,g);o.setComponent(d+u,g,v)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}function ao(i,t,e){let n=i*374761393+t*668265263+e*1442695041|0;return n=(n^n>>>13)*1274126177,((n^n>>>16)>>>0)/4294967296}function u1(i,t,e,n){let s=Math.floor(i),r=Math.floor(t),a=i-s,o=t-r,l=a*a*(3-2*a),c=o*o*(3-2*o),h=v=>(v%n+n)%n,u=ao(h(s),h(r),e),d=ao(h(s+1),h(r),e),f=ao(h(s),h(r+1),e),g=ao(h(s+1),h(r+1),e);return u+(d-u)*l+(f-u)*c+(u-d-f+g)*l*c}function Bn(i,t,e,n,s){let r=0,a=.5,o=e,l=0;for(let c=0;c<n;c++)r+=u1(i*o,t*o,s+c,o)*a,l+=a,a*=.5,o*=2;return r/l}function fi(i,t,e={}){let n=document.createElement("canvas");n.width=n.height=i;let s=n.getContext("2d");t(s,i);let r=new us(n);return r.wrapS=r.wrapT=Ja,r.anisotropy=8,e.srgb&&(r.colorSpace=We),r.generateMipmaps=!0,r.minFilter=Ui,r}function Wi(i,t){return e=>{let n=e.createImageData(i,i),s=n.data;for(let r=0;r<i;r++)for(let a=0;a<i;a++){let o=t(a/i,r/i,a,r),l=(r*i+a)*4;if(typeof o=="number"){let c=Math.max(0,Math.min(255,o*255));s[l]=s[l+1]=s[l+2]=c}else s[l]=o[0],s[l+1]=o[1],s[l+2]=o[2];s[l+3]=255}e.putImageData(n,0,0)}}var ye={};function Um(i){let t=i==="low"?256:512;return ye.grass=fi(t,(e,n)=>{Wi(n,(s,r)=>.62+Bn(s,r,4,5,1)*.3)(e);for(let s=0;s<n*9;s++){let r=Math.random()*n,a=Math.random()*n,o=3+Math.random()*7,l=-Math.PI/2+(Math.random()-.5)*.9,c=120+Math.random()*120;e.strokeStyle=`rgba(${c},${c},${c},${.25+Math.random()*.35})`,e.lineWidth=.8+Math.random(),e.beginPath(),e.moveTo(r,a),e.lineTo(r+Math.cos(l)*o,a+Math.sin(l)*o),e.stroke()}for(let s=0;s<n*1.2;s++)e.fillStyle=`rgba(40,40,40,${Math.random()*.25})`,e.fillRect(Math.random()*n,Math.random()*n,2,2)}),ye.ground=fi(t,(e,n)=>{Wi(n,(s,r)=>.66+Bn(s,r,6,6,7)*.26+(ao(s*n|0,r*n|0,3)>.985?-.25:0))(e)}),ye.dirt=fi(t,(e,n)=>{Wi(n,(s,r)=>.6+Bn(s,r,5,6,11)*.3)(e);for(let s=0;s<n*.9;s++){let r=Math.random()*n,a=Math.random()*n,o=1+Math.random()*3.5,l=150+Math.random()*100;e.fillStyle=`rgb(${l},${l},${l})`,e.beginPath(),e.ellipse(r,a,o,o*.75,Math.random()*3,0,7),e.fill(),e.fillStyle="rgba(0,0,0,.25)",e.beginPath(),e.ellipse(r+.8,a+.9,o,o*.6,0,0,7),e.fill()}}),ye.stone=fi(t,(e,n)=>{Wi(n,(a,o)=>.7+Bn(a,o,8,5,21)*.22)(e);let s=8,r=n/s;for(let a=0;a<s;a++){let o=a%2*.5,l=4;for(let c=-1;c<=l;c++){let h=n/l,u=(c+o)*h,d=a*r,f=.82+Math.random()*.25;e.fillStyle=`rgba(${f>1?255:0},${f>1?255:0},${f>1?255:0},${Math.abs(f-1)*.6})`,e.fillRect(u+2,d+2,h-4,r-4),e.strokeStyle="rgba(40,36,30,.75)",e.lineWidth=3,e.strokeRect(u+1.5,d+1.5,h-3,r-3),e.strokeStyle="rgba(255,255,255,.18)",e.lineWidth=1.5,e.beginPath(),e.moveTo(u+4,d+r-4),e.lineTo(u+4,d+4),e.lineTo(u+h-4,d+4),e.stroke()}}}),ye.wood=fi(t,(e,n)=>{Wi(n,(r,a)=>.62+Bn(r*.15,a*3,8,5,31)*.3+Math.sin(a*160+Bn(r,a,4,3,2)*12)*.04)(e);let s=6;for(let r=0;r<=s;r++)e.fillStyle="rgba(30,20,10,.6)",e.fillRect(r*n/s-1.5,0,3,n);for(let r=0;r<14;r++)e.fillStyle="rgba(30,20,10,.55)",e.beginPath(),e.arc(Math.random()*n,Math.random()*n,1.8,0,7),e.fill()}),ye.roof=fi(t,(e,n)=>{Wi(n,(a,o)=>.68+Bn(a,o,8,4,41)*.22)(e);let s=10,r=n/s;for(let a=0;a<s;a++){let l=n/8,c=a%2*l/2;for(let h=-1;h<=8;h++){let u=h*l+c,d=a*r,f=e.createLinearGradient(0,d,0,d+r);f.addColorStop(0,"rgba(255,255,255,.12)"),f.addColorStop(1,"rgba(0,0,0,.35)"),e.fillStyle=f,e.beginPath(),e.roundRect(u+1,d,l-2,r,[0,0,l/2,l/2]),e.fill()}}}),ye.bark=fi(t,(e,n)=>{Wi(n,(s,r)=>.55+Bn(s*6,r*.6,4,5,51)*.45-(Bn(s*10,r*.5,4,2,57)>.62?.25:0))(e)}),ye.leaf=fi(t,(e,n)=>{Wi(n,(s,r)=>.55+Bn(s,r,6,4,61)*.3)(e);for(let s=0;s<n*3;s++){let r=Math.random()*n,a=Math.random()*n,o=2+Math.random()*4.5,l=110+Math.random()*145;e.fillStyle=`rgba(${l},${l},${l},.85)`,e.beginPath(),e.ellipse(r,a,o,o*.55,Math.random()*3.14,0,7),e.fill()}}),ye.rock=fi(t,(e,n)=>{Wi(n,(s,r)=>{let a=Bn(s,r,5,6,71),o=Bn(s,r,12,3,77);return .5+a*.45-(Math.abs(o-.5)<.02?.3:0)})(e)}),ye.blade=fi(256,(e,n)=>{e.clearRect(0,0,n,n);for(let s=0;s<26;s++){let r=14+Math.random()*(n-28),a=3+Math.random()*5,o=n*(.45+Math.random()*.55),l=(Math.random()-.5)*40,c=e.createLinearGradient(0,n,0,n-o);c.addColorStop(0,"#5a5a5a"),c.addColorStop(1,"#ffffff"),e.fillStyle=c,e.beginPath(),e.moveTo(r-a,n),e.quadraticCurveTo(r+l*.3,n-o*.6,r+l,n-o),e.quadraticCurveTo(r+l*.3+a*.3,n-o*.6,r+a,n),e.fill()}}),ye.blade.wrapS=ye.blade.wrapT=Di,ye}function ms(i,{scale:t=.3,rough:e=.85,metal:n=0,strength:s=1.35,flat:r=!0,wind:a=0,emissive:o}={}){let l=new fe({vertexColors:!0,roughness:e,metalness:n,flatShading:r});o&&(l.emissive=new ut(o));let c={tTex:{value:i},tScale:{value:t},tStr:{value:s},uTime:{value:0},uWind:{value:a}};return l.userData.uni=c,l.onBeforeCompile=h=>{Object.assign(h.uniforms,c),h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP; varying vec3 vWN; uniform float uTime; uniform float uWind;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        mat4 tM = modelMatrix;
        #ifdef USE_INSTANCING
          tM = modelMatrix * instanceMatrix;
        #endif
        vec4 tWP = tM * vec4(transformed, 1.0);
        if (uWind > 0.0) { float h = max(0.0, transformed.y - 1.5); vec2 sw = vec2(sin(uTime*1.6 + tWP.x*0.15 + tWP.z*0.1), cos(uTime*1.3 + tWP.z*0.15)) * h * uWind * 0.04; transformed.xz += sw; tWP.xz += sw; }
        vWP = tWP.xyz; vWN = normalize(mat3(tM) * objectNormal);`),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP; varying vec3 vWN; uniform sampler2D tTex; uniform float tScale; uniform float tStr;`).replace("#include <map_fragment>",`#include <map_fragment>
        vec3 bw = pow(abs(normalize(vWN)), vec3(4.0)); bw /= (bw.x + bw.y + bw.z + 1e-4);
        vec3 tc = texture2D(tTex, vWP.zy * tScale).rgb * bw.x + texture2D(tTex, vWP.xz * tScale).rgb * bw.y + texture2D(tTex, vWP.xy * tScale).rgb * bw.z;
        diffuseColor.rgb *= tc * tStr;`)},l.customProgramCacheKey=()=>"tri"+(a>0?"w":""),l}function Nm(i,t){for(let e of i)e.userData.uni&&(e.userData.uni.uTime.value=t)}var ic={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Tn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},d1=new qr(-1,1,1,-1,0,1),Ud=class extends Ce{constructor(){super(),this.setAttribute("position",new qt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new qt([0,2,0,0,2,0],2))}},f1=new Ud,gs=class{constructor(t){this._mesh=new Tt(f1,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,d1)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var sc=class extends Tn{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Ee?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=ps.clone(t.uniforms),this.material=new Ee({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new gs(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var oo=class extends Tn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},rc=class extends Tn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var ta=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new rt);this._width=n.width,this._height=n.height,e=new on(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ei}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new sc(ic),this.copyPass.material.blending=hi,this.clock=new jl}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}oo!==void 0&&(a instanceof oo?n=!0:a instanceof rc&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new rt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var ea=class extends Tn{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ut}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}};var zm={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ut(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var xs=class i extends Tn{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new rt(t.x,t.y):new rt(256,256),this.clearColor=new ut(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new on(r,a,{type:ei}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new on(r,a,{type:ei});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new on(r,a,{type:ei});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}let o=zm;this.highPassUniforms=ps.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ee({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new rt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=ic;this.copyUniforms=ps.clone(h.uniforms),this.blendMaterial=new Ee({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:gn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ut,this.oldClearAlpha=1,this.basic=new de,this.fsQuad=new gs(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new rt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeperableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Ee({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new rt(.5,.5)},direction:{value:new rt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new Ee({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};xs.BlurDirectionX=new rt(1,0);xs.BlurDirectionY=new rt(0,1);var Fm={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var na=class extends Tn{constructor(){super();let t=Fm;this.uniforms=ps.clone(t.uniforms),this.material=new Zl({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new gs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Zt.getTransfer(this._outputColorSpace)===ae&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===gd?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===xd?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===vd?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ro?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===_d?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===yd&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Bm={low:{pr:1,shadow:0,grass:0,bloom:!1,rain:350,tex:"low"},medium:{pr:1.5,shadow:1024,grass:2600,bloom:!1,rain:800,tex:"medium"},high:{pr:2,shadow:2048,grass:6500,bloom:!0,rain:1400,tex:"high"}},cc=[0,1,1,.75,0,0,.85,0,0],An,Ne,ho,Bd,vs,kd,ia,mi,aa,Nd,js,Hm=[],Qs,Vm=[],sa,ra,Od,pe={tod:.3,weather:"clear",wT:60,flash:0,onThunder:null,night:0};function ac(i,t){let e=Math.sin(i*127.1+t*311.7)*43758.5453;return e-Math.floor(e)}function zd(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,a=s*s*(3-2*s),o=r*r*(3-2*r),l=ac(e,n),c=ac(e+1,n),h=ac(e,n+1),u=ac(e+1,n+1);return l+(c-l)*a+(h-l)*o+(l-c-h+u)*a*o}function p1(i){for(let t=1;t<=ke;t++)if(i<_e[t])return t;return ke}function Gm(i,t,e,n,s){if(Ne=i,ho=t,Bd=e,An=Bm[n]||Bm.medium,sa=s.sun,Od=s.hemi,ho.setPixelRatio(Math.min(window.devicePixelRatio||1,An.pr)),ho.shadowMap.enabled=An.shadow>0,An.shadow&&sa.shadow.mapSize.set(An.shadow,An.shadow),ra=new fs(9416959,0),Ne.add(ra),Ne.add(ra.target),m1(),g1(),x1(),An.grass&&v1(),_1(),An.bloom){vs=new ta(ho),vs.addPass(new ea(Ne,Bd));let r=new xs(new rt(innerWidth,innerHeight),.42,.55,.82);vs.addPass(r),vs.addPass(new na)}return An}function Wm(i,t){vs&&vs.setSize(i,t)}function Xm(){vs?vs.render():ho.render(Ne,Bd)}function m1(){ia=new Ee({side:qe,depthWrite:!1,fog:!1,uniforms:{top:{value:new ut},hor:{value:new ut},sunDir:{value:new I},night:{value:0},sunCol:{value:new ut(16773312)}},vertexShader:"varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`uniform vec3 top; uniform vec3 hor; uniform vec3 sunDir; uniform float night; uniform vec3 sunCol; varying vec3 vD;
      float h(vec3 p){return fract(sin(dot(p,vec3(12.9898,78.233,45.164)))*43758.5453);}
      void main(){ float y=max(vD.y,0.0); vec3 c=mix(hor,top,pow(y,0.55)); float s=max(dot(vD,normalize(sunDir)),0.0);
        c+=sunCol*pow(s,600.0)*3.0 + sunCol*pow(s,12.0)*0.25*(1.0-night);
        vec3 q=floor(vD*220.0); float st=step(0.9975,h(q))*night*smoothstep(0.05,0.3,vD.y); c+=vec3(st);
        float m=max(dot(vD,normalize(-sunDir)),0.0); c+=vec3(0.85,0.9,1.0)*smoothstep(0.9985,0.999,m)*night*1.4;
        gl_FragColor=vec4(c,1.0); }`}),kd=new Tt(new ds(520,32,16),ia),Ne.add(kd)}var Fd;function g1(){let e=new Nn(470,470,260,260);e.rotateX(-Math.PI/2);let n=e.attributes.position,s=new Float32Array(n.count*3),r=new Float32Array(n.count*2),a=new ut,o=new ut,l=new ut,c=new ut(11569754),h=new ut(11774876),u=new ut(14206094),d=new ut(6969914);for(let g=0;g<n.count;g++){let v=n.getX(g),x=n.getZ(g),p=Math.hypot(v,x),b=p1(p),E=un[b],_=zd(v*.07,x*.07)*.6+zd(v*.3,x*.3)*.4;a.set(E.c1).lerp(o.set(E.c2),_);let D=cc[b],T=0;if(b<ke){let w=_e[b]-p;if(w<6){let M=(1-w/6)*.5;a.lerp(l.set(un[b+1].c1),M),D+=(cc[b+1]-D)*M}}if(b>1){let w=p-_e[b-1];if(w<6){let M=(1-w/6)*.5;a.lerp(l.set(un[b-1].c1),M),D+=(cc[b-1]-D)*M}}let C=0;if(p<15.5)a.copy(h),D=0,T=0;else if(fr(v,x,3.4)){let w=fr(v,x,2.6);a.copy(c).multiplyScalar(w?1:.85),T=w?1:.6,D*=.3}let P=Ie.ready?Lo(v,x):0;P>0&&(C=-P*1.6,a.lerp(P>.5?d:u,Math.min(1,P*1.5)),D*=1-P,T=0),p>160&&(C+=(p-160)*.35*(.5+zd(v*.05,x*.05)),a.multiplyScalar(.85)),n.setY(g,C),s[g*3]=a.r,s[g*3+1]=a.g,s[g*3+2]=a.b,r[g*2]=D,r[g*2+1]=T}e.setAttribute("color",new Re(s,3)),e.setAttribute("aMix",new Re(r,2)),e.computeVertexNormals();let f=new fe({vertexColors:!0,roughness:.95,metalness:0});f.onBeforeCompile=g=>{g.uniforms.tG={value:ye.grass},g.uniforms.tN={value:ye.ground},g.uniforms.tD={value:ye.dirt},g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aMix; varying vec2 vMix; varying vec2 vXZ;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vMix = aMix; vXZ = (modelMatrix*vec4(transformed,1.0)).xz;`),g.fragmentShader=g.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D tG; uniform sampler2D tN; uniform sampler2D tD; varying vec2 vMix; varying vec2 vXZ;`).replace("#include <map_fragment>",`#include <map_fragment>
        vec3 gG = texture2D(tG, vXZ*0.22).rgb * (0.85 + 0.3*texture2D(tN, vXZ*0.013).r);
        vec3 gN = texture2D(tN, vXZ*0.16).rgb;
        vec3 gD = texture2D(tD, vXZ*0.2).rgb;
        vec3 det = mix(mix(gN, gG, vMix.x), gD, vMix.y);
        diffuseColor.rgb *= det * 1.38;`)},Fd=new Tt(e,f),Fd.receiveShadow=!0,Ne.add(Fd)}function x1(){mi=new Ee({transparent:!0,depthWrite:!1,fog:!1,uniforms:{T:{value:0},sunDir:{value:new I(0,1,0)},skyC:{value:new ut(10407920)},deep:{value:new ut(2054778)},fogC:{value:new ut},fogN:{value:150},fogF:{value:330},night:{value:0}},vertexShader:"varying vec3 vW; void main(){ vec4 w = modelMatrix*vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }",fragmentShader:`uniform float T; uniform vec3 sunDir; uniform vec3 skyC; uniform vec3 deep; uniform vec3 fogC; uniform float fogN; uniform float fogF; uniform float night; varying vec3 vW;
      vec2 wv(vec2 p, float t){ return vec2(sin(p.x*0.9+t*1.3)+sin(p.y*0.7-t*1.1)*0.6+sin((p.x+p.y)*1.7+t*2.1)*0.3, cos(p.y*0.8+t*1.2)+cos(p.x*0.6+t*0.9)*0.6+cos((p.x-p.y)*1.9-t*1.8)*0.3); }
      void main(){ vec2 g = wv(vW.xz, T)*0.09; vec3 n = normalize(vec3(-g.x, 1.0, -g.y)); vec3 v = normalize(cameraPosition - vW);
        float fr = pow(1.0 - max(dot(n, v), 0.0), 3.0); vec3 c = mix(deep, skyC, 0.25 + fr*0.7);
        vec3 hv = normalize(normalize(sunDir) + v); c += vec3(1.0,0.95,0.85)*pow(max(dot(n,hv),0.0), 160.0)*(1.6 - night*1.2);
        float sp = smoothstep(0.75, 1.0, sin(vW.x*2.3+T*2.0)*sin(vW.z*2.1-T*1.7)); c += sp*0.05;
        float d = length(cameraPosition - vW); float f = smoothstep(fogN, fogF, d); c = mix(c, fogC, f);
        gl_FragColor = vec4(c, 0.86); }`});let i=new Tt(new Nn(470,470,1,1).rotateX(-Math.PI/2),mi);i.position.y=-.45,i.renderOrder=1,Ne.add(i)}var oc=96;function v1(){let i=An.grass,t=new Nn(1.5,1.1,1,2);t.translate(0,.55,0);let e=[];for(let d=0;d<3;d++){let f=t.clone();f.rotateY(d*Math.PI/3),e.push(f)}let n=(()=>{let d=[],f=[],g=[],v=0;for(let x of e){let p=x.attributes.position,b=x.attributes.uv;for(let _=0;_<p.count;_++)d.push(p.getX(_),p.getY(_),p.getZ(_)),f.push(b.getX(_),b.getY(_));let E=x.index.array;for(let _ of E)g.push(_+v);v+=p.count}return{pos:d,uv:f,idx:g,count:v}})(),s=[],r=[],a=[],o=[],l=0;for(let d=0;d<i;d++){let f=(Math.random()-.5)*oc,g=(Math.random()-.5)*oc,v=.7+Math.random()*.8,x=Math.random()*6.28;for(let p=0;p<n.count;p++){let b=n.pos[p*3],E=n.pos[p*3+1],_=n.pos[p*3+2];s.push((b*Math.cos(x)-_*Math.sin(x))*v,E*v,(b*Math.sin(x)+_*Math.cos(x))*v),r.push(n.uv[p*2],n.uv[p*2+1]),a.push(f,g,Math.random())}for(let p of n.idx)o.push(p+l);l+=n.count}let c=new Ce;c.setAttribute("position",new qt(s,3)),c.setAttribute("uv",new qt(r,2)),c.setAttribute("aOff",new qt(a,3)),c.setIndex(o);let h=[],u=[];for(let d=0;d<=ke;d++)h.push(new ut(d?un[d].c1:8175694)),u.push(cc[d]);aa=new Ee({transparent:!1,side:bn,fog:!1,uniforms:{tex:{value:ye.blade},center:{value:new rt},T:{value:0},rings:{value:_e.slice()},tints:{value:h},grassy:{value:u},light:{value:1},fogC:{value:new ut},fogN:{value:150},fogF:{value:330},holes:{value:Array.from({length:96},()=>new rt(9999,9999))},R:{value:46}},vertexShader:`uniform vec2 center; uniform float T; uniform float rings[9]; uniform vec3 tints[9]; uniform float grassy[9]; uniform vec2 holes[96]; uniform float R;
      attribute vec3 aOff; varying vec2 vUv; varying vec3 vC; varying float vH; varying float vD;
      float rOff(float r, float i){ return sin(r*0.06 + i*2.0)*5.0; }
      void main(){ vUv = uv; vec2 o = aOff.xy; vec2 w = o + floor((center - o)/${oc.toFixed(1)} + 0.5)*${oc.toFixed(1)};
        float r = length(w); int k = 8; for (int i = 8; i >= 1; i--) { if (r < rings[i]) k = i; }
        float g = grassy[k]; vec3 tint = tints[k];
        float keep = step(aOff.z, g) * step(16.5, r) * step(r, R + 2.0);
        // roads (same formula as the game logic)
        vec2 dirs[4]; dirs[0]=vec2(0.0,1.0); dirs[1]=vec2(0.0,-1.0); dirs[2]=vec2(1.0,0.0); dirs[3]=vec2(-1.0,0.0);
        for (int i = 0; i < 4; i++) { float al = dot(w, dirs[i]); vec2 pp = vec2(-dirs[i].y, dirs[i].x); float ac = dot(w, pp) - rOff(al, float(i)); if (al > 0.0 && abs(ac) < 3.6) keep = 0.0; }
        for (int i = 0; i < 96; i++) { if (distance(w, holes[i]) < 3.8) keep = 0.0; }
        vec3 p = position * keep; float h = p.y; vH = uv.y;
        p.x += sin(T*1.8 + w.x*0.35 + w.y*0.2) * h * 0.25; p.z += cos(T*1.5 + w.y*0.3) * h * 0.18;
        vec4 wp = vec4(p.x + w.x, p.y, p.z + w.y, 1.0); vC = tint * (0.85 + aOff.z*0.3); vD = length(cameraPosition - wp.xyz);
        gl_Position = projectionMatrix * viewMatrix * wp; }`,fragmentShader:`uniform sampler2D tex; uniform float light; uniform vec3 fogC; uniform float fogN; uniform float fogF; varying vec2 vUv; varying vec3 vC; varying float vH; varying float vD;
      void main(){ vec4 t = texture2D(tex, vUv); if (t.a < 0.5) discard; vec3 c = vC * t.rgb * (0.7 + vH*0.65) * light * 1.15; c = mix(c, fogC, smoothstep(fogN, fogF, vD)); gl_FragColor = vec4(c, 1.0); }`}),Nd=new Tt(c,aa),Nd.frustumCulled=!1,Ne.add(Nd)}function qm(i){if(!aa)return;let t=aa.uniforms.holes.value;for(let e=0;e<96;e++){let n=i[e];n?t[e].set(n[0],n[1]):t[e].set(9999,9999)}}function _1(){js=new hs(new En(.04,1.4,.04),new de({color:11192575,transparent:!0,opacity:.5,depthWrite:!1}),An.rain),js.frustumCulled=!1,js.count=0,Ne.add(js),Qs=new hs(new Vi(.12,0),new de({color:16777215}),An.rain),Qs.frustumCulled=!1,Qs.count=0,Ne.add(Qs);for(let i=0;i<An.rain;i++)Hm.push({x:(Math.random()-.5)*120,y:Math.random()*60,z:(Math.random()-.5)*120,s:50+Math.random()*20}),Vm.push({x:(Math.random()-.5)*120,y:Math.random()*60,z:(Math.random()-.5)*120,s:4+Math.random()*3,p:Math.random()*6})}var lc=new ne,km=new vn,hc=new I,Om=new I(1,1,1);function y1(i,t,e,n){if(pe.wT-=i,pe.wT<=0){let o=Math.random(),l=n===5,c=n===4||n===8;pe.weather=l?o<.6?"snow":"clear":c?o<.15?"fog":"clear":o<.45?"clear":o<.7?"rain":o<.85?"storm":"fog",pe.wT=70+Math.random()*110}let s=pe.weather==="rain"||pe.weather==="storm",r=pe.weather==="snow",a=0;if(s)for(let o of Hm){o.y-=o.s*i,o.x-=i*4,o.y<0&&(o.y+=60,o.x=(Math.random()-.5)*120,o.z=(Math.random()-.5)*120);let l=t+(o.x%120+180)%120-60,c=e+o.z;lc.compose(hc.set(l,o.y,c),km,Om),js.setMatrixAt(a++,lc)}if(js.count=a,js.instanceMatrix.needsUpdate=!0,a=0,r)for(let o of Vm)o.y-=o.s*i,o.p+=i,o.y<0&&(o.y+=60),lc.compose(hc.set(t+o.x+Math.sin(o.p)*1.5,o.y,e+o.z+Math.cos(o.p*.7)),km,Om),Qs.setMatrixAt(a++,lc);Qs.count=a,Qs.instanceMatrix.needsUpdate=!0,pe.weather==="storm"&&Math.random()<i*.12&&(pe.flash=1,pe.onThunder&&setTimeout(pe.onThunder,300+Math.random()*900)),pe.flash=Math.max(0,pe.flash-i*3)}var lo=new ut,pi=new ut,co=new ut,M1=new ut(4163290),b1=new ut(12574975),S1=new ut(4868758),w1=new ut(16751194),E1=new ut(198159),T1=new ut(1515581);function Ym(i,t,e,n,s,r,a,o){let l=(s-.25)*Math.PI*2,c=Math.cos(l),h=Math.sin(l),d=hc.set(h*.8,c,.45).normalize().clone(),f=Sm.smoothstep(c,-.12,.25),g=Math.max(0,1-Math.abs(c)*3.5)*(c>-.2?1:0),v=1-f;o&&(v=Math.max(v,.7)),pe.night=v,lo.copy(E1).lerp(M1,f).lerp(S1,g*.6),pi.copy(T1).lerp(b1,f).lerp(w1,g*.75);let x=pe.weather==="rain"||pe.weather==="storm"?.45:pe.weather==="fog"?.3:0;x&&(lo.lerp(co.set(5923440),x*f),pi.lerp(co.set(9081502),x*f)),pe.flash>0&&(pi.lerp(co.set(14544639),pe.flash*.6),lo.lerp(co.set(12307711),pe.flash*.5)),ia.uniforms.top.value.copy(lo),ia.uniforms.hor.value.copy(pi),ia.uniforms.sunDir.value.copy(d),ia.uniforms.night.value=v,kd.position.set(e,0,n),Ne.fog.color.copy(pi),Ne.background=pi;let p=pe.weather==="fog"?70:x?120:150,b=pe.weather==="fog"?190:330;if(Ne.fog.near+=(p-Ne.fog.near)*i,Ne.fog.far+=(b-Ne.fog.far)*i,sa.intensity=2.7*f*(1-x*.55)+pe.flash*2,sa.color.setRGB(1,.82+f*.15-g*.2,.65+f*.3-g*.3),sa.position.set(e+d.x*80,Math.max(12,d.y*80),n+d.z*80),sa.target.position.set(e,0,n-8),ra.intensity=v*.65,ra.position.set(e-d.x*80,70,n+30),ra.target.position.set(e,0,n),Od.intensity=.45+f*.75+pe.flash,Od.color.copy(pi).lerp(co.set(16777215),.5),mi.uniforms.T.value=t,mi.uniforms.sunDir.value.copy(c>0?d:hc.set(-d.x,.6,.3)),mi.uniforms.skyC.value.copy(pi).lerp(lo,.3),mi.uniforms.night.value=v,mi.uniforms.fogC.value.copy(pi),mi.uniforms.fogN.value=Ne.fog.near,mi.uniforms.fogF.value=Ne.fog.far,mi.uniforms.deep.value.set(2054778).multiplyScalar(.35+f*.65),aa){let E=aa.uniforms;E.center.value.set(e,n-10),E.T.value=t,E.light.value=.35+f*.8,E.fogC.value.copy(pi),E.fogN.value=Ne.fog.near,E.fogF.value=Ne.fog.far,E.R.value=a}return y1(i,e,n-10,r),{night:v,day:f}}var Cs=I,_i=ut,bs,Me,qi,ua,_s,Hd,ir,cn=new ne,kn=new vn,Ss=new Cs,vi=new Cs,oa=new wn,tr=new _i,Km=new Cs(1,0,0),Es=new fe({vertexColors:!0,roughness:.78,metalness:.04,flatShading:!0}),Rs=new fe({vertexColors:!0,roughness:.6,metalness:.02}),xc=new fe({vertexColors:!0,roughness:.32,metalness:.75,flatShading:!0}),Mc=new fe({color:16762976,emissive:16752704,emissiveIntensity:.1,roughness:.3}),A1=new fe({vertexColors:!0,emissive:6961919,emissiveIntensity:.55,roughness:.2,metalness:.1,flatShading:!0}),R1=new fe({color:16734736,emissive:16730624,emissiveIntensity:1.6,roughness:.5}),go={},jm=[];function C1(){go={plain:Es,smooth:Rs,metal:xc,crys:A1,glass:Mc,lava:R1,stone:ms(ye.stone,{scale:.33}),wood:ms(ye.wood,{scale:.42}),roof:ms(ye.roof,{scale:.5}),bark:ms(ye.bark,{scale:.7,wind:1}),leaf:ms(ye.leaf,{scale:.45,wind:1}),rock:ms(ye.rock,{scale:.32,flat:!1,strength:1.3}),rockF:ms(ye.rock,{scale:.32,flat:!0,strength:1.3})},jm.push(go.bark,go.leaf)}function tf(i=0,t=0,e=0,n=0,s=0,r=0,a=1,o=a,l=a){return new ne().compose(new Cs(i,t,e),new vn().setFromEuler(new wn(n,s,r)),new Cs(a,o,l))}function ef(i,t,e){let n=i.index?i.toNonIndexed():i.clone();e&&n.applyMatrix4(e);for(let o of Object.keys(n.attributes))o!=="position"&&o!=="normal"&&n.deleteAttribute(o);let s=new _i(t),r=n.attributes.position.count,a=new Float32Array(r*3);for(let o=0;o<r;o++)a[o*3]=s.r,a[o*3+1]=s.g,a[o*3+2]=s.b;return n.setAttribute("color",new Re(a,3)),n}var Yi=class{constructor(){this.g={}}add(t,e,n,...s){return(this.g[t]=this.g[t]||[]).push(ef(e,n,tf(...s))),this}geos(){let t={};for(let e in this.g)t[e]=Dd(this.g[e]),t[e].computeBoundingSphere();return t}group(t=!0){let e=new Ue,n=this.geos();for(let s in n){let r=new Tt(n[s],go[s]);r.castShadow=t,r.receiveShadow=!0,e.add(r)}return e}},Ye=class{constructor(){this.g=[]}add(t,e,...n){return this.g.push(ef(t,e,tf(...n))),this}geo(){let t=Dd(this.g);return t.computeBoundingSphere(),t}mesh(t=Es){let e=new Tt(this.geo(),t);return e.castShadow=!0,e.receiveShadow=!0,e}},j=(i,t,e)=>new En(i,t,e),Mt=(i,t,e,n=10,s=!1)=>new ui(i,t,e,n,1,s),Te=(i,t,e=10)=>new di(i,t,e),ie=(i,t=1)=>new Vi(i,t),Ts=(i,t=1.4)=>new fe({color:i,emissive:i,emissiveIntensity:t,roughness:.3,flatShading:!0});function nn(i,t,e,n,s=1){let r=new Vi(i,t),a=r.attributes.position;for(let o=0;o<a.count;o++){let l=a.getX(o),c=a.getY(o),h=a.getZ(o),d=1+(Math.sin(l*2.1+n)*Math.sin(c*2.7+n*1.3)*Math.sin(h*2.3+n*.7)+.5*Math.sin(l*5.3+c*4.1+n))*e;a.setXYZ(o,l*d,c*d*s,h*d)}return r.computeVertexNormals(),r}var Jt=(i=>()=>(i=i*16807%2147483647,(i-1)/2147483646))(12345),er=i=>i[Math.floor(Jt()*i.length)];function Qm(i,t){bs=new Bl({canvas:i,antialias:!0,powerPreference:"high-performance"}),bs.shadowMap.type=md,bs.toneMapping=ro,bs.toneMappingExposure=1.05,Me=new Yr,Me.fog=new Ol(10407920,150,330),qi=new Ze(40,1,1,1200),Hd=new Kr(14873343,5666874,1.1),Me.add(Hd),_s=new fs(16773334,2.5),_s.castShadow=!0;let e=_s.shadow.camera;e.left=-64,e.right=64,e.top=64,e.bottom=-64,e.near=1,e.far=220,_s.shadow.bias=-4e-4,_s.shadow.normalBias=.05,Me.add(_s),Me.add(_s.target),Um(t),C1(),ua=Gm(Me,bs,qi,t,{sun:_s,hemi:Hd}),L1(),D1(),sf(),N1(),k1(),z1(),ir=new Tt(Te(.9,2,4),Ts(16765498,1.6)),ir.rotation.x=Math.PI,Me.add(ir),nf()}function nf(){let i=window.innerWidth,t=window.innerHeight;bs.setSize(i,t,!1),qi.aspect=i/t,qi.fov=i<t?44:34,qi.updateProjectionMatrix(),Wm(i,t)}var $m=[4164138,5216818,5941306,3832360,6860864],I1=[13658650,14715434,12601882,14725178];function P1(i,t){let e=new Yi;switch(i){case"tree":case"autumn":{let n=(Jt()-.5)*.15,s=3+Jt()*1.5;e.add("bark",Mt(.28,.5,s,7),8018490,0,s/2,0,n,0,n),e.add("bark",Mt(.12,.2,2,5),8018490,.6,s-.4,.2,0,0,-.8).add("bark",Mt(.1,.18,1.8,5),8018490,-.5,s-.2,-.3,.4,0,.7);let r=i==="autumn"?I1:$m;for(let a=0;a<7;a++){let o=a/7*6.28+Jt(),l=a?1.2+Jt()*.6:0;e.add("leaf",nn(1.25+Jt()*.6,1,.22,a*3+t,.85),er(r),Math.cos(o)*l,s+1+Jt()*1.4+(a?0:.9),Math.sin(o)*l)}break}case"bush":for(let n=0;n<4;n++)e.add("leaf",nn(.8+Jt()*.4,1,.25,n+t*5,.8),er($m),(Jt()-.5)*1.6,.6,(Jt()-.5)*1.6);break;case"flowers":for(let n=0;n<7;n++){let s=(Jt()-.5)*2.4,r=(Jt()-.5)*2.4,a=.4+Jt()*.4,o=er([16769626,16743096,16777215,9425151,16734810,12618495]);e.add("plain",Mt(.025,.03,a,4),4885034,s,a/2,r);for(let l=0;l<5;l++){let c=l/5*6.28;e.add("smooth",ie(.09,0),o,s+Math.cos(c)*.1,a,r+Math.sin(c)*.1,0,0,0,1,.5,1)}e.add("smooth",ie(.06,0),16765498,s,a+.02,r),e.add("leaf",nn(.22,0,.2,n),4889130,s+.12,.12,r,0,0,0,1,.4,1)}break;case"pine":case"snowpine":{let n=1.6+Jt()*.6;e.add("bark",Mt(.25,.4,n+2,6),5913122,0,(n+2)/2);let s=[2250042,2778692,3175500];for(let r=0;r<4;r++){let a=2.1-r*.42,o=n+r*1.15;e.add("leaf",Te(a,2.2,8),er(s),0,o+1,0,0,Jt(),0),i==="snowpine"&&e.add("smooth",Te(a*.75,.55,8),16054524,0,o+1.75,0)}break}case"mushroom":e.add("smooth",Mt(.25,.32,1,8),16050898,0,.5).add("smooth",ie(.85,1),14168106,0,1.1,0,0,0,0,1,.55,1);for(let n=0;n<5;n++){let s=n*1.3;e.add("smooth",ie(.12,0),16777215,Math.cos(s)*.5,1.35,Math.sin(s)*.5)}e.add("smooth",Mt(.15,.2,.6,6),16050898,.8,.3,.4).add("smooth",ie(.4,1),14168106,.8,.6,.4,0,0,0,1,.5,1);break;case"wheat":for(let n=0;n<14;n++){let s=Jt()*6.28,r=Jt()*1.2,a=1.2+Jt()*.5;e.add("plain",Mt(.03,.04,a,4),13807690,Math.cos(s)*r,a/2,Math.sin(s)*r,(Jt()-.5)*.2,0,(Jt()-.5)*.2).add("plain",Mt(.07,.04,.45,5),15123802,Math.cos(s)*r,a+.2,Math.sin(s)*r)}break;case"hay":e.add("wood",Mt(1.1,1.1,1.5,14),15255658,0,1.1,0,Math.PI/2,Jt()).add("plain",Mt(1.12,1.12,.12,14),11044154,0,1.1,.35,Math.PI/2);break;case"cactus":{let n=2.6+Jt();e.add("leaf",Mt(.42,.48,n,10),4885044,0,n/2).add("leaf",ie(.42,1),4885044,0,n,0,0,0,0,1,.6,1),e.add("leaf",Mt(.28,.28,1.3,8),4885044,.75,n*.6+.4,0).add("leaf",Mt(.26,.26,.8,8),4885044,.45,n*.55,0,0,0,Math.PI/2),Jt()<.6&&e.add("smooth",ie(.2,0),16738976,0,n+.4,0);break}case"rock":case"iceRock":{let n=i==="iceRock";e.add(n?"crys":"rock",nn(1.2,2,.28,t*7.1,.7),n?12577023:er([9276035,10131084,8288882]),0,.55,0),e.add(n?"crys":"rock",nn(.6,1,.3,t*3.3,.8),n?10475775:9078398,1,.3,.4),!n&&Jt()<.5&&e.add("leaf",nn(.35,0,.3,t),5933626,-.5,1,.2,0,0,0,1.2,.35,1.2);break}case"bones":e.add("smooth",Mt(.1,.1,1.6,5),15919832,0,.15,0,0,.4,Math.PI/2).add("smooth",ie(.45,1),15919832,.9,.35,.3).add("rock",nn(.5,1,.3,t),12101770,-.6,.2,-.4);break;case"deadtree":e.add("bark",Mt(.3,.5,3.6,6),4864554,0,1.8,0,.1).add("bark",Mt(.12,.2,1.9,5),4864554,.7,3,0,0,0,-.9).add("bark",Mt(.1,.15,1.5,5),4864554,-.5,3.2,.2,0,0,.8).add("leaf",nn(.5,0,.3,t),5925434,1.3,3.6,0,0,0,0,1,.5,1);break;case"crystal":for(let n=0;n<4;n++){let s=n*1.6+Jt(),r=1.4+Jt()*1.8;e.add("crys",new Fn(.55,0),er([11897599,9101567,16747232]),Math.cos(s)*.6,r*.6,Math.sin(s)*.6,(Jt()-.5)*.5,Jt(),(Jt()-.5)*.5,.8,r,.8)}e.add("rock",nn(.9,1,.3,t),5591674,0,.3,0,0,0,0,1,.5,1);break;case"lavaRock":e.add("rockF",nn(1.4,1,.3,t*2.2,.75),3812136,0,.7,0).add("lava",nn(.55,1,.2,t),16734746,1.2,.15,.7,0,0,0,1.4,.3,1.4);break;case"mountain":e.add("rockF",nn(14,1,.18,t,1.5),er([7301730,8025452,6643544]),0,6).add("smooth",nn(6,1,.15,t+3,.8),16054008,0,19.5);break;default:e.add("rock",nn(1,1,.3,t),9276035,0,.5,0)}return e.geos()}function L1(){let i=rh(),t={};for(let e of i)e.k==="tree"&&e.ring===3&&Jt()<.6&&(e.k="autumn"),(t[e.k]=t[e.k]||[]).push(e);for(let e=0;e<46;e++){let n=e/46*Math.PI*2+Math.sin(e)*.05,s=192+e%3*14;(t.mountain=t.mountain||[]).push({x:Math.cos(n)*s,z:Math.sin(n)*s,s:.8+e*37%10/15,rot:e})}for(let e of i)(e.ring===1||e.ring===2)&&Jt()<.5&&(t.flowers=t.flowers||[]).push({x:e.x+(Jt()-.5)*8,z:e.z+(Jt()-.5)*8,s:.8+Jt()*.5,rot:Jt()*6});for(let e in t){let n=t[e],s=3;for(let r=0;r<s;r++){let a=n.filter((l,c)=>c%s===r);if(!a.length)continue;let o=P1(e,r);for(let l in o){let c=new hs(o[l],go[l],a.length);c.castShadow=e!=="flowers"&&e!=="mountain"&&ua.shadow>0,c.receiveShadow=!0,a.forEach((h,u)=>{let d=Math.hypot(h.x,h.z),f=d>160?(d-160)*.3:0;c.setMatrixAt(u,tf(h.x,f,h.z,0,h.rot,0,h.s))}),Me.add(c)}}}}function D1(){for(let i of Ie.bridges){let t=new Yi;t.add("wood",j(14,.4,6.5),10517066,0,.25,0);for(let n of[-1,1]){t.add("wood",j(14,.3,.3),9071162,0,1.3,n*3.1);for(let s=-3;s<=3;s++)t.add("wood",j(.3,1.3,.3),8018482,s*2.2,.75,n*3.1)}t.add("stone",j(1.4,2,7),10130827,-7,-.5,0).add("stone",j(1.4,2,7),10130827,7,-.5,0);let e=t.group();e.position.set(i.x,0,i.z),e.rotation.y=-i.ang,Me.add(e)}}var ys,Zd=[];function sf(){ys&&Me.remove(ys),ys=new Ue,Zd=[];let i=m.pads.length?Xn("castle"):0,t=12893616,e=i>=7?14198842:3826368,n=i>=4?14198842:10130827,s=new Yi;s.add("stone",Mt(11.5,12,1.2,28),10130570,0,.6);let r=15,a=5.5+i*.25;for(let[l,c,h]of[[0,-r/2,0],[0,r/2,0],[-r/2,0,Math.PI/2],[r/2,0,Math.PI/2]]){s.add("stone",j(r,a,1.5),t,l,a/2+1,c,0,h);for(let u=-3;u<=3;u++)s.add("stone",j(1,1.1,1.6),t,l+(h?0:u*2.1),a+1.55,c+(h?u*2.1:0),0,h);s.add("plain",j(r,.3,1.7),n,l,a+.95,c,0,h)}s.add("wood",j(3.6,3.8,.45),6965802,0,2.9,r/2+.6),s.add("metal",j(3.4,.15,.1),4473924,0,2,r/2+.86).add("metal",j(3.4,.15,.1),4473924,0,3.6,r/2+.86);let o=12+i*.6;s.add("stone",j(7.2,o,7.2),13683132,0,o/2+1).add("roof",Te(5.8,5.5,4),e,0,o+3.75,0,0,Math.PI/4).add("plain",j(7.5,.4,7.5),n,0,o+1);for(let l=0;l<4;l++){let c=l*Math.PI/2;s.add("stone",j(1.2,1.2,1.2),13683132,Math.cos(c)*3.6,o+1.6,Math.sin(c)*3.6)}for(let[l,c]of[[-r/2,-r/2],[r/2,-r/2],[-r/2,r/2],[r/2,r/2]]){let h=a+4.5+i*.3;s.add("stone",Mt(2.2,2.5,h,14),t,l,h/2+1,c).add("plain",Mt(2.55,2.55,.5,14),n,l,h+1.2,c).add("roof",Te(2.9,4.4,14),e,l,h+3.6,c);for(let f=0;f<6;f++){let g=f/6*6.28;s.add("stone",j(.7,.8,.7),t,l+Math.cos(g)*2.3,h+1.75,c+Math.sin(g)*2.3)}let u=new Tt(j(.08,1.3,2),new fe({color:3105488,roughness:.6}));u.position.set(l,h+6.6,c+1),u.castShadow=!0;let d=new Tt(Mt(.06,.06,2.6,4),Es);d.position.set(l,h+6.1,c),ys.add(u),ys.add(d),Zd.push(u)}for(let l of[-4.2,4.2])s.add("plain",j(1.7,3.4,.12),3105488,l,a-.4,r/2+.8).add("plain",j(1.7,.3,.14),16765498,l,a+1.2,r/2+.81);ys.add(s.group());for(let[l,c,h,u]of[[-1.8,o-2,3.62,0],[1.8,o-2,3.62,0],[-1.8,o-5,3.62,0],[1.8,o-5,3.62,0],[3.62,o-3,0,Math.PI/2],[-3.62,o-3,0,Math.PI/2]]){let d=new Tt(j(.8,1.4,.1),Mc);d.position.set(l,c,h),d.rotation.y=u,ys.add(d)}Me.add(ys)}var po=320,ct={};function Zm(){let i=[[0,0],[.18,.1],[.42,.55],[.6,1.15],[.66,1.6],[.56,1.92],[.32,2.06],[0,2.1]].map(n=>new rt(n[0],n[1])),t=new Zs(i,16);t.translate(0,.35,0);let e=new Ye;e.g.push(ef(t,16777215));for(let n of[.8,1.1,1.45])e.add(new Gi(.6-(1.5-n)*.28,.03,4,16),11579568,0,n,0,Math.PI/2);return e.geo()}function U1(){let i=new Ye;for(let t of[-1,1])i.add(ie(.2,1),16777215,.5,1.72,t*.24).add(ie(.1,1),1118481,.67,1.7,t*.22).add(ie(.035,0),16777215,.74,1.76,t*.19).add(j(.09,.09,.4),3805696,.62,1.99,t*.25,t*.55,0,0);i.add(new Gi(.17,.035,4,10,Math.PI),3805696,.62,1.3,0,0,Math.PI/2,0);for(let t=-1;t<=1;t++)i.add(Te(.17,1,5),t===0?5025838:4102696,0,2.75,t*.18,t*.45,0,t*.2);return i.geo()}function Fe(i,t,e,n=!0){let s=new hs(i,t,e);return s.count=0,s.castShadow=n&&ua.shadow>0,s.frustumCulled=!1,s.instanceMatrix.setUsage(bm),Me.add(s),s}function nr(i,t){return i.instanceColor=new $s(new Float32Array(t*3),3),i}var vc=[],_c=[];function N1(){let i=new fe({color:16777215,roughness:.5});ct.body=nr(Fe(Zm(),i,po),po),ct.face=Fe(U1(),Rs,po,!1),ct.leg=Fe(new Ye().add(new Hi(.1,.35,2,6),9058826,0,-.25,0).geo(),Rs,po*2),ct.helmet=Fe(new Ye().add(ie(.62,1),9411240,0,0,0,0,0,0,1,.55,1).add(Te(.12,.5,5),13686494,0,.45,0).geo(),xc,120),ct.shield=Fe(new Ye().add(ie(.7,1),12093770,0,0,0,0,0,0,.35,1,.85).add(ie(.1,0),6965790,.22,.25,.2).add(ie(.1,0),6965790,.22,-.2,-.25).geo(),Es,120),ct.rotor=Fe(new Ye().add(Mt(.05,.05,.5,4),5592405,0,.25,0).add(j(2.6,.06,.28),6079034,0,.52,0).add(j(.28,.06,2.6),6079034,0,.52,0).geo(),Es,120,!1),ct.crown=Fe((()=>{let e=new Ye;e.add(Mt(.55,.5,.35,10),16765498,0,0,0);for(let n=0;n<6;n++){let s=n/6*Math.PI*2;e.add(Te(.14,.45,4),16765498,Math.cos(s)*.5,.35,Math.sin(s)*.5)}return e.add(ie(.12,0),14688288,.52,.05,0),e.geo()})(),xc,20),ct.bomb=Fe(new Ye().add(ie(.45,1),2236962,0,0,0).add(Mt(.04,.04,.35,4),9071162,0,.5,0).geo(),Rs,80),ct.mini=nr(Fe(Zm(),i,160),160);let t=new Nn(1,1);ct.barBg=Fe(t,new de({color:1118481,transparent:!0,opacity:.75,depthWrite:!1,toneMapped:!1}),400,!1),ct.barBg.renderOrder=8,ct.barFg=nr(Fe(t,new de({color:16777215,depthWrite:!1,toneMapped:!1}),400,!1),400),ct.barFg.renderOrder=9,ct.coin=Fe(new ui(.42,.42,.12,16).rotateX(Math.PI/2),new fe({color:16762938,metalness:.9,roughness:.22,emissive:6963200,emissiveIntensity:.7}),500),ct.arrow=Fe(new Ye().add(Mt(.05,.05,1.5,4),13215339,0,0,0,0,0,Math.PI/2).add(Te(.12,.3,4),13421772,.85,0,0,0,0,-Math.PI/2).add(j(.3,.02,.22),16777215,-.65,0,0).geo(),Es,400,!1),ct.orb=nr(Fe(ie(1,1),new de({color:16777215,toneMapped:!1,transparent:!0,blending:gn,depthWrite:!1,fog:!1}),700,!1),700),ct.shell=Fe(ie(1,1),new fe({color:2236962,roughness:.4,metalness:.5}),80),ct.rocket=Fe(new Ye().add(Mt(.18,.18,1.2,8),14540253,0,0,0,0,0,Math.PI/2).add(Te(.18,.4,8),14694954,.8,0,0,0,0,-Math.PI/2).add(j(.3,.4,.04),14694954,-.5,0,0).add(j(.3,.04,.4),14694954,-.5,0,0).geo(),Es,120,!1),ct.seed=Fe(ie(.3,1),new fe({color:8048714,emissive:2787856,emissiveIntensity:.8,roughness:.4}),200,!1),ct.part=nr(Fe(j(1,1,1),new de({color:16777215,toneMapped:!1}),1e3,!1),1e3),ct.chunk=nr(Fe(new ui(.35,.28,.5,7),new fe({color:16777215,roughness:.5}),360),360),ct.splat=nr(Fe(new so(1,12).rotateX(-Math.PI/2),new de({color:16777215,transparent:!0,opacity:.75,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}),220,!1),220),ct.splat.renderOrder=3;for(let e=0;e<28;e++){let n=new Tt(new Zr(.85,1,48).rotateX(-Math.PI/2),new de({color:16777215,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1,blending:gn,side:bn}));n.visible=!1,Me.add(n),vc.push({m:n,life:0})}for(let e=0;e<40;e++){let n=new Tt(Mt(1,1,1,6).translate(0,.5,0).rotateZ(-Math.PI/2),new de({color:16777215,transparent:!0,opacity:1,depthWrite:!1,toneMapped:!1,blending:gn,fog:!1}));n.visible=!1,Me.add(n),_c.push({m:n,life:0})}}var mo=[];function z1(){for(let i=0;i<24;i++){let t=new Ue,e=new Tt(new Zr(.94,1,48).rotateX(-Math.PI/2),new de({color:16722474,transparent:!0,opacity:.9,depthWrite:!1,toneMapped:!1})),n=new Tt(new so(1,48).rotateX(-Math.PI/2),new de({color:16726570,transparent:!0,opacity:.32,depthWrite:!1,toneMapped:!1})),s=new Tt(new Nn(1,1).rotateX(-Math.PI/2).translate(.5,0,0),new de({color:16722474,transparent:!0,opacity:.35,depthWrite:!1,toneMapped:!1}));t.add(e,n,s),t.visible=!1,Me.add(t),mo.push({g:t,outer:e,fill:n,line:s})}}function F1(){let i=0;for(let t of m.tele){if(i>=mo.length)break;let e=mo[i++],n=Math.max(0,Math.min(1,t.t/t.T));e.g.visible=!0,e.g.position.set(t.x,.14,t.z),t.k==="line"?(e.outer.visible=e.fill.visible=!1,e.line.visible=!0,e.g.rotation.y=-t.a,e.line.scale.set(t.len,1,t.w),e.line.material.opacity=.2+n*.4):(e.line.visible=!1,e.outer.visible=e.fill.visible=!0,e.g.rotation.y=0,e.outer.scale.setScalar(t.r),e.fill.scale.setScalar(Math.max(.01,t.r*n)),e.fill.material.opacity=.25+n*.25)}for(;i<mo.length;i++)mo[i].g.visible=!1}var Vd=[],Gd;function B1(i){for(Gd||(Gd=new Fn(.7,0));Vd.length<m.loot.length;){let t=new Ue,e=new Tt(Gd,Ts(16777215,1.2));e.castShadow=!0;let n=new Tt(Mt(.5,.7,16,10,!0),new de({color:16777215,transparent:!0,opacity:.25,blending:gn,depthWrite:!1,toneMapped:!1}));n.position.y=8,t.add(e,n),t.userData={gem:e,beam:n},Me.add(t),Vd.push(t)}Vd.forEach((t,e)=>{let n=m.loot[e];if(t.visible=!!n,!n)return;let s=dn[n.it.r].hex;t.userData.gem.material.color.set(s),t.userData.gem.material.emissive.set(s),t.userData.beam.material.color.set(s),t.userData.beam.visible=n.it.r>=1,t.position.set(n.x,1.3+Math.sin(i*3+e)*.3,n.z),t.userData.gem.rotation.y=i*2,t.userData.beam.scale.set(1,n.it.r>=3?1.4:.8,1)})}var Rn,Jd=[],As,Kd="",rf="",ws;function k1(){Rn=new Ue,Me.add(Rn),bc(),ws=new Tt(new Zr(2.2,3,40).rotateX(-Math.PI/2),new de({color:16738858,transparent:!0,opacity:.5,blending:gn,depthWrite:!1,toneMapped:!1})),ws.visible=!1,Me.add(ws)}function O1(i){return i>=10?{body:16177018,mane:16777215,legs:15779936,horn:!0,armor:0}:i>=7?{body:5913122,mane:2759182,legs:4861466,armor:10134706}:i>=4?{body:15921128,mane:14209732,legs:15130836}:{body:9132587,mane:2758152,legs:7029795}}function H1(i){let t=new Ye;switch(i){case 0:t.add(new Gi(.9,.07,4,12,Math.PI),8014362,.2,0,0,Math.PI/2,0,-Math.PI/2).add(Mt(.015,.015,1.8,3),15658734,.2,0,0,Math.PI/2);break;case 1:t.add(j(1.4,.15,.15),6961682,.5).add(j(.1,.1,1.4),4473924,1.1).add(j(.4,.25,.12),6961682,-.1,-.15);break;case 2:t.add(Mt(.07,.07,2.2,6),3355443,.9,.05,0,0,0,Math.PI/2).add(j(1.1,.2,.16),6961682,-.1);break;case 3:for(let e of[-.35,.35])t.add(j(.7,.14,.12),3355443,.5,0,e).add(j(.18,.35,.12),6961682,.15,-.18,e);break;case 4:t.add(Mt(.08,.08,1.5,6),2763306,.8,.05,.08,0,0,Math.PI/2).add(Mt(.08,.08,1.5,6),2763306,.8,.05,-.08,0,0,Math.PI/2).add(j(1,.24,.3),8014362,-.1);break;case 5:{for(let e=0;e<6;e++){let n=e/6*Math.PI*2;t.add(Mt(.05,.05,1.6,5),3815994,.9,Math.cos(n)*.16,Math.sin(n)*.16,0,0,Math.PI/2)}t.add(Mt(.3,.3,.8,10),5594214,0,0,0,0,0,Math.PI/2).add(j(.4,.4,.4),13672506,-.3,-.35);break}case 6:t.add(Mt(.28,.28,2.2,10),4876858,.4,0,0,0,0,Math.PI/2).add(Mt(.32,.32,.2,10),2767394,1.5,0,0,0,0,Math.PI/2).add(Te(.15,.4,6),14694954,1.6,0,0,0,0,-Math.PI/2);break;default:t.add(j(1.8,.3,.3),15398655,.6).add(Mt(.12,.12,.6,8),6289151,1.6,0,0,0,0,Math.PI/2).add(j(.6,.15,.35),6289151,.4,.2)}return t.geo()}function bc(){for(;Rn.children.length;)Rn.remove(Rn.children[0]);Jd=[];let i=m.pads.length?Xn("stable"):0,t=O1(i),e=new Ye;e.add(new Hi(.85,2.2,6,12),t.body,0,2.2,0,0,0,Math.PI/2),e.add(new Hi(.4,1.2,4,8),t.body,1.55,3.2,0,0,0,-.55).add(new Hi(.33,.9,4,8),t.body,2.3,3.95,0,0,0,-1.3),e.add(j(.22,1.5,.18),t.mane,1.3,3.45,0,0,0,-.55).add(new Hi(.15,.9,3,6),t.mane,-1.85,2.2,0,0,0,.6),e.add(ie(.08,0),1118481,2.45,4.1,.28).add(ie(.08,0),1118481,2.45,4.1,-.28),e.add(Te(.1,.35,4),t.mane,2.05,4.45,.18).add(Te(.1,.35,4),t.mane,2.05,4.45,-.18),t.horn&&e.add(Te(.12,.9,6),16777215,2.5,4.55,0,0,0,-.6),t.armor&&e.add(j(1.8,1,1.85),t.armor,.1,2.5,0).add(j(.7,.5,.65),t.armor,2.25,4,0,0,0,-.25),e.add(j(1.4,.3,1.9),2049976,0,3.1,0).add(j(1.4,.08,1.95),16765498,0,2.97,0),e.add(j(.7,1.2,.8),3104719,0,3.9,0).add(j(.25,1.2,1.1),1456271,-.45,3.75,0),e.add(ie(.38,1),1578e4,.05,4.8,0).add(ie(.42,1),13159636,0,4.95,0,0,0,0,1,.7,1).add(j(.5,.25,.12),3105488,-.2,5.35,0,0,0,.4),e.add(j(.3,.8,.25),3104719,.1,3.2,.45).add(j(.3,.8,.25),3104719,.1,3.2,-.45),Rn.add(e.mesh(Rs));let n=new Ye().add(Mt(.16,.12,1.7,7),t.legs,0,-.85,0).add(Mt(.17,.18,.22,7),2759182,0,-1.7,0).geo();for(let[s,r]of[[1.1,.4],[1.1,-.4],[-1.1,.4],[-1.1,-.4]]){let a=new Ue;a.position.set(s,1.85,r);let o=new Tt(n,Rs);o.castShadow=!0,a.add(o),Rn.add(a),Jd.push(a)}As=new Ue,As.position.set(.2,4.15,0),Rn.add(As),Kd="",rf="m"+i}function V1(){let i=qn(),t="w"+i.tier;if(t!==Kd){for(Kd=t;As.children.length;)As.remove(As.children[0]);let e=new Tt(H1(i.tier),i.tier===7?Rs:Es);e.castShadow=!0,As.add(e)}}var uc=[],jd="";function G1(i){let t=Wn[i],e=new Ye;return e.add(new Hi(.42,.7,3,8),t.col,0,1.05,0).add(j(.9,.18,.9),5913114,0,.85,0).add(ie(.34,1),1578e4,0,1.95,0),i===2?e.add(ie(.4,1),12107980,0,2.05,0,0,0,0,1,.9,1).add(j(.1,.9,.7),9083568,.3,1.2,.5).add(j(1.2,.08,.08),14540253,.7,1.3,-.4):i===0?e.add(Te(.4,.45,8),10134706,0,2.3,0).add(Mt(.04,.04,2.6,4),8014362,.4,1.6,-.4,0,0,-.3).add(Te(.1,.35,4),14540253,.82,2.8,-.4,0,0,-.3):i===1?e.add(Te(.42,.5,8),3041850,0,2.3,0).add(new Gi(.55,.05,3,8,Math.PI),8014362,.5,1.4,-.3,Math.PI/2,0,-Math.PI/2):i===3?e.add(Mt(.45,.45,.12,10),2763306,0,2.2,0).add(Mt(.3,.3,.3,10),2763306,0,2.35,0).add(Mt(.05,.05,1.8,5),3355443,.6,1.4,-.35,0,0,Math.PI/2):e.add(ie(.38,1),3820090,0,2.1,0,0,0,0,1,.7,1).add(j(1.6,.14,.14),2236962,.7,1.4,-.35),e.geo()}function W1(){let i=Yn(),t=i.tier+":"+m.soldiers.length;if(t!==jd){jd=t;for(let n of uc)Me.remove(n);uc.length=0;let e=G1(i.tier);for(let n=0;n<m.soldiers.length;n++){let s=new Tt(e,Rs);s.castShadow=ua.shadow>0,Me.add(s),uc.push(s)}}m.soldiers.forEach((e,n)=>{let s=uc[n];if(!s||(s.visible=!e.dead,e.dead))return;let r=e.moving?Math.abs(Math.sin(e.anim*12))*.25:0;s.position.set(e.x,r,e.z),s.scale.setScalar(1.3),s.rotation.set(0,-e.face,e.moving?Math.sin(e.anim*12)*.08:e.atk>0?-.25:0)})}var xo=new Map;function af(i){return i=Math.floor(i),i<1e4?""+i:i<1e6?(i/1e3).toFixed(i<1e5?1:0)+"K":i<1e9?(i/1e6).toFixed(i<1e7?2:1)+"M":(i/1e9).toFixed(2)+"B"}function X1(i,t){let e=i.canvas,n=e.getContext("2d"),s=e.width;n.clearRect(0,0,s,s);let r=t.l>=Dn(t),a=Ei(t),o=m.S.coins>=a-t.paid&&!r,l=26,c=10,h=n.createLinearGradient(0,0,0,s);if(h.addColorStop(0,r?"rgba(110,80,10,.7)":o?"rgba(30,70,20,.72)":"rgba(14,18,30,.66)"),h.addColorStop(1,r?"rgba(60,40,0,.7)":o?"rgba(10,40,8,.72)":"rgba(6,8,16,.66)"),n.beginPath(),n.roundRect(c,c,s-c*2,s-c*2,l),n.fillStyle=h,n.fill(),n.lineWidth=7,n.setLineDash(r?[]:[26,14]),n.strokeStyle=r?"#ffd23a":o?"#a6ff6a":"rgba(255,255,255,.85)",n.stroke(),n.setLineDash([]),t.paid>0&&!r){let g=t.paid/a;n.save(),n.beginPath(),n.roundRect(c,c,s-c*2,s-c*2,l),n.clip(),n.fillStyle="rgba(255,210,60,.38)",n.fillRect(c,c+(s-c*2)*(1-g),s,s),n.restore()}let u=t.kind==="tower"?Gn[t.tt].icon:Ma[t.kind].icon;n.textAlign="center",n.textBaseline="middle",n.font="66px sans-serif",n.fillText(u,s/2,s*.36),n.font="900 46px system-ui,sans-serif",n.lineWidth=8,n.strokeStyle="rgba(0,0,0,.65)";let d=r?"MAX":t.kind==="king"?"FIGHT":af(a-t.paid),f=!r&&t.kind!=="king";if(n.fillStyle=r?"#ffd23a":"#ffffff",n.strokeText(d,s/2+(f?18:0),s*.72),n.fillText(d,s/2+(f?18:0),s*.72),f){let g=n.measureText(d).width,v=s/2+18-g/2-26,x=n.createRadialGradient(v-5,s*.72-5,2,v,s*.72,18);x.addColorStop(0,"#fff3a8"),x.addColorStop(1,"#e8a01a"),n.fillStyle=x,n.beginPath(),n.arc(v,s*.72,17,0,7),n.fill(),n.strokeStyle="#8a5a05",n.lineWidth=3,n.stroke()}t.l>0&&t.kind!=="expand"&&(n.font="800 26px system-ui,sans-serif",n.fillStyle="#ffe27a",n.textAlign="left",n.fillText("Lv"+(t.kind==="armory"?t.l+1:t.l),c+14,c+24)),i.tex.needsUpdate=!0}function q1(i){let t=xo.get(i.id);if(t)return t;let e=document.createElement("canvas");e.width=e.height=192;let n=new us(e);n.colorSpace=We,n.anisotropy=4;let s=new Tt(new Nn(6.6,6.6),new de({map:n,transparent:!0,depthWrite:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-2}));return s.rotation.x=-Math.PI/2,s.position.set(i.dx,.1,i.dz),s.renderOrder=2,Me.add(s),t={decal:s,canvas:e,tex:n,key:"",bkey:"",build:null},xo.set(i.id,t),t}function Y1(i){let t=Gn[i.tt],e=i.l,n=5.2+e*.35,s=e>=10,r=new Yi,a=e>=7?13814975:12235686,o=e>=4?14198842:9407104,l=s?15251514:t.col;r.add("stone",Mt(2.6,3,1,12),10130570,0,.5).add("stone",Mt(2.05,2.45,n,14),a,0,n/2+.5).add("plain",Mt(2.5,2.5,.35,14),o,0,n+.6);for(let g=0;g<8;g++){let v=g/8*Math.PI*2;r.add("stone",j(.75,.85,.7),a,Math.cos(v)*2.15,n+1.2,Math.sin(v)*2.15,0,-v)}r.add("wood",j(.3,1.1,.8),4862496,0,1.05,2.25).add("plain",j(.22,.8,.5),1709586,0,n*.62,2.07).add("plain",j(.22,.8,.5),1709586,0,n*.62,-2.07),e>=4&&r.add("plain",j(.1,2.2,1.4),t.col,2.45,n*.6,0).add("plain",j(.12,.2,1.45),16765498,2.47,n*.6+1.1,0),e>=7&&r.add("stone",Mt(3,3.2,.8,14),o,0,1.3).add("plain",j(.1,2.2,1.4),t.col,-2.45,n*.6,0);let c=r.group(),h=new Ue;h.position.y=n+1.2;let u=new Yi,d=null;switch(i.tt){case"archer":u.add("wood",Mt(1.8,1.8,.35,12),9071170,0,.1).add("wood",j(2.2,.25,.25),6961682,.4,.8).add("plain",new Gi(1,.08,4,12,Math.PI),5909002,1.1,.8,0,Math.PI/2,0,-Math.PI/2);for(let g=0;g<4;g++){let v=g*Math.PI/2+.78;u.add("wood",Mt(.1,.1,2.2,5),6965802,Math.cos(v)*1.5,1.2,Math.sin(v)*1.5)}u.add("roof",Te(2.4,2.2,8),l,0,3.3);break;case"cannon":u.add("wood",j(1.9,.8,1.7),6965802,0,.4).add("metal",Mt(.45,.62,2.7,12),s?14198826:2830136,1.1,1,0,0,0,Math.PI/2-.1).add("metal",Mt(.56,.56,.3,12),1710618,2.45,1.12,0,0,0,Math.PI/2);break;case"frost":d=new Tt(new Fn(1.2,0),Ts(8381695,1.2)),d.scale.set(1,1.7,1),d.position.y=2.2,u.add("stone",Mt(1.2,1.5,.5,8),10469596,0,.2);for(let g=0;g<4;g++){let v=g*1.57;u.add("crys",new Fn(.35,0),10479871,Math.cos(v)*1.2,.8,Math.sin(v)*1.2,0,0,0,.7,1.5,.7)}break;case"flame":u.add("metal",Mt(1.4,.9,1,12),s?14198826:3815994,0,.5),d=new Tt(Te(1,2.2,8),Ts(16738842,2)),d.position.y=1.9;break;case"tesla":for(let g=0;g<4;g++)u.add("metal",new Gi(.75-g*.1,.12,6,14),13138490,0,.4+g*.5,0,Math.PI/2);u.add("wood",Mt(.3,.3,2.4,8),8018490,0,1.2),d=new Tt(ie(.7,1),Ts(16773754,2)),d.position.y=2.8;break;case"mortar":u.add("wood",Mt(1.5,1.7,.6,10),5917242,0,.3).add("metal",Mt(.9,1.1,1.8,12),s?14198826:3815994,.4,1.3,0,0,0,-.5);break;case"laser":u.add("metal",Mt(1.3,1.5,.5,10),14344168,0,.25).add("metal",j(.4,1.4,.4),14344168,0,1),d=new Tt(new Fn(.9,0),Ts(16730808,1.8)),d.scale.set(1.6,.8,.8),d.position.set(.6,1.9,0);break;case"missile":u.add("metal",j(1.6,1.2,1.8),s?14198826:9082020,.2,.8);for(let g of[-.5,0,.5])u.add("metal",Mt(.22,.22,1.9,8),3817288,.6,1,g,0,0,Math.PI/2-.3);break}Object.keys(u.g).length&&h.add(u.group()),d&&(d.castShadow=!0,h.add(d));let f=new Ue;return f.add(c),f.add(h),f.position.set(i.x,0,i.z),{g:f,tur:h,glow:d}}function Wd(i,t,e,n,s,r,a=0,o=0){i.add("stone",j(t,1.2,e),11051414,a,.6,o).add("plain",j(t-.1,n-1.2,e-.1),s,a,1.2+(n-1.2)/2,o);for(let l of[-1,1])i.add("wood",j(.25,n-1.2,.25),5913122,a+l*(t/2-.05),1.2+(n-1.2)/2,o+e/2),i.add("wood",j(.25,n-1.2,.25),5913122,a+l*(t/2-.05),1.2+(n-1.2)/2,o-e/2);i.add("wood",j(t+.1,.25,e+.1),5913122,a,n,o).add("wood",j(t+.1,.22,.22),5913122,a,1.25,o+e/2+.02),i.add("roof",Te(Math.max(t,e)*.78,2.6,4),r,a,n+1.3,o,0,Math.PI/4,0,t/Math.max(t,e)*1.05,1,e/Math.max(t,e)*1.05)}function $1(i,t){for(let[e,n,s]of t){let r=new Tt(j(.7,.9,.08),Mc);r.position.set(e,n,s),i.add(r)}}function Z1(i){let t=i.l,e=new Yi,n=null,s=null,r=[];switch(i.kind){case"mine":{e.add("rockF",nn(3.4,1,.22,3,.7),9078140,0,1.2,-.5).add("plain",j(2.4,2.4,.4),1709586,0,1.3,2.6),e.add("wood",j(.35,2.9,.35),6964259,-1.35,1.45,2.8).add("wood",j(.35,2.9,.35),6964259,1.35,1.45,2.8).add("wood",j(3.2,.38,.45),6964259,0,2.9,2.8),e.add("metal",j(.12,.08,4),6974058,-.5,.05,4.2).add("metal",j(.12,.08,4),6974058,.5,.05,4.2).add("wood",j(1.5,.9,1.1),5917242,0,.75,4.6).add("metal",ie(.65,0),16762938,0,1.25,4.6,0,0,0,1,.5,.8);for(let o=0;o<Math.min(t,10);o++){let l=o*1.7,c=3.6+o%2*.6;e.add("metal",ie(.42+o*.03,0),16762938,Math.cos(l)*c,.3,Math.sin(l)*c*.6-.5)}break}case"armory":Wd(e,6,4.6,4,15260864,11022890),e.add("wood",j(1.4,2.2,.15),4862496,0,2.3,2.35),e.add("metal",j(2.2,.28,.28),3355443,0,3.4,2.45,0,0,.6).add("metal",j(2.2,.28,.28),3355443,0,3.4,2.45,0,0,-.6),r.push([-2,2.6,2.33],[2,2.6,2.33]),t>=10&&e.add("plain",j(6.3,.25,4.9),14857018,0,4.05),t>=25&&Wd(e,2.6,2.6,5.5,15260864,11022890,3.6,-1.6);break;case"barracks":Wd(e,7.5,4.2,3.6,14207144,3826368),e.add("wood",j(1.4,2,.15),3810324,0,2.2,2.15),r.push([-2.4,2.4,2.13],[2.4,2.4,2.13]);for(let o=0;o<Math.min(5,Math.ceil(t/6));o++)e.add("wood",Mt(.06,.06,4,4),5913114,-3+o*1.5,2,2.8).add("plain",j(.05,.8,1.1),3105488,-3+o*1.5,3.5,3.35);break;case"stable":e.add("wood",j(6.4,3.8,4.6),11026478,0,1.9).add("roof",Te(4.6,2.4,4),5913130,0,4.9,0,0,Math.PI/4,0,1,1,.8),e.add("plain",j(2.2,2.6,.15),15921128,0,1.3,2.32).add("plain",j(2.2,.2,.2),11026478,0,1.3,2.36,0,0,.85).add("plain",j(2.2,.2,.2),11026478,0,1.3,2.36,0,0,-.85);for(let o=0;o<6;o++)e.add("wood",j(.2,1.2,.2),9071162,-3.6+o*1.45,.6,3.8);e.add("wood",j(7.5,.15,.15),9071162,0,1,3.8);break;case"smith":e.add("stone",j(5.2,3,4.2),10130570,0,1.5).add("wood",j(5.6,.4,4.6),5913130,0,3.1).add("roof",Te(3.9,1.8,4),6974058,0,4.2,0,0,Math.PI/4,0,1,1,.8),e.add("stone",Mt(.7,.85,4,10),8025452,1.7,4.6,-1.1).add("metal",j(1.1,.6,.6),3355443,-1.7,.85,2.7).add("metal",j(.5,.6,.4),3355443,-1.7,.3,2.7),n=new Tt(j(2,1,.3),Ts(16742938,2)),n.position.set(.6,1.1,2.12);break;case"shrine":e.add("stone",Mt(2.6,3,.8,10),9407104,0,.4).add("stone",Mt(1.8,2.2,.6,10),11051930,0,1.1);for(let o=0;o<4;o++){let l=o*Math.PI/2+.78;e.add("stone",j(.55,3.4+t*.15,.55),10130827,Math.cos(l)*2,2.6,Math.sin(l)*2).add("crys",new Fn(.3,0),11565823,Math.cos(l)*2,4.5+t*.15,Math.sin(l)*2)}s=new Tt(new Fn(1.1,0),Ts(11565823,1.4+t*.1)),s.position.y=4.5+t*.1,s.scale.set(1,1.6,1);break}let a=new Ue;return Object.keys(e.g).length&&a.add(e.group()),n&&a.add(n),s&&(s.castShadow=!0,a.add(s)),$1(a,r),a.position.set(i.x,0,i.z),{g:a,tur:null,glow:n||s,spin:s}}function J1(i){let t=new Ue,e=new Yi;return i.kind==="king"?(e.add("stone",j(3.4,1,3.4),5909034,0,.5).add("plain",j(2.4,3.6,.5),13119530,0,2.8,-1.2).add("plain",j(2.4,1.2,2.4),13119530,0,1.6).add("metal",Te(.5,1,4),16765498,-1,4.8,-1.2).add("metal",Te(.5,1,4),16765498,1,4.8,-1.2).add("metal",Te(.5,1.2,4),16765498,0,5,-1.2),t.add(e.group()),t.position.set(i.x,0,i.z-5)):(e.add("wood",Mt(.13,.13,7,6),8018490,0,3.5).add("plain",j(2.6,1.6,.08),3105488,1.35,6,0).add("plain",j(2.6,.2,.1),16765498,1.35,5.2,0).add("metal",ie(.25,0),16765498,0,7.1).add("rockF",nn(.8,0,.3,2),9078140,0,.3),t.add(e.group()),t.position.set(i.x+4,0,i.z-2)),{g:t,tur:null}}var Qd="";function K1(i){let t=[];for(let n of m.pads){let s=ri(n),r=xo.get(n.id);if((s||n.l>0)&&(t.push([n.dx,n.dz]),n.kind!=="expand"&&n.kind!=="king"&&t.push([n.x,n.z])),!s&&!r)continue;r=q1(n);let a=n.l>0||n.kind==="expand"||n.kind==="king";r.decal.visible=s&&(n.l<Dn(n)||n.kind!=="expand");let o=s||n.l>0?n.kind+n.l+(s?"v":""):"";if(o!==r.bkey&&(r.bkey=o,r.build&&(Me.remove(r.build.g),r.build=null),a&&(s||n.l>0)&&!(n.kind==="expand"&&!s)&&!(n.kind==="king"&&!s)&&(r.build=n.kind==="tower"?Y1(n):n.kind==="expand"||n.kind==="king"?J1(n):Z1(n),Me.add(r.build.g),r.pop=1)),r.build){if(r.pop>0){r.pop=Math.max(0,r.pop-.05);let g=1+Math.sin(r.pop*Math.PI)*.25;r.build.g.scale.set(g,1+Math.sin(r.pop*Math.PI)*.35,g)}if(r.build.tur&&n.kind==="tower"&&(r.build.tur.rotation.y=-n.ang),r.build.glow){let g=r.build.glow;n.tt==="flame"?g.scale.setScalar(.85+Math.sin(i*20+n.id)*.1+(n.fire>0?.3:0)):g.rotation.y=i*1.5}r.build.spin&&(r.build.spin.position.y=4.5+n.l*.1+Math.sin(i*2)*.4)}if(!r.decal.visible)continue;let l=n.l>=Dn(n),c=Ei(n),h=m.S.coins>=c-n.paid,u=n.l+":"+c+":"+(h?1:0)+":"+Math.round(n.paid/Math.max(1,c)*20)+":"+(l?1:0);u!==r.key&&(r.key=u,X1(r,n));let f=m.curPad===n?1.12+Math.sin(i*10)*.03:h&&!l?1+Math.sin(i*4+n.id)*.04:1;r.decal.scale.set(f,f,f)}let e=t.length+":"+m.S.ring;e!==Qd&&(Qd=e,qm(t))}function t0(){for(let[,i]of xo)Me.remove(i.decal),i.build&&Me.remove(i.build.g);xo.clear(),jd="",rf="",Qd="",sf(),gc=_e[m.S.ring],bc()}var la=[],mc=[],ca=[],ha=[];function yc(i,t,e,n,s,r,a,o,l,c=22){la.length>=1e3&&la.shift(),la.push({x:i,y:t,z:e,vx:n,vy:s,vz:r,col:new _i(a),size:o,life:l,max:l,grav:c,rot:Math.random()*6})}function ni(i,t,e,n,s,r,a=.3,o=6){for(let l=0;l<s;l++){let c=Math.random()*6.28,h=r*(.3+Math.random()*.7);yc(i,t,e,Math.cos(c)*h,o+Math.random()*r*.7,Math.sin(c)*h,n,a*(.6+Math.random()*.8),.4+Math.random()*.5)}}function Xd(i,t,e,n=40){let s=[16730698,16765498,4903167,8060762,16743136,16777215];for(let r=0;r<n;r++){let a=Math.random()*6.28,o=4+Math.random()*9;yc(i,t,e,Math.cos(a)*o,10+Math.random()*10,Math.sin(a)*o,s[r%s.length],.35,1.2+Math.random()*.6,18)}}function Ms(i,t,e,n,s,r=.25){mc.push({x:i,y:t,z:e,col:new _i(n),r:s,life:r,max:r})}function ln(i,t,e,n,s=.45,r=.3){let a=vc.find(o=>o.life<=0)||vc[0];a.life=s,a.max=s,a.r=e,a.m.material.color.set(n),a.m.position.set(i,r,t),a.m.visible=!0}function qd(i,t,e,n,s,r,a,o,l=.09){let c=_c.find(v=>v.life<=0)||_c[0];c.life=l,c.max=l;let h=c.m;h.material.color.set(a),h.position.set(i,t,e);let u=n-i,d=s-t,f=r-e,g=Math.hypot(u,d,f);h.scale.set(g,o,o),h.quaternion.setFromUnitVectors(Km,Ss.set(u/g,d/g,f/g)),h.visible=!0}function j1(i){let t=i.sz*1.35,e=i.boss?14:4+Math.floor(Math.random()*3),n=new _i(i.col);for(let s=0;s<e;s++){ca.length>340&&ca.shift();let r=Math.random()*6.28,a=4+Math.random()*6;ca.push({x:i.x,y:i.y+t*(.6+Math.random()*1.4),z:i.z,vx:Math.cos(r)*a,vy:7+Math.random()*7,vz:Math.sin(r)*a,rx:Math.random()*6,ry:Math.random()*6,wr:(Math.random()-.5)*18,s:t*(.5+Math.random()*.6),life:1.6+Math.random()*.6,col:s%4===3?new _i(5025838):n.clone().multiplyScalar(.8+Math.random()*.3)})}ha.length>200&&ha.shift(),ha.push({x:i.x+(Math.random()-.5),z:i.z+(Math.random()-.5),r:t*(1.1+Math.random()*.6)*(i.boss?2.5:1),life:5,col:new _i(14704666).multiplyScalar(.7+Math.random()*.2),rot:Math.random()*6}),ni(i.x,i.y+t,i.z,16752704,6,8,.18,6)}var Xi=0,Q1=0;function e0(i){for(let[t,e]of i)switch(t){case"kill":j1(e),ni(e.x,e.y+e.sz*2.4,e.z,5025838,e.boss?20:3,7,.22),e.boss&&(Ms(e.x,3,e.z,16756810,10,.5),ln(e.x,e.z,18,16765498,.8),Xi=.6);break;case"hit":ni(e.x,e.y,e.z,e.col,2,6,.18,3);break;case"explode":Ms(e.x,1.2,e.z,e.col,e.r*.6,e.small?.15:.28),ln(e.x,e.z,e.r,e.col,.4),ni(e.x,.8,e.z,e.col,e.small?4:12,e.r*1.6,.35),e.small||ni(e.x,.8,e.z,5592405,6,e.r,.5,4);break;case"frost":ln(e.x,e.z,e.r,10479871,.35),ni(e.x,1.5,e.z,13628671,6,8,.25);break;case"beam":{let n=e.x1+Math.cos(e.a)*e.len,s=e.z1+Math.sin(e.a)*e.len;qd(e.x1,e.y,e.z1,n,e.y-1.2,s,e.col,e.w);break}case"bolt":{let n=e.pts;for(let s=0;s<n.length-1;s++){let r=n[s],a=n[s+1],o=(r[0]+a[0])/2+(Math.random()-.5)*2,l=(r[1]+a[1])/2+Math.random()*2,c=(r[2]+a[2])/2+(Math.random()-.5)*2;qd(r[0],r[1],r[2],o,l,c,16773754,.18,.14),qd(o,l,c,a[0],a[1],a[2],16773754,.18,.14),Ms(a[0],a[1],a[2],16773754,1,.12)}break}case"heal":ln(e.x,e.z,9,12618495,.6);break;case"levelup":{let n=e.pad,s=n.kind==="expand"||n.kind==="king"?n.dx:n.x,r=n.kind==="expand"||n.kind==="king"?n.dz:n.z;Xd(s,4,r,n.kind==="expand"?90:45),ln(n.dx,n.dz,7,16765498,.6),Ms(n.dx,1,n.dz,16769658,2.2,.25),n.kind==="stable"&&bc(),n.kind==="castle"&&sf();break}case"coin":Q1=.15;break;case"chest":Xd(e.x,2,e.z,30),Ms(e.x,1.5,e.z,16769658,3,.3),ln(e.x,e.z,6,16765498,.5);break;case"storm":ln(e.x,e.z,20,10475775,.7);break;case"castleHurt":Xi=Math.max(Xi,.25);break;case"heroHurt":Ms(m.hero.x,3,m.hero.z,16726586,1.5,.12);break;case"heroDown":ni(m.hero.x,2,m.hero.z,16726586,20,10);break;case"soldierDown":ni(e.x,1,e.z,9083568,8,6);break;case"shoot":(e.k==="cannon"||e.k==="rocket"||e.k==="musket")&&ni(e.x,6,e.z,14540253,3,3,.45,3);break;case"charge":ln(m.hero.x,m.hero.z,4,16765498,.3);break;case"slam":ln(e.x,e.z,e.r,16756810,.55),ln(e.x,e.z,e.r*.6,16777215,.35),Ms(e.x,1,e.z,16760954,e.r*.5,.25),ni(e.x,.5,e.z,10127978,26,14,.45,8),Xi=Math.max(Xi,.35);break;case"cry":ln(e.x,e.z,14,16738858,.7),ln(e.x,e.z,22,16765498,.9);break;case"bossFan":ln(e.x,e.z,10,8060746,.4);break;case"summon":ln(e.x,e.z,6,12618495,.5),ni(e.x,1,e.z,9067050,14,8,.4);break;case"loot":Ms(m.hero.x,3,m.hero.z,dn[e.it.r].hex,2.2,.3);break;case"hlevel":Xd(m.hero.x,6,m.hero.z,60),ln(m.hero.x,m.hero.z,10,4903167,.8);break}}var uo=0,fo=30,Yd=0,gc=_e[1];function gi(i,t,e,n,s,r,a,o){kn.setFromEuler(oa.set(0,r,0)),vi.set(a,o===void 0?a:o,a),cn.compose(Ss.set(e,n,s),kn,vi),i.setMatrixAt(t,cn)}function xi(i,t,e,n,s,r,a,o,l){vi.set(a,o,l),cn.compose(Ss.set(e,n,s),r,vi),i.setMatrixAt(t,cn)}var tb=new vn,eb=new Cs;function dc(i,t,e){let n=Math.hypot(i,t,e)||1;return tb.setFromUnitVectors(Km,eb.set(i/n,t/n,e/n))}var Be=(i,t)=>{i.count=t,i.instanceMatrix.needsUpdate=!0,i.instanceColor&&(i.instanceColor.needsUpdate=!0)},nb=1;function ib(i,t){let e=Math.hypot(i,t);for(let n=1;n<=ke;n++)if(e<_e[n])return n;return ke}function n0(i,t,e){let n=m.hero,s=_e[m.S.ring];gc+=(s-gc)*Math.min(1,i*1.2);let r=window.innerWidth<window.innerHeight,a=n.x,o=n.z;e==="title"&&(Yd+=i*.07,a=Math.cos(Yd)*26,o=Math.sin(Yd)*26+6),uo+=(a-uo)*Math.min(1,i*5),fo+=(o-fo)*Math.min(1,i*5);let l=(r?1.7:1.25)*nb*(e==="title"?.85:1),c=0,h=0;Xi>0&&(Xi-=i,c=(Math.random()-.5)*Xi*2,h=(Math.random()-.5)*Xi*2),qi.position.set(uo+c,50*l,fo+34*l+h),qi.lookAt(uo,0,fo-4);let u=Ym(i,t,uo,fo,m.tod,ib(n.x,n.z),gc,!!m.raid);Nm(jm,t),Mc.emissiveIntensity=.1+u.night*2.2,Zd.forEach((R,N)=>{R.rotation.y=Math.sin(t*3+N)*.35}),rf!=="m"+Xn("stable")&&bc(),V1(),Rn.visible=!n.dead;let d=n.moving?Math.abs(Math.sin(n.anim*13))*.3:Math.sin(t*2)*.03;if(Rn.position.set(n.x,d+(n.jy||0),n.z),Rn.rotation.y=-n.face,Rn.scale.setScalar(1.3),Rn.rotation.z=n.dashT>0?-.15:0,Jd.forEach((R,N)=>{R.rotation.z=n.moving?Math.sin(n.anim*13+(N===0||N===3?0:Math.PI))*.6:0}),As.rotation.y=-(n.aim-n.face),ws.visible=m.cryT>0&&!n.dead,ws.visible&&(ws.position.set(n.x,.3,n.z),ws.rotation.y=t*2,ws.material.opacity=.35+Math.sin(t*8)*.15),n.dashT>0)for(let R=0;R<3;R++)yc(n.x+(Math.random()-.5)*2,.6,n.z+(Math.random()-.5)*2,0,3,0,13153418,.5,.5,2);W1(),K1(t),F1(),B1(t);let f=m.guide&&m.guide.pad;f&&e==="play"&&m.S.coins>=m.guide.cost*.999&&m.curPad!==f?(ir.visible=!0,ir.position.set(f.dx,4.5+Math.abs(Math.sin(t*4))*1.5,f.dz),ir.rotation.y=t*2):ir.visible=!1;let g=0,v=0,x=0,p=0,b=0,E=0,_=0,D=0,T=0,C=qi.quaternion,P=new Cs(1,0,0).applyQuaternion(C);for(let R of m.enemies){if(g>=po)break;let N=R.sz*1.35,bt=R.air?Math.sin(R.anim*3)*.4:R.stunT>0?0:Math.abs(Math.sin(R.anim*11))*.22*N,Ot=(R.air?4.2:0)+bt,O=-R.face,K=R.hitT>0?1+R.hitT*2:1,ht=R.atk>0?R.atk*1.6:0,nt=R.stunT>0?Math.sin(t*20)*.25:0;kn.setFromEuler(oa.set(nt,O,-ht*.6+(R.windT>0?-.3:0))),vi.set(N/Math.sqrt(K),N*K,N/Math.sqrt(K)),cn.compose(Ss.set(R.x,Ot,R.z),kn,vi),ct.body.setMatrixAt(g,cn),ct.face.setMatrixAt(g,cn);let dt=tr.set(R.col||R.T.col);if(R.hitT>0?dt.setRGB(3,3,3):R.stunT>0?dt.lerp(new _i(16777088),.35):R.slowT>0?dt.multiply(new _i(.55,.85,1.6)):R.burnT>0&&dt.multiply(new _i(1.2,.6,.4)),ct.body.setColorAt(g,dt),!R.air)for(let Yt of[-1,1]){let kt=R.stunT>0?0:Math.sin(R.anim*11+(Yt>0?0:Math.PI))*.7;kn.setFromEuler(oa.set(0,O,kt)),cn.compose(Ss.set(R.x-Math.sin(R.face)*Yt*.28*N,bt+.5*N,R.z+Math.cos(R.face)*Yt*.28*N),kn,vi.set(N,N,N)),ct.leg.setMatrixAt(v++,cn)}let vt=Math.cos(R.face),Nt=Math.sin(R.face);if(R.T.helmet&&x<120&&gi(ct.helmet,x++,R.x,Ot+2.15*N,R.z,O,N),R.T.armor&&p<120&&(kn.setFromEuler(oa.set(0,O,0)),cn.compose(Ss.set(R.x+vt*.75*N,Ot+1.2*N,R.z+Nt*.75*N),kn,vi.set(N,N,N)),ct.shield.setMatrixAt(p++,cn)),R.air&&b<120&&gi(ct.rotor,b++,R.x,Ot+2.9*N,R.z,t*25+R.anim,N),R.T.boss&&E<20&&gi(ct.crown,E++,R.x,Ot+2.3*N,R.z,O,N*(R.k==="king"?1.3:1)),R.T.bomb&&_<80&&gi(ct.bomb,_++,R.x,Ot+2.6*N,R.z,O,N),R.T.split&&D<158)for(let Yt of[-1,1])gi(ct.mini,D,R.x+Math.sin(R.face)*Yt*.9*N,Ot,R.z-Math.cos(R.face)*Yt*.9*N,O,N*.55),ct.mini.setColorAt(D,tr.set(16754250)),D++;if(R.hp<R.max&&T<380){let Yt=R.T.boss?6:1.8*Math.max(.8,N),kt=Ot+(R.T.boss?3.4:3.1)*N+.4,ce=Math.max(0,R.hp/R.max);xi(ct.barBg,T,R.x,kt,R.z,C,Yt+.15,.32,1),xi(ct.barFg,T,R.x-P.x*(1-ce)*Yt/2,kt,R.z-P.z*(1-ce)*Yt/2,C,Yt*ce,.22,1),ct.barFg.setColorAt(T,tr.set(R.T.boss?16726586:ce>.5?8249434:16757306)),T++}g++}let w=Qe();if(!n.dead&&n.hp<w.maxhp){let R=n.hp/w.maxhp,N=2.6;xi(ct.barBg,T,n.x,7.6,n.z,C,N+.15,.36,1),xi(ct.barFg,T,n.x-P.x*(1-R)*N/2,7.6,n.z-P.z*(1-R)*N/2,C,N*R,.26,1),ct.barFg.setColorAt(T,tr.set(4903167)),T++}for(let R of m.soldiers){if(R.dead||R.hp>=R.max||T>=398)continue;let N=R.hp/R.max,bt=1.3;xi(ct.barBg,T,R.x,3.6,R.z,C,bt+.1,.24,1),xi(ct.barFg,T,R.x-P.x*(1-N)*bt/2,3.6,R.z-P.z*(1-N)*bt/2,C,bt*N,.16,1),ct.barFg.setColorAt(T,tr.set(4885247)),T++}Be(ct.body,g),Be(ct.face,g),Be(ct.leg,v),Be(ct.helmet,x),Be(ct.shield,p),Be(ct.rotor,b),Be(ct.crown,E),Be(ct.bomb,_),Be(ct.mini,D),Be(ct.barBg,T),Be(ct.barFg,T);let M=0;for(let R of m.drops){if(M>=500)break;gi(ct.coin,M++,R.x,R.y+.3,R.z,t*5+R.x,1.1)}Be(ct.coin,M),sb(t);let L=0,V=0,k=0,Y=0,et=0,q=(R,N,bt,Ot,O)=>{V>=700||(gi(ct.orb,V,N,bt,Ot,0,O),ct.orb.setColorAt(V,tr.set(R)),V++)};for(let R of m.proj)switch(R.k){case"arrow":case"bolt":case"tarrow":case"carrow":L<400&&xi(ct.arrow,L++,R.x,R.y,R.z,dc(R.vx||1,R.vy||0,R.vz||0),R.k==="bolt"?1.2:1,1,1);break;case"sarrow":R.st===1?L<400&&xi(ct.arrow,L++,R.x,R.y,R.z,dc(R.vx||1,R.vy||0,R.vz||0),.8,.8,.8):q(16769162,R.x,R.y,R.z,.16);break;case"storm":R.delay<=0&&L<400&&xi(ct.arrow,L++,R.x,R.y,R.z,dc(0,-1,.001),1.6,1.6,1.6);break;case"bullet":q(16769658,R.x,R.y,R.z,.18);break;case"pellet":q(16760906,R.x,R.y,R.z,.15);break;case"ice":q(9431295,R.x,R.y,R.z,.42);break;case"flame":q(16742938,R.x,R.y,R.z,.55+Math.random()*.2);break;case"shell":k<80&&gi(ct.shell,k++,R.x,R.y,R.z,0,R.big?.65:.45);break;case"rocket":case"missile":Y<120&&(xi(ct.rocket,Y++,R.x,R.y,R.z,dc(R.vx||1,R.vy||0,R.vz||0),1,1,1),q(16752698,R.x-(R.vx||0)*.03,R.y-(R.vy||0)*.03,R.z-(R.vz||0)*.03,.35),Math.random()<.5&&yc(R.x,R.y,R.z,0,1,0,12303291,.4,.5,-2));break}for(let R of m.eproj)et<200&&gi(ct.seed,et++,R.x,R.y,R.z,0,R.big?1.6:1);for(let R=mc.length-1;R>=0;R--){let N=mc[R];if(N.life-=i,N.life<=0){mc.splice(R,1);continue}let bt=N.life/N.max;q(tr.copy(N.col).multiplyScalar(bt).getHex(),N.x,N.y,N.z,N.r*(1.2-bt*.4))}Be(ct.arrow,L),Be(ct.orb,V),Be(ct.shell,k),Be(ct.rocket,Y),Be(ct.seed,et);let it=0;for(let R=la.length-1;R>=0;R--){let N=la[R];if(N.life-=i,N.life<=0){la.splice(R,1);continue}N.vy-=N.grav*i,N.x+=N.vx*i,N.y+=N.vy*i,N.z+=N.vz*i,N.y<.1&&(N.y=.1,N.vy*=-.3,N.vx*=.7,N.vz*=.7),N.rot+=i*8;let bt=N.size*Math.min(1,N.life/N.max*2);kn.setFromEuler(oa.set(N.rot,N.rot*.7,0)),cn.compose(Ss.set(N.x,N.y,N.z),kn,vi.set(bt,bt,bt)),ct.part.setMatrixAt(it,cn),ct.part.setColorAt(it,N.col),it++}Be(ct.part,it);let X=0;for(let R=ca.length-1;R>=0;R--){let N=ca[R];if(N.life-=i,N.life<=0){ca.splice(R,1);continue}N.vy-=30*i,N.x+=N.vx*i,N.y+=N.vy*i,N.z+=N.vz*i,N.rx+=N.wr*i,N.ry+=N.wr*.7*i,N.y<.2&&(N.y=.2,N.vy=Math.abs(N.vy)*.35,N.vx*=.6,N.vz*=.6,N.wr*=.6);let bt=N.s*Math.min(1,N.life*2);kn.setFromEuler(oa.set(N.rx,N.ry,0)),cn.compose(Ss.set(N.x,N.y,N.z),kn,vi.set(bt,bt,bt)),ct.chunk.setMatrixAt(X,cn),ct.chunk.setColorAt(X,N.col),X++}Be(ct.chunk,X);let lt=0;for(let R=ha.length-1;R>=0;R--){let N=ha[R];if(N.life-=i,N.life<=0){ha.splice(R,1);continue}let bt=N.r*Math.min(1,N.life/1.5)*Math.min(1,(5-N.life)*8+.3);gi(ct.splat,lt,N.x,.07,N.z,N.rot,bt,1),ct.splat.setColorAt(lt,N.col),lt++}Be(ct.splat,lt);for(let R of vc){if(R.life<=0){R.m.visible=!1;continue}R.life-=i;let N=Math.max(0,R.life/R.max),bt=R.r*(1.15-N*.6);R.m.scale.set(bt,1,bt),R.m.material.opacity=N*.9}for(let R of _c){if(R.life<=0){R.m.visible=!1;continue}R.life-=i,R.m.material.opacity=Math.max(0,R.life/R.max)}Xm()}var $d=[],fc,Jm;function sb(i){for(fc||(fc=new Ye().add(j(2,1.2,1.4),9067050,0,.6).add(j(2.05,.6,1.45),10119738,0,1.45).add(j(.25,1.9,1.5),16765498,-.6,1,0).add(j(.25,1.9,1.5),16765498,.6,1,0).add(j(.35,.4,.1),16769658,0,1.1,.75).geo(),Jm=new Ye().add(j(2,1.2,1.4),14857018,0,.6).add(j(2.05,.6,1.45),15910986,0,1.45).add(j(.25,1.9,1.5),16777215,-.6,1,0).add(j(.25,1.9,1.5),16777215,.6,1,0).add(j(.35,.4,.1),4903167,0,1.1,.75).geo());$d.length<m.chests.length;){let t=new Tt(fc,xc);t.castShadow=!0;let e=new Tt(Mt(.9,.9,30,10,!0),new de({color:16769658,transparent:!0,opacity:.18,blending:gn,depthWrite:!1,toneMapped:!1}));e.position.y=15,t.add(e),Me.add(t),$d.push(t)}$d.forEach((t,e)=>{let n=m.chests[e];t.visible=!!n,n&&(t.geometry=n.gold?Jm:fc,t.position.set(n.x,Math.abs(Math.sin(i*3))*.4,n.z),t.rotation.y=i*.8)})}var pc=new Cs;function of(i,t,e){return pc.set(i,t,e).project(qi),{x:(pc.x+1)/2*window.innerWidth,y:(1-pc.y)/2*window.innerHeight,behind:pc.z>1}}var lf=6.6;function ab(i,t,e,n){let s=new Vi(i,t),r=s.attributes.position;for(let a=0;a<r.count;a++){let o=r.getX(a),l=r.getY(a),c=r.getZ(a),h=1+Math.sin(o*1.7+n)*Math.sin(l*2.1+n)*Math.sin(c*1.9)*e;r.setXYZ(a,o*h,l*h,c*h)}return s.computeVertexNormals(),s}function s0(i,t,e){let n=new Yr,s=new Ze(55,innerWidth/innerHeight,.5,3e3);n.fog=new kl(2757184,.0035);let r=new Tt(new ds(1500,48,24),new Ee({side:qe,depthWrite:!1,fog:!1,uniforms:{T:{value:0}},vertexShader:"varying vec3 vD; void main(){ vD=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`uniform float T; varying vec3 vD; float h(vec3 p){return fract(sin(dot(p,vec3(12.9898,78.233,45.164)))*43758.5453);}
      float n(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
      void main(){ vec3 d=vD; float a=n(d*3.0+vec3(T*0.05,0,0))*0.6+n(d*7.0-vec3(0,T*0.04,0))*0.4;
        vec3 c=mix(vec3(0.05,0.02,0.12),vec3(0.35,0.08,0.45),smoothstep(0.3,0.8,a)); c=mix(c,vec3(1.0,0.45,0.15),smoothstep(0.62,0.95,a)*smoothstep(-0.2,0.4,d.y)*0.7);
        c=mix(c,vec3(0.1,0.6,0.7),smoothstep(0.7,1.0,n(d*5.0+vec3(5.0)))*0.5); c+=vec3(step(0.996,h(floor(d*400.0))))*(0.6+0.4*sin(T*3.0+h(floor(d*400.0))*50.0));
        gl_FragColor=vec4(c,1.0); }`}));n.add(r),n.add(new Kr(16756991,3153984,1.2));let a=new fs(16756848,3);a.position.set(-200,120,-300),n.add(a);let o=[[0,0],[.2,.1],[.45,.6],[.62,1.2],[.66,1.6],[.55,1.92],[.3,2.05],[0,2.1]].map(O=>new rt(O[0],O[1])),l=new Ue,c=new Tt(new Zs(o,48),new fe({color:16742938,emissive:16734720,emissiveIntensity:.9,roughness:.5}));c.scale.setScalar(110),c.rotation.z=Math.PI,l.add(c);for(let O=-1;O<=1;O++){let K=new Tt(new di(18,120,6),new fe({color:3850282,emissive:1736720,emissiveIntensity:.8}));K.position.set(O*25,-260,0),K.rotation.z=Math.PI+O*.4,l.add(K)}for(let O of[-1,1]){let K=new Tt(new ds(16,20,12),new de({color:16777215}));K.position.set(O*26,-60,66),l.add(K);let ht=new Tt(new ds(8,16,10),new de({color:2228224}));ht.position.set(O*24,-60,80),l.add(ht);let nt=new Tt(new En(40,7,6),new de({color:3803648}));nt.position.set(O*26,-36,74),nt.rotation.z=O*.45,l.add(nt)}l.position.set(120,520,-1100),n.add(l);let h=new Vl(new eo({map:i0("#ffb060"),color:16747066,blending:gn,depthWrite:!1,transparent:!0,fog:!1}));h.scale.set(900,900,1),h.position.copy(l.position).add(new I(0,-120,-60)),n.add(h);let u=[],d=new fe({color:8022666,roughness:.9,flatShading:!0}),f=new fe({color:6998858,roughness:.8,flatShading:!0}),g=new fe({color:3842138,flatShading:!0}),v=new fe({color:10124031,emissive:8014591,emissiveIntensity:2.2,flatShading:!0}),x=[[0,0,0,30],[-90,30,-120,18],[80,-20,-160,22],[-60,-40,60,14],[110,40,-40,12],[-140,10,-260,26],[40,70,-320,20]];x.forEach(([O,K,ht,nt],dt)=>{let vt=new Ue,Nt=new Tt(ab(1,1,.25,dt),d);Nt.scale.set(nt,nt*1.3,nt),Nt.position.y=-nt*.9,Nt.geometry=new di(1,2,9,3),Nt.rotation.x=Math.PI,Nt.scale.set(nt,nt*.9,nt);let Yt=new Tt(new ui(nt,nt*.95,nt*.15,18),f);vt.add(Nt,Yt);for(let ce=0;ce<4+nt/4;ce++){let F=Math.random()*6.28,sn=Math.random()*nt*.7,$t=new Tt(new di(nt*.12,nt*.4,7),g);$t.position.set(Math.cos(F)*sn,nt*.25,Math.sin(F)*sn),vt.add($t)}let kt=new Tt(new Fn(nt*.18,0),v);kt.position.set(nt*.5,nt*.4,0),kt.scale.y=2,vt.add(kt),vt.position.set(O,K,ht),n.add(vt),u.push({g:vt,y:K,ph:dt,c:kt})});let p=new fe({color:14209220,roughness:.8,flatShading:!0}),b=new fe({color:3828432,flatShading:!0}),E=new Ue;E.add(vo(new En(10,14,10),p,0,9,0)),E.add(vo(new di(8,8,4),b,0,20,0,Math.PI/4));for(let[O,K]of[[-9,-9],[9,-9],[-9,9],[9,9]])E.add(vo(new ui(2.6,3,14,12),p,O,7,K)),E.add(vo(new di(3.4,6,12),b,O,17,K));let _=new de({color:16765056});for(let[O,K]of[[-2,10],[2,10],[0,6]])E.add(vo(new En(1.2,2,.2),_,O,K,5.05));u[0].g.add(E);let D=2600,T=new Float32Array(D*3),C=new Float32Array(D*3),P=[];for(let O=0;O<D;O++){let K=O<900,ht=x[O%4],nt=Math.random()*6.28;P.push(K?{wf:K,x:ht[0]+Math.cos(nt)*ht[3],z:ht[2]+Math.sin(nt)*ht[3]*.3+ht[3]*.7,y0:ht[1],y:ht[1]-Math.random()*120,s:30+Math.random()*30}:{wf:K,r:40+Math.random()*220,a:Math.random()*6.28,y:-60+Math.random()*200,s:.05+Math.random()*.2});let dt=K?new ut(12577023):new ut().setHSL(Math.random()<.5?.08:.78,1,.65);C.set([dt.r,dt.g,dt.b],O*3)}let w=new Ce;w.setAttribute("position",new Re(T,3)),w.setAttribute("color",new Re(C,3));let M=new Gl(w,new no({size:2.2,vertexColors:!0,map:i0("#ffffff"),transparent:!0,depthWrite:!1,blending:gn}));n.add(M);let L=new $r([new I(-260,160,-520),new I(-120,80,-260),new I(40,40,-130),new I(90,30,40),new I(20,28,75)]),V=new $r([new I(120,300,-1100),new I(0,60,-400),new I(0,10,-60),new I(0,12,0),new I(0,14,0)]),k=null;t&&(k=new ta(i),k.addPass(new ea(n,s)),k.addPass(new xs(new rt(innerWidth,innerHeight),.9,.7,.55)),k.addPass(new na));let Y=document.getElementById("introTitle"),et=document.getElementById("introSkip"),q=document.getElementById("introFade");Y.classList.remove("show"),q.style.opacity=0,document.getElementById("intro").classList.remove("hidden");let it=0,X=performance.now(),lt=!1,R,N=()=>{lt||(lt=!0,cancelAnimationFrame(R),q.style.opacity=1,setTimeout(()=>{document.getElementById("intro").classList.add("hidden"),n.traverse(O=>{O.geometry&&O.geometry.dispose()}),k&&k.dispose(),e()},350))};et.onclick=N,document.getElementById("intro").onpointerdown=O=>{it>.6&&N()};let bt=new I;function Ot(O){let K=Math.min(.05,(O-X)/1e3);X=O,it+=K;let ht=Math.min(1,it/(lf-.6)),nt=ht<.5?2*ht*ht:1-Math.pow(-2*ht+2,2)/2;s.position.copy(L.getPoint(nt)),s.lookAt(V.getPoint(nt)),s.aspect=innerWidth/innerHeight,s.updateProjectionMatrix(),r.material.uniforms.T.value=it,l.rotation.y=Math.sin(it*.5)*.2,l.position.y=520+Math.sin(it)*10,u.forEach(dt=>{dt.g.position.y=dt.y+Math.sin(it*.8+dt.ph)*4,dt.c.rotation.y=it*2});for(let dt=0;dt<D;dt++){let vt=P[dt];vt.wf?(vt.y-=vt.s*K,vt.y<vt.y0-140&&(vt.y=vt.y0),T[dt*3]=vt.x,T[dt*3+1]=vt.y,T[dt*3+2]=vt.z):(vt.a+=vt.s*K,T[dt*3]=Math.cos(vt.a)*vt.r,T[dt*3+1]=vt.y+Math.sin(it+dt)*3,T[dt*3+2]=Math.sin(vt.a)*vt.r-120)}if(w.attributes.position.needsUpdate=!0,it>lf-2.2&&Y.classList.add("show"),k?(k.setSize(innerWidth,innerHeight),k.render()):i.render(n,s),it>=lf){N();return}R=requestAnimationFrame(Ot)}R=requestAnimationFrame(Ot)}function vo(i,t,e,n,s,r=0){let a=new Tt(i,t);return a.position.set(e,n,s),a.rotation.y=r,a}function i0(i){let t=document.createElement("canvas");t.width=t.height=64;let e=t.getContext("2d"),n=e.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,i),n.addColorStop(.3,i+"aa"),n.addColorStop(1,i+"00"),e.fillStyle=n,e.fillRect(0,0,64,64);let s=new us(t);return s.colorSpace=We,s}var Ve,_o,Is,da,r0=null,cf=0,On=0,uf="calm",ob=92,Sc=60/ob/2,a0={calm:[[50,53,57],[48,52,55],[46,50,53],[48,52,55]],battle:[[50,53,57],[46,50,53],[48,52,55],[45,49,52]]},o0=[62,64,65,67,69,71,72,74,76,77,79],wc=i=>440*Math.pow(2,(i-69)/12);function l0(i,t,e){return Ve=i,_o=Ve.createGain(),_o.gain.value=1,_o.connect(Ve.destination),Is=Ve.createGain(),Is.gain.value=t,Is.connect(_o),da=Ve.createGain(),da.gain.value=e,da.connect(_o),{sfxGain:da}}function c0(i,t){Is&&(Is.gain.value=i),da&&(da.gain.value=t)}function fa(i){uf=i}function Ec(i,t,e,n,s,r,a=.005){let o=Ve.createOscillator(),l=Ve.createGain(),c=Ve.createBiquadFilter();o.type=n,o.frequency.value=i,c.type="lowpass",c.frequency.value=r,l.gain.setValueAtTime(1e-4,t),l.gain.exponentialRampToValueAtTime(s,t+a),l.gain.exponentialRampToValueAtTime(1e-4,t+e),o.connect(c),c.connect(l),l.connect(Is),o.start(t),o.stop(t+e+.05)}function yo(i,t,e){if(t){let n=Ve.createOscillator(),s=Ve.createGain();n.frequency.setValueAtTime(110,i),n.frequency.exponentialRampToValueAtTime(40,i+.18),s.gain.setValueAtTime(e,i),s.gain.exponentialRampToValueAtTime(1e-4,i+.25),n.connect(s),s.connect(Is),n.start(i),n.stop(i+.3)}else{let n=Ve.createBufferSource(),s=Ve.createBuffer(1,Ve.sampleRate*.12,Ve.sampleRate),r=s.getChannelData(0);for(let l=0;l<r.length;l++)r[l]=(Math.random()*2-1)*(1-l/r.length);n.buffer=s;let a=Ve.createBiquadFilter();a.type="bandpass",a.frequency.value=1800;let o=Ve.createGain();o.gain.value=e,n.connect(a),a.connect(o),o.connect(Is),n.start(i)}}var hf=4;function lb(){for(;On<Ve.currentTime+.25;){let i=cf%32,t=Math.floor(cf/8)%4,e=a0[uf]||a0.calm,n=e[t],s=uf==="battle";if(i%8===0)for(let a of n)Ec(wc(a),On,Sc*8.5,"sawtooth",s?.022:.016,900,.4);let r=[0,1,2,1,0,2,1,2][i%8];Ec(wc(n[r]+12),On,.35,"triangle",.05,2600),i%4===0&&Ec(wc(n[0]-12),On,Sc*3.5,"triangle",.07,600),i%2===0&&Math.random()<(s?.7:.5)&&(hf=Math.max(0,Math.min(o0.length-1,hf+[-2,-1,-1,0,1,1,2][Math.floor(Math.random()*7)])),Ec(wc(o0[hf]+12),On,Sc*1.8,"sine",.035,3e3,.05)),s?(i%4===0&&yo(On,!0,.18),i%4===2&&yo(On,!1,.05),i%8===7&&yo(On,!0,.1)):(i%8===0&&yo(On,!0,.09),i%8===4&&yo(On,!1,.025)),On+=Sc,cf++}}function h0(){!Ve||r0||(On=Ve.currentTime+.1,r0=setInterval(lb,80))}var Z=i=>document.getElementById(i),vf="angryCarrots3d_save",x0="angryCarrots3d_settings",ge="boot",oe=i=>af(i),le={quality:"high",music:.5,sfx:.8,manualAim:!1,autoEquip:!0,intro:!0};try{Object.assign(le,JSON.parse(localStorage.getItem(x0)||"{}"))}catch{}function pa(){try{localStorage.setItem(x0,JSON.stringify(le))}catch{}m.S&&Object.assign(m.S.set,{manualAim:le.manualAim,autoEquip:le.autoEquip}),c0(le.music,le.sfx)}var Ke=null,Fc=null,df={};function Mo(){if(Ke){Ke.state==="suspended"&&Ke.resume();return}try{Ke=new(window.AudioContext||window.webkitAudioContext),Fc=l0(Ke,le.music,le.sfx).sfxGain,h0()}catch{Ke=null}}function Pe(i,t,e,n,s,r=0){let a=Ke.currentTime+r,o=Ke.createOscillator(),l=Ke.createGain();o.type=n,o.frequency.setValueAtTime(i,a),o.frequency.exponentialRampToValueAtTime(Math.max(20,t),a+e),l.gain.setValueAtTime(s,a),l.gain.exponentialRampToValueAtTime(1e-4,a+e),o.connect(l),l.connect(Fc),o.start(a),o.stop(a+e+.03)}function ma(i,t,e){let n=Ke.createBufferSource(),s=Ke.createBuffer(1,Ke.sampleRate*i,Ke.sampleRate),r=s.getChannelData(0);for(let l=0;l<r.length;l++)r[l]=(Math.random()*2-1)*Math.pow(1-l/r.length,2);n.buffer=s;let a=Ke.createBiquadFilter();a.type="lowpass",a.frequency.value=e;let o=Ke.createGain();o.gain.value=t,n.connect(a),a.connect(o),o.connect(Fc),n.start()}function me(i){if(!Ke||!Fc)return;let t=Ke.currentTime;if(!(df[i]&&t-df[i]<.07)){df[i]=t;try{switch(i){case"arrow":Pe(900,500,.05,"triangle",.03);break;case"gun":Pe(260,70,.08,"square",.03),ma(.06,.05,2e3);break;case"rocket":Pe(200,600,.25,"sawtooth",.03);break;case"laser":Pe(1600,400,.08,"sawtooth",.025);break;case"boom":Pe(140,40,.3,"sawtooth",.05),ma(.35,.12,700);break;case"zap":Pe(1800,300,.1,"sawtooth",.025);break;case"coin":Pe(1300,1900,.06,"sine",.04);break;case"pay":Pe(700+Math.random()*200,900,.04,"sine",.03);break;case"level":[523,659,784,1047].forEach((e,n)=>Pe(e,e*1.01,.18,"triangle",.06,n*.07));break;case"big":[392,523,659,784,1047,1319].forEach((e,n)=>Pe(e,e,.25,"triangle",.07,n*.09));break;case"hurt":Pe(160,60,.3,"square",.05);break;case"horn":Pe(220,200,.9,"sawtooth",.06),Pe(165,150,.9,"sawtooth",.05,.05);break;case"die":Pe(500,150,.08,"triangle",.02),ma(.08,.04,1200);break;case"quest":[659,784,988].forEach((e,n)=>Pe(e,e,.15,"sine",.06,n*.08));break;case"storm":Pe(300,1200,.4,"triangle",.06);break;case"lose":Pe(400,80,1,"sawtooth",.07);break;case"charge":Pe(180,420,.3,"sawtooth",.05),ma(.3,.08,900);break;case"slam":Pe(120,30,.45,"square",.07),ma(.5,.2,500);break;case"cry":[196,247,294].forEach((e,n)=>Pe(e,e*1.02,.6,"sawtooth",.05,n*.04));break;case"loot":[880,1175,1568].forEach((e,n)=>Pe(e,e,.2,"sine",.06,n*.06));break;case"thunder":ma(1.6,.25,300);break;case"tick":Pe(1200,1100,.03,"square",.02);break;case"combo":[784,988,1319].forEach((e,n)=>Pe(e,e,.14,"square",.035,n*.05));break}}catch{}}}pe.onThunder=()=>me("thunder");function ar(){try{let i=localStorage.getItem(vf);return i?JSON.parse(i):null}catch{return null}}var Nc=0;function Ls(i){try{localStorage.setItem(vf,sh())}catch{return Cn("\u26A0 Could not save"),!1}return Nc=0,Cn(i?"\u{1F4BE} Game saved! You continue from here if the castle falls.":"\u{1F4BE} Checkpoint saved",!i),!0}function zc(){return m.S&&!m.raid&&!m.kingActive&&m.castle.hp>ai().maxhp*.5&&!m.over}function Cn(i,t,e){let n=document.createElement("div");for(n.className="toast"+(t?" small":""),e&&(n.style.borderColor=e),n.innerHTML=i,Z("toasts").appendChild(n),setTimeout(()=>n.classList.add("out"),t?1800:2800),setTimeout(()=>n.remove(),t?2300:3300);Z("toasts").children.length>4;)Z("toasts").firstChild.remove()}var v0=[],Tc=0;function sr(i,t,e,n){v0.push({icon:i,title:t,sub:e,small:n})}function _0(i){if(Tc>0){Tc-=i,Tc<=0&&Z("banner").classList.remove("show");return}let t=v0.shift();if(!t)return;Z("bIcon").textContent=t.icon,Z("bTitle").textContent=t.title,Z("bSub").textContent=t.sub||"";let e=Z("banner");e.classList.toggle("small",!!t.small),e.classList.remove("show"),e.offsetWidth,e.classList.add("show"),Tc=t.small?1.8:3,me(t.small?"level":"big")}var Cc=0;function u0(i){Z("tip").textContent=i,Z("tip").classList.add("show"),Cc=6}var ga=[];function Ic(i,t,e,n,s){ga.length>45&&ga.shift().el.remove();let r=document.createElement("div");r.className="float "+(s||""),r.textContent=n,Z("floats").appendChild(r),ga.push({el:r,x:i,y:t,z:e,life:1.1,max:1.1})}function cb(i){for(let t=ga.length-1;t>=0;t--){let e=ga[t];if(e.life-=i,e.life<=0){e.el.remove(),ga.splice(t,1);continue}let n=of(e.x,e.y+(1-e.life/e.max)*3,e.z);e.el.style.transform=`translate(${n.x}px,${n.y}px) translate(-50%,-50%) scale(${.8+Math.min(1,(e.max-e.life)*6)*.35})`,e.el.style.opacity=Math.min(1,e.life*2.5)}}var Pc=0,ff=0,Ps=null;function hb(i){for(let[t,e]of i)switch(t){case"shoot":me(e.k==="arrow"||e.k==="bolt"?"arrow":e.k==="rocket"?"rocket":e.k==="laser"?"laser":e.k==="zap"?"zap":e.k==="cannon"?"boom":"gun");break;case"kill":me(e.boss?"boom":"die");break;case"explode":e.small||me("boom");break;case"coin":Pc+=e.v,me("coin");break;case"dmg":Ic(e.x,e.y,e.z,(e.crit?"\u{1F4A5}":"")+oe(e.v),e.crit?"crit":"dmg");break;case"levelup":{let n=e.pad;me("level"),Ic(n.dx,3,n.dz,n.kind==="expand"?"NEW LAND!":"LEVEL UP!","lvl");try{navigator.vibrate&&navigator.vibrate(25)}catch{}break}case"banner":sr(e.icon,e.title,e.sub,e.small);break;case"toast":Cn(e.text);break;case"tip":u0(e.text);break;case"mineTick":e.v>0&&Ic(e.pad.x,6,e.pad.z,"+"+oe(e.v),"gold");break;case"quest":me("quest"),Cn(`\u2705 <b>Quest done:</b> ${e.q.txt} &nbsp;+${oe(e.q.coins)}\u{1FA99} +${e.q.gems}\u{1F48E}`);break;case"chest":Cn(`\u{1F381} ${e.gold?"Golden chest":"Chest"}: +${oe(e.v)} coins${e.gold?" +3 \u{1F48E}":""}`,!0);break;case"raidWarn":me("horn"),Z("raidWarn").classList.add("show"),fa("battle");break;case"raidStart":me("horn"),Z("raidWarn").classList.add("show"),Ps=e.ang,fa("battle");break;case"raidEnd":Z("raidWarn").classList.remove("show"),Ps=null,fa("calm"),sr("\u{1F305}","Raid survived!","+10 \u{1F48E} and a golden chest by the castle");break;case"checkpoint":Ls(!1);break;case"heroHurt":me("hurt"),Z("hurtFx").classList.remove("on"),Z("hurtFx").offsetWidth,Z("hurtFx").classList.add("on");break;case"castleHurt":Z("castleBarWrap").classList.add("hit"),setTimeout(()=>Z("castleBarWrap").classList.remove("hit"),150);break;case"heroDown":u0("Your knight fell! Back in 4 seconds\u2026");break;case"storm":me("storm");break;case"charge":me("charge");break;case"slam":me("slam");break;case"cry":me("cry"),sr("\u{1F4EF}","WAR CRY!","+50% damage for you and your army",!0);break;case"combo":me("combo"),ub(e.n);break;case"hlevel":me("big"),sr("\u2B50","HERO LEVEL "+e.lvl+"!","+1 skill point. Open \u{1F392} Hero to spend it");break;case"loot":{let n=dn[e.it.r];me("loot"),Cn(`<span style="color:${n.col}">\u25C6 ${n.name}</span> ${e.it.name}`,e.it.r<3,n.col),e.it.r>=3&&sr(Ji.find(s=>s.id===e.it.slot).icon,n.name.toUpperCase()+" LOOT!",e.it.name,!0);break}case"equip":Cn("\u2B06 Equipped "+e.it.name,!0);break;case"defeat":me("lose"),_b();break;case"victory":sr("\u{1F451}","THE CARROT KING IS DEFEATED!","The kingdom is saved! +300 \u{1F48E}"),setTimeout(()=>$e("sVictory"),3200);break;case"finished":sr("\u{1F3C6}","KINGDOM 100% COMPLETE!","You are a legendary ruler!");break}}function ub(i){let t=Z("comboBig");t.textContent=i+" COMBO!",t.classList.remove("pop"),t.offsetWidth,t.classList.add("pop")}var pf=0,mf=0,bo=-1;function db(i){let t=i.l,e=t>=Dn(i),n=Object.assign({},i,{l:t+1}),s=r=>{let a=i.l;i.l=t+1;let o=r();return i.l=a,o};switch(i.kind){case"tower":{let r=Gn[i.tt],a=t?Pa(i):null,o=Pa(n);return{icon:r.icon,title:r.name,lvl:t?"Level "+t+" / 10":"Not built",eff:e?"Fully upgraded!":t?`Damage ${oe(a.dmg)} \u2192 ${oe(o.dmg)}`:`Build it! Damage ${oe(o.dmg)}, range ${o.range.toFixed(0)}${r.air?"":" (ground only)"}`}}case"mine":return{icon:"\u26CF\uFE0F",title:"Gold Mine",lvl:t?"Level "+t+" / 10":"Not built",eff:e?"Fully upgraded!":`Income ${pr(i).toFixed(1)}/s \u2192 ${pr(n).toFixed(1)}/s`};case"armory":{let r=qn(),a=Math.min(7,Math.floor((t+1)/5));return{icon:r.icon,title:"Armory \xB7 "+r.name,lvl:"Level "+(t+1)+" / 40",eff:e?"Ultimate weapon!":a!==r.tier?`Unlocks: ${ya[a].name}! ${ya[a].icon}`:"Weapon damage +30%"}}case"barracks":{let r=Yn(),a=s(Yn);return{icon:"\u2694\uFE0F",title:"Barracks",lvl:t?"Level "+t+" / 30":"Not built",eff:e?"Mighty army!":r.count?a.tier!==r.tier?`Upgrade army to ${Wn[a.tier].name}!`:`Army ${r.count} \u2192 ${a.count} ${Wn[a.tier].name}`:`Recruit ${a.count} ${Wn[a.tier].name} to ride with you`}}case"stable":return{icon:"\u{1F40E}",title:"Royal Stable",lvl:"Level "+t+" / 10",eff:e?"Golden Unicorn!":"+7% speed, bigger coin magnet"+([3,6,9].includes(t)?", NEW HORSE!":"")};case"smith":{let r=Qe(),a=s(Qe);return{icon:"\u{1F6E1}\uFE0F",title:"Blacksmith",lvl:"Level "+t+" / 15",eff:e?"Legendary armor!":`Knight health ${r.maxhp} \u2192 ${a.maxhp}`}}case"castle":{let r=ai(),a=s(ai);return{icon:"\u{1F3F0}",title:"Castle Walls",lvl:"Level "+t+" / 10",eff:e?"Unbreakable fortress!":`Castle health ${oe(r.maxhp)} \u2192 ${oe(a.maxhp)}`}}case"shrine":{let r=mr(),a=s(mr);return{icon:"\u26A1",title:"Storm Shrine",lvl:"Level "+t+" / 10",eff:e?"Storm mastered!":`Storm: ${r.n} \u2192 ${a.n} strikes, cooldown ${a.cd.toFixed(0)}s`}}case"expand":return{icon:"\u{1F6A9}",title:"Expand to "+un[i.ring+1].name,lvl:"Land "+(i.ring+1)+" / 8",eff:"New land with towers, mines, chests and a new boss"};case"king":return{icon:"\u{1F451}",title:"Carrot King's Throne",lvl:"Final battle",eff:"Stand here to summon the Carrot King!"}}}var y0=["charge","slam","cry","storm"];function fb(i){pf-=i,_0(i),cb(i),Cc>0&&(Cc-=i,Cc<=0&&Z("tip").classList.remove("show")),ff+=i,ff>.35&&(ff=0,Pc>0&&!m.hero.dead&&(Ic(m.hero.x,7.5,m.hero.z,"+"+oe(Pc),"gold"),Pc=0));for(let h of y0){let u=Math.max(0,uh(h)),d=Wo(h),f=Z("ab_"+h);f.style.setProperty("--p",u/d*360+"deg"),f.classList.toggle("ready",u<=0),f.querySelector("i").textContent=u>0?Math.ceil(u):""}let t=Z("combo");if(m.combo.n>=3?(t.classList.add("show"),Z("comboN").textContent="x"+m.combo.n,Z("comboBar").style.width=m.combo.t/2.6*100+"%",Z("comboMul").textContent="+"+Math.round((Ho()-1)*100)+"% coins"):t.classList.remove("show"),pf>0)return;pf=.1;let e=m.S,n=Math.floor(e.coins);if(n!==bo){if(n>bo&&bo>=0){let h=Z("coinPill");h.classList.remove("pulse"),h.offsetWidth,h.classList.add("pulse")}bo=n,Z("coinTxt").textContent=oe(n)}Z("gemTxt").textContent=oe(e.gems),Z("incTxt").textContent=m.income>0?"+"+m.income.toFixed(m.income<10?1:0)+"/s":"",Z("hLvl").textContent=e.hlvl,Z("avatar").style.setProperty("--p",e.xp/wa(e.hlvl)*360+"deg"),Z("spDot").classList.toggle("hidden",e.sp<=0);let s=$n();Z("progFill").style.width=s*100+"%",Z("progTxt").textContent=un[e.ring].name+" \xB7 "+(s*100).toFixed(1)+"%";let r=ai(),a=Math.max(0,m.castle.hp/r.maxhp);Z("castleFill").style.width=a*100+"%",Z("castleFill").className=a>.5?"":a>.25?"mid":"low",Z("castleTxt").textContent="\u{1F3F0} "+oe(m.castle.hp)+" / "+oe(r.maxhp);let o=pe.night>.5;Z("todIc").textContent=m.raid?"\u2694\uFE0F":o?"\u{1F319}":"\u2600\uFE0F",Z("todTxt").textContent=m.raid?"RAID!":"Raid in "+Math.ceil(m.raidT/60)+"m",Z("weatherIc").textContent={clear:"",rain:"\u{1F327}\uFE0F",storm:"\u26C8\uFE0F",snow:"\u2744\uFE0F",fog:"\u{1F32B}\uFE0F"}[pe.weather]||"",!m.raid&&m.raidT<20?Z("raidWarn").textContent="\u{1F319} Night raid in "+Math.ceil(m.raidT)+"s!":m.raid&&(Z("raidWarn").textContent="\u2694 NIGHT RAID! Defend the castle!"),Z("dailyDot").classList.toggle("hidden",hr().claimed),Z("spinDot").classList.toggle("hidden",!Ca());let l=e.quests.map(h=>{let u=Go(h);return`<div class="q"><div class="qt">${h.txt}</div><div class="qb"><i style="width:${u/h.n*100}%"></i></div><div class="qr">${oe(u)}/${oe(h.n)} \xB7 ${oe(h.coins)}\u{1FA99} ${h.gems}\u{1F48E}</div></div>`}).join("");Z("quests").dataset.h!==l&&(Z("quests").innerHTML=l,Z("quests").dataset.h=l);let c=m.curPad;if(c){let h=db(c),u=c.l>=Dn(c),d=Ei(c);Z("padCard").classList.remove("hidden"),Z("pcIcon").textContent=h.icon,Z("pcTitle").textContent=h.title,Z("pcLvl").textContent=h.lvl,Z("pcEff").textContent=h.eff,Z("pcFill").style.width=u?"100%":c.paid/Math.max(1,d)*100+"%",Z("pcCost").textContent=u?"MAX":c.kind==="king"?"FREE":oe(c.paid)+" / "+oe(d)+" \u{1FA99}",Z("pcHint").textContent=u?"":e.coins<1&&c.paid<d&&d>0?"Need more coins! Smash carrots \u{1F955}":"Paying\u2026"}else Z("padCard").classList.add("hidden");mf-=.1,mf<=0&&(mf=.3,pb())}function pb(){let i=Z("mini"),t=i.getContext("2d"),e=i.width,n=_e[m.S.ring]+6,s=e/2/n;t.clearRect(0,0,e,e),t.save(),t.beginPath(),t.arc(e/2,e/2,e/2-2,0,7),t.clip(),t.fillStyle="#0d1424",t.fillRect(0,0,e,e);for(let l=m.S.ring;l>=1;l--)t.fillStyle="#"+un[l].c1.toString(16).padStart(6,"0"),t.beginPath(),t.arc(e/2,e/2,_e[l]*s,0,7),t.fill();let r=(l,c)=>[e/2+l*s,e/2+c*s];t.fillStyle="#ddd",t.beginPath(),t.arc(e/2,e/2,9*s+1,0,7),t.fill();for(let l of m.pads){if(!ri(l)||l.l>=Dn(l))continue;let[c,h]=r(l.dx,l.dz);t.fillStyle=m.S.coins>=Ei(l)-l.paid?"#ffd23a":"rgba(255,255,255,.6)",t.fillRect(c-2,h-2,4,4)}for(let l of m.chests){let[c,h]=r(l.x,l.z);t.fillStyle="#ffb02a",t.beginPath(),t.arc(c,h,3,0,7),t.fill()}for(let l of m.loot){let[c,h]=r(l.x,l.z);t.fillStyle=dn[l.it.r].col,t.beginPath(),t.arc(c,h,3,0,7),t.fill()}t.fillStyle="#ff4a3a";for(let l of m.enemies){let[c,h]=r(l.x,l.z);t.fillRect(c-1.5,h-1.5,l.T.boss?6:3,l.T.boss?6:3)}let[a,o]=r(m.hero.x,m.hero.z);t.fillStyle="#4ad0ff",t.strokeStyle="#fff",t.lineWidth=2,t.beginPath(),t.arc(a,o,4.5,0,7),t.fill(),t.stroke(),t.restore(),t.strokeStyle="rgba(255,255,255,.6)",t.lineWidth=3,t.beginPath(),t.arc(e/2,e/2,e/2-2,0,7),t.stroke()}function d0(i,t,e,n,s){if(!n){i.style.display="none";return}let r=of(t,0,e),a=innerWidth,o=innerHeight;if(r.x>40&&r.x<a-40&&r.y>110&&r.y<o-60){i.style.display="none";return}let l=a/2,c=o/2,h=Math.atan2(r.y-c,r.x-l),u=Math.min((a/2-44)/Math.abs(Math.cos(h)||1e-6),(o/2-s)/Math.abs(Math.sin(h)||1e-6));i.style.display="block",i.style.transform=`translate(${l+Math.cos(h)*u}px,${c+Math.sin(h)*u}px) translate(-50%,-50%) rotate(${h}rad)`}function mb(){let i=m.guide&&m.guide.pad;d0(Z("guideEdge"),i?i.dx:0,i?i.dz:0,ge==="play"&&i&&m.S.coins>=m.guide.cost*.999&&m.curPad!==i,90),d0(Z("raidArrow"),Ps!==null?Math.cos(Ps)*120:0,Ps!==null?Math.sin(Ps)*120:0,Ps!==null&&ge==="play",140)}var _f=["sTitle","sMenu","sShop","sDefeat","sVictory","sHelp","sNew","sHero","sDaily","sSpin","sSettings","sOffline","sItem"],Ao=null;function $e(i,t){for(let e of _f)Z(e).classList.toggle("hidden",e!==i);Z("hud").classList.toggle("hidden",ge==="title"||ge==="boot"),i&&i!=="sTitle"&&ge==="play"&&(ge="paused"),Ao=t||(ge==="title"?"sTitle":"sMenu"),xa()}function rr(){for(let i of _f)Z(i).classList.add("hidden");Z("hud").classList.remove("hidden"),ge="play"}function M0(){Ao==="play"?rr():$e(Ao)}function xa(){document.querySelectorAll(".gemTxt").forEach(t=>t.textContent=oe(m.S.gems)),document.querySelectorAll(".coinTxt2").forEach(t=>t.textContent=oe(m.S.coins));let i=ar();Z("continueBtn").classList.toggle("hidden",!i),Z("newBtn").className=i?"btn grey":"btn green playBtn",Z("newBtn").textContent=i?"\u2728 New Kingdom":"\u25B6 PLAY",i&&(Z("continueSub").textContent=`${un[i.ring||1].name} \xB7 Hero Lv ${i.hlvl||1} \xB7 ${Bc(i.time||0)}`),Z("tDaily").classList.toggle("glow",!hr().claimed),Z("tSpin").classList.toggle("glow",Ca()),Z("tLvl").textContent="Lv "+m.S.hlvl,Z("tPower").textContent="\u2694 "+oe(Xc()+m.S.hlvl*10)}var Bc=i=>{i=Math.floor(i);let t=Math.floor(i/3600),e=Math.floor(i%3600/60);return t?`${t}h ${e}m`:`${e}m ${i%60}s`},Lc="gear";function yi(){document.querySelectorAll("#sHero .tab").forEach(n=>n.classList.toggle("on",n.dataset.t===Lc));let i=m.S,t=m.B,e=Z("heroBody");if(Lc==="gear"){let n='<div class="slots">'+Ji.map(r=>{let a=i.inv.find(o=>o.id===i.eq[r.id]);return`<div class="slot" data-id="${a?a.id:""}" style="${a?"border-color:"+dn[a.r].col:""}"><div class="si">${r.icon}</div><div class="sn">${a?a.name:r.name}</div></div>`}).join("")+"</div>";n+=`<div class="invHead"><b>Bag ${i.inv.length}/60</b><button class="mini" id="salvJunk">\u267B Salvage common/uncommon</button></div><div class="inv">`,n+=i.inv.slice().sort((r,a)=>a.r-r.r||Si(a)-Si(r)).map(r=>`<div class="it ${i.eq[r.slot]===r.id?"eq":""}" data-id="${r.id}" style="border-color:${dn[r.r].col};background:linear-gradient(180deg,${dn[r.r].col}33,rgba(0,0,0,.3))"><span>${Ji.find(a=>a.id===r.slot).icon}</span><small>${dn[r.r].name[0]}</small></div>`).join("")+"</div>",i.inv.length||(n+='<div class="sub">Loot drops from carrots, bosses and chests. Rarer items glow with a light beam.</div>'),e.innerHTML=n,e.querySelectorAll("[data-id]").forEach(r=>r.onclick=()=>{r.dataset.id&&gb(r.dataset.id)});let s=Z("salvJunk");s&&(s.onclick=()=>{let r=Wc();Cn(`\u267B Salvaged ${r.n} items for ${oe(r.v)} coins`),yi()})}else if(Lc==="skills"){let n=`<div class="spLine">Skill points: <b>${i.sp}</b> &nbsp;\xB7&nbsp; Hero level ${i.hlvl}<button class="mini" id="skReset">Reset</button></div><div class="trees">`;for(let s of["Ranger","Warrior","Lord"]){n+=`<div class="tree"><h4>${s} <small>${Ra(s)}</small></h4>`;for(let r of lr.filter(a=>a.tree===s)){let a=cr(r.id),o=zo(r),l=r.req&&Ra(s)<r.req;n+=`<button class="skill ${o?"can":""} ${l?"lock":""} ${a>=r.max?"max":""}" data-s="${r.id}"><span class="ski">${l?"\u{1F512}":r.icon}</span><b>${r.name}</b><small>${r.desc}</small><em>${a}/${r.max}</em></button>`}n+="</div>"}e.innerHTML=n+"</div>",e.querySelectorAll("[data-s]").forEach(s=>s.onclick=()=>{Yc(s.dataset.s)&&(me("level"),yi())}),Z("skReset").onclick=()=>{$c(),yi()}}else{let n=qn(),s=Qe(),r=Yn(),a=[["Weapon",n.name+" +"+n.sub],["Damage",oe(n.dmg)],["Fire rate",n.rate.toFixed(1)+"/s"],["Crit",t.crit.toFixed(0)+"% \xB7 x"+(1+t.critD/100).toFixed(1)],["Health",oe(s.maxhp)],["Speed",s.spd.toFixed(1)],["Magnet",s.mag.toFixed(0)],["Army",r.count?r.count+" "+Wn[r.tier].name:"None"],["Coin bonus","+"+(t.coin||0).toFixed(0)+"%"],["Tower bonus","+"+(t.tdmg||0).toFixed(0)+"%"],["Loot luck","+"+(t.luck||0).toFixed(0)+"%"],["Cooldowns","-"+(t.cdr||0).toFixed(0)+"%"],["Carrots smashed",i.st.kills.toLocaleString("en")],["Best combo",i.st.bestCombo],["Bosses",i.st.bosses],["Raids survived",i.st.raids],["Chests",i.st.chests],["Loot found",i.st.loot||0],["Play time",Bc(i.time)],["Kingdom",($n()*100).toFixed(1)+"%"]];e.innerHTML=`<div class="statsGrid">${a.map(o=>`<div><span>${o[0]}</span><b>${o[1]}</b></div>`).join("")}</div>`}}function gb(i){let t=m.S.inv.find(r=>r.id===i);if(!t)return;let e=dn[t.r],n=m.S.eq[t.slot]===t.id,s=m.S.inv.find(r=>r.id===m.S.eq[t.slot]);Z("itemBody").innerHTML=`<div class="itemCard" style="border-color:${e.col}"><div class="big">${Ji.find(r=>r.id===t.slot).icon}</div><div style="color:${e.col};font-weight:900">${e.name} \xB7 Item level ${t.lvl}</div><h3>${t.name}</h3>${Object.keys(t.st).map(r=>`<div class="afx">+${t.st[r]}% ${Us[r].name}</div>`).join("")}${s&&!n?`<div class="cmp">Score ${Si(t).toFixed(1)} vs equipped ${Si(s).toFixed(1)}</div>`:""}</div>`,Z("itEquip").classList.toggle("hidden",n),Z("itEquip").onclick=()=>{Gc(i),me("level"),$e("sHero",Ao==="sHero"?"play":Ao),yi()},Z("itSalv").textContent="\u267B Salvage (+"+oe(Aa(t))+")",Z("itSalv").onclick=()=>{No(i),$e("sHero","play"),yi()},Z("itBack").onclick=()=>{$e("sHero","play"),yi()},$e("sItem","sHero")}var So="deals";function wo(){document.querySelectorAll("#sShop .tab").forEach(n=>n.classList.toggle("on",n.dataset.t===So));let i=Kc(),t=Math.floor(i/36e5),e=Math.floor(i%36e5/6e4);Z("dealTimer").textContent=So==="deals"?`Limited deals refresh in ${t}h ${e}m`:So==="coins"?"Coin packs grow with your kingdom":"",Z("shopList").innerHTML=Po.filter(n=>n.tab===So).map(n=>{let s=n.once&&m.S.shop[n.id],r=n.timed&&m.S.shop[n.id]===Math.floor(Date.now()/(6*3600*1e3)),a=n.coinMin?` (\u2248${oe(Pn()*60*n.coinMin)} \u{1FA99})`:"",o=s?"OWNED":r?"BOUGHT":n.gemCost?"\u{1F48E} "+oe(n.gemCost):`<s>${n.price}</s> FREE`;return`<div class="sitem ${n.tag?"tagged":""}">${n.tag?`<div class="tag">${n.tag}</div>`:""}<div class="sic">${n.icon}</div><div class="sinf"><b>${n.name}</b><small>${n.desc}${a}</small></div><button data-b="${n.id}" ${s||r?"disabled":""}>${o}</button></div>`}).join(""),Z("shopList").querySelectorAll("[data-b]").forEach(n=>n.onclick=()=>{let s=jc(n.dataset.b);s&&s.ok?(me("big"),Cn("\u{1F6D2} "+s.msg)):s&&Cn("\u26A0 "+s.msg),wo(),xa()})}function Ac(){let i=hr();Z("dailyGrid").innerHTML=Io.map((t,e)=>{let n=e<i.day||i.claimed&&e===i.day,s=e===i.day&&!i.claimed,r=t.coins?oe(Pn()*60*t.coins)+" \u{1FA99}":t.gems?t.gems+" \u{1F48E}"+(t.item?"<br>+ Epic gear":""):t.spins+" spins";return`<div class="day ${n?"got":""} ${s?"cur":""} ${e===6?"d7":""}"><b>Day ${e+1}</b><div>${e===6?"\u{1F451}":t.gems?"\u{1F48E}":t.spins?"\u{1F3A1}":"\u{1FA99}"}</div><small>${r}</small>${n?"<em>\u2713</em>":""}</div>`}).join(""),Z("claimDaily").disabled=i.claimed,Z("claimDaily").textContent=i.claimed?"Come back tomorrow!":"Claim Day "+(i.day+1)}var Dc=0,Uc=!1;function b0(){let i=Z("wheel"),t=i.getContext("2d"),e=i.width,n=e/2-6,s=Ns.length;t.clearRect(0,0,e,e),t.save(),t.translate(e/2,e/2),t.rotate(Dc),Ns.forEach((r,a)=>{let o=a/s*Math.PI*2,l=(a+1)/s*Math.PI*2;t.beginPath(),t.moveTo(0,0),t.arc(0,0,n,o,l),t.closePath(),t.fillStyle=r.col,t.fill(),t.strokeStyle="#fff",t.lineWidth=3,t.stroke(),t.save(),t.rotate((o+l)/2),t.fillStyle="#1a1020",t.font="900 15px system-ui",t.textAlign="right",t.fillText(r.label,n-12,5),t.restore()}),t.restore(),t.beginPath(),t.arc(e/2,e/2,22,0,7),t.fillStyle="#fff",t.fill(),t.font="20px sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText("\u{1F955}",e/2,e/2+1)}function To(){b0();let i=Ca();Z("spinInfo").textContent=`Tokens: ${m.S.spin.tokens} \xB7 ${m.S.spin.lastFree!==xb()?"Free spin ready!":"Free spin used today"}`,Z("spinBtn").disabled=!i||Uc}var xb=()=>{let i=new Date;return i.getFullYear()*1e4+(i.getMonth()+1)*100+i.getDate()};function vb(){if(Uc)return;let i=Jc();if(!i)return;Uc=!0,To();let t=Ns.length,e=-Math.PI/2-(i.idx+.5)/t*Math.PI*2,n=Dc,s=e-Math.PI*2*6-(n-e)%(Math.PI*2),r=performance.now(),a=3800,o=-1,l=c=>{let h=Math.min(1,(c-r)/a),u=1-Math.pow(1-h,4);Dc=n+(s-n)*u,b0();let d=Math.floor(((-Dc-Math.PI/2)%(Math.PI*2)+Math.PI*4)%(Math.PI*2)/(Math.PI*2)*t);d!==o&&(o=d,me("tick")),h<1?requestAnimationFrame(l):(Uc=!1,me("big"),Z("spinInfo").textContent="\u{1F389} You won: "+i.got,setTimeout(To,1600),xa())};requestAnimationFrame(l)}function f0(){document.querySelectorAll("[data-q]").forEach(i=>i.classList.toggle("on",i.dataset.q===le.quality)),Z("volMusic").value=le.music*100,Z("volSfx").value=le.sfx*100,Z("tAim").checked=le.manualAim,Z("tEquip").checked=le.autoEquip,Z("tIntro").checked=le.intro,Z("codeMsg").textContent=""}function _b(){ge="over";let i=ar();Z("defeatSub").textContent=i?`Your last checkpoint: ${un[i.ring||1].name}, hero level ${i.hlvl||1}, ${Bc(i.time||0)} played.`:"No checkpoint yet. You will start a new kingdom.",setTimeout(()=>$e("sDefeat"),1200)}function Eo(i){Oo(i),Object.assign(m.S.set,{manualAim:le.manualAim,autoEquip:le.autoEquip}),t0(),bo=-1,Ps=null,Z("raidWarn").classList.remove("show"),fa("calm"),ge="play",rr(),Nc=0,i||Ls(!1);let t=Qc();t&&(Z("offTxt").textContent=`You were away for ${Bc(t.secs)}. Your gold mines earned:`,Z("offCoins").textContent=oe(t.coins)+" \u{1FA99}",gf=t.coins,$e("sOffline","play")),S0(),xa()}var gf=0;function S0(){Z("aimHint").classList.toggle("hidden",!le.manualAim)}function yb(){let i=(o,l)=>Z(o).addEventListener("click",c=>{Mo(),l(c)});i("continueBtn",()=>Eo(ar())),i("newBtn",()=>{ar()?$e("sNew","sTitle"):Eo(null)}),i("newYes",()=>Eo(null)),i("newNo",()=>$e("sTitle"));for(let[o,l,c]of[["tDaily","sDaily",Ac],["tSpin","sSpin",To],["tShop","sShop",wo],["tHero","sHero",yi],["tSettings","sSettings",f0],["tHelp","sHelp",null],["hShop","sShop",wo],["hHero","sHero",yi],["hDaily","sDaily",Ac],["hSpin","sSpin",To],["mShop","sShop",wo],["mHero","sHero",yi],["mDaily","sDaily",Ac],["mSpin","sSpin",To],["mSettings","sSettings",f0],["mHelp","sHelp",null]])i(o,()=>{let h=ge==="title"?"sTitle":o[0]==="h"?"play":"sMenu";$e(l,h),c&&c()});document.querySelectorAll(".backBtn").forEach(o=>o.addEventListener("click",()=>{Mo(),M0()})),i("menuBtn",()=>$e("sMenu","play")),i("resumeBtn",rr);let t=()=>{zc()?Ls(!0):Cn("\u26A0 Can't save during a raid or when the castle is badly damaged")};i("saveBtn",t),i("mSave",t),i("mQuit",()=>{zc()&&Ls(!1),ge="title",fa("calm"),$e("sTitle")}),i("loadCk",()=>Eo(ar())),i("victoryOk",rr),i("claimDaily",()=>{let o=Zc();o&&(me("big"),Cn("\u{1F381} Day "+(o.day+1)+": "+o.got.join(", ")),Ac(),xa())}),i("spinBtn",vb),i("offOk",()=>{m.S.coins+=gf,me("coin"),rr()}),i("offX2",()=>{m.S.coins+=gf*2,me("big"),rr()}),document.querySelectorAll("#sHero .tab").forEach(o=>o.onclick=()=>{Lc=o.dataset.t,yi()}),document.querySelectorAll("#sShop .tab").forEach(o=>o.onclick=()=>{So=o.dataset.t,wo()}),document.querySelectorAll("[data-q]").forEach(o=>o.onclick=()=>{le.quality!==o.dataset.q&&(le.quality=o.dataset.q,pa(),m.S&&ge!=="title"&&Ls(!1),Cn("Restarting with "+o.dataset.q+" graphics\u2026"),setTimeout(()=>location.reload(),600))}),Z("volMusic").oninput=o=>{le.music=o.target.value/100,pa()},Z("volSfx").oninput=o=>{le.sfx=o.target.value/100,pa()},Z("tAim").onchange=o=>{le.manualAim=o.target.checked,pa(),S0()},Z("tEquip").onchange=o=>{le.autoEquip=o.target.checked,pa()},Z("tIntro").onchange=o=>{le.intro=o.target.checked,pa()},i("codeGo",()=>{let o=hh(Z("codeIn").value);Z("codeMsg").textContent=o.msg,Z("codeMsg").className=o.ok?"ok":"bad",o.ok&&(me("big"),xa())}),Z("codeIn").addEventListener("keydown",o=>{o.key==="Enter"&&Z("codeGo").click()}),i("resetBtn",()=>{if(p0){try{localStorage.removeItem(vf)}catch{}location.reload()}else p0=!0,Z("resetBtn").textContent="Tap again to delete everything"});for(let o of y0)Z("ab_"+o).addEventListener("pointerdown",l=>{l.stopPropagation(),l.preventDefault(),Mo(),ge==="play"&&Fs(o)});let e=Z("c"),n={id:null,ox:0,oy:0},s={id:null,ox:0,oy:0};e.addEventListener("pointerdown",o=>{if(Mo(),ge==="play"){if(le.manualAim&&o.clientX>innerWidth*.5&&s.id===null){s.id=o.pointerId,s.ox=o.clientX,s.oy=o.clientY;try{e.setPointerCapture(o.pointerId)}catch{}Rc("joyA",s.ox,s.oy,0,0);return}if(n.id===null){n.id=o.pointerId,n.ox=o.clientX,n.oy=o.clientY;try{e.setPointerCapture(o.pointerId)}catch{}Rc("joy",n.ox,n.oy,0,0)}}}),e.addEventListener("pointermove",o=>{let l=o.pointerId===n.id?n:o.pointerId===s.id?s:null;if(!l)return;let c=o.clientX-l.ox,h=o.clientY-l.oy,u=Math.hypot(c,h),d=60;u>d&&(l.ox+=c/u*(u-d),l.oy+=h/u*(u-d),c=o.clientX-l.ox,h=o.clientY-l.oy);let f=c/d,g=h/d;Math.hypot(f,g)<.12&&(f=g=0),l===n?(m.joy.x=f,m.joy.z=g,Rc("joy",l.ox,l.oy,c,h)):(m.aimStick.x=f,m.aimStick.z=g,Rc("joyA",l.ox,l.oy,c,h))});let r=o=>{o.pointerId===n.id&&(n.id=null,m.joy.x=m.joy.z=0,Z("joy").style.display="none"),o.pointerId===s.id&&(s.id=null,m.aimStick.x=m.aimStick.z=0,Z("joyA").style.display="none")};e.addEventListener("pointerup",r),e.addEventListener("pointercancel",r);let a={};addEventListener("keydown",o=>{a[o.key.toLowerCase()]=!0,ge==="play"&&(o.key===" "&&Fs("storm"),o.key==="q"&&Fs("charge"),o.key==="e"&&Fs("slam"),o.key==="r"&&Fs("cry")),o.key==="Escape"&&window.__onBack()}),addEventListener("keyup",o=>{a[o.key.toLowerCase()]=!1}),setInterval(()=>{if(n.id!==null||!m.S)return;let o=0,l=0;(a.a||a.arrowleft)&&o--,(a.d||a.arrowright)&&o++,(a.w||a.arrowup)&&l--,(a.s||a.arrowdown)&&l++,Object.keys(a).length&&(m.joy.x=o,m.joy.z=l)},30),addEventListener("resize",nf),document.addEventListener("visibilitychange",()=>{document.hidden&&window.__appPause()}),addEventListener("contextmenu",o=>o.preventDefault())}var p0=!1;function Rc(i,t,e,n,s){let r=Z(i);r.style.display="block",r.style.transform=`translate(${t}px,${e}px)`,r.querySelector(".knob").style.transform=`translate(${n}px,${s}px)`}window.__onBack=function(){if(ge==="play")return $e("sMenu","play"),!0;let i=_f.find(t=>!Z(t).classList.contains("hidden"));return ge==="paused"?(i==="sDefeat"||(i==="sMenu"?rr():M0()),!0):i&&i!=="sTitle"?($e("sTitle"),!0):!1};window.__appPause=function(){ge==="play"&&$e("sMenu","play"),m.S&&zc()&&ge!=="title"&&ge!=="boot"&&Ls(!1)};var xf=performance.now(),m0=0,g0=!1;function w0(i){let t=Math.min(.05,(i-xf)/1e3);if(xf=i,m0+=t,ge==="play"){let n=t>.034?2:1;for(let s=0;s<n;s++)ch(t/n);Nc+=t,Nc>180&&zc()&&Ls(!1),m.paying>0&&Math.random()<.5&&me("pay")}else ge==="title"&&(m.tod=(m.tod+t/300)%1);let e=m.events.splice(0);e0(e),hb(e),n0(t,m0,ge==="title"?"title":"play"),ge!=="title"?(fb(t),mb()):_0(t),requestAnimationFrame(w0)}function Mb(){try{Oo(ar()),Object.assign(m.S.set,{manualAim:le.manualAim,autoEquip:le.autoEquip}),Qm(Z("c"),le.quality),yb(),Z("loading").classList.add("hidden");let i=()=>{ge="title",$e("sTitle"),g0||(g0=!0,xf=performance.now(),requestAnimationFrame(w0))};le.intro?(ge="boot",Z("introTap").onclick=()=>{Mo(),Z("introTap").classList.add("hidden"),s0(bs,ua.bloom,i)},Z("introTap").classList.remove("hidden")):i()}catch(i){throw Z("loading").textContent="Error: "+i.message,i}}window.__AC={G:m,L:dh,SY:th,get mode(){return ge},set mode(i){ge=i},startFrom:Eo,checkpoint:Ls,loadSave:ar,showScreen:$e,SET:le};Mb();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
