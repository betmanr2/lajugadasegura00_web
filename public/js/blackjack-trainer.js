// Entrenador de estrategia básica. Sin apuestas ni saldo: solo decisiones.
// EV = resultado medio por cada 1.000 apostados (pedir, plantarse, doblar, separar),
// 6 barajas, crupier planta en 17, sin segunda carta hasta el final.
(function () {
  var EV = {"H17":[[-536,-153,-1072],[-532,-117,-1065],[-528,-78,-1056],[-518,-44,-1036],[-504,9,-1008],[-479,-110,-957],[-501,-385,-1003],[-550,-423,-1100],[-613,-464,-1225],[-693,-638,-1386]],"H16":[[-470,-293,-939],[-463,-252,-926],[-456,-208,-911],[-449,-164,-898],[-426,-157,-851],[-409,-478,-819],[-454,-514,-907],[-505,-543,-1010],[-571,-577,-1142],[-664,-769,-1328]],"H15":[[-418,-292,-836],[-409,-251,-817],[-398,-207,-796],[-388,-163,-775],[-370,-154,-740],[-368,-478,-747],[-416,-514,-841],[-472,-543,-948],[-542,-576,-1084],[-641,-770,-1298]],"H14":[[-363,-293,-725],[-350,-251,-699],[-336,-208,-671],[-322,-163,-643],[-303,-154,-607],[-325,-477,-677],[-370,-514,-764],[-429,-543,-875],[-505,-576,-1016],[-613,-770,-1261]],"H13":[[-308,-293,-616],[-291,-252,-583],[-274,-207,-548],[-257,-163,-513],[-238,-154,-475],[-272,-477,-594],[-327,-513,-700],[-385,-543,-805],[-467,-576,-951],[-583,-770,-1225]],"H12":[[-253,-293,-507],[-234,-252,-468],[-213,-208,-425],[-192,-163,-383],[-172,-153,-343],[-215,-477,-512],[-275,-513,-624],[-344,-542,-745],[-426,-576,-886],[-551,-770,-1190]],"H11":[[243,-290,480],[265,-249,527],[289,-205,578],[315,-161,629],[338,-152,675],[293,-478,464],[229,-514,349],[157,-543,227],[32,-576,9],[-210,-769,-538]],"H10":[[187,-290,369],[212,-248,421],[237,-205,475],[265,-160,529],[293,-152,585],[260,-477,401],[201,-514,291],[118,-543,149],[-54,-576,-162],[-255,-769,-629]],"H9":[[77,-290,70],[106,-248,132],[137,-203,198],[168,-158,263],[202,-150,330],[176,-477,116],[102,-514,-19],[-52,-544,-299],[-218,-577,-585],[-357,-769,-919]],"H8":[[-21,-290,-198],[10,-248,-127],[46,-203,-51],[81,-157,24],[121,-149,99],[84,-476,-179],[-59,-513,-449],[-212,-543,-718],[-308,-578,-846],[-449,-769,-1181]],"H7":[[-109,-291,-431],[-76,-248,-352],[-38,-203,-267],[2,-157,-182],[36,-147,-124],[-69,-475,-584],[-213,-512,-849],[-287,-543,-956],[-373,-578,-1034],[-527,-770,-1402]],"H6":[[-142,-292,-562],[-107,-249,-477],[-70,-204,-389],[-28,-157,-296],[-8,-148,-270],[-155,-475,-892],[-220,-513,-1005],[-295,-542,-1066],[-391,-578,-1138],[-524,-770,-1521]],"H5":[[-128,-292,-584],[-95,-251,-502],[-58,-205,-410],[-17,-158,-316],[3,-148,-296],[-120,-475,-950],[-188,-511,-1023],[-266,-542,-1085],[-366,-578,-1156],[-504,-770,-1541]],"A9":[[183,643,361],[204,650,405],[230,660,460],[257,672,515],[286,703,573],[255,773,385],[194,791,278],[114,759,140],[-54,439,-164],[-257,144,-638]],"A8":[[123,389,241],[152,407,303],[177,423,355],[207,443,413],[240,494,481],[222,616,321],[154,596,196],[8,287,-72],[-156,-16,-368],[-316,-118,-755]],"A7":[[63,124,121],[91,151,179],[125,181,250],[152,204,305],[192,281,385],[173,402,225],[41,108,-28],[-99,-183,-288],[-207,-241,-468],[-376,-380,-873]],"A6":[[1,-149,-3],[31,-113,59],[63,-73,126],[100,-37,200],[131,12,262],[55,-104,-8],[-72,-383,-253],[-147,-421,-394],[-255,-463,-571],[-436,-641,-991]],"A5":[[-22,-288,-72],[8,-247,-8],[41,-203,61],[76,-159,131],[103,-146,188],[-9,-475,-186],[-70,-511,-318],[-152,-541,-457],[-269,-575,-629],[-429,-770,-1055]],"A4":[[-1,-290,-69],[29,-248,-4],[61,-204,65],[95,-159,135],[119,-146,184],[36,-473,-179],[-29,-511,-315],[-112,-541,-453],[-234,-575,-623],[-402,-770,-1051]],"A3":[[23,-291,-65],[51,-250,-2],[83,-204,69],[116,-159,138],[141,-146,187],[76,-474,-184],[16,-510,-306],[-73,-541,-448],[-201,-575,-620],[-376,-771,-1049]],"A2":[[48,-291,-64],[75,-250,0],[105,-206,68],[138,-160,139],[164,-147,188],[120,-474,-182],[52,-510,-316],[-34,-540,-445],[-169,-575,-620],[-351,-771,-1048]],"P1":[[84,-289,-62,666],[105,-249,2,707],[130,-205,71,751],[161,-161,140,794],[189,-145,191,842],[163,-472,-179,690],[94,-509,-313,582],[-1,-539,-452,466],[-133,-572,-613,245],[-325,-771,-1048,-367]],"P10":[[-854,638,-1708,355],[-854,648,-1707,403],[-853,659,-1707,454],[-853,671,-1706,508],[-852,703,-1704,566],[-850,772,-1701,509],[-850,791,-1700,390],[-849,756,-1699,227],[-859,438,-1719,-108],[-900,151,-1801,-504]],"P9":[[-623,125,-1246,187],[-623,145,-1246,236],[-614,175,-1228,300],[-611,200,-1223,366],[-604,281,-1208,439],[-587,399,-1174,369],[-587,99,-1175,213],[-614,-186,-1227,-96],[-672,-236,-1344,-433],[-742,-375,-1484,-706]],"P8":[[-468,-290,-937,29],[-462,-249,-923,97],[-457,-211,-913,162],[-450,-167,-899,237],[-426,-157,-851,327],[-409,-481,-818,218],[-454,-518,-908,-86],[-506,-540,-1012,-408],[-571,-573,-1143,-611],[-664,-769,-1328,-887]],"P7":[[-369,-289,-738,-144],[-355,-247,-710,-61],[-341,-203,-682,32],[-330,-165,-661,114],[-312,-156,-624,192],[-332,-480,-694,-88],[-378,-516,-782,-391],[-438,-546,-895,-556],[-515,-572,-1035,-743],[-619,-767,-1274,-1047]],"P6":[[-254,-288,-508,-206],[-233,-246,-467,-120],[-211,-202,-422,-26],[-190,-157,-380,72],[-175,-154,-350,116],[-221,-478,-522,-253],[-279,-515,-631,-400],[-347,-545,-750,-569],[-429,-579,-891,-776],[-555,-766,-1193,-1044]],"P5":[[189,-287,372,-188],[213,-245,424,-108],[240,-201,480,-17],[269,-156,539,79],[299,-146,598,135],[261,-477,404,-201],[200,-514,294,-355],[118,-544,150,-529],[-53,-577,-160,-740],[-254,-770,-627,-1014]],"P4":[[-20,-291,-200,-163],[11,-246,-127,-81],[48,-202,-49,7],[83,-157,27,104],[125,-147,104,160],[87,-474,-174,-136],[-59,-514,-451,-290],[-211,-544,-719,-468],[-307,-578,-845,-688],[-448,-770,-1180,-974]],"P3":[[-142,-292,-562,-134],[-108,-251,-481,-59],[-68,-203,-385,32],[-28,-157,-296,126],[-8,-148,-270,184],[-155,-475,-892,-67],[-220,-511,-1002,-230],[-296,-544,-1069,-413],[-390,-578,-1138,-642],[-524,-770,-1521,-937]],"P2":[[-114,-292,-584,-85],[-82,-251,-503,-21],[-46,-207,-414,53],[-5,-158,-316,148],[15,-148,-297,209],[-90,-475,-951,-6],[-157,-512,-1023,-175],[-238,-541,-1082,-365],[-343,-578,-1156,-599],[-486,-771,-1541,-904]]};
  var root = document.querySelector("[data-bj-trainer]");
  if (!root) return;
  var es = root.getAttribute("data-bj-trainer") === "es";
  var T = es ? {
    dealer: "Crupier", you: "Tu mano", acts: ["Pedir", "Plantarse", "Doblar", "Separar"],
    best: ["pedir carta", "plantarte", "doblar", "separar"],
    ok: "¡Bien! Lo mejor es ", no: "No. Lo mejor es ", near: "Casi. Lo mejor es ", nearTail: " La diferencia es de céntimos.",
    next: "Siguiente mano", per: "Resultado medio por cada 10 €", modes: ["Todas", "Duras", "Con as", "Parejas", "Mis fallos"],
    modeLabel: "Manos que quieres practicar", score: "Aciertos", streak: "Racha", top: "Mejor racha", none: "Aún no tienes fallos que repasar.",
    done: "¡Has repasado todos tus fallos!", hard: "", soft: " blando", keys: "Con teclado: 1, 2, 3 y 4 para responder, Intro para seguir.", hidden: "Carta que falta"
  } : {
    dealer: "Dealer", you: "Your hand", acts: ["Hit", "Stand", "Double", "Split"],
    best: ["hit", "stand", "double", "split"],
    ok: "Correct! The best play is to ", no: "Not quite. The best play is to ", near: "Close. The best play is to ", nearTail: " The gap is only cents.",
    next: "Next hand", per: "Average result per €10", modes: ["All", "Hard", "With an ace", "Pairs", "My mistakes"],
    modeLabel: "Hands to practise", score: "Correct", streak: "Streak", top: "Best streak", none: "You have no mistakes to review yet.",
    done: "You have cleared all your mistakes!", hard: "", soft: " (soft)", keys: "Keyboard: 1, 2, 3 and 4 to answer, Enter to continue.", hidden: "Missing card"
  };
  var KEY = "lgs_bj_trainer", st = { n: 0, ok: 0, run: 0, top: 0, miss: [] };
  try { var sv = JSON.parse(localStorage.getItem(KEY)); if (sv && Array.isArray(sv.miss)) st = sv; } catch (e) {}
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }
  function rnd(n) { return Math.floor(Math.random() * n); }
  function mk(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }

  var mode = 0, cur = null, answered = false;
  root.textContent = "";
  var modes = mk("div", "bt-modes"); modes.setAttribute("role", "group"); modes.setAttribute("aria-label", T.modeLabel);
  T.modes.forEach(function (m, i) {
    var b = mk("button", "", m); b.type = "button"; b.setAttribute("aria-pressed", i === 0);
    b.onclick = function () { mode = i;[].forEach.call(modes.children, function (x, j) { x.setAttribute("aria-pressed", i === j); }); deal(); };
    modes.appendChild(b);
  });
  var table = mk("div", "bt-table"), dRow = mk("div", "bt-row"), pRow = mk("div", "bt-row");
  var dLab = mk("p", "bt-lab"), pLab = mk("p", "bt-lab"), dCards = mk("div", "bt-cards"), pCards = mk("div", "bt-cards");
  dRow.appendChild(dLab); dRow.appendChild(dCards); pRow.appendChild(pLab); pRow.appendChild(pCards); table.appendChild(dRow); table.appendChild(pRow);
  var acts = mk("div", "bt-acts"), btns = T.acts.map(function (a, i) {
    var b = mk("button", "", a); b.type = "button"; b.onclick = function () { answer(i); }; acts.appendChild(b); return b;
  });
  var out = mk("div", "bt-out"); out.setAttribute("aria-live", "polite");
  var next = mk("button", "bt-next", T.next); next.type = "button"; next.onclick = deal;
  var score = mk("p", "bt-score");
  [modes, table, acts, out, next, score, mk("p", "bt-keys", T.keys)].forEach(function (e) { root.appendChild(e); });

  var UPS = ["2", "3", "4", "5", "6", "7", "8", "9", "10", "A"], SUITS = ["♠", "♥", "♦", "♣"];
  function face(v) { return v === 1 || v === "A" ? "A" : +v === 10 ? ["10", "J", "Q", "K"][rnd(4)] : String(v); }
  function card(f) {
    var s = SUITS[rnd(4)], c = mk("div", "bt-card" + (s === "♥" || s === "♦" ? " red" : ""));
    c.appendChild(mk("b", "", f)); c.appendChild(mk("span", "", s)); return c;
  }
  function pick() {
    var k = mode, r = rnd(100);
    if (k === 4) { var m = st.miss[rnd(st.miss.length)].split("|"); return { k: m[0], u: +m[1] }; }
    if (k === 0) k = r < 55 ? 1 : r < 78 ? 2 : 3;
    // Más peso a las manos que de verdad hacen dudar (9 a 16).
    var h = k === 1 ? "H" + (rnd(10) ? 9 + rnd(8) : [5, 6, 7, 8, 17][rnd(5)]) : k === 2 ? "A" + (2 + rnd(rnd(5) ? 6 : 8)) : "P" + (1 + rnd(10));
    return { k: h, u: rnd(10) };
  }
  function cardsOf(k) {
    var n = +k.slice(1);
    if (k[0] === "P") { var f = face(n); return [f, f]; }
    if (k[0] === "A") return rnd(2) ? ["A", String(n)] : [String(n), "A"];
    var c = []; for (var a = 2; a <= 10; a++) if (n - a >= 2 && n - a <= 10 && a !== n - a) c.push(a);
    var x = c[rnd(c.length)]; return [face(x), face(n - x)];
  }
  function total(k) {
    var n = +k.slice(1);
    if (k[0] === "A") return (n + 11) + T.soft;
    if (k[0] === "P") return n === 1 ? "A-A" : String(2 * n);
    return String(n);
  }
  function drawScore() {
    score.textContent = T.score + ": " + st.ok + "/" + st.n + (st.n ? " (" + Math.round(100 * st.ok / st.n) + (es ? " %" : "%") + ")" : "") +
      "  ·  " + T.streak + ": " + st.run + "  ·  " + T.top + ": " + st.top;
    modes.children[4].textContent = T.modes[4] + (st.miss.length ? " (" + st.miss.length + ")" : "");
  }
  function deal() {
    out.textContent = ""; next.hidden = true; answered = false; drawScore();
    if (mode === 4 && !st.miss.length) {
      out.appendChild(mk("p", "bt-msg", st.n ? T.done : T.none)); table.hidden = acts.hidden = true; cur = null; return;
    }
    table.hidden = acts.hidden = false;
    var last = cur && cur.k + cur.u, i = 0;
    do { cur = pick(); } while (cur.k + cur.u === last && ++i < 8);
    dCards.textContent = pCards.textContent = "";
    dLab.textContent = T.dealer; pLab.textContent = T.you + ": " + total(cur.k);
    dCards.appendChild(card(face(UPS[cur.u])));
    var gap = mk("div", "bt-card bt-gap"); gap.setAttribute("aria-label", T.hidden); dCards.appendChild(gap);
    cardsOf(cur.k).forEach(function (f) { pCards.appendChild(card(f)); });
    btns.forEach(function (b, j) { b.disabled = j === 3 && cur.k[0] !== "P"; b.className = ""; });
  }
  function money(v) {
    var s = (Math.abs(v) / 100).toFixed(2);
    return (v < 0 ? "−" : "+") + (es ? s.replace(".", ",") + " €" : "€" + s);
  }
  function answer(i) {
    if (!cur || answered || btns[i].disabled) return;
    answered = true;
    var ev = EV[cur.k][cur.u], best = ev.indexOf(Math.max.apply(null, ev)), good = i === best, id = cur.k + "|" + cur.u, at = st.miss.indexOf(id);
    st.n++;
    if (good) { st.ok++; st.run++; st.top = Math.max(st.top, st.run); if (at >= 0) st.miss.splice(at, 1); }
    else { st.run = 0; if (at < 0) st.miss.push(id); }
    save(); drawScore();
    btns.forEach(function (b, j) { b.disabled = true; if (j === best) b.className = "good"; else if (j === i) b.className = "bad"; });
    var near = !good && ev[best] - ev[i] < 15;
    out.textContent = "";
    out.appendChild(mk("p", "bt-msg" + (good ? " good" : " bad"), (good ? T.ok : near ? T.near : T.no) + T.best[best] + "." + (near ? T.nearTail : "")));
    out.appendChild(mk("p", "bt-per", T.per));
    var ul = mk("ul", "bt-ev");
    ev.map(function (v, j) { return [v, j]; }).sort(function (a, b) { return b[0] - a[0]; }).forEach(function (x) {
      var li = mk("li", x[1] === best ? "good" : ""); li.appendChild(mk("span", "", T.acts[x[1]])); li.appendChild(mk("b", "", money(x[0]))); ul.appendChild(li);
    });
    out.appendChild(ul); next.hidden = false; next.focus({ preventScroll: true });
  }
  document.addEventListener("keydown", function (e) {
    if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.ctrlKey || e.metaKey || e.altKey) return;
    if (/^[1-4]$/.test(e.key)) answer(+e.key - 1);
  });
  deal();
})();
