import gsap from "gsap";

var D = /([\uD800-\uDBFF][\uDC00-\uDFFF](?:[\u200D\uFE0F][\uD800-\uDBFF][\uDC00-\uDFFF]){2,}|\uD83D\uDC69(?:\u200D(?:(?:\uD83D\uDC69\u200D)?\uD83D\uDC67|(?:\uD83D\uDC69\u200D)?\uD83D\uDC66)|\uD83C[\uDFFB-\uDFFF])|\uD83D\uDC69\u200D(?:\uD83D\uDC69\u200D)?\uD83D\uDC66\u200D\uD83D\uDC66|\uD83D\uDC69\u200D(?:\uD83D\uDC69\u200D)?\uD83D\uDC67\u200D(?:\uD83D[\uDC66\uDC67])|\uD83C\uDFF3\uFE0F\u200D\uD83C\uDF08|(?:\uD83C[\uDFC3\uDFC4\uDFCA]|\uD83D[\uDC6E\uDC71\uDC73\uDC77\uDC81\uDC82\uDC86\uDC87\uDE45-\uDE47\uDE4B\uDE4D\uDE4E\uDEA3\uDEB4-\uDEB6]|\uD83E[\uDD26\uDD37-\uDD39\uDD3D\uDD3E\uDDD6-\uDDDD])(?:\uD83C[\uDFFB-\uDFFF])\u200D[\u2642\u2640]\uFE0F|\uD83D\uDC69(?:\uD83C[\uDFFB-\uDFFF])\u200D(?:\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDD27\uDCBC\uDD2C\uDE80\uDE92])|(?:\uD83C[\uDFC3\uDFC4\uDFCA]|\uD83D[\uDC6E\uDC6F\uDC71\uDC73\uDC77\uDC81\uDC82\uDC86\uDC87\uDE45-\uDE47\uDE4B\uDE4D\uDE4E\uDEA3\uDEB4-\uDEB6]|\uD83E[\uDD26\uDD37-\uDD39\uDD3C-\uDD3E\uDDD6-\uDDDF])\u200D[\u2640\u2642]\uFE0F|\uD83C\uDDFD\uD83C\uDDF0|\uD83C\uDDF6\uD83C\uDDE6|\uD83C\uDDF4\uD83C\uDDF2|\uD83C\uDDE9(?:\uD83C[\uDDEA\uDDEC\uDDEF\uDDF0\uDDF2\uDDF4\uDDFF])|\uD83C\uDDF7(?:\uD83C[\uDDEA\uDDF4\uDDF8\uDDFA\uDDFC])|\uD83C\uDDE8(?:\uD83C[\uDDE6\uDDE8\uDDE9\uDDEB-\uDDEE\uDDF0-\uDDF5\uDDF7\uDDFA-\uDDFF])|(?:\u26F9|\uD83C[\uDFCC\uDFCB]|\uD83D\uDD75)(?:\uFE0F\u200D[\u2640\u2642]|(?:\uD83C[\uDFFB-\uDFFF])\u200D[\u2640\u2642])\uFE0F|(?:\uD83D\uDC41\uFE0F\u200D\uD83D\uDDE8|\uD83D\uDC69(?:\uD83C[\uDFFB-\uDFFF])\u200D[\u2695\u2696\u2708]|\uD83D\uDC69\u200D[\u2695\u2696\u2708]|\uD83D\uDC68(?:(?:\uD83C[\uDFFB-\uDFFF])\u200D[\u2695\u2696\u2708]|\u200D[\u2695\u2696\u2708]))\uFE0F|\uD83C\uDDF2(?:\uD83C[\uDDE6\uDDE8-\uDDED\uDDF0-\uDDFF])|\uD83D\uDC69\u200D(?:\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\u2764\uFE0F\u200D(?:\uD83D\uDC8B\u200D(?:\uD83D[\uDC68\uDC69])|\uD83D[\uDC68\uDC69]))|\uD83C\uDDF1(?:\uD83C[\uDDE6-\uDDE8\uDDEE\uDDF0\uDDF7-\uDDFB\uDDFE])|\uD83C\uDDEF(?:\uD83C[\uDDEA\uDDF2\uDDF4\uDDF5])|\uD83C\uDDED(?:\uD83C[\uDDF0\uDDF2\uDDF3\uDDF7\uDDF9\uDDFA])|\uD83C\uDDEB(?:\uD83C[\uDDEE-\uDDF0\uDDF2\uDDF4\uDDF7])|[#\*0-9]\uFE0F\u20E3|\uD83C\uDDE7(?:\uD83C[\uDDE6\uDDE7\uDDE9-\uDDEF\uDDF1-\uDDF4\uDDF6-\uDDF9\uDDFB\uDDFC\uDDFE\uDDFF])|\uD83C\uDDE6(?:\uD83C[\uDDE8-\uDDEC\uDDEE\uDDF1\uDDF2\uDDF4\uDDF6-\uDDFA\uDDFC\uDDFD\uDDFF])|\uD83C\uDDFF(?:\uD83C[\uDDE6\uDDF2\uDDFC])|\uD83C\uDDF5(?:\uD83C[\uDDE6\uDDEA-\uDDED\uDDF0-\uDDF3\uDDF7-\uDDF9\uDDFC\uDDFE])|\uD83C\uDDFB(?:\uD83C[\uDDE6\uDDE8\uDDEA\uDDEC\uDDEE\uDDF3\uDDFA])|\uD83C\uDDF3(?:\uD83C[\uDDE6\uDDE8\uDDEA-\uDDEC\uDDEE\uDDF1\uDDF4\uDDF5\uDDF7\uDDFA\uDDFF])|\uD83C\uDFF4\uDB40\uDC67\uDB40\uDC62(?:\uDB40\uDC77\uDB40\uDC6C\uDB40\uDC73|\uDB40\uDC73\uDB40\uDC63\uDB40\uDC74|\uDB40\uDC65\uDB40\uDC6E\uDB40\uDC67)\uDB40\uDC7F|\uD83D\uDC68(?:\u200D(?:\u2764\uFE0F\u200D(?:\uD83D\uDC8B\u200D)?\uD83D\uDC68|(?:(?:\uD83D[\uDC68\uDC69])\u200D)?\uD83D\uDC66\u200D\uD83D\uDC66|(?:(?:\uD83D[\uDC68\uDC69])\u200D)?\uD83D\uDC67\u200D(?:\uD83D[\uDC66\uDC67])|\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92])|(?:\uD83C[\uDFFB-\uDFFF])\u200D(?:\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]))|\uD83C\uDDF8(?:\uD83C[\uDDE6-\uDDEA\uDDEC-\uDDF4\uDDF7-\uDDF9\uDDFB\uDDFD-\uDDFF])|\uD83C\uDDF0(?:\uD83C[\uDDEA\uDDEC-\uDDEE\uDDF2\uDDF3\uDDF5\uDDF7\uDDFC\uDDFE\uDDFF])|\uD83C\uDDFE(?:\uD83C[\uDDEA\uDDF9])|\uD83C\uDDEE(?:\uD83C[\uDDE8-\uDDEA\uDDF1-\uDDF4\uDDF6-\uDDF9])|\uD83C\uDDF9(?:\uD83C[\uDDE6\uDDE8\uDDE9\uDDEB-\uDDED\uDDEF-\uDDF4\uDDF7\uDDF9\uDDFB\uDDFC\uDDFF])|\uD83C\uDDEC(?:\uD83C[\uDDE6\uDDE7\uDDE9-\uDDEE\uDDF1-\uDDF3\uDDF5-\uDDFA\uDDFC\uDDFE])|\uD83C\uDDFA(?:\uD83C[\uDDE6\uDDEC\uDDF2\uDDF3\uDDF8\uDDFE\uDDFF])|\uD83C\uDDEA(?:\uD83C[\uDDE6\uDDE8\uDDEA\uDDEC\uDDED\uDDF7-\uDDFA])|\uD83C\uDDFC(?:\uD83C[\uDDEB\uDDF8])|(?:\u26F9|\uD83C[\uDFCB\uDFCC]|\uD83D\uDD75)(?:\uD83C[\uDFFB-\uDFFF])|(?:\uD83C[\uDFC3\uDFC4\uDFCA]|\uD83D[\uDC6E\uDC71\uDC73\uDC77\uDC81\uDC82\uDC86\uDC87\uDE45-\uDE47\uDE4B\uDE4D\uDE4E\uDEA3\uDEB4-\uDEB6]|\uD83E[\uDD26\uDD37-\uDD39\uDD3D\uDD3E\uDDD6-\uDDDD])(?:\uD83C[\uDFFB-\uDFFF])|(?:[\u261D\u270A-\u270D]|\uD83C[\uDF85\uDFC2\uDFC7]|\uD83D[\uDC42\uDC43\uDC46-\uDC50\uDC66\uDC67\uDC70\uDC72\uDC74-\uDC76\uDC78\uDC7C\uDC83\uDC85\uDCAA\uDD74\uDD7A\uDD90\uDD95\uDD96\uDE4C\uDE4F\uDEC0\uDECC]|\uD83E[\uDD18-\uDD1C\uDD1E\uDD1F\uDD30-\uDD36\uDDD1-\uDDD5])(?:\uD83C[\uDFFB-\uDFFF])|\uD83D\uDC68(?:\u200D(?:(?:(?:\uD83D[\uDC68\uDC69])\u200D)?\uD83D\uDC67|(?:(?:\uD83D[\uDC68\uDC69])\u200D)?\uD83D\uDC66)|\uD83C[\uDFFB-\uDFFF])|(?:[\u261D\u26F9\u270A-\u270D]|\uD83C[\uDF85\uDFC2-\uDFC4\uDFC7\uDFCA-\uDFCC]|\uD83D[\uDC42\uDC43\uDC46-\uDC50\uDC66-\uDC69\uDC6E\uDC70-\uDC78\uDC7C\uDC81-\uDC83\uDC85-\uDC87\uDCAA\uDD74\uDD75\uDD7A\uDD90\uDD95\uDD96\uDE45-\uDE47\uDE4B-\uDE4F\uDEA3\uDEB4-\uDEB6\uDEC0\uDECC]|\uD83E[\uDD18-\uDD1C\uDD1E\uDD1F\uDD26\uDD30-\uDD39\uDD3D\uDD3E\uDDD1-\uDDDD])(?:\uD83C[\uDFFB-\uDFFF])?|(?:[\u231A\u231B\u23E9-\u23EC\u23F0\u23F3\u25FD\u25FE\u2614\u2615\u2648-\u2653\u267F\u2693\u26A1\u26AA\u26AB\u26BD\u26BE\u26C4\u26C5\u26CE\u26D4\u26EA\u26F2\u26F3\u26F5\u26FA\u26FD\u2705\u270A\u270B\u2728\u274C\u274E\u2753-\u2755\u2757\u2795-\u2797\u27B0\u27BF\u2B1B\u2B1C\u2B50\u2B55]|\uD83C[\uDC04\uDCCF\uDD8E\uDD91-\uDD9A\uDDE6-\uDDFF\uDE01\uDE1A\uDE2F\uDE32-\uDE36\uDE38-\uDE3A\uDE50\uDE51\uDF00-\uDF20\uDF2D-\uDF35\uDF37-\uDF7C\uDF7E-\uDF93\uDFA0-\uDFCA\uDFCF-\uDFD3\uDFE0-\uDFF0\uDFF4\uDFF8-\uDFFF]|\uD83D[\uDC00-\uDC3E\uDC40\uDC42-\uDCFC\uDCFF-\uDD3D\uDD4B-\uDD4E\uDD50-\uDD67\uDD7A\uDD95\uDD96\uDDA4\uDDFB-\uDE4F\uDE80-\uDEC5\uDECC\uDED0-\uDED2\uDEEB\uDEEC\uDEF4-\uDEF8]|\uD83E[\uDD10-\uDD3A\uDD3C-\uDD3E\uDD40-\uDD45\uDD47-\uDD4C\uDD50-\uDD6B\uDD80-\uDD97\uDDC0\uDDD0-\uDDE6])|(?:[#\*0-9\xA9\xAE\u203C\u2049\u2122\u2139\u2194-\u2199\u21A9\u21AA\u231A\u231B\u2328\u23CF\u23E9-\u23F3\u23F8-\u23FA\u24C2\u25AA\u25AB\u25B6\u25C0\u25FB-\u25FE\u2600-\u2604\u260E\u2611\u2614\u2615\u2618\u261D\u2620\u2622\u2623\u2626\u262A\u262E\u262F\u2638-\u263A\u2640\u2642\u2648-\u2653\u2660\u2663\u2665\u2666\u2668\u267B\u267F\u2692-\u2697\u2699\u269B\u269C\u26A0\u26A1\u26AA\u26AB\u26B0\u26B1\u26BD\u26BE\u26C4\u26C5\u26C8\u26CE\u26CF\u26D1\u26D3\u26D4\u26E9\u26EA\u26F0-\u26F5\u26F7-\u26FA\u26FD\u2702\u2705\u2708-\u270D\u270F\u2712\u2714\u2716\u271D\u2721\u2728\u2733\u2734\u2744\u2747\u274C\u274E\u2753-\u2755\u2757\u2763\u2764\u2795-\u2797\u27A1\u27B0\u27BF\u2934\u2935\u2B05-\u2B07\u2B1B\u2B1C\u2B50\u2B55\u3030\u303D\u3297\u3299]|\uD83C[\uDC04\uDCCF\uDD70\uDD71\uDD7E\uDD7F\uDD8E\uDD91-\uDD9A\uDDE6-\uDDFF\uDE01\uDE02\uDE1A\uDE2F\uDE32-\uDE3A\uDE50\uDE51\uDF00-\uDF21\uDF24-\uDF93\uDF96\uDF97\uDF99-\uDF9B\uDF9E-\uDFF0\uDFF3-\uDFF5\uDFF7-\uDFFF]|\uD83D[\uDC00-\uDCFD\uDCFF-\uDD3D\uDD49-\uDD4E\uDD50-\uDD67\uDD6F\uDD70\uDD73-\uDD7A\uDD87\uDD8A-\uDD8D\uDD90\uDD95\uDD96\uDDA4\uDDA5\uDDA8\uDDB1\uDDB2\uDDBC\uDDC2-\uDDC4\uDDD1-\uDDD3\uDDDC-\uDDDE\uDDE1\uDDE3\uDDE8\uDDEF\uDDF3\uDDFA-\uDE4F\uDE80-\uDEC5\uDECB-\uDED2\uDEE0-\uDEE5\uDEE9\uDEEB\uDEEC\uDEF0\uDEF3-\uDEF8]|\uD83E[\uDD10-\uDD3A\uDD3C-\uDD3E\uDD40-\uDD45\uDD47-\uDD4C\uDD50-\uDD6B\uDD80-\uDD97\uDDC0\uDDD0-\uDDE6])\uFE0F)/;
var u = typeof document !== "undefined" ? document : null;
var e = typeof window !== "undefined" ? window : null;
var t;
var F = gsap;
var C = (gsap && gsap.core && gsap.core.context) ? gsap.core.context : function() {};
var i = (gsap && gsap.utils && gsap.utils.toArray) ? gsap.utils.toArray : function(el) { return Array.isArray(el) ? el : typeof el === "string" ? Array.from(document.querySelectorAll(el)) : [el]; };
var n = /(?:\r|\n|\t\t)/g;
var s = /(?:\s\s+)/g;
var E = String.fromCharCode(160);
var l = (D2) => {
  u = typeof document !== "undefined" ? document : null;
  e = typeof window !== "undefined" ? window : null;
  F = F || D2 || (e && e.gsap);
  if (F) {
    i = F.utils.toArray;
    C = F.core.context || function() {};
    t = 1;
  }
};
var p = true;
var h = (D2) => e ? e.getComputedStyle(D2) : {};
var B = (D2) => "absolute" === D2.position || true === D2.absolute;
var A = (D2, u2) => {
  let e2, t2 = u2.length;
  for (; --t2 > -1; ) if (e2 = u2[t2], D2.substr(0, e2.length) === e2) return e2.length;
};
var f = (D2 = "", u2) => {
  let e2 = ~D2.indexOf("++"), t2 = 1;
  return e2 && (D2 = D2.split("++").join("")), () => "<" + u2 + " style='position:relative;display:inline-block;'" + (D2 ? " class='" + D2 + (e2 ? t2++ : "") + "'>" : ">");
};
var c = (D2, u2, e2) => {
  let t2 = D2.nodeType;
  if (1 === t2 || 9 === t2 || 11 === t2) for (D2 = D2.firstChild; D2; D2 = D2.nextSibling) c(D2, u2, e2);
  else 3 !== t2 && 4 !== t2 || (D2.nodeValue = D2.nodeValue.split(u2).join(e2));
};
var g = (D2, u2) => {
  let e2 = u2.length;
  for (; --e2 > -1; ) D2.push(u2[e2]);
};
var x = (D2, u2, e2) => {
  let t2;
  for (; D2 && D2 !== u2; ) {
    if (t2 = D2._next || D2.nextSibling, t2) return t2.textContent.charAt(0) === e2;
    D2 = D2.parentNode || D2._parent;
  }
};
var y = (D2) => {
  let u2, e2, t2 = i(D2.childNodes), F2 = t2.length;
  for (u2 = 0; u2 < F2; u2++) e2 = t2[u2], e2._isSplit ? y(e2) : u2 && e2.previousSibling && 3 === e2.previousSibling.nodeType ? (e2.previousSibling.nodeValue += 3 === e2.nodeType ? e2.nodeValue : e2.firstChild.nodeValue, D2.removeChild(e2)) : 3 !== e2.nodeType && (D2.insertBefore(e2.firstChild, e2), D2.removeChild(e2));
};
var b = (D2, u2) => parseFloat(u2[D2]) || 0;
var _ = (D2, e2, t2, F2, C2, i2, n2) => {
  let s2, E2, l2, o2, r2, d2, a2, p2, A2, f2, _2, w2, S2 = h(D2), m2 = b("paddingLeft", S2), v = -999, T = b("borderBottomWidth", S2) + b("borderTopWidth", S2), N = b("borderLeftWidth", S2) + b("borderRightWidth", S2), L = b("paddingTop", S2) + b("paddingBottom", S2), W = b("paddingLeft", S2) + b("paddingRight", S2), O = b("fontSize", S2) * (e2.lineThreshold || 0.2), H = S2.textAlign, V = [], R = [], j = [], M = e2.wordDelimiter || " ", k = e2.tag ? e2.tag : e2.span ? "span" : "div", P = e2.type || e2.split || "chars,words,lines", z = C2 && ~P.indexOf("lines") ? [] : null, $ = ~P.indexOf("words"), q = ~P.indexOf("chars"), G = B(e2), I = e2.linesClass, J = ~(I || "").indexOf("++"), K = [], Q = "flex" === S2.display, U = D2.style.display;
  for (J && (I = I.split("++").join("")), Q && (D2.style.display = "block"), E2 = D2.getElementsByTagName("*"), l2 = E2.length, r2 = [], s2 = 0; s2 < l2; s2++) r2[s2] = E2[s2];
  if (z || G) for (s2 = 0; s2 < l2; s2++) o2 = r2[s2], d2 = o2.parentNode === D2, (d2 || G || q && !$) && (w2 = o2.offsetTop, z && d2 && Math.abs(w2 - v) > O && ("BR" !== o2.nodeName || 0 === s2) && (a2 = [], z.push(a2), v = w2), G && (o2._x = o2.offsetLeft, o2._y = w2, o2._w = o2.offsetWidth, o2._h = o2.offsetHeight), z && ((o2._isSplit && d2 || !q && d2 || $ && d2 || !$ && o2.parentNode.parentNode === D2 && !o2.parentNode._isSplit) && (a2.push(o2), o2._x -= m2, x(o2, D2, M) && (o2._wordEnd = true)), "BR" === o2.nodeName && (o2.nextSibling && "BR" === o2.nextSibling.nodeName || 0 === s2) && z.push([])));
  for (s2 = 0; s2 < l2; s2++) if (o2 = r2[s2], d2 = o2.parentNode === D2, "BR" !== o2.nodeName) if (G && (A2 = o2.style, $ || d2 || (o2._x += o2.parentNode._x, o2._y += o2.parentNode._y), A2.left = o2._x + "px", A2.top = o2._y + "px", A2.position = "absolute", A2.display = "block", A2.width = o2._w + 1 + "px", A2.height = o2._h + "px"), !$ && q) if (o2._isSplit) for (o2._next = E2 = o2.nextSibling, o2.parentNode.appendChild(o2); E2 && 3 === E2.nodeType && " " === E2.textContent; ) o2._next = E2.nextSibling, o2.parentNode.appendChild(E2), E2 = E2.nextSibling;
  else o2.parentNode._isSplit ? (o2._parent = o2.parentNode, !o2.previousSibling && o2.firstChild && (o2.firstChild._isFirst = true), o2.nextSibling && " " === o2.nextSibling.textContent && !o2.nextSibling.nextSibling && K.push(o2.nextSibling), o2._next = o2.nextSibling && o2.nextSibling._isFirst ? null : o2.nextSibling, o2.parentNode.removeChild(o2), r2.splice(s2--, 1), l2--) : d2 || (w2 = !o2.nextSibling && x(o2.parentNode, D2, M), o2.parentNode._parent && o2.parentNode._parent.appendChild(o2), w2 && o2.parentNode.appendChild(u.createTextNode(" ")), "span" === k && (o2.style.display = "inline"), V.push(o2));
  else o2.parentNode._isSplit && !o2._isSplit && "" !== o2.innerHTML ? R.push(o2) : q && !o2._isSplit && ("span" === k && (o2.style.display = "inline"), V.push(o2));
  else z || G ? (o2.parentNode && o2.parentNode.removeChild(o2), r2.splice(s2--, 1), l2--) : $ || D2.appendChild(o2);
  for (s2 = K.length; --s2 > -1; ) K[s2].parentNode.removeChild(K[s2]);
  if (z) {
    for (G && (f2 = u.createElement(k), D2.appendChild(f2), _2 = f2.offsetWidth + "px", w2 = f2.offsetParent === D2 ? 0 : D2.offsetLeft, D2.removeChild(f2)), A2 = D2.style.cssText, D2.style.cssText = "display:none;"; D2.firstChild; ) D2.removeChild(D2.firstChild);
    for (p2 = " " === M && (!G || !$ && !q), s2 = 0; s2 < z.length; s2++) {
      for (a2 = z[s2], f2 = u.createElement(k), f2.style.cssText = "display:block;text-align:" + H + ";position:" + (G ? "absolute;" : "relative;"), I && (f2.className = I + (J ? s2 + 1 : "")), j.push(f2), l2 = a2.length, E2 = 0; E2 < l2; E2++) "BR" !== a2[E2].nodeName && (o2 = a2[E2], f2.appendChild(o2), p2 && o2._wordEnd && f2.appendChild(u.createTextNode(" ")), G && (0 === E2 && (f2.style.top = o2._y + "px", f2.style.left = m2 + w2 + "px"), o2.style.top = "0px", w2 && (o2.style.left = o2._x - w2 + "px")));
      0 === l2 ? f2.innerHTML = "&nbsp;" : $ || q || (y(f2), c(f2, String.fromCharCode(160), " ")), G && (f2.style.width = _2, f2.style.height = o2._h + "px"), D2.appendChild(f2);
    }
    D2.style.cssText = A2;
  }
  G && (n2 > D2.clientHeight && (D2.style.height = n2 - L + "px", D2.clientHeight < n2 && (D2.style.height = n2 + T + "px")), i2 > D2.clientWidth && (D2.style.width = i2 - W + "px", D2.clientWidth < i2 && (D2.style.width = i2 + N + "px"))), Q && (U ? D2.style.display = U : D2.style.removeProperty("display")), g(t2, V), $ && g(F2, R), g(C2, j);
};
var w = (e2, t2, F2, C2) => {
  let i2, l2, o2, r2, d2, a2, p2, h2, f2 = t2.tag ? t2.tag : t2.span ? "span" : "div", g2 = ~(t2.type || t2.split || "chars,words,lines").indexOf("chars"), x2 = B(t2), y2 = t2.wordDelimiter || " ", b2 = (D2) => D2 === y2 || D2 === E && " " === y2, _2 = " " !== y2 ? "" : x2 ? "&#173; " : " ", w2 = "</" + f2 + ">", S2 = 1, m2 = t2.specialChars ? "function" == typeof t2.specialChars ? t2.specialChars : A : null, v = u.createElement("div"), T = e2.parentNode;
  for (T.insertBefore(v, e2), v.textContent = e2.nodeValue, T.removeChild(e2), i2 = function D2(u2) {
    let e3 = u2.nodeType, t3 = "";
    if (1 === e3 || 9 === e3 || 11 === e3) {
      if ("string" == typeof u2.textContent) return u2.textContent;
      for (u2 = u2.firstChild; u2; u2 = u2.nextSibling) t3 += D2(u2);
    } else if (3 === e3 || 4 === e3) return u2.nodeValue;
    return t3;
  }(e2 = v), p2 = -1 !== i2.indexOf("<"), false !== t2.reduceWhiteSpace && (i2 = i2.replace(s, " ").replace(n, "")), p2 && (i2 = i2.split("<").join("{{LT}}")), d2 = i2.length, l2 = (" " === i2.charAt(0) ? _2 : "") + F2(), o2 = 0; o2 < d2; o2++) if (a2 = i2.charAt(o2), m2 && (h2 = m2(i2.substr(o2), t2.specialChars))) a2 = i2.substr(o2, h2 || 1), l2 += g2 && " " !== a2 ? C2() + a2 + "</" + f2 + ">" : a2, o2 += h2 - 1;
  else if (b2(a2) && !b2(i2.charAt(o2 - 1)) && o2) {
    for (l2 += S2 ? w2 : "", S2 = 0; b2(i2.charAt(o2 + 1)); ) l2 += _2, o2++;
    o2 === d2 - 1 ? l2 += _2 : ")" !== i2.charAt(o2 + 1) && (l2 += _2 + F2(), S2 = 1);
  } else "{" === a2 && "{{LT}}" === i2.substr(o2, 6) ? (l2 += g2 ? C2() + "{{LT}}</" + f2 + ">" : "{{LT}}", o2 += 5) : a2.charCodeAt(0) >= 55296 && a2.charCodeAt(0) <= 56319 || i2.charCodeAt(o2 + 1) >= 65024 && i2.charCodeAt(o2 + 1) <= 65039 ? (r2 = ((i2.substr(o2, 12).split(D) || [])[1] || "").length || 2, l2 += g2 && " " !== a2 ? C2() + i2.substr(o2, r2) + "</" + f2 + ">" : i2.substr(o2, r2), o2 += r2 - 1) : l2 += g2 && " " !== a2 ? C2() + a2 + "</" + f2 + ">" : a2;
  e2.outerHTML = l2 + (S2 ? w2 : ""), p2 && c(T, "{{LT}}", "<");
};
var S = (D2, u2, e2, t2) => {
  let F2, C2, n2 = i(D2.childNodes), s2 = n2.length, E2 = B(u2);
  if (3 !== D2.nodeType || s2 > 1) {
    for (u2.absolute = false, F2 = 0; F2 < s2; F2++) C2 = n2[F2], C2._next = C2._isFirst = C2._parent = C2._wordEnd = null, (3 !== C2.nodeType || /\S+/.test(C2.nodeValue)) && (E2 && 3 !== C2.nodeType && "inline" === h(C2).display && (C2.style.display = "inline-block", C2.style.position = "relative"), C2._isSplit = true, S(C2, u2, e2, t2));
    return u2.absolute = E2, void (D2._isSplit = true);
  }
  w(D2, u2, e2, t2);
};
export class SplitText {
  constructor(D2, u2) {
    t || l();
    this.elements = i(D2);
    this.chars = [];
    this.words = [];
    this.lines = [];
    this._originals = [];
    this.vars = u2 || {};
    C(this);
    p && this.split(u2);
  }
  split(D2) {
    this.isSplit && this.revert();
    this.vars = D2 = D2 || this.vars;
    this._originals.length = this.chars.length = this.words.length = this.lines.length = 0;
    let u2, e2, t2, F2 = this.elements.length, C2 = D2.tag ? D2.tag : D2.span ? "span" : "div", i2 = f(D2.wordsClass, C2), n2 = f(D2.charsClass, C2);
    for (; --F2 > -1; ) t2 = this.elements[F2], this._originals[F2] = { html: t2.innerHTML, style: t2.getAttribute("style") }, u2 = t2.clientHeight, e2 = t2.clientWidth, S(t2, D2, i2, n2), _(t2, D2, this.chars, this.words, this.lines, e2, u2);
    return this.chars.reverse(), this.words.reverse(), this.lines.reverse(), this.isSplit = true, this;
  }
  revert() {
    let D2 = this._originals;
    if (!D2) throw "revert() call wasn't scoped properly.";
    return this.elements.forEach((u2, e2) => {
      u2.innerHTML = D2[e2].html, u2.setAttribute("style", D2[e2].style || "");
    }), this.chars = [], this.words = [], this.lines = [], this.isSplit = false, this;
  }
  static create(D2, u2) {
    return new SplitText(D2, u2);
  }
}
SplitText.version = "3.12.7";
SplitText.register = l;
export default SplitText;
