// Two schematic views per exercise. Joints and supports use the same 140 × 110 grid.
window.pose = function pose(id, end = 0) {
  // Supplemental IDs must never fall through to a different exercise's drawing.
  // Each WebP is frame zero from the exact same-slug CC0 clip; see exercise-posters.js.
  if (id.startsWith('ex-')) {
    const exercise = (window.EXTRA_EXERCISES || []).find(item => 'ex-' + item.slug === id);
    if (exercise) {
      const escape = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
      const name = escape(exercise.nameZh || exercise.name);
      const src = './assets/exercises/' + encodeURIComponent(exercise.slug) + '.webp';
      return '<svg viewBox="0 0 640 360" class="pose exercise-photo" role="img" aria-label="' + name + '实拍封面">' +
        '<title>' + name + '：同名视频首帧</title><rect width="640" height="360" fill="#edf4ee"/>' +
        '<text x="320" y="175" text-anchor="middle" fill="#31594b" font-size="26">' + name + '</text>' +
        '<text x="320" y="215" text-anchor="middle" fill="#647d7a" font-size="19">动作封面暂不可用，请查看文字说明</text>' +
        '<image href="' + src + '" width="640" height="360" preserveAspectRatio="xMidYMid meet"/></svg>';
    }
    return '<svg viewBox="0 0 140 110" class="pose" role="img" aria-label="动作封面待提供"><rect width="140" height="110" rx="8" fill="#edf4ee"/><text x="70" y="58" text-anchor="middle" fill="#31594b" font-size="12">请查看动作文字说明</text></svg>';
  }
  const b = !!end, ink = '#193e37', skin = '#c87e54', metal = '#647d7a', light = '#97afaa';
  const shirt = '#158466', hair = '#193330', pant = '#233e46', far = '#4d6868';
  const line = (points, width, color) =>
    '<polyline points="' + points.map(p => p.join(',')).join(' ') + '" fill="none" stroke="' +
    color + '" stroke-width="' + width + '" stroke-linecap="round" stroke-linejoin="round"/>';
  const dot = ([x,y], r, color) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + color + '"/>';
  const eq = (...p) => line(p,4,metal), pad = (...p) => line(p,7,ink);
  const cable = (...p) => line(p,1.8,light), lever = (...p) => line(p,4,light);
  const db = p => dot(p,6.6,'#e1ede8') + dot(p,5.9,ink) + dot(p,3.8,metal) + dot(p,1.6,'#d7f499');
  const roller = p => dot(p,5.3,ink) + dot(p,2,light);
  const grip = p => line([[p[0]-5,p[1]],[p[0]+5,p[1]]],5,ink);
  const mirror = ([x,y]) => [140-x,y];
  let rig='', fore='', front=false, hip=[54,63], s=[50,34], head=[50,20];
  let k=[79,64], a=[80,95], el=[45,51], w=[55,66], k2,a2,e2,w2, toe,toe2;
  const seat = () => eq([31,98],[100,98]) + eq([55,96],[55,71]) +
    pad([41,70],[73,70]) + pad([43,64],[39,25]);
  function stand(){
    hip=[64,54]; s=[64,27]; head=[65,14]; k=[65,75]; a=[64,95];
    k2=[71,75]; a2=[71,95]; el=[65,44]; w=[70,61];
  }
  function sitFront() {
    front=true; hip=[70,69]; s=[70,41]; head=[70,27];
    rig+=eq([35,98],[105,98])+eq([70,97],[70,72])+pad([49,72],[91,72])+pad([70,64],[70,32]);
    k=[83,74]; a=[83,95]; k2=mirror(k); a2=mirror(a);
  }
  switch(id) {
    case 'ilbph':
      el=b?[69,38]:[44,51]; w=b?[88,41]:[63,42];
      rig+=seat()+eq([23,97],[21,8],[76,8])+lever([76,8],w)+dot([76,8],3,ink)
        +grip(w)+dot([(76+w[0])/2,22],10,metal)+dot([(76+w[0])/2,22],7,ink)+dot([(76+w[0])/2,22],2,light);
      break;
    case 'press':
      el=b?[69,38]:[44,51]; w=b?[88,41]:[63,42];
      rig+=seat()+eq([23,97],[21,8],[76,8])+lever([76,8],w)+dot([76,8],3,ink)
        +pad([w[0],w[1]-5],[w[0],w[1]+5]);
      break;
    case 'dbpress':
      hip=[75,65]; s=[44,65]; head=[28,65]; k=[101,65]; a=[103,95];
      rig+=eq([30,75],[30,98])+eq([83,75],[83,98])+pad([18,76],[91,76]);
      el=b?[47,46]:[57,65]; w=b?[51,27]:[57,45];
      e2=b?[41,46]:[44,65]; w2=b?[38,27]:[44,45]; fore=db(w2)+db(w);
      break;
    case 'pushup':
      // The hands and knees stay planted while shoulder, hip and knee stay aligned.
      k=[43,95]; a=[18,93]; toe=[10,96]; w=[90,96];
      s=b?[101,75]:[90,55]; hip=b?[71,85]:[66,75];
      head=b?[114,71]:[101,46]; el=b?[81,77]:[90,76];
      fore=line([w,[98,97]],4,skin);
      break;
    case 'pulldown': {
      sitFront(); s=[70,44]; head=[70,30];
      rig+=eq([27,97],[27,6],[113,6],[113,97])+dot([70,6],3,ink);
      w=b?[97,47]:[91,12]; el=b?[97,63]:[85,28]; w2=mirror(w); e2=mirror(el);
      rig+=cable([70,6],[70,w[1]]);
      fore=pad([50,67],[90,67])+line([[w2[0]-7,w[1]+2],[w2[0]+2,w[1]],[w[0]-2,w[1]],[w[0]+7,w[1]+2]],4.5,ink)
        +dot(w2,3.5,skin)+dot(w,3.5,skin);
      break;
    }
    case 'row':
      hip=[40,74]; s=[39,44]; head=[40,31]; k=[69,66]; a=[93,85]; toe=[97,76];
      el=b?[28,60]:[59,50]; w=b?[48,59]:[78,56];
      rig+=pad([30,81],[54,81])+eq([21,98],[116,98],[116,25])+eq([41,97],[41,84])
        +pad([105,70],[95,94])+cable([116,57],w);
      fore=dot(w,4,ink); break;
    case 'dbrow':
      s=[84,32]; head=[98,29]; hip=[48,38]; k=[37,66]; a=[32,95];
      k2=[52,63]; a2=[29,63]; toe2=[23,64]; e2=[88,48]; w2=[91,65];
      el=b?[65,25]:[82,52]; w=b?[67,44]:[79,71];
      rig+=pad([23,69],[113,69])+eq([102,73],[102,97])+eq([47,73],[47,97]);
      fore=db(w); break;
    case 'legpress': {
      // Selectorized horizontal leg press. Keep the foot against the plate in both views.
      hip=[44,65]; s=[33,36]; head=[29,22]; el=[33,54]; w=[47,69];
      k=b?[73,60]:[65,44]; a=b?[103,65]:[86,65]; toe=[a[0],53];
      const plateX=a[0]+6;
      rig+=eq([15,97],[126,97])+eq([42,96],[42,75])+pad([36,66],[22,28])
        +pad([35,73],[58,73])+lever([62,89],[123,89])
        +eq([plateX,60],[plateX+6,60],[plateX+6,89])+pad([plateX,42],[plateX,75]);
      break;
    }
    case 'squat': case 'goblet':
      stand();
      if(b) {hip=[45,76]; k=[70,74]; k2=[77,74]; s=[59,50]; head=[65,38];}
      if(id==='goblet'){el=[s[0]+10,s[1]+14]; w=[s[0]+15,s[1]-1]; fore=db(w);}
      else if(b){el=[s[0]+18,s[1]]; w=[s[0]+36,s[1]];}
      break;
    case 'extension': case 'curl': {
      const ext=id==='extension', straight=b===ext;
      a=straight?[107,63]:[78,92]; toe=straight?[109,54]:[87,94];
      const [x,y]=a, sign=ext?1:-1;
      const roll=[x+(k[0]-x)*0.15+sign*(y-k[1])*0.24,y+(k[1]-y)*0.15-sign*(x-k[0])*0.24];
      rig+=seat()+eq([82,65],[100,97])+lever(k,roll);
      if(!ext)rig+=pad([62,56],[74,56]);
      fore=dot(k,3.5,ink)+roller(roll); break;
    }
    case 'shoulder':
      sitFront(); el=b?[85,25]:[99,44]; w=b?[87,8]:[99,26]; e2=mirror(el); w2=mirror(w);
      rig+=eq([20,96],[20,19],[38,19])+eq([120,96],[120,19],[102,19])
        +lever([26,19],w2)+lever([114,19],w)+grip(w2)+grip(w);
      break;
    case 'raise': case 'fly':
      front=true; s=[70,29]; hip=[70,55]; head=[70,15];
      k=[80,75]; a=[83,95]; k2=mirror(k); a2=mirror(a);
      if(id==='fly'){
        el=b?[88,40]:[101,32]; w=b?[74,39]:[117,38];
        rig+=eq([8,96],[8,12])+eq([132,96],[132,12])+cable([8,30],mirror(w))+cable([132,30],w);
        fore=dot(w,3.7,ink)+dot(mirror(w),3.7,ink);
      }else{
        el=b?[99,30]:[86,46]; w=b?[117,33]:[89,63]; fore=db(w)+db(mirror(w));
      }
      e2=mirror(el); w2=mirror(w); break;
    case 'biceps': case 'hammer': case 'triceps':
      stand(); el=[66,45]; w=b?[78,31]:[72,62];
      if(id==='triceps'){
        w=b?[70,63]:[83,41]; rig+=eq([99,98],[115,98],[115,7],[95,7])+cable([95,7],w); fore=dot(w,4,ink);
      }else fore=id==='hammer'?pad([w[0],w[1]-5],[w[0],w[1]+5]):db(w);
      break;
    case 'kickback':
      stand(); hip=[50,58]; s=[74,40]; head=[85,32]; el=[56,50]; w=b?[40,61]:[56,68];
      k=[43,77]; a=[31,95]; k2=[73,72]; a2=[76,95];
      e2=[85,55]; w2=[72,69]; fore=db(w); break;
    case 'hinge':
      stand();
      if(b){
        hip=[53,56]; k=[61,75]; k2=[67,75]; s=[77,41]; head=[89,35]; el=[72,59]; w=[68,76];
      }
      fore=db(w); break;
    case 'bridge':
      head=[20,91]; s=[35,91]; hip=b?[64,74]:[66,91]; k=b?[92,59]:[80,63]; a=[95,95];
      el=[52,96]; w=[70,96]; break;
    case 'plank':
      s=[97,66]; head=[111,62]; hip=[65,76]; k=[40,84]; a=[17,91]; toe=[20,97];
      el=[96,96]; w=[119,96]; break;
    case 'deadbug':
      // The near arm and far leg extend together. The opposite knee stays over its hip.
      s=[45,91]; head=[30,91]; hip=[77,91]; k=[77,63]; a=[104,63];
      el=b?[26,83]:[45,71]; w=b?[10,76]:[45,55]; e2=[51,71]; w2=[51,55];
      k2=b?[102,84]:[73,59]; a2=b?[127,77]:[102,59];
      break;
    case 'treadmill':
      hip=[61,53]; s=[62,26]; head=[64,13];
      k=b?[54,71]:[74,71]; a=b?[49,89]:[85,91]; toe=b?[57,91]:[94,89];
      k2=b?[78,68]:[55,74]; a2=b?[69,86]:[40,83]; toe2=b?[78,85]:[47,91];
      el=b?[71,41]:[47,41]; w=b?[84,42]:[58,54];
      e2=b?[56,43]:[76,40]; w2=b?[70,50]:[84,30];
      rig+=pad([21,97],[117,97])+eq([109,94],[103,36],[92,36])+pad([101,26],[111,33]);
      break;
    case 'bike':
      hip=[41,47]; s=[61,23]; head=[72,14]; el=[76,38]; w=[94,33];
      k=b?[60,66]:[66,41]; a=b?[67,90]:[61,64]; k2=b?[66,41]:[60,66]; a2=b?[61,64]:[67,90];
      rig+=eq([28,98],[105,98])+eq([34,97],[41,54],[68,80],[97,80],[95,35])
        +pad([32,54],[50,54])+pad([89,36],[100,29])+dot([95,80],16,light)+dot([95,80],11,ink)
        +dot([68,80],10,metal)+eq([71,93],[65,67])+eq([66,94],[76,94])+eq([60,68],[70,68]);
      break;
    default: return '<svg viewBox="0 0 140 110" class="pose" role="img" aria-label="暂无动作示意图"><rect width="140" height="110" rx="8" fill="#edf4ee"/><text x="70" y="58" text-anchor="middle" fill="#31594b" font-size="12">请查看动作文字说明</text></svg>';
  }
  const leg=(knee,ankle,tip,c,side)=>{
    const start=front?[hip[0]+side*6,hip[1]]:hip;
    const foot=tip||[ankle[0]+(front?side:1)*8,ankle[1]+2];
    return line([start,knee],10,c)+line([knee,ankle],7,c)+line([ankle,foot],5.5,ink);
  };
  const arm=(elbow,hand,c,side)=>{
    const shoulder=[s[0]+(front?side*10:0),s[1]];
    const sleeve=[shoulder[0]*.58+elbow[0]*.42,shoulder[1]*.58+elbow[1]*.42];
    return line([shoulder,elbow,hand],6,c)+line([shoulder,sleeve],9,shirt)+dot(hand,3.6,c);
  };
  const angle=front?0:Math.atan2(head[0]-s[0],s[1]-head[1])*180/Math.PI;
  const face='<g transform="translate('+head.join(' ')+') rotate('+angle+')">'+dot([0,0],8.1,skin)
    +(front?'<path d="M-8 0 Q-10-10 0-10 Q10-10 8 0 L6-4 Q1-2-6-4Z" fill="'+hair+'"/>'
      +dot([-3,0],.85,hair)+dot([3,0],.85,hair)
    :'<path d="M-7 5 Q-11 0-8-6 Q-5-12 3-9 Q6-8 8-5 L5-3 L0-4 L-2 1Z" fill="'+hair+'"/>'
      +dot([4,0],1,hair)+dot([7,2],1.6,skin))+'</g>';
  const body=line([head,s],7,skin)+line([s,hip],front?22:16,shirt)+
    line([hip,[hip[0]+(s[0]-hip[0])*.13,hip[1]+(s[1]-hip[1])*.13]],front?21:15,pant)+face;
  const otherArm=e2?arm(e2,w2,front?skin:'#ae694b',-1):'';
  return '<svg viewBox="0 0 140 110" class="pose" role="img" aria-label="'+(b?'动作姿势二':'动作姿势一')+'">'+
    '<ellipse cx="70" cy="100" rx="57" ry="3" fill="#17382d" opacity=".09"/>'+rig+
    (k2?leg(k2,a2,toe2,front?pant:far,-1):'')+(front?'':otherArm)+body+leg(k,a,toe,pant,1)+
    (front?otherArm:'')+arm(el,w,skin,1)+fore+'</svg>';
};
