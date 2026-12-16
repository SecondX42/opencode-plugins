"use strict";Object.defineProperties(exports,{__esModule:{value:!0},[Symbol.toStringTag]:{value:"Module"}});const c=require("solid-js/web"),_t=require("@opencode/plugin/gui"),ct=require("solid-js"),qt=require("effect"),Pe=require("@opencode/plugin/rpc"),Ee=_t.Plugin.define({i18n:{en:{"command.open":"Open 2D stargate","command.open.description":"Show or hide the floating 2D stargate window","panel.title":"2D stargate","toast.noSession":"Open a session to show the stargate","window.close":"Close","window.settings":"Settings","window.resize":"Resize"},ru:{"command.open":"Открыть 2D stargate","command.open.description":"Показать или скрыть плавающее окно 2D stargate","panel.title":"2D stargate","toast.noSession":"Откройте сессию, чтобы показать stargate","window.close":"Закрыть","window.settings":"Настройки","window.resize":"Изменить размер"}}}),$={panel:{minHeight:250,background:["#02060d","#000409","#000206"]},window:{minWidth:240,minHeight:160},film:{color:"#7fdcff",opacity:.36,underOpacity:.34,spread:4.6,tear:.55,tearLife:1.2},beam:{color:"#ff6f24",coreColor:"#fff4dc",radius:.075,coreRadius:.032,length:6.5,chargeTime:1.4,descendTime:.14,pierceTime:.45,fadeTime:.35,impactKick:.09,falloff:.9,impactColor:"#ffb877",impactSize:.55,impactOpacity:.9,impactRadiusMin:.2,impactRadiusMax:8},launch:{color:"#7fdcff",coreColor:"#eafcff",radius:.06,coreRadius:.026,length:2.4,riseTime:.3,fadeTime:.12,falloff:1.2,radiusMin:.2,radiusMax:8},subagent:{scale:.45,max:4},motes:{size:.075,life:1.2,burst:56,speed:1.25,spread:.8,drag:1.8,rise:.55,wake:80},field:{wobble:.1,radius:1.9,speed:46,damping:4.5,memory:2.6},fog:{color:"#aac6da",opacity:.68,density:.46,life:4,gather:1.2,hold:.6,scale:1.1,layers:3,thickness:.34,thicken:1,relax:.5,damp:3,puffs:44},camera:{zoom:1,minZoom:.6,maxZoom:1.8,drift:.12,driftSpeed:.35}};function ze(t,e){const n=t,l=e;for(const s of Object.keys(l)){const u=l[s],b=n[s]??={};for(const M of Object.keys(u)){const v=u[M];b[M]=Array.isArray(v)?[...v]:v}}}function Pt(t){return{panel:{...t.panel,background:[...t.panel.background]},window:{...t.window},film:{...t.film},beam:{...t.beam},launch:{...t.launch},subagent:{...t.subagent},motes:{...t.motes},field:{...t.field},fog:{...t.fog},camera:{...t.camera}}}const B=(t,e,n,l)=>{const s=typeof t=="number"?t:Number(t);return Number.isFinite(s)?Math.min(n,Math.max(e,s)):l},Xt=(t,e,n,l)=>Math.round(B(t,e,n,l)),Rt=(t,e)=>typeof t=="string"&&/^#[0-9a-f]{6}$/i.test(t.trim())?t.trim().toLowerCase():e,Fe=(t,e)=>{const n=(Array.isArray(t)?t:[]).map(l=>Rt(l,e[0])).slice(0,8);return n.length?n:[...e]},wt=t=>t&&typeof t=="object"&&!Array.isArray(t)?t:{};function Te(t){const e=wt(t),n=wt(e.panel),l=wt(e.window),s=wt(e.film),u=wt(e.beam),b=wt(e.launch),M=wt(e.subagent),v=wt(e.motes),y=wt(e.field),p=wt(e.fog),P=wt(e.camera),T=Fe(n.background,$.panel.background);for(;T.length<3;)T.push(T[T.length-1]);const W=B(P.minZoom,.2,4,$.camera.minZoom),I=Math.max(W,B(P.maxZoom,.3,6,$.camera.maxZoom)),R=B(P.zoom,W,I,$.camera.zoom),q=B(u.radius,.01,1,$.beam.radius),O=Math.min(q,B(u.coreRadius,.004,1,$.beam.coreRadius)),K=B(u.impactRadiusMin,0,8,$.beam.impactRadiusMin),_=Math.max(K,B(u.impactRadiusMax,0,8,$.beam.impactRadiusMax)),X=B(b.radius,.01,1,$.launch.radius),V=Math.min(X,B(b.coreRadius,.004,1,$.launch.coreRadius)),J=B(b.radiusMin,0,8,$.launch.radiusMin),E=Math.max(J,B(b.radiusMax,0,8,$.launch.radiusMax));return{panel:{minHeight:B(n.minHeight,200,900,$.panel.minHeight),background:T},window:{minWidth:B(l.minWidth,160,2e3,$.window.minWidth),minHeight:B(l.minHeight,100,1400,$.window.minHeight)},film:{color:Rt(s.color,$.film.color),opacity:B(s.opacity,0,1,$.film.opacity),underOpacity:B(s.underOpacity,0,1,$.film.underOpacity),spread:B(s.spread,.5,10,$.film.spread),tear:B(s.tear,.05,3,$.film.tear),tearLife:B(s.tearLife,.2,6,$.film.tearLife)},beam:{color:Rt(u.color,$.beam.color),coreColor:Rt(u.coreColor,$.beam.coreColor),radius:q,coreRadius:O,length:B(u.length,.5,12,$.beam.length),chargeTime:B(u.chargeTime,.1,8,$.beam.chargeTime),descendTime:B(u.descendTime,.05,5,$.beam.descendTime),pierceTime:B(u.pierceTime,.05,5,$.beam.pierceTime),fadeTime:B(u.fadeTime,.05,5,$.beam.fadeTime),impactKick:B(u.impactKick,0,.4,$.beam.impactKick),falloff:B(u.falloff,.1,6,$.beam.falloff),impactColor:Rt(u.impactColor,$.beam.impactColor),impactSize:B(u.impactSize,.05,3,$.beam.impactSize),impactOpacity:B(u.impactOpacity,0,1,$.beam.impactOpacity),impactRadiusMin:K,impactRadiusMax:_},launch:{color:Rt(b.color,$.launch.color),coreColor:Rt(b.coreColor,$.launch.coreColor),radius:X,coreRadius:V,length:B(b.length,.5,12,$.launch.length),riseTime:B(b.riseTime,.05,5,$.launch.riseTime),fadeTime:B(b.fadeTime,.05,5,$.launch.fadeTime),falloff:B(b.falloff,.1,6,$.launch.falloff),radiusMin:J,radiusMax:E},subagent:{scale:B(M.scale,.1,1,$.subagent.scale),max:Xt(M.max,1,12,$.subagent.max)},motes:{size:B(v.size,.005,.4,$.motes.size),life:B(v.life,.15,5,$.motes.life),burst:Xt(v.burst,0,400,$.motes.burst),speed:B(v.speed,0,8,$.motes.speed),spread:B(v.spread,0,3,$.motes.spread),drag:B(v.drag,0,12,$.motes.drag),rise:B(v.rise,-3,6,$.motes.rise),wake:B(v.wake,0,400,$.motes.wake)},field:{wobble:B(y.wobble,0,.3,$.field.wobble),radius:B(y.radius,.2,6,$.field.radius),speed:B(y.speed,1,200,$.field.speed),damping:B(y.damping,.1,30,$.field.damping),memory:B(y.memory,.1,10,$.field.memory)},fog:{color:Rt(p.color,$.fog.color),opacity:B(p.opacity,0,1,$.fog.opacity),density:B(p.density,0,2,$.fog.density),life:B(p.life,.3,8,$.fog.life),gather:B(p.gather,0,2,$.fog.gather),hold:B(p.hold,0,1,$.fog.hold),scale:B(p.scale,.2,8,$.fog.scale),layers:Xt(p.layers,1,4,$.fog.layers),thickness:B(p.thickness,0,1.5,$.fog.thickness),thicken:B(p.thicken,0,3,$.fog.thicken),relax:B(p.relax,.05,3,$.fog.relax),damp:B(p.damp,.5,12,$.fog.damp),puffs:Xt(p.puffs,0,80,$.fog.puffs)},camera:{zoom:R,minZoom:W,maxZoom:I,drift:B(P.drift,0,1.5,$.camera.drift),driftSpeed:B(P.driftSpeed,0,4,$.camera.driftSpeed)}}}const Zt=qt.Schema.toStandardSchemaV1,ie=Pe.Rpc.define({id:"2d-stargate",methods:{config:{input:Zt(qt.Schema.Struct({})),output:Zt(qt.Schema.String)},save:{input:Zt(qt.Schema.Struct({config:qt.Schema.String})),output:Zt(qt.Schema.Boolean)}},events:{}}),ye=(t,e,n)=>Math.min(n,Math.max(e,t)),_e=10,De=.98,ae=Math.PI/4,Qt=.5,Le=Math.sqrt(1-Qt*Qt);class qe{driftEnabled=!0;options;shake=0;insetX=0;goalInsetX=0;scale=1;goalScale=1;constructor(e){this.options=e}update(e){const n=1-Math.exp(-e*8);this.insetX+=(this.goalInsetX-this.insetX)*n,this.scale+=(this.goalScale-this.scale)*n,this.shake*=Math.exp(-e*16),this.shake<5e-4&&(this.shake=0)}kick(e){this.shake=Math.max(this.shake,e)}focus(e,n){this.goalInsetX=e,this.goalScale=ye(n,.3,2)}viewport(e,n,l){const s=n/Math.max(.02,Qt),b=Math.min(e,s)*De/_e*ye(this.options.zoom,this.options.minZoom,this.options.maxZoom)*this.scale,M=this.driftEnabled?this.options.drift:0,v=Math.sin(l*this.options.driftSpeed)*M*b,y=Math.cos(l*this.options.driftSpeed*.83+.7)*M*b*.7,p=this.shake*b,P=(Math.random()-.5)*p,T=(Math.random()-.5)*p;return{width:e,height:n,cx:e/2+this.insetX+v+P,cy:n/2+y+T,unit:b,yaw:ae,cosYaw:Math.cos(ae),sinYaw:Math.sin(ae),squash:Qt,lift:Le,time:l}}}const St=(t,e,n)=>t<e?e:t>n?n:t,rt=t=>St(t,0,1),Yt=(t,e,n)=>{const l=rt((n-t)/(e-t));return l*l*(3-2*l)},Kt=(t,e,n)=>{let l=Math.imul(t|0,374761393)+Math.imul(e|0,668265263)+Math.imul(n|0,1447);return l=Math.imul(l^l>>>13,1274126177),l^=l>>>16,(l>>>0)/4294967296},Me=t=>t*t*(3-2*t);function Re(t,e,n=0){const l=Math.floor(t),s=Math.floor(e),u=Me(t-l),b=Me(e-s),M=Kt(l,s,n),v=Kt(l+1,s,n),y=Kt(l,s+1,n),p=Kt(l+1,s+1,n),P=M+(v-M)*u,T=y+(p-y)*u;return P+(T-P)*b}function Ft(t,e,n=4,l=0){let s=0,u=.5,b=1,M=0;for(let v=0;v<n;v+=1)s+=u*Re(t*b,e*b,l+v*97),M+=u,b*=2.03,u*=.5;return M>0?s/M:0}function Wt(t,e,n){return{x:t.cx+(e*t.cosYaw-n*t.sinYaw)*t.unit,y:t.cy+(e*t.sinYaw+n*t.cosYaw)*t.squash*t.unit}}function We(t,e){return-e*t.lift*t.unit}const At=Math.PI*2,Et={r:255,g:255,b:255},Nt=t=>{const e=/^#?([0-9a-f]{6})$/i.exec(t.trim());if(!e)return Et;const n=parseInt(e[1],16);return{r:n>>16&255,g:n>>8&255,b:n&255}},it=(t,e)=>`rgba(${t.r},${t.g},${t.b},${rt(e)})`,Lt=(t,e,n)=>({r:Math.round(t.r+(e.r-t.r)*n),g:Math.round(t.g+(e.g-t.g)*n),b:Math.round(t.b+(e.b-t.b)*n)}),ne=(t,e,n,l,s,u,b)=>{t.beginPath();for(let v=0;v<30;v+=1){const y=v/30*At,P=1+(Ft(Math.cos(y)*2.3+u*4.7,Math.sin(y)*2.3+b*4.7,3,19)-.5)*.46,T=e+Math.cos(y)*l*P,W=n+Math.sin(y)*s*P;v===0?t.moveTo(T,W):t.lineTo(T,W)}t.closePath()};function Be(t){const e=t.film,n=t.field,l=t.beam,s=Math.max(1,t.subagent.max+3),u=Array.from({length:s},()=>({x:0,z:0,amount:0,memory:0,used:0})),b=Array.from({length:s},()=>({x:0,z:0,age:0,scale:1,used:0,active:!1,open:0,heal:0,radius:0}));let M=0,v=0,y=null,p=null,P=0,T=0;const W=a=>{y||(y=document.createElement("canvas"),p=y.getContext("2d"));const r=Math.max(1,Math.round(a.width)),f=Math.max(1,Math.round(a.height));return(r!==P||f!==T)&&(y.width=r,y.height=f,P=r,T=f),p},I=(a,r,f)=>{a.save(),a.translate(r.cx,r.cy),a.scale(r.unit,r.unit*Math.max(.02,r.squash)),a.rotate(r.yaw),f(a),a.restore()},R=(a,r)=>{const f=Nt(e.color),g=rt(e.opacity),k=Math.max(.05,e.spread*r.unit);a.save(),a.translate(r.cx,r.cy),a.scale(1,Math.max(.02,r.squash));const C=a.createRadialGradient(0,0,0,0,0,k);C.addColorStop(0,it(f,.13*g)),C.addColorStop(.42,it(f,.085*g)),C.addColorStop(.74,it(f,.045*g)),C.addColorStop(1,it(f,0)),a.fillStyle=C,a.fillRect(-k,-k,k*2,k*2),a.restore()},q=(a,r)=>{const f=Math.max(.05,e.spread*r.unit);a.save(),a.globalCompositeOperation="destination-in",a.translate(r.cx,r.cy),a.scale(1,Math.max(.02,r.squash));const g=a.createRadialGradient(0,0,0,0,0,f);g.addColorStop(0,"rgba(255,255,255,1)"),g.addColorStop(.55,"rgba(255,255,255,0.96)"),g.addColorStop(.86,"rgba(255,255,255,0.42)"),g.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=g,a.fillRect(-r.width*2,-r.height*2,r.width*4,r.height*4),a.restore()},O=(a,r)=>{const f=Math.max(.05,e.spread*r.unit);if(f<4)return;a.save(),a.translate(r.cx,r.cy),a.scale(1,Math.max(.02,r.squash));const g=a.createRadialGradient(0,0,0,0,0,f);g.addColorStop(0,"rgba(2, 8, 16, 0.9)"),g.addColorStop(.72,"rgba(2, 8, 16, 0.78)"),g.addColorStop(.94,"rgba(2, 8, 16, 0.42)"),g.addColorStop(1,"rgba(2, 8, 16, 0)"),a.fillStyle=g,a.beginPath(),a.arc(0,0,f,0,At),a.fill(),a.restore()},K=(a,r)=>{const f=Nt(e.color),g=rt(e.opacity),k=Math.max(.05,e.spread*r.unit);if(k<4)return;const C=k*Math.max(.02,r.squash),o=Math.max(4,k*.12),i=r.cx,m=r.cy;a.save(),a.beginPath(),a.ellipse(i,m,k,C,0,0,Math.PI,!1),a.lineTo(i-k,m+o),a.ellipse(i,m+o,k,C,0,Math.PI,0,!0),a.closePath();const S=a.createLinearGradient(0,m,0,m+o+C);S.addColorStop(0,it(f,.22*g)),S.addColorStop(.45,"rgba(2,12,22,0.86)"),S.addColorStop(1,"rgba(0,4,8,0.95)"),a.fillStyle=S,a.fill(),a.strokeStyle=it(Lt(f,Et,.18),.24*g),a.lineWidth=Math.max(1,r.unit*.01),a.beginPath(),a.ellipse(i,m+o,k,C,0,0,Math.PI,!1),a.stroke(),a.restore()},_=(a,r)=>{const f=Nt(e.color),g=rt(e.opacity),k=Math.max(.05,e.spread*r.unit),C=Math.max(.02,r.squash);if(k<4)return;a.save(),a.globalCompositeOperation="lighter",a.save(),a.translate(r.cx,r.cy),a.scale(1,C);const o=a.createRadialGradient(0,0,k*.9,0,0,k*1.08);o.addColorStop(0,it(f,0)),o.addColorStop(.45,it(f,.16*g)),o.addColorStop(.72,it(Lt(f,Et,.35),.28*g)),o.addColorStop(1,it(f,0)),a.fillStyle=o,a.beginPath(),a.arc(0,0,k*1.08,0,At),a.fill(),a.restore(),a.strokeStyle=it(Lt(f,Et,.3),.32*g),a.lineWidth=Math.max(1,r.unit*.015),a.beginPath(),a.ellipse(r.cx,r.cy,k*.975,k*.975*C,0,0,At),a.stroke(),a.strokeStyle=it(f,.14*g),a.lineWidth=Math.max(1,r.unit*.006),a.beginPath(),a.ellipse(r.cx,r.cy,k*.92,k*.92*C,0,0,At),a.stroke();const i=9;a.strokeStyle=it(Lt(f,Et,.5),.3*g),a.lineWidth=Math.max(1,r.unit*.018);for(let m=0;m<i;m+=1){const S=m/i*At-Math.PI/2,z=k*.94,D=k*1.015;a.beginPath(),a.moveTo(r.cx+Math.cos(S)*z,r.cy+Math.sin(S)*z*C),a.lineTo(r.cx+Math.cos(S)*D,r.cy+Math.sin(S)*D*C),a.stroke()}a.restore()},X=(a,r)=>{const f=rt(e.opacity),g=Nt(l.impactColor),k=Lt(g,Et,.55),C=Math.max(.2,n.radius),o=r.time;for(const i of u)i.memory<=.002||I(a,r,m=>{m.globalCompositeOperation="destination-out";const S=m.createRadialGradient(i.x,i.z,0,i.x,i.z,C*.92),z=rt((.08+n.wobble*1.4)*i.memory);S.addColorStop(0,`rgba(0,0,0,${z})`),S.addColorStop(.55,`rgba(0,0,0,${z*.45})`),S.addColorStop(1,"rgba(0,0,0,0)"),m.fillStyle=S,m.fillRect(i.x-C,i.z-C,C*2,C*2)});for(const i of u){if(i.amount<=.002)continue;const m=Math.min(1.6,i.amount);I(a,r,S=>{S.globalCompositeOperation="lighter";const z=.68+.32*Math.sin(o*n.speed+i.x*1.7+i.z*2.3),D=C*(.58+.1*z),H=S.createRadialGradient(i.x,i.z,0,i.x,i.z,D);H.addColorStop(0,it(g,.5*m*f*z)),H.addColorStop(.34,it(g,.22*m*f*z)),H.addColorStop(1,it(g,0)),S.fillStyle=H,S.fillRect(i.x-D,i.z-D,D*2,D*2),S.lineCap="round";for(let F=0;F<2;F+=1){const j=((o*n.speed*.018+F*.52+i.x*.11+i.z*.17)%1+1)%1,st=C*(.12+j*.88),dt=(1-j)*(1-j);S.globalAlpha=rt(dt*m*.6),S.strokeStyle=it(k,.9),S.lineWidth=.012+.012*(1-j),S.beginPath(),S.arc(i.x,i.z,st,0,At),S.stroke()}})}for(const i of u){if(i.memory<=.002)continue;const m=rt(i.memory);I(a,r,S=>{S.globalCompositeOperation="lighter";const z=C*1.12,D=S.createRadialGradient(i.x,i.z,0,i.x,i.z,z);D.addColorStop(0,it(g,.09*m*f)),D.addColorStop(1,it(g,0)),S.fillStyle=D,S.fillRect(i.x-z,i.z-z,z*2,z*2),S.lineCap="round";for(let H=0;H<3;H+=1){const F=Re(i.x*3.1+H*7.3,i.z*3.1-H*5.1,41),j=o*.26*(H%2===0?1:-1)+H*1.9+F*At,st=C*(.3+H*.16);S.globalAlpha=rt(.14*m),S.strokeStyle=it(k,1),S.lineWidth=.009+H*.004,S.beginPath(),S.arc(i.x,i.z,st,j,j+1.35+F*.7),S.stroke()}})}},V=(a,r)=>{const f=rt(e.opacity),g=Lt(Nt(l.impactColor),Et,.62);for(const k of b){if(!k.active||k.radius<=.001)continue;const C=Wt(r,k.x,k.z),o=Math.max(.5,k.radius*r.unit),i=Math.max(.5,o*Math.max(.02,r.squash)),m=rt(k.open*k.heal);a.save(),a.globalCompositeOperation="destination-out",a.fillStyle="#000000",ne(a,C.x,C.y,o,i,k.x,k.z),a.fill(),a.globalCompositeOperation="lighter",ne(a,C.x,C.y,o*1.16+1,i*1.16+1,k.x,k.z),a.strokeStyle=it(g,.16*m*f),a.lineWidth=Math.max(2,(o+i)*.16),a.stroke(),ne(a,C.x,C.y,o*1.04+.5,i*1.04+.5,k.x,k.z),a.strokeStyle=it(g,.62*m*f),a.lineWidth=Math.max(1,(o+i)*.045),a.stroke(),a.restore()}};return{stress:(a,r,f)=>{if(a<=5e-4)return;let g=u[0],k=1/0;for(const C of u){const o=Math.hypot(C.x-r,C.z-f);o<k&&(k=o,g=C)}k>.6&&(g=u.reduce((C,o)=>o.used<C.used?o:C,u[0]),g.amount=0,g.memory=0),g.x=r,g.z=f,g.used=++M,g.amount=Math.max(g.amount,a),a>=.6&&(g.memory=1)},tear:(a,r,f=1)=>{let g,k=1/0;for(const C of b){if(!C.active)continue;const o=Math.hypot(C.x-a,C.z-r);o<k&&(k=o,g=C)}(!g||k>.6)&&(g=b.find(C=>!C.active)),g||(g=b.reduce((C,o)=>o.used<C.used?o:C,b[0])),g.x=a,g.z=r,g.age=0,g.scale=f,g.used=++v,g.active=!0,g.open=0,g.heal=1,g.radius=0},apply(){},update(a){if(!(a<=0)){for(const r of u)r.amount<=5e-4?r.amount=0:r.amount*=Math.exp(-a*n.damping),r.memory*=Math.exp(-a/Math.max(.1,n.memory)),r.memory<.002&&(r.memory=0);for(const r of b)r.active&&(r.age+=a,r.open=Math.min(1,r.age/.1),r.heal=1-Yt(.35,e.tearLife,r.age),r.radius=e.tear*r.scale*r.open*r.heal,r.age>=e.tearLife&&(r.active=!1,r.open=0,r.heal=0,r.radius=0))}},draw(a,r){if(r.width<1||r.height<1)return;const f=W(r);f&&(f.clearRect(0,0,f.canvas.width,f.canvas.height),R(f,r),q(f,r),_(f,r),X(f,r),V(f,r),K(a,r),O(a,r),a.save(),a.globalCompositeOperation="lighter",a.globalAlpha=1,a.drawImage(y,0,0,r.width,r.height),a.restore())},dispose(){y&&(y.width=0,y.height=0),y=null,p=null,P=0,T=0,u.length=0,b.length=0}}}const Ne=6,vt=10,xe=.12,Y=128,pt=vt/Y,jt=.5,Ye=1.6,Jt=.34,He=.14,Ge=.55,Vt=Math.PI*2,ce={r:255,g:255,b:255},se=t=>{const e=/^#?([0-9a-f]{6})$/i.exec(t.trim());if(!e)return ce;const n=parseInt(e[1],16);return{r:n>>16&255,g:n>>8&255,b:n&255}},we=(t,e,n)=>({r:Math.round(t.r+(e.r-t.r)*n),g:Math.round(t.g+(e.g-t.g)*n),b:Math.round(t.b+(e.b-t.b)*n)}),Xe=t=>`rgb(${t.r},${t.g},${t.b})`,Ze=(t,e,n,l,s,u,b)=>{t.beginPath();for(let v=0;v<30;v+=1){const y=v/30*Vt,P=1+(Ft(Math.cos(y)*2.3+u*4.7,Math.sin(y)*2.3+b*4.7,3,19)-.5)*.46,T=e+Math.cos(y)*l*P,W=n+Math.sin(y)*s*P;v===0?t.moveTo(T,W):t.lineTo(T,W)}t.closePath()},re=()=>{let t=new Float32Array(Y*Y);for(let s=0;s<t.length;s+=1)t[s]=Math.random()*2-1;let e=new Float32Array(Y*Y);for(let s=0;s<3;s+=1){for(let b=0;b<Y;b+=1)for(let M=0;M<Y;M+=1){let v=0,y=0;for(let p=-2;p<=2;p+=1){const P=Math.min(Y-1,Math.max(0,b+p));for(let T=-2;T<=2;T+=1){const W=Math.min(Y-1,Math.max(0,M+T));v+=t[P*Y+W],y+=1}}e[b*Y+M]=v/y}const u=t;t=e,e=u}let n=0;for(const s of t)n=Math.max(n,Math.abs(s));const l=n>0?1/n:0;for(let s=0;s<t.length;s+=1)t[s]*=l;return t};function Ke(t,e,n){const l=Array.from({length:Ne},()=>({x:0,z:0,suction:0,radius:0,strength:0,burst:0,blast:0,open:0,grip:0,heal:0,touched:!1,used:0,active:!1})),s=new Float32Array(Y*Y).fill(jt),u=new Float32Array(Y*Y),b=new Float32Array(Y*Y),M=new Float32Array(Y*Y),v=re(),y=re(),p=re(),P=(x,h)=>{let w=l[0],d=1/0;for(const A of l){const N=Math.hypot(A.x-x,A.z-h);N<d&&(d=N,w=A)}if(d<.45)return w;const L=l.find(A=>!A.active);return L||l.reduce((A,N)=>N.used<A.used?N:A,l[0])},T=(x,h)=>{let w=null,d=1/0;for(const L of l){const A=Math.hypot(L.x-x,L.z-h);A<d&&(d=A,w=L)}return d<.6?w:null},W=(x,h,w)=>{const d=St(h,0,Y-1),L=St(w,0,Y-1),A=Math.floor(d),N=Math.floor(L),Z=A<Y-1?A+1:A,Q=N<Y-1?N+1:N,tt=d-A,et=L-N,ut=x[N*Y+A],nt=x[N*Y+Z],lt=x[Q*Y+A],ft=x[Q*Y+Z];return(ut+(nt-ut)*tt)*(1-et)+(lt+(ft-lt)*tt)*et},I=x=>(x+vt/2)/pt-.5,R=x=>(x+vt/2)/pt-.5,q=(x,h)=>{let w=1;for(const d of l){if(d.strength<=.001||d.radius<=.001)continue;const L=x-d.x,A=h-d.z,N=Math.hypot(L,A),Z=Math.atan2(A,L),Q=W(p,I(x),R(h)),tt=e.tear*d.radius*d.strength*d.open*(1+.12*Math.sin(Z*5+z*.8)+.45*Q),et=rt((N-tt*.9)/Math.max(1e-4,tt*.25)),ut=et*et*(3-2*et),nt=rt(tt/.18),lt=nt*nt*(3-2*nt);w*=1-(1-ut)*lt}return w},O=(x,h)=>{const w=I(x.x+D),d=R(x.z+H),L=2.1/pt,A=.4+St(t.thicken,0,3)*.6,N=x.suction*t.gather*5*h*A,Z=x.suction*t.gather*2.4*h*A,Q=Math.max(0,Math.ceil(w-L)),tt=Math.min(Y-1,Math.floor(w+L)),et=Math.max(0,Math.ceil(d-L)),ut=Math.min(Y-1,Math.floor(d+L));for(let nt=et;nt<=ut;nt+=1){const lt=nt-d;for(let ft=Q;ft<=tt;ft+=1){const It=ft-w,mt=Math.hypot(It,lt);if(mt>L||mt<1e-4)continue;const bt=nt*Y+ft,zt=v[bt],Ot=y[bt],Tt=mt*pt,Gt=Math.max(.16,.6*(1+.55*zt)),G=Math.min(1,Tt/Gt),ot=G*G*(3-2*G),at=(1-mt/L)**2*ot,ht=.65+.7*(.5+.5*zt),U=.75+.6*(.5+.5*Ot),kt=It/mt,yt=lt/mt;b[bt]+=(-yt*N*U-kt*Z*ht)*at,M[bt]+=(kt*N*U-yt*Z*ht)*at}}},K=(x,h)=>{const w=1-x.blast/Jt,d=x.burst*Math.pow(1-w,.7);if(d<=.002)return;const L=I(x.x),A=R(x.z),N=Math.pow(St(x.strength,.16,1),.7),Z=Math.max(.32,e.tear*.95)*N,Q=Z+Math.max(.2,e.tear*.9)*N,tt=Math.max(.2,e.tear*.7)*N,et=(Q+tt)/pt,ut=Q-tt,nt=Q+tt,lt=26*d*h,ft=Math.min(1,h/Jt*2.4),It=Math.max(0,Math.ceil(L-et)),mt=Math.min(Y-1,Math.floor(L+et)),bt=Math.max(0,Math.ceil(A-et)),zt=Math.min(Y-1,Math.floor(A+et));let Ot=0;for(let G=bt;G<=zt;G+=1){const ot=G-A;for(let at=It;at<=mt;at+=1){const ht=at-L,U=Math.hypot(ht,ot);if(U>et)continue;const kt=(1-U/et)**2,yt=G*Y+at;if(U>1e-4&&(b[yt]+=ht/U*lt*kt,M[yt]+=ot/U*lt*kt),U*pt<=Z){const Bt=s[yt]*ft;s[yt]-=Bt,Ot+=Bt}}}if(Ot<=0)return;let Tt=0;for(let G=bt;G<=zt;G+=1){const ot=G-A;for(let at=It;at<=mt;at+=1){const ht=at-L,U=Math.hypot(ht,ot)*pt;U<ut||U>nt||(Tt+=1-Math.abs(U-Q)/tt)}}if(Tt<=0)return;const Gt=Ot/Tt*2;for(let G=bt;G<=zt;G+=1){const ot=G-A;for(let at=It;at<=mt;at+=1){const ht=at-L,U=Math.hypot(ht,ot)*pt;if(U<ut||U>nt)continue;const kt=1-Math.abs(U-Q)/tt,yt=G*Y+at;s[yt]=Math.min(Ye,s[yt]+Gt*kt)}}},_=x=>{const h=Math.min(x,.05),w=Math.exp(-h*t.damp),d=Math.exp(-h*t.relax),L=h/pt;for(let A=0;A<Y;A+=1)for(let N=0;N<Y;N+=1){const Z=A*Y+N,Q=N-b[Z]*L,tt=A-M[Z]*L,et=W(s,Q,tt);u[Z]=jt+(et-jt)*d,b[Z]*=w,M[Z]*=w}s.set(u)},X=new Float32Array(Y*Y),V=new Float32Array(Y*Y);let J=Number.NaN;for(let x=0;x<Y;x+=1)for(let h=0;h<Y;h+=1){const w=(h+.5)*pt-vt/2,d=(x+.5)*pt-vt/2;V[x*Y+h]=Yt(4.4,2.4,Math.hypot(w,d))}const E=()=>{const x=St(t.scale,.2,8);J=t.scale;for(let h=0;h<Y;h+=1)for(let w=0;w<Y;w+=1){const d=(w+.5)*pt-vt/2,L=(h+.5)*pt-vt/2,A=d*x,N=L*x,Z=Ft(A*.42+4.7,N*.42-2.3,3,5),Q=Ft(A+Z*1.15+7.1,N+Z*.9-3.8,4,17),tt=Ft(A*1.9-Z*.7-5.2,N*1.9+1.9,3,31),et=Ft(A*4.1+2.6,N*4.1-6.4,2,43),ut=Ft(A*.3-3.2,N*.3+8.5,3,59),nt=Q*.62+tt*.26+et*.12,lt=Yt(.24,.7,nt)*Yt(.12,.62,ut+.24);X[h*Y+w]=.28+.72*lt}};E();const a=document.createElement("canvas");a.width=Y,a.height=Y;const r=a.getContext("2d"),f=r?.createImageData(Y,Y)??new ImageData(Y,Y);let g=!0,k=null,C=null,o=0,i=0;const m=x=>{k||(k=document.createElement("canvas"),C=k.getContext("2d"));const h=Math.max(1,Math.round(x.width)),w=Math.max(1,Math.round(x.height));return(h!==o||w!==i)&&(k.width=h,k.height=w,o=h,i=w),C},S=()=>{const x=se(t.color),h=Math.max(0,t.density)*rt(t.opacity)*Ge,w=f.data;for(let d=0;d<Y*Y;d+=1){const L=rt(h*s[d]*X[d]*V[d]),A=d*4;w[A]=x.r,w[A+1]=x.g,w[A+2]=x.b,w[A+3]=Math.round(L*255)}g=!0};let z=0,D=0,H=0,F=0;const j=[],st=()=>{const x=St(Math.round(t.puffs),0,80);j.length=0;for(let h=0;h<x;h+=1){const w=Math.random()*Vt,d=Math.sqrt(Math.random())*3;j.push({x:Math.cos(w)*d,z:Math.sin(w)*d,baseY:.04+Math.random()*.3,size:1.2+Math.random()*1.7,opacity:.08+Math.random()*.13,phase:Math.random()*Vt,angle:Math.random()*Vt,alpha:0})}};st();let dt=we(se(t.color),ce,.42);const gt=x=>{const h=Math.min(x,.05);for(const w of j){const d=I(w.x),L=R(w.z),A=W(s,d,L),N=W(b,d,L),Z=W(M,d,L);w.x+=(N*.55+Math.cos(w.angle)*.05)*h,w.z+=(Z*.55+Math.sin(w.angle)*.05)*h;const Q=Math.hypot(w.x,w.z);Q>3.15&&(w.x=w.x/Q*3.15,w.z=w.z/Q*3.15);const tt=St(A/jt,.3,2.1),et=1-rt((Q-2.2)/.95),ut=.82+.18*Math.sin(z*.23+w.phase),nt=Math.max(.2,e.spread),lt=1-Yt(nt*.82,nt*1.02,Q);w.alpha=St(w.opacity*tt*et*ut*lt*q(w.x,w.z),0,.7)*rt(t.opacity)}};gt(0),S();const xt=(x,h)=>{for(const w of l){if(w.strength<=.001||w.radius<=.001||w.open<=.001)continue;const d=e.tear*w.radius*w.strength*w.open;if(d<=.001)continue;const L=Wt(h,w.x,w.z),A=Math.max(.5,d*h.unit),N=Math.max(.5,A*Math.max(.02,h.squash));x.save(),x.globalCompositeOperation="destination-out",x.fillStyle="#000000",Ze(x,L.x,L.y,A,N,w.x,w.z),x.fill(),x.restore()}},$t=(x,h)=>{if(j.length===0)return;const w=n.tint(n.cloud,Xe(dt));x.save(),x.globalCompositeOperation="source-over";for(const d of j){if(d.alpha<=.004)continue;const L=Wt(h,d.x,d.z),A=d.size*h.unit,N=A*.58;if(A<1)continue;const Z=We(h,d.baseY+Math.sin(z*.18+d.phase)*.07),Q=L.x-A/2,tt=L.y+Z-N/2;Q>h.width||Q+A<0||tt>h.height||tt+N<0||(x.globalAlpha=d.alpha,x.drawImage(w,Q,tt,A,N))}x.restore()};return{apply(){dt=we(se(t.color),ce,.42),t.scale!==J&&E(),Math.round(t.puffs)!==j.length&&(st(),gt(0)),S()},gather(x,h,w){if(w<=.001)return;const d=P(x,h);d.x=x,d.z=h,d.used=++F,d.active=!0,d.suction=Math.max(d.suction,Math.min(1,w)),d.touched=!0},strike(x,h,w){if(w<=.001)return;const d=P(x,h),L=Math.min(1,w),A=d.strength<=.001&&d.blast<=0;d.x=x,d.z=h,d.used=++F,d.active=!0,d.suction=0,d.strength=A?L:Math.max(d.strength,L),d.burst=A?L:Math.max(d.burst,L),d.blast=Jt,d.open=0,d.radius=1,d.grip=xe},hold(x,h){const w=T(x,h);!w||w.strength<=.001||(w.x=x,w.z=h,w.used=++F,w.grip=xe,w.touched=!0)},release(x,h,w=1){const d=T(x,h);if(!d)return;const L=Math.min(1,Math.max(0,w));d.grip=0,d.heal=0,d.radius=1,d.strength=Math.max(d.strength,L),d.burst=Math.max(d.burst,L),d.blast=Jt,d.used=++F,d.active=!0},update(x){z+=x,D=Math.sin(z*.53)*.11+Math.sin(z*.19+1.3)*.06,H=Math.cos(z*.47+.7)*.11+Math.cos(z*.23+2.1)*.06;for(const h of l){if(h.suction>0&&(h.touched?h.touched=!1:(h.suction*=Math.exp(-x*3.5),h.suction<.002&&(h.suction=0)),h.suction>0&&O(h,Math.min(x,1/20))),h.blast>0){const w=Math.min(x,.05);K(h,w),h.blast=Math.max(0,h.blast-w)}h.strength>0&&(h.grip=Math.max(0,h.grip-x),h.open=Math.min(1,h.open+x/He),h.grip>0?(h.heal=0,h.radius+=(t.hold-h.radius)*(1-Math.exp(-x*12))):(h.heal=Math.min(1,h.heal+x/t.life),h.radius=Math.pow(1-h.heal,1.25),h.heal>=1&&(h.radius=0,h.strength=0,h.active=!1)))}_(x),S(),gt(x)},draw(x,h){if(h.width<1||h.height<1||rt(t.opacity)<=.001)return;const d=m(h);if(!d||!r)return;d.clearRect(0,0,d.canvas.width,d.canvas.height),g&&(r.putImageData(f,0,0),g=!1);const L=St(Math.round(t.layers),1,4);d.save(),d.globalCompositeOperation="source-over",d.translate(h.cx,h.cy),d.scale(h.unit,h.unit*Math.max(.02,h.squash)),d.rotate(h.yaw);for(let Z=0;Z<L;Z+=1){const Q=L===1?0:Z/(L-1),tt=(Q-.5)*t.thickness*.9,et=Math.sin(z*.07+Z*1.7)*.04;d.globalAlpha=rt(.55-Q*.25),d.drawImage(a,-vt/2,-vt/2+tt+et,vt,vt)}d.restore(),xt(d,h);const A=Math.max(1,e.spread*h.unit);d.save(),d.globalCompositeOperation="destination-in",d.translate(h.cx,h.cy),d.scale(1,Math.max(.02,h.squash));const N=d.createRadialGradient(0,0,0,0,0,A);N.addColorStop(0,"rgba(255,255,255,1)"),N.addColorStop(.88,"rgba(255,255,255,1)"),N.addColorStop(1,"rgba(255,255,255,0)"),d.fillStyle=N,d.fillRect(-d.canvas.width,-d.canvas.height,d.canvas.width*2,d.canvas.height*2),d.restore(),x.save(),x.globalCompositeOperation="source-over",x.globalAlpha=1,x.drawImage(k,0,0,h.width,h.height),x.restore(),$t(x,h)},dispose(){k&&(k.width=0,k.height=0),k=null,C=null,o=0,i=0,a.width=0,a.height=0,j.length=0,l.length=0,s.fill(0),u.fill(0),b.fill(0),M.fill(0)}}}const ve=Math.PI*2;function ee(t,e){const n=Math.max(.5,e.spread*t.unit);return{cx:t.cx,cy:t.cy,rx:n,ry:n*Math.max(.02,t.squash)}}function he(t,e,n){const l=(e-t.cx)/t.rx,s=(n-t.cy)/t.ry;return l*l+s*s<=1}function me(t,e,n=.4){if(t>=0)return 1;const l=Math.min(1,-t/Math.max(.01,n));return 1-(1-rt(e))*l}function Ae(t,e,n,l,s,u){const b=rt(n.underOpacity);if(!s||b>=.999){u(1);return}const M=Math.max(e.width,e.height)*4+8,v=ee(e,n);t.save(),t.beginPath(),t.rect(-M,-M,M*2,l+M),t.clip(),u(1),t.restore(),t.save(),t.beginPath(),t.rect(-M,l,M*2,M*2),t.clip();const y=new Path2D;y.rect(-M,-M,M*2,M*2),y.ellipse(v.cx,v.cy,v.rx,v.ry,0,0,ve),t.clip(y,"evenodd"),u(1),t.restore(),t.save(),t.beginPath(),t.rect(-M,l,M*2,M*2),t.clip(),t.beginPath(),t.ellipse(v.cx,v.cy,v.rx,v.ry,0,0,ve),t.clip(),u(b),t.restore()}function Se(t,e,n,l,s){const u=Math.max(1,Math.floor(l)),b=new Float32Array(u*3),M=new Float32Array(u*3),v=new Float32Array(u),y=new Float32Array(u);for(let R=0;R<u;R+=1)v[R]=1,y[R]=1;let p=e,P=0;return{emit:(R,q,O,K,_,X)=>{for(let V=0;V<K;V+=1){const J=P;P=(P+1)%u;const E=J*3;b[E]=R+(Math.random()-.5)*n.size,b[E+1]=q+(Math.random()-.5)*n.size,b[E+2]=O+(Math.random()-.5)*n.size;const a=Math.random()*Math.PI*2,r=(.25+Math.random()*.75)*X;M[E]=Math.cos(a)*r*_,M[E+1]=(.2+Math.random()*.8)*_,M[E+2]=Math.sin(a)*r*_,v[J]=0,y[J]=n.life*(.55+Math.random()*.9)}},apply(R){p=R},update:R=>{if(R<=0)return;const q=Math.exp(-n.drag*R);for(let O=0;O<u;O+=1){if(v[O]>=y[O])continue;const K=O*3;if(v[O]+=R,v[O]>=y[O]){v[O]=y[O];continue}M[K]*=q,M[K+1]=M[K+1]*q+n.rise*R,M[K+2]*=q,b[K]+=M[K]*R,b[K+1]+=M[K+1]*R,b[K+2]+=M[K+2]*R}},draw:(R,q)=>{const O=t.tint(t.mote,p),K=Math.max(1,n.size*q.unit*1.5),_=K/2,X=q.lift*q.unit,V=ee(q,s),J=s.underOpacity;let E=!1;for(let a=0;a<u;a+=1){if(v[a]>=y[a])continue;const r=a*3,f=v[a]/y[a],g=(1-f)*(1-f);if(g<=.004)continue;const k=Wt(q,b[r],b[r+2]),C=k.x,o=k.y-b[r+1]*X;if(C<-_||C>q.width+_||o<-_||o>q.height+_)continue;E||(R.save(),R.globalCompositeOperation="lighter",E=!0);const i=he(V,C,o)?me(b[r+1],J):1;R.globalAlpha=g*i,R.drawImage(O,C-_,o-_,K,K)}E&&R.restore()},dispose(){b.fill(0),M.fill(0),v.fill(1),y.fill(1),P=0}}}const je=.3,Je=90;function Ue(t,e,n,l,s,u,b,M,v,y,p,P){let T=0,W=0,I="idle",R=0,q=0,O=0,K=0,_=0,X=0,V=!1,J=0,E=1,a=0,r=!1,f=0,g=s.impactSize*.5,k=0,C=0;const o=(z,D,H,F)=>{J+=z*H;const j=Math.floor(J);if(!(j<=0)){J-=j;for(let st=0;st<j;st+=1){const dt=.5+Math.random()*.5;e.emit(k,D+s.length*dt,C,1,F,1.2)}}},i=(z,D)=>{K=z,a=D},m=()=>{I="idle",r=!1,a=0,f=0,E=1},S=()=>{I="pierce",R=0,X=0,_=K,q=1,O=1,E=1,g=s.impactSize*2.6,f=s.impactOpacity,M?.(),v?.(1,k,C),y?.release(k,C),p?.(k,C),e.emit(k,.05,C,Math.max(8,Math.round(n.burst*b)),n.speed,n.spread)};return{apply(){},start(){T=-l.half*3.4,W=l.half*1.25,I="charge",R=0,q=0,O=0,V=!1,J=0,E=1,a=0,r=!1,f=0,g=s.impactSize*.5;const z=Math.max(.05,P?.()??s.impactRadiusMax),D=Math.min(s.impactRadiusMin,z),H=Math.max(D,Math.min(s.impactRadiusMax,z)),F=Math.random()*Math.PI*2,j=D+Math.sqrt(Math.random())*(H-D);k=Math.cos(F)*j,C=Math.sin(F)*j},pierce(){I==="idle"||I==="pierce"||I==="fade"||(I==="press"?S():V=!0)},update(z){if(I==="idle")return;if(R+=z,I==="charge"){const F=Math.min(1,R/s.chargeTime);y?.gather(k,C,Math.pow(F,.55)),F>=1&&(I="descend",R=0,r=!0,i(W,1));return}let D=0,H=1;if(I==="pierce"||I==="fade"){X+=z;const F=Math.min(1,X/(s.pierceTime+s.fadeTime));D=_+(T-_)*(1-Math.pow(1-F,2.2))}if(I==="descend"){const F=Math.min(1,R/s.descendTime);D=W+(.02-W)*F*F,f=0,o(z,D,n.wake*b,n.speed*.16),F>=1&&(I="press",R=0,q=1,v?.(.9,k,C),y?.strike(k,C,.9))}else if(I==="press"){D=.02,E=.9+.1*Math.sin(R*47),v?.(.9,k,C),y?.hold(k,C),q=Math.max(0,q-z*4),f=s.impactOpacity*(.65+.35*Math.sin(R*18)),g=s.impactSize*(1+.08*Math.sin(R*12)),J+=z*n.wake*.3*b;const F=Math.floor(J);if(F>0&&(J-=F,e.emit(k,.05,C,F,n.speed*.3,1)),R>je&&(V||R>Je)){S();return}}else if(I==="pierce"){const F=Math.min(1,R/s.pierceTime);q=Math.max(0,1-F*1.4),O=Math.max(0,O-z*6),E=1,H=1-F*.2,o(z,D,n.wake*2.2*b,n.speed*.22),g=s.impactSize*(1+2.2*O),f=Math.min(1,s.impactOpacity*(1-F)*(.45+1.2*O)),F>=1&&(I="fade",R=0)}else{const F=Math.min(1,R/s.fadeTime);if(H=.8*Math.pow(1-F,1.5),f=0,F>=1){m();return}}i(D,H),I!=="press"&&I!=="pierce"&&(f=0)},draw(z,D){if(I==="idle"||I==="charge"||!r||a<=.002)return;const H=Wt(D,k,C),F=D.lift*D.unit,j=Math.min(Math.max(s.length,l.half*3)*F,D.height*4);if(j<1)return;const st=H.y-K*F,dt=st-j,gt=Math.max(1,s.radius*D.unit*4.8),xt=Math.max(1,Math.min(s.coreRadius,s.radius)*D.unit*4.8),$t=t.tint(t.fire.shell,s.color),x=t.tint(t.fire.core,s.coreColor),h=t.tint(t.glow,s.coreColor),w=f>.002?t.tint(t.glow,s.impactColor):null,d=u.underOpacity,L=ee(D,u);z.save(),z.globalCompositeOperation="lighter",Ae(z,D,u,H.y,st>H.y,Z=>{z.globalAlpha=.5*a*E*Z,z.drawImage($t,H.x-gt/2,dt,gt,j),z.globalAlpha=.95*a*E*Z,z.drawImage(x,H.x-xt/2,dt,xt,j)});const A=Math.max(1,s.radius*14*D.unit*(1+q*.5)),N=he(L,H.x,st)?me(K,d):1;if(z.globalAlpha=.95*a*N,z.drawImage(h,H.x-A/2,st-A/2,A,A),w){const Z=Math.max(1,g*D.unit*2);z.globalAlpha=Math.min(1,f),z.drawImage(w,H.x-Z,H.y-Z,Z*2,Z*2)}z.restore()},dispose(){m(),V=!1,k=0,C=0}}}function Ve(t,e,n,l,s,u,b,M,v,y){let p=0,P=0,T="idle",W=0,I=0,R=0,q=p,O=0,K=!1,_=0,X=!1;const V=(E,a)=>{q=E,O=a},J=(E,a)=>{_+=E*n.wake*.55*b;const r=Math.floor(_);if(!(r<=0)){_-=r;for(let f=0;f<r;f+=1){const g=.65+Math.random()*.35;e.emit(I,a-s.length*g,R,1,n.speed*.12,1.4)}}};return{apply(){},start(){p=-l.half*1.15,P=l.half*1.15,T="rise",W=0,_=0,X=!1,K=!0;const E=Math.max(.05,y?.()??s.radiusMax),a=Math.min(s.radiusMin,E),r=Math.max(a,Math.min(s.radiusMax,E)),f=Math.random()*Math.PI*2,g=a+Math.sqrt(Math.random())*(r-a);I=Math.cos(f)*g,R=Math.sin(f)*g,V(p,1)},update(E){if(T==="idle")return;if(W+=E,T==="rise"){const f=Math.min(1,W/s.riseTime),g=p+(P-p)*f;V(g,1),J(E,g),!X&&g>=0&&(X=!0,M?.(.18,I,R),v?.strike(I,R,.18)),f>=1&&(T="fade",W=0);return}const a=Math.min(1,W/s.fadeTime),r=P+a*1.6;V(r,1-a),J(E,r),a>=1&&(T="idle",K=!1,O=0)},draw(E,a){if(!K||O<=.002)return;const r=Wt(a,I,R),f=r.y-q*a.lift*a.unit,g=Math.max(1,s.length*a.lift*a.unit),k=Math.max(1,s.radius*a.unit*4.4),C=Math.max(1,Math.min(s.coreRadius,s.radius)*a.unit*4.4),o=t.tint(t.launch.shell,s.color),i=t.tint(t.launch.core,s.coreColor),m=t.tint(t.glow,s.coreColor),S=u.underOpacity,z=ee(a,u);E.save(),E.globalCompositeOperation="lighter",Ae(E,a,u,r.y,f+g>r.y,F=>{E.globalAlpha=.55*O*F,E.drawImage(o,r.x-k/2,f,k,g),E.globalAlpha=.95*O*F,E.drawImage(i,r.x-C/2,f,C,g)});const D=Math.max(1,s.radius*14*a.unit),H=he(z,r.x,f)?me(q,S):1;E.globalAlpha=.95*O*H,E.drawImage(m,r.x-D/2,f-D/2,D,D),E.restore()},dispose(){T="idle",K=!1,O=0,I=0,R=0,q=p}}}const Qe=(t,e)=>({...t,radius:t.radius*e,coreRadius:t.coreRadius*e,length:t.length*e}),to=(t,e)=>({...t,radius:t.radius*e,coreRadius:t.coreRadius*e,length:t.length*e,impactSize:t.impactSize*e});function ke(t,e,n,l,s=1,u,b,M,v){const y=s===1?l.launch:Qe(l.launch,s),p=s===1?l.beam:to(l.beam,s),P=()=>{const q=Math.max(l.field.radius,l.beam.impactSize,l.film.tear)+.1;return Math.max(.05,l.film.spread-q)},T=Ve(t,e.launch,l.motes,n,y,l.film,s,b,M,P),W=Ue(t,e.fire,l.motes,n,p,l.film,s,u,b,M,v,P);let I=0,R=!1;return{launch(){T.start(),I=y.riseTime,R=!1},launchOnly(){R=!1,I=0,T.start()},strikeOnly(){R=!1,I=0,W.start()},pierce(){R=!0,W.pierce()},apply(){s!==1&&(Object.assign(y,l.launch),y.radius*=s,y.coreRadius*=s,y.length*=s,Object.assign(p,l.beam),p.radius*=s,p.coreRadius*=s,p.length*=s,p.impactSize*=s)},update(q){T.update(q),I>0&&(I-=q,I<=0&&(I=0,W.start(),R&&W.pierce())),W.update(q)},draw(q,O){T.draw(q,O),W.draw(q,O)},dispose(){T.dispose(),W.dispose()}}}function oe(t,e,n){const l=document.createElement("canvas");l.width=t,l.height=e;const s=l.getContext("2d");return s&&n(s),l}function Ut(t){const e=t.width??64,n=t.height??256,l=t.softness??1.8,s=t.falloff??1,u=t.tail??.22,b=t.taper??0,M=t.headAt==="top";return oe(e,n,v=>{const y=v.createImageData(e,n);for(let p=0;p<n;p+=1){const P=1-p/(n-1),T=M?P:1-P,W=u+(1-u)*Math.pow(T,s),I=1-b+b*Math.pow(T,1.1);for(let R=0;R<e;R+=1){const q=Math.pow(Math.max(0,1-Math.abs(R/(e-1)*2-1)/I),l),O=(p*e+R)*4;y.data[O]=255,y.data[O+1]=255,y.data[O+2]=255,y.data[O+3]=Math.round(rt(q*W)*255)}}v.putImageData(y,0,0)})}function eo(t=128){return oe(t,t,e=>{const n=t/2,l=e.createRadialGradient(n,n,0,n,n,n);l.addColorStop(0,"rgba(255,255,255,1)"),l.addColorStop(.22,"rgba(214,246,255,0.8)"),l.addColorStop(.55,"rgba(140,220,255,0.22)"),l.addColorStop(1,"rgba(120,200,255,0)"),e.fillStyle=l,e.fillRect(0,0,t,t)})}function oo(t=64){return oe(t,t,e=>{const n=t/2,l=e.createRadialGradient(n,n,0,n,n,n);l.addColorStop(0,"rgba(255,255,255,1)"),l.addColorStop(.35,"rgba(255,255,255,0.7)"),l.addColorStop(.72,"rgba(255,255,255,0.16)"),l.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=l,e.fillRect(0,0,t,t)})}function ao(t=256){const e=t/2;let n=5370791;const l=()=>(n=(n*1664525+1013904223)%4294967296,n/4294967296);return oe(t,t,s=>{s.clearRect(0,0,t,t);for(let b=0;b<9;b+=1){const M=l()*Math.PI*2,v=l()*t*.18,y=e+Math.cos(M)*v,p=e+Math.sin(M)*v,P=t*(.18+l()*.2),T=s.createRadialGradient(y,p,0,y,p,P);T.addColorStop(0,"rgba(255,255,255,0.34)"),T.addColorStop(.55,"rgba(255,255,255,0.14)"),T.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=T,s.fillRect(0,0,t,t)}s.globalCompositeOperation="destination-in";const u=s.createRadialGradient(e,e,0,e,e,e);u.addColorStop(0,"rgba(255,255,255,1)"),u.addColorStop(.55,"rgba(255,255,255,0.9)"),u.addColorStop(.82,"rgba(255,255,255,0.35)"),u.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=u,s.fillRect(0,0,t,t),s.globalCompositeOperation="source-over"})}function no(t){const e=eo(128),n=oo(),l=ao(),s={shell:Ut({headAt:"top",softness:1.8,falloff:t.launch.falloff,tail:.05,taper:.6}),core:Ut({headAt:"top",softness:3.2,falloff:t.launch.falloff*.6,tail:.12,taper:.75})},u={shell:Ut({headAt:"bottom",softness:1.9,falloff:t.beam.falloff,tail:.03,taper:.15}),core:Ut({headAt:"bottom",softness:3.6,falloff:t.beam.falloff*.6,tail:.04,taper:.2})},b=new WeakMap,M=new Map;let v=0;const y=(P,T)=>{let W=b.get(P);W===void 0&&(W=v,v+=1,b.set(P,W));const I=`${W}:${T}`,R=M.get(I);if(R)return R;if(M.size>64){const K=M.keys().next().value;K!==void 0&&M.delete(K)}const q=document.createElement("canvas");q.width=P.width,q.height=P.height;const O=q.getContext("2d");return O&&(O.drawImage(P,0,0),O.globalCompositeOperation="source-in",O.fillStyle=T,O.fillRect(0,0,q.width,q.height)),M.set(I,q),q},p=()=>{M.clear()};return{glow:e,mote:n,cloud:l,launch:s,fire:u,tint:y,clearTints:p,dispose(){p();for(const P of[e,n,l,s.shell,s.core,u.shell,u.core])P.width=0,P.height=0}}}const so=t=>Array.from({length:t},()=>({x:Math.random(),y:Math.random(),size:.4+Math.random()*1.5,brightness:.18+Math.random()*.7,phase:Math.random()*Math.PI*2}));function ro(t,e){const n=no(t),l={half:9},s=Be(t),u=Ke(t.fog,t.film,n),b=o=>({gather:(i,m,S)=>u.gather(i,m,S*o),strike:(i,m,S)=>u.strike(i,m,S*o),hold:(i,m)=>u.hold(i,m),release:(i,m)=>u.release(i,m,o)}),M={launch:Se(n,t.launch.color,t.motes,320,t.film),fire:Se(n,t.beam.impactColor,t.motes,640,t.film)},v=()=>ke(n,M,l,t,1,()=>e?.(t.beam.impactKick),(o,i,m)=>{i!==void 0&&m!==void 0&&s.stress(o,i,m)},b(1),(o,i)=>s.tear(o,i)),y=12,p=new Map,P=o=>{const i=p.get(o);i&&(i.dispose(),p.delete(o))},T=o=>{const i=p.get(o);if(i)return i;for(;p.size>=y;){const S=p.keys().next().value;if(S===void 0)break;P(S)}const m=v();return p.set(o,m),m},W=16,I=new Map;let R=0;const q=()=>{if(I.size>=W){const m=I.keys().next().value;m!==void 0&&(I.get(m)?.dispose(),I.delete(m))}R+=1;const o=`test-main:${R}`,i=v();return I.set(o,i),i},O=new Map,K=t.subagent.max,_=(o=t.subagent.scale)=>ke(n,M,l,t,o,()=>e?.(t.beam.impactKick*o),(i,m,S)=>{m!==void 0&&S!==void 0&&s.stress(i,m,S)},b(o),(i,m)=>s.tear(i,m,o)),X=o=>{const i=O.get(o);i&&(i.dispose(),O.delete(o))},V=o=>{const i=O.get(o);if(i)return i;if(O.size>=K){const S=O.keys().next().value;S!==void 0&&X(S)}const m=_();return O.set(o,m),m},J=16,E=new Map,a=[];let r=0;const f=()=>{if(E.size>=J){const m=E.keys().next().value;m!==void 0&&(E.get(m)?.dispose(),E.delete(m))}r+=1;const o=`test:${r}`,i=_();return E.set(o,i),i},g=so(150),k=(o,i)=>{const m=Math.max(i.width,i.height)*.75,S=o.createRadialGradient(i.cx,i.cy-i.height*.08,0,i.cx,i.cy-i.height*.08,m);S.addColorStop(0,"rgba(70, 150, 220, 0.10)"),S.addColorStop(.45,"rgba(40, 90, 150, 0.05)"),S.addColorStop(1,"rgba(0, 0, 0, 0)"),o.save(),o.globalCompositeOperation="lighter",o.fillStyle=S,o.fillRect(0,0,i.width,i.height);for(const z of g){const D=.75+.25*Math.sin(i.time*.8+z.phase),H=z.brightness*D,F=i.cx+(z.x-.5)*i.width*1.15,j=i.cy+(z.y-.5)*i.height*1.15;o.globalAlpha=H,o.fillStyle=z.brightness>.62?"#cfeeff":"#7fb8e8",o.beginPath(),o.arc(F,j,z.size,0,Math.PI*2),o.fill()}o.restore()},C=(o,i)=>{for(const m of p.values())m.draw(o,i);for(const m of I.values())m.draw(o,i);for(const m of O.values())m.draw(o,i);for(const m of E.values())m.draw(o,i)};return{sessionStarted(o){T(o).launch()},sessionEnded(o){p.get(o)?.pierce()},subagentStarted(o){V(o).launch()},subagentEnded(o){O.get(o)?.pierce()},testFromBelow(){q().launchOnly()},testFromAbove(){const o=q();o.strikeOnly(),a.push({strike:o,in:t.beam.chargeTime+t.beam.descendTime+.9})},testSubagentBelow(){f().launchOnly()},testSubagentAbove(){const o=f();o.strikeOnly(),a.push({strike:o,in:t.beam.chargeTime+t.beam.descendTime+.9})},apply(o){ze(t,o),u.apply(),M.launch.apply(t.launch.color),M.fire.apply(t.beam.impactColor);for(const i of p.values())i.apply();for(const i of I.values())i.apply();for(const i of O.values())i.apply();for(const i of E.values())i.apply()},update(o,i){l.half=Math.max(6,i.height/(2*Math.max(.001,i.unit*i.lift))+1.5);for(const m of p.values())m.update(o);for(let m=a.length-1;m>=0;m-=1){const S=a[m];S.in-=o,!(S.in>0)&&(S.strike.pierce(),a.splice(m,1))}for(const m of I.values())m.update(o);for(const m of O.values())m.update(o);for(const m of E.values())m.update(o);M.launch.update(o),M.fire.update(o),u.update(o),s.update(o)},draw(o,i){k(o,i),s.draw(o,i),u.draw(o,i),C(o,i),M.launch.draw(o,i),M.fire.draw(o,i)},dispose(){for(const o of p.values())o.dispose();for(const o of I.values())o.dispose();for(const o of O.values())o.dispose();for(const o of E.values())o.dispose();p.clear(),I.clear(),O.clear(),E.clear(),a.length=0,M.launch.dispose(),M.fire.dispose(),u.dispose(),s.dispose(),n.dispose(),g.length=0}}}function io(t,e){const n=t.getContext("2d",{alpha:!0});if(!n)return null;const l=n;l.imageSmoothingEnabled=!0,l.imageSmoothingQuality="high";let s=Math.min(window.devicePixelRatio||1,2),u=1,b=1;const M=(p,P)=>{if(p<1||P<1)return;const T=Math.min(window.devicePixelRatio||1,2),W=Math.max(1,Math.round(p*T)),I=Math.max(1,Math.round(P*T));if(s===T&&t.width===W&&t.height===I){u=p,b=P;return}u=p,b=P,s=T,t.width=W,t.height=I,l.imageSmoothingEnabled=!0,l.imageSmoothingQuality="high"};M(t.clientWidth||1,t.clientHeight||1);const v=new qe(e.camera),y=ro(e,p=>v.kick(p));return{controls:v,resize(p,P){M(p,P)},setFocus(p,P){v.focus(p,P)},sessionStarted(p){y.sessionStarted(p)},sessionEnded(p){y.sessionEnded(p)},subagentStarted(p){y.subagentStarted(p)},subagentEnded(p){y.subagentEnded(p)},testFromBelow(){y.testFromBelow()},testFromAbove(){y.testFromAbove()},testSubagentBelow(){y.testSubagentBelow()},testSubagentAbove(){y.testSubagentAbove()},apply(p){y.apply(p)},render(p,P){v.update(P);const T=v.viewport(u,b,p);y.update(P,T),l.setTransform(s,0,0,s,0,0),l.clearRect(0,0,u,b),y.draw(l,T)},dispose(){y.dispose(),t.width=0,t.height=0}}}var co=c.template("<label class=srow><span class=srow-name></span><span class=srow-value></span><input class=srow-range type=range>"),lo=c.template('<label class="srow srow--color"><span class=srow-name></span><input class=scolor type=color>'),uo=c.template("<section class=csgm-sec><h3>"),ho=c.template('<div class=csgm-layer><div class=csgm-backdrop></div><div class=csgm role=dialog aria-modal=true aria-label="Настройки Stargate"><div class=csgm-head><span class=csgm-title>Настройки Stargate</span><div class="csg-tests csgm-tests"><button type=button class=csg-test title="Тест: луч снизу">↑</button><button type=button class=csg-test title="Тест: луч сверху">↓</button><button type=button class="csg-test csg-test--sub"title="Тест: сабагентный луч снизу · можно нажимать много раз">S↑</button><button type=button class="csg-test csg-test--sub"title="Тест: сабагентный луч сверху · можно нажимать много раз">S↓</button><button type=button title="Периодически выпускать случайные лучи">A</button></div><button type=button class=csgm-close title=Закрыть>×</button></div><div class=csgm-body><div class=csgm-col></div><div class=csgm-col></div></div><div class=csgm-foot><span class=csgm-note>Изменения сохраняются в 2d-stargate.config.json</span><button type=button class=csgm-btn>Сбросить</button><button type=button class="csgm-btn csgm-btn--primary">Готово'),mo=c.template("<div class=csg-fallback>Canvas 2D недоступен"),fo=c.template(`<div class=csg><style>
.csg {
  position: relative;
  height: 100%;
  border: 0;
  border-radius: 0;
  overflow: hidden;
  background: var(--v2-background-bg-base, #02060d);
  user-select: none;
  -webkit-user-select: none;
}

.csg-canvas {
  display: block;
  width: 100%;
  height: 100%;
  touch-action: none;
}

.csg-fallback {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  padding: 16px;
  text-align: center;
  font-size: 11px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--v2-text-text-faint, #5e83ad);
}

.csg-tests {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.csg-test {
  min-width: 24px;
  height: 21px;
  display: grid;
  place-items: center;
  padding: 0 5px;
  border-radius: 6px;
  border: 1px solid var(--v2-border-border-base, rgba(120, 200, 255, 0.26));
  background: var(--v2-background-bg-layer-02, rgba(3, 12, 24, 0.55));
  color: var(--v2-text-text-muted, #9fc9ee);
  font: 12px/1 ui-monospace, SFMono-Regular, Menlo, monospace;
  cursor: pointer;
}

.csg-test--sub {
  font-size: 11px;
  letter-spacing: -0.02em;
  color: var(--v2-text-text-accent, #b9a6ee);
  border-color: var(--v2-border-border-strong, rgba(150, 130, 255, 0.32));
}

.csg-test--auto {
  min-width: 24px;
  font-size: 10px;
  letter-spacing: 0.02em;
}

.csg-test--on {
  border-color: var(--v2-border-border-strong, rgba(255, 176, 96, 0.62));
  background: var(--v2-background-bg-accent, #3b5cf6);
  color: var(--v2-text-text-inverse, #fafafa);
}

.csg-test--sub:hover {
  border-color: var(--v2-border-border-strong, rgba(180, 160, 255, 0.7));
  color: var(--v2-text-text-base, #efeaff);
}

.csg-test:hover {
  border-color: var(--v2-border-border-strong, rgba(150, 220, 255, 0.6));
  color: var(--v2-text-text-base, #eafaff);
}

.csg-test:active {
  transform: translateY(1px);
}

.csgm-layer {
  position: fixed;
  inset: 0;
  z-index: 55;
  display: grid;
  place-items: center;
  padding: 24px;
}

.csgm-backdrop {
  position: absolute;
  inset: 0;
  background: color-mix(in oklch, var(--v2-background-bg-base, #02060d) 18%, transparent);
}

.csgm {
  position: relative;
  display: flex;
  flex-direction: column;
  width: min(760px, calc(100vw - 48px));
  max-height: min(860px, calc(100vh - 40px));
  overflow: hidden;
  border: 1px solid var(--v2-border-border-base, rgba(120, 200, 255, 0.24));
  border-radius: 14px;
  background: var(--v2-background-bg-layer-01, rgba(4, 10, 18, 0.98));
  box-shadow: var(--v2-elevation-floating, 0 24px 80px rgba(0, 0, 0, 0.65));
  color: var(--v2-text-text-muted, #9fc9ee);
  font: 11px/1.35 ui-monospace, SFMono-Regular, Menlo, monospace;
}

.csgm-head {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  padding: 12px 14px;
  border-bottom: 1px solid var(--v2-border-border-base, rgba(120, 200, 255, 0.14));
}

.csgm-title {
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--v2-text-text-base, #eafaff);
}

.csgm-tests {
  margin-left: auto;
}

.csgm-close {
  display: grid;
  place-items: center;
  width: 26px;
  height: 26px;
  padding: 0;
  border: 1px solid var(--v2-border-border-base, rgba(120, 200, 255, 0.26));
  border-radius: 7px;
  background: transparent;
  color: var(--v2-text-text-muted, #9fc9ee);
  font: 15px/1 ui-monospace, SFMono-Regular, Menlo, monospace;
  cursor: pointer;
}

.csgm-close:hover {
  border-color: var(--v2-border-border-strong, rgba(150, 220, 255, 0.6));
  color: var(--v2-text-text-base, #eafaff);
}

.csgm-body {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0 30px;
  padding: 14px 16px 16px;
  overflow-y: auto;
  scrollbar-gutter: stable;
  overscroll-behavior: contain;
}

.csgm-body::-webkit-scrollbar {
  width: 10px;
}

.csgm-body::-webkit-scrollbar-track {
  background: transparent;
}

.csgm-body::-webkit-scrollbar-thumb {
  border: 3px solid transparent;
  border-radius: 999px;
  background: color-mix(in oklch, var(--v2-text-text-base, #888) 20%, transparent);
  background-clip: content-box;
}

.csgm-col {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.csgm-sec {
  break-inside: avoid;
  margin: 0 0 16px;
}

.csgm-sec h3 {
  margin: 0 0 6px;
  padding-bottom: 4px;
  border-bottom: 1px solid var(--v2-border-border-muted, rgba(120, 200, 255, 0.1));
  font-size: 9px;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--v2-text-text-faint, #6f9cc4);
}

.csgm-foot {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 14px;
  border-top: 1px solid var(--v2-border-border-base, rgba(120, 200, 255, 0.14));
}

.csgm-note {
  flex: 1;
  min-width: 0;
  font-size: 9px;
  color: var(--v2-text-text-faint, #46688a);
}

.csgm-btn {
  padding: 4px 10px;
  border: 1px solid var(--v2-border-border-base, rgba(120, 200, 255, 0.26));
  border-radius: 6px;
  background: transparent;
  color: var(--v2-text-text-muted, #9fc9ee);
  font: inherit;
  font-size: 10px;
  cursor: pointer;
}

.csgm-btn:hover {
  border-color: var(--v2-border-border-strong, rgba(150, 220, 255, 0.6));
  color: var(--v2-text-text-base, #eafaff);
}

.csgm-btn--primary {
  border-color: var(--v2-border-border-strong, rgba(150, 220, 255, 0.4));
  background: var(--v2-background-bg-layer-03, rgba(20, 40, 62, 0.75));
  color: var(--v2-text-text-base, #eafaff);
}

.srow {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: 1px 10px;
  padding: 3px 0;
}

.srow-name {
  min-width: 0;
  overflow: hidden;
  font-size: 10px;
  color: var(--v2-text-text-muted, #8db6da);
  white-space: nowrap;
  text-overflow: ellipsis;
}

.srow-value {
  font-size: 10px;
  color: var(--v2-text-text-faint, #5e83ad);
  font-variant-numeric: tabular-nums;
}

.srow-range {
  grid-column: 1 / -1;
  width: 100%;
  height: 12px;
  margin: 1px 0 0;
  background: transparent;
  cursor: pointer;
  -webkit-appearance: none;
  appearance: none;
}

.srow-range::-webkit-slider-runnable-track {
  height: 3px;
  border-radius: 999px;
  background: color-mix(in oklch, var(--v2-text-text-base, #888) 18%, transparent);
}

.srow-range::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 11px;
  height: 11px;
  margin-top: -4px;
  border: 0;
  border-radius: 50%;
  background: var(--v2-text-text-base, #eafaff);
  box-shadow: 0 0 0 2px color-mix(in oklch, var(--v2-background-bg-layer-01, #000) 70%, transparent);
}

.srow-range:hover::-webkit-slider-thumb {
  background: var(--v2-text-text-accent, #7fdcff);
}

.srow-range:focus-visible {
  border-radius: 999px;
  outline: 1px solid var(--v2-border-border-focus, #4d8dff);
  outline-offset: 2px;
}

.srow--color {
  grid-template-columns: minmax(0, 1fr) auto;
  padding: 4px 0;
}

.scolor {
  width: 44px;
  height: 22px;
  padding: 0;
  border: 1px solid var(--v2-border-border-base, rgba(120, 200, 255, 0.28));
  border-radius: 5px;
  background: transparent;
  cursor: pointer;
}

.scolor::-webkit-color-swatch-wrapper {
  padding: 2px;
}

.scolor::-webkit-color-swatch {
  border: none;
  border-radius: 3px;
}

@media (max-width: 900px) {
  .csgm-layer {
    padding: 12px;
  }

  .csgm {
    width: calc(100vw - 24px);
    max-height: calc(100vh - 24px);
  }

  .csgm-body {
    grid-template-columns: 1fr;
  }
}
</style><canvas class=csg-canvas>`);const po=t=>{const e=String(t),n=e.indexOf(".");return n<0?0:e.length-n-1};function go(t){const e=()=>t.value().toFixed(po(t.step));return(()=>{var n=co(),l=n.firstChild,s=l.nextSibling,u=s.nextSibling;return c.insert(l,()=>t.label),c.insert(s,e),u.$$input=b=>t.onChange(Number(b.currentTarget.value)),c.effect(b=>{var M=t.hint,v=t.min,y=t.max,p=t.step;return M!==b.e&&c.setAttribute(n,"title",b.e=M),v!==b.t&&c.setAttribute(u,"min",b.t=v),y!==b.a&&c.setAttribute(u,"max",b.a=y),p!==b.o&&c.setAttribute(u,"step",b.o=p),b},{e:void 0,t:void 0,a:void 0,o:void 0}),c.effect(()=>u.value=t.value()),n})()}function bo(t){return(()=>{var e=lo(),n=e.firstChild,l=n.nextSibling;return c.insert(n,()=>t.label),l.$$input=s=>t.onChange(s.currentTarget.value),c.effect(()=>l.value=t.value()),e})()}function Ct(t){return(()=>{var e=uo(),n=e.firstChild;return c.insert(n,()=>t.title),c.insert(e,()=>t.children,null),e})()}function yo(t){const e=_t.usePlugin(),[n,l]=ct.createSignal(!1),s=()=>t.settingsOpen?.()??!1,[u,b]=ct.createSignal(Pt($));let M,v,y=null;const[p,P]=ct.createSignal(!1);let T;const W=()=>{const m=Math.random();m<.34?y?.testFromBelow():m<.68?y?.testFromAbove():m<.84?y?.testSubagentBelow():y?.testSubagentAbove()},I=()=>{T=setTimeout(()=>{T=void 0,p()&&(W(),I())},1100+Math.random()*1500)},R=()=>{T!==void 0&&(clearTimeout(T),T=void 0)},q=()=>{const m=!p();P(m),R(),m&&(W(),I())};ct.onCleanup(R);let O=Pt($),K=Pt($),_,X=!1;const V=async()=>{try{if(!await e.client.rpc(ie).save({config:JSON.stringify(Pt(O))}))throw new Error("config not written");X=!1}catch{if(X)return;X=!0;try{e.toast.show({title:"Не удалось сохранить настройки"})}catch{}}},J=()=>{_!==void 0&&clearTimeout(_),_=setTimeout(()=>{_=void 0,V()},220)},E=()=>{_!==void 0&&(clearTimeout(_),_=void 0,V())},a=()=>{b(Pt(O)),y?.apply(O),J()},r=(m,S,z)=>{const D=O[m];D[S]=z,a()},f=()=>{ze(O,K),a()},g=()=>t.onCloseSettings?.(),k=(m,S)=>u()[m][S],C=(m,S)=>u()[m][S],o=(m,S,z,D,H,F)=>c.createComponent(go,{label:z,value:()=>k(m,S),min:D,max:H,step:F,onChange:j=>r(m,S,j)}),i=(m,S,z)=>c.createComponent(bo,{label:z,value:()=>C(m,S),onChange:D=>r(m,S,D)});return ct.onMount(()=>{const m=S=>{S.key!=="Escape"||!s()||(S.preventDefault(),g())};window.addEventListener("keydown",m,!0),ct.onCleanup(()=>window.removeEventListener("keydown",m,!0))}),ct.onMount(()=>{if(!v||!M)return;const m=M,S=v,z=[];let D=null,H=!1,F=0,j=performance.now(),st=!0,dt=null,gt=0;const xt=()=>{F!==0&&(cancelAnimationFrame(F),F=0)};(async()=>{let x=$;try{x=Te(JSON.parse(await e.client.rpc(ie).config({})))}catch{}if(H)return;O=x,K=Pt(x),b(Pt(x));const h=io(S,x);if(!h){l(!0);return}D=h,y=h;const w=window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches??!1;h.controls.driftEnabled=!w;const d=new Map,L=new Set,A=new Set,N=(G,ot)=>{(ot?A:L).add(G),ot?h.subagentStarted(G):h.sessionStarted(G)},Z=(G,ot)=>{(ot?A:L).delete(G),ot?h.subagentEnded(G):h.sessionEnded(G)},Q=()=>{for(const G of A)h.subagentEnded(G);for(const G of L)h.sessionEnded(G);A.clear(),L.clear()},tt=G=>{const ot=Math.min(.05,(G-j)/1e3);j=G,D?.render(G/1e3,ot),F=requestAnimationFrame(tt)},et=()=>{F===0&&(j=performance.now(),F=requestAnimationFrame(tt))},ut=()=>{const G=m.getBoundingClientRect();D?.resize(G.width,G.height)},nt=new ResizeObserver(ut);nt.observe(m),ut(),z.push(()=>nt.disconnect());const lt=new IntersectionObserver(G=>{const ot=G.some(ht=>ht.isIntersecting),at=st;st=ot,st&&!document.hidden?(at||(gt=Date.now()+800),et()):(xt(),Q())});lt.observe(m),z.push(()=>lt.disconnect());const ft=()=>{if(document.hidden){Q(),dt?.abort(),xt();return}gt=Date.now()+800,st&&et()};document.addEventListener("visibilitychange",ft),z.push(()=>document.removeEventListener("visibilitychange",ft)),et(),(async()=>{try{const ot=(await e.client.session.list({})).data;for(const at of ot)d.set(at.id,at.parentID)}catch{}})();let mt=!1;const bt=()=>{mt=!0,dt?.abort()};e.signal.addEventListener("abort",bt);const zt=new Map,Ot=new Map,Tt=(G,ot,at=250)=>{const ht=performance.now();return ht-(G.get(ot)??0)<at?!1:(G.set(ot,ht),!0)};(async()=>{for(;!mt;){if(document.hidden){await new Promise(U=>setTimeout(U,500));continue}const G=new AbortController;dt=G;let ot;const at=()=>{ot!==void 0&&clearTimeout(ot),ot=setTimeout(()=>G.abort(),3e4)};let ht=300;try{at();for await(const U of e.client.event.subscribe({signal:G.signal})){if(at(),U.type==="session.created"){d.set(U.data.sessionID,U.data.parentID);continue}const kt=U.type==="session.step.started"||U.type==="session.execution.started",yt=U.data?.status,Bt=U.type==="session.step.ended"||U.type==="session.step.failed"||U.type==="session.execution.succeeded"||U.type==="session.execution.failed"||U.type==="session.execution.interrupted"||U.type==="session.idle"||U.type==="session.status"&&yt?.type==="idle"||U.type==="session.deleted"||U.type==="session.archived";if(!kt&&!Bt)continue;const Dt="sessionID"in U.data?U.data.sessionID:void 0;if(!Dt)continue;const ge=!!d.get(Dt);if(Bt){Tt(Ot,Dt)&&Z(Dt,ge);continue}const be=U.created;typeof be=="number"&&Date.now()-be>2500||Date.now()<gt||!st||document.hidden||performance.now()-j>750||Tt(zt,Dt,1200)&&N(Dt,ge)}}catch{ht=G.signal.aborted?300:2e3}finally{ot!==void 0&&clearTimeout(ot),dt===G&&(dt=null),mt||Q()}if(mt)return;await new Promise(U=>setTimeout(U,ht))}})(),z.push(()=>{e.signal.removeEventListener("abort",bt),bt()})})(),ct.onCleanup(E),ct.onCleanup(()=>{H=!0,y=null,xt();for(const x of z.reverse())x();D?.dispose()})}),(()=>{var m=fo(),S=m.firstChild,z=S.nextSibling,D=M;typeof D=="function"?c.use(D,m):M=m;var H=v;return typeof H=="function"?c.use(H,z):v=z,c.insert(m,c.createComponent(ct.Show,{get when(){return s()},get children(){return c.createComponent(c.Portal,{get mount(){return document.body},get children(){var F=ho(),j=F.firstChild,st=j.nextSibling,dt=st.firstChild,gt=dt.firstChild,xt=gt.nextSibling,$t=xt.firstChild,x=$t.nextSibling,h=x.nextSibling,w=h.nextSibling,d=w.nextSibling,L=xt.nextSibling,A=dt.nextSibling,N=A.firstChild,Z=N.nextSibling,Q=A.nextSibling,tt=Q.firstChild,et=tt.nextSibling,ut=et.nextSibling;return j.$$click=g,$t.$$click=()=>y?.testFromBelow(),x.$$click=()=>y?.testFromAbove(),h.$$click=()=>y?.testSubagentBelow(),w.$$click=()=>y?.testSubagentAbove(),d.$$click=q,L.$$click=g,c.insert(N,c.createComponent(Ct,{title:"Мембрана",get children(){return[c.memo(()=>o("film","opacity","Свечение",0,1,.01)),c.memo(()=>o("film","underOpacity","Прозрачность снизу",0,1,.01)),c.memo(()=>o("film","spread","Размах",.5,10,.1)),c.memo(()=>o("film","tear","Разрыв",.05,3,.01)),c.memo(()=>o("film","tearLife","Заживление, с",.2,6,.1)),c.memo(()=>i("film","color","Цвет"))]}}),null),c.insert(N,c.createComponent(Ct,{title:"Поле",get children(){return[c.memo(()=>o("field","wobble","Прогиб",0,.3,.005)),c.memo(()=>o("field","radius","Радиус",.2,6,.05)),c.memo(()=>o("field","speed","Скорость",1,200,1)),c.memo(()=>o("field","damping","Затухание",.1,30,.1)),c.memo(()=>o("field","memory","Память",.1,10,.1))]}}),null),c.insert(N,c.createComponent(Ct,{title:"Туман",get children(){return[c.memo(()=>o("fog","density","Плотность",0,2,.01)),c.memo(()=>o("fog","opacity","Непрозрачность",0,1,.01)),c.memo(()=>o("fog","life","Жизнь, с",.3,8,.1)),c.memo(()=>o("fog","gather","Притяжение",0,2,.05)),c.memo(()=>o("fog","hold","Удержание",0,1,.01)),c.memo(()=>o("fog","scale","Масштаб",.2,8,.05)),c.memo(()=>o("fog","layers","Слои",1,4,1)),c.memo(()=>o("fog","thickness","Толщина",0,1.5,.01)),c.memo(()=>o("fog","thicken","Сгущение",0,3,.05)),c.memo(()=>o("fog","relax","Релаксация",.05,3,.05)),c.memo(()=>o("fog","damp","Затухание",.5,12,.1)),c.memo(()=>o("fog","puffs","Клубы",0,80,1)),c.memo(()=>i("fog","color","Цвет"))]}}),null),c.insert(N,c.createComponent(Ct,{title:"Искры",get children(){return[c.memo(()=>o("motes","size","Размер",.005,.4,.005)),c.memo(()=>o("motes","life","Жизнь, с",.15,5,.05)),c.memo(()=>o("motes","burst","Количество",0,400,1)),c.memo(()=>o("motes","speed","Скорость",0,8,.05)),c.memo(()=>o("motes","spread","Разброс",0,3,.05)),c.memo(()=>o("motes","drag","Торможение",0,12,.1)),c.memo(()=>o("motes","rise","Подъём",-3,6,.05)),c.memo(()=>o("motes","wake","След",0,400,1))]}}),null),c.insert(N,c.createComponent(Ct,{title:"Камера",get children(){return[c.memo(()=>o("camera","zoom","Зум",.2,4,.01)),c.memo(()=>o("camera","minZoom","Мин. зум",.2,4,.01)),c.memo(()=>o("camera","maxZoom","Макс. зум",.3,6,.01)),c.memo(()=>o("camera","drift","Дрейф",0,1.5,.01)),c.memo(()=>o("camera","driftSpeed","Скорость дрейфа",0,4,.01))]}}),null),c.insert(Z,c.createComponent(Ct,{title:"Луч",get children(){return[c.memo(()=>i("beam","color","Цвет")),c.memo(()=>i("beam","coreColor","Ядро")),c.memo(()=>o("beam","radius","Толщина",.01,1,.005)),c.memo(()=>o("beam","coreRadius","Ядро, толщина",.004,1,.002)),c.memo(()=>o("beam","length","Длина",.5,12,.1)),c.memo(()=>o("beam","chargeTime","Заряд, с",.1,8,.1)),c.memo(()=>o("beam","descendTime","Спуск, с",.05,5,.05)),c.memo(()=>o("beam","pierceTime","Пробитие, с",.05,5,.05)),c.memo(()=>o("beam","fadeTime","Затухание, с",.05,5,.05)),c.memo(()=>o("beam","impactKick","Толчок",0,.4,.005)),c.memo(()=>o("beam","falloff","Фокус свечения",.1,6,.05)),c.memo(()=>i("beam","impactColor","Цвет вспышки")),c.memo(()=>o("beam","impactSize","Размер вспышки",.05,3,.01)),c.memo(()=>o("beam","impactOpacity","Яркость вспышки",0,1,.01)),c.memo(()=>o("beam","impactRadiusMin","Радиус мин.",0,8,.05)),c.memo(()=>o("beam","impactRadiusMax","Радиус макс.",0,8,.05))]}}),null),c.insert(Z,c.createComponent(Ct,{title:"Запуск",get children(){return[c.memo(()=>i("launch","color","Цвет")),c.memo(()=>i("launch","coreColor","Ядро")),c.memo(()=>o("launch","radius","Толщина",.01,1,.005)),c.memo(()=>o("launch","coreRadius","Ядро, толщина",.004,1,.002)),c.memo(()=>o("launch","length","Длина",.5,12,.1)),c.memo(()=>o("launch","riseTime","Подъём, с",.05,5,.05)),c.memo(()=>o("launch","fadeTime","Затухание, с",.05,5,.05)),c.memo(()=>o("launch","falloff","Фокус свечения",.1,6,.05)),c.memo(()=>o("launch","radiusMin","Радиус мин.",0,8,.05)),c.memo(()=>o("launch","radiusMax","Радиус макс.",0,8,.05))]}}),null),c.insert(Z,c.createComponent(Ct,{title:"Суб-агенты",get children(){return[c.memo(()=>o("subagent","scale","Масштаб",.1,1,.01)),c.memo(()=>o("subagent","max","Максимум",1,12,1))]}}),null),c.insert(Z,c.createComponent(Ct,{title:"Окно",get children(){return o("window","minHeight","Мин. высота",100,1400,1)}}),null),et.$$click=f,ut.$$click=g,c.effect(nt=>{var lt=`csg-test csg-test--auto${p()?" csg-test--on":""}`,ft=p();return lt!==nt.e&&c.className(d,nt.e=lt),ft!==nt.t&&c.setAttribute(d,"aria-pressed",nt.t=ft),nt},{e:void 0,t:void 0}),F}})}}),null),c.insert(m,c.createComponent(ct.Show,{get when(){return n()},get children(){return mo()}}),null),c.effect(F=>{var j=`${t.compact?0:u().panel.minHeight}px`,st=`linear-gradient(180deg, var(--v2-background-bg-base, ${u().panel.background[0]}) 0%, var(--v2-background-bg-layer-01, ${u().panel.background[1]}) 60%, var(--v2-background-bg-deep, ${u().panel.background[2]}) 100%)`;return j!==F.e&&c.setStyleProperty(m,"min-height",F.e=j),st!==F.t&&c.setStyleProperty(m,"background",F.t=st),F},{e:void 0,t:void 0}),m})()}c.delegateEvents(["input","click"]);var Mo=c.template(`<div class=csf role=dialog style="max-width:calc(100vw - 16px);max-height:calc(100vh - 16px)"><style>
.csf {
  position: fixed;
  /*
   * OpenCode Desktop layers: titlebar drag 40, dialogs/popovers 50, menus 60,
   * context menus 100, tooltips 1000. Stay above the app content and the
   * titlebar but below every overlay, so context menus and dialogs are never
   * covered by the stargate window.
   */
  z-index: 49;
  overflow: hidden;
  border: 0;
  border-radius: 14px;
  background: var(--v2-background-bg-base, #02060d);
  box-shadow: var(--v2-elevation-floating, 0 18px 48px rgba(0, 0, 0, 0.62));
  color: var(--v2-text-text-base, #9fc9ee);
  font: 11px/1.3 ui-monospace, SFMono-Regular, Menlo, monospace;
  pointer-events: auto;
}

.csf,
.csf * {
  box-sizing: border-box;
  /* Over the app's titlebar the OS drag region would otherwise swallow clicks. */
  -webkit-app-region: no-drag;
}

.csf-body {
  position: absolute;
  inset: 0;
}

.csf-tools {
  position: absolute;
  top: 7px;
  left: 7px;
  z-index: 4;
  display: flex;
  gap: 4px;
  opacity: 0.32;
  transition: opacity 0.14s ease;
}

.csf:hover .csf-tools,
.csf:focus-within .csf-tools {
  opacity: 1;
}

.csf-tool {
  display: grid;
  place-items: center;
  width: 24px;
  height: 24px;
  padding: 0;
  border: 0;
  border-radius: 7px;
  background: var(--v2-background-bg-layer-02, rgba(3, 12, 24, 0.62));
  color: var(--v2-text-text-muted, #9fc9ee);
  box-shadow: var(--v2-elevation-raised, 0 1px 2px rgba(0, 0, 0, 0.3));
  font: 14px/1 ui-monospace, SFMono-Regular, Menlo, monospace;
  cursor: pointer;
}

.csf-tool:hover {
  background: var(--v2-background-bg-layer-03, rgba(20, 40, 62, 0.8));
  color: var(--v2-text-text-base, #eafaff);
}

.csf-tool--on {
  background: var(--v2-background-bg-accent, #3b5cf6);
  color: var(--v2-text-text-inverse, #fafafa);
}

.csf-resize {
  position: absolute;
  right: 2px;
  bottom: 2px;
  z-index: 5;
  width: 20px;
  height: 20px;
  cursor: nwse-resize;
  opacity: 0.35;
  transition: opacity 0.14s ease;
  touch-action: none;
}

.csf:hover .csf-resize,
.csf:focus-within .csf-resize {
  opacity: 0.9;
}

.csf-resize::after {
  content: "";
  position: absolute;
  right: 4px;
  bottom: 4px;
  width: 10px;
  height: 10px;
  border-right: 2px solid var(--v2-text-text-faint, #5e83ad);
  border-bottom: 2px solid var(--v2-text-text-faint, #5e83ad);
  border-radius: 0 0 2px 0;
}
</style><div class=csf-tools><button type=button>⚙</button></div><div class=csf-resize role=separator></div><div class=csf-body>`);const fe=460,pe=300,Mt=16,xo="2d-stargate:floating-position",$e="2d-stargate:floating-size",Ie="2d-stargate:open",le='[data-go-limits="sidebar"]',Oe=12,wo=()=>{try{const t=localStorage.getItem(Ie);return t===null?!0:t==="1"}catch{return!0}},[vo,So]=ct.createSignal(wo()),de=vo,Ce=t=>{So(t);try{localStorage.setItem(Ie,t?"1":"0")}catch{}},ko=()=>{const t=document.querySelector(le);if(!t)return null;const e=t.getBoundingClientRect();return e.width<80||e.height<=0?null:{left:Math.round(e.left),top:Math.round(e.bottom+Oe),width:Math.round(e.width)}},te=(t,e,n)=>Math.min(n,Math.max(e,t)),Co=()=>{try{const t=localStorage.getItem(xo);if(!t)return null;const e=JSON.parse(t);return typeof e.x!="number"||typeof e.y!="number"||!Number.isFinite(e.x)||!Number.isFinite(e.y)?null:{x:e.x,y:e.y}}catch{return null}},Ht=(t,e)=>{const n=Math.max(100,window.innerWidth-Mt*2),l=Math.max(100,window.innerHeight-Mt*2),s=Math.min(e.w,n),u=Math.min(e.h,l);return{w:te(Math.round(t.w),s,n),h:te(Math.round(t.h),u,l)}},ue={w:160,h:100},zo=()=>{try{const t=localStorage.getItem($e);if(!t)return null;const e=JSON.parse(t);return typeof e.w!="number"||typeof e.h!="number"||!Number.isFinite(e.w)||!Number.isFinite(e.h)?null:Ht({w:e.w,h:e.h},ue)}catch{return null}},To=t=>{try{localStorage.setItem($e,JSON.stringify(t))}catch{}},Ro=(t=fe,e=pe)=>({x:Math.max(Mt,window.innerWidth-t-Mt),y:Math.max(Mt,window.innerHeight-e-Mt)}),Ao=(t,e=fe,n=pe)=>({x:te(t.x,Mt,Math.max(Mt,window.innerWidth-e-Mt)),y:te(t.y,Mt,Math.max(Mt,window.innerHeight-n-Mt))});function $o(){const t=_t.usePlugin();let e,n=null;const[l,s]=ct.createSignal({...ue}),[u,b]=ct.createSignal(zo()??Ht({w:fe,h:pe},ue)),[M]=ct.createSignal(Ao(Co()??Ro(u().w,u().h),u().w,u().h)),[v,y]=ct.createSignal(!1),[p,P]=ct.createSignal(null);let T=null;const W=()=>P(ko());ct.createEffect(()=>{const _=p(),X=_?document.querySelector(le):null;T&&T!==X&&(T.style.marginBottom="",T=null),!(!X||!_)&&(X.style.marginBottom=`${u().h+Oe+8}px`,T=X)});const I=()=>t.sessions.current()?.id??"";let R="";const q=_=>{const X=`${_.w}x${_.h}`;X!==R&&(R=X,To(_))},O=()=>{q(u())};ct.onMount(()=>{(async()=>{try{const g=Te(JSON.parse(await t.client.rpc(ie).config({}))),k={w:g.window.minWidth,h:g.window.minHeight};s(k);const C=Ht(u(),k);b(C),q(C)}catch{s({w:$.window.minWidth,h:$.window.minHeight})}})();const _=()=>{const g=Ht(u(),l());b(g)};_();let X,V=null;const J=new ResizeObserver(()=>W()),E=()=>{const g=document.querySelector(le);g!==V&&(J.disconnect(),V=g,g&&J.observe(g))},a=()=>{X===void 0&&(X=setTimeout(()=>{X=void 0,E(),W()},60))},r=new MutationObserver(a);r.observe(document.body,{childList:!0,subtree:!0}),E(),W();const f=()=>{document.visibilityState==="hidden"&&O()};window.addEventListener("resize",_),window.addEventListener("resize",a),window.addEventListener("pagehide",O),document.addEventListener("visibilitychange",f),ct.onCleanup(()=>{window.removeEventListener("resize",_),window.removeEventListener("resize",a),window.removeEventListener("pagehide",O),document.removeEventListener("visibilitychange",f),X!==void 0&&clearTimeout(X),r.disconnect(),J.disconnect(),T&&(T.style.marginBottom="",T=null),n?.()})});const K=_=>{if(_.button!==0)return;_.preventDefault(),_.stopPropagation();const X={x:_.clientX,y:_.clientY,w:p()?.width??u().w,h:u().h},V=_.pointerId,J=f=>{if(f.pointerId!==V)return;f.preventDefault();const g=Ht({w:p()?.width??X.w+f.clientX-X.x,h:X.h+f.clientY-X.y},l());b(g),q(g)},E=()=>{window.removeEventListener("pointermove",J,!0),window.removeEventListener("pointerup",a,!0),window.removeEventListener("pointercancel",a,!0),n===E&&(n=null)},a=f=>{f.pointerId===V&&(E(),q(u()))};n?.(),n=E,window.addEventListener("pointermove",J,!0),window.addEventListener("pointerup",a,!0),window.addEventListener("pointercancel",a,!0);const r=_.target;if(r instanceof Element)try{r.setPointerCapture(V)}catch{}};return(()=>{var _=Mo(),X=_.firstChild,V=X.nextSibling,J=V.firstChild,E=V.nextSibling,a=E.nextSibling,r=e;return typeof r=="function"?c.use(r,_):e=_,J.$$click=()=>y(!v()),J.$$pointerdown=f=>f.stopPropagation(),E.$$pointerdown=K,c.insert(a,c.createComponent(yo,{session:I,compact:!0,settingsOpen:v,onCloseSettings:()=>y(!1)})),c.effect(f=>{var g=`${p()?.left??M().x}px`,k=`${p()?.top??M().y}px`,C=`${p()?.width??u().w}px`,o=`${u().h}px`,i=t.t("panel.title"),m=`csf-tool${v()?" csf-tool--on":""}`,S=t.t("window.settings"),z=t.t("window.settings"),D=v(),H=t.t("window.resize"),F=t.t("window.resize");return g!==f.e&&c.setStyleProperty(_,"left",f.e=g),k!==f.t&&c.setStyleProperty(_,"top",f.t=k),C!==f.a&&c.setStyleProperty(_,"width",f.a=C),o!==f.o&&c.setStyleProperty(_,"height",f.o=o),i!==f.i&&c.setAttribute(_,"aria-label",f.i=i),m!==f.n&&c.className(J,f.n=m),S!==f.s&&c.setAttribute(J,"title",f.s=S),z!==f.h&&c.setAttribute(J,"aria-label",f.h=z),D!==f.r&&c.setAttribute(J,"aria-pressed",f.r=D),H!==f.d&&c.setAttribute(E,"aria-label",f.d=H),F!==f.l&&c.setAttribute(E,"title",f.l=F),f},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0,h:void 0,r:void 0,d:void 0,l:void 0}),_})()}function Io(){return c.createComponent(ct.Show,{get when(){return de()},get children(){return c.createComponent(c.Portal,{get mount(){return document.body},get children(){return c.createComponent($o,{})}})}})}c.delegateEvents(["pointerdown","click"]);const Oo=_t.Plugin.define({...Ee,setup(t){const e=()=>{if(de()){Ce(!1);return}if(!t.sessions.current()){t.toast.show({title:t.t("toast.noSession")});return}Ce(!0)};t.add(_t.Command,()=>({id:"open",title:t.t("command.open"),description:t.t("command.open.description"),keywords:"2d stargate панель окно",group:t.t("panel.title"),section:"navigation",bind:"mod+shift+alt+d",run:e})),t.add(_t.MenuItem,()=>({menu:"session.panel",id:"main",title:t.t("panel.title"),icon:"grid-plus",opened:de(),run:e})),t.add(_t.Slot,{at:"window.bottom",render:()=>c.createComponent(Io,{})})}});exports.default=Oo;
