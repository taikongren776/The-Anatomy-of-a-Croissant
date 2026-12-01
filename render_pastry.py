import math as m, random, pathlib
r=random.Random(214)
parts=[]
def add(s):parts.append(s)
def fmt(p):return '%.2f,%.2f'%p
def poly(points):return 'M'+' L'.join(map(fmt,points))+' Z'
def line(points):return 'M'+' L'.join(map(fmt,points))
add('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 410" role="img" aria-label="A copperplate illustration of a golden, seven-segment croissant"><defs><filter id="shade"><feGaussianBlur stdDeviation="5"/></filter></defs>')
add('<g fill="#845227" opacity=".18" filter="url(#shade)"><path d="M72 291 Q276 298 419 222 Q529 219 581 249 Q501 255 410 253 Q221 338 72 291Z"/></g>')
def pt(t,a,s):
    base=max(0,1-t*t)
    x=320+249*m.sin(t*1.55)
    y=184+102*t*t-52*t
    rad=94*base**.69*(.95+.065*m.sin(s*m.pi)-.035*m.cos(2*m.pi*s))
    rad*=1+.019*m.sin(8*a+5*t)+.014*m.cos(13*a+4*s)+.009*m.sin(25*a+s)
    dx=249*1.55*m.cos(t*1.55);dy=204*t-52
    mag=m.hypot(dx,dy)
    return x+(-dy/mag)*rad*m.cos(a)*.76,y+(dx/mag)*rad*m.cos(a)*.76-rad*m.sin(a)*.72
def vtx(i,s,a):
    lo,hi=cuts[i:i+2]
    t=lo+(hi-lo)*s
    t+=.039*(1-abs(t))*(m.cos(a+.6)+.4*m.sin(2*a+t))
    return pt(t,a,s)
cuts=[-1,-.79,-.53,-.2,.17,.48,.76,1]
pal=[(80,35,13),(140,61,16),(193,101,27),(225,148,56),(244,188,104),(255,221,154)]
def color(v):
    v=max(0,min(.999,v))*(len(pal)-1);k=int(v);return '#%02x%02x%02x'%tuple(round(a+(b-a)*(v-k)) for a,b in zip(pal[k],pal[k+1]))
# Each pastry segment carries its own scored, curved sheets of dough.
for i in [0,6,1,5,2,4,3]:
    add(f'<g class="segment s{i}">')
    a0=2.38;a1=-.76
    for j in range(31):
        a=a0+(a1-a0)*j/31;b=a+(a1-a0)/31
        for k in range(13):
            s=k/13;u=(k+1)/13
            pts=[vtx(i,s,a),vtx(i,u,a),vtx(i,u,b),vtx(i,s,b)]
            tone=.39+.28*m.sin(a+.25)+.16*m.cos(6*s-2+.62*m.sin(a))+.09*m.cos(13*s+2*a)+r.uniform(-.027,.027)
            c=color(tone);add(f'<path d="{poly(pts)}" fill="{c}" stroke="{c}" stroke-width=".85"/>')
    # Fine, uneven engraved hatching with broken flour highlights
    for j in range(78):
        s=(j+r.random()*.8)/78; a=r.uniform(-.76,2.35);length=r.uniform(.13,1.7)
        b=min(2.38,a+length)
        pts=[vtx(i,min(1,max(0,s+.009*m.sin(q*.4+4*a+s*8))),a+(b-a)*q/18) for q in range(19)]
        ink=r.choice(['#6a3212','#703b19','#ffdc9e','#fff0c6','#af611e'])
        add(f'<path d="{line(pts)}" stroke="{ink}" opacity="{r.uniform(.38,.83):.2f}" fill="none" stroke-width="{r.uniform(.45,1.65):.2f}" stroke-linecap="round"/>')
    for side in [0,1]:
        pts=[vtx(i,side,a0+(a1-a0)*q/46) for q in range(47)]
        add(f'<path d="{line(pts)}" stroke="#80441f" fill="none" opacity=".72" stroke-width="1.3"/>')
    for j in range(125):
        s=r.random();a=r.uniform(-.65,2.3);x,y=vtx(i,s,a);d=r.uniform(.3,1.8)
        add(f'<path d="M{x:.1f} {y:.1f}l{d:.1f} -1 .7 .4 -1 1Z" fill="{r.choice(["#ffe6b0","#814013"])}" opacity=".65"/>')
    add('</g>')
for j in range(74):
    x,y=r.choice([(120,346),(493,284),(551,198),(114,187),(421,313)]);x+=r.gauss(0,27);y+=r.gauss(0,10);s=r.uniform(.6,3.5)
    add(f'<path d="M{x:.1f} {y:.1f}l{s:.1f} {-s*.7:.1f} {s*.6:.1f} {s*.9:.1f} -1 {s*.3:.1f}Z" fill="{color(r.uniform(.16,.81))}"/>')
add('</svg>')
pathlib.Path('dist/pastry.svg').write_text(''.join(parts),encoding='utf8')
