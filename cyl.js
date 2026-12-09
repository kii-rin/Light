// Exact field of a uniformly axially magnetized cylinder (Derby & Olbert, Am. J. Phys. 78, 229 (2010))
function cel(kc,p,c,s){if(kc===0)return NaN;const tol=1e-12;let k=Math.abs(kc),pp=p,cc=c,ss=s,em=1,f,g,q,kk;
  if(p>0){pp=Math.sqrt(p);ss=s/pp}else{f=kc*kc;q=1-f;g=1-pp;f=f-pp;q=q*(ss-c*pp);pp=Math.sqrt(f/g);cc=(c-ss)/g;ss=-q/(g*g*pp)+cc*pp}
  f=cc;cc=cc+ss/pp;g=k/pp;ss=2*(ss+f*g);pp=g+pp;g=em;em=k+em;kk=k;
  while(Math.abs(g-k)>g*tol){k=2*Math.sqrt(kk);kk=k*em;f=cc;cc=cc+ss/pp;g=kk/pp;ss=2*(ss+f*g);pp=g+pp;g=em;em=k+em}
  return(Math.PI/2)*(ss+cc*em)/(em*(em+pp))}
// a radius, b half-height (mm), Br in mT; point (rho,z) relative to centre. returns [Brho,Bz] in mT
function cylB(a,b,Br,rho,z){const B0=Br/Math.PI,zp=z+b,zm=z-b;
  const ap=a/Math.sqrt(zp*zp+(rho+a)**2),am=a/Math.sqrt(zm*zm+(rho+a)**2),bp=zp/Math.sqrt(zp*zp+(rho+a)**2),bm=zm/Math.sqrt(zm*zm+(rho+a)**2),
    g=(a-rho)/(a+rho),kp=Math.sqrt((zp*zp+(a-rho)**2)/(zp*zp+(a+rho)**2)),km=Math.sqrt((zm*zm+(a-rho)**2)/(zm*zm+(a+rho)**2));
  const Brh=B0*(ap*cel(kp,1,1,-1)-am*cel(km,1,1,-1)),Bz=B0*a/(a+rho)*(bp*cel(kp,g*g,1,g)-bm*cel(km,g*g,1,g));return[Brh,Bz]}
if(typeof module!=='undefined')module.exports={cel,cylB};
