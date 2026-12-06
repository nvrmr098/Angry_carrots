(()=>{var qx=Object.defineProperty;var $p=(i,e)=>{for(var t in e)qx(i,t,{get:e[t],enumerable:!0})};var We=[0,72,120,172,228,288,352,420,492],nn=8,Zt=492,Zp=17,Ot=33,Dn=[null,{name:"Royal Meadow",c1:8175694,c2:6268988,deco:["tree","tree","bush","flowers","birch","rock"]},{name:"Whispering Woods",c1:5216832,c2:4031026,deco:["pine","pine","tree","mushroom","log","fern","pine"]},{name:"Golden Fields",c1:14073948,c2:12559686,deco:["wheat","hay","tree","wheat","pumpkin","autumn"]},{name:"Sunscorch Dunes",c1:15321482,c2:14003561,deco:["cactus","rock","cactus","bones","palm"]},{name:"Frostpeak Tundra",c1:15266039,c2:13228262,deco:["snowpine","snowpine","iceRock","snowpine","stump"]},{name:"Murkroot Swamp",c1:6453834,c2:4939577,deco:["deadtree","mushroom","bush","deadtree","reeds","reeds"]},{name:"Crystal Caverns",c1:7170728,c2:5657484,deco:["crystal","rock","crystal","obsidian"]},{name:"Carrot Volcano",c1:6244930,c2:4601136,deco:["lavaRock","rock","lavaRock","obsidian"]}],Ni={grunt:{name:"Carrot",hp:20,spd:5.2,dmg:4,coin:3,sz:1,ring:1,w:8,col:16747050},runner:{name:"Baby Carrot",hp:11,spd:9.5,dmg:3,coin:2,sz:.75,ring:1,w:4,col:16752704},brute:{name:"Giant Carrot",hp:110,spd:3.4,dmg:12,coin:12,sz:1.7,ring:2,w:1.5,col:15755802,helmet:!0},spitter:{name:"Seed Spitter",hp:26,spd:4.6,dmg:5,coin:6,sz:1,ring:3,w:2,col:15239738,ranged:18},flyer:{name:"Copter Carrot",hp:18,spd:7,dmg:4,coin:5,sz:.9,ring:3,w:2,col:16757322,air:!0},shield:{name:"Potato Guard",hp:50,spd:4.4,dmg:6,coin:7,sz:1.15,ring:4,w:2,col:14184478,armor:.5},healer:{name:"Purple Healer",hp:36,spd:4.6,dmg:3,coin:9,sz:1,ring:5,w:1,col:10902230,heal:!0},bomber:{name:"Bomb Carrot",hp:30,spd:6.6,dmg:20,coin:8,sz:1.05,ring:5,w:1.5,col:16734778,bomb:!0},splitter:{name:"Carrot Bunch",hp:60,spd:4.2,dmg:6,coin:8,sz:1.3,ring:6,w:1.2,col:16751162,split:!0},ram:{name:"Ram Carrot",hp:160,spd:3.3,dmg:14,coin:14,sz:1.5,ring:2,w:.9,col:12604954,helmet:!0,siege:3},golem:{name:"Root Golem",hp:400,spd:2.6,dmg:30,coin:40,sz:2.4,ring:7,w:.4,col:12079130,helmet:!0,siege:2},boss:{name:"Raid Boss",hp:1500,spd:2.8,dmg:40,coin:250,sz:3.2,ring:99,w:0,col:14696474,boss:!0,siege:3},king:{name:"The Carrot King",hp:3e4,spd:2,dmg:80,coin:5e3,sz:4.8,ring:99,w:0,col:12595210,boss:!0,king:!0}},qh=Object.keys(Ni),Qn={archer:{name:"Archer Tower",icon:"\u{1F3F9}",dmg:8,rate:1.5,range:23,ring:1,col:3832831,air:!0},cannon:{name:"Cannon Tower",icon:"\u{1F4A3}",dmg:30,rate:.6,range:22,ring:2,col:5923184,splash:7},frost:{name:"Frost Spire",icon:"\u2744\uFE0F",dmg:6,rate:1.2,range:20,ring:3,col:6280191,air:!0,slow:.5,splash:6},flame:{name:"Flame Tower",icon:"\u{1F525}",dmg:5,rate:8,range:16,ring:4,col:16738858,air:!0,burn:6},tesla:{name:"Tesla Coil",icon:"\u26A1",dmg:28,rate:1,range:22,ring:5,col:16769354,air:!0,chain:4},mortar:{name:"Mortar",icon:"\u{1F386}",dmg:90,rate:.35,range:38,ring:6,col:9071178,splash:11},laser:{name:"Laser Tower",icon:"\u{1F506}",dmg:45,rate:3,range:28,ring:7,col:16726696,air:!0},missile:{name:"Missile Battery",icon:"\u{1F680}",dmg:70,rate:1.2,range:36,ring:8,col:13687016,air:!0,splash:8,multi:3}},Jr=["archer","cannon","frost","flame","tesla","mortar","laser","missile"],_o=[{name:"Longbow",icon:"\u{1F3F9}",dmg:7,rate:2.2,k:"arrow",spd:60,range:26},{name:"Crossbow",icon:"\u{1F3AF}",dmg:14,rate:2,k:"bolt",spd:75,range:28,pierce:1},{name:"Musket",icon:"\u{1F52B}",dmg:42,rate:1.2,k:"bullet",spd:95,range:30},{name:"Twin Pistols",icon:"\u{1F52B}",dmg:22,rate:5,k:"bullet",spd:95,range:28},{name:"Shotgun",icon:"\u{1F4A5}",dmg:15,rate:1.7,k:"pellet",spd:80,range:22,pellets:7},{name:"Minigun",icon:"\u2699\uFE0F",dmg:14,rate:14,k:"bullet",spd:100,range:30},{name:"Rocket Launcher",icon:"\u{1F680}",dmg:120,rate:1.1,k:"rocket",spd:42,range:34,splash:8},{name:"Plasma Laser",icon:"\u{1F506}",dmg:60,rate:6,k:"laser",range:38}],fi=[{name:"Spearmen",hp:60,dmg:7,rate:1.2,range:0,col:3828440,weapon:"spear"},{name:"Archers",hp:55,dmg:9,rate:1.1,range:21,col:3054170,weapon:"bow"},{name:"Knights",hp:180,dmg:26,rate:1.1,range:0,col:9083568,weapon:"sword"},{name:"Musketeers",hp:140,dmg:40,rate:.9,range:25,col:11549242,weapon:"musket"},{name:"Riflemen",hp:220,dmg:30,rate:2.5,range:28,col:4868698,weapon:"rifle"}],Mo={tower:{max:10,base:40,g:1.4},mine:{max:10,base:70,g:1.42,name:"Gold Mine",icon:"\u26CF\uFE0F"},armory:{max:39,base:45,g:1.235,name:"Armory",icon:"\u{1F52B}"},barracks:{max:30,base:60,g:1.29,name:"Barracks",icon:"\u2694\uFE0F"},stable:{max:10,base:90,g:1.8,name:"Royal Stable",icon:"\u{1F40E}"},smith:{max:15,base:70,g:1.52,name:"Blacksmith",icon:"\u{1F6E1}\uFE0F"},castle:{max:10,base:120,g:1.8,name:"Castle Walls",icon:"\u{1F3F0}"},shrine:{max:10,base:150,g:1.75,name:"Storm Shrine",icon:"\u26A1"},fence:{max:10,base:100,g:1.55,name:"Palisade Walls",icon:"\u{1F9F1}"},traps:{max:10,base:90,g:1.6,name:"Spring Traps",icon:"\u{1FAA4}"},bombs:{max:10,base:130,g:1.62,name:"Bomb Field",icon:"\u{1F4A3}"},expand:{max:1,name:"Expand Kingdom",icon:"\u{1F6A9}"},king:{max:1,name:"Carrot King's Throne",icon:"\u{1F451}"}},Kp=[0,0,900,4800,16e3,4e4,85e3,16e4,28e4],Jp=[{id:"hdmg",name:"Sharpshooter",desc:"+10% hero damage",max:10,icon:"\u{1F3AF}"},{id:"gold",name:"Golden Touch",desc:"+10% coins from everything",max:10,icon:"\u{1FA99}"},{id:"tdmg",name:"Master Builders",desc:"+10% tower damage",max:10,icon:"\u{1F5FC}"},{id:"army",name:"Veteran Army",desc:"+10% army damage and health",max:10,icon:"\u2694\uFE0F"},{id:"spd",name:"Swift Saddle",desc:"+5% riding speed",max:5,icon:"\u{1F40E}"},{id:"fort",name:"Fortress",desc:"+15% castle health",max:5,icon:"\u{1F3F0}"},{id:"mag",name:"Gem Magnet",desc:"+20% coin pickup range",max:5,icon:"\u{1F9F2}"},{id:"storm",name:"Storm Lord",desc:"-6% storm cooldown",max:5,icon:"\u{1F329}\uFE0F"}],jp=i=>Math.round(12*Math.pow(1.45,i)),Qp={xylof:{coins:5e8,msg:"+500,000,000 coins!"},plof:{gems:5e3,msg:"+5,000 gems!"},gamer:{coins:1e6,msg:"+1,000,000 coins!"}},jr=300,Yh=.68,Ln=[{name:"Common",col:"#c8ccd4",hex:13159636,mult:1,affixes:1,w:60},{name:"Uncommon",col:"#5fe36a",hex:6284138,mult:1.6,affixes:2,w:26},{name:"Rare",col:"#4aa8ff",hex:4892927,mult:2.5,affixes:2,w:10},{name:"Epic",col:"#c070ff",hex:12611839,mult:3.8,affixes:3,w:3.4},{name:"Legendary",col:"#ffa531",hex:16753969,mult:6,affixes:4,w:.6}],Ns=[{id:"helm",name:"Helmet",icon:"\u26D1\uFE0F",bases:["Iron Helm","Knight Visor","War Crown","Dragon Helm"]},{id:"armor",name:"Armor",icon:"\u{1F6E1}\uFE0F",bases:["Chainmail","Plate Armor","Royal Cuirass","Dragonscale"]},{id:"gloves",name:"Gloves",icon:"\u{1F9E4}",bases:["Leather Gloves","Iron Gauntlets","Archer Bracers"]},{id:"boots",name:"Boots",icon:"\u{1F462}",bases:["Riding Boots","Steel Greaves","Wind Striders"]},{id:"amulet",name:"Amulet",icon:"\u{1F4FF}",bases:["Amulet","Talisman","Pendant"]},{id:"ring",name:"Ring",icon:"\u{1F48D}",bases:["Ring","Signet","Band"]}],xr={dmg:{name:"Damage",v:6,suffix:"of Fury"},rate:{name:"Fire rate",v:4,suffix:"of Haste"},crit:{name:"Crit chance",v:1.5,suffix:"of Precision"},critD:{name:"Crit damage",v:10,suffix:"of Ruin"},hp:{name:"Health",v:8,suffix:"of the Bear"},spd:{name:"Ride speed",v:3,suffix:"of the Wind"},coin:{name:"Coin bonus",v:5,suffix:"of Greed"},mag:{name:"Magnet range",v:6,suffix:"of Pull"},tdmg:{name:"Tower damage",v:6,suffix:"of the Builder"},army:{name:"Army damage",v:6,suffix:"of Command"},xp:{name:"XP gain",v:5,suffix:"of Wisdom"},cdr:{name:"Ability cooldown",v:2.5,suffix:"of Focus"}},Qr=[{id:"sharp",tree:"Ranger",name:"Sharp Eye",icon:"\u{1F3AF}",max:5,desc:"+8% hero damage per rank",st:{dmg:8}},{id:"quick",tree:"Ranger",name:"Quick Hands",icon:"\u26A1",max:5,desc:"+6% fire rate per rank",st:{rate:6}},{id:"critc",tree:"Ranger",name:"Deadly Aim",icon:"\u{1F4A5}",max:5,desc:"+3% crit chance per rank",st:{crit:3}},{id:"critd",tree:"Ranger",name:"Executioner",icon:"\u2620\uFE0F",max:5,desc:"+20% crit damage per rank",st:{critD:20}},{id:"multi",tree:"Ranger",name:"Multishot",icon:"\u{1F3F9}",max:3,desc:"+1 extra projectile per rank",st:{multi:1},req:5},{id:"iron",tree:"Warrior",name:"Iron Hide",icon:"\u{1F6E1}\uFE0F",max:5,desc:"+12% health per rank",st:{hp:12}},{id:"vamp",tree:"Warrior",name:"Vampiric",icon:"\u{1FA78}",max:5,desc:"Heal 1% health per kill per rank",st:{vamp:1}},{id:"chargeM",tree:"Warrior",name:"Lance Master",icon:"\u{1F40E}",max:5,desc:"+30% Charge damage, -0.5s cooldown",st:{chargeD:30}},{id:"slamM",tree:"Warrior",name:"Earthshaker",icon:"\u{1F4A2}",max:5,desc:"+30% Slam damage and bigger radius",st:{slamD:30}},{id:"rage",tree:"Warrior",name:"Battle Rage",icon:"\u{1F624}",max:3,desc:"War Cry lasts +3s per rank",st:{cryT:3},req:5},{id:"cmd",tree:"Lord",name:"Commander",icon:"\u2694\uFE0F",max:5,desc:"+10% army damage per rank",st:{army:10}},{id:"arch",tree:"Lord",name:"Architect",icon:"\u{1F5FC}",max:5,desc:"+8% tower damage per rank",st:{tdmg:8}},{id:"greed",tree:"Lord",name:"Greed",icon:"\u{1FA99}",max:5,desc:"+8% coins per rank",st:{coin:8}},{id:"lucky",tree:"Lord",name:"Lucky Star",icon:"\u{1F340}",max:5,desc:"+20% loot chance per rank",st:{luck:20}},{id:"focus",tree:"Lord",name:"Focus",icon:"\u{1F9D8}",max:3,desc:"-8% ability cooldowns per rank",st:{cdr:8},req:5}],es=[null,{name:"Big Bad Carrot",col:14696474,atk:["slam"]},{name:"Root Warden",col:9067050,atk:["slam","summon"]},{name:"Harvest Reaper",col:14196778,atk:["charge","slam"]},{name:"Dune Spitter",col:15249504,atk:["fan","charge"]},{name:"Frost Carrot",col:8046847,atk:["fan","slam","summon"]},{name:"Swamp Hag",col:8036426,atk:["meteor","summon","fan"]},{name:"Crystal Colossus",col:10517247,atk:["fan","charge","meteor"]},{name:"Magma Carrot",col:16726544,atk:["meteor","slam","fan","charge"]}],e0={charge:{name:"Charge",icon:"\u{1F40E}",cd:6,desc:"Dash forward, trample carrots"},slam:{name:"Leap Slam",icon:"\u{1F4A5}",cd:10,desc:"Jump and smash, stuns carrots"},cry:{name:"War Cry",icon:"\u{1F4EF}",cd:28,desc:"+50% damage for you and your army"},storm:{name:"Arrow Storm",icon:"\u26A1",cd:28,desc:"Rain of arrows around you"}},Rc=[{coins:10,label:"Coins"},{gems:25},{coins:20,label:"Coins"},{spins:2},{coins:40},{gems:75},{gems:150,item:3,label:"Epic gear"}],vr=[{t:"coins",m:5,label:"Coins",col:"#ffc83a"},{t:"gems",v:10,label:"10 \u{1F48E}",col:"#4ad0ff"},{t:"coins",m:15,label:"Big coins",col:"#ff9a3a"},{t:"item",v:2,label:"Rare gear",col:"#4aa8ff"},{t:"gems",v:40,label:"40 \u{1F48E}",col:"#5ae0c0"},{t:"coins",m:40,label:"Huge coins",col:"#ffd23a"},{t:"item",v:3,label:"Epic gear",col:"#c070ff"},{t:"item",v:4,label:"LEGENDARY",col:"#ffa531",w:.3}],Pc=[{id:"starter",tab:"deals",name:"Starter Pack",icon:"\u{1F381}",desc:"500 \u{1F48E} + Epic gear + 30 min of coins",price:"\u20AC0.99",gems:500,coinMin:30,item:3,once:!0,tag:"BEST VALUE"},{id:"deal1",tab:"deals",name:"Knight Bundle",icon:"\u2694\uFE0F",desc:"1,200 \u{1F48E} + Legendary gear",price:"\u20AC4.99",gems:1200,item:4,timed:!0,tag:"LIMITED"},{id:"deal2",tab:"deals",name:"Gold Rush",icon:"\u{1F4B0}",desc:"3 hours of coins + 5 spins",price:"\u20AC2.99",coinMin:180,spins:5,timed:!0,tag:"LIMITED"},{id:"noads",tab:"deals",name:"No Ads",icon:"\u{1F6AB}",desc:"Removes all ads forever",price:"\u20AC2.99",noads:!0,once:!0},{id:"g1",tab:"gems",name:"Pouch of Gems",icon:"\u{1F48E}",desc:"100 gems",price:"\u20AC0.99",gems:100},{id:"g2",tab:"gems",name:"Bag of Gems",icon:"\u{1F48E}",desc:"550 gems",price:"\u20AC4.99",gems:550,tag:"+10%"},{id:"g3",tab:"gems",name:"Box of Gems",icon:"\u{1F48E}",desc:"1,200 gems",price:"\u20AC9.99",gems:1200,tag:"+20%"},{id:"g4",tab:"gems",name:"Chest of Gems",icon:"\u{1F48E}",desc:"2,600 gems",price:"\u20AC19.99",gems:2600,tag:"POPULAR"},{id:"g5",tab:"gems",name:"Vault of Gems",icon:"\u{1F48E}",desc:"7,000 gems",price:"\u20AC49.99",gems:7e3,tag:"+40%"},{id:"g6",tab:"gems",name:"Dragon Hoard",icon:"\u{1F409}",desc:"15,000 gems",price:"\u20AC99.99",gems:15e3,tag:"BEST"},{id:"c1",tab:"coins",name:"Coin Stack",icon:"\u{1FA99}",desc:"10 min of earnings",gemCost:20,coinMin:10},{id:"c2",tab:"coins",name:"Coin Sack",icon:"\u{1F4B0}",desc:"1 hour of earnings",gemCost:100,coinMin:60},{id:"c3",tab:"coins",name:"Coin Cart",icon:"\u{1F6D2}",desc:"4 hours of earnings",gemCost:350,coinMin:240},{id:"c4",tab:"coins",name:"Royal Treasury",icon:"\u{1F3E6}",desc:"12 hours of earnings",gemCost:900,coinMin:720},{id:"i1",tab:"items",name:"Rare Gear Box",icon:"\u{1F4E6}",desc:"Random Rare gear",gemCost:60,item:2},{id:"i2",tab:"items",name:"Epic Gear Box",icon:"\u{1F381}",desc:"Random Epic gear",gemCost:200,item:3},{id:"i3",tab:"items",name:"Legendary Box",icon:"\u{1F451}",desc:"Random Legendary gear",gemCost:650,item:4},{id:"s1",tab:"items",name:"Spin Tokens",icon:"\u{1F3A1}",desc:"5 extra spins",gemCost:50,spins:5}];var Dd={};$p(Dd,{G:()=>d,ROAD_ANG:()=>Y0,abilityCd:()=>Id,abilityMax:()=>Kc,armyInfo:()=>yi,buildDeco:()=>Td,buildPads:()=>q0,buyPerk:()=>Iv,castleStats:()=>_i,clamp:()=>xv,comboCoinMul:()=>$c,comboMul:()=>Z0,damage:()=>Kt,earnRate:()=>Jt,emit:()=>ie,heroStats:()=>sn,initGame:()=>Yc,levelUp:()=>Sd,lv:()=>zn,minRemaining:()=>qc,mineRate:()=>da,newSave:()=>br,onRoad:()=>la,padCost:()=>cs,padMax:()=>Xn,padOf:()=>kc,padVisible:()=>ei,perk:()=>ni,pickType:()=>ta,progress:()=>Ht,query:()=>Wt,questProgress:()=>Zc,rand:()=>Te,redeem:()=>Pd,roadOffset:()=>$0,serialize:()=>wd,spawnChest:()=>na,spawnEnemy:()=>kn,stormStats:()=>ua,threat:()=>Hs,towerStats:()=>Io,update:()=>Rd,useAbility:()=>Sr,useStorm:()=>J0,weapon:()=>vi});function t0(i){return function(){i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var zt={lakes:[],river:[],width:5.5,bridges:[],ready:!1},Bs=[];function Yx(i,e,t,n,s,r){let o=s-t,a=r-n,c=o*o+a*a,l=c?((i-t)*o+(e-n)*a)/c:0;return l=Math.max(0,Math.min(1,l)),Math.hypot(i-t-o*l,e-n-a*l)}var $x=i=>{for(let e=1;e<=nn;e++)if(i<We[e])return e;return nn};function n0(i,e){if(zt.ready)return zt;let t=t0(77777),n=(o,a,c)=>i.some(l=>Math.hypot(l.x-o,l.z-a)<c||Math.hypot(l.dx-o,l.dz-a)<c),s=0;for(;zt.lakes.length<22&&s++<3e3;){let o=t()*Math.PI*2,a=82+t()*(Zt-100),c=Math.cos(o)*a,l=Math.sin(o)*a,h=$x(a),u=(h===6?7:9)+t()*(h===6?8:14);h===4&&t()<.7||n(c,l,u+10)||e(c,l,u+5)||zt.lakes.some(p=>Math.hypot(p.x-c,p.z-l)<p.r+u+26)||zt.lakes.push({x:c,z:l,r:u,frozen:h===5})}let r=zt.lakes.slice().sort((o,a)=>Math.hypot(a.x,a.z)-Math.hypot(o.x,o.z))[0];if(r){for(let a=0;a<60;a++){let c=Math.atan2(r.z,r.x)+(t()-.5)*1.2,l=Math.cos(c)*(Zt+70),h=Math.sin(c)*(Zt+70),u=[],p=120,m=t()*6,f=10+t()*10,v=r.x-l,g=r.z-h,x=Math.hypot(v,g),_=-g/x,w=v/x;for(let y=0;y<=p;y++){let D=y/p,A=(Math.sin(D*11+m)*f+Math.sin(D*27+m*2)*f*.25)*Math.sin(D*Math.PI);u.push({x:l+v*D+_*A,z:h+g*D+w*A})}if(!u.some(y=>n(y.x,y.z,zt.width+8)||Math.hypot(y.x,y.z)<70)){zt.river=u;break}}let o=-99;zt.river.forEach((a,c)=>{if(!(c<1||c>zt.river.length-2)&&e(a.x,a.z,1.5)&&c-o>6){o=c;let l=zt.river[c-1],h=zt.river[c+1];zt.bridges.push({x:a.x,z:a.z,ang:Math.atan2(h.z-l.z,h.x-l.x)})}})}return zt.ready=!0,zt}function bo(i,e){let t=0;for(let s of zt.lakes){let r=i-s.x,o=e-s.z;if(Math.abs(r)>s.r+4||Math.abs(o)>s.r+4)continue;let a=Math.hypot(r,o);a<s.r+3&&(t=Math.max(t,Math.min(1,(s.r+3-a)/5)))}let n=zt.river;if(n.length&&Math.hypot(i,e)>60){let r=zt.width+2;for(let o=0;o<n.length-1;o++){let a=n[o],c=n[o+1];if(a.x-i>16&&c.x-i>16||i-a.x>16&&i-c.x>16||a.z-e>16&&c.z-e>16||e-a.z>16&&e-c.z>16)continue;let l=Yx(i,e,a.x,a.z,c.x,c.z);l<r&&(t=Math.max(t,Math.min(1,(r-l)/4)))}}return t}var Fs={size:512,span:1240,data:null};function i0(){if(Fs.data)return Fs;let i=Fs.size,e=Fs.span,t=new Uint8Array(i*i);for(let n=0;n<i;n++)for(let s=0;s<i;s++){let r=(s+.5)/i*e-e/2,o=(n+.5)/i*e-e/2;t[n*i+s]=Math.round(bo(r,o)*255)}return Fs.data=t,Fs}var Zx=[null,[["windmill",7],["farm",10],["well",3.5],["windmill",7]],[["bigtree",9],["ruin",9],["mushring",7],["bigtree",9],["ruin",9]],[["barn",10],["scarecrow",3],["windmill",7],["scarecrow",3],["barn",10]],[["pyramid",18],["obelisk",4],["oasis",13],["obelisk",4],["pyramid",15]],[["icespire",8],["igloo",6],["frozenstatue",5],["icespire",8],["igloo",6]],[["hut",8],["totem",3.5],["bogtree",8],["hut",8],["totem",3.5]],[["crystalspire",9],["arch",9],["geode",8],["crystalspire",9],["arch",9]],[["volcano",30],["obsidianspire",6],["lavapool",10],["obsidianspire",6],["lavapool",10]]];function s0(i,e){if(Bs.length)return Bs;let t=t0(31337);for(let n=1;n<=nn;n++){let s=n===1?Ot+16:We[n-1]+6,r=We[n]-8,o=Math.PI*(r*r-s*s),a=Zx[n],c=Math.min(a.length*2,Math.max(3,Math.round(o/9e3)));for(let l=0;l<c;l++){let[h,u]=a[l%a.length];for(let p=0;p<80;p++){let m=t()*Math.PI*2,f=s+u+t()*Math.max(1,r-s-u*2),v=Math.cos(m)*f,g=Math.sin(m)*f;if(!i.some(x=>Math.hypot(x.x-v,x.z-g)<u+9||Math.hypot(x.dx-v,x.dz-g)<u+7)&&!(e(v,g,u+3)||bo(v,g)>0)&&!zt.lakes.some(x=>Math.hypot(x.x-v,x.z-g)<x.r+u+3)&&!Bs.some(x=>Math.hypot(x.x-v,x.z-g)<x.rad+u+12)){Bs.push({kind:h,x:v,z:g,rad:u,ring:n,rot:t()*Math.PI*2,seed:Math.floor(t()*1e6)});break}}}}return Bs}function r0(i,e,t){for(let n of Bs)if(Math.abs(n.x-i)<n.rad+t&&Math.abs(n.z-e)<n.rad+t&&Math.hypot(n.x-i,n.z-e)<n.rad+t)return n;return null}var yr=28,pi=Math.PI*2/yr,Kx=[0,7,14,21],a0=30,o0=40,ea=(i,e,t,n)=>(i-t)*(i-t)+(e-n)*(e-n),d0=()=>1+.35*(d.S.prestige||0);function Os(){let i=kc("fence");return i?i.l:0}function Ic(){let i=Math.max(1,Os());return Math.round(140*(1+.7*(i-1))*(1+.3*(d.S.ring-1))*(1+4*Ht())*d0())}function ia(){let i=zn("traps"),e=Hs().hp;return{n:i?Math.min(28,8+2*i):0,dmg:20*e*(.6+.25*Math.max(0,i-1)),cd:Math.max(3.5,7.5-.35*i),r:3.4}}function _r(){let i=zn("bombs"),e=Hs().hp;return{n:i?Math.min(14,4+i):0,dmg:20*e*(2+.6*Math.max(0,i-1)),r:6.5+.35*i,re:Math.max(10,26-1.4*i)}}function Dc(i){return Math.round(400*(1+.5*Math.max(0,i.l-1))*Math.pow(1.45,Math.max(i.ring,d.S.ring-1)-1)*(1+3*Ht())*d0())}function u0(){let i=d.def={segs:[],traps:[],bombs:[],t:0};for(let o=0;o<yr;o++)i.segs.push({i:o,a:o*pi,x:Math.cos(o*pi)*Ot,z:Math.sin(o*pi)*Ot,hp:1,max:1,dead:!1,reT:0,hitT:9,gate:Kx.includes(o)});let e=d.pads.filter(o=>Math.hypot(o.x,o.z)<Ot+8||Math.hypot(o.dx,o.dz)<Ot+8),t=(o,a,c)=>!e.some(l=>Math.hypot(l.x-o,l.z-a)<c+4||Math.hypot(l.dx-o,l.dz-a)<c+3.5)&&Math.hypot(o-5.5,a-18.5)>3,n=o=>{let a=[];for(let c=1;c<o;c*=2)for(let l=0;l<o;l+=c)a.includes(l)||a.push(l);for(let c=0;c<o;c++)a.includes(c)||a.push(c);return a},s=[];for(let o=0;o<40;o++){let a=(o+.5)/40*Math.PI*2,c=Ot-4.2,l=Math.cos(a)*c,h=Math.sin(a)*c;t(l,h,1.6)&&s.push({x:l,z:h})}n(s.length).forEach(o=>i.traps.push(Object.assign(s[o],{cd:0,pop:0})));let r=[];for(let o=0;o<20;o++){let a=(o+.25)/20*Math.PI*2,c=Ot-10.5,l=Math.cos(a)*c,h=Math.sin(a)*c;t(l,h,1.6)&&r.push({x:l,z:h})}n(r.length).forEach(o=>i.bombs.push(Object.assign(r[o],{armed:!0,reT:0}))),Lc(!0)}function Lc(i){let e=d.def;if(!e)return;let t=Ic();for(let n of e.segs){let s=n.max>1?n.hp/n.max:1;n.max=t,n.hp=i||n.dead?n.dead?0:t:Math.max(1,s*t)}for(let n of d.pads)if(n.kind==="tower"){let s=Dc(n),r=n.hpMax?n.hp/n.hpMax:1;n.hpMax=s,i||n.hp===void 0?(n.hp=s,n.down=!1,n.reT=0):n.down||(n.hp=Math.max(1,r*s))}}var Fi=()=>Os()>0,c0=(i,e)=>{let t=Math.atan2(e,i);return(Math.round(t/pi)%yr+yr)%yr};function f0(i,e,t){if(!Fi())return-1;let n=Math.hypot(i.x,i.z),s=Math.hypot(e,t),r=i.r+1.1;if(n>=Ot){if(s<n&&s<Ot+r){let o=c0(e,t);if(!d.def.segs[o].dead)return o}}else if(s>n&&s>Ot-r){let o=c0(e,t);if(!d.def.segs[o].dead)return o}return-1}function p0(i){let e=d.def.segs;for(let t of[1,-1,2,-2]){let n=(i+t+yr)%yr;if(e[n].dead)return n}return-1}function m0(i){let e=null,t=11*11;for(let n of d.pads){if(n.kind!=="tower"||!n.l||n.down||!ei(n))continue;let s=ea(i.x,i.z,n.x,n.z);s<t&&(t=s,e=n)}return e}function wo(i,e){let t=d.def.segs[i];t.dead||(t.hp-=e,t.hitT=0,Math.random()<.35&&ie("segHit",{i}),d.time-(d.wallWarnT||-99)>25&&Math.hypot(d.hero.x,d.hero.z)>70&&(d.wallWarnT=d.time,ie("toast",{text:"\u{1F3F0} The castle walls are under attack!"})),t.hp<=0&&(t.hp=0,t.dead=!0,t.reT=a0,ie("segDown",{i}),ie("toast",{text:"\u{1F9F1} A wall section broke! Rebuilding in "+a0+"s"})))}function To(i,e){i.down||(i.hp-=e,i.hitT=0,i.hp<=0&&(i.hp=0,i.down=!0,i.reT=o0,i.tgt=null,ie("towerDown",{pad:i}),ie("toast",{text:"\u{1F5FC} A tower was destroyed! Rebuilding in "+o0+"s"})))}function g0(i){let e=d.def;if(!e)return;e.t+=i;for(let s of e.segs)s.hitT+=i,s.dead&&(s.reT-=i,s.reT<=0&&(s.dead=!1,s.hp=s.max,ie("segUp",{i:s.i})));for(let s of d.pads)s.kind==="tower"&&s.down&&(s.reT-=i,s.reT<=0&&(s.down=!1,s.hp=s.hpMax=Dc(s),ie("towerUp",{pad:s})));let t=ia();for(let s=0;s<e.traps.length;s++){let r=e.traps[s];if(r.pop>0&&(r.pop-=i),s>=t.n)continue;if(r.cd>0){r.cd-=i;continue}let o=!1;Wt(r.x,r.z,t.r+2,a=>{!a.air&&!a.launch&&ea(r.x,r.z,a.x,a.z)<(t.r+a.r*.5)**2&&(o=!0)}),o&&(r.cd=t.cd,r.pop=.6,ie("spring",{x:r.x,z:r.z}),Wt(r.x,r.z,t.r+3,a=>{if(!(a.air||a.launch||ea(r.x,r.z,a.x,a.z)>(t.r+1+a.r)**2)&&(Kt(a,t.dmg,!0),!a.dead)){let c=a.T.boss||a.k==="golem",l=Math.atan2(a.z,a.x),h=c?.6:1.1;a.launch={t:0,T:h,h:c?2:7,vx:Math.cos(l)*(c?2:7)/h,vz:Math.sin(l)*(c?2:7)/h},a.stunT=0}}))}let n=_r();for(let s=0;s<e.bombs.length;s++){let r=e.bombs[s];if(s>=n.n)continue;if(!r.armed){r.reT-=i,r.reT<=0&&(r.armed=!0,ie("bombUp",{k:s}));continue}let o=!1;Wt(r.x,r.z,6,a=>{!a.air&&ea(r.x,r.z,a.x,a.z)<(3.2+a.r)**2&&(o=!0)}),o&&(r.armed=!1,r.reT=n.re,ie("explode",{x:r.x,z:r.z,r:n.r,col:16747050}),ie("bombBoom",{x:r.x,z:r.z,k:s}),Wt(r.x,r.z,n.r+3,a=>{ea(r.x,r.z,a.x,a.z)<(n.r+a.r)**2&&(Kt(a,n.dmg,!0),!a.dead&&!a.T.boss&&(a.stunT=Math.max(a.stunT||0,1.2)))}))}}var Jx=["East","South-East","South","South-West","West","North-West","North","North-East"],So=i=>Jx[(Math.round(i/(Math.PI/4))%8+8)%8];function x0(){d.peaceT=0,d.raid=null,d.pending=null,d.raidIn=Te(60,100),d.ambushT=Te(90,140),d.spawnT=2,d.raidT=((Yh-d.tod)%1+1)%1*jr}function jx(){return Math.min(We[d.S.ring]-6,92+9*d.S.ring)}function l0(i){let e=d.S.ring,t=Ht(),n=i?e>=5?3:2:e>=4&&Math.random()<.4?2:1,s=Math.random()*Math.PI*2,r=[];for(let a=0;a<n;a++)r.push(s+a*Math.PI*2/n+Te(-.4,.4));let o=Math.round(i?(14+5*e+30*t)*1.5:8+3*e+15*t);return{night:i,angs:r,n:o,warn:i?0:8}}function h0(i){let e=Math.ceil(i.n/i.angs.length);d.raid={night:i.night,angs:i.angs,q:i.angs.map(()=>e),t:0,boss:i.night&&d.S.ring>=2,total:e*i.angs.length,R:jx()},d.pending=null,ie("raidStart",{angs:i.angs,n:d.raid.total,night:i.night}),ie("banner",i.night?{icon:"\u{1F319}",title:"NIGHT RAID!",sub:d.raid.total+" carrots from "+i.angs.map(So).join(", ")+". Hold the walls!"}:{icon:"\u2694\uFE0F",title:"RAID from the "+So(i.angs[0])+"!",sub:d.raid.total+" carrots are marching on the castle",small:!0})}function $h(){let i=d.raid;if(!i)return 0;let e=i.q.reduce((t,n)=>t+n,0);for(let t of d.enemies)t.raid&&!t.dead&&e++;return e}function v0(i){let e=d.S,t=e.ring,n=Ht(),s=d.hero;if(d.kingActive){if(d.spawnT-=i,d.spawnT<=0&&(d.spawnT=.6,d.enemies.length<200)){let a=Te(-2.3,-.8),c=Te(130,160);kn(ta(),0,{x:Math.cos(a)*c,z:Math.sin(a)*c,raid:!0,emT:.5})}return}d.peaceT>0&&(d.peaceT-=i);let r=d.peaceT>0;if(d.spawnT-=i,d.spawnT<=0){d.spawnT=1/((1+.25*(t-1))*(1+1.2*n))*Te(.7,1.3)*(d.raid?2.2:1);let a=d.enemies.filter(c=>c.wild).length;if(d.enemies.length<280&&a<60+15*t){let c=We[t]-3,l=Math.min(c-4,r?95:Ot+12),h=0,u=0;for(let m=0;m<8;m++){let f=Te(0,6.28),v=Te(46,80);h=s.x+Math.cos(f)*v,u=s.z+Math.sin(f)*v;let g=Math.hypot(h,u);if(g>c){let x=(c-Te(0,6))/g;h*=x,u*=x,g=Math.hypot(h,u)}if(g<l){let x=(l+Te(0,8))/Math.max(g,.1);h*=x,u*=x}if(Math.hypot(h-s.x,u-s.z)>34)break}let p=!r&&Math.random()<.2;kn(ta(),0,{x:h,z:u,wild:!p,home:{x:h,z:u},emT:.55})}}if(!(d.frame&31))for(let a of d.enemies)a.wild&&!a.T.boss&&ea(a.x,a.z,s.x,s.z)>170*170&&(a.gone=!0);let o=d.raidT;if(d.raidT=((Yh-d.tod)%1+1)%1*jr,!d.raid&&!r&&(o>20&&d.raidT<=20&&ie("raidWarn",{night:!0}),o<4&&d.raidT>jr-4&&h0(l0(!0)),d.raidIn-=i,!d.pending&&d.raidIn<=0&&d.raidT>50&&(d.pending=l0(!1),ie("raidWarn",{angs:d.pending.angs,dir:So(d.pending.angs[0])})),d.pending&&(d.pending.warn-=i,d.pending.warn<=0&&h0(d.pending)),d.ambushT-=i,d.ambushT<=0&&(d.ambushT=Te(80,150),!s.dead&&Math.hypot(s.x,s.z)>Ot+25&&!d.dungeon))){let a=5+2*t;for(let c=0;c<a;c++){let l=c/a*6.28+Te(-.2,.2),h=Te(20,27),u=s.x+Math.cos(l)*h,p=s.z+Math.sin(l)*h;Math.hypot(u,p)>We[t]-2||kn(c===0&&t>=2?"brute":ta(),0,{x:u,z:p,wild:!0,home:{x:s.x,z:s.z},hunt:8,emT:.5+c*.04})}ie("banner",{icon:"\u{1F955}",title:"AMBUSH!",sub:"Carrots burst out of the ground around you!",small:!0}),ie("ambush",{})}if(d.raid){let a=d.raid;for(a.t+=i;a.t>.1;){a.t-=.1;let l=!1;if(a.q.forEach((h,u)=>{if(h<=0)return;l=!0,a.q[u]--;let p=a.angs[u]+Te(-.3,.3),m=a.R+Te(-6,6),f=d.S.ring>=2&&Math.random()<.06?"ram":ta();kn(f,0,{x:Math.cos(p)*m,z:Math.sin(p)*m,raid:!0,emT:.5})}),!l)break}let c=a.q.some(l=>l>0);if(!c&&a.boss){a.boss=!1;let l=Math.min(8,d.S.ring),h=a.angs[0];kn("boss",0,{x:Math.cos(h)*a.R,z:Math.sin(h)*a.R,raid:!0,bk:l,col:es[l].col,bt:4,emT:.8}),ie("banner",{icon:"\u{1F480}",title:es[l].name+" leads the raid!",sub:"Red circles show where it strikes. Dodge!",small:!0})}!c&&!a.boss&&!d.enemies.some(l=>l.raid&&!l.dead)&&(d.raid=null,e.st.raids++,a.night?(e.gems+=12,d.peaceT=Math.min(130,90+5*e.ring),na(Te(-6,6),12+Te(0,4),!0),e.st.nightRaids=(e.st.nightRaids||0)+1):(e.gems+=3,d.peaceT=25,d.raidIn=Te(60,110),na(Te(-6,6),12+Te(0,4),!1)),ie("raidEnd",{night:a.night,peace:d.peaceT}),ie("checkpoint",{auto:!0}))}}var sa=[0,46,62,78,94,110,126,140,152],zc=8;function Qx(i){return function(){i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var y0=(i,e,t,n)=>(i-t)*(i-t)+(e-n)*(e-n);function Un(i,e){let t=e*Math.PI/180;return[Math.cos(t)*i,Math.sin(t)*i]}function ev(){let i=Qx(424242),e=[],t=0,n=(s,r,o,a,c)=>{let l=Object.assign({id:t++,kind:s,ring:r,x:o,z:a,l:0,paid:0,cd:0,ang:0,tgt:null},c||{});return s==="expand"||s==="king"?(l.dx=o,l.dz=a):(l.dx=o,l.dz=a+6),e.push(l),l};n("armory",1,...Un(24,205)),n("barracks",1,...Un(24,335)),n("smith",1,...Un(25,150)),n("stable",1,...Un(25,30)),n("castle",1,...Un(21,90)),n("shrine",1,...Un(24,255)),n("tower",1,...Un(37,180),{tt:"archer"}),n("tower",1,...Un(37,0),{tt:"archer"}),n("tower",1,...Un(38,120),{tt:"archer"}),n("mine",1,...Un(38,60)),n("expand",1,...Un(sa[1]-6,280));for(let s=2;s<=zc;s++){let r=2+Math.ceil(s/2),o=[];for(let u=0;u<r;u++)o.push("tower");o.push("mine"),s>=5&&o.push("mine");let a=Jr.slice(0,s),c=s<zc?280+s*47:null;s<zc&&n("expand",s,...Un(sa[s]-6,c)),s===zc&&n("king",s,...Un(sa[s]-7,270));let l=i()*360,h=0;o.forEach((u,p)=>{let m=0,f,v;do{let g=l+p*360/o.length+(i()-.5)*20+m*7,x=sa[s-1]+7+i()*(sa[s]-sa[s-1]-17);[f,v]=Un(x,g),m++}while(m<40&&e.some(g=>y0(g.x,g.z,f,v)<15*15||y0(g.dx,g.dz,f,v+6)<12*12));if(u==="tower"){let g=h===0?Jr[s-1]:a[Math.floor(i()*a.length)];h++,n("tower",s,f,v,{tt:g})}else n("mine",s,f,v)})}return e}function _0(i,e){if(!i||(i.v||3)>=4||!i.pl)return i;let t=ev(),n=new Set,s=e.map(()=>[0,0]),r=t.map((o,a)=>a).sort((o,a)=>(i.pl[a]?i.pl[a][0]:0)-(i.pl[o]?i.pl[o][0]:0));for(let o of r){let a=i.pl[o];if(!a||!a[0]&&!a[1])continue;let c=t[o],l=e.findIndex((h,u)=>!n.has(u)&&h.kind===c.kind&&h.ring===c.ring&&(c.kind!=="tower"||h.tt===c.tt));l<0&&(l=e.findIndex((h,u)=>!n.has(u)&&h.kind===c.kind&&h.ring===c.ring)),!(l<0)&&(n.add(l),s[l]=[Math.min(a[0],99),a[1]||0])}return i.pl=s,i.v=4,i.migrated=!0,(i.story||0)>=8&&(i.story+=2),i}var Md={};$p(Md,{addItem:()=>as,addXP:()=>fd,canLearn:()=>Wc,claimDaily:()=>gd,dailyState:()=>oa,doSpin:()=>xd,equip:()=>hd,gearPower:()=>ud,itemScore:()=>os,learn:()=>pd,makeItem:()=>xi,offlineEarnings:()=>_d,recalcBonus:()=>ti,resetSkills:()=>md,rollRarity:()=>Ws,salvage:()=>Vc,salvageJunk:()=>dd,salvageValue:()=>Co,shopBuy:()=>yd,shopDealsReset:()=>vd,skillRank:()=>aa,spinAvailable:()=>Po,treePoints:()=>Ro,xpNeed:()=>Ao});var Uc=[{t:"Build your first tower",d:"Welcome, brave knight! The angry carrots are coming. Ride onto a glowing pad and build an Archer Tower!",c:i=>i.pads.some(e=>e.kind==="tower"&&e.l>0),r:{gems:10}},{t:"Smash 25 carrots",d:"Splendid tower! Now show those carrots your bow. Smash 25 of them!",c:i=>i.S.st.kills>=25,r:{gems:10}},{t:"Open the Gold Mine",d:"Our treasury is empty. Open the Gold Mine so coins flow in even while you fight.",c:i=>i.pads.some(e=>e.kind==="mine"&&e.l>0),r:{gems:10}},{t:"Upgrade the Armory",d:"A knight needs a better weapon. Visit the Armory and upgrade your bow.",c:i=>i.pads.find(e=>e.kind==="armory").l>=1,r:{gems:15}},{t:"Recruit an army",d:"You can't win this war alone! Build the Barracks and soldiers will ride with you.",c:i=>i.pads.find(e=>e.kind==="barracks").l>=1,r:{gems:15}},{t:"Use the Charge ability",d:"Tap the Charge button to trample carrots with your horse. They hate that!",c:i=>(i.S.st.abil||0)>=1,r:{gems:10}},{t:"Survive a night raid",d:"When night falls, the carrots attack in force. Defend the castle until sunrise!",c:i=>i.S.st.raids>=1,r:{gems:20}},{t:"Build the Palisade",d:"The carrots keep reaching our castle! Build the Palisade Walls (the \u{1F9F1} pad near the keep). Carrots must break the walls before they can touch the castle.",c:i=>i.pads.find(e=>e.kind==="fence").l>=1,r:{gems:20}},{t:"Expand to Whispering Woods",d:"Our kingdom must grow. Find the blue flag at the border and expand into the woods.",c:i=>i.S.ring>=2,r:{gems:25}},{t:"Arm the castle traps",d:"Walls alone won't hold forever. Build Spring Traps and the Bomb Field inside the walls. Whoever breaks in will fly!",c:i=>i.pads.find(e=>e.kind==="traps").l>=1&&i.pads.find(e=>e.kind==="bombs").l>=1,r:{gems:25}},{t:"Enter a dungeon portal",d:"Strange purple portals appear in our lands. Ride in, defeat the carrots inside and claim their treasure!",c:i=>(i.S.st.dungeons||0)>=1,r:{gems:25}},{t:"Adopt a pet",d:"A little fox has been following you around. Take him! Open Collection and choose him as your pet.",c:i=>!!i.S.pet,r:{gems:20},gift:"pet:fox"},{t:"Reach hero level 10",d:"You grow stronger every day. Reach hero level 10 and spend your skill points.",c:i=>i.S.hlvl>=10,r:{gems:25}},{t:"Expand to Golden Fields",d:"The fields beyond the woods feed our people. Win them back!",c:i=>i.S.ring>=3,r:{gems:30}},{t:"Dig up a buried treasure",d:"Sparkling spots on the ground hide buried treasure. Stand on one to dig!",c:i=>(i.S.st.treasures||0)>=1,r:{gems:20}},{t:"Find an Epic item",d:"Legends speak of purple-glowing gear. Find an Epic item or better.",c:i=>(i.S.st.loot3||0)+(i.S.st.loot4||0)>=1,r:{gems:30}},{t:"Defeat a land boss",d:"Each land has a terrible boss. Watch the red circles and strike it down!",c:i=>i.S.st.bosses>=1,r:{gems:30}},{t:"Expand to Sunscorch Dunes",d:"The desert is hot, and so are the carrots there. Onward!",c:i=>i.S.ring>=4,r:{gems:35}},{t:"Clear 3 dungeons",d:"The portals keep coming. Clear three dungeons to seal their power.",c:i=>(i.S.st.dungeons||0)>=3,r:{gems:35}},{t:"Ride a new mount",d:"A horse is fine, but a knight deserves more. Unlock a new mount in Collection.",c:i=>(i.S.mounts||[]).length>=2,r:{gems:40}},{t:"Expand to Frostpeak Tundra",d:"Bring warm clothes. The frost carrots await.",c:i=>i.S.ring>=5,r:{gems:40}},{t:"Reach a 100 combo",d:"Strike so fast the carrots can't count. Reach a 100 combo!",c:i=>i.S.st.bestCombo>=100,r:{gems:40}},{t:"Expand to Murkroot Swamp",d:"The swamp stinks of rotten carrots. Clear it!",c:i=>i.S.ring>=6,r:{gems:45}},{t:"Defeat 10 bosses",d:"Our people tell stories of your victories. Defeat ten bosses!",c:i=>i.S.st.bosses>=10,r:{gems:50}},{t:"Expand to Crystal Caverns",d:"Crystals glow in the caverns. The carrots want them for their king.",c:i=>i.S.ring>=7,r:{gems:50}},{t:"Expand to Carrot Volcano",d:"The Carrot King hides in his volcano. We are close now!",c:i=>i.S.ring>=8,r:{gems:60}},{t:"Defeat the Carrot King",d:"Sit on his throne pad to summon him. End this war, knight!",c:i=>i.S.kingBeaten,r:{gems:150}},{t:"Ascend your kingdom",d:"Peace at last! But legends never rest. Ascend the kingdom to rebuild it stronger, with royal Crowns.",c:i=>(i.S.prestige||0)>=1,r:{gems:200}}],gn={fox:{name:"Fox",icon:"\u{1F98A}",cost:0,desc:"+30% coin magnet, bites carrots",st:{mag:30},dmg:1,col:14708778},wolf:{name:"Wolf",icon:"\u{1F43A}",cost:300,desc:"+10% damage, fierce bites",st:{dmg:10},dmg:2,col:9080728},owl:{name:"Owl",icon:"\u{1F989}",cost:600,desc:"+40% loot luck, flies",st:{luck:40},dmg:1,col:11569754,fly:!0},cat:{name:"Golden Cat",icon:"\u{1F408}",cost:1e3,desc:"+20% coins",st:{coin:20},dmg:1.5,col:16762938},dragon:{name:"Baby Dragon",icon:"\u{1F432}",cost:2500,desc:"+15% damage, breathes fire",st:{dmg:15},dmg:5,col:3850330,fly:!0,fire:!0},phoenix:{name:"Phoenix Chick",icon:"\u{1F424}",cost:-1,desc:"Royal Pass exclusive. +20% damage, +10% coins, rains fire",st:{dmg:20,coin:10},dmg:7,col:16742938,fly:!0,fire:!0,pass:!0}},Bi={horse:{name:"Horse",icon:"\u{1F40E}",cost:0,desc:"Loyal and fast. Upgrade it at the Stable",st:{}},wolf:{name:"Dire Wolf",icon:"\u{1F43A}",cost:400,desc:"+10% speed, +5% crit",st:{spd:10,crit:5}},bear:{name:"War Bear",icon:"\u{1F43B}",cost:800,desc:"+40% health, +10% damage",st:{hp:40,dmg:10}},griffin:{name:"Griffin",icon:"\u{1F985}",cost:2e3,desc:"Flies! +20% speed, +15% damage",st:{spd:20,dmg:15},fly:!0},dragon:{name:"Dragon",icon:"\u{1F409}",cost:5e3,desc:"Flies and burns everything! +30% speed, +30% damage",st:{spd:30,dmg:30},fly:!0},pegasus:{name:"Royal Pegasus",icon:"\u{1F984}",cost:-1,desc:"Royal Pass exclusive. Flies! +35% speed, +25% damage",st:{spd:35,dmg:25},fly:!0,pass:!0},phoenix:{name:"Phoenix",icon:"\u{1F525}",cost:-1,desc:"Royal Pass exclusive. Wings of fire! +40% speed, +40% damage, +10% crit",st:{spd:40,dmg:40,crit:10},fly:!0,pass:!0}},ts={blue:{name:"Royal Blue",cost:0,body:3104719,cape:1456271},crimson:{name:"Crimson",cost:150,body:12595242,cape:6950928},emerald:{name:"Emerald",cost:150,body:2792026,cape:1002026},shadow:{name:"Shadow",cost:400,body:2763316,cape:6957736},golden:{name:"Golden King",cost:1200,body:14857018,cape:16777215},pass:{name:"Pass Champion",cost:-1,body:4903167,cape:16730808,pass:!0},paladin:{name:"Shadow Paladin",cost:-1,body:2236974,cape:9054975,pass:!0},inferno:{name:"Inferno King",cost:-1,body:13119514,cape:16756778,pass:!0,golden:!0}},ns={classic:{name:"Classic",cost:0,roof:null},gold:{name:"Golden Roofs",cost:500,roof:15251514},dark:{name:"Dark Fortress",cost:800,roof:3811914},season:{name:"Season Banners",cost:-1,roof:12595242},celestial:{name:"Celestial Spires",cost:-1,roof:8050943}},tv=[5,10,20,40,80,150],nv=[["kills","\u{1F955}","Carrot Smasher","Smash {n} carrots",[100,1e3,1e4,5e4,1e5,25e4]],["coinsEarned","\u{1FA99}","Treasurer","Earn {n} coins",[1e3,1e5,1e6,1e7,1e8,1e9]],["upgrades","\u{1F528}","Master Builder","Make {n} upgrades",[10,50,100,250,400,550]],["bosses","\u{1F480}","Boss Slayer","Defeat {n} bosses",[1,5,10,25,50,100]],["raids","\u{1F319}","Night Watch","Survive {n} raids",[1,5,10,25,50,100]],["chests","\u{1F381}","Treasure Hunter","Open {n} chests",[5,25,100,250,500]],["loot","\u25C6","Collector","Find {n} items",[10,50,200,500]],["loot4","\u{1F31F}","Legendary","Find {n} legendary items",[1,5,10,25]],["hlvl","\u2B50","Veteran","Reach hero level {n}",[5,10,20,30,50,75]],["bestCombo","\u{1F525}","Combo King","Reach a {n} combo",[10,50,100,200,300]],["dungeons","\u{1F300}","Portal Breaker","Clear {n} dungeons",[1,5,10,25,50]],["treasures","\u26CF\uFE0F","Digger","Dig up {n} treasures",[1,10,25,50]],["ring","\u{1F6A9}","Explorer","Unlock {n} lands",[2,3,4,5,6,7,8]],["prestige","\u{1F451}","Ascended","Ascend {n} times",[1,3,5,10]],["pets","\u{1F43E}","Pet Lover","Own {n} pets",[1,3,5]],["mounts","\u{1F409}","Rider","Own {n} mounts",[2,3,5]],["spins","\u{1F3A1}","Lucky","Spin the wheel {n} times",[1,10,50]],["abil","\u26A1","Skillful","Use abilities {n} times",[10,100,1e3,5e3]],["kingBeaten","\u{1F934}","Kingslayer","Defeat the Carrot King",[1]]],Oi=[];for(let[i,e,t,n,s]of nv)s.forEach((r,o)=>Oi.push({id:i+"_"+o,stat:i,icon:e,name:t+(s.length>1?" "+["I","II","III","IV","V","VI","VII"][o]:""),desc:n.replace("{n}",r>=1e6?r/1e6+"M":r.toLocaleString("en")),n:r,gems:tv[Math.min(o,5)]*(i==="kingBeaten"?10:1)}));var is=50,Mr=500,Kh=30,Gs=Array.from({length:is},(i,e)=>{let t=e+1,n=t===50?{item:3,gems:200}:t===35?{skin:"pass"}:t===25?{tskin:"season"}:t%10===0?{item:t>=30?3:2}:t%5===0?{spins:2,coinMin:6+t*.4}:t%3===0?{gems:15+t}:{coinMin:4+t*.5},r={1:{gems:300,item:3,star:"Instant reward"},5:{pet:"phoenix"},10:{item:4,gems:150},15:{skin:"paladin"},20:{item:4,gems:500},25:{tskin:"celestial"},30:{mount:"pegasus"},35:{item:4,gems:250},40:{skin:"inferno"},45:{item:4,item2:4,gems:300},50:{mount:"phoenix",gems:2e3}}[t]||(t%2?{gems:40+t*2,coinMin:20+t}:t%4===0?{item:3,gems:60+t*2}:{gems:60+t*3,spins:3});return{t,free:n,prem:r}}),M0=[{t:"kills",n:i=>150+50*i,xp:250,txt:"Smash {n} carrots"},{t:"raids",n:()=>2,xp:300,txt:"Survive {n} raids"},{t:"upgrades",n:i=>8+i,xp:220,txt:"Make {n} upgrades"},{t:"chests",n:()=>3,xp:200,txt:"Open {n} chests"},{t:"abil",n:()=>15,xp:160,txt:"Use abilities {n} times"},{t:"bosses",n:()=>1,xp:300,txt:"Defeat a boss",min:2},{t:"treasures",n:()=>1,xp:220,txt:"Dig up a treasure"},{t:"dungeons",n:()=>1,xp:300,txt:"Clear a dungeon"}],b0=[{t:"kills",n:i=>2e3+400*i,xp:1300,txt:"Smash {n} carrots"},{t:"nightRaids",n:()=>5,xp:1500,txt:"Survive {n} night raids"},{t:"upgrades",n:i=>50+5*i,xp:1100,txt:"Make {n} upgrades"},{t:"bosses",n:()=>5,xp:1300,txt:"Defeat {n} bosses"},{t:"dungeons",n:()=>4,xp:1300,txt:"Clear {n} dungeons"},{t:"loot",n:()=>25,xp:1e3,txt:"Find {n} items"}];var iv=()=>sn().maxhp,xn=(i,e)=>d.events.push([i,e]),mi=(i,e)=>i+Math.random()*(e-i),It={x:0,z:-900,r:28};function T0(){let i=d.S,e={pet:null,pets:[],petLv:{},mount:"horse",mounts:["horse"],skin:"blue",skins:["blue"],tskin:"classic",tskins:["classic"],ach:{},story:0,gifted:{},prestige:0,crowns:0,pass:null};for(let t in e)i[t]===void 0&&(i[t]=e[t]);gi(),d.portal=null,d.portalT=110,d.dungeon=null,d.treasures=[],d.treasureT=40,d.petE={x:d.hero.x+2,z:d.hero.z+2,cd:0,face:0,anim:0,atk:0}}function E0(i){let e=d.S;if(e){if(e.pet&&gn[e.pet]){let t=e.petLv[e.pet]||1;for(let n in gn[e.pet].st)i[n]=(i[n]||0)+gn[e.pet].st[n]*(1+.15*(t-1))}if(e.mount&&Bi[e.mount])for(let t in Bi[e.mount].st)i[t]=(i[t]||0)+Bi[e.mount].st[t];e.crowns&&(i.coin=(i.coin||0)+e.crowns*5,i.dmg=(i.dmg||0)+e.crowns*5,i.tdmg=(i.tdmg||0)+e.crowns*5,i.army=(i.army||0)+e.crowns*5)}}function ra(){return Uc[d.S.story]||null}function sv(){let i=d.S,e=Uc[i.story];if(e){if(e.gift&&!i.gifted[i.story]){i.gifted[i.story]=!0;let[t,n]=e.gift.split(":");t==="pet"&&!i.pets.includes(n)&&i.pets.push(n)}e.c(d)&&(i.gems+=e.r.gems||0,i.story++,Vs(60),xn("storyDone",{m:e,next:Uc[i.story]||null}))}}var Eo=864e5,td=()=>Math.floor(Date.now()/(Kh*Eo)),Jh=()=>Math.floor(Date.now()/Eo),jh=()=>Math.floor((Date.now()/Eo+3)/7),A0=()=>td()-690;function gi(){let i=d.S,e=td();(!i.pass||i.pass.season!==e)&&(i.pass={season:e,xp:0,prem:!1,cf:[],cp:[],dm:null,wm:null});let t=i.pass;return(!t.dm||t.dm.k!==Jh())&&(t.dm={k:Jh(),list:S0(M0,3,Jh())}),(!t.wm||t.wm.k!==jh())&&(t.wm={k:jh(),list:S0(b0,4,jh()*7+3)}),t}function C0(i){return d.S.st&&d.S.st[i]||0}function S0(i,e,t){let n=d.S.ring||1,s=i.filter(a=>!a.min||n>=a.min),r=[],o=t;for(;r.length<Math.min(e,s.length);){o=(o*16807+11)%2147483647;let a=s[o%s.length];if(r.some(l=>l.t===a.t))continue;let c=a.n(n);r.push({t:a.t,n:c,xp:a.xp,txt:a.txt.replace("{n}",c.toLocaleString("en")),base:C0(a.t),done:!1})}return r}function nd(i){return Math.min(i.n,C0(i.t)-i.base)}function ss(){return Math.min(is,Math.floor(gi().xp/Mr))}function id(){return(td()+1)*Kh*Eo-Date.now()}function R0(){return Math.ceil(id()/Eo)}function Vs(i){let e=gi(),t=ss();e.xp+=Math.round(i*(e.prem?1.25:1)),ss()>t&&xn("passTier",{t:ss()})}function Bc(i,e){let t=gi(),n=e?t.cp:t.cf;return i>ss()||n.includes(i)||e&&!t.prem?null:(n.push(i),av(e?Gs[i-1].prem:Gs[i-1].free))}function P0(){let i=gi(),e=[];for(let t=1;t<=ss();t++){let n=Bc(t,!1);if(n&&e.push(...n),i.prem){let s=Bc(t,!0);s&&e.push(...s)}}return e}function I0(){let i=gi(),e=ss(),t=0;for(let n=1;n<=e;n++)i.cf.includes(n)||t++,i.prem&&!i.cp.includes(n)&&t++;return t}function rv(){let i=gi();for(let e of i.dm.list.concat(i.wm.list))!e.done&&nd(e)>=e.n&&(e.done=!0,Vs(e.xp),xn("passMission",{m:e}))}function av(i){let e=d.S,t=[];if(i.coinMin){let n=Math.round(Jt()*60*i.coinMin);e.coins+=n,t.push("+"+n.toLocaleString("en")+" \u{1FA99}")}i.gems&&(e.gems+=i.gems,t.push("+"+i.gems+" \u{1F48E}")),i.spins&&(e.spin.tokens+=i.spins,t.push("+"+i.spins+" spins"));for(let n of["item","item2"])if(i[n]!==void 0){let s=xi(i[n]);as(s),t.push(s.name)}return i.skin&&!e.skins.includes(i.skin)&&(e.skins.push(i.skin),t.push(ts[i.skin].name+" armor")),i.tskin&&!e.tskins.includes(i.tskin)&&(e.tskins.push(i.tskin),t.push(ns[i.tskin].name+" towers")),i.pet&&!e.pets.includes(i.pet)&&(e.pets.push(i.pet),t.push(gn[i.pet].name+" pet")),i.mount&&!e.mounts.includes(i.mount)&&(e.mounts.push(i.mount),t.push(Bi[i.mount].name+" mount")),t}function sd(i){let e=d.S;switch(i){case"hlvl":return e.hlvl;case"ring":return e.ring;case"prestige":return e.prestige;case"pets":return e.pets.length;case"mounts":return e.mounts.length;case"kingBeaten":return e.kingBeaten?1:0;default:return e.st[i]||0}}var rs=i=>sd(i.stat)>=i.n;function rd(){return Oi.filter(i=>rs(i)&&!d.S.ach[i.id]).length}function D0(i){let e=Oi.find(t=>t.id===i);return!e||!rs(e)||d.S.ach[i]?!1:(d.S.ach[i]=1,d.S.gems+=e.gems,!0)}var Nc=null;function ov(){let i=Oi.filter(rs).length;if(Nc===null){Nc=i;return}if(i>Nc){let e=Oi.filter(rs)[i-1];xn("ach",{a:e}),Nc=i}}function ad(i,e){let t=d.S,n=i==="pet"?gn:i==="mount"?Bi:i==="skin"?ts:ns,s=i==="pet"?t.pets:i==="mount"?t.mounts:i==="skin"?t.skins:t.tskins;if(s.includes(e))return i==="pet"&&(t.pet=e),i==="mount"&&(t.mount=e),i==="skin"&&(t.skin=e),i==="tskin"&&(t.tskin=e),ti(),xn("look",{}),{ok:!0,msg:"Equipped"};let r=n[e].cost;return r<0?{ok:!1,msg:"Unlock it in the Royal Pass"}:t.gems<r?{ok:!1,msg:"Not enough gems"}:(t.gems-=r,s.push(e),ad(i,e))}var od=i=>Math.round(40*Math.pow(i,1.6));function L0(){let i=d.S;if(!i.pet)return!1;let e=i.petLv[i.pet]||1;if(e>=10)return!1;let t=od(e);return i.gems<t?!1:(i.gems-=t,i.petLv[i.pet]=e+1,ti(),!0)}function cd(){return d.S.kingBeaten||Ht()>=.85}function ld(){return Math.floor(20*Math.pow(Ht(),2)*(1+.25*d.S.prestige))+(d.S.kingBeaten?10:0)}function k0(){let i=d.S,e=["gems","inv","eq","hlvl","xp","sp","skills","perks","pets","petLv","pet","mounts","mount","skins","skin","tskins","tskin","ach","story","gifted","pass","codes","set","st","daily","spin","shop","muted","tut","noAds","time"],t=br();for(let n of e)t[n]=i[n];return t.crowns=i.crowns+ld(),t.prestige=i.prestige+1,t.st=Object.assign({},i.st),t.st.prestige=t.prestige,t.quests=[],t.coins=500*(1+t.prestige),t}function cv(){let i=d.hero;Vs(5),d.dungeon={wave:0,timer:150,next:1.5,saved:{enemies:d.enemies,proj:d.proj,eproj:d.eproj,drops:d.drops,tele:d.tele,loot:d.loot},back:{x:d.portal.x,z:d.portal.z+4},done:!1,endT:0},d.enemies=[],d.proj=[],d.eproj=[],d.drops=[],d.tele=[],d.loot=[],d.portal=null,d.curPad=null,i.x=It.x,i.z=It.z+18;for(let e of d.soldiers)e.x=i.x+mi(-4,4),e.z=i.z+mi(1,5);xn("dungeonIn",{}),xn("banner",{icon:"\u{1F300}",title:"Dungeon!",sub:"Defeat 3 waves and the guardian before time runs out",small:!0})}function Qh(i){let e=d.dungeon,t=d.hero,n=d.S;if(i){let s=Math.round(Jt()*90*(1+n.ring*.1));n.coins+=s;let r=15+n.ring*3;n.gems+=r,as(xi(Ws(3,d.B.luck||0))),n.st.dungeons=(n.st.dungeons||0)+1,Vs(150),xn("dungeonWin",{coins:s,gems:r})}else xn("dungeonFail",{});d.enemies=e.saved.enemies,d.proj=e.saved.proj,d.eproj=e.saved.eproj,d.drops=e.saved.drops.concat(i?d.drops:[]),d.tele=e.saved.tele,d.loot=e.saved.loot.concat(d.loot),t.dead=!1,t.hp=Math.max(t.hp,1),t.x=e.back.x,t.z=e.back.z,t.respT=0;for(let s of d.soldiers)s.x=t.x+mi(-4,4),s.z=t.z+mi(1,5);d.dungeon=null,xn("dungeonOut",{})}function lv(i){let e=d.dungeon,t=d.hero;if(t.dead){Qh(!1);return}let n=t.x-It.x,s=t.z-It.z,r=Math.hypot(n,s);if(r>It.r-1.5&&(t.x=It.x+n/r*(It.r-1.5),t.z=It.z+s/r*(It.r-1.5)),e.done){e.endT-=i,e.endT<=0&&Qh(!0);return}if(e.timer-=i,e.timer<=0){Qh(!1);return}if(d.enemies.length===0&&(e.next-=i,e.next<=0)){e.wave++;let o=d.S.ring;if(e.wave<=3){let a=8+o*2+e.wave*3,c=["grunt","runner","brute","spitter","shield","bomber"].slice(0,2+Math.min(4,Math.floor(o/2)+e.wave-1));for(let l=0;l<a;l++){let h=mi(0,6.28),u=kn(c[Math.floor(Math.random()*c.length)],0,{x:It.x+Math.cos(h)*24,z:It.z+Math.sin(h)*24});u.dmg*=.35}w0(.35),xn("banner",{icon:"\u2694\uFE0F",title:"Wave "+e.wave+" / 3",sub:"",small:!0})}else if(e.wave===4){let a=Math.min(8,o),c=kn("boss",0,{x:It.x,z:It.z-18,bk:a,col:es[a].col,bt:2,guardian:!0});c.hp=c.max=c.max*.7,c.dmg*=.5,w0(.5),xn("banner",{icon:"\u{1F480}",title:"Dungeon Guardian!",sub:es[a].name,small:!0})}else e.done=!0,e.endT=2.5,xn("banner",{icon:"\u{1F3C6}",title:"Dungeon cleared!",sub:"Epic loot, gems and coins",small:!1});e.next=2}}function z0(i,e){let t=d.hero,n=We[d.S.ring]-7;for(let o=0;o<12;o++){let a=mi(0,6.28),c=mi(i,e),l=t.x+Math.cos(a)*c,h=t.z+Math.sin(a)*c,u=Math.hypot(l,h);if(u<n&&u>22)return[l,h]}let s=mi(0,6.28),r=mi(22,Math.max(23,Math.min(n,60)));return[Math.cos(s)*r,Math.sin(s)*r]}function w0(i){let e=d.hero,t=iv();e.hp=Math.min(t,e.hp+t*i)}function hv(i){let e=d.hero;if(d.treasureT-=i,d.treasureT<=0&&(d.treasureT=mi(100,170),d.treasures.length<2)){let t=z0(30,80);d.treasures.push({x:t[0],z:t[1],dig:0})}for(let t of d.treasures)if(!e.dead&&Math.hypot(t.x-e.x,t.z-e.z)<2.6){if(t.dig+=i,t.dig>=1.2){t.done=!0;let n=d.S,s=Math.round(Jt()*45);n.coins+=s,n.st.treasures=(n.st.treasures||0)+1;let r="";Math.random()<.35&&(n.gems+=10,r=" +10 \u{1F48E}"),Math.random()<.2&&as(xi(Ws(2,d.B.luck||0))),xn("treasure",{x:t.x,z:t.z,v:s,extra:r}),Vs(25)}}else t.dig=Math.max(0,t.dig-i);d.treasures=d.treasures.filter(t=>!t.done)}function dv(i){let e=d.S,t=d.petE,n=d.hero;if(!e.pet)return;let s=gn[e.pet];t.anim+=i,t.cd-=i,t.atk>0&&(t.atk-=i);let r=null,o=13*13;for(let p of d.enemies){if(p.dead)continue;let m=(p.x-n.x)**2+(p.z-n.z)**2;m<o&&(o=m,r=p)}let a=n.x-Math.cos(n.face)*3+1.5,c=n.z-Math.sin(n.face)*3+1.5;r&&!s.fire&&(a=r.x,c=r.z);let l=a-t.x,h=c-t.z,u=Math.hypot(l,h);if(t.moving=u>1.2,t.moving){let p=Math.min(u,(u>12?30:16)*i);t.x+=l/u*p,t.z+=h/u*p,t.face=Math.atan2(h,l)}if(r&&t.cd<=0){let p=e.petLv[e.pet]||1,m=(d.B,1*s.dmg*6*(1+.25*(p-1))*(1+.6*(e.ring-1))*(1+(e.crowns||0)*.05));s.fire?(t.cd=.25,t.face=Math.atan2(r.z-t.z,r.x-t.x),d.proj.push({k:"flame",x:t.x,z:t.z,y:3,tg:r,spd:32,dmg:m,burn:m,life:1.2})):Math.hypot(r.x-t.x,r.z-t.z)<r.r+1.6&&(t.cd=.7,t.atk=.2,Kt(r,m,!1))}}function uv(i){if(!d.dungeon){if(d.portal){if(d.portal.t-=i,d.portal.t<=0){d.portal=null;return}let e=d.hero;!e.dead&&!d.raid&&Math.hypot(d.portal.x-e.x,d.portal.z-e.z)<3&&cv();return}if(!d.raid&&(d.portalT-=i,d.portalT<=0)){d.portalT=mi(180,260);let e=z0(35,75);d.portal={x:e[0],z:e[1],t:100},xn("toast",{text:"\u{1F300} A dungeon portal opened! Ride into it for epic loot"}),xn("portal",{})}}}var Fc=0,ed=0;function U0(i){for(d.dungeon?lv(i):(uv(i),hv(i)),dv(i);Fc<d.events.length;Fc++){let[e,t]=d.events[Fc];e==="kill"?Vs(t.boss?50:1):e==="quest"?Vs(60):e==="raidEnd"&&Vs(t.night?200:100)}ed+=i,ed>.5&&(ed=0,sv(),ov(),rv())}function Oc(){Fc=0}var pv=Object.keys(xr),mv=(i,e)=>i+Math.random()*(e-i),Hc=(i,e)=>d.events.push([i,e]);function Ws(i=0,e=0){let t=Ln.map((r,o)=>o<i?0:r.w*(o>=2?1+e/100:1)),n=t.reduce((r,o)=>r+o,0),s=Math.random()*n;for(let r=0;r<t.length;r++)if(s-=t[r],s<=0)return r;return 0}var gv=1;function xi(i,e){let t=Ns[Math.floor(Math.random()*Ns.length)],n=Ln[i],s=Math.max(1,e||d.S.ring),r=n.mult*(1+(s-1)*.35),o=pv.slice().sort(()=>Math.random()-.5).slice(0,n.affixes),a={};for(let h of o)a[h]=Math.round(xr[h].v*r*mv(.8,1.2)*10)/10;let c=t.bases[Math.min(t.bases.length-1,Math.floor((s-1)/2.2)+(Math.random()<.3?1:0))],l=(i>=3?["Mythic","Ancient","Royal","Blazing","Storm"][Math.floor(Math.random()*5)]+" ":"")+c+" "+xr[o[0]].suffix;return{id:Date.now().toString(36)+gv++,slot:t.id,r:i,lvl:s,name:l,st:a}}function os(i){if(!i)return 0;let e=0;for(let t in i.st)e+=i.st[t]/xr[t].v;return e}function as(i,e){let t=d.S;if(t.inv=t.inv||[],t.inv.length>=60){let s=Co(i);t.coins+=s,e||Hc("toast",{text:"\u{1F392} Bag full: auto-salvaged "+i.name});return}t.inv.push(i),t.st.loot=(t.st.loot||0)+1,t.st["loot"+i.r]=(t.st["loot"+i.r]||0)+1;let n=t.eq[i.slot]&&t.inv.find(s=>s.id===t.eq[i.slot]);t.set.autoEquip!==!1&&os(i)>os(n)&&(t.eq[i.slot]=i.id,ti(),e||Hc("equip",{it:i})),e||Hc("loot",{it:i})}function hd(i){let e=d.S.inv.find(t=>t.id===i);e&&(d.S.eq[e.slot]=e.id,ti())}function Co(i){return Math.round(Jt()*(10+25*i.r)*(1+i.r))}function Vc(i){let e=d.S,t=e.inv.findIndex(r=>r.id===i);if(t<0)return 0;let n=e.inv[t];e.eq[n.slot]===i&&delete e.eq[n.slot],e.inv.splice(t,1);let s=Co(n);return e.coins+=s,n.r>=3&&(e.gems+=n.r*3),ti(),s}function dd(){let i=0,e=0;for(let t of d.S.inv.slice())t.r<=1&&d.S.eq[t.slot]!==t.id&&(e+=Vc(t.id),i++);return{n:i,v:e}}function ti(){let i=d.S,e={dmg:0,rate:0,crit:5,critD:50,hp:0,spd:0,coin:0,mag:0,tdmg:0,army:0,xp:0,cdr:0,multi:0,vamp:0,chargeD:0,slamD:0,cryT:0,luck:0};for(let t in i.eq){let n=(i.inv||[]).find(s=>s.id===i.eq[t]);if(n)for(let s in n.st)e[s]=(e[s]||0)+n.st[s]}for(let t of Qr){let n=(i.skills||{})[t.id]||0;if(n)for(let s in t.st)e[s]=(e[s]||0)+t.st[s]*n}return E0(e),e.cdr=Math.min(60,e.cdr),e.crit=Math.min(75,e.crit),d.B=e,e}function ud(){let i=0;for(let e in d.S.eq)i+=os(d.S.inv.find(t=>t.id===d.S.eq[e]));return Math.round(i*10)}var Ao=i=>Math.round(60*Math.pow(i,1.65));function fd(i){let e=d.S;e.xp+=i*(1+(d.B.xp||0)/100);let t=0;for(;e.xp>=Ao(e.hlvl);)e.xp-=Ao(e.hlvl),e.hlvl++,e.sp++,t++;t&&(Hc("hlevel",{lvl:e.hlvl}),d.hero.hp=Math.max(d.hero.hp,1))}function aa(i){return(d.S.skills||{})[i]||0}function Ro(i){return Qr.filter(e=>e.tree===i).reduce((e,t)=>e+aa(t.id),0)}function Wc(i){return d.S.sp>0&&aa(i.id)<i.max&&(!i.req||Ro(i.tree)>=i.req)}function pd(i){let e=Qr.find(t=>t.id===i);return!e||!Wc(e)?!1:(d.S.skills[i]=aa(i)+1,d.S.sp--,ti(),!0)}function md(){let i=0;for(let e in d.S.skills)i+=d.S.skills[e];d.S.skills={},d.S.sp+=i,ti()}var Gc=i=>i.getFullYear()*1e4+(i.getMonth()+1)*100+i.getDate();function oa(){let i=d.S,e=Gc(new Date),t=new Date;t.setDate(t.getDate()-1);let n=i.daily||(i.daily={last:0,streak:0}),s=n.last===e,r=n.streak%7;return!s&&n.last!==Gc(t)&&(r=0),{claimed:s,day:s?(n.streak-1)%7:r,today:e}}function gd(){let i=oa();if(i.claimed)return null;let e=d.S,t=e.daily,n=Rc[i.day];t.streak=i.day+1,t.last=i.today;let s=N0(n);return{day:i.day,got:s}}function N0(i){let e=d.S,t=[];if(i.coins){let n=Math.round(Jt()*60*i.coins);e.coins+=n,t.push("+"+n+" \u{1FA99}")}if(i.coinMin){let n=Math.round(Jt()*60*i.coinMin);e.coins+=n,t.push("+"+n+" \u{1FA99}")}if(i.gems&&(e.gems+=i.gems,t.push("+"+i.gems+" \u{1F48E}")),i.spins&&(e.spin.tokens+=i.spins,t.push("+"+i.spins+" spins")),i.item!==void 0){let n=xi(i.item);as(n),t.push(n.name)}return i.noads&&(e.noAds=!0,t.push("No ads")),t}function Po(){let i=d.S,e=Gc(new Date);return i.spin.lastFree!==e||i.spin.tokens>0}function xd(){let i=d.S,e=Gc(new Date);if(i.spin.lastFree!==e)i.spin.lastFree=e;else if(i.spin.tokens>0)i.spin.tokens--;else return null;let t=vr.map(c=>c.w||1),n=t.reduce((c,l)=>c+l,0),s=Math.random()*n,r=0;for(let c=0;c<t.length;c++)if(s-=t[c],s<=0){r=c;break}let o=vr[r],a;if(o.t==="coins"){let c=Math.round(Jt()*60*o.m);i.coins+=c,a="+"+c.toLocaleString("en")+" coins"}else if(o.t==="gems")i.gems+=o.v,a="+"+o.v+" gems";else{let c=xi(o.v);as(c),a=c.name}return i.st.spins=(i.st.spins||0)+1,{idx:r,got:a}}function vd(){return 216e5-Date.now()%216e5}function yd(i){let e=d.S,t=Pc.find(s=>s.id===i);if(!t)return null;if(e.shop=e.shop||{},t.once&&e.shop[i])return{ok:!1,msg:"Already owned"};if(t.timed){let s=Math.floor(Date.now()/216e5);if(e.shop[i]===s)return{ok:!1,msg:"Come back when the deal refreshes"};e.shop[i]=s}if(t.gemCost){if(e.gems<t.gemCost)return{ok:!1,msg:"Not enough gems"};e.gems-=t.gemCost}return t.once&&(e.shop[i]=!0),{ok:!0,msg:N0(t).join(", ")}}function _d(){let i=d.S;if(!i.lastSeen)return null;let e=Math.min(12*3600,(Date.now()-i.lastSeen)/1e3);return e<120||d.income<=0?null:{secs:e,coins:Math.round(d.income*e*.5)}}var Te=(i,e)=>i+Math.random()*(e-i),xv=(i,e,t)=>i<e?e:i>t?t:i,Qe=(i,e,t,n)=>(i-t)*(i-t)+(e-n)*(e-n);function V0(i){return function(){i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var d={S:null,pads:[],hero:null,castle:null,enemies:[],soldiers:[],proj:[],eproj:[],drops:[],chests:[],events:[],time:0,over:!1,raid:null,raidT:150,spawnT:2,chestT:30,mineT:0,questT:0,stormCd:0,kingActive:!1,padT:0,curPad:null,totalMax:0,guide:null,joy:{x:0,z:0},aimStick:{x:0,z:0},income:0,tod:.3,combo:{n:0,t:0},ab:{charge:0,slam:0,cry:0},cryT:0,tele:[],loot:[],B:{}},ie=(i,e)=>{d.events.length<600&&d.events.push([i,e])};function br(){return{v:4,coins:60,gems:0,ring:1,pl:[],perks:{},time:0,codes:{},kingBeaten:!1,finished:!1,st:{kills:0,kt:{},upgrades:0,towerUps:0,coinsEarned:0,raids:0,chests:0,bosses:0,bestCombo:0},quests:[],tut:0,saved:0,xp:0,hlvl:1,sp:0,skills:{},inv:[],eq:{},daily:null,spin:{tokens:1,lastFree:0},shop:{},lastSeen:0,noAds:!1,tod:.3,set:{quality:"high",music:.5,sfx:.8,manualAim:!1,autoEquip:!0}}}function wd(){return X0(),d.S.saved=Date.now(),d.S.lastSeen=Date.now(),JSON.stringify(d.S)}function W0(){d.costMul=1+9*Math.pow(Ht(),1.1)}function X0(){d.S.pl=d.pads.map(i=>[i.l,Math.round(i.paid)])}function Xt(i,e){let t=e*Math.PI/180;return[Math.cos(t)*i,Math.sin(t)*i]}function q0(){let i=V0(424242),e=[],t=0,n=(s,r,o,a,c)=>{let l=Object.assign({id:t++,kind:s,ring:r,x:o,z:a,l:0,paid:0,cd:0,ang:0,tgt:null},c||{});return s==="expand"||s==="king"?(l.dx=o,l.dz=a):(l.dx=o,l.dz=a+6),e.push(l),l};n("armory",1,...Xt(24,205)),n("barracks",1,...Xt(24,335)),n("smith",1,...Xt(25,150)),n("stable",1,...Xt(25,30)),n("castle",1,...Xt(21,90)),n("shrine",1,...Xt(24,255)),n("fence",1,...Xt(23,60)),n("traps",1,...Xt(23,120)),n("bombs",1,...Xt(22,298)),n("tower",1,...Xt(43,180),{tt:"archer"}),n("tower",1,...Xt(43,0),{tt:"archer"}),n("tower",1,...Xt(44,120),{tt:"archer"}),n("tower",1,...Xt(44,240),{tt:"archer"}),n("tower",1,...Xt(46,300),{tt:"archer"}),n("mine",1,...Xt(48,60)),n("mine",1,...Xt(56,210)),n("expand",1,...Xt(We[1]-6,280));for(let s=2;s<=nn;s++){let r=3+s,o=[];for(let u=0;u<r;u++)o.push("tower");for(let u=0;u<1+Math.floor(s/2);u++)o.push("mine");let a=Jr.slice(0,s),c=s<nn?280+s*47:null;s<nn&&n("expand",s,...Xt(We[s]-6,c)),s===nn&&n("king",s,...Xt(We[s]-7,270));let l=i()*360,h=0;o.forEach((u,p)=>{let m=0,f,v;do{let g=l+p*360/o.length+(i()-.5)*20+m*7,x=We[s-1]+9+i()*(We[s]-We[s-1]-22);[f,v]=Xt(x,g),m++}while(m<60&&e.some(g=>Qe(g.x,g.z,f,v)<18*18||Qe(g.dx,g.dz,f,v+6)<14*14));if(u==="tower"){let g=h===0?Jr[s-1]:a[Math.floor(i()*a.length)];h++,n("tower",s,f,v,{tt:g})}else n("mine",s,f,v)})}return e}function Td(){let i=V0(99173),e=[],t=(s,r)=>d.pads.some(o=>Qe(o.x,o.z,s,r)<8*8||Qe(o.dx,o.dz,s,r)<6*6),n=(s,r)=>!t(s,r)&&!la(s,r,4)&&bo(s,r)<=0&&!r0(s,r,3);for(let s=1;s<=nn;s++){let r=s===1?Ot+9:We[s-1],o=We[s],a=Math.PI*(o*o-r*r),c=Math.round(a/150),l=Math.max(5,Math.round(c/10)),h=[];for(let p=0;p<l;p++){let m=i()*Math.PI*2,f=r+4+i()*(o-r-8);h.push([Math.cos(m)*f,Math.sin(m)*f,6+i()*16])}let u=Dn[s].deco;for(let p=0;p<c;p++){let m,f;if(i()<.68){let g=h[Math.floor(i()*l)],x=i()*Math.PI*2,_=Math.sqrt(i())*g[2];m=g[0]+Math.cos(x)*_,f=g[1]+Math.sin(x)*_}else{let g=i()*Math.PI*2,x=r+2+i()*(o-r-4);m=Math.cos(g)*x,f=Math.sin(g)*x}let v=Math.hypot(m,f);v<r+1||v>o-1||!n(m,f)||e.push({x:m,z:f,k:u[Math.floor(i()*u.length)],s:.7+i()*.7,rot:i()*6.28,ring:s})}}for(let s=0;s<900;s++){let r=i()*Math.PI*2,o=Zt+3+i()*46,a=Math.cos(r)*o,c=Math.sin(r)*o;bo(a,c)>0||e.push({x:a,z:c,k:i()<.55?"lavaRock":"rock",s:.9+i()*1.1,rot:i()*6.28,ring:8})}return e}var Y0=[Math.PI*.5,Math.PI*1.5,0,Math.PI];function $0(i,e){return Math.sin(i*.06+e*2)*5}function la(i,e,t){if(Math.hypot(i,e)<16)return!1;for(let s=0;s<4;s++){let r=Y0[s],o=-Math.sin(r),a=Math.cos(r),c=i*Math.cos(r)+e*Math.sin(r);if(c<0)continue;let l=i*o+e*a-$0(c,s);if(Math.abs(l)<t)return!0}return!1}var kc=i=>d.pads.find(e=>e.kind===i),zn=i=>kc(i).l,ni=i=>d.S.perks[i]||0;function ei(i){return i.ring>d.S.ring?!1:i.kind==="expand"?i.ring===d.S.ring&&d.S.ring<nn:i.kind==="king"?d.S.ring>=nn&&!d.S.kingBeaten&&!d.kingActive:!0}function Xn(i){return Mo[i.kind].max}function cs(i){if(i.kind==="expand")return Math.round(Kp[i.ring+1]*(1+3*Ht()));if(i.kind==="king")return 0;let e=Mo[i.kind],t=e.base*Math.pow(e.g,i.l);return(i.kind==="tower"||i.kind==="mine")&&(t*=Math.pow(2.35,i.ring-1)),t*=d.costMul||1,Math.round(t)}function Ht(){let i=0;for(let e of d.pads)i+=e.l;return i/d.totalMax}function vi(){let i=zn("armory"),e=Math.min(7,Math.floor(i/5)),t=i%5+(e===7&&i>=35,0),n=_o[e],s=d.B||{},r=d.cryT>0;return{...n,tier:e,sub:t,lvl:i+1,dmg:n.dmg*(1+.3*t)*(1+.1*ni("hdmg"))*(1+(s.dmg||0)/100)*(r?1.5:1),rate:n.rate*(1+(s.rate||0)/100)*(r?1.3:1)}}function sn(){let i=zn("stable"),e=zn("smith"),t=d.B||{};return{spd:13*(1+.07*i)*(1+.05*ni("spd"))*(1+(t.spd||0)/100),mag:(9+1.5*i)*(1+.2*ni("mag"))*(1+(t.mag||0)/100),maxhp:Math.round(100*(1+.4*e)*(1+(t.hp||0)/100)*(1+.04*(d.S.hlvl-1))),armor:Math.min(.5,.03*e)}}function _i(){let i=zn("castle"),e=d.S.ring,t=d.totalMax?Ht():0;return{maxhp:Math.round(400*(1+.6*i)*(1+.15*ni("fort"))*(1+.45*(e-1))*(1+2.5*t)),dmg:10*(1+.7*i)*(1+.3*(e-1))*(1+4*t),rate:1.5+.12*i,range:44}}function Io(i){let e=Qn[i.tt],t=Math.max(1,i.l);return{dmg:e.dmg*(1+.5*(t-1))*Math.pow(1.6,Math.max(i.ring,d.S.ring-1)-1)*(1+.1*ni("tdmg"))*(1+(d.B&&d.B.tdmg||0)/100),range:e.range*(1+.03*(t-1)),rate:e.rate*(1+.05*(t-1))}}function da(i){return i.l*.35*(1+.5*(i.ring-1))*(1+.1*ni("gold"))*(1+(d.B&&d.B.coin||0)/100)}function yi(){let i=zn("barracks");if(!i)return{count:0,tier:0,mul:1};let e=Math.min(4,Math.floor((i-1)/6)),t=(i-1)%6;return{count:Math.min(24,1+Math.ceil(i*.77)),tier:e,mul:(1+.22*t)*(1+.1*ni("army"))*(1+(d.B&&d.B.army||0)/100)*(d.cryT>0?1.5:1)}}function ua(){let i=zn("shrine"),e=vi();return{cd:28*(1-.045*i)*(1-.06*ni("storm")),n:16+4*i,dmg:e.dmg*e.rate*(e.pellets||1)*.8*(1+.15*i)}}function Hs(){let i=Ht(),e=d.S.ring;return{hp:(1+.3*(e-1))*(1+20*Math.pow(i,1.5))*(1+.35*(d.S.prestige||0)),dmg:(1+.25*(e-1))*(1+5*i)}}function Ed(){let i=0;for(let e of d.pads)e.kind==="mine"&&e.l>0&&ei(e)&&(i+=da(e));return i}function Jt(){return Math.max(2,d.S.ern||2)}function qc(){let i=null,e=1e18;for(let t of d.pads){if(!ei(t)||t.l>=Xn(t)||t.kind==="king")continue;let n=cs(t)-t.paid;n<e&&(e=n,i=t)}return{pad:i,cost:i?e:0}}function Yc(i){d.S=Object.assign(br(),i||{}),d.S.st=Object.assign(br().st,d.S.st||{}),d.S.set=Object.assign(br().set,d.S.set||{}),d.S.spin=Object.assign(br().spin,d.S.spin||{}),d.S.inv=d.S.inv||[],d.S.eq=d.S.eq||{},d.S.skills=d.S.skills||{},ti(),d.pads=q0(),i&&_0(d.S,d.pads),n0(d.pads,la),s0(d.pads,la),d.totalMax=d.pads.reduce((n,s)=>n+Xn(s),0),(d.S.pl||[]).forEach((n,s)=>{d.pads[s]&&(d.pads[s].l=Math.min(n[0],Xn(d.pads[s])),d.pads[s].paid=n[1]||0)});let e=sn();d.hero={x:0,z:16,face:0,aim:0,hp:e.maxhp,dead:!1,respT:0,cd:0,moving:!1,anim:0,hurtT:9};let t=_i();if(d.castle={x:0,z:0,hp:t.maxhp,cd:0,hurtT:9},d.enemies=[],d.soldiers=[],d.proj=[],d.eproj=[],d.drops=[],d.chests=[],d.events=[],d.time=0,d.over=!1,d.chestT=25,d.stormCd=0,d.kingActive=!1,d.padT=0,d.curPad=null,d.tod=d.S.tod||.3,d.combo={n:0,t:0},d.ab={charge:0,slam:0,cry:0},d.cryT=0,d.tele=[],d.loot=[],x0(),u0(),W0(),T0(),ti(),Oc(),Ad(!0),!d.S.quests||!d.S.quests.length){d.S.quests=[];for(let n=0;n<3;n++)d.S.quests.push(Q0(n))}d.income=Ed()}function Ad(i){let e=yi(),t=fi[e.tier];for(;d.soldiers.length>e.count;)d.soldiers.pop();for(let n of d.soldiers)n.tier!==e.tier&&(n.tier=e.tier,n.dead=!1),n.max=Math.round(t.hp*e.mul),n.hp=n.max;for(;d.soldiers.length<e.count;){let n=d.soldiers.length;d.soldiers.push({i:n,tier:e.tier,x:i?d.hero.x+Te(-3,3):Te(-4,4),z:i?d.hero.z+Te(2,5):10,hp:Math.round(t.hp*e.mul),max:Math.round(t.hp*e.mul),dead:!1,respT:0,cd:Te(0,1),tgt:null,retT:0,face:0,anim:Te(0,6),moving:!1})}}function vv(i){let e=Math.floor(i/8),t=i%8/8*Math.PI*2+e*.4,n=4.5+e*2.8;return[d.hero.x+Math.cos(t)*n,d.hero.z+Math.sin(t)*n]}var ca=10,Xc=new Map;function yv(){Xc.clear();for(let i of d.enemies){if(i.dead)continue;let e=((i.x+400)/ca|0)*4096+((i.z+400)/ca|0),t=Xc.get(e);t||(t=[],Xc.set(e,t)),t.push(i)}}function Wt(i,e,t,n){let s=(i-t+400)/ca|0,r=(i+t+400)/ca|0,o=(e-t+400)/ca|0,a=(e+t+400)/ca|0;for(let c=s;c<=r;c++)for(let l=o;l<=a;l++){let h=Xc.get(c*4096+l);if(h){for(let u of h)if(!u.dead&&n(u)===!0)return}}}function ha(i,e,t,n=!0){let s=null,r=t*t;return Wt(i,e,t,o=>{if(o.air&&!n)return;let a=Qe(i,e,o.x,o.z);a<r&&(r=a,s=o)}),s}function _v(i,e,t,n){let s=null,r=1e12,o=t*t;return Wt(i,e,t,a=>{if(a.air&&!n||Qe(i,e,a.x,a.z)>o)return;let c=a.x*a.x+a.z*a.z;c<r&&(r=c,s=a)}),s}function ta(){let i=[],e=0;for(let n of qh){let s=Ni[n];s.ring<=d.S.ring&&s.w>0&&(i.push(n),e+=s.w)}let t=Math.random()*e;for(let n of i)if(t-=Ni[n].w,t<=0)return n;return"grunt"}function kn(i,e,t){let n=Ni[i],s=Hs(),r=We[d.S.ring]+8,o=n.hp*s.hp;i==="king"&&(o=n.hp*(1+3*Ht()));let a={k:i,T:n,x:Math.cos(e)*r,z:Math.sin(e)*r,hp:o,max:o,spd:n.spd*Te(.9,1.1),dmg:n.dmg*s.dmg,sz:n.sz,r:n.sz*.9,air:!!n.air,face:e+Math.PI,tgt:null,retT:0,acd:Te(.3,1),slowT:0,slowA:0,burnT:0,burn:0,hitT:0,anim:Te(0,6),dead:!1,healT:2,raid:!1};return Object.assign(a,t||{}),d.enemies.push(a),a}function Kt(i,e,t,n){if(i.dead)return;i.T.armor&&!t&&(e*=1-i.T.armor);let s=!1;n==="hero"&&Math.random()<(d.B.crit||0)/100&&(s=!0,e*=1+(d.B.critD||50)/100),i.hp-=e,i.hitT=.12,n==="hero"&&(s||Math.random()<.2)&&ie("dmg",{x:i.x,z:i.z,y:i.sz*2.4+(i.air?4:0),v:Math.round(e),crit:s}),i.hp<=0&&bd(i)}function Z0(){return 1+Math.min(d.combo.n,150)*.02}function $c(){return 1+Math.min(d.combo.n,100)*.004}function bd(i){i.dead=!0;let e=d.S;e.st.kills++,e.st.kt[i.k]=(e.st.kt[i.k]||0)+1,d.combo.n++,d.combo.t=2.6,d.combo.n>e.st.bestCombo&&(e.st.bestCombo=d.combo.n),[10,25,50,100,200,300,500].includes(d.combo.n)&&(ie("combo",{n:d.combo.n}),e.coins+=Math.round(Jt()*d.combo.n*.25)),fd((i.T.coin*2+2)*(1+.5*(e.ring-1))*Z0()),d.B.vamp&&!d.hero.dead&&(d.hero.hp=Math.min(sn().maxhp,d.hero.hp+sn().maxhp*d.B.vamp/100));let t=i.T.boss?1:.012*(1+(d.B.luck||0)/100);if(Math.random()<t){let o=Ws(i.k==="king"?4:i.T.boss?3:0,d.B.luck||0);d.loot.push({it:xi(o),x:i.x,z:i.z,t:0}),i.T.boss&&d.loot.push({it:xi(Ws(2,d.B.luck||0)),x:i.x+2,z:i.z+1,t:0})}let n=Hs(),s=i.T.coin*Math.pow(n.hp,.35)*(1+.1*ni("gold"))*(1+(d.B.coin||0)/100)*$c();i.k==="king"&&(s=i.T.coin),s=Math.max(1,Math.round(s));let r=Math.min(i.T.boss?24:s>30?4:s>6?3:s>2?2:1,s);for(let o=0;o<r;o++){let a=Math.random()*6.28,c=Te(3,9);d.drops.push({x:i.x,z:i.z,y:1+(i.air?4:0),vx:Math.cos(a)*c,vz:Math.sin(a)*c,vy:Te(6,11),v:Math.floor(s/r)+(o<s%r?1:0),t:0})}if(ie("kill",{x:i.x,z:i.z,y:i.air?4:0,sz:i.sz,col:i.col||i.T.col,boss:!!i.T.boss,face:i.face}),i.T.boss&&(e.st.bosses++,e.gems+=i.k==="king"?300:20,na(i.x,i.z,!0),i.k==="king"?(e.kingBeaten=!0,d.kingActive=!1,ie("victory",{}),ie("checkpoint",{auto:!0})):ie("banner",{icon:"\u{1F480}",title:"Boss defeated!",sub:"+20 \u{1F48E} and a golden chest"})),i.T.split)for(let o=0;o<3;o++)kn("runner",0,{x:i.x+Te(-2,2),z:i.z+Te(-2,2),raid:i.raid,wild:i.wild,home:i.home,hp:Ni.runner.hp*Hs().hp*1.4,max:Ni.runner.hp*Hs().hp*1.4});i.T.bomb&&Mv(i)}function Mv(i){ie("explode",{x:i.x,z:i.z,r:6,col:16742954});let e=36,t=d.hero;!t.dead&&Qe(t.x,t.z,i.x,i.z)<e&&Do(i.dmg);for(let n of d.soldiers)!n.dead&&Qe(n.x,n.z,i.x,i.z)<e&&Lo(n,i.dmg);if(Qe(0,0,i.x,i.z)<15**2&&Cd(i.dmg),d.def&&Fi())for(let n of d.def.segs)!n.dead&&Qe(n.x,n.z,i.x,i.z)<64&&wo(n.i,i.dmg*2.5);for(let n of d.pads)n.kind==="tower"&&n.l&&!n.down&&Qe(n.x,n.z,i.x,i.z)<64&&To(n,i.dmg*2.5)}function Do(i){let e=d.hero,t=sn();e.dead||e.inv>0||(e.hp-=i*(1-t.armor),e.hurtT=0,ie("heroHurt",{}),e.hp<=0&&(e.hp=0,e.dead=!0,e.respT=4,ie("heroDown",{})))}function Lo(i,e){i.hp-=e,i.hp<=0&&(i.dead=!0,i.respT=9,ie("soldierDown",{x:i.x,z:i.z}))}function Cd(i){let e=d.castle;e.hp-=i,e.hurtT=0,ie("castleHurt",{}),e.hp<=0&&!d.over&&(e.hp=0,d.over=!0,ie("defeat",{}))}function bv(i){let e=d.hero;if(e.dead)return;let t=vi();e.cd-=i;let n=d.S.set.manualAim&&(d.aimStick.x||d.aimStick.z),s=n?ha(e.x,e.z,t.range)||{x:e.x+d.aimStick.x,z:e.z+d.aimStick.z}:ha(e.x,e.z,t.range);if(n)e.aim=Math.atan2(d.aimStick.z,d.aimStick.x);else if(s){let o=Math.hypot(s.x-e.x,s.z-e.z)/(t.spd||999);e.aim=Math.atan2(s.z+(s.vz||0)*o-e.z,s.x+(s.vx||0)*o-e.x)}else{e.cd<0&&(e.cd=0);return}let r=0;for(;e.cd<=0&&r++<4;){e.cd+=1/t.rate;let o=2.6,a=e.aim;if(t.k==="laser"){K0(e.x,e.z,a,t.range,t.dmg,"hero"),ie("beam",{x1:e.x,z1:e.z,y:o,a,len:t.range,col:8057087,w:.35}),ie("shoot",{k:"laser"});continue}let c=(t.pellets||1)+(d.B.multi||0);for(let l=0;l<c;l++){let h=a+(c>1?(l-(c-1)/2)*.08+Te(-.03,.03):t.k==="bullet"&&t.rate>4?Te(-.05,.05):0);d.proj.push({k:t.k,src:"hero",x:e.x+Math.cos(h)*1.5,z:e.z+Math.sin(h)*1.5,y:o,vx:Math.cos(h)*t.spd,vz:Math.sin(h)*t.spd,vy:0,dmg:t.dmg,pierce:t.pierce||0,hit:[],life:t.range/t.spd+.05,splash:t.splash||0,tg:t.k==="rocket"?s:null,spd:t.spd})}ie("shoot",{k:t.k,x:e.x,z:e.z,a})}}function K0(i,e,t,n,s,r){let o=i+Math.cos(t)*n,a=e+Math.sin(t)*n,c=o-i,l=a-e,h=c*c+l*l,u=(i+o)/2,p=(e+a)/2;Wt(u,p,n/2+3,m=>{let f=((m.x-i)*c+(m.z-e)*l)/h;if(f<0||f>1)return;let v=i+c*f,g=e+l*f;Qe(v,g,m.x,m.z)<(m.r+.8)**2&&Kt(m,s,!0,r)})}function J0(){if(d.stormCd>0||d.hero.dead||d.over)return!1;let i=ua();d.stormCd=i.cd;let e=d.hero,t=[];Wt(e.x,e.z,30,n=>{t.push(n)});for(let n=0;n<i.n;n++){let s,r;if(t.length&&Math.random()<.8){let o=t[Math.floor(Math.random()*t.length)];s=o.x+Te(-1.5,1.5),r=o.z+Te(-1.5,1.5)}else{let o=Te(0,6.28),a=Te(0,22);s=e.x+Math.cos(o)*a,r=e.z+Math.sin(o)*a}d.proj.push({k:"storm",src:"hero",x:s,z:r,y:Te(28,40),vx:0,vz:0,vy:-55,delay:Te(0,.8),dmg:i.dmg,splash:3.2,life:4,hit:[]})}return ie("storm",{x:e.x,z:e.z}),!0}function Sv(i,e){let t=Qn[i.tt],n=Io(i);i.cd-=e,(i.retT===void 0||(i.retT-=e)<=0||!i.tgt||i.tgt.dead)&&(i.retT=.2,i.tgt=_v(i.x,i.z,n.range,!!t.air));let s=i.tgt;if(!s||s.dead||Qe(i.x,i.z,s.x,s.z)>n.range*n.range){i.tgt=null;return}if(i.ang=Math.atan2(s.z-i.z,s.x-i.x),i.cd>0)return;i.cd+=1/n.rate,i.cd<0&&(i.cd=0);let r=7+i.l*.25,o=s.air?5:s.sz;switch(i.fire=.15,i.tt){case"archer":if(d.proj.push({k:"tarrow",x:i.x,z:i.z,y:r,tg:s,spd:45,dmg:n.dmg,life:2}),i.l>=5){let a=ha(i.x,i.z,n.range)||s;d.proj.push({k:"tarrow",x:i.x,z:i.z,y:r,tg:a,spd:45,dmg:n.dmg*.7,life:2})}break;case"cannon":{let a=Math.hypot(s.x-i.x,s.z-i.z)/30;d.proj.push({k:"shell",x:i.x,z:i.z,y:r,sx:i.x,sz:i.z,tx:s.x+(s.vx||0)*a,tz:s.z+(s.vz||0)*a,T:a,t:0,h:3,dmg:n.dmg,splash:t.splash*(1+.05*i.l),life:5}),ie("shoot",{k:"cannon",x:i.x,z:i.z});break}case"mortar":{let a=Math.hypot(s.x-i.x,s.z-i.z)/18;d.proj.push({k:"shell",big:!0,x:i.x,z:i.z,y:r,sx:i.x,sz:i.z,tx:s.x+(s.vx||0)*a,tz:s.z+(s.vz||0)*a,T:a,t:0,h:14,dmg:n.dmg,splash:t.splash,life:6}),ie("shoot",{k:"cannon",x:i.x,z:i.z});break}case"frost":d.proj.push({k:"ice",x:i.x,z:i.z,y:r,tg:s,spd:38,dmg:n.dmg,slow:Math.min(.75,t.slow+.025*i.l),splash:t.splash,life:2});break;case"flame":d.proj.push({k:"flame",x:i.x,z:i.z,y:r-1,tg:s,spd:30,dmg:n.dmg,burn:t.burn*(1+.5*(i.l-1))*Math.pow(1.6,i.ring-1),life:1.2});break;case"tesla":{let a=[s],c=s,l=t.chain+Math.floor(i.l/3);for(let u=1;u<l;u++){let p=null,m=12*12;if(Wt(c.x,c.z,12,f=>{if(a.includes(f))return;let v=Qe(c.x,c.z,f.x,f.z);v<m&&(m=v,p=f)}),!p)break;a.push(p),c=p}let h=[[i.x,r+1,i.z]];a.forEach((u,p)=>{h.push([u.x,u.air?5:u.sz*1.2,u.z]),Kt(u,n.dmg*Math.pow(.85,p),!0)}),ie("bolt",{pts:h}),ie("shoot",{k:"zap"});break}case"laser":K0(i.x,i.z,i.ang,n.range,n.dmg,"tower"),ie("beam",{x1:i.x,z1:i.z,y:r+.5,a:i.ang,len:n.range,col:16730808,w:.3});break;case"missile":for(let a=0;a<t.multi;a++){let c=a===0?s:ha(i.x+Te(-8,8),i.z+Te(-8,8),n.range)||s;d.proj.push({k:"missile",x:i.x+Te(-1,1),z:i.z+Te(-1,1),y:r,vx:Te(-6,6),vz:Te(-6,6),vy:18,tg:c,spd:34,dmg:n.dmg,splash:t.splash,life:4,hit:[]})}ie("shoot",{k:"rocket",x:i.x,z:i.z});break}}function F0(i,e,t,n,s,r){Wt(i,e,t+3,o=>{o.air&&!s||Qe(i,e,o.x,o.z)<(t+o.r)**2&&Kt(o,n,r)}),ie("explode",{x:i,z:e,r:t,col:16752714})}function wv(i){for(let t of d.proj){if(t.life-=i,t.life<=0){t.done=!0;continue}switch(t.k){case"arrow":case"bolt":case"bullet":case"pellet":{t.x+=t.vx*i,t.z+=t.vz*i,Wt(t.x,t.z,4,n=>{if(!t.hit.includes(n)&&Qe(t.x,t.z,n.x,n.z)<(n.r+.6)**2&&(t.hit.push(n),Kt(n,t.dmg,!1,"hero"),ie("hit",{x:t.x,z:t.z,y:n.air?5:n.sz,col:16773296}),t.hit.length>t.pierce))return t.done=!0,!0});break}case"rocket":case"missile":{if(t.tg&&!t.tg.dead){let s=t.tg.x-t.x,r=t.tg.z-t.z,o=(t.tg.air?5:1)-t.y,a=Math.hypot(s,r,o)||1,c=t.spd||40,l=Math.min(1,i*(t.k==="missile"?4:8));t.vx+=(s/a*c-t.vx)*l,t.vz+=(r/a*c-t.vz)*l,t.vy+=(o/a*c-t.vy)*l}else t.k==="missile"&&(t.vy-=30*i);t.x+=t.vx*i,t.z+=t.vz*i,t.y+=(t.vy||0)*i;let n=t.y<=.3;n||Wt(t.x,t.z,4,s=>{if(Qe(t.x,t.z,s.x,s.z)<(s.r+.8)**2)return n=!0,!0}),n&&(t.done=!0,F0(t.x,t.z,t.splash,t.dmg,!0,!1));break}case"tarrow":case"ice":case"flame":{let n=t.tg;if(!n||n.dead){t.done=!0;break}let s=n.air?5:n.sz*1.1,r=n.x-t.x,o=n.z-t.z,a=s-t.y,c=Math.hypot(r,a,o),l=t.spd*i;c<=l+n.r*.5?(t.done=!0,t.k==="tarrow"?Kt(n,t.dmg,!1):t.k==="ice"?(Wt(n.x,n.z,t.splash+3,h=>{Qe(n.x,n.z,h.x,h.z)<(t.splash+h.r)**2&&(Kt(h,t.dmg,!0),h.slowT=2.2,h.slowA=Math.max(h.slowA,t.slow))}),ie("frost",{x:n.x,z:n.z,r:t.splash})):(Kt(n,t.dmg,!0),n.burnT=3,n.burn=Math.max(n.burn,t.burn))):(t.vx=r/c*t.spd,t.vy=a/c*t.spd,t.vz=o/c*t.spd,t.x+=t.vx*i,t.y+=t.vy*i,t.z+=t.vz*i);break}case"shell":{t.t+=i;let n=Math.min(1,t.t/t.T);t.x=t.sx+(t.tx-t.sx)*n,t.z=t.sz+(t.tz-t.sz)*n,t.y=7*(1-n)+Math.sin(n*Math.PI)*t.h,n>=1&&(t.done=!0,F0(t.tx,t.tz,t.splash,t.dmg,!1,!1));break}case"storm":{if(t.delay>0){t.delay-=i;break}t.y+=t.vy*i,t.y<=0&&(t.done=!0,Wt(t.x,t.z,t.splash+3,n=>{Qe(t.x,t.z,n.x,n.z)<(t.splash+n.r)**2&&Kt(n,t.dmg,!0)}),ie("explode",{x:t.x,z:t.z,r:t.splash,col:10475775,small:!0}));break}case"carrow":{let n=t.tg;if(!n||n.dead){t.done=!0;break}let s=n.air?5:n.sz,r=n.x-t.x,o=n.z-t.z,a=s-t.y,c=Math.hypot(r,a,o),l=t.spd*i;c<=l+.5?(t.done=!0,Kt(n,t.dmg,!1)):(t.vx=r/c*t.spd,t.vy=a/c*t.spd,t.vz=o/c*t.spd,t.x+=t.vx*i,t.y+=t.vy*i,t.z+=t.vz*i);break}case"sarrow":{let n=t.tg;if(!n||n.dead){t.done=!0;break}let s=n.air?5:n.sz,r=n.x-t.x,o=n.z-t.z,a=s-t.y,c=Math.hypot(r,a,o),l=t.spd*i;c<=l+.5?(t.done=!0,Kt(n,t.dmg,!1)):(t.vx=r/c*t.spd,t.vy=a/c*t.spd,t.vz=o/c*t.spd,t.x+=t.vx*i,t.y+=t.vy*i,t.z+=t.vz*i);break}}}d.proj=d.proj.filter(t=>!t.done);let e=d.hero;for(let t of d.eproj){if(t.life-=i,t.x+=t.vx*i,t.z+=t.vz*i,t.life<=0){t.done=!0;continue}if(!e.dead&&Qe(t.x,t.z,e.x,e.z)<2.2){t.done=!0,Do(t.dmg);continue}for(let n of d.soldiers)if(!n.dead&&Qe(t.x,t.z,n.x,n.z)<1.6){t.done=!0,Lo(n,t.dmg);break}if(!t.done&&t.fn&&Qe(t.x,t.z,t.tx,t.tz)<2.4){t.done=!0,t.fn();continue}!t.done&&!t.fn&&t.x*t.x+t.z*t.z<100&&(t.done=!0,Cd(t.dmg))}d.eproj=d.eproj.filter(t=>!t.done)}function B0(i,e,t,n,s){let r=Math.atan2(t-i.z,e-i.x),o=22,a=Math.hypot(e-i.x,t-i.z);d.eproj.push({x:i.x,z:i.z,y:1.6,vx:Math.cos(r)*o,vz:Math.sin(r)*o,dmg:n,life:a/o+.3,tx:e,tz:t,fn:s})}function Tv(i){let e=d.hero,t=d.def?d.def.segs:null;for(let n of d.enemies){if(n.dead)continue;if(n.gone){n.dead=!0;continue}if(n.anim+=i,n.hitT-=i,n.emT>0){n.emT-=i,n.vx=n.vz=0;continue}if(n.launch){let v=n.launch;v.t+=i,n.x+=v.vx*i,n.z+=v.vz*i,v.t>=v.T&&(n.launch=null,n.stunT=Math.max(n.stunT||0,.6)),n.vx=n.vz=0;continue}if(n.slowT>0&&(n.slowT-=i,n.slowT<=0&&(n.slowA=0)),n.burnT>0&&(n.burnT-=i,n.hp-=n.burn*i,n.hp<=0)){bd(n);continue}if(n.stunT>0){n.stunT-=i,n.vx=n.vz=0;continue}if(n.T.boss&&kv(n,i)){n.vx=n.vz=0;continue}if(n.T.heal&&(n.healT-=i,n.healT<=0&&(n.healT=2.4,ie("heal",{x:n.x,z:n.z}),Wt(n.x,n.z,9,v=>{v!==n&&Qe(v.x,v.z,n.x,n.z)<81&&(v.hp=Math.min(v.max,v.hp+v.max*.1))}))),n.retT-=i,n.retT<=0&&(n.retT=.35,n.tgt=null,n.stru=null,!n.air&&!n.T.king)){let v=n.T.ranged?20:n.hunt?70:n.wild?16:8,g=v*v;if(!e.dead&&!(n.wild&&d.dungeon)){let x=Qe(n.x,n.z,e.x,e.z);x<g&&(g=x,n.tgt=e)}if(!n.hunt)for(let x of d.soldiers){if(x.dead)continue;let _=Qe(n.x,n.z,x.x,x.z);_<g&&(g=_,n.tgt=x)}!n.tgt&&!n.wild&&(n.stru=m0(n)),n.hunt&&!n.tgt&&(n.hunt=0)}let s=n.tgt;s&&s.dead&&(s=n.tgt=null),n.stru&&(n.stru.down||!n.stru.l)&&(n.stru=null),!s&&d.dungeon&&!e.dead&&(s=e);let r,o,a,c;if(s)r=s.x,o=s.z,a=n.T.ranged?n.T.ranged:n.r+1.3,c=1;else if(n.stru)r=n.stru.x,o=n.stru.z,a=n.T.ranged?13:n.r+3,c=2;else if(n.wild&&n.home){if(n.wT=(n.wT||0)-i,n.wT<=0||n.wx===void 0){n.wT=Te(2.5,5.5);let v=Te(0,6.28),g=Te(2,13);n.wx=n.home.x+Math.cos(v)*g,n.wz=n.home.z+Math.sin(v)*g}r=n.wx,o=n.wz,a=.8,c=4}else r=0,o=0,a=n.T.ranged?Math.max(n.T.ranged,10+n.r):9.5+n.r,c=3;let l=r-n.x,h=o-n.z,u=Math.hypot(l,h)||1,p=n.x,m=n.z,f=-1;if(u>a){let v=n.spd*(n.slowT>0?1-n.slowA:1)*(c===4?.45:1)*i,g=n.x+l/u*v,x=n.z+h/u*v;if(!n.air&&t&&(f=f0(n,g,x),f>=0)){let _=p0(f);if(_>=0){let w=Math.hypot(n.x,n.z),y=Math.atan2(n.z,n.x),D=_*pi-y;D=Math.atan2(Math.sin(D),Math.cos(D));let A=y+Math.sign(D)*Math.min(Math.abs(D),v/Math.max(w,1));g=Math.cos(A)*w,x=Math.sin(A)*w,f=-1}else g=n.x,x=n.z}n.x=g,n.z=x,n.face=Math.atan2(h,l)}if(f>=0||u<=a&&c!==4){if(f>=0){let v=Math.hypot(n.x,n.z)>=Ot;n.face=v?Math.atan2(-n.z,-n.x):Math.atan2(n.z,n.x)}else n.face=Math.atan2(h,l);if(n.acd-=i,n.acd<=0){if(n.acd=n.T.ranged?1.6:1,n.atk=.25,n.T.bomb){n.hp=0,bd(n);continue}let v=n.dmg*(n.T.siege||1);if(f>=0){let g=t[f];n.T.ranged?B0(n,g.x,g.z,0,()=>wo(f,v)):wo(f,v)}else if(c===2){let g=n.stru;n.T.ranged?B0(n,g.x,g.z,0,()=>To(g,v)):To(g,v)}else if(n.T.ranged){let g=Math.atan2(h,l);d.eproj.push({x:n.x,z:n.z,y:1.6,vx:Math.cos(g)*22,vz:Math.sin(g)*22,dmg:n.dmg,life:1.4})}else c===3?Cd(n.dmg):s===e?Do(n.dmg):Lo(s,n.dmg)}}n.atk>0&&(n.atk-=i),n.vx=(n.x-p)/i,n.vz=(n.z-m)/i}if(!(d.frame&1))for(let n of d.enemies)n.dead||n.T.boss||n.launch||n.emT>0||Wt(n.x,n.z,3,s=>{if(s===n||s.air!==n.air)return;let r=n.x-s.x,o=n.z-s.z,a=Math.hypot(r,o),c=(n.r+s.r)*.85;if(a>.01&&a<c){let l=(c-a)*.25;n.x+=r/a*l,n.z+=o/a*l}});d.enemies=d.enemies.filter(n=>!n.dead)}function Ev(i){let e=yi(),t=fi[e.tier],n=d.hero,s=sn();for(let r of d.soldiers){if(r.dead){r.respT-=i,r.respT<=0&&(r.dead=!1,r.hp=r.max,r.x=Te(-3,3),r.z=10,ie("soldierUp",{}));continue}if(r.anim+=i,r.cd-=i,r.retT-=i,r.retT<=0){r.retT=.3;let p=ha(r.x,r.z,t.range?t.range:10);r.tgt=p&&Qe(p.x,p.z,n.x,n.z)<30*30?p:null}let o,a,c;r.tgt&&!r.tgt.dead?(o=r.tgt.x,a=r.tgt.z,c=t.range?t.range*.9:r.tgt.r+1):(r.tgt=null,[o,a]=vv(r.i),c=.6);let l=o-r.x,h=a-r.z,u=Math.hypot(l,h)||1;if(r.moving=u>c,r.moving){let p=s.spd*(u>15?1.35:1.05)*i,m=Math.min(p,u-c);r.x+=l/u*m,r.z+=h/u*m,r.face=Math.atan2(h,l)}else if(r.tgt){if(r.face=Math.atan2(h,l),r.cd<=0){r.cd=1/t.rate,r.atk=.2;let p=t.dmg*e.mul*Math.pow(1.25,d.S.ring-1);t.range?(d.proj.push({k:"sarrow",st:e.tier,x:r.x,z:r.z,y:1.6,tg:r.tgt,spd:50,dmg:p,life:2}),e.tier>=3&&ie("shoot",{k:"musket",x:r.x,z:r.z})):(Kt(r.tgt,p,!1),ie("hit",{x:r.tgt.x,z:r.tgt.z,y:1,col:16777215}))}}else r.moving||(r.face=n.face);r.atk>0&&(r.atk-=i)}}function Av(i){let e=d.hero,t=null;if(!e.dead){for(let n of d.pads)if(ei(n)&&Qe(n.dx,n.dz,e.x,e.z)<3.4*3.4){t=n;break}}if(t!==d.curPad&&(d.curPad=t,d.padT=0),t&&t.l<Xn(t)&&(d.padT+=i,d.padT>.25)){let n=cs(t);if(n===0)Sd(t);else if(d.S.coins>0){let s=Math.max(n/1,30),r=Math.min(s*i,d.S.coins,n-t.paid);d.S.coins-=r,t.paid+=r,d.paying=.15,t.paid>=n-.001&&Sd(t)}}d.paying>0&&(d.paying-=i);for(let n of d.pads)!n.l||!ei(n)||n.kind==="tower"&&!n.down&&(Sv(n,i),n.fire>0&&(n.fire-=i))}function Sd(i){let e=d.S,t=i.l,n=i.kind==="armory"?vi().tier:0,s=i.kind==="barracks"?yi().tier:0;switch(i.l++,i.paid=0,e.st.upgrades++,i.kind==="tower"&&e.st.towerUps++,X0(),ie("levelup",{pad:i,before:t}),i.kind){case"expand":e.ring++,e.gems+=25,ie("banner",{icon:"\u{1F6A9}",title:"New land: "+Dn[e.ring].name,sub:"New towers, mines and stronger carrots ahead! +25 \u{1F48E}"}),ie("expand",{ring:e.ring}),ie("checkpoint",{auto:!0}),e.ring===6||e.ring===2||e.ring;break;case"king":d.kingActive=!0,kn("king",-Math.PI/2,{x:0,z:-150,bk:8,bt:3,emT:1});for(let r=0;r<6;r++){let o=-Math.PI/2+Te(-.5,.5);kn("golem",0,{x:Math.cos(o)*160,z:Math.sin(o)*160,emT:.8})}ie("banner",{icon:"\u{1F451}",title:"The Carrot King awakens!",sub:"Defeat him to save the kingdom"});break;case"armory":{let r=vi();r.tier!==n&&ie("banner",{icon:r.icon,title:"NEW WEAPON: "+r.name+"!",sub:"Your knight is way stronger now"});break}case"barracks":{Ad(!1);let r=yi();t===0?ie("banner",{icon:"\u2694\uFE0F",title:"Your army joins you!",sub:"Soldiers ride with you and fight"}):r.tier!==s&&ie("banner",{icon:"\u2694\uFE0F",title:"Army upgraded: "+fi[r.tier].name+"!",sub:r.count+" soldiers fight by your side"});break}case"smith":{let r=sn();d.hero.hp=r.maxhp;break}case"castle":{let r=_i();d.castle.hp=r.maxhp;break}case"stable":(i.l===4||i.l===7||i.l===10)&&ie("banner",{icon:"\u{1F40E}",title:["","","","","White Stallion!","","","Armored Warhorse!","","","Golden Unicorn!"][i.l],sub:"Faster riding, bigger coin magnet"});break;case"tower":i.down=!1,i.reT=0,i.hp=i.hpMax=Dc(i),t===0?ie("banner",{icon:Qn[i.tt].icon,title:Qn[i.tt].name+" built!",sub:"Stand on its pad again to upgrade it",small:!0}):i.l===10&&ie("banner",{icon:"\u2B50",title:Qn[i.tt].name+" MAXED!",sub:"",small:!0});break;case"mine":t===0&&ie("banner",{icon:"\u26CF\uFE0F",title:"Gold mine opened!",sub:"Earns coins all the time",small:!0});break;case"fence":t===0?ie("banner",{icon:"\u{1F9F1}",title:"Palisade built!",sub:"Carrots must break the walls before they reach the castle"}):i.l===4?ie("banner",{icon:"\u{1F9F1}",title:"Stone Walls!",sub:"Much tougher walls",small:!0}):i.l===7?ie("banner",{icon:"\u{1F9F1}",title:"Iron Bastion!",sub:"Spiked walls with iron plates",small:!0}):i.l===10&&ie("banner",{icon:"\u{1F3EF}",title:"Golden Fortress!",sub:"The strongest walls in the land",small:!0});for(let r of d.def.segs)r.dead=!1,r.reT=0;Lc(!0);break;case"traps":t===0&&ie("banner",{icon:"\u{1FAA4}",title:"Spring traps armed!",sub:"Carrots that break in get launched into the sky"});break;case"bombs":t===0&&ie("banner",{icon:"\u{1F4A3}",title:"Bomb field planted!",sub:"Hidden bombs blow up carrots inside the walls"});break}d.income=Ed(),W0(),Lc(!1),Ht()>=1&&e.kingBeaten&&!e.finished&&(e.finished=!0,ie("finished",{}))}function na(i,e,t){let n=qc().cost,s=Math.max(60,Jt()*25);t&&(s*=2.5),d.chests.push({x:i,z:e,v:Math.round(s*(1+.1*ni("gold"))),gold:!!t,t:0})}function Cv(i){let e=d.hero,t=sn().mag;for(let n of d.drops){if(n.t+=i,n.vy-=30*i,n.y+=n.vy*i,n.y<.4&&(n.y=.4,n.vy=Math.abs(n.vy)*.35,n.vx*=.6,n.vz*=.6),e.dead){n.x+=n.vx*i,n.z+=n.vz*i;continue}let s=e.x-n.x,r=e.z-n.z,o=Math.hypot(s,r)||1;if(o<t){n.got=!0,d.S.coins+=n.v,d.S.st.coinsEarned+=n.v,n.bonus||(d.baseEarned=(d.baseEarned||0)+n.v),ie("coin",{v:n.v,x:n.x,z:n.z});continue}if(n.t>8){let a=n.t>8?60:40+(t-o)*3;n.vx+=s/o*a*i*5,n.vz+=r/o*a*i*5;let c=Math.hypot(n.vx,n.vz),l=55;c>l&&(n.vx*=l/c,n.vz*=l/c)}else n.vx*=Math.pow(.05,i),n.vz*=Math.pow(.05,i);n.x+=n.vx*i,n.z+=n.vz*i,o<1.8&&n.t>.25&&(n.got=!0,d.S.coins+=n.v,d.S.st.coinsEarned+=n.v,n.bonus||(d.baseEarned=(d.baseEarned||0)+n.v),ie("coin",{v:n.v}))}if(d.drops=d.drops.filter(n=>!n.got),d.chestT-=i,d.chestT<=0&&(d.chestT=Te(45,75),d.chests.length<3)){let n=d.hero,s=0,r=0;for(let o=0;o<10;o++){let a=Te(0,6.28),c=Te(25,70);s=n.x+Math.cos(a)*c,r=n.z+Math.sin(a)*c;let l=Math.hypot(s,r);if(l<We[d.S.ring]-6&&l>20)break;let h=(We[d.S.ring]-8)/Math.max(1,l);s*=h,r*=h}na(s,r,Math.random()<.15),ie("toast",{text:"\u{1F381} A treasure chest appeared!"})}for(let n of d.chests)if(n.t+=i,!e.dead&&Qe(n.x,n.z,e.x,e.z)<3.5*3.5){n.done=!0,d.S.st.chests++,n.gold&&(d.S.gems+=3),Math.random()<(n.gold?.85:.3)&&d.loot.push({it:xi(Ws(n.gold?2:0,d.B.luck||0)),x:n.x+1.5,z:n.z+1.5,t:0});let s=Math.min(20,Math.max(4,Math.round(n.v/15)));for(let r=0;r<s;r++){let o=Te(0,6.28),a=Te(3,9);d.drops.push({bonus:!0,x:n.x,z:n.z,y:1.5,vx:Math.cos(o)*a,vz:Math.sin(o)*a,vy:Te(10,16),v:Math.floor(n.v/s)+(r<n.v%s?1:0),t:0})}ie("chest",{x:n.x,z:n.z,gold:n.gold,v:n.v})}d.chests=d.chests.filter(n=>!n.done);for(let n of d.loot)n.t+=i,!e.dead&&n.t>.4&&Qe(n.x,n.z,e.x,e.z)<t*t&&(n.done=!0,as(n.it));d.loot=d.loot.filter(n=>!n.done)}function j0(i){let e=d.S.st;return i.startsWith("kt:")?e.kt[i.slice(3)]||0:e[i]||0}function Q0(i){let e=d.S,t=e.ring,n=Math.max(80,qc().cost),s=qh.filter(l=>Ni[l].ring<=t&&l!=="grunt"&&Ni[l].w>0),r=[()=>({t:"kills",n:25+8*t,txt:"Smash {n} carrots"}),()=>({t:"upgrades",n:4+t,txt:"Upgrade anything {n} times"}),()=>({t:"towerUps",n:3+Math.ceil(t/2),txt:"Upgrade towers {n} times"}),()=>({t:"coinsEarned",n:Math.round(n*2.5/10)*10,txt:"Collect {n} coins"}),()=>({t:"chests",n:2,txt:"Open {n} treasure chests"}),()=>({t:"raids",n:1,txt:"Survive the next night raid"})];s.length&&r.push(()=>{let l=s[Math.floor(Math.random()*s.length)];return{t:"kt:"+l,n:6+2*t,txt:"Defeat {n} "+Ni[l].name+"s"}}),t>=3&&r.push(()=>({t:"bosses",n:1,txt:"Defeat a raid boss"}));let o=(e.quests||[]).map(l=>l.t),a,c=0;do a=r[Math.floor(Math.random()*r.length)](),c++;while(o.includes(a.t)&&c<20);return a.base=j0(a.t),a.txt=a.txt.replace("{n}",a.n.toLocaleString("en")),a.coins=Math.round(Math.max(80,Jt()*45)/5)*5,a.gems=4+t,a}function Zc(i){return Math.min(i.n,j0(i.t)-i.base)}function Rv(){let i=d.S;i.quests.forEach((e,t)=>{Zc(e)>=e.n&&(i.coins+=e.coins,i.gems+=e.gems,ie("quest",{q:e}),i.quests[t]=Q0(t))})}function Pv(){let i=d.S;i.tut===0&&d.time>1?(i.tut=1,ie("tip",{text:"Drag anywhere to ride your horse. Your knight shoots by himself!"})):i.tut===1&&d.time>7?(i.tut=2,ie("tip",{text:"Ride onto a glowing pad to build. Follow the bouncing arrow!"})):i.tut===2&&i.st.upgrades>=1?(i.tut=3,ie("tip",{text:"Carrots drop coins. Smash them and keep building!"})):i.tut===3&&i.st.upgrades>=5?(i.tut=4,ie("tip",{text:"Tip: the Barracks gives you an army that rides with you."})):i.tut===4&&d.raidT<25&&d.raidT>20&&(i.tut=5,ie("tip",{text:"Raids are coming! Build the Palisade, traps and bombs to protect the castle."}))}function Rd(i){if(d.over)return;d.time+=i,d.S.time+=i,d.frame=(d.frame||0)+1,d.dungeon||(d.tod=(d.tod+i/jr)%1,d.S.tod=d.tod),d.combo.n&&(d.combo.t-=i,d.combo.t<=0&&(d.combo.n=0)),d.cryT>0&&(d.cryT-=i);for(let s in d.ab)d.ab[s]>0&&(d.ab[s]-=i);let e=d.hero,t=sn();if(e.inv>0&&(e.inv-=i),(e.dashT>0||e.jumpT>0)&&Lv(i),e.dead)e.respT-=i,e.respT<=0&&(e.dead=!1,e.hp=t.maxhp,e.x=0,e.z=14,ie("heroUp",{}));else if(!(e.dashT>0||e.jumpT>0)){let s=d.joy.x,r=d.joy.z,o=Math.hypot(s,r);if(o>1&&(s/=o,r/=o),e.moving=o>.1,e.moving&&(e.x+=s*t.spd*i,e.z+=r*t.spd*i,e.face=Math.atan2(r,s),e.anim+=i),!d.dungeon){let a=We[d.S.ring]-1.5,c=Math.hypot(e.x,e.z);if(c>a&&(e.x*=a/c,e.z*=a/c),c<10.5){let l=10.5/Math.max(c,.01);e.x*=l,e.z*=l}}e.hurtT+=i,e.hurtT>4&&(e.hp=Math.min(t.maxhp,e.hp+t.maxhp*.06*i))}d.castle.hurtT+=i,yv(),bv(i),d.stormCd>0&&(d.stormCd-=i);let n=_i();if(d.castle.cd-=i,d.castle.cd<=0){let s=ha(0,0,n.range);if(s){d.castle.cd=1/n.rate;for(let r of[-6,6])d.proj.push({k:"carrow",x:r,z:-2,y:12,tg:s,spd:50,dmg:n.dmg,life:2})}}if(d.castle.hurtT>6&&(d.castle.hp=Math.min(n.maxhp,d.castle.hp+n.maxhp*.01*i)),d.dungeon||Av(i),Ev(i),d.dungeon||(v0(i),g0(i)),Tv(i),wv(i),Cv(i),zv(i),U0(i),d.mineT+=i,d.income>0){let s=d.income*i;d.S.coins+=s,d.S.st.coinsEarned+=s,d.baseEarned=(d.baseEarned||0)+s}if(d.mineT>4){d.mineT=0;for(let s of d.pads)s.kind==="mine"&&s.l&&ei(s)&&ie("mineTick",{pad:s,v:Math.round(da(s)*4)})}if(d.ernT=(d.ernT||0)+i,d.ernT>=5){let s=d.baseEarned-(d.ernLast??d.baseEarned);d.ernLast=d.baseEarned,d.S.ern=(d.S.ern||2)*.9+s/d.ernT*.1,d.ernT=0}d.questT+=i,d.questT>.5&&(d.questT=0,Rv(),Pv(),d.guide=qc())}function Iv(i){let e=Jp.find(s=>s.id===i),t=ni(i);if(!e||t>=e.max)return!1;let n=jp(t);return d.S.gems<n?!1:(d.S.gems-=n,d.S.perks[i]=t+1,d.income=Ed(),i==="fort"&&(d.castle.hp=_i().maxhp),i==="army"&&Ad(!1),!0)}function Pd(i){i=(i||"").trim().toLowerCase();let e=Qp[i];return e?d.S.codes[i]?{ok:!1,msg:"Code already used on this save"}:(d.S.codes[i]=!0,e.coins&&(d.S.coins+=e.coins),e.gems&&(d.S.gems+=e.gems),{ok:!0,msg:e.msg}):{ok:!1,msg:"Unknown code"}}function O0(){let i=vi();return i.dmg*i.rate*(i.pellets||1)*(1+(d.B.multi||0)*.6)}var Dv=()=>1-(d.B.cdr||0)/100;function H0(){let i=d.hero;return Math.hypot(d.joy.x,d.joy.z)>.15?Math.atan2(d.joy.z,d.joy.x):i.face}function Id(i){return i==="storm"?d.stormCd:d.ab[i]}function Kc(i){if(i==="storm")return ua().cd;let e=d.S.skills||{};return(e0[i].cd-(i==="charge"?.5*(e.chargeM||0):0))*Dv()}function Sr(i){let e=d.hero;if(e.dead||d.over)return!1;if(i==="storm"){let t=J0();return t&&(d.S.st.abil=(d.S.st.abil||0)+1),t}if(d.ab[i]>0||e.dashT>0||e.jumpT>0)return!1;if(d.ab[i]=Kc(i),d.S.st.abil=(d.S.st.abil||0)+1,i==="charge")e.dashT=.38,e.dashA=H0(),e.face=e.dashA,e.inv=.45,e.hitSet=[],ie("charge",{});else if(i==="slam"){let t=H0(),n=11;e.jumpT=.6,e.jumpMax=.6,e.jx0=e.x,e.jz0=e.z,e.jx1=e.x+Math.cos(t)*n,e.jz1=e.z+Math.sin(t)*n,e.inv=.7,e.face=t,ie("jump",{})}else if(i==="cry"){d.cryT=8+(d.B.cryT||0);let t=sn();e.hp=Math.min(t.maxhp,e.hp+t.maxhp*.25);for(let n of d.soldiers)n.dead||(n.hp=Math.min(n.max,n.hp+n.max*.4));ie("cry",{x:e.x,z:e.z})}return!0}function G0(){if(d.dungeon)return;let i=d.hero,e=We[d.S.ring]-1.5,t=Math.hypot(i.x,i.z);if(t>e&&(i.x*=e/t,i.z*=e/t),t<10.5){let n=10.5/Math.max(t,.01);i.x*=n,i.z*=n}}function Lv(i){let e=d.hero;if(e.dashT>0){e.dashT-=i;let t=55;e.x+=Math.cos(e.dashA)*t*i,e.z+=Math.sin(e.dashA)*t*i,e.anim+=i*2,e.moving=!0,G0();let n=O0()*1.6*(1+(d.B.chargeD||0)/100);Wt(e.x,e.z,5,s=>{e.hitSet.includes(s)||s.air||Qe(e.x,e.z,s.x,s.z)<(3+s.r)**2&&(e.hitSet.push(s),Kt(s,n,!1,"hero"),s.T.boss||(s.x+=Math.cos(e.dashA)*4+Math.cos(e.dashA+Math.PI/2)*(Math.random()-.5)*6,s.z+=Math.sin(e.dashA)*4,s.stunT=.6))})}else if(e.jumpT>0){e.jumpT-=i;let t=1-Math.max(0,e.jumpT)/e.jumpMax;if(e.x=e.jx0+(e.jx1-e.jx0)*t,e.z=e.jz0+(e.jz1-e.jz0)*t,e.jy=Math.sin(t*Math.PI)*7,G0(),e.jumpT<=0){e.jy=0;let n=7.5*(1+(d.B.slamD||0)/200),s=O0()*2.6*(1+(d.B.slamD||0)/100);Wt(e.x,e.z,n+3,r=>{if(Qe(e.x,e.z,r.x,r.z)<(n+r.r)**2)if(Kt(r,s,!0,"hero"),r.T.boss)r.stunT=.5;else{r.stunT=1.8;let o=Math.atan2(r.z-e.z,r.x-e.x);r.x+=Math.cos(o)*3,r.z+=Math.sin(o)*3}}),ie("slam",{x:e.x,z:e.z,r:n})}}}function kv(i,e){let t=d.hero,n=es[i.bk||Math.min(8,d.S.ring)]||es[1];if(i.dashT>0){i.dashT-=e,i.x+=Math.cos(i.dashA)*32*e,i.z+=Math.sin(i.dashA)*32*e,i.anim+=e*3,!t.dead&&Qe(i.x,i.z,t.x,t.z)<(i.r+2.5)**2&&!i.dashHit&&(i.dashHit=!0,Do(i.dmg*1.2));for(let a of d.soldiers)!a.dead&&Qe(i.x,i.z,a.x,a.z)<(i.r+1.5)**2&&Lo(a,i.dmg);return!0}if(i.windT>0){if(i.windT-=e,i.windT<=0&&i.pending){let a=i.pending;if(i.pending=null,a==="charge"&&(i.dashT=.9,i.dashHit=!1),a==="fan"){for(let c=0;c<20;c++){let l=c/20*Math.PI*2+i.anim;d.eproj.push({x:i.x,z:i.z,y:2,vx:Math.cos(l)*18,vz:Math.sin(l)*18,dmg:i.dmg*.5,life:2.2,big:!0})}ie("bossFan",{x:i.x,z:i.z})}}return!0}if(i.bt=(i.bt===void 0?3:i.bt)-e,i.bt>0)return!1;let s=!t.dead&&Qe(i.x,i.z,t.x,t.z)<40*40,r=i.k==="king"?["slam","fan","summon","charge","meteor"]:n.atk,o=r[Math.floor(Math.random()*r.length)];if(i.bt=(i.k==="king"?3:4.5)+Math.random()*2,o==="slam")d.tele.push({k:"circle",x:i.x,z:i.z,r:8+i.r,t:0,T:1.3,dmg:i.dmg*1.4}),i.windT=1.3;else if(o==="summon"){for(let a=0;a<5;a++)kn("runner",0,{x:i.x+Te(-4,4),z:i.z+Te(-4,4),raid:i.raid});ie("summon",{x:i.x,z:i.z})}else if(o==="fan")i.windT=.8,i.pending="fan",d.tele.push({k:"circle",x:i.x,z:i.z,r:i.r+3,t:0,T:.8,dmg:0});else if(o==="charge"&&s)i.dashA=Math.atan2(t.z-i.z,t.x-i.x),i.face=i.dashA,i.windT=1,i.pending="charge",d.tele.push({k:"line",x:i.x,z:i.z,a:i.dashA,len:30,w:i.r*2+1,t:0,T:1,dmg:0});else if(o==="meteor"&&s)for(let a=0;a<6;a++)d.tele.push({k:"circle",x:t.x+Te(-9,9),z:t.z+Te(-9,9),r:4,t:-a*.15,T:1.4,dmg:i.dmg*.9,meteor:!0});else d.tele.push({k:"circle",x:i.x,z:i.z,r:8+i.r,t:0,T:1.3,dmg:i.dmg*1.4}),i.windT=1.3;return!0}function zv(i){let e=d.hero;for(let t of d.tele)if(t.t+=i,!(t.t<t.T)&&(t.done=!0,!(t.k!=="circle"||!t.dmg))){!e.dead&&Qe(e.x,e.z,t.x,t.z)<t.r*t.r&&Do(t.dmg);for(let n of d.soldiers)!n.dead&&Qe(n.x,n.z,t.x,t.z)<t.r*t.r&&Lo(n,t.dmg);if(d.def&&Fi())for(let n of d.def.segs)!n.dead&&Qe(n.x,n.z,t.x,t.z)<(t.r+2)**2&&wo(n.i,t.dmg);for(let n of d.pads)n.kind==="tower"&&n.l&&!n.down&&Qe(n.x,n.z,t.x,t.z)<(t.r+2)**2&&To(n,t.dmg);ie("explode",{x:t.x,z:t.z,r:t.r,col:t.meteor?16734746:16747082})}d.tele=d.tele.filter(t=>!t.done)}var Lf="170";var Uv=0,em=1,Nv=2;var og=1,kf=2,ps=3,Qs=0,Mn=1,on=2,Vi=0,Pa=1,bn=2,tm=3,nm=4,Fv=5,Ir=100,Bv=101,Ov=102,Hv=103,Gv=104,Vv=200,Wv=201,Xv=202,qv=203,du=204,uu=205,Yv=206,$v=207,Zv=208,Kv=209,Jv=210,jv=211,Qv=212,e1=213,t1=214,fu=0,pu=1,mu=2,ka=3,gu=4,xu=5,vu=6,yu=7,cg=0,n1=1,i1=2,js=0,zf=1,Uf=2,Nf=3,ec=4,s1=5,Ff=6,Bf=7;var lg=300,za=301,Ua=302,_u=303,Mu=304,jl=306,Yo=1e3,wi=1001,bu=1002,$n=1003,r1=1004;var Jc=1005;var si=1006,Ld=1007;var gs=1008;var Ei=1009,hg=1010,dg=1011,$o=1012,Of=1013,kr=1014,Gi=1015,Pi=1016,Hf=1017,Gf=1018,Na=1020,ug=35902,fg=1021,pg=1022,Ti=1023,mg=1024,gg=1025,Ia=1026,Fa=1027,tc=1028,Vf=1029,xg=1030,Wf=1031;var Xf=1033,Ml=33776,bl=33777,Sl=33778,wl=33779,Su=35840,wu=35841,Tu=35842,Eu=35843,Au=36196,Cu=37492,Ru=37496,Pu=37808,Iu=37809,Du=37810,Lu=37811,ku=37812,zu=37813,Uu=37814,Nu=37815,Fu=37816,Bu=37817,Ou=37818,Hu=37819,Gu=37820,Vu=37821,Tl=36492,Wu=36494,Xu=36495,vg=36283,qu=36284,Yu=36285,$u=36286;var El=2300,Zu=2301,kd=2302,im=2400,sm=2401,rm=2402;var a1=3200,o1=3201;var yg=0,c1=1,Js="",_n="srgb",Wa="srgb-linear",Ql="linear",ft="srgb";var fa=7680;var am=519,l1=512,h1=513,d1=514,_g=515,u1=516,f1=517,p1=518,m1=519,om=35044,Mg=35048;var cm="300 es",xs=2e3,Al=2001,er=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],lm=1234567,Go=Math.PI/180,Zo=180/Math.PI;function Xa(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(vn[i&255]+vn[i>>8&255]+vn[i>>16&255]+vn[i>>24&255]+"-"+vn[e&255]+vn[e>>8&255]+"-"+vn[e>>16&15|64]+vn[e>>24&255]+"-"+vn[t&63|128]+vn[t>>8&255]+"-"+vn[t>>16&255]+vn[t>>24&255]+vn[n&255]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]).toLowerCase()}function an(i,e,t){return Math.max(e,Math.min(t,i))}function qf(i,e){return(i%e+e)%e}function g1(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function x1(i,e,t){return i!==e?(t-i)/(e-i):0}function Vo(i,e,t){return(1-t)*i+t*e}function v1(i,e,t,n){return Vo(i,e,1-Math.exp(-t*n))}function y1(i,e=1){return e-Math.abs(qf(i,e*2)-e)}function _1(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function M1(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function b1(i,e){return i+Math.floor(Math.random()*(e-i+1))}function S1(i,e){return i+Math.random()*(e-i)}function w1(i){return i*(.5-Math.random())}function T1(i){i!==void 0&&(lm=i);let e=lm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function E1(i){return i*Go}function A1(i){return i*Zo}function C1(i){return(i&i-1)===0&&i!==0}function R1(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function P1(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function I1(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),p=o((e-n)/2),m=r((n-e)/2),f=o((n-e)/2);switch(s){case"XYX":i.set(a*h,c*u,c*p,a*l);break;case"YZY":i.set(c*p,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*p,a*h,a*l);break;case"XZX":i.set(a*h,c*f,c*m,a*l);break;case"YXY":i.set(c*m,a*h,c*f,a*l);break;case"ZYZ":i.set(c*f,c*m,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ca(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Tn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var bg={DEG2RAD:Go,RAD2DEG:Zo,generateUUID:Xa,clamp:an,euclideanModulo:qf,mapLinear:g1,inverseLerp:x1,lerp:Vo,damp:v1,pingpong:y1,smoothstep:_1,smootherstep:M1,randInt:b1,randFloat:S1,randFloatSpread:w1,seededRandom:T1,degToRad:E1,radToDeg:A1,isPowerOfTwo:C1,ceilPowerOfTwo:R1,floorPowerOfTwo:P1,setQuaternionFromProperEuler:I1,normalize:Tn,denormalize:Ca},le=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(an(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xe=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],p=n[2],m=n[5],f=n[8],v=s[0],g=s[3],x=s[6],_=s[1],w=s[4],y=s[7],D=s[2],A=s[5],R=s[8];return r[0]=o*v+a*_+c*D,r[3]=o*g+a*w+c*A,r[6]=o*x+a*y+c*R,r[1]=l*v+h*_+u*D,r[4]=l*g+h*w+u*A,r[7]=l*x+h*y+u*R,r[2]=p*v+m*_+f*D,r[5]=p*g+m*w+f*A,r[8]=p*x+m*y+f*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,p=a*c-h*r,m=l*r-o*c,f=t*u+n*p+s*m;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/f;return e[0]=u*v,e[1]=(s*l-h*n)*v,e[2]=(a*n-s*o)*v,e[3]=p*v,e[4]=(h*t-s*c)*v,e[5]=(s*r-a*t)*v,e[6]=m*v,e[7]=(n*c-l*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(zd.makeScale(e,t)),this}rotate(e){return this.premultiply(zd.makeRotation(-e)),this}translate(e,t){return this.premultiply(zd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},zd=new Xe;function Sg(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Cl(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function D1(){let i=Cl("canvas");return i.style.display="block",i}var hm={};function Oo(i){i in hm||(hm[i]=!0,console.warn(i))}function L1(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function k1(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function z1(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var it={enabled:!0,workingColorSpace:Wa,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===ft&&(i.r=vs(i.r),i.g=vs(i.g),i.b=vs(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===ft&&(i.r=Da(i.r),i.g=Da(i.g),i.b=Da(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Js?Ql:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function vs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Da(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var dm=[.64,.33,.3,.6,.15,.06],um=[.2126,.7152,.0722],fm=[.3127,.329],pm=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mm=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);it.define({[Wa]:{primaries:dm,whitePoint:fm,transfer:Ql,toXYZ:pm,fromXYZ:mm,luminanceCoefficients:um,workingColorSpaceConfig:{unpackColorSpace:_n},outputColorSpaceConfig:{drawingBufferColorSpace:_n}},[_n]:{primaries:dm,whitePoint:fm,transfer:ft,toXYZ:pm,fromXYZ:mm,luminanceCoefficients:um,outputColorSpaceConfig:{drawingBufferColorSpace:_n}}});var pa,Ku=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{pa===void 0&&(pa=Cl("canvas")),pa.width=e.width,pa.height=e.height;let n=pa.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=pa}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Cl("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=vs(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(vs(t[n]/255)*255):t[n]=vs(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},U1=0,Rl=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:U1++}),this.uuid=Xa(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ud(s[o].image)):r.push(Ud(s[o]))}else r=Ud(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ud(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ku.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var N1=0,Nn=class i extends er{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=wi,s=wi,r=si,o=gs,a=Ti,c=Ei,l=i.DEFAULT_ANISOTROPY,h=Js){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:N1++}),this.uuid=Xa(),this.name="",this.source=new Rl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==lg)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Yo:e.x=e.x-Math.floor(e.x);break;case wi:e.x=e.x<0?0:1;break;case bu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Yo:e.y=e.y-Math.floor(e.y);break;case wi:e.y=e.y<0?0:1;break;case bu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Nn.DEFAULT_IMAGE=null;Nn.DEFAULT_MAPPING=lg;Nn.DEFAULT_ANISOTROPY=1;var Bt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],p=c[1],m=c[5],f=c[9],v=c[2],g=c[6],x=c[10];if(Math.abs(h-p)<.01&&Math.abs(u-v)<.01&&Math.abs(f-g)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+v)<.1&&Math.abs(f+g)<.1&&Math.abs(l+m+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(l+1)/2,y=(m+1)/2,D=(x+1)/2,A=(h+p)/4,R=(u+v)/4,P=(f+g)/4;return w>y&&w>D?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=A/n,r=R/n):y>D?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=A/s,r=P/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=R/r,s=P/r),this.set(n,s,r,t),this}let _=Math.sqrt((g-f)*(g-f)+(u-v)*(u-v)+(p-h)*(p-h));return Math.abs(_)<.001&&(_=1),this.x=(g-f)/_,this.y=(u-v)/_,this.z=(p-h)/_,this.w=Math.acos((l+m+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ju=class extends er{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Bt(0,0,e,t),this.scissorTest=!1,this.viewport=new Bt(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:si,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Nn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Rl(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cn=class extends Ju{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Pl=class extends Nn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=$n,this.minFilter=$n,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ju=class extends Nn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=$n,this.minFilter=$n,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Sn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],p=r[o+0],m=r[o+1],f=r[o+2],v=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=p,e[t+1]=m,e[t+2]=f,e[t+3]=v;return}if(u!==v||c!==p||l!==m||h!==f){let g=1-a,x=c*p+l*m+h*f+u*v,_=x>=0?1:-1,w=1-x*x;if(w>Number.EPSILON){let D=Math.sqrt(w),A=Math.atan2(D,x*_);g=Math.sin(g*A)/D,a=Math.sin(a*A)/D}let y=a*_;if(c=c*g+p*y,l=l*g+m*y,h=h*g+f*y,u=u*g+v*y,g===1-a){let D=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=D,l*=D,h*=D,u*=D}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],p=r[o+1],m=r[o+2],f=r[o+3];return e[t]=a*f+h*u+c*m-l*p,e[t+1]=c*f+h*p+l*u-a*m,e[t+2]=l*f+h*m+a*p-c*u,e[t+3]=h*f-a*u-c*p-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),p=c(n/2),m=c(s/2),f=c(r/2);switch(o){case"XYZ":this._x=p*h*u+l*m*f,this._y=l*m*u-p*h*f,this._z=l*h*f+p*m*u,this._w=l*h*u-p*m*f;break;case"YXZ":this._x=p*h*u+l*m*f,this._y=l*m*u-p*h*f,this._z=l*h*f-p*m*u,this._w=l*h*u+p*m*f;break;case"ZXY":this._x=p*h*u-l*m*f,this._y=l*m*u+p*h*f,this._z=l*h*f+p*m*u,this._w=l*h*u-p*m*f;break;case"ZYX":this._x=p*h*u-l*m*f,this._y=l*m*u+p*h*f,this._z=l*h*f-p*m*u,this._w=l*h*u+p*m*f;break;case"YZX":this._x=p*h*u+l*m*f,this._y=l*m*u+p*h*f,this._z=l*h*f-p*m*u,this._w=l*h*u-p*m*f;break;case"XZY":this._x=p*h*u-l*m*f,this._y=l*m*u-p*h*f,this._z=l*h*f+p*m*u,this._w=l*h*u+p*m*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],p=n+a+u;if(p>0){let m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-l)*m,this._z=(o-s)*m}else if(n>a&&n>u){let m=2*Math.sqrt(1+n-a-u);this._w=(h-c)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+l)/m}else if(a>u){let m=2*Math.sqrt(1+a-n-u);this._w=(r-l)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(c+h)/m}else{let m=2*Math.sqrt(1+u-n-a);this._w=(o-s)/m,this._x=(r+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(an(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let m=1-t;return this._w=m*o+t*this._w,this._x=m*n+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,p=Math.sin(t*h)/l;return this._w=o*u+this._w*p,this._x=n*u+this._x*p,this._y=s*u+this._y*p,this._z=r*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Nd.copy(this).projectOnVector(e),this.sub(Nd)}reflect(e){return this.sub(Nd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(an(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Nd=new L,gm=new Sn,ys=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Mi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Mi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Mi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Mi):Mi.fromBufferAttribute(r,o),Mi.applyMatrix4(e.matrixWorld),this.expandByPoint(Mi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),jc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),jc.copy(n.boundingBox)),jc.applyMatrix4(e.matrixWorld),this.union(jc)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Mi),Mi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ko),Qc.subVectors(this.max,ko),ma.subVectors(e.a,ko),ga.subVectors(e.b,ko),xa.subVectors(e.c,ko),Xs.subVectors(ga,ma),qs.subVectors(xa,ga),wr.subVectors(ma,xa);let t=[0,-Xs.z,Xs.y,0,-qs.z,qs.y,0,-wr.z,wr.y,Xs.z,0,-Xs.x,qs.z,0,-qs.x,wr.z,0,-wr.x,-Xs.y,Xs.x,0,-qs.y,qs.x,0,-wr.y,wr.x,0];return!Fd(t,ma,ga,xa,Qc)||(t=[1,0,0,0,1,0,0,0,1],!Fd(t,ma,ga,xa,Qc))?!1:(el.crossVectors(Xs,qs),t=[el.x,el.y,el.z],Fd(t,ma,ga,xa,Qc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Mi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Mi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ls[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ls[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ls[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ls[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ls[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ls[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ls[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ls[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ls),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ls=[new L,new L,new L,new L,new L,new L,new L,new L],Mi=new L,jc=new ys,ma=new L,ga=new L,xa=new L,Xs=new L,qs=new L,wr=new L,ko=new L,Qc=new L,el=new L,Tr=new L;function Fd(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Tr.fromArray(i,r);let a=s.x*Math.abs(Tr.x)+s.y*Math.abs(Tr.y)+s.z*Math.abs(Tr.z),c=e.dot(Tr),l=t.dot(Tr),h=n.dot(Tr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var F1=new ys,zo=new L,Bd=new L,zr=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):F1.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;zo.subVectors(e,this.center);let t=zo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(zo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Bd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(zo.copy(e.center).add(Bd)),this.expandByPoint(zo.copy(e.center).sub(Bd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},hs=new L,Od=new L,tl=new L,Ys=new L,Hd=new L,nl=new L,Gd=new L,Qu=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=hs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hs.copy(this.origin).addScaledVector(this.direction,t),hs.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Od.copy(e).add(t).multiplyScalar(.5),tl.copy(t).sub(e).normalize(),Ys.copy(this.origin).sub(Od);let r=e.distanceTo(t)*.5,o=-this.direction.dot(tl),a=Ys.dot(this.direction),c=-Ys.dot(tl),l=Ys.lengthSq(),h=Math.abs(1-o*o),u,p,m,f;if(h>0)if(u=o*c-a,p=o*a-c,f=r*h,u>=0)if(p>=-f)if(p<=f){let v=1/h;u*=v,p*=v,m=u*(u+o*p+2*a)+p*(o*u+p+2*c)+l}else p=r,u=Math.max(0,-(o*p+a)),m=-u*u+p*(p+2*c)+l;else p=-r,u=Math.max(0,-(o*p+a)),m=-u*u+p*(p+2*c)+l;else p<=-f?(u=Math.max(0,-(-o*r+a)),p=u>0?-r:Math.min(Math.max(-r,-c),r),m=-u*u+p*(p+2*c)+l):p<=f?(u=0,p=Math.min(Math.max(-r,-c),r),m=p*(p+2*c)+l):(u=Math.max(0,-(o*r+a)),p=u>0?r:Math.min(Math.max(-r,-c),r),m=-u*u+p*(p+2*c)+l);else p=o>0?-r:r,u=Math.max(0,-(o*p+a)),m=-u*u+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Od).addScaledVector(tl,p),m}intersectSphere(e,t){hs.subVectors(e.center,this.origin);let n=hs.dot(this.direction),s=hs.dot(hs)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return l>=0?(n=(e.min.x-p.x)*l,s=(e.max.x-p.x)*l):(n=(e.max.x-p.x)*l,s=(e.min.x-p.x)*l),h>=0?(r=(e.min.y-p.y)*h,o=(e.max.y-p.y)*h):(r=(e.max.y-p.y)*h,o=(e.min.y-p.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-p.z)*u,c=(e.max.z-p.z)*u):(a=(e.max.z-p.z)*u,c=(e.min.z-p.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,hs)!==null}intersectTriangle(e,t,n,s,r){Hd.subVectors(t,e),nl.subVectors(n,e),Gd.crossVectors(Hd,nl);let o=this.direction.dot(Gd),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ys.subVectors(this.origin,e);let c=a*this.direction.dot(nl.crossVectors(Ys,nl));if(c<0)return null;let l=a*this.direction.dot(Hd.cross(Ys));if(l<0||c+l>o)return null;let h=-a*Ys.dot(Gd);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ct=class i{constructor(e,t,n,s,r,o,a,c,l,h,u,p,m,f,v,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,u,p,m,f,v,g)}set(e,t,n,s,r,o,a,c,l,h,u,p,m,f,v,g){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=c,x[2]=l,x[6]=h,x[10]=u,x[14]=p,x[3]=m,x[7]=f,x[11]=v,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/va.setFromMatrixColumn(e,0).length(),r=1/va.setFromMatrixColumn(e,1).length(),o=1/va.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let p=o*h,m=o*u,f=a*h,v=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=m+f*l,t[5]=p-v*l,t[9]=-a*c,t[2]=v-p*l,t[6]=f+m*l,t[10]=o*c}else if(e.order==="YXZ"){let p=c*h,m=c*u,f=l*h,v=l*u;t[0]=p+v*a,t[4]=f*a-m,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=m*a-f,t[6]=v+p*a,t[10]=o*c}else if(e.order==="ZXY"){let p=c*h,m=c*u,f=l*h,v=l*u;t[0]=p-v*a,t[4]=-o*u,t[8]=f+m*a,t[1]=m+f*a,t[5]=o*h,t[9]=v-p*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let p=o*h,m=o*u,f=a*h,v=a*u;t[0]=c*h,t[4]=f*l-m,t[8]=p*l+v,t[1]=c*u,t[5]=v*l+p,t[9]=m*l-f,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let p=o*c,m=o*l,f=a*c,v=a*l;t[0]=c*h,t[4]=v-p*u,t[8]=f*u+m,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=m*u+f,t[10]=p-v*u}else if(e.order==="XZY"){let p=o*c,m=o*l,f=a*c,v=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=p*u+v,t[5]=o*h,t[9]=m*u-f,t[2]=f*u-m,t[6]=a*h,t[10]=v*u+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(B1,e,O1)}lookAt(e,t,n){let s=this.elements;return qn.subVectors(e,t),qn.lengthSq()===0&&(qn.z=1),qn.normalize(),$s.crossVectors(n,qn),$s.lengthSq()===0&&(Math.abs(n.z)===1?qn.x+=1e-4:qn.z+=1e-4,qn.normalize(),$s.crossVectors(n,qn)),$s.normalize(),il.crossVectors(qn,$s),s[0]=$s.x,s[4]=il.x,s[8]=qn.x,s[1]=$s.y,s[5]=il.y,s[9]=qn.y,s[2]=$s.z,s[6]=il.z,s[10]=qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],p=n[9],m=n[13],f=n[2],v=n[6],g=n[10],x=n[14],_=n[3],w=n[7],y=n[11],D=n[15],A=s[0],R=s[4],P=s[8],S=s[12],M=s[1],I=s[5],G=s[9],H=s[13],Y=s[2],ee=s[6],Z=s[10],ne=s[14],q=s[3],de=s[7],xe=s[11],E=s[15];return r[0]=o*A+a*M+c*Y+l*q,r[4]=o*R+a*I+c*ee+l*de,r[8]=o*P+a*G+c*Z+l*xe,r[12]=o*S+a*H+c*ne+l*E,r[1]=h*A+u*M+p*Y+m*q,r[5]=h*R+u*I+p*ee+m*de,r[9]=h*P+u*G+p*Z+m*xe,r[13]=h*S+u*H+p*ne+m*E,r[2]=f*A+v*M+g*Y+x*q,r[6]=f*R+v*I+g*ee+x*de,r[10]=f*P+v*G+g*Z+x*xe,r[14]=f*S+v*H+g*ne+x*E,r[3]=_*A+w*M+y*Y+D*q,r[7]=_*R+w*I+y*ee+D*de,r[11]=_*P+w*G+y*Z+D*xe,r[15]=_*S+w*H+y*ne+D*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],p=e[10],m=e[14],f=e[3],v=e[7],g=e[11],x=e[15];return f*(+r*c*u-s*l*u-r*a*p+n*l*p+s*a*m-n*c*m)+v*(+t*c*m-t*l*p+r*o*p-s*o*m+s*l*h-r*c*h)+g*(+t*l*u-t*a*m-r*o*u+n*o*m+r*a*h-n*l*h)+x*(-s*a*h-t*c*u+t*a*p+s*o*u-n*o*p+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],p=e[10],m=e[11],f=e[12],v=e[13],g=e[14],x=e[15],_=u*g*l-v*p*l+v*c*m-a*g*m-u*c*x+a*p*x,w=f*p*l-h*g*l-f*c*m+o*g*m+h*c*x-o*p*x,y=h*v*l-f*u*l+f*a*m-o*v*m-h*a*x+o*u*x,D=f*u*c-h*v*c-f*a*p+o*v*p+h*a*g-o*u*g,A=t*_+n*w+s*y+r*D;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/A;return e[0]=_*R,e[1]=(v*p*r-u*g*r-v*s*m+n*g*m+u*s*x-n*p*x)*R,e[2]=(a*g*r-v*c*r+v*s*l-n*g*l-a*s*x+n*c*x)*R,e[3]=(u*c*r-a*p*r-u*s*l+n*p*l+a*s*m-n*c*m)*R,e[4]=w*R,e[5]=(h*g*r-f*p*r+f*s*m-t*g*m-h*s*x+t*p*x)*R,e[6]=(f*c*r-o*g*r-f*s*l+t*g*l+o*s*x-t*c*x)*R,e[7]=(o*p*r-h*c*r+h*s*l-t*p*l-o*s*m+t*c*m)*R,e[8]=y*R,e[9]=(f*u*r-h*v*r-f*n*m+t*v*m+h*n*x-t*u*x)*R,e[10]=(o*v*r-f*a*r+f*n*l-t*v*l-o*n*x+t*a*x)*R,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*m-t*a*m)*R,e[12]=D*R,e[13]=(h*v*s-f*u*s+f*n*p-t*v*p-h*n*g+t*u*g)*R,e[14]=(f*a*s-o*v*s-f*n*c+t*v*c+o*n*g-t*a*g)*R,e[15]=(o*u*s-h*a*s+h*n*c-t*u*c-o*n*p+t*a*p)*R,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,p=r*l,m=r*h,f=r*u,v=o*h,g=o*u,x=a*u,_=c*l,w=c*h,y=c*u,D=n.x,A=n.y,R=n.z;return s[0]=(1-(v+x))*D,s[1]=(m+y)*D,s[2]=(f-w)*D,s[3]=0,s[4]=(m-y)*A,s[5]=(1-(p+x))*A,s[6]=(g+_)*A,s[7]=0,s[8]=(f+w)*R,s[9]=(g-_)*R,s[10]=(1-(p+v))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=va.set(s[0],s[1],s[2]).length(),o=va.set(s[4],s[5],s[6]).length(),a=va.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],bi.copy(this);let l=1/r,h=1/o,u=1/a;return bi.elements[0]*=l,bi.elements[1]*=l,bi.elements[2]*=l,bi.elements[4]*=h,bi.elements[5]*=h,bi.elements[6]*=h,bi.elements[8]*=u,bi.elements[9]*=u,bi.elements[10]*=u,t.setFromRotationMatrix(bi),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=xs){let c=this.elements,l=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),p=(n+s)/(n-s),m,f;if(a===xs)m=-(o+r)/(o-r),f=-2*o*r/(o-r);else if(a===Al)m=-o/(o-r),f=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=f,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=xs){let c=this.elements,l=1/(t-e),h=1/(n-s),u=1/(o-r),p=(t+e)*l,m=(n+s)*h,f,v;if(a===xs)f=(o+r)*u,v=-2*u;else if(a===Al)f=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-p,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=v,c[14]=-f,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},va=new L,bi=new ct,B1=new L(0,0,0),O1=new L(1,1,1),$s=new L,il=new L,qn=new L,xm=new ct,vm=new Sn,Rn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],p=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(an(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-an(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(an(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-an(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(an(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-an(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return xm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xm,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vm.setFromEuler(this),this.setFromQuaternion(vm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Rn.DEFAULT_ORDER="XYZ";var Il=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},H1=0,ym=new L,ya=new Sn,ds=new ct,sl=new L,Uo=new L,G1=new L,V1=new Sn,_m=new L(1,0,0),Mm=new L(0,1,0),bm=new L(0,0,1),Sm={type:"added"},W1={type:"removed"},_a={type:"childadded",child:null},Vd={type:"childremoved",child:null},Pn=class i extends er{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:H1++}),this.uuid=Xa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new L,t=new Rn,n=new Sn,s=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ct},normalMatrix:{value:new Xe}}),this.matrix=new ct,this.matrixWorld=new ct,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Il,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ya.setFromAxisAngle(e,t),this.quaternion.multiply(ya),this}rotateOnWorldAxis(e,t){return ya.setFromAxisAngle(e,t),this.quaternion.premultiply(ya),this}rotateX(e){return this.rotateOnAxis(_m,e)}rotateY(e){return this.rotateOnAxis(Mm,e)}rotateZ(e){return this.rotateOnAxis(bm,e)}translateOnAxis(e,t){return ym.copy(e).applyQuaternion(this.quaternion),this.position.add(ym.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_m,e)}translateY(e){return this.translateOnAxis(Mm,e)}translateZ(e){return this.translateOnAxis(bm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ds.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?sl.copy(e):sl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Uo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ds.lookAt(Uo,sl,this.up):ds.lookAt(sl,Uo,this.up),this.quaternion.setFromRotationMatrix(ds),s&&(ds.extractRotation(s.matrixWorld),ya.setFromRotationMatrix(ds),this.quaternion.premultiply(ya.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Sm),_a.child=e,this.dispatchEvent(_a),_a.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(W1),Vd.child=e,this.dispatchEvent(Vd),Vd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ds.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ds.multiply(e.parent.matrixWorld)),e.applyMatrix4(ds),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Sm),_a.child=e,this.dispatchEvent(_a),_a.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Uo,e,G1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Uo,V1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),p=o(e.skeletons),m=o(e.animations),f=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),m.length>0&&(n.animations=m),f.length>0&&(n.nodes=f)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Pn.DEFAULT_UP=new L(0,1,0);Pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Si=new L,us=new L,Wd=new L,fs=new L,Ma=new L,ba=new L,wm=new L,Xd=new L,qd=new L,Yd=new L,$d=new Bt,Zd=new Bt,Kd=new Bt,Dr=class i{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Si.subVectors(e,t),s.cross(Si);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Si.subVectors(s,t),us.subVectors(n,t),Wd.subVectors(e,t);let o=Si.dot(Si),a=Si.dot(us),c=Si.dot(Wd),l=us.dot(us),h=us.dot(Wd),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let p=1/u,m=(l*c-a*h)*p,f=(o*h-a*c)*p;return r.set(1-m-f,f,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,fs)===null?!1:fs.x>=0&&fs.y>=0&&fs.x+fs.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,fs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,fs.x),c.addScaledVector(o,fs.y),c.addScaledVector(a,fs.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return $d.setScalar(0),Zd.setScalar(0),Kd.setScalar(0),$d.fromBufferAttribute(e,t),Zd.fromBufferAttribute(e,n),Kd.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector($d,r.x),o.addScaledVector(Zd,r.y),o.addScaledVector(Kd,r.z),o}static isFrontFacing(e,t,n,s){return Si.subVectors(n,t),us.subVectors(e,t),Si.cross(us).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Si.subVectors(this.c,this.b),us.subVectors(this.a,this.b),Si.cross(us).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Ma.subVectors(s,n),ba.subVectors(r,n),Xd.subVectors(e,n);let c=Ma.dot(Xd),l=ba.dot(Xd);if(c<=0&&l<=0)return t.copy(n);qd.subVectors(e,s);let h=Ma.dot(qd),u=ba.dot(qd);if(h>=0&&u<=h)return t.copy(s);let p=c*u-h*l;if(p<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(Ma,o);Yd.subVectors(e,r);let m=Ma.dot(Yd),f=ba.dot(Yd);if(f>=0&&m<=f)return t.copy(r);let v=m*l-c*f;if(v<=0&&l>=0&&f<=0)return a=l/(l-f),t.copy(n).addScaledVector(ba,a);let g=h*f-m*u;if(g<=0&&u-h>=0&&m-f>=0)return wm.subVectors(r,s),a=(u-h)/(u-h+(m-f)),t.copy(s).addScaledVector(wm,a);let x=1/(g+v+p);return o=v*x,a=p*x,t.copy(n).addScaledVector(Ma,o).addScaledVector(ba,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},wg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zs={h:0,s:0,l:0},rl={h:0,s:0,l:0};function Jd(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ye=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_n){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=it.workingColorSpace){return this.r=e,this.g=t,this.b=n,it.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=it.workingColorSpace){if(e=qf(e,1),t=an(t,0,1),n=an(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Jd(o,r,e+1/3),this.g=Jd(o,r,e),this.b=Jd(o,r,e-1/3)}return it.toWorkingColorSpace(this,s),this}setStyle(e,t=_n){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_n){let n=wg[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vs(e.r),this.g=vs(e.g),this.b=vs(e.b),this}copyLinearToSRGB(e){return this.r=Da(e.r),this.g=Da(e.g),this.b=Da(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_n){return it.fromWorkingColorSpace(yn.copy(this),e),Math.round(an(yn.r*255,0,255))*65536+Math.round(an(yn.g*255,0,255))*256+Math.round(an(yn.b*255,0,255))}getHexString(e=_n){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.fromWorkingColorSpace(yn.copy(this),t);let n=yn.r,s=yn.g,r=yn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=it.workingColorSpace){return it.fromWorkingColorSpace(yn.copy(this),t),e.r=yn.r,e.g=yn.g,e.b=yn.b,e}getStyle(e=_n){it.fromWorkingColorSpace(yn.copy(this),e);let t=yn.r,n=yn.g,s=yn.b;return e!==_n?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Zs),this.setHSL(Zs.h+e,Zs.s+t,Zs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Zs),e.getHSL(rl);let n=Vo(Zs.h,rl.h,t),s=Vo(Zs.s,rl.s,t),r=Vo(Zs.l,rl.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yn=new ye;ye.NAMES=wg;var X1=0,Ur=class extends er{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:X1++}),this.uuid=Xa(),this.name="",this.blending=Pa,this.side=Qs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=du,this.blendDst=uu,this.blendEquation=Ir,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ye(0,0,0),this.blendAlpha=0,this.depthFunc=ka,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=am,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fa,this.stencilZFail=fa,this.stencilZPass=fa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Pa&&(n.blending=this.blending),this.side!==Qs&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==du&&(n.blendSrc=this.blendSrc),this.blendDst!==uu&&(n.blendDst=this.blendDst),this.blendEquation!==Ir&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ka&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==am&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==fa&&(n.stencilFail=this.stencilFail),this.stencilZFail!==fa&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==fa&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},at=class extends Ur{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=cg,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var qt=new L,al=new le,hn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=om,this.updateRanges=[],this.gpuType=Gi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)al.fromBufferAttribute(this,t),al.applyMatrix3(e),this.setXY(t,al.x,al.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix3(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ca(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Tn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ca(t,this.array)),t}setX(e,t){return this.normalized&&(t=Tn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ca(t,this.array)),t}setY(e,t){return this.normalized&&(t=Tn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ca(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Tn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ca(t,this.array)),t}setW(e,t){return this.normalized&&(t=Tn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Tn(t,this.array),n=Tn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Tn(t,this.array),n=Tn(n,this.array),s=Tn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Tn(t,this.array),n=Tn(n,this.array),s=Tn(s,this.array),r=Tn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==om&&(e.usage=this.usage),e}};var Dl=class extends hn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ll=class extends hn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var et=class extends hn{constructor(e,t,n){super(new Float32Array(e),t,n)}},q1=0,ii=new ct,jd=new Pn,Sa=new L,Yn=new ys,No=new ys,rn=new L,Yt=class i extends er{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:q1++}),this.uuid=Xa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Sg(e)?Ll:Dl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Xe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ii.makeRotationFromQuaternion(e),this.applyMatrix4(ii),this}rotateX(e){return ii.makeRotationX(e),this.applyMatrix4(ii),this}rotateY(e){return ii.makeRotationY(e),this.applyMatrix4(ii),this}rotateZ(e){return ii.makeRotationZ(e),this.applyMatrix4(ii),this}translate(e,t,n){return ii.makeTranslation(e,t,n),this.applyMatrix4(ii),this}scale(e,t,n){return ii.makeScale(e,t,n),this.applyMatrix4(ii),this}lookAt(e){return jd.lookAt(e),jd.updateMatrix(),this.applyMatrix4(jd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Sa).negate(),this.translate(Sa.x,Sa.y,Sa.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new et(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ys);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Yn.setFromBufferAttribute(r),this.morphTargetsRelative?(rn.addVectors(this.boundingBox.min,Yn.min),this.boundingBox.expandByPoint(rn),rn.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(rn)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(Yn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];No.setFromBufferAttribute(a),this.morphTargetsRelative?(rn.addVectors(Yn.min,No.min),Yn.expandByPoint(rn),rn.addVectors(Yn.max,No.max),Yn.expandByPoint(rn)):(Yn.expandByPoint(No.min),Yn.expandByPoint(No.max))}Yn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)rn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(rn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)rn.fromBufferAttribute(a,l),c&&(Sa.fromBufferAttribute(e,l),rn.add(Sa)),s=Math.max(s,n.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new hn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let P=0;P<n.count;P++)a[P]=new L,c[P]=new L;let l=new L,h=new L,u=new L,p=new le,m=new le,f=new le,v=new L,g=new L;function x(P,S,M){l.fromBufferAttribute(n,P),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,M),p.fromBufferAttribute(r,P),m.fromBufferAttribute(r,S),f.fromBufferAttribute(r,M),h.sub(l),u.sub(l),m.sub(p),f.sub(p);let I=1/(m.x*f.y-f.x*m.y);isFinite(I)&&(v.copy(h).multiplyScalar(f.y).addScaledVector(u,-m.y).multiplyScalar(I),g.copy(u).multiplyScalar(m.x).addScaledVector(h,-f.x).multiplyScalar(I),a[P].add(v),a[S].add(v),a[M].add(v),c[P].add(g),c[S].add(g),c[M].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let P=0,S=_.length;P<S;++P){let M=_[P],I=M.start,G=M.count;for(let H=I,Y=I+G;H<Y;H+=3)x(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let w=new L,y=new L,D=new L,A=new L;function R(P){D.fromBufferAttribute(s,P),A.copy(D);let S=a[P];w.copy(S),w.sub(D.multiplyScalar(D.dot(S))).normalize(),y.crossVectors(A,S);let I=y.dot(c[P])<0?-1:1;o.setXYZW(P,w.x,w.y,w.z,I)}for(let P=0,S=_.length;P<S;++P){let M=_[P],I=M.start,G=M.count;for(let H=I,Y=I+G;H<Y;H+=3)R(e.getX(H+0)),R(e.getX(H+1)),R(e.getX(H+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new hn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,m=n.count;p<m;p++)n.setXYZ(p,0,0,0);let s=new L,r=new L,o=new L,a=new L,c=new L,l=new L,h=new L,u=new L;if(e)for(let p=0,m=e.count;p<m;p+=3){let f=e.getX(p+0),v=e.getX(p+1),g=e.getX(p+2);s.fromBufferAttribute(t,f),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,f),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(f,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let p=0,m=t.count;p<m;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)rn.fromBufferAttribute(e,t),rn.normalize(),e.setXYZ(t,rn.x,rn.y,rn.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,p=new l.constructor(c.length*h),m=0,f=0;for(let v=0,g=c.length;v<g;v++){a.isInterleavedBufferAttribute?m=c[v]*a.data.stride+a.offset:m=c[v]*h;for(let x=0;x<h;x++)p[f++]=l[m++]}return new hn(p,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let p=l[h],m=e(p,n);c.push(m)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,p=l.length;u<p;u++){let m=l[u];h.push(m.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let p=0,m=u.length;p<m;p++)h.push(u[p].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tm=new ct,Er=new Qu,ol=new zr,Em=new L,cl=new L,ll=new L,hl=new L,Qd=new L,dl=new L,Am=new L,ul=new L,_e=class extends Pn{constructor(e=new Yt,t=new at){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){dl.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Qd.fromBufferAttribute(u,e),o?dl.addScaledVector(Qd,h):dl.addScaledVector(Qd.sub(t),h))}t.add(dl)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ol.copy(n.boundingSphere),ol.applyMatrix4(r),Er.copy(e.ray).recast(e.near),!(ol.containsPoint(Er.origin)===!1&&(Er.intersectSphere(ol,Em)===null||Er.origin.distanceToSquared(Em)>(e.far-e.near)**2))&&(Tm.copy(r).invert(),Er.copy(e.ray).applyMatrix4(Tm),!(n.boundingBox!==null&&Er.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Er)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,p=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let f=0,v=p.length;f<v;f++){let g=p[f],x=o[g.materialIndex],_=Math.max(g.start,m.start),w=Math.min(a.count,Math.min(g.start+g.count,m.start+m.count));for(let y=_,D=w;y<D;y+=3){let A=a.getX(y),R=a.getX(y+1),P=a.getX(y+2);s=fl(this,x,e,n,l,h,u,A,R,P),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let f=Math.max(0,m.start),v=Math.min(a.count,m.start+m.count);for(let g=f,x=v;g<x;g+=3){let _=a.getX(g),w=a.getX(g+1),y=a.getX(g+2);s=fl(this,o,e,n,l,h,u,_,w,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let f=0,v=p.length;f<v;f++){let g=p[f],x=o[g.materialIndex],_=Math.max(g.start,m.start),w=Math.min(c.count,Math.min(g.start+g.count,m.start+m.count));for(let y=_,D=w;y<D;y+=3){let A=y,R=y+1,P=y+2;s=fl(this,x,e,n,l,h,u,A,R,P),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let f=Math.max(0,m.start),v=Math.min(c.count,m.start+m.count);for(let g=f,x=v;g<x;g+=3){let _=g,w=g+1,y=g+2;s=fl(this,o,e,n,l,h,u,_,w,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Y1(i,e,t,n,s,r,o,a){let c;if(e.side===Mn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Qs,a),c===null)return null;ul.copy(a),ul.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(ul);return l<t.near||l>t.far?null:{distance:l,point:ul.clone(),object:i}}function fl(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,cl),i.getVertexPosition(c,ll),i.getVertexPosition(l,hl);let h=Y1(i,e,t,n,cl,ll,hl,Am);if(h){let u=new L;Dr.getBarycoord(Am,cl,ll,hl,u),s&&(h.uv=Dr.getInterpolatedAttribute(s,a,c,l,u,new le)),r&&(h.uv1=Dr.getInterpolatedAttribute(r,a,c,l,u,new le)),o&&(h.normal=Dr.getInterpolatedAttribute(o,a,c,l,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:c,c:l,normal:new L,materialIndex:0};Dr.getNormal(cl,ll,hl,p.normal),h.face=p,h.barycoord=u}return h}var ri=class i extends Yt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],p=0,m=0;f("z","y","x",-1,-1,n,t,e,o,r,0),f("z","y","x",1,-1,n,t,-e,o,r,1),f("x","z","y",1,1,e,n,t,s,o,2),f("x","z","y",1,-1,e,n,-t,s,o,3),f("x","y","z",1,-1,e,t,n,s,r,4),f("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new et(l,3)),this.setAttribute("normal",new et(h,3)),this.setAttribute("uv",new et(u,2));function f(v,g,x,_,w,y,D,A,R,P,S){let M=y/R,I=D/P,G=y/2,H=D/2,Y=A/2,ee=R+1,Z=P+1,ne=0,q=0,de=new L;for(let xe=0;xe<Z;xe++){let E=xe*I-H;for(let U=0;U<ee;U++){let Me=U*M-G;de[v]=Me*_,de[g]=E*w,de[x]=Y,l.push(de.x,de.y,de.z),de[v]=0,de[g]=0,de[x]=A>0?1:-1,h.push(de.x,de.y,de.z),u.push(U/R),u.push(1-xe/P),ne+=1}}for(let xe=0;xe<P;xe++)for(let E=0;E<R;E++){let U=p+E+ee*xe,Me=p+E+ee*(xe+1),K=p+(E+1)+ee*(xe+1),se=p+(E+1)+ee*xe;c.push(U,Me,se),c.push(Me,K,se),q+=6}a.addGroup(m,q,S),m+=q,p+=ne}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ba(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function En(i){let e={};for(let t=0;t<i.length;t++){let n=Ba(i[t]);for(let s in n)e[s]=n[s]}return e}function $1(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Tg(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}var tr={clone:Ba,merge:En},Z1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,K1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ct=class extends Ur{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Z1,this.fragmentShader=K1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ba(e.uniforms),this.uniformsGroups=$1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},kl=class extends Pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ct,this.projectionMatrix=new ct,this.projectionMatrixInverse=new ct,this.coordinateSystem=xs}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ks=new L,Cm=new le,Rm=new le,An=class extends kl{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Zo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Go*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Zo*2*Math.atan(Math.tan(Go*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ks.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ks.x,Ks.y).multiplyScalar(-e/Ks.z),Ks.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ks.x,Ks.y).multiplyScalar(-e/Ks.z)}getViewSize(e,t){return this.getViewBounds(e,Cm,Rm),t.subVectors(Rm,Cm)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Go*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},wa=-90,Ta=1,ef=class extends Pn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new An(wa,Ta,e,t);s.layers=this.layers,this.add(s);let r=new An(wa,Ta,e,t);r.layers=this.layers,this.add(r);let o=new An(wa,Ta,e,t);o.layers=this.layers,this.add(o);let a=new An(wa,Ta,e,t);a.layers=this.layers,this.add(a);let c=new An(wa,Ta,e,t);c.layers=this.layers,this.add(c);let l=new An(wa,Ta,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===xs)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Al)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),p=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,p,m),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},zl=class extends Nn{constructor(e,t,n,s,r,o,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:za,super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},tf=class extends Cn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new zl(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:si}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ri(5,5,5),r=new Ct({name:"CubemapFromEquirect",uniforms:Ba(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Mn,blending:Vi});r.uniforms.tEquirect.value=t;let o=new _e(s,r),a=t.minFilter;return t.minFilter===gs&&(t.minFilter=si),new ef(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},eu=new L,J1=new L,j1=new Xe,ms=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=eu.subVectors(n,t).cross(J1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(eu),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||j1.getNormalMatrix(e),s=this.coplanarPoint(eu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ar=new zr,pl=new L,Ko=class{constructor(e=new ms,t=new ms,n=new ms,s=new ms,r=new ms,o=new ms){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=xs){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],p=s[7],m=s[8],f=s[9],v=s[10],g=s[11],x=s[12],_=s[13],w=s[14],y=s[15];if(n[0].setComponents(c-r,p-l,g-m,y-x).normalize(),n[1].setComponents(c+r,p+l,g+m,y+x).normalize(),n[2].setComponents(c+o,p+h,g+f,y+_).normalize(),n[3].setComponents(c-o,p-h,g-f,y-_).normalize(),n[4].setComponents(c-a,p-u,g-v,y-w).normalize(),t===xs)n[5].setComponents(c+a,p+u,g+v,y+w).normalize();else if(t===Al)n[5].setComponents(a,u,v,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ar.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ar.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ar)}intersectsSprite(e){return Ar.center.set(0,0,0),Ar.radius=.7071067811865476,Ar.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ar)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(pl.x=s.normal.x>0?e.max.x:e.min.x,pl.y=s.normal.y>0?e.max.y:e.min.y,pl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(pl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Eg(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Q1(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,l,h),a.onUploadCallback();let m;if(l instanceof Float32Array)m=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=i.SHORT;else if(l instanceof Uint32Array)m=i.UNSIGNED_INT;else if(l instanceof Int32Array)m=i.INT;else if(l instanceof Int8Array)m=i.BYTE;else if(l instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((m,f)=>m.start-f.start);let p=0;for(let m=1;m<u.length;m++){let f=u[p],v=u[m];v.start<=f.start+f.count+1?f.count=Math.max(f.count,v.start+v.count-f.start):(++p,u[p]=v)}u.length=p+1;for(let m=0,f=u.length;m<f;m++){let v=u[m];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Fn=class i extends Yt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=e/a,p=t/c,m=[],f=[],v=[],g=[];for(let x=0;x<h;x++){let _=x*p-o;for(let w=0;w<l;w++){let y=w*u-r;f.push(y,-_,0),v.push(0,0,1),g.push(w/a),g.push(1-x/c)}}for(let x=0;x<c;x++)for(let _=0;_<a;_++){let w=_+l*x,y=_+l*(x+1),D=_+1+l*(x+1),A=_+1+l*x;m.push(w,y,A),m.push(y,D,A)}this.setIndex(m),this.setAttribute("position",new et(f,3)),this.setAttribute("normal",new et(v,3)),this.setAttribute("uv",new et(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},ey=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ty=`#ifdef USE_ALPHAHASH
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
#endif`,ny=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,iy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ry=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ay=`#ifdef USE_AOMAP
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
#endif`,oy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cy=`#ifdef USE_BATCHING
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
#endif`,ly=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,dy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,uy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fy=`#ifdef USE_IRIDESCENCE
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
#endif`,py=`#ifdef USE_BUMPMAP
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
#endif`,my=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,yy=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,_y=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,My=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,by=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Sy=`#define PI 3.141592653589793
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
} // validated`,wy=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ty=`vec3 transformedNormal = objectNormal;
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
#endif`,Ey=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ay=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ry=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Py="gl_FragColor = linearToOutputTexel( gl_FragColor );",Iy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Dy=`#ifdef USE_ENVMAP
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
#endif`,Ly=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ky=`#ifdef USE_ENVMAP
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
#endif`,zy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Uy=`#ifdef USE_ENVMAP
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
#endif`,Ny=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,By=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Oy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hy=`#ifdef USE_GRADIENTMAP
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
}`,Gy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xy=`uniform bool receiveShadow;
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
#endif`,qy=`#ifdef USE_ENVMAP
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
#endif`,Yy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$y=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ky=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jy=`PhysicalMaterial material;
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
#endif`,jy=`struct PhysicalMaterial {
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
}`,Qy=`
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
#endif`,e_=`#if defined( RE_IndirectDiffuse )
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
#endif`,t_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,n_=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,i_=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,s_=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,r_=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,a_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,o_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,c_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,l_=`#if defined( USE_POINTS_UV )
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
#endif`,h_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,d_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,u_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,f_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,p_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,m_=`#ifdef USE_MORPHTARGETS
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
#endif`,g_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,x_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,v_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,y_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,__=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,M_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,b_=`#ifdef USE_NORMALMAP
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
#endif`,S_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,w_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,T_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,E_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,A_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,C_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,R_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,P_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,I_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,D_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,L_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,k_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,z_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,U_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,N_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,F_=`float getShadowMask() {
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
}`,B_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,O_=`#ifdef USE_SKINNING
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
#endif`,H_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,G_=`#ifdef USE_SKINNING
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
#endif`,V_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,W_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,X_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,q_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Y_=`#ifdef USE_TRANSMISSION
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
#endif`,$_=`#ifdef USE_TRANSMISSION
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
#endif`,Z_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Q_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,eM=`uniform sampler2D t2D;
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
}`,tM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nM=`#ifdef ENVMAP_TYPE_CUBE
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
}`,iM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rM=`#include <common>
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
}`,aM=`#if DEPTH_PACKING == 3200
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
}`,oM=`#define DISTANCE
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
}`,cM=`#define DISTANCE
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
}`,lM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dM=`uniform float scale;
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
}`,uM=`uniform vec3 diffuse;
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
}`,fM=`#include <common>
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
}`,pM=`uniform vec3 diffuse;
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
}`,mM=`#define LAMBERT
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
}`,gM=`#define LAMBERT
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
}`,xM=`#define MATCAP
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
}`,vM=`#define MATCAP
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
}`,yM=`#define NORMAL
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
}`,_M=`#define NORMAL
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
}`,MM=`#define PHONG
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
}`,bM=`#define PHONG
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
}`,SM=`#define STANDARD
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
}`,wM=`#define STANDARD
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
}`,TM=`#define TOON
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
}`,EM=`#define TOON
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
}`,AM=`uniform float size;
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
}`,CM=`uniform vec3 diffuse;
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
}`,RM=`#include <common>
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
}`,PM=`uniform vec3 color;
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
}`,IM=`uniform float rotation;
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
}`,DM=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:ey,alphahash_pars_fragment:ty,alphamap_fragment:ny,alphamap_pars_fragment:iy,alphatest_fragment:sy,alphatest_pars_fragment:ry,aomap_fragment:ay,aomap_pars_fragment:oy,batching_pars_vertex:cy,batching_vertex:ly,begin_vertex:hy,beginnormal_vertex:dy,bsdfs:uy,iridescence_fragment:fy,bumpmap_pars_fragment:py,clipping_planes_fragment:my,clipping_planes_pars_fragment:gy,clipping_planes_pars_vertex:xy,clipping_planes_vertex:vy,color_fragment:yy,color_pars_fragment:_y,color_pars_vertex:My,color_vertex:by,common:Sy,cube_uv_reflection_fragment:wy,defaultnormal_vertex:Ty,displacementmap_pars_vertex:Ey,displacementmap_vertex:Ay,emissivemap_fragment:Cy,emissivemap_pars_fragment:Ry,colorspace_fragment:Py,colorspace_pars_fragment:Iy,envmap_fragment:Dy,envmap_common_pars_fragment:Ly,envmap_pars_fragment:ky,envmap_pars_vertex:zy,envmap_physical_pars_fragment:qy,envmap_vertex:Uy,fog_vertex:Ny,fog_pars_vertex:Fy,fog_fragment:By,fog_pars_fragment:Oy,gradientmap_pars_fragment:Hy,lightmap_pars_fragment:Gy,lights_lambert_fragment:Vy,lights_lambert_pars_fragment:Wy,lights_pars_begin:Xy,lights_toon_fragment:Yy,lights_toon_pars_fragment:$y,lights_phong_fragment:Zy,lights_phong_pars_fragment:Ky,lights_physical_fragment:Jy,lights_physical_pars_fragment:jy,lights_fragment_begin:Qy,lights_fragment_maps:e_,lights_fragment_end:t_,logdepthbuf_fragment:n_,logdepthbuf_pars_fragment:i_,logdepthbuf_pars_vertex:s_,logdepthbuf_vertex:r_,map_fragment:a_,map_pars_fragment:o_,map_particle_fragment:c_,map_particle_pars_fragment:l_,metalnessmap_fragment:h_,metalnessmap_pars_fragment:d_,morphinstance_vertex:u_,morphcolor_vertex:f_,morphnormal_vertex:p_,morphtarget_pars_vertex:m_,morphtarget_vertex:g_,normal_fragment_begin:x_,normal_fragment_maps:v_,normal_pars_fragment:y_,normal_pars_vertex:__,normal_vertex:M_,normalmap_pars_fragment:b_,clearcoat_normal_fragment_begin:S_,clearcoat_normal_fragment_maps:w_,clearcoat_pars_fragment:T_,iridescence_pars_fragment:E_,opaque_fragment:A_,packing:C_,premultiplied_alpha_fragment:R_,project_vertex:P_,dithering_fragment:I_,dithering_pars_fragment:D_,roughnessmap_fragment:L_,roughnessmap_pars_fragment:k_,shadowmap_pars_fragment:z_,shadowmap_pars_vertex:U_,shadowmap_vertex:N_,shadowmask_pars_fragment:F_,skinbase_vertex:B_,skinning_pars_vertex:O_,skinning_vertex:H_,skinnormal_vertex:G_,specularmap_fragment:V_,specularmap_pars_fragment:W_,tonemapping_fragment:X_,tonemapping_pars_fragment:q_,transmission_fragment:Y_,transmission_pars_fragment:$_,uv_pars_fragment:Z_,uv_pars_vertex:K_,uv_vertex:J_,worldpos_vertex:j_,background_vert:Q_,background_frag:eM,backgroundCube_vert:tM,backgroundCube_frag:nM,cube_vert:iM,cube_frag:sM,depth_vert:rM,depth_frag:aM,distanceRGBA_vert:oM,distanceRGBA_frag:cM,equirect_vert:lM,equirect_frag:hM,linedashed_vert:dM,linedashed_frag:uM,meshbasic_vert:fM,meshbasic_frag:pM,meshlambert_vert:mM,meshlambert_frag:gM,meshmatcap_vert:xM,meshmatcap_frag:vM,meshnormal_vert:yM,meshnormal_frag:_M,meshphong_vert:MM,meshphong_frag:bM,meshphysical_vert:SM,meshphysical_frag:wM,meshtoon_vert:TM,meshtoon_frag:EM,points_vert:AM,points_frag:CM,shadow_vert:RM,shadow_frag:PM,sprite_vert:IM,sprite_frag:DM},ue={common:{diffuse:{value:new ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new ye(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},Hi={basic:{uniforms:En([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:En([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new ye(0)}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:En([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new ye(0)},specular:{value:new ye(1118481)},shininess:{value:30}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:En([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:En([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new ye(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:En([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:En([ue.points,ue.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:En([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:En([ue.common,ue.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:En([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:En([ue.sprite,ue.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distanceRGBA:{uniforms:En([ue.common,ue.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distanceRGBA_vert,fragmentShader:$e.distanceRGBA_frag},shadow:{uniforms:En([ue.lights,ue.fog,{color:{value:new ye(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};Hi.physical={uniforms:En([Hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new ye(0)},specularColor:{value:new ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};var ml={r:0,b:0,g:0},Cr=new Rn,LM=new ct;function kM(i,e,t,n,s,r,o){let a=new ye(0),c=r===!0?0:1,l,h,u=null,p=0,m=null;function f(_){let w=_.isScene===!0?_.background:null;return w&&w.isTexture&&(w=(_.backgroundBlurriness>0?t:e).get(w)),w}function v(_){let w=!1,y=f(_);y===null?x(a,c):y&&y.isColor&&(x(y,1),w=!0);let D=i.xr.getEnvironmentBlendMode();D==="additive"?n.buffers.color.setClear(0,0,0,1,o):D==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||w)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(_,w){let y=f(w);y&&(y.isCubeTexture||y.mapping===jl)?(h===void 0&&(h=new _e(new ri(1,1,1),new Ct({name:"BackgroundCubeMaterial",uniforms:Ba(Hi.backgroundCube.uniforms),vertexShader:Hi.backgroundCube.vertexShader,fragmentShader:Hi.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(D,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Cr.copy(w.backgroundRotation),Cr.x*=-1,Cr.y*=-1,Cr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Cr.y*=-1,Cr.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(LM.makeRotationFromEuler(Cr)),h.material.toneMapped=it.getTransfer(y.colorSpace)!==ft,(u!==y||p!==y.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,u=y,p=y.version,m=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new _e(new Fn(2,2),new Ct({name:"BackgroundMaterial",uniforms:Ba(Hi.background.uniforms),vertexShader:Hi.background.vertexShader,fragmentShader:Hi.background.fragmentShader,side:Qs,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=it.getTransfer(y.colorSpace)!==ft,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||p!==y.version||m!==i.toneMapping)&&(l.material.needsUpdate=!0,u=y,p=y.version,m=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function x(_,w){_.getRGB(ml,Tg(i)),n.buffers.color.setClear(ml.r,ml.g,ml.b,w,o)}return{getClearColor:function(){return a},setClearColor:function(_,w=1){a.set(_),c=w,x(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,x(a,c)},render:v,addToRenderList:g}}function zM(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,o=!1;function a(M,I,G,H,Y){let ee=!1,Z=u(H,G,I);r!==Z&&(r=Z,l(r.object)),ee=m(M,H,G,Y),ee&&f(M,H,G,Y),Y!==null&&e.update(Y,i.ELEMENT_ARRAY_BUFFER),(ee||o)&&(o=!1,y(M,I,G,H),Y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,I,G){let H=G.wireframe===!0,Y=n[M.id];Y===void 0&&(Y={},n[M.id]=Y);let ee=Y[I.id];ee===void 0&&(ee={},Y[I.id]=ee);let Z=ee[H];return Z===void 0&&(Z=p(c()),ee[H]=Z),Z}function p(M){let I=[],G=[],H=[];for(let Y=0;Y<t;Y++)I[Y]=0,G[Y]=0,H[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:G,attributeDivisors:H,object:M,attributes:{},index:null}}function m(M,I,G,H){let Y=r.attributes,ee=I.attributes,Z=0,ne=G.getAttributes();for(let q in ne)if(ne[q].location>=0){let xe=Y[q],E=ee[q];if(E===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(E=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(E=M.instanceColor)),xe===void 0||xe.attribute!==E||E&&xe.data!==E.data)return!0;Z++}return r.attributesNum!==Z||r.index!==H}function f(M,I,G,H){let Y={},ee=I.attributes,Z=0,ne=G.getAttributes();for(let q in ne)if(ne[q].location>=0){let xe=ee[q];xe===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(xe=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(xe=M.instanceColor));let E={};E.attribute=xe,xe&&xe.data&&(E.data=xe.data),Y[q]=E,Z++}r.attributes=Y,r.attributesNum=Z,r.index=H}function v(){let M=r.newAttributes;for(let I=0,G=M.length;I<G;I++)M[I]=0}function g(M){x(M,0)}function x(M,I){let G=r.newAttributes,H=r.enabledAttributes,Y=r.attributeDivisors;G[M]=1,H[M]===0&&(i.enableVertexAttribArray(M),H[M]=1),Y[M]!==I&&(i.vertexAttribDivisor(M,I),Y[M]=I)}function _(){let M=r.newAttributes,I=r.enabledAttributes;for(let G=0,H=I.length;G<H;G++)I[G]!==M[G]&&(i.disableVertexAttribArray(G),I[G]=0)}function w(M,I,G,H,Y,ee,Z){Z===!0?i.vertexAttribIPointer(M,I,G,Y,ee):i.vertexAttribPointer(M,I,G,H,Y,ee)}function y(M,I,G,H){v();let Y=H.attributes,ee=G.getAttributes(),Z=I.defaultAttributeValues;for(let ne in ee){let q=ee[ne];if(q.location>=0){let de=Y[ne];if(de===void 0&&(ne==="instanceMatrix"&&M.instanceMatrix&&(de=M.instanceMatrix),ne==="instanceColor"&&M.instanceColor&&(de=M.instanceColor)),de!==void 0){let xe=de.normalized,E=de.itemSize,U=e.get(de);if(U===void 0)continue;let Me=U.buffer,K=U.type,se=U.bytesPerElement,Ee=K===i.INT||K===i.UNSIGNED_INT||de.gpuType===Of;if(de.isInterleavedBufferAttribute){let he=de.data,Ie=he.stride,Fe=de.offset;if(he.isInstancedInterleavedBuffer){for(let Ze=0;Ze<q.locationSize;Ze++)x(q.location+Ze,he.meshPerAttribute);M.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Ze=0;Ze<q.locationSize;Ze++)g(q.location+Ze);i.bindBuffer(i.ARRAY_BUFFER,Me);for(let Ze=0;Ze<q.locationSize;Ze++)w(q.location+Ze,E/q.locationSize,K,xe,Ie*se,(Fe+E/q.locationSize*Ze)*se,Ee)}else{if(de.isInstancedBufferAttribute){for(let he=0;he<q.locationSize;he++)x(q.location+he,de.meshPerAttribute);M.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let he=0;he<q.locationSize;he++)g(q.location+he);i.bindBuffer(i.ARRAY_BUFFER,Me);for(let he=0;he<q.locationSize;he++)w(q.location+he,E/q.locationSize,K,xe,E*se,E/q.locationSize*he*se,Ee)}}else if(Z!==void 0){let xe=Z[ne];if(xe!==void 0)switch(xe.length){case 2:i.vertexAttrib2fv(q.location,xe);break;case 3:i.vertexAttrib3fv(q.location,xe);break;case 4:i.vertexAttrib4fv(q.location,xe);break;default:i.vertexAttrib1fv(q.location,xe)}}}}_()}function D(){P();for(let M in n){let I=n[M];for(let G in I){let H=I[G];for(let Y in H)h(H[Y].object),delete H[Y];delete I[G]}delete n[M]}}function A(M){if(n[M.id]===void 0)return;let I=n[M.id];for(let G in I){let H=I[G];for(let Y in H)h(H[Y].object),delete H[Y];delete I[G]}delete n[M.id]}function R(M){for(let I in n){let G=n[I];if(G[M.id]===void 0)continue;let H=G[M.id];for(let Y in H)h(H[Y].object),delete H[Y];delete G[M.id]}}function P(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:S,dispose:D,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:g,disableUnusedAttributes:_}}function UM(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let m=0;for(let f=0;f<u;f++)m+=h[f];t.update(m,n,1)}function c(l,h,u,p){if(u===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<l.length;f++)o(l[f],h[f],p[f]);else{m.multiDrawArraysInstancedWEBGL(n,l,0,h,0,p,0,u);let f=0;for(let v=0;v<u;v++)f+=h[v]*p[v];t.update(f,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function NM(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==Ti&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let P=R===Pi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Ei&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Gi&&!P)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,p=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=f>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:p,maxTextures:m,maxVertexTextures:f,maxTextureSize:v,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:_,maxVaryings:w,maxFragmentUniforms:y,vertexTextures:D,maxSamples:A}}function FM(i){let e=this,t=null,n=0,s=!1,r=!1,o=new ms,a=new Xe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let m=u.length!==0||p||n!==0||s;return s=p,n=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){t=h(u,p,0)},this.setState=function(u,p,m){let f=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,x=i.get(u);if(!s||f===null||f.length===0||r&&!g)r?h(null):l();else{let _=r?0:n,w=_*4,y=x.clippingState||null;c.value=y,y=h(f,p,w,m);for(let D=0;D!==w;++D)y[D]=t[D];x.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,p,m,f){let v=u!==null?u.length:0,g=null;if(v!==0){if(g=c.value,f!==!0||g===null){let x=m+v*4,_=p.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<x)&&(g=new Float32Array(x));for(let w=0,y=m;w!==v;++w,y+=4)o.copy(u[w]).applyMatrix4(_,a),o.normal.toArray(g,y),g[y+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function BM(i){let e=new WeakMap;function t(o,a){return a===_u?o.mapping=za:a===Mu&&(o.mapping=Ua),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===_u||a===Mu)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new tf(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Oa=class extends kl{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ra=4,Pm=[.125,.215,.35,.446,.526,.582],Lr=20,tu=new Oa,Im=new ye,nu=null,iu=0,su=0,ru=!1,Pr=(1+Math.sqrt(5))/2,Ea=1/Pr,Dm=[new L(-Pr,Ea,0),new L(Pr,Ea,0),new L(-Ea,0,Pr),new L(Ea,0,Pr),new L(0,Pr,-Ea),new L(0,Pr,Ea),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],Ul=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){nu=this._renderer.getRenderTarget(),iu=this._renderer.getActiveCubeFace(),su=this._renderer.getActiveMipmapLevel(),ru=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=km(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(nu,iu,su),this._renderer.xr.enabled=ru,e.scissorTest=!1,gl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===za||e.mapping===Ua?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),nu=this._renderer.getRenderTarget(),iu=this._renderer.getActiveCubeFace(),su=this._renderer.getActiveMipmapLevel(),ru=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:si,minFilter:si,generateMipmaps:!1,type:Pi,format:Ti,colorSpace:Wa,depthBuffer:!1},s=Lm(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Lm(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=OM(r)),this._blurMaterial=HM(r,e,t)}return s}_compileMaterial(e){let t=new _e(this._lodPlanes[0],e);this._renderer.compile(t,tu)}_sceneToCubeUV(e,t,n,s){let a=new An(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,p=h.toneMapping;h.getClearColor(Im),h.toneMapping=js,h.autoClear=!1;let m=new at({name:"PMREM.Background",side:Mn,depthWrite:!1,depthTest:!1}),f=new _e(new ri,m),v=!1,g=e.background;g?g.isColor&&(m.color.copy(g),e.background=null,v=!0):(m.color.copy(Im),v=!0);for(let x=0;x<6;x++){let _=x%3;_===0?(a.up.set(0,c[x],0),a.lookAt(l[x],0,0)):_===1?(a.up.set(0,0,c[x]),a.lookAt(0,l[x],0)):(a.up.set(0,c[x],0),a.lookAt(0,0,l[x]));let w=this._cubeSize;gl(s,_*w,x>2?w:0,w,w),h.setRenderTarget(s),v&&h.render(f,a),h.render(e,a)}f.geometry.dispose(),f.material.dispose(),h.toneMapping=p,h.autoClear=u,e.background=g}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===za||e.mapping===Ua;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=zm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=km());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new _e(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;gl(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,tu)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Dm[(s-r-1)%Dm.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new _e(this._lodPlanes[s],l),p=l.uniforms,m=this._sizeLods[n]-1,f=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Lr-1),v=r/f,g=isFinite(r)?1+Math.floor(h*v):Lr;g>Lr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Lr}`);let x=[],_=0;for(let R=0;R<Lr;++R){let P=R/v,S=Math.exp(-P*P/2);x.push(S),R===0?_+=S:R<g&&(_+=2*S)}for(let R=0;R<x.length;R++)x[R]=x[R]/_;p.envMap.value=e.texture,p.samples.value=g,p.weights.value=x,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:w}=this;p.dTheta.value=f,p.mipInt.value=w-n;let y=this._sizeLods[s],D=3*y*(s>w-Ra?s-w+Ra:0),A=4*(this._cubeSize-y);gl(t,D,A,3*y,2*y),c.setRenderTarget(t),c.render(u,tu)}};function OM(i){let e=[],t=[],n=[],s=i,r=i-Ra+1+Pm.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-Ra?c=Pm[o-i+Ra-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,p=[h,h,u,h,u,u,h,h,u,u,h,u],m=6,f=6,v=3,g=2,x=1,_=new Float32Array(v*f*m),w=new Float32Array(g*f*m),y=new Float32Array(x*f*m);for(let A=0;A<m;A++){let R=A%3*2/3-1,P=A>2?0:-1,S=[R,P,0,R+2/3,P,0,R+2/3,P+1,0,R,P,0,R+2/3,P+1,0,R,P+1,0];_.set(S,v*f*A),w.set(p,g*f*A);let M=[A,A,A,A,A,A];y.set(M,x*f*A)}let D=new Yt;D.setAttribute("position",new hn(_,v)),D.setAttribute("uv",new hn(w,g)),D.setAttribute("faceIndex",new hn(y,x)),e.push(D),s>Ra&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Lm(i,e,t){let n=new Cn(i,e,t);return n.texture.mapping=jl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function gl(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function HM(i,e,t){let n=new Float32Array(Lr),s=new L(0,1,0);return new Ct({name:"SphericalGaussianBlur",defines:{n:Lr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Yf(),fragmentShader:`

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
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function km(){return new Ct({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yf(),fragmentShader:`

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
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function zm(){return new Ct({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function Yf(){return`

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
	`}function GM(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===_u||c===Mu,h=c===za||c===Ua;if(l||h){let u=e.get(a),p=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return t===null&&(t=new Ul(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let m=a.image;return l&&m&&m.height>0||h&&m&&s(m)?(t===null&&(t=new Ul(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function VM(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Oo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function WM(i,e,t,n){let s={},r=new WeakMap;function o(u){let p=u.target;p.index!==null&&e.remove(p.index);for(let f in p.attributes)e.remove(p.attributes[f]);for(let f in p.morphAttributes){let v=p.morphAttributes[f];for(let g=0,x=v.length;g<x;g++)e.remove(v[g])}p.removeEventListener("dispose",o),delete s[p.id];let m=r.get(p);m&&(e.remove(m),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function a(u,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,t.memory.geometries++),p}function c(u){let p=u.attributes;for(let f in p)e.update(p[f],i.ARRAY_BUFFER);let m=u.morphAttributes;for(let f in m){let v=m[f];for(let g=0,x=v.length;g<x;g++)e.update(v[g],i.ARRAY_BUFFER)}}function l(u){let p=[],m=u.index,f=u.attributes.position,v=0;if(m!==null){let _=m.array;v=m.version;for(let w=0,y=_.length;w<y;w+=3){let D=_[w+0],A=_[w+1],R=_[w+2];p.push(D,A,A,R,R,D)}}else if(f!==void 0){let _=f.array;v=f.version;for(let w=0,y=_.length/3-1;w<y;w+=3){let D=w+0,A=w+1,R=w+2;p.push(D,A,A,R,R,D)}}else return;let g=new(Sg(p)?Ll:Dl)(p,1);g.version=v;let x=r.get(u);x&&e.remove(x),r.set(u,g)}function h(u){let p=r.get(u);if(p){let m=u.index;m!==null&&p.version<m.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function XM(i,e,t){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function c(p,m){i.drawElements(n,m,r,p*o),t.update(m,n,1)}function l(p,m,f){f!==0&&(i.drawElementsInstanced(n,m,r,p*o,f),t.update(m,n,f))}function h(p,m,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,p,0,f);let g=0;for(let x=0;x<f;x++)g+=m[x];t.update(g,n,1)}function u(p,m,f,v){if(f===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let x=0;x<p.length;x++)l(p[x]/o,m[x],v[x]);else{g.multiDrawElementsInstancedWEBGL(n,m,0,r,p,0,v,0,f);let x=0;for(let _=0;_<f;_++)x+=m[_]*v[_];t.update(x,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function qM(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function YM(i,e,t){let n=new WeakMap,s=new Bt;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,p=n.get(a);if(p===void 0||p.count!==u){let S=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",S)};p!==void 0&&p.texture.dispose();let m=a.morphAttributes.position!==void 0,f=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],w=0;m===!0&&(w=1),f===!0&&(w=2),v===!0&&(w=3);let y=a.attributes.position.count*w,D=1;y>e.maxTextureSize&&(D=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let A=new Float32Array(y*D*4*u),R=new Pl(A,y,D,u);R.type=Gi,R.needsUpdate=!0;let P=w*4;for(let M=0;M<u;M++){let I=g[M],G=x[M],H=_[M],Y=y*D*4*M;for(let ee=0;ee<I.count;ee++){let Z=ee*P;m===!0&&(s.fromBufferAttribute(I,ee),A[Y+Z+0]=s.x,A[Y+Z+1]=s.y,A[Y+Z+2]=s.z,A[Y+Z+3]=0),f===!0&&(s.fromBufferAttribute(G,ee),A[Y+Z+4]=s.x,A[Y+Z+5]=s.y,A[Y+Z+6]=s.z,A[Y+Z+7]=0),v===!0&&(s.fromBufferAttribute(H,ee),A[Y+Z+8]=s.x,A[Y+Z+9]=s.y,A[Y+Z+10]=s.z,A[Y+Z+11]=H.itemSize===4?s.w:1)}}p={count:u,texture:R,size:new le(y,D)},n.set(a,p),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let m=0;for(let v=0;v<l.length;v++)m+=l[v];let f=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",f),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function $M(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let p=c.skeleton;s.get(p)!==l&&(p.update(),s.set(p,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Nl=class extends Nn{constructor(e,t,n,s,r,o,a,c,l,h=Ia){if(h!==Ia&&h!==Fa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ia&&(n=kr),n===void 0&&h===Fa&&(n=Na),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:$n,this.minFilter=c!==void 0?c:$n,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ag=new Nn,Um=new Nl(1,1),Cg=new Pl,Rg=new ju,Pg=new zl,Nm=[],Fm=[],Bm=new Float32Array(16),Om=new Float32Array(9),Hm=new Float32Array(4);function qa(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Nm[s];if(r===void 0&&(r=new Float32Array(s),Nm[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function jt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Qt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function eh(i,e){let t=Fm[e];t===void 0&&(t=new Int32Array(e),Fm[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function ZM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function KM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2fv(this.addr,e),Qt(t,e)}}function JM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(jt(t,e))return;i.uniform3fv(this.addr,e),Qt(t,e)}}function jM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4fv(this.addr,e),Qt(t,e)}}function QM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Qt(t,e)}else{if(jt(t,n))return;Hm.set(n),i.uniformMatrix2fv(this.addr,!1,Hm),Qt(t,n)}}function eb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Qt(t,e)}else{if(jt(t,n))return;Om.set(n),i.uniformMatrix3fv(this.addr,!1,Om),Qt(t,n)}}function tb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Qt(t,e)}else{if(jt(t,n))return;Bm.set(n),i.uniformMatrix4fv(this.addr,!1,Bm),Qt(t,n)}}function nb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function ib(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2iv(this.addr,e),Qt(t,e)}}function sb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;i.uniform3iv(this.addr,e),Qt(t,e)}}function rb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4iv(this.addr,e),Qt(t,e)}}function ab(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function ob(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2uiv(this.addr,e),Qt(t,e)}}function cb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;i.uniform3uiv(this.addr,e),Qt(t,e)}}function lb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4uiv(this.addr,e),Qt(t,e)}}function hb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Um.compareFunction=_g,r=Um):r=Ag,t.setTexture2D(e||r,s)}function db(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Rg,s)}function ub(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Pg,s)}function fb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Cg,s)}function pb(i){switch(i){case 5126:return ZM;case 35664:return KM;case 35665:return JM;case 35666:return jM;case 35674:return QM;case 35675:return eb;case 35676:return tb;case 5124:case 35670:return nb;case 35667:case 35671:return ib;case 35668:case 35672:return sb;case 35669:case 35673:return rb;case 5125:return ab;case 36294:return ob;case 36295:return cb;case 36296:return lb;case 35678:case 36198:case 36298:case 36306:case 35682:return hb;case 35679:case 36299:case 36307:return db;case 35680:case 36300:case 36308:case 36293:return ub;case 36289:case 36303:case 36311:case 36292:return fb}}function mb(i,e){i.uniform1fv(this.addr,e)}function gb(i,e){let t=qa(e,this.size,2);i.uniform2fv(this.addr,t)}function xb(i,e){let t=qa(e,this.size,3);i.uniform3fv(this.addr,t)}function vb(i,e){let t=qa(e,this.size,4);i.uniform4fv(this.addr,t)}function yb(i,e){let t=qa(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function _b(i,e){let t=qa(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Mb(i,e){let t=qa(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function bb(i,e){i.uniform1iv(this.addr,e)}function Sb(i,e){i.uniform2iv(this.addr,e)}function wb(i,e){i.uniform3iv(this.addr,e)}function Tb(i,e){i.uniform4iv(this.addr,e)}function Eb(i,e){i.uniform1uiv(this.addr,e)}function Ab(i,e){i.uniform2uiv(this.addr,e)}function Cb(i,e){i.uniform3uiv(this.addr,e)}function Rb(i,e){i.uniform4uiv(this.addr,e)}function Pb(i,e,t){let n=this.cache,s=e.length,r=eh(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Ag,r[o])}function Ib(i,e,t){let n=this.cache,s=e.length,r=eh(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Rg,r[o])}function Db(i,e,t){let n=this.cache,s=e.length,r=eh(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Pg,r[o])}function Lb(i,e,t){let n=this.cache,s=e.length,r=eh(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Cg,r[o])}function kb(i){switch(i){case 5126:return mb;case 35664:return gb;case 35665:return xb;case 35666:return vb;case 35674:return yb;case 35675:return _b;case 35676:return Mb;case 5124:case 35670:return bb;case 35667:case 35671:return Sb;case 35668:case 35672:return wb;case 35669:case 35673:return Tb;case 5125:return Eb;case 36294:return Ab;case 36295:return Cb;case 36296:return Rb;case 35678:case 36198:case 36298:case 36306:case 35682:return Pb;case 35679:case 36299:case 36307:return Ib;case 35680:case 36300:case 36308:case 36293:return Db;case 36289:case 36303:case 36311:case 36292:return Lb}}var nf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=pb(t.type)}},sf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=kb(t.type)}},rf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},au=/(\w+)(\])?(\[|\.)?/g;function Gm(i,e){i.seq.push(e),i.map[e.id]=e}function zb(i,e,t){let n=i.name,s=n.length;for(au.lastIndex=0;;){let r=au.exec(n),o=au.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Gm(t,l===void 0?new nf(a,i,e):new sf(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new rf(a),Gm(t,u)),t=u}}}var La=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);zb(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Vm(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Ub=37297,Nb=0;function Fb(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Wm=new Xe;function Bb(i){it._getMatrix(Wm,it.workingColorSpace,i);let e=`mat3( ${Wm.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(i)){case Ql:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Xm(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Fb(i.getShaderSource(e),o)}else return s}function Ob(i,e){let t=Bb(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Hb(i,e){let t;switch(e){case zf:t="Linear";break;case Uf:t="Reinhard";break;case Nf:t="Cineon";break;case ec:t="ACESFilmic";break;case Ff:t="AgX";break;case Bf:t="Neutral";break;case s1:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var xl=new L;function Gb(){it.getLuminanceCoefficients(xl);let i=xl.x.toFixed(4),e=xl.y.toFixed(4),t=xl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Vb(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ho).join(`
`)}function Wb(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Xb(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ho(i){return i!==""}function qm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ym(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var qb=/^[ \t]*#include +<([\w\d./]+)>/gm;function af(i){return i.replace(qb,$b)}var Yb=new Map;function $b(i,e){let t=$e[e];if(t===void 0){let n=Yb.get(e);if(n!==void 0)t=$e[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return af(t)}var Zb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $m(i){return i.replace(Zb,Kb)}function Kb(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Zm(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Jb(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===og?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===kf?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ps&&(e="SHADOWMAP_TYPE_VSM"),e}function jb(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case za:case Ua:e="ENVMAP_TYPE_CUBE";break;case jl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Qb(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ua:e="ENVMAP_MODE_REFRACTION";break}return e}function e2(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case cg:e="ENVMAP_BLENDING_MULTIPLY";break;case n1:e="ENVMAP_BLENDING_MIX";break;case i1:e="ENVMAP_BLENDING_ADD";break}return e}function t2(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function n2(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Jb(t),l=jb(t),h=Qb(t),u=e2(t),p=t2(t),m=Vb(t),f=Wb(r),v=s.createProgram(),g,x,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ho).join(`
`),g.length>0&&(g+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ho).join(`
`),x.length>0&&(x+=`
`)):(g=[Zm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ho).join(`
`),x=[Zm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==js?"#define TONE_MAPPING":"",t.toneMapping!==js?$e.tonemapping_pars_fragment:"",t.toneMapping!==js?Hb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,Ob("linearToOutputTexel",t.outputColorSpace),Gb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ho).join(`
`)),o=af(o),o=qm(o,t),o=Ym(o,t),a=af(a),a=qm(a,t),a=Ym(a,t),o=$m(o),a=$m(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,x=["#define varying in",t.glslVersion===cm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===cm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let w=_+g+o,y=_+x+a,D=Vm(s,s.VERTEX_SHADER,w),A=Vm(s,s.FRAGMENT_SHADER,y);s.attachShader(v,D),s.attachShader(v,A),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function R(I){if(i.debug.checkShaderErrors){let G=s.getProgramInfoLog(v).trim(),H=s.getShaderInfoLog(D).trim(),Y=s.getShaderInfoLog(A).trim(),ee=!0,Z=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(ee=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,D,A);else{let ne=Xm(s,D,"vertex"),q=Xm(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+G+`
`+ne+`
`+q)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(H===""||Y==="")&&(Z=!1);Z&&(I.diagnostics={runnable:ee,programLog:G,vertexShader:{log:H,prefix:g},fragmentShader:{log:Y,prefix:x}})}s.deleteShader(D),s.deleteShader(A),P=new La(s,v),S=Xb(s,v)}let P;this.getUniforms=function(){return P===void 0&&R(this),P};let S;this.getAttributes=function(){return S===void 0&&R(this),S};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(v,Ub)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Nb++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=D,this.fragmentShader=A,this}var i2=0,of=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new cf(e),t.set(e,n)),n}},cf=class{constructor(e){this.id=i2++,this.code=e,this.usedTimes=0}};function s2(i,e,t,n,s,r,o){let a=new Il,c=new of,l=new Set,h=[],u=s.logarithmicDepthBuffer,p=s.vertexTextures,m=s.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return l.add(S),S===0?"uv":`uv${S}`}function g(S,M,I,G,H){let Y=G.fog,ee=H.geometry,Z=S.isMeshStandardMaterial?G.environment:null,ne=(S.isMeshStandardMaterial?t:e).get(S.envMap||Z),q=ne&&ne.mapping===jl?ne.image.height:null,de=f[S.type];S.precision!==null&&(m=s.getMaxPrecision(S.precision),m!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",m,"instead."));let xe=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,E=xe!==void 0?xe.length:0,U=0;ee.morphAttributes.position!==void 0&&(U=1),ee.morphAttributes.normal!==void 0&&(U=2),ee.morphAttributes.color!==void 0&&(U=3);let Me,K,se,Ee;if(de){let vt=Hi[de];Me=vt.vertexShader,K=vt.fragmentShader}else Me=S.vertexShader,K=S.fragmentShader,c.update(S),se=c.getVertexShaderID(S),Ee=c.getFragmentShaderID(S);let he=i.getRenderTarget(),Ie=i.state.buffers.depth.getReversed(),Fe=H.isInstancedMesh===!0,Ze=H.isBatchedMesh===!0,wt=!!S.map,Ke=!!S.matcap,kt=!!ne,B=!!S.aoMap,Pt=!!S.lightMap,Je=!!S.bumpMap,je=!!S.normalMap,Ue=!!S.displacementMap,Tt=!!S.emissiveMap,ze=!!S.metalnessMap,C=!!S.roughnessMap,b=S.anisotropy>0,O=S.clearcoat>0,j=S.dispersion>0,te=S.iridescence>0,J=S.sheen>0,De=S.transmission>0,pe=b&&!!S.anisotropyMap,be=O&&!!S.clearcoatMap,rt=O&&!!S.clearcoatNormalMap,ae=O&&!!S.clearcoatRoughnessMap,Se=te&&!!S.iridescenceMap,Ne=te&&!!S.iridescenceThicknessMap,Oe=J&&!!S.sheenColorMap,we=J&&!!S.sheenRoughnessMap,st=!!S.specularMap,Ye=!!S.specularColorMap,Mt=!!S.specularIntensityMap,k=De&&!!S.transmissionMap,fe=De&&!!S.thicknessMap,$=!!S.gradientMap,Q=!!S.alphaMap,ve=S.alphaTest>0,me=!!S.alphaHash,Ge=!!S.extensions,Ft=js;S.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(Ft=i.toneMapping);let mn={shaderID:de,shaderType:S.type,shaderName:S.name,vertexShader:Me,fragmentShader:K,defines:S.defines,customVertexShaderID:se,customFragmentShaderID:Ee,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:m,batching:Ze,batchingColor:Ze&&H._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&H.instanceColor!==null,instancingMorph:Fe&&H.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:he===null?i.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:Wa,alphaToCoverage:!!S.alphaToCoverage,map:wt,matcap:Ke,envMap:kt,envMapMode:kt&&ne.mapping,envMapCubeUVHeight:q,aoMap:B,lightMap:Pt,bumpMap:Je,normalMap:je,displacementMap:p&&Ue,emissiveMap:Tt,normalMapObjectSpace:je&&S.normalMapType===c1,normalMapTangentSpace:je&&S.normalMapType===yg,metalnessMap:ze,roughnessMap:C,anisotropy:b,anisotropyMap:pe,clearcoat:O,clearcoatMap:be,clearcoatNormalMap:rt,clearcoatRoughnessMap:ae,dispersion:j,iridescence:te,iridescenceMap:Se,iridescenceThicknessMap:Ne,sheen:J,sheenColorMap:Oe,sheenRoughnessMap:we,specularMap:st,specularColorMap:Ye,specularIntensityMap:Mt,transmission:De,transmissionMap:k,thicknessMap:fe,gradientMap:$,opaque:S.transparent===!1&&S.blending===Pa&&S.alphaToCoverage===!1,alphaMap:Q,alphaTest:ve,alphaHash:me,combine:S.combine,mapUv:wt&&v(S.map.channel),aoMapUv:B&&v(S.aoMap.channel),lightMapUv:Pt&&v(S.lightMap.channel),bumpMapUv:Je&&v(S.bumpMap.channel),normalMapUv:je&&v(S.normalMap.channel),displacementMapUv:Ue&&v(S.displacementMap.channel),emissiveMapUv:Tt&&v(S.emissiveMap.channel),metalnessMapUv:ze&&v(S.metalnessMap.channel),roughnessMapUv:C&&v(S.roughnessMap.channel),anisotropyMapUv:pe&&v(S.anisotropyMap.channel),clearcoatMapUv:be&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:rt&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ae&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Se&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:Ne&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:Oe&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:we&&v(S.sheenRoughnessMap.channel),specularMapUv:st&&v(S.specularMap.channel),specularColorMapUv:Ye&&v(S.specularColorMap.channel),specularIntensityMapUv:Mt&&v(S.specularIntensityMap.channel),transmissionMapUv:k&&v(S.transmissionMap.channel),thicknessMapUv:fe&&v(S.thicknessMap.channel),alphaMapUv:Q&&v(S.alphaMap.channel),vertexTangents:!!ee.attributes.tangent&&(je||b),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!ee.attributes.uv&&(wt||Q),fog:!!Y,useFog:S.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ie,skinning:H.isSkinnedMesh===!0,morphTargets:ee.morphAttributes.position!==void 0,morphNormals:ee.morphAttributes.normal!==void 0,morphColors:ee.morphAttributes.color!==void 0,morphTargetsCount:E,morphTextureStride:U,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ft,decodeVideoTexture:wt&&S.map.isVideoTexture===!0&&it.getTransfer(S.map.colorSpace)===ft,decodeVideoTextureEmissive:Tt&&S.emissiveMap.isVideoTexture===!0&&it.getTransfer(S.emissiveMap.colorSpace)===ft,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===on,flipSided:S.side===Mn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ge&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&S.extensions.multiDraw===!0||Ze)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return mn.vertexUv1s=l.has(1),mn.vertexUv2s=l.has(2),mn.vertexUv3s=l.has(3),l.clear(),mn}function x(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let I in S.defines)M.push(I),M.push(S.defines[I]);return S.isRawShaderMaterial===!1&&(_(M,S),w(M,S),M.push(i.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function _(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function w(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function y(S){let M=f[S.type],I;if(M){let G=Hi[M];I=tr.clone(G.uniforms)}else I=S.uniforms;return I}function D(S,M){let I;for(let G=0,H=h.length;G<H;G++){let Y=h[G];if(Y.cacheKey===M){I=Y,++I.usedTimes;break}}return I===void 0&&(I=new n2(i,M,S,r),h.push(I)),I}function A(S){if(--S.usedTimes===0){let M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function R(S){c.remove(S)}function P(){c.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:y,acquireProgram:D,releaseProgram:A,releaseShaderCache:R,programs:h,dispose:P}}function r2(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function a2(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Km(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Jm(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,p,m,f,v,g){let x=i[e];return x===void 0?(x={id:u.id,object:u,geometry:p,material:m,groupOrder:f,renderOrder:u.renderOrder,z:v,group:g},i[e]=x):(x.id=u.id,x.object=u,x.geometry=p,x.material=m,x.groupOrder=f,x.renderOrder=u.renderOrder,x.z=v,x.group=g),e++,x}function a(u,p,m,f,v,g){let x=o(u,p,m,f,v,g);m.transmission>0?n.push(x):m.transparent===!0?s.push(x):t.push(x)}function c(u,p,m,f,v,g){let x=o(u,p,m,f,v,g);m.transmission>0?n.unshift(x):m.transparent===!0?s.unshift(x):t.unshift(x)}function l(u,p){t.length>1&&t.sort(u||a2),n.length>1&&n.sort(p||Km),s.length>1&&s.sort(p||Km)}function h(){for(let u=e,p=i.length;u<p;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function o2(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Jm,i.set(n,[o])):s>=r.length?(o=new Jm,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function c2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new ye};break;case"SpotLight":t={position:new L,direction:new L,color:new ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new ye,groundColor:new ye};break;case"RectAreaLight":t={color:new ye,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function l2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var h2=0;function d2(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function u2(i){let e=new c2,t=l2(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);let s=new L,r=new ct,o=new ct;function a(l){let h=0,u=0,p=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let m=0,f=0,v=0,g=0,x=0,_=0,w=0,y=0,D=0,A=0,R=0;l.sort(d2);for(let S=0,M=l.length;S<M;S++){let I=l[S],G=I.color,H=I.intensity,Y=I.distance,ee=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=G.r*H,u+=G.g*H,p+=G.b*H;else if(I.isLightProbe){for(let Z=0;Z<9;Z++)n.probe[Z].addScaledVector(I.sh.coefficients[Z],H);R++}else if(I.isDirectionalLight){let Z=e.get(I);if(Z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let ne=I.shadow,q=t.get(I);q.shadowIntensity=ne.intensity,q.shadowBias=ne.bias,q.shadowNormalBias=ne.normalBias,q.shadowRadius=ne.radius,q.shadowMapSize=ne.mapSize,n.directionalShadow[m]=q,n.directionalShadowMap[m]=ee,n.directionalShadowMatrix[m]=I.shadow.matrix,_++}n.directional[m]=Z,m++}else if(I.isSpotLight){let Z=e.get(I);Z.position.setFromMatrixPosition(I.matrixWorld),Z.color.copy(G).multiplyScalar(H),Z.distance=Y,Z.coneCos=Math.cos(I.angle),Z.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Z.decay=I.decay,n.spot[v]=Z;let ne=I.shadow;if(I.map&&(n.spotLightMap[D]=I.map,D++,ne.updateMatrices(I),I.castShadow&&A++),n.spotLightMatrix[v]=ne.matrix,I.castShadow){let q=t.get(I);q.shadowIntensity=ne.intensity,q.shadowBias=ne.bias,q.shadowNormalBias=ne.normalBias,q.shadowRadius=ne.radius,q.shadowMapSize=ne.mapSize,n.spotShadow[v]=q,n.spotShadowMap[v]=ee,y++}v++}else if(I.isRectAreaLight){let Z=e.get(I);Z.color.copy(G).multiplyScalar(H),Z.halfWidth.set(I.width*.5,0,0),Z.halfHeight.set(0,I.height*.5,0),n.rectArea[g]=Z,g++}else if(I.isPointLight){let Z=e.get(I);if(Z.color.copy(I.color).multiplyScalar(I.intensity),Z.distance=I.distance,Z.decay=I.decay,I.castShadow){let ne=I.shadow,q=t.get(I);q.shadowIntensity=ne.intensity,q.shadowBias=ne.bias,q.shadowNormalBias=ne.normalBias,q.shadowRadius=ne.radius,q.shadowMapSize=ne.mapSize,q.shadowCameraNear=ne.camera.near,q.shadowCameraFar=ne.camera.far,n.pointShadow[f]=q,n.pointShadowMap[f]=ee,n.pointShadowMatrix[f]=I.shadow.matrix,w++}n.point[f]=Z,f++}else if(I.isHemisphereLight){let Z=e.get(I);Z.skyColor.copy(I.color).multiplyScalar(H),Z.groundColor.copy(I.groundColor).multiplyScalar(H),n.hemi[x]=Z,x++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ue.LTC_FLOAT_1,n.rectAreaLTC2=ue.LTC_FLOAT_2):(n.rectAreaLTC1=ue.LTC_HALF_1,n.rectAreaLTC2=ue.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=p;let P=n.hash;(P.directionalLength!==m||P.pointLength!==f||P.spotLength!==v||P.rectAreaLength!==g||P.hemiLength!==x||P.numDirectionalShadows!==_||P.numPointShadows!==w||P.numSpotShadows!==y||P.numSpotMaps!==D||P.numLightProbes!==R)&&(n.directional.length=m,n.spot.length=v,n.rectArea.length=g,n.point.length=f,n.hemi.length=x,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=y+D-A,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=R,P.directionalLength=m,P.pointLength=f,P.spotLength=v,P.rectAreaLength=g,P.hemiLength=x,P.numDirectionalShadows=_,P.numPointShadows=w,P.numSpotShadows=y,P.numSpotMaps=D,P.numLightProbes=R,n.version=h2++)}function c(l,h){let u=0,p=0,m=0,f=0,v=0,g=h.matrixWorldInverse;for(let x=0,_=l.length;x<_;x++){let w=l[x];if(w.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),u++}else if(w.isSpotLight){let y=n.spot[m];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),m++}else if(w.isRectAreaLight){let y=n.rectArea[f];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(w.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(w.width*.5,0,0),y.halfHeight.set(0,w.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),f++}else if(w.isPointLight){let y=n.point[p];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(g),p++}else if(w.isHemisphereLight){let y=n.hemi[v];y.direction.setFromMatrixPosition(w.matrixWorld),y.direction.transformDirection(g),v++}}}return{setup:a,setupView:c,state:n}}function jm(i){let e=new u2(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function f2(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new jm(i),e.set(s,[a])):r>=o.length?(a=new jm(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var lf=class extends Ur{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=a1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},hf=class extends Ur{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},p2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,m2=`uniform sampler2D shadow_pass;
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
}`;function g2(i,e,t){let n=new Ko,s=new le,r=new le,o=new Bt,a=new lf({depthPacking:o1}),c=new hf,l={},h=t.maxTextureSize,u={[Qs]:Mn,[Mn]:Qs,[on]:on},p=new Ct({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:p2,fragmentShader:m2}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let f=new Yt;f.setAttribute("position",new hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new _e(f,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=og;let x=this.type;this.render=function(A,R,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;let S=i.getRenderTarget(),M=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),G=i.state;G.setBlending(Vi),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let H=x!==ps&&this.type===ps,Y=x===ps&&this.type!==ps;for(let ee=0,Z=A.length;ee<Z;ee++){let ne=A[ee],q=ne.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",ne,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let de=q.getFrameExtents();if(s.multiply(de),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/de.x),s.x=r.x*de.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/de.y),s.y=r.y*de.y,q.mapSize.y=r.y)),q.map===null||H===!0||Y===!0){let E=this.type!==ps?{minFilter:$n,magFilter:$n}:{};q.map!==null&&q.map.dispose(),q.map=new Cn(s.x,s.y,E),q.map.texture.name=ne.name+".shadowMap",q.camera.updateProjectionMatrix()}i.setRenderTarget(q.map),i.clear();let xe=q.getViewportCount();for(let E=0;E<xe;E++){let U=q.getViewport(E);o.set(r.x*U.x,r.y*U.y,r.x*U.z,r.y*U.w),G.viewport(o),q.updateMatrices(ne,E),n=q.getFrustum(),y(R,P,q.camera,ne,this.type)}q.isPointLightShadow!==!0&&this.type===ps&&_(q,P),q.needsUpdate=!1}x=this.type,g.needsUpdate=!1,i.setRenderTarget(S,M,I)};function _(A,R){let P=e.update(v);p.defines.VSM_SAMPLES!==A.blurSamples&&(p.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Cn(s.x,s.y)),p.uniforms.shadow_pass.value=A.map.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(R,null,P,p,v,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value=A.mapSize,m.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(R,null,P,m,v,null)}function w(A,R,P,S){let M=null,I=P.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(I!==void 0)M=I;else if(M=P.isPointLight===!0?c:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let G=M.uuid,H=R.uuid,Y=l[G];Y===void 0&&(Y={},l[G]=Y);let ee=Y[H];ee===void 0&&(ee=M.clone(),Y[H]=ee,R.addEventListener("dispose",D)),M=ee}if(M.visible=R.visible,M.wireframe=R.wireframe,S===ps?M.side=R.shadowSide!==null?R.shadowSide:R.side:M.side=R.shadowSide!==null?R.shadowSide:u[R.side],M.alphaMap=R.alphaMap,M.alphaTest=R.alphaTest,M.map=R.map,M.clipShadows=R.clipShadows,M.clippingPlanes=R.clippingPlanes,M.clipIntersection=R.clipIntersection,M.displacementMap=R.displacementMap,M.displacementScale=R.displacementScale,M.displacementBias=R.displacementBias,M.wireframeLinewidth=R.wireframeLinewidth,M.linewidth=R.linewidth,P.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let G=i.properties.get(M);G.light=P}return M}function y(A,R,P,S,M){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&M===ps)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,A.matrixWorld);let H=e.update(A),Y=A.material;if(Array.isArray(Y)){let ee=H.groups;for(let Z=0,ne=ee.length;Z<ne;Z++){let q=ee[Z],de=Y[q.materialIndex];if(de&&de.visible){let xe=w(A,de,S,M);A.onBeforeShadow(i,A,R,P,H,xe,q),i.renderBufferDirect(P,null,H,xe,A,q),A.onAfterShadow(i,A,R,P,H,xe,q)}}}else if(Y.visible){let ee=w(A,Y,S,M);A.onBeforeShadow(i,A,R,P,H,ee,null),i.renderBufferDirect(P,null,H,ee,A,null),A.onAfterShadow(i,A,R,P,H,ee,null)}}let G=A.children;for(let H=0,Y=G.length;H<Y;H++)y(G[H],R,P,S,M)}function D(A){A.target.removeEventListener("dispose",D);for(let P in l){let S=l[P],M=A.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var x2={[fu]:pu,[mu]:vu,[gu]:yu,[ka]:xu,[pu]:fu,[vu]:mu,[yu]:gu,[xu]:ka};function v2(i,e){function t(){let k=!1,fe=new Bt,$=null,Q=new Bt(0,0,0,0);return{setMask:function(ve){$!==ve&&!k&&(i.colorMask(ve,ve,ve,ve),$=ve)},setLocked:function(ve){k=ve},setClear:function(ve,me,Ge,Ft,mn){mn===!0&&(ve*=Ft,me*=Ft,Ge*=Ft),fe.set(ve,me,Ge,Ft),Q.equals(fe)===!1&&(i.clearColor(ve,me,Ge,Ft),Q.copy(fe))},reset:function(){k=!1,$=null,Q.set(-1,0,0,0)}}}function n(){let k=!1,fe=!1,$=null,Q=null,ve=null;return{setReversed:function(me){if(fe!==me){let Ge=e.get("EXT_clip_control");fe?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT);let Ft=ve;ve=null,this.setClear(Ft)}fe=me},getReversed:function(){return fe},setTest:function(me){me?he(i.DEPTH_TEST):Ie(i.DEPTH_TEST)},setMask:function(me){$!==me&&!k&&(i.depthMask(me),$=me)},setFunc:function(me){if(fe&&(me=x2[me]),Q!==me){switch(me){case fu:i.depthFunc(i.NEVER);break;case pu:i.depthFunc(i.ALWAYS);break;case mu:i.depthFunc(i.LESS);break;case ka:i.depthFunc(i.LEQUAL);break;case gu:i.depthFunc(i.EQUAL);break;case xu:i.depthFunc(i.GEQUAL);break;case vu:i.depthFunc(i.GREATER);break;case yu:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Q=me}},setLocked:function(me){k=me},setClear:function(me){ve!==me&&(fe&&(me=1-me),i.clearDepth(me),ve=me)},reset:function(){k=!1,$=null,Q=null,ve=null,fe=!1}}}function s(){let k=!1,fe=null,$=null,Q=null,ve=null,me=null,Ge=null,Ft=null,mn=null;return{setTest:function(vt){k||(vt?he(i.STENCIL_TEST):Ie(i.STENCIL_TEST))},setMask:function(vt){fe!==vt&&!k&&(i.stencilMask(vt),fe=vt)},setFunc:function(vt,di,ji){($!==vt||Q!==di||ve!==ji)&&(i.stencilFunc(vt,di,ji),$=vt,Q=di,ve=ji)},setOp:function(vt,di,ji){(me!==vt||Ge!==di||Ft!==ji)&&(i.stencilOp(vt,di,ji),me=vt,Ge=di,Ft=ji)},setLocked:function(vt){k=vt},setClear:function(vt){mn!==vt&&(i.clearStencil(vt),mn=vt)},reset:function(){k=!1,fe=null,$=null,Q=null,ve=null,me=null,Ge=null,Ft=null,mn=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},p=new WeakMap,m=[],f=null,v=!1,g=null,x=null,_=null,w=null,y=null,D=null,A=null,R=new ye(0,0,0),P=0,S=!1,M=null,I=null,G=null,H=null,Y=null,ee=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,ne=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(q)[1]),Z=ne>=1):q.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),Z=ne>=2);let de=null,xe={},E=i.getParameter(i.SCISSOR_BOX),U=i.getParameter(i.VIEWPORT),Me=new Bt().fromArray(E),K=new Bt().fromArray(U);function se(k,fe,$,Q){let ve=new Uint8Array(4),me=i.createTexture();i.bindTexture(k,me),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ge=0;Ge<$;Ge++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(fe,0,i.RGBA,1,1,Q,0,i.RGBA,i.UNSIGNED_BYTE,ve):i.texImage2D(fe+Ge,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ve);return me}let Ee={};Ee[i.TEXTURE_2D]=se(i.TEXTURE_2D,i.TEXTURE_2D,1),Ee[i.TEXTURE_CUBE_MAP]=se(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ee[i.TEXTURE_2D_ARRAY]=se(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ee[i.TEXTURE_3D]=se(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),he(i.DEPTH_TEST),o.setFunc(ka),Je(!1),je(em),he(i.CULL_FACE),B(Vi);function he(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function Ie(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function Fe(k,fe){return u[k]!==fe?(i.bindFramebuffer(k,fe),u[k]=fe,k===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=fe),k===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=fe),!0):!1}function Ze(k,fe){let $=m,Q=!1;if(k){$=p.get(fe),$===void 0&&($=[],p.set(fe,$));let ve=k.textures;if($.length!==ve.length||$[0]!==i.COLOR_ATTACHMENT0){for(let me=0,Ge=ve.length;me<Ge;me++)$[me]=i.COLOR_ATTACHMENT0+me;$.length=ve.length,Q=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,Q=!0);Q&&i.drawBuffers($)}function wt(k){return f!==k?(i.useProgram(k),f=k,!0):!1}let Ke={[Ir]:i.FUNC_ADD,[Bv]:i.FUNC_SUBTRACT,[Ov]:i.FUNC_REVERSE_SUBTRACT};Ke[Hv]=i.MIN,Ke[Gv]=i.MAX;let kt={[Vv]:i.ZERO,[Wv]:i.ONE,[Xv]:i.SRC_COLOR,[du]:i.SRC_ALPHA,[Jv]:i.SRC_ALPHA_SATURATE,[Zv]:i.DST_COLOR,[Yv]:i.DST_ALPHA,[qv]:i.ONE_MINUS_SRC_COLOR,[uu]:i.ONE_MINUS_SRC_ALPHA,[Kv]:i.ONE_MINUS_DST_COLOR,[$v]:i.ONE_MINUS_DST_ALPHA,[jv]:i.CONSTANT_COLOR,[Qv]:i.ONE_MINUS_CONSTANT_COLOR,[e1]:i.CONSTANT_ALPHA,[t1]:i.ONE_MINUS_CONSTANT_ALPHA};function B(k,fe,$,Q,ve,me,Ge,Ft,mn,vt){if(k===Vi){v===!0&&(Ie(i.BLEND),v=!1);return}if(v===!1&&(he(i.BLEND),v=!0),k!==Fv){if(k!==g||vt!==S){if((x!==Ir||y!==Ir)&&(i.blendEquation(i.FUNC_ADD),x=Ir,y=Ir),vt)switch(k){case Pa:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bn:i.blendFunc(i.ONE,i.ONE);break;case tm:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case nm:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Pa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case tm:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case nm:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}_=null,w=null,D=null,A=null,R.set(0,0,0),P=0,g=k,S=vt}return}ve=ve||fe,me=me||$,Ge=Ge||Q,(fe!==x||ve!==y)&&(i.blendEquationSeparate(Ke[fe],Ke[ve]),x=fe,y=ve),($!==_||Q!==w||me!==D||Ge!==A)&&(i.blendFuncSeparate(kt[$],kt[Q],kt[me],kt[Ge]),_=$,w=Q,D=me,A=Ge),(Ft.equals(R)===!1||mn!==P)&&(i.blendColor(Ft.r,Ft.g,Ft.b,mn),R.copy(Ft),P=mn),g=k,S=!1}function Pt(k,fe){k.side===on?Ie(i.CULL_FACE):he(i.CULL_FACE);let $=k.side===Mn;fe&&($=!$),Je($),k.blending===Pa&&k.transparent===!1?B(Vi):B(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let Q=k.stencilWrite;a.setTest(Q),Q&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Tt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?he(i.SAMPLE_ALPHA_TO_COVERAGE):Ie(i.SAMPLE_ALPHA_TO_COVERAGE)}function Je(k){M!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),M=k)}function je(k){k!==Uv?(he(i.CULL_FACE),k!==I&&(k===em?i.cullFace(i.BACK):k===Nv?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ie(i.CULL_FACE),I=k}function Ue(k){k!==G&&(Z&&i.lineWidth(k),G=k)}function Tt(k,fe,$){k?(he(i.POLYGON_OFFSET_FILL),(H!==fe||Y!==$)&&(i.polygonOffset(fe,$),H=fe,Y=$)):Ie(i.POLYGON_OFFSET_FILL)}function ze(k){k?he(i.SCISSOR_TEST):Ie(i.SCISSOR_TEST)}function C(k){k===void 0&&(k=i.TEXTURE0+ee-1),de!==k&&(i.activeTexture(k),de=k)}function b(k,fe,$){$===void 0&&(de===null?$=i.TEXTURE0+ee-1:$=de);let Q=xe[$];Q===void 0&&(Q={type:void 0,texture:void 0},xe[$]=Q),(Q.type!==k||Q.texture!==fe)&&(de!==$&&(i.activeTexture($),de=$),i.bindTexture(k,fe||Ee[k]),Q.type=k,Q.texture=fe)}function O(){let k=xe[de];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function j(){try{i.compressedTexImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function te(){try{i.compressedTexImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function J(){try{i.texSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function De(){try{i.texSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function pe(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function be(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function rt(){try{i.texStorage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ae(){try{i.texStorage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Se(){try{i.texImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ne(){try{i.texImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Oe(k){Me.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),Me.copy(k))}function we(k){K.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),K.copy(k))}function st(k,fe){let $=l.get(fe);$===void 0&&($=new WeakMap,l.set(fe,$));let Q=$.get(k);Q===void 0&&(Q=i.getUniformBlockIndex(fe,k.name),$.set(k,Q))}function Ye(k,fe){let Q=l.get(fe).get(k);c.get(fe)!==Q&&(i.uniformBlockBinding(fe,Q,k.__bindingPointIndex),c.set(fe,Q))}function Mt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},de=null,xe={},u={},p=new WeakMap,m=[],f=null,v=!1,g=null,x=null,_=null,w=null,y=null,D=null,A=null,R=new ye(0,0,0),P=0,S=!1,M=null,I=null,G=null,H=null,Y=null,Me.set(0,0,i.canvas.width,i.canvas.height),K.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:he,disable:Ie,bindFramebuffer:Fe,drawBuffers:Ze,useProgram:wt,setBlending:B,setMaterial:Pt,setFlipSided:Je,setCullFace:je,setLineWidth:Ue,setPolygonOffset:Tt,setScissorTest:ze,activeTexture:C,bindTexture:b,unbindTexture:O,compressedTexImage2D:j,compressedTexImage3D:te,texImage2D:Se,texImage3D:Ne,updateUBOMapping:st,uniformBlockBinding:Ye,texStorage2D:rt,texStorage3D:ae,texSubImage2D:J,texSubImage3D:De,compressedTexSubImage2D:pe,compressedTexSubImage3D:be,scissor:Oe,viewport:we,reset:Mt}}function Qm(i,e,t,n){let s=y2(n);switch(t){case fg:return i*e;case mg:return i*e;case gg:return i*e*2;case tc:return i*e/s.components*s.byteLength;case Vf:return i*e/s.components*s.byteLength;case xg:return i*e*2/s.components*s.byteLength;case Wf:return i*e*2/s.components*s.byteLength;case pg:return i*e*3/s.components*s.byteLength;case Ti:return i*e*4/s.components*s.byteLength;case Xf:return i*e*4/s.components*s.byteLength;case Ml:case bl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Sl:case wl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wu:case Eu:return Math.max(i,16)*Math.max(e,8)/4;case Su:case Tu:return Math.max(i,8)*Math.max(e,8)/2;case Au:case Cu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ru:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Pu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Iu:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Du:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Lu:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ku:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case zu:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Uu:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Nu:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Fu:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Bu:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ou:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Hu:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Gu:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Vu:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Tl:case Wu:case Xu:return Math.ceil(i/4)*Math.ceil(e/4)*16;case vg:case qu:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Yu:case $u:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function y2(i){switch(i){case Ei:case hg:return{byteLength:1,components:1};case $o:case dg:case Pi:return{byteLength:2,components:1};case Hf:case Gf:return{byteLength:2,components:4};case kr:case Of:case Gi:return{byteLength:4,components:1};case ug:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function _2(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new le,h=new WeakMap,u,p=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(C,b){return m?new OffscreenCanvas(C,b):Cl("canvas")}function v(C,b,O){let j=1,te=ze(C);if((te.width>O||te.height>O)&&(j=O/Math.max(te.width,te.height)),j<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let J=Math.floor(j*te.width),De=Math.floor(j*te.height);u===void 0&&(u=f(J,De));let pe=b?f(J,De):u;return pe.width=J,pe.height=De,pe.getContext("2d").drawImage(C,0,0,J,De),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+J+"x"+De+")."),pe}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),C;return C}function g(C){return C.generateMipmaps}function x(C){i.generateMipmap(C)}function _(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(C,b,O,j,te=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let J=b;if(b===i.RED&&(O===i.FLOAT&&(J=i.R32F),O===i.HALF_FLOAT&&(J=i.R16F),O===i.UNSIGNED_BYTE&&(J=i.R8)),b===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(J=i.R8UI),O===i.UNSIGNED_SHORT&&(J=i.R16UI),O===i.UNSIGNED_INT&&(J=i.R32UI),O===i.BYTE&&(J=i.R8I),O===i.SHORT&&(J=i.R16I),O===i.INT&&(J=i.R32I)),b===i.RG&&(O===i.FLOAT&&(J=i.RG32F),O===i.HALF_FLOAT&&(J=i.RG16F),O===i.UNSIGNED_BYTE&&(J=i.RG8)),b===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(J=i.RG8UI),O===i.UNSIGNED_SHORT&&(J=i.RG16UI),O===i.UNSIGNED_INT&&(J=i.RG32UI),O===i.BYTE&&(J=i.RG8I),O===i.SHORT&&(J=i.RG16I),O===i.INT&&(J=i.RG32I)),b===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(J=i.RGB8UI),O===i.UNSIGNED_SHORT&&(J=i.RGB16UI),O===i.UNSIGNED_INT&&(J=i.RGB32UI),O===i.BYTE&&(J=i.RGB8I),O===i.SHORT&&(J=i.RGB16I),O===i.INT&&(J=i.RGB32I)),b===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),O===i.UNSIGNED_INT&&(J=i.RGBA32UI),O===i.BYTE&&(J=i.RGBA8I),O===i.SHORT&&(J=i.RGBA16I),O===i.INT&&(J=i.RGBA32I)),b===i.RGB&&O===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),b===i.RGBA){let De=te?Ql:it.getTransfer(j);O===i.FLOAT&&(J=i.RGBA32F),O===i.HALF_FLOAT&&(J=i.RGBA16F),O===i.UNSIGNED_BYTE&&(J=De===ft?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function y(C,b){let O;return C?b===null||b===kr||b===Na?O=i.DEPTH24_STENCIL8:b===Gi?O=i.DEPTH32F_STENCIL8:b===$o&&(O=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===kr||b===Na?O=i.DEPTH_COMPONENT24:b===Gi?O=i.DEPTH_COMPONENT32F:b===$o&&(O=i.DEPTH_COMPONENT16),O}function D(C,b){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==$n&&C.minFilter!==si?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function A(C){let b=C.target;b.removeEventListener("dispose",A),P(b),b.isVideoTexture&&h.delete(b)}function R(C){let b=C.target;b.removeEventListener("dispose",R),M(b)}function P(C){let b=n.get(C);if(b.__webglInit===void 0)return;let O=C.source,j=p.get(O);if(j){let te=j[b.__cacheKey];te.usedTimes--,te.usedTimes===0&&S(C),Object.keys(j).length===0&&p.delete(O)}n.remove(C)}function S(C){let b=n.get(C);i.deleteTexture(b.__webglTexture);let O=C.source,j=p.get(O);delete j[b.__cacheKey],o.memory.textures--}function M(C){let b=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(b.__webglFramebuffer[j]))for(let te=0;te<b.__webglFramebuffer[j].length;te++)i.deleteFramebuffer(b.__webglFramebuffer[j][te]);else i.deleteFramebuffer(b.__webglFramebuffer[j]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[j])}else{if(Array.isArray(b.__webglFramebuffer))for(let j=0;j<b.__webglFramebuffer.length;j++)i.deleteFramebuffer(b.__webglFramebuffer[j]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let j=0;j<b.__webglColorRenderbuffer.length;j++)b.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[j]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let O=C.textures;for(let j=0,te=O.length;j<te;j++){let J=n.get(O[j]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),o.memory.textures--),n.remove(O[j])}n.remove(C)}let I=0;function G(){I=0}function H(){let C=I;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),I+=1,C}function Y(C){let b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function ee(C,b){let O=n.get(C);if(C.isVideoTexture&&Ue(C),C.isRenderTargetTexture===!1&&C.version>0&&O.__version!==C.version){let j=C.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(O,C,b);return}}t.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+b)}function Z(C,b){let O=n.get(C);if(C.version>0&&O.__version!==C.version){K(O,C,b);return}t.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+b)}function ne(C,b){let O=n.get(C);if(C.version>0&&O.__version!==C.version){K(O,C,b);return}t.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+b)}function q(C,b){let O=n.get(C);if(C.version>0&&O.__version!==C.version){se(O,C,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+b)}let de={[Yo]:i.REPEAT,[wi]:i.CLAMP_TO_EDGE,[bu]:i.MIRRORED_REPEAT},xe={[$n]:i.NEAREST,[r1]:i.NEAREST_MIPMAP_NEAREST,[Jc]:i.NEAREST_MIPMAP_LINEAR,[si]:i.LINEAR,[Ld]:i.LINEAR_MIPMAP_NEAREST,[gs]:i.LINEAR_MIPMAP_LINEAR},E={[l1]:i.NEVER,[m1]:i.ALWAYS,[h1]:i.LESS,[_g]:i.LEQUAL,[d1]:i.EQUAL,[p1]:i.GEQUAL,[u1]:i.GREATER,[f1]:i.NOTEQUAL};function U(C,b){if(b.type===Gi&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===si||b.magFilter===Ld||b.magFilter===Jc||b.magFilter===gs||b.minFilter===si||b.minFilter===Ld||b.minFilter===Jc||b.minFilter===gs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,de[b.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,de[b.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,de[b.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,xe[b.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,xe[b.minFilter]),b.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,E[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===$n||b.minFilter!==Jc&&b.minFilter!==gs||b.type===Gi&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Me(C,b){let O=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",A));let j=b.source,te=p.get(j);te===void 0&&(te={},p.set(j,te));let J=Y(b);if(J!==C.__cacheKey){te[J]===void 0&&(te[J]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,O=!0),te[J].usedTimes++;let De=te[C.__cacheKey];De!==void 0&&(te[C.__cacheKey].usedTimes--,De.usedTimes===0&&S(b)),C.__cacheKey=J,C.__webglTexture=te[J].texture}return O}function K(C,b,O){let j=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(j=i.TEXTURE_3D);let te=Me(C,b),J=b.source;t.bindTexture(j,C.__webglTexture,i.TEXTURE0+O);let De=n.get(J);if(J.version!==De.__version||te===!0){t.activeTexture(i.TEXTURE0+O);let pe=it.getPrimaries(it.workingColorSpace),be=b.colorSpace===Js?null:it.getPrimaries(b.colorSpace),rt=b.colorSpace===Js||pe===be?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let ae=v(b.image,!1,s.maxTextureSize);ae=Tt(b,ae);let Se=r.convert(b.format,b.colorSpace),Ne=r.convert(b.type),Oe=w(b.internalFormat,Se,Ne,b.colorSpace,b.isVideoTexture);U(j,b);let we,st=b.mipmaps,Ye=b.isVideoTexture!==!0,Mt=De.__version===void 0||te===!0,k=J.dataReady,fe=D(b,ae);if(b.isDepthTexture)Oe=y(b.format===Fa,b.type),Mt&&(Ye?t.texStorage2D(i.TEXTURE_2D,1,Oe,ae.width,ae.height):t.texImage2D(i.TEXTURE_2D,0,Oe,ae.width,ae.height,0,Se,Ne,null));else if(b.isDataTexture)if(st.length>0){Ye&&Mt&&t.texStorage2D(i.TEXTURE_2D,fe,Oe,st[0].width,st[0].height);for(let $=0,Q=st.length;$<Q;$++)we=st[$],Ye?k&&t.texSubImage2D(i.TEXTURE_2D,$,0,0,we.width,we.height,Se,Ne,we.data):t.texImage2D(i.TEXTURE_2D,$,Oe,we.width,we.height,0,Se,Ne,we.data);b.generateMipmaps=!1}else Ye?(Mt&&t.texStorage2D(i.TEXTURE_2D,fe,Oe,ae.width,ae.height),k&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ae.width,ae.height,Se,Ne,ae.data)):t.texImage2D(i.TEXTURE_2D,0,Oe,ae.width,ae.height,0,Se,Ne,ae.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Ye&&Mt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,fe,Oe,st[0].width,st[0].height,ae.depth);for(let $=0,Q=st.length;$<Q;$++)if(we=st[$],b.format!==Ti)if(Se!==null)if(Ye){if(k)if(b.layerUpdates.size>0){let ve=Qm(we.width,we.height,b.format,b.type);for(let me of b.layerUpdates){let Ge=we.data.subarray(me*ve/we.data.BYTES_PER_ELEMENT,(me+1)*ve/we.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,me,we.width,we.height,1,Se,Ge)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,we.width,we.height,ae.depth,Se,we.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,$,Oe,we.width,we.height,ae.depth,0,we.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ye?k&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,we.width,we.height,ae.depth,Se,Ne,we.data):t.texImage3D(i.TEXTURE_2D_ARRAY,$,Oe,we.width,we.height,ae.depth,0,Se,Ne,we.data)}else{Ye&&Mt&&t.texStorage2D(i.TEXTURE_2D,fe,Oe,st[0].width,st[0].height);for(let $=0,Q=st.length;$<Q;$++)we=st[$],b.format!==Ti?Se!==null?Ye?k&&t.compressedTexSubImage2D(i.TEXTURE_2D,$,0,0,we.width,we.height,Se,we.data):t.compressedTexImage2D(i.TEXTURE_2D,$,Oe,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ye?k&&t.texSubImage2D(i.TEXTURE_2D,$,0,0,we.width,we.height,Se,Ne,we.data):t.texImage2D(i.TEXTURE_2D,$,Oe,we.width,we.height,0,Se,Ne,we.data)}else if(b.isDataArrayTexture)if(Ye){if(Mt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,fe,Oe,ae.width,ae.height,ae.depth),k)if(b.layerUpdates.size>0){let $=Qm(ae.width,ae.height,b.format,b.type);for(let Q of b.layerUpdates){let ve=ae.data.subarray(Q*$/ae.data.BYTES_PER_ELEMENT,(Q+1)*$/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,ae.width,ae.height,1,Se,Ne,ve)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,Se,Ne,ae.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Oe,ae.width,ae.height,ae.depth,0,Se,Ne,ae.data);else if(b.isData3DTexture)Ye?(Mt&&t.texStorage3D(i.TEXTURE_3D,fe,Oe,ae.width,ae.height,ae.depth),k&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,Se,Ne,ae.data)):t.texImage3D(i.TEXTURE_3D,0,Oe,ae.width,ae.height,ae.depth,0,Se,Ne,ae.data);else if(b.isFramebufferTexture){if(Mt)if(Ye)t.texStorage2D(i.TEXTURE_2D,fe,Oe,ae.width,ae.height);else{let $=ae.width,Q=ae.height;for(let ve=0;ve<fe;ve++)t.texImage2D(i.TEXTURE_2D,ve,Oe,$,Q,0,Se,Ne,null),$>>=1,Q>>=1}}else if(st.length>0){if(Ye&&Mt){let $=ze(st[0]);t.texStorage2D(i.TEXTURE_2D,fe,Oe,$.width,$.height)}for(let $=0,Q=st.length;$<Q;$++)we=st[$],Ye?k&&t.texSubImage2D(i.TEXTURE_2D,$,0,0,Se,Ne,we):t.texImage2D(i.TEXTURE_2D,$,Oe,Se,Ne,we);b.generateMipmaps=!1}else if(Ye){if(Mt){let $=ze(ae);t.texStorage2D(i.TEXTURE_2D,fe,Oe,$.width,$.height)}k&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Se,Ne,ae)}else t.texImage2D(i.TEXTURE_2D,0,Oe,Se,Ne,ae);g(b)&&x(j),De.__version=J.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function se(C,b,O){if(b.image.length!==6)return;let j=Me(C,b),te=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+O);let J=n.get(te);if(te.version!==J.__version||j===!0){t.activeTexture(i.TEXTURE0+O);let De=it.getPrimaries(it.workingColorSpace),pe=b.colorSpace===Js?null:it.getPrimaries(b.colorSpace),be=b.colorSpace===Js||De===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let rt=b.isCompressedTexture||b.image[0].isCompressedTexture,ae=b.image[0]&&b.image[0].isDataTexture,Se=[];for(let Q=0;Q<6;Q++)!rt&&!ae?Se[Q]=v(b.image[Q],!0,s.maxCubemapSize):Se[Q]=ae?b.image[Q].image:b.image[Q],Se[Q]=Tt(b,Se[Q]);let Ne=Se[0],Oe=r.convert(b.format,b.colorSpace),we=r.convert(b.type),st=w(b.internalFormat,Oe,we,b.colorSpace),Ye=b.isVideoTexture!==!0,Mt=J.__version===void 0||j===!0,k=te.dataReady,fe=D(b,Ne);U(i.TEXTURE_CUBE_MAP,b);let $;if(rt){Ye&&Mt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,fe,st,Ne.width,Ne.height);for(let Q=0;Q<6;Q++){$=Se[Q].mipmaps;for(let ve=0;ve<$.length;ve++){let me=$[ve];b.format!==Ti?Oe!==null?Ye?k&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ve,0,0,me.width,me.height,Oe,me.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ve,st,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ye?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ve,0,0,me.width,me.height,Oe,we,me.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ve,st,me.width,me.height,0,Oe,we,me.data)}}}else{if($=b.mipmaps,Ye&&Mt){$.length>0&&fe++;let Q=ze(Se[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,fe,st,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(ae){Ye?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Se[Q].width,Se[Q].height,Oe,we,Se[Q].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,st,Se[Q].width,Se[Q].height,0,Oe,we,Se[Q].data);for(let ve=0;ve<$.length;ve++){let Ge=$[ve].image[Q].image;Ye?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ve+1,0,0,Ge.width,Ge.height,Oe,we,Ge.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ve+1,st,Ge.width,Ge.height,0,Oe,we,Ge.data)}}else{Ye?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Oe,we,Se[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,st,Oe,we,Se[Q]);for(let ve=0;ve<$.length;ve++){let me=$[ve];Ye?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ve+1,0,0,Oe,we,me.image[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ve+1,st,Oe,we,me.image[Q])}}}g(b)&&x(i.TEXTURE_CUBE_MAP),J.__version=te.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function Ee(C,b,O,j,te,J){let De=r.convert(O.format,O.colorSpace),pe=r.convert(O.type),be=w(O.internalFormat,De,pe,O.colorSpace),rt=n.get(b),ae=n.get(O);if(ae.__renderTarget=b,!rt.__hasExternalTextures){let Se=Math.max(1,b.width>>J),Ne=Math.max(1,b.height>>J);te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?t.texImage3D(te,J,be,Se,Ne,b.depth,0,De,pe,null):t.texImage2D(te,J,be,Se,Ne,0,De,pe,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),je(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,te,ae.__webglTexture,0,Je(b)):(te===i.TEXTURE_2D||te>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,te,ae.__webglTexture,J),t.bindFramebuffer(i.FRAMEBUFFER,null)}function he(C,b,O){if(i.bindRenderbuffer(i.RENDERBUFFER,C),b.depthBuffer){let j=b.depthTexture,te=j&&j.isDepthTexture?j.type:null,J=y(b.stencilBuffer,te),De=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=Je(b);je(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe,J,b.width,b.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe,J,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,J,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,De,i.RENDERBUFFER,C)}else{let j=b.textures;for(let te=0;te<j.length;te++){let J=j[te],De=r.convert(J.format,J.colorSpace),pe=r.convert(J.type),be=w(J.internalFormat,De,pe,J.colorSpace),rt=Je(b);O&&je(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,be,b.width,b.height):je(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,rt,be,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,be,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ie(C,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=n.get(b.depthTexture);j.__renderTarget=b,(!j.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),ee(b.depthTexture,0);let te=j.__webglTexture,J=Je(b);if(b.depthTexture.format===Ia)je(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,te,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,te,0);else if(b.depthTexture.format===Fa)je(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,te,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function Fe(C){let b=n.get(C),O=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){let j=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),j){let te=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,j.removeEventListener("dispose",te)};j.addEventListener("dispose",te),b.__depthDisposeCallback=te}b.__boundDepthTexture=j}if(C.depthTexture&&!b.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");Ie(b.__webglFramebuffer,C)}else if(O){b.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[j]),b.__webglDepthbuffer[j]===void 0)b.__webglDepthbuffer[j]=i.createRenderbuffer(),he(b.__webglDepthbuffer[j],C,!1);else{let te=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=b.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,J)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),he(b.__webglDepthbuffer,C,!1);else{let j=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,te=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,te),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,te)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ze(C,b,O){let j=n.get(C);b!==void 0&&Ee(j.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&Fe(C)}function wt(C){let b=C.texture,O=n.get(C),j=n.get(b);C.addEventListener("dispose",R);let te=C.textures,J=C.isWebGLCubeRenderTarget===!0,De=te.length>1;if(De||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=b.version,o.memory.textures++),J){O.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(b.mipmaps&&b.mipmaps.length>0){O.__webglFramebuffer[pe]=[];for(let be=0;be<b.mipmaps.length;be++)O.__webglFramebuffer[pe][be]=i.createFramebuffer()}else O.__webglFramebuffer[pe]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){O.__webglFramebuffer=[];for(let pe=0;pe<b.mipmaps.length;pe++)O.__webglFramebuffer[pe]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(De)for(let pe=0,be=te.length;pe<be;pe++){let rt=n.get(te[pe]);rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&je(C)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let pe=0;pe<te.length;pe++){let be=te[pe];O.__webglColorRenderbuffer[pe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[pe]);let rt=r.convert(be.format,be.colorSpace),ae=r.convert(be.type),Se=w(be.internalFormat,rt,ae,be.colorSpace,C.isXRRenderTarget===!0),Ne=Je(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ne,Se,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,O.__webglColorRenderbuffer[pe])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),he(O.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),U(i.TEXTURE_CUBE_MAP,b);for(let pe=0;pe<6;pe++)if(b.mipmaps&&b.mipmaps.length>0)for(let be=0;be<b.mipmaps.length;be++)Ee(O.__webglFramebuffer[pe][be],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,be);else Ee(O.__webglFramebuffer[pe],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);g(b)&&x(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(De){for(let pe=0,be=te.length;pe<be;pe++){let rt=te[pe],ae=n.get(rt);t.bindTexture(i.TEXTURE_2D,ae.__webglTexture),U(i.TEXTURE_2D,rt),Ee(O.__webglFramebuffer,C,rt,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,0),g(rt)&&x(i.TEXTURE_2D)}t.unbindTexture()}else{let pe=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(pe=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(pe,j.__webglTexture),U(pe,b),b.mipmaps&&b.mipmaps.length>0)for(let be=0;be<b.mipmaps.length;be++)Ee(O.__webglFramebuffer[be],C,b,i.COLOR_ATTACHMENT0,pe,be);else Ee(O.__webglFramebuffer,C,b,i.COLOR_ATTACHMENT0,pe,0);g(b)&&x(pe),t.unbindTexture()}C.depthBuffer&&Fe(C)}function Ke(C){let b=C.textures;for(let O=0,j=b.length;O<j;O++){let te=b[O];if(g(te)){let J=_(C),De=n.get(te).__webglTexture;t.bindTexture(J,De),x(J),t.unbindTexture()}}}let kt=[],B=[];function Pt(C){if(C.samples>0){if(je(C)===!1){let b=C.textures,O=C.width,j=C.height,te=i.COLOR_BUFFER_BIT,J=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,De=n.get(C),pe=b.length>1;if(pe)for(let be=0;be<b.length;be++)t.bindFramebuffer(i.FRAMEBUFFER,De.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,De.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let be=0;be<b.length;be++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(te|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(te|=i.STENCIL_BUFFER_BIT)),pe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,De.__webglColorRenderbuffer[be]);let rt=n.get(b[be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,rt,0)}i.blitFramebuffer(0,0,O,j,0,0,O,j,te,i.NEAREST),c===!0&&(kt.length=0,B.length=0,kt.push(i.COLOR_ATTACHMENT0+be),C.depthBuffer&&C.resolveDepthBuffer===!1&&(kt.push(J),B.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,B)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,kt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pe)for(let be=0;be<b.length;be++){t.bindFramebuffer(i.FRAMEBUFFER,De.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,De.__webglColorRenderbuffer[be]);let rt=n.get(b[be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,De.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,rt,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){let b=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Je(C){return Math.min(s.maxSamples,C.samples)}function je(C){let b=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ue(C){let b=o.render.frame;h.get(C)!==b&&(h.set(C,b),C.update())}function Tt(C,b){let O=C.colorSpace,j=C.format,te=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||O!==Wa&&O!==Js&&(it.getTransfer(O)===ft?(j!==Ti||te!==Ei)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),b}function ze(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=H,this.resetTextureUnits=G,this.setTexture2D=ee,this.setTexture2DArray=Z,this.setTexture3D=ne,this.setTextureCube=q,this.rebindTextures=Ze,this.setupRenderTarget=wt,this.updateRenderTargetMipmap=Ke,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=Fe,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=je}function M2(i,e){function t(n,s=Js){let r,o=it.getTransfer(s);if(n===Ei)return i.UNSIGNED_BYTE;if(n===Hf)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Gf)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ug)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===hg)return i.BYTE;if(n===dg)return i.SHORT;if(n===$o)return i.UNSIGNED_SHORT;if(n===Of)return i.INT;if(n===kr)return i.UNSIGNED_INT;if(n===Gi)return i.FLOAT;if(n===Pi)return i.HALF_FLOAT;if(n===fg)return i.ALPHA;if(n===pg)return i.RGB;if(n===Ti)return i.RGBA;if(n===mg)return i.LUMINANCE;if(n===gg)return i.LUMINANCE_ALPHA;if(n===Ia)return i.DEPTH_COMPONENT;if(n===Fa)return i.DEPTH_STENCIL;if(n===tc)return i.RED;if(n===Vf)return i.RED_INTEGER;if(n===xg)return i.RG;if(n===Wf)return i.RG_INTEGER;if(n===Xf)return i.RGBA_INTEGER;if(n===Ml||n===bl||n===Sl||n===wl)if(o===ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ml)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===bl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Sl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===wl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ml)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===bl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Sl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===wl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Su||n===wu||n===Tu||n===Eu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Su)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Tu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Eu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Au||n===Cu||n===Ru)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Au||n===Cu)return o===ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ru)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Pu||n===Iu||n===Du||n===Lu||n===ku||n===zu||n===Uu||n===Nu||n===Fu||n===Bu||n===Ou||n===Hu||n===Gu||n===Vu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Pu)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Iu)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Du)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Lu)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ku)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===zu)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Uu)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Nu)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Fu)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Bu)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ou)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Hu)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Gu)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Vu)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Tl||n===Wu||n===Xu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Tl)return o===ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===vg||n===qu||n===Yu||n===$u)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Tl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===qu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Yu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===$u)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Na?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var df=class extends An{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Ut=class extends Pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},b2={type:"move"},Wo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ut,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ut,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ut,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,n),x=this._getHandJoint(l,v);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],p=h.position.distanceTo(u.position),m=.02,f=.005;l.inputState.pinching&&p>m+f?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&p<=m-f&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(b2)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ut;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},S2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,w2=`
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

}`,uf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new Nn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ct({vertexShader:S2,fragmentShader:w2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new _e(new Fn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ff=class extends er{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,p=null,m=null,f=null,v=new uf,g=t.getContextAttributes(),x=null,_=null,w=[],y=[],D=new le,A=null,R=new An;R.viewport=new Bt;let P=new An;P.viewport=new Bt;let S=[R,P],M=new df,I=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let se=w[K];return se===void 0&&(se=new Wo,w[K]=se),se.getTargetRaySpace()},this.getControllerGrip=function(K){let se=w[K];return se===void 0&&(se=new Wo,w[K]=se),se.getGripSpace()},this.getHand=function(K){let se=w[K];return se===void 0&&(se=new Wo,w[K]=se),se.getHandSpace()};function H(K){let se=y.indexOf(K.inputSource);if(se===-1)return;let Ee=w[se];Ee!==void 0&&(Ee.update(K.inputSource,K.frame,l||o),Ee.dispatchEvent({type:K.type,data:K.inputSource}))}function Y(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",ee);for(let K=0;K<w.length;K++){let se=y[K];se!==null&&(y[K]=null,w[K].disconnect(se))}I=null,G=null,v.reset(),e.setRenderTarget(x),m=null,p=null,u=null,s=null,_=null,Me.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return u},this.getFrame=function(){return f},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(x=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",ee),g.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(D),s.renderState.layers===void 0){let se={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,se),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),_=new Cn(m.framebufferWidth,m.framebufferHeight,{format:Ti,type:Ei,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let se=null,Ee=null,he=null;g.depth&&(he=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=g.stencil?Fa:Ia,Ee=g.stencil?Na:kr);let Ie={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};u=new XRWebGLBinding(s,t),p=u.createProjectionLayer(Ie),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),_=new Cn(p.textureWidth,p.textureHeight,{format:Ti,type:Ei,depthTexture:new Nl(p.textureWidth,p.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Me.setContext(s),Me.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function ee(K){for(let se=0;se<K.removed.length;se++){let Ee=K.removed[se],he=y.indexOf(Ee);he>=0&&(y[he]=null,w[he].disconnect(Ee))}for(let se=0;se<K.added.length;se++){let Ee=K.added[se],he=y.indexOf(Ee);if(he===-1){for(let Fe=0;Fe<w.length;Fe++)if(Fe>=y.length){y.push(Ee),he=Fe;break}else if(y[Fe]===null){y[Fe]=Ee,he=Fe;break}if(he===-1)break}let Ie=w[he];Ie&&Ie.connect(Ee)}}let Z=new L,ne=new L;function q(K,se,Ee){Z.setFromMatrixPosition(se.matrixWorld),ne.setFromMatrixPosition(Ee.matrixWorld);let he=Z.distanceTo(ne),Ie=se.projectionMatrix.elements,Fe=Ee.projectionMatrix.elements,Ze=Ie[14]/(Ie[10]-1),wt=Ie[14]/(Ie[10]+1),Ke=(Ie[9]+1)/Ie[5],kt=(Ie[9]-1)/Ie[5],B=(Ie[8]-1)/Ie[0],Pt=(Fe[8]+1)/Fe[0],Je=Ze*B,je=Ze*Pt,Ue=he/(-B+Pt),Tt=Ue*-B;if(se.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Tt),K.translateZ(Ue),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Ie[10]===-1)K.projectionMatrix.copy(se.projectionMatrix),K.projectionMatrixInverse.copy(se.projectionMatrixInverse);else{let ze=Ze+Ue,C=wt+Ue,b=Je-Tt,O=je+(he-Tt),j=Ke*wt/C*ze,te=kt*wt/C*ze;K.projectionMatrix.makePerspective(b,O,j,te,ze,C),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function de(K,se){se===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(se.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let se=K.near,Ee=K.far;v.texture!==null&&(v.depthNear>0&&(se=v.depthNear),v.depthFar>0&&(Ee=v.depthFar)),M.near=P.near=R.near=se,M.far=P.far=R.far=Ee,(I!==M.near||G!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),I=M.near,G=M.far),R.layers.mask=K.layers.mask|2,P.layers.mask=K.layers.mask|4,M.layers.mask=R.layers.mask|P.layers.mask;let he=K.parent,Ie=M.cameras;de(M,he);for(let Fe=0;Fe<Ie.length;Fe++)de(Ie[Fe],he);Ie.length===2?q(M,R,P):M.projectionMatrix.copy(R.projectionMatrix),xe(K,M,he)};function xe(K,se,Ee){Ee===null?K.matrix.copy(se.matrixWorld):(K.matrix.copy(Ee.matrixWorld),K.matrix.invert(),K.matrix.multiply(se.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(se.projectionMatrix),K.projectionMatrixInverse.copy(se.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Zo*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(p===null&&m===null))return c},this.setFoveation=function(K){c=K,p!==null&&(p.fixedFoveation=K),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=K)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let E=null;function U(K,se){if(h=se.getViewerPose(l||o),f=se,h!==null){let Ee=h.views;m!==null&&(e.setRenderTargetFramebuffer(_,m.framebuffer),e.setRenderTarget(_));let he=!1;Ee.length!==M.cameras.length&&(M.cameras.length=0,he=!0);for(let Fe=0;Fe<Ee.length;Fe++){let Ze=Ee[Fe],wt=null;if(m!==null)wt=m.getViewport(Ze);else{let kt=u.getViewSubImage(p,Ze);wt=kt.viewport,Fe===0&&(e.setRenderTargetTextures(_,kt.colorTexture,p.ignoreDepthValues?void 0:kt.depthStencilTexture),e.setRenderTarget(_))}let Ke=S[Fe];Ke===void 0&&(Ke=new An,Ke.layers.enable(Fe),Ke.viewport=new Bt,S[Fe]=Ke),Ke.matrix.fromArray(Ze.transform.matrix),Ke.matrix.decompose(Ke.position,Ke.quaternion,Ke.scale),Ke.projectionMatrix.fromArray(Ze.projectionMatrix),Ke.projectionMatrixInverse.copy(Ke.projectionMatrix).invert(),Ke.viewport.set(wt.x,wt.y,wt.width,wt.height),Fe===0&&(M.matrix.copy(Ke.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),he===!0&&M.cameras.push(Ke)}let Ie=s.enabledFeatures;if(Ie&&Ie.includes("depth-sensing")){let Fe=u.getDepthInformation(Ee[0]);Fe&&Fe.isValid&&Fe.texture&&v.init(e,Fe,s.renderState)}}for(let Ee=0;Ee<w.length;Ee++){let he=y[Ee],Ie=w[Ee];he!==null&&Ie!==void 0&&Ie.update(he,se,l||o)}E&&E(K,se),se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:se}),f=null}let Me=new Eg;Me.setAnimationLoop(U),this.setAnimationLoop=function(K){E=K},this.dispose=function(){}}},Rr=new Rn,T2=new ct;function E2(i,e){function t(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function n(g,x){x.color.getRGB(g.fogColor.value,Tg(i)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function s(g,x,_,w,y){x.isMeshBasicMaterial||x.isMeshLambertMaterial?r(g,x):x.isMeshToonMaterial?(r(g,x),u(g,x)):x.isMeshPhongMaterial?(r(g,x),h(g,x)):x.isMeshStandardMaterial?(r(g,x),p(g,x),x.isMeshPhysicalMaterial&&m(g,x,y)):x.isMeshMatcapMaterial?(r(g,x),f(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),v(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(o(g,x),x.isLineDashedMaterial&&a(g,x)):x.isPointsMaterial?c(g,x,_,w):x.isSpriteMaterial?l(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,t(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,t(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===Mn&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,t(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===Mn&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,t(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,t(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let _=e.get(x),w=_.envMap,y=_.envMapRotation;w&&(g.envMap.value=w,Rr.copy(y),Rr.x*=-1,Rr.y*=-1,Rr.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Rr.y*=-1,Rr.z*=-1),g.envMapRotation.value.setFromMatrix4(T2.makeRotationFromEuler(Rr)),g.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,g.aoMapTransform))}function o(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,t(x.map,g.mapTransform))}function a(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function c(g,x,_,w){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*_,g.scale.value=w*.5,x.map&&(g.map.value=x.map,t(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function l(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,t(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function h(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function u(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function p(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function m(g,x,_){g.ior.value=x.ior,x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Mn&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,g.specularIntensityMapTransform))}function f(g,x){x.matcap&&(g.matcap.value=x.matcap)}function v(g,x){let _=e.get(x).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function A2(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,w){let y=w.program;n.uniformBlockBinding(_,y)}function l(_,w){let y=s[_.id];y===void 0&&(f(_),y=h(_),s[_.id]=y,_.addEventListener("dispose",g));let D=w.program;n.updateUBOMapping(_,D);let A=e.render.frame;r[_.id]!==A&&(p(_),r[_.id]=A)}function h(_){let w=u();_.__bindingPointIndex=w;let y=i.createBuffer(),D=_.__size,A=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,D,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,y),y}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(_){let w=s[_.id],y=_.uniforms,D=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let A=0,R=y.length;A<R;A++){let P=Array.isArray(y[A])?y[A]:[y[A]];for(let S=0,M=P.length;S<M;S++){let I=P[S];if(m(I,A,S,D)===!0){let G=I.__offset,H=Array.isArray(I.value)?I.value:[I.value],Y=0;for(let ee=0;ee<H.length;ee++){let Z=H[ee],ne=v(Z);typeof Z=="number"||typeof Z=="boolean"?(I.__data[0]=Z,i.bufferSubData(i.UNIFORM_BUFFER,G+Y,I.__data)):Z.isMatrix3?(I.__data[0]=Z.elements[0],I.__data[1]=Z.elements[1],I.__data[2]=Z.elements[2],I.__data[3]=0,I.__data[4]=Z.elements[3],I.__data[5]=Z.elements[4],I.__data[6]=Z.elements[5],I.__data[7]=0,I.__data[8]=Z.elements[6],I.__data[9]=Z.elements[7],I.__data[10]=Z.elements[8],I.__data[11]=0):(Z.toArray(I.__data,Y),Y+=ne.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,G,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(_,w,y,D){let A=_.value,R=w+"_"+y;if(D[R]===void 0)return typeof A=="number"||typeof A=="boolean"?D[R]=A:D[R]=A.clone(),!0;{let P=D[R];if(typeof A=="number"||typeof A=="boolean"){if(P!==A)return D[R]=A,!0}else if(P.equals(A)===!1)return P.copy(A),!0}return!1}function f(_){let w=_.uniforms,y=0,D=16;for(let R=0,P=w.length;R<P;R++){let S=Array.isArray(w[R])?w[R]:[w[R]];for(let M=0,I=S.length;M<I;M++){let G=S[M],H=Array.isArray(G.value)?G.value:[G.value];for(let Y=0,ee=H.length;Y<ee;Y++){let Z=H[Y],ne=v(Z),q=y%D,de=q%ne.boundary,xe=q+de;y+=de,xe!==0&&D-xe<ne.storage&&(y+=D-xe),G.__data=new Float32Array(ne.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=y,y+=ne.storage}}}let A=y%D;return A>0&&(y+=D-A),_.__size=y,_.__cache={},this}function v(_){let w={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(w.boundary=4,w.storage=4):_.isVector2?(w.boundary=8,w.storage=8):_.isVector3||_.isColor?(w.boundary=16,w.storage=12):_.isVector4?(w.boundary=16,w.storage=16):_.isMatrix3?(w.boundary=48,w.storage=48):_.isMatrix4?(w.boundary=64,w.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),w}function g(_){let w=_.target;w.removeEventListener("dispose",g);let y=o.indexOf(w.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function x(){for(let _ in s)i.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:c,update:l,dispose:x}}var Fl=class{constructor(e={}){let{canvas:t=D1(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let f=new Uint32Array(4),v=new Int32Array(4),g=null,x=null,_=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=_n,this.toneMapping=js,this.toneMappingExposure=1;let y=this,D=!1,A=0,R=0,P=null,S=-1,M=null,I=new Bt,G=new Bt,H=null,Y=new ye(0),ee=0,Z=t.width,ne=t.height,q=1,de=null,xe=null,E=new Bt(0,0,Z,ne),U=new Bt(0,0,Z,ne),Me=!1,K=new Ko,se=!1,Ee=!1,he=new ct,Ie=new ct,Fe=new L,Ze=new Bt,wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ke=!1;function kt(){return P===null?q:1}let B=n;function Pt(T,N){return t.getContext(T,N)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Lf}`),t.addEventListener("webglcontextlost",Q,!1),t.addEventListener("webglcontextrestored",ve,!1),t.addEventListener("webglcontextcreationerror",me,!1),B===null){let N="webgl2";if(B=Pt(N,T),B===null)throw Pt(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Je,je,Ue,Tt,ze,C,b,O,j,te,J,De,pe,be,rt,ae,Se,Ne,Oe,we,st,Ye,Mt,k;function fe(){Je=new VM(B),Je.init(),Ye=new M2(B,Je),je=new NM(B,Je,e,Ye),Ue=new v2(B,Je),je.reverseDepthBuffer&&p&&Ue.buffers.depth.setReversed(!0),Tt=new qM(B),ze=new r2,C=new _2(B,Je,Ue,ze,je,Ye,Tt),b=new BM(y),O=new GM(y),j=new Q1(B),Mt=new zM(B,j),te=new WM(B,j,Tt,Mt),J=new $M(B,te,j,Tt),Oe=new YM(B,je,C),ae=new FM(ze),De=new s2(y,b,O,Je,je,Mt,ae),pe=new E2(y,ze),be=new o2,rt=new f2(Je),Ne=new kM(y,b,O,Ue,J,m,c),Se=new g2(y,J,je),k=new A2(B,Tt,je,Ue),we=new UM(B,Je,Tt),st=new XM(B,Je,Tt),Tt.programs=De.programs,y.capabilities=je,y.extensions=Je,y.properties=ze,y.renderLists=be,y.shadowMap=Se,y.state=Ue,y.info=Tt}fe();let $=new ff(y,B);this.xr=$,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let T=Je.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Je.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(T){T!==void 0&&(q=T,this.setSize(Z,ne,!1))},this.getSize=function(T){return T.set(Z,ne)},this.setSize=function(T,N,V=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Z=T,ne=N,t.width=Math.floor(T*q),t.height=Math.floor(N*q),V===!0&&(t.style.width=T+"px",t.style.height=N+"px"),this.setViewport(0,0,T,N)},this.getDrawingBufferSize=function(T){return T.set(Z*q,ne*q).floor()},this.setDrawingBufferSize=function(T,N,V){Z=T,ne=N,q=V,t.width=Math.floor(T*V),t.height=Math.floor(N*V),this.setViewport(0,0,T,N)},this.getCurrentViewport=function(T){return T.copy(I)},this.getViewport=function(T){return T.copy(E)},this.setViewport=function(T,N,V,W){T.isVector4?E.set(T.x,T.y,T.z,T.w):E.set(T,N,V,W),Ue.viewport(I.copy(E).multiplyScalar(q).round())},this.getScissor=function(T){return T.copy(U)},this.setScissor=function(T,N,V,W){T.isVector4?U.set(T.x,T.y,T.z,T.w):U.set(T,N,V,W),Ue.scissor(G.copy(U).multiplyScalar(q).round())},this.getScissorTest=function(){return Me},this.setScissorTest=function(T){Ue.setScissorTest(Me=T)},this.setOpaqueSort=function(T){de=T},this.setTransparentSort=function(T){xe=T},this.getClearColor=function(T){return T.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor.apply(Ne,arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha.apply(Ne,arguments)},this.clear=function(T=!0,N=!0,V=!0){let W=0;if(T){let F=!1;if(P!==null){let ce=P.texture.format;F=ce===Xf||ce===Wf||ce===Vf}if(F){let ce=P.texture.type,ge=ce===Ei||ce===kr||ce===$o||ce===Na||ce===Hf||ce===Gf,Ae=Ne.getClearColor(),Ce=Ne.getClearAlpha(),He=Ae.r,Ve=Ae.g,Re=Ae.b;ge?(f[0]=He,f[1]=Ve,f[2]=Re,f[3]=Ce,B.clearBufferuiv(B.COLOR,0,f)):(v[0]=He,v[1]=Ve,v[2]=Re,v[3]=Ce,B.clearBufferiv(B.COLOR,0,v))}else W|=B.COLOR_BUFFER_BIT}N&&(W|=B.DEPTH_BUFFER_BIT),V&&(W|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Q,!1),t.removeEventListener("webglcontextrestored",ve,!1),t.removeEventListener("webglcontextcreationerror",me,!1),be.dispose(),rt.dispose(),ze.dispose(),b.dispose(),O.dispose(),J.dispose(),Mt.dispose(),k.dispose(),De.dispose(),$.dispose(),$.removeEventListener("sessionstart",Op),$.removeEventListener("sessionend",Hp),gr.stop()};function Q(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function ve(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;let T=Tt.autoReset,N=Se.enabled,V=Se.autoUpdate,W=Se.needsUpdate,F=Se.type;fe(),Tt.autoReset=T,Se.enabled=N,Se.autoUpdate=V,Se.needsUpdate=W,Se.type=F}function me(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Ge(T){let N=T.target;N.removeEventListener("dispose",Ge),Ft(N)}function Ft(T){mn(T),ze.remove(T)}function mn(T){let N=ze.get(T).programs;N!==void 0&&(N.forEach(function(V){De.releaseProgram(V)}),T.isShaderMaterial&&De.releaseShaderCache(T))}this.renderBufferDirect=function(T,N,V,W,F,ce){N===null&&(N=wt);let ge=F.isMesh&&F.matrixWorld.determinant()<0,Ae=Vx(T,N,V,W,F);Ue.setMaterial(W,ge);let Ce=V.index,He=1;if(W.wireframe===!0){if(Ce=te.getWireframeAttribute(V),Ce===void 0)return;He=2}let Ve=V.drawRange,Re=V.attributes.position,ot=Ve.start*He,bt=(Ve.start+Ve.count)*He;ce!==null&&(ot=Math.max(ot,ce.start*He),bt=Math.min(bt,(ce.start+ce.count)*He)),Ce!==null?(ot=Math.max(ot,0),bt=Math.min(bt,Ce.count)):Re!=null&&(ot=Math.max(ot,0),bt=Math.min(bt,Re.count));let Et=bt-ot;if(Et<0||Et===1/0)return;Mt.setup(F,W,Ae,V,Ce);let In,dt=we;if(Ce!==null&&(In=j.get(Ce),dt=st,dt.setIndex(In)),F.isMesh)W.wireframe===!0?(Ue.setLineWidth(W.wireframeLinewidth*kt()),dt.setMode(B.LINES)):dt.setMode(B.TRIANGLES);else if(F.isLine){let Le=W.linewidth;Le===void 0&&(Le=1),Ue.setLineWidth(Le*kt()),F.isLineSegments?dt.setMode(B.LINES):F.isLineLoop?dt.setMode(B.LINE_LOOP):dt.setMode(B.LINE_STRIP)}else F.isPoints?dt.setMode(B.POINTS):F.isSprite&&dt.setMode(B.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)dt.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Je.get("WEBGL_multi_draw"))dt.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Le=F._multiDrawStarts,Qi=F._multiDrawCounts,ut=F._multiDrawCount,ui=Ce?j.get(Ce).bytesPerElement:1,Kr=ze.get(W).currentProgram.getUniforms();for(let Wn=0;Wn<ut;Wn++)Kr.setValue(B,"_gl_DrawID",Wn),dt.render(Le[Wn]/ui,Qi[Wn])}else if(F.isInstancedMesh)dt.renderInstances(ot,Et,F.count);else if(V.isInstancedBufferGeometry){let Le=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Qi=Math.min(V.instanceCount,Le);dt.renderInstances(ot,Et,Qi)}else dt.render(ot,Et)};function vt(T,N,V){T.transparent===!0&&T.side===on&&T.forceSinglePass===!1?(T.side=Mn,T.needsUpdate=!0,Cc(T,N,V),T.side=Qs,T.needsUpdate=!0,Cc(T,N,V),T.side=on):Cc(T,N,V)}this.compile=function(T,N,V=null){V===null&&(V=T),x=rt.get(V),x.init(N),w.push(x),V.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(x.pushLight(F),F.castShadow&&x.pushShadow(F))}),T!==V&&T.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(x.pushLight(F),F.castShadow&&x.pushShadow(F))}),x.setupLights();let W=new Set;return T.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let ce=F.material;if(ce)if(Array.isArray(ce))for(let ge=0;ge<ce.length;ge++){let Ae=ce[ge];vt(Ae,V,F),W.add(Ae)}else vt(ce,V,F),W.add(ce)}),w.pop(),x=null,W},this.compileAsync=function(T,N,V=null){let W=this.compile(T,N,V);return new Promise(F=>{function ce(){if(W.forEach(function(ge){ze.get(ge).currentProgram.isReady()&&W.delete(ge)}),W.size===0){F(T);return}setTimeout(ce,10)}Je.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let di=null;function ji(T){di&&di(T)}function Op(){gr.stop()}function Hp(){gr.start()}let gr=new Eg;gr.setAnimationLoop(ji),typeof self<"u"&&gr.setContext(self),this.setAnimationLoop=function(T){di=T,$.setAnimationLoop(T),T===null?gr.stop():gr.start()},$.addEventListener("sessionstart",Op),$.addEventListener("sessionend",Hp),this.render=function(T,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(N),N=$.getCamera()),T.isScene===!0&&T.onBeforeRender(y,T,N,P),x=rt.get(T,w.length),x.init(N),w.push(x),Ie.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),K.setFromProjectionMatrix(Ie),Ee=this.localClippingEnabled,se=ae.init(this.clippingPlanes,Ee),g=be.get(T,_.length),g.init(),_.push(g),$.enabled===!0&&$.isPresenting===!0){let ce=y.xr.getDepthSensingMesh();ce!==null&&Xh(ce,N,-1/0,y.sortObjects)}Xh(T,N,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(de,xe),Ke=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,Ke&&Ne.addToRenderList(g,T),this.info.render.frame++,se===!0&&ae.beginShadows();let V=x.state.shadowsArray;Se.render(V,T,N),se===!0&&ae.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=g.opaque,F=g.transmissive;if(x.setupLights(),N.isArrayCamera){let ce=N.cameras;if(F.length>0)for(let ge=0,Ae=ce.length;ge<Ae;ge++){let Ce=ce[ge];Vp(W,F,T,Ce)}Ke&&Ne.render(T);for(let ge=0,Ae=ce.length;ge<Ae;ge++){let Ce=ce[ge];Gp(g,T,Ce,Ce.viewport)}}else F.length>0&&Vp(W,F,T,N),Ke&&Ne.render(T),Gp(g,T,N);P!==null&&(C.updateMultisampleRenderTarget(P),C.updateRenderTargetMipmap(P)),T.isScene===!0&&T.onAfterRender(y,T,N),Mt.resetDefaultState(),S=-1,M=null,w.pop(),w.length>0?(x=w[w.length-1],se===!0&&ae.setGlobalState(y.clippingPlanes,x.state.camera)):x=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function Xh(T,N,V,W){if(T.visible===!1)return;if(T.layers.test(N.layers)){if(T.isGroup)V=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(N);else if(T.isLight)x.pushLight(T),T.castShadow&&x.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||K.intersectsSprite(T)){W&&Ze.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Ie);let ge=J.update(T),Ae=T.material;Ae.visible&&g.push(T,ge,Ae,V,Ze.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||K.intersectsObject(T))){let ge=J.update(T),Ae=T.material;if(W&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ze.copy(T.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),Ze.copy(ge.boundingSphere.center)),Ze.applyMatrix4(T.matrixWorld).applyMatrix4(Ie)),Array.isArray(Ae)){let Ce=ge.groups;for(let He=0,Ve=Ce.length;He<Ve;He++){let Re=Ce[He],ot=Ae[Re.materialIndex];ot&&ot.visible&&g.push(T,ge,ot,V,Ze.z,Re)}}else Ae.visible&&g.push(T,ge,Ae,V,Ze.z,null)}}let ce=T.children;for(let ge=0,Ae=ce.length;ge<Ae;ge++)Xh(ce[ge],N,V,W)}function Gp(T,N,V,W){let F=T.opaque,ce=T.transmissive,ge=T.transparent;x.setupLightsView(V),se===!0&&ae.setGlobalState(y.clippingPlanes,V),W&&Ue.viewport(I.copy(W)),F.length>0&&Ac(F,N,V),ce.length>0&&Ac(ce,N,V),ge.length>0&&Ac(ge,N,V),Ue.buffers.depth.setTest(!0),Ue.buffers.depth.setMask(!0),Ue.buffers.color.setMask(!0),Ue.setPolygonOffset(!1)}function Vp(T,N,V,W){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;x.state.transmissionRenderTarget[W.id]===void 0&&(x.state.transmissionRenderTarget[W.id]=new Cn(1,1,{generateMipmaps:!0,type:Je.has("EXT_color_buffer_half_float")||Je.has("EXT_color_buffer_float")?Pi:Ei,minFilter:gs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:it.workingColorSpace}));let ce=x.state.transmissionRenderTarget[W.id],ge=W.viewport||I;ce.setSize(ge.z,ge.w);let Ae=y.getRenderTarget();y.setRenderTarget(ce),y.getClearColor(Y),ee=y.getClearAlpha(),ee<1&&y.setClearColor(16777215,.5),y.clear(),Ke&&Ne.render(V);let Ce=y.toneMapping;y.toneMapping=js;let He=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),x.setupLightsView(W),se===!0&&ae.setGlobalState(y.clippingPlanes,W),Ac(T,V,W),C.updateMultisampleRenderTarget(ce),C.updateRenderTargetMipmap(ce),Je.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let Re=0,ot=N.length;Re<ot;Re++){let bt=N[Re],Et=bt.object,In=bt.geometry,dt=bt.material,Le=bt.group;if(dt.side===on&&Et.layers.test(W.layers)){let Qi=dt.side;dt.side=Mn,dt.needsUpdate=!0,Wp(Et,V,W,In,dt,Le),dt.side=Qi,dt.needsUpdate=!0,Ve=!0}}Ve===!0&&(C.updateMultisampleRenderTarget(ce),C.updateRenderTargetMipmap(ce))}y.setRenderTarget(Ae),y.setClearColor(Y,ee),He!==void 0&&(W.viewport=He),y.toneMapping=Ce}function Ac(T,N,V){let W=N.isScene===!0?N.overrideMaterial:null;for(let F=0,ce=T.length;F<ce;F++){let ge=T[F],Ae=ge.object,Ce=ge.geometry,He=W===null?ge.material:W,Ve=ge.group;Ae.layers.test(V.layers)&&Wp(Ae,N,V,Ce,He,Ve)}}function Wp(T,N,V,W,F,ce){T.onBeforeRender(y,N,V,W,F,ce),T.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),F.onBeforeRender(y,N,V,W,T,ce),F.transparent===!0&&F.side===on&&F.forceSinglePass===!1?(F.side=Mn,F.needsUpdate=!0,y.renderBufferDirect(V,N,W,F,T,ce),F.side=Qs,F.needsUpdate=!0,y.renderBufferDirect(V,N,W,F,T,ce),F.side=on):y.renderBufferDirect(V,N,W,F,T,ce),T.onAfterRender(y,N,V,W,F,ce)}function Cc(T,N,V){N.isScene!==!0&&(N=wt);let W=ze.get(T),F=x.state.lights,ce=x.state.shadowsArray,ge=F.state.version,Ae=De.getParameters(T,F.state,ce,N,V),Ce=De.getProgramCacheKey(Ae),He=W.programs;W.environment=T.isMeshStandardMaterial?N.environment:null,W.fog=N.fog,W.envMap=(T.isMeshStandardMaterial?O:b).get(T.envMap||W.environment),W.envMapRotation=W.environment!==null&&T.envMap===null?N.environmentRotation:T.envMapRotation,He===void 0&&(T.addEventListener("dispose",Ge),He=new Map,W.programs=He);let Ve=He.get(Ce);if(Ve!==void 0){if(W.currentProgram===Ve&&W.lightsStateVersion===ge)return qp(T,Ae),Ve}else Ae.uniforms=De.getUniforms(T),T.onBeforeCompile(Ae,y),Ve=De.acquireProgram(Ae,Ce),He.set(Ce,Ve),W.uniforms=Ae.uniforms;let Re=W.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Re.clippingPlanes=ae.uniform),qp(T,Ae),W.needsLights=Xx(T),W.lightsStateVersion=ge,W.needsLights&&(Re.ambientLightColor.value=F.state.ambient,Re.lightProbe.value=F.state.probe,Re.directionalLights.value=F.state.directional,Re.directionalLightShadows.value=F.state.directionalShadow,Re.spotLights.value=F.state.spot,Re.spotLightShadows.value=F.state.spotShadow,Re.rectAreaLights.value=F.state.rectArea,Re.ltc_1.value=F.state.rectAreaLTC1,Re.ltc_2.value=F.state.rectAreaLTC2,Re.pointLights.value=F.state.point,Re.pointLightShadows.value=F.state.pointShadow,Re.hemisphereLights.value=F.state.hemi,Re.directionalShadowMap.value=F.state.directionalShadowMap,Re.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Re.spotShadowMap.value=F.state.spotShadowMap,Re.spotLightMatrix.value=F.state.spotLightMatrix,Re.spotLightMap.value=F.state.spotLightMap,Re.pointShadowMap.value=F.state.pointShadowMap,Re.pointShadowMatrix.value=F.state.pointShadowMatrix),W.currentProgram=Ve,W.uniformsList=null,Ve}function Xp(T){if(T.uniformsList===null){let N=T.currentProgram.getUniforms();T.uniformsList=La.seqWithValue(N.seq,T.uniforms)}return T.uniformsList}function qp(T,N){let V=ze.get(T);V.outputColorSpace=N.outputColorSpace,V.batching=N.batching,V.batchingColor=N.batchingColor,V.instancing=N.instancing,V.instancingColor=N.instancingColor,V.instancingMorph=N.instancingMorph,V.skinning=N.skinning,V.morphTargets=N.morphTargets,V.morphNormals=N.morphNormals,V.morphColors=N.morphColors,V.morphTargetsCount=N.morphTargetsCount,V.numClippingPlanes=N.numClippingPlanes,V.numIntersection=N.numClipIntersection,V.vertexAlphas=N.vertexAlphas,V.vertexTangents=N.vertexTangents,V.toneMapping=N.toneMapping}function Vx(T,N,V,W,F){N.isScene!==!0&&(N=wt),C.resetTextureUnits();let ce=N.fog,ge=W.isMeshStandardMaterial?N.environment:null,Ae=P===null?y.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Wa,Ce=(W.isMeshStandardMaterial?O:b).get(W.envMap||ge),He=W.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Ve=!!V.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Re=!!V.morphAttributes.position,ot=!!V.morphAttributes.normal,bt=!!V.morphAttributes.color,Et=js;W.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Et=y.toneMapping);let In=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,dt=In!==void 0?In.length:0,Le=ze.get(W),Qi=x.state.lights;if(se===!0&&(Ee===!0||T!==M)){let jn=T===M&&W.id===S;ae.setState(W,T,jn)}let ut=!1;W.version===Le.__version?(Le.needsLights&&Le.lightsStateVersion!==Qi.state.version||Le.outputColorSpace!==Ae||F.isBatchedMesh&&Le.batching===!1||!F.isBatchedMesh&&Le.batching===!0||F.isBatchedMesh&&Le.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Le.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Le.instancing===!1||!F.isInstancedMesh&&Le.instancing===!0||F.isSkinnedMesh&&Le.skinning===!1||!F.isSkinnedMesh&&Le.skinning===!0||F.isInstancedMesh&&Le.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Le.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Le.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Le.instancingMorph===!1&&F.morphTexture!==null||Le.envMap!==Ce||W.fog===!0&&Le.fog!==ce||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==ae.numPlanes||Le.numIntersection!==ae.numIntersection)||Le.vertexAlphas!==He||Le.vertexTangents!==Ve||Le.morphTargets!==Re||Le.morphNormals!==ot||Le.morphColors!==bt||Le.toneMapping!==Et||Le.morphTargetsCount!==dt)&&(ut=!0):(ut=!0,Le.__version=W.version);let ui=Le.currentProgram;ut===!0&&(ui=Cc(W,N,F));let Kr=!1,Wn=!1,vo=!1,At=ui.getUniforms(),Ui=Le.uniforms;if(Ue.useProgram(ui.program)&&(Kr=!0,Wn=!0,vo=!0),W.id!==S&&(S=W.id,Wn=!0),Kr||M!==T){Ue.buffers.depth.getReversed()?(he.copy(T.projectionMatrix),k1(he),z1(he),At.setValue(B,"projectionMatrix",he)):At.setValue(B,"projectionMatrix",T.projectionMatrix),At.setValue(B,"viewMatrix",T.matrixWorldInverse);let zs=At.map.cameraPosition;zs!==void 0&&zs.setValue(B,Fe.setFromMatrixPosition(T.matrixWorld)),je.logarithmicDepthBuffer&&At.setValue(B,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&At.setValue(B,"isOrthographic",T.isOrthographicCamera===!0),M!==T&&(M=T,Wn=!0,vo=!0)}if(F.isSkinnedMesh){At.setOptional(B,F,"bindMatrix"),At.setOptional(B,F,"bindMatrixInverse");let jn=F.skeleton;jn&&(jn.boneTexture===null&&jn.computeBoneTexture(),At.setValue(B,"boneTexture",jn.boneTexture,C))}F.isBatchedMesh&&(At.setOptional(B,F,"batchingTexture"),At.setValue(B,"batchingTexture",F._matricesTexture,C),At.setOptional(B,F,"batchingIdTexture"),At.setValue(B,"batchingIdTexture",F._indirectTexture,C),At.setOptional(B,F,"batchingColorTexture"),F._colorsTexture!==null&&At.setValue(B,"batchingColorTexture",F._colorsTexture,C));let yo=V.morphAttributes;if((yo.position!==void 0||yo.normal!==void 0||yo.color!==void 0)&&Oe.update(F,V,ui),(Wn||Le.receiveShadow!==F.receiveShadow)&&(Le.receiveShadow=F.receiveShadow,At.setValue(B,"receiveShadow",F.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Ui.envMap.value=Ce,Ui.flipEnvMap.value=Ce.isCubeTexture&&Ce.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&N.environment!==null&&(Ui.envMapIntensity.value=N.environmentIntensity),Wn&&(At.setValue(B,"toneMappingExposure",y.toneMappingExposure),Le.needsLights&&Wx(Ui,vo),ce&&W.fog===!0&&pe.refreshFogUniforms(Ui,ce),pe.refreshMaterialUniforms(Ui,W,q,ne,x.state.transmissionRenderTarget[T.id]),La.upload(B,Xp(Le),Ui,C)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(La.upload(B,Xp(Le),Ui,C),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&At.setValue(B,"center",F.center),At.setValue(B,"modelViewMatrix",F.modelViewMatrix),At.setValue(B,"normalMatrix",F.normalMatrix),At.setValue(B,"modelMatrix",F.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let jn=W.uniformsGroups;for(let zs=0,Us=jn.length;zs<Us;zs++){let Yp=jn[zs];k.update(Yp,ui),k.bind(Yp,ui)}}return ui}function Wx(T,N){T.ambientLightColor.needsUpdate=N,T.lightProbe.needsUpdate=N,T.directionalLights.needsUpdate=N,T.directionalLightShadows.needsUpdate=N,T.pointLights.needsUpdate=N,T.pointLightShadows.needsUpdate=N,T.spotLights.needsUpdate=N,T.spotLightShadows.needsUpdate=N,T.rectAreaLights.needsUpdate=N,T.hemisphereLights.needsUpdate=N}function Xx(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(T,N,V){ze.get(T.texture).__webglTexture=N,ze.get(T.depthTexture).__webglTexture=V;let W=ze.get(T);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=V===void 0,W.__autoAllocateDepthBuffer||Je.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,N){let V=ze.get(T);V.__webglFramebuffer=N,V.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(T,N=0,V=0){P=T,A=N,R=V;let W=!0,F=null,ce=!1,ge=!1;if(T){let Ce=ze.get(T);if(Ce.__useDefaultFramebuffer!==void 0)Ue.bindFramebuffer(B.FRAMEBUFFER,null),W=!1;else if(Ce.__webglFramebuffer===void 0)C.setupRenderTarget(T);else if(Ce.__hasExternalTextures)C.rebindTextures(T,ze.get(T.texture).__webglTexture,ze.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Re=T.depthTexture;if(Ce.__boundDepthTexture!==Re){if(Re!==null&&ze.has(Re)&&(T.width!==Re.image.width||T.height!==Re.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(T)}}let He=T.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(ge=!0);let Ve=ze.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ve[N])?F=Ve[N][V]:F=Ve[N],ce=!0):T.samples>0&&C.useMultisampledRTT(T)===!1?F=ze.get(T).__webglMultisampledFramebuffer:Array.isArray(Ve)?F=Ve[V]:F=Ve,I.copy(T.viewport),G.copy(T.scissor),H=T.scissorTest}else I.copy(E).multiplyScalar(q).floor(),G.copy(U).multiplyScalar(q).floor(),H=Me;if(Ue.bindFramebuffer(B.FRAMEBUFFER,F)&&W&&Ue.drawBuffers(T,F),Ue.viewport(I),Ue.scissor(G),Ue.setScissorTest(H),ce){let Ce=ze.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+N,Ce.__webglTexture,V)}else if(ge){let Ce=ze.get(T.texture),He=N||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ce.__webglTexture,V||0,He)}S=-1},this.readRenderTargetPixels=function(T,N,V,W,F,ce,ge){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=ze.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ge!==void 0&&(Ae=Ae[ge]),Ae){Ue.bindFramebuffer(B.FRAMEBUFFER,Ae);try{let Ce=T.texture,He=Ce.format,Ve=Ce.type;if(!je.textureFormatReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!je.textureTypeReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=T.width-W&&V>=0&&V<=T.height-F&&B.readPixels(N,V,W,F,Ye.convert(He),Ye.convert(Ve),ce)}finally{let Ce=P!==null?ze.get(P).__webglFramebuffer:null;Ue.bindFramebuffer(B.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(T,N,V,W,F,ce,ge){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=ze.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ge!==void 0&&(Ae=Ae[ge]),Ae){let Ce=T.texture,He=Ce.format,Ve=Ce.type;if(!je.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!je.textureTypeReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=T.width-W&&V>=0&&V<=T.height-F){Ue.bindFramebuffer(B.FRAMEBUFFER,Ae);let Re=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Re),B.bufferData(B.PIXEL_PACK_BUFFER,ce.byteLength,B.STREAM_READ),B.readPixels(N,V,W,F,Ye.convert(He),Ye.convert(Ve),0);let ot=P!==null?ze.get(P).__webglFramebuffer:null;Ue.bindFramebuffer(B.FRAMEBUFFER,ot);let bt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await L1(B,bt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Re),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ce),B.deleteBuffer(Re),B.deleteSync(bt),ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,N=null,V=0){T.isTexture!==!0&&(Oo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,T=arguments[1]);let W=Math.pow(2,-V),F=Math.floor(T.image.width*W),ce=Math.floor(T.image.height*W),ge=N!==null?N.x:0,Ae=N!==null?N.y:0;C.setTexture2D(T,0),B.copyTexSubImage2D(B.TEXTURE_2D,V,0,0,ge,Ae,F,ce),Ue.unbindTexture()},this.copyTextureToTexture=function(T,N,V=null,W=null,F=0){T.isTexture!==!0&&(Oo("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,T=arguments[1],N=arguments[2],F=arguments[3]||0,V=null);let ce,ge,Ae,Ce,He,Ve,Re,ot,bt,Et=T.isCompressedTexture?T.mipmaps[F]:T.image;V!==null?(ce=V.max.x-V.min.x,ge=V.max.y-V.min.y,Ae=V.isBox3?V.max.z-V.min.z:1,Ce=V.min.x,He=V.min.y,Ve=V.isBox3?V.min.z:0):(ce=Et.width,ge=Et.height,Ae=Et.depth||1,Ce=0,He=0,Ve=0),W!==null?(Re=W.x,ot=W.y,bt=W.z):(Re=0,ot=0,bt=0);let In=Ye.convert(N.format),dt=Ye.convert(N.type),Le;N.isData3DTexture?(C.setTexture3D(N,0),Le=B.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(C.setTexture2DArray(N,0),Le=B.TEXTURE_2D_ARRAY):(C.setTexture2D(N,0),Le=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,N.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,N.unpackAlignment);let Qi=B.getParameter(B.UNPACK_ROW_LENGTH),ut=B.getParameter(B.UNPACK_IMAGE_HEIGHT),ui=B.getParameter(B.UNPACK_SKIP_PIXELS),Kr=B.getParameter(B.UNPACK_SKIP_ROWS),Wn=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,Et.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Et.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Ce),B.pixelStorei(B.UNPACK_SKIP_ROWS,He),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Ve);let vo=T.isDataArrayTexture||T.isData3DTexture,At=N.isDataArrayTexture||N.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let Ui=ze.get(T),yo=ze.get(N),jn=ze.get(Ui.__renderTarget),zs=ze.get(yo.__renderTarget);Ue.bindFramebuffer(B.READ_FRAMEBUFFER,jn.__webglFramebuffer),Ue.bindFramebuffer(B.DRAW_FRAMEBUFFER,zs.__webglFramebuffer);for(let Us=0;Us<Ae;Us++)vo&&B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ze.get(T).__webglTexture,F,Ve+Us),T.isDepthTexture?(At&&B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ze.get(N).__webglTexture,F,bt+Us),B.blitFramebuffer(Ce,He,ce,ge,Re,ot,ce,ge,B.DEPTH_BUFFER_BIT,B.NEAREST)):At?B.copyTexSubImage3D(Le,F,Re,ot,bt+Us,Ce,He,ce,ge):B.copyTexSubImage2D(Le,F,Re,ot,bt+Us,Ce,He,ce,ge);Ue.bindFramebuffer(B.READ_FRAMEBUFFER,null),Ue.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else At?T.isDataTexture||T.isData3DTexture?B.texSubImage3D(Le,F,Re,ot,bt,ce,ge,Ae,In,dt,Et.data):N.isCompressedArrayTexture?B.compressedTexSubImage3D(Le,F,Re,ot,bt,ce,ge,Ae,In,Et.data):B.texSubImage3D(Le,F,Re,ot,bt,ce,ge,Ae,In,dt,Et):T.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,F,Re,ot,ce,ge,In,dt,Et.data):T.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,F,Re,ot,Et.width,Et.height,In,Et.data):B.texSubImage2D(B.TEXTURE_2D,F,Re,ot,ce,ge,In,dt,Et);B.pixelStorei(B.UNPACK_ROW_LENGTH,Qi),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ut),B.pixelStorei(B.UNPACK_SKIP_PIXELS,ui),B.pixelStorei(B.UNPACK_SKIP_ROWS,Kr),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Wn),F===0&&N.generateMipmaps&&B.generateMipmap(Le),Ue.unbindTexture()},this.copyTextureToTexture3D=function(T,N,V=null,W=null,F=0){return T.isTexture!==!0&&(Oo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,W=arguments[1]||null,T=arguments[2],N=arguments[3],F=arguments[4]||0),Oo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,N,V,W,F)},this.initRenderTarget=function(T){ze.get(T).__webglFramebuffer===void 0&&C.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?C.setTextureCube(T,0):T.isData3DTexture?C.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?C.setTexture2DArray(T,0):C.setTexture2D(T,0),Ue.unbindTexture()},this.resetState=function(){A=0,R=0,P=null,Ue.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}};var Bl=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ye(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ol=class extends Pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rn,this.environmentIntensity=1,this.environmentRotation=new Rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Jo=class extends Nn{constructor(e=null,t=1,n=1,s,r,o,a,c,l=$n,h=$n,u,p){super(null,o,a,c,l,h,s,r,u,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _s=class extends hn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Aa=new ct,eg=new ct,vl=[],tg=new ys,C2=new ct,Fo=new _e,Bo=new zr,Ai=class extends _e{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new _s(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,C2)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ys),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Aa),tg.copy(e.boundingBox).applyMatrix4(Aa),this.boundingBox.union(tg)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new zr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Aa),Bo.copy(e.boundingSphere).applyMatrix4(Aa),this.boundingSphere.union(Bo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Fo.geometry=this.geometry,Fo.material=this.material,Fo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Bo.copy(this.boundingSphere),Bo.applyMatrix4(n),e.ray.intersectsSphere(Bo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Aa),eg.multiplyMatrices(n,Aa),Fo.matrixWorld=eg,Fo.raycast(e,vl);for(let o=0,a=vl.length;o<a;o++){let c=vl[o];c.instanceId=r,c.object=this,t.push(c)}vl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new _s(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Jo(new Float32Array(s*this.count),s,this.count,tc,Gi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Ha=class extends Nn{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ai=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],p=n[s+1]-h,m=(o-h)/p;return(s+m)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new le:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new L,s=[],r=[],o=[],a=new L,c=new ct;for(let m=0;m<=e;m++){let f=m/e;s[m]=this.getTangentAt(f,new L)}r[0]=new L,o[0]=new L;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),p<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();let f=Math.acos(an(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(a,f))}o[m].crossVectors(s[m],r[m])}if(t===!0){let m=Math.acos(an(r[0].dot(r[e]),-1,1));m/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(m=-m);for(let f=1;f<=e;f++)r[f].applyMatrix4(c.makeRotationAxis(s[f],m*f)),o[f].crossVectors(s[f],r[f])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},jo=class extends ai{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new le){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=c-this.aX,m=l-this.aY;c=p*h-m*u+this.aX,l=p*u+m*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},pf=class extends jo{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function $f(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let p=(o-r)/l-(a-r)/(l+h)+(a-o)/h,m=(a-o)/h-(c-o)/(h+u)+(c-a)/u;p*=h,m*=h,s(o,a,p,m)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var yl=new L,ou=new $f,cu=new $f,lu=new $f,mf=class extends ai{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new L){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(yl.subVectors(s[0],s[1]).add(s[0]),l=yl);let u=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(yl.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=yl),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,f=Math.pow(l.distanceToSquared(u),m),v=Math.pow(u.distanceToSquared(p),m),g=Math.pow(p.distanceToSquared(h),m);v<1e-4&&(v=1),f<1e-4&&(f=v),g<1e-4&&(g=v),ou.initNonuniformCatmullRom(l.x,u.x,p.x,h.x,f,v,g),cu.initNonuniformCatmullRom(l.y,u.y,p.y,h.y,f,v,g),lu.initNonuniformCatmullRom(l.z,u.z,p.z,h.z,f,v,g)}else this.curveType==="catmullrom"&&(ou.initCatmullRom(l.x,u.x,p.x,h.x,this.tension),cu.initCatmullRom(l.y,u.y,p.y,h.y,this.tension),lu.initCatmullRom(l.z,u.z,p.z,h.z,this.tension));return n.set(ou.calc(c),cu.calc(c),lu.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ng(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function R2(i,e){let t=1-i;return t*t*e}function P2(i,e){return 2*(1-i)*i*e}function I2(i,e){return i*i*e}function Xo(i,e,t,n){return R2(i,e)+P2(i,t)+I2(i,n)}function D2(i,e){let t=1-i;return t*t*t*e}function L2(i,e){let t=1-i;return 3*t*t*i*e}function k2(i,e){return 3*(1-i)*i*i*e}function z2(i,e){return i*i*i*e}function qo(i,e,t,n,s){return D2(i,e)+L2(i,t)+k2(i,n)+z2(i,s)}var Hl=class extends ai{constructor(e=new le,t=new le,n=new le,s=new le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new le){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(qo(e,s.x,r.x,o.x,a.x),qo(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},gf=class extends ai{constructor(e=new L,t=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(qo(e,s.x,r.x,o.x,a.x),qo(e,s.y,r.y,o.y,a.y),qo(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Gl=class extends ai{constructor(e=new le,t=new le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new le){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xf=class extends ai{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vl=class extends ai{constructor(e=new le,t=new le,n=new le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new le){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Xo(e,s.x,r.x,o.x),Xo(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vf=class extends ai{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Xo(e,s.x,r.x,o.x),Xo(e,s.y,r.y,o.y),Xo(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wl=class extends ai{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new le){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(ng(a,c.x,l.x,h.x,u.x),ng(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new le().fromArray(s))}return this}},ig=Object.freeze({__proto__:null,ArcCurve:pf,CatmullRomCurve3:mf,CubicBezierCurve:Hl,CubicBezierCurve3:gf,EllipseCurve:jo,LineCurve:Gl,LineCurve3:xf,QuadraticBezierCurve:Vl,QuadraticBezierCurve3:vf,SplineCurve:Wl}),yf=class extends ai{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ig[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new ig[s.type]().fromJSON(s))}return this}},_f=class extends yf{constructor(e){super(),this.type="Path",this.currentPoint=new le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Gl(this.currentPoint.clone(),new le(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Vl(this.currentPoint.clone(),new le(e,t),new le(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Hl(this.currentPoint.clone(),new le(e,t),new le(n,s),new le(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Wl(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new jo(e,t,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Qo=class i extends Yt{constructor(e=[new le(0,-.5),new le(.5,0),new le(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=an(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/t,u=new L,p=new le,m=new L,f=new L,v=new L,g=0,x=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:g=e[_+1].x-e[_].x,x=e[_+1].y-e[_].y,m.x=x*1,m.y=-g,m.z=x*0,v.copy(m),m.normalize(),c.push(m.x,m.y,m.z);break;case e.length-1:c.push(v.x,v.y,v.z);break;default:g=e[_+1].x-e[_].x,x=e[_+1].y-e[_].y,m.x=x*1,m.y=-g,m.z=x*0,f.copy(m),m.x+=v.x,m.y+=v.y,m.z+=v.z,m.normalize(),c.push(m.x,m.y,m.z),v.copy(f)}for(let _=0;_<=t;_++){let w=n+_*h*s,y=Math.sin(w),D=Math.cos(w);for(let A=0;A<=e.length-1;A++){u.x=e[A].x*y,u.y=e[A].y,u.z=e[A].x*D,o.push(u.x,u.y,u.z),p.x=_/t,p.y=A/(e.length-1),a.push(p.x,p.y);let R=c[3*A+0]*y,P=c[3*A+1],S=c[3*A+0]*D;l.push(R,P,S)}}for(let _=0;_<t;_++)for(let w=0;w<e.length-1;w++){let y=w+_*e.length,D=y,A=y+e.length,R=y+e.length+1,P=y+1;r.push(D,A,P),r.push(R,P,A)}this.setIndex(r),this.setAttribute("position",new et(o,3)),this.setAttribute("uv",new et(a,2)),this.setAttribute("normal",new et(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Zn=class i extends Qo{constructor(e=1,t=1,n=4,s=8){let r=new _f;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:s}}static fromJSON(e){return new i(e.radius,e.length,e.capSegments,e.radialSegments)}},oi=class i extends Yt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new L,h=new le;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,p=3;u<=t;u++,p+=3){let m=n+u/t*s;l.x=e*Math.cos(m),l.y=e*Math.sin(m),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[p]/e+1)/2,h.y=(o[p+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new et(o,3)),this.setAttribute("normal",new et(a,3)),this.setAttribute("uv",new et(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ci=class i extends Yt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],p=[],m=[],f=0,v=[],g=n/2,x=0;_(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new et(u,3)),this.setAttribute("normal",new et(p,3)),this.setAttribute("uv",new et(m,2));function _(){let y=new L,D=new L,A=0,R=(t-e)/n;for(let P=0;P<=r;P++){let S=[],M=P/r,I=M*(t-e)+e;for(let G=0;G<=s;G++){let H=G/s,Y=H*c+a,ee=Math.sin(Y),Z=Math.cos(Y);D.x=I*ee,D.y=-M*n+g,D.z=I*Z,u.push(D.x,D.y,D.z),y.set(ee,R,Z).normalize(),p.push(y.x,y.y,y.z),m.push(H,1-M),S.push(f++)}v.push(S)}for(let P=0;P<s;P++)for(let S=0;S<r;S++){let M=v[S][P],I=v[S+1][P],G=v[S+1][P+1],H=v[S][P+1];(e>0||S!==0)&&(h.push(M,I,H),A+=3),(t>0||S!==r-1)&&(h.push(I,G,H),A+=3)}l.addGroup(x,A,0),x+=A}function w(y){let D=f,A=new le,R=new L,P=0,S=y===!0?e:t,M=y===!0?1:-1;for(let G=1;G<=s;G++)u.push(0,g*M,0),p.push(0,M,0),m.push(.5,.5),f++;let I=f;for(let G=0;G<=s;G++){let Y=G/s*c+a,ee=Math.cos(Y),Z=Math.sin(Y);R.x=S*Z,R.y=g*M,R.z=S*ee,u.push(R.x,R.y,R.z),p.push(0,M,0),A.x=ee*.5+.5,A.y=Z*.5*M+.5,m.push(A.x,A.y),f++}for(let G=0;G<s;G++){let H=D+G,Y=I+G;y===!0?h.push(Y,Y+1,H):h.push(Y+1,Y,H),P+=3}l.addGroup(x,P,y===!0?1:2),x+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Xl=class i extends Ci{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ql=class i extends Yt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new et(r,3)),this.setAttribute("normal",new et(r.slice(),3)),this.setAttribute("uv",new et(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let w=new L,y=new L,D=new L;for(let A=0;A<t.length;A+=3)m(t[A+0],w),m(t[A+1],y),m(t[A+2],D),c(w,y,D,_)}function c(_,w,y,D){let A=D+1,R=[];for(let P=0;P<=A;P++){R[P]=[];let S=_.clone().lerp(y,P/A),M=w.clone().lerp(y,P/A),I=A-P;for(let G=0;G<=I;G++)G===0&&P===A?R[P][G]=S:R[P][G]=S.clone().lerp(M,G/I)}for(let P=0;P<A;P++)for(let S=0;S<2*(A-P)-1;S++){let M=Math.floor(S/2);S%2===0?(p(R[P][M+1]),p(R[P+1][M]),p(R[P][M])):(p(R[P][M+1]),p(R[P+1][M+1]),p(R[P+1][M]))}}function l(_){let w=new L;for(let y=0;y<r.length;y+=3)w.x=r[y+0],w.y=r[y+1],w.z=r[y+2],w.normalize().multiplyScalar(_),r[y+0]=w.x,r[y+1]=w.y,r[y+2]=w.z}function h(){let _=new L;for(let w=0;w<r.length;w+=3){_.x=r[w+0],_.y=r[w+1],_.z=r[w+2];let y=g(_)/2/Math.PI+.5,D=x(_)/Math.PI+.5;o.push(y,1-D)}f(),u()}function u(){for(let _=0;_<o.length;_+=6){let w=o[_+0],y=o[_+2],D=o[_+4],A=Math.max(w,y,D),R=Math.min(w,y,D);A>.9&&R<.1&&(w<.2&&(o[_+0]+=1),y<.2&&(o[_+2]+=1),D<.2&&(o[_+4]+=1))}}function p(_){r.push(_.x,_.y,_.z)}function m(_,w){let y=_*3;w.x=e[y+0],w.y=e[y+1],w.z=e[y+2]}function f(){let _=new L,w=new L,y=new L,D=new L,A=new le,R=new le,P=new le;for(let S=0,M=0;S<r.length;S+=9,M+=6){_.set(r[S+0],r[S+1],r[S+2]),w.set(r[S+3],r[S+4],r[S+5]),y.set(r[S+6],r[S+7],r[S+8]),A.set(o[M+0],o[M+1]),R.set(o[M+2],o[M+3]),P.set(o[M+4],o[M+5]),D.copy(_).add(w).add(y).divideScalar(3);let I=g(D);v(A,M+0,_,I),v(R,M+2,w,I),v(P,M+4,y,I)}}function v(_,w,y,D){D<0&&_.x===1&&(o[w]=_.x-1),y.x===0&&y.z===0&&(o[w]=D/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function x(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var Ms=class i extends ql{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},cn=class i extends ql{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Wi=class i extends Yt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=e,p=(t-e)/s,m=new L,f=new le;for(let v=0;v<=s;v++){for(let g=0;g<=n;g++){let x=r+g/n*o;m.x=u*Math.cos(x),m.y=u*Math.sin(x),c.push(m.x,m.y,m.z),l.push(0,0,1),f.x=(m.x/t+1)/2,f.y=(m.y/t+1)/2,h.push(f.x,f.y)}u+=p}for(let v=0;v<s;v++){let g=v*(n+1);for(let x=0;x<n;x++){let _=x+g,w=_,y=_+n+1,D=_+n+2,A=_+1;a.push(w,y,A),a.push(y,D,A)}}this.setIndex(a),this.setAttribute("position",new et(c,3)),this.setAttribute("normal",new et(l,3)),this.setAttribute("uv",new et(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var bs=class i extends Yt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new L,p=new L,m=[],f=[],v=[],g=[];for(let x=0;x<=n;x++){let _=[],w=x/n,y=0;x===0&&o===0?y=.5/t:x===n&&c===Math.PI&&(y=-.5/t);for(let D=0;D<=t;D++){let A=D/t;u.x=-e*Math.cos(s+A*r)*Math.sin(o+w*a),u.y=e*Math.cos(o+w*a),u.z=e*Math.sin(s+A*r)*Math.sin(o+w*a),f.push(u.x,u.y,u.z),p.copy(u).normalize(),v.push(p.x,p.y,p.z),g.push(A+y,1-w),_.push(l++)}h.push(_)}for(let x=0;x<n;x++)for(let _=0;_<t;_++){let w=h[x][_+1],y=h[x][_],D=h[x+1][_],A=h[x+1][_+1];(x!==0||o>0)&&m.push(w,y,A),(x!==n-1||c<Math.PI)&&m.push(y,D,A)}this.setIndex(m),this.setAttribute("position",new et(f,3)),this.setAttribute("normal",new et(v,3)),this.setAttribute("uv",new et(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var dn=class i extends Yt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new L,u=new L,p=new L;for(let m=0;m<=n;m++)for(let f=0;f<=s;f++){let v=f/s*r,g=m/n*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(v),u.y=(e+t*Math.cos(g))*Math.sin(v),u.z=t*Math.sin(g),a.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),p.subVectors(u,h).normalize(),c.push(p.x,p.y,p.z),l.push(f/s),l.push(m/n)}for(let m=1;m<=n;m++)for(let f=1;f<=s;f++){let v=(s+1)*m+f-1,g=(s+1)*(m-1)+f-1,x=(s+1)*(m-1)+f,_=(s+1)*m+f;o.push(v,g,_),o.push(g,x,_)}this.setIndex(o),this.setAttribute("position",new et(a,3)),this.setAttribute("normal",new et(c,3)),this.setAttribute("uv",new et(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Yl=class extends Ct{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}},Rt=class extends Ur{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yg,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function _l(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function U2(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ga=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Mf=class extends Ga{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:im,endingEnd:im}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case sm:r=e,a=2*t-n;break;case rm:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case sm:o=e,c=2*n-t;break;case rm:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,m=this._weightNext,f=(n-t)/(s-t),v=f*f,g=v*f,x=-p*g+2*p*v-p*f,_=(1+p)*g+(-1.5-2*p)*v+(-.5+p)*f+1,w=(-1-m)*g+(1.5+m)*v+.5*f,y=m*g-m*v;for(let D=0;D!==a;++D)r[D]=x*o[h+D]+_*o[l+D]+w*o[c+D]+y*o[u+D];return r}},bf=class extends Ga{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),u=1-h;for(let p=0;p!==a;++p)r[p]=o[l+p]*u+o[c+p]*h;return r}},Sf=class extends Ga{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ri=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=_l(t,this.TimeBufferType),this.values=_l(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:_l(e.times,Array),values:_l(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Sf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new bf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Mf(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case El:t=this.InterpolantFactoryMethodDiscrete;break;case Zu:t=this.InterpolantFactoryMethodLinear;break;case kd:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return El;case this.InterpolantFactoryMethodLinear:return Zu;case this.InterpolantFactoryMethodSmooth:return kd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&U2(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===kd,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*n,p=u-n,m=u+n;for(let f=0;f!==n;++f){let v=t[u+f];if(v!==t[p+f]||v!==t[m+f]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,p=o*n;for(let m=0;m!==n;++m)t[p+m]=t[u+m]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Ri.prototype.TimeBufferType=Float32Array;Ri.prototype.ValueBufferType=Float32Array;Ri.prototype.DefaultInterpolation=Zu;var Nr=class extends Ri{constructor(e,t,n){super(e,t,n)}};Nr.prototype.ValueTypeName="bool";Nr.prototype.ValueBufferType=Array;Nr.prototype.DefaultInterpolation=El;Nr.prototype.InterpolantFactoryMethodLinear=void 0;Nr.prototype.InterpolantFactoryMethodSmooth=void 0;var wf=class extends Ri{};wf.prototype.ValueTypeName="color";var Tf=class extends Ri{};Tf.prototype.ValueTypeName="number";var Ef=class extends Ga{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)Sn.slerpFlat(r,0,o,l-a,o,l,c);return r}},$l=class extends Ri{InterpolantFactoryMethodLinear(e){return new Ef(this.times,this.values,this.getValueSize(),e)}};$l.prototype.ValueTypeName="quaternion";$l.prototype.InterpolantFactoryMethodSmooth=void 0;var Fr=class extends Ri{constructor(e,t,n){super(e,t,n)}};Fr.prototype.ValueTypeName="string";Fr.prototype.ValueBufferType=Array;Fr.prototype.DefaultInterpolation=El;Fr.prototype.InterpolantFactoryMethodLinear=void 0;Fr.prototype.InterpolantFactoryMethodSmooth=void 0;var Af=class extends Ri{};Af.prototype.ValueTypeName="vector";var Cf=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=l.length;u<p;u+=2){let m=l[u],f=l[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return f}return null}}},N2=new Cf,Rf=class{constructor(e){this.manager=e!==void 0?e:N2,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Rf.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zl=class extends Pn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ye(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Kl=class extends Zl{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},hu=new ct,sg=new L,rg=new L,Pf=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.map=null,this.mapPass=null,this.matrix=new ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ko,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new Bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;sg.setFromMatrixPosition(e.matrixWorld),t.position.copy(sg),rg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(rg),t.updateMatrixWorld(),hu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hu),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(hu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var If=class extends Pf{constructor(){super(new Oa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Va=class extends Zl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pn.DEFAULT_UP),this.updateMatrix(),this.target=new Pn,this.shadow=new If}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Jl=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=ag(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=ag();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function ag(){return performance.now()}var Zf="\\[\\]\\.:\\/",F2=new RegExp("["+Zf+"]","g"),Kf="[^"+Zf+"]",B2="[^"+Zf.replace("\\.","")+"]",O2=/((?:WC+[\/:])*)/.source.replace("WC",Kf),H2=/(WCOD+)?/.source.replace("WCOD",B2),G2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kf),V2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kf),W2=new RegExp("^"+O2+H2+G2+V2+"$"),X2=["material","materials","bones","map"],Df=class{constructor(e,t,n){let s=n||Dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Dt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(F2,"")}static parseTrackName(e){let t=W2.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);X2.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Dt.Composite=Df;Dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Dt.prototype.GetterByBindingType=[Dt.prototype._getValue_direct,Dt.prototype._getValue_array,Dt.prototype._getValue_arrayElement,Dt.prototype._getValue_toArray];Dt.prototype.SetterByBindingTypeAndVersioning=[[Dt.prototype._setValue_direct,Dt.prototype._setValue_direct_setNeedsUpdate,Dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_array,Dt.prototype._setValue_array_setNeedsUpdate,Dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_arrayElement,Dt.prototype._setValue_arrayElement_setNeedsUpdate,Dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_fromArray,Dt.prototype._setValue_fromArray_setNeedsUpdate,Dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ww=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Lf}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Lf);function Jf(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Yt,l=0;for(let h=0;h<i.length;++h){let u=i[h],p=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in u.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in u.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[m]===void 0&&(o[m]=[]),o[m].push(u.morphAttributes[m])}if(e){let m;if(t)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,m,h),l+=m}}if(t){let h=0,u=[];for(let p=0;p<i.length;++p){let m=i[p].index;for(let f=0;f<m.count;++f)u.push(m.getX(f)+h);h+=i[p].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Ig(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let p=0;p<u;++p){let m=[];for(let v=0;v<o[h].length;++v)m.push(o[h][v][p]);let f=Ig(m);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(f)}}return c}function Ig(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new hn(o,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let p=0,m=h.count;p<m;p++)for(let f=0;f<t;f++){let v=h.getComponent(p,f);a.setComponent(p+u,f,v)}}else o.set(h.array,c);c+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var Dg,Br=[];function q2(i){let e=i%2147483647;return e<=0&&(e+=2147483646),()=>(e=e*16807%2147483647,(e-1)/2147483646)}function Y2(i){let{MkM:e,box:t,cyl:n,cone:s,sph:r,emiMat:o,house:a}=Dg,c=new e,l=q2(i.seed+7),h=[],u=(f,v,g,x,_=1)=>{let w=new Ms(f,v),y=w.attributes.position;for(let D=0;D<y.count;D++){let A=y.getX(D),R=y.getY(D),P=y.getZ(D),M=1+Math.sin(A*2.1/f+x)*Math.sin(R*2.7/f+x*1.3)*Math.sin(P*2.3/f+x*.7)*g;y.setXYZ(D,A*M,R*M*_,P*M)}return w.computeVertexNormals(),w},p=(f,v,g)=>{let x=(l()-.5)*.3;c.add("bark",n(.25,.4,g,7),9071170,f,g/2,v,x,0,x);for(let _=0;_<7;_++){let w=_/7*6.28;c.add("leaf",t(3.2,.08,.8),3840570,f+Math.cos(w)*1.5,g+.2-.25,v+Math.sin(w)*1.5,0,-w,-.35)}c.add("smooth",r(.3,0),6965794,f,g-.1,v)};switch(i.kind){case"windmill":{c.add("stone",n(2.3,3.2,8,12),14209216,0,4).add("roof",s(3.1,3.2,12),9058858,0,9.6).add("wood",t(1.3,2.2,.3),5913122,0,1.1,3.1);for(let g of[3.5,6])c.add("plain",t(.9,.9,.2),2763322,0,g,2.85-(g-3.5)*.25);let f=new e;f.add("wood",n(.25,.25,.8,8),5913122,0,0,0,Math.PI/2);for(let g=0;g<4;g++){let x=g*Math.PI/2;f.add("wood",t(.25,6,.12),8018490,Math.cos(x)*3,Math.sin(x)*3,0,0,0,x-Math.PI/2).add("plain",t(1.4,5,.06),15919832,Math.cos(x)*3+Math.cos(x+1.57)*.75,Math.sin(x)*3+Math.sin(x+1.57)*.75,0,0,0,x-Math.PI/2)}let v=f.group();v.position.set(0,8.2,3.4),h.push(v),Br.push({o:v,k:"spin",s:.6+l()*.4});for(let g=0;g<6;g++)c.add("wood",t(.2,1.1,.2),9071162,-6+g*1.6,.55,5).add("wood",t(1.7,.15,.15),9071162,-5.2+g*1.6,.9,5);break}case"farm":{a(c,6,5,3.6,15391936,10107434),c.add("stone",n(.45,.5,2.2,6),9078140,2,5.6,-1.2);for(let f=0;f<10;f++){let v=f/10*6.28;c.add("wood",t(.22,1.2,.22),8018490,9+Math.cos(v)*5,.6,Math.sin(v)*5).add("wood",t(3.2,.14,.14),9071162,9+Math.cos(v+.31)*4.85,.9,Math.sin(v+.31)*4.85,0,-v-.31-Math.PI/2)}for(let f=0;f<3;f++)c.add("wood",n(.9,.9,1.3,12),15255658,-5+f*1.9,.9,4.5,Math.PI/2,.3*f);c.add("wood",t(2.8,.9,1.6),9067050,4,1.1,4.5).add("wood",n(.6,.6,.2,10),4862496,3,.6,5.4,Math.PI/2).add("wood",n(.6,.6,.2,10),4862496,5,.6,5.4,Math.PI/2);break}case"well":c.add("stone",n(1.6,1.7,1.2,14),11051414,0,.6).add("plain",n(1.25,1.25,.1,14),1718874,0,1);for(let f of[-1,1])c.add("wood",t(.22,2.8,.22),6965802,f*1.4,2.1,0);c.add("roof",s(2.2,1.4,4),10107434,0,4.1,0,0,Math.PI/4).add("wood",n(.08,.08,2.9,5),5913122,0,3.2,0,0,0,Math.PI/2).add("wood",n(.3,.25,.4,8),8018490,0,2.5,0);break;case"bigtree":{c.add("bark",n(1.6,2.6,11,10),6965806,0,5.5);for(let f=0;f<6;f++){let v=f/6*6.28;c.add("bark",n(.4,.9,4,6),6965806,Math.cos(v)*2.2,.6,Math.sin(v)*2.2,Math.sin(v)*1.1,0,-Math.cos(v)*1.1)}for(let f=0;f<4;f++){let v=f*1.57+.5;c.add("bark",n(.35,.7,6,6),6965806,Math.cos(v)*2.6,10.5,Math.sin(v)*2.6,Math.sin(v)*.8,0,-Math.cos(v)*.8)}for(let f=0;f<9;f++){let v=f/9*6.28+l(),g=f?4+l()*2:0;c.add("leaf",u(3.8+l()*1.6,1,.22,f+i.seed%9,.8),[3111474,3836474,2779692][f%3],Math.cos(v)*g,13.5+l()*3+(f?0:2),Math.sin(v)*g)}break}case"ruin":{let f=[[-5,0,0,7,5.5],[0,-4.5,Math.PI/2,6,3.5],[5.5,1,.2,5,4.5]];for(let[v,g,x,_,w]of f){c.add("stone",t(_,w,1.2),11051670,v,w/2,g,0,x);for(let y=0;y<4;y++)c.add("stone",t(1,.8+l()*1.4,1.25),11051670,v+Math.cos(x)*(y-1.5)*_/4.2,w+.3,g-Math.sin(x)*(y-1.5)*_/4.2,0,x)}c.add("stone",n(.7,.8,6,10),13156528,-2,.7,4,0,.4,Math.PI/2).add("stone",n(.7,.8,4.5,10),13156528,2.5,2.25,4.5).add("stone",t(1.8,.5,1.8),12103840,2.5,4.75,4.5);for(let v=0;v<8;v++)c.add("rock",u(.6+l()*.6,0,.3,v),10130827,(l()-.5)*12,.3,(l()-.5)*10);c.add("leaf",u(1.2,1,.3,3,.6),3832362,-5,5.8,.4);break}case"mushring":for(let f=0;f<9;f++){let v=f/9*6.28,g=4.5,x=1.5+l()*2.5,_=.9+l()*1.1;c.add("smooth",n(.28,.38,x,8),16050898,Math.cos(v)*g,x/2,Math.sin(v)*g).add("smooth",r(_,1),[14168106,9059032,14719530][f%3],Math.cos(v)*g,x+.1,Math.sin(v)*g,0,0,0,1,.5,1);for(let w=0;w<4;w++){let y=w*1.6;c.add("smooth",r(.13,0),16777215,Math.cos(v)*g+Math.cos(y)*_*.6,x+_*.35,Math.sin(v)*g+Math.sin(y)*_*.6)}}{let f=new _e(new Ci(3.4,3.4,.05,32),new at({color:10124031,transparent:!0,opacity:.25,blending:bn,depthWrite:!1}));f.position.y=.1,h.push(f),Br.push({o:f,k:"pulse"})}break;case"barn":{c.add("wood",t(8,5,6),11022890,0,2.5).add("roof",t(8.6,.3,4),5913130,0,6.2,1.6,.75).add("roof",t(8.6,.3,4),5913130,0,6.2,-1.6,-.75),c.add("wood",t(7.6,2.6,.1),9054754,0,6,3).add("wood",t(7.6,2.6,.1),9054754,0,6,-3),c.add("plain",t(3,3.6,.15),15921128,0,1.8,3.02).add("plain",t(3,.2,.2),11022890,0,1.8,3.08,0,0,.85).add("plain",t(3,.2,.2),11022890,0,1.8,3.08,0,0,-.85),c.add("metal",n(1.8,1.8,9,14),13159636,6.5,4.5,-1).add("metal",r(1.85,1),12106948,6.5,9,-1,0,0,0,1,.6,1);break}case"scarecrow":c.add("wood",t(.2,3.6,.2),8018490,0,1.8).add("wood",t(2.6,.18,.18),8018490,0,2.7).add("plain",t(1,1.2,.5),4876968,0,2.5).add("plain",r(.45,1),14205066,0,3.45).add("plain",s(.7,.8,8),6965802,0,4.05).add("plain",n(.75,.75,.08,10),6965802,0,3.75);for(let f of[-1,1])c.add("plain",s(.18,.5,5),15255658,f*1.35,2.6,0,0,0,f*1.6);for(let f=0;f<8;f++){let v=l()*6.28,g=2+l()*3;c.add("plain",n(.5,.6,.9,7),15768106,Math.cos(v)*g,.4,Math.sin(v)*g).add("leaf",s(.12,.4,4),3836458,Math.cos(v)*g,.95,Math.sin(v)*g)}break;case"pyramid":{let f=i.rad*1.1;for(let v=0;v<6;v++){let g=f*(1-v/6.5),x=f*.13;c.add("stone",t(g,x,g),14467722,0,x/2+v*x,0)}c.add("metal",s(f*.12,f*.18,4),16765498,0,f*.13*6+f*.09,0,0,Math.PI/4),c.add("plain",t(2.4,3.2,.3),2759184,0,1.6,f/2+.05);break}case"obelisk":c.add("stone",t(3,.8,3),13152392,0,.4).add("stone",t(1.3,10,1.3),14206106,0,5.8,0,0,0,0,1,1,1).add("metal",s(.95,1.4,4),16765498,0,11.5,0,0,Math.PI/4);for(let f=0;f<5;f++)c.add("plain",t(.5,.5,.05),9071162,0,2.5+f*1.6,.67);break;case"oasis":{let f=new _e(new oi(6,32).rotateX(-Math.PI/2),new Rt({color:2788016,roughness:.1,metalness:.2}));f.position.y=.08,h.push(f);for(let v=0;v<7;v++){let g=v/7*6.28+l()*.4,x=7+l()*3;p(Math.cos(g)*x,Math.sin(g)*x,5+l()*3)}for(let v=0;v<10;v++){let g=l()*6.28;c.add("leaf",u(.6,0,.3,v,.7),4889146,Math.cos(g)*6.4,.3,Math.sin(g)*6.4)}break}case"icespire":for(let f=0;f<6;f++){let v=f*1.1+l(),g=f?2+l()*2.5:0,x=f?3+l()*5:12;c.add("crys",new cn(1,0),12577023,Math.cos(v)*g,x*.5,Math.sin(v)*g,(l()-.5)*.4,l(),(l()-.5)*.4,f?.9:1.6,x*.55,f?.9:1.6)}c.add("smooth",u(3.5,1,.2,2,.35),16054524,0,.3,0);break;case"igloo":{c.add("smooth",new bs(3.2,16,8,0,Math.PI*2,0,Math.PI/2),15922938,0,0,0).add("smooth",new Ci(1.1,1.1,2.4,12,1,!1,0,Math.PI),15922938,0,.6,3.2,Math.PI/2,0,Math.PI/2).add("plain",t(1.3,1.3,.1),2767434,0,.65,4.35);for(let f=1;f<4;f++)c.add("plain",new dn(Math.cos(f*.38)*3.22,.05,4,24),13162728,0,Math.sin(f*.38)*3.2,0,Math.PI/2);break}case"frozenstatue":c.add("stone",t(2.4,1,2.4),10132132,0,.5).add("stone",n(.6,.75,2.2,8),10133674,0,2.1).add("stone",r(.55,1),10133674,0,3.6).add("stone",t(.2,3,.2),9080986,.8,3,0).add("crys",t(2.6,4.6,2.6),13627135,0,2.9,0,0,.3);break;case"hut":{for(let[v,g]of[[-2,-2],[2,-2],[-2,2],[2,2]])c.add("wood",n(.2,.25,4,6),4864554,v,2,g,(l()-.5)*.15);c.add("wood",t(5,.3,5),5917234,0,4).add("wood",t(4.2,3,4),6969914,0,5.6,0,0,.05).add("roof",s(3.8,3.6,5),3820074,0,8.6,0,.12,.3,.1).add("plain",t(1,1.6,.1),1710610,0,5.2,2.03).add("wood",t(1,.12,4),5917234,0,2.2,4,-.6);let f=new _e(r(.3,1),o(8060746,2));f.position.set(2.2,6.6,2.2),h.push(f),Br.push({o:f,k:"flick"});break}case"totem":{let f=[9067050,6982202,11024938];for(let v=0;v<3;v++)c.add("wood",t(1.4,1.5,1.4),f[v],0,.75+v*1.5).add("plain",t(.3,.3,.1),1118481,-.3,1+v*1.5,.71).add("plain",t(.3,.3,.1),1118481,.3,1+v*1.5,.71).add("plain",t(.8,.2,.1),15921128,0,.5+v*1.5,.71);c.add("smooth",r(.6,1),15921128,0,5.1).add("plain",t(1.8,.2,.3),9067050,0,4.4);break}case"bogtree":{c.add("bark",n(.9,1.6,8,7),3814440,0,4,0,.12,0,.08);for(let f=0;f<5;f++){let v=f*1.26+l();c.add("bark",n(.25,.5,5,5),3814440,Math.cos(v)*1.6,8.5,Math.sin(v)*1.6,Math.sin(v)*.9,0,-Math.cos(v)*.9);for(let g=0;g<3;g++)c.add("leaf",t(.15,2+l()*2,.15),5929530,Math.cos(v)*(3+g*.6),8.2-g*.5,Math.sin(v)*(3+g*.6))}for(let f=0;f<6;f++){let v=f/6*6.28;c.add("bark",n(.2,.5,3,5),3814440,Math.cos(v)*1.8,.4,Math.sin(v)*1.8,Math.sin(v)*1.2,0,-Math.cos(v)*1.2)}break}case"crystalspire":for(let f=0;f<8;f++){let v=f*.9+l(),g=f?2.5+l()*3:0,x=f?3+l()*6:16;c.add("crys",new cn(1,0),[11897599,9101567,16747232][f%3],Math.cos(v)*g,x*.5,Math.sin(v)*g,(l()-.5)*.5,l(),(l()-.5)*.5,f?1:2,x*.55,f?1:2)}c.add("rock",u(3,1,.25,5,.4),5591674,0,.2,0);break;case"arch":c.add("rock",u(2.2,1,.25,1,2.6),6973064,-5,4.5,0).add("rock",u(2.2,1,.25,4,2.6),6973064,5,4.5,0).add("rock",new dn(5,1.6,8,16,Math.PI),6973064,0,7,0);for(let f=0;f<5;f++)c.add("crys",new cn(.5,0),9101567,-4+f*2,12.3,0,0,f,0,.6,1.4,.6);break;case"geode":{c.add("rock",new bs(4.2,12,8,0,Math.PI*1.4,0,Math.PI/2),5920368,0,0,0,0,.5);for(let f=0;f<12;f++){let v=l()*6.28,g=l()*2.8;c.add("crys",new cn(.45,0),[11897599,16747232,9101567][f%3],Math.cos(v)*g,.6+l(),Math.sin(v)*g,l(),l(),l(),.8,1.6+l()*1.5,.8)}break}case"volcano":{let v=i.rad;c.add("rockF",new Ci(7,v,26,18,4),4075050,0,26/2),c.add("rockF",new dn(6.6,1.4,6,18),3023392,0,26,0,Math.PI/2);for(let x=0;x<5;x++){let _=x/5*6.28+.4;c.add("lava",t(1.3,.3,v*.95),16734736,Math.cos(_)*v*.5,26*.48,Math.sin(_)*v*.5,0,-_+Math.PI/2,0)}let g=new _e(new oi(5.8,24).rotateX(-Math.PI/2),o(16730640,2.2));g.position.y=26-.6,h.push(g),Br.push({o:g,k:"lava",smoke:{x:i.x,y:26,z:i.z}});break}case"obsidianspire":for(let f=0;f<6;f++){let v=f*1.1+l(),g=f?1.5+l()*2:0,x=f?2+l()*4:9;c.add("metal",s(f?.6:1.2,x,5),1709088,Math.cos(v)*g,x/2,Math.sin(v)*g,(l()-.5)*.3,l(),(l()-.5)*.3)}c.add("lava",u(.9,0,.3,2,.3),16734736,1.8,.1,1.2);break;case"lavapool":{let f=new _e(new oi(7,28).rotateX(-Math.PI/2),o(16734736,2));f.position.y=.12,h.push(f),Br.push({o:f,k:"lava"});for(let v=0;v<12;v++){let g=v/12*6.28+l()*.3;c.add("rockF",u(1.2+l(),0,.3,v,.6),3023906,Math.cos(g)*7.6,.4,Math.sin(g)*7.6)}break}}let m=c.group(!0);for(let f of h)m.add(f);return m.position.set(i.x,0,i.z),m.rotation.y=i.rot,m}function Lg(i,e){Dg=e,Br=[];for(let t of Bs){let n=Y2(t);i.add(n),t.g=n}}function kg(i,e,t,n){for(let s of Br)s.k==="spin"?s.o.rotation.z=i*s.s:s.k==="pulse"?s.o.material.opacity=.18+Math.sin(i*2)*.08:s.k==="flick"?s.o.scale.setScalar(.85+Math.sin(i*13)*.1+Math.sin(i*7.1)*.05):s.k==="lava"&&(s.o.material.emissiveIntensity=1.8+Math.sin(i*2.3)*.5,s.smoke&&n&&Math.abs(s.smoke.x-e)<160&&Math.abs(s.smoke.z-t)<200&&Math.random()<.3&&n(s.smoke.x+(Math.random()-.5)*6,s.smoke.y,s.smoke.z+(Math.random()-.5)*6))}function ic(i,e,t){let n=i*374761393+e*668265263+t*1442695041|0;return n=(n^n>>>13)*1274126177,((n^n>>>16)>>>0)/4294967296}function $2(i,e,t,n){let s=Math.floor(i),r=Math.floor(e),o=i-s,a=e-r,c=o*o*(3-2*o),l=a*a*(3-2*a),h=v=>(v%n+n)%n,u=ic(h(s),h(r),t),p=ic(h(s+1),h(r),t),m=ic(h(s),h(r+1),t),f=ic(h(s+1),h(r+1),t);return u+(p-u)*c+(m-u)*l+(u-p-m+f)*c*l}function ci(i,e,t,n,s){let r=0,o=.5,a=t,c=0;for(let l=0;l<n;l++)r+=$2(i*a,e*a,s+l,a)*o,c+=o,o*=.5,a*=2;return r/c}function Xi(i,e,t={}){let n=document.createElement("canvas");n.width=n.height=i;let s=n.getContext("2d");e(s,i);let r=new Ha(n);return r.wrapS=r.wrapT=Yo,r.anisotropy=8,t.srgb&&(r.colorSpace=_n),r.generateMipmaps=!0,r.minFilter=gs,r}function Ss(i,e){return t=>{let n=t.createImageData(i,i),s=n.data;for(let r=0;r<i;r++)for(let o=0;o<i;o++){let a=e(o/i,r/i,o,r),c=(r*i+o)*4;if(typeof a=="number"){let l=Math.max(0,Math.min(255,a*255));s[c]=s[c+1]=s[c+2]=l}else s[c]=a[0],s[c+1]=a[1],s[c+2]=a[2];s[c+3]=255}t.putImageData(n,0,0)}}var _t={};function zg(i){let e=i==="low"?256:512;return _t.grass=Xi(e,(t,n)=>{Ss(n,(s,r)=>.62+ci(s,r,4,5,1)*.3)(t);for(let s=0;s<n*9;s++){let r=Math.random()*n,o=Math.random()*n,a=3+Math.random()*7,c=-Math.PI/2+(Math.random()-.5)*.9,l=120+Math.random()*120;t.strokeStyle=`rgba(${l},${l},${l},${.25+Math.random()*.35})`,t.lineWidth=.8+Math.random(),t.beginPath(),t.moveTo(r,o),t.lineTo(r+Math.cos(c)*a,o+Math.sin(c)*a),t.stroke()}for(let s=0;s<n*1.2;s++)t.fillStyle=`rgba(40,40,40,${Math.random()*.25})`,t.fillRect(Math.random()*n,Math.random()*n,2,2)}),_t.ground=Xi(e,(t,n)=>{Ss(n,(s,r)=>.66+ci(s,r,6,6,7)*.26+(ic(s*n|0,r*n|0,3)>.985?-.25:0))(t)}),_t.dirt=Xi(e,(t,n)=>{Ss(n,(s,r)=>.6+ci(s,r,5,6,11)*.3)(t);for(let s=0;s<n*.9;s++){let r=Math.random()*n,o=Math.random()*n,a=1+Math.random()*3.5,c=150+Math.random()*100;t.fillStyle=`rgb(${c},${c},${c})`,t.beginPath(),t.ellipse(r,o,a,a*.75,Math.random()*3,0,7),t.fill(),t.fillStyle="rgba(0,0,0,.25)",t.beginPath(),t.ellipse(r+.8,o+.9,a,a*.6,0,0,7),t.fill()}}),_t.stone=Xi(e,(t,n)=>{Ss(n,(o,a)=>.7+ci(o,a,8,5,21)*.22)(t);let s=8,r=n/s;for(let o=0;o<s;o++){let a=o%2*.5,c=4;for(let l=-1;l<=c;l++){let h=n/c,u=(l+a)*h,p=o*r,m=.82+Math.random()*.25;t.fillStyle=`rgba(${m>1?255:0},${m>1?255:0},${m>1?255:0},${Math.abs(m-1)*.6})`,t.fillRect(u+2,p+2,h-4,r-4),t.strokeStyle="rgba(40,36,30,.75)",t.lineWidth=3,t.strokeRect(u+1.5,p+1.5,h-3,r-3),t.strokeStyle="rgba(255,255,255,.18)",t.lineWidth=1.5,t.beginPath(),t.moveTo(u+4,p+r-4),t.lineTo(u+4,p+4),t.lineTo(u+h-4,p+4),t.stroke()}}}),_t.wood=Xi(e,(t,n)=>{Ss(n,(r,o)=>.62+ci(r*.15,o*3,8,5,31)*.3+Math.sin(o*160+ci(r,o,4,3,2)*12)*.04)(t);let s=6;for(let r=0;r<=s;r++)t.fillStyle="rgba(30,20,10,.6)",t.fillRect(r*n/s-1.5,0,3,n);for(let r=0;r<14;r++)t.fillStyle="rgba(30,20,10,.55)",t.beginPath(),t.arc(Math.random()*n,Math.random()*n,1.8,0,7),t.fill()}),_t.roof=Xi(e,(t,n)=>{Ss(n,(o,a)=>.68+ci(o,a,8,4,41)*.22)(t);let s=10,r=n/s;for(let o=0;o<s;o++){let c=n/8,l=o%2*c/2;for(let h=-1;h<=8;h++){let u=h*c+l,p=o*r,m=t.createLinearGradient(0,p,0,p+r);m.addColorStop(0,"rgba(255,255,255,.12)"),m.addColorStop(1,"rgba(0,0,0,.35)"),t.fillStyle=m,t.beginPath(),t.roundRect(u+1,p,c-2,r,[0,0,c/2,c/2]),t.fill()}}}),_t.bark=Xi(e,(t,n)=>{Ss(n,(s,r)=>.55+ci(s*6,r*.6,4,5,51)*.45-(ci(s*10,r*.5,4,2,57)>.62?.25:0))(t)}),_t.leaf=Xi(e,(t,n)=>{Ss(n,(s,r)=>.55+ci(s,r,6,4,61)*.3)(t);for(let s=0;s<n*3;s++){let r=Math.random()*n,o=Math.random()*n,a=2+Math.random()*4.5,c=110+Math.random()*145;t.fillStyle=`rgba(${c},${c},${c},.85)`,t.beginPath(),t.ellipse(r,o,a,a*.55,Math.random()*3.14,0,7),t.fill()}}),_t.rock=Xi(e,(t,n)=>{Ss(n,(s,r)=>{let o=ci(s,r,5,6,71),a=ci(s,r,12,3,77);return .5+o*.45-(Math.abs(a-.5)<.02?.3:0)})(t)}),_t.blade=Xi(256,(t,n)=>{t.clearRect(0,0,n,n);for(let s=0;s<26;s++){let r=14+Math.random()*(n-28),o=3+Math.random()*5,a=n*(.45+Math.random()*.55),c=(Math.random()-.5)*40,l=t.createLinearGradient(0,n,0,n-a);l.addColorStop(0,"#5a5a5a"),l.addColorStop(1,"#ffffff"),t.fillStyle=l,t.beginPath(),t.moveTo(r-o,n),t.quadraticCurveTo(r+c*.3,n-a*.6,r+c,n-a),t.quadraticCurveTo(r+c*.3+o*.3,n-a*.6,r+o,n),t.fill()}}),_t.blade.wrapS=_t.blade.wrapT=wi,_t}function nr(i,{scale:e=.3,rough:t=.85,metal:n=0,strength:s=1.35,flat:r=!0,wind:o=0,emissive:a}={}){let c=new Rt({vertexColors:!0,roughness:t,metalness:n,flatShading:r});a&&(c.emissive=new ye(a));let l={tTex:{value:i},tScale:{value:e},tStr:{value:s},uTime:{value:0},uWind:{value:o}};return c.userData.uni=l,c.onBeforeCompile=h=>{Object.assign(h.uniforms,l),h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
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
        diffuseColor.rgb *= tc * tStr;`)},c.customProgramCacheKey=()=>"tri"+(o>0?"w":""),c}function Ug(i,e){for(let t of i)t.userData.uni&&(t.userData.uni.uTime.value=e)}var th={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Kn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Z2=new Oa(-1,1,1,-1,0,1),jf=class extends Yt{constructor(){super(),this.setAttribute("position",new et([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new et([0,2,0,0,2,0],2))}},K2=new jf,ir=class{constructor(e){this._mesh=new _e(K2,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Z2)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var nh=class extends Kn{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Ct?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=tr.clone(e.uniforms),this.material=new Ct({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new ir(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var sc=class extends Kn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},ih=class extends Kn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var sh=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new le);this._width=n.width,this._height=n.height,t=new Cn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Pi}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new nh(th),this.copyPass.material.blending=Vi,this.clock=new Jl}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}sc!==void 0&&(o instanceof sc?n=!0:o instanceof ih&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new le);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var rh=class extends Kn{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ye}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var Ng={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ye(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Ya=class i extends Kn{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new le(e.x,e.y):new le(256,256),this.clearColor=new ye(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Cn(r,o,{type:Pi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let p=new Cn(r,o,{type:Pi});p.texture.name="UnrealBloomPass.h"+u,p.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(p);let m=new Cn(r,o,{type:Pi});m.texture.name="UnrealBloomPass.v"+u,m.texture.generateMipmaps=!1,this.renderTargetsVertical.push(m),r=Math.round(r/2),o=Math.round(o/2)}let a=Ng;this.highPassUniforms=tr.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ct({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new le(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=th;this.copyUniforms=tr.clone(h.uniforms),this.blendMaterial=new Ct({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:bn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ye,this.oldClearAlpha=1,this.basic=new at,this.fsQuad=new ir(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new le(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new Ct({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new le(.5,.5)},direction:{value:new le(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new Ct({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Ya.BlurDirectionX=new le(1,0);Ya.BlurDirectionY=new le(0,1);var Fg={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var ah=class extends Kn{constructor(){super();let e=Fg;this.uniforms=tr.clone(e.uniforms),this.material=new Yl({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new ir(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},it.getTransfer(this._outputColorSpace)===ft&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===zf?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Uf?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Nf?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ec?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ff?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Bf&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Bg={low:{pr:1,shadow:0,grass:0,bloom:!1,rain:350,tex:"low"},medium:{pr:1.5,shadow:1024,grass:2600,bloom:!1,rain:800,tex:"medium"},high:{pr:2,shadow:2048,grass:6500,bloom:!0,rain:1400,tex:"high"}},Vg=[0,1,1,.75,0,0,.85,0,0],Jn,Gt,oc,Qf,rr,ep,$a,Yi,ws,Qa,cc,Or,Wg=[],Hr,Xg=[],Za,ja,tp,Ka,sr,pt={tod:.3,weather:"clear",wT:60,flash:0,onThunder:null,night:0};function qg(i,e,t,n,s){if(Gt=i,oc=e,Qf=t,Jn=Bg[n]||Bg.medium,Za=s.sun,tp=s.hemi,oc.setPixelRatio(Math.min(window.devicePixelRatio||1,Jn.pr)),oc.shadowMap.enabled=Jn.shadow>0,Jn.shadow&&Za.shadow.mapSize.set(Jn.shadow,Jn.shadow),ja=new Va(9416959,0),Gt.add(ja),Gt.add(ja.target),J2(),Q2(),eS(),Jn.grass&&tS(),nS(),Jn.bloom){rr=new sh(oc),rr.addPass(new rh(Gt,Qf));let r=new Ya(new le(innerWidth,innerHeight),.42,.55,.82);rr.addPass(r),rr.addPass(new ah)}return Jn}function Yg(i,e){rr&&rr.setSize(i,e)}function $g(){rr?rr.render():oc.render(Gt,Qf)}function J2(){$a=new Ct({side:Mn,depthWrite:!1,fog:!1,uniforms:{top:{value:new ye},hor:{value:new ye},sunDir:{value:new L},night:{value:0},sunCol:{value:new ye(16773312)}},vertexShader:"varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`uniform vec3 top; uniform vec3 hor; uniform vec3 sunDir; uniform float night; uniform vec3 sunCol; varying vec3 vD;
      float h(vec3 p){return fract(sin(dot(p,vec3(12.9898,78.233,45.164)))*43758.5453);}
      void main(){ float y=max(vD.y,0.0); vec3 c=mix(hor,top,pow(y,0.55)); float s=max(dot(vD,normalize(sunDir)),0.0);
        c+=sunCol*pow(s,600.0)*3.0 + sunCol*pow(s,12.0)*0.25*(1.0-night);
        vec3 q=floor(vD*220.0); float st=step(0.9975,h(q))*night*smoothstep(0.05,0.3,vD.y); c+=vec3(st);
        float m=max(dot(vD,normalize(-sunDir)),0.0); c+=vec3(0.85,0.9,1.0)*smoothstep(0.9985,0.999,m)*night*1.4;
        gl_FragColor=vec4(c,1.0); }`}),ep=new _e(new bs(520,32,16),$a),Gt.add(ep)}var Ja,lc=560,np=280,oh=lc/np,Og=`float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
  float vn(vec2 p){ vec2 i=floor(p), f=fract(p); vec2 u=f*f*(3.-2.*f); return mix(mix(h21(i),h21(i+vec2(1,0)),u.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),u.x),u.y); }`;function j2(){let i=[],e=[],t=[];for(let n=0;n<=nn;n++)i.push(new ye(n?Dn[n].c1:8175694)),e.push(new ye(n?Dn[n].c2:6268988)),t.push(Vg[n]);return{c1:i,c2:e,gr:t}}function Q2(){let i=i0();sr=new Jo(i.data,i.size,i.size,tc,Ei),sr.minFilter=sr.magFilter=si,sr.wrapS=sr.wrapT=wi,sr.needsUpdate=!0;let e=new Fn(lc,lc,np,np);e.rotateX(-Math.PI/2);let t=j2();Ka=new Rt({color:16777215,roughness:.95,metalness:0});let n={uCenter:{value:new le},tWater:{value:sr},uSpan:{value:i.span},uRings:{value:We.slice()},uC1:{value:t.c1},uC2:{value:t.c2},uGr:{value:t.gr},uT:{value:0},uNight:{value:0},tG:{value:_t.grass},tN:{value:_t.ground},tD:{value:_t.dirt},tS:{value:_t.stone}};Ka.userData.U=n,Ka.onBeforeCompile=s=>{Object.assign(s.uniforms,n),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
      uniform vec2 uCenter; uniform sampler2D tWater; uniform float uSpan; uniform float uRings[9]; uniform vec3 uC1[9]; uniform vec3 uC2[9]; uniform float uGr[9];
      varying vec2 vXZ; varying vec3 vCol; varying vec4 vMa; varying vec4 vMb; varying float vWet;
      ${Og}
      float wAt(vec2 w){ return texture2D(tWater, w / uSpan + 0.5).r; }
      float gH(vec2 w){ float r = length(w); float y = -wAt(w) * 1.7; if (r > ${Zt.toFixed(1)}) y += (r - ${Zt.toFixed(1)}) * 0.55 * (0.7 + 0.3 * sin(w.x * 0.031) * cos(w.y * 0.027)) + 2.5 * sin(w.x * 0.11) * sin(w.y * 0.13) * smoothstep(${Zt.toFixed(1)}, ${(Zt+30).toFixed(1)}, r); return y; }
      int ringK(float r){ int k = 8; for (int i = 8; i >= 1; i--) { if (r < uRings[i]) k = i; } return k; }`).replace("#include <beginnormal_vertex>",`vec2 wq = position.xz + uCenter; float e = 1.0; vec3 objectNormal = normalize(vec3(gH(wq - vec2(e, 0.)) - gH(wq + vec2(e, 0.)), 2.0 * e, gH(wq - vec2(0., e)) - gH(wq + vec2(0., e))));
        #ifdef USE_TANGENT
        vec3 objectTangent = vec3( tangent.xyz );
        #endif`).replace("#include <begin_vertex>",`vec3 transformed = vec3(position); transformed.xz += uCenter; vec2 w = transformed.xz; float r = length(w);
        int k = ringK(r); float n = vn(w * 0.07) * 0.6 + vn(w * 0.3) * 0.4;
        vec3 col = mix(uC1[k], uC2[k], n); float g = uGr[k];
        vec4 ma = vec4(g, k == 3 ? 1. : 0., k == 4 ? 1. : 0., k == 5 ? 1. : 0.), mb = vec4(k == 6 ? 1. : 0., k == 7 ? 1. : 0., k == 8 ? 1. : 0., 0.);
        if (k < 8) { float ed = uRings[k] - r; if (ed < 7.0) { float f = (1.0 - ed / 7.0) * 0.5; col = mix(col, uC1[k + 1], f); ma.x = mix(ma.x, uGr[k + 1], f); } }
        if (k > 1) { float ed = r - uRings[k - 1]; if (ed < 7.0) { float f = (1.0 - ed / 7.0) * 0.5; col = mix(col, uC1[k - 1], f); ma.x = mix(ma.x, uGr[k - 1], f); } }
        if (r < ${(Ot+2).toFixed(1)}) { col = mix(col, vec3(0.30, 0.52, 0.22), 0.55); ma.x = 0.9; }
        if (r < ${(Zp+.6).toFixed(1)}) { mb.w = 1.0; ma.x = 0.0; }
        float wt = wAt(w); vWet = wt;
        if (r > ${Zt.toFixed(1)}) { float f = smoothstep(${Zt.toFixed(1)}, ${(Zt+40).toFixed(1)}, r); col = mix(col, vec3(0.36, 0.33, 0.31), f); ma.x *= 1.0 - f; }
        transformed.y = gH(w); vXZ = w; vCol = col; vMa = ma; vMb = mb;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
      uniform sampler2D tG; uniform sampler2D tN; uniform sampler2D tD; uniform sampler2D tS; uniform float uT; uniform float uNight;
      varying vec2 vXZ; varying vec3 vCol; varying vec4 vMa; varying vec4 vMb; varying float vWet;
      ${Og}
      float roadM(vec2 w){ float r = length(w); if (r < 16.0) return 0.0; float m = 0.0; vec2 D[4]; D[0]=vec2(0.,1.); D[1]=vec2(0.,-1.); D[2]=vec2(1.,0.); D[3]=vec2(-1.,0.);
        for (int i = 0; i < 4; i++) { float al = dot(w, D[i]); if (al <= 0.0) continue; vec2 pp = vec2(-D[i].y, D[i].x); float ac = dot(w, pp) - sin(al * 0.06 + float(i) * 2.0) * 5.0; m = max(m, 1.0 - smoothstep(2.5, 3.5, abs(ac))); } return m; }`).replace("#include <map_fragment>",`#include <map_fragment>
        vec2 w = vXZ; vec3 base = vCol;
        vec3 gG = texture2D(tG, w * 0.22).rgb * (0.85 + 0.3 * texture2D(tN, w * 0.013).r);
        vec3 gN = texture2D(tN, w * 0.16).rgb; vec3 gD = texture2D(tD, w * 0.2).rgb;
        float rd = roadM(w) * (1.0 - smoothstep(0.05, 0.35, vWet)) * (1.0 - vMb.w);
        // land patterns
        float rows = sin(dot(w, vec2(0.83, 0.55)) * 1.7); base *= mix(1.0, 0.86 + 0.18 * smoothstep(-0.2, 0.7, rows), vMa.y);
        float rip = sin(w.x * 0.42 + sin(w.y * 0.07) * 5.0 + vn(w * 0.05) * 3.0); base *= mix(1.0, 0.9 + 0.12 * rip, vMa.z);
        float mud = smoothstep(0.55, 0.72, vn(w * 0.09)); base = mix(base, base * vec3(0.55, 0.6, 0.5), mud * vMb.x * 0.8);
        vec3 det = mix(gN, gG, vMa.x);
        det = mix(det, gD, rd);
        vec3 roadC = vec3(0.69, 0.54, 0.35);
        base = mix(base, roadC, rd * 0.9);
        if (vMb.w > 0.5) { base = vec3(0.71, 0.67, 0.61); det = texture2D(tS, w * 0.16).rgb; }
        float wetd = smoothstep(0.0, 0.6, vWet); base = mix(base, mix(vec3(0.85, 0.77, 0.56), vec3(0.42, 0.35, 0.23), smoothstep(0.4, 0.9, vWet)), wetd);
        float spk = step(0.996, h21(floor(w * 5.0))) * vMa.w; base += spk * 0.5;
        diffuseColor.rgb *= base * det * 1.38;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        { float v1 = abs(vn(vXZ * 0.11) * 2.0 - 1.0), v2 = abs(vn(vXZ * 0.23 + 7.0) * 2.0 - 1.0);
          float cry = (1.0 - smoothstep(0.015, 0.06, v1)) * vMb.y; float lav = (1.0 - smoothstep(0.02, 0.07, v2)) * vMb.z;
          totalEmissiveRadiance += vec3(0.55, 0.25, 1.0) * cry * (0.5 + uNight * 1.4) + vec3(1.0, 0.35, 0.05) * lav * (0.9 + 0.5 * sin(uT * 2.0 + vXZ.x * 0.1)) * (0.8 + uNight); }`)},Ja=new _e(e,Ka),Ja.receiveShadow=!0,Ja.frustumCulled=!1,Gt.add(Ja)}function Zg(i){Ja&&(Ja.visible=i),ws&&(ws.visible=i),cc&&(cc.visible=i)}function eS(){Yi=new Ct({transparent:!0,depthWrite:!1,fog:!1,uniforms:{T:{value:0},sunDir:{value:new L(0,1,0)},skyC:{value:new ye(10407920)},deep:{value:new ye(2054778)},fogC:{value:new ye},fogN:{value:150},fogF:{value:330},night:{value:0},iceR:{value:new le(We[4],We[5])}},vertexShader:"varying vec3 vW; void main(){ vec4 w = modelMatrix*vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }",fragmentShader:`uniform float T; uniform vec3 sunDir; uniform vec3 skyC; uniform vec3 deep; uniform vec3 fogC; uniform float fogN; uniform float fogF; uniform float night; uniform vec2 iceR; varying vec3 vW;
      vec2 wv(vec2 p, float t){ return vec2(sin(p.x*0.9+t*1.3)+sin(p.y*0.7-t*1.1)*0.6+sin((p.x+p.y)*1.7+t*2.1)*0.3, cos(p.y*0.8+t*1.2)+cos(p.x*0.6+t*0.9)*0.6+cos((p.x-p.y)*1.9-t*1.8)*0.3); }
      void main(){ float r = length(vW.xz); float ice = step(iceR.x, r) * step(r, iceR.y);
        vec2 g = wv(vW.xz, T)*0.09*(1.0-ice); vec3 n = normalize(vec3(-g.x, 1.0, -g.y)); vec3 v = normalize(cameraPosition - vW);
        float fr = pow(1.0 - max(dot(n, v), 0.0), 3.0); vec3 c = mix(deep, skyC, 0.25 + fr*0.7);
        vec3 hv = normalize(normalize(sunDir) + v); c += vec3(1.0,0.95,0.85)*pow(max(dot(n,hv),0.0), 160.0)*(1.6 - night*1.2);
        float sp = smoothstep(0.75, 1.0, sin(vW.x*2.3+T*2.0)*sin(vW.z*2.1-T*1.7)); c += sp*0.05*(1.0-ice);
        vec3 icec = mix(vec3(0.78,0.88,0.96), vec3(0.95,0.98,1.0), smoothstep(0.3,0.9, sin(vW.x*0.7)*sin(vW.z*0.6)*0.5+0.5)) * (0.45 + 0.55*(1.0-night*0.7));
        c = mix(c, icec, ice);
        float d = length(cameraPosition - vW); float f = smoothstep(fogN, fogF, d); c = mix(c, fogC, f);
        gl_FragColor = vec4(c, mix(0.86, 0.97, ice)); }`}),ws=new _e(new Fn(lc,lc,1,1).rotateX(-Math.PI/2),Yi),ws.position.y=-.45,ws.renderOrder=1,ws.frustumCulled=!1,Gt.add(ws)}var ch=96;function tS(){let i=Jn.grass,e=new Fn(1.5,1.1,1,2);e.translate(0,.55,0);let t=[];for(let p=0;p<3;p++){let m=e.clone();m.rotateY(p*Math.PI/3),t.push(m)}let n=(()=>{let p=[],m=[],f=[],v=0;for(let g of t){let x=g.attributes.position,_=g.attributes.uv;for(let y=0;y<x.count;y++)p.push(x.getX(y),x.getY(y),x.getZ(y)),m.push(_.getX(y),_.getY(y));let w=g.index.array;for(let y of w)f.push(y+v);v+=x.count}return{pos:p,uv:m,idx:f,count:v}})(),s=[],r=[],o=[],a=[],c=0;for(let p=0;p<i;p++){let m=(Math.random()-.5)*ch,f=(Math.random()-.5)*ch,v=.7+Math.random()*.8,g=Math.random()*6.28;for(let x=0;x<n.count;x++){let _=n.pos[x*3],w=n.pos[x*3+1],y=n.pos[x*3+2];s.push((_*Math.cos(g)-y*Math.sin(g))*v,w*v,(_*Math.sin(g)+y*Math.cos(g))*v),r.push(n.uv[x*2],n.uv[x*2+1]),o.push(m,f,Math.random())}for(let x of n.idx)a.push(x+c);c+=n.count}let l=new Yt;l.setAttribute("position",new et(s,3)),l.setAttribute("uv",new et(r,2)),l.setAttribute("aOff",new et(o,3)),l.setIndex(a);let h=[],u=[];for(let p=0;p<=nn;p++)h.push(new ye(p?Dn[p].c1:8175694)),u.push(Vg[p]);Qa=new Ct({transparent:!1,side:on,fog:!1,uniforms:{tex:{value:_t.blade},center:{value:new le},T:{value:0},rings:{value:We.slice()},tints:{value:h},grassy:{value:u},light:{value:1},fogC:{value:new ye},fogN:{value:150},fogF:{value:330},holes:{value:Array.from({length:96},()=>new le(9999,9999))},R:{value:46},tWater:{value:sr},uSpan:{value:1240}},vertexShader:`uniform vec2 center; uniform float T; uniform float rings[9]; uniform vec3 tints[9]; uniform float grassy[9]; uniform vec2 holes[96]; uniform float R; uniform sampler2D tWater; uniform float uSpan;
      attribute vec3 aOff; varying vec2 vUv; varying vec3 vC; varying float vH; varying float vD;
      float rOff(float r, float i){ return sin(r*0.06 + i*2.0)*5.0; }
      void main(){ vUv = uv; vec2 o = aOff.xy; vec2 w = o + floor((center - o)/${ch.toFixed(1)} + 0.5)*${ch.toFixed(1)};
        float r = length(w); int k = 8; for (int i = 8; i >= 1; i--) { if (r < rings[i]) k = i; }
        float g = grassy[k]; vec3 tint = tints[k];
        float keep = step(aOff.z, g) * step(17.8, r) * step(r, R + 2.0) * step(r, 492.0) * step(texture2D(tWater, w / uSpan + 0.5).r, 0.04);
        // roads (same formula as the game logic)
        vec2 dirs[4]; dirs[0]=vec2(0.0,1.0); dirs[1]=vec2(0.0,-1.0); dirs[2]=vec2(1.0,0.0); dirs[3]=vec2(-1.0,0.0);
        for (int i = 0; i < 4; i++) { float al = dot(w, dirs[i]); vec2 pp = vec2(-dirs[i].y, dirs[i].x); float ac = dot(w, pp) - rOff(al, float(i)); if (al > 0.0 && abs(ac) < 3.6) keep = 0.0; }
        for (int i = 0; i < 96; i++) { if (distance(w, holes[i]) < 3.8) keep = 0.0; }
        vec3 p = position * keep; float h = p.y; vH = uv.y;
        p.x += sin(T*1.8 + w.x*0.35 + w.y*0.2) * h * 0.25; p.z += cos(T*1.5 + w.y*0.3) * h * 0.18;
        vec4 wp = vec4(p.x + w.x, p.y, p.z + w.y, 1.0); vC = tint * (0.85 + aOff.z*0.3); vD = length(cameraPosition - wp.xyz);
        gl_Position = projectionMatrix * viewMatrix * wp; }`,fragmentShader:`uniform sampler2D tex; uniform float light; uniform vec3 fogC; uniform float fogN; uniform float fogF; varying vec2 vUv; varying vec3 vC; varying float vH; varying float vD;
      void main(){ vec4 t = texture2D(tex, vUv); if (t.a < 0.5) discard; vec3 c = vC * t.rgb * (0.7 + vH*0.65) * light * 1.15; c = mix(c, fogC, smoothstep(fogN, fogF, vD)); gl_FragColor = vec4(c, 1.0); }`}),cc=new _e(l,Qa),cc.frustumCulled=!1,Gt.add(cc)}function Kg(i){if(!Qa)return;let e=Qa.uniforms.holes.value;for(let t=0;t<96;t++){let n=i[t];n?e[t].set(n[0],n[1]):e[t].set(9999,9999)}}function nS(){Or=new Ai(new ri(.04,1.4,.04),new at({color:11192575,transparent:!0,opacity:.5,depthWrite:!1}),Jn.rain),Or.frustumCulled=!1,Or.count=0,Gt.add(Or),Hr=new Ai(new Ms(.12,0),new at({color:16777215}),Jn.rain),Hr.frustumCulled=!1,Hr.count=0,Gt.add(Hr);for(let i=0;i<Jn.rain;i++)Wg.push({x:(Math.random()-.5)*120,y:Math.random()*60,z:(Math.random()-.5)*120,s:50+Math.random()*20}),Xg.push({x:(Math.random()-.5)*120,y:Math.random()*60,z:(Math.random()-.5)*120,s:4+Math.random()*3,p:Math.random()*6})}var lh=new ct,Hg=new Sn,hh=new L,Gg=new L(1,1,1);function iS(i,e,t,n){if(pt.wT-=i,pt.wT<=0){let a=Math.random(),c=n===5,l=n===4||n===8;pt.weather=c?a<.6?"snow":"clear":l?a<.15?"fog":"clear":a<.45?"clear":a<.7?"rain":a<.85?"storm":"fog",pt.wT=70+Math.random()*110}let s=pt.weather==="rain"||pt.weather==="storm",r=pt.weather==="snow",o=0;if(s)for(let a of Wg){a.y-=a.s*i,a.x-=i*4,a.y<0&&(a.y+=60,a.x=(Math.random()-.5)*120,a.z=(Math.random()-.5)*120);let c=e+(a.x%120+180)%120-60,l=t+a.z;lh.compose(hh.set(c,a.y,l),Hg,Gg),Or.setMatrixAt(o++,lh)}if(Or.count=o,Or.instanceMatrix.needsUpdate=!0,o=0,r)for(let a of Xg)a.y-=a.s*i,a.p+=i,a.y<0&&(a.y+=60),lh.compose(hh.set(e+a.x+Math.sin(a.p)*1.5,a.y,t+a.z+Math.cos(a.p*.7)),Hg,Gg),Hr.setMatrixAt(o++,lh);Hr.count=o,Hr.instanceMatrix.needsUpdate=!0,pt.weather==="storm"&&Math.random()<i*.12&&(pt.flash=1,pt.onThunder&&setTimeout(pt.onThunder,300+Math.random()*900)),pt.flash=Math.max(0,pt.flash-i*3)}var rc=new ye,qi=new ye,ac=new ye,sS=new ye(4163290),rS=new ye(12574975),aS=new ye(4868758),oS=new ye(16751194),cS=new ye(198159),lS=new ye(1515581);function Jg(i,e,t,n,s,r,o,a){let c=(s-.25)*Math.PI*2,l=Math.cos(c),h=Math.sin(c),p=hh.set(h*.8,l,.45).normalize().clone(),m=bg.smoothstep(l,-.12,.25),f=Math.max(0,1-Math.abs(l)*3.5)*(l>-.2?1:0),v=1-m;a&&(v=Math.max(v,.7)),pt.night=v,rc.copy(cS).lerp(sS,m).lerp(aS,f*.6),qi.copy(lS).lerp(rS,m).lerp(oS,f*.75);let g=pt.weather==="rain"||pt.weather==="storm"?.45:pt.weather==="fog"?.3:0;g&&(rc.lerp(ac.set(5923440),g*m),qi.lerp(ac.set(9081502),g*m)),pt.flash>0&&(qi.lerp(ac.set(14544639),pt.flash*.6),rc.lerp(ac.set(12307711),pt.flash*.5)),$a.uniforms.top.value.copy(rc),$a.uniforms.hor.value.copy(qi),$a.uniforms.sunDir.value.copy(p),$a.uniforms.night.value=v,ep.position.set(t,0,n),Gt.fog.color.copy(qi),Gt.background=qi;let x=pt.weather==="fog"?70:g?120:150,_=pt.weather==="fog"?190:330;if(Gt.fog.near+=(x-Gt.fog.near)*i,Gt.fog.far+=(_-Gt.fog.far)*i,Za.intensity=2.7*m*(1-g*.55)+pt.flash*2,Za.color.setRGB(1,.82+m*.15-f*.2,.65+m*.3-f*.3),Za.position.set(t+p.x*80,Math.max(12,p.y*80),n+p.z*80),Za.target.position.set(t,0,n-8),ja.intensity=v*.65,ja.position.set(t-p.x*80,70,n+30),ja.target.position.set(t,0,n),tp.intensity=.45+m*.75+pt.flash,tp.color.copy(qi).lerp(ac.set(16777215),.5),Ka){let w=Ka.userData.U;w.uCenter.value.set(Math.round(t/oh)*oh,Math.round(n/oh)*oh),w.uT.value=e,w.uNight.value=v}if(ws&&ws.position.set(t,-.45,n),Yi.uniforms.T.value=e,Yi.uniforms.sunDir.value.copy(l>0?p:hh.set(-p.x,.6,.3)),Yi.uniforms.skyC.value.copy(qi).lerp(rc,.3),Yi.uniforms.night.value=v,Yi.uniforms.fogC.value.copy(qi),Yi.uniforms.fogN.value=Gt.fog.near,Yi.uniforms.fogF.value=Gt.fog.far,Yi.uniforms.deep.value.set(2054778).multiplyScalar(.35+m*.65),Qa){let w=Qa.uniforms;w.center.value.set(t,n-10),w.T.value=e,w.light.value=.35+m*.8,w.fogC.value.copy(qi),w.fogN.value=Gt.fog.near,w.fogF.value=Gt.fog.far,w.R.value=o}return iS(i,t,n-10,r),{night:v,day:m}}var li,dc,sp,hc,to,rp=[],Es,no,ex=[],Ts=null,jg="",As,eo,ip=[],Qg=L;function tx(i){li=i;let{MkM:e,Mk:t,box:n,cyl:s,cone:r,sph:o,emiMat:a,MAT_S:c,house:l}=io;dc=new Ct({transparent:!0,depthWrite:!1,fog:!1,uniforms:{R:{value:We[1]},T:{value:0},night:{value:0}},vertexShader:"varying vec2 vP; void main(){ vP = (modelMatrix*vec4(position,1.0)).xz; gl_Position = projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.0); }",fragmentShader:`uniform float R; uniform float T; uniform float night; varying vec2 vP;
      float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);} float n(vec2 p){vec2 i=floor(p),f=fract(p);vec2 u=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),u.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),u.x),u.y);}
      void main(){ if (vP.y < -600.0) discard; float d=length(vP); float nn=n(vP*0.05+vec2(T*0.03,T*0.02))*0.6+n(vP*0.13-vec2(T*0.05,0.))*0.4;
        float a=smoothstep(R+1.0+nn*6.0,R+15.0+nn*8.0,d); vec3 c=mix(vec3(0.66,0.72,0.86),vec3(0.05,0.07,0.15),night); c=mix(c,c*0.7,nn); gl_FragColor=vec4(c,a*0.9); }`});let h=sp=new _e(new Fn(900,900).rotateX(-Math.PI/2),dc);h.position.y=9,h.renderOrder=6,h.frustumCulled=!1,li.add(h);let u=new t;u.add(r(.9,2.6,10),11545130,0,1.3).add(s(.95,.95,.2,10),16765498,0,.1).add(o(.42,1),1578e4,0,2.85).add(r(.38,.7,8),16777215,.25,2.55,0,0,0,Math.PI/2+1.2).add(s(.42,.42,.3,8),16765498,0,3.25);for(let R=0;R<5;R++){let P=R/5*6.28;u.add(r(.08,.25,4),16765498,Math.cos(P)*.38,3.5,Math.sin(P)*.38)}u.add(s(.05,.05,2.6,5),9071162,-.7,1.4,.3).add(o(.18,0),8036607,-.7,2.8,.3),hc=u.mesh(c),hc.position.set(5.5,0,18.5),hc.rotation.y=-Math.PI/2,li.add(hc),to=new _e(new cn(.45,0),a(16765498,1.8)),to.scale.set(.6,1.4,.6),li.add(to);let p=[],m=0;for(;p.length<16&&m++<1500;){let R=Math.random()*6.28,P=19+Math.random()*7,S=Math.cos(R)*P,M=Math.sin(R)*P;la(S,M,4.5)||d.def&&(d.def.traps.some(I=>Math.hypot(I.x-S,I.z-M)<3.5)||d.def.bombs.some(I=>Math.hypot(I.x-S,I.z-M)<3.5))||d.pads.some(I=>Math.hypot(I.x-S,I.z-M)<8.5||Math.hypot(I.dx-S,I.dz-M)<6.5)||p.some(I=>Math.hypot(I.x-S,I.z-M)<7)||Math.hypot(S-5.5,M-18.5)<4||p.push({x:S,z:M,ry:Math.atan2(-S,-M)})}let f=[11022890,3826368,6965802,2787930,9058954],v=[15260864,14207144,15788248];p.forEach((R,P)=>{let S=new e;l(S,3.4+P%3*.5,3,3,v[P%3],f[P%5]),P%2&&S.add("stone",s(.35,.4,1.8,6),9078140,1,4.6,-.6);let M=S.group();M.position.set(R.x,0,R.z),M.rotation.y=R.ry,M.visible=!1,li.add(M),rp.push(M)});let g=new t().add(new Zn(.32,.6,3,8),16777215,0,.75,0);Es=new Ai(g.geo(),c,24),Es.instanceColor=new _s(new Float32Array(72),3),no=new Ai(new t().add(o(.26,1),1578e4,0,1.55,0).add(r(.32,.3,8),9071162,0,1.82,0).geo(),c,24),Es.castShadow=!0,Es.count=no.count=0,li.add(Es),li.add(no);let x=[12601914,3832528,5939274,13672506,9067216,14737632];for(let R=0;R<24;R++){let P=Math.random()*6.28,S=14+Math.random()*14;ex.push({x:Math.cos(P)*S,z:Math.sin(P)*S,tx:0,tz:0,w:0,f:0,ph:Math.random()*6}),Es.setColorAt(R,new ye(x[R%x.length]))}As=new Ut;let _=new _e(new dn(2.6,.35,10,40),a(11557631,2)),w=new _e(new oi(2.4,40),new at({color:8006399,transparent:!0,opacity:.75,blending:bn,side:on,depthWrite:!1,toneMapped:!1})),y=new _e(new Wi(.6,2.2,40,1,0,4.4),new at({color:16756991,transparent:!0,opacity:.6,blending:bn,side:on,depthWrite:!1,toneMapped:!1}));_.position.y=w.position.y=y.position.y=3,As.add(_,w,y),As.userData={ring:_,core:w,swirl:y},As.visible=!1,li.add(As),eo=new Ut;let D=new e;D.add("stone",s(It.r+2,It.r+4,3,40),5920096,0,-1.4).add("stone",s(It.r+30,It.r+30,1,40),2762288,0,-3.5);for(let R=0;R<12;R++){let P=R/12*6.28,S=Math.cos(P)*(It.r+1),M=Math.sin(P)*(It.r+1);D.add("stone",n(1.6,8,1.6),6972784,S,4,M).add("stone",n(2.2,.6,2.2),4867408,S,8.2,M)}eo.add(D.group());for(let R=0;R<12;R++){let P=R/12*6.28,S=new _e(r(.6,1.6,6),a(10115839,2.5));S.position.set(Math.cos(P)*(It.r+1),9.3,Math.sin(P)*(It.r+1)),eo.add(S)}let A=new _e(new Wi(10,11,48).rotateX(-Math.PI/2),new at({color:11565823,transparent:!0,opacity:.5,toneMapped:!1}));A.position.y=.15,eo.add(A),eo.position.set(It.x,0,It.z),li.add(eo)}function nx(i,e){let{box:t,cyl:n,cone:s,sph:r}=io,o=Zn;switch(i){case"wolf":return e.add(new o(.8,2,6,10),8028040,0,2,0,0,0,Math.PI/2).add(new o(.45,.8,4,8),8028040,1.6,2.8,0,0,0,-1.1).add(s(.35,1,6),5922664,2.3,2.6,0,0,0,-Math.PI/2).add(s(.18,.5,4),5922664,1.6,3.6,.25).add(s(.18,.5,4),5922664,1.6,3.6,-.25).add(new o(.2,1.2,3,6),10133672,-1.9,2.4,0,0,0,.9).add(r(.08,0),16765498,2.05,3,.22).add(r(.08,0),16765498,2.05,3,-.22),{dy:-.3,legs:{c:6975352,len:1.6,pos:[[1,.4],[1,-.4],[-1,.4],[-1,-.4]],y:1.7},wings:null};case"bear":return e.add(new o(1.15,1.8,6,12),6964262,0,2.3,0,0,0,Math.PI/2).add(r(.85,1),6964262,1.8,2.9,0).add(r(.4,1),9069638,2.5,2.7,0).add(r(.25,0),6964262,1.6,3.7,.5).add(r(.25,0),6964262,1.6,3.7,-.5).add(r(.1,0),1118481,2.85,2.8,0).add(t(1.6,.25,2.2),11022890,0,3.45,0),{dy:.3,legs:{c:5913120,len:1.4,pos:[[1,.6],[1,-.6],[-1,.6],[-1,-.6]],y:1.5,r:.32},wings:null};case"griffin":return e.add(new o(.8,2,6,10),14200944,0,2.2,0,0,0,Math.PI/2).add(r(.6,1),16052456,1.6,3.3,0).add(s(.25,.7,4),16756778,2.2,3.2,0,0,0,-Math.PI/2).add(new o(.15,1,3,6),14200944,-1.9,2.5,0,0,0,.8).add(r(.07,0),1118481,1.95,3.45,.3).add(r(.07,0),1118481,1.95,3.45,-.3),{dy:0,legs:{c:13148256,len:1.5,pos:[[1,.4],[1,-.4],[-1,.4],[-1,-.4]],y:1.8},wings:{c:15788248,span:4.2,y:3.1},fly:!0};case"dragon":e.add(new o(1,2.6,6,12),2792010,0,2.4,0,0,0,Math.PI/2).add(new o(.45,1.4,4,8),2792010,1.9,3.3,0,0,0,-.8).add(t(1.2,.6,.8),2792010,2.8,4,0).add(s(.15,.6,4),16050376,2.6,4.6,.3,-.3).add(s(.15,.6,4),16050376,2.6,4.6,-.3,.3).add(r(.1,0),16769082,3.2,4.15,.3).add(r(.1,0),16769082,3.2,4.15,-.3).add(new o(.3,2.4,3,8),2792010,-2.6,2.2,0,0,0,1.2).add(s(.4,.8,4),12595242,-3.8,1.6,0,0,0,Math.PI/2+.4);for(let a=0;a<5;a++)e.add(s(.2,.5,4),12595242,-1+a*.6,3.5,0);return{dy:.4,legs:{c:2062906,len:1.6,pos:[[1.1,.5],[1.1,-.5],[-1.1,.5],[-1.1,-.5]],y:1.8,r:.25},wings:{c:3846234,span:6,y:3.4},fly:!0};case"pegasus":return e.add(new o(.85,2.2,6,12),16184560,0,2.2,0,0,0,Math.PI/2).add(new o(.4,1.2,4,8),16184560,1.55,3.2,0,0,0,-.55).add(new o(.33,.9,4,8),16184560,2.3,3.95,0,0,0,-1.3).add(t(.22,1.5,.2),16765498,1.3,3.45,0,0,0,-.55).add(new o(.16,1,3,6),16771488,-1.85,2.2,0,0,0,.6).add(r(.08,0),2771626,2.45,4.1,.28).add(r(.08,0),2771626,2.45,4.1,-.28).add(s(.1,.35,4),16184560,2.05,4.45,.18).add(s(.1,.35,4),16184560,2.05,4.45,-.18).add(t(1.4,.3,1.9),2771626,0,3.1,0).add(t(1.42,.08,1.95),16765498,0,2.97,0).add(t(.7,.45,.66),16765498,2.25,4,0,0,0,-.25),{dy:0,legs:{c:15657698,len:1.7,pos:[[1.1,.4],[1.1,-.4],[-1.1,.4],[-1.1,-.4]],y:1.85},wings:{c:16777215,tip:16765498,span:6.6,y:3.2},fly:!0};case"phoenix":e.add(new o(.9,1.8,6,12),16738842,0,2.4,0,0,0,Math.PI/2).add(r(.7,1),16752682,1.6,3.4,0).add(s(.25,.8,4),16765498,2.3,3.3,0,0,0,-Math.PI/2).add(r(.09,0),1118481,2,3.6,.35).add(r(.09,0),1118481,2,3.6,-.35);for(let a=0;a<5;a++)e.add(s(.18,1,4),[16765498,16747034,16730650][a%3],1.3-a*.15,4.1+a*.12,0,0,0,.6+a*.25);for(let a=0;a<5;a++)e.add(s(.25,2.4,5),[16765498,16738842,13117962][a%3],-2.2-a*.15,2.4+(a-2)*.22,(a-2)*.3,0,0,Math.PI/2+.3);return{dy:.2,legs:{c:16756778,len:1.4,pos:[[.4,.4],[.4,-.4]],y:1.6,r:.12},wings:{c:16742938,tip:16769098,span:7,y:3.2,emi:16730640},fly:!0}}return null}function ap(i,e){let t=new Ut,n=i.span/2,s=i.emi||0,r=new Rt({color:i.c,roughness:.6,emissive:s,emissiveIntensity:s?.9:0,side:on,flatShading:!0}),o=i.tip?new Rt({color:i.tip,roughness:.5,emissive:s?i.tip:0,emissiveIntensity:s?1.3:0,side:on,flatShading:!0}):r,a=new _e(new ri(1.5,.14,n*.5),r);a.position.set(.15,0,e*n*.25),t.add(a);for(let c=0;c<7;c++){let l=n*(.42+c*.07),h=(c-3)*.13,u=new _e(new ri(.42,.06,l),c>=4?o:r);u.position.set(.55-c*.24,.03-c*.01,e*(n*.32+l*.5)),u.rotation.y=e*h,t.add(u)}return t.children.forEach(c=>{c.castShadow=!0}),t.position.set(0,i.y,e*.6),t.userData.side=e,t}function hS(i){let{Mk:e,box:t,cone:n,sph:s,MAT_S:r}=io,o=gn[i],a=new e,c=Zn,l=o.col;if(i==="phoenix"){a.add(s(.5,1),l,0,0,0,0,0,0,1.1,1,.9).add(s(.32,1),16756778,.45,.25,0).add(n(.08,.22,4),16765498,.78,.22,0,0,0,-Math.PI/2).add(s(.06,0),1118481,.62,.32,.14).add(s(.06,0),1118481,.62,.32,-.14).add(t(.5,.06,2),16734746,-.1,.12,0);for(let u=0;u<3;u++)a.add(n(.1,.9,4),[16765498,16738842,13119498][u],-.7,.1+(u-1)*.12,(u-1)*.15,0,0,Math.PI/2+.3);for(let u=0;u<3;u++)a.add(n(.07,.35,4),16765498,.3-u*.12,.55,0,0,0,.5+u*.3)}else i==="owl"?a.add(s(.55,1),l,0,0,0,0,0,0,.9,1.1,.9).add(s(.16,1),16777215,.4,.2,.18).add(s(.16,1),16777215,.4,.2,-.18).add(s(.07,0),1118481,.52,.2,.18).add(s(.07,0),1118481,.52,.2,-.18).add(n(.08,.2,4),16756778,.55,.05,0,0,0,-Math.PI/2).add(t(.5,.06,1.8),l,-.1,.1,0):i==="dragon"?a.add(new c(.35,.8,4,8),l,0,0,0,0,0,Math.PI/2).add(s(.35,1),l,.65,.3,0).add(n(.08,.3,4),16777215,.55,.65,.15).add(n(.08,.3,4),16777215,.55,.65,-.15).add(t(.4,.05,1.8),7000186,-.1,.25,0).add(new c(.1,.7,3,6),l,-.8,-.1,0,0,0,1.2).add(s(.06,0),16769082,.92,.38,.15).add(s(.06,0),16769082,.92,.38,-.15):a.add(new c(.32,.7,4,8),l,0,.55,0,0,0,Math.PI/2).add(s(.3,1),l,.6,.85,0).add(n(.1,.3,4),l,.55,1.18,.14).add(n(.1,.3,4),l,.55,1.18,-.14).add(n(i==="fox"?.12:.1,.35,4),i==="fox"?16777215:l,.92,.78,0,0,0,-Math.PI/2).add(new c(i==="fox"?.16:.08,.6,3,6),i==="fox"?16777215:l,-.65,.75,0,0,0,.9).add(s(.05,0),1118481,.85,.92,.12).add(s(.05,0),1118481,.85,.92,-.12).add(t(.12,.45,.12),l,.3,.22,.15).add(t(.12,.45,.12),l,.3,.22,-.15).add(t(.12,.45,.12),l,-.3,.22,.15).add(t(.12,.45,.12),l,-.3,.22,-.15);let h=a.mesh(r);return h.scale.setScalar(1.3),h}function ix(i,e){sp&&sp.position.set(i,9,e)}function sx(i,e,t,n){dc.uniforms.R.value=t,dc.uniforms.T.value=e,dc.uniforms.night.value=n;let s=ra();to.visible=!!s&&!d.dungeon,to.position.set(5.5,4.6+Math.sin(e*3)*.3,18.5),to.rotation.y=e*2,hc.rotation.z=Math.sin(e*1.5)*.03;let r=Math.min(rp.length,2+Math.floor(Ht()*16));rp.forEach((f,v)=>{v<r&&!f.visible&&(f.visible=!0,f.scale.setScalar(.01)),f.visible&&f.scale.x<1&&f.scale.setScalar(Math.min(1,f.scale.x+i*2))});let o=Math.min(24,4+r),a=new ct,c=new Sn,l=new Rn,h=new Qg(1,1,1),u=d.enemies.some(f=>f.x*f.x+f.z*f.z<40*40);for(let f=0;f<o;f++){let v=ex[f];if(v.w-=i,v.w<=0||Math.hypot(v.tx-v.x,v.tz-v.z)<.5){let D=Math.random()*6.28,A=u?12.5:14+Math.random()*14;v.tx=Math.cos(D)*A,v.tz=Math.sin(D)*A,v.w=4+Math.random()*6}let g=v.tx-v.x,x=v.tz-v.z,_=Math.hypot(g,x),w=(u?7:2.2)*i;_>.1&&(v.x+=g/_*Math.min(w,_),v.z+=x/_*Math.min(w,_),v.f=Math.atan2(x,g));let y=Math.abs(Math.sin(e*8+v.ph))*.15;c.setFromEuler(l.set(0,-v.f,0)),a.compose(new Qg(v.x,y,v.z),c,h),Es.setMatrixAt(f,a),no.setMatrixAt(f,a)}Es.count=no.count=d.dungeon?0:o,Es.instanceMatrix.needsUpdate=no.instanceMatrix.needsUpdate=!0;let p=d.S.pet||"";if(p!==jg&&(jg=p,Ts&&li.remove(Ts),Ts=p?hS(p):null,Ts&&li.add(Ts)),Ts){let f=d.petE,v=gn[p].fly;Ts.position.set(f.x,v?3.5+Math.sin(e*4)*.4:f.moving?Math.abs(Math.sin(f.anim*14))*.3:0,f.z),Ts.rotation.y=-f.face,Ts.rotation.z=f.atk>0?-.4:0}let m=d.portal;if(As.visible=!!m,m){As.position.set(m.x,0,m.z);let f=As.userData;f.ring.rotation.z=e,f.swirl.rotation.z=-e*3,As.rotation.y=Math.sin(e*.5)*.3,f.core.material.opacity=.55+Math.sin(e*5)*.2}for(;ip.length<d.treasures.length;){let f=new Ut,v=new _e(new cn(.35,0),io.emiMat(16769658,2));v.position.y=.6;let g=new _e(new Wi(.9,1.3,4).rotateX(-Math.PI/2),new at({color:16765498,transparent:!0,opacity:.6,toneMapped:!1,depthWrite:!1}));g.position.y=.12,f.add(v,g),f.userData={gem:v,x:g},li.add(f),ip.push(f)}ip.forEach((f,v)=>{let g=d.treasures[v];f.visible=!!g&&!d.dungeon,g&&(f.position.set(g.x,0,g.z),f.userData.gem.rotation.y=e*3,f.userData.gem.position.y=.6+Math.sin(e*4+v)*.2+g.dig,f.userData.x.rotation.y=e,f.userData.x.scale.setScalar(1+g.dig*.6))})}var ur=L,Ii=ye,so,yt,Ds,Mh,ar,op,Vr,tn=new ct,hi=new Sn,cr=new ur,Zi=new ur,ro=new Rn,Cs=new Ii,lx=new ur(1,0,0),Ki=new Rt({vertexColors:!0,roughness:.78,metalness:.04,flatShading:!0}),Ls=new Rt({vertexColors:!0,roughness:.6,metalness:.02}),co=new Rt({vertexColors:!0,roughness:.32,metalness:.75,flatShading:!0}),bh=new Rt({color:16762976,emissive:16752704,emissiveIntensity:.1,roughness:.3}),dS=new Rt({vertexColors:!0,emissive:6961919,emissiveIntensity:.55,roughness:.2,metalness:.1,flatShading:!0}),uS=new Rt({color:16734736,emissive:16730624,emissiveIntensity:1.6,roughness:.5}),ks={},hx=[];function fS(){ks={plain:Ki,smooth:Ls,metal:co,crys:dS,glass:bh,lava:uS,stone:nr(_t.stone,{scale:.33}),wood:nr(_t.wood,{scale:.42}),roof:nr(_t.roof,{scale:.5}),bark:nr(_t.bark,{scale:.7,wind:1}),leaf:nr(_t.leaf,{scale:.45,wind:1}),rock:nr(_t.rock,{scale:.32,flat:!1,strength:1.3}),rockF:nr(_t.rock,{scale:.32,flat:!0,strength:1.3})},hx.push(ks.bark,ks.leaf)}function Sh(i=0,e=0,t=0,n=0,s=0,r=0,o=1,a=o,c=o){return new ct().compose(new ur(i,e,t),new Sn().setFromEuler(new Rn(n,s,r)),new ur(o,a,c))}function yp(i,e,t){let n=i.index?i.toNonIndexed():i.clone();t&&n.applyMatrix4(t);for(let a of Object.keys(n.attributes))a!=="position"&&a!=="normal"&&n.deleteAttribute(a);let s=new Ii(e),r=n.attributes.position.count,o=new Float32Array(r*3);for(let a=0;a<r;a++)o[a*3]=s.r,o[a*3+1]=s.g,o[a*3+2]=s.b;return n.setAttribute("color",new hn(o,3)),n}var Vn=class{constructor(){this.g={}}add(e,t,n,...s){return(this.g[e]=this.g[e]||[]).push(yp(t,n,Sh(...s))),this}geos(){let e={};for(let t in this.g)e[t]=Jf(this.g[t]),e[t].computeBoundingSphere();return e}group(e=!0){let t=new Ut,n=this.geos();for(let s in n){let r=new _e(n[s],ks[s]);r.castShadow=e,r.receiveShadow=!0,t.add(r)}return t}},Nt=class{constructor(){this.g=[]}add(e,t,...n){return this.g.push(yp(e,t,Sh(...n))),this}geo(){let e=Jf(this.g);return e.computeBoundingSphere(),e}mesh(e=Ki){let t=new _e(this.geo(),e);return t.castShadow=!0,t.receiveShadow=!0,t}},X=(i,e,t)=>new ri(i,e,t),oe=(i,e,t,n=10,s=!1)=>new Ci(i,e,t,n,1,s),lt=(i,e,t=10)=>new Xl(i,e,t),nt=(i,e=1)=>new Ms(i,e),Is=(i,e=1.4)=>new Rt({color:i,emissive:i,emissiveIntensity:e,roughness:.3,flatShading:!0});function Vt(i,e,t,n,s=1){let r=new Ms(i,e),o=r.attributes.position;for(let a=0;a<o.count;a++){let c=o.getX(a),l=o.getY(a),h=o.getZ(a),p=1+(Math.sin(c*2.1+n)*Math.sin(l*2.7+n*1.3)*Math.sin(h*2.3+n*.7)+.5*Math.sin(c*5.3+l*4.1+n))*t;o.setXYZ(a,c*p,l*p*s,h*p)}return r.computeVertexNormals(),r}var Pe=(i=>()=>(i=i*16807%2147483647,(i-1)/2147483646))(12345),Rs=i=>i[Math.floor(Pe()*i.length)];function dx(i,e){so=new Fl({canvas:i,antialias:!0,powerPreference:"high-performance"}),so.shadowMap.type=kf,so.toneMapping=ec,so.toneMappingExposure=1.05,yt=new Ol,yt.fog=new Bl(10407920,150,330),Ds=new An(40,1,1,1200),op=new Kl(14873343,5666874,1.1),yt.add(op),ar=new Va(16773334,2.5),ar.castShadow=!0;let t=ar.shadow.camera;t.left=-64,t.right=64,t.top=64,t.bottom=-64,t.near=1,t.far=220,ar.shadow.bias=-4e-4,ar.shadow.normalBias=.05,yt.add(ar),yt.add(ar.target),zg(e),fS(),Mh=qg(yt,so,Ds,e,{sun:ar,hemi:op}),xS(),yS(),Mp(),MS(),TS(),bS(),tx(yt),Lg(yt,io),DS(),Vr=new _e(lt(.9,2,4),Is(16765498,1.6)),Vr.rotation.x=Math.PI,yt.add(Vr),_p()}function _p(){let i=window.innerWidth,e=window.innerHeight;so.setSize(i,e,!1),Ds.aspect=i/e,Ds.fov=i<e?44:34,Ds.updateProjectionMatrix(),Yg(i,e)}var rx=[4164138,5216818,5941306,3832360,6860864],pS=[13658650,14715434,12601882,14725178];function mS(i,e){let t=new Vn;switch(i){case"tree":case"autumn":{let n=(Pe()-.5)*.15,s=3+Pe()*1.5;t.add("bark",oe(.28,.5,s,7),8018490,0,s/2,0,n,0,n),t.add("bark",oe(.12,.2,2,5),8018490,.6,s-.4,.2,0,0,-.8).add("bark",oe(.1,.18,1.8,5),8018490,-.5,s-.2,-.3,.4,0,.7);let r=i==="autumn"?pS:rx;for(let o=0;o<7;o++){let a=o/7*6.28+Pe(),c=o?1.2+Pe()*.6:0;t.add("leaf",Vt(1.25+Pe()*.6,1,.22,o*3+e,.85),Rs(r),Math.cos(a)*c,s+1+Pe()*1.4+(o?0:.9),Math.sin(a)*c)}break}case"bush":for(let n=0;n<4;n++)t.add("leaf",Vt(.8+Pe()*.4,1,.25,n+e*5,.8),Rs(rx),(Pe()-.5)*1.6,.6,(Pe()-.5)*1.6);break;case"flowers":for(let n=0;n<7;n++){let s=(Pe()-.5)*2.4,r=(Pe()-.5)*2.4,o=.4+Pe()*.4,a=Rs([16769626,16743096,16777215,9425151,16734810,12618495]);t.add("plain",oe(.025,.03,o,4),4885034,s,o/2,r);for(let c=0;c<5;c++){let l=c/5*6.28;t.add("smooth",nt(.09,0),a,s+Math.cos(l)*.1,o,r+Math.sin(l)*.1,0,0,0,1,.5,1)}t.add("smooth",nt(.06,0),16765498,s,o+.02,r),t.add("leaf",Vt(.22,0,.2,n),4889130,s+.12,.12,r,0,0,0,1,.4,1)}break;case"pine":case"snowpine":{let n=1.6+Pe()*.6;t.add("bark",oe(.25,.4,n+2,6),5913122,0,(n+2)/2);let s=[2250042,2778692,3175500];for(let r=0;r<4;r++){let o=2.1-r*.42,a=n+r*1.15;t.add("leaf",lt(o,2.2,8),Rs(s),0,a+1,0,0,Pe(),0),i==="snowpine"&&t.add("smooth",lt(o*.75,.55,8),16054524,0,a+1.75,0)}break}case"mushroom":t.add("smooth",oe(.25,.32,1,8),16050898,0,.5).add("smooth",nt(.85,1),14168106,0,1.1,0,0,0,0,1,.55,1);for(let n=0;n<5;n++){let s=n*1.3;t.add("smooth",nt(.12,0),16777215,Math.cos(s)*.5,1.35,Math.sin(s)*.5)}t.add("smooth",oe(.15,.2,.6,6),16050898,.8,.3,.4).add("smooth",nt(.4,1),14168106,.8,.6,.4,0,0,0,1,.5,1);break;case"wheat":for(let n=0;n<14;n++){let s=Pe()*6.28,r=Pe()*1.2,o=1.2+Pe()*.5;t.add("plain",oe(.03,.04,o,4),13807690,Math.cos(s)*r,o/2,Math.sin(s)*r,(Pe()-.5)*.2,0,(Pe()-.5)*.2).add("plain",oe(.07,.04,.45,5),15123802,Math.cos(s)*r,o+.2,Math.sin(s)*r)}break;case"hay":t.add("wood",oe(1.1,1.1,1.5,14),15255658,0,1.1,0,Math.PI/2,Pe()).add("plain",oe(1.12,1.12,.12,14),11044154,0,1.1,.35,Math.PI/2);break;case"cactus":{let n=2.6+Pe();t.add("leaf",oe(.42,.48,n,10),4885044,0,n/2).add("leaf",nt(.42,1),4885044,0,n,0,0,0,0,1,.6,1),t.add("leaf",oe(.28,.28,1.3,8),4885044,.75,n*.6+.4,0).add("leaf",oe(.26,.26,.8,8),4885044,.45,n*.55,0,0,0,Math.PI/2),Pe()<.6&&t.add("smooth",nt(.2,0),16738976,0,n+.4,0);break}case"rock":case"iceRock":{let n=i==="iceRock";t.add(n?"crys":"rock",Vt(1.2,2,.28,e*7.1,.7),n?12577023:Rs([9276035,10131084,8288882]),0,.55,0),t.add(n?"crys":"rock",Vt(.6,1,.3,e*3.3,.8),n?10475775:9078398,1,.3,.4),!n&&Pe()<.5&&t.add("leaf",Vt(.35,0,.3,e),5933626,-.5,1,.2,0,0,0,1.2,.35,1.2);break}case"bones":t.add("smooth",oe(.1,.1,1.6,5),15919832,0,.15,0,0,.4,Math.PI/2).add("smooth",nt(.45,1),15919832,.9,.35,.3).add("rock",Vt(.5,1,.3,e),12101770,-.6,.2,-.4);break;case"deadtree":t.add("bark",oe(.3,.5,3.6,6),4864554,0,1.8,0,.1).add("bark",oe(.12,.2,1.9,5),4864554,.7,3,0,0,0,-.9).add("bark",oe(.1,.15,1.5,5),4864554,-.5,3.2,.2,0,0,.8).add("leaf",Vt(.5,0,.3,e),5925434,1.3,3.6,0,0,0,0,1,.5,1);break;case"crystal":for(let n=0;n<4;n++){let s=n*1.6+Pe(),r=1.4+Pe()*1.8;t.add("crys",new cn(.55,0),Rs([11897599,9101567,16747232]),Math.cos(s)*.6,r*.6,Math.sin(s)*.6,(Pe()-.5)*.5,Pe(),(Pe()-.5)*.5,.8,r,.8)}t.add("rock",Vt(.9,1,.3,e),5591674,0,.3,0,0,0,0,1,.5,1);break;case"lavaRock":t.add("rockF",Vt(1.4,1,.3,e*2.2,.75),3812136,0,.7,0).add("lava",Vt(.55,1,.2,e),16734746,1.2,.15,.7,0,0,0,1.4,.3,1.4);break;case"mountain":t.add("rockF",Vt(14,1,.18,e,1.5),Rs([7301730,8025452,6643544]),0,6).add("smooth",Vt(6,1,.15,e+3,.8),16054008,0,19.5);break;case"birch":{let n=4+Pe()*2;t.add("bark",oe(.2,.3,n,7),15394524,0,n/2);for(let s=0;s<5;s++)t.add("plain",X(.42,.08,.1),2763306,0,.8+s*n/6,.22,0,s,0);for(let s=0;s<5;s++){let r=s*1.3+Pe(),o=s?.9:0;t.add("leaf",Vt(1+Pe()*.4,1,.22,s+e*3,.9),Rs([9095242,10146394,8042554]),Math.cos(r)*o,n+.4+Pe()*1.2,Math.sin(r)*o)}break}case"log":t.add("bark",oe(.55,.6,4.4,9),6965806,0,.5,0,0,0,Math.PI/2).add("wood",oe(.5,.5,.05,9),13148272,2.21,.5,0,0,0,Math.PI/2);for(let n=0;n<3;n++)t.add("smooth",nt(.22,0),14172202,-1+n*.8,1.05,.2,0,0,0,1,.5,1);t.add("leaf",Vt(.5,0,.3,e),4885034,1.4,.95,-.3,0,0,0,1,.4,1);break;case"fern":for(let n=0;n<8;n++){let s=n/8*6.28+Pe()*.3;t.add("leaf",X(1.7,.05,.42),Rs([3836458,4889138]),Math.cos(s)*.8,.55,Math.sin(s)*.8,0,-s,.45)}break;case"pumpkin":for(let n=0;n<3;n++){let s=(Pe()-.5)*2.4,r=(Pe()-.5)*2.4,o=.5+Pe()*.4;t.add("smooth",nt(o,1),15763994,s,o*.75,r,0,0,0,1.15,.8,1.15).add("leaf",oe(.07,.09,.35,5),4880938,s,o*1.45,r)}t.add("leaf",Vt(.4,0,.3,e),3836458,.4,.2,-.6,0,0,0,1.4,.3,1.4);break;case"palm":{let n=5+Pe()*2,s=(Pe()-.5)*.35;t.add("bark",oe(.24,.38,n,7),9071170,0,n/2,0,s,0,s);for(let r=0;r<7;r++){let o=r/7*6.28;t.add("leaf",X(3,.08,.75),3840570,Math.cos(o)*1.4+s*n*.5,n-.2,Math.sin(o)*1.4-s*n*.5,0,-o,-.35)}t.add("smooth",nt(.28,0),6965794,s*n*.5,n-.2,-s*n*.5);break}case"stump":t.add("bark",oe(.6,.75,.9,9),5913122,0,.45).add("wood",oe(.58,.58,.05,9),13148272,0,.92).add("smooth",oe(.62,.66,.25,9),16054524,0,1.02);break;case"reeds":for(let n=0;n<12;n++){let s=(Pe()-.5)*1.8,r=(Pe()-.5)*1.8,o=1.4+Pe()*1.2;t.add("leaf",oe(.04,.05,o,4),5929530,s,o/2,r,(Pe()-.5)*.25,0,(Pe()-.5)*.25),n%3===0&&t.add("plain",oe(.11,.11,.45,6),5913122,s,o+.1,r)}break;case"obsidian":for(let n=0;n<4;n++){let s=n*1.7+Pe(),r=1.2+Pe()*2.4;t.add("metal",lt(.45,r,5),1972262,Math.cos(s)*.6,r/2,Math.sin(s)*.6,(Pe()-.5)*.5,Pe(),(Pe()-.5)*.5)}break;default:t.add("rock",Vt(1,1,.3,e),9276035,0,.5,0)}return t.geos()}var Ps={groups:[],cell:40,lx:1e9,lz:1e9},ux=(i,e)=>(i+512)*1024+(e+512);function gS(i,e){let t=Math.hypot(i,e);if(t<=Zt)return 0;let n=Math.min(1,Math.max(0,(t-Zt)/30)),s=n*n*(3-2*n);return(t-Zt)*.55*(.7+.3*Math.sin(i*.031)*Math.cos(e*.027))+2.5*Math.sin(i*.11)*Math.sin(e*.13)*s}function fp(i,e){let t=Fs;if(!t.data)return 0;let n=Math.floor((i/t.span+.5)*t.size),s=Math.floor((e/t.span+.5)*t.size);return n<0||s<0||n>=t.size||s>=t.size?0:t.data[s*t.size+n]/255}function xS(){let i=Td(),e={};for(let t of i)(e[t.k]=e[t.k]||[]).push(t);for(let t of i)(t.ring===1||t.ring===2)&&Pe()<.35&&(e.flowers=e.flowers||[]).push({x:t.x+(Pe()-.5)*8,z:t.z+(Pe()-.5)*8,s:.8+Pe()*.5,rot:Pe()*6});for(let t=0;t<120;t++){let n=t/120*Math.PI*2+Math.sin(t)*.03,s=Zt+40+t%3*15;(e.mountain=e.mountain||[]).push({x:Math.cos(n)*s,z:Math.sin(n)*s,s:1.1+t*37%10/10,rot:t})}for(let t in e){let n=e[t],s=3;for(let r=0;r<s;r++){let o=n.filter((m,f)=>f%s===r);if(!o.length)continue;let a=mS(t,r),c=t==="mountain",l=c?o.length:Math.min(o.length,900),h=new Float32Array(o.length*16),u=new Map;o.forEach((m,f)=>{Sh(m.x,gS(m.x,m.z)-(c?3:.05),m.z,0,m.rot,0,m.s).toArray(h,f*16);let v=ux(Math.floor(m.x/Ps.cell),Math.floor(m.z/Ps.cell)),g=u.get(v);g||u.set(v,g=[]),g.push(f)});let p=[];for(let m in a){let f=new Ai(a[m],ks[m],l);f.count=0,f.frustumCulled=!1,f.castShadow=t!=="flowers"&&t!=="mountain"&&t!=="reeds"&&t!=="fern"&&Mh.shadow>0,f.receiveShadow=!0,yt.add(f),p.push(f)}Ps.groups.push({meshes:p,cells:u,mats:h,cap:l,all:c,n:o.length})}}}function vS(i,e){if(Math.abs(i-Ps.lx)<8&&Math.abs(e-Ps.lz)<8)return;Ps.lx=i,Ps.lz=e;let t=Ps.cell,n=Math.floor((i-140)/t),s=Math.floor((i+140)/t),r=Math.floor((e-210)/t),o=Math.floor((e+80)/t);for(let a of Ps.groups){if(a.all){if(!a.done){a.done=!0;for(let h of a.meshes)h.instanceMatrix.array.set(a.mats),h.count=a.n,h.instanceMatrix.needsUpdate=!0}continue}let c=0,l=a.meshes.map(h=>h.instanceMatrix.array);for(let h=n;h<=s;h++)for(let u=r;u<=o;u++){let p=a.cells.get(ux(h,u));if(p)for(let m of p){if(c>=a.cap)break;let f=a.mats.subarray(m*16,m*16+16);for(let v of l)v.set(f,c*16);c++}}for(let h of a.meshes)h.count=c,h.instanceMatrix.needsUpdate=!0}}function yS(){for(let i of zt.bridges){let e=new Vn;e.add("wood",X(14,.4,6.5),10517066,0,.25,0);for(let n of[-1,1]){e.add("wood",X(14,.3,.3),9071162,0,1.3,n*3.1);for(let s=-3;s<=3;s++)e.add("wood",X(.3,1.3,.3),8018482,s*2.2,.75,n*3.1)}e.add("stone",X(1.4,2,7),10130827,-7,-.5,0).add("stone",X(1.4,2,7),10130827,7,-.5,0);let t=e.group();t.position.set(i.x,0,i.z),t.rotation.y=-i.ang,yt.add(t)}}var or,pp=[];function Mp(){or&&yt.remove(or),or=new Ut,pp=[];let i=d.pads.length?zn("castle"):0,e=12893616,t=i>=7?14198842:3826368,n=i>=4?14198842:10130827,s=new Vn;s.add("stone",oe(11.5,12,1.2,28),10130570,0,.6);let r=15,o=5.5+i*.25;for(let[c,l,h]of[[0,-r/2,0],[0,r/2,0],[-r/2,0,Math.PI/2],[r/2,0,Math.PI/2]]){s.add("stone",X(r,o,1.5),e,c,o/2+1,l,0,h);for(let u=-3;u<=3;u++)s.add("stone",X(1,1.1,1.6),e,c+(h?0:u*2.1),o+1.55,l+(h?u*2.1:0),0,h);s.add("plain",X(r,.3,1.7),n,c,o+.95,l,0,h)}s.add("wood",X(3.6,3.8,.45),6965802,0,2.9,r/2+.6),s.add("metal",X(3.4,.15,.1),4473924,0,2,r/2+.86).add("metal",X(3.4,.15,.1),4473924,0,3.6,r/2+.86);let a=12+i*.6;s.add("stone",X(7.2,a,7.2),13683132,0,a/2+1).add("roof",lt(5.8,5.5,4),t,0,a+3.75,0,0,Math.PI/4).add("plain",X(7.5,.4,7.5),n,0,a+1);for(let c=0;c<4;c++){let l=c*Math.PI/2;s.add("stone",X(1.2,1.2,1.2),13683132,Math.cos(l)*3.6,a+1.6,Math.sin(l)*3.6)}for(let[c,l]of[[-r/2,-r/2],[r/2,-r/2],[-r/2,r/2],[r/2,r/2]]){let h=o+4.5+i*.3;s.add("stone",oe(2.2,2.5,h,14),e,c,h/2+1,l).add("plain",oe(2.55,2.55,.5,14),n,c,h+1.2,l).add("roof",lt(2.9,4.4,14),t,c,h+3.6,l);for(let m=0;m<6;m++){let f=m/6*6.28;s.add("stone",X(.7,.8,.7),e,c+Math.cos(f)*2.3,h+1.75,l+Math.sin(f)*2.3)}let u=new _e(X(.08,1.3,2),new Rt({color:3105488,roughness:.6}));u.position.set(c,h+6.6,l+1),u.castShadow=!0;let p=new _e(oe(.06,.06,2.6,4),Ki);p.position.set(c,h+6.1,l),or.add(u),or.add(p),pp.push(u)}for(let c of[-4.2,4.2])s.add("plain",X(1.7,3.4,.12),3105488,c,o-.4,r/2+.8).add("plain",X(1.7,.3,.14),16765498,c,o+1.2,r/2+.81);or.add(s.group());for(let[c,l,h,u]of[[-1.8,a-2,3.62,0],[1.8,a-2,3.62,0],[-1.8,a-5,3.62,0],[1.8,a-5,3.62,0],[3.62,a-3,0,Math.PI/2],[-3.62,a-3,0,Math.PI/2]]){let p=new _e(X(.8,1.4,.1),bh);p.position.set(c,l,h),p.rotation.y=u,or.add(p)}yt.add(or)}var fc=320,re={};function ax(){let i=[[0,0],[.18,.1],[.42,.55],[.6,1.15],[.66,1.6],[.56,1.92],[.32,2.06],[0,2.1]].map(n=>new le(n[0],n[1])),e=new Qo(i,16);e.translate(0,.35,0);let t=new Nt;t.g.push(yp(e,16777215));for(let n of[.8,1.1,1.45])t.add(new dn(.6-(1.5-n)*.28,.03,4,16),11579568,0,n,0,Math.PI/2);return t.geo()}function _S(){let i=new Nt;for(let e of[-1,1])i.add(nt(.2,1),16777215,.5,1.72,e*.24).add(nt(.1,1),1118481,.67,1.7,e*.22).add(nt(.035,0),16777215,.74,1.76,e*.19).add(X(.09,.09,.4),3805696,.62,1.99,e*.25,e*.55,0,0);i.add(new dn(.17,.035,4,10,Math.PI),3805696,.62,1.3,0,0,Math.PI/2,0);for(let e=-1;e<=1;e++)i.add(lt(.17,1,5),e===0?5025838:4102696,0,2.75,e*.18,e*.45,0,e*.2);return i.geo()}function mt(i,e,t,n=!0){let s=new Ai(i,e,t);return s.count=0,s.castShadow=n&&Mh.shadow>0,s.frustumCulled=!1,s.instanceMatrix.setUsage(Mg),yt.add(s),s}function Gr(i,e){return i.instanceColor=new _s(new Float32Array(e*3),3),i}var vh=[],yh=[];function MS(){let i=new Rt({color:16777215,roughness:.5});re.body=Gr(mt(ax(),i,fc),fc),re.face=mt(_S(),Ls,fc,!1),re.leg=mt(new Nt().add(new Zn(.1,.35,2,6),9058826,0,-.25,0).geo(),Ls,fc*2),re.helmet=mt(new Nt().add(nt(.62,1),9411240,0,0,0,0,0,0,1,.55,1).add(lt(.12,.5,5),13686494,0,.45,0).geo(),co,120),re.shield=mt(new Nt().add(nt(.7,1),12093770,0,0,0,0,0,0,.35,1,.85).add(nt(.1,0),6965790,.22,.25,.2).add(nt(.1,0),6965790,.22,-.2,-.25).geo(),Ki,120),re.rotor=mt(new Nt().add(oe(.05,.05,.5,4),5592405,0,.25,0).add(X(2.6,.06,.28),6079034,0,.52,0).add(X(.28,.06,2.6),6079034,0,.52,0).geo(),Ki,120,!1),re.crown=mt((()=>{let t=new Nt;t.add(oe(.55,.5,.35,10),16765498,0,0,0);for(let n=0;n<6;n++){let s=n/6*Math.PI*2;t.add(lt(.14,.45,4),16765498,Math.cos(s)*.5,.35,Math.sin(s)*.5)}return t.add(nt(.12,0),14688288,.52,.05,0),t.geo()})(),co,20),re.bomb=mt(new Nt().add(nt(.45,1),2236962,0,0,0).add(oe(.04,.04,.35,4),9071162,0,.5,0).geo(),Ls,80),re.mini=Gr(mt(ax(),i,160),160),re.ram=mt(new Nt().add(oe(.32,.36,3.2,8),6965802,0,0,0,0,0,Math.PI/2).add(oe(.4,.4,.35,8),3816e3,1.55,0,0,0,0,Math.PI/2).add(X(.2,.9,.2),5913122,-.6,-.5,.3).add(X(.2,.9,.2),5913122,-.6,-.5,-.3).geo(),Ki,60);let e=new Fn(1,1);re.barBg=mt(e,new at({color:1118481,transparent:!0,opacity:.75,depthWrite:!1,toneMapped:!1}),400,!1),re.barBg.renderOrder=8,re.barFg=Gr(mt(e,new at({color:16777215,depthWrite:!1,toneMapped:!1}),400,!1),400),re.barFg.renderOrder=9,re.coin=mt(new Ci(.42,.42,.12,16).rotateX(Math.PI/2),new Rt({color:16762938,metalness:.9,roughness:.22,emissive:6963200,emissiveIntensity:.7}),500),re.arrow=mt(new Nt().add(oe(.05,.05,1.5,4),13215339,0,0,0,0,0,Math.PI/2).add(lt(.12,.3,4),13421772,.85,0,0,0,0,-Math.PI/2).add(X(.3,.02,.22),16777215,-.65,0,0).geo(),Ki,400,!1),re.orb=Gr(mt(nt(1,1),new at({color:16777215,toneMapped:!1,transparent:!0,blending:bn,depthWrite:!1,fog:!1}),700,!1),700),re.shell=mt(nt(1,1),new Rt({color:2236962,roughness:.4,metalness:.5}),80),re.rocket=mt(new Nt().add(oe(.18,.18,1.2,8),14540253,0,0,0,0,0,Math.PI/2).add(lt(.18,.4,8),14694954,.8,0,0,0,0,-Math.PI/2).add(X(.3,.4,.04),14694954,-.5,0,0).add(X(.3,.04,.4),14694954,-.5,0,0).geo(),Ki,120,!1),re.seed=mt(nt(.3,1),new Rt({color:8048714,emissive:2787856,emissiveIntensity:.8,roughness:.4}),200,!1),re.part=Gr(mt(X(1,1,1),new at({color:16777215,toneMapped:!1}),1e3,!1),1e3),re.chunk=Gr(mt(new Ci(.35,.28,.5,7),new Rt({color:16777215,roughness:.5}),360),360),re.splat=Gr(mt(new oi(1,12).rotateX(-Math.PI/2),new at({color:16777215,transparent:!0,opacity:.75,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}),220,!1),220),re.splat.renderOrder=3;for(let t=0;t<28;t++){let n=new _e(new Wi(.85,1,48).rotateX(-Math.PI/2),new at({color:16777215,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1,blending:bn,side:on}));n.visible=!1,yt.add(n),vh.push({m:n,life:0})}for(let t=0;t<40;t++){let n=new _e(oe(1,1,1,6).translate(0,.5,0).rotateZ(-Math.PI/2),new at({color:16777215,transparent:!0,opacity:1,depthWrite:!1,toneMapped:!1,blending:bn,fog:!1}));n.visible=!1,yt.add(n),yh.push({m:n,life:0})}}var pc=[];function bS(){for(let i=0;i<24;i++){let e=new Ut,t=new _e(new Wi(.94,1,48).rotateX(-Math.PI/2),new at({color:16722474,transparent:!0,opacity:.9,depthWrite:!1,toneMapped:!1})),n=new _e(new oi(1,48).rotateX(-Math.PI/2),new at({color:16726570,transparent:!0,opacity:.32,depthWrite:!1,toneMapped:!1})),s=new _e(new Fn(1,1).rotateX(-Math.PI/2).translate(.5,0,0),new at({color:16722474,transparent:!0,opacity:.35,depthWrite:!1,toneMapped:!1}));e.add(t,n,s),e.visible=!1,yt.add(e),pc.push({g:e,outer:t,fill:n,line:s})}}function SS(){let i=0;for(let e of d.tele){if(i>=pc.length)break;let t=pc[i++],n=Math.max(0,Math.min(1,e.t/e.T));t.g.visible=!0,t.g.position.set(e.x,.14,e.z),e.k==="line"?(t.outer.visible=t.fill.visible=!1,t.line.visible=!0,t.g.rotation.y=-e.a,t.line.scale.set(e.len,1,e.w),t.line.material.opacity=.2+n*.4):(t.line.visible=!1,t.outer.visible=t.fill.visible=!0,t.g.rotation.y=0,t.outer.scale.setScalar(e.r),t.fill.scale.setScalar(Math.max(.01,e.r*n)),t.fill.material.opacity=.25+n*.25)}for(;i<pc.length;i++)pc[i].g.visible=!1}var cp=[],lp;function wS(i){for(lp||(lp=new cn(.7,0));cp.length<d.loot.length;){let e=new Ut,t=new _e(lp,Is(16777215,1.2));t.castShadow=!0;let n=new _e(oe(.5,.7,16,10,!0),new at({color:16777215,transparent:!0,opacity:.25,blending:bn,depthWrite:!1,toneMapped:!1}));n.position.y=8,e.add(t,n),e.userData={gem:t,beam:n},yt.add(e),cp.push(e)}cp.forEach((e,t)=>{let n=d.loot[t];if(e.visible=!!n,!n)return;let s=Ln[n.it.r].hex;e.userData.gem.material.color.set(s),e.userData.gem.material.emissive.set(s),e.userData.beam.material.color.set(s),e.userData.beam.visible=n.it.r>=1,e.position.set(n.x,1.3+Math.sin(i*3+t)*.3,n.z),e.userData.gem.rotation.y=i*2,e.userData.beam.scale.set(1,n.it.r>=3?1.4:.8,1)})}var Gn,mp=[],hr,gp="",bp="",lr;function TS(){Gn=new Ut,yt.add(Gn),wh(),lr=new _e(new Wi(2.2,3,40).rotateX(-Math.PI/2),new at({color:16738858,transparent:!0,opacity:.5,blending:bn,depthWrite:!1,toneMapped:!1})),lr.visible=!1,yt.add(lr)}function ES(i){return i>=10?{body:16177018,mane:16777215,legs:15779936,horn:!0,armor:0}:i>=7?{body:5913122,mane:2759182,legs:4861466,armor:10134706}:i>=4?{body:15921128,mane:14209732,legs:15130836}:{body:9132587,mane:2758152,legs:7029795}}function AS(i){let e=new Nt;switch(i){case 0:e.add(new dn(.9,.07,4,12,Math.PI),8014362,.2,0,0,Math.PI/2,0,-Math.PI/2).add(oe(.015,.015,1.8,3),15658734,.2,0,0,Math.PI/2);break;case 1:e.add(X(1.4,.15,.15),6961682,.5).add(X(.1,.1,1.4),4473924,1.1).add(X(.4,.25,.12),6961682,-.1,-.15);break;case 2:e.add(oe(.07,.07,2.2,6),3355443,.9,.05,0,0,0,Math.PI/2).add(X(1.1,.2,.16),6961682,-.1);break;case 3:for(let t of[-.35,.35])e.add(X(.7,.14,.12),3355443,.5,0,t).add(X(.18,.35,.12),6961682,.15,-.18,t);break;case 4:e.add(oe(.08,.08,1.5,6),2763306,.8,.05,.08,0,0,Math.PI/2).add(oe(.08,.08,1.5,6),2763306,.8,.05,-.08,0,0,Math.PI/2).add(X(1,.24,.3),8014362,-.1);break;case 5:{for(let t=0;t<6;t++){let n=t/6*Math.PI*2;e.add(oe(.05,.05,1.6,5),3815994,.9,Math.cos(n)*.16,Math.sin(n)*.16,0,0,Math.PI/2)}e.add(oe(.3,.3,.8,10),5594214,0,0,0,0,0,Math.PI/2).add(X(.4,.4,.4),13672506,-.3,-.35);break}case 6:e.add(oe(.28,.28,2.2,10),4876858,.4,0,0,0,0,Math.PI/2).add(oe(.32,.32,.2,10),2767394,1.5,0,0,0,0,Math.PI/2).add(lt(.15,.4,6),14694954,1.6,0,0,0,0,-Math.PI/2);break;default:e.add(X(1.8,.3,.3),15398655,.6).add(oe(.12,.12,.6,8),6289151,1.6,0,0,0,0,Math.PI/2).add(X(.6,.15,.35),6289151,.4,.2)}return e.geo()}var mh=[],_h=!1,fx=()=>"m"+zn("stable")+(d.S.mount||"horse")+(d.S.skin||"blue");function wh(){for(;Gn.children.length;)Gn.remove(Gn.children[0]);mp=[],mh=[],_h=!1;let i=d.pads.length?zn("stable"):0,e=ts[d.S.skin]||ts.blue,t=d.S.mount||"horse",n=new Nt,s=0,r;if(t==="horse"){let c=ES(i);n.add(new Zn(.85,2.2,6,12),c.body,0,2.2,0,0,0,Math.PI/2),n.add(new Zn(.4,1.2,4,8),c.body,1.55,3.2,0,0,0,-.55).add(new Zn(.33,.9,4,8),c.body,2.3,3.95,0,0,0,-1.3),n.add(X(.22,1.5,.18),c.mane,1.3,3.45,0,0,0,-.55).add(new Zn(.15,.9,3,6),c.mane,-1.85,2.2,0,0,0,.6),n.add(nt(.08,0),1118481,2.45,4.1,.28).add(nt(.08,0),1118481,2.45,4.1,-.28).add(lt(.1,.35,4),c.mane,2.05,4.45,.18).add(lt(.1,.35,4),c.mane,2.05,4.45,-.18),c.horn&&n.add(lt(.12,.9,6),16777215,2.5,4.55,0,0,0,-.6),c.armor&&n.add(X(1.8,1,1.85),c.armor,.1,2.5,0).add(X(.7,.5,.65),c.armor,2.25,4,0,0,0,-.25),n.add(X(1.4,.3,1.9),e.cape,0,3.1,0).add(X(1.4,.08,1.95),16765498,0,2.97,0),r={c:c.legs,len:1.7,pos:[[1.1,.4],[1.1,-.4],[-1.1,.4],[-1.1,-.4]],y:1.85}}else{let c=nx(t,n);s=c.dy,r=c.legs,c.wings&&(mh=[ap(c.wings,1),ap(c.wings,-1)]),_h=!!c.fly}n.add(X(.7,1.2,.8),e.body,0,3.9+s,0).add(X(.25,1.2,1.1),e.cape,-.45,3.75+s,0),n.add(nt(.38,1),1578e4,.05,4.8+s,0).add(nt(.42,1),d.S.skin==="golden"||e.golden?16765498:13159636,0,4.95+s,0,0,0,0,1,.7,1).add(X(.5,.25,.12),e.cape,-.2,5.35+s,0,0,0,.4),n.add(X(.3,.8,.25),e.body,.1,3.2+s,.45).add(X(.3,.8,.25),e.body,.1,3.2+s,-.45),Gn.add(n.mesh(Ls));let o=r.r||.16,a=new Nt().add(oe(o,o*.75,r.len,7),r.c,0,-r.len/2,0).add(oe(o+.01,o+.02,.22,7),2759182,0,-r.len,0).geo();for(let[c,l]of r.pos){let h=new Ut;h.position.set(c,r.y,l);let u=new _e(a,Ls);u.castShadow=!0,h.add(u),Gn.add(h),mp.push(h)}for(let c of mh)Gn.add(c);hr=new Ut,hr.position.set(.2,4.15+s,0),Gn.add(hr),gp="",bp=fx()}function CS(){let i=vi(),e="w"+i.tier;if(e!==gp){for(gp=e;hr.children.length;)hr.remove(hr.children[0]);let t=new _e(AS(i.tier),i.tier===7?Ls:Ki);t.castShadow=!0,hr.add(t)}}var dh=[],xp="";function RS(i){let e=fi[i],t=new Nt;return t.add(new Zn(.42,.7,3,8),e.col,0,1.05,0).add(X(.9,.18,.9),5913114,0,.85,0).add(nt(.34,1),1578e4,0,1.95,0),i===2?t.add(nt(.4,1),12107980,0,2.05,0,0,0,0,1,.9,1).add(X(.1,.9,.7),9083568,.3,1.2,.5).add(X(1.2,.08,.08),14540253,.7,1.3,-.4):i===0?t.add(lt(.4,.45,8),10134706,0,2.3,0).add(oe(.04,.04,2.6,4),8014362,.4,1.6,-.4,0,0,-.3).add(lt(.1,.35,4),14540253,.82,2.8,-.4,0,0,-.3):i===1?t.add(lt(.42,.5,8),3041850,0,2.3,0).add(new dn(.55,.05,3,8,Math.PI),8014362,.5,1.4,-.3,Math.PI/2,0,-Math.PI/2):i===3?t.add(oe(.45,.45,.12,10),2763306,0,2.2,0).add(oe(.3,.3,.3,10),2763306,0,2.35,0).add(oe(.05,.05,1.8,5),3355443,.6,1.4,-.35,0,0,Math.PI/2):t.add(nt(.38,1),3820090,0,2.1,0,0,0,0,1,.7,1).add(X(1.6,.14,.14),2236962,.7,1.4,-.35),t.geo()}function PS(){let i=yi(),e=i.tier+":"+d.soldiers.length;if(e!==xp){xp=e;for(let n of dh)yt.remove(n);dh.length=0;let t=RS(i.tier);for(let n=0;n<d.soldiers.length;n++){let s=new _e(t,Ls);s.castShadow=Mh.shadow>0,yt.add(s),dh.push(s)}}d.soldiers.forEach((t,n)=>{let s=dh[n];if(!s||(s.visible=!t.dead,t.dead))return;let r=t.moving?Math.abs(Math.sin(t.anim*12))*.25:0;s.position.set(t.x,r-fp(t.x,t.z)*1.1,t.z),s.scale.setScalar(1.3),s.rotation.set(0,-t.face,t.moving?Math.sin(t.anim*12)*.08:t.atk>0?-.25:0)})}var tt=null,IS=i=>i>=10?3:i>=7?2:i>=4?1:0;function ox(i,e){let t=new Vn,n=Ot*pi+.6,s=i===3?15919832:i?12103842:9071170,r=i?"stone":"wood",o=i===3?15251514:3826368;if(e){for(let a of[-1,1])t.add(r,oe(1.5,1.75,6.6,10),s,a*3,3.3,0).add("roof",lt(2,2.5,10),o,a*3,7.85,0).add("plain",oe(1.6,1.6,.3,10),i===3?15251514:9078140,a*3,6.6,0);return t.add(r,X(4.6,1.8,1.8),s,0,5.5,0).add("wood",X(1.75,4.6,.3),5913122,-.92,2.3,.25).add("wood",X(1.75,4.6,.3),5913122,.92,2.3,.25).add("metal",X(3.7,.2,.4),3816e3,0,1.4,.25).add("metal",X(3.7,.2,.4),3816e3,0,3.4,.25),i===3&&t.add("plain",X(1.2,1.7,.1),3105488,0,5.4,.92).add("plain",X(1.2,.25,.12),15251514,0,6.3,.93),t.geos()}if(i===0){for(let c=0;c<9;c++){let l=(c-4)*(n/9),h=3.5+c*7%3*.35;t.add("wood",oe(.4,.44,h,7),9071170,l,h/2,0).add("wood",lt(.4,.85,7),8018486,l,h+.42,0)}t.add("wood",X(n,.32,.3),6965802,0,1.2,-.48).add("wood",X(n,.32,.3),6965802,0,2.8,-.48)}else{t.add("stone",X(n,4.2,1.7),s,0,2.1,0);for(let a=0;a<4;a++)t.add("stone",X(1.15,1,1.8),s,(a-1.5)*n/4,4.7,0);if(t.add("plain",X(n,.25,1.85),i===3?15251514:9078140,0,4.2,0),i>=2){for(let a=0;a<7;a++)t.add("metal",lt(.17,1,5),4868690,(a-3)*n/7,1.7,1.3,Math.PI/2,0,0);t.add("metal",X(n,.28,.1),4868690,0,3.2,.88).add("metal",X(n,.28,.1),4868690,0,1,.88)}i===3&&t.add("plain",X(1.2,2,.08),3105488,0,2.6,.9).add("plain",X(1.2,.25,.09),15251514,0,3.55,.91)}return t.geos()}function DS(){tt={style:-1,wall:[],gate:[],segM:[]};for(let n of d.def?d.def.segs:[])tt.segM.push(Sh(n.x,0,n.z,0,Math.PI/2-n.a,0,1));let i=new Vn;for(let n=0;n<7;n++)i.add("rockF",Vt(.7+Pe()*.6,0,.3,n),9078140,(Pe()-.5)*6,.25,(Pe()-.5)*1.6);i.add("wood",oe(.3,.35,3.4,6),6965802,-1,.35,.6,0,.4,Math.PI/2).add("wood",oe(.3,.35,2.6,6),6965802,1.6,.35,-.5,0,-.7,Math.PI/2),tt.rubble=Object.entries(i.geos()).map(([n,s])=>mt(s,ks[n],28));let e=new Vn;e.add("wood",X(2.5,.22,2.5),5913122,0,.08,0).add("metal",X(.3,.26,.3),3816e3,1.1,.1,1.1).add("metal",X(.3,.26,.3),3816e3,-1.1,.1,1.1).add("metal",X(.3,.26,.3),3816e3,1.1,.1,-1.1).add("metal",X(.3,.26,.3),3816e3,-1.1,.1,-1.1),tt.trapBase=Object.entries(e.geos()).map(([n,s])=>mt(s,ks[n],40,!1)),tt.trapPlate=mt(new Nt().add(X(2,.16,2),10123850,0,0,0).add(X(1.6,.05,.12),14202954,0,.1,0).add(X(.12,.05,1.6),14202954,0,.1,0).geo(),Ki,40);let t=new Nt;for(let n=0;n<5;n++)t.add(new dn(.42,.06,5,12),12106948,0,n*.2,0,Math.PI/2);tt.trapCoil=mt(t.geo(),co,40,!1),tt.bomb=mt(new Nt().add(new bs(.75,12,6,0,Math.PI*2,0,Math.PI/2),2763312,0,0,0).add(new dn(.72,.07,5,16),6974064,0,.05,0,Math.PI/2).add(oe(.08,.08,.3,5),9071162,0,.8,0).geo(),co,20,!1),tt.bombLight=mt(nt(.13,1),new at({color:new ye(4,.4,.2),toneMapped:!1}),20,!1),tt.crater=mt(new oi(1.6,14).rotateX(-Math.PI/2),new at({color:1709072,transparent:!0,opacity:.6,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}),20,!1)}function px(i){for(let e of tt.wall.concat(tt.gate))yt.remove(e);tt.wall=[],tt.gate=[],tt.style=i,!(i<0)&&(tt.wall=Object.entries(ox(i,!1)).map(([e,t])=>mt(t,ks[e],28)),tt.gate=Object.entries(ox(i,!0)).map(([e,t])=>mt(t,ks[e],6)))}function LS(i){if(!tt||!d.def)return;let e=Os(),t=e?IS(e):-1;t!==tt.style&&px(t);let n=0,s=0,r=0;t>=0&&d.def.segs.forEach((f,v)=>{let g=tt.segM[v];if(f.dead){for(let _ of tt.rubble)_.setMatrixAt(r,g);r++;return}let x=f.hitT<.15?(Math.random()-.5)*.25:0;if(tn.copy(g),x&&(tn.elements[12]+=x),f.gate){for(let _ of tt.gate)_.setMatrixAt(s,tn);s++}else{for(let _ of tt.wall)_.setMatrixAt(n,tn);n++}});for(let f of tt.wall)gt(f,n);for(let f of tt.gate)gt(f,s);for(let f of tt.rubble)gt(f,r);let o=ia(),a=d.def.traps,c=0;for(let f=0;f<Math.min(o.n,a.length);f++){let v=a[f],g=v.pop>0?Math.sin(Math.min(1,(.6-v.pop)/.6)*Math.PI):0;for(let x of tt.trapBase)fn(x,c,v.x,0,v.z,f,1);fn(tt.trapPlate,c,v.x,.25+g*1.9,v.z,f+g*2,1),fn(tt.trapCoil,c,v.x,.15,v.z,0,1,.35+g*9),c++}for(let f of tt.trapBase)gt(f,c);gt(tt.trapPlate,c),gt(tt.trapCoil,c);let l=_r(),h=d.def.bombs,u=0,p=0,m=0;for(let f=0;f<Math.min(l.n,h.length);f++){let v=h[f];v.armed?(fn(tt.bomb,u++,v.x,0,v.z,f,1),Math.sin(i*6+f)>.2&&fn(tt.bombLight,p++,v.x,.95,v.z,0,1)):fn(tt.crater,m++,v.x,.06,v.z,f,1)}gt(tt.bomb,u),gt(tt.bombLight,p),gt(tt.crater,m)}function kS(i){let e=Qn[i.tt],t=new Vn;t.add("stone",oe(2.6,3,1,12),9078140,0,.5).add("stone",oe(2.05,2.45,2.2,12),10130570,0,2);for(let s=0;s<6;s++){let r=s/6*6.28;t.add("stone",X(.9,.6+s%3*.7,.8),10130570,Math.cos(r)*1.9,3.2,Math.sin(r)*1.9,0,-r)}for(let s=0;s<8;s++){let r=s*.8+.3,o=3.4+s%3*.8;t.add("rockF",Vt(.5+s%3*.25,0,.3,s),10130570,Math.cos(r)*o,.3,Math.sin(r)*o)}t.add("roof",lt(2.2,2,8),e.col,3.2,.7,-1.5,.9,.4,.5).add("wood",X(3,.25,.3),4862496,-2.5,.25,2.2,0,.6);let n=t.group();return n.position.set(i.x,0,i.z),{g:n,tur:null,ruin:!0}}var gc=new Map;function Sp(i){return i=Math.floor(i),i<1e4?""+i:i<1e6?(i/1e3).toFixed(i<1e5?1:0)+"K":i<1e9?(i/1e6).toFixed(i<1e7?2:1)+"M":(i/1e9).toFixed(2)+"B"}function zS(i,e){let t=i.canvas,n=t.getContext("2d"),s=t.width;n.clearRect(0,0,s,s);let r=e.l>=Xn(e),o=cs(e),a=d.S.coins>=o-e.paid&&!r,c=26,l=10,h=n.createLinearGradient(0,0,0,s);if(h.addColorStop(0,r?"rgba(110,80,10,.7)":a?"rgba(30,70,20,.72)":"rgba(14,18,30,.66)"),h.addColorStop(1,r?"rgba(60,40,0,.7)":a?"rgba(10,40,8,.72)":"rgba(6,8,16,.66)"),n.beginPath(),n.roundRect(l,l,s-l*2,s-l*2,c),n.fillStyle=h,n.fill(),n.lineWidth=7,n.setLineDash(r?[]:[26,14]),n.strokeStyle=r?"#ffd23a":a?"#a6ff6a":"rgba(255,255,255,.85)",n.stroke(),n.setLineDash([]),e.paid>0&&!r){let f=e.paid/o;n.save(),n.beginPath(),n.roundRect(l,l,s-l*2,s-l*2,c),n.clip(),n.fillStyle="rgba(255,210,60,.38)",n.fillRect(l,l+(s-l*2)*(1-f),s,s),n.restore()}let u=e.kind==="tower"?Qn[e.tt].icon:Mo[e.kind].icon;n.textAlign="center",n.textBaseline="middle",n.font="66px sans-serif",n.fillText(u,s/2,s*.36),n.font="900 46px system-ui,sans-serif",n.lineWidth=8,n.strokeStyle="rgba(0,0,0,.65)";let p=r?"MAX":e.kind==="king"?"FIGHT":Sp(o-e.paid),m=!r&&e.kind!=="king";if(n.fillStyle=r?"#ffd23a":"#ffffff",n.strokeText(p,s/2+(m?18:0),s*.72),n.fillText(p,s/2+(m?18:0),s*.72),m){let f=n.measureText(p).width,v=s/2+18-f/2-26,g=n.createRadialGradient(v-5,s*.72-5,2,v,s*.72,18);g.addColorStop(0,"#fff3a8"),g.addColorStop(1,"#e8a01a"),n.fillStyle=g,n.beginPath(),n.arc(v,s*.72,17,0,7),n.fill(),n.strokeStyle="#8a5a05",n.lineWidth=3,n.stroke()}e.l>0&&e.kind!=="expand"&&(n.font="800 26px system-ui,sans-serif",n.fillStyle="#ffe27a",n.textAlign="left",n.fillText("Lv"+(e.kind==="armory"?e.l+1:e.l),l+14,l+24)),i.tex.needsUpdate=!0}function US(i){let e=gc.get(i.id);if(e)return e;let t=document.createElement("canvas");t.width=t.height=192;let n=new Ha(t);n.colorSpace=_n,n.anisotropy=4;let s=new _e(new Fn(6.6,6.6),new at({map:n,transparent:!0,depthWrite:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-2}));return s.rotation.x=-Math.PI/2,s.position.set(i.dx,.1,i.dz),s.renderOrder=2,yt.add(s),e={decal:s,canvas:t,tex:n,key:"",bkey:"",build:null},gc.set(i.id,e),e}function NS(i){let e=Qn[i.tt],t=i.l,n=5.2+t*.35,s=t>=10,r=new Vn,o=ns[d.S.tskin]||ns.classic,a=d.S.tskin==="dark"?6972528:t>=7?13814975:12235686,c=t>=4?14198842:9407104,l=o.roof||(s?15251514:e.col);r.add("stone",oe(2.6,3,1,12),10130570,0,.5).add("stone",oe(2.05,2.45,n,14),a,0,n/2+.5).add("plain",oe(2.5,2.5,.35,14),c,0,n+.6);for(let v=0;v<8;v++){let g=v/8*Math.PI*2;r.add("stone",X(.75,.85,.7),a,Math.cos(g)*2.15,n+1.2,Math.sin(g)*2.15,0,-g)}r.add("wood",X(.3,1.1,.8),4862496,0,1.05,2.25).add("plain",X(.22,.8,.5),1709586,0,n*.62,2.07).add("plain",X(.22,.8,.5),1709586,0,n*.62,-2.07),t>=4&&r.add("plain",X(.1,2.2,1.4),e.col,2.45,n*.6,0).add("plain",X(.12,.2,1.45),16765498,2.47,n*.6+1.1,0),t>=7&&r.add("stone",oe(3,3.2,.8,14),c,0,1.3).add("plain",X(.1,2.2,1.4),e.col,-2.45,n*.6,0);let h=r.group(),u=new Ut;u.position.y=n+1.2;let p=new Vn,m=null;switch(i.tt){case"archer":p.add("wood",oe(1.8,1.8,.35,12),9071170,0,.1).add("wood",X(2.2,.25,.25),6961682,.4,.8).add("plain",new dn(1,.08,4,12,Math.PI),5909002,1.1,.8,0,Math.PI/2,0,-Math.PI/2);for(let v=0;v<4;v++){let g=v*Math.PI/2+.78;p.add("wood",oe(.1,.1,2.2,5),6965802,Math.cos(g)*1.5,1.2,Math.sin(g)*1.5)}p.add("roof",lt(2.4,2.2,8),l,0,3.3);break;case"cannon":p.add("wood",X(1.9,.8,1.7),6965802,0,.4).add("metal",oe(.45,.62,2.7,12),s?14198826:2830136,1.1,1,0,0,0,Math.PI/2-.1).add("metal",oe(.56,.56,.3,12),1710618,2.45,1.12,0,0,0,Math.PI/2);break;case"frost":m=new _e(new cn(1.2,0),Is(8381695,1.2)),m.scale.set(1,1.7,1),m.position.y=2.2,p.add("stone",oe(1.2,1.5,.5,8),10469596,0,.2);for(let v=0;v<4;v++){let g=v*1.57;p.add("crys",new cn(.35,0),10479871,Math.cos(g)*1.2,.8,Math.sin(g)*1.2,0,0,0,.7,1.5,.7)}break;case"flame":p.add("metal",oe(1.4,.9,1,12),s?14198826:3815994,0,.5),m=new _e(lt(1,2.2,8),Is(16738842,2)),m.position.y=1.9;break;case"tesla":for(let v=0;v<4;v++)p.add("metal",new dn(.75-v*.1,.12,6,14),13138490,0,.4+v*.5,0,Math.PI/2);p.add("wood",oe(.3,.3,2.4,8),8018490,0,1.2),m=new _e(nt(.7,1),Is(16773754,2)),m.position.y=2.8;break;case"mortar":p.add("wood",oe(1.5,1.7,.6,10),5917242,0,.3).add("metal",oe(.9,1.1,1.8,12),s?14198826:3815994,.4,1.3,0,0,0,-.5);break;case"laser":p.add("metal",oe(1.3,1.5,.5,10),14344168,0,.25).add("metal",X(.4,1.4,.4),14344168,0,1),m=new _e(new cn(.9,0),Is(16730808,1.8)),m.scale.set(1.6,.8,.8),m.position.set(.6,1.9,0);break;case"missile":p.add("metal",X(1.6,1.2,1.8),s?14198826:9082020,.2,.8);for(let v of[-.5,0,.5])p.add("metal",oe(.22,.22,1.9,8),3817288,.6,1,v,0,0,Math.PI/2-.3);break}Object.keys(p.g).length&&u.add(p.group()),m&&(m.castShadow=!0,u.add(m));let f=new Ut;return f.add(h),f.add(u),f.position.set(i.x,0,i.z),{g:f,tur:u,glow:m}}function gh(i,e,t,n,s,r,o=0,a=0){i.add("stone",X(e,1.2,t),11051414,o,.6,a).add("plain",X(e-.1,n-1.2,t-.1),s,o,1.2+(n-1.2)/2,a);for(let c of[-1,1])i.add("wood",X(.25,n-1.2,.25),5913122,o+c*(e/2-.05),1.2+(n-1.2)/2,a+t/2),i.add("wood",X(.25,n-1.2,.25),5913122,o+c*(e/2-.05),1.2+(n-1.2)/2,a-t/2);i.add("wood",X(e+.1,.25,t+.1),5913122,o,n,a).add("wood",X(e+.1,.22,.22),5913122,o,1.25,a+t/2+.02),i.add("roof",lt(Math.max(e,t)*.78,2.6,4),r,o,n+1.3,a,0,Math.PI/4,0,e/Math.max(e,t)*1.05,1,t/Math.max(e,t)*1.05)}function FS(i,e){for(let[t,n,s]of e){let r=new _e(X(.7,.9,.08),bh);r.position.set(t,n,s),i.add(r)}}function BS(i){let e=i.l,t=new Vn,n=null,s=null,r=[];switch(i.kind){case"mine":{t.add("rockF",Vt(3.4,1,.22,3,.7),9078140,0,1.2,-.5).add("plain",X(2.4,2.4,.4),1709586,0,1.3,2.6),t.add("wood",X(.35,2.9,.35),6964259,-1.35,1.45,2.8).add("wood",X(.35,2.9,.35),6964259,1.35,1.45,2.8).add("wood",X(3.2,.38,.45),6964259,0,2.9,2.8),t.add("metal",X(.12,.08,4),6974058,-.5,.05,4.2).add("metal",X(.12,.08,4),6974058,.5,.05,4.2).add("wood",X(1.5,.9,1.1),5917242,0,.75,4.6).add("metal",nt(.65,0),16762938,0,1.25,4.6,0,0,0,1,.5,.8);for(let a=0;a<Math.min(e,10);a++){let c=a*1.7,l=3.6+a%2*.6;t.add("metal",nt(.42+a*.03,0),16762938,Math.cos(c)*l,.3,Math.sin(c)*l*.6-.5)}break}case"armory":gh(t,6,4.6,4,15260864,11022890),t.add("wood",X(1.4,2.2,.15),4862496,0,2.3,2.35),t.add("metal",X(2.2,.28,.28),3355443,0,3.4,2.45,0,0,.6).add("metal",X(2.2,.28,.28),3355443,0,3.4,2.45,0,0,-.6),r.push([-2,2.6,2.33],[2,2.6,2.33]),e>=10&&t.add("plain",X(6.3,.25,4.9),14857018,0,4.05),e>=25&&gh(t,2.6,2.6,5.5,15260864,11022890,3.6,-1.6);break;case"barracks":gh(t,7.5,4.2,3.6,14207144,3826368),t.add("wood",X(1.4,2,.15),3810324,0,2.2,2.15),r.push([-2.4,2.4,2.13],[2.4,2.4,2.13]);for(let a=0;a<Math.min(5,Math.ceil(e/6));a++)t.add("wood",oe(.06,.06,4,4),5913114,-3+a*1.5,2,2.8).add("plain",X(.05,.8,1.1),3105488,-3+a*1.5,3.5,3.35);break;case"stable":t.add("wood",X(6.4,3.8,4.6),11026478,0,1.9).add("roof",lt(4.6,2.4,4),5913130,0,4.9,0,0,Math.PI/4,0,1,1,.8),t.add("plain",X(2.2,2.6,.15),15921128,0,1.3,2.32).add("plain",X(2.2,.2,.2),11026478,0,1.3,2.36,0,0,.85).add("plain",X(2.2,.2,.2),11026478,0,1.3,2.36,0,0,-.85);for(let a=0;a<6;a++)t.add("wood",X(.2,1.2,.2),9071162,-3.6+a*1.45,.6,3.8);t.add("wood",X(7.5,.15,.15),9071162,0,1,3.8);break;case"smith":t.add("stone",X(5.2,3,4.2),10130570,0,1.5).add("wood",X(5.6,.4,4.6),5913130,0,3.1).add("roof",lt(3.9,1.8,4),6974058,0,4.2,0,0,Math.PI/4,0,1,1,.8),t.add("stone",oe(.7,.85,4,10),8025452,1.7,4.6,-1.1).add("metal",X(1.1,.6,.6),3355443,-1.7,.85,2.7).add("metal",X(.5,.6,.4),3355443,-1.7,.3,2.7),n=new _e(X(2,1,.3),Is(16742938,2)),n.position.set(.6,1.1,2.12);break;case"shrine":t.add("stone",oe(2.6,3,.8,10),9407104,0,.4).add("stone",oe(1.8,2.2,.6,10),11051930,0,1.1);for(let a=0;a<4;a++){let c=a*Math.PI/2+.78;t.add("stone",X(.55,3.4+e*.15,.55),10130827,Math.cos(c)*2,2.6,Math.sin(c)*2).add("crys",new cn(.3,0),11565823,Math.cos(c)*2,4.5+e*.15,Math.sin(c)*2)}s=new _e(new cn(1.1,0),Is(11565823,1.4+e*.1)),s.position.y=4.5+e*.1,s.scale.set(1,1.6,1);break}let o=new Ut;return Object.keys(t.g).length&&o.add(t.group()),n&&o.add(n),s&&(s.castShadow=!0,o.add(s)),FS(o,r),o.position.set(i.x,0,i.z),{g:o,tur:null,glow:n||s,spin:s}}function OS(i){let e=new Ut,t=new Vn;return i.kind==="king"?(t.add("stone",X(3.4,1,3.4),5909034,0,.5).add("plain",X(2.4,3.6,.5),13119530,0,2.8,-1.2).add("plain",X(2.4,1.2,2.4),13119530,0,1.6).add("metal",lt(.5,1,4),16765498,-1,4.8,-1.2).add("metal",lt(.5,1,4),16765498,1,4.8,-1.2).add("metal",lt(.5,1.2,4),16765498,0,5,-1.2),e.add(t.group()),e.position.set(i.x,0,i.z-5)):(t.add("wood",oe(.13,.13,7,6),8018490,0,3.5).add("plain",X(2.6,1.6,.08),3105488,1.35,6,0).add("plain",X(2.6,.2,.1),16765498,1.35,5.2,0).add("metal",nt(.25,0),16765498,0,7.1).add("rockF",Vt(.8,0,.3,2),9078140,0,.3),e.add(t.group()),e.position.set(i.x+4,0,i.z-2)),{g:e,tur:null}}var vp="";function HS(i){let e=[];for(let n of d.pads){let s=ei(n),r=gc.get(n.id);if((s||n.l>0)&&(e.push([n.dx,n.dz]),n.kind!=="expand"&&n.kind!=="king"&&e.push([n.x,n.z])),!s&&!r)continue;r=US(n);let o=n.l>0||n.kind==="expand"||n.kind==="king";r.decal.visible=s&&(n.l<Xn(n)||n.kind!=="expand");let a=s||n.l>0?n.kind+n.l+(s?"v":"")+(n.down?"d":""):"";if(a!==r.bkey&&(r.bkey=a,r.build&&(yt.remove(r.build.g),r.build=null),o&&(s||n.l>0)&&!(n.kind==="expand"&&!s)&&!(n.kind==="king"&&!s)&&(r.build=n.kind==="tower"?n.down?kS(n):NS(n):n.kind==="expand"||n.kind==="king"?OS(n):BS(n),yt.add(r.build.g),r.pop=1)),r.build){if(r.build.ruin&&Math.random()<.15&&Math.abs(n.x-On)<80&&Math.abs(n.z-Hn)<100&&Wr(n.x+(Math.random()-.5)*3,3,n.z+(Math.random()-.5)*3,0,3,0,6974058,.9,1.6,-1.5),r.pop>0){r.pop=Math.max(0,r.pop-.05);let f=1+Math.sin(r.pop*Math.PI)*.25;r.build.g.scale.set(f,1+Math.sin(r.pop*Math.PI)*.35,f)}if(r.build.tur&&n.kind==="tower"&&(r.build.tur.rotation.y=-n.ang),r.build.glow){let f=r.build.glow;n.tt==="flame"?f.scale.setScalar(.85+Math.sin(i*20+n.id)*.1+(n.fire>0?.3:0)):f.rotation.y=i*1.5}r.build.spin&&(r.build.spin.position.y=4.5+n.l*.1+Math.sin(i*2)*.4)}if(!r.decal.visible)continue;let c=n.l>=Xn(n),l=cs(n),h=d.S.coins>=l-n.paid,u=n.l+":"+l+":"+(h?1:0)+":"+Math.round(n.paid/Math.max(1,l)*20)+":"+(c?1:0);u!==r.key&&(r.key=u,zS(r,n));let m=d.curPad===n?1.12+Math.sin(i*10)*.03:h&&!c?1+Math.sin(i*4+n.id)*.04:1;r.decal.scale.set(m,m,m)}let t=e.length+":"+d.S.ring+":"+Math.round(On/20)+":"+Math.round(Hn/20);t!==vp&&(vp=t,e.sort((n,s)=>(n[0]-On)**2+(n[1]-Hn)**2-((s[0]-On)**2+(s[1]-Hn)**2)),Kg(e.slice(0,96)))}function wp(){for(let[,i]of gc)yt.remove(i.decal),i.build&&yt.remove(i.build.g);gc.clear(),xp="",bp="",vp="",Mp(),mc=We[d.S.ring],wh(),tt&&px(-1)}var ao=[],xh=[],oo=[],dr=[];function Wr(i,e,t,n,s,r,o,a,c,l=22){ao.length>=1e3&&ao.shift(),ao.push({x:i,y:e,z:t,vx:n,vy:s,vz:r,col:new Ii(o),size:a,life:c,max:c,grav:l,rot:Math.random()*6})}function $t(i,e,t,n,s,r,o=.3,a=6){for(let c=0;c<s;c++){let l=Math.random()*6.28,h=r*(.3+Math.random()*.7);Wr(i,e,t,Math.cos(l)*h,a+Math.random()*r*.7,Math.sin(l)*h,n,o*(.6+Math.random()*.8),.4+Math.random()*.5)}}function uc(i,e,t,n=40){let s=[16730698,16765498,4903167,8060762,16743136,16777215];for(let r=0;r<n;r++){let o=Math.random()*6.28,a=4+Math.random()*9;Wr(i,e,t,Math.cos(o)*a,10+Math.random()*10,Math.sin(o)*a,s[r%s.length],.35,1.2+Math.random()*.6,18)}}function $i(i,e,t,n,s,r=.25){xh.push({x:i,y:e,z:t,col:new Ii(n),r:s,life:r,max:r})}function en(i,e,t,n,s=.45,r=.3){let o=vh.find(a=>a.life<=0)||vh[0];o.life=s,o.max=s,o.r=t,o.m.material.color.set(n),o.m.position.set(i,r,e),o.m.visible=!0}function hp(i,e,t,n,s,r,o,a,c=.09){let l=yh.find(v=>v.life<=0)||yh[0];l.life=c,l.max=c;let h=l.m;h.material.color.set(o),h.position.set(i,e,t);let u=n-i,p=s-e,m=r-t,f=Math.hypot(u,p,m);h.scale.set(f,a,a),h.quaternion.setFromUnitVectors(lx,cr.set(u/f,p/f,m/f)),h.visible=!0}function GS(i){let e=i.sz*1.35,t=i.boss?14:4+Math.floor(Math.random()*3),n=new Ii(i.col);for(let s=0;s<t;s++){oo.length>340&&oo.shift();let r=Math.random()*6.28,o=4+Math.random()*6;oo.push({x:i.x,y:i.y+e*(.6+Math.random()*1.4),z:i.z,vx:Math.cos(r)*o,vy:7+Math.random()*7,vz:Math.sin(r)*o,rx:Math.random()*6,ry:Math.random()*6,wr:(Math.random()-.5)*18,s:e*(.5+Math.random()*.6),life:1.6+Math.random()*.6,col:s%4===3?new Ii(5025838):n.clone().multiplyScalar(.8+Math.random()*.3)})}dr.length>200&&dr.shift(),dr.push({x:i.x+(Math.random()-.5),z:i.z+(Math.random()-.5),r:e*(1.1+Math.random()*.6)*(i.boss?2.5:1),life:5,col:new Ii(14704666).multiplyScalar(.7+Math.random()*.2),rot:Math.random()*6}),$t(i.x,i.y+e,i.z,16752704,6,8,.18,6)}var un=0,VS=0;function mx(i){for(let[e,t]of i)switch(e){case"kill":GS(t),$t(t.x,t.y+t.sz*2.4,t.z,5025838,t.boss?20:3,7,.22),t.boss&&($i(t.x,3,t.z,16756810,10,.5),en(t.x,t.z,18,16765498,.8),un=.6);break;case"hit":$t(t.x,t.y,t.z,t.col,2,6,.18,3);break;case"explode":$i(t.x,1.2,t.z,t.col,t.r*.6,t.small?.15:.28),en(t.x,t.z,t.r,t.col,.4),$t(t.x,.8,t.z,t.col,t.small?4:12,t.r*1.6,.35),t.small||$t(t.x,.8,t.z,5592405,6,t.r,.5,4);break;case"frost":en(t.x,t.z,t.r,10479871,.35),$t(t.x,1.5,t.z,13628671,6,8,.25);break;case"beam":{let n=t.x1+Math.cos(t.a)*t.len,s=t.z1+Math.sin(t.a)*t.len;hp(t.x1,t.y,t.z1,n,t.y-1.2,s,t.col,t.w);break}case"bolt":{let n=t.pts;for(let s=0;s<n.length-1;s++){let r=n[s],o=n[s+1],a=(r[0]+o[0])/2+(Math.random()-.5)*2,c=(r[1]+o[1])/2+Math.random()*2,l=(r[2]+o[2])/2+(Math.random()-.5)*2;hp(r[0],r[1],r[2],a,c,l,16773754,.18,.14),hp(a,c,l,o[0],o[1],o[2],16773754,.18,.14),$i(o[0],o[1],o[2],16773754,1,.12)}break}case"heal":en(t.x,t.z,9,12618495,.6);break;case"levelup":{let n=t.pad,s=n.kind==="expand"||n.kind==="king"?n.dx:n.x,r=n.kind==="expand"||n.kind==="king"?n.dz:n.z;uc(s,4,r,n.kind==="expand"?90:45),en(n.dx,n.dz,7,16765498,.6),$i(n.dx,1,n.dz,16769658,2.2,.25),n.kind==="stable"&&wh(),n.kind==="castle"&&Mp();break}case"coin":VS=.15;break;case"chest":uc(t.x,2,t.z,30),$i(t.x,1.5,t.z,16769658,3,.3),en(t.x,t.z,6,16765498,.5);break;case"storm":en(t.x,t.z,20,10475775,.7);break;case"castleHurt":un=Math.max(un,.25);break;case"heroHurt":$i(d.hero.x,3,d.hero.z,16726586,1.5,.12);break;case"heroDown":$t(d.hero.x,2,d.hero.z,16726586,20,10);break;case"soldierDown":$t(t.x,1,t.z,9083568,8,6);break;case"shoot":(t.k==="cannon"||t.k==="rocket"||t.k==="musket")&&$t(t.x,6,t.z,14540253,3,3,.45,3);break;case"charge":en(d.hero.x,d.hero.z,4,16765498,.3);break;case"slam":en(t.x,t.z,t.r,16756810,.55),en(t.x,t.z,t.r*.6,16777215,.35),$i(t.x,1,t.z,16760954,t.r*.5,.25),$t(t.x,.5,t.z,10127978,26,14,.45,8),un=Math.max(un,.35);break;case"cry":en(t.x,t.z,14,16738858,.7),en(t.x,t.z,22,16765498,.9);break;case"bossFan":en(t.x,t.z,10,8060746,.4);break;case"summon":en(t.x,t.z,6,12618495,.5),$t(t.x,1,t.z,9067050,14,8,.4);break;case"loot":$i(d.hero.x,3,d.hero.z,Ln[t.it.r].hex,2.2,.3);break;case"look":wp();break;case"dungeonIn":case"dungeonOut":On=d.hero.x,Hn=d.hero.z;break;case"treasure":uc(t.x,1,t.z,40),$t(t.x,.5,t.z,9071162,20,8,.4);break;case"hlevel":uc(d.hero.x,6,d.hero.z,60),en(d.hero.x,d.hero.z,10,4903167,.8);break;case"segHit":{let n=d.def.segs[t.i];$t(n.x,2.5,n.z,Os()>=4?12103842:9071170,3,5,.25,4);break}case"segDown":{let n=d.def.segs[t.i];$t(n.x,2,n.z,Os()>=4?12103842:9071170,22,10,.5,8),$t(n.x,1,n.z,10127978,14,7,.7,3),$i(n.x,2,n.z,16760954,3,.25),un=Math.max(un,.3);break}case"segUp":{let n=d.def.segs[t.i];en(n.x,n.z,5,8060810,.5),$t(n.x,3,n.z,16769658,10,5,.25);break}case"towerDown":{let n=t.pad;$t(n.x,4,n.z,12103842,30,12,.6,10),$t(n.x,2,n.z,6974058,18,6,.9,3),$i(n.x,4,n.z,16756810,6,.35),en(n.x,n.z,9,16752714,.5),un=Math.max(un,.45);break}case"towerUp":{let n=t.pad;en(n.x,n.z,7,8060810,.6),uc(n.x,6,n.z,25);break}case"spring":en(t.x,t.z,4,16769658,.35),$t(t.x,.6,t.z,13148256,10,8,.28,9);break;case"bombBoom":dr.length<200&&dr.push({x:t.x,z:t.z,r:2.6,life:5,col:new Ii(2760728),rot:Math.random()*6}),un=Math.max(un,.35);break;case"bombUp":{let n=d.def.bombs[t.k];n&&$t(n.x,.6,n.z,9075290,6,4,.25);break}case"ambush":un=Math.max(un,.3);break}}var On=0,Hn=30,dp=0,mc=We[1];function fn(i,e,t,n,s,r,o,a){hi.setFromEuler(ro.set(0,r,0)),Zi.set(o,a===void 0?o:a,o),tn.compose(cr.set(t,n,s),hi,Zi),i.setMatrixAt(e,tn)}function Bn(i,e,t,n,s,r,o,a,c){Zi.set(o,a,c),tn.compose(cr.set(t,n,s),r,Zi),i.setMatrixAt(e,tn)}var WS=new Sn,XS=new ur;function uh(i,e,t){let n=Math.hypot(i,e,t)||1;return WS.setFromUnitVectors(lx,XS.set(i/n,e/n,t/n))}var gt=(i,e)=>{i.count=e,i.instanceMatrix.needsUpdate=!0,i.instanceColor&&(i.instanceColor.needsUpdate=!0)},qS=1;function YS(i,e){let t=Math.hypot(i,e);for(let n=1;n<=nn;n++)if(t<We[n])return n;return nn}function gx(i,e,t){let n=d.hero,s=We[d.S.ring];mc+=(s-mc)*Math.min(1,i*1.2);let r=window.innerWidth<window.innerHeight,o=n.x,a=n.z;t==="title"&&(dp+=i*.07,o=Math.cos(dp)*26,a=Math.sin(dp)*26+6),On+=(o-On)*Math.min(1,i*5),Hn+=(a-Hn)*Math.min(1,i*5);let c=(r?1.7:1.25)*qS*(t==="title"?.85:1),l=0,h=0;un>0&&(un-=i,l=(Math.random()-.5)*un*2,h=(Math.random()-.5)*un*2),Ds.position.set(On+l,50*c,Hn+34*c+h),Ds.lookAt(On,0,Hn-4);let u=Jg(i,e,On,Hn,d.tod,YS(n.x,n.z),mc,!!d.raid);Zg(!d.dungeon),vS(On,Hn),LS(e),ix(On,Hn),kg(e,On,Hn,(E,U,Me)=>Wr(E,U,Me,(Math.random()-.5)*2,5+Math.random()*3,(Math.random()-.5)*2,4866112,2.2,3.5,-.6)),Ug(hx,e),bh.emissiveIntensity=.1+u.night*2.2,pp.forEach((E,U)=>{E.rotation.y=Math.sin(e*3+U)*.35}),bp!==fx()&&wh(),CS(),Gn.visible=!n.dead;let p=n.moving?Math.abs(Math.sin(n.anim*13))*.3:Math.sin(e*2)*.03;if(Gn.position.set(n.x,p+(n.jy||0)+(_h?3.2+Math.sin(e*2)*.4:-fp(n.x,n.z)*1.1),n.z),Gn.rotation.y=-n.face,Gn.scale.setScalar(1.3),mh.forEach(E=>{E.rotation.x=E.userData.side*(Math.sin(e*(n.moving?9:4))*.6)}),Gn.rotation.z=n.dashT>0?-.15:0,mp.forEach((E,U)=>{E.rotation.z=_h?.5:n.moving?Math.sin(n.anim*13+(U===0||U===3?0:Math.PI))*.6:0}),hr.rotation.y=-(n.aim-n.face),lr.visible=d.cryT>0&&!n.dead,lr.visible&&(lr.position.set(n.x,.3,n.z),lr.rotation.y=e*2,lr.material.opacity=.35+Math.sin(e*8)*.15),n.dashT>0)for(let E=0;E<3;E++)Wr(n.x+(Math.random()-.5)*2,.6,n.z+(Math.random()-.5)*2,0,3,0,13153418,.5,.5,2);PS(),HS(e),SS(),wS(e);let m=d.guide&&d.guide.pad;m&&t==="play"&&d.S.coins>=d.guide.cost*.999&&d.curPad!==m?(Vr.visible=!0,Vr.position.set(m.dx,4.5+Math.abs(Math.sin(e*4))*1.5,m.dz),Vr.rotation.y=e*2):Vr.visible=!1;let f=0,v=0,g=0,x=0,_=0,w=0,y=0,D=0,A=0,R=0,P=Ds.quaternion,S=new ur(1,0,0).applyQuaternion(P);for(let E of d.enemies){if(f>=fc)break;let U=E.sz*1.35,Me=E.air?Math.sin(E.anim*3)*.4:E.stunT>0||E.emT>0?0:Math.abs(Math.sin(E.anim*11))*.22*U,K=E.emT>0?Math.min(1,E.emT/.55):0,se=E.launch?Math.min(1,E.launch.t/E.launch.T):0,Ee=E.air?0:fp(E.x,E.z);K>0&&Math.random()<.35&&Wr(E.x+(Math.random()-.5)*1.6,.3,E.z+(Math.random()-.5)*1.6,(Math.random()-.5)*4,4+Math.random()*3,(Math.random()-.5)*4,6965806,.28,.5);let he=(E.air?4.2:0)+Me-K*2.7*U+(se?Math.sin(se*Math.PI)*E.launch.h:0)-Ee*1.1,Ie=-E.face,Fe=E.hitT>0?1+E.hitT*2:1,Ze=E.atk>0?E.atk*1.6:0,wt=E.stunT>0?Math.sin(e*20)*.25:0;hi.setFromEuler(ro.set(wt+se*9.5,Ie,-Ze*.6+(E.windT>0?-.3:0))),Zi.set(U/Math.sqrt(Fe),U*Fe,U/Math.sqrt(Fe)),tn.compose(cr.set(E.x,he,E.z),hi,Zi),re.body.setMatrixAt(f,tn),re.face.setMatrixAt(f,tn);let Ke=Cs.set(E.col||E.T.col);if(E.hitT>0?Ke.setRGB(3,3,3):E.stunT>0?Ke.lerp(new Ii(16777088),.35):E.slowT>0?Ke.multiply(new Ii(.55,.85,1.6)):E.burnT>0&&Ke.multiply(new Ii(1.2,.6,.4)),re.body.setColorAt(f,Ke),!E.air)for(let Pt of[-1,1]){let Je=E.stunT>0?0:Math.sin(E.anim*11+(Pt>0?0:Math.PI))*.7;hi.setFromEuler(ro.set(0,Ie,Je)),tn.compose(cr.set(E.x-Math.sin(E.face)*Pt*.28*U,he+.5*U-(E.air?4.2:0),E.z+Math.cos(E.face)*Pt*.28*U),hi,Zi.set(U,U,U)),re.leg.setMatrixAt(v++,tn)}let kt=Math.cos(E.face),B=Math.sin(E.face);if(E.T.helmet&&g<120&&fn(re.helmet,g++,E.x,he+2.15*U,E.z,Ie,U),E.T.armor&&x<120&&(hi.setFromEuler(ro.set(0,Ie,0)),tn.compose(cr.set(E.x+kt*.75*U,he+1.2*U,E.z+B*.75*U),hi,Zi.set(U,U,U)),re.shield.setMatrixAt(x++,tn)),E.air&&_<120&&fn(re.rotor,_++,E.x,he+2.9*U,E.z,e*25+E.anim,U),E.T.boss&&w<20&&fn(re.crown,w++,E.x,he+2.3*U,E.z,Ie,U*(E.k==="king"?1.3:1)),E.T.bomb&&y<80&&fn(re.bomb,y++,E.x,he+2.6*U,E.z,Ie,U),E.k==="ram"&&R<60&&fn(re.ram,R++,E.x+Math.cos(E.face)*.9*U,he+1*U-(E.atk>0,0),E.z+Math.sin(E.face)*.9*U,Ie,U*(E.atk>0?1.1:1)),E.T.split&&D<158)for(let Pt of[-1,1])fn(re.mini,D,E.x+Math.sin(E.face)*Pt*.9*U,he,E.z-Math.cos(E.face)*Pt*.9*U,Ie,U*.55),re.mini.setColorAt(D,Cs.set(16754250)),D++;if(E.hp<E.max&&A<380){let Pt=E.T.boss?6:1.8*Math.max(.8,U),Je=he+(E.T.boss?3.4:3.1)*U+.4,je=Math.max(0,E.hp/E.max);Bn(re.barBg,A,E.x,Je,E.z,P,Pt+.15,.32,1),Bn(re.barFg,A,E.x-S.x*(1-je)*Pt/2,Je,E.z-S.z*(1-je)*Pt/2,P,Pt*je,.22,1),re.barFg.setColorAt(A,Cs.set(E.T.boss?16726586:je>.5?8249434:16757306)),A++}f++}let M=sn();if(!n.dead&&n.hp<M.maxhp){let E=n.hp/M.maxhp,U=2.6;Bn(re.barBg,A,n.x,7.6,n.z,P,U+.15,.36,1),Bn(re.barFg,A,n.x-S.x*(1-E)*U/2,7.6,n.z-S.z*(1-E)*U/2,P,U*E,.26,1),re.barFg.setColorAt(A,Cs.set(4903167)),A++}for(let E of d.soldiers){if(E.dead||E.hp>=E.max||A>=398)continue;let U=E.hp/E.max,Me=1.3;Bn(re.barBg,A,E.x,3.6,E.z,P,Me+.1,.24,1),Bn(re.barFg,A,E.x-S.x*(1-U)*Me/2,3.6,E.z-S.z*(1-U)*Me/2,P,Me*U,.16,1),re.barFg.setColorAt(A,Cs.set(4885247)),A++}if(d.def&&Fi())for(let E of d.def.segs){if(E.dead||E.hp>=E.max||A>=396||Math.abs(E.x-On)>80||Math.abs(E.z-Hn)>100)continue;let U=E.hp/E.max,Me=3.4;Bn(re.barBg,A,E.x,6.8,E.z,P,Me+.15,.36,1),Bn(re.barFg,A,E.x-S.x*(1-U)*Me/2,6.8,E.z-S.z*(1-U)*Me/2,P,Me*U,.26,1),re.barFg.setColorAt(A,Cs.set(U>.5?15255648:16738874)),A++}for(let E of d.pads){if(E.kind!=="tower"||!E.l||E.down||!E.hpMax||E.hp>=E.hpMax||A>=396)continue;let U=E.hp/E.hpMax,Me=3.8,K=11.5+E.l*.35;Bn(re.barBg,A,E.x,K,E.z,P,Me+.15,.38,1),Bn(re.barFg,A,E.x-S.x*(1-U)*Me/2,K,E.z-S.z*(1-U)*Me/2,P,Me*U,.28,1),re.barFg.setColorAt(A,Cs.set(U>.5?7000319:16738874)),A++}gt(re.body,f),gt(re.face,f),gt(re.ram,R),gt(re.leg,v),gt(re.helmet,g),gt(re.shield,x),gt(re.rotor,_),gt(re.crown,w),gt(re.bomb,y),gt(re.mini,D),gt(re.barBg,A),gt(re.barFg,A);let I=0;for(let E of d.drops){if(I>=500)break;fn(re.coin,I++,E.x,E.y+.3,E.z,e*5+E.x,1.1)}gt(re.coin,I),$S(e);let G=0,H=0,Y=0,ee=0,Z=0,ne=(E,U,Me,K,se)=>{H>=700||(fn(re.orb,H,U,Me,K,0,se),re.orb.setColorAt(H,Cs.set(E)),H++)};for(let E of d.proj)switch(E.k){case"arrow":case"bolt":case"tarrow":case"carrow":G<400&&Bn(re.arrow,G++,E.x,E.y,E.z,uh(E.vx||1,E.vy||0,E.vz||0),E.k==="bolt"?1.2:1,1,1);break;case"sarrow":E.st===1?G<400&&Bn(re.arrow,G++,E.x,E.y,E.z,uh(E.vx||1,E.vy||0,E.vz||0),.8,.8,.8):ne(16769162,E.x,E.y,E.z,.16);break;case"storm":E.delay<=0&&G<400&&Bn(re.arrow,G++,E.x,E.y,E.z,uh(0,-1,.001),1.6,1.6,1.6);break;case"bullet":ne(16769658,E.x,E.y,E.z,.18);break;case"pellet":ne(16760906,E.x,E.y,E.z,.15);break;case"ice":ne(9431295,E.x,E.y,E.z,.42);break;case"flame":ne(16742938,E.x,E.y,E.z,.55+Math.random()*.2);break;case"shell":Y<80&&fn(re.shell,Y++,E.x,E.y,E.z,0,E.big?.65:.45);break;case"rocket":case"missile":ee<120&&(Bn(re.rocket,ee++,E.x,E.y,E.z,uh(E.vx||1,E.vy||0,E.vz||0),1,1,1),ne(16752698,E.x-(E.vx||0)*.03,E.y-(E.vy||0)*.03,E.z-(E.vz||0)*.03,.35),Math.random()<.5&&Wr(E.x,E.y,E.z,0,1,0,12303291,.4,.5,-2));break}for(let E of d.eproj)Z<200&&fn(re.seed,Z++,E.x,E.y,E.z,0,E.big?1.6:1);for(let E=xh.length-1;E>=0;E--){let U=xh[E];if(U.life-=i,U.life<=0){xh.splice(E,1);continue}let Me=U.life/U.max;ne(Cs.copy(U.col).multiplyScalar(Me).getHex(),U.x,U.y,U.z,U.r*(1.2-Me*.4))}gt(re.arrow,G),gt(re.orb,H),gt(re.shell,Y),gt(re.rocket,ee),gt(re.seed,Z);let q=0;for(let E=ao.length-1;E>=0;E--){let U=ao[E];if(U.life-=i,U.life<=0){ao.splice(E,1);continue}U.vy-=U.grav*i,U.x+=U.vx*i,U.y+=U.vy*i,U.z+=U.vz*i,U.y<.1&&(U.y=.1,U.vy*=-.3,U.vx*=.7,U.vz*=.7),U.rot+=i*8;let Me=U.size*Math.min(1,U.life/U.max*2);hi.setFromEuler(ro.set(U.rot,U.rot*.7,0)),tn.compose(cr.set(U.x,U.y,U.z),hi,Zi.set(Me,Me,Me)),re.part.setMatrixAt(q,tn),re.part.setColorAt(q,U.col),q++}gt(re.part,q);let de=0;for(let E=oo.length-1;E>=0;E--){let U=oo[E];if(U.life-=i,U.life<=0){oo.splice(E,1);continue}U.vy-=30*i,U.x+=U.vx*i,U.y+=U.vy*i,U.z+=U.vz*i,U.rx+=U.wr*i,U.ry+=U.wr*.7*i,U.y<.2&&(U.y=.2,U.vy=Math.abs(U.vy)*.35,U.vx*=.6,U.vz*=.6,U.wr*=.6);let Me=U.s*Math.min(1,U.life*2);hi.setFromEuler(ro.set(U.rx,U.ry,0)),tn.compose(cr.set(U.x,U.y,U.z),hi,Zi.set(Me,Me,Me)),re.chunk.setMatrixAt(de,tn),re.chunk.setColorAt(de,U.col),de++}gt(re.chunk,de);let xe=0;for(let E=dr.length-1;E>=0;E--){let U=dr[E];if(U.life-=i,U.life<=0){dr.splice(E,1);continue}let Me=U.r*Math.min(1,U.life/1.5)*Math.min(1,(5-U.life)*8+.3);fn(re.splat,xe,U.x,.07,U.z,U.rot,Me,1),re.splat.setColorAt(xe,U.col),xe++}gt(re.splat,xe);for(let E of vh){if(E.life<=0){E.m.visible=!1;continue}E.life-=i;let U=Math.max(0,E.life/E.max),Me=E.r*(1.15-U*.6);E.m.scale.set(Me,1,Me),E.m.material.opacity=U*.9}for(let E of yh){if(E.life<=0){E.m.visible=!1;continue}E.life-=i,E.m.material.opacity=Math.max(0,E.life/E.max)}sx(i,e,mc,u.night),$g()}var up=[],fh,cx;function $S(i){for(fh||(fh=new Nt().add(X(2,1.2,1.4),9067050,0,.6).add(X(2.05,.6,1.45),10119738,0,1.45).add(X(.25,1.9,1.5),16765498,-.6,1,0).add(X(.25,1.9,1.5),16765498,.6,1,0).add(X(.35,.4,.1),16769658,0,1.1,.75).geo(),cx=new Nt().add(X(2,1.2,1.4),14857018,0,.6).add(X(2.05,.6,1.45),15910986,0,1.45).add(X(.25,1.9,1.5),16777215,-.6,1,0).add(X(.25,1.9,1.5),16777215,.6,1,0).add(X(.35,.4,.1),4903167,0,1.1,.75).geo());up.length<d.chests.length;){let e=new _e(fh,co);e.castShadow=!0;let t=new _e(oe(.9,.9,30,10,!0),new at({color:16769658,transparent:!0,opacity:.18,blending:bn,depthWrite:!1,toneMapped:!1}));t.position.y=15,e.add(t),yt.add(e),up.push(e)}up.forEach((e,t)=>{let n=d.chests[t];e.visible=!!n,n&&(e.geometry=n.gold?cx:fh,e.position.set(n.x,Math.abs(Math.sin(i*3))*.4,n.z),e.rotation.y=i*.8)})}var ph=new ur;function Th(i,e,t){return ph.set(i,e,t).project(Ds),{x:(ph.x+1)/2*window.innerWidth,y:(1-ph.y)/2*window.innerHeight,behind:ph.z>1}}var io={MkM:Vn,Mk:Nt,box:X,cyl:oe,cone:lt,sph:nt,emiMat:Is,MAT_S:Ls,house:gh};var qe,xc,Xr,lo,Eh,Ah,xx=null,Ch=0,Tp=0,bx="calm",Sx=!1,vc="calm",qr=i=>440*Math.pow(2,(i-69)/12),KS={C:0,"C#":1,D:2,Eb:3,E:4,F:5,"F#":6,G:7,"G#":8,Ab:8,A:9,Bb:10,B:11},wx=i=>{let e=i.match(/^([A-G][#b]?)(-?\d)$/);return KS[e[1]]+(+e[2]+1)*12},Ep=i=>i.split("|").map(e=>e.trim()?e.trim().split(/\s+/).map(t=>{let[n,s,r]=t.split(":");return[+s,wx(n),+r]}):[]),JS={calm:{bpm:104,swing:.1,chords:[["C3","E3","G3"],["G2","B2","D3"],["A2","C3","E3"],["F2","A2","C3"],["C3","E3","G3"],["G2","B2","D3"],["F2","A2","C3"],["G2","B2","D3"],["A2","C3","E3"],["F2","A2","C3"],["C3","E3","G3"],["G2","B2","D3"],["A2","C3","E3"],["F2","A2","C3"],["G2","B2","D3"],["G2","B2","F3"]],mel:Ep("E5:0:2 G5:2:2 C6:4:3 B5:7:1|A5:0:2 G5:2:2 D5:4:4|C5:0:1 E5:1:1 A5:2:3 G5:5:1 E5:6:2|F5:0:2 A5:2:2 C6:4:4|G5:0:2 E5:2:2 C5:4:2 E5:6:2|D5:0:2 G5:2:2 B5:4:3 A5:7:1|A5:0:2 F5:2:2 C5:4:2 D5:6:2|G5:0:6|A5:0:3 B5:3:1 C6:4:2 E6:6:2|D6:0:2 C6:2:2 A5:4:4|G5:0:2 A5:2:1 G5:3:1 E5:4:4|D5:0:2 E5:2:2 G5:4:4|E6:0:3 D6:3:1 C6:4:2 B5:6:2|A5:0:2 C6:2:2 F6:4:4|E6:0:2 D6:2:2 B5:4:2 G5:6:2|D6:0:4 B5:4:2 G5:6:2")},night:{bpm:80,swing:0,chords:[["A2","C3","E3"],["F2","A2","C3"],["C3","E3","G3"],["G2","B2","D3"],["A2","C3","E3"],["F2","A2","C3"],["D3","F3","A3"],["E2","G#2","B2"]],mel:Ep("E5:0:4 A5:4:4|C6:0:6 B5:6:2|G5:0:4 E5:4:4|D5:0:8|E5:0:3 A5:3:1 B5:4:4|C6:0:4 A5:4:4|F5:0:4 D5:4:4|E5:0:8")},battle:{bpm:136,swing:0,chords:[["D3","F3","A3"],["Bb2","D3","F3"],["F2","A2","C3"],["C3","E3","G3"],["D3","F3","A3"],["Bb2","D3","F3"],["C3","E3","G3"],["A2","C#3","E3"]],mel:Ep("D5:0:3 A4:3:1 D5:4:2 F5:6:2|E5:0:2 D5:2:2 Bb4:4:4|C5:0:3 F5:3:1 A5:4:2 G5:6:2|E5:0:4 C5:4:4|D5:0:2 F5:2:2 A5:4:3 G5:7:1|F5:0:2 D5:2:2 Bb5:4:4|A5:0:2 G5:2:2 E5:4:2 G5:6:2|A5:0:4 C#5:4:4")}};function Tx(i,e,t){qe=i,xc=qe.createGain(),xc.gain.value=1,xc.connect(qe.destination);let n=qe.createDynamicsCompressor();n.threshold.value=-16,n.ratio.value=3,n.connect(xc),Xr=qe.createGain(),Xr.gain.value=e,Xr.connect(n),lo=qe.createGain(),lo.gain.value=t,lo.connect(xc);let s=Math.floor(qe.sampleRate*2.6),r=qe.createBuffer(2,s,qe.sampleRate);for(let a=0;a<2;a++){let c=r.getChannelData(a),l=0;for(let h=0;h<s;h++){let u=h/qe.sampleRate;l+=(Math.random()*2-1-l)*(.35-.25*u/2.6),c[h]=l*Math.pow(1-h/s,2.2)*(h<200?h/200:1)}}let o=qe.createConvolver();return o.buffer=r,Eh=qe.createGain(),Eh.gain.value=.55,Eh.connect(o),o.connect(Xr),Ah=qe.createGain(),Ah.gain.value=1,Ah.connect(Xr),{sfxGain:lo}}function Ex(i,e){Xr&&(Xr.gain.value=i),lo&&(lo.gain.value=e)}function Yr(i){bx=i}function Ax(i){Sx=i}function fr(i,e,t){let n=qe.createGain();if(n.gain.value=1,i.connect(n),n.connect(Ah),t){let s=qe.createGain();s.gain.value=t,n.connect(s),s.connect(Eh)}}function ho(i,e,t,n,s,r=1e-4){i.gain.setValueAtTime(1e-4,e),i.gain.exponentialRampToValueAtTime(s,e+t),i.gain.exponentialRampToValueAtTime(Math.max(1e-4,r),e+t+n)}function Di(i,e,t,n,s=0){let r=qe.createOscillator();return r.type=i,r.frequency.value=e,r.detune.value=s,r.start(t),r.stop(n),r}function vx(i,e,t,n=.5){let s=qr(i),r=qe.createGain(),o=qe.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(5200,e),o.frequency.exponentialRampToValueAtTime(900,e+.6),Di("triangle",s,e,e+1.6).connect(r);let a=Di("sine",s*2,e,e+.8),c=qe.createGain();c.gain.value=.35,a.connect(c),c.connect(r),ho(r,e,.004,1.4,t),r.connect(o),fr(o,e,n)}function Ap(i,e,t,n,s=1100){let r=qe.createBiquadFilter();r.type="lowpass",r.frequency.value=s,r.Q.value=.5;let o=qe.createGain();o.gain.setValueAtTime(1e-4,e),o.gain.exponentialRampToValueAtTime(n,e+Math.min(.6,t*.4)),o.gain.setValueAtTime(n,e+t*.7),o.gain.exponentialRampToValueAtTime(1e-4,e+t+.4);for(let a of i)for(let c of[-9,9])Di("sawtooth",qr(a),e,e+t+.5,c).connect(r);r.connect(o),fr(o,e,.8)}function Cp(i,e,t,n){let s=qe.createGain(),r=qe.createBiquadFilter();r.type="lowpass",r.frequency.value=420,Di("triangle",qr(i),e,e+t+.1).connect(r),Di("sine",qr(i),e,e+t+.1).connect(r),r.connect(s),ho(s,e,.01,t,n,n*.4),s.gain.exponentialRampToValueAtTime(1e-4,e+t+.08),fr(s,e,.1)}function yx(i,e,t,n){let s=qr(i),r=Di("sine",s,e,e+t+.2),o=qe.createGain(),a=Di("sine",5.2,e,e+t+.2),c=qe.createGain();c.gain.value=s*.006,a.connect(c),c.connect(r.frequency);let l=Di("triangle",s*2,e,e+t+.2),h=qe.createGain();h.gain.value=.12,l.connect(h),h.connect(o),r.connect(o),o.gain.setValueAtTime(1e-4,e),o.gain.exponentialRampToValueAtTime(n,e+.06),o.gain.setValueAtTime(n*.85,e+Math.max(.07,t-.08)),o.gain.exponentialRampToValueAtTime(1e-4,e+t+.15),fr(o,e,.6)}function _x(i,e,t,n,s=2400){let r=qe.createBiquadFilter();r.type="lowpass",r.Q.value=2,r.frequency.setValueAtTime(350,e),r.frequency.exponentialRampToValueAtTime(s,e+.08),r.frequency.exponentialRampToValueAtTime(s*.5,e+t);let o=qe.createGain();for(let a of i)for(let c of[-6,6])Di("sawtooth",qr(a),e,e+t+.25,c).connect(r);r.connect(o),ho(o,e,.03,t,n,n*.6),o.gain.exponentialRampToValueAtTime(1e-4,e+t+.2),fr(o,e,.45)}function jS(i,e,t,n){let s=qe.createBiquadFilter();s.type="lowpass",s.frequency.value=1900;let r=qe.createGain();for(let o of[-7,7])Di("sawtooth",qr(i),e,e+t+.08,o).connect(s);s.connect(r),ho(r,e,.008,t,n),fr(r,e,.35)}var yc=null;function QS(){if(yc)return yc;yc=qe.createBuffer(1,qe.sampleRate*.5,qe.sampleRate);let i=yc.getChannelData(0);for(let e=0;e<i.length;e++)i[e]=Math.random()*2-1;return yc}function _c(i,e,t,n,s,r=1,o=.2){let a=qe.createBufferSource();a.buffer=QS();let c=qe.createBiquadFilter();c.type=n,c.frequency.value=s,c.Q.value=r;let l=qe.createGain();ho(l,i,.002,e,t),a.connect(c),c.connect(l),fr(l,i,o),a.start(i),a.stop(i+e+.05)}function Rp(i,e,t=120,n=42,s=.28){let r=Di("sine",t,i,i+s+.05),o=qe.createGain();r.frequency.setValueAtTime(t,i),r.frequency.exponentialRampToValueAtTime(n,i+s*.6),ho(o,i,.003,s,e),r.connect(o),fr(o,i,.15)}function Mx(i,e){Rp(i,e,95,48,.55),_c(i,.12,e*.25,"bandpass",900,1.5,.4)}function ew(){if(!qe)return;let i=bx==="battle"?"battle":Sx?"night":"calm";for(;Ch<qe.currentTime+.3;){let e=JS[vc],t=60/e.bpm/2,n=e.chords.length,s=Tp%(n*8),r=Math.floor(s/8),o=s%8;if(o===0&&r%4===0&&i!==vc){vc=i,Tp=0;continue}let a=Ch+(o%2?e.swing*t:0),c=e.chords[r].map(wx),l=c[0];if(vc==="calm"){o===0&&Ap(c.map(h=>h+12),a,t*8,.011,1300),vx([l+12,c[1]+12,c[2]+12,c[1]+24,l+24,c[2]+12,c[1]+24,c[2]+24][o],a,.05),(o===0||o===4)&&Cp(l-12+(o===4&&r%2?7:0),a,t*3.6,.09),(o===0||o===4)&&Rp(a,.07),(o===2||o===6)&&_c(a,.08,.03,"bandpass",2400,1.2),_c(a,.03,o%2?.009:.014,"highpass",7e3);for(let[h,u,p]of e.mel[r])h===o&&yx(u,a,p*t*.95,.05)}else if(vc==="night"){o===0&&Ap(c.map(h=>h+12),a,t*8,.013,900),o%2===0&&(o!==6||r%2)&&vx([l+24,c[2]+12,c[1]+24,c[2]+24][o/2],a,.035,.8),o===0&&Cp(l-12,a,t*7,.07),o===0&&r%2===0&&Rp(a,.04,80,40,.4);for(let[h,u,p]of e.mel[r])h===o&&yx(u-12,a,p*t*.95,.04)}else{for(let h of[0,.5])jS((h?c[1]:l)+12*(o%2?1:0),a+h*t,t*.42,.028);o===0&&(_x(c.map(h=>h+12),a,t*1.6,.03),Ap(c,a,t*8,.012,900)),(o===0||o===3||o===4)&&Mx(a,o===0?.22:.15),(o===6||o===7)&&Mx(a,.1),(o===2||o===6)&&_c(a,.12,.05,"bandpass",1800,.8,.3),o%2===0&&Cp(l-12,a,t*1.7,.08);for(let[h,u,p]of e.mel[r])h===o&&_x([u],a,p*t*.9,.026,3200);r===7&&o===4&&_c(a,.9,.06,"highpass",3e3,.7,.6)}Ch+=t,Tp++}}function Cx(){!qe||xx||(Ch=qe.currentTime+.1,xx=setInterval(ew,60))}var z=i=>document.getElementById(i),Hh="angryCarrots3d_save",Ux="angryCarrots3d_settings",ht="boot",ke=i=>Sp(i),xt={quality:"high",music:.5,sfx:.8,manualAim:!1,autoEquip:!0,intro:!0};try{Object.assign(xt,JSON.parse(localStorage.getItem(Ux)||"{}"))}catch{}function uo(){try{localStorage.setItem(Ux,JSON.stringify(xt))}catch{}d.S&&Object.assign(d.S.set,{manualAim:xt.manualAim,autoEquip:xt.autoEquip}),Ex(xt.music,xt.sfx)}var pn=null,Wh=null,Pp={};function Rh(){if(pn){pn.state==="suspended"&&pn.resume();return}try{pn=new(window.AudioContext||window.webkitAudioContext),Wh=Tx(pn,xt.music,xt.sfx).sfxGain,Cx()}catch{pn=null}}function St(i,e,t,n,s,r=0){let o=pn.currentTime+r,a=pn.createOscillator(),c=pn.createGain();a.type=n,a.frequency.setValueAtTime(i,o),a.frequency.exponentialRampToValueAtTime(Math.max(20,e),o+t),c.gain.setValueAtTime(s,o),c.gain.exponentialRampToValueAtTime(1e-4,o+t),a.connect(c),c.connect(Wh),a.start(o),a.stop(o+t+.03)}function $r(i,e,t){let n=pn.createBufferSource(),s=pn.createBuffer(1,pn.sampleRate*i,pn.sampleRate),r=s.getChannelData(0);for(let c=0;c<r.length;c++)r[c]=(Math.random()*2-1)*Math.pow(1-c/r.length,2);n.buffer=s;let o=pn.createBiquadFilter();o.type="lowpass",o.frequency.value=t;let a=pn.createGain();a.gain.value=e,n.connect(o),o.connect(a),a.connect(Wh),n.start()}function Be(i){if(!pn||!Wh)return;let e=pn.currentTime;if(!(Pp[i]&&e-Pp[i]<.07)){Pp[i]=e;try{switch(i){case"arrow":St(900,500,.05,"triangle",.03);break;case"gun":St(260,70,.08,"square",.03),$r(.06,.05,2e3);break;case"rocket":St(200,600,.25,"sawtooth",.03);break;case"laser":St(1600,400,.08,"sawtooth",.025);break;case"boom":St(140,40,.3,"sawtooth",.05),$r(.35,.12,700);break;case"zap":St(1800,300,.1,"sawtooth",.025);break;case"coin":St(1300,1900,.06,"sine",.04);break;case"pay":St(700+Math.random()*200,900,.04,"sine",.03);break;case"level":[523,659,784,1047].forEach((t,n)=>St(t,t*1.01,.18,"triangle",.06,n*.07));break;case"big":[392,523,659,784,1047,1319].forEach((t,n)=>St(t,t,.25,"triangle",.07,n*.09));break;case"hurt":St(160,60,.3,"square",.05);break;case"horn":St(220,200,.9,"sawtooth",.06),St(165,150,.9,"sawtooth",.05,.05);break;case"die":St(500,150,.08,"triangle",.02),$r(.08,.04,1200);break;case"quest":[659,784,988].forEach((t,n)=>St(t,t,.15,"sine",.06,n*.08));break;case"storm":St(300,1200,.4,"triangle",.06);break;case"lose":St(400,80,1,"sawtooth",.07);break;case"charge":St(180,420,.3,"sawtooth",.05),$r(.3,.08,900);break;case"slam":St(120,30,.45,"square",.07),$r(.5,.2,500);break;case"cry":[196,247,294].forEach((t,n)=>St(t,t*1.02,.6,"sawtooth",.05,n*.04));break;case"loot":[880,1175,1568].forEach((t,n)=>St(t,t,.2,"sine",.06,n*.06));break;case"thunder":$r(1.6,.25,300);break;case"crash":St(90,40,.5,"square",.06),$r(.6,.22,900);break;case"spring":St(200,900,.18,"square",.04),St(900,300,.25,"triangle",.04,.12);break;case"tick":St(1200,1100,.03,"square",.02);break;case"combo":[784,988,1319].forEach((t,n)=>St(t,t,.14,"square",.035,n*.05));break}}catch{}}}pt.onThunder=()=>Be("thunder");function Zr(){try{let i=localStorage.getItem(Hh);return i?JSON.parse(i):null}catch{return null}}var Gh=0;function mr(i){try{localStorage.setItem(Hh,wd())}catch{return Lt("\u26A0 Could not save"),!1}return Gh=0,Lt(i?"\u{1F4BE} Game saved! You continue from here if the castle falls.":"\u{1F4BE} Checkpoint saved",!i),!0}function Vh(){return d.S&&!d.raid&&!d.kingActive&&d.castle.hp>_i().maxhp*.5&&!d.over}function Lt(i,e,t){let n=document.createElement("div");for(n.className="toast"+(e?" small":""),t&&(n.style.borderColor=t),n.innerHTML=i,z("toasts").appendChild(n),setTimeout(()=>n.classList.add("out"),e?1800:2800),setTimeout(()=>n.remove(),e?2300:3300);z("toasts").children.length>4;)z("toasts").firstChild.remove()}var Nx=[],Ph=0;function Li(i,e,t,n){Nx.push({icon:i,title:e,sub:t,small:n})}function Fx(i){if(Ph>0){Ph-=i,Ph<=0&&z("banner").classList.remove("show");return}let e=Nx.shift();if(!e)return;z("bIcon").textContent=e.icon,z("bTitle").textContent=e.title,z("bSub").textContent=e.sub||"";let t=z("banner");t.classList.toggle("small",!!e.small),t.classList.remove("show"),t.offsetWidth,t.classList.add("show"),Ph=e.small?1.8:3,Be(e.small?"level":"big")}var kh=0;function Rx(i){z("tip").textContent=i,z("tip").classList.add("show"),kh=6}var mo=[];function zh(i,e,t,n,s){mo.length>45&&mo.shift().el.remove();let r=document.createElement("div");r.className="float "+(s||""),r.textContent=n,z("floats").appendChild(r),mo.push({el:r,x:i,y:e,z:t,life:1.1,max:1.1})}function tw(i){for(let e=mo.length-1;e>=0;e--){let t=mo[e];if(t.life-=i,t.life<=0){t.el.remove(),mo.splice(e,1);continue}let n=Th(t.x,t.y+(1-t.life/t.max)*3,t.z);t.el.style.transform=`translate(${n.x}px,${n.y}px) translate(-50%,-50%) scale(${.8+Math.min(1,(t.max-t.life)*6)*.35})`,t.el.style.opacity=Math.min(1,t.life*2.5)}}var Uh=0,Ip=0,wc=[];function nw(i){for(let[e,t]of i)switch(e){case"shoot":Be(t.k==="arrow"||t.k==="bolt"?"arrow":t.k==="rocket"?"rocket":t.k==="laser"?"laser":t.k==="zap"?"zap":t.k==="cannon"?"boom":"gun");break;case"kill":Be(t.boss?"boom":"die");break;case"explode":t.small||Be("boom");break;case"coin":Uh+=t.v,Be("coin");break;case"dmg":zh(t.x,t.y,t.z,(t.crit?"\u{1F4A5}":"")+ke(t.v),t.crit?"crit":"dmg");break;case"levelup":{let n=t.pad;Be("level"),zh(n.dx,3,n.dz,n.kind==="expand"?"NEW LAND!":"LEVEL UP!","lvl");try{navigator.vibrate&&navigator.vibrate(25)}catch{}break}case"banner":Li(t.icon,t.title,t.sub,t.small);break;case"toast":Lt(t.text);break;case"tip":Rx(t.text);break;case"mineTick":t.v>0&&zh(t.pad.x,6,t.pad.z,"+"+ke(t.v),"gold");break;case"quest":Be("quest"),Lt(`\u2705 <b>Quest done:</b> ${t.q.txt} &nbsp;+${ke(t.q.coins)}\u{1FA99} +${t.q.gems}\u{1F48E}`);break;case"chest":Lt(`\u{1F381} ${t.gold?"Golden chest":"Chest"}: +${ke(t.v)} coins${t.gold?" +3 \u{1F48E}":""}`,!0);break;case"raidWarn":Be("horn"),z("raidWarn").classList.add("show"),t.angs&&(wc=t.angs);break;case"raidStart":Be("horn"),z("raidWarn").classList.add("show"),wc=t.angs||[],Yr("battle");break;case"raidEnd":z("raidWarn").classList.remove("show"),wc=[],Yr("calm"),t.night?Li("\u{1F305}","Night raid survived!","+12 \u{1F48E}, a golden chest and "+xo(t.peace)+" of peace"):Lt("\u2694 Raid beaten! +3 \u{1F48E} and a chest by the castle");break;case"segDown":Be("crash");break;case"towerDown":Be("crash");break;case"spring":Be("spring");break;case"bombBoom":Be("boom");break;case"ambush":Be("horn");break;case"checkpoint":mr(!1);break;case"heroHurt":Be("hurt"),z("hurtFx").classList.remove("on"),z("hurtFx").offsetWidth,z("hurtFx").classList.add("on");break;case"castleHurt":z("castleBarWrap").classList.add("hit"),setTimeout(()=>z("castleBarWrap").classList.remove("hit"),150);break;case"heroDown":Rx("Your knight fell! Back in 4 seconds\u2026");break;case"storm":Be("storm");break;case"charge":Be("charge");break;case"slam":Be("slam");break;case"cry":Be("cry"),Li("\u{1F4EF}","WAR CRY!","+50% damage for you and your army",!0);break;case"combo":Be("combo"),iw(t.n);break;case"hlevel":Be("big"),Li("\u2B50","HERO LEVEL "+t.lvl+"!","+1 skill point. Open \u{1F392} Hero to spend it");break;case"loot":{let n=Ln[t.it.r];Be("loot"),Lt(`<span style="color:${n.col}">\u25C6 ${n.name}</span> ${t.it.name}`,t.it.r<3,n.col),t.it.r>=3&&Li(Ns.find(s=>s.id===t.it.slot).icon,n.name.toUpperCase()+" LOOT!",t.it.name,!0);break}case"equip":Lt("\u2B06 Equipped "+t.it.name,!0);break;case"defeat":Be("lose"),pw();break;case"storyDone":Be("quest"),Lt("\u{1F4DC} <b>Story:</b> "+t.m.t+" \u2713 +"+(t.m.r.gems||0)+"\u{1F48E}"),t.next&&setTimeout(()=>Bp(t.next),1500);break;case"ach":Lt("\u{1F3C6} <b>Trophy unlocked:</b> "+t.a.name+" (claim +"+t.a.gems+"\u{1F48E})"),Be("loot");break;case"passTier":Lt("\u{1F396}\uFE0F Royal Pass tier "+t.t+" reached! Claim your reward",!0);break;case"passMission":Be("quest"),Lt("\u{1F4DC} <b>Pass mission:</b> "+t.m.txt+" \xB7 +"+ke(t.m.xp)+" XP");break;case"portal":Be("zap");break;case"dungeonIn":Be("horn"),Yr("battle");break;case"dungeonWin":Li("\u{1F3C6}","Dungeon cleared!","+"+ke(t.coins)+" \u{1FA99}  +"+t.gems+" \u{1F48E}  + Epic loot");break;case"dungeonFail":Li("\u{1F480}","Dungeon failed","You were pulled back to the kingdom",!0);break;case"dungeonOut":Yr(d.raid?"battle":"calm");break;case"treasure":Be("loot"),Lt("\u26CF\uFE0F Treasure! +"+ke(t.v)+" \u{1FA99}"+t.extra);break;case"victory":Li("\u{1F451}","THE CARROT KING IS DEFEATED!","The kingdom is saved! +300 \u{1F48E}"),setTimeout(()=>ln("sVictory"),3200);break;case"finished":Li("\u{1F3C6}","KINGDOM 100% COMPLETE!","You are a legendary ruler!");break}}function iw(i){let e=z("comboBig");e.textContent=i+" COMBO!",e.classList.remove("pop"),e.offsetWidth,e.classList.add("pop")}var Dp=0,Lp=0,Mc=-1;function sw(i){let e=i.l,t=e>=Xn(i),n=Object.assign({},i,{l:e+1}),s=r=>{let o=i.l;i.l=e+1;let a=r();return i.l=o,a};switch(i.kind){case"tower":{let r=Qn[i.tt],o=e?Io(i):null,a=Io(n);return{icon:r.icon,title:r.name,lvl:e?"Level "+e+" / 10":"Not built",eff:t?"Fully upgraded!":e?`Damage ${ke(o.dmg)} \u2192 ${ke(a.dmg)}`:`Build it! Damage ${ke(a.dmg)}, range ${a.range.toFixed(0)}${r.air?"":" (ground only)"}`}}case"mine":return{icon:"\u26CF\uFE0F",title:"Gold Mine",lvl:e?"Level "+e+" / 10":"Not built",eff:t?"Fully upgraded!":`Income ${da(i).toFixed(1)}/s \u2192 ${da(n).toFixed(1)}/s`};case"armory":{let r=vi(),o=Math.min(7,Math.floor((e+1)/5));return{icon:r.icon,title:"Armory \xB7 "+r.name,lvl:"Level "+(e+1)+" / 40",eff:t?"Ultimate weapon!":o!==r.tier?`Unlocks: ${_o[o].name}! ${_o[o].icon}`:"Weapon damage +30%"}}case"barracks":{let r=yi(),o=s(yi);return{icon:"\u2694\uFE0F",title:"Barracks",lvl:e?"Level "+e+" / 30":"Not built",eff:t?"Mighty army!":r.count?o.tier!==r.tier?`Upgrade army to ${fi[o.tier].name}!`:`Army ${r.count} \u2192 ${o.count} ${fi[o.tier].name}`:`Recruit ${o.count} ${fi[o.tier].name} to ride with you`}}case"stable":return{icon:"\u{1F40E}",title:"Royal Stable",lvl:"Level "+e+" / 10",eff:t?"Golden Unicorn!":"+7% speed, bigger coin magnet"+([3,6,9].includes(e)?", NEW HORSE!":"")};case"smith":{let r=sn(),o=s(sn);return{icon:"\u{1F6E1}\uFE0F",title:"Blacksmith",lvl:"Level "+e+" / 15",eff:t?"Legendary armor!":`Knight health ${r.maxhp} \u2192 ${o.maxhp}`}}case"castle":{let r=_i(),o=s(_i);return{icon:"\u{1F3F0}",title:"Castle Walls",lvl:"Level "+e+" / 10",eff:t?"Unbreakable fortress!":`Castle health ${ke(r.maxhp)} \u2192 ${ke(o.maxhp)}`}}case"shrine":{let r=ua(),o=s(ua);return{icon:"\u26A1",title:"Storm Shrine",lvl:"Level "+e+" / 10",eff:t?"Storm mastered!":`Storm: ${r.n} \u2192 ${o.n} strikes, cooldown ${o.cd.toFixed(0)}s`}}case"fence":{let r=e?Ic():0,o=s(Ic);return{icon:"\u{1F9F1}",title:"Palisade Walls"+(e?" \xB7 "+["Wooden Palisade","Wooden Palisade","Wooden Palisade","Stone Walls","Stone Walls","Stone Walls","Iron Bastion","Iron Bastion","Iron Bastion","Golden Fortress"][e-1]:""),lvl:e?"Level "+e+" / 10":"Not built",eff:t?"Unbreakable fortress walls!":e?`Wall health ${ke(r)} \u2192 ${ke(o)} per section`:`Build a ring of walls around the castle (${ke(o)} health per section). Broken sections rebuild by themselves.`}}case"traps":{let r=ia(),o=s(ia);return{icon:"\u{1FAA4}",title:"Spring Traps",lvl:e?"Level "+e+" / 10":"Not built",eff:t?"Maximum traps!":`${r.n} \u2192 ${o.n} traps inside the walls, launch carrots into the sky`}}case"bombs":{let r=_r(),o=s(_r);return{icon:"\u{1F4A3}",title:"Bomb Field",lvl:e?"Level "+e+" / 10":"Not built",eff:t?"Maximum bombs!":`${r.n} \u2192 ${o.n} hidden bombs, re-armed every ${o.re.toFixed(0)}s`}}case"expand":return{icon:"\u{1F6A9}",title:"Expand to "+Dn[i.ring+1].name,lvl:"Land "+(i.ring+1)+" / 8",eff:"New land with towers, mines, chests and a new boss"};case"king":return{icon:"\u{1F451}",title:"Carrot King's Throne",lvl:"Final battle",eff:"Stand here to summon the Carrot King!"}}}var Bx=["charge","slam","cry","storm"];function rw(i){Dp-=i,Fx(i),tw(i),kh>0&&(kh-=i,kh<=0&&z("tip").classList.remove("show")),Ip+=i,Ip>.35&&(Ip=0,Uh>0&&!d.hero.dead&&(zh(d.hero.x,7.5,d.hero.z,"+"+ke(Uh),"gold"),Uh=0));for(let m of Bx){let f=Math.max(0,Id(m)),v=Kc(m),g=z("ab_"+m);g.style.setProperty("--p",f/v*360+"deg"),g.classList.toggle("ready",f<=0),g.querySelector("i").textContent=f>0?Math.ceil(f):""}let e=z("combo");if(d.combo.n>=3?(e.classList.add("show"),z("comboN").textContent="x"+d.combo.n,z("comboBar").style.width=d.combo.t/2.6*100+"%",z("comboMul").textContent="+"+Math.round(($c()-1)*100)+"% coins"):e.classList.remove("show"),Dp>0)return;Dp=.1,Ax(pt.night>.55);let t=d.S,n=Math.floor(t.coins);if(n!==Mc){if(n>Mc&&Mc>=0){let m=z("coinPill");m.classList.remove("pulse"),m.offsetWidth,m.classList.add("pulse")}Mc=n,z("coinTxt").textContent=ke(n)}z("gemTxt").textContent=ke(t.gems),z("incTxt").textContent=d.income>0?"+"+d.income.toFixed(d.income<10?1:0)+"/s":"",z("hLvl").textContent=t.hlvl,z("avatar").style.setProperty("--p",t.xp/Ao(t.hlvl)*360+"deg"),z("spDot").classList.toggle("hidden",t.sp<=0);let s=Ht();z("progFill").style.width=s*100+"%",z("progTxt").textContent=Dn[t.ring].name+" \xB7 "+(s*100).toFixed(1)+"%";let r=_i(),o=Math.max(0,d.castle.hp/r.maxhp);z("castleFill").style.width=o*100+"%",z("castleFill").className=o>.5?"":o>.25?"mid":"low",z("castleTxt").textContent="\u{1F3F0} "+ke(d.castle.hp)+" / "+ke(r.maxhp);let a=pt.night>.5;if(z("todIc").textContent=d.raid?"\u2694\uFE0F":a?"\u{1F319}":"\u2600\uFE0F",z("todTxt").textContent=d.raid?(d.raid.night?"NIGHT RAID \xB7 ":"RAID \xB7 ")+$h()+" left":d.peaceT>0?"\u{1F6E1}\uFE0F Peace "+go(d.peaceT):d.pending?"\u2694 Raid incoming!":"\u{1F319} Night raid "+go(d.raidT),z("todTxt").className=d.raid?"raid":d.peaceT>0?"peace":"",Os()){let m=d.def.segs,f=m.filter(_=>_.dead),v=m.reduce((_,w)=>_+w.hp,0)/m.reduce((_,w)=>_+w.max,0),g=d.pads.filter(_=>_.down),x=Math.min(...f.map(_=>_.reT),...g.map(_=>_.reT),1e9);z("defTxt").innerHTML=`\u{1F9F1} Walls ${Math.round(v*100)}%`+(f.length||g.length?` \xB7 \u{1F528} ${f.length+g.length} rebuilding ${go(x)}`:""),z("defTxt").className=f.length?"bad":v<.6?"mid":"",z("defTxt").style.display=""}else z("defTxt").style.display="none";z("weatherIc").textContent={clear:"",rain:"\u{1F327}\uFE0F",storm:"\u26C8\uFE0F",snow:"\u2744\uFE0F",fog:"\u{1F32B}\uFE0F"}[pt.weather]||"",d.pending?z("raidWarn").textContent="\u2694 Raid from the "+So(d.pending.angs[0])+" in "+Math.ceil(d.pending.warn)+"s!":!d.raid&&d.raidT<20&&d.peaceT<=0?z("raidWarn").textContent="\u{1F319} Night raid in "+Math.ceil(d.raidT)+"s!":d.raid?z("raidWarn").textContent=(d.raid.night?"\u{1F319} NIGHT RAID! ":"\u2694 RAID! ")+$h()+" carrots left":z("raidWarn").classList.remove("show");let l=ra();if(z("storyCard").classList.toggle("hidden",!l||!!d.dungeon),l){let m="<em>\u{1F4DC} STORY</em>"+l.t;z("storyCard").dataset.h!==m&&(z("storyCard").innerHTML=m,z("storyCard").dataset.h=m)}let h=d.dungeon;z("dungeonBar").classList.toggle("hidden",!h),h&&(z("dungeonBar").textContent="\u{1F300} Dungeon \xB7 "+(h.wave<=3?"Wave "+Math.max(1,h.wave)+"/3":"Guardian")+" \xB7 "+Math.floor(h.timer/60)+":"+String(Math.floor(h.timer%60)).padStart(2,"0")),z("dailyDot").classList.toggle("hidden",oa().claimed),z("spinDot").classList.toggle("hidden",!Po());let u=t.quests.map(m=>{let f=Zc(m);return`<div class="q"><div class="qt">${m.txt}</div><div class="qb"><i style="width:${f/m.n*100}%"></i></div><div class="qr">${ke(f)}/${ke(m.n)} \xB7 ${ke(m.coins)}\u{1FA99} ${m.gems}\u{1F48E}</div></div>`}).join("");z("quests").dataset.h!==u&&(z("quests").innerHTML=u,z("quests").dataset.h=u);let p=d.curPad;if(p){let m=sw(p),f=p.l>=Xn(p),v=cs(p);z("padCard").classList.remove("hidden"),z("pcIcon").textContent=m.icon,z("pcTitle").textContent=m.title,z("pcLvl").textContent=m.lvl,z("pcEff").textContent=m.eff,z("pcFill").style.width=f?"100%":p.paid/Math.max(1,v)*100+"%",z("pcCost").textContent=f?"MAX":p.kind==="king"?"FREE":ke(p.paid)+" / "+ke(v)+" \u{1FA99}",z("pcHint").textContent=f?"":t.coins<1&&p.paid<v&&v>0?"Need more coins! Smash carrots \u{1F955}":"Paying\u2026"}else z("padCard").classList.add("hidden");Lp-=.1,Lp<=0&&(Lp=.3,aw())}function aw(){let i=z("mini"),e=i.getContext("2d"),t=i.width,n=150,s=t/2/n,r=d.hero.x,o=d.hero.z,a=(h,u)=>[t/2+(h-r)*s,t/2+(u-o)*s];e.clearRect(0,0,t,t),e.save(),e.beginPath(),e.arc(t/2,t/2,t/2-2,0,7),e.clip(),e.fillStyle="#1a2236",e.fillRect(0,0,t,t);let[c,l]=a(0,0);for(let h=d.S.ring;h>=1;h--)e.fillStyle="#"+Dn[h].c1.toString(16).padStart(6,"0"),e.beginPath(),e.arc(c,l,We[h]*s,0,7),e.fill();e.strokeStyle="rgba(255,255,255,.25)",e.lineWidth=1;for(let h=1;h<d.S.ring;h++)e.beginPath(),e.arc(c,l,We[h]*s,0,7),e.stroke();e.strokeStyle="rgba(176,138,90,.85)",e.lineWidth=3;for(let h of[0,Math.PI/2,Math.PI,Math.PI*1.5])e.beginPath(),e.moveTo(c+Math.cos(h)*16*s,l+Math.sin(h)*16*s),e.lineTo(c+Math.cos(h)*We[d.S.ring]*s,l+Math.sin(h)*We[d.S.ring]*s),e.stroke();e.fillStyle="rgba(70,150,220,.9)";for(let h of zt.lakes){let[u,p]=a(h.x,h.z);e.beginPath(),e.arc(u,p,Math.max(1.5,h.r*s),0,7),e.fill()}if(Fi()){e.lineWidth=2.5;for(let h of d.def.segs)e.strokeStyle=h.dead?"#ff4a3a":"#e8d8b0",e.beginPath(),e.arc(c,l,33*s,h.a-pi/2,h.a+pi/2),e.stroke()}e.fillStyle="#eee",e.beginPath(),e.arc(c,l,Math.max(3,11*s),0,7),e.fill();for(let h of d.pads){if(!ei(h))continue;let[u,p]=a(h.dx,h.dz);if(!(u<-4||p<-4||u>t+4||p>t+4)){if(h.down){e.fillStyle="#ff4a3a",e.fillRect(u-2.5,p-2.5,5,5);continue}h.l>=Xn(h)||(e.fillStyle=d.S.coins>=cs(h)-h.paid?"#ffd23a":"rgba(255,255,255,.55)",e.fillRect(u-2,p-2,4,4))}}for(let h of d.chests){let[u,p]=a(h.x,h.z);e.fillStyle="#ffb02a",e.beginPath(),e.arc(u,p,3,0,7),e.fill()}if(d.portal){let[h,u]=a(d.portal.x,d.portal.z);e.fillStyle="#c07aff",e.beginPath(),e.arc(h,u,4,0,7),e.fill()}for(let h of d.loot){let[u,p]=a(h.x,h.z);e.fillStyle=Ln[h.it.r].col,e.beginPath(),e.arc(u,p,3,0,7),e.fill()}for(let h of d.enemies){let[u,p]=a(h.x,h.z);if(u<0||p<0||u>t||p>t)continue;e.fillStyle=h.raid?"#ff2a2a":"#ff9a7a";let m=h.T.boss?6:2.6;e.fillRect(u-m/2,p-m/2,m,m)}e.fillStyle="#4ad0ff",e.strokeStyle="#fff",e.lineWidth=2,e.beginPath(),e.arc(t/2,t/2,4.5,0,7),e.fill(),e.stroke(),e.restore(),e.strokeStyle=d.raid?"rgba(255,90,70,.9)":"rgba(255,255,255,.6)",e.lineWidth=3,e.beginPath(),e.arc(t/2,t/2,t/2-2,0,7),e.stroke()}function Px(i,e,t,n,s){if(!n){i.style.display="none";return}let r=Th(e,0,t),o=innerWidth,a=innerHeight;if(r.x>40&&r.x<o-40&&r.y>110&&r.y<a-60){i.style.display="none";return}let c=o/2,l=a/2,h=Math.atan2(r.y-l,r.x-c),u=Math.min((o/2-44)/Math.abs(Math.cos(h)||1e-6),(a/2-s)/Math.abs(Math.sin(h)||1e-6));i.style.display="block",i.style.transform=`translate(${c+Math.cos(h)*u}px,${l+Math.sin(h)*u}px) translate(-50%,-50%) rotate(${h}rad)`}var Ih=[];function ow(){let i=0,e=(t,n,s,r,o)=>{if(i>=12)return;let a=Th(t,n,s);if(a.behind||a.x<-40||a.x>innerWidth+40||a.y<60||a.y>innerHeight)return;let c=Ih[i];c||(c=document.createElement("div"),c.className="repair",z("floats").appendChild(c),Ih[i]=c),c.style.display="",c.textContent=o+" "+go(r),c.style.transform=`translate(${a.x}px,${a.y}px) translate(-50%,-50%)`,i++};if(ht==="play"&&d.def&&!d.dungeon){if(Fi())for(let n of d.def.segs)n.dead&&e(n.x,6,n.z,n.reT,"\u{1F528}");for(let n of d.pads)n.down&&e(n.x,7,n.z,n.reT,"\u{1F528}");let t=_r();d.def.bombs.forEach((n,s)=>{s<t.n&&!n.armed&&e(n.x,2,n.z,n.reT,"\u{1F4A3}")})}for(let t=i;t<Ih.length;t++)Ih[t].style.display="none"}function cw(){let i=d.guide&&d.guide.pad;Px(z("guideEdge"),i?i.dx:0,i?i.dz:0,ht==="play"&&i&&d.S.coins>=d.guide.cost*.999&&d.curPad!==i,90);let e=d.raid||d.pending?wc:[];for(let t=0;t<3;t++){let n=z("raidArrow"+(t||"")),s=e[t],r=0,o=0;if(s!==void 0){r=Math.cos(s)*80,o=Math.sin(s)*80;let a=d.enemies.filter(c=>c.raid&&Math.abs(Math.atan2(Math.sin(Math.atan2(c.z,c.x)-s),Math.cos(Math.atan2(c.z,c.x)-s)))<.6);a.length&&(r=a.reduce((c,l)=>c+l.x,0)/a.length,o=a.reduce((c,l)=>c+l.z,0)/a.length)}Px(n,r,o,s!==void 0&&ht==="play",140)}ow()}var Fp=["sTitle","sMenu","sShop","sDefeat","sVictory","sHelp","sNew","sHero","sDaily","sSpin","sSettings","sOffline","sItem","sColl","sAch","sPass","sPrestige","sDialog"],Ec=null;function ln(i,e){for(let t of Fp)z(t).classList.toggle("hidden",t!==i);z("hud").classList.toggle("hidden",ht==="title"||ht==="boot"),i&&i!=="sTitle"&&ht==="play"&&(ht="paused"),Ec=e||(ht==="title"?"sTitle":"sMenu"),zi()}function pr(){for(let i of Fp)z(i).classList.add("hidden");z("hud").classList.remove("hidden"),ht="play"}function kp(){Ec==="play"?pr():ln(Ec)}var lw=["","\u{1F33F}","\u{1F332}","\u{1F33E}","\u{1F3DC}\uFE0F","\u2744\uFE0F","\u{1F344}","\u{1F48E}","\u{1F30B}"];function hw(){if(!d.S||!d.def)return;let i=d.S,e=Ht(),t=_i(),n=d.def.segs,s=Fi()?Math.round(n.reduce((o,a)=>o+a.hp,0)/n.reduce((o,a)=>o+a.max,0)*100)+"%"+(n.some(o=>o.dead)?" \u{1F528}":""):"Not built",r=d.raid?"Under attack!":d.peaceT>0?"\u{1F6E1}\uFE0F Peace "+go(d.peaceT):"Night in "+go(d.raidT);z("pmCard").innerHTML=`<div class="land"><div class="li">${lw[i.ring]}</div><div><b>${Dn[i.ring].name}</b><small>Land ${i.ring} / 8 \xB7 Kingdom ${(e*100).toFixed(1)}%</small></div></div><div class="pb"><i style="width:${e*100}%"></i></div>
    <div class="st"><span>\u{1F3F0} Castle</span><b>${ke(d.castle.hp)} / ${ke(t.maxhp)}</b></div><div class="st"><span>\u{1F9F1} Walls</span><b>${s}</b></div><div class="st"><span>\u2694 Raids</span><b>${r}</b></div><div class="st"><span>\u23F1 Played</span><b>${xo(i.time)}</b></div>`}function zi(){document.querySelectorAll(".gemTxt").forEach(t=>t.textContent=ke(d.S.gems)),document.querySelectorAll(".coinTxt2").forEach(t=>t.textContent=ke(d.S.coins));let i=Zr();z("continueBtn").classList.toggle("fresh",!i),z("newBtn").classList.toggle("hidden",!i),z("continueSub").textContent=i?`${Dn[i.ring||1].name} \xB7 Hero Lv ${i.hlvl||1} \xB7 ${xo(i.time||0)}`:"";let e=ss();z("tPassTxt").textContent=`Tier ${e} / ${is} \xB7 ends in ${R0()}d`+(gi().prem?" \xB7 \u{1F451} Premium":""),z("tPassFill").style.width=e/is*100+"%",z("tDaily").classList.toggle("glow",!oa().claimed),z("tSpin").classList.toggle("glow",Po()),z("achDotT").classList.toggle("hidden",!rd()),z("tLvl").textContent=d.S.hlvl,z("tPower").textContent="\u2694 Power "+ke(ud()+d.S.hlvl*10)+(d.S.crowns?" \xB7 \u{1F451}"+d.S.crowns:""),z("sMenu").classList.contains("hidden")||hw()}var go=i=>(i=Math.max(0,Math.ceil(i)),Math.floor(i/60)+":"+String(i%60).padStart(2,"0")),xo=i=>{i=Math.floor(i);let e=Math.floor(i/3600),t=Math.floor(i%3600/60);return e?`${e}h ${t}m`:`${t}m ${i%60}s`},Nh="gear";function ki(){document.querySelectorAll("#sHero .tab").forEach(n=>n.classList.toggle("on",n.dataset.t===Nh));let i=d.S,e=d.B,t=z("heroBody");if(Nh==="gear"){let n='<div class="slots">'+Ns.map(r=>{let o=i.inv.find(a=>a.id===i.eq[r.id]);return`<div class="slot" data-id="${o?o.id:""}" style="${o?"border-color:"+Ln[o.r].col:""}"><div class="si">${r.icon}</div><div class="sn">${o?o.name:r.name}</div></div>`}).join("")+"</div>";n+=`<div class="invHead"><b>Bag ${i.inv.length}/60</b><button class="mini" id="salvJunk">\u267B Salvage common/uncommon</button></div><div class="inv">`,n+=i.inv.slice().sort((r,o)=>o.r-r.r||os(o)-os(r)).map(r=>`<div class="it ${i.eq[r.slot]===r.id?"eq":""}" data-id="${r.id}" style="border-color:${Ln[r.r].col};background:linear-gradient(180deg,${Ln[r.r].col}33,rgba(0,0,0,.3))"><span>${Ns.find(o=>o.id===r.slot).icon}</span><small>${Ln[r.r].name[0]}</small></div>`).join("")+"</div>",i.inv.length||(n+='<div class="sub">Loot drops from carrots, bosses and chests. Rarer items glow with a light beam.</div>'),t.innerHTML=n,t.querySelectorAll("[data-id]").forEach(r=>r.onclick=()=>{r.dataset.id&&dw(r.dataset.id)});let s=z("salvJunk");s&&(s.onclick=()=>{let r=dd();Lt(`\u267B Salvaged ${r.n} items for ${ke(r.v)} coins`),ki()})}else if(Nh==="skills"){let n=`<div class="spLine">Skill points: <b>${i.sp}</b> &nbsp;\xB7&nbsp; Hero level ${i.hlvl}<button class="mini" id="skReset">Reset</button></div><div class="trees">`;for(let s of["Ranger","Warrior","Lord"]){n+=`<div class="tree"><h4>${s} <small>${Ro(s)}</small></h4>`;for(let r of Qr.filter(o=>o.tree===s)){let o=aa(r.id),a=Wc(r),c=r.req&&Ro(s)<r.req;n+=`<button class="skill ${a?"can":""} ${c?"lock":""} ${o>=r.max?"max":""}" data-s="${r.id}"><span class="ski">${c?"\u{1F512}":r.icon}</span><b>${r.name}</b><small>${r.desc}</small><em>${o}/${r.max}</em></button>`}n+="</div>"}t.innerHTML=n+"</div>",t.querySelectorAll("[data-s]").forEach(s=>s.onclick=()=>{pd(s.dataset.s)&&(Be("level"),ki())}),z("skReset").onclick=()=>{md(),ki()}}else{let n=vi(),s=sn(),r=yi(),o=[["Weapon",n.name+" +"+n.sub],["Damage",ke(n.dmg)],["Fire rate",n.rate.toFixed(1)+"/s"],["Crit",e.crit.toFixed(0)+"% \xB7 x"+(1+e.critD/100).toFixed(1)],["Health",ke(s.maxhp)],["Speed",s.spd.toFixed(1)],["Magnet",s.mag.toFixed(0)],["Army",r.count?r.count+" "+fi[r.tier].name:"None"],["Coin bonus","+"+(e.coin||0).toFixed(0)+"%"],["Tower bonus","+"+(e.tdmg||0).toFixed(0)+"%"],["Loot luck","+"+(e.luck||0).toFixed(0)+"%"],["Cooldowns","-"+(e.cdr||0).toFixed(0)+"%"],["Carrots smashed",i.st.kills.toLocaleString("en")],["Best combo",i.st.bestCombo],["Bosses",i.st.bosses],["Raids survived",i.st.raids],["Chests",i.st.chests],["Loot found",i.st.loot||0],["Play time",xo(i.time)],["Kingdom",(Ht()*100).toFixed(1)+"%"]];t.innerHTML=`<div class="statsGrid">${o.map(a=>`<div><span>${a[0]}</span><b>${a[1]}</b></div>`).join("")}</div>`}}function dw(i){let e=d.S.inv.find(r=>r.id===i);if(!e)return;let t=Ln[e.r],n=d.S.eq[e.slot]===e.id,s=d.S.inv.find(r=>r.id===d.S.eq[e.slot]);z("itemBody").innerHTML=`<div class="itemCard" style="border-color:${t.col}"><div class="big">${Ns.find(r=>r.id===e.slot).icon}</div><div style="color:${t.col};font-weight:900">${t.name} \xB7 Item level ${e.lvl}</div><h3>${e.name}</h3>${Object.keys(e.st).map(r=>`<div class="afx">+${e.st[r]}% ${xr[r].name}</div>`).join("")}${s&&!n?`<div class="cmp">Score ${os(e).toFixed(1)} vs equipped ${os(s).toFixed(1)}</div>`:""}</div>`,z("itEquip").classList.toggle("hidden",n),z("itEquip").onclick=()=>{hd(i),Be("level"),ln("sHero",Ec==="sHero"?"play":Ec),ki()},z("itSalv").textContent="\u267B Salvage (+"+ke(Co(e))+")",z("itSalv").onclick=()=>{Vc(i),ln("sHero","play"),ki()},z("itBack").onclick=()=>{ln("sHero","play"),ki()},ln("sItem","sHero")}var bc="deals";function Sc(){document.querySelectorAll("#sShop .tab").forEach(n=>n.classList.toggle("on",n.dataset.t===bc));let i=vd(),e=Math.floor(i/36e5),t=Math.floor(i%36e5/6e4);z("dealTimer").textContent=bc==="deals"?`Limited deals refresh in ${e}h ${t}m`:bc==="coins"?"Coin packs grow with your kingdom":"",z("shopList").innerHTML=Pc.filter(n=>n.tab===bc).map(n=>{let s=n.once&&d.S.shop[n.id],r=n.timed&&d.S.shop[n.id]===Math.floor(Date.now()/(6*3600*1e3)),o=n.coinMin?` (\u2248${ke(Jt()*60*n.coinMin)} \u{1FA99})`:"",a=s?"OWNED":r?"BOUGHT":n.gemCost?"\u{1F48E} "+ke(n.gemCost):`<s>${n.price}</s> FREE`;return`<div class="sitem ${n.tag?"tagged":""}">${n.tag?`<div class="tag">${n.tag}</div>`:""}<div class="sic">${n.icon}</div><div class="sinf"><b>${n.name}</b><small>${n.desc}${o}</small></div><button data-b="${n.id}" ${s||r?"disabled":""}>${a}</button></div>`}).join(""),z("shopList").querySelectorAll("[data-b]").forEach(n=>n.onclick=()=>{let s=yd(n.dataset.b);s&&s.ok?(Be("big"),Lt("\u{1F6D2} "+s.msg)):s&&Lt("\u26A0 "+s.msg),Sc(),zi()})}function Dh(){let i=oa();z("dailyGrid").innerHTML=Rc.map((e,t)=>{let n=t<i.day||i.claimed&&t===i.day,s=t===i.day&&!i.claimed,r=e.coins?ke(Jt()*60*e.coins)+" \u{1FA99}":e.gems?e.gems+" \u{1F48E}"+(e.item?"<br>+ Epic gear":""):e.spins+" spins";return`<div class="day ${n?"got":""} ${s?"cur":""} ${t===6?"d7":""}"><b>Day ${t+1}</b><div>${t===6?"\u{1F451}":e.gems?"\u{1F48E}":e.spins?"\u{1F3A1}":"\u{1FA99}"}</div><small>${r}</small>${n?"<em>\u2713</em>":""}</div>`}).join(""),z("claimDaily").disabled=i.claimed,z("claimDaily").textContent=i.claimed?"Come back tomorrow!":"Claim Day "+(i.day+1)}var Fh=0,Bh=!1;function Ox(){let i=z("wheel"),e=i.getContext("2d"),t=i.width,n=t/2-6,s=vr.length;e.clearRect(0,0,t,t),e.save(),e.translate(t/2,t/2),e.rotate(Fh),vr.forEach((r,o)=>{let a=o/s*Math.PI*2,c=(o+1)/s*Math.PI*2;e.beginPath(),e.moveTo(0,0),e.arc(0,0,n,a,c),e.closePath(),e.fillStyle=r.col,e.fill(),e.strokeStyle="#fff",e.lineWidth=3,e.stroke(),e.save(),e.rotate((a+c)/2),e.fillStyle="#1a1020",e.font="900 15px system-ui",e.textAlign="right",e.fillText(r.label,n-12,5),e.restore()}),e.restore(),e.beginPath(),e.arc(t/2,t/2,22,0,7),e.fillStyle="#fff",e.fill(),e.font="20px sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText("\u{1F955}",t/2,t/2+1)}function Tc(){Ox();let i=Po();z("spinInfo").textContent=`Tokens: ${d.S.spin.tokens} \xB7 ${d.S.spin.lastFree!==uw()?"Free spin ready!":"Free spin used today"}`,z("spinBtn").disabled=!i||Bh}var uw=()=>{let i=new Date;return i.getFullYear()*1e4+(i.getMonth()+1)*100+i.getDate()};function fw(){if(Bh)return;let i=xd();if(!i)return;Bh=!0,Tc();let e=vr.length,t=-Math.PI/2-(i.idx+.5)/e*Math.PI*2,n=Fh,s=t-Math.PI*2*6-(n-t)%(Math.PI*2),r=performance.now(),o=3800,a=-1,c=l=>{let h=Math.min(1,(l-r)/o),u=1-Math.pow(1-h,4);Fh=n+(s-n)*u,Ox();let p=Math.floor(((-Fh-Math.PI/2)%(Math.PI*2)+Math.PI*4)%(Math.PI*2)/(Math.PI*2)*e);p!==a&&(a=p,Be("tick")),h<1?requestAnimationFrame(c):(Bh=!1,Be("big"),z("spinInfo").textContent="\u{1F389} You won: "+i.got,setTimeout(Tc,1600),zi())};requestAnimationFrame(c)}function Ix(){document.querySelectorAll("[data-q]").forEach(i=>i.classList.toggle("on",i.dataset.q===xt.quality)),z("volMusic").value=xt.music*100,z("volSfx").value=xt.sfx*100,z("tAim").checked=xt.manualAim,z("tEquip").checked=xt.autoEquip,z("tIntro").checked=xt.intro,z("codeMsg").textContent=""}function pw(){ht="over";let i=Zr();z("defeatSub").textContent=i?`Your last checkpoint: ${Dn[i.ring||1].name}, hero level ${i.hlvl||1}, ${xo(i.time||0)} played.`:"No checkpoint yet. You will start a new kingdom.",setTimeout(()=>ln("sDefeat"),1200)}function fo(i){Yc(i),Object.assign(d.S.set,{manualAim:xt.manualAim,autoEquip:xt.autoEquip}),wp(),Mc=-1,wc=[],z("raidWarn").classList.remove("show"),Yr("calm"),ht="play",pr(),Gh=0,i||mr(!1);let e=_d();e&&(z("offTxt").textContent=`You were away for ${xo(e.secs)}. Your gold mines earned:`,z("offCoins").textContent=ke(e.coins)+" \u{1FA99}",zp=e.coins,ln("sOffline","play")),Hx(),zi(),!i&&!e&&setTimeout(()=>{ht==="play"&&Bp(ra())},1500)}var zp=0;function Hx(){z("aimHint").classList.toggle("hidden",!xt.manualAim)}function mw(){let i=(a,c)=>z(a).addEventListener("click",l=>{Rh(),c(l)});i("continueBtn",()=>fo(Zr())),i("newBtn",()=>{Zr()?ln("sNew","sTitle"):fo(null)}),i("newYes",()=>fo(null)),i("newNo",()=>ln("sTitle"));for(let[a,c,l]of[["tDaily","sDaily",Dh],["tSpin","sSpin",Tc],["tShop","sShop",Sc],["tHero","sHero",ki],["tSettings","sSettings",Ix],["tColl","sColl",po],["tAch","sAch",Up],["tPass","sPass",()=>{Ji.scrolled=!1,Ji()}],["mColl","sColl",po],["mAch","sAch",Up],["mPass","sPass",Ji],["mPrestige","sPrestige",xw],["tHeroNav","sHero",ki],["tCollNav","sColl",()=>{wn="mount",po()}],["tPassNav","sPass",Ji],["tHelpNav","sHelp",null],["hShop","sShop",Sc],["hHero","sHero",ki],["hDaily","sDaily",Dh],["hSpin","sSpin",Tc],["mShop","sShop",Sc],["mHero","sHero",ki],["mDaily","sDaily",Dh],["mSpin","sSpin",Tc],["mSettings","sSettings",Ix],["mHelp","sHelp",null]])i(a,()=>{let h=ht==="title"?"sTitle":a[0]==="h"?"play":"sMenu";ln(c,h),l&&l()});document.querySelectorAll(".backBtn").forEach(a=>a.addEventListener("click",()=>{Rh(),kp()})),i("menuBtn",()=>ln("sMenu","play")),i("resumeBtn",pr),i("resumeX",pr);let e=()=>{Vh()?mr(!0):Lt("\u26A0 Can't save during a raid or when the castle is badly damaged")};i("saveBtn",e),i("mSave",e),i("mQuit",()=>{Vh()&&mr(!1),ht="title",Yr("calm"),ln("sTitle")}),i("loadCk",()=>fo(Zr())),i("victoryOk",pr),i("dlgOk",()=>kp()),z("kingTalk").onclick=()=>z("kingTalk").classList.remove("show"),z("storyCard").onclick=()=>Bp(ra()),i("passPrem",()=>{gi().prem=!0,Be("big"),Li("\u{1F451}","PREMIUM PASS UNLOCKED!","Exclusive mounts, pet, skins and +25% pass XP"),Ji()}),i("passClaimAll",()=>{let a=P0();a.length&&(Be("big"),Lt("\u{1F381} "+a.slice(0,6).join(", ")+(a.length>6?" and "+(a.length-6)+" more":"")),Ji(),zi())}),document.querySelectorAll("#passTabs .tab").forEach(a=>a.onclick=()=>{Oh=a.dataset.t,Ji()}),i("presGo",()=>{if(!cd())return;let a=k0();try{localStorage.setItem(Hh,JSON.stringify(a))}catch{}fo(a),Li("\u{1F451}","KINGDOM ASCENDED!","Crowns: "+d.S.crowns+". Rebuild stronger than ever!")}),document.querySelectorAll("#sColl .tab").forEach(a=>a.onclick=()=>{wn=a.dataset.t,po()}),i("claimDaily",()=>{let a=gd();a&&(Be("big"),Lt("\u{1F381} Day "+(a.day+1)+": "+a.got.join(", ")),Dh(),zi())}),i("spinBtn",fw),i("offOk",()=>{d.S.coins+=zp,Be("coin"),pr()}),i("offX2",()=>{d.S.coins+=zp*2,Be("big"),pr()}),document.querySelectorAll("#sHero .tab").forEach(a=>a.onclick=()=>{Nh=a.dataset.t,ki()}),document.querySelectorAll("#sShop .tab").forEach(a=>a.onclick=()=>{bc=a.dataset.t,Sc()}),document.querySelectorAll("[data-q]").forEach(a=>a.onclick=()=>{xt.quality!==a.dataset.q&&(xt.quality=a.dataset.q,uo(),d.S&&ht!=="title"&&mr(!1),Lt("Restarting with "+a.dataset.q+" graphics\u2026"),setTimeout(()=>location.reload(),600))}),z("volMusic").oninput=a=>{xt.music=a.target.value/100,uo()},z("volSfx").oninput=a=>{xt.sfx=a.target.value/100,uo()},z("tAim").onchange=a=>{xt.manualAim=a.target.checked,uo(),Hx()},z("tEquip").onchange=a=>{xt.autoEquip=a.target.checked,uo()},z("tIntro").onchange=a=>{xt.intro=a.target.checked,uo()},i("codeGo",()=>{let a=Pd(z("codeIn").value);z("codeMsg").textContent=a.msg,z("codeMsg").className=a.ok?"ok":"bad",a.ok&&(Be("big"),zi())}),z("codeIn").addEventListener("keydown",a=>{a.key==="Enter"&&z("codeGo").click()}),i("resetBtn",()=>{if(Dx){try{localStorage.removeItem(Hh)}catch{}location.reload()}else Dx=!0,z("resetBtn").textContent="Tap again to delete everything"});for(let a of Bx)z("ab_"+a).addEventListener("pointerdown",c=>{c.stopPropagation(),c.preventDefault(),Rh(),ht==="play"&&Sr(a)});let t=z("c"),n={id:null,ox:0,oy:0},s={id:null,ox:0,oy:0};t.addEventListener("pointerdown",a=>{if(Rh(),ht==="play"){if(xt.manualAim&&a.clientX>innerWidth*.5&&s.id===null){s.id=a.pointerId,s.ox=a.clientX,s.oy=a.clientY;try{t.setPointerCapture(a.pointerId)}catch{}Lh("joyA",s.ox,s.oy,0,0);return}if(n.id===null){n.id=a.pointerId,n.ox=a.clientX,n.oy=a.clientY;try{t.setPointerCapture(a.pointerId)}catch{}Lh("joy",n.ox,n.oy,0,0)}}}),t.addEventListener("pointermove",a=>{let c=a.pointerId===n.id?n:a.pointerId===s.id?s:null;if(!c)return;let l=a.clientX-c.ox,h=a.clientY-c.oy,u=Math.hypot(l,h),p=60;u>p&&(c.ox+=l/u*(u-p),c.oy+=h/u*(u-p),l=a.clientX-c.ox,h=a.clientY-c.oy);let m=l/p,f=h/p;Math.hypot(m,f)<.12&&(m=f=0),c===n?(d.joy.x=m,d.joy.z=f,Lh("joy",c.ox,c.oy,l,h)):(d.aimStick.x=m,d.aimStick.z=f,Lh("joyA",c.ox,c.oy,l,h))});let r=a=>{a.pointerId===n.id&&(n.id=null,d.joy.x=d.joy.z=0,z("joy").style.display="none"),a.pointerId===s.id&&(s.id=null,d.aimStick.x=d.aimStick.z=0,z("joyA").style.display="none")};t.addEventListener("pointerup",r),t.addEventListener("pointercancel",r);let o={};addEventListener("keydown",a=>{o[a.key.toLowerCase()]=!0,ht==="play"&&(a.key===" "&&Sr("storm"),a.key==="q"&&Sr("charge"),a.key==="e"&&Sr("slam"),a.key==="r"&&Sr("cry")),a.key==="Escape"&&window.__onBack()}),addEventListener("keyup",a=>{o[a.key.toLowerCase()]=!1}),setInterval(()=>{if(n.id!==null||!d.S)return;let a=0,c=0;(o.a||o.arrowleft)&&a--,(o.d||o.arrowright)&&a++,(o.w||o.arrowup)&&c--,(o.s||o.arrowdown)&&c++,Object.keys(o).length&&(d.joy.x=a,d.joy.z=c)},30),addEventListener("resize",_p),document.addEventListener("visibilitychange",()=>{document.hidden&&window.__appPause()}),addEventListener("contextmenu",a=>a.preventDefault())}var Dx=!1;function Lh(i,e,t,n,s){let r=z(i);r.style.display="block",r.style.transform=`translate(${e}px,${t}px)`,r.querySelector(".knob").style.transform=`translate(${n}px,${s}px)`}window.__onBack=function(){if(ht==="play")return ln("sMenu","play"),!0;let i=Fp.find(e=>!z(e).classList.contains("hidden"));return ht==="paused"?(i==="sDefeat"||(i==="sMenu"?pr():kp()),!0):i&&i!=="sTitle"?(ln("sTitle"),!0):!1};window.__appPause=function(){ht==="play"&&ln("sMenu","play"),d.S&&Vh()&&ht!=="title"&&ht!=="boot"&&mr(!1)};var wn="pet";function po(){document.querySelectorAll("#sColl .tab").forEach(o=>o.classList.toggle("on",o.dataset.t===wn));let i=d.S,e=wn==="pet"?gn:wn==="mount"?Bi:wn==="skin"?ts:ns,t=wn==="pet"?i.pets:wn==="mount"?i.mounts:wn==="skin"?i.skins:i.tskins,n=wn==="pet"?i.pet:wn==="mount"?i.mount:wn==="skin"?i.skin:i.tskin,s="";if(wn==="pet"&&i.pet){let o=i.petLv[i.pet]||1;s+=`<div class="sub">${gn[i.pet].icon} ${gn[i.pet].name} level ${o}/10 ${o<10?`<button class="mini" id="petUp">\u2B06 Level up \u{1F48E}${od(o)}</button>`:""}</div>`}for(let o in e){let a=e[o],c=t.includes(o),l=n===o,h=a.icon||(wn==="skin"?"\u{1F6E1}\uFE0F":"\u{1F3F0}"),u=l?"EQUIPPED":c?"Equip":a.cost<0?"Royal Pass":"\u{1F48E} "+ke(a.cost);s+=`<div class="coll ${l?"on":""}"><div class="ci">${h}</div><div class="cn"><b>${a.name}</b><small>${a.desc||(wn==="skin"?"Armor colors for your knight":"New look for all your towers")}</small></div><button data-c="${o}" ${l||a.cost<0&&!c?"disabled":""}>${u}</button></div>`}z("collList").innerHTML=s,z("collList").querySelectorAll("[data-c]").forEach(o=>o.onclick=()=>{let a=ad(wn,o.dataset.c);Lt(a.ok?"\u2705 "+a.msg:"\u26A0 "+a.msg,!0),a.ok&&Be("level"),po(),zi()});let r=z("petUp");r&&(r.onclick=()=>{L0()?(Be("level"),po(),zi()):Lt("\u26A0 Not enough gems",!0)})}function Up(){let i=Oi.filter(rs).length;z("achSum").textContent=`${i} / ${Oi.length} trophies \xB7 ${rd()} rewards to claim`;let e=Oi.slice().sort((t,n)=>(d.S.ach[t.id]?2:rs(t)?0:1)-(d.S.ach[n.id]?2:rs(n)?0:1));z("achList").innerHTML=e.map(t=>{let n=rs(t),s=d.S.ach[t.id],r=sd(t.stat);return`<div class="ach ${n?"done":""} ${s?"claimed":""}"><div class="ai">${t.icon}</div><div class="an"><b>${t.name}</b><small>${t.desc} \xB7 ${ke(Math.min(r,t.n))}/${ke(t.n)}</small></div>${n&&!s?`<button data-a="${t.id}">+${t.gems}\u{1F48E}</button>`:s?"\u2713":`<small>+${t.gems}\u{1F48E}</small>`}</div>`}).join(""),z("achList").querySelectorAll("[data-a]").forEach(t=>t.onclick=()=>{D0(t.dataset.a)&&(Be("coin"),Up(),zi())})}function gw(i){let e=[];return i.gems&&(i.item!==void 0||i.mount||i.pet)&&e.push("+"+ke(i.gems)+" \u{1F48E}"),i.spins&&(i.gems||i.coinMin)&&e.push("+"+i.spins+" \u{1F3A1}"),i.mount?{ic:Bi[i.mount].icon,t:Bi[i.mount].name,s:"Flying mount",ex:"MOUNT",x:e}:i.pet?{ic:gn[i.pet].icon,t:gn[i.pet].name,s:"Pet",ex:"PET",x:e}:i.skin?{ic:"\u{1F6E1}\uFE0F",t:ts[i.skin].name,s:"Armor skin",ex:"SKIN",x:e}:i.tskin?{ic:"\u{1F3F0}",t:ns[i.tskin].name,s:"Tower skin",ex:"TOWERS",x:e}:i.item!==void 0?{ic:i.item>=4?"\u{1F31F}":i.item===3?"\u{1F52E}":"\u{1F537}",t:["","","Rare","Epic","Legendary"][i.item]+" gear"+(i.item2!==void 0?" \xD72":""),s:i.star||"",x:e}:i.gems?{ic:"\u{1F48E}",t:ke(i.gems)+" gems",s:i.coinMin?"+ "+ke(Jt()*60*i.coinMin)+" \u{1FA99}":i.spins?"+ "+i.spins+" spins":"",x:[]}:i.spins?{ic:"\u{1F3A1}",t:i.spins+" spins",s:i.coinMin?"+ "+ke(Jt()*60*i.coinMin)+" \u{1FA99}":"",x:[]}:{ic:"\u{1FA99}",t:ke(Jt()*60*i.coinMin)+" coins",s:"",x:[]}}var Oh="track";function Ji(){let i=gi(),e=ss(),t=id();z("psSeason").textContent="SEASON "+A0(),z("psTimer").textContent="\u23F3 Season ends in "+Math.floor(t/864e5)+"d "+Math.floor(t%864e5/36e5)+"h \xB7 new rewards every month",z("psTier").textContent=e,z("passSum").textContent=e>=is?"Pass complete! \u{1F3C6}":`${ke(i.xp%Mr)} / ${ke(Mr)} XP to tier ${e+1} \xB7 from kills, raids, quests, missions`,z("passFill").style.width=(e>=is?100:i.xp%Mr/Mr*100)+"%";let n=Gs.reduce((c,l)=>c+(l.prem.gems||0),0),s=Gs.filter(c=>c.prem.item===4).length+Gs.filter(c=>c.prem.item2===4).length;z("psValue").textContent=`2 flying mounts \xB7 Phoenix pet \xB7 2 armor skins \xB7 tower skin \xB7 ${s} Legendary \xB7 ${ke(n)} \u{1F48E} \xB7 +25% XP`,z("passPrem").classList.toggle("hidden",i.prem),z("psPremOn").classList.toggle("hidden",!i.prem),document.querySelectorAll("#passTabs .tab").forEach(c=>c.classList.toggle("on",c.dataset.t===Oh));let r=I0();if(z("passClaimAll").classList.toggle("hidden",!r||Oh!=="track"),z("passClaimAll").textContent="\u{1F381} Claim all rewards ("+r+")",Oh==="missions"){let c=864e5-Date.now()%864e5,l=h=>{let u=nd(h);return`<div class="psMis ${h.done?"done":""}"><b>${h.done?"\u2705 ":""}${h.txt}</b><em>+${ke(h.xp)} XP</em><div class="qb"><i style="width:${u/h.n*100}%"></i></div><small style="font-size:10px;color:#aab4cc">${ke(u)} / ${ke(h.n)}</small></div>`};z("passBody").innerHTML=`<div class="psMh">DAILY<small>new in ${Math.floor(c/36e5)}h ${Math.floor(c%36e5/6e4)}m</small></div>`+i.dm.list.map(l).join("")+'<div class="psMh">WEEKLY<small>bigger rewards, reset every week</small></div>'+i.wm.list.map(l).join("");return}let o=(c,l,h)=>{let u=gw(c),p=(h?i.cp:i.cf).includes(l),m=l<=e&&!p&&(!h||i.prem);return`<div class="psCell ${h?"prem":"free"} ${u.ex&&h?"ex":""} ${p?"got":m?"ok":""} ${h&&!i.prem?"lock":""}" data-p="${l}" data-m="${h?1:0}">${u.ex?`<div class="tg">${h?"EXCLUSIVE ":""}${u.ex}</div>`:""}<div class="ri">${u.ic}</div><div class="rt">${u.t}<small>${[u.s].concat(u.x).filter(Boolean).join(" \xB7 ")}</small></div></div>`};z("passBody").innerHTML='<div class="psCols"><span></span><span>FREE</span><span>\u{1F451} PREMIUM</span></div>'+Gs.map(c=>`<div class="psRow ${c.t<=e?"reached":""}" ${c.t===Math.min(is,e+1)?'id="psCur"':""}><div class="psT">${c.t}</div>${o(c.free,c.t,!1)}${o(c.prem,c.t,!0)}</div>`).join(""),z("passBody").querySelectorAll("[data-p]").forEach(c=>c.onclick=()=>{let l=Bc(+c.dataset.p,c.dataset.m==="1");l?(Be("big"),Lt("\u{1F396}\uFE0F "+l.join(", ")),Ji(),zi()):c.dataset.m==="1"&&!i.prem&&Lt("\u{1F451} Unlock Premium to claim this",!0)});let a=z("psCur");a&&!Ji.scrolled&&(Ji.scrolled=!0,setTimeout(()=>a.scrollIntoView({block:"center"}),30))}function xw(){let i=cd();z("presGo").disabled=!i,z("presTxt").innerHTML=i?`Rebuild your kingdom from the start with royal power.<br><br>You gain <b style="color:#ffd23a">+${ld()} \u{1F451} Crowns</b> (each gives +5% damage, coins, towers and army).<br>You keep: gems, gear, hero level, skills, pets, mounts, skins, trophies and perks.<br>Carrots get 35% tougher each time.<br><br>Crowns now: ${d.S.crowns}`:"Defeat the Carrot King or reach 85% kingdom progress to ascend. Each ascension gives permanent \u{1F451} Crowns."}var Lx=null;function Bp(i){i&&(z("ktTxt").textContent=i.d,z("ktTask").textContent="\u{1F4DC} "+i.t,z("kingTalk").classList.add("show"),z("tip").classList.remove("show"),clearTimeout(Lx),Lx=setTimeout(()=>z("kingTalk").classList.remove("show"),9e3))}var Np=performance.now(),kx=0,zx=!1;function Gx(i){let e=Math.min(.05,(i-Np)/1e3);if(Np=i,kx+=e,ht==="play"){let n=e>.034?2:1;for(let s=0;s<n;s++)Rd(e/n);Gh+=e,Gh>180&&Vh()&&mr(!1),d.paying>0&&Math.random()<.5&&Be("pay")}else ht==="title"&&(d.tod=(d.tod+e/300)%1);let t=d.events.splice(0);Oc(),mx(t),nw(t),gx(e,kx,ht==="title"?"title":"play"),ht!=="title"?(rw(e),cw()):Fx(e),requestAnimationFrame(Gx)}function vw(i){let e=z("introVideo"),t=z("intro"),n=!1,s=!1,r=()=>{n||(n=!0,z("introTap").classList.add("hidden"),t.classList.add("fadeOut"),i(),setTimeout(()=>{t.classList.add("hidden");try{e.pause(),e.removeAttribute("src"),e.load()}catch{}},500))};t.classList.remove("hidden"),e.onended=r,e.onerror=r,z("introSkip").onclick=a=>{a.stopPropagation(),r()},e.onplaying=()=>{s=!0};let o=()=>{z("introTap").classList.remove("hidden"),z("introTap").onclick=()=>{z("introTap").classList.add("hidden"),e.muted=!1,e.play().catch(r)}};try{let a=e.play();a&&a.catch&&a.catch(o)}catch{o()}setTimeout(()=>{!n&&!s&&z("introTap").classList.contains("hidden")&&r()},5e3)}function yw(){try{Yc(Zr()),Object.assign(d.S.set,{manualAim:xt.manualAim,autoEquip:xt.autoEquip}),dx(z("c"),xt.quality),mw(),z("loading").classList.add("hidden");let i=()=>{ht="title",ln("sTitle"),zx||(zx=!0,Np=performance.now(),requestAnimationFrame(Gx))};xt.intro?(ht="boot",vw(i)):i()}catch(i){throw z("loading").textContent="Error: "+i.message,i}}window.__AC={G:d,L:Dd,SY:Md,get mode(){return ht},set mode(i){ht=i},startFrom:fo,checkpoint:mr,loadSave:Zr,showScreen:ln,SET:xt};yw();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
