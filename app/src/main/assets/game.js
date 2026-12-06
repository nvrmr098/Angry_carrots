(()=>{var Hg=Object.defineProperty;var wp=(i,e)=>{for(var t in e)Hg(i,t,{get:e[t],enumerable:!0})};var ot=[0,46,62,78,94,110,126,140,152],Ht=8,wn=[null,{name:"Royal Meadow",c1:8175694,c2:6268988,deco:["tree","tree","bush","flowers"]},{name:"Whispering Woods",c1:5216832,c2:4031026,deco:["pine","pine","tree","mushroom"]},{name:"Golden Fields",c1:14073948,c2:12559686,deco:["wheat","hay","tree","wheat"]},{name:"Sunscorch Dunes",c1:15321482,c2:14003561,deco:["cactus","rock","cactus","bones"]},{name:"Frostpeak Tundra",c1:15266039,c2:13228262,deco:["snowpine","snowpine","iceRock"]},{name:"Murkroot Swamp",c1:6453834,c2:4939577,deco:["deadtree","mushroom","bush","deadtree"]},{name:"Crystal Caverns",c1:7170728,c2:5657484,deco:["crystal","rock","crystal"]},{name:"Carrot Volcano",c1:6244930,c2:4601136,deco:["lavaRock","rock","lavaRock"]}],gi={grunt:{name:"Carrot",hp:20,spd:5.2,dmg:4,coin:3,sz:1,ring:1,w:8,col:16747050},runner:{name:"Baby Carrot",hp:11,spd:9.5,dmg:3,coin:2,sz:.75,ring:1,w:4,col:16752704},brute:{name:"Giant Carrot",hp:110,spd:3.4,dmg:12,coin:12,sz:1.7,ring:2,w:1.5,col:15755802,helmet:!0},spitter:{name:"Seed Spitter",hp:26,spd:4.6,dmg:5,coin:6,sz:1,ring:3,w:2,col:15239738,ranged:18},flyer:{name:"Copter Carrot",hp:18,spd:7,dmg:4,coin:5,sz:.9,ring:3,w:2,col:16757322,air:!0},shield:{name:"Potato Guard",hp:50,spd:4.4,dmg:6,coin:7,sz:1.15,ring:4,w:2,col:14184478,armor:.5},healer:{name:"Purple Healer",hp:36,spd:4.6,dmg:3,coin:9,sz:1,ring:5,w:1,col:10902230,heal:!0},bomber:{name:"Bomb Carrot",hp:30,spd:6.6,dmg:20,coin:8,sz:1.05,ring:5,w:1.5,col:16734778,bomb:!0},splitter:{name:"Carrot Bunch",hp:60,spd:4.2,dmg:6,coin:8,sz:1.3,ring:6,w:1.2,col:16751162,split:!0},golem:{name:"Root Golem",hp:400,spd:2.6,dmg:30,coin:40,sz:2.4,ring:7,w:.4,col:12079130,helmet:!0},boss:{name:"Raid Boss",hp:1500,spd:2.8,dmg:40,coin:250,sz:3.2,ring:99,w:0,col:14696474,boss:!0},king:{name:"The Carrot King",hp:3e4,spd:2,dmg:80,coin:5e3,sz:4.8,ring:99,w:0,col:12595210,boss:!0,king:!0}},wh=Object.keys(gi),Qn={archer:{name:"Archer Tower",icon:"\u{1F3F9}",dmg:8,rate:1.5,range:23,ring:1,col:3832831,air:!0},cannon:{name:"Cannon Tower",icon:"\u{1F4A3}",dmg:30,rate:.6,range:22,ring:2,col:5923184,splash:7},frost:{name:"Frost Spire",icon:"\u2744\uFE0F",dmg:6,rate:1.2,range:20,ring:3,col:6280191,air:!0,slow:.5,splash:6},flame:{name:"Flame Tower",icon:"\u{1F525}",dmg:5,rate:8,range:16,ring:4,col:16738858,air:!0,burn:6},tesla:{name:"Tesla Coil",icon:"\u26A1",dmg:28,rate:1,range:22,ring:5,col:16769354,air:!0,chain:4},mortar:{name:"Mortar",icon:"\u{1F386}",dmg:90,rate:.35,range:38,ring:6,col:9071178,splash:11},laser:{name:"Laser Tower",icon:"\u{1F506}",dmg:45,rate:3,range:28,ring:7,col:16726696,air:!0},missile:{name:"Missile Battery",icon:"\u{1F680}",dmg:70,rate:1.2,range:36,ring:8,col:13687016,air:!0,splash:8,multi:3}},Eh=["archer","cannon","frost","flame","tesla","mortar","laser","missile"],Ja=[{name:"Longbow",icon:"\u{1F3F9}",dmg:7,rate:2.2,k:"arrow",spd:60,range:26},{name:"Crossbow",icon:"\u{1F3AF}",dmg:14,rate:2,k:"bolt",spd:75,range:28,pierce:1},{name:"Musket",icon:"\u{1F52B}",dmg:42,rate:1.2,k:"bullet",spd:95,range:30},{name:"Twin Pistols",icon:"\u{1F52B}",dmg:22,rate:5,k:"bullet",spd:95,range:28},{name:"Shotgun",icon:"\u{1F4A5}",dmg:15,rate:1.7,k:"pellet",spd:80,range:22,pellets:7},{name:"Minigun",icon:"\u2699\uFE0F",dmg:14,rate:14,k:"bullet",spd:100,range:30},{name:"Rocket Launcher",icon:"\u{1F680}",dmg:120,rate:1.1,k:"rocket",spd:42,range:34,splash:8},{name:"Plasma Laser",icon:"\u{1F506}",dmg:60,rate:6,k:"laser",range:38}],ei=[{name:"Spearmen",hp:60,dmg:7,rate:1.2,range:0,col:3828440,weapon:"spear"},{name:"Archers",hp:55,dmg:9,rate:1.1,range:21,col:3054170,weapon:"bow"},{name:"Knights",hp:180,dmg:26,rate:1.1,range:0,col:9083568,weapon:"sword"},{name:"Musketeers",hp:140,dmg:40,rate:.9,range:25,col:11549242,weapon:"musket"},{name:"Riflemen",hp:220,dmg:30,rate:2.5,range:28,col:4868698,weapon:"rifle"}],Ka={tower:{max:10,base:40,g:1.4},mine:{max:10,base:70,g:1.42,name:"Gold Mine",icon:"\u26CF\uFE0F"},armory:{max:39,base:45,g:1.235,name:"Armory",icon:"\u{1F52B}"},barracks:{max:30,base:60,g:1.29,name:"Barracks",icon:"\u2694\uFE0F"},stable:{max:10,base:90,g:1.8,name:"Royal Stable",icon:"\u{1F40E}"},smith:{max:15,base:70,g:1.52,name:"Blacksmith",icon:"\u{1F6E1}\uFE0F"},castle:{max:10,base:120,g:1.8,name:"Castle Walls",icon:"\u{1F3F0}"},shrine:{max:10,base:150,g:1.75,name:"Storm Shrine",icon:"\u26A1"},expand:{max:1,name:"Expand Kingdom",icon:"\u{1F6A9}"},king:{max:1,name:"Carrot King's Throne",icon:"\u{1F451}"}},Ep=[0,0,600,3200,11e3,28e3,6e4,115e3,2e5],Tp=[{id:"hdmg",name:"Sharpshooter",desc:"+10% hero damage",max:10,icon:"\u{1F3AF}"},{id:"gold",name:"Golden Touch",desc:"+10% coins from everything",max:10,icon:"\u{1FA99}"},{id:"tdmg",name:"Master Builders",desc:"+10% tower damage",max:10,icon:"\u{1F5FC}"},{id:"army",name:"Veteran Army",desc:"+10% army damage and health",max:10,icon:"\u2694\uFE0F"},{id:"spd",name:"Swift Saddle",desc:"+5% riding speed",max:5,icon:"\u{1F40E}"},{id:"fort",name:"Fortress",desc:"+15% castle health",max:5,icon:"\u{1F3F0}"},{id:"mag",name:"Gem Magnet",desc:"+20% coin pickup range",max:5,icon:"\u{1F9F2}"},{id:"storm",name:"Storm Lord",desc:"-6% storm cooldown",max:5,icon:"\u{1F329}\uFE0F"}],Ap=i=>Math.round(12*Math.pow(1.45,i)),Rp={xylof:{coins:5e8,msg:"+500,000,000 coins!"},plof:{gems:5e3,msg:"+5,000 gems!"},gamer:{coins:1e6,msg:"+1,000,000 coins!"}},ja=300,Th=.68,En=[{name:"Common",col:"#c8ccd4",hex:13159636,mult:1,affixes:1,w:60},{name:"Uncommon",col:"#5fe36a",hex:6284138,mult:1.6,affixes:2,w:26},{name:"Rare",col:"#4aa8ff",hex:4892927,mult:2.5,affixes:2,w:10},{name:"Epic",col:"#c070ff",hex:12611839,mult:3.8,affixes:3,w:3.4},{name:"Legendary",col:"#ffa531",hex:16753969,mult:6,affixes:4,w:.6}],vs=[{id:"helm",name:"Helmet",icon:"\u26D1\uFE0F",bases:["Iron Helm","Knight Visor","War Crown","Dragon Helm"]},{id:"armor",name:"Armor",icon:"\u{1F6E1}\uFE0F",bases:["Chainmail","Plate Armor","Royal Cuirass","Dragonscale"]},{id:"gloves",name:"Gloves",icon:"\u{1F9E4}",bases:["Leather Gloves","Iron Gauntlets","Archer Bracers"]},{id:"boots",name:"Boots",icon:"\u{1F462}",bases:["Riding Boots","Steel Greaves","Wind Striders"]},{id:"amulet",name:"Amulet",icon:"\u{1F4FF}",bases:["Amulet","Talisman","Pendant"]},{id:"ring",name:"Ring",icon:"\u{1F48D}",bases:["Ring","Signet","Band"]}],nr={dmg:{name:"Damage",v:6,suffix:"of Fury"},rate:{name:"Fire rate",v:4,suffix:"of Haste"},crit:{name:"Crit chance",v:1.5,suffix:"of Precision"},critD:{name:"Crit damage",v:10,suffix:"of Ruin"},hp:{name:"Health",v:8,suffix:"of the Bear"},spd:{name:"Ride speed",v:3,suffix:"of the Wind"},coin:{name:"Coin bonus",v:5,suffix:"of Greed"},mag:{name:"Magnet range",v:6,suffix:"of Pull"},tdmg:{name:"Tower damage",v:6,suffix:"of the Builder"},army:{name:"Army damage",v:6,suffix:"of Command"},xp:{name:"XP gain",v:5,suffix:"of Wisdom"},cdr:{name:"Ability cooldown",v:2.5,suffix:"of Focus"}},Dr=[{id:"sharp",tree:"Ranger",name:"Sharp Eye",icon:"\u{1F3AF}",max:5,desc:"+8% hero damage per rank",st:{dmg:8}},{id:"quick",tree:"Ranger",name:"Quick Hands",icon:"\u26A1",max:5,desc:"+6% fire rate per rank",st:{rate:6}},{id:"critc",tree:"Ranger",name:"Deadly Aim",icon:"\u{1F4A5}",max:5,desc:"+3% crit chance per rank",st:{crit:3}},{id:"critd",tree:"Ranger",name:"Executioner",icon:"\u2620\uFE0F",max:5,desc:"+20% crit damage per rank",st:{critD:20}},{id:"multi",tree:"Ranger",name:"Multishot",icon:"\u{1F3F9}",max:3,desc:"+1 extra projectile per rank",st:{multi:1},req:5},{id:"iron",tree:"Warrior",name:"Iron Hide",icon:"\u{1F6E1}\uFE0F",max:5,desc:"+12% health per rank",st:{hp:12}},{id:"vamp",tree:"Warrior",name:"Vampiric",icon:"\u{1FA78}",max:5,desc:"Heal 1% health per kill per rank",st:{vamp:1}},{id:"chargeM",tree:"Warrior",name:"Lance Master",icon:"\u{1F40E}",max:5,desc:"+30% Charge damage, -0.5s cooldown",st:{chargeD:30}},{id:"slamM",tree:"Warrior",name:"Earthshaker",icon:"\u{1F4A2}",max:5,desc:"+30% Slam damage and bigger radius",st:{slamD:30}},{id:"rage",tree:"Warrior",name:"Battle Rage",icon:"\u{1F624}",max:3,desc:"War Cry lasts +3s per rank",st:{cryT:3},req:5},{id:"cmd",tree:"Lord",name:"Commander",icon:"\u2694\uFE0F",max:5,desc:"+10% army damage per rank",st:{army:10}},{id:"arch",tree:"Lord",name:"Architect",icon:"\u{1F5FC}",max:5,desc:"+8% tower damage per rank",st:{tdmg:8}},{id:"greed",tree:"Lord",name:"Greed",icon:"\u{1FA99}",max:5,desc:"+8% coins per rank",st:{coin:8}},{id:"lucky",tree:"Lord",name:"Lucky Star",icon:"\u{1F340}",max:5,desc:"+20% loot chance per rank",st:{luck:20}},{id:"focus",tree:"Lord",name:"Focus",icon:"\u{1F9D8}",max:3,desc:"-8% ability cooldowns per rank",st:{cdr:8},req:5}],ys=[null,{name:"Big Bad Carrot",col:14696474,atk:["slam"]},{name:"Root Warden",col:9067050,atk:["slam","summon"]},{name:"Harvest Reaper",col:14196778,atk:["charge","slam"]},{name:"Dune Spitter",col:15249504,atk:["fan","charge"]},{name:"Frost Carrot",col:8046847,atk:["fan","slam","summon"]},{name:"Swamp Hag",col:8036426,atk:["meteor","summon","fan"]},{name:"Crystal Colossus",col:10517247,atk:["fan","charge","meteor"]},{name:"Magma Carrot",col:16726544,atk:["meteor","slam","fan","charge"]}],Cp={charge:{name:"Charge",icon:"\u{1F40E}",cd:6,desc:"Dash forward, trample carrots"},slam:{name:"Leap Slam",icon:"\u{1F4A5}",cd:10,desc:"Jump and smash, stuns carrots"},cry:{name:"War Cry",icon:"\u{1F4EF}",cd:28,desc:"+50% damage for you and your army"},storm:{name:"Arrow Storm",icon:"\u26A1",cd:28,desc:"Rain of arrows around you"}},al=[{coins:10,label:"Coins"},{gems:25},{coins:20,label:"Coins"},{spins:2},{coins:40},{gems:75},{gems:150,item:3,label:"Epic gear"}],ir=[{t:"coins",m:5,label:"Coins",col:"#ffc83a"},{t:"gems",v:10,label:"10 \u{1F48E}",col:"#4ad0ff"},{t:"coins",m:15,label:"Big coins",col:"#ff9a3a"},{t:"item",v:2,label:"Rare gear",col:"#4aa8ff"},{t:"gems",v:40,label:"40 \u{1F48E}",col:"#5ae0c0"},{t:"coins",m:40,label:"Huge coins",col:"#ffd23a"},{t:"item",v:3,label:"Epic gear",col:"#c070ff"},{t:"item",v:4,label:"LEGENDARY",col:"#ffa531",w:.3}],ol=[{id:"starter",tab:"deals",name:"Starter Pack",icon:"\u{1F381}",desc:"500 \u{1F48E} + Epic gear + 30 min of coins",price:"\u20AC0.99",gems:500,coinMin:30,item:3,once:!0,tag:"BEST VALUE"},{id:"deal1",tab:"deals",name:"Knight Bundle",icon:"\u2694\uFE0F",desc:"1,200 \u{1F48E} + Legendary gear",price:"\u20AC4.99",gems:1200,item:4,timed:!0,tag:"LIMITED"},{id:"deal2",tab:"deals",name:"Gold Rush",icon:"\u{1F4B0}",desc:"3 hours of coins + 5 spins",price:"\u20AC2.99",coinMin:180,spins:5,timed:!0,tag:"LIMITED"},{id:"noads",tab:"deals",name:"No Ads",icon:"\u{1F6AB}",desc:"Removes all ads forever",price:"\u20AC2.99",noads:!0,once:!0},{id:"g1",tab:"gems",name:"Pouch of Gems",icon:"\u{1F48E}",desc:"100 gems",price:"\u20AC0.99",gems:100},{id:"g2",tab:"gems",name:"Bag of Gems",icon:"\u{1F48E}",desc:"550 gems",price:"\u20AC4.99",gems:550,tag:"+10%"},{id:"g3",tab:"gems",name:"Box of Gems",icon:"\u{1F48E}",desc:"1,200 gems",price:"\u20AC9.99",gems:1200,tag:"+20%"},{id:"g4",tab:"gems",name:"Chest of Gems",icon:"\u{1F48E}",desc:"2,600 gems",price:"\u20AC19.99",gems:2600,tag:"POPULAR"},{id:"g5",tab:"gems",name:"Vault of Gems",icon:"\u{1F48E}",desc:"7,000 gems",price:"\u20AC49.99",gems:7e3,tag:"+40%"},{id:"g6",tab:"gems",name:"Dragon Hoard",icon:"\u{1F409}",desc:"15,000 gems",price:"\u20AC99.99",gems:15e3,tag:"BEST"},{id:"c1",tab:"coins",name:"Coin Stack",icon:"\u{1FA99}",desc:"10 min of earnings",gemCost:20,coinMin:10},{id:"c2",tab:"coins",name:"Coin Sack",icon:"\u{1F4B0}",desc:"1 hour of earnings",gemCost:100,coinMin:60},{id:"c3",tab:"coins",name:"Coin Cart",icon:"\u{1F6D2}",desc:"4 hours of earnings",gemCost:350,coinMin:240},{id:"c4",tab:"coins",name:"Royal Treasury",icon:"\u{1F3E6}",desc:"12 hours of earnings",gemCost:900,coinMin:720},{id:"i1",tab:"items",name:"Rare Gear Box",icon:"\u{1F4E6}",desc:"Random Rare gear",gemCost:60,item:2},{id:"i2",tab:"items",name:"Epic Gear Box",icon:"\u{1F381}",desc:"Random Epic gear",gemCost:200,item:3},{id:"i3",tab:"items",name:"Legendary Box",icon:"\u{1F451}",desc:"Random Legendary gear",gemCost:650,item:4},{id:"s1",tab:"items",name:"Spin Tokens",icon:"\u{1F3A1}",desc:"5 extra spins",gemCost:50,spins:5}];var su={};wp(su,{G:()=>f,ROAD_ANG:()=>Jp,abilityCd:()=>iu,abilityMax:()=>wl,armyInfo:()=>ri,buildDeco:()=>Kh,buildPads:()=>Zp,buyPerk:()=>Mx,castleStats:()=>yi,clamp:()=>rx,comboCoinMul:()=>Ml,comboMul:()=>Qp,damage:()=>an,earnRate:()=>jt,heroStats:()=>qt,initGame:()=>_l,levelUp:()=>Zh,lv:()=>ii,minRemaining:()=>yl,mineRate:()=>Hr,newSave:()=>lr,onRoad:()=>Ms,padCost:()=>Wi,padMax:()=>Gn,padOf:()=>jp,padVisible:()=>vi,perk:()=>Vn,progress:()=>rn,questProgress:()=>Sl,rand:()=>ze,redeem:()=>nu,roadOffset:()=>Kp,serialize:()=>Jh,spawnChest:()=>bl,spawnEnemy:()=>On,stormStats:()=>Vr,towerStats:()=>ro,update:()=>tu,useAbility:()=>cr,useStorm:()=>tm,weapon:()=>si});function Vg(i){return function(){i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Lt={lakes:[],river:[],width:4.5,bridges:[],ready:!1};function Gg(i,e,t,n,s,r){let a=s-t,o=r-n,l=a*a+o*o,c=l?((i-t)*a+(e-n)*o)/l:0;return c=Math.max(0,Math.min(1,c)),Math.hypot(i-t-a*c,e-n-o*c)}function Pp(i,e){if(Lt.ready)return Lt;let t=Vg(77777),n=(a,o,l)=>i.some(c=>Math.hypot(c.x-a,c.z-o)<l||Math.hypot(c.dx-a,c.dz-o)<l),s=0;for(;Lt.lakes.length<7&&s++<600;){let a=t()*Math.PI*2,o=55+t()*95,l=Math.cos(a)*o,c=Math.sin(a)*o,h=6+t()*6;n(l,c,h+9)||e(l,c,h+4)||Lt.lakes.some(d=>Math.hypot(d.x-l,d.z-c)<d.r+h+20)||Lt.lakes.push({x:l,z:c,r:h})}let r=Lt.lakes.slice().sort((a,o)=>Math.hypot(o.x,o.z)-Math.hypot(a.x,a.z))[0];if(r){for(let o=0;o<40;o++){let l=Math.atan2(r.z,r.x)+(t()-.5)*1.6,c=Math.cos(l)*215,h=Math.sin(l)*215,d=[],u=80,p=t()*6,g=6+t()*6;for(let v=0;v<=u;v++){let x=v/u,m=c+(r.x-c)*x,S=h+(r.z-h)*x,E=r.x-c,_=r.z-h,D=Math.hypot(E,_),T=-_/D,C=E/D,P=Math.sin(x*9+p)*g*Math.sin(x*Math.PI);d.push({x:m+T*P,z:S+C*P})}if(!d.some(v=>n(v.x,v.z,Lt.width+7)||Math.hypot(v.x,v.z)<45)){Lt.river=d;break}}let a=-99;Lt.river.forEach((o,l)=>{if(!(l<1||l>Lt.river.length-2)&&e(o.x,o.z,1.5)&&l-a>6){a=l;let c=Lt.river[l-1],h=Lt.river[l+1];Lt.bridges.push({x:o.x,z:o.z,ang:Math.atan2(h.z-c.z,h.x-c.x)})}})}return Lt.ready=!0,Lt}function ll(i,e){let t=0;for(let s of Lt.lakes){let r=Math.hypot(i-s.x,e-s.z);r<s.r+3&&(t=Math.max(t,Math.min(1,(s.r+3-r)/5)))}let n=Lt.river;if(n.length&&Math.hypot(i,e)>40)for(let r=0;r<n.length-1;r+=1){let a=n[r],o=n[r+1];if(Math.abs(a.x-i)>14&&Math.abs(o.x-i)>14||Math.abs(a.z-e)>14&&Math.abs(o.z-e)>14)continue;let l=Gg(i,e,a.x,a.z,o.x,o.z);l<Lt.width+2&&(t=Math.max(t,Math.min(1,(Lt.width+2-l)/4)))}return t}var qh={};wp(qh,{addItem:()=>Vi,addXP:()=>Fh,canLearn:()=>gl,claimDaily:()=>Hh,dailyState:()=>Fr,doSpin:()=>Vh,equip:()=>Nh,gearPower:()=>kh,itemScore:()=>Gi,learn:()=>Bh,makeItem:()=>ni,offlineEarnings:()=>Xh,recalcBonus:()=>Hn,resetSkills:()=>Oh,rollRarity:()=>_s,salvage:()=>ml,salvageJunk:()=>zh,salvageValue:()=>no,shopBuy:()=>Wh,shopDealsReset:()=>Gh,skillRank:()=>kr,spinAvailable:()=>so,treePoints:()=>io,xpNeed:()=>to});var cl=[{t:"Build your first tower",d:"Welcome, brave knight! The angry carrots are coming. Ride onto a glowing pad and build an Archer Tower!",c:i=>i.pads.some(e=>e.kind==="tower"&&e.l>0),r:{gems:10}},{t:"Smash 25 carrots",d:"Splendid tower! Now show those carrots your bow. Smash 25 of them!",c:i=>i.S.st.kills>=25,r:{gems:10}},{t:"Open the Gold Mine",d:"Our treasury is empty. Open the Gold Mine so coins flow in even while you fight.",c:i=>i.pads.some(e=>e.kind==="mine"&&e.l>0),r:{gems:10}},{t:"Upgrade the Armory",d:"A knight needs a better weapon. Visit the Armory and upgrade your bow.",c:i=>i.pads.find(e=>e.kind==="armory").l>=1,r:{gems:15}},{t:"Recruit an army",d:"You can't win this war alone! Build the Barracks and soldiers will ride with you.",c:i=>i.pads.find(e=>e.kind==="barracks").l>=1,r:{gems:15}},{t:"Use the Charge ability",d:"Tap the Charge button to trample carrots with your horse. They hate that!",c:i=>(i.S.st.abil||0)>=1,r:{gems:10}},{t:"Survive a night raid",d:"When night falls, the carrots attack in force. Defend the castle until sunrise!",c:i=>i.S.st.raids>=1,r:{gems:20}},{t:"Expand to Whispering Woods",d:"Our kingdom must grow. Find the blue flag at the border and expand into the woods.",c:i=>i.S.ring>=2,r:{gems:25}},{t:"Enter a dungeon portal",d:"Strange purple portals appear in our lands. Ride in, defeat the carrots inside and claim their treasure!",c:i=>(i.S.st.dungeons||0)>=1,r:{gems:25}},{t:"Adopt a pet",d:"A little fox has been following you around. Take him! Open Collection and choose him as your pet.",c:i=>!!i.S.pet,r:{gems:20},gift:"pet:fox"},{t:"Reach hero level 10",d:"You grow stronger every day. Reach hero level 10 and spend your skill points.",c:i=>i.S.hlvl>=10,r:{gems:25}},{t:"Expand to Golden Fields",d:"The fields beyond the woods feed our people. Win them back!",c:i=>i.S.ring>=3,r:{gems:30}},{t:"Dig up a buried treasure",d:"Sparkling spots on the ground hide buried treasure. Stand on one to dig!",c:i=>(i.S.st.treasures||0)>=1,r:{gems:20}},{t:"Find an Epic item",d:"Legends speak of purple-glowing gear. Find an Epic item or better.",c:i=>(i.S.st.loot3||0)+(i.S.st.loot4||0)>=1,r:{gems:30}},{t:"Defeat a land boss",d:"Each land has a terrible boss. Watch the red circles and strike it down!",c:i=>i.S.st.bosses>=1,r:{gems:30}},{t:"Expand to Sunscorch Dunes",d:"The desert is hot, and so are the carrots there. Onward!",c:i=>i.S.ring>=4,r:{gems:35}},{t:"Clear 3 dungeons",d:"The portals keep coming. Clear three dungeons to seal their power.",c:i=>(i.S.st.dungeons||0)>=3,r:{gems:35}},{t:"Ride a new mount",d:"A horse is fine, but a knight deserves more. Unlock a new mount in Collection.",c:i=>(i.S.mounts||[]).length>=2,r:{gems:40}},{t:"Expand to Frostpeak Tundra",d:"Bring warm clothes. The frost carrots await.",c:i=>i.S.ring>=5,r:{gems:40}},{t:"Reach a 100 combo",d:"Strike so fast the carrots can't count. Reach a 100 combo!",c:i=>i.S.st.bestCombo>=100,r:{gems:40}},{t:"Expand to Murkroot Swamp",d:"The swamp stinks of rotten carrots. Clear it!",c:i=>i.S.ring>=6,r:{gems:45}},{t:"Defeat 10 bosses",d:"Our people tell stories of your victories. Defeat ten bosses!",c:i=>i.S.st.bosses>=10,r:{gems:50}},{t:"Expand to Crystal Caverns",d:"Crystals glow in the caverns. The carrots want them for their king.",c:i=>i.S.ring>=7,r:{gems:50}},{t:"Expand to Carrot Volcano",d:"The Carrot King hides in his volcano. We are close now!",c:i=>i.S.ring>=8,r:{gems:60}},{t:"Defeat the Carrot King",d:"Sit on his throne pad to summon him. End this war, knight!",c:i=>i.S.kingBeaten,r:{gems:150}},{t:"Ascend your kingdom",d:"Peace at last! But legends never rest. Ascend the kingdom to rebuild it stronger, with royal Crowns.",c:i=>(i.S.prestige||0)>=1,r:{gems:200}}],Ln={fox:{name:"Fox",icon:"\u{1F98A}",cost:0,desc:"+30% coin magnet, bites carrots",st:{mag:30},dmg:1,col:14708778},wolf:{name:"Wolf",icon:"\u{1F43A}",cost:300,desc:"+10% damage, fierce bites",st:{dmg:10},dmg:2,col:9080728},owl:{name:"Owl",icon:"\u{1F989}",cost:600,desc:"+40% loot luck, flies",st:{luck:40},dmg:1,col:11569754,fly:!0},cat:{name:"Golden Cat",icon:"\u{1F408}",cost:1e3,desc:"+20% coins",st:{coin:20},dmg:1.5,col:16762938},dragon:{name:"Baby Dragon",icon:"\u{1F432}",cost:2500,desc:"+15% damage, breathes fire",st:{dmg:15},dmg:5,col:3850330,fly:!0,fire:!0}},sr={horse:{name:"Horse",icon:"\u{1F40E}",cost:0,desc:"Loyal and fast. Upgrade it at the Stable",st:{}},wolf:{name:"Dire Wolf",icon:"\u{1F43A}",cost:400,desc:"+10% speed, +5% crit",st:{spd:10,crit:5}},bear:{name:"War Bear",icon:"\u{1F43B}",cost:800,desc:"+40% health, +10% damage",st:{hp:40,dmg:10}},griffin:{name:"Griffin",icon:"\u{1F985}",cost:2e3,desc:"Flies! +20% speed, +15% damage",st:{spd:20,dmg:15},fly:!0},dragon:{name:"Dragon",icon:"\u{1F409}",cost:5e3,desc:"Flies and burns everything! +30% speed, +30% damage",st:{spd:30,dmg:30},fly:!0}},Oi={blue:{name:"Royal Blue",cost:0,body:3104719,cape:1456271},crimson:{name:"Crimson",cost:150,body:12595242,cape:6950928},emerald:{name:"Emerald",cost:150,body:2792026,cape:1002026},shadow:{name:"Shadow",cost:400,body:2763316,cape:6957736},golden:{name:"Golden King",cost:1200,body:14857018,cape:16777215},pass:{name:"Pass Champion",cost:-1,body:4903167,cape:16730808,pass:!0}},rr={classic:{name:"Classic",cost:0,roof:null},gold:{name:"Golden Roofs",cost:500,roof:15251514},dark:{name:"Dark Fortress",cost:800,roof:3811914}},Wg=[5,10,20,40,80,150],Xg=[["kills","\u{1F955}","Carrot Smasher","Smash {n} carrots",[100,1e3,1e4,5e4,1e5,25e4]],["coinsEarned","\u{1FA99}","Treasurer","Earn {n} coins",[1e3,1e5,1e6,1e7,1e8,1e9]],["upgrades","\u{1F528}","Master Builder","Make {n} upgrades",[10,50,100,250,400,550]],["bosses","\u{1F480}","Boss Slayer","Defeat {n} bosses",[1,5,10,25,50,100]],["raids","\u{1F319}","Night Watch","Survive {n} raids",[1,5,10,25,50,100]],["chests","\u{1F381}","Treasure Hunter","Open {n} chests",[5,25,100,250,500]],["loot","\u25C6","Collector","Find {n} items",[10,50,200,500]],["loot4","\u{1F31F}","Legendary","Find {n} legendary items",[1,5,10,25]],["hlvl","\u2B50","Veteran","Reach hero level {n}",[5,10,20,30,50,75]],["bestCombo","\u{1F525}","Combo King","Reach a {n} combo",[10,50,100,200,300]],["dungeons","\u{1F300}","Portal Breaker","Clear {n} dungeons",[1,5,10,25,50]],["treasures","\u26CF\uFE0F","Digger","Dig up {n} treasures",[1,10,25,50]],["ring","\u{1F6A9}","Explorer","Unlock {n} lands",[2,3,4,5,6,7,8]],["prestige","\u{1F451}","Ascended","Ascend {n} times",[1,3,5,10]],["pets","\u{1F43E}","Pet Lover","Own {n} pets",[1,3,5]],["mounts","\u{1F409}","Rider","Own {n} mounts",[2,3,5]],["spins","\u{1F3A1}","Lucky","Spin the wheel {n} times",[1,10,50]],["abil","\u26A1","Skillful","Use abilities {n} times",[10,100,1e3,5e3]],["kingBeaten","\u{1F934}","Kingslayer","Defeat the Carrot King",[1]]],xi=[];for(let[i,e,t,n,s]of Xg)s.forEach((r,a)=>xi.push({id:i+"_"+a,stat:i,icon:e,name:t+(s.length>1?" "+["I","II","III","IV","V","VI","VII"][a]:""),desc:n.replace("{n}",r>=1e6?r/1e6+"M":r.toLocaleString("en")),n:r,gems:Wg[Math.min(a,5)]*(i==="kingBeaten"?10:1)}));var Ur=40,Qa=300,eo=Array.from({length:Ur},(i,e)=>{let t=e+1,n=t%5===0?{gems:30+t*2}:t%3===0?{spins:1}:{coinMin:5+t},s=t===40?{skin:"pass"}:t%10===0?{item:4}:t%5===0?{item:3,gems:50}:t%2===0?{gems:25+t*3}:{coinMin:15+t*2};return{t,free:n,prem:s}});var qg=()=>qt().maxhp,fn=(i,e)=>f.events.push([i,e]),ti=(i,e)=>i+Math.random()*(e-i),Rt={x:0,z:-900,r:28};function Lp(){let i=f.S,e={pet:null,pets:[],petLv:{},mount:"horse",mounts:["horse"],skin:"blue",skins:["blue"],tskin:"classic",tskins:["classic"],ach:{},story:0,gifted:{},prestige:0,crowns:0,pass:null};for(let t in e)i[t]===void 0&&(i[t]=e[t]);or(),f.portal=null,f.portalT=110,f.dungeon=null,f.treasures=[],f.treasureT=40,f.petE={x:f.hero.x+2,z:f.hero.z+2,cd:0,face:0,anim:0,atk:0}}function Dp(i){let e=f.S;if(e){if(e.pet&&Ln[e.pet]){let t=e.petLv[e.pet]||1;for(let n in Ln[e.pet].st)i[n]=(i[n]||0)+Ln[e.pet].st[n]*(1+.15*(t-1))}if(e.mount&&sr[e.mount])for(let t in sr[e.mount].st)i[t]=(i[t]||0)+sr[e.mount].st[t];e.crowns&&(i.coin=(i.coin||0)+e.crowns*5,i.dmg=(i.dmg||0)+e.crowns*5,i.tdmg=(i.tdmg||0)+e.crowns*5,i.army=(i.army||0)+e.crowns*5)}}function zr(){return cl[f.S.story]||null}function Yg(){let i=f.S,e=cl[i.story];if(e){if(e.gift&&!i.gifted[i.story]){i.gifted[i.story]=!0;let[t,n]=e.gift.split(":");t==="pet"&&!i.pets.includes(n)&&i.pets.push(n)}e.c(f)&&(i.gems+=e.r.gems||0,i.story++,ar(40),fn("storyDone",{m:e,next:cl[i.story]||null}))}}var Up=()=>Math.floor(Date.now()/(30*864e5));function or(){let i=f.S,e=Up();return(!i.pass||i.pass.season!==e)&&(i.pass={season:e,xp:0,prem:!1,cf:[],cp:[]}),i.pass}function Nr(){return Math.min(Ur,Math.floor(or().xp/Qa))}function Np(){let i=(Up()+1)*30*864e5;return Math.ceil((i-Date.now())/864e5)}function ar(i){let e=or(),t=Nr();e.xp+=i,Nr()>t&&fn("passTier",{t:Nr()})}function zp(i,e){let t=or(),n=e?t.cp:t.cf;return i>Nr()||n.includes(i)||e&&!t.prem?null:(n.push(i),$g(e?eo[i-1].prem:eo[i-1].free))}function $g(i){let e=f.S,t=[];if(i.coinMin){let n=Math.round(jt()*60*i.coinMin);e.coins+=n,t.push("+"+n.toLocaleString("en")+" \u{1FA99}")}if(i.gems&&(e.gems+=i.gems,t.push("+"+i.gems+" \u{1F48E}")),i.spins&&(e.spin.tokens+=i.spins,t.push("+"+i.spins+" spin")),i.item!==void 0){let n=ni(i.item);Vi(n),t.push(n.name)}return i.skin&&!e.skins.includes(i.skin)&&(e.skins.push(i.skin),t.push(Oi[i.skin].name+" skin")),t}function Ch(i){let e=f.S;switch(i){case"hlvl":return e.hlvl;case"ring":return e.ring;case"prestige":return e.prestige;case"pets":return e.pets.length;case"mounts":return e.mounts.length;case"kingBeaten":return e.kingBeaten?1:0;default:return e.st[i]||0}}var Hi=i=>Ch(i.stat)>=i.n;function Ph(){return xi.filter(i=>Hi(i)&&!f.S.ach[i.id]).length}function kp(i){let e=xi.find(t=>t.id===i);return!e||!Hi(e)||f.S.ach[i]?!1:(f.S.ach[i]=1,f.S.gems+=e.gems,!0)}var hl=null;function Zg(){let i=xi.filter(Hi).length;if(hl===null){hl=i;return}if(i>hl){let e=xi.filter(Hi)[i-1];fn("ach",{a:e}),hl=i}}function Ih(i,e){let t=f.S,n=i==="pet"?Ln:i==="mount"?sr:i==="skin"?Oi:rr,s=i==="pet"?t.pets:i==="mount"?t.mounts:i==="skin"?t.skins:t.tskins;if(s.includes(e))return i==="pet"&&(t.pet=e),i==="mount"&&(t.mount=e),i==="skin"&&(t.skin=e),i==="tskin"&&(t.tskin=e),Hn(),fn("look",{}),{ok:!0,msg:"Equipped"};let r=n[e].cost;return r<0?{ok:!1,msg:"Unlock it in the Royal Pass"}:t.gems<r?{ok:!1,msg:"Not enough gems"}:(t.gems-=r,s.push(e),Ih(i,e))}var Lh=i=>Math.round(40*Math.pow(i,1.6));function Fp(){let i=f.S;if(!i.pet)return!1;let e=i.petLv[i.pet]||1;if(e>=10)return!1;let t=Lh(e);return i.gems<t?!1:(i.gems-=t,i.petLv[i.pet]=e+1,Hn(),!0)}function Dh(){return f.S.kingBeaten||rn()>=.85}function Uh(){return Math.floor(20*Math.pow(rn(),2)*(1+.25*f.S.prestige))+(f.S.kingBeaten?10:0)}function Bp(){let i=f.S,e=["gems","inv","eq","hlvl","xp","sp","skills","perks","pets","petLv","pet","mounts","mount","skins","skin","tskins","tskin","ach","story","gifted","pass","codes","set","st","daily","spin","shop","muted","tut","noAds","time"],t=lr();for(let n of e)t[n]=i[n];return t.crowns=i.crowns+Uh(),t.prestige=i.prestige+1,t.st=Object.assign({},i.st),t.st.prestige=t.prestige,t.quests=[],t.coins=500*(1+t.prestige),t}function Jg(){let i=f.hero;ar(5),f.dungeon={wave:0,timer:150,next:1.5,saved:{enemies:f.enemies,proj:f.proj,eproj:f.eproj,drops:f.drops,tele:f.tele,loot:f.loot},back:{x:f.portal.x,z:f.portal.z+4},done:!1,endT:0},f.enemies=[],f.proj=[],f.eproj=[],f.drops=[],f.tele=[],f.loot=[],f.portal=null,f.curPad=null,i.x=Rt.x,i.z=Rt.z+18;for(let e of f.soldiers)e.x=i.x+ti(-4,4),e.z=i.z+ti(1,5);fn("dungeonIn",{}),fn("banner",{icon:"\u{1F300}",title:"Dungeon!",sub:"Defeat 3 waves and the guardian before time runs out",small:!0})}function Ah(i){let e=f.dungeon,t=f.hero,n=f.S;if(i){let s=Math.round(jt()*90*(1+n.ring*.1));n.coins+=s;let r=15+n.ring*3;n.gems+=r,Vi(ni(_s(3,f.B.luck||0))),n.st.dungeons=(n.st.dungeons||0)+1,ar(100),fn("dungeonWin",{coins:s,gems:r})}else fn("dungeonFail",{});f.enemies=e.saved.enemies,f.proj=e.saved.proj,f.eproj=e.saved.eproj,f.drops=e.saved.drops.concat(i?f.drops:[]),f.tele=e.saved.tele,f.loot=e.saved.loot.concat(f.loot),t.dead=!1,t.hp=Math.max(t.hp,1),t.x=e.back.x,t.z=e.back.z,t.respT=0;for(let s of f.soldiers)s.x=t.x+ti(-4,4),s.z=t.z+ti(1,5);f.dungeon=null,fn("dungeonOut",{})}function Kg(i){let e=f.dungeon,t=f.hero;if(t.dead){Ah(!1);return}let n=t.x-Rt.x,s=t.z-Rt.z,r=Math.hypot(n,s);if(r>Rt.r-1.5&&(t.x=Rt.x+n/r*(Rt.r-1.5),t.z=Rt.z+s/r*(Rt.r-1.5)),e.done){e.endT-=i,e.endT<=0&&Ah(!0);return}if(e.timer-=i,e.timer<=0){Ah(!1);return}if(f.enemies.length===0&&(e.next-=i,e.next<=0)){e.wave++;let a=f.S.ring;if(e.wave<=3){let o=8+a*2+e.wave*3,l=["grunt","runner","brute","spitter","shield","bomber"].slice(0,2+Math.min(4,Math.floor(a/2)+e.wave-1));for(let c=0;c<o;c++){let h=ti(0,6.28),d=On(l[Math.floor(Math.random()*l.length)],0,{x:Rt.x+Math.cos(h)*24,z:Rt.z+Math.sin(h)*24});d.dmg*=.35}Ip(.35),fn("banner",{icon:"\u2694\uFE0F",title:"Wave "+e.wave+" / 3",sub:"",small:!0})}else if(e.wave===4){let o=Math.min(8,a),l=On("boss",0,{x:Rt.x,z:Rt.z-18,bk:o,col:ys[o].col,bt:2,guardian:!0});l.hp=l.max=l.max*.7,l.dmg*=.5,Ip(.5),fn("banner",{icon:"\u{1F480}",title:"Dungeon Guardian!",sub:ys[o].name,small:!0})}else e.done=!0,e.endT=2.5,fn("banner",{icon:"\u{1F3C6}",title:"Dungeon cleared!",sub:"Epic loot, gems and coins",small:!1});e.next=2}}function Ip(i){let e=f.hero,t=qg();e.hp=Math.min(t,e.hp+t*i)}function jg(i){let e=f.hero;if(f.treasureT-=i,f.treasureT<=0&&(f.treasureT=ti(100,170),f.treasures.length<2)){let t=ti(0,6.28),n=ti(20,ot[f.S.ring]-6);f.treasures.push({x:Math.cos(t)*n,z:Math.sin(t)*n,dig:0})}for(let t of f.treasures)if(!e.dead&&Math.hypot(t.x-e.x,t.z-e.z)<2.6){if(t.dig+=i,t.dig>=1.2){t.done=!0;let n=f.S,s=Math.round(jt()*45);n.coins+=s,n.st.treasures=(n.st.treasures||0)+1;let r="";Math.random()<.35&&(n.gems+=10,r=" +10 \u{1F48E}"),Math.random()<.2&&Vi(ni(_s(2,f.B.luck||0))),fn("treasure",{x:t.x,z:t.z,v:s,extra:r}),ar(20)}}else t.dig=Math.max(0,t.dig-i);f.treasures=f.treasures.filter(t=>!t.done)}function Qg(i){let e=f.S,t=f.petE,n=f.hero;if(!e.pet)return;let s=Ln[e.pet];t.anim+=i,t.cd-=i,t.atk>0&&(t.atk-=i);let r=null,a=13*13;for(let u of f.enemies){if(u.dead)continue;let p=(u.x-n.x)**2+(u.z-n.z)**2;p<a&&(a=p,r=u)}let o=n.x-Math.cos(n.face)*3+1.5,l=n.z-Math.sin(n.face)*3+1.5;r&&!s.fire&&(o=r.x,l=r.z);let c=o-t.x,h=l-t.z,d=Math.hypot(c,h);if(t.moving=d>1.2,t.moving){let u=Math.min(d,(d>12?30:16)*i);t.x+=c/d*u,t.z+=h/d*u,t.face=Math.atan2(h,c)}if(r&&t.cd<=0){let u=e.petLv[e.pet]||1,p=(f.B,1*s.dmg*6*(1+.25*(u-1))*(1+.6*(e.ring-1))*(1+(e.crowns||0)*.05));s.fire?(t.cd=.25,t.face=Math.atan2(r.z-t.z,r.x-t.x),f.proj.push({k:"flame",x:t.x,z:t.z,y:3,tg:r,spd:32,dmg:p,burn:p,life:1.2})):Math.hypot(r.x-t.x,r.z-t.z)<r.r+1.6&&(t.cd=.7,t.atk=.2,an(r,p,!1))}}function ex(i){if(!f.dungeon){if(f.portal){if(f.portal.t-=i,f.portal.t<=0){f.portal=null;return}let e=f.hero;!e.dead&&!f.raid&&Math.hypot(f.portal.x-e.x,f.portal.z-e.z)<3&&Jg();return}if(!f.raid&&(f.portalT-=i,f.portalT<=0)){f.portalT=ti(180,260);let e=ti(0,6.28),t=ti(22,ot[f.S.ring]-7);f.portal={x:Math.cos(e)*t,z:Math.sin(e)*t,t:100},fn("toast",{text:"\u{1F300} A dungeon portal opened! Ride into it for epic loot"}),fn("portal",{})}}}var ul=0,Rh=0;function Op(i){for(f.dungeon?Kg(i):(ex(i),jg(i)),Qg(i);ul<f.events.length;ul++){let[e,t]=f.events[ul];e==="kill"?ar(t.boss?50:1):e==="quest"?ar(40):e==="raidEnd"&&ar(60)}Rh+=i,Rh>.5&&(Rh=0,Yg(),Zg())}function dl(){ul=0}var nx=Object.keys(nr),ix=(i,e)=>i+Math.random()*(e-i),fl=(i,e)=>f.events.push([i,e]);function _s(i=0,e=0){let t=En.map((r,a)=>a<i?0:r.w*(a>=2?1+e/100:1)),n=t.reduce((r,a)=>r+a,0),s=Math.random()*n;for(let r=0;r<t.length;r++)if(s-=t[r],s<=0)return r;return 0}var sx=1;function ni(i,e){let t=vs[Math.floor(Math.random()*vs.length)],n=En[i],s=Math.max(1,e||f.S.ring),r=n.mult*(1+(s-1)*.35),a=nx.slice().sort(()=>Math.random()-.5).slice(0,n.affixes),o={};for(let h of a)o[h]=Math.round(nr[h].v*r*ix(.8,1.2)*10)/10;let l=t.bases[Math.min(t.bases.length-1,Math.floor((s-1)/2.2)+(Math.random()<.3?1:0))],c=(i>=3?["Mythic","Ancient","Royal","Blazing","Storm"][Math.floor(Math.random()*5)]+" ":"")+l+" "+nr[a[0]].suffix;return{id:Date.now().toString(36)+sx++,slot:t.id,r:i,lvl:s,name:c,st:o}}function Gi(i){if(!i)return 0;let e=0;for(let t in i.st)e+=i.st[t]/nr[t].v;return e}function Vi(i,e){let t=f.S;if(t.inv=t.inv||[],t.inv.length>=60){let s=no(i);t.coins+=s,e||fl("toast",{text:"\u{1F392} Bag full: auto-salvaged "+i.name});return}t.inv.push(i),t.st.loot=(t.st.loot||0)+1,t.st["loot"+i.r]=(t.st["loot"+i.r]||0)+1;let n=t.eq[i.slot]&&t.inv.find(s=>s.id===t.eq[i.slot]);t.set.autoEquip!==!1&&Gi(i)>Gi(n)&&(t.eq[i.slot]=i.id,Hn(),e||fl("equip",{it:i})),e||fl("loot",{it:i})}function Nh(i){let e=f.S.inv.find(t=>t.id===i);e&&(f.S.eq[e.slot]=e.id,Hn())}function no(i){return Math.round(jt()*(10+25*i.r)*(1+i.r))}function ml(i){let e=f.S,t=e.inv.findIndex(r=>r.id===i);if(t<0)return 0;let n=e.inv[t];e.eq[n.slot]===i&&delete e.eq[n.slot],e.inv.splice(t,1);let s=no(n);return e.coins+=s,n.r>=3&&(e.gems+=n.r*3),Hn(),s}function zh(){let i=0,e=0;for(let t of f.S.inv.slice())t.r<=1&&f.S.eq[t.slot]!==t.id&&(e+=ml(t.id),i++);return{n:i,v:e}}function Hn(){let i=f.S,e={dmg:0,rate:0,crit:5,critD:50,hp:0,spd:0,coin:0,mag:0,tdmg:0,army:0,xp:0,cdr:0,multi:0,vamp:0,chargeD:0,slamD:0,cryT:0,luck:0};for(let t in i.eq){let n=(i.inv||[]).find(s=>s.id===i.eq[t]);if(n)for(let s in n.st)e[s]=(e[s]||0)+n.st[s]}for(let t of Dr){let n=(i.skills||{})[t.id]||0;if(n)for(let s in t.st)e[s]=(e[s]||0)+t.st[s]*n}return Dp(e),e.cdr=Math.min(60,e.cdr),e.crit=Math.min(75,e.crit),f.B=e,e}function kh(){let i=0;for(let e in f.S.eq)i+=Gi(f.S.inv.find(t=>t.id===f.S.eq[e]));return Math.round(i*10)}var to=i=>Math.round(60*Math.pow(i,1.65));function Fh(i){let e=f.S;e.xp+=i*(1+(f.B.xp||0)/100);let t=0;for(;e.xp>=to(e.hlvl);)e.xp-=to(e.hlvl),e.hlvl++,e.sp++,t++;t&&(fl("hlevel",{lvl:e.hlvl}),f.hero.hp=Math.max(f.hero.hp,1))}function kr(i){return(f.S.skills||{})[i]||0}function io(i){return Dr.filter(e=>e.tree===i).reduce((e,t)=>e+kr(t.id),0)}function gl(i){return f.S.sp>0&&kr(i.id)<i.max&&(!i.req||io(i.tree)>=i.req)}function Bh(i){let e=Dr.find(t=>t.id===i);return!e||!gl(e)?!1:(f.S.skills[i]=kr(i)+1,f.S.sp--,Hn(),!0)}function Oh(){let i=0;for(let e in f.S.skills)i+=f.S.skills[e];f.S.skills={},f.S.sp+=i,Hn()}var pl=i=>i.getFullYear()*1e4+(i.getMonth()+1)*100+i.getDate();function Fr(){let i=f.S,e=pl(new Date),t=new Date;t.setDate(t.getDate()-1);let n=i.daily||(i.daily={last:0,streak:0}),s=n.last===e,r=n.streak%7;return!s&&n.last!==pl(t)&&(r=0),{claimed:s,day:s?(n.streak-1)%7:r,today:e}}function Hh(){let i=Fr();if(i.claimed)return null;let e=f.S,t=e.daily,n=al[i.day];t.streak=i.day+1,t.last=i.today;let s=Hp(n);return{day:i.day,got:s}}function Hp(i){let e=f.S,t=[];if(i.coins){let n=Math.round(jt()*60*i.coins);e.coins+=n,t.push("+"+n+" \u{1FA99}")}if(i.coinMin){let n=Math.round(jt()*60*i.coinMin);e.coins+=n,t.push("+"+n+" \u{1FA99}")}if(i.gems&&(e.gems+=i.gems,t.push("+"+i.gems+" \u{1F48E}")),i.spins&&(e.spin.tokens+=i.spins,t.push("+"+i.spins+" spins")),i.item!==void 0){let n=ni(i.item);Vi(n),t.push(n.name)}return i.noads&&(e.noAds=!0,t.push("No ads")),t}function so(){let i=f.S,e=pl(new Date);return i.spin.lastFree!==e||i.spin.tokens>0}function Vh(){let i=f.S,e=pl(new Date);if(i.spin.lastFree!==e)i.spin.lastFree=e;else if(i.spin.tokens>0)i.spin.tokens--;else return null;let t=ir.map(l=>l.w||1),n=t.reduce((l,c)=>l+c,0),s=Math.random()*n,r=0;for(let l=0;l<t.length;l++)if(s-=t[l],s<=0){r=l;break}let a=ir[r],o;if(a.t==="coins"){let l=Math.round(jt()*60*a.m);i.coins+=l,o="+"+l.toLocaleString("en")+" coins"}else if(a.t==="gems")i.gems+=a.v,o="+"+a.v+" gems";else{let l=ni(a.v);Vi(l),o=l.name}return i.st.spins=(i.st.spins||0)+1,{idx:r,got:o}}function Gh(){return 216e5-Date.now()%216e5}function Wh(i){let e=f.S,t=ol.find(s=>s.id===i);if(!t)return null;if(e.shop=e.shop||{},t.once&&e.shop[i])return{ok:!1,msg:"Already owned"};if(t.timed){let s=Math.floor(Date.now()/216e5);if(e.shop[i]===s)return{ok:!1,msg:"Come back when the deal refreshes"};e.shop[i]=s}if(t.gemCost){if(e.gems<t.gemCost)return{ok:!1,msg:"Not enough gems"};e.gems-=t.gemCost}return t.once&&(e.shop[i]=!0),{ok:!0,msg:Hp(t).join(", ")}}function Xh(){let i=f.S;if(!i.lastSeen)return null;let e=Math.min(12*3600,(Date.now()-i.lastSeen)/1e3);return e<120||f.income<=0?null:{secs:e,coins:Math.round(f.income*e*.5)}}var ze=(i,e)=>i+Math.random()*(e-i),rx=(i,e,t)=>i<e?e:i>t?t:i,st=(i,e,t,n)=>(i-t)*(i-t)+(e-n)*(e-n);function qp(i){return function(){i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var f={S:null,pads:[],hero:null,castle:null,enemies:[],soldiers:[],proj:[],eproj:[],drops:[],chests:[],events:[],time:0,over:!1,raid:null,raidT:150,spawnT:2,chestT:30,mineT:0,questT:0,stormCd:0,kingActive:!1,padT:0,curPad:null,totalMax:0,guide:null,joy:{x:0,z:0},aimStick:{x:0,z:0},income:0,tod:.3,combo:{n:0,t:0},ab:{charge:0,slam:0,cry:0},cryT:0,tele:[],loot:[],B:{}},Me=(i,e)=>{f.events.length<600&&f.events.push([i,e])};function lr(){return{v:3,coins:60,gems:0,ring:1,pl:[],perks:{},time:0,codes:{},kingBeaten:!1,finished:!1,st:{kills:0,kt:{},upgrades:0,towerUps:0,coinsEarned:0,raids:0,chests:0,bosses:0,bestCombo:0},quests:[],tut:0,saved:0,xp:0,hlvl:1,sp:0,skills:{},inv:[],eq:{},daily:null,spin:{tokens:1,lastFree:0},shop:{},lastSeen:0,noAds:!1,tod:.3,set:{quality:"high",music:.5,sfx:.8,manualAim:!1,autoEquip:!0}}}function Jh(){return $p(),f.S.saved=Date.now(),f.S.lastSeen=Date.now(),JSON.stringify(f.S)}function Yp(){f.costMul=1+9*Math.pow(rn(),1.1)}function $p(){f.S.pl=f.pads.map(i=>[i.l,Math.round(i.paid)])}function Tn(i,e){let t=e*Math.PI/180;return[Math.cos(t)*i,Math.sin(t)*i]}function Zp(){let i=qp(424242),e=[],t=0,n=(s,r,a,o,l)=>{let c=Object.assign({id:t++,kind:s,ring:r,x:a,z:o,l:0,paid:0,cd:0,ang:0,tgt:null},l||{});return s==="expand"||s==="king"?(c.dx=a,c.dz=o):(c.dx=a,c.dz=o+6),e.push(c),c};n("armory",1,...Tn(24,205)),n("barracks",1,...Tn(24,335)),n("smith",1,...Tn(25,150)),n("stable",1,...Tn(25,30)),n("castle",1,...Tn(21,90)),n("shrine",1,...Tn(24,255)),n("tower",1,...Tn(37,180),{tt:"archer"}),n("tower",1,...Tn(37,0),{tt:"archer"}),n("tower",1,...Tn(38,120),{tt:"archer"}),n("mine",1,...Tn(38,60)),n("expand",1,...Tn(ot[1]-6,280));for(let s=2;s<=Ht;s++){let r=2+Math.ceil(s/2),a=[];for(let d=0;d<r;d++)a.push("tower");a.push("mine"),s>=5&&a.push("mine");let o=Eh.slice(0,s),l=s<Ht?280+s*47:null;s<Ht&&n("expand",s,...Tn(ot[s]-6,l)),s===Ht&&n("king",s,...Tn(ot[s]-7,270));let c=i()*360,h=0;a.forEach((d,u)=>{let p=0,g,v;do{let x=c+u*360/a.length+(i()-.5)*20+p*7,m=ot[s-1]+7+i()*(ot[s]-ot[s-1]-17);[g,v]=Tn(m,x),p++}while(p<40&&e.some(x=>st(x.x,x.z,g,v)<15*15||st(x.dx,x.dz,g,v+6)<12*12));if(d==="tower"){let x=h===0?Eh[s-1]:o[Math.floor(i()*o.length)];h++,n("tower",s,g,v,{tt:x})}else n("mine",s,g,v)})}return e}function Kh(){let i=qp(99173),e=[];for(let t=1;t<=Ht+1;t++){let n=t===1?17:ot[t-1],s=t<=Ht?ot[t]:200,r=Math.min(t,Ht),a=t===1?26:t<=Ht?26+t*7:160;for(let o=0;o<a;o++){let l=i()*Math.PI*2,c=n+2+i()*(s-n-4),h=Math.cos(l)*c,d=Math.sin(l)*c;if(f.pads.some(p=>st(p.x,p.z,h,d)<8*8||st(p.dx,p.dz,h,d)<6*6)||Ms(h,d,4)||ll(h,d)>0)continue;let u=wn[r].deco;e.push({x:h,z:d,k:u[Math.floor(i()*u.length)],s:.7+i()*.7,rot:i()*6.28,ring:r})}}return e}var Jp=[Math.PI*.5,Math.PI*1.5,0,Math.PI];function Kp(i,e){return Math.sin(i*.06+e*2)*5}function Ms(i,e,t){if(Math.hypot(i,e)<16)return!1;for(let s=0;s<4;s++){let r=Jp[s],a=-Math.sin(r),o=Math.cos(r),l=i*Math.cos(r)+e*Math.sin(r);if(l<0)continue;let c=i*a+e*o-Kp(l,s);if(Math.abs(c)<t)return!0}return!1}var jp=i=>f.pads.find(e=>e.kind===i),ii=i=>jp(i).l,Vn=i=>f.S.perks[i]||0;function vi(i){return i.ring>f.S.ring?!1:i.kind==="expand"?i.ring===f.S.ring&&f.S.ring<Ht:i.kind==="king"?f.S.ring>=Ht&&!f.S.kingBeaten&&!f.kingActive:!0}function Gn(i){return Ka[i.kind].max}function Wi(i){if(i.kind==="expand")return Math.round(Ep[i.ring+1]*(1+3*rn()));if(i.kind==="king")return 0;let e=Ka[i.kind],t=e.base*Math.pow(e.g,i.l);return(i.kind==="tower"||i.kind==="mine")&&(t*=Math.pow(2.35,i.ring-1)),t*=f.costMul||1,Math.round(t)}function rn(){let i=0;for(let e of f.pads)i+=e.l;return i/f.totalMax}function si(){let i=ii("armory"),e=Math.min(7,Math.floor(i/5)),t=i%5+(e===7&&i>=35,0),n=Ja[e],s=f.B||{},r=f.cryT>0;return{...n,tier:e,sub:t,lvl:i+1,dmg:n.dmg*(1+.3*t)*(1+.1*Vn("hdmg"))*(1+(s.dmg||0)/100)*(r?1.5:1),rate:n.rate*(1+(s.rate||0)/100)*(r?1.3:1)}}function qt(){let i=ii("stable"),e=ii("smith"),t=f.B||{};return{spd:13*(1+.07*i)*(1+.05*Vn("spd"))*(1+(t.spd||0)/100),mag:(9+1.5*i)*(1+.2*Vn("mag"))*(1+(t.mag||0)/100),maxhp:Math.round(100*(1+.4*e)*(1+(t.hp||0)/100)*(1+.04*(f.S.hlvl-1))),armor:Math.min(.5,.03*e)}}function yi(){let i=ii("castle");return{maxhp:Math.round(400*(1+.6*i)*(1+.15*Vn("fort"))),dmg:10*(1+.7*i)*(1+.04*f.S.ring),rate:1.5+.12*i,range:30}}function ro(i){let e=Qn[i.tt],t=Math.max(1,i.l);return{dmg:e.dmg*(1+.5*(t-1))*Math.pow(1.6,i.ring-1)*(1+.1*Vn("tdmg"))*(1+(f.B&&f.B.tdmg||0)/100),range:e.range*(1+.03*(t-1)),rate:e.rate*(1+.05*(t-1))}}function Hr(i){return i.l*.35*(1+.5*(i.ring-1))*(1+.1*Vn("gold"))*(1+(f.B&&f.B.coin||0)/100)}function ri(){let i=ii("barracks");if(!i)return{count:0,tier:0,mul:1};let e=Math.min(4,Math.floor((i-1)/6)),t=(i-1)%6;return{count:Math.min(24,1+Math.ceil(i*.77)),tier:e,mul:(1+.22*t)*(1+.1*Vn("army"))*(1+(f.B&&f.B.army||0)/100)*(f.cryT>0?1.5:1)}}function Vr(){let i=ii("shrine"),e=si();return{cd:28*(1-.045*i)*(1-.06*Vn("storm")),n:16+4*i,dmg:e.dmg*e.rate*(e.pellets||1)*.8*(1+.15*i)}}function xl(){let i=rn(),e=f.S.ring;return{hp:(1+.3*(e-1))*(1+20*Math.pow(i,1.5))*(1+.35*(f.S.prestige||0)),dmg:(1+.25*(e-1))*(1+5*i)}}function jh(){let i=0;for(let e of f.pads)e.kind==="mine"&&e.l>0&&vi(e)&&(i+=Hr(e));return i}function jt(){return Math.max(2,f.S.ern||2)}function yl(){let i=null,e=1e18;for(let t of f.pads){if(!vi(t)||t.l>=Gn(t)||t.kind==="king")continue;let n=Wi(t)-t.paid;n<e&&(e=n,i=t)}return{pad:i,cost:i?e:0}}function _l(i){f.S=Object.assign(lr(),i||{}),f.S.st=Object.assign(lr().st,f.S.st||{}),f.S.set=Object.assign(lr().set,f.S.set||{}),f.S.spin=Object.assign(lr().spin,f.S.spin||{}),f.S.inv=f.S.inv||[],f.S.eq=f.S.eq||{},f.S.skills=f.S.skills||{},Hn(),f.pads=Zp(),Pp(f.pads,Ms),f.totalMax=f.pads.reduce((n,s)=>n+Gn(s),0),(f.S.pl||[]).forEach((n,s)=>{f.pads[s]&&(f.pads[s].l=n[0],f.pads[s].paid=n[1]||0)});let e=qt();f.hero={x:0,z:16,face:0,aim:0,hp:e.maxhp,dead:!1,respT:0,cd:0,moving:!1,anim:0,hurtT:9};let t=yi();if(f.castle={x:0,z:0,hp:t.maxhp,cd:0,hurtT:9},f.enemies=[],f.soldiers=[],f.proj=[],f.eproj=[],f.drops=[],f.chests=[],f.events=[],f.time=0,f.over=!1,f.raid=null,f.raidT=150,f.spawnT=3,f.chestT=25,f.stormCd=0,f.kingActive=!1,f.padT=0,f.curPad=null,f.tod=f.S.tod||.3,f.combo={n:0,t:0},f.ab={charge:0,slam:0,cry:0},f.cryT=0,f.tele=[],f.loot=[],f.raidT=((Th-f.tod)%1+1)%1*ja,Yp(),Lp(),Hn(),dl(),Qh(!0),!f.S.quests||!f.S.quests.length){f.S.quests=[];for(let n=0;n<3;n++)f.S.quests.push(im(n))}f.income=jh()}function Qh(i){let e=ri(),t=ei[e.tier];for(;f.soldiers.length>e.count;)f.soldiers.pop();for(let n of f.soldiers)n.tier!==e.tier&&(n.tier=e.tier,n.dead=!1),n.max=Math.round(t.hp*e.mul),n.hp=n.max;for(;f.soldiers.length<e.count;){let n=f.soldiers.length;f.soldiers.push({i:n,tier:e.tier,x:i?f.hero.x+ze(-3,3):ze(-4,4),z:i?f.hero.z+ze(2,5):10,hp:Math.round(t.hp*e.mul),max:Math.round(t.hp*e.mul),dead:!1,respT:0,cd:ze(0,1),tgt:null,retT:0,face:0,anim:ze(0,6),moving:!1})}}function ax(i){let e=Math.floor(i/8),t=i%8/8*Math.PI*2+e*.4,n=4.5+e*2.8;return[f.hero.x+Math.cos(t)*n,f.hero.z+Math.sin(t)*n]}var Br=10,vl=new Map;function ox(){vl.clear();for(let i of f.enemies){if(i.dead)continue;let e=((i.x+400)/Br|0)*4096+((i.z+400)/Br|0),t=vl.get(e);t||(t=[],vl.set(e,t)),t.push(i)}}function An(i,e,t,n){let s=(i-t+400)/Br|0,r=(i+t+400)/Br|0,a=(e-t+400)/Br|0,o=(e+t+400)/Br|0;for(let l=s;l<=r;l++)for(let c=a;c<=o;c++){let h=vl.get(l*4096+c);if(h){for(let d of h)if(!d.dead&&n(d)===!0)return}}}function Or(i,e,t,n=!0){let s=null,r=t*t;return An(i,e,t,a=>{if(a.air&&!n)return;let o=st(i,e,a.x,a.z);o<r&&(r=o,s=a)}),s}function lx(i,e,t,n){let s=null,r=1e12,a=t*t;return An(i,e,t,o=>{if(o.air&&!n||st(i,e,o.x,o.z)>a)return;let l=o.x*o.x+o.z*o.z;l<r&&(r=l,s=o)}),s}function Yh(){let i=[],e=0;for(let n of wh){let s=gi[n];s.ring<=f.S.ring&&s.w>0&&(i.push(n),e+=s.w)}let t=Math.random()*e;for(let n of i)if(t-=gi[n].w,t<=0)return n;return"grunt"}function On(i,e,t){let n=gi[i],s=xl(),r=ot[f.S.ring]+8,a=n.hp*s.hp;i==="king"&&(a=n.hp*(1+3*rn()));let o={k:i,T:n,x:Math.cos(e)*r,z:Math.sin(e)*r,hp:a,max:a,spd:n.spd*ze(.9,1.1),dmg:n.dmg*s.dmg,sz:n.sz,r:n.sz*.9,air:!!n.air,face:e+Math.PI,tgt:null,retT:0,acd:ze(.3,1),slowT:0,slowA:0,burnT:0,burn:0,hitT:0,anim:ze(0,6),dead:!1,healT:2,raid:!1};return Object.assign(o,t||{}),f.enemies.push(o),o}function cx(){let i=ze(0,Math.PI*2),e=rn(),t=f.S.ring,n=Math.round((14+6*t+30*e)*1.35);f.raid={ang:i,queue:n,t:0,alive:0,boss:t>=3},Me("raidStart",{ang:i,n})}function hx(i){if(f.kingActive){f.spawnT-=i,f.spawnT<=0&&(f.spawnT=.6,f.enemies.length<160&&On(Yh(),ze(-2.3,-.8)));return}let e=rn(),t=f.S.ring;if(f.spawnT-=i,f.spawnT<=0&&(f.spawnT=1.5/((1+.2*(t-1))*(1+1.2*e))*ze(.7,1.3)*(f.raid?2.5:1),f.enemies.length<160&&On(Yh(),ze(0,Math.PI*2))),f.raid){let n=f.raid;for(n.t+=i;n.queue>0&&n.t>.12;){n.t-=.12,n.queue--;let s=On(Yh(),n.ang+ze(-.45,.45),{raid:!0})}if(n.queue===0&&n.boss){n.boss=!1;let s=f.S.ring,r=On("boss",n.ang,{raid:!0,bk:s,col:ys[s].col,bt:4});Me("banner",{icon:"\u{1F480}",title:ys[s].name+" appears!",sub:"Watch the red circles and dodge!",small:!0})}n.queue===0&&!n.boss&&!f.enemies.some(s=>s.raid&&!s.dead)&&(f.raid=null,f.S.st.raids++,f.S.gems+=10,bl(0+ze(-6,6),12+ze(0,4),!0),Me("raidEnd",{}),Me("checkpoint",{auto:!0}))}else{let n=f.raidT;f.raidT=((Th-f.tod)%1+1)%1*ja,n>20&&f.raidT<=20&&Me("raidWarn",{}),n<4&&f.raidT>ja-4&&cx()}}function an(i,e,t,n){if(i.dead)return;i.T.armor&&!t&&(e*=1-i.T.armor);let s=!1;n==="hero"&&Math.random()<(f.B.crit||0)/100&&(s=!0,e*=1+(f.B.critD||50)/100),i.hp-=e,i.hitT=.12,n==="hero"&&(s||Math.random()<.2)&&Me("dmg",{x:i.x,z:i.z,y:i.sz*2.4+(i.air?4:0),v:Math.round(e),crit:s}),i.hp<=0&&$h(i)}function Qp(){return 1+Math.min(f.combo.n,150)*.02}function Ml(){return 1+Math.min(f.combo.n,100)*.004}function $h(i){i.dead=!0;let e=f.S;e.st.kills++,e.st.kt[i.k]=(e.st.kt[i.k]||0)+1,f.combo.n++,f.combo.t=2.6,f.combo.n>e.st.bestCombo&&(e.st.bestCombo=f.combo.n),[10,25,50,100,200,300,500].includes(f.combo.n)&&(Me("combo",{n:f.combo.n}),e.coins+=Math.round(jt()*f.combo.n*.25)),Fh((i.T.coin*2+2)*(1+.5*(e.ring-1))*Qp()),f.B.vamp&&!f.hero.dead&&(f.hero.hp=Math.min(qt().maxhp,f.hero.hp+qt().maxhp*f.B.vamp/100));let t=i.T.boss?1:.012*(1+(f.B.luck||0)/100);if(Math.random()<t){let a=_s(i.k==="king"?4:i.T.boss?3:0,f.B.luck||0);f.loot.push({it:ni(a),x:i.x,z:i.z,t:0}),i.T.boss&&f.loot.push({it:ni(_s(2,f.B.luck||0)),x:i.x+2,z:i.z+1,t:0})}let n=xl(),s=i.T.coin*Math.pow(n.hp,.35)*(1+.1*Vn("gold"))*(1+(f.B.coin||0)/100)*Ml();i.k==="king"&&(s=i.T.coin),s=Math.max(1,Math.round(s));let r=Math.min(i.T.boss?24:s>30?4:s>6?3:s>2?2:1,s);for(let a=0;a<r;a++){let o=Math.random()*6.28,l=ze(3,9);f.drops.push({x:i.x,z:i.z,y:1+(i.air?4:0),vx:Math.cos(o)*l,vz:Math.sin(o)*l,vy:ze(6,11),v:Math.floor(s/r)+(a<s%r?1:0),t:0})}if(Me("kill",{x:i.x,z:i.z,y:i.air?4:0,sz:i.sz,col:i.col||i.T.col,boss:!!i.T.boss,face:i.face}),i.T.boss&&(e.st.bosses++,e.gems+=i.k==="king"?300:20,bl(i.x,i.z,!0),i.k==="king"?(e.kingBeaten=!0,f.kingActive=!1,Me("victory",{}),Me("checkpoint",{auto:!0})):Me("banner",{icon:"\u{1F480}",title:"Boss defeated!",sub:"+20 \u{1F48E} and a golden chest"})),i.T.split)for(let a=0;a<3;a++)On("runner",0,{x:i.x+ze(-2,2),z:i.z+ze(-2,2),raid:i.raid,hp:gi.runner.hp*xl().hp*1.4,max:gi.runner.hp*xl().hp*1.4});i.T.bomb&&ux(i)}function ux(i){Me("explode",{x:i.x,z:i.z,r:6,col:16742954});let e=36,t=f.hero;!t.dead&&st(t.x,t.z,i.x,i.z)<e&&ao(i.dmg);for(let n of f.soldiers)!n.dead&&st(n.x,n.z,i.x,i.z)<e&&oo(n,i.dmg);st(0,0,i.x,i.z)<15**2&&eu(i.dmg)}function ao(i){let e=f.hero,t=qt();e.dead||e.inv>0||(e.hp-=i*(1-t.armor),e.hurtT=0,Me("heroHurt",{}),e.hp<=0&&(e.hp=0,e.dead=!0,e.respT=4,Me("heroDown",{})))}function oo(i,e){i.hp-=e,i.hp<=0&&(i.dead=!0,i.respT=9,Me("soldierDown",{x:i.x,z:i.z}))}function eu(i){let e=f.castle;e.hp-=i,e.hurtT=0,Me("castleHurt",{}),e.hp<=0&&!f.over&&(e.hp=0,f.over=!0,Me("defeat",{}))}function dx(i){let e=f.hero;if(e.dead)return;let t=si();e.cd-=i;let n=f.S.set.manualAim&&(f.aimStick.x||f.aimStick.z),s=n?Or(e.x,e.z,t.range)||{x:e.x+f.aimStick.x,z:e.z+f.aimStick.z}:Or(e.x,e.z,t.range);if(n)e.aim=Math.atan2(f.aimStick.z,f.aimStick.x);else if(s){let a=Math.hypot(s.x-e.x,s.z-e.z)/(t.spd||999);e.aim=Math.atan2(s.z+(s.vz||0)*a-e.z,s.x+(s.vx||0)*a-e.x)}else{e.cd<0&&(e.cd=0);return}let r=0;for(;e.cd<=0&&r++<4;){e.cd+=1/t.rate;let a=2.6,o=e.aim;if(t.k==="laser"){em(e.x,e.z,o,t.range,t.dmg,"hero"),Me("beam",{x1:e.x,z1:e.z,y:a,a:o,len:t.range,col:8057087,w:.35}),Me("shoot",{k:"laser"});continue}let l=(t.pellets||1)+(f.B.multi||0);for(let c=0;c<l;c++){let h=o+(l>1?(c-(l-1)/2)*.08+ze(-.03,.03):t.k==="bullet"&&t.rate>4?ze(-.05,.05):0);f.proj.push({k:t.k,src:"hero",x:e.x+Math.cos(h)*1.5,z:e.z+Math.sin(h)*1.5,y:a,vx:Math.cos(h)*t.spd,vz:Math.sin(h)*t.spd,vy:0,dmg:t.dmg,pierce:t.pierce||0,hit:[],life:t.range/t.spd+.05,splash:t.splash||0,tg:t.k==="rocket"?s:null,spd:t.spd})}Me("shoot",{k:t.k,x:e.x,z:e.z,a:o})}}function em(i,e,t,n,s,r){let a=i+Math.cos(t)*n,o=e+Math.sin(t)*n,l=a-i,c=o-e,h=l*l+c*c,d=(i+a)/2,u=(e+o)/2;An(d,u,n/2+3,p=>{let g=((p.x-i)*l+(p.z-e)*c)/h;if(g<0||g>1)return;let v=i+l*g,x=e+c*g;st(v,x,p.x,p.z)<(p.r+.8)**2&&an(p,s,!0,r)})}function tm(){if(f.stormCd>0||f.hero.dead||f.over)return!1;let i=Vr();f.stormCd=i.cd;let e=f.hero,t=[];An(e.x,e.z,30,n=>{t.push(n)});for(let n=0;n<i.n;n++){let s,r;if(t.length&&Math.random()<.8){let a=t[Math.floor(Math.random()*t.length)];s=a.x+ze(-1.5,1.5),r=a.z+ze(-1.5,1.5)}else{let a=ze(0,6.28),o=ze(0,22);s=e.x+Math.cos(a)*o,r=e.z+Math.sin(a)*o}f.proj.push({k:"storm",src:"hero",x:s,z:r,y:ze(28,40),vx:0,vz:0,vy:-55,delay:ze(0,.8),dmg:i.dmg,splash:3.2,life:4,hit:[]})}return Me("storm",{x:e.x,z:e.z}),!0}function fx(i,e){let t=Qn[i.tt],n=ro(i);i.cd-=e,(i.retT===void 0||(i.retT-=e)<=0||!i.tgt||i.tgt.dead)&&(i.retT=.2,i.tgt=lx(i.x,i.z,n.range,!!t.air));let s=i.tgt;if(!s||s.dead||st(i.x,i.z,s.x,s.z)>n.range*n.range){i.tgt=null;return}if(i.ang=Math.atan2(s.z-i.z,s.x-i.x),i.cd>0)return;i.cd+=1/n.rate,i.cd<0&&(i.cd=0);let r=7+i.l*.25,a=s.air?5:s.sz;switch(i.fire=.15,i.tt){case"archer":if(f.proj.push({k:"tarrow",x:i.x,z:i.z,y:r,tg:s,spd:45,dmg:n.dmg,life:2}),i.l>=5){let o=Or(i.x,i.z,n.range)||s;f.proj.push({k:"tarrow",x:i.x,z:i.z,y:r,tg:o,spd:45,dmg:n.dmg*.7,life:2})}break;case"cannon":{let o=Math.hypot(s.x-i.x,s.z-i.z)/30;f.proj.push({k:"shell",x:i.x,z:i.z,y:r,sx:i.x,sz:i.z,tx:s.x+(s.vx||0)*o,tz:s.z+(s.vz||0)*o,T:o,t:0,h:3,dmg:n.dmg,splash:t.splash*(1+.05*i.l),life:5}),Me("shoot",{k:"cannon",x:i.x,z:i.z});break}case"mortar":{let o=Math.hypot(s.x-i.x,s.z-i.z)/18;f.proj.push({k:"shell",big:!0,x:i.x,z:i.z,y:r,sx:i.x,sz:i.z,tx:s.x+(s.vx||0)*o,tz:s.z+(s.vz||0)*o,T:o,t:0,h:14,dmg:n.dmg,splash:t.splash,life:6}),Me("shoot",{k:"cannon",x:i.x,z:i.z});break}case"frost":f.proj.push({k:"ice",x:i.x,z:i.z,y:r,tg:s,spd:38,dmg:n.dmg,slow:Math.min(.75,t.slow+.025*i.l),splash:t.splash,life:2});break;case"flame":f.proj.push({k:"flame",x:i.x,z:i.z,y:r-1,tg:s,spd:30,dmg:n.dmg,burn:t.burn*(1+.5*(i.l-1))*Math.pow(1.6,i.ring-1),life:1.2});break;case"tesla":{let o=[s],l=s,c=t.chain+Math.floor(i.l/3);for(let d=1;d<c;d++){let u=null,p=12*12;if(An(l.x,l.z,12,g=>{if(o.includes(g))return;let v=st(l.x,l.z,g.x,g.z);v<p&&(p=v,u=g)}),!u)break;o.push(u),l=u}let h=[[i.x,r+1,i.z]];o.forEach((d,u)=>{h.push([d.x,d.air?5:d.sz*1.2,d.z]),an(d,n.dmg*Math.pow(.85,u),!0)}),Me("bolt",{pts:h}),Me("shoot",{k:"zap"});break}case"laser":em(i.x,i.z,i.ang,n.range,n.dmg,"tower"),Me("beam",{x1:i.x,z1:i.z,y:r+.5,a:i.ang,len:n.range,col:16730808,w:.3});break;case"missile":for(let o=0;o<t.multi;o++){let l=o===0?s:Or(i.x+ze(-8,8),i.z+ze(-8,8),n.range)||s;f.proj.push({k:"missile",x:i.x+ze(-1,1),z:i.z+ze(-1,1),y:r,vx:ze(-6,6),vz:ze(-6,6),vy:18,tg:l,spd:34,dmg:n.dmg,splash:t.splash,life:4,hit:[]})}Me("shoot",{k:"rocket",x:i.x,z:i.z});break}}function Vp(i,e,t,n,s,r){An(i,e,t+3,a=>{a.air&&!s||st(i,e,a.x,a.z)<(t+a.r)**2&&an(a,n,r)}),Me("explode",{x:i,z:e,r:t,col:16752714})}function px(i){for(let t of f.proj){if(t.life-=i,t.life<=0){t.done=!0;continue}switch(t.k){case"arrow":case"bolt":case"bullet":case"pellet":{t.x+=t.vx*i,t.z+=t.vz*i,An(t.x,t.z,4,n=>{if(!t.hit.includes(n)&&st(t.x,t.z,n.x,n.z)<(n.r+.6)**2&&(t.hit.push(n),an(n,t.dmg,!1,"hero"),Me("hit",{x:t.x,z:t.z,y:n.air?5:n.sz,col:16773296}),t.hit.length>t.pierce))return t.done=!0,!0});break}case"rocket":case"missile":{if(t.tg&&!t.tg.dead){let s=t.tg.x-t.x,r=t.tg.z-t.z,a=(t.tg.air?5:1)-t.y,o=Math.hypot(s,r,a)||1,l=t.spd||40,c=Math.min(1,i*(t.k==="missile"?4:8));t.vx+=(s/o*l-t.vx)*c,t.vz+=(r/o*l-t.vz)*c,t.vy+=(a/o*l-t.vy)*c}else t.k==="missile"&&(t.vy-=30*i);t.x+=t.vx*i,t.z+=t.vz*i,t.y+=(t.vy||0)*i;let n=t.y<=.3;n||An(t.x,t.z,4,s=>{if(st(t.x,t.z,s.x,s.z)<(s.r+.8)**2)return n=!0,!0}),n&&(t.done=!0,Vp(t.x,t.z,t.splash,t.dmg,!0,!1));break}case"tarrow":case"ice":case"flame":{let n=t.tg;if(!n||n.dead){t.done=!0;break}let s=n.air?5:n.sz*1.1,r=n.x-t.x,a=n.z-t.z,o=s-t.y,l=Math.hypot(r,o,a),c=t.spd*i;l<=c+n.r*.5?(t.done=!0,t.k==="tarrow"?an(n,t.dmg,!1):t.k==="ice"?(An(n.x,n.z,t.splash+3,h=>{st(n.x,n.z,h.x,h.z)<(t.splash+h.r)**2&&(an(h,t.dmg,!0),h.slowT=2.2,h.slowA=Math.max(h.slowA,t.slow))}),Me("frost",{x:n.x,z:n.z,r:t.splash})):(an(n,t.dmg,!0),n.burnT=3,n.burn=Math.max(n.burn,t.burn))):(t.vx=r/l*t.spd,t.vy=o/l*t.spd,t.vz=a/l*t.spd,t.x+=t.vx*i,t.y+=t.vy*i,t.z+=t.vz*i);break}case"shell":{t.t+=i;let n=Math.min(1,t.t/t.T);t.x=t.sx+(t.tx-t.sx)*n,t.z=t.sz+(t.tz-t.sz)*n,t.y=7*(1-n)+Math.sin(n*Math.PI)*t.h,n>=1&&(t.done=!0,Vp(t.tx,t.tz,t.splash,t.dmg,!1,!1));break}case"storm":{if(t.delay>0){t.delay-=i;break}t.y+=t.vy*i,t.y<=0&&(t.done=!0,An(t.x,t.z,t.splash+3,n=>{st(t.x,t.z,n.x,n.z)<(t.splash+n.r)**2&&an(n,t.dmg,!0)}),Me("explode",{x:t.x,z:t.z,r:t.splash,col:10475775,small:!0}));break}case"carrow":{let n=t.tg;if(!n||n.dead){t.done=!0;break}let s=n.air?5:n.sz,r=n.x-t.x,a=n.z-t.z,o=s-t.y,l=Math.hypot(r,o,a),c=t.spd*i;l<=c+.5?(t.done=!0,an(n,t.dmg,!1)):(t.vx=r/l*t.spd,t.vy=o/l*t.spd,t.vz=a/l*t.spd,t.x+=t.vx*i,t.y+=t.vy*i,t.z+=t.vz*i);break}case"sarrow":{let n=t.tg;if(!n||n.dead){t.done=!0;break}let s=n.air?5:n.sz,r=n.x-t.x,a=n.z-t.z,o=s-t.y,l=Math.hypot(r,o,a),c=t.spd*i;l<=c+.5?(t.done=!0,an(n,t.dmg,!1)):(t.vx=r/l*t.spd,t.vy=o/l*t.spd,t.vz=a/l*t.spd,t.x+=t.vx*i,t.y+=t.vy*i,t.z+=t.vz*i);break}}}f.proj=f.proj.filter(t=>!t.done);let e=f.hero;for(let t of f.eproj){if(t.life-=i,t.x+=t.vx*i,t.z+=t.vz*i,t.life<=0){t.done=!0;continue}if(!e.dead&&st(t.x,t.z,e.x,e.z)<2.2){t.done=!0,ao(t.dmg);continue}for(let n of f.soldiers)if(!n.dead&&st(t.x,t.z,n.x,n.z)<1.6){t.done=!0,oo(n,t.dmg);break}!t.done&&t.x*t.x+t.z*t.z<100&&(t.done=!0,eu(t.dmg))}f.eproj=f.eproj.filter(t=>!t.done)}function mx(i){let e=f.hero;for(let t of f.enemies){if(t.dead)continue;if(t.anim+=i,t.hitT-=i,t.slowT>0&&(t.slowT-=i,t.slowT<=0&&(t.slowA=0)),t.burnT>0&&(t.burnT-=i,t.hp-=t.burn*i,t.hp<=0)){$h(t);continue}if(t.stunT>0){t.stunT-=i,t.vx=t.vz=0;continue}if(t.T.boss&&wx(t,i)){t.vx=t.vz=0;continue}if(t.T.heal&&(t.healT-=i,t.healT<=0&&(t.healT=2.4,Me("heal",{x:t.x,z:t.z}),An(t.x,t.z,9,u=>{u!==t&&st(u.x,u.z,t.x,t.z)<81&&(u.hp=Math.min(u.max,u.hp+u.max*.1))}))),t.retT-=i,t.retT<=0&&(t.retT=.35,t.tgt=null,!t.air&&!t.T.king)){let u=t.T.ranged?20:8,p=u*u;if(!e.dead){let g=st(t.x,t.z,e.x,e.z);g<p&&(p=g,t.tgt=e)}for(let g of f.soldiers){if(g.dead)continue;let v=st(t.x,t.z,g.x,g.z);v<p&&(p=v,t.tgt=g)}}let n=t.tgt;n&&n.dead&&(n=t.tgt=null),!n&&f.dungeon&&!e.dead&&(n=e);let s=n?n.x:0,r=n?n.z:0,a=n?t.T.ranged?t.T.ranged:t.r+1.3:t.T.ranged?Math.max(t.T.ranged,10+t.r):9.5+t.r,o=s-t.x,l=r-t.z,c=Math.hypot(o,l)||1,h=t.x,d=t.z;if(c>a){let u=t.spd*(t.slowT>0?1-t.slowA:1)*i;t.x+=o/c*u,t.z+=l/c*u,t.face=Math.atan2(l,o)}else if(t.face=Math.atan2(l,o),t.acd-=i,t.acd<=0){if(t.acd=t.T.ranged?1.6:1,t.atk=.25,t.T.bomb){t.hp=0,$h(t);continue}if(t.T.ranged){let u=Math.atan2(l,o);f.eproj.push({x:t.x,z:t.z,y:1.6,vx:Math.cos(u)*22,vz:Math.sin(u)*22,dmg:t.dmg,life:1.4})}else n?n===e?ao(t.dmg):oo(n,t.dmg):eu(t.dmg)}t.atk>0&&(t.atk-=i),t.vx=(t.x-h)/i,t.vz=(t.z-d)/i}if(!(f.frame&1))for(let t of f.enemies)t.dead||t.T.boss||An(t.x,t.z,3,n=>{if(n===t||n.air!==t.air)return;let s=t.x-n.x,r=t.z-n.z,a=Math.hypot(s,r),o=(t.r+n.r)*.85;if(a>.01&&a<o){let l=(o-a)*.25;t.x+=s/a*l,t.z+=r/a*l}});f.enemies=f.enemies.filter(t=>!t.dead)}function gx(i){let e=ri(),t=ei[e.tier],n=f.hero,s=qt();for(let r of f.soldiers){if(r.dead){r.respT-=i,r.respT<=0&&(r.dead=!1,r.hp=r.max,r.x=ze(-3,3),r.z=10,Me("soldierUp",{}));continue}if(r.anim+=i,r.cd-=i,r.retT-=i,r.retT<=0){r.retT=.3;let u=Or(r.x,r.z,t.range?t.range:10);r.tgt=u&&st(u.x,u.z,n.x,n.z)<30*30?u:null}let a,o,l;r.tgt&&!r.tgt.dead?(a=r.tgt.x,o=r.tgt.z,l=t.range?t.range*.9:r.tgt.r+1):(r.tgt=null,[a,o]=ax(r.i),l=.6);let c=a-r.x,h=o-r.z,d=Math.hypot(c,h)||1;if(r.moving=d>l,r.moving){let u=s.spd*(d>15?1.35:1.05)*i,p=Math.min(u,d-l);r.x+=c/d*p,r.z+=h/d*p,r.face=Math.atan2(h,c)}else if(r.tgt){if(r.face=Math.atan2(h,c),r.cd<=0){r.cd=1/t.rate,r.atk=.2;let u=t.dmg*e.mul*Math.pow(1.25,f.S.ring-1);t.range?(f.proj.push({k:"sarrow",st:e.tier,x:r.x,z:r.z,y:1.6,tg:r.tgt,spd:50,dmg:u,life:2}),e.tier>=3&&Me("shoot",{k:"musket",x:r.x,z:r.z})):(an(r.tgt,u,!1),Me("hit",{x:r.tgt.x,z:r.tgt.z,y:1,col:16777215}))}}else r.moving||(r.face=n.face);r.atk>0&&(r.atk-=i)}}function xx(i){let e=f.hero,t=null;if(!e.dead){for(let n of f.pads)if(vi(n)&&st(n.dx,n.dz,e.x,e.z)<3.4*3.4){t=n;break}}if(t!==f.curPad&&(f.curPad=t,f.padT=0),t&&t.l<Gn(t)&&(f.padT+=i,f.padT>.25)){let n=Wi(t);if(n===0)Zh(t);else if(f.S.coins>0){let s=Math.max(n/1,30),r=Math.min(s*i,f.S.coins,n-t.paid);f.S.coins-=r,t.paid+=r,f.paying=.15,t.paid>=n-.001&&Zh(t)}}f.paying>0&&(f.paying-=i);for(let n of f.pads)!n.l||!vi(n)||n.kind==="tower"&&(fx(n,i),n.fire>0&&(n.fire-=i))}function Zh(i){let e=f.S,t=i.l,n=i.kind==="armory"?si().tier:0,s=i.kind==="barracks"?ri().tier:0;switch(i.l++,i.paid=0,e.st.upgrades++,i.kind==="tower"&&e.st.towerUps++,$p(),Me("levelup",{pad:i,before:t}),i.kind){case"expand":e.ring++,e.gems+=25,Me("banner",{icon:"\u{1F6A9}",title:"New land: "+wn[e.ring].name,sub:"New towers, mines and stronger carrots ahead! +25 \u{1F48E}"}),Me("expand",{ring:e.ring}),Me("checkpoint",{auto:!0}),e.ring===6||e.ring===2||e.ring;break;case"king":f.kingActive=!0,On("king",-Math.PI/2,{bk:8,bt:3});for(let r=0;r<6;r++)On("golem",-Math.PI/2+ze(-.6,.6));Me("banner",{icon:"\u{1F451}",title:"The Carrot King awakens!",sub:"Defeat him to save the kingdom"});break;case"armory":{let r=si();r.tier!==n&&Me("banner",{icon:r.icon,title:"NEW WEAPON: "+r.name+"!",sub:"Your knight is way stronger now"});break}case"barracks":{Qh(!1);let r=ri();t===0?Me("banner",{icon:"\u2694\uFE0F",title:"Your army joins you!",sub:"Soldiers ride with you and fight"}):r.tier!==s&&Me("banner",{icon:"\u2694\uFE0F",title:"Army upgraded: "+ei[r.tier].name+"!",sub:r.count+" soldiers fight by your side"});break}case"smith":{let r=qt();f.hero.hp=r.maxhp;break}case"castle":{let r=yi();f.castle.hp=r.maxhp;break}case"stable":(i.l===4||i.l===7||i.l===10)&&Me("banner",{icon:"\u{1F40E}",title:["","","","","White Stallion!","","","Armored Warhorse!","","","Golden Unicorn!"][i.l],sub:"Faster riding, bigger coin magnet"});break;case"tower":t===0?Me("banner",{icon:Qn[i.tt].icon,title:Qn[i.tt].name+" built!",sub:"Stand on its pad again to upgrade it",small:!0}):i.l===10&&Me("banner",{icon:"\u2B50",title:Qn[i.tt].name+" MAXED!",sub:"",small:!0});break;case"mine":t===0&&Me("banner",{icon:"\u26CF\uFE0F",title:"Gold mine opened!",sub:"Earns coins all the time",small:!0});break}f.income=jh(),Yp(),rn()>=1&&e.kingBeaten&&!e.finished&&(e.finished=!0,Me("finished",{}))}function bl(i,e,t){let n=yl().cost,s=Math.max(60,jt()*25);t&&(s*=2.5),f.chests.push({x:i,z:e,v:Math.round(s*(1+.1*Vn("gold"))),gold:!!t,t:0})}function vx(i){let e=f.hero,t=qt().mag;for(let n of f.drops){if(n.t+=i,n.vy-=30*i,n.y+=n.vy*i,n.y<.4&&(n.y=.4,n.vy=Math.abs(n.vy)*.35,n.vx*=.6,n.vz*=.6),e.dead){n.x+=n.vx*i,n.z+=n.vz*i;continue}let s=e.x-n.x,r=e.z-n.z,a=Math.hypot(s,r)||1;if(a<t){n.got=!0,f.S.coins+=n.v,f.S.st.coinsEarned+=n.v,n.bonus||(f.baseEarned=(f.baseEarned||0)+n.v),Me("coin",{v:n.v,x:n.x,z:n.z});continue}if(n.t>8){let o=n.t>8?60:40+(t-a)*3;n.vx+=s/a*o*i*5,n.vz+=r/a*o*i*5;let l=Math.hypot(n.vx,n.vz),c=55;l>c&&(n.vx*=c/l,n.vz*=c/l)}else n.vx*=Math.pow(.05,i),n.vz*=Math.pow(.05,i);n.x+=n.vx*i,n.z+=n.vz*i,a<1.8&&n.t>.25&&(n.got=!0,f.S.coins+=n.v,f.S.st.coinsEarned+=n.v,n.bonus||(f.baseEarned=(f.baseEarned||0)+n.v),Me("coin",{v:n.v}))}if(f.drops=f.drops.filter(n=>!n.got),f.chestT-=i,f.chestT<=0&&(f.chestT=ze(45,75),f.chests.length<3)){let n=ze(0,6.28),s=ze(22,ot[f.S.ring]-6);bl(Math.cos(n)*s,Math.sin(n)*s,Math.random()<.15),Me("toast",{text:"\u{1F381} A treasure chest appeared!"})}for(let n of f.chests)if(n.t+=i,!e.dead&&st(n.x,n.z,e.x,e.z)<3.5*3.5){n.done=!0,f.S.st.chests++,n.gold&&(f.S.gems+=3),Math.random()<(n.gold?.85:.3)&&f.loot.push({it:ni(_s(n.gold?2:0,f.B.luck||0)),x:n.x+1.5,z:n.z+1.5,t:0});let s=Math.min(20,Math.max(4,Math.round(n.v/15)));for(let r=0;r<s;r++){let a=ze(0,6.28),o=ze(3,9);f.drops.push({bonus:!0,x:n.x,z:n.z,y:1.5,vx:Math.cos(a)*o,vz:Math.sin(a)*o,vy:ze(10,16),v:Math.floor(n.v/s)+(r<n.v%s?1:0),t:0})}Me("chest",{x:n.x,z:n.z,gold:n.gold,v:n.v})}f.chests=f.chests.filter(n=>!n.done);for(let n of f.loot)n.t+=i,!e.dead&&n.t>.4&&st(n.x,n.z,e.x,e.z)<t*t&&(n.done=!0,Vi(n.it));f.loot=f.loot.filter(n=>!n.done)}function nm(i){let e=f.S.st;return i.startsWith("kt:")?e.kt[i.slice(3)]||0:e[i]||0}function im(i){let e=f.S,t=e.ring,n=Math.max(80,yl().cost),s=wh.filter(c=>gi[c].ring<=t&&c!=="grunt"&&gi[c].w>0),r=[()=>({t:"kills",n:25+8*t,txt:"Smash {n} carrots"}),()=>({t:"upgrades",n:4+t,txt:"Upgrade anything {n} times"}),()=>({t:"towerUps",n:3+Math.ceil(t/2),txt:"Upgrade towers {n} times"}),()=>({t:"coinsEarned",n:Math.round(n*2.5/10)*10,txt:"Collect {n} coins"}),()=>({t:"chests",n:2,txt:"Open {n} treasure chests"}),()=>({t:"raids",n:1,txt:"Survive the next night raid"})];s.length&&r.push(()=>{let c=s[Math.floor(Math.random()*s.length)];return{t:"kt:"+c,n:6+2*t,txt:"Defeat {n} "+gi[c].name+"s"}}),t>=3&&r.push(()=>({t:"bosses",n:1,txt:"Defeat a raid boss"}));let a=(e.quests||[]).map(c=>c.t),o,l=0;do o=r[Math.floor(Math.random()*r.length)](),l++;while(a.includes(o.t)&&l<20);return o.base=nm(o.t),o.txt=o.txt.replace("{n}",o.n.toLocaleString("en")),o.coins=Math.round(Math.max(80,jt()*45)/5)*5,o.gems=4+t,o}function Sl(i){return Math.min(i.n,nm(i.t)-i.base)}function yx(){let i=f.S;i.quests.forEach((e,t)=>{Sl(e)>=e.n&&(i.coins+=e.coins,i.gems+=e.gems,Me("quest",{q:e}),i.quests[t]=im(t))})}function _x(){let i=f.S;i.tut===0&&f.time>1?(i.tut=1,Me("tip",{text:"Drag anywhere to ride your horse. Your knight shoots by himself!"})):i.tut===1&&f.time>7?(i.tut=2,Me("tip",{text:"Ride onto a glowing pad to build. Follow the bouncing arrow!"})):i.tut===2&&i.st.upgrades>=1?(i.tut=3,Me("tip",{text:"Carrots drop coins. Smash them and keep building!"})):i.tut===3&&i.st.upgrades>=5?(i.tut=4,Me("tip",{text:"Tip: the Barracks gives you an army that rides with you."})):i.tut===4&&f.raidT<25&&f.raidT>20&&(i.tut=5,Me("tip",{text:"Night raids come every few minutes. Protect the castle!"}))}function tu(i){if(f.over)return;f.time+=i,f.S.time+=i,f.frame=(f.frame||0)+1,f.dungeon||(f.tod=(f.tod+i/ja)%1,f.S.tod=f.tod),f.combo.n&&(f.combo.t-=i,f.combo.t<=0&&(f.combo.n=0)),f.cryT>0&&(f.cryT-=i);for(let s in f.ab)f.ab[s]>0&&(f.ab[s]-=i);let e=f.hero,t=qt();if(e.inv>0&&(e.inv-=i),(e.dashT>0||e.jumpT>0)&&Sx(i),e.dead)e.respT-=i,e.respT<=0&&(e.dead=!1,e.hp=t.maxhp,e.x=0,e.z=14,Me("heroUp",{}));else if(!(e.dashT>0||e.jumpT>0)){let s=f.joy.x,r=f.joy.z,a=Math.hypot(s,r);if(a>1&&(s/=a,r/=a),e.moving=a>.1,e.moving&&(e.x+=s*t.spd*i,e.z+=r*t.spd*i,e.face=Math.atan2(r,s),e.anim+=i),!f.dungeon){let o=ot[f.S.ring]-1.5,l=Math.hypot(e.x,e.z);if(l>o&&(e.x*=o/l,e.z*=o/l),l<10.5){let c=10.5/Math.max(l,.01);e.x*=c,e.z*=c}}e.hurtT+=i,e.hurtT>4&&(e.hp=Math.min(t.maxhp,e.hp+t.maxhp*.06*i))}f.castle.hurtT+=i,ox(),dx(i),f.stormCd>0&&(f.stormCd-=i);let n=yi();if(f.castle.cd-=i,f.castle.cd<=0){let s=Or(0,0,n.range);if(s){f.castle.cd=1/n.rate;for(let r of[-6,6])f.proj.push({k:"carrow",x:r,z:-2,y:12,tg:s,spd:50,dmg:n.dmg,life:2})}}if(f.castle.hurtT>6&&(f.castle.hp=Math.min(n.maxhp,f.castle.hp+n.maxhp*.01*i)),f.dungeon||xx(i),gx(i),f.dungeon||hx(i),mx(i),px(i),vx(i),Ex(i),Op(i),f.mineT+=i,f.income>0){let s=f.income*i;f.S.coins+=s,f.S.st.coinsEarned+=s,f.baseEarned=(f.baseEarned||0)+s}if(f.mineT>4){f.mineT=0;for(let s of f.pads)s.kind==="mine"&&s.l&&vi(s)&&Me("mineTick",{pad:s,v:Math.round(Hr(s)*4)})}if(f.ernT=(f.ernT||0)+i,f.ernT>=5){let s=f.baseEarned-(f.ernLast??f.baseEarned);f.ernLast=f.baseEarned,f.S.ern=(f.S.ern||2)*.9+s/f.ernT*.1,f.ernT=0}f.questT+=i,f.questT>.5&&(f.questT=0,yx(),_x(),f.guide=yl())}function Mx(i){let e=Tp.find(s=>s.id===i),t=Vn(i);if(!e||t>=e.max)return!1;let n=Ap(t);return f.S.gems<n?!1:(f.S.gems-=n,f.S.perks[i]=t+1,f.income=jh(),i==="fort"&&(f.castle.hp=yi().maxhp),i==="army"&&Qh(!1),!0)}function nu(i){i=(i||"").trim().toLowerCase();let e=Rp[i];return e?f.S.codes[i]?{ok:!1,msg:"Code already used on this save"}:(f.S.codes[i]=!0,e.coins&&(f.S.coins+=e.coins),e.gems&&(f.S.gems+=e.gems),{ok:!0,msg:e.msg}):{ok:!1,msg:"Unknown code"}}function Gp(){let i=si();return i.dmg*i.rate*(i.pellets||1)*(1+(f.B.multi||0)*.6)}var bx=()=>1-(f.B.cdr||0)/100;function Wp(){let i=f.hero;return Math.hypot(f.joy.x,f.joy.z)>.15?Math.atan2(f.joy.z,f.joy.x):i.face}function iu(i){return i==="storm"?f.stormCd:f.ab[i]}function wl(i){if(i==="storm")return Vr().cd;let e=f.S.skills||{};return(Cp[i].cd-(i==="charge"?.5*(e.chargeM||0):0))*bx()}function cr(i){let e=f.hero;if(e.dead||f.over)return!1;if(i==="storm"){let t=tm();return t&&(f.S.st.abil=(f.S.st.abil||0)+1),t}if(f.ab[i]>0||e.dashT>0||e.jumpT>0)return!1;if(f.ab[i]=wl(i),f.S.st.abil=(f.S.st.abil||0)+1,i==="charge")e.dashT=.38,e.dashA=Wp(),e.face=e.dashA,e.inv=.45,e.hitSet=[],Me("charge",{});else if(i==="slam"){let t=Wp(),n=11;e.jumpT=.6,e.jumpMax=.6,e.jx0=e.x,e.jz0=e.z,e.jx1=e.x+Math.cos(t)*n,e.jz1=e.z+Math.sin(t)*n,e.inv=.7,e.face=t,Me("jump",{})}else if(i==="cry"){f.cryT=8+(f.B.cryT||0);let t=qt();e.hp=Math.min(t.maxhp,e.hp+t.maxhp*.25);for(let n of f.soldiers)n.dead||(n.hp=Math.min(n.max,n.hp+n.max*.4));Me("cry",{x:e.x,z:e.z})}return!0}function Xp(){if(f.dungeon)return;let i=f.hero,e=ot[f.S.ring]-1.5,t=Math.hypot(i.x,i.z);if(t>e&&(i.x*=e/t,i.z*=e/t),t<10.5){let n=10.5/Math.max(t,.01);i.x*=n,i.z*=n}}function Sx(i){let e=f.hero;if(e.dashT>0){e.dashT-=i;let t=55;e.x+=Math.cos(e.dashA)*t*i,e.z+=Math.sin(e.dashA)*t*i,e.anim+=i*2,e.moving=!0,Xp();let n=Gp()*1.6*(1+(f.B.chargeD||0)/100);An(e.x,e.z,5,s=>{e.hitSet.includes(s)||s.air||st(e.x,e.z,s.x,s.z)<(3+s.r)**2&&(e.hitSet.push(s),an(s,n,!1,"hero"),s.T.boss||(s.x+=Math.cos(e.dashA)*4+Math.cos(e.dashA+Math.PI/2)*(Math.random()-.5)*6,s.z+=Math.sin(e.dashA)*4,s.stunT=.6))})}else if(e.jumpT>0){e.jumpT-=i;let t=1-Math.max(0,e.jumpT)/e.jumpMax;if(e.x=e.jx0+(e.jx1-e.jx0)*t,e.z=e.jz0+(e.jz1-e.jz0)*t,e.jy=Math.sin(t*Math.PI)*7,Xp(),e.jumpT<=0){e.jy=0;let n=7.5*(1+(f.B.slamD||0)/200),s=Gp()*2.6*(1+(f.B.slamD||0)/100);An(e.x,e.z,n+3,r=>{if(st(e.x,e.z,r.x,r.z)<(n+r.r)**2)if(an(r,s,!0,"hero"),r.T.boss)r.stunT=.5;else{r.stunT=1.8;let a=Math.atan2(r.z-e.z,r.x-e.x);r.x+=Math.cos(a)*3,r.z+=Math.sin(a)*3}}),Me("slam",{x:e.x,z:e.z,r:n})}}}function wx(i,e){let t=f.hero,n=ys[i.bk||Math.min(8,f.S.ring)]||ys[1];if(i.dashT>0){i.dashT-=e,i.x+=Math.cos(i.dashA)*32*e,i.z+=Math.sin(i.dashA)*32*e,i.anim+=e*3,!t.dead&&st(i.x,i.z,t.x,t.z)<(i.r+2.5)**2&&!i.dashHit&&(i.dashHit=!0,ao(i.dmg*1.2));for(let o of f.soldiers)!o.dead&&st(i.x,i.z,o.x,o.z)<(i.r+1.5)**2&&oo(o,i.dmg);return!0}if(i.windT>0){if(i.windT-=e,i.windT<=0&&i.pending){let o=i.pending;if(i.pending=null,o==="charge"&&(i.dashT=.9,i.dashHit=!1),o==="fan"){for(let l=0;l<20;l++){let c=l/20*Math.PI*2+i.anim;f.eproj.push({x:i.x,z:i.z,y:2,vx:Math.cos(c)*18,vz:Math.sin(c)*18,dmg:i.dmg*.5,life:2.2,big:!0})}Me("bossFan",{x:i.x,z:i.z})}}return!0}if(i.bt=(i.bt===void 0?3:i.bt)-e,i.bt>0)return!1;let s=!t.dead&&st(i.x,i.z,t.x,t.z)<40*40,r=i.k==="king"?["slam","fan","summon","charge","meteor"]:n.atk,a=r[Math.floor(Math.random()*r.length)];if(i.bt=(i.k==="king"?3:4.5)+Math.random()*2,a==="slam")f.tele.push({k:"circle",x:i.x,z:i.z,r:8+i.r,t:0,T:1.3,dmg:i.dmg*1.4}),i.windT=1.3;else if(a==="summon"){for(let o=0;o<5;o++)On("runner",0,{x:i.x+ze(-4,4),z:i.z+ze(-4,4),raid:i.raid});Me("summon",{x:i.x,z:i.z})}else if(a==="fan")i.windT=.8,i.pending="fan",f.tele.push({k:"circle",x:i.x,z:i.z,r:i.r+3,t:0,T:.8,dmg:0});else if(a==="charge"&&s)i.dashA=Math.atan2(t.z-i.z,t.x-i.x),i.face=i.dashA,i.windT=1,i.pending="charge",f.tele.push({k:"line",x:i.x,z:i.z,a:i.dashA,len:30,w:i.r*2+1,t:0,T:1,dmg:0});else if(a==="meteor"&&s)for(let o=0;o<6;o++)f.tele.push({k:"circle",x:t.x+ze(-9,9),z:t.z+ze(-9,9),r:4,t:-o*.15,T:1.4,dmg:i.dmg*.9,meteor:!0});else f.tele.push({k:"circle",x:i.x,z:i.z,r:8+i.r,t:0,T:1.3,dmg:i.dmg*1.4}),i.windT=1.3;return!0}function Ex(i){let e=f.hero;for(let t of f.tele)if(t.t+=i,!(t.t<t.T)&&(t.done=!0,!(t.k!=="circle"||!t.dmg))){!e.dead&&st(e.x,e.z,t.x,t.z)<t.r*t.r&&ao(t.dmg);for(let n of f.soldiers)!n.dead&&st(n.x,n.z,t.x,t.z)<t.r*t.r&&oo(n,t.dmg);Me("explode",{x:t.x,z:t.z,r:t.r,col:t.meteor?16734746:16747082})}f.tele=f.tele.filter(t=>!t.done)}var of="170";var Tx=0,sm=1,Ax=2;var p0=1,lf=2,Ji=3,Is=0,Jt=1,cn=2,Si=0,ca=1,en=2,rm=3,am=4,Rx=5,xr=100,Cx=101,Px=102,Ix=103,Lx=104,Dx=200,Ux=201,Nx=202,zx=203,Fu=204,Bu=205,kx=206,Fx=207,Bx=208,Ox=209,Hx=210,Vx=211,Gx=212,Wx=213,Xx=214,Ou=0,Hu=1,Vu=2,fa=3,Gu=4,Wu=5,Xu=6,qu=7,m0=0,qx=1,Yx=2,Ps=0,cf=1,hf=2,uf=3,Do=4,$x=5,df=6,ff=7;var g0=300,pa=301,ma=302,Yu=303,$u=304,Dc=306,Eo=1e3,ji=1001,Zu=1002,Nn=1003,Zx=1004;var El=1005;var Mi=1006,ru=1007;var Qi=1008;var is=1009,x0=1010,v0=1011,To=1012,pf=1013,yr=1014,bi=1015,pi=1016,mf=1017,gf=1018,ga=1020,y0=35902,_0=1021,M0=1022,hi=1023,b0=1024,S0=1025,ha=1026,xa=1027,xf=1028,vf=1029,w0=1030,yf=1031;var _f=1033,ec=33776,tc=33777,nc=33778,ic=33779,Ju=35840,Ku=35841,ju=35842,Qu=35843,ed=36196,td=37492,nd=37496,id=37808,sd=37809,rd=37810,ad=37811,od=37812,ld=37813,cd=37814,hd=37815,ud=37816,dd=37817,fd=37818,pd=37819,md=37820,gd=37821,sc=36492,xd=36494,vd=36495,E0=36283,yd=36284,_d=36285,Md=36286;var rc=2300,bd=2301,au=2302,om=2400,lm=2401,cm=2402;var Jx=3200,Kx=3201;var T0=0,jx=1,Rs="",$t="srgb",wa="srgb-linear",Uc="linear",ut="srgb";var Gr=7680;var hm=519,Qx=512,ev=513,tv=514,A0=515,nv=516,iv=517,sv=518,rv=519,Sd=35044,R0=35048;var um="300 es",es=2e3,ac=2001,Ls=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],dm=1234567,_o=Math.PI/180,Ao=180/Math.PI;function ts(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]+"-"+on[e&255]+on[e>>8&255]+"-"+on[e>>16&15|64]+on[e>>24&255]+"-"+on[t&63|128]+on[t>>8&255]+"-"+on[t>>16&255]+on[t>>24&255]+on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function Zt(i,e,t){return Math.max(e,Math.min(t,i))}function Mf(i,e){return(i%e+e)%e}function av(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function ov(i,e,t){return i!==e?(t-i)/(e-i):0}function Mo(i,e,t){return(1-t)*i+t*e}function lv(i,e,t,n){return Mo(i,e,1-Math.exp(-t*n))}function cv(i,e=1){return e-Math.abs(Mf(i,e*2)-e)}function hv(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function uv(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function dv(i,e){return i+Math.floor(Math.random()*(e-i+1))}function fv(i,e){return i+Math.random()*(e-i)}function pv(i){return i*(.5-Math.random())}function mv(i){i!==void 0&&(dm=i);let e=dm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function gv(i){return i*_o}function xv(i){return i*Ao}function vv(i){return(i&i-1)===0&&i!==0}function yv(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function _v(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Mv(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),d=r((e-n)/2),u=a((e-n)/2),p=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*d,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*d,o*c);break;case"ZXZ":i.set(l*d,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*p,o*c);break;case"YXY":i.set(l*p,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ci(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function gt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var C0={DEG2RAD:_o,RAD2DEG:Ao,generateUUID:ts,clamp:Zt,euclideanModulo:Mf,mapLinear:av,inverseLerp:ov,lerp:Mo,damp:lv,pingpong:cv,smoothstep:hv,smootherstep:uv,randInt:dv,randFloat:fv,randFloatSpread:pv,seededRandom:mv,degToRad:gv,radToDeg:xv,isPowerOfTwo:vv,ceilPowerOfTwo:yv,floorPowerOfTwo:_v,setQuaternionFromProperEuler:Mv,normalize:gt,denormalize:ci},re=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Zt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ge=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],p=n[5],g=n[8],v=s[0],x=s[3],m=s[6],S=s[1],E=s[4],_=s[7],D=s[2],T=s[5],C=s[8];return r[0]=a*v+o*S+l*D,r[3]=a*x+o*E+l*T,r[6]=a*m+o*_+l*C,r[1]=c*v+h*S+d*D,r[4]=c*x+h*E+d*T,r[7]=c*m+h*_+d*C,r[2]=u*v+p*S+g*D,r[5]=u*x+p*E+g*T,r[8]=u*m+p*_+g*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*r,p=c*r-a*l,g=t*d+n*u+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=d*v,e[1]=(s*c-h*n)*v,e[2]=(o*n-s*a)*v,e[3]=u*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=p*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ou.makeScale(e,t)),this}rotate(e){return this.premultiply(ou.makeRotation(-e)),this}translate(e,t){return this.premultiply(ou.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ou=new Ge;function P0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function oc(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function bv(){let i=oc("canvas");return i.style.display="block",i}var fm={};function vo(i){i in fm||(fm[i]=!0,console.warn(i))}function Sv(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function wv(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Ev(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Ke={enabled:!0,workingColorSpace:wa,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===ut&&(i.r=ns(i.r),i.g=ns(i.g),i.b=ns(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===ut&&(i.r=ua(i.r),i.g=ua(i.g),i.b=ua(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Rs?Uc:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function ns(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ua(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var pm=[.64,.33,.3,.6,.15,.06],mm=[.2126,.7152,.0722],gm=[.3127,.329],xm=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vm=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ke.define({[wa]:{primaries:pm,whitePoint:gm,transfer:Uc,toXYZ:xm,fromXYZ:vm,luminanceCoefficients:mm,workingColorSpaceConfig:{unpackColorSpace:$t},outputColorSpaceConfig:{drawingBufferColorSpace:$t}},[$t]:{primaries:pm,whitePoint:gm,transfer:ut,toXYZ:xm,fromXYZ:vm,luminanceCoefficients:mm,outputColorSpaceConfig:{drawingBufferColorSpace:$t}}});var Wr,wd=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Wr===void 0&&(Wr=oc("canvas")),Wr.width=e.width,Wr.height=e.height;let n=Wr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Wr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=oc("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ns(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ns(t[n]/255)*255):t[n]=ns(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Tv=0,lc=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Tv++}),this.uuid=ts(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(lu(s[a].image)):r.push(lu(s[a]))}else r=lu(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function lu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?wd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Av=0,Rn=class i extends Ls{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ji,s=ji,r=Mi,a=Qi,o=hi,l=is,c=i.DEFAULT_ANISOTROPY,h=Rs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Av++}),this.uuid=ts(),this.name="",this.source=new lc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==g0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Eo:e.x=e.x-Math.floor(e.x);break;case ji:e.x=e.x<0?0:1;break;case Zu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Eo:e.y=e.y-Math.floor(e.y);break;case ji:e.y=e.y<0?0:1;break;case Zu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=g0;Rn.DEFAULT_ANISOTROPY=1;var Nt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],g=l[9],v=l[2],x=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(g-x)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(g+x)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,_=(p+1)/2,D=(m+1)/2,T=(h+u)/4,C=(d+v)/4,P=(g+x)/4;return E>_&&E>D?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=T/n,r=C/n):_>D?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=T/s,r=P/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=C/r,s=P/r),this.set(n,s,r,t),this}let S=Math.sqrt((x-g)*(x-g)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(S)<.001&&(S=1),this.x=(x-g)/S,this.y=(d-v)/S,this.z=(u-h)/S,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ed=class extends Ls{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Nt(0,0,e,t),this.scissorTest=!1,this.viewport=new Nt(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Rn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new lc(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends Ed{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},cc=class extends Rn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Td=class extends Rn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var hn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],p=r[a+1],g=r[a+2],v=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d;return}if(o===1){e[t+0]=u,e[t+1]=p,e[t+2]=g,e[t+3]=v;return}if(d!==v||l!==u||c!==p||h!==g){let x=1-o,m=l*u+c*p+h*g+d*v,S=m>=0?1:-1,E=1-m*m;if(E>Number.EPSILON){let D=Math.sqrt(E),T=Math.atan2(D,m*S);x=Math.sin(x*T)/D,o=Math.sin(o*T)/D}let _=o*S;if(l=l*x+u*_,c=c*x+p*_,h=h*x+g*_,d=d*x+v*_,x===1-o){let D=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=D,c*=D,h*=D,d*=D}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+h*d+l*p-c*u,e[t+1]=l*g+h*u+c*d-o*p,e[t+2]=c*g+h*p+o*u-l*d,e[t+3]=h*g-o*d-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d-u*p*g;break;case"YXZ":this._x=u*h*d+c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d+u*p*g;break;case"ZXY":this._x=u*h*d-c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d-u*p*g;break;case"ZYX":this._x=u*h*d-c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d+u*p*g;break;case"YZX":this._x=u*h*d+c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d-u*p*g;break;case"XZY":this._x=u*h*d-c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d+u*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>d){let p=2*Math.sqrt(1+n-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-n-d);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Zt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=a*d+this._w*u,this._x=n*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ym.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ym.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return cu.copy(this).projectOnVector(e),this.sub(cu)}reflect(e){return this.sub(cu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Zt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},cu=new I,ym=new hn,ss=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ai):ai.fromBufferAttribute(r,a),ai.applyMatrix4(e.matrixWorld),this.expandByPoint(ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Tl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Tl.copy(n.boundingBox)),Tl.applyMatrix4(e.matrixWorld),this.union(Tl)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ai),ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(lo),Al.subVectors(this.max,lo),Xr.subVectors(e.a,lo),qr.subVectors(e.b,lo),Yr.subVectors(e.c,lo),bs.subVectors(qr,Xr),Ss.subVectors(Yr,qr),hr.subVectors(Xr,Yr);let t=[0,-bs.z,bs.y,0,-Ss.z,Ss.y,0,-hr.z,hr.y,bs.z,0,-bs.x,Ss.z,0,-Ss.x,hr.z,0,-hr.x,-bs.y,bs.x,0,-Ss.y,Ss.x,0,-hr.y,hr.x,0];return!hu(t,Xr,qr,Yr,Al)||(t=[1,0,0,0,1,0,0,0,1],!hu(t,Xr,qr,Yr,Al))?!1:(Rl.crossVectors(bs,Ss),t=[Rl.x,Rl.y,Rl.z],hu(t,Xr,qr,Yr,Al))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Xi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Xi=[new I,new I,new I,new I,new I,new I,new I,new I],ai=new I,Tl=new ss,Xr=new I,qr=new I,Yr=new I,bs=new I,Ss=new I,hr=new I,lo=new I,Al=new I,Rl=new I,ur=new I;function hu(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ur.fromArray(i,r);let o=s.x*Math.abs(ur.x)+s.y*Math.abs(ur.y)+s.z*Math.abs(ur.z),l=e.dot(ur),c=t.dot(ur),h=n.dot(ur);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Rv=new ss,co=new I,uu=new I,Ds=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Rv.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;co.subVectors(e,this.center);let t=co.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(co,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(uu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(co.copy(e.center).add(uu)),this.expandByPoint(co.copy(e.center).sub(uu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},qi=new I,du=new I,Cl=new I,ws=new I,fu=new I,Pl=new I,pu=new I,hc=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=qi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qi.copy(this.origin).addScaledVector(this.direction,t),qi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){du.copy(e).add(t).multiplyScalar(.5),Cl.copy(t).sub(e).normalize(),ws.copy(this.origin).sub(du);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Cl),o=ws.dot(this.direction),l=-ws.dot(Cl),c=ws.lengthSq(),h=Math.abs(1-a*a),d,u,p,g;if(h>0)if(d=a*l-o,u=a*o-l,g=r*h,d>=0)if(u>=-g)if(u<=g){let v=1/h;d*=v,u*=v,p=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(du).addScaledVector(Cl,u),p}intersectSphere(e,t){qi.subVectors(e.center,this.origin);let n=qi.dot(this.direction),s=qi.dot(qi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,qi)!==null}intersectTriangle(e,t,n,s,r){fu.subVectors(t,e),Pl.subVectors(n,e),pu.crossVectors(fu,Pl);let a=this.direction.dot(pu),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ws.subVectors(this.origin,e);let l=o*this.direction.dot(Pl.crossVectors(ws,Pl));if(l<0)return null;let c=o*this.direction.dot(fu.cross(ws));if(c<0||l+c>a)return null;let h=-o*ws.dot(pu);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},tt=class i{constructor(e,t,n,s,r,a,o,l,c,h,d,u,p,g,v,x){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,d,u,p,g,v,x)}set(e,t,n,s,r,a,o,l,c,h,d,u,p,g,v,x){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=p,m[7]=g,m[11]=v,m[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/$r.setFromMatrixColumn(e,0).length(),r=1/$r.setFromMatrixColumn(e,1).length(),a=1/$r.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,p=a*d,g=o*h,v=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=p+g*c,t[5]=u-v*c,t[9]=-o*l,t[2]=v-u*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,p=l*d,g=c*h,v=c*d;t[0]=u+v*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=p*o-g,t[6]=v+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,p=l*d,g=c*h,v=c*d;t[0]=u-v*o,t[4]=-a*d,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*h,t[9]=v-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,p=a*d,g=o*h,v=o*d;t[0]=l*h,t[4]=g*c-p,t[8]=u*c+v,t[1]=l*d,t[5]=v*c+u,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,p=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=v-u*d,t[8]=g*d+p,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*d+g,t[10]=u-v*d}else if(e.order==="XZY"){let u=a*l,p=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+v,t[5]=a*h,t[9]=p*d-g,t[2]=g*d-p,t[6]=o*h,t[10]=v*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Cv,e,Pv)}lookAt(e,t,n){let s=this.elements;return Dn.subVectors(e,t),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),Es.crossVectors(n,Dn),Es.lengthSq()===0&&(Math.abs(n.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),Es.crossVectors(n,Dn)),Es.normalize(),Il.crossVectors(Dn,Es),s[0]=Es.x,s[4]=Il.x,s[8]=Dn.x,s[1]=Es.y,s[5]=Il.y,s[9]=Dn.y,s[2]=Es.z,s[6]=Il.z,s[10]=Dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],p=n[13],g=n[2],v=n[6],x=n[10],m=n[14],S=n[3],E=n[7],_=n[11],D=n[15],T=s[0],C=s[4],P=s[8],b=s[12],y=s[1],L=s[5],G=s[9],B=s[13],$=s[2],te=s[6],Y=s[10],ie=s[14],q=s[3],le=s[7],R=s[11],N=s[15];return r[0]=a*T+o*y+l*$+c*q,r[4]=a*C+o*L+l*te+c*le,r[8]=a*P+o*G+l*Y+c*R,r[12]=a*b+o*B+l*ie+c*N,r[1]=h*T+d*y+u*$+p*q,r[5]=h*C+d*L+u*te+p*le,r[9]=h*P+d*G+u*Y+p*R,r[13]=h*b+d*B+u*ie+p*N,r[2]=g*T+v*y+x*$+m*q,r[6]=g*C+v*L+x*te+m*le,r[10]=g*P+v*G+x*Y+m*R,r[14]=g*b+v*B+x*ie+m*N,r[3]=S*T+E*y+_*$+D*q,r[7]=S*C+E*L+_*te+D*le,r[11]=S*P+E*G+_*Y+D*R,r[15]=S*b+E*B+_*ie+D*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],p=e[14],g=e[3],v=e[7],x=e[11],m=e[15];return g*(+r*l*d-s*c*d-r*o*u+n*c*u+s*o*p-n*l*p)+v*(+t*l*p-t*c*u+r*a*u-s*a*p+s*c*h-r*l*h)+x*(+t*c*d-t*o*p-r*a*d+n*a*p+r*o*h-n*c*h)+m*(-s*o*h-t*l*d+t*o*u+s*a*d-n*a*u+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],p=e[11],g=e[12],v=e[13],x=e[14],m=e[15],S=d*x*c-v*u*c+v*l*p-o*x*p-d*l*m+o*u*m,E=g*u*c-h*x*c-g*l*p+a*x*p+h*l*m-a*u*m,_=h*v*c-g*d*c+g*o*p-a*v*p-h*o*m+a*d*m,D=g*d*l-h*v*l-g*o*u+a*v*u+h*o*x-a*d*x,T=t*S+n*E+s*_+r*D;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/T;return e[0]=S*C,e[1]=(v*u*r-d*x*r-v*s*p+n*x*p+d*s*m-n*u*m)*C,e[2]=(o*x*r-v*l*r+v*s*c-n*x*c-o*s*m+n*l*m)*C,e[3]=(d*l*r-o*u*r-d*s*c+n*u*c+o*s*p-n*l*p)*C,e[4]=E*C,e[5]=(h*x*r-g*u*r+g*s*p-t*x*p-h*s*m+t*u*m)*C,e[6]=(g*l*r-a*x*r-g*s*c+t*x*c+a*s*m-t*l*m)*C,e[7]=(a*u*r-h*l*r+h*s*c-t*u*c-a*s*p+t*l*p)*C,e[8]=_*C,e[9]=(g*d*r-h*v*r-g*n*p+t*v*p+h*n*m-t*d*m)*C,e[10]=(a*v*r-g*o*r+g*n*c-t*v*c-a*n*m+t*o*m)*C,e[11]=(h*o*r-a*d*r-h*n*c+t*d*c+a*n*p-t*o*p)*C,e[12]=D*C,e[13]=(h*v*s-g*d*s+g*n*u-t*v*u-h*n*x+t*d*x)*C,e[14]=(g*o*s-a*v*s-g*n*l+t*v*l+a*n*x-t*o*x)*C,e[15]=(a*d*s-h*o*s+h*n*l-t*d*l-a*n*u+t*o*u)*C,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,u=r*c,p=r*h,g=r*d,v=a*h,x=a*d,m=o*d,S=l*c,E=l*h,_=l*d,D=n.x,T=n.y,C=n.z;return s[0]=(1-(v+m))*D,s[1]=(p+_)*D,s[2]=(g-E)*D,s[3]=0,s[4]=(p-_)*T,s[5]=(1-(u+m))*T,s[6]=(x+S)*T,s[7]=0,s[8]=(g+E)*C,s[9]=(x-S)*C,s[10]=(1-(u+v))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=$r.set(s[0],s[1],s[2]).length(),a=$r.set(s[4],s[5],s[6]).length(),o=$r.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],oi.copy(this);let c=1/r,h=1/a,d=1/o;return oi.elements[0]*=c,oi.elements[1]*=c,oi.elements[2]*=c,oi.elements[4]*=h,oi.elements[5]*=h,oi.elements[6]*=h,oi.elements[8]*=d,oi.elements[9]*=d,oi.elements[10]*=d,t.setFromRotationMatrix(oi),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=es){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),u=(n+s)/(n-s),p,g;if(o===es)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===ac)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=es){let l=this.elements,c=1/(t-e),h=1/(n-s),d=1/(a-r),u=(t+e)*c,p=(n+s)*h,g,v;if(o===es)g=(a+r)*d,v=-2*d;else if(o===ac)g=r*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},$r=new I,oi=new tt,Cv=new I(0,0,0),Pv=new I(1,1,1),Es=new I,Il=new I,Dn=new I,_m=new tt,Mm=new hn,xn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Zt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Zt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Zt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return _m.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_m,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Mm.setFromEuler(this),this.setFromQuaternion(Mm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xn.DEFAULT_ORDER="XYZ";var uc=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Iv=0,bm=new I,Zr=new hn,Yi=new tt,Ll=new I,ho=new I,Lv=new I,Dv=new hn,Sm=new I(1,0,0),wm=new I(0,1,0),Em=new I(0,0,1),Tm={type:"added"},Uv={type:"removed"},Jr={type:"childadded",child:null},mu={type:"childremoved",child:null},tn=class i extends Ls{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Iv++}),this.uuid=ts(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new I,t=new xn,n=new hn,s=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new tt},normalMatrix:{value:new Ge}}),this.matrix=new tt,this.matrixWorld=new tt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new uc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zr.setFromAxisAngle(e,t),this.quaternion.multiply(Zr),this}rotateOnWorldAxis(e,t){return Zr.setFromAxisAngle(e,t),this.quaternion.premultiply(Zr),this}rotateX(e){return this.rotateOnAxis(Sm,e)}rotateY(e){return this.rotateOnAxis(wm,e)}rotateZ(e){return this.rotateOnAxis(Em,e)}translateOnAxis(e,t){return bm.copy(e).applyQuaternion(this.quaternion),this.position.add(bm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Sm,e)}translateY(e){return this.translateOnAxis(wm,e)}translateZ(e){return this.translateOnAxis(Em,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Yi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ll.copy(e):Ll.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ho.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yi.lookAt(ho,Ll,this.up):Yi.lookAt(Ll,ho,this.up),this.quaternion.setFromRotationMatrix(Yi),s&&(Yi.extractRotation(s.matrixWorld),Zr.setFromRotationMatrix(Yi),this.quaternion.premultiply(Zr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Tm),Jr.child=e,this.dispatchEvent(Jr),Jr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Uv),mu.child=e,this.dispatchEvent(mu),mu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Yi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Yi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Yi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Tm),Jr.child=e,this.dispatchEvent(Jr),Jr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ho,e,Lv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ho,Dv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};tn.DEFAULT_UP=new I(0,1,0);tn.DEFAULT_MATRIX_AUTO_UPDATE=!0;tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var li=new I,$i=new I,gu=new I,Zi=new I,Kr=new I,jr=new I,Am=new I,xu=new I,vu=new I,yu=new I,_u=new Nt,Mu=new Nt,bu=new Nt,Cs=class i{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),li.subVectors(e,t),s.cross(li);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){li.subVectors(s,t),$i.subVectors(n,t),gu.subVectors(e,t);let a=li.dot(li),o=li.dot($i),l=li.dot(gu),c=$i.dot($i),h=$i.dot(gu),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,p=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Zi)===null?!1:Zi.x>=0&&Zi.y>=0&&Zi.x+Zi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Zi.x),l.addScaledVector(a,Zi.y),l.addScaledVector(o,Zi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return _u.setScalar(0),Mu.setScalar(0),bu.setScalar(0),_u.fromBufferAttribute(e,t),Mu.fromBufferAttribute(e,n),bu.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(_u,r.x),a.addScaledVector(Mu,r.y),a.addScaledVector(bu,r.z),a}static isFrontFacing(e,t,n,s){return li.subVectors(n,t),$i.subVectors(e,t),li.cross($i).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return li.subVectors(this.c,this.b),$i.subVectors(this.a,this.b),li.cross($i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Kr.subVectors(s,n),jr.subVectors(r,n),xu.subVectors(e,n);let l=Kr.dot(xu),c=jr.dot(xu);if(l<=0&&c<=0)return t.copy(n);vu.subVectors(e,s);let h=Kr.dot(vu),d=jr.dot(vu);if(h>=0&&d<=h)return t.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Kr,a);yu.subVectors(e,r);let p=Kr.dot(yu),g=jr.dot(yu);if(g>=0&&p<=g)return t.copy(r);let v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(jr,o);let x=h*g-p*d;if(x<=0&&d-h>=0&&p-g>=0)return Am.subVectors(r,s),o=(d-h)/(d-h+(p-g)),t.copy(s).addScaledVector(Am,o);let m=1/(x+v+u);return a=v*m,o=u*m,t.copy(n).addScaledVector(Kr,a).addScaledVector(jr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},I0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ts={h:0,s:0,l:0},Dl={h:0,s:0,l:0};function Su(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ce=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=$t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ke.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ke.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=Ke.workingColorSpace){if(e=Mf(e,1),t=Zt(t,0,1),n=Zt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Su(a,r,e+1/3),this.g=Su(a,r,e),this.b=Su(a,r,e-1/3)}return Ke.toWorkingColorSpace(this,s),this}setStyle(e,t=$t){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=$t){let n=I0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ns(e.r),this.g=ns(e.g),this.b=ns(e.b),this}copyLinearToSRGB(e){return this.r=ua(e.r),this.g=ua(e.g),this.b=ua(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=$t){return Ke.fromWorkingColorSpace(ln.copy(this),e),Math.round(Zt(ln.r*255,0,255))*65536+Math.round(Zt(ln.g*255,0,255))*256+Math.round(Zt(ln.b*255,0,255))}getHexString(e=$t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.fromWorkingColorSpace(ln.copy(this),t);let n=ln.r,s=ln.g,r=ln.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ke.workingColorSpace){return Ke.fromWorkingColorSpace(ln.copy(this),t),e.r=ln.r,e.g=ln.g,e.b=ln.b,e}getStyle(e=$t){Ke.fromWorkingColorSpace(ln.copy(this),e);let t=ln.r,n=ln.g,s=ln.b;return e!==$t?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ts),this.setHSL(Ts.h+e,Ts.s+t,Ts.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ts),e.getHSL(Dl);let n=Mo(Ts.h,Dl.h,t),s=Mo(Ts.s,Dl.s,t),r=Mo(Ts.l,Dl.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new ce;ce.NAMES=I0;var Nv=0,rs=class extends Ls{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nv++}),this.uuid=ts(),this.name="",this.blending=ca,this.side=Is,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fu,this.blendDst=Bu,this.blendEquation=xr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ce(0,0,0),this.blendAlpha=0,this.depthFunc=fa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gr,this.stencilZFail=Gr,this.stencilZPass=Gr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ca&&(n.blending=this.blending),this.side!==Is&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Fu&&(n.blendSrc=this.blendSrc),this.blendDst!==Bu&&(n.blendDst=this.blendDst),this.blendEquation!==xr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==fa&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==hm&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Gr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Gr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},nt=class extends rs{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=m0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ft=new I,Ul=new re,Pt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Sd,this.updateRanges=[],this.gpuType=bi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ul.fromBufferAttribute(this,t),Ul.applyMatrix3(e),this.setXY(t,Ul.x,Ul.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix3(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix4(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyNormalMatrix(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.transformDirection(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ci(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=gt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ci(t,this.array)),t}setX(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ci(t,this.array)),t}setY(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ci(t,this.array)),t}setZ(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ci(t,this.array)),t}setW(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),s=gt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),s=gt(s,this.array),r=gt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Sd&&(e.usage=this.usage),e}};var dc=class extends Pt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var fc=class extends Pt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ye=class extends Pt{constructor(e,t,n){super(new Float32Array(e),t,n)}},zv=0,Wn=new tt,wu=new tn,Qr=new I,Un=new ss,uo=new ss,Yt=new I,It=class i extends Ls{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zv++}),this.uuid=ts(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(P0(e)?fc:dc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ge().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Wn.makeRotationFromQuaternion(e),this.applyMatrix4(Wn),this}rotateX(e){return Wn.makeRotationX(e),this.applyMatrix4(Wn),this}rotateY(e){return Wn.makeRotationY(e),this.applyMatrix4(Wn),this}rotateZ(e){return Wn.makeRotationZ(e),this.applyMatrix4(Wn),this}translate(e,t,n){return Wn.makeTranslation(e,t,n),this.applyMatrix4(Wn),this}scale(e,t,n){return Wn.makeScale(e,t,n),this.applyMatrix4(Wn),this}lookAt(e){return wu.lookAt(e),wu.updateMatrix(),this.applyMatrix4(wu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qr).negate(),this.translate(Qr.x,Qr.y,Qr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ye(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ss);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Un.setFromBufferAttribute(r),this.morphTargetsRelative?(Yt.addVectors(this.boundingBox.min,Un.min),this.boundingBox.expandByPoint(Yt),Yt.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(Yt)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ds);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let n=this.boundingSphere.center;if(Un.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];uo.setFromBufferAttribute(o),this.morphTargetsRelative?(Yt.addVectors(Un.min,uo.min),Un.expandByPoint(Yt),Yt.addVectors(Un.max,uo.max),Un.expandByPoint(Yt)):(Un.expandByPoint(uo.min),Un.expandByPoint(uo.max))}Un.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Yt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Yt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Yt.fromBufferAttribute(o,c),l&&(Qr.fromBufferAttribute(e,c),Yt.add(Qr)),s=Math.max(s,n.distanceToSquared(Yt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Pt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<n.count;P++)o[P]=new I,l[P]=new I;let c=new I,h=new I,d=new I,u=new re,p=new re,g=new re,v=new I,x=new I;function m(P,b,y){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,b),d.fromBufferAttribute(n,y),u.fromBufferAttribute(r,P),p.fromBufferAttribute(r,b),g.fromBufferAttribute(r,y),h.sub(c),d.sub(c),p.sub(u),g.sub(u);let L=1/(p.x*g.y-g.x*p.y);isFinite(L)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(L),x.copy(d).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(L),o[P].add(v),o[b].add(v),o[y].add(v),l[P].add(x),l[b].add(x),l[y].add(x))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let P=0,b=S.length;P<b;++P){let y=S[P],L=y.start,G=y.count;for(let B=L,$=L+G;B<$;B+=3)m(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let E=new I,_=new I,D=new I,T=new I;function C(P){D.fromBufferAttribute(s,P),T.copy(D);let b=o[P];E.copy(b),E.sub(D.multiplyScalar(D.dot(b))).normalize(),_.crossVectors(T,b);let L=_.dot(l[P])<0?-1:1;a.setXYZW(P,E.x,E.y,E.z,L)}for(let P=0,b=S.length;P<b;++P){let y=S[P],L=y.start,G=y.count;for(let B=L,$=L+G;B<$;B+=3)C(e.getX(B+0)),C(e.getX(B+1)),C(e.getX(B+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Pt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new I,r=new I,a=new I,o=new I,l=new I,c=new I,h=new I,d=new I;if(e)for(let u=0,p=e.count;u<p;u+=3){let g=e.getX(u+0),v=e.getX(u+1),x=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,x),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,x),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Yt.fromBufferAttribute(e,t),Yt.normalize(),e.setXYZ(t,Yt.x,Yt.y,Yt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),p=0,g=0;for(let v=0,x=l.length;v<x;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*h;for(let m=0;m<h;m++)u[g++]=c[p++]}return new Pt(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],p=e(u,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rm=new tt,dr=new hc,Nl=new Ds,Cm=new I,zl=new I,kl=new I,Fl=new I,Eu=new I,Bl=new I,Pm=new I,Ol=new I,ge=class extends tn{constructor(e=new It,t=new nt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Bl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(Eu.fromBufferAttribute(d,e),a?Bl.addScaledVector(Eu,h):Bl.addScaledVector(Eu.sub(t),h))}t.add(Bl)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Nl.copy(n.boundingSphere),Nl.applyMatrix4(r),dr.copy(e.ray).recast(e.near),!(Nl.containsPoint(dr.origin)===!1&&(dr.intersectSphere(Nl,Cm)===null||dr.origin.distanceToSquared(Cm)>(e.far-e.near)**2))&&(Rm.copy(r).invert(),dr.copy(e.ray).applyMatrix4(Rm),!(n.boundingBox!==null&&dr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,dr)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=u.length;g<v;g++){let x=u[g],m=a[x.materialIndex],S=Math.max(x.start,p.start),E=Math.min(o.count,Math.min(x.start+x.count,p.start+p.count));for(let _=S,D=E;_<D;_+=3){let T=o.getX(_),C=o.getX(_+1),P=o.getX(_+2);s=Hl(this,m,e,n,c,h,d,T,C,P),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let x=g,m=v;x<m;x+=3){let S=o.getX(x),E=o.getX(x+1),_=o.getX(x+2);s=Hl(this,a,e,n,c,h,d,S,E,_),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=u.length;g<v;g++){let x=u[g],m=a[x.materialIndex],S=Math.max(x.start,p.start),E=Math.min(l.count,Math.min(x.start+x.count,p.start+p.count));for(let _=S,D=E;_<D;_+=3){let T=_,C=_+1,P=_+2;s=Hl(this,m,e,n,c,h,d,T,C,P),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let x=g,m=v;x<m;x+=3){let S=x,E=x+1,_=x+2;s=Hl(this,a,e,n,c,h,d,S,E,_),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}};function kv(i,e,t,n,s,r,a,o){let l;if(e.side===Jt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Is,o),l===null)return null;Ol.copy(o),Ol.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ol);return c<t.near||c>t.far?null:{distance:c,point:Ol.clone(),object:i}}function Hl(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,zl),i.getVertexPosition(l,kl),i.getVertexPosition(c,Fl);let h=kv(i,e,t,n,zl,kl,Fl,Pm);if(h){let d=new I;Cs.getBarycoord(Pm,zl,kl,Fl,d),s&&(h.uv=Cs.getInterpolatedAttribute(s,o,l,c,d,new re)),r&&(h.uv1=Cs.getInterpolatedAttribute(r,o,l,c,d,new re)),a&&(h.normal=Cs.getInterpolatedAttribute(a,o,l,c,d,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new I,materialIndex:0};Cs.getNormal(zl,kl,Fl,u.normal),h.face=u,h.barycoord=d}return h}var vn=class i extends It{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,p=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ye(c,3)),this.setAttribute("normal",new Ye(h,3)),this.setAttribute("uv",new Ye(d,2));function g(v,x,m,S,E,_,D,T,C,P,b){let y=_/C,L=D/P,G=_/2,B=D/2,$=T/2,te=C+1,Y=P+1,ie=0,q=0,le=new I;for(let R=0;R<Y;R++){let N=R*L-B;for(let Se=0;Se<te;Se++){let Oe=Se*y-G;le[v]=Oe*S,le[x]=N*E,le[m]=$,c.push(le.x,le.y,le.z),le[v]=0,le[x]=0,le[m]=T>0?1:-1,h.push(le.x,le.y,le.z),d.push(Se/C),d.push(1-R/P),ie+=1}}for(let R=0;R<P;R++)for(let N=0;N<C;N++){let Se=u+N+te*R,Oe=u+N+te*(R+1),O=u+(N+1)+te*(R+1),K=u+(N+1)+te*R;l.push(Se,Oe,K),l.push(Oe,O,K),q+=6}o.addGroup(p,q,b),p+=q,u+=ie}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function va(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function mn(i){let e={};for(let t=0;t<i.length;t++){let n=va(i[t]);for(let s in n)e[s]=n[s]}return e}function Fv(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function L0(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ke.workingColorSpace}var ks={clone:va,merge:mn},Bv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ov=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yt=class extends rs{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bv,this.fragmentShader=Ov,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=va(e.uniforms),this.uniformsGroups=Fv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},pc=class extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tt,this.projectionMatrix=new tt,this.projectionMatrixInverse=new tt,this.coordinateSystem=es}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},As=new I,Im=new re,Lm=new re,Qt=class extends pc{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ao*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(_o*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ao*2*Math.atan(Math.tan(_o*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){As.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(As.x,As.y).multiplyScalar(-e/As.z),As.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(As.x,As.y).multiplyScalar(-e/As.z)}getViewSize(e,t){return this.getViewBounds(e,Im,Lm),t.subVectors(Lm,Im)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(_o*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ea=-90,ta=1,Ad=class extends tn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Qt(ea,ta,e,t);s.layers=this.layers,this.add(s);let r=new Qt(ea,ta,e,t);r.layers=this.layers,this.add(r);let a=new Qt(ea,ta,e,t);a.layers=this.layers,this.add(a);let o=new Qt(ea,ta,e,t);o.layers=this.layers,this.add(o);let l=new Qt(ea,ta,e,t);l.layers=this.layers,this.add(l);let c=new Qt(ea,ta,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===es)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ac)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(d,u,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},mc=class extends Rn{constructor(e,t,n,s,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:pa,super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Rd=class extends gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new mc(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Mi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new vn(5,5,5),r=new yt({name:"CubemapFromEquirect",uniforms:va(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Jt,blending:Si});r.uniforms.tEquirect.value=t;let a=new ge(s,r),o=t.minFilter;return t.minFilter===Qi&&(t.minFilter=Mi),new Ad(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Tu=new I,Hv=new I,Vv=new Ge,Ki=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Tu.subVectors(n,t).cross(Hv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Tu),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Vv.getNormalMatrix(e),s=this.coplanarPoint(Tu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},fr=new Ds,Vl=new I,Ro=class{constructor(e=new Ki,t=new Ki,n=new Ki,s=new Ki,r=new Ki,a=new Ki){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=es){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],d=s[6],u=s[7],p=s[8],g=s[9],v=s[10],x=s[11],m=s[12],S=s[13],E=s[14],_=s[15];if(n[0].setComponents(l-r,u-c,x-p,_-m).normalize(),n[1].setComponents(l+r,u+c,x+p,_+m).normalize(),n[2].setComponents(l+a,u+h,x+g,_+S).normalize(),n[3].setComponents(l-a,u-h,x-g,_-S).normalize(),n[4].setComponents(l-o,u-d,x-v,_-E).normalize(),t===es)n[5].setComponents(l+o,u+d,x+v,_+E).normalize();else if(t===ac)n[5].setComponents(o,d,v,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fr)}intersectsSprite(e){return fr.center.set(0,0,0),fr.radius=.7071067811865476,fr.applyMatrix4(e.matrixWorld),this.intersectsSphere(fr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Vl.x=s.normal.x>0?e.max.x:e.min.x,Vl.y=s.normal.y>0?e.max.y:e.min.y,Vl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Vl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function D0(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Gv(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,h);else{d.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<d.length;p++){let g=d[u],v=d[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++u,d[u]=v)}d.length=u+1;for(let p=0,g=d.length;p<g;p++){let v=d[p];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Cn=class i extends It{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=e/o,u=t/l,p=[],g=[],v=[],x=[];for(let m=0;m<h;m++){let S=m*u-a;for(let E=0;E<c;E++){let _=E*d-r;g.push(_,-S,0),v.push(0,0,1),x.push(E/o),x.push(1-m/l)}}for(let m=0;m<l;m++)for(let S=0;S<o;S++){let E=S+c*m,_=S+c*(m+1),D=S+1+c*(m+1),T=S+1+c*m;p.push(E,_,T),p.push(_,D,T)}this.setIndex(p),this.setAttribute("position",new Ye(g,3)),this.setAttribute("normal",new Ye(v,3)),this.setAttribute("uv",new Ye(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Wv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xv=`#ifdef USE_ALPHAHASH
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
#endif`,qv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$v=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jv=`#ifdef USE_AOMAP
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
#endif`,Kv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jv=`#ifdef USE_BATCHING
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
#endif`,Qv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ey=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ty=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ny=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iy=`#ifdef USE_IRIDESCENCE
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
#endif`,sy=`#ifdef USE_BUMPMAP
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
#endif`,ry=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ay=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,oy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ly=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cy=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,hy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,uy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,dy=`#if defined( USE_COLOR_ALPHA )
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
#endif`,fy=`#define PI 3.141592653589793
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
} // validated`,py=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,my=`vec3 transformedNormal = objectNormal;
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
#endif`,gy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_y="gl_FragColor = linearToOutputTexel( gl_FragColor );",My=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,by=`#ifdef USE_ENVMAP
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
#endif`,Sy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,wy=`#ifdef USE_ENVMAP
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
#endif`,Ey=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ty=`#ifdef USE_ENVMAP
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
#endif`,Ay=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ry=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Py=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Iy=`#ifdef USE_GRADIENTMAP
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
}`,Ly=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Uy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ny=`uniform bool receiveShadow;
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
#endif`,zy=`#ifdef USE_ENVMAP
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
#endif`,ky=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Fy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,By=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Oy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hy=`PhysicalMaterial material;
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
#endif`,Vy=`struct PhysicalMaterial {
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
}`,Gy=`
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
#endif`,Wy=`#if defined( RE_IndirectDiffuse )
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
#endif`,Xy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qy=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yy=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$y=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zy=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ky=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qy=`#if defined( USE_POINTS_UV )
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
#endif`,e_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,t_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,n_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,i_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,s_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,r_=`#ifdef USE_MORPHTARGETS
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
#endif`,a_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,o_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,l_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,c_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,u_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,d_=`#ifdef USE_NORMALMAP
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
#endif`,f_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,p_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,m_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,g_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,x_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,v_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,y_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,__=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,M_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,b_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,S_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,w_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,E_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,T_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,A_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,R_=`float getShadowMask() {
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
}`,C_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,P_=`#ifdef USE_SKINNING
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
#endif`,I_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,L_=`#ifdef USE_SKINNING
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
#endif`,D_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,U_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,N_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,z_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,k_=`#ifdef USE_TRANSMISSION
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
#endif`,F_=`#ifdef USE_TRANSMISSION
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
#endif`,B_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,G_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,W_=`uniform sampler2D t2D;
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
}`,X_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,q_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Y_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Z_=`#include <common>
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
}`,J_=`#if DEPTH_PACKING == 3200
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
}`,K_=`#define DISTANCE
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
}`,j_=`#define DISTANCE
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
}`,Q_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,e1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t1=`uniform float scale;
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
}`,n1=`uniform vec3 diffuse;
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
}`,i1=`#include <common>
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
}`,s1=`uniform vec3 diffuse;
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
}`,r1=`#define LAMBERT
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
}`,a1=`#define LAMBERT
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
}`,o1=`#define MATCAP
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
}`,l1=`#define MATCAP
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
}`,c1=`#define NORMAL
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
}`,h1=`#define NORMAL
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
}`,u1=`#define PHONG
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
}`,d1=`#define PHONG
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
}`,f1=`#define STANDARD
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
}`,p1=`#define STANDARD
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
}`,m1=`#define TOON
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
}`,g1=`#define TOON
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
}`,x1=`uniform float size;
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
}`,v1=`uniform vec3 diffuse;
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
}`,y1=`#include <common>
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
}`,_1=`uniform vec3 color;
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
}`,M1=`uniform float rotation;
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
}`,b1=`uniform vec3 diffuse;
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
}`,Xe={alphahash_fragment:Wv,alphahash_pars_fragment:Xv,alphamap_fragment:qv,alphamap_pars_fragment:Yv,alphatest_fragment:$v,alphatest_pars_fragment:Zv,aomap_fragment:Jv,aomap_pars_fragment:Kv,batching_pars_vertex:jv,batching_vertex:Qv,begin_vertex:ey,beginnormal_vertex:ty,bsdfs:ny,iridescence_fragment:iy,bumpmap_pars_fragment:sy,clipping_planes_fragment:ry,clipping_planes_pars_fragment:ay,clipping_planes_pars_vertex:oy,clipping_planes_vertex:ly,color_fragment:cy,color_pars_fragment:hy,color_pars_vertex:uy,color_vertex:dy,common:fy,cube_uv_reflection_fragment:py,defaultnormal_vertex:my,displacementmap_pars_vertex:gy,displacementmap_vertex:xy,emissivemap_fragment:vy,emissivemap_pars_fragment:yy,colorspace_fragment:_y,colorspace_pars_fragment:My,envmap_fragment:by,envmap_common_pars_fragment:Sy,envmap_pars_fragment:wy,envmap_pars_vertex:Ey,envmap_physical_pars_fragment:zy,envmap_vertex:Ty,fog_vertex:Ay,fog_pars_vertex:Ry,fog_fragment:Cy,fog_pars_fragment:Py,gradientmap_pars_fragment:Iy,lightmap_pars_fragment:Ly,lights_lambert_fragment:Dy,lights_lambert_pars_fragment:Uy,lights_pars_begin:Ny,lights_toon_fragment:ky,lights_toon_pars_fragment:Fy,lights_phong_fragment:By,lights_phong_pars_fragment:Oy,lights_physical_fragment:Hy,lights_physical_pars_fragment:Vy,lights_fragment_begin:Gy,lights_fragment_maps:Wy,lights_fragment_end:Xy,logdepthbuf_fragment:qy,logdepthbuf_pars_fragment:Yy,logdepthbuf_pars_vertex:$y,logdepthbuf_vertex:Zy,map_fragment:Jy,map_pars_fragment:Ky,map_particle_fragment:jy,map_particle_pars_fragment:Qy,metalnessmap_fragment:e_,metalnessmap_pars_fragment:t_,morphinstance_vertex:n_,morphcolor_vertex:i_,morphnormal_vertex:s_,morphtarget_pars_vertex:r_,morphtarget_vertex:a_,normal_fragment_begin:o_,normal_fragment_maps:l_,normal_pars_fragment:c_,normal_pars_vertex:h_,normal_vertex:u_,normalmap_pars_fragment:d_,clearcoat_normal_fragment_begin:f_,clearcoat_normal_fragment_maps:p_,clearcoat_pars_fragment:m_,iridescence_pars_fragment:g_,opaque_fragment:x_,packing:v_,premultiplied_alpha_fragment:y_,project_vertex:__,dithering_fragment:M_,dithering_pars_fragment:b_,roughnessmap_fragment:S_,roughnessmap_pars_fragment:w_,shadowmap_pars_fragment:E_,shadowmap_pars_vertex:T_,shadowmap_vertex:A_,shadowmask_pars_fragment:R_,skinbase_vertex:C_,skinning_pars_vertex:P_,skinning_vertex:I_,skinnormal_vertex:L_,specularmap_fragment:D_,specularmap_pars_fragment:U_,tonemapping_fragment:N_,tonemapping_pars_fragment:z_,transmission_fragment:k_,transmission_pars_fragment:F_,uv_pars_fragment:B_,uv_pars_vertex:O_,uv_vertex:H_,worldpos_vertex:V_,background_vert:G_,background_frag:W_,backgroundCube_vert:X_,backgroundCube_frag:q_,cube_vert:Y_,cube_frag:$_,depth_vert:Z_,depth_frag:J_,distanceRGBA_vert:K_,distanceRGBA_frag:j_,equirect_vert:Q_,equirect_frag:e1,linedashed_vert:t1,linedashed_frag:n1,meshbasic_vert:i1,meshbasic_frag:s1,meshlambert_vert:r1,meshlambert_frag:a1,meshmatcap_vert:o1,meshmatcap_frag:l1,meshnormal_vert:c1,meshnormal_frag:h1,meshphong_vert:u1,meshphong_frag:d1,meshphysical_vert:f1,meshphysical_frag:p1,meshtoon_vert:m1,meshtoon_frag:g1,points_vert:x1,points_frag:v1,shadow_vert:y1,shadow_frag:_1,sprite_vert:M1,sprite_frag:b1},fe={common:{diffuse:{value:new ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new ce(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},_i={basic:{uniforms:mn([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:mn([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new ce(0)}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:mn([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new ce(0)},specular:{value:new ce(1118481)},shininess:{value:30}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:mn([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:mn([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new ce(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:mn([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:mn([fe.points,fe.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:mn([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:mn([fe.common,fe.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:mn([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:mn([fe.sprite,fe.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distanceRGBA:{uniforms:mn([fe.common,fe.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distanceRGBA_vert,fragmentShader:Xe.distanceRGBA_frag},shadow:{uniforms:mn([fe.lights,fe.fog,{color:{value:new ce(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};_i.physical={uniforms:mn([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new ce(0)},specularColor:{value:new ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};var Gl={r:0,b:0,g:0},pr=new xn,S1=new tt;function w1(i,e,t,n,s,r,a){let o=new ce(0),l=r===!0?0:1,c,h,d=null,u=0,p=null;function g(S){let E=S.isScene===!0?S.background:null;return E&&E.isTexture&&(E=(S.backgroundBlurriness>0?t:e).get(E)),E}function v(S){let E=!1,_=g(S);_===null?m(o,l):_&&_.isColor&&(m(_,1),E=!0);let D=i.xr.getEnvironmentBlendMode();D==="additive"?n.buffers.color.setClear(0,0,0,1,a):D==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||E)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(S,E){let _=g(E);_&&(_.isCubeTexture||_.mapping===Dc)?(h===void 0&&(h=new ge(new vn(1,1,1),new yt({name:"BackgroundCubeMaterial",uniforms:va(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:Jt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(D,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),pr.copy(E.backgroundRotation),pr.x*=-1,pr.y*=-1,pr.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(pr.y*=-1,pr.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(S1.makeRotationFromEuler(pr)),h.material.toneMapped=Ke.getTransfer(_.colorSpace)!==ut,(d!==_||u!==_.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,d=_,u=_.version,p=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new ge(new Cn(2,2),new yt({name:"BackgroundMaterial",uniforms:va(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:Is,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=Ke.getTransfer(_.colorSpace)!==ut,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||u!==_.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,d=_,u=_.version,p=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function m(S,E){S.getRGB(Gl,L0(i)),n.buffers.color.setClear(Gl.r,Gl.g,Gl.b,E,a)}return{getClearColor:function(){return o},setClearColor:function(S,E=1){o.set(S),l=E,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,m(o,l)},render:v,addToRenderList:x}}function E1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(y,L,G,B,$){let te=!1,Y=d(B,G,L);r!==Y&&(r=Y,c(r.object)),te=p(y,B,G,$),te&&g(y,B,G,$),$!==null&&e.update($,i.ELEMENT_ARRAY_BUFFER),(te||a)&&(a=!1,_(y,L,G,B),$!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function d(y,L,G){let B=G.wireframe===!0,$=n[y.id];$===void 0&&($={},n[y.id]=$);let te=$[L.id];te===void 0&&(te={},$[L.id]=te);let Y=te[B];return Y===void 0&&(Y=u(l()),te[B]=Y),Y}function u(y){let L=[],G=[],B=[];for(let $=0;$<t;$++)L[$]=0,G[$]=0,B[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:G,attributeDivisors:B,object:y,attributes:{},index:null}}function p(y,L,G,B){let $=r.attributes,te=L.attributes,Y=0,ie=G.getAttributes();for(let q in ie)if(ie[q].location>=0){let R=$[q],N=te[q];if(N===void 0&&(q==="instanceMatrix"&&y.instanceMatrix&&(N=y.instanceMatrix),q==="instanceColor"&&y.instanceColor&&(N=y.instanceColor)),R===void 0||R.attribute!==N||N&&R.data!==N.data)return!0;Y++}return r.attributesNum!==Y||r.index!==B}function g(y,L,G,B){let $={},te=L.attributes,Y=0,ie=G.getAttributes();for(let q in ie)if(ie[q].location>=0){let R=te[q];R===void 0&&(q==="instanceMatrix"&&y.instanceMatrix&&(R=y.instanceMatrix),q==="instanceColor"&&y.instanceColor&&(R=y.instanceColor));let N={};N.attribute=R,R&&R.data&&(N.data=R.data),$[q]=N,Y++}r.attributes=$,r.attributesNum=Y,r.index=B}function v(){let y=r.newAttributes;for(let L=0,G=y.length;L<G;L++)y[L]=0}function x(y){m(y,0)}function m(y,L){let G=r.newAttributes,B=r.enabledAttributes,$=r.attributeDivisors;G[y]=1,B[y]===0&&(i.enableVertexAttribArray(y),B[y]=1),$[y]!==L&&(i.vertexAttribDivisor(y,L),$[y]=L)}function S(){let y=r.newAttributes,L=r.enabledAttributes;for(let G=0,B=L.length;G<B;G++)L[G]!==y[G]&&(i.disableVertexAttribArray(G),L[G]=0)}function E(y,L,G,B,$,te,Y){Y===!0?i.vertexAttribIPointer(y,L,G,$,te):i.vertexAttribPointer(y,L,G,B,$,te)}function _(y,L,G,B){v();let $=B.attributes,te=G.getAttributes(),Y=L.defaultAttributeValues;for(let ie in te){let q=te[ie];if(q.location>=0){let le=$[ie];if(le===void 0&&(ie==="instanceMatrix"&&y.instanceMatrix&&(le=y.instanceMatrix),ie==="instanceColor"&&y.instanceColor&&(le=y.instanceColor)),le!==void 0){let R=le.normalized,N=le.itemSize,Se=e.get(le);if(Se===void 0)continue;let Oe=Se.buffer,O=Se.type,K=Se.bytesPerElement,ue=O===i.INT||O===i.UNSIGNED_INT||le.gpuType===pf;if(le.isInterleavedBufferAttribute){let ne=le.data,de=ne.stride,ye=le.offset;if(ne.isInstancedInterleavedBuffer){for(let Ne=0;Ne<q.locationSize;Ne++)m(q.location+Ne,ne.meshPerAttribute);y.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let Ne=0;Ne<q.locationSize;Ne++)x(q.location+Ne);i.bindBuffer(i.ARRAY_BUFFER,Oe);for(let Ne=0;Ne<q.locationSize;Ne++)E(q.location+Ne,N/q.locationSize,O,R,de*K,(ye+N/q.locationSize*Ne)*K,ue)}else{if(le.isInstancedBufferAttribute){for(let ne=0;ne<q.locationSize;ne++)m(q.location+ne,le.meshPerAttribute);y.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let ne=0;ne<q.locationSize;ne++)x(q.location+ne);i.bindBuffer(i.ARRAY_BUFFER,Oe);for(let ne=0;ne<q.locationSize;ne++)E(q.location+ne,N/q.locationSize,O,R,N*K,N/q.locationSize*ne*K,ue)}}else if(Y!==void 0){let R=Y[ie];if(R!==void 0)switch(R.length){case 2:i.vertexAttrib2fv(q.location,R);break;case 3:i.vertexAttrib3fv(q.location,R);break;case 4:i.vertexAttrib4fv(q.location,R);break;default:i.vertexAttrib1fv(q.location,R)}}}}S()}function D(){P();for(let y in n){let L=n[y];for(let G in L){let B=L[G];for(let $ in B)h(B[$].object),delete B[$];delete L[G]}delete n[y]}}function T(y){if(n[y.id]===void 0)return;let L=n[y.id];for(let G in L){let B=L[G];for(let $ in B)h(B[$].object),delete B[$];delete L[G]}delete n[y.id]}function C(y){for(let L in n){let G=n[L];if(G[y.id]===void 0)continue;let B=G[y.id];for(let $ in B)h(B[$].object),delete B[$];delete G[y.id]}}function P(){b(),a=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:b,dispose:D,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:x,disableUnusedAttributes:S}}function T1(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),t.update(h,n,d))}function o(c,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let p=0;for(let g=0;g<d;g++)p+=h[g];t.update(p,n,1)}function l(c,h,d,u){if(d===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],h[g],u[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,d);let g=0;for(let v=0;v<d;v++)g+=h[v]*u[v];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function A1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==hi&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let P=C===pi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==is&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==bi&&!P)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:x,maxAttributes:m,maxVertexUniforms:S,maxVaryings:E,maxFragmentUniforms:_,vertexTextures:D,maxSamples:T}}function R1(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Ki,o=new Ge,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||n!==0||s;return s=u,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,p){let g=d.clippingPlanes,v=d.clipIntersection,x=d.clipShadows,m=i.get(d);if(!s||g===null||g.length===0||r&&!x)r?h(null):c();else{let S=r?0:n,E=S*4,_=m.clippingState||null;l.value=_,_=h(g,u,E,p);for(let D=0;D!==E;++D)_[D]=t[D];m.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,p,g){let v=d!==null?d.length:0,x=null;if(v!==0){if(x=l.value,g!==!0||x===null){let m=p+v*4,S=u.matrixWorldInverse;o.getNormalMatrix(S),(x===null||x.length<m)&&(x=new Float32Array(m));for(let E=0,_=p;E!==v;++E,_+=4)a.copy(d[E]).applyMatrix4(S,o),a.normal.toArray(x,_),x[_+3]=a.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,x}}function C1(i){let e=new WeakMap;function t(a,o){return o===Yu?a.mapping=pa:o===$u&&(a.mapping=ma),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Yu||o===$u)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Rd(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var ya=class extends pc{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},la=4,Dm=[.125,.215,.35,.446,.526,.582],vr=20,Au=new ya,Um=new ce,Ru=null,Cu=0,Pu=0,Iu=!1,gr=(1+Math.sqrt(5))/2,na=1/gr,Nm=[new I(-gr,na,0),new I(gr,na,0),new I(-na,0,gr),new I(na,0,gr),new I(0,gr,-na),new I(0,gr,na),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],gc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Ru=this._renderer.getRenderTarget(),Cu=this._renderer.getActiveCubeFace(),Pu=this._renderer.getActiveMipmapLevel(),Iu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=km(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ru,Cu,Pu),this._renderer.xr.enabled=Iu,e.scissorTest=!1,Wl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===pa||e.mapping===ma?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ru=this._renderer.getRenderTarget(),Cu=this._renderer.getActiveCubeFace(),Pu=this._renderer.getActiveMipmapLevel(),Iu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Mi,minFilter:Mi,generateMipmaps:!1,type:pi,format:hi,colorSpace:wa,depthBuffer:!1},s=zm(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=zm(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=P1(r)),this._blurMaterial=I1(r,e,t)}return s}_compileMaterial(e){let t=new ge(this._lodPlanes[0],e);this._renderer.compile(t,Au)}_sceneToCubeUV(e,t,n,s){let o=new Qt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(Um),h.toneMapping=Ps,h.autoClear=!1;let p=new nt({name:"PMREM.Background",side:Jt,depthWrite:!1,depthTest:!1}),g=new ge(new vn,p),v=!1,x=e.background;x?x.isColor&&(p.color.copy(x),e.background=null,v=!0):(p.color.copy(Um),v=!0);for(let m=0;m<6;m++){let S=m%3;S===0?(o.up.set(0,l[m],0),o.lookAt(c[m],0,0)):S===1?(o.up.set(0,0,l[m]),o.lookAt(0,c[m],0)):(o.up.set(0,l[m],0),o.lookAt(0,0,c[m]));let E=this._cubeSize;Wl(s,S*E,m>2?E:0,E,E),h.setRenderTarget(s),v&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=d,e.background=x}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===pa||e.mapping===ma;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=km());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new ge(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Wl(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Au)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Nm[(s-r-1)%Nm.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new ge(this._lodPlanes[s],c),u=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*vr-1),v=r/g,x=isFinite(r)?1+Math.floor(h*v):vr;x>vr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${vr}`);let m=[],S=0;for(let C=0;C<vr;++C){let P=C/v,b=Math.exp(-P*P/2);m.push(b),C===0?S+=b:C<x&&(S+=2*b)}for(let C=0;C<m.length;C++)m[C]=m[C]/S;u.envMap.value=e.texture,u.samples.value=x,u.weights.value=m,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:E}=this;u.dTheta.value=g,u.mipInt.value=E-n;let _=this._sizeLods[s],D=3*_*(s>E-la?s-E+la:0),T=4*(this._cubeSize-_);Wl(t,D,T,3*_,2*_),l.setRenderTarget(t),l.render(d,Au)}};function P1(i){let e=[],t=[],n=[],s=i,r=i-la+1+Dm.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-la?l=Dm[a-i+la-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],p=6,g=6,v=3,x=2,m=1,S=new Float32Array(v*g*p),E=new Float32Array(x*g*p),_=new Float32Array(m*g*p);for(let T=0;T<p;T++){let C=T%3*2/3-1,P=T>2?0:-1,b=[C,P,0,C+2/3,P,0,C+2/3,P+1,0,C,P,0,C+2/3,P+1,0,C,P+1,0];S.set(b,v*g*T),E.set(u,x*g*T);let y=[T,T,T,T,T,T];_.set(y,m*g*T)}let D=new It;D.setAttribute("position",new Pt(S,v)),D.setAttribute("uv",new Pt(E,x)),D.setAttribute("faceIndex",new Pt(_,m)),e.push(D),s>la&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function zm(i,e,t){let n=new gn(i,e,t);return n.texture.mapping=Dc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Wl(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function I1(i,e,t){let n=new Float32Array(vr),s=new I(0,1,0);return new yt({name:"SphericalGaussianBlur",defines:{n:vr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:bf(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function km(){return new yt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bf(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function Fm(){return new yt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Si,depthTest:!1,depthWrite:!1})}function bf(){return`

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
	`}function L1(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Yu||l===$u,h=l===pa||l===ma;if(c||h){let d=e.get(o),u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return t===null&&(t=new gc(i)),d=c?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{let p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new gc(i)),d=c?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function D1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&vo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function U1(i,e,t,n){let s={},r=new WeakMap;function a(d){let u=d.target;u.index!==null&&e.remove(u.index);for(let g in u.attributes)e.remove(u.attributes[g]);for(let g in u.morphAttributes){let v=u.morphAttributes[g];for(let x=0,m=v.length;x<m;x++)e.remove(v[x])}u.removeEventListener("dispose",a),delete s[u.id];let p=r.get(u);p&&(e.remove(p),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(d,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,t.memory.geometries++),u}function l(d){let u=d.attributes;for(let g in u)e.update(u[g],i.ARRAY_BUFFER);let p=d.morphAttributes;for(let g in p){let v=p[g];for(let x=0,m=v.length;x<m;x++)e.update(v[x],i.ARRAY_BUFFER)}}function c(d){let u=[],p=d.index,g=d.attributes.position,v=0;if(p!==null){let S=p.array;v=p.version;for(let E=0,_=S.length;E<_;E+=3){let D=S[E+0],T=S[E+1],C=S[E+2];u.push(D,T,T,C,C,D)}}else if(g!==void 0){let S=g.array;v=g.version;for(let E=0,_=S.length/3-1;E<_;E+=3){let D=E+0,T=E+1,C=E+2;u.push(D,T,T,C,C,D)}}else return;let x=new(P0(u)?fc:dc)(u,1);x.version=v;let m=r.get(d);m&&e.remove(m),r.set(d,x)}function h(d){let u=r.get(d);if(u){let p=d.index;p!==null&&u.version<p.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function N1(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,p){i.drawElements(n,p,r,u*a),t.update(p,n,1)}function c(u,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,u*a,g),t.update(p,n,g))}function h(u,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,u,0,g);let x=0;for(let m=0;m<g;m++)x+=p[m];t.update(x,n,1)}function d(u,p,g,v){if(g===0)return;let x=e.get("WEBGL_multi_draw");if(x===null)for(let m=0;m<u.length;m++)c(u[m]/a,p[m],v[m]);else{x.multiDrawElementsInstancedWEBGL(n,p,0,r,u,0,v,0,g);let m=0;for(let S=0;S<g;S++)m+=p[S]*v[S];t.update(m,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function z1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function k1(i,e,t){let n=new WeakMap,s=new Nt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let b=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",b)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],E=0;p===!0&&(E=1),g===!0&&(E=2),v===!0&&(E=3);let _=o.attributes.position.count*E,D=1;_>e.maxTextureSize&&(D=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let T=new Float32Array(_*D*4*d),C=new cc(T,_,D,d);C.type=bi,C.needsUpdate=!0;let P=E*4;for(let y=0;y<d;y++){let L=x[y],G=m[y],B=S[y],$=_*D*4*y;for(let te=0;te<L.count;te++){let Y=te*P;p===!0&&(s.fromBufferAttribute(L,te),T[$+Y+0]=s.x,T[$+Y+1]=s.y,T[$+Y+2]=s.z,T[$+Y+3]=0),g===!0&&(s.fromBufferAttribute(G,te),T[$+Y+4]=s.x,T[$+Y+5]=s.y,T[$+Y+6]=s.z,T[$+Y+7]=0),v===!0&&(s.fromBufferAttribute(B,te),T[$+Y+8]=s.x,T[$+Y+9]=s.y,T[$+Y+10]=s.z,T[$+Y+11]=B.itemSize===4?s.w:1)}}u={count:d,texture:C,size:new re(_,D)},n.set(o,u),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function F1(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,d=e.get(l,h);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return d}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var xc=class extends Rn{constructor(e,t,n,s,r,a,o,l,c,h=ha){if(h!==ha&&h!==xa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ha&&(n=yr),n===void 0&&h===xa&&(n=ga),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Nn,this.minFilter=l!==void 0?l:Nn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},U0=new Rn,Bm=new xc(1,1),N0=new cc,z0=new Td,k0=new mc,Om=[],Hm=[],Vm=new Float32Array(16),Gm=new Float32Array(9),Wm=new Float32Array(4);function Ea(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Om[s];if(r===void 0&&(r=new Float32Array(s),Om[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Vt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Gt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Nc(i,e){let t=Hm[e];t===void 0&&(t=new Int32Array(e),Hm[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function B1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function O1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2fv(this.addr,e),Gt(t,e)}}function H1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Vt(t,e))return;i.uniform3fv(this.addr,e),Gt(t,e)}}function V1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4fv(this.addr,e),Gt(t,e)}}function G1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Gt(t,e)}else{if(Vt(t,n))return;Wm.set(n),i.uniformMatrix2fv(this.addr,!1,Wm),Gt(t,n)}}function W1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Gt(t,e)}else{if(Vt(t,n))return;Gm.set(n),i.uniformMatrix3fv(this.addr,!1,Gm),Gt(t,n)}}function X1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Gt(t,e)}else{if(Vt(t,n))return;Vm.set(n),i.uniformMatrix4fv(this.addr,!1,Vm),Gt(t,n)}}function q1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Y1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2iv(this.addr,e),Gt(t,e)}}function $1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;i.uniform3iv(this.addr,e),Gt(t,e)}}function Z1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4iv(this.addr,e),Gt(t,e)}}function J1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function K1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2uiv(this.addr,e),Gt(t,e)}}function j1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;i.uniform3uiv(this.addr,e),Gt(t,e)}}function Q1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4uiv(this.addr,e),Gt(t,e)}}function eM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Bm.compareFunction=A0,r=Bm):r=U0,t.setTexture2D(e||r,s)}function tM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||z0,s)}function nM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||k0,s)}function iM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||N0,s)}function sM(i){switch(i){case 5126:return B1;case 35664:return O1;case 35665:return H1;case 35666:return V1;case 35674:return G1;case 35675:return W1;case 35676:return X1;case 5124:case 35670:return q1;case 35667:case 35671:return Y1;case 35668:case 35672:return $1;case 35669:case 35673:return Z1;case 5125:return J1;case 36294:return K1;case 36295:return j1;case 36296:return Q1;case 35678:case 36198:case 36298:case 36306:case 35682:return eM;case 35679:case 36299:case 36307:return tM;case 35680:case 36300:case 36308:case 36293:return nM;case 36289:case 36303:case 36311:case 36292:return iM}}function rM(i,e){i.uniform1fv(this.addr,e)}function aM(i,e){let t=Ea(e,this.size,2);i.uniform2fv(this.addr,t)}function oM(i,e){let t=Ea(e,this.size,3);i.uniform3fv(this.addr,t)}function lM(i,e){let t=Ea(e,this.size,4);i.uniform4fv(this.addr,t)}function cM(i,e){let t=Ea(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function hM(i,e){let t=Ea(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function uM(i,e){let t=Ea(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function dM(i,e){i.uniform1iv(this.addr,e)}function fM(i,e){i.uniform2iv(this.addr,e)}function pM(i,e){i.uniform3iv(this.addr,e)}function mM(i,e){i.uniform4iv(this.addr,e)}function gM(i,e){i.uniform1uiv(this.addr,e)}function xM(i,e){i.uniform2uiv(this.addr,e)}function vM(i,e){i.uniform3uiv(this.addr,e)}function yM(i,e){i.uniform4uiv(this.addr,e)}function _M(i,e,t){let n=this.cache,s=e.length,r=Nc(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||U0,r[a])}function MM(i,e,t){let n=this.cache,s=e.length,r=Nc(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||z0,r[a])}function bM(i,e,t){let n=this.cache,s=e.length,r=Nc(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||k0,r[a])}function SM(i,e,t){let n=this.cache,s=e.length,r=Nc(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||N0,r[a])}function wM(i){switch(i){case 5126:return rM;case 35664:return aM;case 35665:return oM;case 35666:return lM;case 35674:return cM;case 35675:return hM;case 35676:return uM;case 5124:case 35670:return dM;case 35667:case 35671:return fM;case 35668:case 35672:return pM;case 35669:case 35673:return mM;case 5125:return gM;case 36294:return xM;case 36295:return vM;case 36296:return yM;case 35678:case 36198:case 36298:case 36306:case 35682:return _M;case 35679:case 36299:case 36307:return MM;case 35680:case 36300:case 36308:case 36293:return bM;case 36289:case 36303:case 36311:case 36292:return SM}}var Cd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=sM(t.type)}},Pd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=wM(t.type)}},Id=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Lu=/(\w+)(\])?(\[|\.)?/g;function Xm(i,e){i.seq.push(e),i.map[e.id]=e}function EM(i,e,t){let n=i.name,s=n.length;for(Lu.lastIndex=0;;){let r=Lu.exec(n),a=Lu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Xm(t,c===void 0?new Cd(o,i,e):new Pd(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new Id(o),Xm(t,d)),t=d}}}var da=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);EM(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function qm(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var TM=37297,AM=0;function RM(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Ym=new Ge;function CM(i){Ke._getMatrix(Ym,Ke.workingColorSpace,i);let e=`mat3( ${Ym.elements.map(t=>t.toFixed(4))} )`;switch(Ke.getTransfer(i)){case Uc:return[e,"LinearTransferOETF"];case ut:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function $m(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+RM(i.getShaderSource(e),a)}else return s}function PM(i,e){let t=CM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function IM(i,e){let t;switch(e){case cf:t="Linear";break;case hf:t="Reinhard";break;case uf:t="Cineon";break;case Do:t="ACESFilmic";break;case df:t="AgX";break;case ff:t="Neutral";break;case $x:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Xl=new I;function LM(){Ke.getLuminanceCoefficients(Xl);let i=Xl.x.toFixed(4),e=Xl.y.toFixed(4),t=Xl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function DM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yo).join(`
`)}function UM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function NM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function yo(i){return i!==""}function Zm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Jm(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var zM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ld(i){return i.replace(zM,FM)}var kM=new Map;function FM(i,e){let t=Xe[e];if(t===void 0){let n=kM.get(e);if(n!==void 0)t=Xe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ld(t)}var BM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Km(i){return i.replace(BM,OM)}function OM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function jm(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function HM(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===p0?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===lf?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ji&&(e="SHADOWMAP_TYPE_VSM"),e}function VM(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case pa:case ma:e="ENVMAP_TYPE_CUBE";break;case Dc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function GM(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ma:e="ENVMAP_MODE_REFRACTION";break}return e}function WM(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case m0:e="ENVMAP_BLENDING_MULTIPLY";break;case qx:e="ENVMAP_BLENDING_MIX";break;case Yx:e="ENVMAP_BLENDING_ADD";break}return e}function XM(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function qM(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=HM(t),c=VM(t),h=GM(t),d=WM(t),u=XM(t),p=DM(t),g=UM(r),v=s.createProgram(),x,m,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(yo).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(yo).join(`
`),m.length>0&&(m+=`
`)):(x=[jm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yo).join(`
`),m=[jm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ps?"#define TONE_MAPPING":"",t.toneMapping!==Ps?Xe.tonemapping_pars_fragment:"",t.toneMapping!==Ps?IM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,PM("linearToOutputTexel",t.outputColorSpace),LM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(yo).join(`
`)),a=Ld(a),a=Zm(a,t),a=Jm(a,t),o=Ld(o),o=Zm(o,t),o=Jm(o,t),a=Km(a),o=Km(o),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,x=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===um?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===um?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let E=S+x+a,_=S+m+o,D=qm(s,s.VERTEX_SHADER,E),T=qm(s,s.FRAGMENT_SHADER,_);s.attachShader(v,D),s.attachShader(v,T),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function C(L){if(i.debug.checkShaderErrors){let G=s.getProgramInfoLog(v).trim(),B=s.getShaderInfoLog(D).trim(),$=s.getShaderInfoLog(T).trim(),te=!0,Y=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(te=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,D,T);else{let ie=$m(s,D,"vertex"),q=$m(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+G+`
`+ie+`
`+q)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(B===""||$==="")&&(Y=!1);Y&&(L.diagnostics={runnable:te,programLog:G,vertexShader:{log:B,prefix:x},fragmentShader:{log:$,prefix:m}})}s.deleteShader(D),s.deleteShader(T),P=new da(s,v),b=NM(s,v)}let P;this.getUniforms=function(){return P===void 0&&C(this),P};let b;this.getAttributes=function(){return b===void 0&&C(this),b};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(v,TM)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=AM++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=D,this.fragmentShader=T,this}var YM=0,Dd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ud(e),t.set(e,n)),n}},Ud=class{constructor(e){this.id=YM++,this.code=e,this.usedTimes=0}};function $M(i,e,t,n,s,r,a){let o=new uc,l=new Dd,c=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return c.add(b),b===0?"uv":`uv${b}`}function x(b,y,L,G,B){let $=G.fog,te=B.geometry,Y=b.isMeshStandardMaterial?G.environment:null,ie=(b.isMeshStandardMaterial?t:e).get(b.envMap||Y),q=ie&&ie.mapping===Dc?ie.image.height:null,le=g[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let R=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,N=R!==void 0?R.length:0,Se=0;te.morphAttributes.position!==void 0&&(Se=1),te.morphAttributes.normal!==void 0&&(Se=2),te.morphAttributes.color!==void 0&&(Se=3);let Oe,O,K,ue;if(le){let mt=_i[le];Oe=mt.vertexShader,O=mt.fragmentShader}else Oe=b.vertexShader,O=b.fragmentShader,l.update(b),K=l.getVertexShaderID(b),ue=l.getFragmentShaderID(b);let ne=i.getRenderTarget(),de=i.state.buffers.depth.getReversed(),ye=B.isInstancedMesh===!0,Ne=B.isBatchedMesh===!0,$e=!!b.map,Be=!!b.matcap,pt=!!ie,k=!!b.aoMap,dn=!!b.lightMap,Ze=!!b.bumpMap,Qe=!!b.normalMap,De=!!b.displacementMap,Et=!!b.emissiveMap,Le=!!b.metalnessMap,A=!!b.roughnessMap,M=b.anisotropy>0,V=b.clearcoat>0,Q=b.dispersion>0,se=b.iridescence>0,J=b.sheen>0,Pe=b.transmission>0,me=M&&!!b.anisotropyMap,we=V&&!!b.clearcoatMap,it=V&&!!b.clearcoatNormalMap,ae=V&&!!b.clearcoatRoughnessMap,Ee=se&&!!b.iridescenceMap,Ue=se&&!!b.iridescenceThicknessMap,ke=J&&!!b.sheenColorMap,Te=J&&!!b.sheenRoughnessMap,et=!!b.specularMap,We=!!b.specularColorMap,Mt=!!b.specularIntensityMap,U=Pe&&!!b.transmissionMap,pe=Pe&&!!b.thicknessMap,Z=!!b.gradientMap,ee=!!b.alphaMap,_e=b.alphaTest>0,xe=!!b.alphaHash,He=!!b.extensions,Ut=Ps;b.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(Ut=i.toneMapping);let sn={shaderID:le,shaderType:b.type,shaderName:b.name,vertexShader:Oe,fragmentShader:O,defines:b.defines,customVertexShaderID:K,customFragmentShaderID:ue,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:Ne,batchingColor:Ne&&B._colorsTexture!==null,instancing:ye,instancingColor:ye&&B.instanceColor!==null,instancingMorph:ye&&B.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ne===null?i.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:wa,alphaToCoverage:!!b.alphaToCoverage,map:$e,matcap:Be,envMap:pt,envMapMode:pt&&ie.mapping,envMapCubeUVHeight:q,aoMap:k,lightMap:dn,bumpMap:Ze,normalMap:Qe,displacementMap:u&&De,emissiveMap:Et,normalMapObjectSpace:Qe&&b.normalMapType===jx,normalMapTangentSpace:Qe&&b.normalMapType===T0,metalnessMap:Le,roughnessMap:A,anisotropy:M,anisotropyMap:me,clearcoat:V,clearcoatMap:we,clearcoatNormalMap:it,clearcoatRoughnessMap:ae,dispersion:Q,iridescence:se,iridescenceMap:Ee,iridescenceThicknessMap:Ue,sheen:J,sheenColorMap:ke,sheenRoughnessMap:Te,specularMap:et,specularColorMap:We,specularIntensityMap:Mt,transmission:Pe,transmissionMap:U,thicknessMap:pe,gradientMap:Z,opaque:b.transparent===!1&&b.blending===ca&&b.alphaToCoverage===!1,alphaMap:ee,alphaTest:_e,alphaHash:xe,combine:b.combine,mapUv:$e&&v(b.map.channel),aoMapUv:k&&v(b.aoMap.channel),lightMapUv:dn&&v(b.lightMap.channel),bumpMapUv:Ze&&v(b.bumpMap.channel),normalMapUv:Qe&&v(b.normalMap.channel),displacementMapUv:De&&v(b.displacementMap.channel),emissiveMapUv:Et&&v(b.emissiveMap.channel),metalnessMapUv:Le&&v(b.metalnessMap.channel),roughnessMapUv:A&&v(b.roughnessMap.channel),anisotropyMapUv:me&&v(b.anisotropyMap.channel),clearcoatMapUv:we&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:it&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ae&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ee&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ue&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:ke&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:Te&&v(b.sheenRoughnessMap.channel),specularMapUv:et&&v(b.specularMap.channel),specularColorMapUv:We&&v(b.specularColorMap.channel),specularIntensityMapUv:Mt&&v(b.specularIntensityMap.channel),transmissionMapUv:U&&v(b.transmissionMap.channel),thicknessMapUv:pe&&v(b.thicknessMap.channel),alphaMapUv:ee&&v(b.alphaMap.channel),vertexTangents:!!te.attributes.tangent&&(Qe||M),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!te.attributes.uv&&($e||ee),fog:!!$,useFog:b.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:de,skinning:B.isSkinnedMesh===!0,morphTargets:te.morphAttributes.position!==void 0,morphNormals:te.morphAttributes.normal!==void 0,morphColors:te.morphAttributes.color!==void 0,morphTargetsCount:N,morphTextureStride:Se,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ut,decodeVideoTexture:$e&&b.map.isVideoTexture===!0&&Ke.getTransfer(b.map.colorSpace)===ut,decodeVideoTextureEmissive:Et&&b.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(b.emissiveMap.colorSpace)===ut,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===cn,flipSided:b.side===Jt,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:He&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&b.extensions.multiDraw===!0||Ne)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return sn.vertexUv1s=c.has(1),sn.vertexUv2s=c.has(2),sn.vertexUv3s=c.has(3),c.clear(),sn}function m(b){let y=[];if(b.shaderID?y.push(b.shaderID):(y.push(b.customVertexShaderID),y.push(b.customFragmentShaderID)),b.defines!==void 0)for(let L in b.defines)y.push(L),y.push(b.defines[L]);return b.isRawShaderMaterial===!1&&(S(y,b),E(y,b),y.push(i.outputColorSpace)),y.push(b.customProgramCacheKey),y.join()}function S(b,y){b.push(y.precision),b.push(y.outputColorSpace),b.push(y.envMapMode),b.push(y.envMapCubeUVHeight),b.push(y.mapUv),b.push(y.alphaMapUv),b.push(y.lightMapUv),b.push(y.aoMapUv),b.push(y.bumpMapUv),b.push(y.normalMapUv),b.push(y.displacementMapUv),b.push(y.emissiveMapUv),b.push(y.metalnessMapUv),b.push(y.roughnessMapUv),b.push(y.anisotropyMapUv),b.push(y.clearcoatMapUv),b.push(y.clearcoatNormalMapUv),b.push(y.clearcoatRoughnessMapUv),b.push(y.iridescenceMapUv),b.push(y.iridescenceThicknessMapUv),b.push(y.sheenColorMapUv),b.push(y.sheenRoughnessMapUv),b.push(y.specularMapUv),b.push(y.specularColorMapUv),b.push(y.specularIntensityMapUv),b.push(y.transmissionMapUv),b.push(y.thicknessMapUv),b.push(y.combine),b.push(y.fogExp2),b.push(y.sizeAttenuation),b.push(y.morphTargetsCount),b.push(y.morphAttributeCount),b.push(y.numDirLights),b.push(y.numPointLights),b.push(y.numSpotLights),b.push(y.numSpotLightMaps),b.push(y.numHemiLights),b.push(y.numRectAreaLights),b.push(y.numDirLightShadows),b.push(y.numPointLightShadows),b.push(y.numSpotLightShadows),b.push(y.numSpotLightShadowsWithMaps),b.push(y.numLightProbes),b.push(y.shadowMapType),b.push(y.toneMapping),b.push(y.numClippingPlanes),b.push(y.numClipIntersection),b.push(y.depthPacking)}function E(b,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),b.push(o.mask)}function _(b){let y=g[b.type],L;if(y){let G=_i[y];L=ks.clone(G.uniforms)}else L=b.uniforms;return L}function D(b,y){let L;for(let G=0,B=h.length;G<B;G++){let $=h[G];if($.cacheKey===y){L=$,++L.usedTimes;break}}return L===void 0&&(L=new qM(i,y,b,r),h.push(L)),L}function T(b){if(--b.usedTimes===0){let y=h.indexOf(b);h[y]=h[h.length-1],h.pop(),b.destroy()}}function C(b){l.remove(b)}function P(){l.dispose()}return{getParameters:x,getProgramCacheKey:m,getUniforms:_,acquireProgram:D,releaseProgram:T,releaseShaderCache:C,programs:h,dispose:P}}function ZM(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function JM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Qm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function e0(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d,u,p,g,v,x){let m=i[e];return m===void 0?(m={id:d.id,object:d,geometry:u,material:p,groupOrder:g,renderOrder:d.renderOrder,z:v,group:x},i[e]=m):(m.id=d.id,m.object=d,m.geometry=u,m.material=p,m.groupOrder=g,m.renderOrder=d.renderOrder,m.z=v,m.group=x),e++,m}function o(d,u,p,g,v,x){let m=a(d,u,p,g,v,x);p.transmission>0?n.push(m):p.transparent===!0?s.push(m):t.push(m)}function l(d,u,p,g,v,x){let m=a(d,u,p,g,v,x);p.transmission>0?n.unshift(m):p.transparent===!0?s.unshift(m):t.unshift(m)}function c(d,u){t.length>1&&t.sort(d||JM),n.length>1&&n.sort(u||Qm),s.length>1&&s.sort(u||Qm)}function h(){for(let d=e,u=i.length;d<u;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function KM(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new e0,i.set(n,[a])):s>=r.length?(a=new e0,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function jM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new ce};break;case"SpotLight":t={position:new I,direction:new I,color:new ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new ce,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new ce,groundColor:new ce};break;case"RectAreaLight":t={color:new ce,position:new I,halfWidth:new I,halfHeight:new I};break}return i[e.id]=t,t}}}function QM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var eb=0;function tb(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function nb(i){let e=new jM,t=QM(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);let s=new I,r=new tt,a=new tt;function o(c){let h=0,d=0,u=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let p=0,g=0,v=0,x=0,m=0,S=0,E=0,_=0,D=0,T=0,C=0;c.sort(tb);for(let b=0,y=c.length;b<y;b++){let L=c[b],G=L.color,B=L.intensity,$=L.distance,te=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=G.r*B,d+=G.g*B,u+=G.b*B;else if(L.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(L.sh.coefficients[Y],B);C++}else if(L.isDirectionalLight){let Y=e.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let ie=L.shadow,q=t.get(L);q.shadowIntensity=ie.intensity,q.shadowBias=ie.bias,q.shadowNormalBias=ie.normalBias,q.shadowRadius=ie.radius,q.shadowMapSize=ie.mapSize,n.directionalShadow[p]=q,n.directionalShadowMap[p]=te,n.directionalShadowMatrix[p]=L.shadow.matrix,S++}n.directional[p]=Y,p++}else if(L.isSpotLight){let Y=e.get(L);Y.position.setFromMatrixPosition(L.matrixWorld),Y.color.copy(G).multiplyScalar(B),Y.distance=$,Y.coneCos=Math.cos(L.angle),Y.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Y.decay=L.decay,n.spot[v]=Y;let ie=L.shadow;if(L.map&&(n.spotLightMap[D]=L.map,D++,ie.updateMatrices(L),L.castShadow&&T++),n.spotLightMatrix[v]=ie.matrix,L.castShadow){let q=t.get(L);q.shadowIntensity=ie.intensity,q.shadowBias=ie.bias,q.shadowNormalBias=ie.normalBias,q.shadowRadius=ie.radius,q.shadowMapSize=ie.mapSize,n.spotShadow[v]=q,n.spotShadowMap[v]=te,_++}v++}else if(L.isRectAreaLight){let Y=e.get(L);Y.color.copy(G).multiplyScalar(B),Y.halfWidth.set(L.width*.5,0,0),Y.halfHeight.set(0,L.height*.5,0),n.rectArea[x]=Y,x++}else if(L.isPointLight){let Y=e.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),Y.distance=L.distance,Y.decay=L.decay,L.castShadow){let ie=L.shadow,q=t.get(L);q.shadowIntensity=ie.intensity,q.shadowBias=ie.bias,q.shadowNormalBias=ie.normalBias,q.shadowRadius=ie.radius,q.shadowMapSize=ie.mapSize,q.shadowCameraNear=ie.camera.near,q.shadowCameraFar=ie.camera.far,n.pointShadow[g]=q,n.pointShadowMap[g]=te,n.pointShadowMatrix[g]=L.shadow.matrix,E++}n.point[g]=Y,g++}else if(L.isHemisphereLight){let Y=e.get(L);Y.skyColor.copy(L.color).multiplyScalar(B),Y.groundColor.copy(L.groundColor).multiplyScalar(B),n.hemi[m]=Y,m++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=fe.LTC_FLOAT_1,n.rectAreaLTC2=fe.LTC_FLOAT_2):(n.rectAreaLTC1=fe.LTC_HALF_1,n.rectAreaLTC2=fe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let P=n.hash;(P.directionalLength!==p||P.pointLength!==g||P.spotLength!==v||P.rectAreaLength!==x||P.hemiLength!==m||P.numDirectionalShadows!==S||P.numPointShadows!==E||P.numSpotShadows!==_||P.numSpotMaps!==D||P.numLightProbes!==C)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=x,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=_+D-T,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=C,P.directionalLength=p,P.pointLength=g,P.spotLength=v,P.rectAreaLength=x,P.hemiLength=m,P.numDirectionalShadows=S,P.numPointShadows=E,P.numSpotShadows=_,P.numSpotMaps=D,P.numLightProbes=C,n.version=eb++)}function l(c,h){let d=0,u=0,p=0,g=0,v=0,x=h.matrixWorldInverse;for(let m=0,S=c.length;m<S;m++){let E=c[m];if(E.isDirectionalLight){let _=n.directional[d];_.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(x),d++}else if(E.isSpotLight){let _=n.spot[p];_.position.setFromMatrixPosition(E.matrixWorld),_.position.applyMatrix4(x),_.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(x),p++}else if(E.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(E.matrixWorld),_.position.applyMatrix4(x),a.identity(),r.copy(E.matrixWorld),r.premultiply(x),a.extractRotation(r),_.halfWidth.set(E.width*.5,0,0),_.halfHeight.set(0,E.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(E.isPointLight){let _=n.point[u];_.position.setFromMatrixPosition(E.matrixWorld),_.position.applyMatrix4(x),u++}else if(E.isHemisphereLight){let _=n.hemi[v];_.direction.setFromMatrixPosition(E.matrixWorld),_.direction.transformDirection(x),v++}}}return{setup:o,setupView:l,state:n}}function t0(i){let e=new nb(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function ib(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new t0(i),e.set(s,[o])):r>=a.length?(o=new t0(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Nd=class extends rs{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Jx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},zd=class extends rs{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},sb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rb=`uniform sampler2D shadow_pass;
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
}`;function ab(i,e,t){let n=new Ro,s=new re,r=new re,a=new Nt,o=new Nd({depthPacking:Kx}),l=new zd,c={},h=t.maxTextureSize,d={[Is]:Jt,[Jt]:Is,[cn]:cn},u=new yt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:sb,fragmentShader:rb}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new It;g.setAttribute("position",new Pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ge(g,u),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=p0;let m=this.type;this.render=function(T,C,P){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||T.length===0)return;let b=i.getRenderTarget(),y=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),G=i.state;G.setBlending(Si),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let B=m!==Ji&&this.type===Ji,$=m===Ji&&this.type!==Ji;for(let te=0,Y=T.length;te<Y;te++){let ie=T[te],q=ie.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",ie,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let le=q.getFrameExtents();if(s.multiply(le),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/le.x),s.x=r.x*le.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/le.y),s.y=r.y*le.y,q.mapSize.y=r.y)),q.map===null||B===!0||$===!0){let N=this.type!==Ji?{minFilter:Nn,magFilter:Nn}:{};q.map!==null&&q.map.dispose(),q.map=new gn(s.x,s.y,N),q.map.texture.name=ie.name+".shadowMap",q.camera.updateProjectionMatrix()}i.setRenderTarget(q.map),i.clear();let R=q.getViewportCount();for(let N=0;N<R;N++){let Se=q.getViewport(N);a.set(r.x*Se.x,r.y*Se.y,r.x*Se.z,r.y*Se.w),G.viewport(a),q.updateMatrices(ie,N),n=q.getFrustum(),_(C,P,q.camera,ie,this.type)}q.isPointLightShadow!==!0&&this.type===Ji&&S(q,P),q.needsUpdate=!1}m=this.type,x.needsUpdate=!1,i.setRenderTarget(b,y,L)};function S(T,C){let P=e.update(v);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new gn(s.x,s.y)),u.uniforms.shadow_pass.value=T.map.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(C,null,P,u,v,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(C,null,P,p,v,null)}function E(T,C,P,b){let y=null,L=P.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)y=L;else if(y=P.isPointLight===!0?l:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let G=y.uuid,B=C.uuid,$=c[G];$===void 0&&($={},c[G]=$);let te=$[B];te===void 0&&(te=y.clone(),$[B]=te,C.addEventListener("dispose",D)),y=te}if(y.visible=C.visible,y.wireframe=C.wireframe,b===Ji?y.side=C.shadowSide!==null?C.shadowSide:C.side:y.side=C.shadowSide!==null?C.shadowSide:d[C.side],y.alphaMap=C.alphaMap,y.alphaTest=C.alphaTest,y.map=C.map,y.clipShadows=C.clipShadows,y.clippingPlanes=C.clippingPlanes,y.clipIntersection=C.clipIntersection,y.displacementMap=C.displacementMap,y.displacementScale=C.displacementScale,y.displacementBias=C.displacementBias,y.wireframeLinewidth=C.wireframeLinewidth,y.linewidth=C.linewidth,P.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let G=i.properties.get(y);G.light=P}return y}function _(T,C,P,b,y){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&y===Ji)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,T.matrixWorld);let B=e.update(T),$=T.material;if(Array.isArray($)){let te=B.groups;for(let Y=0,ie=te.length;Y<ie;Y++){let q=te[Y],le=$[q.materialIndex];if(le&&le.visible){let R=E(T,le,b,y);T.onBeforeShadow(i,T,C,P,B,R,q),i.renderBufferDirect(P,null,B,R,T,q),T.onAfterShadow(i,T,C,P,B,R,q)}}}else if($.visible){let te=E(T,$,b,y);T.onBeforeShadow(i,T,C,P,B,te,null),i.renderBufferDirect(P,null,B,te,T,null),T.onAfterShadow(i,T,C,P,B,te,null)}}let G=T.children;for(let B=0,$=G.length;B<$;B++)_(G[B],C,P,b,y)}function D(T){T.target.removeEventListener("dispose",D);for(let P in c){let b=c[P],y=T.target.uuid;y in b&&(b[y].dispose(),delete b[y])}}}var ob={[Ou]:Hu,[Vu]:Xu,[Gu]:qu,[fa]:Wu,[Hu]:Ou,[Xu]:Vu,[qu]:Gu,[Wu]:fa};function lb(i,e){function t(){let U=!1,pe=new Nt,Z=null,ee=new Nt(0,0,0,0);return{setMask:function(_e){Z!==_e&&!U&&(i.colorMask(_e,_e,_e,_e),Z=_e)},setLocked:function(_e){U=_e},setClear:function(_e,xe,He,Ut,sn){sn===!0&&(_e*=Ut,xe*=Ut,He*=Ut),pe.set(_e,xe,He,Ut),ee.equals(pe)===!1&&(i.clearColor(_e,xe,He,Ut),ee.copy(pe))},reset:function(){U=!1,Z=null,ee.set(-1,0,0,0)}}}function n(){let U=!1,pe=!1,Z=null,ee=null,_e=null;return{setReversed:function(xe){if(pe!==xe){let He=e.get("EXT_clip_control");pe?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT);let Ut=_e;_e=null,this.setClear(Ut)}pe=xe},getReversed:function(){return pe},setTest:function(xe){xe?ne(i.DEPTH_TEST):de(i.DEPTH_TEST)},setMask:function(xe){Z!==xe&&!U&&(i.depthMask(xe),Z=xe)},setFunc:function(xe){if(pe&&(xe=ob[xe]),ee!==xe){switch(xe){case Ou:i.depthFunc(i.NEVER);break;case Hu:i.depthFunc(i.ALWAYS);break;case Vu:i.depthFunc(i.LESS);break;case fa:i.depthFunc(i.LEQUAL);break;case Gu:i.depthFunc(i.EQUAL);break;case Wu:i.depthFunc(i.GEQUAL);break;case Xu:i.depthFunc(i.GREATER);break;case qu:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ee=xe}},setLocked:function(xe){U=xe},setClear:function(xe){_e!==xe&&(pe&&(xe=1-xe),i.clearDepth(xe),_e=xe)},reset:function(){U=!1,Z=null,ee=null,_e=null,pe=!1}}}function s(){let U=!1,pe=null,Z=null,ee=null,_e=null,xe=null,He=null,Ut=null,sn=null;return{setTest:function(mt){U||(mt?ne(i.STENCIL_TEST):de(i.STENCIL_TEST))},setMask:function(mt){pe!==mt&&!U&&(i.stencilMask(mt),pe=mt)},setFunc:function(mt,Kn,Fi){(Z!==mt||ee!==Kn||_e!==Fi)&&(i.stencilFunc(mt,Kn,Fi),Z=mt,ee=Kn,_e=Fi)},setOp:function(mt,Kn,Fi){(xe!==mt||He!==Kn||Ut!==Fi)&&(i.stencilOp(mt,Kn,Fi),xe=mt,He=Kn,Ut=Fi)},setLocked:function(mt){U=mt},setClear:function(mt){sn!==mt&&(i.clearStencil(mt),sn=mt)},reset:function(){U=!1,pe=null,Z=null,ee=null,_e=null,xe=null,He=null,Ut=null,sn=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},d={},u=new WeakMap,p=[],g=null,v=!1,x=null,m=null,S=null,E=null,_=null,D=null,T=null,C=new ce(0,0,0),P=0,b=!1,y=null,L=null,G=null,B=null,$=null,te=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,ie=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(q)[1]),Y=ie>=1):q.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),Y=ie>=2);let le=null,R={},N=i.getParameter(i.SCISSOR_BOX),Se=i.getParameter(i.VIEWPORT),Oe=new Nt().fromArray(N),O=new Nt().fromArray(Se);function K(U,pe,Z,ee){let _e=new Uint8Array(4),xe=i.createTexture();i.bindTexture(U,xe),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let He=0;He<Z;He++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(pe,0,i.RGBA,1,1,ee,0,i.RGBA,i.UNSIGNED_BYTE,_e):i.texImage2D(pe+He,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_e);return xe}let ue={};ue[i.TEXTURE_2D]=K(i.TEXTURE_2D,i.TEXTURE_2D,1),ue[i.TEXTURE_CUBE_MAP]=K(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[i.TEXTURE_2D_ARRAY]=K(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ue[i.TEXTURE_3D]=K(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ne(i.DEPTH_TEST),a.setFunc(fa),Ze(!1),Qe(sm),ne(i.CULL_FACE),k(Si);function ne(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function de(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function ye(U,pe){return d[U]!==pe?(i.bindFramebuffer(U,pe),d[U]=pe,U===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=pe),U===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=pe),!0):!1}function Ne(U,pe){let Z=p,ee=!1;if(U){Z=u.get(pe),Z===void 0&&(Z=[],u.set(pe,Z));let _e=U.textures;if(Z.length!==_e.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let xe=0,He=_e.length;xe<He;xe++)Z[xe]=i.COLOR_ATTACHMENT0+xe;Z.length=_e.length,ee=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,ee=!0);ee&&i.drawBuffers(Z)}function $e(U){return g!==U?(i.useProgram(U),g=U,!0):!1}let Be={[xr]:i.FUNC_ADD,[Cx]:i.FUNC_SUBTRACT,[Px]:i.FUNC_REVERSE_SUBTRACT};Be[Ix]=i.MIN,Be[Lx]=i.MAX;let pt={[Dx]:i.ZERO,[Ux]:i.ONE,[Nx]:i.SRC_COLOR,[Fu]:i.SRC_ALPHA,[Hx]:i.SRC_ALPHA_SATURATE,[Bx]:i.DST_COLOR,[kx]:i.DST_ALPHA,[zx]:i.ONE_MINUS_SRC_COLOR,[Bu]:i.ONE_MINUS_SRC_ALPHA,[Ox]:i.ONE_MINUS_DST_COLOR,[Fx]:i.ONE_MINUS_DST_ALPHA,[Vx]:i.CONSTANT_COLOR,[Gx]:i.ONE_MINUS_CONSTANT_COLOR,[Wx]:i.CONSTANT_ALPHA,[Xx]:i.ONE_MINUS_CONSTANT_ALPHA};function k(U,pe,Z,ee,_e,xe,He,Ut,sn,mt){if(U===Si){v===!0&&(de(i.BLEND),v=!1);return}if(v===!1&&(ne(i.BLEND),v=!0),U!==Rx){if(U!==x||mt!==b){if((m!==xr||_!==xr)&&(i.blendEquation(i.FUNC_ADD),m=xr,_=xr),mt)switch(U){case ca:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case en:i.blendFunc(i.ONE,i.ONE);break;case rm:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case am:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case ca:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case en:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case rm:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case am:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}S=null,E=null,D=null,T=null,C.set(0,0,0),P=0,x=U,b=mt}return}_e=_e||pe,xe=xe||Z,He=He||ee,(pe!==m||_e!==_)&&(i.blendEquationSeparate(Be[pe],Be[_e]),m=pe,_=_e),(Z!==S||ee!==E||xe!==D||He!==T)&&(i.blendFuncSeparate(pt[Z],pt[ee],pt[xe],pt[He]),S=Z,E=ee,D=xe,T=He),(Ut.equals(C)===!1||sn!==P)&&(i.blendColor(Ut.r,Ut.g,Ut.b,sn),C.copy(Ut),P=sn),x=U,b=!1}function dn(U,pe){U.side===cn?de(i.CULL_FACE):ne(i.CULL_FACE);let Z=U.side===Jt;pe&&(Z=!Z),Ze(Z),U.blending===ca&&U.transparent===!1?k(Si):k(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let ee=U.stencilWrite;o.setTest(ee),ee&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Et(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ne(i.SAMPLE_ALPHA_TO_COVERAGE):de(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ze(U){y!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),y=U)}function Qe(U){U!==Tx?(ne(i.CULL_FACE),U!==L&&(U===sm?i.cullFace(i.BACK):U===Ax?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):de(i.CULL_FACE),L=U}function De(U){U!==G&&(Y&&i.lineWidth(U),G=U)}function Et(U,pe,Z){U?(ne(i.POLYGON_OFFSET_FILL),(B!==pe||$!==Z)&&(i.polygonOffset(pe,Z),B=pe,$=Z)):de(i.POLYGON_OFFSET_FILL)}function Le(U){U?ne(i.SCISSOR_TEST):de(i.SCISSOR_TEST)}function A(U){U===void 0&&(U=i.TEXTURE0+te-1),le!==U&&(i.activeTexture(U),le=U)}function M(U,pe,Z){Z===void 0&&(le===null?Z=i.TEXTURE0+te-1:Z=le);let ee=R[Z];ee===void 0&&(ee={type:void 0,texture:void 0},R[Z]=ee),(ee.type!==U||ee.texture!==pe)&&(le!==Z&&(i.activeTexture(Z),le=Z),i.bindTexture(U,pe||ue[U]),ee.type=U,ee.texture=pe)}function V(){let U=R[le];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Q(){try{i.compressedTexImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function se(){try{i.compressedTexImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function J(){try{i.texSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Pe(){try{i.texSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function me(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function we(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function it(){try{i.texStorage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ae(){try{i.texStorage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ee(){try{i.texImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ue(){try{i.texImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ke(U){Oe.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),Oe.copy(U))}function Te(U){O.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),O.copy(U))}function et(U,pe){let Z=c.get(pe);Z===void 0&&(Z=new WeakMap,c.set(pe,Z));let ee=Z.get(U);ee===void 0&&(ee=i.getUniformBlockIndex(pe,U.name),Z.set(U,ee))}function We(U,pe){let ee=c.get(pe).get(U);l.get(pe)!==ee&&(i.uniformBlockBinding(pe,ee,U.__bindingPointIndex),l.set(pe,ee))}function Mt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},le=null,R={},d={},u=new WeakMap,p=[],g=null,v=!1,x=null,m=null,S=null,E=null,_=null,D=null,T=null,C=new ce(0,0,0),P=0,b=!1,y=null,L=null,G=null,B=null,$=null,Oe.set(0,0,i.canvas.width,i.canvas.height),O.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ne,disable:de,bindFramebuffer:ye,drawBuffers:Ne,useProgram:$e,setBlending:k,setMaterial:dn,setFlipSided:Ze,setCullFace:Qe,setLineWidth:De,setPolygonOffset:Et,setScissorTest:Le,activeTexture:A,bindTexture:M,unbindTexture:V,compressedTexImage2D:Q,compressedTexImage3D:se,texImage2D:Ee,texImage3D:Ue,updateUBOMapping:et,uniformBlockBinding:We,texStorage2D:it,texStorage3D:ae,texSubImage2D:J,texSubImage3D:Pe,compressedTexSubImage2D:me,compressedTexSubImage3D:we,scissor:ke,viewport:Te,reset:Mt}}function n0(i,e,t,n){let s=cb(n);switch(t){case _0:return i*e;case b0:return i*e;case S0:return i*e*2;case xf:return i*e/s.components*s.byteLength;case vf:return i*e/s.components*s.byteLength;case w0:return i*e*2/s.components*s.byteLength;case yf:return i*e*2/s.components*s.byteLength;case M0:return i*e*3/s.components*s.byteLength;case hi:return i*e*4/s.components*s.byteLength;case _f:return i*e*4/s.components*s.byteLength;case ec:case tc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case nc:case ic:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ku:case Qu:return Math.max(i,16)*Math.max(e,8)/4;case Ju:case ju:return Math.max(i,8)*Math.max(e,8)/2;case ed:case td:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case nd:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case id:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case sd:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case rd:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ad:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case od:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ld:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case cd:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case hd:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ud:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case dd:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case fd:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case pd:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case md:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case gd:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case sc:case xd:case vd:return Math.ceil(i/4)*Math.ceil(e/4)*16;case E0:case yd:return Math.ceil(i/4)*Math.ceil(e/4)*8;case _d:case Md:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function cb(i){switch(i){case is:case x0:return{byteLength:1,components:1};case To:case v0:case pi:return{byteLength:2,components:1};case mf:case gf:return{byteLength:2,components:4};case yr:case pf:case bi:return{byteLength:4,components:1};case y0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function hb(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new re,h=new WeakMap,d,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,M){return p?new OffscreenCanvas(A,M):oc("canvas")}function v(A,M,V){let Q=1,se=Le(A);if((se.width>V||se.height>V)&&(Q=V/Math.max(se.width,se.height)),Q<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let J=Math.floor(Q*se.width),Pe=Math.floor(Q*se.height);d===void 0&&(d=g(J,Pe));let me=M?g(J,Pe):d;return me.width=J,me.height=Pe,me.getContext("2d").drawImage(A,0,0,J,Pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+J+"x"+Pe+")."),me}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),A;return A}function x(A){return A.generateMipmaps}function m(A){i.generateMipmap(A)}function S(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(A,M,V,Q,se=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let J=M;if(M===i.RED&&(V===i.FLOAT&&(J=i.R32F),V===i.HALF_FLOAT&&(J=i.R16F),V===i.UNSIGNED_BYTE&&(J=i.R8)),M===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.R8UI),V===i.UNSIGNED_SHORT&&(J=i.R16UI),V===i.UNSIGNED_INT&&(J=i.R32UI),V===i.BYTE&&(J=i.R8I),V===i.SHORT&&(J=i.R16I),V===i.INT&&(J=i.R32I)),M===i.RG&&(V===i.FLOAT&&(J=i.RG32F),V===i.HALF_FLOAT&&(J=i.RG16F),V===i.UNSIGNED_BYTE&&(J=i.RG8)),M===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RG8UI),V===i.UNSIGNED_SHORT&&(J=i.RG16UI),V===i.UNSIGNED_INT&&(J=i.RG32UI),V===i.BYTE&&(J=i.RG8I),V===i.SHORT&&(J=i.RG16I),V===i.INT&&(J=i.RG32I)),M===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RGB8UI),V===i.UNSIGNED_SHORT&&(J=i.RGB16UI),V===i.UNSIGNED_INT&&(J=i.RGB32UI),V===i.BYTE&&(J=i.RGB8I),V===i.SHORT&&(J=i.RGB16I),V===i.INT&&(J=i.RGB32I)),M===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),V===i.UNSIGNED_INT&&(J=i.RGBA32UI),V===i.BYTE&&(J=i.RGBA8I),V===i.SHORT&&(J=i.RGBA16I),V===i.INT&&(J=i.RGBA32I)),M===i.RGB&&V===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),M===i.RGBA){let Pe=se?Uc:Ke.getTransfer(Q);V===i.FLOAT&&(J=i.RGBA32F),V===i.HALF_FLOAT&&(J=i.RGBA16F),V===i.UNSIGNED_BYTE&&(J=Pe===ut?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function _(A,M){let V;return A?M===null||M===yr||M===ga?V=i.DEPTH24_STENCIL8:M===bi?V=i.DEPTH32F_STENCIL8:M===To&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===yr||M===ga?V=i.DEPTH_COMPONENT24:M===bi?V=i.DEPTH_COMPONENT32F:M===To&&(V=i.DEPTH_COMPONENT16),V}function D(A,M){return x(A)===!0||A.isFramebufferTexture&&A.minFilter!==Nn&&A.minFilter!==Mi?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function T(A){let M=A.target;M.removeEventListener("dispose",T),P(M),M.isVideoTexture&&h.delete(M)}function C(A){let M=A.target;M.removeEventListener("dispose",C),y(M)}function P(A){let M=n.get(A);if(M.__webglInit===void 0)return;let V=A.source,Q=u.get(V);if(Q){let se=Q[M.__cacheKey];se.usedTimes--,se.usedTimes===0&&b(A),Object.keys(Q).length===0&&u.delete(V)}n.remove(A)}function b(A){let M=n.get(A);i.deleteTexture(M.__webglTexture);let V=A.source,Q=u.get(V);delete Q[M.__cacheKey],a.memory.textures--}function y(A){let M=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(M.__webglFramebuffer[Q]))for(let se=0;se<M.__webglFramebuffer[Q].length;se++)i.deleteFramebuffer(M.__webglFramebuffer[Q][se]);else i.deleteFramebuffer(M.__webglFramebuffer[Q]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[Q])}else{if(Array.isArray(M.__webglFramebuffer))for(let Q=0;Q<M.__webglFramebuffer.length;Q++)i.deleteFramebuffer(M.__webglFramebuffer[Q]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Q=0;Q<M.__webglColorRenderbuffer.length;Q++)M.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[Q]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let V=A.textures;for(let Q=0,se=V.length;Q<se;Q++){let J=n.get(V[Q]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),a.memory.textures--),n.remove(V[Q])}n.remove(A)}let L=0;function G(){L=0}function B(){let A=L;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),L+=1,A}function $(A){let M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function te(A,M){let V=n.get(A);if(A.isVideoTexture&&De(A),A.isRenderTargetTexture===!1&&A.version>0&&V.__version!==A.version){let Q=A.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{O(V,A,M);return}}t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+M)}function Y(A,M){let V=n.get(A);if(A.version>0&&V.__version!==A.version){O(V,A,M);return}t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+M)}function ie(A,M){let V=n.get(A);if(A.version>0&&V.__version!==A.version){O(V,A,M);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+M)}function q(A,M){let V=n.get(A);if(A.version>0&&V.__version!==A.version){K(V,A,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+M)}let le={[Eo]:i.REPEAT,[ji]:i.CLAMP_TO_EDGE,[Zu]:i.MIRRORED_REPEAT},R={[Nn]:i.NEAREST,[Zx]:i.NEAREST_MIPMAP_NEAREST,[El]:i.NEAREST_MIPMAP_LINEAR,[Mi]:i.LINEAR,[ru]:i.LINEAR_MIPMAP_NEAREST,[Qi]:i.LINEAR_MIPMAP_LINEAR},N={[Qx]:i.NEVER,[rv]:i.ALWAYS,[ev]:i.LESS,[A0]:i.LEQUAL,[tv]:i.EQUAL,[sv]:i.GEQUAL,[nv]:i.GREATER,[iv]:i.NOTEQUAL};function Se(A,M){if(M.type===bi&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Mi||M.magFilter===ru||M.magFilter===El||M.magFilter===Qi||M.minFilter===Mi||M.minFilter===ru||M.minFilter===El||M.minFilter===Qi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,le[M.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,le[M.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,le[M.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,R[M.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,R[M.minFilter]),M.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,N[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Nn||M.minFilter!==El&&M.minFilter!==Qi||M.type===bi&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Oe(A,M){let V=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",T));let Q=M.source,se=u.get(Q);se===void 0&&(se={},u.set(Q,se));let J=$(M);if(J!==A.__cacheKey){se[J]===void 0&&(se[J]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),se[J].usedTimes++;let Pe=se[A.__cacheKey];Pe!==void 0&&(se[A.__cacheKey].usedTimes--,Pe.usedTimes===0&&b(M)),A.__cacheKey=J,A.__webglTexture=se[J].texture}return V}function O(A,M,V){let Q=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Q=i.TEXTURE_3D);let se=Oe(A,M),J=M.source;t.bindTexture(Q,A.__webglTexture,i.TEXTURE0+V);let Pe=n.get(J);if(J.version!==Pe.__version||se===!0){t.activeTexture(i.TEXTURE0+V);let me=Ke.getPrimaries(Ke.workingColorSpace),we=M.colorSpace===Rs?null:Ke.getPrimaries(M.colorSpace),it=M.colorSpace===Rs||me===we?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let ae=v(M.image,!1,s.maxTextureSize);ae=Et(M,ae);let Ee=r.convert(M.format,M.colorSpace),Ue=r.convert(M.type),ke=E(M.internalFormat,Ee,Ue,M.colorSpace,M.isVideoTexture);Se(Q,M);let Te,et=M.mipmaps,We=M.isVideoTexture!==!0,Mt=Pe.__version===void 0||se===!0,U=J.dataReady,pe=D(M,ae);if(M.isDepthTexture)ke=_(M.format===xa,M.type),Mt&&(We?t.texStorage2D(i.TEXTURE_2D,1,ke,ae.width,ae.height):t.texImage2D(i.TEXTURE_2D,0,ke,ae.width,ae.height,0,Ee,Ue,null));else if(M.isDataTexture)if(et.length>0){We&&Mt&&t.texStorage2D(i.TEXTURE_2D,pe,ke,et[0].width,et[0].height);for(let Z=0,ee=et.length;Z<ee;Z++)Te=et[Z],We?U&&t.texSubImage2D(i.TEXTURE_2D,Z,0,0,Te.width,Te.height,Ee,Ue,Te.data):t.texImage2D(i.TEXTURE_2D,Z,ke,Te.width,Te.height,0,Ee,Ue,Te.data);M.generateMipmaps=!1}else We?(Mt&&t.texStorage2D(i.TEXTURE_2D,pe,ke,ae.width,ae.height),U&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ae.width,ae.height,Ee,Ue,ae.data)):t.texImage2D(i.TEXTURE_2D,0,ke,ae.width,ae.height,0,Ee,Ue,ae.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){We&&Mt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pe,ke,et[0].width,et[0].height,ae.depth);for(let Z=0,ee=et.length;Z<ee;Z++)if(Te=et[Z],M.format!==hi)if(Ee!==null)if(We){if(U)if(M.layerUpdates.size>0){let _e=n0(Te.width,Te.height,M.format,M.type);for(let xe of M.layerUpdates){let He=Te.data.subarray(xe*_e/Te.data.BYTES_PER_ELEMENT,(xe+1)*_e/Te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,xe,Te.width,Te.height,1,Ee,He)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,Te.width,Te.height,ae.depth,Ee,Te.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Z,ke,Te.width,Te.height,ae.depth,0,Te.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else We?U&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,Te.width,Te.height,ae.depth,Ee,Ue,Te.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Z,ke,Te.width,Te.height,ae.depth,0,Ee,Ue,Te.data)}else{We&&Mt&&t.texStorage2D(i.TEXTURE_2D,pe,ke,et[0].width,et[0].height);for(let Z=0,ee=et.length;Z<ee;Z++)Te=et[Z],M.format!==hi?Ee!==null?We?U&&t.compressedTexSubImage2D(i.TEXTURE_2D,Z,0,0,Te.width,Te.height,Ee,Te.data):t.compressedTexImage2D(i.TEXTURE_2D,Z,ke,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):We?U&&t.texSubImage2D(i.TEXTURE_2D,Z,0,0,Te.width,Te.height,Ee,Ue,Te.data):t.texImage2D(i.TEXTURE_2D,Z,ke,Te.width,Te.height,0,Ee,Ue,Te.data)}else if(M.isDataArrayTexture)if(We){if(Mt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pe,ke,ae.width,ae.height,ae.depth),U)if(M.layerUpdates.size>0){let Z=n0(ae.width,ae.height,M.format,M.type);for(let ee of M.layerUpdates){let _e=ae.data.subarray(ee*Z/ae.data.BYTES_PER_ELEMENT,(ee+1)*Z/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ee,ae.width,ae.height,1,Ee,Ue,_e)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,Ee,Ue,ae.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ke,ae.width,ae.height,ae.depth,0,Ee,Ue,ae.data);else if(M.isData3DTexture)We?(Mt&&t.texStorage3D(i.TEXTURE_3D,pe,ke,ae.width,ae.height,ae.depth),U&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,Ee,Ue,ae.data)):t.texImage3D(i.TEXTURE_3D,0,ke,ae.width,ae.height,ae.depth,0,Ee,Ue,ae.data);else if(M.isFramebufferTexture){if(Mt)if(We)t.texStorage2D(i.TEXTURE_2D,pe,ke,ae.width,ae.height);else{let Z=ae.width,ee=ae.height;for(let _e=0;_e<pe;_e++)t.texImage2D(i.TEXTURE_2D,_e,ke,Z,ee,0,Ee,Ue,null),Z>>=1,ee>>=1}}else if(et.length>0){if(We&&Mt){let Z=Le(et[0]);t.texStorage2D(i.TEXTURE_2D,pe,ke,Z.width,Z.height)}for(let Z=0,ee=et.length;Z<ee;Z++)Te=et[Z],We?U&&t.texSubImage2D(i.TEXTURE_2D,Z,0,0,Ee,Ue,Te):t.texImage2D(i.TEXTURE_2D,Z,ke,Ee,Ue,Te);M.generateMipmaps=!1}else if(We){if(Mt){let Z=Le(ae);t.texStorage2D(i.TEXTURE_2D,pe,ke,Z.width,Z.height)}U&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ee,Ue,ae)}else t.texImage2D(i.TEXTURE_2D,0,ke,Ee,Ue,ae);x(M)&&m(Q),Pe.__version=J.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function K(A,M,V){if(M.image.length!==6)return;let Q=Oe(A,M),se=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+V);let J=n.get(se);if(se.version!==J.__version||Q===!0){t.activeTexture(i.TEXTURE0+V);let Pe=Ke.getPrimaries(Ke.workingColorSpace),me=M.colorSpace===Rs?null:Ke.getPrimaries(M.colorSpace),we=M.colorSpace===Rs||Pe===me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let it=M.isCompressedTexture||M.image[0].isCompressedTexture,ae=M.image[0]&&M.image[0].isDataTexture,Ee=[];for(let ee=0;ee<6;ee++)!it&&!ae?Ee[ee]=v(M.image[ee],!0,s.maxCubemapSize):Ee[ee]=ae?M.image[ee].image:M.image[ee],Ee[ee]=Et(M,Ee[ee]);let Ue=Ee[0],ke=r.convert(M.format,M.colorSpace),Te=r.convert(M.type),et=E(M.internalFormat,ke,Te,M.colorSpace),We=M.isVideoTexture!==!0,Mt=J.__version===void 0||Q===!0,U=se.dataReady,pe=D(M,Ue);Se(i.TEXTURE_CUBE_MAP,M);let Z;if(it){We&&Mt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,pe,et,Ue.width,Ue.height);for(let ee=0;ee<6;ee++){Z=Ee[ee].mipmaps;for(let _e=0;_e<Z.length;_e++){let xe=Z[_e];M.format!==hi?ke!==null?We?U&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,_e,0,0,xe.width,xe.height,ke,xe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,_e,et,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):We?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,_e,0,0,xe.width,xe.height,ke,Te,xe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,_e,et,xe.width,xe.height,0,ke,Te,xe.data)}}}else{if(Z=M.mipmaps,We&&Mt){Z.length>0&&pe++;let ee=Le(Ee[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,pe,et,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(ae){We?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Ee[ee].width,Ee[ee].height,ke,Te,Ee[ee].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,et,Ee[ee].width,Ee[ee].height,0,ke,Te,Ee[ee].data);for(let _e=0;_e<Z.length;_e++){let He=Z[_e].image[ee].image;We?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,_e+1,0,0,He.width,He.height,ke,Te,He.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,_e+1,et,He.width,He.height,0,ke,Te,He.data)}}else{We?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,ke,Te,Ee[ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,et,ke,Te,Ee[ee]);for(let _e=0;_e<Z.length;_e++){let xe=Z[_e];We?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,_e+1,0,0,ke,Te,xe.image[ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,_e+1,et,ke,Te,xe.image[ee])}}}x(M)&&m(i.TEXTURE_CUBE_MAP),J.__version=se.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function ue(A,M,V,Q,se,J){let Pe=r.convert(V.format,V.colorSpace),me=r.convert(V.type),we=E(V.internalFormat,Pe,me,V.colorSpace),it=n.get(M),ae=n.get(V);if(ae.__renderTarget=M,!it.__hasExternalTextures){let Ee=Math.max(1,M.width>>J),Ue=Math.max(1,M.height>>J);se===i.TEXTURE_3D||se===i.TEXTURE_2D_ARRAY?t.texImage3D(se,J,we,Ee,Ue,M.depth,0,Pe,me,null):t.texImage2D(se,J,we,Ee,Ue,0,Pe,me,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),Qe(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,se,ae.__webglTexture,0,Ze(M)):(se===i.TEXTURE_2D||se>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,se,ae.__webglTexture,J),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ne(A,M,V){if(i.bindRenderbuffer(i.RENDERBUFFER,A),M.depthBuffer){let Q=M.depthTexture,se=Q&&Q.isDepthTexture?Q.type:null,J=_(M.stencilBuffer,se),Pe=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=Ze(M);Qe(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me,J,M.width,M.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,me,J,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,J,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pe,i.RENDERBUFFER,A)}else{let Q=M.textures;for(let se=0;se<Q.length;se++){let J=Q[se],Pe=r.convert(J.format,J.colorSpace),me=r.convert(J.type),we=E(J.internalFormat,Pe,me,J.colorSpace),it=Ze(M);V&&Qe(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,it,we,M.width,M.height):Qe(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,it,we,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,we,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function de(A,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=n.get(M.depthTexture);Q.__renderTarget=M,(!Q.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),te(M.depthTexture,0);let se=Q.__webglTexture,J=Ze(M);if(M.depthTexture.format===ha)Qe(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,se,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,se,0);else if(M.depthTexture.format===xa)Qe(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,se,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function ye(A){let M=n.get(A),V=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){let Q=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Q){let se=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Q.removeEventListener("dispose",se)};Q.addEventListener("dispose",se),M.__depthDisposeCallback=se}M.__boundDepthTexture=Q}if(A.depthTexture&&!M.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");de(M.__webglFramebuffer,A)}else if(V){M.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[Q]),M.__webglDepthbuffer[Q]===void 0)M.__webglDepthbuffer[Q]=i.createRenderbuffer(),ne(M.__webglDepthbuffer[Q],A,!1);else{let se=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=M.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,J)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),ne(M.__webglDepthbuffer,A,!1);else{let Q=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,se)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ne(A,M,V){let Q=n.get(A);M!==void 0&&ue(Q.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&ye(A)}function $e(A){let M=A.texture,V=n.get(A),Q=n.get(M);A.addEventListener("dispose",C);let se=A.textures,J=A.isWebGLCubeRenderTarget===!0,Pe=se.length>1;if(Pe||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=M.version,a.memory.textures++),J){V.__webglFramebuffer=[];for(let me=0;me<6;me++)if(M.mipmaps&&M.mipmaps.length>0){V.__webglFramebuffer[me]=[];for(let we=0;we<M.mipmaps.length;we++)V.__webglFramebuffer[me][we]=i.createFramebuffer()}else V.__webglFramebuffer[me]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){V.__webglFramebuffer=[];for(let me=0;me<M.mipmaps.length;me++)V.__webglFramebuffer[me]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Pe)for(let me=0,we=se.length;me<we;me++){let it=n.get(se[me]);it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&Qe(A)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let me=0;me<se.length;me++){let we=se[me];V.__webglColorRenderbuffer[me]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[me]);let it=r.convert(we.format,we.colorSpace),ae=r.convert(we.type),Ee=E(we.internalFormat,it,ae,we.colorSpace,A.isXRRenderTarget===!0),Ue=Ze(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ue,Ee,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,V.__webglColorRenderbuffer[me])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),ne(V.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),Se(i.TEXTURE_CUBE_MAP,M);for(let me=0;me<6;me++)if(M.mipmaps&&M.mipmaps.length>0)for(let we=0;we<M.mipmaps.length;we++)ue(V.__webglFramebuffer[me][we],A,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,we);else ue(V.__webglFramebuffer[me],A,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);x(M)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Pe){for(let me=0,we=se.length;me<we;me++){let it=se[me],ae=n.get(it);t.bindTexture(i.TEXTURE_2D,ae.__webglTexture),Se(i.TEXTURE_2D,it),ue(V.__webglFramebuffer,A,it,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,0),x(it)&&m(i.TEXTURE_2D)}t.unbindTexture()}else{let me=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(me=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(me,Q.__webglTexture),Se(me,M),M.mipmaps&&M.mipmaps.length>0)for(let we=0;we<M.mipmaps.length;we++)ue(V.__webglFramebuffer[we],A,M,i.COLOR_ATTACHMENT0,me,we);else ue(V.__webglFramebuffer,A,M,i.COLOR_ATTACHMENT0,me,0);x(M)&&m(me),t.unbindTexture()}A.depthBuffer&&ye(A)}function Be(A){let M=A.textures;for(let V=0,Q=M.length;V<Q;V++){let se=M[V];if(x(se)){let J=S(A),Pe=n.get(se).__webglTexture;t.bindTexture(J,Pe),m(J),t.unbindTexture()}}}let pt=[],k=[];function dn(A){if(A.samples>0){if(Qe(A)===!1){let M=A.textures,V=A.width,Q=A.height,se=i.COLOR_BUFFER_BIT,J=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pe=n.get(A),me=M.length>1;if(me)for(let we=0;we<M.length;we++)t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let we=0;we<M.length;we++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(se|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(se|=i.STENCIL_BUFFER_BIT)),me){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[we]);let it=n.get(M[we]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,it,0)}i.blitFramebuffer(0,0,V,Q,0,0,V,Q,se,i.NEAREST),l===!0&&(pt.length=0,k.length=0,pt.push(i.COLOR_ATTACHMENT0+we),A.depthBuffer&&A.resolveDepthBuffer===!1&&(pt.push(J),k.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,k)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,pt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),me)for(let we=0;we<M.length;we++){t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[we]);let it=n.get(M[we]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.TEXTURE_2D,it,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let M=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Ze(A){return Math.min(s.maxSamples,A.samples)}function Qe(A){let M=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function De(A){let M=a.render.frame;h.get(A)!==M&&(h.set(A,M),A.update())}function Et(A,M){let V=A.colorSpace,Q=A.format,se=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||V!==wa&&V!==Rs&&(Ke.getTransfer(V)===ut?(Q!==hi||se!==is)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),M}function Le(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=G,this.setTexture2D=te,this.setTexture2DArray=Y,this.setTexture3D=ie,this.setTextureCube=q,this.rebindTextures=Ne,this.setupRenderTarget=$e,this.updateRenderTargetMipmap=Be,this.updateMultisampleRenderTarget=dn,this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=Qe}function ub(i,e){function t(n,s=Rs){let r,a=Ke.getTransfer(s);if(n===is)return i.UNSIGNED_BYTE;if(n===mf)return i.UNSIGNED_SHORT_4_4_4_4;if(n===gf)return i.UNSIGNED_SHORT_5_5_5_1;if(n===y0)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===x0)return i.BYTE;if(n===v0)return i.SHORT;if(n===To)return i.UNSIGNED_SHORT;if(n===pf)return i.INT;if(n===yr)return i.UNSIGNED_INT;if(n===bi)return i.FLOAT;if(n===pi)return i.HALF_FLOAT;if(n===_0)return i.ALPHA;if(n===M0)return i.RGB;if(n===hi)return i.RGBA;if(n===b0)return i.LUMINANCE;if(n===S0)return i.LUMINANCE_ALPHA;if(n===ha)return i.DEPTH_COMPONENT;if(n===xa)return i.DEPTH_STENCIL;if(n===xf)return i.RED;if(n===vf)return i.RED_INTEGER;if(n===w0)return i.RG;if(n===yf)return i.RG_INTEGER;if(n===_f)return i.RGBA_INTEGER;if(n===ec||n===tc||n===nc||n===ic)if(a===ut)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ec)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===tc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===nc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ic)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ec)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===tc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===nc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ic)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ju||n===Ku||n===ju||n===Qu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ju)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ku)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ju)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Qu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ed||n===td||n===nd)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ed||n===td)return a===ut?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===nd)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===id||n===sd||n===rd||n===ad||n===od||n===ld||n===cd||n===hd||n===ud||n===dd||n===fd||n===pd||n===md||n===gd)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===id)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===sd)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===rd)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ad)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===od)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ld)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===cd)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===hd)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ud)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===dd)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fd)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===pd)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===md)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===gd)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===sc||n===xd||n===vd)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===sc)return a===ut?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===xd)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===vd)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===E0||n===yd||n===_d||n===Md)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===sc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===yd)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===_d)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Md)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ga?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var kd=class extends Qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},vt=class extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},db={type:"move"},bo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let x=t.getJointPose(v,n),m=this._getHandJoint(c,v);x!==null&&(m.matrix.fromArray(x.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=x.radius),m.visible=x!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(db)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new vt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},fb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,pb=`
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

}`,Fd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new Rn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new yt({vertexShader:fb,fragmentShader:pb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ge(new Cn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bd=class extends Ls{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,g=null,v=new Fd,x=t.getContextAttributes(),m=null,S=null,E=[],_=[],D=new re,T=null,C=new Qt;C.viewport=new Nt;let P=new Qt;P.viewport=new Nt;let b=[C,P],y=new kd,L=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let K=E[O];return K===void 0&&(K=new bo,E[O]=K),K.getTargetRaySpace()},this.getControllerGrip=function(O){let K=E[O];return K===void 0&&(K=new bo,E[O]=K),K.getGripSpace()},this.getHand=function(O){let K=E[O];return K===void 0&&(K=new bo,E[O]=K),K.getHandSpace()};function B(O){let K=_.indexOf(O.inputSource);if(K===-1)return;let ue=E[K];ue!==void 0&&(ue.update(O.inputSource,O.frame,c||a),ue.dispatchEvent({type:O.type,data:O.inputSource}))}function $(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",te);for(let O=0;O<E.length;O++){let K=_[O];K!==null&&(_[O]=null,E[O].disconnect(K))}L=null,G=null,v.reset(),e.setRenderTarget(m),p=null,u=null,d=null,s=null,S=null,Oe.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){r=O,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){o=O,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(O){c=O},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(O){if(s=O,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",$),s.addEventListener("inputsourceschange",te),x.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(D),s.renderState.layers===void 0){let K={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,K),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new gn(p.framebufferWidth,p.framebufferHeight,{format:hi,type:is,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let K=null,ue=null,ne=null;x.depth&&(ne=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,K=x.stencil?xa:ha,ue=x.stencil?ga:yr);let de={colorFormat:t.RGBA8,depthFormat:ne,scaleFactor:r};d=new XRWebGLBinding(s,t),u=d.createProjectionLayer(de),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),S=new gn(u.textureWidth,u.textureHeight,{format:hi,type:is,depthTexture:new xc(u.textureWidth,u.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Oe.setContext(s),Oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function te(O){for(let K=0;K<O.removed.length;K++){let ue=O.removed[K],ne=_.indexOf(ue);ne>=0&&(_[ne]=null,E[ne].disconnect(ue))}for(let K=0;K<O.added.length;K++){let ue=O.added[K],ne=_.indexOf(ue);if(ne===-1){for(let ye=0;ye<E.length;ye++)if(ye>=_.length){_.push(ue),ne=ye;break}else if(_[ye]===null){_[ye]=ue,ne=ye;break}if(ne===-1)break}let de=E[ne];de&&de.connect(ue)}}let Y=new I,ie=new I;function q(O,K,ue){Y.setFromMatrixPosition(K.matrixWorld),ie.setFromMatrixPosition(ue.matrixWorld);let ne=Y.distanceTo(ie),de=K.projectionMatrix.elements,ye=ue.projectionMatrix.elements,Ne=de[14]/(de[10]-1),$e=de[14]/(de[10]+1),Be=(de[9]+1)/de[5],pt=(de[9]-1)/de[5],k=(de[8]-1)/de[0],dn=(ye[8]+1)/ye[0],Ze=Ne*k,Qe=Ne*dn,De=ne/(-k+dn),Et=De*-k;if(K.matrixWorld.decompose(O.position,O.quaternion,O.scale),O.translateX(Et),O.translateZ(De),O.matrixWorld.compose(O.position,O.quaternion,O.scale),O.matrixWorldInverse.copy(O.matrixWorld).invert(),de[10]===-1)O.projectionMatrix.copy(K.projectionMatrix),O.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let Le=Ne+De,A=$e+De,M=Ze-Et,V=Qe+(ne-Et),Q=Be*$e/A*Le,se=pt*$e/A*Le;O.projectionMatrix.makePerspective(M,V,Q,se,Le,A),O.projectionMatrixInverse.copy(O.projectionMatrix).invert()}}function le(O,K){K===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(K.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(s===null)return;let K=O.near,ue=O.far;v.texture!==null&&(v.depthNear>0&&(K=v.depthNear),v.depthFar>0&&(ue=v.depthFar)),y.near=P.near=C.near=K,y.far=P.far=C.far=ue,(L!==y.near||G!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),L=y.near,G=y.far),C.layers.mask=O.layers.mask|2,P.layers.mask=O.layers.mask|4,y.layers.mask=C.layers.mask|P.layers.mask;let ne=O.parent,de=y.cameras;le(y,ne);for(let ye=0;ye<de.length;ye++)le(de[ye],ne);de.length===2?q(y,C,P):y.projectionMatrix.copy(C.projectionMatrix),R(O,y,ne)};function R(O,K,ue){ue===null?O.matrix.copy(K.matrixWorld):(O.matrix.copy(ue.matrixWorld),O.matrix.invert(),O.matrix.multiply(K.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(K.projectionMatrix),O.projectionMatrixInverse.copy(K.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=Ao*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(O){l=O,u!==null&&(u.fixedFoveation=O),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=O)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(y)};let N=null;function Se(O,K){if(h=K.getViewerPose(c||a),g=K,h!==null){let ue=h.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let ne=!1;ue.length!==y.cameras.length&&(y.cameras.length=0,ne=!0);for(let ye=0;ye<ue.length;ye++){let Ne=ue[ye],$e=null;if(p!==null)$e=p.getViewport(Ne);else{let pt=d.getViewSubImage(u,Ne);$e=pt.viewport,ye===0&&(e.setRenderTargetTextures(S,pt.colorTexture,u.ignoreDepthValues?void 0:pt.depthStencilTexture),e.setRenderTarget(S))}let Be=b[ye];Be===void 0&&(Be=new Qt,Be.layers.enable(ye),Be.viewport=new Nt,b[ye]=Be),Be.matrix.fromArray(Ne.transform.matrix),Be.matrix.decompose(Be.position,Be.quaternion,Be.scale),Be.projectionMatrix.fromArray(Ne.projectionMatrix),Be.projectionMatrixInverse.copy(Be.projectionMatrix).invert(),Be.viewport.set($e.x,$e.y,$e.width,$e.height),ye===0&&(y.matrix.copy(Be.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ne===!0&&y.cameras.push(Be)}let de=s.enabledFeatures;if(de&&de.includes("depth-sensing")){let ye=d.getDepthInformation(ue[0]);ye&&ye.isValid&&ye.texture&&v.init(e,ye,s.renderState)}}for(let ue=0;ue<E.length;ue++){let ne=_[ue],de=E[ue];ne!==null&&de!==void 0&&de.update(ne,K,c||a)}N&&N(O,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),g=null}let Oe=new D0;Oe.setAnimationLoop(Se),this.setAnimationLoop=function(O){N=O},this.dispose=function(){}}},mr=new xn,mb=new tt;function gb(i,e){function t(x,m){x.matrixAutoUpdate===!0&&x.updateMatrix(),m.value.copy(x.matrix)}function n(x,m){m.color.getRGB(x.fogColor.value,L0(i)),m.isFog?(x.fogNear.value=m.near,x.fogFar.value=m.far):m.isFogExp2&&(x.fogDensity.value=m.density)}function s(x,m,S,E,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(x,m):m.isMeshToonMaterial?(r(x,m),d(x,m)):m.isMeshPhongMaterial?(r(x,m),h(x,m)):m.isMeshStandardMaterial?(r(x,m),u(x,m),m.isMeshPhysicalMaterial&&p(x,m,_)):m.isMeshMatcapMaterial?(r(x,m),g(x,m)):m.isMeshDepthMaterial?r(x,m):m.isMeshDistanceMaterial?(r(x,m),v(x,m)):m.isMeshNormalMaterial?r(x,m):m.isLineBasicMaterial?(a(x,m),m.isLineDashedMaterial&&o(x,m)):m.isPointsMaterial?l(x,m,S,E):m.isSpriteMaterial?c(x,m):m.isShadowMaterial?(x.color.value.copy(m.color),x.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(x,m){x.opacity.value=m.opacity,m.color&&x.diffuse.value.copy(m.color),m.emissive&&x.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(x.map.value=m.map,t(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.bumpMap&&(x.bumpMap.value=m.bumpMap,t(m.bumpMap,x.bumpMapTransform),x.bumpScale.value=m.bumpScale,m.side===Jt&&(x.bumpScale.value*=-1)),m.normalMap&&(x.normalMap.value=m.normalMap,t(m.normalMap,x.normalMapTransform),x.normalScale.value.copy(m.normalScale),m.side===Jt&&x.normalScale.value.negate()),m.displacementMap&&(x.displacementMap.value=m.displacementMap,t(m.displacementMap,x.displacementMapTransform),x.displacementScale.value=m.displacementScale,x.displacementBias.value=m.displacementBias),m.emissiveMap&&(x.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,x.emissiveMapTransform)),m.specularMap&&(x.specularMap.value=m.specularMap,t(m.specularMap,x.specularMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest);let S=e.get(m),E=S.envMap,_=S.envMapRotation;E&&(x.envMap.value=E,mr.copy(_),mr.x*=-1,mr.y*=-1,mr.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(mr.y*=-1,mr.z*=-1),x.envMapRotation.value.setFromMatrix4(mb.makeRotationFromEuler(mr)),x.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=m.reflectivity,x.ior.value=m.ior,x.refractionRatio.value=m.refractionRatio),m.lightMap&&(x.lightMap.value=m.lightMap,x.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,x.lightMapTransform)),m.aoMap&&(x.aoMap.value=m.aoMap,x.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,x.aoMapTransform))}function a(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,m.map&&(x.map.value=m.map,t(m.map,x.mapTransform))}function o(x,m){x.dashSize.value=m.dashSize,x.totalSize.value=m.dashSize+m.gapSize,x.scale.value=m.scale}function l(x,m,S,E){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.size.value=m.size*S,x.scale.value=E*.5,m.map&&(x.map.value=m.map,t(m.map,x.uvTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function c(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.rotation.value=m.rotation,m.map&&(x.map.value=m.map,t(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function h(x,m){x.specular.value.copy(m.specular),x.shininess.value=Math.max(m.shininess,1e-4)}function d(x,m){m.gradientMap&&(x.gradientMap.value=m.gradientMap)}function u(x,m){x.metalness.value=m.metalness,m.metalnessMap&&(x.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,x.metalnessMapTransform)),x.roughness.value=m.roughness,m.roughnessMap&&(x.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,x.roughnessMapTransform)),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)}function p(x,m,S){x.ior.value=m.ior,m.sheen>0&&(x.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),x.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(x.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,x.sheenColorMapTransform)),m.sheenRoughnessMap&&(x.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,x.sheenRoughnessMapTransform))),m.clearcoat>0&&(x.clearcoat.value=m.clearcoat,x.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(x.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,x.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(x.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Jt&&x.clearcoatNormalScale.value.negate())),m.dispersion>0&&(x.dispersion.value=m.dispersion),m.iridescence>0&&(x.iridescence.value=m.iridescence,x.iridescenceIOR.value=m.iridescenceIOR,x.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(x.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,x.iridescenceMapTransform)),m.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),m.transmission>0&&(x.transmission.value=m.transmission,x.transmissionSamplerMap.value=S.texture,x.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(x.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,x.transmissionMapTransform)),x.thickness.value=m.thickness,m.thicknessMap&&(x.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=m.attenuationDistance,x.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(x.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(x.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=m.specularIntensity,x.specularColor.value.copy(m.specularColor),m.specularColorMap&&(x.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,x.specularColorMapTransform)),m.specularIntensityMap&&(x.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,x.specularIntensityMapTransform))}function g(x,m){m.matcap&&(x.matcap.value=m.matcap)}function v(x,m){let S=e.get(m).light;x.referencePosition.value.setFromMatrixPosition(S.matrixWorld),x.nearDistance.value=S.shadow.camera.near,x.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function xb(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,E){let _=E.program;n.uniformBlockBinding(S,_)}function c(S,E){let _=s[S.id];_===void 0&&(g(S),_=h(S),s[S.id]=_,S.addEventListener("dispose",x));let D=E.program;n.updateUBOMapping(S,D);let T=e.render.frame;r[S.id]!==T&&(u(S),r[S.id]=T)}function h(S){let E=d();S.__bindingPointIndex=E;let _=i.createBuffer(),D=S.__size,T=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,D,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,_),_}function d(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(S){let E=s[S.id],_=S.uniforms,D=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let T=0,C=_.length;T<C;T++){let P=Array.isArray(_[T])?_[T]:[_[T]];for(let b=0,y=P.length;b<y;b++){let L=P[b];if(p(L,T,b,D)===!0){let G=L.__offset,B=Array.isArray(L.value)?L.value:[L.value],$=0;for(let te=0;te<B.length;te++){let Y=B[te],ie=v(Y);typeof Y=="number"||typeof Y=="boolean"?(L.__data[0]=Y,i.bufferSubData(i.UNIFORM_BUFFER,G+$,L.__data)):Y.isMatrix3?(L.__data[0]=Y.elements[0],L.__data[1]=Y.elements[1],L.__data[2]=Y.elements[2],L.__data[3]=0,L.__data[4]=Y.elements[3],L.__data[5]=Y.elements[4],L.__data[6]=Y.elements[5],L.__data[7]=0,L.__data[8]=Y.elements[6],L.__data[9]=Y.elements[7],L.__data[10]=Y.elements[8],L.__data[11]=0):(Y.toArray(L.__data,$),$+=ie.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,G,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(S,E,_,D){let T=S.value,C=E+"_"+_;if(D[C]===void 0)return typeof T=="number"||typeof T=="boolean"?D[C]=T:D[C]=T.clone(),!0;{let P=D[C];if(typeof T=="number"||typeof T=="boolean"){if(P!==T)return D[C]=T,!0}else if(P.equals(T)===!1)return P.copy(T),!0}return!1}function g(S){let E=S.uniforms,_=0,D=16;for(let C=0,P=E.length;C<P;C++){let b=Array.isArray(E[C])?E[C]:[E[C]];for(let y=0,L=b.length;y<L;y++){let G=b[y],B=Array.isArray(G.value)?G.value:[G.value];for(let $=0,te=B.length;$<te;$++){let Y=B[$],ie=v(Y),q=_%D,le=q%ie.boundary,R=q+le;_+=le,R!==0&&D-R<ie.storage&&(_+=D-R),G.__data=new Float32Array(ie.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=_,_+=ie.storage}}}let T=_%D;return T>0&&(_+=D-T),S.__size=_,S.__cache={},this}function v(S){let E={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(E.boundary=4,E.storage=4):S.isVector2?(E.boundary=8,E.storage=8):S.isVector3||S.isColor?(E.boundary=16,E.storage=12):S.isVector4?(E.boundary=16,E.storage=16):S.isMatrix3?(E.boundary=48,E.storage=48):S.isMatrix4?(E.boundary=64,E.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),E}function x(S){let E=S.target;E.removeEventListener("dispose",x);let _=a.indexOf(E.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function m(){for(let S in s)i.deleteBuffer(s[S]);a=[],s={},r={}}return{bind:l,update:c,dispose:m}}var vc=class{constructor(e={}){let{canvas:t=bv(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),v=new Int32Array(4),x=null,m=null,S=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=$t,this.toneMapping=Ps,this.toneMappingExposure=1;let _=this,D=!1,T=0,C=0,P=null,b=-1,y=null,L=new Nt,G=new Nt,B=null,$=new ce(0),te=0,Y=t.width,ie=t.height,q=1,le=null,R=null,N=new Nt(0,0,Y,ie),Se=new Nt(0,0,Y,ie),Oe=!1,O=new Ro,K=!1,ue=!1,ne=new tt,de=new tt,ye=new I,Ne=new Nt,$e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Be=!1;function pt(){return P===null?q:1}let k=n;function dn(w,z){return t.getContext(w,z)}try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${of}`),t.addEventListener("webglcontextlost",ee,!1),t.addEventListener("webglcontextrestored",_e,!1),t.addEventListener("webglcontextcreationerror",xe,!1),k===null){let z="webgl2";if(k=dn(z,w),k===null)throw dn(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Ze,Qe,De,Et,Le,A,M,V,Q,se,J,Pe,me,we,it,ae,Ee,Ue,ke,Te,et,We,Mt,U;function pe(){Ze=new D1(k),Ze.init(),We=new ub(k,Ze),Qe=new A1(k,Ze,e,We),De=new lb(k,Ze),Qe.reverseDepthBuffer&&u&&De.buffers.depth.setReversed(!0),Et=new z1(k),Le=new ZM,A=new hb(k,Ze,De,Le,Qe,We,Et),M=new C1(_),V=new L1(_),Q=new Gv(k),Mt=new E1(k,Q),se=new U1(k,Q,Et,Mt),J=new F1(k,se,Q,Et),ke=new k1(k,Qe,A),ae=new R1(Le),Pe=new $M(_,M,V,Ze,Qe,Mt,ae),me=new gb(_,Le),we=new KM,it=new ib(Ze),Ue=new w1(_,M,V,De,J,p,l),Ee=new ab(_,J,Qe),U=new xb(k,Et,Qe,De),Te=new T1(k,Ze,Et),et=new N1(k,Ze,Et),Et.programs=Pe.programs,_.capabilities=Qe,_.extensions=Ze,_.properties=Le,_.renderLists=we,_.shadowMap=Ee,_.state=De,_.info=Et}pe();let Z=new Bd(_,k);this.xr=Z,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let w=Ze.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Ze.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(w){w!==void 0&&(q=w,this.setSize(Y,ie,!1))},this.getSize=function(w){return w.set(Y,ie)},this.setSize=function(w,z,W=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=w,ie=z,t.width=Math.floor(w*q),t.height=Math.floor(z*q),W===!0&&(t.style.width=w+"px",t.style.height=z+"px"),this.setViewport(0,0,w,z)},this.getDrawingBufferSize=function(w){return w.set(Y*q,ie*q).floor()},this.setDrawingBufferSize=function(w,z,W){Y=w,ie=z,q=W,t.width=Math.floor(w*W),t.height=Math.floor(z*W),this.setViewport(0,0,w,z)},this.getCurrentViewport=function(w){return w.copy(L)},this.getViewport=function(w){return w.copy(N)},this.setViewport=function(w,z,W,X){w.isVector4?N.set(w.x,w.y,w.z,w.w):N.set(w,z,W,X),De.viewport(L.copy(N).multiplyScalar(q).round())},this.getScissor=function(w){return w.copy(Se)},this.setScissor=function(w,z,W,X){w.isVector4?Se.set(w.x,w.y,w.z,w.w):Se.set(w,z,W,X),De.scissor(G.copy(Se).multiplyScalar(q).round())},this.getScissorTest=function(){return Oe},this.setScissorTest=function(w){De.setScissorTest(Oe=w)},this.setOpaqueSort=function(w){le=w},this.setTransparentSort=function(w){R=w},this.getClearColor=function(w){return w.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor.apply(Ue,arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha.apply(Ue,arguments)},this.clear=function(w=!0,z=!0,W=!0){let X=0;if(w){let F=!1;if(P!==null){let oe=P.texture.format;F=oe===_f||oe===yf||oe===vf}if(F){let oe=P.texture.type,ve=oe===is||oe===yr||oe===To||oe===ga||oe===mf||oe===gf,Ae=Ue.getClearColor(),Re=Ue.getClearAlpha(),Fe=Ae.r,Ve=Ae.g,Ce=Ae.b;ve?(g[0]=Fe,g[1]=Ve,g[2]=Ce,g[3]=Re,k.clearBufferuiv(k.COLOR,0,g)):(v[0]=Fe,v[1]=Ve,v[2]=Ce,v[3]=Re,k.clearBufferiv(k.COLOR,0,v))}else X|=k.COLOR_BUFFER_BIT}z&&(X|=k.DEPTH_BUFFER_BIT),W&&(X|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ee,!1),t.removeEventListener("webglcontextrestored",_e,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),we.dispose(),it.dispose(),Le.dispose(),M.dispose(),V.dispose(),J.dispose(),Mt.dispose(),U.dispose(),Pe.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",gp),Z.removeEventListener("sessionend",xp),tr.stop()};function ee(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function _e(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;let w=Et.autoReset,z=Ee.enabled,W=Ee.autoUpdate,X=Ee.needsUpdate,F=Ee.type;pe(),Et.autoReset=w,Ee.enabled=z,Ee.autoUpdate=W,Ee.needsUpdate=X,Ee.type=F}function xe(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function He(w){let z=w.target;z.removeEventListener("dispose",He),Ut(z)}function Ut(w){sn(w),Le.remove(w)}function sn(w){let z=Le.get(w).programs;z!==void 0&&(z.forEach(function(W){Pe.releaseProgram(W)}),w.isShaderMaterial&&Pe.releaseShaderCache(w))}this.renderBufferDirect=function(w,z,W,X,F,oe){z===null&&(z=$e);let ve=F.isMesh&&F.matrixWorld.determinant()<0,Ae=Fg(w,z,W,X,F);De.setMaterial(X,ve);let Re=W.index,Fe=1;if(X.wireframe===!0){if(Re=se.getWireframeAttribute(W),Re===void 0)return;Fe=2}let Ve=W.drawRange,Ce=W.attributes.position,rt=Ve.start*Fe,bt=(Ve.start+Ve.count)*Fe;oe!==null&&(rt=Math.max(rt,oe.start*Fe),bt=Math.min(bt,(oe.start+oe.count)*Fe)),Re!==null?(rt=Math.max(rt,0),bt=Math.min(bt,Re.count)):Ce!=null&&(rt=Math.max(rt,0),bt=Math.min(bt,Ce.count));let Tt=bt-rt;if(Tt<0||Tt===1/0)return;Mt.setup(F,X,Ae,W,Re);let Sn,ct=Te;if(Re!==null&&(Sn=Q.get(Re),ct=et,ct.setIndex(Sn)),F.isMesh)X.wireframe===!0?(De.setLineWidth(X.wireframeLinewidth*pt()),ct.setMode(k.LINES)):ct.setMode(k.TRIANGLES);else if(F.isLine){let Ie=X.linewidth;Ie===void 0&&(Ie=1),De.setLineWidth(Ie*pt()),F.isLineSegments?ct.setMode(k.LINES):F.isLineLoop?ct.setMode(k.LINE_LOOP):ct.setMode(k.LINE_STRIP)}else F.isPoints?ct.setMode(k.POINTS):F.isSprite&&ct.setMode(k.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)ct.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Ze.get("WEBGL_multi_draw"))ct.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Ie=F._multiDrawStarts,Bi=F._multiDrawCounts,ht=F._multiDrawCount,jn=Re?Q.get(Re).bytesPerElement:1,Lr=Le.get(X).currentProgram.getUniforms();for(let In=0;In<ht;In++)Lr.setValue(k,"_gl_DrawID",In),ct.render(Ie[In]/jn,Bi[In])}else if(F.isInstancedMesh)ct.renderInstances(rt,Tt,F.count);else if(W.isInstancedBufferGeometry){let Ie=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Bi=Math.min(W.instanceCount,Ie);ct.renderInstances(rt,Tt,Bi)}else ct.render(rt,Tt)};function mt(w,z,W){w.transparent===!0&&w.side===cn&&w.forceSinglePass===!1?(w.side=Jt,w.needsUpdate=!0,rl(w,z,W),w.side=Is,w.needsUpdate=!0,rl(w,z,W),w.side=cn):rl(w,z,W)}this.compile=function(w,z,W=null){W===null&&(W=w),m=it.get(W),m.init(z),E.push(m),W.traverseVisible(function(F){F.isLight&&F.layers.test(z.layers)&&(m.pushLight(F),F.castShadow&&m.pushShadow(F))}),w!==W&&w.traverseVisible(function(F){F.isLight&&F.layers.test(z.layers)&&(m.pushLight(F),F.castShadow&&m.pushShadow(F))}),m.setupLights();let X=new Set;return w.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let oe=F.material;if(oe)if(Array.isArray(oe))for(let ve=0;ve<oe.length;ve++){let Ae=oe[ve];mt(Ae,W,F),X.add(Ae)}else mt(oe,W,F),X.add(oe)}),E.pop(),m=null,X},this.compileAsync=function(w,z,W=null){let X=this.compile(w,z,W);return new Promise(F=>{function oe(){if(X.forEach(function(ve){Le.get(ve).currentProgram.isReady()&&X.delete(ve)}),X.size===0){F(w);return}setTimeout(oe,10)}Ze.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let Kn=null;function Fi(w){Kn&&Kn(w)}function gp(){tr.stop()}function xp(){tr.start()}let tr=new D0;tr.setAnimationLoop(Fi),typeof self<"u"&&tr.setContext(self),this.setAnimationLoop=function(w){Kn=w,Z.setAnimationLoop(w),w===null?tr.stop():tr.start()},Z.addEventListener("sessionstart",gp),Z.addEventListener("sessionend",xp),this.render=function(w,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(z),z=Z.getCamera()),w.isScene===!0&&w.onBeforeRender(_,w,z,P),m=it.get(w,E.length),m.init(z),E.push(m),de.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),O.setFromProjectionMatrix(de),ue=this.localClippingEnabled,K=ae.init(this.clippingPlanes,ue),x=we.get(w,S.length),x.init(),S.push(x),Z.enabled===!0&&Z.isPresenting===!0){let oe=_.xr.getDepthSensingMesh();oe!==null&&Sh(oe,z,-1/0,_.sortObjects)}Sh(w,z,0,_.sortObjects),x.finish(),_.sortObjects===!0&&x.sort(le,R),Be=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,Be&&Ue.addToRenderList(x,w),this.info.render.frame++,K===!0&&ae.beginShadows();let W=m.state.shadowsArray;Ee.render(W,w,z),K===!0&&ae.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=x.opaque,F=x.transmissive;if(m.setupLights(),z.isArrayCamera){let oe=z.cameras;if(F.length>0)for(let ve=0,Ae=oe.length;ve<Ae;ve++){let Re=oe[ve];yp(X,F,w,Re)}Be&&Ue.render(w);for(let ve=0,Ae=oe.length;ve<Ae;ve++){let Re=oe[ve];vp(x,w,Re,Re.viewport)}}else F.length>0&&yp(X,F,w,z),Be&&Ue.render(w),vp(x,w,z);P!==null&&(A.updateMultisampleRenderTarget(P),A.updateRenderTargetMipmap(P)),w.isScene===!0&&w.onAfterRender(_,w,z),Mt.resetDefaultState(),b=-1,y=null,E.pop(),E.length>0?(m=E[E.length-1],K===!0&&ae.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,S.pop(),S.length>0?x=S[S.length-1]:x=null};function Sh(w,z,W,X){if(w.visible===!1)return;if(w.layers.test(z.layers)){if(w.isGroup)W=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(z);else if(w.isLight)m.pushLight(w),w.castShadow&&m.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||O.intersectsSprite(w)){X&&Ne.setFromMatrixPosition(w.matrixWorld).applyMatrix4(de);let ve=J.update(w),Ae=w.material;Ae.visible&&x.push(w,ve,Ae,W,Ne.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||O.intersectsObject(w))){let ve=J.update(w),Ae=w.material;if(X&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ne.copy(w.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),Ne.copy(ve.boundingSphere.center)),Ne.applyMatrix4(w.matrixWorld).applyMatrix4(de)),Array.isArray(Ae)){let Re=ve.groups;for(let Fe=0,Ve=Re.length;Fe<Ve;Fe++){let Ce=Re[Fe],rt=Ae[Ce.materialIndex];rt&&rt.visible&&x.push(w,ve,rt,W,Ne.z,Ce)}}else Ae.visible&&x.push(w,ve,Ae,W,Ne.z,null)}}let oe=w.children;for(let ve=0,Ae=oe.length;ve<Ae;ve++)Sh(oe[ve],z,W,X)}function vp(w,z,W,X){let F=w.opaque,oe=w.transmissive,ve=w.transparent;m.setupLightsView(W),K===!0&&ae.setGlobalState(_.clippingPlanes,W),X&&De.viewport(L.copy(X)),F.length>0&&sl(F,z,W),oe.length>0&&sl(oe,z,W),ve.length>0&&sl(ve,z,W),De.buffers.depth.setTest(!0),De.buffers.depth.setMask(!0),De.buffers.color.setMask(!0),De.setPolygonOffset(!1)}function yp(w,z,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[X.id]===void 0&&(m.state.transmissionRenderTarget[X.id]=new gn(1,1,{generateMipmaps:!0,type:Ze.has("EXT_color_buffer_half_float")||Ze.has("EXT_color_buffer_float")?pi:is,minFilter:Qi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ke.workingColorSpace}));let oe=m.state.transmissionRenderTarget[X.id],ve=X.viewport||L;oe.setSize(ve.z,ve.w);let Ae=_.getRenderTarget();_.setRenderTarget(oe),_.getClearColor($),te=_.getClearAlpha(),te<1&&_.setClearColor(16777215,.5),_.clear(),Be&&Ue.render(W);let Re=_.toneMapping;_.toneMapping=Ps;let Fe=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),m.setupLightsView(X),K===!0&&ae.setGlobalState(_.clippingPlanes,X),sl(w,W,X),A.updateMultisampleRenderTarget(oe),A.updateRenderTargetMipmap(oe),Ze.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let Ce=0,rt=z.length;Ce<rt;Ce++){let bt=z[Ce],Tt=bt.object,Sn=bt.geometry,ct=bt.material,Ie=bt.group;if(ct.side===cn&&Tt.layers.test(X.layers)){let Bi=ct.side;ct.side=Jt,ct.needsUpdate=!0,_p(Tt,W,X,Sn,ct,Ie),ct.side=Bi,ct.needsUpdate=!0,Ve=!0}}Ve===!0&&(A.updateMultisampleRenderTarget(oe),A.updateRenderTargetMipmap(oe))}_.setRenderTarget(Ae),_.setClearColor($,te),Fe!==void 0&&(X.viewport=Fe),_.toneMapping=Re}function sl(w,z,W){let X=z.isScene===!0?z.overrideMaterial:null;for(let F=0,oe=w.length;F<oe;F++){let ve=w[F],Ae=ve.object,Re=ve.geometry,Fe=X===null?ve.material:X,Ve=ve.group;Ae.layers.test(W.layers)&&_p(Ae,z,W,Re,Fe,Ve)}}function _p(w,z,W,X,F,oe){w.onBeforeRender(_,z,W,X,F,oe),w.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),F.onBeforeRender(_,z,W,X,w,oe),F.transparent===!0&&F.side===cn&&F.forceSinglePass===!1?(F.side=Jt,F.needsUpdate=!0,_.renderBufferDirect(W,z,X,F,w,oe),F.side=Is,F.needsUpdate=!0,_.renderBufferDirect(W,z,X,F,w,oe),F.side=cn):_.renderBufferDirect(W,z,X,F,w,oe),w.onAfterRender(_,z,W,X,F,oe)}function rl(w,z,W){z.isScene!==!0&&(z=$e);let X=Le.get(w),F=m.state.lights,oe=m.state.shadowsArray,ve=F.state.version,Ae=Pe.getParameters(w,F.state,oe,z,W),Re=Pe.getProgramCacheKey(Ae),Fe=X.programs;X.environment=w.isMeshStandardMaterial?z.environment:null,X.fog=z.fog,X.envMap=(w.isMeshStandardMaterial?V:M).get(w.envMap||X.environment),X.envMapRotation=X.environment!==null&&w.envMap===null?z.environmentRotation:w.envMapRotation,Fe===void 0&&(w.addEventListener("dispose",He),Fe=new Map,X.programs=Fe);let Ve=Fe.get(Re);if(Ve!==void 0){if(X.currentProgram===Ve&&X.lightsStateVersion===ve)return bp(w,Ae),Ve}else Ae.uniforms=Pe.getUniforms(w),w.onBeforeCompile(Ae,_),Ve=Pe.acquireProgram(Ae,Re),Fe.set(Re,Ve),X.uniforms=Ae.uniforms;let Ce=X.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ce.clippingPlanes=ae.uniform),bp(w,Ae),X.needsLights=Og(w),X.lightsStateVersion=ve,X.needsLights&&(Ce.ambientLightColor.value=F.state.ambient,Ce.lightProbe.value=F.state.probe,Ce.directionalLights.value=F.state.directional,Ce.directionalLightShadows.value=F.state.directionalShadow,Ce.spotLights.value=F.state.spot,Ce.spotLightShadows.value=F.state.spotShadow,Ce.rectAreaLights.value=F.state.rectArea,Ce.ltc_1.value=F.state.rectAreaLTC1,Ce.ltc_2.value=F.state.rectAreaLTC2,Ce.pointLights.value=F.state.point,Ce.pointLightShadows.value=F.state.pointShadow,Ce.hemisphereLights.value=F.state.hemi,Ce.directionalShadowMap.value=F.state.directionalShadowMap,Ce.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Ce.spotShadowMap.value=F.state.spotShadowMap,Ce.spotLightMatrix.value=F.state.spotLightMatrix,Ce.spotLightMap.value=F.state.spotLightMap,Ce.pointShadowMap.value=F.state.pointShadowMap,Ce.pointShadowMatrix.value=F.state.pointShadowMatrix),X.currentProgram=Ve,X.uniformsList=null,Ve}function Mp(w){if(w.uniformsList===null){let z=w.currentProgram.getUniforms();w.uniformsList=da.seqWithValue(z.seq,w.uniforms)}return w.uniformsList}function bp(w,z){let W=Le.get(w);W.outputColorSpace=z.outputColorSpace,W.batching=z.batching,W.batchingColor=z.batchingColor,W.instancing=z.instancing,W.instancingColor=z.instancingColor,W.instancingMorph=z.instancingMorph,W.skinning=z.skinning,W.morphTargets=z.morphTargets,W.morphNormals=z.morphNormals,W.morphColors=z.morphColors,W.morphTargetsCount=z.morphTargetsCount,W.numClippingPlanes=z.numClippingPlanes,W.numIntersection=z.numClipIntersection,W.vertexAlphas=z.vertexAlphas,W.vertexTangents=z.vertexTangents,W.toneMapping=z.toneMapping}function Fg(w,z,W,X,F){z.isScene!==!0&&(z=$e),A.resetTextureUnits();let oe=z.fog,ve=X.isMeshStandardMaterial?z.environment:null,Ae=P===null?_.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:wa,Re=(X.isMeshStandardMaterial?V:M).get(X.envMap||ve),Fe=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Ve=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ce=!!W.morphAttributes.position,rt=!!W.morphAttributes.normal,bt=!!W.morphAttributes.color,Tt=Ps;X.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Tt=_.toneMapping);let Sn=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ct=Sn!==void 0?Sn.length:0,Ie=Le.get(X),Bi=m.state.lights;if(K===!0&&(ue===!0||w!==y)){let Bn=w===y&&X.id===b;ae.setState(X,w,Bn)}let ht=!1;X.version===Ie.__version?(Ie.needsLights&&Ie.lightsStateVersion!==Bi.state.version||Ie.outputColorSpace!==Ae||F.isBatchedMesh&&Ie.batching===!1||!F.isBatchedMesh&&Ie.batching===!0||F.isBatchedMesh&&Ie.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Ie.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Ie.instancing===!1||!F.isInstancedMesh&&Ie.instancing===!0||F.isSkinnedMesh&&Ie.skinning===!1||!F.isSkinnedMesh&&Ie.skinning===!0||F.isInstancedMesh&&Ie.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Ie.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Ie.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Ie.instancingMorph===!1&&F.morphTexture!==null||Ie.envMap!==Re||X.fog===!0&&Ie.fog!==oe||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==ae.numPlanes||Ie.numIntersection!==ae.numIntersection)||Ie.vertexAlphas!==Fe||Ie.vertexTangents!==Ve||Ie.morphTargets!==Ce||Ie.morphNormals!==rt||Ie.morphColors!==bt||Ie.toneMapping!==Tt||Ie.morphTargetsCount!==ct)&&(ht=!0):(ht=!0,Ie.__version=X.version);let jn=Ie.currentProgram;ht===!0&&(jn=rl(X,z,F));let Lr=!1,In=!1,$a=!1,At=jn.getUniforms(),mi=Ie.uniforms;if(De.useProgram(jn.program)&&(Lr=!0,In=!0,$a=!0),X.id!==b&&(b=X.id,In=!0),Lr||y!==w){De.buffers.depth.getReversed()?(ne.copy(w.projectionMatrix),wv(ne),Ev(ne),At.setValue(k,"projectionMatrix",ne)):At.setValue(k,"projectionMatrix",w.projectionMatrix),At.setValue(k,"viewMatrix",w.matrixWorldInverse);let gs=At.map.cameraPosition;gs!==void 0&&gs.setValue(k,ye.setFromMatrixPosition(w.matrixWorld)),Qe.logarithmicDepthBuffer&&At.setValue(k,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&At.setValue(k,"isOrthographic",w.isOrthographicCamera===!0),y!==w&&(y=w,In=!0,$a=!0)}if(F.isSkinnedMesh){At.setOptional(k,F,"bindMatrix"),At.setOptional(k,F,"bindMatrixInverse");let Bn=F.skeleton;Bn&&(Bn.boneTexture===null&&Bn.computeBoneTexture(),At.setValue(k,"boneTexture",Bn.boneTexture,A))}F.isBatchedMesh&&(At.setOptional(k,F,"batchingTexture"),At.setValue(k,"batchingTexture",F._matricesTexture,A),At.setOptional(k,F,"batchingIdTexture"),At.setValue(k,"batchingIdTexture",F._indirectTexture,A),At.setOptional(k,F,"batchingColorTexture"),F._colorsTexture!==null&&At.setValue(k,"batchingColorTexture",F._colorsTexture,A));let Za=W.morphAttributes;if((Za.position!==void 0||Za.normal!==void 0||Za.color!==void 0)&&ke.update(F,W,jn),(In||Ie.receiveShadow!==F.receiveShadow)&&(Ie.receiveShadow=F.receiveShadow,At.setValue(k,"receiveShadow",F.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(mi.envMap.value=Re,mi.flipEnvMap.value=Re.isCubeTexture&&Re.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&z.environment!==null&&(mi.envMapIntensity.value=z.environmentIntensity),In&&(At.setValue(k,"toneMappingExposure",_.toneMappingExposure),Ie.needsLights&&Bg(mi,$a),oe&&X.fog===!0&&me.refreshFogUniforms(mi,oe),me.refreshMaterialUniforms(mi,X,q,ie,m.state.transmissionRenderTarget[w.id]),da.upload(k,Mp(Ie),mi,A)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(da.upload(k,Mp(Ie),mi,A),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&At.setValue(k,"center",F.center),At.setValue(k,"modelViewMatrix",F.modelViewMatrix),At.setValue(k,"normalMatrix",F.normalMatrix),At.setValue(k,"modelMatrix",F.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let Bn=X.uniformsGroups;for(let gs=0,xs=Bn.length;gs<xs;gs++){let Sp=Bn[gs];U.update(Sp,jn),U.bind(Sp,jn)}}return jn}function Bg(w,z){w.ambientLightColor.needsUpdate=z,w.lightProbe.needsUpdate=z,w.directionalLights.needsUpdate=z,w.directionalLightShadows.needsUpdate=z,w.pointLights.needsUpdate=z,w.pointLightShadows.needsUpdate=z,w.spotLights.needsUpdate=z,w.spotLightShadows.needsUpdate=z,w.rectAreaLights.needsUpdate=z,w.hemisphereLights.needsUpdate=z}function Og(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(w,z,W){Le.get(w.texture).__webglTexture=z,Le.get(w.depthTexture).__webglTexture=W;let X=Le.get(w);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=W===void 0,X.__autoAllocateDepthBuffer||Ze.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,z){let W=Le.get(w);W.__webglFramebuffer=z,W.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(w,z=0,W=0){P=w,T=z,C=W;let X=!0,F=null,oe=!1,ve=!1;if(w){let Re=Le.get(w);if(Re.__useDefaultFramebuffer!==void 0)De.bindFramebuffer(k.FRAMEBUFFER,null),X=!1;else if(Re.__webglFramebuffer===void 0)A.setupRenderTarget(w);else if(Re.__hasExternalTextures)A.rebindTextures(w,Le.get(w.texture).__webglTexture,Le.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Ce=w.depthTexture;if(Re.__boundDepthTexture!==Ce){if(Ce!==null&&Le.has(Ce)&&(w.width!==Ce.image.width||w.height!==Ce.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(w)}}let Fe=w.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(ve=!0);let Ve=Le.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ve[z])?F=Ve[z][W]:F=Ve[z],oe=!0):w.samples>0&&A.useMultisampledRTT(w)===!1?F=Le.get(w).__webglMultisampledFramebuffer:Array.isArray(Ve)?F=Ve[W]:F=Ve,L.copy(w.viewport),G.copy(w.scissor),B=w.scissorTest}else L.copy(N).multiplyScalar(q).floor(),G.copy(Se).multiplyScalar(q).floor(),B=Oe;if(De.bindFramebuffer(k.FRAMEBUFFER,F)&&X&&De.drawBuffers(w,F),De.viewport(L),De.scissor(G),De.setScissorTest(B),oe){let Re=Le.get(w.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+z,Re.__webglTexture,W)}else if(ve){let Re=Le.get(w.texture),Fe=z||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,Re.__webglTexture,W||0,Fe)}b=-1},this.readRenderTargetPixels=function(w,z,W,X,F,oe,ve){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=Le.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ve!==void 0&&(Ae=Ae[ve]),Ae){De.bindFramebuffer(k.FRAMEBUFFER,Ae);try{let Re=w.texture,Fe=Re.format,Ve=Re.type;if(!Qe.textureFormatReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Qe.textureTypeReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=w.width-X&&W>=0&&W<=w.height-F&&k.readPixels(z,W,X,F,We.convert(Fe),We.convert(Ve),oe)}finally{let Re=P!==null?Le.get(P).__webglFramebuffer:null;De.bindFramebuffer(k.FRAMEBUFFER,Re)}}},this.readRenderTargetPixelsAsync=async function(w,z,W,X,F,oe,ve){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=Le.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ve!==void 0&&(Ae=Ae[ve]),Ae){let Re=w.texture,Fe=Re.format,Ve=Re.type;if(!Qe.textureFormatReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Qe.textureTypeReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(z>=0&&z<=w.width-X&&W>=0&&W<=w.height-F){De.bindFramebuffer(k.FRAMEBUFFER,Ae);let Ce=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Ce),k.bufferData(k.PIXEL_PACK_BUFFER,oe.byteLength,k.STREAM_READ),k.readPixels(z,W,X,F,We.convert(Fe),We.convert(Ve),0);let rt=P!==null?Le.get(P).__webglFramebuffer:null;De.bindFramebuffer(k.FRAMEBUFFER,rt);let bt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Sv(k,bt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Ce),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,oe),k.deleteBuffer(Ce),k.deleteSync(bt),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,z=null,W=0){w.isTexture!==!0&&(vo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),z=arguments[0]||null,w=arguments[1]);let X=Math.pow(2,-W),F=Math.floor(w.image.width*X),oe=Math.floor(w.image.height*X),ve=z!==null?z.x:0,Ae=z!==null?z.y:0;A.setTexture2D(w,0),k.copyTexSubImage2D(k.TEXTURE_2D,W,0,0,ve,Ae,F,oe),De.unbindTexture()},this.copyTextureToTexture=function(w,z,W=null,X=null,F=0){w.isTexture!==!0&&(vo("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,w=arguments[1],z=arguments[2],F=arguments[3]||0,W=null);let oe,ve,Ae,Re,Fe,Ve,Ce,rt,bt,Tt=w.isCompressedTexture?w.mipmaps[F]:w.image;W!==null?(oe=W.max.x-W.min.x,ve=W.max.y-W.min.y,Ae=W.isBox3?W.max.z-W.min.z:1,Re=W.min.x,Fe=W.min.y,Ve=W.isBox3?W.min.z:0):(oe=Tt.width,ve=Tt.height,Ae=Tt.depth||1,Re=0,Fe=0,Ve=0),X!==null?(Ce=X.x,rt=X.y,bt=X.z):(Ce=0,rt=0,bt=0);let Sn=We.convert(z.format),ct=We.convert(z.type),Ie;z.isData3DTexture?(A.setTexture3D(z,0),Ie=k.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(A.setTexture2DArray(z,0),Ie=k.TEXTURE_2D_ARRAY):(A.setTexture2D(z,0),Ie=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,z.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,z.unpackAlignment);let Bi=k.getParameter(k.UNPACK_ROW_LENGTH),ht=k.getParameter(k.UNPACK_IMAGE_HEIGHT),jn=k.getParameter(k.UNPACK_SKIP_PIXELS),Lr=k.getParameter(k.UNPACK_SKIP_ROWS),In=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,Tt.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Tt.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Re),k.pixelStorei(k.UNPACK_SKIP_ROWS,Fe),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Ve);let $a=w.isDataArrayTexture||w.isData3DTexture,At=z.isDataArrayTexture||z.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let mi=Le.get(w),Za=Le.get(z),Bn=Le.get(mi.__renderTarget),gs=Le.get(Za.__renderTarget);De.bindFramebuffer(k.READ_FRAMEBUFFER,Bn.__webglFramebuffer),De.bindFramebuffer(k.DRAW_FRAMEBUFFER,gs.__webglFramebuffer);for(let xs=0;xs<Ae;xs++)$a&&k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Le.get(w).__webglTexture,F,Ve+xs),w.isDepthTexture?(At&&k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Le.get(z).__webglTexture,F,bt+xs),k.blitFramebuffer(Re,Fe,oe,ve,Ce,rt,oe,ve,k.DEPTH_BUFFER_BIT,k.NEAREST)):At?k.copyTexSubImage3D(Ie,F,Ce,rt,bt+xs,Re,Fe,oe,ve):k.copyTexSubImage2D(Ie,F,Ce,rt,bt+xs,Re,Fe,oe,ve);De.bindFramebuffer(k.READ_FRAMEBUFFER,null),De.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else At?w.isDataTexture||w.isData3DTexture?k.texSubImage3D(Ie,F,Ce,rt,bt,oe,ve,Ae,Sn,ct,Tt.data):z.isCompressedArrayTexture?k.compressedTexSubImage3D(Ie,F,Ce,rt,bt,oe,ve,Ae,Sn,Tt.data):k.texSubImage3D(Ie,F,Ce,rt,bt,oe,ve,Ae,Sn,ct,Tt):w.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,F,Ce,rt,oe,ve,Sn,ct,Tt.data):w.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,F,Ce,rt,Tt.width,Tt.height,Sn,Tt.data):k.texSubImage2D(k.TEXTURE_2D,F,Ce,rt,oe,ve,Sn,ct,Tt);k.pixelStorei(k.UNPACK_ROW_LENGTH,Bi),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ht),k.pixelStorei(k.UNPACK_SKIP_PIXELS,jn),k.pixelStorei(k.UNPACK_SKIP_ROWS,Lr),k.pixelStorei(k.UNPACK_SKIP_IMAGES,In),F===0&&z.generateMipmaps&&k.generateMipmap(Ie),De.unbindTexture()},this.copyTextureToTexture3D=function(w,z,W=null,X=null,F=0){return w.isTexture!==!0&&(vo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,X=arguments[1]||null,w=arguments[2],z=arguments[3],F=arguments[4]||0),vo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,z,W,X,F)},this.initRenderTarget=function(w){Le.get(w).__webglFramebuffer===void 0&&A.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?A.setTextureCube(w,0):w.isData3DTexture?A.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?A.setTexture2DArray(w,0):A.setTexture2D(w,0),De.unbindTexture()},this.resetState=function(){T=0,C=0,P=null,De.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return es}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ke._getUnpackColorSpace()}},yc=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ce(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},_c=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ce(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},_a=class extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xn,this.environmentIntensity=1,this.environmentRotation=new xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Mc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Sd,this.updateRanges=[],this.version=0,this.uuid=ts()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ts()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ts()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},pn=new I,Co=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix4(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyNormalMatrix(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.transformDirection(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ci(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=gt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ci(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ci(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ci(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ci(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),s=gt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),s=gt(s,this.array),r=gt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Pt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Po=class extends rs{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new ce(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ia,fo=new I,sa=new I,ra=new I,aa=new re,po=new re,F0=new tt,ql=new I,mo=new I,Yl=new I,i0=new re,Du=new re,s0=new re,bc=class extends tn{constructor(e=new Po){if(super(),this.isSprite=!0,this.type="Sprite",ia===void 0){ia=new It;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Mc(t,5);ia.setIndex([0,1,2,0,2,3]),ia.setAttribute("position",new Co(n,3,0,!1)),ia.setAttribute("uv",new Co(n,2,3,!1))}this.geometry=ia,this.material=e,this.center=new re(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),sa.setFromMatrixScale(this.matrixWorld),F0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ra.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&sa.multiplyScalar(-ra.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;$l(ql.set(-.5,-.5,0),ra,a,sa,s,r),$l(mo.set(.5,-.5,0),ra,a,sa,s,r),$l(Yl.set(.5,.5,0),ra,a,sa,s,r),i0.set(0,0),Du.set(1,0),s0.set(1,1);let o=e.ray.intersectTriangle(ql,mo,Yl,!1,fo);if(o===null&&($l(mo.set(-.5,.5,0),ra,a,sa,s,r),Du.set(0,1),o=e.ray.intersectTriangle(ql,Yl,mo,!1,fo),o===null))return;let l=e.ray.origin.distanceTo(fo);l<e.near||l>e.far||t.push({distance:l,point:fo.clone(),uv:Cs.getInterpolation(fo,ql,mo,Yl,i0,Du,s0,new re),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function $l(i,e,t,n,s,r){aa.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(po.x=r*aa.x-s*aa.y,po.y=s*aa.x+r*aa.y):po.copy(aa),i.copy(e),i.x+=po.x,i.y+=po.y,i.applyMatrix4(F0)}var Od=class extends Rn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Nn,h=Nn,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var as=class extends Pt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},oa=new tt,r0=new tt,Zl=[],a0=new ss,vb=new tt,go=new ge,xo=new Ds,ui=class extends ge{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new as(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,vb)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ss),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,oa),a0.copy(e.boundingBox).applyMatrix4(oa),this.boundingBox.union(a0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ds),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,oa),xo.copy(e.boundingSphere).applyMatrix4(oa),this.boundingSphere.union(xo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(go.geometry=this.geometry,go.material=this.material,go.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xo.copy(this.boundingSphere),xo.applyMatrix4(n),e.ray.intersectsSphere(xo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,oa),r0.multiplyMatrices(n,oa),go.matrixWorld=r0,go.raycast(e,Zl);for(let a=0,o=Zl.length;a<o;a++){let l=Zl[a];l.instanceId=r,l.object=this,t.push(l)}Zl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new as(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Od(new Float32Array(s*this.count),s,this.count,xf,bi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Io=class extends rs{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},o0=new tt,Hd=new hc,Jl=new Ds,Kl=new I,Sc=class extends tn{constructor(e=new It,t=new Io){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Jl.copy(n.boundingSphere),Jl.applyMatrix4(s),Jl.radius+=r,e.ray.intersectsSphere(Jl)===!1)return;o0.copy(s).invert(),Hd.copy(e.ray).applyMatrix4(o0);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=u,v=p;g<v;g++){let x=c.getX(g);Kl.fromBufferAttribute(d,x),l0(Kl,x,l,s,e,t,this)}}else{let u=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let g=u,v=p;g<v;g++)Kl.fromBufferAttribute(d,g),l0(Kl,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function l0(i,e,t,n,s,r,a){let o=Hd.distanceSqToPoint(i);if(o<t){let l=new I;Hd.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Us=class extends Rn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,p=(a-h)/u;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new re:new I);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new I,s=[],r=[],a=[],o=new I,l=new tt;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new I)}r[0]=new I,a[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Zt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Zt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Lo=class extends Xn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new re){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*d+this.aX,c=u*d+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Vd=class extends Lo{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Sf(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,p*=h,s(a,o,u,p)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var jl=new I,Uu=new Sf,Nu=new Sf,zu=new Sf,Ma=class extends Xn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new I){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(jl.subVectors(s[0],s[1]).add(s[0]),c=jl);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(jl.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=jl),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),p),v=Math.pow(d.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(h),p);v<1e-4&&(v=1),g<1e-4&&(g=v),x<1e-4&&(x=v),Uu.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,v,x),Nu.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,v,x),zu.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,v,x)}else this.curveType==="catmullrom"&&(Uu.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Nu.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),zu.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Uu.calc(l),Nu.calc(l),zu.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new I().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function c0(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function yb(i,e){let t=1-i;return t*t*e}function _b(i,e){return 2*(1-i)*i*e}function Mb(i,e){return i*i*e}function So(i,e,t,n){return yb(i,e)+_b(i,t)+Mb(i,n)}function bb(i,e){let t=1-i;return t*t*t*e}function Sb(i,e){let t=1-i;return 3*t*t*i*e}function wb(i,e){return 3*(1-i)*i*i*e}function Eb(i,e){return i*i*i*e}function wo(i,e,t,n,s){return bb(i,e)+Sb(i,t)+wb(i,n)+Eb(i,s)}var wc=class extends Xn{constructor(e=new re,t=new re,n=new re,s=new re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new re){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(wo(e,s.x,r.x,a.x,o.x),wo(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Gd=class extends Xn{constructor(e=new I,t=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new I){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(wo(e,s.x,r.x,a.x,o.x),wo(e,s.y,r.y,a.y,o.y),wo(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ec=class extends Xn{constructor(e=new re,t=new re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new re){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wd=class extends Xn{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Tc=class extends Xn{constructor(e=new re,t=new re,n=new re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new re){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(So(e,s.x,r.x,a.x),So(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xd=class extends Xn{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(So(e,s.x,r.x,a.x),So(e,s.y,r.y,a.y),So(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ac=class extends Xn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new re){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(c0(o,l.x,c.x,h.x,d.x),c0(o,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new re().fromArray(s))}return this}},h0=Object.freeze({__proto__:null,ArcCurve:Vd,CatmullRomCurve3:Ma,CubicBezierCurve:wc,CubicBezierCurve3:Gd,EllipseCurve:Lo,LineCurve:Ec,LineCurve3:Wd,QuadraticBezierCurve:Tc,QuadraticBezierCurve3:Xd,SplineCurve:Ac}),qd=class extends Xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new h0[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new h0[s.type]().fromJSON(s))}return this}},Yd=class extends qd{constructor(e){super(),this.type="Path",this.currentPoint=new re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ec(this.currentPoint.clone(),new re(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Tc(this.currentPoint.clone(),new re(e,t),new re(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new wc(this.currentPoint.clone(),new re(e,t),new re(n,s),new re(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ac(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new Lo(e,t,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},_r=class i extends It{constructor(e=[new re(0,-.5),new re(.5,0),new re(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Zt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,d=new I,u=new re,p=new I,g=new I,v=new I,x=0,m=0;for(let S=0;S<=e.length-1;S++)switch(S){case 0:x=e[S+1].x-e[S].x,m=e[S+1].y-e[S].y,p.x=m*1,p.y=-x,p.z=m*0,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:x=e[S+1].x-e[S].x,m=e[S+1].y-e[S].y,p.x=m*1,p.y=-x,p.z=m*0,g.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(g)}for(let S=0;S<=t;S++){let E=n+S*h*s,_=Math.sin(E),D=Math.cos(E);for(let T=0;T<=e.length-1;T++){d.x=e[T].x*_,d.y=e[T].y,d.z=e[T].x*D,a.push(d.x,d.y,d.z),u.x=S/t,u.y=T/(e.length-1),o.push(u.x,u.y);let C=l[3*T+0]*_,P=l[3*T+1],b=l[3*T+0]*D;c.push(C,P,b)}}for(let S=0;S<t;S++)for(let E=0;E<e.length-1;E++){let _=E+S*e.length,D=_,T=_+e.length,C=_+e.length+1,P=_+1;r.push(D,T,P),r.push(C,P,T)}this.setIndex(r),this.setAttribute("position",new Ye(a,3)),this.setAttribute("uv",new Ye(o,2)),this.setAttribute("normal",new Ye(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},zn=class i extends _r{constructor(e=1,t=1,n=4,s=8){let r=new Yd;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:s}}static fromJSON(e){return new i(e.radius,e.length,e.capSegments,e.radialSegments)}},Mr=class i extends It{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new I,h=new re;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let p=n+d/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Ye(a,3)),this.setAttribute("normal",new Ye(o,3)),this.setAttribute("uv",new Ye(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},wi=class i extends It{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],p=[],g=0,v=[],x=n/2,m=0;S(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new Ye(d,3)),this.setAttribute("normal",new Ye(u,3)),this.setAttribute("uv",new Ye(p,2));function S(){let _=new I,D=new I,T=0,C=(t-e)/n;for(let P=0;P<=r;P++){let b=[],y=P/r,L=y*(t-e)+e;for(let G=0;G<=s;G++){let B=G/s,$=B*l+o,te=Math.sin($),Y=Math.cos($);D.x=L*te,D.y=-y*n+x,D.z=L*Y,d.push(D.x,D.y,D.z),_.set(te,C,Y).normalize(),u.push(_.x,_.y,_.z),p.push(B,1-y),b.push(g++)}v.push(b)}for(let P=0;P<s;P++)for(let b=0;b<r;b++){let y=v[b][P],L=v[b+1][P],G=v[b+1][P+1],B=v[b][P+1];(e>0||b!==0)&&(h.push(y,L,B),T+=3),(t>0||b!==r-1)&&(h.push(L,G,B),T+=3)}c.addGroup(m,T,0),m+=T}function E(_){let D=g,T=new re,C=new I,P=0,b=_===!0?e:t,y=_===!0?1:-1;for(let G=1;G<=s;G++)d.push(0,x*y,0),u.push(0,y,0),p.push(.5,.5),g++;let L=g;for(let G=0;G<=s;G++){let $=G/s*l+o,te=Math.cos($),Y=Math.sin($);C.x=b*Y,C.y=x*y,C.z=b*te,d.push(C.x,C.y,C.z),u.push(0,y,0),T.x=te*.5+.5,T.y=Y*.5*y+.5,p.push(T.x,T.y),g++}for(let G=0;G<s;G++){let B=D+G,$=L+G;_===!0?h.push($,$+1,B):h.push($+1,$,B),P+=3}c.addGroup(m,P,_===!0?1:2),m+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ei=class i extends wi{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Rc=class i extends It{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Ye(r,3)),this.setAttribute("normal",new Ye(r.slice(),3)),this.setAttribute("uv",new Ye(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(S){let E=new I,_=new I,D=new I;for(let T=0;T<t.length;T+=3)p(t[T+0],E),p(t[T+1],_),p(t[T+2],D),l(E,_,D,S)}function l(S,E,_,D){let T=D+1,C=[];for(let P=0;P<=T;P++){C[P]=[];let b=S.clone().lerp(_,P/T),y=E.clone().lerp(_,P/T),L=T-P;for(let G=0;G<=L;G++)G===0&&P===T?C[P][G]=b:C[P][G]=b.clone().lerp(y,G/L)}for(let P=0;P<T;P++)for(let b=0;b<2*(T-P)-1;b++){let y=Math.floor(b/2);b%2===0?(u(C[P][y+1]),u(C[P+1][y]),u(C[P][y])):(u(C[P][y+1]),u(C[P+1][y+1]),u(C[P+1][y]))}}function c(S){let E=new I;for(let _=0;_<r.length;_+=3)E.x=r[_+0],E.y=r[_+1],E.z=r[_+2],E.normalize().multiplyScalar(S),r[_+0]=E.x,r[_+1]=E.y,r[_+2]=E.z}function h(){let S=new I;for(let E=0;E<r.length;E+=3){S.x=r[E+0],S.y=r[E+1],S.z=r[E+2];let _=x(S)/2/Math.PI+.5,D=m(S)/Math.PI+.5;a.push(_,1-D)}g(),d()}function d(){for(let S=0;S<a.length;S+=6){let E=a[S+0],_=a[S+2],D=a[S+4],T=Math.max(E,_,D),C=Math.min(E,_,D);T>.9&&C<.1&&(E<.2&&(a[S+0]+=1),_<.2&&(a[S+2]+=1),D<.2&&(a[S+4]+=1))}}function u(S){r.push(S.x,S.y,S.z)}function p(S,E){let _=S*3;E.x=e[_+0],E.y=e[_+1],E.z=e[_+2]}function g(){let S=new I,E=new I,_=new I,D=new I,T=new re,C=new re,P=new re;for(let b=0,y=0;b<r.length;b+=9,y+=6){S.set(r[b+0],r[b+1],r[b+2]),E.set(r[b+3],r[b+4],r[b+5]),_.set(r[b+6],r[b+7],r[b+8]),T.set(a[y+0],a[y+1]),C.set(a[y+2],a[y+3]),P.set(a[y+4],a[y+5]),D.copy(S).add(E).add(_).divideScalar(3);let L=x(D);v(T,y+0,S,L),v(C,y+2,E,L),v(P,y+4,_,L)}}function v(S,E,_,D){D<0&&S.x===1&&(a[E]=S.x-1),_.x===0&&_.z===0&&(a[E]=D/2/Math.PI+.5)}function x(S){return Math.atan2(S.z,-S.x)}function m(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var os=class i extends Rc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},yn=class i extends Rc{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Ti=class i extends It{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],d=e,u=(t-e)/s,p=new I,g=new re;for(let v=0;v<=s;v++){for(let x=0;x<=n;x++){let m=r+x/n*a;p.x=d*Math.cos(m),p.y=d*Math.sin(m),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,h.push(g.x,g.y)}d+=u}for(let v=0;v<s;v++){let x=v*(n+1);for(let m=0;m<n;m++){let S=m+x,E=S,_=S+n+1,D=S+n+2,T=S+1;o.push(E,_,T),o.push(_,D,T)}}this.setIndex(o),this.setAttribute("position",new Ye(l,3)),this.setAttribute("normal",new Ye(c,3)),this.setAttribute("uv",new Ye(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Ns=class i extends It{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new I,u=new I,p=[],g=[],v=[],x=[];for(let m=0;m<=n;m++){let S=[],E=m/n,_=0;m===0&&a===0?_=.5/t:m===n&&l===Math.PI&&(_=-.5/t);for(let D=0;D<=t;D++){let T=D/t;d.x=-e*Math.cos(s+T*r)*Math.sin(a+E*o),d.y=e*Math.cos(a+E*o),d.z=e*Math.sin(s+T*r)*Math.sin(a+E*o),g.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),x.push(T+_,1-E),S.push(c++)}h.push(S)}for(let m=0;m<n;m++)for(let S=0;S<t;S++){let E=h[m][S+1],_=h[m][S],D=h[m+1][S],T=h[m+1][S+1];(m!==0||a>0)&&p.push(E,_,T),(m!==n-1||l<Math.PI)&&p.push(_,D,T)}this.setIndex(p),this.setAttribute("position",new Ye(g,3)),this.setAttribute("normal",new Ye(v,3)),this.setAttribute("uv",new Ye(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var di=class i extends It{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new I,d=new I,u=new I;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){let v=g/s*r,x=p/n*Math.PI*2;d.x=(e+t*Math.cos(x))*Math.cos(v),d.y=(e+t*Math.cos(x))*Math.sin(v),d.z=t*Math.sin(x),o.push(d.x,d.y,d.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(g/s),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){let v=(s+1)*p+g-1,x=(s+1)*(p-1)+g-1,m=(s+1)*(p-1)+g,S=(s+1)*p+g;a.push(v,x,S),a.push(x,m,S)}this.setIndex(a),this.setAttribute("position",new Ye(o,3)),this.setAttribute("normal",new Ye(l,3)),this.setAttribute("uv",new Ye(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Cc=class extends yt{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}},lt=class extends rs{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=T0,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Ql(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Tb(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ba=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},$d=class extends ba{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:om,endingEnd:om}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case lm:r=e,o=2*t-n;break;case cm:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case lm:a=e,l=2*n-t;break;case cm:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),v=g*g,x=v*g,m=-u*x+2*u*v-u*g,S=(1+u)*x+(-1.5-2*u)*v+(-.5+u)*g+1,E=(-1-p)*x+(1.5+p)*v+.5*g,_=p*x-p*v;for(let D=0;D!==o;++D)r[D]=m*a[h+D]+S*a[c+D]+E*a[l+D]+_*a[d+D];return r}},Zd=class extends ba{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},Jd=class extends ba{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},fi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ql(t,this.TimeBufferType),this.values=Ql(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ql(e.times,Array),values:Ql(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Jd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Zd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new $d(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case rc:t=this.InterpolantFactoryMethodDiscrete;break;case bd:t=this.InterpolantFactoryMethodLinear;break;case au:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return rc;case this.InterpolantFactoryMethodLinear:return bd;case this.InterpolantFactoryMethodSmooth:return au}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Tb(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===au,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*n,u=d-n,p=d+n;for(let g=0;g!==n;++g){let v=t[d+g];if(v!==t[u+g]||v!==t[p+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,u=a*n;for(let p=0;p!==n;++p)t[u+p]=t[d+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};fi.prototype.TimeBufferType=Float32Array;fi.prototype.ValueBufferType=Float32Array;fi.prototype.DefaultInterpolation=bd;var br=class extends fi{constructor(e,t,n){super(e,t,n)}};br.prototype.ValueTypeName="bool";br.prototype.ValueBufferType=Array;br.prototype.DefaultInterpolation=rc;br.prototype.InterpolantFactoryMethodLinear=void 0;br.prototype.InterpolantFactoryMethodSmooth=void 0;var Kd=class extends fi{};Kd.prototype.ValueTypeName="color";var jd=class extends fi{};jd.prototype.ValueTypeName="number";var Qd=class extends ba{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)hn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Pc=class extends fi{InterpolantFactoryMethodLinear(e){return new Qd(this.times,this.values,this.getValueSize(),e)}};Pc.prototype.ValueTypeName="quaternion";Pc.prototype.InterpolantFactoryMethodSmooth=void 0;var Sr=class extends fi{constructor(e,t,n){super(e,t,n)}};Sr.prototype.ValueTypeName="string";Sr.prototype.ValueBufferType=Array;Sr.prototype.DefaultInterpolation=rc;Sr.prototype.InterpolantFactoryMethodLinear=void 0;Sr.prototype.InterpolantFactoryMethodSmooth=void 0;var ef=class extends fi{};ef.prototype.ValueTypeName="vector";var tf=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],g=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},Ab=new tf,nf=class{constructor(e){this.manager=e!==void 0?e:Ab,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};nf.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ic=class extends tn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ce(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Sa=class extends Ic{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ce(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ku=new tt,u0=new I,d0=new I,sf=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new re(512,512),this.map=null,this.mapPass=null,this.matrix=new tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ro,this._frameExtents=new re(1,1),this._viewportCount=1,this._viewports=[new Nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;u0.setFromMatrixPosition(e.matrixWorld),t.position.copy(u0),d0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(d0),t.updateMatrixWorld(),ku.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ku),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ku)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var rf=class extends sf{constructor(){super(new ya(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},zs=class extends Ic{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.shadow=new rf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Lc=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=f0(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=f0();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function f0(){return performance.now()}var wf="\\[\\]\\.:\\/",Rb=new RegExp("["+wf+"]","g"),Ef="[^"+wf+"]",Cb="[^"+wf.replace("\\.","")+"]",Pb=/((?:WC+[\/:])*)/.source.replace("WC",Ef),Ib=/(WCOD+)?/.source.replace("WCOD",Cb),Lb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ef),Db=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ef),Ub=new RegExp("^"+Pb+Ib+Lb+Db+"$"),Nb=["material","materials","bones","map"],af=class{constructor(e,t,n){let s=n||Ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ct=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Rb,"")}static parseTrackName(e){let t=Ub.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Nb.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ct.Composite=af;Ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ct.prototype.GetterByBindingType=[Ct.prototype._getValue_direct,Ct.prototype._getValue_array,Ct.prototype._getValue_arrayElement,Ct.prototype._getValue_toArray];Ct.prototype.SetterByBindingTypeAndVersioning=[[Ct.prototype._setValue_direct,Ct.prototype._setValue_direct_setNeedsUpdate,Ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_array,Ct.prototype._setValue_array_setNeedsUpdate,Ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_arrayElement,Ct.prototype._setValue_arrayElement_setNeedsUpdate,Ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_fromArray,Ct.prototype._setValue_fromArray_setNeedsUpdate,Ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var dw=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:of}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=of);function Tf(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new It,c=0;for(let h=0;h<i.length;++h){let d=i[h],u=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p])}if(e){let p;if(t)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,d=[];for(let u=0;u<i.length;++u){let p=i[u].index;for(let g=0;g<p.count;++g)d.push(p.getX(g)+h);h+=i[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=B0(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let p=[];for(let v=0;v<a[h].length;++v)p.push(a[h][v][u]);let g=B0(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function B0(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new Pt(a,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let d=l/t;for(let u=0,p=h.count;u<p;u++)for(let g=0;g<t;g++){let v=h.getComponent(u,g);o.setComponent(u+d,g,v)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}function No(i,e,t){let n=i*374761393+e*668265263+t*1442695041|0;return n=(n^n>>>13)*1274126177,((n^n>>>16)>>>0)/4294967296}function zb(i,e,t,n){let s=Math.floor(i),r=Math.floor(e),a=i-s,o=e-r,l=a*a*(3-2*a),c=o*o*(3-2*o),h=v=>(v%n+n)%n,d=No(h(s),h(r),t),u=No(h(s+1),h(r),t),p=No(h(s),h(r+1),t),g=No(h(s+1),h(r+1),t);return d+(u-d)*l+(p-d)*c+(d-u-p+g)*l*c}function qn(i,e,t,n,s){let r=0,a=.5,o=t,l=0;for(let c=0;c<n;c++)r+=zb(i*o,e*o,s+c,o)*a,l+=a,a*=.5,o*=2;return r/l}function Ai(i,e,t={}){let n=document.createElement("canvas");n.width=n.height=i;let s=n.getContext("2d");e(s,i);let r=new Us(n);return r.wrapS=r.wrapT=Eo,r.anisotropy=8,t.srgb&&(r.colorSpace=$t),r.generateMipmaps=!0,r.minFilter=Qi,r}function ls(i,e){return t=>{let n=t.createImageData(i,i),s=n.data;for(let r=0;r<i;r++)for(let a=0;a<i;a++){let o=e(a/i,r/i,a,r),l=(r*i+a)*4;if(typeof o=="number"){let c=Math.max(0,Math.min(255,o*255));s[l]=s[l+1]=s[l+2]=c}else s[l]=o[0],s[l+1]=o[1],s[l+2]=o[2];s[l+3]=255}t.putImageData(n,0,0)}}var St={};function O0(i){let e=i==="low"?256:512;return St.grass=Ai(e,(t,n)=>{ls(n,(s,r)=>.62+qn(s,r,4,5,1)*.3)(t);for(let s=0;s<n*9;s++){let r=Math.random()*n,a=Math.random()*n,o=3+Math.random()*7,l=-Math.PI/2+(Math.random()-.5)*.9,c=120+Math.random()*120;t.strokeStyle=`rgba(${c},${c},${c},${.25+Math.random()*.35})`,t.lineWidth=.8+Math.random(),t.beginPath(),t.moveTo(r,a),t.lineTo(r+Math.cos(l)*o,a+Math.sin(l)*o),t.stroke()}for(let s=0;s<n*1.2;s++)t.fillStyle=`rgba(40,40,40,${Math.random()*.25})`,t.fillRect(Math.random()*n,Math.random()*n,2,2)}),St.ground=Ai(e,(t,n)=>{ls(n,(s,r)=>.66+qn(s,r,6,6,7)*.26+(No(s*n|0,r*n|0,3)>.985?-.25:0))(t)}),St.dirt=Ai(e,(t,n)=>{ls(n,(s,r)=>.6+qn(s,r,5,6,11)*.3)(t);for(let s=0;s<n*.9;s++){let r=Math.random()*n,a=Math.random()*n,o=1+Math.random()*3.5,l=150+Math.random()*100;t.fillStyle=`rgb(${l},${l},${l})`,t.beginPath(),t.ellipse(r,a,o,o*.75,Math.random()*3,0,7),t.fill(),t.fillStyle="rgba(0,0,0,.25)",t.beginPath(),t.ellipse(r+.8,a+.9,o,o*.6,0,0,7),t.fill()}}),St.stone=Ai(e,(t,n)=>{ls(n,(a,o)=>.7+qn(a,o,8,5,21)*.22)(t);let s=8,r=n/s;for(let a=0;a<s;a++){let o=a%2*.5,l=4;for(let c=-1;c<=l;c++){let h=n/l,d=(c+o)*h,u=a*r,p=.82+Math.random()*.25;t.fillStyle=`rgba(${p>1?255:0},${p>1?255:0},${p>1?255:0},${Math.abs(p-1)*.6})`,t.fillRect(d+2,u+2,h-4,r-4),t.strokeStyle="rgba(40,36,30,.75)",t.lineWidth=3,t.strokeRect(d+1.5,u+1.5,h-3,r-3),t.strokeStyle="rgba(255,255,255,.18)",t.lineWidth=1.5,t.beginPath(),t.moveTo(d+4,u+r-4),t.lineTo(d+4,u+4),t.lineTo(d+h-4,u+4),t.stroke()}}}),St.wood=Ai(e,(t,n)=>{ls(n,(r,a)=>.62+qn(r*.15,a*3,8,5,31)*.3+Math.sin(a*160+qn(r,a,4,3,2)*12)*.04)(t);let s=6;for(let r=0;r<=s;r++)t.fillStyle="rgba(30,20,10,.6)",t.fillRect(r*n/s-1.5,0,3,n);for(let r=0;r<14;r++)t.fillStyle="rgba(30,20,10,.55)",t.beginPath(),t.arc(Math.random()*n,Math.random()*n,1.8,0,7),t.fill()}),St.roof=Ai(e,(t,n)=>{ls(n,(a,o)=>.68+qn(a,o,8,4,41)*.22)(t);let s=10,r=n/s;for(let a=0;a<s;a++){let l=n/8,c=a%2*l/2;for(let h=-1;h<=8;h++){let d=h*l+c,u=a*r,p=t.createLinearGradient(0,u,0,u+r);p.addColorStop(0,"rgba(255,255,255,.12)"),p.addColorStop(1,"rgba(0,0,0,.35)"),t.fillStyle=p,t.beginPath(),t.roundRect(d+1,u,l-2,r,[0,0,l/2,l/2]),t.fill()}}}),St.bark=Ai(e,(t,n)=>{ls(n,(s,r)=>.55+qn(s*6,r*.6,4,5,51)*.45-(qn(s*10,r*.5,4,2,57)>.62?.25:0))(t)}),St.leaf=Ai(e,(t,n)=>{ls(n,(s,r)=>.55+qn(s,r,6,4,61)*.3)(t);for(let s=0;s<n*3;s++){let r=Math.random()*n,a=Math.random()*n,o=2+Math.random()*4.5,l=110+Math.random()*145;t.fillStyle=`rgba(${l},${l},${l},.85)`,t.beginPath(),t.ellipse(r,a,o,o*.55,Math.random()*3.14,0,7),t.fill()}}),St.rock=Ai(e,(t,n)=>{ls(n,(s,r)=>{let a=qn(s,r,5,6,71),o=qn(s,r,12,3,77);return .5+a*.45-(Math.abs(o-.5)<.02?.3:0)})(t)}),St.blade=Ai(256,(t,n)=>{t.clearRect(0,0,n,n);for(let s=0;s<26;s++){let r=14+Math.random()*(n-28),a=3+Math.random()*5,o=n*(.45+Math.random()*.55),l=(Math.random()-.5)*40,c=t.createLinearGradient(0,n,0,n-o);c.addColorStop(0,"#5a5a5a"),c.addColorStop(1,"#ffffff"),t.fillStyle=c,t.beginPath(),t.moveTo(r-a,n),t.quadraticCurveTo(r+l*.3,n-o*.6,r+l,n-o),t.quadraticCurveTo(r+l*.3+a*.3,n-o*.6,r+a,n),t.fill()}}),St.blade.wrapS=St.blade.wrapT=ji,St}function Fs(i,{scale:e=.3,rough:t=.85,metal:n=0,strength:s=1.35,flat:r=!0,wind:a=0,emissive:o}={}){let l=new lt({vertexColors:!0,roughness:t,metalness:n,flatShading:r});o&&(l.emissive=new ce(o));let c={tTex:{value:i},tScale:{value:e},tStr:{value:s},uTime:{value:0},uWind:{value:a}};return l.userData.uni=c,l.onBeforeCompile=h=>{Object.assign(h.uniforms,c),h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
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
        diffuseColor.rgb *= tc * tStr;`)},l.customProgramCacheKey=()=>"tri"+(a>0?"w":""),l}function H0(i,e){for(let t of i)t.userData.uni&&(t.userData.uni.uTime.value=e)}var zc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var kn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},kb=new ya(-1,1,1,-1,0,1),Af=class extends It{constructor(){super(),this.setAttribute("position",new Ye([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ye([0,2,0,0,2,0],2))}},Fb=new Af,Bs=class{constructor(e){this._mesh=new ge(Fb,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,kb)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var kc=class extends kn{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof yt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ks.clone(e.uniforms),this.material=new yt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Bs(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var zo=class extends kn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Fc=class extends kn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Ta=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new re);this._width=n.width,this._height=n.height,t=new gn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:pi}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new kc(zc),this.copyPass.material.blending=Si,this.clock=new Lc}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}zo!==void 0&&(a instanceof zo?n=!0:a instanceof Fc&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new re);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Aa=class extends kn{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ce}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var V0={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ce(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Os=class i extends kn{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new re(e.x,e.y):new re(256,256),this.clearColor=new ce(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new gn(r,a,{type:pi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){let u=new gn(r,a,{type:pi});u.texture.name="UnrealBloomPass.h"+d,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let p=new gn(r,a,{type:pi});p.texture.name="UnrealBloomPass.v"+d,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),a=Math.round(a/2)}let o=V0;this.highPassUniforms=ks.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new yt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new re(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=zc;this.copyUniforms=ks.clone(h.uniforms),this.blendMaterial=new yt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:en,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ce,this.oldClearAlpha=1,this.basic=new nt,this.fsQuad=new Bs(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new re(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new yt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new re(.5,.5)},direction:{value:new re(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new yt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Os.BlurDirectionX=new re(1,0);Os.BlurDirectionY=new re(0,1);var G0={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Ra=class extends kn{constructor(){super();let e=G0;this.uniforms=ks.clone(e.uniforms),this.material=new Cc({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Bs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ke.getTransfer(this._outputColorSpace)===ut&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===cf?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===hf?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===uf?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Do?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===df?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ff&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var W0={low:{pr:1,shadow:0,grass:0,bloom:!1,rain:350,tex:"low"},medium:{pr:1.5,shadow:1024,grass:2600,bloom:!1,rain:800,tex:"medium"},high:{pr:2,shadow:2048,grass:6500,bloom:!0,rain:1400,tex:"high"}},Vc=[0,1,1,.75,0,0,.85,0,0],Fn,zt,Bo,If,Hs,Lf,Ca,Ci,La,Rf,wr,Y0=[],Er,$0=[],Pa,Ia,Df,xt={tod:.3,weather:"clear",wT:60,flash:0,onThunder:null,night:0};function Bc(i,e){let t=Math.sin(i*127.1+e*311.7)*43758.5453;return t-Math.floor(t)}function Cf(i,e){let t=Math.floor(i),n=Math.floor(e),s=i-t,r=e-n,a=s*s*(3-2*s),o=r*r*(3-2*r),l=Bc(t,n),c=Bc(t+1,n),h=Bc(t,n+1),d=Bc(t+1,n+1);return l+(c-l)*a+(h-l)*o+(l-c-h+d)*a*o}function Bb(i){for(let e=1;e<=Ht;e++)if(i<ot[e])return e;return Ht}function Z0(i,e,t,n,s){if(zt=i,Bo=e,If=t,Fn=W0[n]||W0.medium,Pa=s.sun,Df=s.hemi,Bo.setPixelRatio(Math.min(window.devicePixelRatio||1,Fn.pr)),Bo.shadowMap.enabled=Fn.shadow>0,Fn.shadow&&Pa.shadow.mapSize.set(Fn.shadow,Fn.shadow),Ia=new zs(9416959,0),zt.add(Ia),zt.add(Ia.target),Ob(),Hb(),Vb(),Fn.grass&&Gb(),Wb(),Fn.bloom){Hs=new Ta(Bo),Hs.addPass(new Aa(zt,If));let r=new Os(new re(innerWidth,innerHeight),.42,.55,.82);Hs.addPass(r),Hs.addPass(new Ra)}return Fn}function J0(i,e){Hs&&Hs.setSize(i,e)}function K0(){Hs?Hs.render():Bo.render(zt,If)}function Ob(){Ca=new yt({side:Jt,depthWrite:!1,fog:!1,uniforms:{top:{value:new ce},hor:{value:new ce},sunDir:{value:new I},night:{value:0},sunCol:{value:new ce(16773312)}},vertexShader:"varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`uniform vec3 top; uniform vec3 hor; uniform vec3 sunDir; uniform float night; uniform vec3 sunCol; varying vec3 vD;
      float h(vec3 p){return fract(sin(dot(p,vec3(12.9898,78.233,45.164)))*43758.5453);}
      void main(){ float y=max(vD.y,0.0); vec3 c=mix(hor,top,pow(y,0.55)); float s=max(dot(vD,normalize(sunDir)),0.0);
        c+=sunCol*pow(s,600.0)*3.0 + sunCol*pow(s,12.0)*0.25*(1.0-night);
        vec3 q=floor(vD*220.0); float st=step(0.9975,h(q))*night*smoothstep(0.05,0.3,vD.y); c+=vec3(st);
        float m=max(dot(vD,normalize(-sunDir)),0.0); c+=vec3(0.85,0.9,1.0)*smoothstep(0.9985,0.999,m)*night*1.4;
        gl_FragColor=vec4(c,1.0); }`}),Lf=new ge(new Ns(520,32,16),Ca),zt.add(Lf)}var Pf;function Hb(){let t=new Cn(470,470,260,260);t.rotateX(-Math.PI/2);let n=t.attributes.position,s=new Float32Array(n.count*3),r=new Float32Array(n.count*2),a=new ce,o=new ce,l=new ce,c=new ce(11569754),h=new ce(11774876),d=new ce(14206094),u=new ce(6969914);for(let g=0;g<n.count;g++){let v=n.getX(g),x=n.getZ(g),m=Math.hypot(v,x),S=Bb(m),E=wn[S],_=Cf(v*.07,x*.07)*.6+Cf(v*.3,x*.3)*.4;a.set(E.c1).lerp(o.set(E.c2),_);let D=Vc[S],T=0;if(S<Ht){let b=ot[S]-m;if(b<6){let y=(1-b/6)*.5;a.lerp(l.set(wn[S+1].c1),y),D+=(Vc[S+1]-D)*y}}if(S>1){let b=m-ot[S-1];if(b<6){let y=(1-b/6)*.5;a.lerp(l.set(wn[S-1].c1),y),D+=(Vc[S-1]-D)*y}}let C=0;if(m<15.5)a.copy(h),D=0,T=0;else if(Ms(v,x,3.4)){let b=Ms(v,x,2.6);a.copy(c).multiplyScalar(b?1:.85),T=b?1:.6,D*=.3}let P=Lt.ready?ll(v,x):0;P>0&&(C=-P*1.6,a.lerp(P>.5?u:d,Math.min(1,P*1.5)),D*=1-P,T=0),m>160&&(C+=(m-160)*.35*(.5+Cf(v*.05,x*.05)),a.multiplyScalar(.85)),n.setY(g,C),s[g*3]=a.r,s[g*3+1]=a.g,s[g*3+2]=a.b,r[g*2]=D,r[g*2+1]=T}t.setAttribute("color",new Pt(s,3)),t.setAttribute("aMix",new Pt(r,2)),t.computeVertexNormals();let p=new lt({vertexColors:!0,roughness:.95,metalness:0});p.onBeforeCompile=g=>{g.uniforms.tG={value:St.grass},g.uniforms.tN={value:St.ground},g.uniforms.tD={value:St.dirt},g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aMix; varying vec2 vMix; varying vec2 vXZ;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vMix = aMix; vXZ = (modelMatrix*vec4(transformed,1.0)).xz;`),g.fragmentShader=g.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D tG; uniform sampler2D tN; uniform sampler2D tD; varying vec2 vMix; varying vec2 vXZ;`).replace("#include <map_fragment>",`#include <map_fragment>
        vec3 gG = texture2D(tG, vXZ*0.22).rgb * (0.85 + 0.3*texture2D(tN, vXZ*0.013).r);
        vec3 gN = texture2D(tN, vXZ*0.16).rgb;
        vec3 gD = texture2D(tD, vXZ*0.2).rgb;
        vec3 det = mix(mix(gN, gG, vMix.x), gD, vMix.y);
        diffuseColor.rgb *= det * 1.38;`)},Pf=new ge(t,p),Pf.receiveShadow=!0,zt.add(Pf)}function Vb(){Ci=new yt({transparent:!0,depthWrite:!1,fog:!1,uniforms:{T:{value:0},sunDir:{value:new I(0,1,0)},skyC:{value:new ce(10407920)},deep:{value:new ce(2054778)},fogC:{value:new ce},fogN:{value:150},fogF:{value:330},night:{value:0}},vertexShader:"varying vec3 vW; void main(){ vec4 w = modelMatrix*vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }",fragmentShader:`uniform float T; uniform vec3 sunDir; uniform vec3 skyC; uniform vec3 deep; uniform vec3 fogC; uniform float fogN; uniform float fogF; uniform float night; varying vec3 vW;
      vec2 wv(vec2 p, float t){ return vec2(sin(p.x*0.9+t*1.3)+sin(p.y*0.7-t*1.1)*0.6+sin((p.x+p.y)*1.7+t*2.1)*0.3, cos(p.y*0.8+t*1.2)+cos(p.x*0.6+t*0.9)*0.6+cos((p.x-p.y)*1.9-t*1.8)*0.3); }
      void main(){ vec2 g = wv(vW.xz, T)*0.09; vec3 n = normalize(vec3(-g.x, 1.0, -g.y)); vec3 v = normalize(cameraPosition - vW);
        float fr = pow(1.0 - max(dot(n, v), 0.0), 3.0); vec3 c = mix(deep, skyC, 0.25 + fr*0.7);
        vec3 hv = normalize(normalize(sunDir) + v); c += vec3(1.0,0.95,0.85)*pow(max(dot(n,hv),0.0), 160.0)*(1.6 - night*1.2);
        float sp = smoothstep(0.75, 1.0, sin(vW.x*2.3+T*2.0)*sin(vW.z*2.1-T*1.7)); c += sp*0.05;
        float d = length(cameraPosition - vW); float f = smoothstep(fogN, fogF, d); c = mix(c, fogC, f);
        gl_FragColor = vec4(c, 0.86); }`});let i=new ge(new Cn(470,470,1,1).rotateX(-Math.PI/2),Ci);i.position.y=-.45,i.renderOrder=1,zt.add(i)}var Oc=96;function Gb(){let i=Fn.grass,e=new Cn(1.5,1.1,1,2);e.translate(0,.55,0);let t=[];for(let u=0;u<3;u++){let p=e.clone();p.rotateY(u*Math.PI/3),t.push(p)}let n=(()=>{let u=[],p=[],g=[],v=0;for(let x of t){let m=x.attributes.position,S=x.attributes.uv;for(let _=0;_<m.count;_++)u.push(m.getX(_),m.getY(_),m.getZ(_)),p.push(S.getX(_),S.getY(_));let E=x.index.array;for(let _ of E)g.push(_+v);v+=m.count}return{pos:u,uv:p,idx:g,count:v}})(),s=[],r=[],a=[],o=[],l=0;for(let u=0;u<i;u++){let p=(Math.random()-.5)*Oc,g=(Math.random()-.5)*Oc,v=.7+Math.random()*.8,x=Math.random()*6.28;for(let m=0;m<n.count;m++){let S=n.pos[m*3],E=n.pos[m*3+1],_=n.pos[m*3+2];s.push((S*Math.cos(x)-_*Math.sin(x))*v,E*v,(S*Math.sin(x)+_*Math.cos(x))*v),r.push(n.uv[m*2],n.uv[m*2+1]),a.push(p,g,Math.random())}for(let m of n.idx)o.push(m+l);l+=n.count}let c=new It;c.setAttribute("position",new Ye(s,3)),c.setAttribute("uv",new Ye(r,2)),c.setAttribute("aOff",new Ye(a,3)),c.setIndex(o);let h=[],d=[];for(let u=0;u<=Ht;u++)h.push(new ce(u?wn[u].c1:8175694)),d.push(Vc[u]);La=new yt({transparent:!1,side:cn,fog:!1,uniforms:{tex:{value:St.blade},center:{value:new re},T:{value:0},rings:{value:ot.slice()},tints:{value:h},grassy:{value:d},light:{value:1},fogC:{value:new ce},fogN:{value:150},fogF:{value:330},holes:{value:Array.from({length:96},()=>new re(9999,9999))},R:{value:46}},vertexShader:`uniform vec2 center; uniform float T; uniform float rings[9]; uniform vec3 tints[9]; uniform float grassy[9]; uniform vec2 holes[96]; uniform float R;
      attribute vec3 aOff; varying vec2 vUv; varying vec3 vC; varying float vH; varying float vD;
      float rOff(float r, float i){ return sin(r*0.06 + i*2.0)*5.0; }
      void main(){ vUv = uv; vec2 o = aOff.xy; vec2 w = o + floor((center - o)/${Oc.toFixed(1)} + 0.5)*${Oc.toFixed(1)};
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
      void main(){ vec4 t = texture2D(tex, vUv); if (t.a < 0.5) discard; vec3 c = vC * t.rgb * (0.7 + vH*0.65) * light * 1.15; c = mix(c, fogC, smoothstep(fogN, fogF, vD)); gl_FragColor = vec4(c, 1.0); }`}),Rf=new ge(c,La),Rf.frustumCulled=!1,zt.add(Rf)}function j0(i){if(!La)return;let e=La.uniforms.holes.value;for(let t=0;t<96;t++){let n=i[t];n?e[t].set(n[0],n[1]):e[t].set(9999,9999)}}function Wb(){wr=new ui(new vn(.04,1.4,.04),new nt({color:11192575,transparent:!0,opacity:.5,depthWrite:!1}),Fn.rain),wr.frustumCulled=!1,wr.count=0,zt.add(wr),Er=new ui(new os(.12,0),new nt({color:16777215}),Fn.rain),Er.frustumCulled=!1,Er.count=0,zt.add(Er);for(let i=0;i<Fn.rain;i++)Y0.push({x:(Math.random()-.5)*120,y:Math.random()*60,z:(Math.random()-.5)*120,s:50+Math.random()*20}),$0.push({x:(Math.random()-.5)*120,y:Math.random()*60,z:(Math.random()-.5)*120,s:4+Math.random()*3,p:Math.random()*6})}var Hc=new tt,X0=new hn,Gc=new I,q0=new I(1,1,1);function Xb(i,e,t,n){if(xt.wT-=i,xt.wT<=0){let o=Math.random(),l=n===5,c=n===4||n===8;xt.weather=l?o<.6?"snow":"clear":c?o<.15?"fog":"clear":o<.45?"clear":o<.7?"rain":o<.85?"storm":"fog",xt.wT=70+Math.random()*110}let s=xt.weather==="rain"||xt.weather==="storm",r=xt.weather==="snow",a=0;if(s)for(let o of Y0){o.y-=o.s*i,o.x-=i*4,o.y<0&&(o.y+=60,o.x=(Math.random()-.5)*120,o.z=(Math.random()-.5)*120);let l=e+(o.x%120+180)%120-60,c=t+o.z;Hc.compose(Gc.set(l,o.y,c),X0,q0),wr.setMatrixAt(a++,Hc)}if(wr.count=a,wr.instanceMatrix.needsUpdate=!0,a=0,r)for(let o of $0)o.y-=o.s*i,o.p+=i,o.y<0&&(o.y+=60),Hc.compose(Gc.set(e+o.x+Math.sin(o.p)*1.5,o.y,t+o.z+Math.cos(o.p*.7)),X0,q0),Er.setMatrixAt(a++,Hc);Er.count=a,Er.instanceMatrix.needsUpdate=!0,xt.weather==="storm"&&Math.random()<i*.12&&(xt.flash=1,xt.onThunder&&setTimeout(xt.onThunder,300+Math.random()*900)),xt.flash=Math.max(0,xt.flash-i*3)}var ko=new ce,Ri=new ce,Fo=new ce,qb=new ce(4163290),Yb=new ce(12574975),$b=new ce(4868758),Zb=new ce(16751194),Jb=new ce(198159),Kb=new ce(1515581);function Q0(i,e,t,n,s,r,a,o){let l=(s-.25)*Math.PI*2,c=Math.cos(l),h=Math.sin(l),u=Gc.set(h*.8,c,.45).normalize().clone(),p=C0.smoothstep(c,-.12,.25),g=Math.max(0,1-Math.abs(c)*3.5)*(c>-.2?1:0),v=1-p;o&&(v=Math.max(v,.7)),xt.night=v,ko.copy(Jb).lerp(qb,p).lerp($b,g*.6),Ri.copy(Kb).lerp(Yb,p).lerp(Zb,g*.75);let x=xt.weather==="rain"||xt.weather==="storm"?.45:xt.weather==="fog"?.3:0;x&&(ko.lerp(Fo.set(5923440),x*p),Ri.lerp(Fo.set(9081502),x*p)),xt.flash>0&&(Ri.lerp(Fo.set(14544639),xt.flash*.6),ko.lerp(Fo.set(12307711),xt.flash*.5)),Ca.uniforms.top.value.copy(ko),Ca.uniforms.hor.value.copy(Ri),Ca.uniforms.sunDir.value.copy(u),Ca.uniforms.night.value=v,Lf.position.set(t,0,n),zt.fog.color.copy(Ri),zt.background=Ri;let m=xt.weather==="fog"?70:x?120:150,S=xt.weather==="fog"?190:330;if(zt.fog.near+=(m-zt.fog.near)*i,zt.fog.far+=(S-zt.fog.far)*i,Pa.intensity=2.7*p*(1-x*.55)+xt.flash*2,Pa.color.setRGB(1,.82+p*.15-g*.2,.65+p*.3-g*.3),Pa.position.set(t+u.x*80,Math.max(12,u.y*80),n+u.z*80),Pa.target.position.set(t,0,n-8),Ia.intensity=v*.65,Ia.position.set(t-u.x*80,70,n+30),Ia.target.position.set(t,0,n),Df.intensity=.45+p*.75+xt.flash,Df.color.copy(Ri).lerp(Fo.set(16777215),.5),Ci.uniforms.T.value=e,Ci.uniforms.sunDir.value.copy(c>0?u:Gc.set(-u.x,.6,.3)),Ci.uniforms.skyC.value.copy(Ri).lerp(ko,.3),Ci.uniforms.night.value=v,Ci.uniforms.fogC.value.copy(Ri),Ci.uniforms.fogN.value=zt.fog.near,Ci.uniforms.fogF.value=zt.fog.far,Ci.uniforms.deep.value.set(2054778).multiplyScalar(.35+p*.65),La){let E=La.uniforms;E.center.value.set(t,n-10),E.T.value=e,E.light.value=.35+p*.8,E.fogC.value.copy(Ri),E.fogN.value=zt.fog.near,E.fogF.value=zt.fog.far,E.R.value=a}return Xb(i,t,n-10,r),{night:v,day:p}}var Yn,Ho,Oo,Ua,Nf=[],hs,Na,ng=[],cs=null,eg="",us,Da,Uf=[],tg=I;function ig(i){Yn=i;let{MkM:e,Mk:t,box:n,cyl:s,cone:r,sph:a,emiMat:o,MAT_S:l,house:c}=Vo;Ho=new yt({transparent:!0,depthWrite:!1,fog:!1,uniforms:{R:{value:ot[1]},T:{value:0},night:{value:0}},vertexShader:"varying vec2 vP; void main(){ vP = (modelMatrix*vec4(position,1.0)).xz; gl_Position = projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.0); }",fragmentShader:`uniform float R; uniform float T; uniform float night; varying vec2 vP;
      float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);} float n(vec2 p){vec2 i=floor(p),f=fract(p);vec2 u=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),u.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),u.x),u.y);}
      void main(){ if (vP.y < -600.0) discard; float d=length(vP); float nn=n(vP*0.05+vec2(T*0.03,T*0.02))*0.6+n(vP*0.13-vec2(T*0.05,0.))*0.4;
        float a=smoothstep(R+1.0+nn*6.0,R+15.0+nn*8.0,d); vec3 c=mix(vec3(0.66,0.72,0.86),vec3(0.05,0.07,0.15),night); c=mix(c,c*0.7,nn); gl_FragColor=vec4(c,a*0.9); }`});let h=new ge(new Cn(700,700).rotateX(-Math.PI/2),Ho);h.position.y=9,h.renderOrder=6,Yn.add(h);let d=new t;d.add(r(.9,2.6,10),11545130,0,1.3).add(s(.95,.95,.2,10),16765498,0,.1).add(a(.42,1),1578e4,0,2.85).add(r(.38,.7,8),16777215,.25,2.55,0,0,0,Math.PI/2+1.2).add(s(.42,.42,.3,8),16765498,0,3.25);for(let C=0;C<5;C++){let P=C/5*6.28;d.add(r(.08,.25,4),16765498,Math.cos(P)*.38,3.5,Math.sin(P)*.38)}d.add(s(.05,.05,2.6,5),9071162,-.7,1.4,.3).add(a(.18,0),8036607,-.7,2.8,.3),Oo=d.mesh(l),Oo.position.set(5.5,0,18.5),Oo.rotation.y=-Math.PI/2,Yn.add(Oo),Ua=new ge(new yn(.45,0),o(16765498,1.8)),Ua.scale.set(.6,1.4,.6),Yn.add(Ua);let u=[],p=0;for(;u.length<16&&p++<800;){let C=Math.random()*6.28,P=15+Math.random()*27,b=Math.cos(C)*P,y=Math.sin(C)*P;Ms(b,y,4.5)||f.pads.some(L=>Math.hypot(L.x-b,L.z-y)<8.5||Math.hypot(L.dx-b,L.dz-y)<6.5)||u.some(L=>Math.hypot(L.x-b,L.z-y)<7)||Math.hypot(b-5.5,y-18.5)<4||u.push({x:b,z:y,ry:Math.atan2(-b,-y)})}let g=[11022890,3826368,6965802,2787930,9058954],v=[15260864,14207144,15788248];u.forEach((C,P)=>{let b=new e;c(b,3.4+P%3*.5,3,3,v[P%3],g[P%5]),P%2&&b.add("stone",s(.35,.4,1.8,6),9078140,1,4.6,-.6);let y=b.group();y.position.set(C.x,0,C.z),y.rotation.y=C.ry,y.visible=!1,Yn.add(y),Nf.push(y)});let x=new t().add(new zn(.32,.6,3,8),16777215,0,.75,0);hs=new ui(x.geo(),l,24),hs.instanceColor=new as(new Float32Array(72),3),Na=new ui(new t().add(a(.26,1),1578e4,0,1.55,0).add(r(.32,.3,8),9071162,0,1.82,0).geo(),l,24),hs.castShadow=!0,hs.count=Na.count=0,Yn.add(hs),Yn.add(Na);let m=[12601914,3832528,5939274,13672506,9067216,14737632];for(let C=0;C<24;C++){let P=Math.random()*6.28,b=14+Math.random()*26;ng.push({x:Math.cos(P)*b,z:Math.sin(P)*b,tx:0,tz:0,w:0,f:0,ph:Math.random()*6}),hs.setColorAt(C,new ce(m[C%m.length]))}us=new vt;let S=new ge(new di(2.6,.35,10,40),o(11557631,2)),E=new ge(new Mr(2.4,40),new nt({color:8006399,transparent:!0,opacity:.75,blending:en,side:cn,depthWrite:!1,toneMapped:!1})),_=new ge(new Ti(.6,2.2,40,1,0,4.4),new nt({color:16756991,transparent:!0,opacity:.6,blending:en,side:cn,depthWrite:!1,toneMapped:!1}));S.position.y=E.position.y=_.position.y=3,us.add(S,E,_),us.userData={ring:S,core:E,swirl:_},us.visible=!1,Yn.add(us),Da=new vt;let D=new e;D.add("stone",s(Rt.r+2,Rt.r+4,3,40),5920096,0,-1.4).add("stone",s(Rt.r+30,Rt.r+30,1,40),2762288,0,-3.5);for(let C=0;C<12;C++){let P=C/12*6.28,b=Math.cos(P)*(Rt.r+1),y=Math.sin(P)*(Rt.r+1);D.add("stone",n(1.6,8,1.6),6972784,b,4,y).add("stone",n(2.2,.6,2.2),4867408,b,8.2,y)}Da.add(D.group());for(let C=0;C<12;C++){let P=C/12*6.28,b=new ge(r(.6,1.6,6),o(10115839,2.5));b.position.set(Math.cos(P)*(Rt.r+1),9.3,Math.sin(P)*(Rt.r+1)),Da.add(b)}let T=new ge(new Ti(10,11,48).rotateX(-Math.PI/2),new nt({color:11565823,transparent:!0,opacity:.5,toneMapped:!1}));T.position.y=.15,Da.add(T),Da.position.set(Rt.x,0,Rt.z),Yn.add(Da)}function sg(i,e){let{box:t,cyl:n,cone:s,sph:r}=Vo,a=zn;switch(i){case"wolf":return e.add(new a(.8,2,6,10),8028040,0,2,0,0,0,Math.PI/2).add(new a(.45,.8,4,8),8028040,1.6,2.8,0,0,0,-1.1).add(s(.35,1,6),5922664,2.3,2.6,0,0,0,-Math.PI/2).add(s(.18,.5,4),5922664,1.6,3.6,.25).add(s(.18,.5,4),5922664,1.6,3.6,-.25).add(new a(.2,1.2,3,6),10133672,-1.9,2.4,0,0,0,.9).add(r(.08,0),16765498,2.05,3,.22).add(r(.08,0),16765498,2.05,3,-.22),{dy:-.3,legs:{c:6975352,len:1.6,pos:[[1,.4],[1,-.4],[-1,.4],[-1,-.4]],y:1.7},wings:null};case"bear":return e.add(new a(1.15,1.8,6,12),6964262,0,2.3,0,0,0,Math.PI/2).add(r(.85,1),6964262,1.8,2.9,0).add(r(.4,1),9069638,2.5,2.7,0).add(r(.25,0),6964262,1.6,3.7,.5).add(r(.25,0),6964262,1.6,3.7,-.5).add(r(.1,0),1118481,2.85,2.8,0).add(t(1.6,.25,2.2),11022890,0,3.45,0),{dy:.3,legs:{c:5913120,len:1.4,pos:[[1,.6],[1,-.6],[-1,.6],[-1,-.6]],y:1.5,r:.32},wings:null};case"griffin":return e.add(new a(.8,2,6,10),14200944,0,2.2,0,0,0,Math.PI/2).add(r(.6,1),16052456,1.6,3.3,0).add(s(.25,.7,4),16756778,2.2,3.2,0,0,0,-Math.PI/2).add(new a(.15,1,3,6),14200944,-1.9,2.5,0,0,0,.8).add(r(.07,0),1118481,1.95,3.45,.3).add(r(.07,0),1118481,1.95,3.45,-.3),{dy:0,legs:{c:13148256,len:1.5,pos:[[1,.4],[1,-.4],[-1,.4],[-1,-.4]],y:1.8},wings:{c:15788248,span:4.2,y:3.1},fly:!0};case"dragon":e.add(new a(1,2.6,6,12),2792010,0,2.4,0,0,0,Math.PI/2).add(new a(.45,1.4,4,8),2792010,1.9,3.3,0,0,0,-.8).add(t(1.2,.6,.8),2792010,2.8,4,0).add(s(.15,.6,4),16050376,2.6,4.6,.3,-.3).add(s(.15,.6,4),16050376,2.6,4.6,-.3,.3).add(r(.1,0),16769082,3.2,4.15,.3).add(r(.1,0),16769082,3.2,4.15,-.3).add(new a(.3,2.4,3,8),2792010,-2.6,2.2,0,0,0,1.2).add(s(.4,.8,4),12595242,-3.8,1.6,0,0,0,Math.PI/2+.4);for(let o=0;o<5;o++)e.add(s(.2,.5,4),12595242,-1+o*.6,3.5,0);return{dy:.4,legs:{c:2062906,len:1.6,pos:[[1.1,.5],[1.1,-.5],[-1.1,.5],[-1.1,-.5]],y:1.8,r:.25},wings:{c:3846234,span:6,y:3.4},fly:!0}}return null}function zf(i,e){let t=new vt,n=new ge(new vn(1.6,.08,i.span/2),new lt({color:i.c,roughness:.6,flatShading:!0}));return n.position.z=e*i.span/4,n.castShadow=!0,t.add(n),t.position.set(0,i.y,e*.6),t.userData.side=e,t}function jb(i){let{Mk:e,box:t,cone:n,sph:s,MAT_S:r}=Vo,a=Ln[i],o=new e,l=zn,c=a.col;i==="owl"?o.add(s(.55,1),c,0,0,0,0,0,0,.9,1.1,.9).add(s(.16,1),16777215,.4,.2,.18).add(s(.16,1),16777215,.4,.2,-.18).add(s(.07,0),1118481,.52,.2,.18).add(s(.07,0),1118481,.52,.2,-.18).add(n(.08,.2,4),16756778,.55,.05,0,0,0,-Math.PI/2).add(t(.5,.06,1.8),c,-.1,.1,0):i==="dragon"?o.add(new l(.35,.8,4,8),c,0,0,0,0,0,Math.PI/2).add(s(.35,1),c,.65,.3,0).add(n(.08,.3,4),16777215,.55,.65,.15).add(n(.08,.3,4),16777215,.55,.65,-.15).add(t(.4,.05,1.8),7000186,-.1,.25,0).add(new l(.1,.7,3,6),c,-.8,-.1,0,0,0,1.2).add(s(.06,0),16769082,.92,.38,.15).add(s(.06,0),16769082,.92,.38,-.15):o.add(new l(.32,.7,4,8),c,0,.55,0,0,0,Math.PI/2).add(s(.3,1),c,.6,.85,0).add(n(.1,.3,4),c,.55,1.18,.14).add(n(.1,.3,4),c,.55,1.18,-.14).add(n(i==="fox"?.12:.1,.35,4),i==="fox"?16777215:c,.92,.78,0,0,0,-Math.PI/2).add(new l(i==="fox"?.16:.08,.6,3,6),i==="fox"?16777215:c,-.65,.75,0,0,0,.9).add(s(.05,0),1118481,.85,.92,.12).add(s(.05,0),1118481,.85,.92,-.12).add(t(.12,.45,.12),c,.3,.22,.15).add(t(.12,.45,.12),c,.3,.22,-.15).add(t(.12,.45,.12),c,-.3,.22,.15).add(t(.12,.45,.12),c,-.3,.22,-.15);let h=o.mesh(r);return h.scale.setScalar(1.3),h}function rg(i,e,t,n){Ho.uniforms.R.value=t,Ho.uniforms.T.value=e,Ho.uniforms.night.value=n;let s=zr();Ua.visible=!!s&&!f.dungeon,Ua.position.set(5.5,4.6+Math.sin(e*3)*.3,18.5),Ua.rotation.y=e*2,Oo.rotation.z=Math.sin(e*1.5)*.03;let r=Math.min(Nf.length,2+Math.floor(rn()*16));Nf.forEach((g,v)=>{v<r&&!g.visible&&(g.visible=!0,g.scale.setScalar(.01)),g.visible&&g.scale.x<1&&g.scale.setScalar(Math.min(1,g.scale.x+i*2))});let a=Math.min(24,4+r),o=new tt,l=new hn,c=new xn,h=new tg(1,1,1),d=f.enemies.some(g=>g.x*g.x+g.z*g.z<46*46);for(let g=0;g<a;g++){let v=ng[g];if(v.w-=i,v.w<=0||Math.hypot(v.tx-v.x,v.tz-v.z)<.5){let D=Math.random()*6.28,T=d?12.5:14+Math.random()*26;v.tx=Math.cos(D)*T,v.tz=Math.sin(D)*T,v.w=4+Math.random()*6}let x=v.tx-v.x,m=v.tz-v.z,S=Math.hypot(x,m),E=(d?7:2.2)*i;S>.1&&(v.x+=x/S*Math.min(E,S),v.z+=m/S*Math.min(E,S),v.f=Math.atan2(m,x));let _=Math.abs(Math.sin(e*8+v.ph))*.15;l.setFromEuler(c.set(0,-v.f,0)),o.compose(new tg(v.x,_,v.z),l,h),hs.setMatrixAt(g,o),Na.setMatrixAt(g,o)}hs.count=Na.count=f.dungeon?0:a,hs.instanceMatrix.needsUpdate=Na.instanceMatrix.needsUpdate=!0;let u=f.S.pet||"";if(u!==eg&&(eg=u,cs&&Yn.remove(cs),cs=u?jb(u):null,cs&&Yn.add(cs)),cs){let g=f.petE,v=Ln[u].fly;cs.position.set(g.x,v?3.5+Math.sin(e*4)*.4:g.moving?Math.abs(Math.sin(g.anim*14))*.3:0,g.z),cs.rotation.y=-g.face,cs.rotation.z=g.atk>0?-.4:0}let p=f.portal;if(us.visible=!!p,p){us.position.set(p.x,0,p.z);let g=us.userData;g.ring.rotation.z=e,g.swirl.rotation.z=-e*3,us.rotation.y=Math.sin(e*.5)*.3,g.core.material.opacity=.55+Math.sin(e*5)*.2}for(;Uf.length<f.treasures.length;){let g=new vt,v=new ge(new yn(.35,0),Vo.emiMat(16769658,2));v.position.y=.6;let x=new ge(new Ti(.9,1.3,4).rotateX(-Math.PI/2),new nt({color:16765498,transparent:!0,opacity:.6,toneMapped:!1,depthWrite:!1}));x.position.y=.12,g.add(v,x),g.userData={gem:v,x},Yn.add(g),Uf.push(g)}Uf.forEach((g,v)=>{let x=f.treasures[v];g.visible=!!x&&!f.dungeon,x&&(g.position.set(x.x,0,x.z),g.userData.gem.rotation.y=e*3,g.userData.gem.position.y=.6+Math.sin(e*4+v)*.2+x.dig,g.userData.x.rotation.y=e,g.userData.x.scale.setScalar(1+x.dig*.6))})}var Js=I,Di=ce,Xs,_t,ps,Va,Vs,kf,Cr,Mn=new tt,Zn=new hn,qs=new Js,Li=new Js,za=new xn,Tr=new Di,cg=new Js(1,0,0),$s=new lt({vertexColors:!0,roughness:.78,metalness:.04,flatShading:!0}),ms=new lt({vertexColors:!0,roughness:.6,metalness:.02}),jc=new lt({vertexColors:!0,roughness:.32,metalness:.75,flatShading:!0}),ih=new lt({color:16762976,emissive:16752704,emissiveIntensity:.1,roughness:.3}),Qb=new lt({vertexColors:!0,emissive:6961919,emissiveIntensity:.55,roughness:.2,metalness:.1,flatShading:!0}),eS=new lt({color:16734736,emissive:16730624,emissiveIntensity:1.6,roughness:.5}),qo={},hg=[];function tS(){qo={plain:$s,smooth:ms,metal:jc,crys:Qb,glass:ih,lava:eS,stone:Fs(St.stone,{scale:.33}),wood:Fs(St.wood,{scale:.42}),roof:Fs(St.roof,{scale:.5}),bark:Fs(St.bark,{scale:.7,wind:1}),leaf:Fs(St.leaf,{scale:.45,wind:1}),rock:Fs(St.rock,{scale:.32,flat:!1,strength:1.3}),rockF:Fs(St.rock,{scale:.32,flat:!0,strength:1.3})},hg.push(qo.bark,qo.leaf)}function $f(i=0,e=0,t=0,n=0,s=0,r=0,a=1,o=a,l=a){return new tt().compose(new Js(i,e,t),new hn().setFromEuler(new xn(n,s,r)),new Js(a,o,l))}function Zf(i,e,t){let n=i.index?i.toNonIndexed():i.clone();t&&n.applyMatrix4(t);for(let o of Object.keys(n.attributes))o!=="position"&&o!=="normal"&&n.deleteAttribute(o);let s=new Di(e),r=n.attributes.position.count,a=new Float32Array(r*3);for(let o=0;o<r;o++)a[o*3]=s.r,a[o*3+1]=s.g,a[o*3+2]=s.b;return n.setAttribute("color",new Pt(a,3)),n}var Ui=class{constructor(){this.g={}}add(e,t,n,...s){return(this.g[e]=this.g[e]||[]).push(Zf(t,n,$f(...s))),this}geos(){let e={};for(let t in this.g)e[t]=Tf(this.g[t]),e[t].computeBoundingSphere();return e}group(e=!0){let t=new vt,n=this.geos();for(let s in n){let r=new ge(n[s],qo[s]);r.castShadow=e,r.receiveShadow=!0,t.add(r)}return t}},Wt=class{constructor(){this.g=[]}add(e,t,...n){return this.g.push(Zf(e,t,$f(...n))),this}geo(){let e=Tf(this.g);return e.computeBoundingSphere(),e}mesh(e=$s){let t=new ge(this.geo(),e);return t.castShadow=!0,t.receiveShadow=!0,t}},j=(i,e,t)=>new vn(i,e,t),be=(i,e,t,n=10,s=!1)=>new wi(i,e,t,n,1,s),wt=(i,e,t=10)=>new Ei(i,e,t),at=(i,e=1)=>new os(i,e),fs=(i,e=1.4)=>new lt({color:i,emissive:i,emissiveIntensity:e,roughness:.3,flatShading:!0});function un(i,e,t,n,s=1){let r=new os(i,e),a=r.attributes.position;for(let o=0;o<a.count;o++){let l=a.getX(o),c=a.getY(o),h=a.getZ(o),u=1+(Math.sin(l*2.1+n)*Math.sin(c*2.7+n*1.3)*Math.sin(h*2.3+n*.7)+.5*Math.sin(l*5.3+c*4.1+n))*t;a.setXYZ(o,l*u,c*u*s,h*u)}return r.computeVertexNormals(),r}var je=(i=>()=>(i=i*16807%2147483647,(i-1)/2147483646))(12345),Ar=i=>i[Math.floor(je()*i.length)];function ug(i,e){Xs=new vc({canvas:i,antialias:!0,powerPreference:"high-performance"}),Xs.shadowMap.type=lf,Xs.toneMapping=Do,Xs.toneMappingExposure=1.05,_t=new _a,_t.fog=new _c(10407920,150,330),ps=new Qt(40,1,1,1200),kf=new Sa(14873343,5666874,1.1),_t.add(kf),Vs=new zs(16773334,2.5),Vs.castShadow=!0;let t=Vs.shadow.camera;t.left=-64,t.right=64,t.top=64,t.bottom=-64,t.near=1,t.far=220,Vs.shadow.bias=-4e-4,Vs.shadow.normalBias=.05,_t.add(Vs),_t.add(Vs.target),O0(e),tS(),Va=Z0(_t,Xs,ps,e,{sun:Vs,hemi:kf}),sS(),rS(),Kf(),oS(),uS(),lS(),ig(_t),Cr=new ge(wt(.9,2,4),fs(16765498,1.6)),Cr.rotation.x=Math.PI,_t.add(Cr),Jf()}function Jf(){let i=window.innerWidth,e=window.innerHeight;Xs.setSize(i,e,!1),ps.aspect=i/e,ps.fov=i<e?44:34,ps.updateProjectionMatrix(),J0(i,e)}var ag=[4164138,5216818,5941306,3832360,6860864],nS=[13658650,14715434,12601882,14725178];function iS(i,e){let t=new Ui;switch(i){case"tree":case"autumn":{let n=(je()-.5)*.15,s=3+je()*1.5;t.add("bark",be(.28,.5,s,7),8018490,0,s/2,0,n,0,n),t.add("bark",be(.12,.2,2,5),8018490,.6,s-.4,.2,0,0,-.8).add("bark",be(.1,.18,1.8,5),8018490,-.5,s-.2,-.3,.4,0,.7);let r=i==="autumn"?nS:ag;for(let a=0;a<7;a++){let o=a/7*6.28+je(),l=a?1.2+je()*.6:0;t.add("leaf",un(1.25+je()*.6,1,.22,a*3+e,.85),Ar(r),Math.cos(o)*l,s+1+je()*1.4+(a?0:.9),Math.sin(o)*l)}break}case"bush":for(let n=0;n<4;n++)t.add("leaf",un(.8+je()*.4,1,.25,n+e*5,.8),Ar(ag),(je()-.5)*1.6,.6,(je()-.5)*1.6);break;case"flowers":for(let n=0;n<7;n++){let s=(je()-.5)*2.4,r=(je()-.5)*2.4,a=.4+je()*.4,o=Ar([16769626,16743096,16777215,9425151,16734810,12618495]);t.add("plain",be(.025,.03,a,4),4885034,s,a/2,r);for(let l=0;l<5;l++){let c=l/5*6.28;t.add("smooth",at(.09,0),o,s+Math.cos(c)*.1,a,r+Math.sin(c)*.1,0,0,0,1,.5,1)}t.add("smooth",at(.06,0),16765498,s,a+.02,r),t.add("leaf",un(.22,0,.2,n),4889130,s+.12,.12,r,0,0,0,1,.4,1)}break;case"pine":case"snowpine":{let n=1.6+je()*.6;t.add("bark",be(.25,.4,n+2,6),5913122,0,(n+2)/2);let s=[2250042,2778692,3175500];for(let r=0;r<4;r++){let a=2.1-r*.42,o=n+r*1.15;t.add("leaf",wt(a,2.2,8),Ar(s),0,o+1,0,0,je(),0),i==="snowpine"&&t.add("smooth",wt(a*.75,.55,8),16054524,0,o+1.75,0)}break}case"mushroom":t.add("smooth",be(.25,.32,1,8),16050898,0,.5).add("smooth",at(.85,1),14168106,0,1.1,0,0,0,0,1,.55,1);for(let n=0;n<5;n++){let s=n*1.3;t.add("smooth",at(.12,0),16777215,Math.cos(s)*.5,1.35,Math.sin(s)*.5)}t.add("smooth",be(.15,.2,.6,6),16050898,.8,.3,.4).add("smooth",at(.4,1),14168106,.8,.6,.4,0,0,0,1,.5,1);break;case"wheat":for(let n=0;n<14;n++){let s=je()*6.28,r=je()*1.2,a=1.2+je()*.5;t.add("plain",be(.03,.04,a,4),13807690,Math.cos(s)*r,a/2,Math.sin(s)*r,(je()-.5)*.2,0,(je()-.5)*.2).add("plain",be(.07,.04,.45,5),15123802,Math.cos(s)*r,a+.2,Math.sin(s)*r)}break;case"hay":t.add("wood",be(1.1,1.1,1.5,14),15255658,0,1.1,0,Math.PI/2,je()).add("plain",be(1.12,1.12,.12,14),11044154,0,1.1,.35,Math.PI/2);break;case"cactus":{let n=2.6+je();t.add("leaf",be(.42,.48,n,10),4885044,0,n/2).add("leaf",at(.42,1),4885044,0,n,0,0,0,0,1,.6,1),t.add("leaf",be(.28,.28,1.3,8),4885044,.75,n*.6+.4,0).add("leaf",be(.26,.26,.8,8),4885044,.45,n*.55,0,0,0,Math.PI/2),je()<.6&&t.add("smooth",at(.2,0),16738976,0,n+.4,0);break}case"rock":case"iceRock":{let n=i==="iceRock";t.add(n?"crys":"rock",un(1.2,2,.28,e*7.1,.7),n?12577023:Ar([9276035,10131084,8288882]),0,.55,0),t.add(n?"crys":"rock",un(.6,1,.3,e*3.3,.8),n?10475775:9078398,1,.3,.4),!n&&je()<.5&&t.add("leaf",un(.35,0,.3,e),5933626,-.5,1,.2,0,0,0,1.2,.35,1.2);break}case"bones":t.add("smooth",be(.1,.1,1.6,5),15919832,0,.15,0,0,.4,Math.PI/2).add("smooth",at(.45,1),15919832,.9,.35,.3).add("rock",un(.5,1,.3,e),12101770,-.6,.2,-.4);break;case"deadtree":t.add("bark",be(.3,.5,3.6,6),4864554,0,1.8,0,.1).add("bark",be(.12,.2,1.9,5),4864554,.7,3,0,0,0,-.9).add("bark",be(.1,.15,1.5,5),4864554,-.5,3.2,.2,0,0,.8).add("leaf",un(.5,0,.3,e),5925434,1.3,3.6,0,0,0,0,1,.5,1);break;case"crystal":for(let n=0;n<4;n++){let s=n*1.6+je(),r=1.4+je()*1.8;t.add("crys",new yn(.55,0),Ar([11897599,9101567,16747232]),Math.cos(s)*.6,r*.6,Math.sin(s)*.6,(je()-.5)*.5,je(),(je()-.5)*.5,.8,r,.8)}t.add("rock",un(.9,1,.3,e),5591674,0,.3,0,0,0,0,1,.5,1);break;case"lavaRock":t.add("rockF",un(1.4,1,.3,e*2.2,.75),3812136,0,.7,0).add("lava",un(.55,1,.2,e),16734746,1.2,.15,.7,0,0,0,1.4,.3,1.4);break;case"mountain":t.add("rockF",un(14,1,.18,e,1.5),Ar([7301730,8025452,6643544]),0,6).add("smooth",un(6,1,.15,e+3,.8),16054008,0,19.5);break;default:t.add("rock",un(1,1,.3,e),9276035,0,.5,0)}return t.geos()}function sS(){let i=Kh(),e={};for(let t of i)t.k==="tree"&&t.ring===3&&je()<.6&&(t.k="autumn"),(e[t.k]=e[t.k]||[]).push(t);for(let t=0;t<46;t++){let n=t/46*Math.PI*2+Math.sin(t)*.05,s=192+t%3*14;(e.mountain=e.mountain||[]).push({x:Math.cos(n)*s,z:Math.sin(n)*s,s:.8+t*37%10/15,rot:t})}for(let t of i)(t.ring===1||t.ring===2)&&je()<.5&&(e.flowers=e.flowers||[]).push({x:t.x+(je()-.5)*8,z:t.z+(je()-.5)*8,s:.8+je()*.5,rot:je()*6});for(let t in e){let n=e[t],s=3;for(let r=0;r<s;r++){let a=n.filter((l,c)=>c%s===r);if(!a.length)continue;let o=iS(t,r);for(let l in o){let c=new ui(o[l],qo[l],a.length);c.castShadow=t!=="flowers"&&t!=="mountain"&&Va.shadow>0,c.receiveShadow=!0,a.forEach((h,d)=>{let u=Math.hypot(h.x,h.z),p=u>160?(u-160)*.3:0;c.setMatrixAt(d,$f(h.x,p,h.z,0,h.rot,0,h.s))}),_t.add(c)}}}}function rS(){for(let i of Lt.bridges){let e=new Ui;e.add("wood",j(14,.4,6.5),10517066,0,.25,0);for(let n of[-1,1]){e.add("wood",j(14,.3,.3),9071162,0,1.3,n*3.1);for(let s=-3;s<=3;s++)e.add("wood",j(.3,1.3,.3),8018482,s*2.2,.75,n*3.1)}e.add("stone",j(1.4,2,7),10130827,-7,-.5,0).add("stone",j(1.4,2,7),10130827,7,-.5,0);let t=e.group();t.position.set(i.x,0,i.z),t.rotation.y=-i.ang,_t.add(t)}}var Gs,Gf=[];function Kf(){Gs&&_t.remove(Gs),Gs=new vt,Gf=[];let i=f.pads.length?ii("castle"):0,e=12893616,t=i>=7?14198842:3826368,n=i>=4?14198842:10130827,s=new Ui;s.add("stone",be(11.5,12,1.2,28),10130570,0,.6);let r=15,a=5.5+i*.25;for(let[l,c,h]of[[0,-r/2,0],[0,r/2,0],[-r/2,0,Math.PI/2],[r/2,0,Math.PI/2]]){s.add("stone",j(r,a,1.5),e,l,a/2+1,c,0,h);for(let d=-3;d<=3;d++)s.add("stone",j(1,1.1,1.6),e,l+(h?0:d*2.1),a+1.55,c+(h?d*2.1:0),0,h);s.add("plain",j(r,.3,1.7),n,l,a+.95,c,0,h)}s.add("wood",j(3.6,3.8,.45),6965802,0,2.9,r/2+.6),s.add("metal",j(3.4,.15,.1),4473924,0,2,r/2+.86).add("metal",j(3.4,.15,.1),4473924,0,3.6,r/2+.86);let o=12+i*.6;s.add("stone",j(7.2,o,7.2),13683132,0,o/2+1).add("roof",wt(5.8,5.5,4),t,0,o+3.75,0,0,Math.PI/4).add("plain",j(7.5,.4,7.5),n,0,o+1);for(let l=0;l<4;l++){let c=l*Math.PI/2;s.add("stone",j(1.2,1.2,1.2),13683132,Math.cos(c)*3.6,o+1.6,Math.sin(c)*3.6)}for(let[l,c]of[[-r/2,-r/2],[r/2,-r/2],[-r/2,r/2],[r/2,r/2]]){let h=a+4.5+i*.3;s.add("stone",be(2.2,2.5,h,14),e,l,h/2+1,c).add("plain",be(2.55,2.55,.5,14),n,l,h+1.2,c).add("roof",wt(2.9,4.4,14),t,l,h+3.6,c);for(let p=0;p<6;p++){let g=p/6*6.28;s.add("stone",j(.7,.8,.7),e,l+Math.cos(g)*2.3,h+1.75,c+Math.sin(g)*2.3)}let d=new ge(j(.08,1.3,2),new lt({color:3105488,roughness:.6}));d.position.set(l,h+6.6,c+1),d.castShadow=!0;let u=new ge(be(.06,.06,2.6,4),$s);u.position.set(l,h+6.1,c),Gs.add(d),Gs.add(u),Gf.push(d)}for(let l of[-4.2,4.2])s.add("plain",j(1.7,3.4,.12),3105488,l,a-.4,r/2+.8).add("plain",j(1.7,.3,.14),16765498,l,a+1.2,r/2+.81);Gs.add(s.group());for(let[l,c,h,d]of[[-1.8,o-2,3.62,0],[1.8,o-2,3.62,0],[-1.8,o-5,3.62,0],[1.8,o-5,3.62,0],[3.62,o-3,0,Math.PI/2],[-3.62,o-3,0,Math.PI/2]]){let u=new ge(j(.8,1.4,.1),ih);u.position.set(l,c,h),u.rotation.y=d,Gs.add(u)}_t.add(Gs)}var Go=320,he={};function og(){let i=[[0,0],[.18,.1],[.42,.55],[.6,1.15],[.66,1.6],[.56,1.92],[.32,2.06],[0,2.1]].map(n=>new re(n[0],n[1])),e=new _r(i,16);e.translate(0,.35,0);let t=new Wt;t.g.push(Zf(e,16777215));for(let n of[.8,1.1,1.45])t.add(new di(.6-(1.5-n)*.28,.03,4,16),11579568,0,n,0,Math.PI/2);return t.geo()}function aS(){let i=new Wt;for(let e of[-1,1])i.add(at(.2,1),16777215,.5,1.72,e*.24).add(at(.1,1),1118481,.67,1.7,e*.22).add(at(.035,0),16777215,.74,1.76,e*.19).add(j(.09,.09,.4),3805696,.62,1.99,e*.25,e*.55,0,0);i.add(new di(.17,.035,4,10,Math.PI),3805696,.62,1.3,0,0,Math.PI/2,0);for(let e=-1;e<=1;e++)i.add(wt(.17,1,5),e===0?5025838:4102696,0,2.75,e*.18,e*.45,0,e*.2);return i.geo()}function Bt(i,e,t,n=!0){let s=new ui(i,e,t);return s.count=0,s.castShadow=n&&Va.shadow>0,s.frustumCulled=!1,s.instanceMatrix.setUsage(R0),_t.add(s),s}function Rr(i,e){return i.instanceColor=new as(new Float32Array(e*3),3),i}var Qc=[],eh=[];function oS(){let i=new lt({color:16777215,roughness:.5});he.body=Rr(Bt(og(),i,Go),Go),he.face=Bt(aS(),ms,Go,!1),he.leg=Bt(new Wt().add(new zn(.1,.35,2,6),9058826,0,-.25,0).geo(),ms,Go*2),he.helmet=Bt(new Wt().add(at(.62,1),9411240,0,0,0,0,0,0,1,.55,1).add(wt(.12,.5,5),13686494,0,.45,0).geo(),jc,120),he.shield=Bt(new Wt().add(at(.7,1),12093770,0,0,0,0,0,0,.35,1,.85).add(at(.1,0),6965790,.22,.25,.2).add(at(.1,0),6965790,.22,-.2,-.25).geo(),$s,120),he.rotor=Bt(new Wt().add(be(.05,.05,.5,4),5592405,0,.25,0).add(j(2.6,.06,.28),6079034,0,.52,0).add(j(.28,.06,2.6),6079034,0,.52,0).geo(),$s,120,!1),he.crown=Bt((()=>{let t=new Wt;t.add(be(.55,.5,.35,10),16765498,0,0,0);for(let n=0;n<6;n++){let s=n/6*Math.PI*2;t.add(wt(.14,.45,4),16765498,Math.cos(s)*.5,.35,Math.sin(s)*.5)}return t.add(at(.12,0),14688288,.52,.05,0),t.geo()})(),jc,20),he.bomb=Bt(new Wt().add(at(.45,1),2236962,0,0,0).add(be(.04,.04,.35,4),9071162,0,.5,0).geo(),ms,80),he.mini=Rr(Bt(og(),i,160),160);let e=new Cn(1,1);he.barBg=Bt(e,new nt({color:1118481,transparent:!0,opacity:.75,depthWrite:!1,toneMapped:!1}),400,!1),he.barBg.renderOrder=8,he.barFg=Rr(Bt(e,new nt({color:16777215,depthWrite:!1,toneMapped:!1}),400,!1),400),he.barFg.renderOrder=9,he.coin=Bt(new wi(.42,.42,.12,16).rotateX(Math.PI/2),new lt({color:16762938,metalness:.9,roughness:.22,emissive:6963200,emissiveIntensity:.7}),500),he.arrow=Bt(new Wt().add(be(.05,.05,1.5,4),13215339,0,0,0,0,0,Math.PI/2).add(wt(.12,.3,4),13421772,.85,0,0,0,0,-Math.PI/2).add(j(.3,.02,.22),16777215,-.65,0,0).geo(),$s,400,!1),he.orb=Rr(Bt(at(1,1),new nt({color:16777215,toneMapped:!1,transparent:!0,blending:en,depthWrite:!1,fog:!1}),700,!1),700),he.shell=Bt(at(1,1),new lt({color:2236962,roughness:.4,metalness:.5}),80),he.rocket=Bt(new Wt().add(be(.18,.18,1.2,8),14540253,0,0,0,0,0,Math.PI/2).add(wt(.18,.4,8),14694954,.8,0,0,0,0,-Math.PI/2).add(j(.3,.4,.04),14694954,-.5,0,0).add(j(.3,.04,.4),14694954,-.5,0,0).geo(),$s,120,!1),he.seed=Bt(at(.3,1),new lt({color:8048714,emissive:2787856,emissiveIntensity:.8,roughness:.4}),200,!1),he.part=Rr(Bt(j(1,1,1),new nt({color:16777215,toneMapped:!1}),1e3,!1),1e3),he.chunk=Rr(Bt(new wi(.35,.28,.5,7),new lt({color:16777215,roughness:.5}),360),360),he.splat=Rr(Bt(new Mr(1,12).rotateX(-Math.PI/2),new nt({color:16777215,transparent:!0,opacity:.75,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}),220,!1),220),he.splat.renderOrder=3;for(let t=0;t<28;t++){let n=new ge(new Ti(.85,1,48).rotateX(-Math.PI/2),new nt({color:16777215,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1,blending:en,side:cn}));n.visible=!1,_t.add(n),Qc.push({m:n,life:0})}for(let t=0;t<40;t++){let n=new ge(be(1,1,1,6).translate(0,.5,0).rotateZ(-Math.PI/2),new nt({color:16777215,transparent:!0,opacity:1,depthWrite:!1,toneMapped:!1,blending:en,fog:!1}));n.visible=!1,_t.add(n),eh.push({m:n,life:0})}}var Wo=[];function lS(){for(let i=0;i<24;i++){let e=new vt,t=new ge(new Ti(.94,1,48).rotateX(-Math.PI/2),new nt({color:16722474,transparent:!0,opacity:.9,depthWrite:!1,toneMapped:!1})),n=new ge(new Mr(1,48).rotateX(-Math.PI/2),new nt({color:16726570,transparent:!0,opacity:.32,depthWrite:!1,toneMapped:!1})),s=new ge(new Cn(1,1).rotateX(-Math.PI/2).translate(.5,0,0),new nt({color:16722474,transparent:!0,opacity:.35,depthWrite:!1,toneMapped:!1}));e.add(t,n,s),e.visible=!1,_t.add(e),Wo.push({g:e,outer:t,fill:n,line:s})}}function cS(){let i=0;for(let e of f.tele){if(i>=Wo.length)break;let t=Wo[i++],n=Math.max(0,Math.min(1,e.t/e.T));t.g.visible=!0,t.g.position.set(e.x,.14,e.z),e.k==="line"?(t.outer.visible=t.fill.visible=!1,t.line.visible=!0,t.g.rotation.y=-e.a,t.line.scale.set(e.len,1,e.w),t.line.material.opacity=.2+n*.4):(t.line.visible=!1,t.outer.visible=t.fill.visible=!0,t.g.rotation.y=0,t.outer.scale.setScalar(e.r),t.fill.scale.setScalar(Math.max(.01,e.r*n)),t.fill.material.opacity=.25+n*.25)}for(;i<Wo.length;i++)Wo[i].g.visible=!1}var Ff=[],Bf;function hS(i){for(Bf||(Bf=new yn(.7,0));Ff.length<f.loot.length;){let e=new vt,t=new ge(Bf,fs(16777215,1.2));t.castShadow=!0;let n=new ge(be(.5,.7,16,10,!0),new nt({color:16777215,transparent:!0,opacity:.25,blending:en,depthWrite:!1,toneMapped:!1}));n.position.y=8,e.add(t,n),e.userData={gem:t,beam:n},_t.add(e),Ff.push(e)}Ff.forEach((e,t)=>{let n=f.loot[t];if(e.visible=!!n,!n)return;let s=En[n.it.r].hex;e.userData.gem.material.color.set(s),e.userData.gem.material.emissive.set(s),e.userData.beam.material.color.set(s),e.userData.beam.visible=n.it.r>=1,e.position.set(n.x,1.3+Math.sin(i*3+t)*.3,n.z),e.userData.gem.rotation.y=i*2,e.userData.beam.scale.set(1,n.it.r>=3?1.4:.8,1)})}var Pn,Wf=[],Zs,Xf="",jf="",Ys;function uS(){Pn=new vt,_t.add(Pn),sh(),Ys=new ge(new Ti(2.2,3,40).rotateX(-Math.PI/2),new nt({color:16738858,transparent:!0,opacity:.5,blending:en,depthWrite:!1,toneMapped:!1})),Ys.visible=!1,_t.add(Ys)}function dS(i){return i>=10?{body:16177018,mane:16777215,legs:15779936,horn:!0,armor:0}:i>=7?{body:5913122,mane:2759182,legs:4861466,armor:10134706}:i>=4?{body:15921128,mane:14209732,legs:15130836}:{body:9132587,mane:2758152,legs:7029795}}function fS(i){let e=new Wt;switch(i){case 0:e.add(new di(.9,.07,4,12,Math.PI),8014362,.2,0,0,Math.PI/2,0,-Math.PI/2).add(be(.015,.015,1.8,3),15658734,.2,0,0,Math.PI/2);break;case 1:e.add(j(1.4,.15,.15),6961682,.5).add(j(.1,.1,1.4),4473924,1.1).add(j(.4,.25,.12),6961682,-.1,-.15);break;case 2:e.add(be(.07,.07,2.2,6),3355443,.9,.05,0,0,0,Math.PI/2).add(j(1.1,.2,.16),6961682,-.1);break;case 3:for(let t of[-.35,.35])e.add(j(.7,.14,.12),3355443,.5,0,t).add(j(.18,.35,.12),6961682,.15,-.18,t);break;case 4:e.add(be(.08,.08,1.5,6),2763306,.8,.05,.08,0,0,Math.PI/2).add(be(.08,.08,1.5,6),2763306,.8,.05,-.08,0,0,Math.PI/2).add(j(1,.24,.3),8014362,-.1);break;case 5:{for(let t=0;t<6;t++){let n=t/6*Math.PI*2;e.add(be(.05,.05,1.6,5),3815994,.9,Math.cos(n)*.16,Math.sin(n)*.16,0,0,Math.PI/2)}e.add(be(.3,.3,.8,10),5594214,0,0,0,0,0,Math.PI/2).add(j(.4,.4,.4),13672506,-.3,-.35);break}case 6:e.add(be(.28,.28,2.2,10),4876858,.4,0,0,0,0,Math.PI/2).add(be(.32,.32,.2,10),2767394,1.5,0,0,0,0,Math.PI/2).add(wt(.15,.4,6),14694954,1.6,0,0,0,0,-Math.PI/2);break;default:e.add(j(1.8,.3,.3),15398655,.6).add(be(.12,.12,.6,8),6289151,1.6,0,0,0,0,Math.PI/2).add(j(.6,.15,.35),6289151,.4,.2)}return e.geo()}var Zc=[],th=!1,dg=()=>"m"+ii("stable")+(f.S.mount||"horse")+(f.S.skin||"blue");function sh(){for(;Pn.children.length;)Pn.remove(Pn.children[0]);Wf=[],Zc=[],th=!1;let i=f.pads.length?ii("stable"):0,e=Oi[f.S.skin]||Oi.blue,t=f.S.mount||"horse",n=new Wt,s=0,r;if(t==="horse"){let l=dS(i);n.add(new zn(.85,2.2,6,12),l.body,0,2.2,0,0,0,Math.PI/2),n.add(new zn(.4,1.2,4,8),l.body,1.55,3.2,0,0,0,-.55).add(new zn(.33,.9,4,8),l.body,2.3,3.95,0,0,0,-1.3),n.add(j(.22,1.5,.18),l.mane,1.3,3.45,0,0,0,-.55).add(new zn(.15,.9,3,6),l.mane,-1.85,2.2,0,0,0,.6),n.add(at(.08,0),1118481,2.45,4.1,.28).add(at(.08,0),1118481,2.45,4.1,-.28).add(wt(.1,.35,4),l.mane,2.05,4.45,.18).add(wt(.1,.35,4),l.mane,2.05,4.45,-.18),l.horn&&n.add(wt(.12,.9,6),16777215,2.5,4.55,0,0,0,-.6),l.armor&&n.add(j(1.8,1,1.85),l.armor,.1,2.5,0).add(j(.7,.5,.65),l.armor,2.25,4,0,0,0,-.25),n.add(j(1.4,.3,1.9),e.cape,0,3.1,0).add(j(1.4,.08,1.95),16765498,0,2.97,0),r={c:l.legs,len:1.7,pos:[[1.1,.4],[1.1,-.4],[-1.1,.4],[-1.1,-.4]],y:1.85}}else{let l=sg(t,n);s=l.dy,r=l.legs,l.wings&&(Zc=[zf(l.wings,1),zf(l.wings,-1)]),th=!!l.fly}n.add(j(.7,1.2,.8),e.body,0,3.9+s,0).add(j(.25,1.2,1.1),e.cape,-.45,3.75+s,0),n.add(at(.38,1),1578e4,.05,4.8+s,0).add(at(.42,1),f.S.skin==="golden"?16765498:13159636,0,4.95+s,0,0,0,0,1,.7,1).add(j(.5,.25,.12),e.cape,-.2,5.35+s,0,0,0,.4),n.add(j(.3,.8,.25),e.body,.1,3.2+s,.45).add(j(.3,.8,.25),e.body,.1,3.2+s,-.45),Pn.add(n.mesh(ms));let a=r.r||.16,o=new Wt().add(be(a,a*.75,r.len,7),r.c,0,-r.len/2,0).add(be(a+.01,a+.02,.22,7),2759182,0,-r.len,0).geo();for(let[l,c]of r.pos){let h=new vt;h.position.set(l,r.y,c);let d=new ge(o,ms);d.castShadow=!0,h.add(d),Pn.add(h),Wf.push(h)}for(let l of Zc)Pn.add(l);Zs=new vt,Zs.position.set(.2,4.15+s,0),Pn.add(Zs),Xf="",jf=dg()}function pS(){let i=si(),e="w"+i.tier;if(e!==Xf){for(Xf=e;Zs.children.length;)Zs.remove(Zs.children[0]);let t=new ge(fS(i.tier),i.tier===7?ms:$s);t.castShadow=!0,Zs.add(t)}}var Wc=[],qf="";function mS(i){let e=ei[i],t=new Wt;return t.add(new zn(.42,.7,3,8),e.col,0,1.05,0).add(j(.9,.18,.9),5913114,0,.85,0).add(at(.34,1),1578e4,0,1.95,0),i===2?t.add(at(.4,1),12107980,0,2.05,0,0,0,0,1,.9,1).add(j(.1,.9,.7),9083568,.3,1.2,.5).add(j(1.2,.08,.08),14540253,.7,1.3,-.4):i===0?t.add(wt(.4,.45,8),10134706,0,2.3,0).add(be(.04,.04,2.6,4),8014362,.4,1.6,-.4,0,0,-.3).add(wt(.1,.35,4),14540253,.82,2.8,-.4,0,0,-.3):i===1?t.add(wt(.42,.5,8),3041850,0,2.3,0).add(new di(.55,.05,3,8,Math.PI),8014362,.5,1.4,-.3,Math.PI/2,0,-Math.PI/2):i===3?t.add(be(.45,.45,.12,10),2763306,0,2.2,0).add(be(.3,.3,.3,10),2763306,0,2.35,0).add(be(.05,.05,1.8,5),3355443,.6,1.4,-.35,0,0,Math.PI/2):t.add(at(.38,1),3820090,0,2.1,0,0,0,0,1,.7,1).add(j(1.6,.14,.14),2236962,.7,1.4,-.35),t.geo()}function gS(){let i=ri(),e=i.tier+":"+f.soldiers.length;if(e!==qf){qf=e;for(let n of Wc)_t.remove(n);Wc.length=0;let t=mS(i.tier);for(let n=0;n<f.soldiers.length;n++){let s=new ge(t,ms);s.castShadow=Va.shadow>0,_t.add(s),Wc.push(s)}}f.soldiers.forEach((t,n)=>{let s=Wc[n];if(!s||(s.visible=!t.dead,t.dead))return;let r=t.moving?Math.abs(Math.sin(t.anim*12))*.25:0;s.position.set(t.x,r,t.z),s.scale.setScalar(1.3),s.rotation.set(0,-t.face,t.moving?Math.sin(t.anim*12)*.08:t.atk>0?-.25:0)})}var Yo=new Map;function Qf(i){return i=Math.floor(i),i<1e4?""+i:i<1e6?(i/1e3).toFixed(i<1e5?1:0)+"K":i<1e9?(i/1e6).toFixed(i<1e7?2:1)+"M":(i/1e9).toFixed(2)+"B"}function xS(i,e){let t=i.canvas,n=t.getContext("2d"),s=t.width;n.clearRect(0,0,s,s);let r=e.l>=Gn(e),a=Wi(e),o=f.S.coins>=a-e.paid&&!r,l=26,c=10,h=n.createLinearGradient(0,0,0,s);if(h.addColorStop(0,r?"rgba(110,80,10,.7)":o?"rgba(30,70,20,.72)":"rgba(14,18,30,.66)"),h.addColorStop(1,r?"rgba(60,40,0,.7)":o?"rgba(10,40,8,.72)":"rgba(6,8,16,.66)"),n.beginPath(),n.roundRect(c,c,s-c*2,s-c*2,l),n.fillStyle=h,n.fill(),n.lineWidth=7,n.setLineDash(r?[]:[26,14]),n.strokeStyle=r?"#ffd23a":o?"#a6ff6a":"rgba(255,255,255,.85)",n.stroke(),n.setLineDash([]),e.paid>0&&!r){let g=e.paid/a;n.save(),n.beginPath(),n.roundRect(c,c,s-c*2,s-c*2,l),n.clip(),n.fillStyle="rgba(255,210,60,.38)",n.fillRect(c,c+(s-c*2)*(1-g),s,s),n.restore()}let d=e.kind==="tower"?Qn[e.tt].icon:Ka[e.kind].icon;n.textAlign="center",n.textBaseline="middle",n.font="66px sans-serif",n.fillText(d,s/2,s*.36),n.font="900 46px system-ui,sans-serif",n.lineWidth=8,n.strokeStyle="rgba(0,0,0,.65)";let u=r?"MAX":e.kind==="king"?"FIGHT":Qf(a-e.paid),p=!r&&e.kind!=="king";if(n.fillStyle=r?"#ffd23a":"#ffffff",n.strokeText(u,s/2+(p?18:0),s*.72),n.fillText(u,s/2+(p?18:0),s*.72),p){let g=n.measureText(u).width,v=s/2+18-g/2-26,x=n.createRadialGradient(v-5,s*.72-5,2,v,s*.72,18);x.addColorStop(0,"#fff3a8"),x.addColorStop(1,"#e8a01a"),n.fillStyle=x,n.beginPath(),n.arc(v,s*.72,17,0,7),n.fill(),n.strokeStyle="#8a5a05",n.lineWidth=3,n.stroke()}e.l>0&&e.kind!=="expand"&&(n.font="800 26px system-ui,sans-serif",n.fillStyle="#ffe27a",n.textAlign="left",n.fillText("Lv"+(e.kind==="armory"?e.l+1:e.l),c+14,c+24)),i.tex.needsUpdate=!0}function vS(i){let e=Yo.get(i.id);if(e)return e;let t=document.createElement("canvas");t.width=t.height=192;let n=new Us(t);n.colorSpace=$t,n.anisotropy=4;let s=new ge(new Cn(6.6,6.6),new nt({map:n,transparent:!0,depthWrite:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-2}));return s.rotation.x=-Math.PI/2,s.position.set(i.dx,.1,i.dz),s.renderOrder=2,_t.add(s),e={decal:s,canvas:t,tex:n,key:"",bkey:"",build:null},Yo.set(i.id,e),e}function yS(i){let e=Qn[i.tt],t=i.l,n=5.2+t*.35,s=t>=10,r=new Ui,a=rr[f.S.tskin]||rr.classic,o=f.S.tskin==="dark"?6972528:t>=7?13814975:12235686,l=t>=4?14198842:9407104,c=a.roof||(s?15251514:e.col);r.add("stone",be(2.6,3,1,12),10130570,0,.5).add("stone",be(2.05,2.45,n,14),o,0,n/2+.5).add("plain",be(2.5,2.5,.35,14),l,0,n+.6);for(let v=0;v<8;v++){let x=v/8*Math.PI*2;r.add("stone",j(.75,.85,.7),o,Math.cos(x)*2.15,n+1.2,Math.sin(x)*2.15,0,-x)}r.add("wood",j(.3,1.1,.8),4862496,0,1.05,2.25).add("plain",j(.22,.8,.5),1709586,0,n*.62,2.07).add("plain",j(.22,.8,.5),1709586,0,n*.62,-2.07),t>=4&&r.add("plain",j(.1,2.2,1.4),e.col,2.45,n*.6,0).add("plain",j(.12,.2,1.45),16765498,2.47,n*.6+1.1,0),t>=7&&r.add("stone",be(3,3.2,.8,14),l,0,1.3).add("plain",j(.1,2.2,1.4),e.col,-2.45,n*.6,0);let h=r.group(),d=new vt;d.position.y=n+1.2;let u=new Ui,p=null;switch(i.tt){case"archer":u.add("wood",be(1.8,1.8,.35,12),9071170,0,.1).add("wood",j(2.2,.25,.25),6961682,.4,.8).add("plain",new di(1,.08,4,12,Math.PI),5909002,1.1,.8,0,Math.PI/2,0,-Math.PI/2);for(let v=0;v<4;v++){let x=v*Math.PI/2+.78;u.add("wood",be(.1,.1,2.2,5),6965802,Math.cos(x)*1.5,1.2,Math.sin(x)*1.5)}u.add("roof",wt(2.4,2.2,8),c,0,3.3);break;case"cannon":u.add("wood",j(1.9,.8,1.7),6965802,0,.4).add("metal",be(.45,.62,2.7,12),s?14198826:2830136,1.1,1,0,0,0,Math.PI/2-.1).add("metal",be(.56,.56,.3,12),1710618,2.45,1.12,0,0,0,Math.PI/2);break;case"frost":p=new ge(new yn(1.2,0),fs(8381695,1.2)),p.scale.set(1,1.7,1),p.position.y=2.2,u.add("stone",be(1.2,1.5,.5,8),10469596,0,.2);for(let v=0;v<4;v++){let x=v*1.57;u.add("crys",new yn(.35,0),10479871,Math.cos(x)*1.2,.8,Math.sin(x)*1.2,0,0,0,.7,1.5,.7)}break;case"flame":u.add("metal",be(1.4,.9,1,12),s?14198826:3815994,0,.5),p=new ge(wt(1,2.2,8),fs(16738842,2)),p.position.y=1.9;break;case"tesla":for(let v=0;v<4;v++)u.add("metal",new di(.75-v*.1,.12,6,14),13138490,0,.4+v*.5,0,Math.PI/2);u.add("wood",be(.3,.3,2.4,8),8018490,0,1.2),p=new ge(at(.7,1),fs(16773754,2)),p.position.y=2.8;break;case"mortar":u.add("wood",be(1.5,1.7,.6,10),5917242,0,.3).add("metal",be(.9,1.1,1.8,12),s?14198826:3815994,.4,1.3,0,0,0,-.5);break;case"laser":u.add("metal",be(1.3,1.5,.5,10),14344168,0,.25).add("metal",j(.4,1.4,.4),14344168,0,1),p=new ge(new yn(.9,0),fs(16730808,1.8)),p.scale.set(1.6,.8,.8),p.position.set(.6,1.9,0);break;case"missile":u.add("metal",j(1.6,1.2,1.8),s?14198826:9082020,.2,.8);for(let v of[-.5,0,.5])u.add("metal",be(.22,.22,1.9,8),3817288,.6,1,v,0,0,Math.PI/2-.3);break}Object.keys(u.g).length&&d.add(u.group()),p&&(p.castShadow=!0,d.add(p));let g=new vt;return g.add(h),g.add(d),g.position.set(i.x,0,i.z),{g,tur:d,glow:p}}function Jc(i,e,t,n,s,r,a=0,o=0){i.add("stone",j(e,1.2,t),11051414,a,.6,o).add("plain",j(e-.1,n-1.2,t-.1),s,a,1.2+(n-1.2)/2,o);for(let l of[-1,1])i.add("wood",j(.25,n-1.2,.25),5913122,a+l*(e/2-.05),1.2+(n-1.2)/2,o+t/2),i.add("wood",j(.25,n-1.2,.25),5913122,a+l*(e/2-.05),1.2+(n-1.2)/2,o-t/2);i.add("wood",j(e+.1,.25,t+.1),5913122,a,n,o).add("wood",j(e+.1,.22,.22),5913122,a,1.25,o+t/2+.02),i.add("roof",wt(Math.max(e,t)*.78,2.6,4),r,a,n+1.3,o,0,Math.PI/4,0,e/Math.max(e,t)*1.05,1,t/Math.max(e,t)*1.05)}function _S(i,e){for(let[t,n,s]of e){let r=new ge(j(.7,.9,.08),ih);r.position.set(t,n,s),i.add(r)}}function MS(i){let e=i.l,t=new Ui,n=null,s=null,r=[];switch(i.kind){case"mine":{t.add("rockF",un(3.4,1,.22,3,.7),9078140,0,1.2,-.5).add("plain",j(2.4,2.4,.4),1709586,0,1.3,2.6),t.add("wood",j(.35,2.9,.35),6964259,-1.35,1.45,2.8).add("wood",j(.35,2.9,.35),6964259,1.35,1.45,2.8).add("wood",j(3.2,.38,.45),6964259,0,2.9,2.8),t.add("metal",j(.12,.08,4),6974058,-.5,.05,4.2).add("metal",j(.12,.08,4),6974058,.5,.05,4.2).add("wood",j(1.5,.9,1.1),5917242,0,.75,4.6).add("metal",at(.65,0),16762938,0,1.25,4.6,0,0,0,1,.5,.8);for(let o=0;o<Math.min(e,10);o++){let l=o*1.7,c=3.6+o%2*.6;t.add("metal",at(.42+o*.03,0),16762938,Math.cos(l)*c,.3,Math.sin(l)*c*.6-.5)}break}case"armory":Jc(t,6,4.6,4,15260864,11022890),t.add("wood",j(1.4,2.2,.15),4862496,0,2.3,2.35),t.add("metal",j(2.2,.28,.28),3355443,0,3.4,2.45,0,0,.6).add("metal",j(2.2,.28,.28),3355443,0,3.4,2.45,0,0,-.6),r.push([-2,2.6,2.33],[2,2.6,2.33]),e>=10&&t.add("plain",j(6.3,.25,4.9),14857018,0,4.05),e>=25&&Jc(t,2.6,2.6,5.5,15260864,11022890,3.6,-1.6);break;case"barracks":Jc(t,7.5,4.2,3.6,14207144,3826368),t.add("wood",j(1.4,2,.15),3810324,0,2.2,2.15),r.push([-2.4,2.4,2.13],[2.4,2.4,2.13]);for(let o=0;o<Math.min(5,Math.ceil(e/6));o++)t.add("wood",be(.06,.06,4,4),5913114,-3+o*1.5,2,2.8).add("plain",j(.05,.8,1.1),3105488,-3+o*1.5,3.5,3.35);break;case"stable":t.add("wood",j(6.4,3.8,4.6),11026478,0,1.9).add("roof",wt(4.6,2.4,4),5913130,0,4.9,0,0,Math.PI/4,0,1,1,.8),t.add("plain",j(2.2,2.6,.15),15921128,0,1.3,2.32).add("plain",j(2.2,.2,.2),11026478,0,1.3,2.36,0,0,.85).add("plain",j(2.2,.2,.2),11026478,0,1.3,2.36,0,0,-.85);for(let o=0;o<6;o++)t.add("wood",j(.2,1.2,.2),9071162,-3.6+o*1.45,.6,3.8);t.add("wood",j(7.5,.15,.15),9071162,0,1,3.8);break;case"smith":t.add("stone",j(5.2,3,4.2),10130570,0,1.5).add("wood",j(5.6,.4,4.6),5913130,0,3.1).add("roof",wt(3.9,1.8,4),6974058,0,4.2,0,0,Math.PI/4,0,1,1,.8),t.add("stone",be(.7,.85,4,10),8025452,1.7,4.6,-1.1).add("metal",j(1.1,.6,.6),3355443,-1.7,.85,2.7).add("metal",j(.5,.6,.4),3355443,-1.7,.3,2.7),n=new ge(j(2,1,.3),fs(16742938,2)),n.position.set(.6,1.1,2.12);break;case"shrine":t.add("stone",be(2.6,3,.8,10),9407104,0,.4).add("stone",be(1.8,2.2,.6,10),11051930,0,1.1);for(let o=0;o<4;o++){let l=o*Math.PI/2+.78;t.add("stone",j(.55,3.4+e*.15,.55),10130827,Math.cos(l)*2,2.6,Math.sin(l)*2).add("crys",new yn(.3,0),11565823,Math.cos(l)*2,4.5+e*.15,Math.sin(l)*2)}s=new ge(new yn(1.1,0),fs(11565823,1.4+e*.1)),s.position.y=4.5+e*.1,s.scale.set(1,1.6,1);break}let a=new vt;return Object.keys(t.g).length&&a.add(t.group()),n&&a.add(n),s&&(s.castShadow=!0,a.add(s)),_S(a,r),a.position.set(i.x,0,i.z),{g:a,tur:null,glow:n||s,spin:s}}function bS(i){let e=new vt,t=new Ui;return i.kind==="king"?(t.add("stone",j(3.4,1,3.4),5909034,0,.5).add("plain",j(2.4,3.6,.5),13119530,0,2.8,-1.2).add("plain",j(2.4,1.2,2.4),13119530,0,1.6).add("metal",wt(.5,1,4),16765498,-1,4.8,-1.2).add("metal",wt(.5,1,4),16765498,1,4.8,-1.2).add("metal",wt(.5,1.2,4),16765498,0,5,-1.2),e.add(t.group()),e.position.set(i.x,0,i.z-5)):(t.add("wood",be(.13,.13,7,6),8018490,0,3.5).add("plain",j(2.6,1.6,.08),3105488,1.35,6,0).add("plain",j(2.6,.2,.1),16765498,1.35,5.2,0).add("metal",at(.25,0),16765498,0,7.1).add("rockF",un(.8,0,.3,2),9078140,0,.3),e.add(t.group()),e.position.set(i.x+4,0,i.z-2)),{g:e,tur:null}}var Yf="";function SS(i){let e=[];for(let n of f.pads){let s=vi(n),r=Yo.get(n.id);if((s||n.l>0)&&(e.push([n.dx,n.dz]),n.kind!=="expand"&&n.kind!=="king"&&e.push([n.x,n.z])),!s&&!r)continue;r=vS(n);let a=n.l>0||n.kind==="expand"||n.kind==="king";r.decal.visible=s&&(n.l<Gn(n)||n.kind!=="expand");let o=s||n.l>0?n.kind+n.l+(s?"v":""):"";if(o!==r.bkey&&(r.bkey=o,r.build&&(_t.remove(r.build.g),r.build=null),a&&(s||n.l>0)&&!(n.kind==="expand"&&!s)&&!(n.kind==="king"&&!s)&&(r.build=n.kind==="tower"?yS(n):n.kind==="expand"||n.kind==="king"?bS(n):MS(n),_t.add(r.build.g),r.pop=1)),r.build){if(r.pop>0){r.pop=Math.max(0,r.pop-.05);let g=1+Math.sin(r.pop*Math.PI)*.25;r.build.g.scale.set(g,1+Math.sin(r.pop*Math.PI)*.35,g)}if(r.build.tur&&n.kind==="tower"&&(r.build.tur.rotation.y=-n.ang),r.build.glow){let g=r.build.glow;n.tt==="flame"?g.scale.setScalar(.85+Math.sin(i*20+n.id)*.1+(n.fire>0?.3:0)):g.rotation.y=i*1.5}r.build.spin&&(r.build.spin.position.y=4.5+n.l*.1+Math.sin(i*2)*.4)}if(!r.decal.visible)continue;let l=n.l>=Gn(n),c=Wi(n),h=f.S.coins>=c-n.paid,d=n.l+":"+c+":"+(h?1:0)+":"+Math.round(n.paid/Math.max(1,c)*20)+":"+(l?1:0);d!==r.key&&(r.key=d,xS(r,n));let p=f.curPad===n?1.12+Math.sin(i*10)*.03:h&&!l?1+Math.sin(i*4+n.id)*.04:1;r.decal.scale.set(p,p,p)}let t=e.length+":"+f.S.ring;t!==Yf&&(Yf=t,j0(e))}function ep(){for(let[,i]of Yo)_t.remove(i.decal),i.build&&_t.remove(i.build.g);Yo.clear(),qf="",jf="",Yf="",Kf(),Xo=ot[f.S.ring],sh()}var Ba=[],Kc=[],Oa=[],Ha=[];function nh(i,e,t,n,s,r,a,o,l,c=22){Ba.length>=1e3&&Ba.shift(),Ba.push({x:i,y:e,z:t,vx:n,vy:s,vz:r,col:new Di(a),size:o,life:l,max:l,grav:c,rot:Math.random()*6})}function $n(i,e,t,n,s,r,a=.3,o=6){for(let l=0;l<s;l++){let c=Math.random()*6.28,h=r*(.3+Math.random()*.7);nh(i,e,t,Math.cos(c)*h,o+Math.random()*r*.7,Math.sin(c)*h,n,a*(.6+Math.random()*.8),.4+Math.random()*.5)}}function Xc(i,e,t,n=40){let s=[16730698,16765498,4903167,8060762,16743136,16777215];for(let r=0;r<n;r++){let a=Math.random()*6.28,o=4+Math.random()*9;nh(i,e,t,Math.cos(a)*o,10+Math.random()*10,Math.sin(a)*o,s[r%s.length],.35,1.2+Math.random()*.6,18)}}function Ws(i,e,t,n,s,r=.25){Kc.push({x:i,y:e,z:t,col:new Di(n),r:s,life:r,max:r})}function _n(i,e,t,n,s=.45,r=.3){let a=Qc.find(o=>o.life<=0)||Qc[0];a.life=s,a.max=s,a.r=t,a.m.material.color.set(n),a.m.position.set(i,r,e),a.m.visible=!0}function Of(i,e,t,n,s,r,a,o,l=.09){let c=eh.find(v=>v.life<=0)||eh[0];c.life=l,c.max=l;let h=c.m;h.material.color.set(a),h.position.set(i,e,t);let d=n-i,u=s-e,p=r-t,g=Math.hypot(d,u,p);h.scale.set(g,o,o),h.quaternion.setFromUnitVectors(cg,qs.set(d/g,u/g,p/g)),h.visible=!0}function wS(i){let e=i.sz*1.35,t=i.boss?14:4+Math.floor(Math.random()*3),n=new Di(i.col);for(let s=0;s<t;s++){Oa.length>340&&Oa.shift();let r=Math.random()*6.28,a=4+Math.random()*6;Oa.push({x:i.x,y:i.y+e*(.6+Math.random()*1.4),z:i.z,vx:Math.cos(r)*a,vy:7+Math.random()*7,vz:Math.sin(r)*a,rx:Math.random()*6,ry:Math.random()*6,wr:(Math.random()-.5)*18,s:e*(.5+Math.random()*.6),life:1.6+Math.random()*.6,col:s%4===3?new Di(5025838):n.clone().multiplyScalar(.8+Math.random()*.3)})}Ha.length>200&&Ha.shift(),Ha.push({x:i.x+(Math.random()-.5),z:i.z+(Math.random()-.5),r:e*(1.1+Math.random()*.6)*(i.boss?2.5:1),life:5,col:new Di(14704666).multiplyScalar(.7+Math.random()*.2),rot:Math.random()*6}),$n(i.x,i.y+e,i.z,16752704,6,8,.18,6)}var ds=0,ES=0;function fg(i){for(let[e,t]of i)switch(e){case"kill":wS(t),$n(t.x,t.y+t.sz*2.4,t.z,5025838,t.boss?20:3,7,.22),t.boss&&(Ws(t.x,3,t.z,16756810,10,.5),_n(t.x,t.z,18,16765498,.8),ds=.6);break;case"hit":$n(t.x,t.y,t.z,t.col,2,6,.18,3);break;case"explode":Ws(t.x,1.2,t.z,t.col,t.r*.6,t.small?.15:.28),_n(t.x,t.z,t.r,t.col,.4),$n(t.x,.8,t.z,t.col,t.small?4:12,t.r*1.6,.35),t.small||$n(t.x,.8,t.z,5592405,6,t.r,.5,4);break;case"frost":_n(t.x,t.z,t.r,10479871,.35),$n(t.x,1.5,t.z,13628671,6,8,.25);break;case"beam":{let n=t.x1+Math.cos(t.a)*t.len,s=t.z1+Math.sin(t.a)*t.len;Of(t.x1,t.y,t.z1,n,t.y-1.2,s,t.col,t.w);break}case"bolt":{let n=t.pts;for(let s=0;s<n.length-1;s++){let r=n[s],a=n[s+1],o=(r[0]+a[0])/2+(Math.random()-.5)*2,l=(r[1]+a[1])/2+Math.random()*2,c=(r[2]+a[2])/2+(Math.random()-.5)*2;Of(r[0],r[1],r[2],o,l,c,16773754,.18,.14),Of(o,l,c,a[0],a[1],a[2],16773754,.18,.14),Ws(a[0],a[1],a[2],16773754,1,.12)}break}case"heal":_n(t.x,t.z,9,12618495,.6);break;case"levelup":{let n=t.pad,s=n.kind==="expand"||n.kind==="king"?n.dx:n.x,r=n.kind==="expand"||n.kind==="king"?n.dz:n.z;Xc(s,4,r,n.kind==="expand"?90:45),_n(n.dx,n.dz,7,16765498,.6),Ws(n.dx,1,n.dz,16769658,2.2,.25),n.kind==="stable"&&sh(),n.kind==="castle"&&Kf();break}case"coin":ES=.15;break;case"chest":Xc(t.x,2,t.z,30),Ws(t.x,1.5,t.z,16769658,3,.3),_n(t.x,t.z,6,16765498,.5);break;case"storm":_n(t.x,t.z,20,10475775,.7);break;case"castleHurt":ds=Math.max(ds,.25);break;case"heroHurt":Ws(f.hero.x,3,f.hero.z,16726586,1.5,.12);break;case"heroDown":$n(f.hero.x,2,f.hero.z,16726586,20,10);break;case"soldierDown":$n(t.x,1,t.z,9083568,8,6);break;case"shoot":(t.k==="cannon"||t.k==="rocket"||t.k==="musket")&&$n(t.x,6,t.z,14540253,3,3,.45,3);break;case"charge":_n(f.hero.x,f.hero.z,4,16765498,.3);break;case"slam":_n(t.x,t.z,t.r,16756810,.55),_n(t.x,t.z,t.r*.6,16777215,.35),Ws(t.x,1,t.z,16760954,t.r*.5,.25),$n(t.x,.5,t.z,10127978,26,14,.45,8),ds=Math.max(ds,.35);break;case"cry":_n(t.x,t.z,14,16738858,.7),_n(t.x,t.z,22,16765498,.9);break;case"bossFan":_n(t.x,t.z,10,8060746,.4);break;case"summon":_n(t.x,t.z,6,12618495,.5),$n(t.x,1,t.z,9067050,14,8,.4);break;case"loot":Ws(f.hero.x,3,f.hero.z,En[t.it.r].hex,2.2,.3);break;case"look":ep();break;case"dungeonIn":case"dungeonOut":ka=f.hero.x,Fa=f.hero.z;break;case"treasure":Xc(t.x,1,t.z,40),$n(t.x,.5,t.z,9071162,20,8,.4);break;case"hlevel":Xc(f.hero.x,6,f.hero.z,60),_n(f.hero.x,f.hero.z,10,4903167,.8);break}}var ka=0,Fa=30,Hf=0,Xo=ot[1];function Pi(i,e,t,n,s,r,a,o){Zn.setFromEuler(za.set(0,r,0)),Li.set(a,o===void 0?a:o,a),Mn.compose(qs.set(t,n,s),Zn,Li),i.setMatrixAt(e,Mn)}function Ii(i,e,t,n,s,r,a,o,l){Li.set(a,o,l),Mn.compose(qs.set(t,n,s),r,Li),i.setMatrixAt(e,Mn)}var TS=new hn,AS=new Js;function qc(i,e,t){let n=Math.hypot(i,e,t)||1;return TS.setFromUnitVectors(cg,AS.set(i/n,e/n,t/n))}var Ot=(i,e)=>{i.count=e,i.instanceMatrix.needsUpdate=!0,i.instanceColor&&(i.instanceColor.needsUpdate=!0)},RS=1;function CS(i,e){let t=Math.hypot(i,e);for(let n=1;n<=Ht;n++)if(t<ot[n])return n;return Ht}function pg(i,e,t){let n=f.hero,s=ot[f.S.ring];Xo+=(s-Xo)*Math.min(1,i*1.2);let r=window.innerWidth<window.innerHeight,a=n.x,o=n.z;t==="title"&&(Hf+=i*.07,a=Math.cos(Hf)*26,o=Math.sin(Hf)*26+6),ka+=(a-ka)*Math.min(1,i*5),Fa+=(o-Fa)*Math.min(1,i*5);let l=(r?1.7:1.25)*RS*(t==="title"?.85:1),c=0,h=0;ds>0&&(ds-=i,c=(Math.random()-.5)*ds*2,h=(Math.random()-.5)*ds*2),ps.position.set(ka+c,50*l,Fa+34*l+h),ps.lookAt(ka,0,Fa-4);let d=Q0(i,e,ka,Fa,f.tod,CS(n.x,n.z),Xo,!!f.raid);H0(hg,e),ih.emissiveIntensity=.1+d.night*2.2,Gf.forEach((R,N)=>{R.rotation.y=Math.sin(e*3+N)*.35}),jf!==dg()&&sh(),pS(),Pn.visible=!n.dead;let u=n.moving?Math.abs(Math.sin(n.anim*13))*.3:Math.sin(e*2)*.03;if(Pn.position.set(n.x,u+(n.jy||0)+(th?3.2+Math.sin(e*2)*.4:0),n.z),Pn.rotation.y=-n.face,Pn.scale.setScalar(1.3),Zc.forEach(R=>{R.rotation.x=R.userData.side*(Math.sin(e*(n.moving?9:4))*.6)}),Pn.rotation.z=n.dashT>0?-.15:0,Wf.forEach((R,N)=>{R.rotation.z=th?.5:n.moving?Math.sin(n.anim*13+(N===0||N===3?0:Math.PI))*.6:0}),Zs.rotation.y=-(n.aim-n.face),Ys.visible=f.cryT>0&&!n.dead,Ys.visible&&(Ys.position.set(n.x,.3,n.z),Ys.rotation.y=e*2,Ys.material.opacity=.35+Math.sin(e*8)*.15),n.dashT>0)for(let R=0;R<3;R++)nh(n.x+(Math.random()-.5)*2,.6,n.z+(Math.random()-.5)*2,0,3,0,13153418,.5,.5,2);gS(),SS(e),cS(),hS(e);let p=f.guide&&f.guide.pad;p&&t==="play"&&f.S.coins>=f.guide.cost*.999&&f.curPad!==p?(Cr.visible=!0,Cr.position.set(p.dx,4.5+Math.abs(Math.sin(e*4))*1.5,p.dz),Cr.rotation.y=e*2):Cr.visible=!1;let g=0,v=0,x=0,m=0,S=0,E=0,_=0,D=0,T=0,C=ps.quaternion,P=new Js(1,0,0).applyQuaternion(C);for(let R of f.enemies){if(g>=Go)break;let N=R.sz*1.35,Se=R.air?Math.sin(R.anim*3)*.4:R.stunT>0?0:Math.abs(Math.sin(R.anim*11))*.22*N,Oe=(R.air?4.2:0)+Se,O=-R.face,K=R.hitT>0?1+R.hitT*2:1,ue=R.atk>0?R.atk*1.6:0,ne=R.stunT>0?Math.sin(e*20)*.25:0;Zn.setFromEuler(za.set(ne,O,-ue*.6+(R.windT>0?-.3:0))),Li.set(N/Math.sqrt(K),N*K,N/Math.sqrt(K)),Mn.compose(qs.set(R.x,Oe,R.z),Zn,Li),he.body.setMatrixAt(g,Mn),he.face.setMatrixAt(g,Mn);let de=Tr.set(R.col||R.T.col);if(R.hitT>0?de.setRGB(3,3,3):R.stunT>0?de.lerp(new Di(16777088),.35):R.slowT>0?de.multiply(new Di(.55,.85,1.6)):R.burnT>0&&de.multiply(new Di(1.2,.6,.4)),he.body.setColorAt(g,de),!R.air)for(let $e of[-1,1]){let Be=R.stunT>0?0:Math.sin(R.anim*11+($e>0?0:Math.PI))*.7;Zn.setFromEuler(za.set(0,O,Be)),Mn.compose(qs.set(R.x-Math.sin(R.face)*$e*.28*N,Se+.5*N,R.z+Math.cos(R.face)*$e*.28*N),Zn,Li.set(N,N,N)),he.leg.setMatrixAt(v++,Mn)}let ye=Math.cos(R.face),Ne=Math.sin(R.face);if(R.T.helmet&&x<120&&Pi(he.helmet,x++,R.x,Oe+2.15*N,R.z,O,N),R.T.armor&&m<120&&(Zn.setFromEuler(za.set(0,O,0)),Mn.compose(qs.set(R.x+ye*.75*N,Oe+1.2*N,R.z+Ne*.75*N),Zn,Li.set(N,N,N)),he.shield.setMatrixAt(m++,Mn)),R.air&&S<120&&Pi(he.rotor,S++,R.x,Oe+2.9*N,R.z,e*25+R.anim,N),R.T.boss&&E<20&&Pi(he.crown,E++,R.x,Oe+2.3*N,R.z,O,N*(R.k==="king"?1.3:1)),R.T.bomb&&_<80&&Pi(he.bomb,_++,R.x,Oe+2.6*N,R.z,O,N),R.T.split&&D<158)for(let $e of[-1,1])Pi(he.mini,D,R.x+Math.sin(R.face)*$e*.9*N,Oe,R.z-Math.cos(R.face)*$e*.9*N,O,N*.55),he.mini.setColorAt(D,Tr.set(16754250)),D++;if(R.hp<R.max&&T<380){let $e=R.T.boss?6:1.8*Math.max(.8,N),Be=Oe+(R.T.boss?3.4:3.1)*N+.4,pt=Math.max(0,R.hp/R.max);Ii(he.barBg,T,R.x,Be,R.z,C,$e+.15,.32,1),Ii(he.barFg,T,R.x-P.x*(1-pt)*$e/2,Be,R.z-P.z*(1-pt)*$e/2,C,$e*pt,.22,1),he.barFg.setColorAt(T,Tr.set(R.T.boss?16726586:pt>.5?8249434:16757306)),T++}g++}let b=qt();if(!n.dead&&n.hp<b.maxhp){let R=n.hp/b.maxhp,N=2.6;Ii(he.barBg,T,n.x,7.6,n.z,C,N+.15,.36,1),Ii(he.barFg,T,n.x-P.x*(1-R)*N/2,7.6,n.z-P.z*(1-R)*N/2,C,N*R,.26,1),he.barFg.setColorAt(T,Tr.set(4903167)),T++}for(let R of f.soldiers){if(R.dead||R.hp>=R.max||T>=398)continue;let N=R.hp/R.max,Se=1.3;Ii(he.barBg,T,R.x,3.6,R.z,C,Se+.1,.24,1),Ii(he.barFg,T,R.x-P.x*(1-N)*Se/2,3.6,R.z-P.z*(1-N)*Se/2,C,Se*N,.16,1),he.barFg.setColorAt(T,Tr.set(4885247)),T++}Ot(he.body,g),Ot(he.face,g),Ot(he.leg,v),Ot(he.helmet,x),Ot(he.shield,m),Ot(he.rotor,S),Ot(he.crown,E),Ot(he.bomb,_),Ot(he.mini,D),Ot(he.barBg,T),Ot(he.barFg,T);let y=0;for(let R of f.drops){if(y>=500)break;Pi(he.coin,y++,R.x,R.y+.3,R.z,e*5+R.x,1.1)}Ot(he.coin,y),PS(e);let L=0,G=0,B=0,$=0,te=0,Y=(R,N,Se,Oe,O)=>{G>=700||(Pi(he.orb,G,N,Se,Oe,0,O),he.orb.setColorAt(G,Tr.set(R)),G++)};for(let R of f.proj)switch(R.k){case"arrow":case"bolt":case"tarrow":case"carrow":L<400&&Ii(he.arrow,L++,R.x,R.y,R.z,qc(R.vx||1,R.vy||0,R.vz||0),R.k==="bolt"?1.2:1,1,1);break;case"sarrow":R.st===1?L<400&&Ii(he.arrow,L++,R.x,R.y,R.z,qc(R.vx||1,R.vy||0,R.vz||0),.8,.8,.8):Y(16769162,R.x,R.y,R.z,.16);break;case"storm":R.delay<=0&&L<400&&Ii(he.arrow,L++,R.x,R.y,R.z,qc(0,-1,.001),1.6,1.6,1.6);break;case"bullet":Y(16769658,R.x,R.y,R.z,.18);break;case"pellet":Y(16760906,R.x,R.y,R.z,.15);break;case"ice":Y(9431295,R.x,R.y,R.z,.42);break;case"flame":Y(16742938,R.x,R.y,R.z,.55+Math.random()*.2);break;case"shell":B<80&&Pi(he.shell,B++,R.x,R.y,R.z,0,R.big?.65:.45);break;case"rocket":case"missile":$<120&&(Ii(he.rocket,$++,R.x,R.y,R.z,qc(R.vx||1,R.vy||0,R.vz||0),1,1,1),Y(16752698,R.x-(R.vx||0)*.03,R.y-(R.vy||0)*.03,R.z-(R.vz||0)*.03,.35),Math.random()<.5&&nh(R.x,R.y,R.z,0,1,0,12303291,.4,.5,-2));break}for(let R of f.eproj)te<200&&Pi(he.seed,te++,R.x,R.y,R.z,0,R.big?1.6:1);for(let R=Kc.length-1;R>=0;R--){let N=Kc[R];if(N.life-=i,N.life<=0){Kc.splice(R,1);continue}let Se=N.life/N.max;Y(Tr.copy(N.col).multiplyScalar(Se).getHex(),N.x,N.y,N.z,N.r*(1.2-Se*.4))}Ot(he.arrow,L),Ot(he.orb,G),Ot(he.shell,B),Ot(he.rocket,$),Ot(he.seed,te);let ie=0;for(let R=Ba.length-1;R>=0;R--){let N=Ba[R];if(N.life-=i,N.life<=0){Ba.splice(R,1);continue}N.vy-=N.grav*i,N.x+=N.vx*i,N.y+=N.vy*i,N.z+=N.vz*i,N.y<.1&&(N.y=.1,N.vy*=-.3,N.vx*=.7,N.vz*=.7),N.rot+=i*8;let Se=N.size*Math.min(1,N.life/N.max*2);Zn.setFromEuler(za.set(N.rot,N.rot*.7,0)),Mn.compose(qs.set(N.x,N.y,N.z),Zn,Li.set(Se,Se,Se)),he.part.setMatrixAt(ie,Mn),he.part.setColorAt(ie,N.col),ie++}Ot(he.part,ie);let q=0;for(let R=Oa.length-1;R>=0;R--){let N=Oa[R];if(N.life-=i,N.life<=0){Oa.splice(R,1);continue}N.vy-=30*i,N.x+=N.vx*i,N.y+=N.vy*i,N.z+=N.vz*i,N.rx+=N.wr*i,N.ry+=N.wr*.7*i,N.y<.2&&(N.y=.2,N.vy=Math.abs(N.vy)*.35,N.vx*=.6,N.vz*=.6,N.wr*=.6);let Se=N.s*Math.min(1,N.life*2);Zn.setFromEuler(za.set(N.rx,N.ry,0)),Mn.compose(qs.set(N.x,N.y,N.z),Zn,Li.set(Se,Se,Se)),he.chunk.setMatrixAt(q,Mn),he.chunk.setColorAt(q,N.col),q++}Ot(he.chunk,q);let le=0;for(let R=Ha.length-1;R>=0;R--){let N=Ha[R];if(N.life-=i,N.life<=0){Ha.splice(R,1);continue}let Se=N.r*Math.min(1,N.life/1.5)*Math.min(1,(5-N.life)*8+.3);Pi(he.splat,le,N.x,.07,N.z,N.rot,Se,1),he.splat.setColorAt(le,N.col),le++}Ot(he.splat,le);for(let R of Qc){if(R.life<=0){R.m.visible=!1;continue}R.life-=i;let N=Math.max(0,R.life/R.max),Se=R.r*(1.15-N*.6);R.m.scale.set(Se,1,Se),R.m.material.opacity=N*.9}for(let R of eh){if(R.life<=0){R.m.visible=!1;continue}R.life-=i,R.m.material.opacity=Math.max(0,R.life/R.max)}rg(i,e,Xo,d.night),K0()}var Vf=[],Yc,lg;function PS(i){for(Yc||(Yc=new Wt().add(j(2,1.2,1.4),9067050,0,.6).add(j(2.05,.6,1.45),10119738,0,1.45).add(j(.25,1.9,1.5),16765498,-.6,1,0).add(j(.25,1.9,1.5),16765498,.6,1,0).add(j(.35,.4,.1),16769658,0,1.1,.75).geo(),lg=new Wt().add(j(2,1.2,1.4),14857018,0,.6).add(j(2.05,.6,1.45),15910986,0,1.45).add(j(.25,1.9,1.5),16777215,-.6,1,0).add(j(.25,1.9,1.5),16777215,.6,1,0).add(j(.35,.4,.1),4903167,0,1.1,.75).geo());Vf.length<f.chests.length;){let e=new ge(Yc,jc);e.castShadow=!0;let t=new ge(be(.9,.9,30,10,!0),new nt({color:16769658,transparent:!0,opacity:.18,blending:en,depthWrite:!1,toneMapped:!1}));t.position.y=15,e.add(t),_t.add(e),Vf.push(e)}Vf.forEach((e,t)=>{let n=f.chests[t];e.visible=!!n,n&&(e.geometry=n.gold?lg:Yc,e.position.set(n.x,Math.abs(Math.sin(i*3))*.4,n.z),e.rotation.y=i*.8)})}var $c=new Js;function tp(i,e,t){return $c.set(i,e,t).project(ps),{x:($c.x+1)/2*window.innerWidth,y:(1-$c.y)/2*window.innerHeight,behind:$c.z>1}}var Vo={MkM:Ui,Mk:Wt,box:j,cyl:be,cone:wt,sph:at,emiMat:fs,MAT_S:ms,house:Jc};var np=6.6;function LS(i,e,t,n){let s=new os(i,e),r=s.attributes.position;for(let a=0;a<r.count;a++){let o=r.getX(a),l=r.getY(a),c=r.getZ(a),h=1+Math.sin(o*1.7+n)*Math.sin(l*2.1+n)*Math.sin(c*1.9)*t;r.setXYZ(a,o*h,l*h,c*h)}return s.computeVertexNormals(),s}function gg(i,e,t){let n=new _a,s=new Qt(55,innerWidth/innerHeight,.5,3e3);n.fog=new yc(2757184,.0035);let r=new ge(new Ns(1500,48,24),new yt({side:Jt,depthWrite:!1,fog:!1,uniforms:{T:{value:0}},vertexShader:"varying vec3 vD; void main(){ vD=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`uniform float T; varying vec3 vD; float h(vec3 p){return fract(sin(dot(p,vec3(12.9898,78.233,45.164)))*43758.5453);}
      float n(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
      void main(){ vec3 d=vD; float a=n(d*3.0+vec3(T*0.05,0,0))*0.6+n(d*7.0-vec3(0,T*0.04,0))*0.4;
        vec3 c=mix(vec3(0.05,0.02,0.12),vec3(0.35,0.08,0.45),smoothstep(0.3,0.8,a)); c=mix(c,vec3(1.0,0.45,0.15),smoothstep(0.62,0.95,a)*smoothstep(-0.2,0.4,d.y)*0.7);
        c=mix(c,vec3(0.1,0.6,0.7),smoothstep(0.7,1.0,n(d*5.0+vec3(5.0)))*0.5); c+=vec3(step(0.996,h(floor(d*400.0))))*(0.6+0.4*sin(T*3.0+h(floor(d*400.0))*50.0));
        gl_FragColor=vec4(c,1.0); }`}));n.add(r),n.add(new Sa(16756991,3153984,1.2));let a=new zs(16756848,3);a.position.set(-200,120,-300),n.add(a);let o=[[0,0],[.2,.1],[.45,.6],[.62,1.2],[.66,1.6],[.55,1.92],[.3,2.05],[0,2.1]].map(O=>new re(O[0],O[1])),l=new vt,c=new ge(new _r(o,48),new lt({color:16742938,emissive:16734720,emissiveIntensity:.9,roughness:.5}));c.scale.setScalar(110),c.rotation.z=Math.PI,l.add(c);for(let O=-1;O<=1;O++){let K=new ge(new Ei(18,120,6),new lt({color:3850282,emissive:1736720,emissiveIntensity:.8}));K.position.set(O*25,-260,0),K.rotation.z=Math.PI+O*.4,l.add(K)}for(let O of[-1,1]){let K=new ge(new Ns(16,20,12),new nt({color:16777215}));K.position.set(O*26,-60,66),l.add(K);let ue=new ge(new Ns(8,16,10),new nt({color:2228224}));ue.position.set(O*24,-60,80),l.add(ue);let ne=new ge(new vn(40,7,6),new nt({color:3803648}));ne.position.set(O*26,-36,74),ne.rotation.z=O*.45,l.add(ne)}l.position.set(120,520,-1100),n.add(l);let h=new bc(new Po({map:mg("#ffb060"),color:16747066,blending:en,depthWrite:!1,transparent:!0,fog:!1}));h.scale.set(900,900,1),h.position.copy(l.position).add(new I(0,-120,-60)),n.add(h);let d=[],u=new lt({color:8022666,roughness:.9,flatShading:!0}),p=new lt({color:6998858,roughness:.8,flatShading:!0}),g=new lt({color:3842138,flatShading:!0}),v=new lt({color:10124031,emissive:8014591,emissiveIntensity:2.2,flatShading:!0}),x=[[0,0,0,30],[-90,30,-120,18],[80,-20,-160,22],[-60,-40,60,14],[110,40,-40,12],[-140,10,-260,26],[40,70,-320,20]];x.forEach(([O,K,ue,ne],de)=>{let ye=new vt,Ne=new ge(LS(1,1,.25,de),u);Ne.scale.set(ne,ne*1.3,ne),Ne.position.y=-ne*.9,Ne.geometry=new Ei(1,2,9,3),Ne.rotation.x=Math.PI,Ne.scale.set(ne,ne*.9,ne);let $e=new ge(new wi(ne,ne*.95,ne*.15,18),p);ye.add(Ne,$e);for(let pt=0;pt<4+ne/4;pt++){let k=Math.random()*6.28,dn=Math.random()*ne*.7,Ze=new ge(new Ei(ne*.12,ne*.4,7),g);Ze.position.set(Math.cos(k)*dn,ne*.25,Math.sin(k)*dn),ye.add(Ze)}let Be=new ge(new yn(ne*.18,0),v);Be.position.set(ne*.5,ne*.4,0),Be.scale.y=2,ye.add(Be),ye.position.set(O,K,ue),n.add(ye),d.push({g:ye,y:K,ph:de,c:Be})});let m=new lt({color:14209220,roughness:.8,flatShading:!0}),S=new lt({color:3828432,flatShading:!0}),E=new vt;E.add($o(new vn(10,14,10),m,0,9,0)),E.add($o(new Ei(8,8,4),S,0,20,0,Math.PI/4));for(let[O,K]of[[-9,-9],[9,-9],[-9,9],[9,9]])E.add($o(new wi(2.6,3,14,12),m,O,7,K)),E.add($o(new Ei(3.4,6,12),S,O,17,K));let _=new nt({color:16765056});for(let[O,K]of[[-2,10],[2,10],[0,6]])E.add($o(new vn(1.2,2,.2),_,O,K,5.05));d[0].g.add(E);let D=2600,T=new Float32Array(D*3),C=new Float32Array(D*3),P=[];for(let O=0;O<D;O++){let K=O<900,ue=x[O%4],ne=Math.random()*6.28;P.push(K?{wf:K,x:ue[0]+Math.cos(ne)*ue[3],z:ue[2]+Math.sin(ne)*ue[3]*.3+ue[3]*.7,y0:ue[1],y:ue[1]-Math.random()*120,s:30+Math.random()*30}:{wf:K,r:40+Math.random()*220,a:Math.random()*6.28,y:-60+Math.random()*200,s:.05+Math.random()*.2});let de=K?new ce(12577023):new ce().setHSL(Math.random()<.5?.08:.78,1,.65);C.set([de.r,de.g,de.b],O*3)}let b=new It;b.setAttribute("position",new Pt(T,3)),b.setAttribute("color",new Pt(C,3));let y=new Sc(b,new Io({size:2.2,vertexColors:!0,map:mg("#ffffff"),transparent:!0,depthWrite:!1,blending:en}));n.add(y);let L=new Ma([new I(-260,160,-520),new I(-120,80,-260),new I(40,40,-130),new I(90,30,40),new I(20,28,75)]),G=new Ma([new I(120,300,-1100),new I(0,60,-400),new I(0,10,-60),new I(0,12,0),new I(0,14,0)]),B=null;e&&(B=new Ta(i),B.addPass(new Aa(n,s)),B.addPass(new Os(new re(innerWidth,innerHeight),.9,.7,.55)),B.addPass(new Ra));let $=document.getElementById("introTitle"),te=document.getElementById("introSkip"),Y=document.getElementById("introFade");$.classList.remove("show"),Y.style.opacity=0,document.getElementById("intro").classList.remove("hidden");let ie=0,q=performance.now(),le=!1,R,N=()=>{le||(le=!0,cancelAnimationFrame(R),Y.style.opacity=1,setTimeout(()=>{document.getElementById("intro").classList.add("hidden"),n.traverse(O=>{O.geometry&&O.geometry.dispose()}),B&&B.dispose(),t()},350))};te.onclick=N,document.getElementById("intro").onpointerdown=O=>{ie>.6&&N()};let Se=new I;function Oe(O){let K=Math.min(.05,(O-q)/1e3);q=O,ie+=K;let ue=Math.min(1,ie/(np-.6)),ne=ue<.5?2*ue*ue:1-Math.pow(-2*ue+2,2)/2;s.position.copy(L.getPoint(ne)),s.lookAt(G.getPoint(ne)),s.aspect=innerWidth/innerHeight,s.updateProjectionMatrix(),r.material.uniforms.T.value=ie,l.rotation.y=Math.sin(ie*.5)*.2,l.position.y=520+Math.sin(ie)*10,d.forEach(de=>{de.g.position.y=de.y+Math.sin(ie*.8+de.ph)*4,de.c.rotation.y=ie*2});for(let de=0;de<D;de++){let ye=P[de];ye.wf?(ye.y-=ye.s*K,ye.y<ye.y0-140&&(ye.y=ye.y0),T[de*3]=ye.x,T[de*3+1]=ye.y,T[de*3+2]=ye.z):(ye.a+=ye.s*K,T[de*3]=Math.cos(ye.a)*ye.r,T[de*3+1]=ye.y+Math.sin(ie+de)*3,T[de*3+2]=Math.sin(ye.a)*ye.r-120)}if(b.attributes.position.needsUpdate=!0,ie>np-2.2&&$.classList.add("show"),B?(B.setSize(innerWidth,innerHeight),B.render()):i.render(n,s),ie>=np){N();return}R=requestAnimationFrame(Oe)}R=requestAnimationFrame(Oe)}function $o(i,e,t,n,s,r=0){let a=new ge(i,e);return a.position.set(t,n,s),a.rotation.y=r,a}function mg(i){let e=document.createElement("canvas");e.width=e.height=64;let t=e.getContext("2d"),n=t.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,i),n.addColorStop(.3,i+"aa"),n.addColorStop(1,i+"00"),t.fillStyle=n,t.fillRect(0,0,64,64);let s=new Us(e);return s.colorSpace=$t,s}var Xt,Zo,Ks,Ga,xg=null,ip=0,Jn=0,rp="calm",DS=92,rh=60/DS/2,vg={calm:[[50,53,57],[48,52,55],[46,50,53],[48,52,55]],battle:[[50,53,57],[46,50,53],[48,52,55],[45,49,52]]},yg=[62,64,65,67,69,71,72,74,76,77,79],ah=i=>440*Math.pow(2,(i-69)/12);function _g(i,e,t){return Xt=i,Zo=Xt.createGain(),Zo.gain.value=1,Zo.connect(Xt.destination),Ks=Xt.createGain(),Ks.gain.value=e,Ks.connect(Zo),Ga=Xt.createGain(),Ga.gain.value=t,Ga.connect(Zo),{sfxGain:Ga}}function Mg(i,e){Ks&&(Ks.gain.value=i),Ga&&(Ga.gain.value=e)}function js(i){rp=i}function oh(i,e,t,n,s,r,a=.005){let o=Xt.createOscillator(),l=Xt.createGain(),c=Xt.createBiquadFilter();o.type=n,o.frequency.value=i,c.type="lowpass",c.frequency.value=r,l.gain.setValueAtTime(1e-4,e),l.gain.exponentialRampToValueAtTime(s,e+a),l.gain.exponentialRampToValueAtTime(1e-4,e+t),o.connect(c),c.connect(l),l.connect(Ks),o.start(e),o.stop(e+t+.05)}function Jo(i,e,t){if(e){let n=Xt.createOscillator(),s=Xt.createGain();n.frequency.setValueAtTime(110,i),n.frequency.exponentialRampToValueAtTime(40,i+.18),s.gain.setValueAtTime(t,i),s.gain.exponentialRampToValueAtTime(1e-4,i+.25),n.connect(s),s.connect(Ks),n.start(i),n.stop(i+.3)}else{let n=Xt.createBufferSource(),s=Xt.createBuffer(1,Xt.sampleRate*.12,Xt.sampleRate),r=s.getChannelData(0);for(let l=0;l<r.length;l++)r[l]=(Math.random()*2-1)*(1-l/r.length);n.buffer=s;let a=Xt.createBiquadFilter();a.type="bandpass",a.frequency.value=1800;let o=Xt.createGain();o.gain.value=t,n.connect(a),a.connect(o),o.connect(Ks),n.start(i)}}var sp=4;function US(){for(;Jn<Xt.currentTime+.25;){let i=ip%32,e=Math.floor(ip/8)%4,t=vg[rp]||vg.calm,n=t[e],s=rp==="battle";if(i%8===0)for(let a of n)oh(ah(a),Jn,rh*8.5,"sawtooth",s?.022:.016,900,.4);let r=[0,1,2,1,0,2,1,2][i%8];oh(ah(n[r]+12),Jn,.35,"triangle",.05,2600),i%4===0&&oh(ah(n[0]-12),Jn,rh*3.5,"triangle",.07,600),i%2===0&&Math.random()<(s?.7:.5)&&(sp=Math.max(0,Math.min(yg.length-1,sp+[-2,-1,-1,0,1,1,2][Math.floor(Math.random()*7)])),oh(ah(yg[sp]+12),Jn,rh*1.8,"sine",.035,3e3,.05)),s?(i%4===0&&Jo(Jn,!0,.18),i%4===2&&Jo(Jn,!1,.05),i%8===7&&Jo(Jn,!0,.1)):(i%8===0&&Jo(Jn,!0,.09),i%8===4&&Jo(Jn,!1,.025)),Jn+=rh,ip++}}function bg(){!Xt||xg||(Jn=Xt.currentTime+.1,xg=setInterval(US,80))}var H=i=>document.getElementById(i),vh="angryCarrots3d_save",Ig="angryCarrots3d_settings",ft="boot",Je=i=>Qf(i),dt={quality:"high",music:.5,sfx:.8,manualAim:!1,autoEquip:!0,intro:!0};try{Object.assign(dt,JSON.parse(localStorage.getItem(Ig)||"{}"))}catch{}function Wa(){try{localStorage.setItem(Ig,JSON.stringify(dt))}catch{}f.S&&Object.assign(f.S.set,{manualAim:dt.manualAim,autoEquip:dt.autoEquip}),Mg(dt.music,dt.sfx)}var nn=null,Mh=null,ap={};function Ko(){if(nn){nn.state==="suspended"&&nn.resume();return}try{nn=new(window.AudioContext||window.webkitAudioContext),Mh=_g(nn,dt.music,dt.sfx).sfxGain,bg()}catch{nn=null}}function Dt(i,e,t,n,s,r=0){let a=nn.currentTime+r,o=nn.createOscillator(),l=nn.createGain();o.type=n,o.frequency.setValueAtTime(i,a),o.frequency.exponentialRampToValueAtTime(Math.max(20,e),a+t),l.gain.setValueAtTime(s,a),l.gain.exponentialRampToValueAtTime(1e-4,a+t),o.connect(l),l.connect(Mh),o.start(a),o.stop(a+t+.03)}function Xa(i,e,t){let n=nn.createBufferSource(),s=nn.createBuffer(1,nn.sampleRate*i,nn.sampleRate),r=s.getChannelData(0);for(let l=0;l<r.length;l++)r[l]=(Math.random()*2-1)*Math.pow(1-l/r.length,2);n.buffer=s;let a=nn.createBiquadFilter();a.type="lowpass",a.frequency.value=t;let o=nn.createGain();o.gain.value=e,n.connect(a),a.connect(o),o.connect(Mh),n.start()}function qe(i){if(!nn||!Mh)return;let e=nn.currentTime;if(!(ap[i]&&e-ap[i]<.07)){ap[i]=e;try{switch(i){case"arrow":Dt(900,500,.05,"triangle",.03);break;case"gun":Dt(260,70,.08,"square",.03),Xa(.06,.05,2e3);break;case"rocket":Dt(200,600,.25,"sawtooth",.03);break;case"laser":Dt(1600,400,.08,"sawtooth",.025);break;case"boom":Dt(140,40,.3,"sawtooth",.05),Xa(.35,.12,700);break;case"zap":Dt(1800,300,.1,"sawtooth",.025);break;case"coin":Dt(1300,1900,.06,"sine",.04);break;case"pay":Dt(700+Math.random()*200,900,.04,"sine",.03);break;case"level":[523,659,784,1047].forEach((t,n)=>Dt(t,t*1.01,.18,"triangle",.06,n*.07));break;case"big":[392,523,659,784,1047,1319].forEach((t,n)=>Dt(t,t,.25,"triangle",.07,n*.09));break;case"hurt":Dt(160,60,.3,"square",.05);break;case"horn":Dt(220,200,.9,"sawtooth",.06),Dt(165,150,.9,"sawtooth",.05,.05);break;case"die":Dt(500,150,.08,"triangle",.02),Xa(.08,.04,1200);break;case"quest":[659,784,988].forEach((t,n)=>Dt(t,t,.15,"sine",.06,n*.08));break;case"storm":Dt(300,1200,.4,"triangle",.06);break;case"lose":Dt(400,80,1,"sawtooth",.07);break;case"charge":Dt(180,420,.3,"sawtooth",.05),Xa(.3,.08,900);break;case"slam":Dt(120,30,.45,"square",.07),Xa(.5,.2,500);break;case"cry":[196,247,294].forEach((t,n)=>Dt(t,t*1.02,.6,"sawtooth",.05,n*.04));break;case"loot":[880,1175,1568].forEach((t,n)=>Dt(t,t,.2,"sine",.06,n*.06));break;case"thunder":Xa(1.6,.25,300);break;case"tick":Dt(1200,1100,.03,"square",.02);break;case"combo":[784,988,1319].forEach((t,n)=>Dt(t,t,.14,"square",.035,n*.05));break}}catch{}}}xt.onThunder=()=>qe("thunder");function Ir(){try{let i=localStorage.getItem(vh);return i?JSON.parse(i):null}catch{return null}}var yh=0;function er(i){try{localStorage.setItem(vh,Jh())}catch{return kt("\u26A0 Could not save"),!1}return yh=0,kt(i?"\u{1F4BE} Game saved! You continue from here if the castle falls.":"\u{1F4BE} Checkpoint saved",!i),!0}function _h(){return f.S&&!f.raid&&!f.kingActive&&f.castle.hp>yi().maxhp*.5&&!f.over}function kt(i,e,t){let n=document.createElement("div");for(n.className="toast"+(e?" small":""),t&&(n.style.borderColor=t),n.innerHTML=i,H("toasts").appendChild(n),setTimeout(()=>n.classList.add("out"),e?1800:2800),setTimeout(()=>n.remove(),e?2300:3300);H("toasts").children.length>4;)H("toasts").firstChild.remove()}var Lg=[],lh=0;function Ni(i,e,t,n){Lg.push({icon:i,title:e,sub:t,small:n})}function Dg(i){if(lh>0){lh-=i,lh<=0&&H("banner").classList.remove("show");return}let e=Lg.shift();if(!e)return;H("bIcon").textContent=e.icon,H("bTitle").textContent=e.title,H("bSub").textContent=e.sub||"";let t=H("banner");t.classList.toggle("small",!!e.small),t.classList.remove("show"),t.offsetWidth,t.classList.add("show"),lh=e.small?1.8:3,qe(e.small?"level":"big")}var uh=0;function Sg(i){H("tip").textContent=i,H("tip").classList.add("show"),uh=6}var Ya=[];function dh(i,e,t,n,s){Ya.length>45&&Ya.shift().el.remove();let r=document.createElement("div");r.className="float "+(s||""),r.textContent=n,H("floats").appendChild(r),Ya.push({el:r,x:i,y:e,z:t,life:1.1,max:1.1})}function NS(i){for(let e=Ya.length-1;e>=0;e--){let t=Ya[e];if(t.life-=i,t.life<=0){t.el.remove(),Ya.splice(e,1);continue}let n=tp(t.x,t.y+(1-t.life/t.max)*3,t.z);t.el.style.transform=`translate(${n.x}px,${n.y}px) translate(-50%,-50%) scale(${.8+Math.min(1,(t.max-t.life)*6)*.35})`,t.el.style.opacity=Math.min(1,t.life*2.5)}}var fh=0,op=0,Qs=null;function zS(i){for(let[e,t]of i)switch(e){case"shoot":qe(t.k==="arrow"||t.k==="bolt"?"arrow":t.k==="rocket"?"rocket":t.k==="laser"?"laser":t.k==="zap"?"zap":t.k==="cannon"?"boom":"gun");break;case"kill":qe(t.boss?"boom":"die");break;case"explode":t.small||qe("boom");break;case"coin":fh+=t.v,qe("coin");break;case"dmg":dh(t.x,t.y,t.z,(t.crit?"\u{1F4A5}":"")+Je(t.v),t.crit?"crit":"dmg");break;case"levelup":{let n=t.pad;qe("level"),dh(n.dx,3,n.dz,n.kind==="expand"?"NEW LAND!":"LEVEL UP!","lvl");try{navigator.vibrate&&navigator.vibrate(25)}catch{}break}case"banner":Ni(t.icon,t.title,t.sub,t.small);break;case"toast":kt(t.text);break;case"tip":Sg(t.text);break;case"mineTick":t.v>0&&dh(t.pad.x,6,t.pad.z,"+"+Je(t.v),"gold");break;case"quest":qe("quest"),kt(`\u2705 <b>Quest done:</b> ${t.q.txt} &nbsp;+${Je(t.q.coins)}\u{1FA99} +${t.q.gems}\u{1F48E}`);break;case"chest":kt(`\u{1F381} ${t.gold?"Golden chest":"Chest"}: +${Je(t.v)} coins${t.gold?" +3 \u{1F48E}":""}`,!0);break;case"raidWarn":qe("horn"),H("raidWarn").classList.add("show"),js("battle");break;case"raidStart":qe("horn"),H("raidWarn").classList.add("show"),Qs=t.ang,js("battle");break;case"raidEnd":H("raidWarn").classList.remove("show"),Qs=null,js("calm"),Ni("\u{1F305}","Raid survived!","+10 \u{1F48E} and a golden chest by the castle");break;case"checkpoint":er(!1);break;case"heroHurt":qe("hurt"),H("hurtFx").classList.remove("on"),H("hurtFx").offsetWidth,H("hurtFx").classList.add("on");break;case"castleHurt":H("castleBarWrap").classList.add("hit"),setTimeout(()=>H("castleBarWrap").classList.remove("hit"),150);break;case"heroDown":Sg("Your knight fell! Back in 4 seconds\u2026");break;case"storm":qe("storm");break;case"charge":qe("charge");break;case"slam":qe("slam");break;case"cry":qe("cry"),Ni("\u{1F4EF}","WAR CRY!","+50% damage for you and your army",!0);break;case"combo":qe("combo"),kS(t.n);break;case"hlevel":qe("big"),Ni("\u2B50","HERO LEVEL "+t.lvl+"!","+1 skill point. Open \u{1F392} Hero to spend it");break;case"loot":{let n=En[t.it.r];qe("loot"),kt(`<span style="color:${n.col}">\u25C6 ${n.name}</span> ${t.it.name}`,t.it.r<3,n.col),t.it.r>=3&&Ni(vs.find(s=>s.id===t.it.slot).icon,n.name.toUpperCase()+" LOOT!",t.it.name,!0);break}case"equip":kt("\u2B06 Equipped "+t.it.name,!0);break;case"defeat":qe("lose"),XS();break;case"storyDone":qe("quest"),kt("\u{1F4DC} <b>Story:</b> "+t.m.t+" \u2713 +"+(t.m.r.gems||0)+"\u{1F48E}"),t.next&&setTimeout(()=>mp(t.next),1500);break;case"ach":kt("\u{1F3C6} <b>Trophy unlocked:</b> "+t.a.name+" (claim +"+t.a.gems+"\u{1F48E})"),qe("loot");break;case"passTier":kt("\u{1F396}\uFE0F Royal Pass tier "+t.t+" reached!",!0);break;case"portal":qe("zap");break;case"dungeonIn":qe("horn"),js("battle");break;case"dungeonWin":Ni("\u{1F3C6}","Dungeon cleared!","+"+Je(t.coins)+" \u{1FA99}  +"+t.gems+" \u{1F48E}  + Epic loot");break;case"dungeonFail":Ni("\u{1F480}","Dungeon failed","You were pulled back to the kingdom",!0);break;case"dungeonOut":js(f.raid?"battle":"calm");break;case"treasure":qe("loot"),kt("\u26CF\uFE0F Treasure! +"+Je(t.v)+" \u{1FA99}"+t.extra);break;case"victory":Ni("\u{1F451}","THE CARROT KING IS DEFEATED!","The kingdom is saved! +300 \u{1F48E}"),setTimeout(()=>Kt("sVictory"),3200);break;case"finished":Ni("\u{1F3C6}","KINGDOM 100% COMPLETE!","You are a legendary ruler!");break}}function kS(i){let e=H("comboBig");e.textContent=i+" COMBO!",e.classList.remove("pop"),e.offsetWidth,e.classList.add("pop")}var lp=0,cp=0,jo=-1;function FS(i){let e=i.l,t=e>=Gn(i),n=Object.assign({},i,{l:e+1}),s=r=>{let a=i.l;i.l=e+1;let o=r();return i.l=a,o};switch(i.kind){case"tower":{let r=Qn[i.tt],a=e?ro(i):null,o=ro(n);return{icon:r.icon,title:r.name,lvl:e?"Level "+e+" / 10":"Not built",eff:t?"Fully upgraded!":e?`Damage ${Je(a.dmg)} \u2192 ${Je(o.dmg)}`:`Build it! Damage ${Je(o.dmg)}, range ${o.range.toFixed(0)}${r.air?"":" (ground only)"}`}}case"mine":return{icon:"\u26CF\uFE0F",title:"Gold Mine",lvl:e?"Level "+e+" / 10":"Not built",eff:t?"Fully upgraded!":`Income ${Hr(i).toFixed(1)}/s \u2192 ${Hr(n).toFixed(1)}/s`};case"armory":{let r=si(),a=Math.min(7,Math.floor((e+1)/5));return{icon:r.icon,title:"Armory \xB7 "+r.name,lvl:"Level "+(e+1)+" / 40",eff:t?"Ultimate weapon!":a!==r.tier?`Unlocks: ${Ja[a].name}! ${Ja[a].icon}`:"Weapon damage +30%"}}case"barracks":{let r=ri(),a=s(ri);return{icon:"\u2694\uFE0F",title:"Barracks",lvl:e?"Level "+e+" / 30":"Not built",eff:t?"Mighty army!":r.count?a.tier!==r.tier?`Upgrade army to ${ei[a.tier].name}!`:`Army ${r.count} \u2192 ${a.count} ${ei[a.tier].name}`:`Recruit ${a.count} ${ei[a.tier].name} to ride with you`}}case"stable":return{icon:"\u{1F40E}",title:"Royal Stable",lvl:"Level "+e+" / 10",eff:t?"Golden Unicorn!":"+7% speed, bigger coin magnet"+([3,6,9].includes(e)?", NEW HORSE!":"")};case"smith":{let r=qt(),a=s(qt);return{icon:"\u{1F6E1}\uFE0F",title:"Blacksmith",lvl:"Level "+e+" / 15",eff:t?"Legendary armor!":`Knight health ${r.maxhp} \u2192 ${a.maxhp}`}}case"castle":{let r=yi(),a=s(yi);return{icon:"\u{1F3F0}",title:"Castle Walls",lvl:"Level "+e+" / 10",eff:t?"Unbreakable fortress!":`Castle health ${Je(r.maxhp)} \u2192 ${Je(a.maxhp)}`}}case"shrine":{let r=Vr(),a=s(Vr);return{icon:"\u26A1",title:"Storm Shrine",lvl:"Level "+e+" / 10",eff:t?"Storm mastered!":`Storm: ${r.n} \u2192 ${a.n} strikes, cooldown ${a.cd.toFixed(0)}s`}}case"expand":return{icon:"\u{1F6A9}",title:"Expand to "+wn[i.ring+1].name,lvl:"Land "+(i.ring+1)+" / 8",eff:"New land with towers, mines, chests and a new boss"};case"king":return{icon:"\u{1F451}",title:"Carrot King's Throne",lvl:"Final battle",eff:"Stand here to summon the Carrot King!"}}}var Ug=["charge","slam","cry","storm"];function BS(i){lp-=i,Dg(i),NS(i),uh>0&&(uh-=i,uh<=0&&H("tip").classList.remove("show")),op+=i,op>.35&&(op=0,fh>0&&!f.hero.dead&&(dh(f.hero.x,7.5,f.hero.z,"+"+Je(fh),"gold"),fh=0));for(let u of Ug){let p=Math.max(0,iu(u)),g=wl(u),v=H("ab_"+u);v.style.setProperty("--p",p/g*360+"deg"),v.classList.toggle("ready",p<=0),v.querySelector("i").textContent=p>0?Math.ceil(p):""}let e=H("combo");if(f.combo.n>=3?(e.classList.add("show"),H("comboN").textContent="x"+f.combo.n,H("comboBar").style.width=f.combo.t/2.6*100+"%",H("comboMul").textContent="+"+Math.round((Ml()-1)*100)+"% coins"):e.classList.remove("show"),lp>0)return;lp=.1;let t=f.S,n=Math.floor(t.coins);if(n!==jo){if(n>jo&&jo>=0){let u=H("coinPill");u.classList.remove("pulse"),u.offsetWidth,u.classList.add("pulse")}jo=n,H("coinTxt").textContent=Je(n)}H("gemTxt").textContent=Je(t.gems),H("incTxt").textContent=f.income>0?"+"+f.income.toFixed(f.income<10?1:0)+"/s":"",H("hLvl").textContent=t.hlvl,H("avatar").style.setProperty("--p",t.xp/to(t.hlvl)*360+"deg"),H("spDot").classList.toggle("hidden",t.sp<=0);let s=rn();H("progFill").style.width=s*100+"%",H("progTxt").textContent=wn[t.ring].name+" \xB7 "+(s*100).toFixed(1)+"%";let r=yi(),a=Math.max(0,f.castle.hp/r.maxhp);H("castleFill").style.width=a*100+"%",H("castleFill").className=a>.5?"":a>.25?"mid":"low",H("castleTxt").textContent="\u{1F3F0} "+Je(f.castle.hp)+" / "+Je(r.maxhp);let o=xt.night>.5;H("todIc").textContent=f.raid?"\u2694\uFE0F":o?"\u{1F319}":"\u2600\uFE0F",H("todTxt").textContent=f.raid?"RAID!":"Raid in "+Math.ceil(f.raidT/60)+"m",H("weatherIc").textContent={clear:"",rain:"\u{1F327}\uFE0F",storm:"\u26C8\uFE0F",snow:"\u2744\uFE0F",fog:"\u{1F32B}\uFE0F"}[xt.weather]||"",!f.raid&&f.raidT<20?H("raidWarn").textContent="\u{1F319} Night raid in "+Math.ceil(f.raidT)+"s!":f.raid&&(H("raidWarn").textContent="\u2694 NIGHT RAID! Defend the castle!");let l=zr();if(H("storyCard").classList.toggle("hidden",!l||!!f.dungeon),l){let u="<em>\u{1F4DC} STORY</em>"+l.t;H("storyCard").dataset.h!==u&&(H("storyCard").innerHTML=u,H("storyCard").dataset.h=u)}let c=f.dungeon;H("dungeonBar").classList.toggle("hidden",!c),c&&(H("dungeonBar").textContent="\u{1F300} Dungeon \xB7 "+(c.wave<=3?"Wave "+Math.max(1,c.wave)+"/3":"Guardian")+" \xB7 "+Math.floor(c.timer/60)+":"+String(Math.floor(c.timer%60)).padStart(2,"0")),H("dailyDot").classList.toggle("hidden",Fr().claimed),H("spinDot").classList.toggle("hidden",!so());let h=t.quests.map(u=>{let p=Sl(u);return`<div class="q"><div class="qt">${u.txt}</div><div class="qb"><i style="width:${p/u.n*100}%"></i></div><div class="qr">${Je(p)}/${Je(u.n)} \xB7 ${Je(u.coins)}\u{1FA99} ${u.gems}\u{1F48E}</div></div>`}).join("");H("quests").dataset.h!==h&&(H("quests").innerHTML=h,H("quests").dataset.h=h);let d=f.curPad;if(d){let u=FS(d),p=d.l>=Gn(d),g=Wi(d);H("padCard").classList.remove("hidden"),H("pcIcon").textContent=u.icon,H("pcTitle").textContent=u.title,H("pcLvl").textContent=u.lvl,H("pcEff").textContent=u.eff,H("pcFill").style.width=p?"100%":d.paid/Math.max(1,g)*100+"%",H("pcCost").textContent=p?"MAX":d.kind==="king"?"FREE":Je(d.paid)+" / "+Je(g)+" \u{1FA99}",H("pcHint").textContent=p?"":t.coins<1&&d.paid<g&&g>0?"Need more coins! Smash carrots \u{1F955}":"Paying\u2026"}else H("padCard").classList.add("hidden");cp-=.1,cp<=0&&(cp=.3,OS())}function OS(){let i=H("mini"),e=i.getContext("2d"),t=i.width,n=ot[f.S.ring]+6,s=t/2/n;e.clearRect(0,0,t,t),e.save(),e.beginPath(),e.arc(t/2,t/2,t/2-2,0,7),e.clip(),e.fillStyle="#0d1424",e.fillRect(0,0,t,t);for(let l=f.S.ring;l>=1;l--)e.fillStyle="#"+wn[l].c1.toString(16).padStart(6,"0"),e.beginPath(),e.arc(t/2,t/2,ot[l]*s,0,7),e.fill();let r=(l,c)=>[t/2+l*s,t/2+c*s];e.fillStyle="#ddd",e.beginPath(),e.arc(t/2,t/2,9*s+1,0,7),e.fill();for(let l of f.pads){if(!vi(l)||l.l>=Gn(l))continue;let[c,h]=r(l.dx,l.dz);e.fillStyle=f.S.coins>=Wi(l)-l.paid?"#ffd23a":"rgba(255,255,255,.6)",e.fillRect(c-2,h-2,4,4)}for(let l of f.chests){let[c,h]=r(l.x,l.z);e.fillStyle="#ffb02a",e.beginPath(),e.arc(c,h,3,0,7),e.fill()}for(let l of f.loot){let[c,h]=r(l.x,l.z);e.fillStyle=En[l.it.r].col,e.beginPath(),e.arc(c,h,3,0,7),e.fill()}e.fillStyle="#ff4a3a";for(let l of f.enemies){let[c,h]=r(l.x,l.z);e.fillRect(c-1.5,h-1.5,l.T.boss?6:3,l.T.boss?6:3)}let[a,o]=r(f.hero.x,f.hero.z);e.fillStyle="#4ad0ff",e.strokeStyle="#fff",e.lineWidth=2,e.beginPath(),e.arc(a,o,4.5,0,7),e.fill(),e.stroke(),e.restore(),e.strokeStyle="rgba(255,255,255,.6)",e.lineWidth=3,e.beginPath(),e.arc(t/2,t/2,t/2-2,0,7),e.stroke()}function wg(i,e,t,n,s){if(!n){i.style.display="none";return}let r=tp(e,0,t),a=innerWidth,o=innerHeight;if(r.x>40&&r.x<a-40&&r.y>110&&r.y<o-60){i.style.display="none";return}let l=a/2,c=o/2,h=Math.atan2(r.y-c,r.x-l),d=Math.min((a/2-44)/Math.abs(Math.cos(h)||1e-6),(o/2-s)/Math.abs(Math.sin(h)||1e-6));i.style.display="block",i.style.transform=`translate(${l+Math.cos(h)*d}px,${c+Math.sin(h)*d}px) translate(-50%,-50%) rotate(${h}rad)`}function HS(){let i=f.guide&&f.guide.pad;wg(H("guideEdge"),i?i.dx:0,i?i.dz:0,ft==="play"&&i&&f.S.coins>=f.guide.cost*.999&&f.curPad!==i,90),wg(H("raidArrow"),Qs!==null?Math.cos(Qs)*120:0,Qs!==null?Math.sin(Qs)*120:0,Qs!==null&&ft==="play",140)}var pp=["sTitle","sMenu","sShop","sDefeat","sVictory","sHelp","sNew","sHero","sDaily","sSpin","sSettings","sOffline","sItem","sColl","sAch","sPass","sPrestige","sDialog"],il=null;function Kt(i,e){for(let t of pp)H(t).classList.toggle("hidden",t!==i);H("hud").classList.toggle("hidden",ft==="title"||ft==="boot"),i&&i!=="sTitle"&&ft==="play"&&(ft="paused"),il=e||(ft==="title"?"sTitle":"sMenu"),ki()}function Pr(){for(let i of pp)H(i).classList.add("hidden");H("hud").classList.remove("hidden"),ft="play"}function hp(){il==="play"?Pr():Kt(il)}function ki(){document.querySelectorAll(".gemTxt").forEach(e=>e.textContent=Je(f.S.gems)),document.querySelectorAll(".coinTxt2").forEach(e=>e.textContent=Je(f.S.coins));let i=Ir();H("continueBtn").classList.toggle("hidden",!i),H("newBtn").className=i?"btn grey":"btn green playBtn",H("newBtn").textContent=i?"\u2728 New Kingdom":"\u25B6 PLAY",i&&(H("continueSub").textContent=`${wn[i.ring||1].name} \xB7 Hero Lv ${i.hlvl||1} \xB7 ${bh(i.time||0)}`),H("tDaily").classList.toggle("glow",!Fr().claimed),H("tSpin").classList.toggle("glow",so()),H("achDotT").classList.toggle("hidden",!Ph()),H("tLvl").textContent="Lv "+f.S.hlvl+(f.S.crowns?" \xB7 \u{1F451}"+f.S.crowns:""),H("tPower").textContent="\u2694 "+Je(kh()+f.S.hlvl*10)}var bh=i=>{i=Math.floor(i);let e=Math.floor(i/3600),t=Math.floor(i%3600/60);return e?`${e}h ${t}m`:`${t}m ${i%60}s`},ph="gear";function zi(){document.querySelectorAll("#sHero .tab").forEach(n=>n.classList.toggle("on",n.dataset.t===ph));let i=f.S,e=f.B,t=H("heroBody");if(ph==="gear"){let n='<div class="slots">'+vs.map(r=>{let a=i.inv.find(o=>o.id===i.eq[r.id]);return`<div class="slot" data-id="${a?a.id:""}" style="${a?"border-color:"+En[a.r].col:""}"><div class="si">${r.icon}</div><div class="sn">${a?a.name:r.name}</div></div>`}).join("")+"</div>";n+=`<div class="invHead"><b>Bag ${i.inv.length}/60</b><button class="mini" id="salvJunk">\u267B Salvage common/uncommon</button></div><div class="inv">`,n+=i.inv.slice().sort((r,a)=>a.r-r.r||Gi(a)-Gi(r)).map(r=>`<div class="it ${i.eq[r.slot]===r.id?"eq":""}" data-id="${r.id}" style="border-color:${En[r.r].col};background:linear-gradient(180deg,${En[r.r].col}33,rgba(0,0,0,.3))"><span>${vs.find(a=>a.id===r.slot).icon}</span><small>${En[r.r].name[0]}</small></div>`).join("")+"</div>",i.inv.length||(n+='<div class="sub">Loot drops from carrots, bosses and chests. Rarer items glow with a light beam.</div>'),t.innerHTML=n,t.querySelectorAll("[data-id]").forEach(r=>r.onclick=()=>{r.dataset.id&&VS(r.dataset.id)});let s=H("salvJunk");s&&(s.onclick=()=>{let r=zh();kt(`\u267B Salvaged ${r.n} items for ${Je(r.v)} coins`),zi()})}else if(ph==="skills"){let n=`<div class="spLine">Skill points: <b>${i.sp}</b> &nbsp;\xB7&nbsp; Hero level ${i.hlvl}<button class="mini" id="skReset">Reset</button></div><div class="trees">`;for(let s of["Ranger","Warrior","Lord"]){n+=`<div class="tree"><h4>${s} <small>${io(s)}</small></h4>`;for(let r of Dr.filter(a=>a.tree===s)){let a=kr(r.id),o=gl(r),l=r.req&&io(s)<r.req;n+=`<button class="skill ${o?"can":""} ${l?"lock":""} ${a>=r.max?"max":""}" data-s="${r.id}"><span class="ski">${l?"\u{1F512}":r.icon}</span><b>${r.name}</b><small>${r.desc}</small><em>${a}/${r.max}</em></button>`}n+="</div>"}t.innerHTML=n+"</div>",t.querySelectorAll("[data-s]").forEach(s=>s.onclick=()=>{Bh(s.dataset.s)&&(qe("level"),zi())}),H("skReset").onclick=()=>{Oh(),zi()}}else{let n=si(),s=qt(),r=ri(),a=[["Weapon",n.name+" +"+n.sub],["Damage",Je(n.dmg)],["Fire rate",n.rate.toFixed(1)+"/s"],["Crit",e.crit.toFixed(0)+"% \xB7 x"+(1+e.critD/100).toFixed(1)],["Health",Je(s.maxhp)],["Speed",s.spd.toFixed(1)],["Magnet",s.mag.toFixed(0)],["Army",r.count?r.count+" "+ei[r.tier].name:"None"],["Coin bonus","+"+(e.coin||0).toFixed(0)+"%"],["Tower bonus","+"+(e.tdmg||0).toFixed(0)+"%"],["Loot luck","+"+(e.luck||0).toFixed(0)+"%"],["Cooldowns","-"+(e.cdr||0).toFixed(0)+"%"],["Carrots smashed",i.st.kills.toLocaleString("en")],["Best combo",i.st.bestCombo],["Bosses",i.st.bosses],["Raids survived",i.st.raids],["Chests",i.st.chests],["Loot found",i.st.loot||0],["Play time",bh(i.time)],["Kingdom",(rn()*100).toFixed(1)+"%"]];t.innerHTML=`<div class="statsGrid">${a.map(o=>`<div><span>${o[0]}</span><b>${o[1]}</b></div>`).join("")}</div>`}}function VS(i){let e=f.S.inv.find(r=>r.id===i);if(!e)return;let t=En[e.r],n=f.S.eq[e.slot]===e.id,s=f.S.inv.find(r=>r.id===f.S.eq[e.slot]);H("itemBody").innerHTML=`<div class="itemCard" style="border-color:${t.col}"><div class="big">${vs.find(r=>r.id===e.slot).icon}</div><div style="color:${t.col};font-weight:900">${t.name} \xB7 Item level ${e.lvl}</div><h3>${e.name}</h3>${Object.keys(e.st).map(r=>`<div class="afx">+${e.st[r]}% ${nr[r].name}</div>`).join("")}${s&&!n?`<div class="cmp">Score ${Gi(e).toFixed(1)} vs equipped ${Gi(s).toFixed(1)}</div>`:""}</div>`,H("itEquip").classList.toggle("hidden",n),H("itEquip").onclick=()=>{Nh(i),qe("level"),Kt("sHero",il==="sHero"?"play":il),zi()},H("itSalv").textContent="\u267B Salvage (+"+Je(no(e))+")",H("itSalv").onclick=()=>{ml(i),Kt("sHero","play"),zi()},H("itBack").onclick=()=>{Kt("sHero","play"),zi()},Kt("sItem","sHero")}var Qo="deals";function el(){document.querySelectorAll("#sShop .tab").forEach(n=>n.classList.toggle("on",n.dataset.t===Qo));let i=Gh(),e=Math.floor(i/36e5),t=Math.floor(i%36e5/6e4);H("dealTimer").textContent=Qo==="deals"?`Limited deals refresh in ${e}h ${t}m`:Qo==="coins"?"Coin packs grow with your kingdom":"",H("shopList").innerHTML=ol.filter(n=>n.tab===Qo).map(n=>{let s=n.once&&f.S.shop[n.id],r=n.timed&&f.S.shop[n.id]===Math.floor(Date.now()/(6*3600*1e3)),a=n.coinMin?` (\u2248${Je(jt()*60*n.coinMin)} \u{1FA99})`:"",o=s?"OWNED":r?"BOUGHT":n.gemCost?"\u{1F48E} "+Je(n.gemCost):`<s>${n.price}</s> FREE`;return`<div class="sitem ${n.tag?"tagged":""}">${n.tag?`<div class="tag">${n.tag}</div>`:""}<div class="sic">${n.icon}</div><div class="sinf"><b>${n.name}</b><small>${n.desc}${a}</small></div><button data-b="${n.id}" ${s||r?"disabled":""}>${o}</button></div>`}).join(""),H("shopList").querySelectorAll("[data-b]").forEach(n=>n.onclick=()=>{let s=Wh(n.dataset.b);s&&s.ok?(qe("big"),kt("\u{1F6D2} "+s.msg)):s&&kt("\u26A0 "+s.msg),el(),ki()})}function ch(){let i=Fr();H("dailyGrid").innerHTML=al.map((e,t)=>{let n=t<i.day||i.claimed&&t===i.day,s=t===i.day&&!i.claimed,r=e.coins?Je(jt()*60*e.coins)+" \u{1FA99}":e.gems?e.gems+" \u{1F48E}"+(e.item?"<br>+ Epic gear":""):e.spins+" spins";return`<div class="day ${n?"got":""} ${s?"cur":""} ${t===6?"d7":""}"><b>Day ${t+1}</b><div>${t===6?"\u{1F451}":e.gems?"\u{1F48E}":e.spins?"\u{1F3A1}":"\u{1FA99}"}</div><small>${r}</small>${n?"<em>\u2713</em>":""}</div>`}).join(""),H("claimDaily").disabled=i.claimed,H("claimDaily").textContent=i.claimed?"Come back tomorrow!":"Claim Day "+(i.day+1)}var mh=0,gh=!1;function Ng(){let i=H("wheel"),e=i.getContext("2d"),t=i.width,n=t/2-6,s=ir.length;e.clearRect(0,0,t,t),e.save(),e.translate(t/2,t/2),e.rotate(mh),ir.forEach((r,a)=>{let o=a/s*Math.PI*2,l=(a+1)/s*Math.PI*2;e.beginPath(),e.moveTo(0,0),e.arc(0,0,n,o,l),e.closePath(),e.fillStyle=r.col,e.fill(),e.strokeStyle="#fff",e.lineWidth=3,e.stroke(),e.save(),e.rotate((o+l)/2),e.fillStyle="#1a1020",e.font="900 15px system-ui",e.textAlign="right",e.fillText(r.label,n-12,5),e.restore()}),e.restore(),e.beginPath(),e.arc(t/2,t/2,22,0,7),e.fillStyle="#fff",e.fill(),e.font="20px sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText("\u{1F955}",t/2,t/2+1)}function tl(){Ng();let i=so();H("spinInfo").textContent=`Tokens: ${f.S.spin.tokens} \xB7 ${f.S.spin.lastFree!==GS()?"Free spin ready!":"Free spin used today"}`,H("spinBtn").disabled=!i||gh}var GS=()=>{let i=new Date;return i.getFullYear()*1e4+(i.getMonth()+1)*100+i.getDate()};function WS(){if(gh)return;let i=Vh();if(!i)return;gh=!0,tl();let e=ir.length,t=-Math.PI/2-(i.idx+.5)/e*Math.PI*2,n=mh,s=t-Math.PI*2*6-(n-t)%(Math.PI*2),r=performance.now(),a=3800,o=-1,l=c=>{let h=Math.min(1,(c-r)/a),d=1-Math.pow(1-h,4);mh=n+(s-n)*d,Ng();let u=Math.floor(((-mh-Math.PI/2)%(Math.PI*2)+Math.PI*4)%(Math.PI*2)/(Math.PI*2)*e);u!==o&&(o=u,qe("tick")),h<1?requestAnimationFrame(l):(gh=!1,qe("big"),H("spinInfo").textContent="\u{1F389} You won: "+i.got,setTimeout(tl,1600),ki())};requestAnimationFrame(l)}function Eg(){document.querySelectorAll("[data-q]").forEach(i=>i.classList.toggle("on",i.dataset.q===dt.quality)),H("volMusic").value=dt.music*100,H("volSfx").value=dt.sfx*100,H("tAim").checked=dt.manualAim,H("tEquip").checked=dt.autoEquip,H("tIntro").checked=dt.intro,H("codeMsg").textContent=""}function XS(){ft="over";let i=Ir();H("defeatSub").textContent=i?`Your last checkpoint: ${wn[i.ring||1].name}, hero level ${i.hlvl||1}, ${bh(i.time||0)} played.`:"No checkpoint yet. You will start a new kingdom.",setTimeout(()=>Kt("sDefeat"),1200)}function qa(i){_l(i),Object.assign(f.S.set,{manualAim:dt.manualAim,autoEquip:dt.autoEquip}),ep(),jo=-1,Qs=null,H("raidWarn").classList.remove("show"),js("calm"),ft="play",Pr(),yh=0,i||er(!1);let e=Xh();e&&(H("offTxt").textContent=`You were away for ${bh(e.secs)}. Your gold mines earned:`,H("offCoins").textContent=Je(e.coins)+" \u{1FA99}",up=e.coins,Kt("sOffline","play")),zg(),ki(),!i&&!e&&setTimeout(()=>{ft==="play"&&mp(zr())},1500)}var up=0;function zg(){H("aimHint").classList.toggle("hidden",!dt.manualAim)}function qS(){let i=(o,l)=>H(o).addEventListener("click",c=>{Ko(),l(c)});i("continueBtn",()=>qa(Ir())),i("newBtn",()=>{Ir()?Kt("sNew","sTitle"):qa(null)}),i("newYes",()=>qa(null)),i("newNo",()=>Kt("sTitle"));for(let[o,l,c]of[["tDaily","sDaily",ch],["tSpin","sSpin",tl],["tShop","sShop",el],["tHero","sHero",zi],["tSettings","sSettings",Eg],["tColl","sColl",nl],["tAch","sAch",dp],["tPass","sPass",xh],["mColl","sColl",nl],["mAch","sAch",dp],["mPass","sPass",xh],["mPrestige","sPrestige",YS],["hShop","sShop",el],["hHero","sHero",zi],["hDaily","sDaily",ch],["hSpin","sSpin",tl],["mShop","sShop",el],["mHero","sHero",zi],["mDaily","sDaily",ch],["mSpin","sSpin",tl],["mSettings","sSettings",Eg],["mHelp","sHelp",null]])i(o,()=>{let h=ft==="title"?"sTitle":o[0]==="h"?"play":"sMenu";Kt(l,h),c&&c()});document.querySelectorAll(".backBtn").forEach(o=>o.addEventListener("click",()=>{Ko(),hp()})),i("menuBtn",()=>Kt("sMenu","play")),i("resumeBtn",Pr);let e=()=>{_h()?er(!0):kt("\u26A0 Can't save during a raid or when the castle is badly damaged")};i("saveBtn",e),i("mSave",e),i("mQuit",()=>{_h()&&er(!1),ft="title",js("calm"),Kt("sTitle")}),i("loadCk",()=>qa(Ir())),i("victoryOk",Pr),i("dlgOk",()=>hp()),H("kingTalk").onclick=()=>H("kingTalk").classList.remove("show"),H("storyCard").onclick=()=>mp(zr()),i("passPrem",()=>{or().prem=!0,qe("big"),kt("\u{1F451} Premium Royal Pass unlocked!"),xh()}),i("presGo",()=>{if(!Dh())return;let o=Bp();try{localStorage.setItem(vh,JSON.stringify(o))}catch{}qa(o),Ni("\u{1F451}","KINGDOM ASCENDED!","Crowns: "+f.S.crowns+". Rebuild stronger than ever!")}),document.querySelectorAll("#sColl .tab").forEach(o=>o.onclick=()=>{bn=o.dataset.t,nl()}),i("claimDaily",()=>{let o=Hh();o&&(qe("big"),kt("\u{1F381} Day "+(o.day+1)+": "+o.got.join(", ")),ch(),ki())}),i("spinBtn",WS),i("offOk",()=>{f.S.coins+=up,qe("coin"),Pr()}),i("offX2",()=>{f.S.coins+=up*2,qe("big"),Pr()}),document.querySelectorAll("#sHero .tab").forEach(o=>o.onclick=()=>{ph=o.dataset.t,zi()}),document.querySelectorAll("#sShop .tab").forEach(o=>o.onclick=()=>{Qo=o.dataset.t,el()}),document.querySelectorAll("[data-q]").forEach(o=>o.onclick=()=>{dt.quality!==o.dataset.q&&(dt.quality=o.dataset.q,Wa(),f.S&&ft!=="title"&&er(!1),kt("Restarting with "+o.dataset.q+" graphics\u2026"),setTimeout(()=>location.reload(),600))}),H("volMusic").oninput=o=>{dt.music=o.target.value/100,Wa()},H("volSfx").oninput=o=>{dt.sfx=o.target.value/100,Wa()},H("tAim").onchange=o=>{dt.manualAim=o.target.checked,Wa(),zg()},H("tEquip").onchange=o=>{dt.autoEquip=o.target.checked,Wa()},H("tIntro").onchange=o=>{dt.intro=o.target.checked,Wa()},i("codeGo",()=>{let o=nu(H("codeIn").value);H("codeMsg").textContent=o.msg,H("codeMsg").className=o.ok?"ok":"bad",o.ok&&(qe("big"),ki())}),H("codeIn").addEventListener("keydown",o=>{o.key==="Enter"&&H("codeGo").click()}),i("resetBtn",()=>{if(Tg){try{localStorage.removeItem(vh)}catch{}location.reload()}else Tg=!0,H("resetBtn").textContent="Tap again to delete everything"});for(let o of Ug)H("ab_"+o).addEventListener("pointerdown",l=>{l.stopPropagation(),l.preventDefault(),Ko(),ft==="play"&&cr(o)});let t=H("c"),n={id:null,ox:0,oy:0},s={id:null,ox:0,oy:0};t.addEventListener("pointerdown",o=>{if(Ko(),ft==="play"){if(dt.manualAim&&o.clientX>innerWidth*.5&&s.id===null){s.id=o.pointerId,s.ox=o.clientX,s.oy=o.clientY;try{t.setPointerCapture(o.pointerId)}catch{}hh("joyA",s.ox,s.oy,0,0);return}if(n.id===null){n.id=o.pointerId,n.ox=o.clientX,n.oy=o.clientY;try{t.setPointerCapture(o.pointerId)}catch{}hh("joy",n.ox,n.oy,0,0)}}}),t.addEventListener("pointermove",o=>{let l=o.pointerId===n.id?n:o.pointerId===s.id?s:null;if(!l)return;let c=o.clientX-l.ox,h=o.clientY-l.oy,d=Math.hypot(c,h),u=60;d>u&&(l.ox+=c/d*(d-u),l.oy+=h/d*(d-u),c=o.clientX-l.ox,h=o.clientY-l.oy);let p=c/u,g=h/u;Math.hypot(p,g)<.12&&(p=g=0),l===n?(f.joy.x=p,f.joy.z=g,hh("joy",l.ox,l.oy,c,h)):(f.aimStick.x=p,f.aimStick.z=g,hh("joyA",l.ox,l.oy,c,h))});let r=o=>{o.pointerId===n.id&&(n.id=null,f.joy.x=f.joy.z=0,H("joy").style.display="none"),o.pointerId===s.id&&(s.id=null,f.aimStick.x=f.aimStick.z=0,H("joyA").style.display="none")};t.addEventListener("pointerup",r),t.addEventListener("pointercancel",r);let a={};addEventListener("keydown",o=>{a[o.key.toLowerCase()]=!0,ft==="play"&&(o.key===" "&&cr("storm"),o.key==="q"&&cr("charge"),o.key==="e"&&cr("slam"),o.key==="r"&&cr("cry")),o.key==="Escape"&&window.__onBack()}),addEventListener("keyup",o=>{a[o.key.toLowerCase()]=!1}),setInterval(()=>{if(n.id!==null||!f.S)return;let o=0,l=0;(a.a||a.arrowleft)&&o--,(a.d||a.arrowright)&&o++,(a.w||a.arrowup)&&l--,(a.s||a.arrowdown)&&l++,Object.keys(a).length&&(f.joy.x=o,f.joy.z=l)},30),addEventListener("resize",Jf),document.addEventListener("visibilitychange",()=>{document.hidden&&window.__appPause()}),addEventListener("contextmenu",o=>o.preventDefault())}var Tg=!1;function hh(i,e,t,n,s){let r=H(i);r.style.display="block",r.style.transform=`translate(${e}px,${t}px)`,r.querySelector(".knob").style.transform=`translate(${n}px,${s}px)`}window.__onBack=function(){if(ft==="play")return Kt("sMenu","play"),!0;let i=pp.find(e=>!H(e).classList.contains("hidden"));return ft==="paused"?(i==="sDefeat"||(i==="sMenu"?Pr():hp()),!0):i&&i!=="sTitle"?(Kt("sTitle"),!0):!1};window.__appPause=function(){ft==="play"&&Kt("sMenu","play"),f.S&&_h()&&ft!=="title"&&ft!=="boot"&&er(!1)};var bn="pet";function nl(){document.querySelectorAll("#sColl .tab").forEach(a=>a.classList.toggle("on",a.dataset.t===bn));let i=f.S,e=bn==="pet"?Ln:bn==="mount"?sr:bn==="skin"?Oi:rr,t=bn==="pet"?i.pets:bn==="mount"?i.mounts:bn==="skin"?i.skins:i.tskins,n=bn==="pet"?i.pet:bn==="mount"?i.mount:bn==="skin"?i.skin:i.tskin,s="";if(bn==="pet"&&i.pet){let a=i.petLv[i.pet]||1;s+=`<div class="sub">${Ln[i.pet].icon} ${Ln[i.pet].name} level ${a}/10 ${a<10?`<button class="mini" id="petUp">\u2B06 Level up \u{1F48E}${Lh(a)}</button>`:""}</div>`}for(let a in e){let o=e[a],l=t.includes(a),c=n===a,h=o.icon||(bn==="skin"?"\u{1F6E1}\uFE0F":"\u{1F3F0}"),d=c?"EQUIPPED":l?"Equip":o.cost<0?"Royal Pass":"\u{1F48E} "+Je(o.cost);s+=`<div class="coll ${c?"on":""}"><div class="ci">${h}</div><div class="cn"><b>${o.name}</b><small>${o.desc||(bn==="skin"?"Armor colors for your knight":"New look for all your towers")}</small></div><button data-c="${a}" ${c||o.cost<0&&!l?"disabled":""}>${d}</button></div>`}H("collList").innerHTML=s,H("collList").querySelectorAll("[data-c]").forEach(a=>a.onclick=()=>{let o=Ih(bn,a.dataset.c);kt(o.ok?"\u2705 "+o.msg:"\u26A0 "+o.msg,!0),o.ok&&qe("level"),nl(),ki()});let r=H("petUp");r&&(r.onclick=()=>{Fp()?(qe("level"),nl(),ki()):kt("\u26A0 Not enough gems",!0)})}function dp(){let i=xi.filter(Hi).length;H("achSum").textContent=`${i} / ${xi.length} trophies \xB7 ${Ph()} rewards to claim`;let e=xi.slice().sort((t,n)=>(f.S.ach[t.id]?2:Hi(t)?0:1)-(f.S.ach[n.id]?2:Hi(n)?0:1));H("achList").innerHTML=e.map(t=>{let n=Hi(t),s=f.S.ach[t.id],r=Ch(t.stat);return`<div class="ach ${n?"done":""} ${s?"claimed":""}"><div class="ai">${t.icon}</div><div class="an"><b>${t.name}</b><small>${t.desc} \xB7 ${Je(Math.min(r,t.n))}/${Je(t.n)}</small></div>${n&&!s?`<button data-a="${t.id}">+${t.gems}\u{1F48E}</button>`:s?"\u2713":`<small>+${t.gems}\u{1F48E}</small>`}</div>`}).join(""),H("achList").querySelectorAll("[data-a]").forEach(t=>t.onclick=()=>{kp(t.dataset.a)&&(qe("coin"),dp(),ki())})}function Ag(i){if(!i)return"";let e=[];return i.coinMin&&e.push("\u{1FA99} "+Je(jt()*60*i.coinMin)),i.gems&&e.push("\u{1F48E} "+i.gems),i.spins&&e.push("\u{1F3A1} "+i.spins),i.item!==void 0&&e.push(["","","Rare","Epic","Legendary"][i.item]+" gear"),i.skin&&e.push("\u{1F455} "+Oi[i.skin].name),e.join("<br>")}function xh(){let i=or(),e=Nr();H("passSum").textContent=`Tier ${e} / ${Ur} \xB7 Season ends in ${Np()} days \xB7 earn XP from kills, quests, raids, dungeons`,H("passFill").style.width=(e>=Ur?100:i.xp%Qa/Qa*100)+"%",H("passPrem").classList.toggle("hidden",i.prem),H("passList").innerHTML='<div class="ptier"><span></span><b>FREE</b><b>\u{1F451} PREMIUM</b></div>'+eo.map(t=>{let n=t.t<=e,s=i.cf.includes(t.t),r=i.cp.includes(t.t);return`<div class="ptier"><b>${t.t}</b><div class="pr ${s?"got":n?"ok":"lock"}" data-p="${t.t}" data-m="0">${Ag(t.free)}${s?" \u2713":""}</div><div class="pr prem ${r?"got":n&&i.prem?"ok":"lock"}" data-p="${t.t}" data-m="1">${Ag(t.prem)}${r?" \u2713":i.prem?"":" \u{1F512}"}</div></div>`}).join(""),H("passList").querySelectorAll("[data-p]").forEach(t=>t.onclick=()=>{let n=zp(+t.dataset.p,t.dataset.m==="1");n&&(qe("big"),kt("\u{1F396}\uFE0F "+n.join(", ")),xh(),ki())})}function YS(){let i=Dh();H("presGo").disabled=!i,H("presTxt").innerHTML=i?`Rebuild your kingdom from the start with royal power.<br><br>You gain <b style="color:#ffd23a">+${Uh()} \u{1F451} Crowns</b> (each gives +5% damage, coins, towers and army).<br>You keep: gems, gear, hero level, skills, pets, mounts, skins, trophies and perks.<br>Carrots get 35% tougher each time.<br><br>Crowns now: ${f.S.crowns}`:"Defeat the Carrot King or reach 85% kingdom progress to ascend. Each ascension gives permanent \u{1F451} Crowns."}var Rg=null;function mp(i){i&&(H("ktTxt").textContent=i.d,H("ktTask").textContent="\u{1F4DC} "+i.t,H("kingTalk").classList.add("show"),H("tip").classList.remove("show"),clearTimeout(Rg),Rg=setTimeout(()=>H("kingTalk").classList.remove("show"),9e3))}var fp=performance.now(),Cg=0,Pg=!1;function kg(i){let e=Math.min(.05,(i-fp)/1e3);if(fp=i,Cg+=e,ft==="play"){let n=e>.034?2:1;for(let s=0;s<n;s++)tu(e/n);yh+=e,yh>180&&_h()&&er(!1),f.paying>0&&Math.random()<.5&&qe("pay")}else ft==="title"&&(f.tod=(f.tod+e/300)%1);let t=f.events.splice(0);dl(),fg(t),zS(t),pg(e,Cg,ft==="title"?"title":"play"),ft!=="title"?(BS(e),HS()):Dg(e),requestAnimationFrame(kg)}function $S(){try{_l(Ir()),Object.assign(f.S.set,{manualAim:dt.manualAim,autoEquip:dt.autoEquip}),ug(H("c"),dt.quality),qS(),H("loading").classList.add("hidden");let i=()=>{ft="title",Kt("sTitle"),Pg||(Pg=!0,fp=performance.now(),requestAnimationFrame(kg))};dt.intro?(ft="boot",H("introTap").onclick=()=>{Ko(),H("introTap").classList.add("hidden"),gg(Xs,Va.bloom,i)},H("introTap").classList.remove("hidden")):i()}catch(i){throw H("loading").textContent="Error: "+i.message,i}}window.__AC={G:f,L:su,SY:qh,get mode(){return ft},set mode(i){ft=i},startFrom:qa,checkpoint:er,loadSave:Ir,showScreen:Kt,SET:dt};$S();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
