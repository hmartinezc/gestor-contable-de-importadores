var ImporterAccountingWidgetBundle = (function(exports) {
  "use strict";var __defProp = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __spreadValues = (a, b) => {
  for (var prop in b || (b = {}))
    if (__hasOwnProp.call(b, prop))
      __defNormalProp(a, prop, b[prop]);
  if (__getOwnPropSymbols)
    for (var prop of __getOwnPropSymbols(b)) {
      if (__propIsEnum.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    }
  return a;
};
var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));

  var n, l$1, u$2, i$1, r$1, o$1, e$1, f$2, c$1, s$1, a$1, p$1 = {}, v$1 = [], y = /acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i, w$1 = Array.isArray;
  function d$1(n2, l2) {
    for (var u2 in l2) n2[u2] = l2[u2];
    return n2;
  }
  function g(n2) {
    n2 && n2.parentNode && n2.parentNode.removeChild(n2);
  }
  function _(l2, u2, t2) {
    var i2, r2, o2, e2 = {};
    for (o2 in u2) "key" == o2 ? i2 = u2[o2] : "ref" == o2 ? r2 = u2[o2] : e2[o2] = u2[o2];
    if (arguments.length > 2 && (e2.children = arguments.length > 3 ? n.call(arguments, 2) : t2), "function" == typeof l2 && null != l2.defaultProps) for (o2 in l2.defaultProps) void 0 === e2[o2] && (e2[o2] = l2.defaultProps[o2]);
    return m$1(l2, e2, i2, r2, null);
  }
  function m$1(n2, t2, i2, r2, o2) {
    var e2 = { type: n2, props: t2, key: i2, ref: r2, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: void 0, __v: null == o2 ? ++u$2 : o2, __i: -1, __u: 0 };
    return null == o2 && null != l$1.vnode && l$1.vnode(e2), e2;
  }
  function k$1(n2) {
    return n2.children;
  }
  function x(n2, l2) {
    this.props = n2, this.context = l2;
  }
  function S(n2, l2) {
    if (null == l2) return n2.__ ? S(n2.__, n2.__i + 1) : null;
    for (var u2; l2 < n2.__k.length; l2++) if (null != (u2 = n2.__k[l2]) && null != u2.__e) return u2.__e;
    return "function" == typeof n2.type ? S(n2) : null;
  }
  function C$1(n2) {
    var l2, u2;
    if (null != (n2 = n2.__) && null != n2.__c) {
      for (n2.__e = n2.__c.base = null, l2 = 0; l2 < n2.__k.length; l2++) if (null != (u2 = n2.__k[l2]) && null != u2.__e) {
        n2.__e = n2.__c.base = u2.__e;
        break;
      }
      return C$1(n2);
    }
  }
  function M(n2) {
    (!n2.__d && (n2.__d = true) && i$1.push(n2) && !$.__r++ || r$1 != l$1.debounceRendering) && ((r$1 = l$1.debounceRendering) || o$1)($);
  }
  function $() {
    for (var n2, u2, t2, r2, o2, f2, c2, s2 = 1; i$1.length; ) i$1.length > s2 && i$1.sort(e$1), n2 = i$1.shift(), s2 = i$1.length, n2.__d && (t2 = void 0, r2 = void 0, o2 = (r2 = (u2 = n2).__v).__e, f2 = [], c2 = [], u2.__P && ((t2 = d$1({}, r2)).__v = r2.__v + 1, l$1.vnode && l$1.vnode(t2), O(u2.__P, t2, r2, u2.__n, u2.__P.namespaceURI, 32 & r2.__u ? [o2] : null, f2, null == o2 ? S(r2) : o2, !!(32 & r2.__u), c2), t2.__v = r2.__v, t2.__.__k[t2.__i] = t2, N(f2, t2, c2), r2.__e = r2.__ = null, t2.__e != o2 && C$1(t2)));
    $.__r = 0;
  }
  function I(n2, l2, u2, t2, i2, r2, o2, e2, f2, c2, s2) {
    var a2, h2, y2, w2, d2, g2, _2, m2 = t2 && t2.__k || v$1, b = l2.length;
    for (f2 = P(u2, l2, m2, f2, b), a2 = 0; a2 < b; a2++) null != (y2 = u2.__k[a2]) && (h2 = -1 == y2.__i ? p$1 : m2[y2.__i] || p$1, y2.__i = a2, g2 = O(n2, y2, h2, i2, r2, o2, e2, f2, c2, s2), w2 = y2.__e, y2.ref && h2.ref != y2.ref && (h2.ref && B$1(h2.ref, null, y2), s2.push(y2.ref, y2.__c || w2, y2)), null == d2 && null != w2 && (d2 = w2), (_2 = !!(4 & y2.__u)) || h2.__k === y2.__k ? f2 = A(y2, f2, n2, _2) : "function" == typeof y2.type && void 0 !== g2 ? f2 = g2 : w2 && (f2 = w2.nextSibling), y2.__u &= -7);
    return u2.__e = d2, f2;
  }
  function P(n2, l2, u2, t2, i2) {
    var r2, o2, e2, f2, c2, s2 = u2.length, a2 = s2, h2 = 0;
    for (n2.__k = new Array(i2), r2 = 0; r2 < i2; r2++) null != (o2 = l2[r2]) && "boolean" != typeof o2 && "function" != typeof o2 ? ("string" == typeof o2 || "number" == typeof o2 || "bigint" == typeof o2 || o2.constructor == String ? o2 = n2.__k[r2] = m$1(null, o2, null, null, null) : w$1(o2) ? o2 = n2.__k[r2] = m$1(k$1, { children: o2 }, null, null, null) : null == o2.constructor && o2.__b > 0 ? o2 = n2.__k[r2] = m$1(o2.type, o2.props, o2.key, o2.ref ? o2.ref : null, o2.__v) : n2.__k[r2] = o2, f2 = r2 + h2, o2.__ = n2, o2.__b = n2.__b + 1, e2 = null, -1 != (c2 = o2.__i = L(o2, u2, f2, a2)) && (a2--, (e2 = u2[c2]) && (e2.__u |= 2)), null == e2 || null == e2.__v ? (-1 == c2 && (i2 > s2 ? h2-- : i2 < s2 && h2++), "function" != typeof o2.type && (o2.__u |= 4)) : c2 != f2 && (c2 == f2 - 1 ? h2-- : c2 == f2 + 1 ? h2++ : (c2 > f2 ? h2-- : h2++, o2.__u |= 4))) : n2.__k[r2] = null;
    if (a2) for (r2 = 0; r2 < s2; r2++) null != (e2 = u2[r2]) && 0 == (2 & e2.__u) && (e2.__e == t2 && (t2 = S(e2)), D$1(e2, e2));
    return t2;
  }
  function A(n2, l2, u2, t2) {
    var i2, r2;
    if ("function" == typeof n2.type) {
      for (i2 = n2.__k, r2 = 0; i2 && r2 < i2.length; r2++) i2[r2] && (i2[r2].__ = n2, l2 = A(i2[r2], l2, u2, t2));
      return l2;
    }
    n2.__e != l2 && (t2 && (l2 && n2.type && !l2.parentNode && (l2 = S(n2)), u2.insertBefore(n2.__e, l2 || null)), l2 = n2.__e);
    do {
      l2 = l2 && l2.nextSibling;
    } while (null != l2 && 8 == l2.nodeType);
    return l2;
  }
  function L(n2, l2, u2, t2) {
    var i2, r2, o2, e2 = n2.key, f2 = n2.type, c2 = l2[u2], s2 = null != c2 && 0 == (2 & c2.__u);
    if (null === c2 && null == e2 || s2 && e2 == c2.key && f2 == c2.type) return u2;
    if (t2 > (s2 ? 1 : 0)) {
      for (i2 = u2 - 1, r2 = u2 + 1; i2 >= 0 || r2 < l2.length; ) if (null != (c2 = l2[o2 = i2 >= 0 ? i2-- : r2++]) && 0 == (2 & c2.__u) && e2 == c2.key && f2 == c2.type) return o2;
    }
    return -1;
  }
  function T$1(n2, l2, u2) {
    "-" == l2[0] ? n2.setProperty(l2, null == u2 ? "" : u2) : n2[l2] = null == u2 ? "" : "number" != typeof u2 || y.test(l2) ? u2 : u2 + "px";
  }
  function j$1(n2, l2, u2, t2, i2) {
    var r2, o2;
    n: if ("style" == l2) if ("string" == typeof u2) n2.style.cssText = u2;
    else {
      if ("string" == typeof t2 && (n2.style.cssText = t2 = ""), t2) for (l2 in t2) u2 && l2 in u2 || T$1(n2.style, l2, "");
      if (u2) for (l2 in u2) t2 && u2[l2] == t2[l2] || T$1(n2.style, l2, u2[l2]);
    }
    else if ("o" == l2[0] && "n" == l2[1]) r2 = l2 != (l2 = l2.replace(f$2, "$1")), o2 = l2.toLowerCase(), l2 = o2 in n2 || "onFocusOut" == l2 || "onFocusIn" == l2 ? o2.slice(2) : l2.slice(2), n2.l || (n2.l = {}), n2.l[l2 + r2] = u2, u2 ? t2 ? u2.u = t2.u : (u2.u = c$1, n2.addEventListener(l2, r2 ? a$1 : s$1, r2)) : n2.removeEventListener(l2, r2 ? a$1 : s$1, r2);
    else {
      if ("http://www.w3.org/2000/svg" == i2) l2 = l2.replace(/xlink(H|:h)/, "h").replace(/sName$/, "s");
      else if ("width" != l2 && "height" != l2 && "href" != l2 && "list" != l2 && "form" != l2 && "tabIndex" != l2 && "download" != l2 && "rowSpan" != l2 && "colSpan" != l2 && "role" != l2 && "popover" != l2 && l2 in n2) try {
        n2[l2] = null == u2 ? "" : u2;
        break n;
      } catch (n3) {
      }
      "function" == typeof u2 || (null == u2 || false === u2 && "-" != l2[4] ? n2.removeAttribute(l2) : n2.setAttribute(l2, "popover" == l2 && 1 == u2 ? "" : u2));
    }
  }
  function F(n2) {
    return function(u2) {
      if (this.l) {
        var t2 = this.l[u2.type + n2];
        if (null == u2.t) u2.t = c$1++;
        else if (u2.t < t2.u) return;
        return t2(l$1.event ? l$1.event(u2) : u2);
      }
    };
  }
  function O(n2, u2, t2, i2, r2, o2, e2, f2, c2, s2) {
    var a2, h2, p2, v2, y2, _2, m2, b, S2, C2, M2, $2, P2, A2, H, L2, T2, j2 = u2.type;
    if (null != u2.constructor) return null;
    128 & t2.__u && (c2 = !!(32 & t2.__u), o2 = [f2 = u2.__e = t2.__e]), (a2 = l$1.__b) && a2(u2);
    n: if ("function" == typeof j2) try {
      if (b = u2.props, S2 = "prototype" in j2 && j2.prototype.render, C2 = (a2 = j2.contextType) && i2[a2.__c], M2 = a2 ? C2 ? C2.props.value : a2.__ : i2, t2.__c ? m2 = (h2 = u2.__c = t2.__c).__ = h2.__E : (S2 ? u2.__c = h2 = new j2(b, M2) : (u2.__c = h2 = new x(b, M2), h2.constructor = j2, h2.render = E), C2 && C2.sub(h2), h2.state || (h2.state = {}), h2.__n = i2, p2 = h2.__d = true, h2.__h = [], h2._sb = []), S2 && null == h2.__s && (h2.__s = h2.state), S2 && null != j2.getDerivedStateFromProps && (h2.__s == h2.state && (h2.__s = d$1({}, h2.__s)), d$1(h2.__s, j2.getDerivedStateFromProps(b, h2.__s))), v2 = h2.props, y2 = h2.state, h2.__v = u2, p2) S2 && null == j2.getDerivedStateFromProps && null != h2.componentWillMount && h2.componentWillMount(), S2 && null != h2.componentDidMount && h2.__h.push(h2.componentDidMount);
      else {
        if (S2 && null == j2.getDerivedStateFromProps && b !== v2 && null != h2.componentWillReceiveProps && h2.componentWillReceiveProps(b, M2), u2.__v == t2.__v || !h2.__e && null != h2.shouldComponentUpdate && false === h2.shouldComponentUpdate(b, h2.__s, M2)) {
          for (u2.__v != t2.__v && (h2.props = b, h2.state = h2.__s, h2.__d = false), u2.__e = t2.__e, u2.__k = t2.__k, u2.__k.some(function(n3) {
            n3 && (n3.__ = u2);
          }), $2 = 0; $2 < h2._sb.length; $2++) h2.__h.push(h2._sb[$2]);
          h2._sb = [], h2.__h.length && e2.push(h2);
          break n;
        }
        null != h2.componentWillUpdate && h2.componentWillUpdate(b, h2.__s, M2), S2 && null != h2.componentDidUpdate && h2.__h.push(function() {
          h2.componentDidUpdate(v2, y2, _2);
        });
      }
      if (h2.context = M2, h2.props = b, h2.__P = n2, h2.__e = false, P2 = l$1.__r, A2 = 0, S2) {
        for (h2.state = h2.__s, h2.__d = false, P2 && P2(u2), a2 = h2.render(h2.props, h2.state, h2.context), H = 0; H < h2._sb.length; H++) h2.__h.push(h2._sb[H]);
        h2._sb = [];
      } else do {
        h2.__d = false, P2 && P2(u2), a2 = h2.render(h2.props, h2.state, h2.context), h2.state = h2.__s;
      } while (h2.__d && ++A2 < 25);
      h2.state = h2.__s, null != h2.getChildContext && (i2 = d$1(d$1({}, i2), h2.getChildContext())), S2 && !p2 && null != h2.getSnapshotBeforeUpdate && (_2 = h2.getSnapshotBeforeUpdate(v2, y2)), L2 = a2, null != a2 && a2.type === k$1 && null == a2.key && (L2 = V(a2.props.children)), f2 = I(n2, w$1(L2) ? L2 : [L2], u2, t2, i2, r2, o2, e2, f2, c2, s2), h2.base = u2.__e, u2.__u &= -161, h2.__h.length && e2.push(h2), m2 && (h2.__E = h2.__ = null);
    } catch (n3) {
      if (u2.__v = null, c2 || null != o2) if (n3.then) {
        for (u2.__u |= c2 ? 160 : 128; f2 && 8 == f2.nodeType && f2.nextSibling; ) f2 = f2.nextSibling;
        o2[o2.indexOf(f2)] = null, u2.__e = f2;
      } else {
        for (T2 = o2.length; T2--; ) g(o2[T2]);
        z$1(u2);
      }
      else u2.__e = t2.__e, u2.__k = t2.__k, n3.then || z$1(u2);
      l$1.__e(n3, u2, t2);
    }
    else null == o2 && u2.__v == t2.__v ? (u2.__k = t2.__k, u2.__e = t2.__e) : f2 = u2.__e = q(t2.__e, u2, t2, i2, r2, o2, e2, c2, s2);
    return (a2 = l$1.diffed) && a2(u2), 128 & u2.__u ? void 0 : f2;
  }
  function z$1(n2) {
    n2 && n2.__c && (n2.__c.__e = true), n2 && n2.__k && n2.__k.forEach(z$1);
  }
  function N(n2, u2, t2) {
    for (var i2 = 0; i2 < t2.length; i2++) B$1(t2[i2], t2[++i2], t2[++i2]);
    l$1.__c && l$1.__c(u2, n2), n2.some(function(u3) {
      try {
        n2 = u3.__h, u3.__h = [], n2.some(function(n3) {
          n3.call(u3);
        });
      } catch (n3) {
        l$1.__e(n3, u3.__v);
      }
    });
  }
  function V(n2) {
    return "object" != typeof n2 || null == n2 || n2.__b && n2.__b > 0 ? n2 : w$1(n2) ? n2.map(V) : d$1({}, n2);
  }
  function q(u2, t2, i2, r2, o2, e2, f2, c2, s2) {
    var a2, h2, v2, y2, d2, _2, m2, b = i2.props || p$1, k2 = t2.props, x2 = t2.type;
    if ("svg" == x2 ? o2 = "http://www.w3.org/2000/svg" : "math" == x2 ? o2 = "http://www.w3.org/1998/Math/MathML" : o2 || (o2 = "http://www.w3.org/1999/xhtml"), null != e2) {
      for (a2 = 0; a2 < e2.length; a2++) if ((d2 = e2[a2]) && "setAttribute" in d2 == !!x2 && (x2 ? d2.localName == x2 : 3 == d2.nodeType)) {
        u2 = d2, e2[a2] = null;
        break;
      }
    }
    if (null == u2) {
      if (null == x2) return document.createTextNode(k2);
      u2 = document.createElementNS(o2, x2, k2.is && k2), c2 && (l$1.__m && l$1.__m(t2, e2), c2 = false), e2 = null;
    }
    if (null == x2) b === k2 || c2 && u2.data == k2 || (u2.data = k2);
    else {
      if (e2 = e2 && n.call(u2.childNodes), !c2 && null != e2) for (b = {}, a2 = 0; a2 < u2.attributes.length; a2++) b[(d2 = u2.attributes[a2]).name] = d2.value;
      for (a2 in b) if (d2 = b[a2], "children" == a2) ;
      else if ("dangerouslySetInnerHTML" == a2) v2 = d2;
      else if (!(a2 in k2)) {
        if ("value" == a2 && "defaultValue" in k2 || "checked" == a2 && "defaultChecked" in k2) continue;
        j$1(u2, a2, null, d2, o2);
      }
      for (a2 in k2) d2 = k2[a2], "children" == a2 ? y2 = d2 : "dangerouslySetInnerHTML" == a2 ? h2 = d2 : "value" == a2 ? _2 = d2 : "checked" == a2 ? m2 = d2 : c2 && "function" != typeof d2 || b[a2] === d2 || j$1(u2, a2, d2, b[a2], o2);
      if (h2) c2 || v2 && (h2.__html == v2.__html || h2.__html == u2.innerHTML) || (u2.innerHTML = h2.__html), t2.__k = [];
      else if (v2 && (u2.innerHTML = ""), I("template" == t2.type ? u2.content : u2, w$1(y2) ? y2 : [y2], t2, i2, r2, "foreignObject" == x2 ? "http://www.w3.org/1999/xhtml" : o2, e2, f2, e2 ? e2[0] : i2.__k && S(i2, 0), c2, s2), null != e2) for (a2 = e2.length; a2--; ) g(e2[a2]);
      c2 || (a2 = "value", "progress" == x2 && null == _2 ? u2.removeAttribute("value") : null != _2 && (_2 !== u2[a2] || "progress" == x2 && !_2 || "option" == x2 && _2 != b[a2]) && j$1(u2, a2, _2, b[a2], o2), a2 = "checked", null != m2 && m2 != u2[a2] && j$1(u2, a2, m2, b[a2], o2));
    }
    return u2;
  }
  function B$1(n2, u2, t2) {
    try {
      if ("function" == typeof n2) {
        var i2 = "function" == typeof n2.__u;
        i2 && n2.__u(), i2 && null == u2 || (n2.__u = n2(u2));
      } else n2.current = u2;
    } catch (n3) {
      l$1.__e(n3, t2);
    }
  }
  function D$1(n2, u2, t2) {
    var i2, r2;
    if (l$1.unmount && l$1.unmount(n2), (i2 = n2.ref) && (i2.current && i2.current != n2.__e || B$1(i2, null, u2)), null != (i2 = n2.__c)) {
      if (i2.componentWillUnmount) try {
        i2.componentWillUnmount();
      } catch (n3) {
        l$1.__e(n3, u2);
      }
      i2.base = i2.__P = null;
    }
    if (i2 = n2.__k) for (r2 = 0; r2 < i2.length; r2++) i2[r2] && D$1(i2[r2], u2, t2 || "function" != typeof n2.type);
    t2 || g(n2.__e), n2.__c = n2.__ = n2.__e = void 0;
  }
  function E(n2, l2, u2) {
    return this.constructor(n2, u2);
  }
  function G(u2, t2, i2) {
    var r2, o2, e2, f2;
    t2 == document && (t2 = document.documentElement), l$1.__ && l$1.__(u2, t2), o2 = (r2 = false) ? null : t2.__k, e2 = [], f2 = [], O(t2, u2 = t2.__k = _(k$1, null, [u2]), o2 || p$1, p$1, t2.namespaceURI, o2 ? null : t2.firstChild ? n.call(t2.childNodes) : null, e2, o2 ? o2.__e : t2.firstChild, r2, f2), N(e2, u2, f2);
  }
  n = v$1.slice, l$1 = { __e: function(n2, l2, u2, t2) {
    for (var i2, r2, o2; l2 = l2.__; ) if ((i2 = l2.__c) && !i2.__) try {
      if ((r2 = i2.constructor) && null != r2.getDerivedStateFromError && (i2.setState(r2.getDerivedStateFromError(n2)), o2 = i2.__d), null != i2.componentDidCatch && (i2.componentDidCatch(n2, t2 || {}), o2 = i2.__d), o2) return i2.__E = i2;
    } catch (l3) {
      n2 = l3;
    }
    throw n2;
  } }, u$2 = 0, x.prototype.setState = function(n2, l2) {
    var u2;
    u2 = null != this.__s && this.__s != this.state ? this.__s : this.__s = d$1({}, this.state), "function" == typeof n2 && (n2 = n2(d$1({}, u2), this.props)), n2 && d$1(u2, n2), null != n2 && this.__v && (l2 && this._sb.push(l2), M(this));
  }, x.prototype.forceUpdate = function(n2) {
    this.__v && (this.__e = true, n2 && this.__h.push(n2), M(this));
  }, x.prototype.render = k$1, i$1 = [], o$1 = "function" == typeof Promise ? Promise.prototype.then.bind(Promise.resolve()) : setTimeout, e$1 = function(n2, l2) {
    return n2.__v.__b - l2.__v.__b;
  }, $.__r = 0, f$2 = /(PointerCapture)$|Capture$/i, c$1 = 0, s$1 = F(false), a$1 = F(true);
  var f$1 = 0;
  function u$1(e2, t2, n2, o2, i2, u2) {
    t2 || (t2 = {});
    var a2, c2, p2 = t2;
    if ("ref" in p2) for (c2 in p2 = {}, t2) "ref" == c2 ? a2 = t2[c2] : p2[c2] = t2[c2];
    var l2 = { type: e2, props: p2, key: n2, ref: a2, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: void 0, __v: --f$1, __i: -1, __u: 0, __source: i2, __self: u2 };
    if ("function" == typeof e2 && (a2 = e2.defaultProps)) for (c2 in a2) void 0 === p2[c2] && (p2[c2] = a2[c2]);
    return l$1.vnode && l$1.vnode(l2), l2;
  }
  var t, r, u, i, o = 0, f = [], c = l$1, e = c.__b, a = c.__r, v = c.diffed, l = c.__c, m = c.unmount, s = c.__;
  function p(n2, t2) {
    c.__h && c.__h(r, n2, o || t2), o = 0;
    var u2 = r.__H || (r.__H = { __: [], __h: [] });
    return n2 >= u2.__.length && u2.__.push({}), u2.__[n2];
  }
  function d(n2) {
    return o = 1, h(D, n2);
  }
  function h(n2, u2, i2) {
    var o2 = p(t++, 2);
    if (o2.t = n2, !o2.__c && (o2.__ = [D(void 0, u2), function(n3) {
      var t2 = o2.__N ? o2.__N[0] : o2.__[0], r2 = o2.t(t2, n3);
      t2 !== r2 && (o2.__N = [r2, o2.__[1]], o2.__c.setState({}));
    }], o2.__c = r, !r.__f)) {
      var f2 = function(n3, t2, r2) {
        if (!o2.__c.__H) return true;
        var u3 = o2.__c.__H.__.filter(function(n4) {
          return !!n4.__c;
        });
        if (u3.every(function(n4) {
          return !n4.__N;
        })) return !c2 || c2.call(this, n3, t2, r2);
        var i3 = o2.__c.props !== n3;
        return u3.forEach(function(n4) {
          if (n4.__N) {
            var t3 = n4.__[0];
            n4.__ = n4.__N, n4.__N = void 0, t3 !== n4.__[0] && (i3 = true);
          }
        }), c2 && c2.call(this, n3, t2, r2) || i3;
      };
      r.__f = true;
      var c2 = r.shouldComponentUpdate, e2 = r.componentWillUpdate;
      r.componentWillUpdate = function(n3, t2, r2) {
        if (this.__e) {
          var u3 = c2;
          c2 = void 0, f2(n3, t2, r2), c2 = u3;
        }
        e2 && e2.call(this, n3, t2, r2);
      }, r.shouldComponentUpdate = f2;
    }
    return o2.__N || o2.__;
  }
  function T(n2, r2) {
    var u2 = p(t++, 7);
    return C(u2.__H, r2) && (u2.__ = n2(), u2.__H = r2, u2.__h = n2), u2.__;
  }
  function j() {
    for (var n2; n2 = f.shift(); ) if (n2.__P && n2.__H) try {
      n2.__H.__h.forEach(z), n2.__H.__h.forEach(B), n2.__H.__h = [];
    } catch (t2) {
      n2.__H.__h = [], c.__e(t2, n2.__v);
    }
  }
  c.__b = function(n2) {
    r = null, e && e(n2);
  }, c.__ = function(n2, t2) {
    n2 && t2.__k && t2.__k.__m && (n2.__m = t2.__k.__m), s && s(n2, t2);
  }, c.__r = function(n2) {
    a && a(n2), t = 0;
    var i2 = (r = n2.__c).__H;
    i2 && (u === r ? (i2.__h = [], r.__h = [], i2.__.forEach(function(n3) {
      n3.__N && (n3.__ = n3.__N), n3.u = n3.__N = void 0;
    })) : (i2.__h.forEach(z), i2.__h.forEach(B), i2.__h = [], t = 0)), u = r;
  }, c.diffed = function(n2) {
    v && v(n2);
    var t2 = n2.__c;
    t2 && t2.__H && (t2.__H.__h.length && (1 !== f.push(t2) && i === c.requestAnimationFrame || ((i = c.requestAnimationFrame) || w)(j)), t2.__H.__.forEach(function(n3) {
      n3.u && (n3.__H = n3.u), n3.u = void 0;
    })), u = r = null;
  }, c.__c = function(n2, t2) {
    t2.some(function(n3) {
      try {
        n3.__h.forEach(z), n3.__h = n3.__h.filter(function(n4) {
          return !n4.__ || B(n4);
        });
      } catch (r2) {
        t2.some(function(n4) {
          n4.__h && (n4.__h = []);
        }), t2 = [], c.__e(r2, n3.__v);
      }
    }), l && l(n2, t2);
  }, c.unmount = function(n2) {
    m && m(n2);
    var t2, r2 = n2.__c;
    r2 && r2.__H && (r2.__H.__.forEach(function(n3) {
      try {
        z(n3);
      } catch (n4) {
        t2 = n4;
      }
    }), r2.__H = void 0, t2 && c.__e(t2, r2.__v));
  };
  var k = "function" == typeof requestAnimationFrame;
  function w(n2) {
    var t2, r2 = function() {
      clearTimeout(u2), k && cancelAnimationFrame(t2), setTimeout(n2);
    }, u2 = setTimeout(r2, 35);
    k && (t2 = requestAnimationFrame(r2));
  }
  function z(n2) {
    var t2 = r, u2 = n2.__c;
    "function" == typeof u2 && (n2.__c = void 0, u2()), r = t2;
  }
  function B(n2) {
    var t2 = r;
    n2.__c = n2.__(), r = t2;
  }
  function C(n2, t2) {
    return !n2 || n2.length !== t2.length || t2.some(function(t3, r2) {
      return t3 !== n2[r2];
    });
  }
  function D(n2, t2) {
    return "function" == typeof t2 ? t2(n2) : t2;
  }
  function IconX({ className = "", size = 20, style }) {
    return /* @__PURE__ */ u$1("svg", { className, width: size, height: size, style, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
      /* @__PURE__ */ u$1("path", { d: "M18 6 6 18" }),
      /* @__PURE__ */ u$1("path", { d: "m6 6 12 12" })
    ] });
  }
  function IconUsers({ className = "", size = 20, style }) {
    return /* @__PURE__ */ u$1("svg", { className, width: size, height: size, style, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
      /* @__PURE__ */ u$1("path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" }),
      /* @__PURE__ */ u$1("circle", { cx: "9", cy: "7", r: "4" }),
      /* @__PURE__ */ u$1("path", { d: "M22 21v-2a4 4 0 0 0-3-3.87" }),
      /* @__PURE__ */ u$1("path", { d: "M16 3.13a4 4 0 0 1 0 7.75" })
    ] });
  }
  function IconSearch({ className = "", size = 20, style }) {
    return /* @__PURE__ */ u$1("svg", { className, width: size, height: size, style, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
      /* @__PURE__ */ u$1("circle", { cx: "11", cy: "11", r: "8" }),
      /* @__PURE__ */ u$1("path", { d: "m21 21-4.3-4.3" })
    ] });
  }
  function IconMail({ className = "", size = 20, style }) {
    return /* @__PURE__ */ u$1("svg", { className, width: size, height: size, style, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
      /* @__PURE__ */ u$1("rect", { width: "20", height: "16", x: "2", y: "4", rx: "2" }),
      /* @__PURE__ */ u$1("path", { d: "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" })
    ] });
  }
  function IconShieldAlert({ className = "", size = 20, style }) {
    return /* @__PURE__ */ u$1("svg", { className, width: size, height: size, style, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
      /* @__PURE__ */ u$1("path", { d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" }),
      /* @__PURE__ */ u$1("path", { d: "M12 8v4" }),
      /* @__PURE__ */ u$1("path", { d: "M12 16h.01" })
    ] });
  }
  function IconCheckCircle({ className = "", size = 20, style }) {
    return /* @__PURE__ */ u$1("svg", { className, width: size, height: size, style, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
      /* @__PURE__ */ u$1("circle", { cx: "12", cy: "12", r: "10" }),
      /* @__PURE__ */ u$1("path", { d: "m9 12 2 2 4-4" })
    ] });
  }
  function IconEdit2({ className = "", size = 20, style }) {
    return /* @__PURE__ */ u$1("svg", { className, width: size, height: size, style, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
      /* @__PURE__ */ u$1("path", { d: "M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" }),
      /* @__PURE__ */ u$1("path", { d: "m15 5 4 4" })
    ] });
  }
  function IconUser({ className = "", size = 20, style }) {
    return /* @__PURE__ */ u$1("svg", { className, width: size, height: size, style, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
      /* @__PURE__ */ u$1("path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" }),
      /* @__PURE__ */ u$1("circle", { cx: "12", cy: "7", r: "4" })
    ] });
  }
  function IconHash({ className = "", size = 20, style }) {
    return /* @__PURE__ */ u$1("svg", { className, width: size, height: size, style, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
      /* @__PURE__ */ u$1("line", { x1: "4", x2: "20", y1: "9", y2: "9" }),
      /* @__PURE__ */ u$1("line", { x1: "4", x2: "20", y1: "15", y2: "15" }),
      /* @__PURE__ */ u$1("line", { x1: "10", x2: "8", y1: "3", y2: "21" }),
      /* @__PURE__ */ u$1("line", { x1: "16", x2: "14", y1: "3", y2: "21" })
    ] });
  }
  function IconFileText({ className = "", size = 20, style }) {
    return /* @__PURE__ */ u$1("svg", { className, width: size, height: size, style, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
      /* @__PURE__ */ u$1("path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" }),
      /* @__PURE__ */ u$1("path", { d: "M14 2v4a2 2 0 0 0 2 2h4" }),
      /* @__PURE__ */ u$1("path", { d: "M10 9H8" }),
      /* @__PURE__ */ u$1("path", { d: "M16 13H8" }),
      /* @__PURE__ */ u$1("path", { d: "M16 17H8" })
    ] });
  }
  function IconBuilding2({ className = "", size = 20, style }) {
    return /* @__PURE__ */ u$1("svg", { className, width: size, height: size, style, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
      /* @__PURE__ */ u$1("path", { d: "M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" }),
      /* @__PURE__ */ u$1("path", { d: "M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" }),
      /* @__PURE__ */ u$1("path", { d: "M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2" }),
      /* @__PURE__ */ u$1("path", { d: "M10 6h4" }),
      /* @__PURE__ */ u$1("path", { d: "M10 10h4" }),
      /* @__PURE__ */ u$1("path", { d: "M10 14h4" }),
      /* @__PURE__ */ u$1("path", { d: "M10 18h4" })
    ] });
  }
  function IconCreditCard({ className = "", size = 20, style }) {
    return /* @__PURE__ */ u$1("svg", { className, width: size, height: size, style, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
      /* @__PURE__ */ u$1("rect", { width: "20", height: "14", x: "2", y: "5", rx: "2" }),
      /* @__PURE__ */ u$1("line", { x1: "2", x2: "22", y1: "10", y2: "10" })
    ] });
  }
  function IconPlus({ className = "", size = 20, style }) {
    return /* @__PURE__ */ u$1("svg", { className, width: size, height: size, style, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
      /* @__PURE__ */ u$1("path", { d: "M5 12h14" }),
      /* @__PURE__ */ u$1("path", { d: "M12 5v14" })
    ] });
  }
  function IconTrash2({ className = "", size = 20, style }) {
    return /* @__PURE__ */ u$1("svg", { className, width: size, height: size, style, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
      /* @__PURE__ */ u$1("path", { d: "M3 6h18" }),
      /* @__PURE__ */ u$1("path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" }),
      /* @__PURE__ */ u$1("path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" }),
      /* @__PURE__ */ u$1("line", { x1: "10", x2: "10", y1: "11", y2: "17" }),
      /* @__PURE__ */ u$1("line", { x1: "14", x2: "14", y1: "11", y2: "17" })
    ] });
  }
  function IconSave({ className = "", size = 20, style }) {
    return /* @__PURE__ */ u$1("svg", { className, width: size, height: size, style, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
      /* @__PURE__ */ u$1("path", { d: "M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" }),
      /* @__PURE__ */ u$1("path", { d: "M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7" }),
      /* @__PURE__ */ u$1("path", { d: "M7 3v4a1 1 0 0 0 1 1h7" })
    ] });
  }
  function ImporterAccountingApp({
    importers,
    isOpen,
    onClose,
    onSave
  }) {
    const [selectedImporter, setSelectedImporter] = d(null);
    const [isEditModalOpen, setIsEditModalOpen] = d(false);
    const [searchTerm, setSearchTerm] = d("");
    const stats = T(() => ({
      total: importers.length,
      withEmails: importers.filter((i2) => i2.accountingEmails && i2.accountingEmails.length > 0).length,
      blocked: importers.filter((i2) => i2.isBlocked).length
    }), [importers]);
    const filteredImporters = T(() => {
      const lowerTerm = searchTerm.toLowerCase();
      return importers.filter(
        (imp) => imp.name.toLowerCase().includes(lowerTerm) || imp.identificationNumber.toLowerCase().includes(lowerTerm) || imp.code && imp.code.toLowerCase().includes(lowerTerm)
      );
    }, [importers, searchTerm]);
    const handleEditClick = (importer) => {
      setSelectedImporter(JSON.parse(JSON.stringify(importer)));
      setIsEditModalOpen(true);
    };
    const handleEditClose = () => {
      setIsEditModalOpen(false);
      setTimeout(() => setSelectedImporter(null), 200);
    };
    const handleSaveChanges = (updatedImporter) => {
      onSave(updatedImporter);
      handleEditClose();
    };
    if (!isOpen) return null;
    return /* @__PURE__ */ u$1(k$1, { children: [
      /* @__PURE__ */ u$1(
        ListModal,
        {
          isOpen,
          onClose,
          importers: filteredImporters,
          stats,
          searchTerm,
          onSearchChange: setSearchTerm,
          onEdit: handleEditClick
        }
      ),
      isEditModalOpen && selectedImporter && /* @__PURE__ */ u$1(
        EditModal,
        {
          importer: selectedImporter,
          onClose: handleEditClose,
          onSave: handleSaveChanges
        }
      )
    ] });
  }
  function ListModal({ isOpen, onClose, importers, stats, searchTerm, onSearchChange, onEdit }) {
    if (!isOpen) return null;
    return /* @__PURE__ */ u$1("div", { class: "modal-container", children: [
      /* @__PURE__ */ u$1("div", { class: "modal-backdrop", onClick: onClose }),
      /* @__PURE__ */ u$1("div", { class: "modal-panel modal-panel-list", children: [
        /* @__PURE__ */ u$1("div", { class: "modal-header", children: [
          /* @__PURE__ */ u$1("div", { class: "flex items-center gap-4", children: [
            /* @__PURE__ */ u$1("div", { class: "modal-header-icon", children: /* @__PURE__ */ u$1(IconUsers, { size: 24, className: "text-primary" }) }),
            /* @__PURE__ */ u$1("div", { children: [
              /* @__PURE__ */ u$1("h2", { style: { fontSize: "1.25rem", fontWeight: 700, color: "#111827", margin: 0 }, children: "Listado Maestro de Importadores" }),
              /* @__PURE__ */ u$1("p", { style: { fontSize: "0.875rem", color: "#6b7280", margin: "0.25rem 0 0 0" }, children: "Gestione la información contable de sus clientes" })
            ] })
          ] }),
          /* @__PURE__ */ u$1("button", { class: "btn btn-icon", onClick: onClose, children: /* @__PURE__ */ u$1(IconX, { size: 24 }) })
        ] }),
        /* @__PURE__ */ u$1("div", { style: { display: "flex", alignItems: "center", backgroundColor: "white", borderBottom: "1px solid #e5e7eb", padding: "0.5rem 1rem", gap: "1rem" }, children: [
          /* @__PURE__ */ u$1("div", { style: { display: "flex", alignItems: "center", gap: "1.5rem", flex: 1 }, children: [
            /* @__PURE__ */ u$1("div", { style: { display: "flex", alignItems: "center", gap: "0.5rem" }, children: [
              /* @__PURE__ */ u$1("div", { class: "stat-icon", children: /* @__PURE__ */ u$1(IconUsers, { size: 16, className: "text-gray-500" }) }),
              /* @__PURE__ */ u$1("div", { children: [
                /* @__PURE__ */ u$1("p", { style: { fontSize: "0.625rem", fontWeight: 600, color: "#6b7280", textTransform: "uppercase", margin: 0 }, children: "Total" }),
                /* @__PURE__ */ u$1("p", { style: { fontSize: "1.125rem", fontWeight: 700, color: "#111827", margin: 0 }, children: stats.total })
              ] })
            ] }),
            /* @__PURE__ */ u$1("div", { style: { width: "1px", height: "2rem", backgroundColor: "#e5e7eb" } }),
            /* @__PURE__ */ u$1("div", { style: { display: "flex", alignItems: "center", gap: "0.5rem" }, children: [
              /* @__PURE__ */ u$1("div", { class: "stat-icon", style: { backgroundColor: "#e0f2fe" }, children: /* @__PURE__ */ u$1(IconMail, { size: 16, style: { color: "#0284c7" } }) }),
              /* @__PURE__ */ u$1("div", { children: [
                /* @__PURE__ */ u$1("p", { style: { fontSize: "0.625rem", fontWeight: 600, color: "#6b7280", textTransform: "uppercase", margin: 0 }, children: "Con Correos" }),
                /* @__PURE__ */ u$1("p", { style: { fontSize: "1.125rem", fontWeight: 700, color: "#0284c7", margin: 0 }, children: stats.withEmails })
              ] })
            ] }),
            /* @__PURE__ */ u$1("div", { style: { width: "1px", height: "2rem", backgroundColor: "#e5e7eb" } }),
            /* @__PURE__ */ u$1("div", { style: { display: "flex", alignItems: "center", gap: "0.5rem" }, children: [
              /* @__PURE__ */ u$1("div", { class: "stat-icon", style: { backgroundColor: "#fee2e2" }, children: /* @__PURE__ */ u$1(IconShieldAlert, { size: 16, style: { color: "#ef4444" } }) }),
              /* @__PURE__ */ u$1("div", { children: [
                /* @__PURE__ */ u$1("p", { style: { fontSize: "0.625rem", fontWeight: 600, color: "#6b7280", textTransform: "uppercase", margin: 0 }, children: "Bloqueados" }),
                /* @__PURE__ */ u$1("p", { style: { fontSize: "1.125rem", fontWeight: 700, color: "#dc2626", margin: 0 }, children: stats.blocked })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ u$1("div", { style: { width: "1px", height: "2.5rem", backgroundColor: "#e5e7eb" } }),
          /* @__PURE__ */ u$1("div", { style: { position: "relative", width: "320px", flexShrink: 0 }, children: [
            /* @__PURE__ */ u$1(IconSearch, { size: 16, className: "text-gray-400", style: { position: "absolute", left: "0.75rem", top: "50%", transform: "translateY(-50%)" } }),
            /* @__PURE__ */ u$1(
              "input",
              {
                type: "text",
                value: searchTerm,
                onInput: (e2) => onSearchChange(e2.target.value),
                placeholder: "Buscar por Nombre, NIT o Código...",
                class: "input input-with-icon"
              }
            ),
            searchTerm && /* @__PURE__ */ u$1(
              "button",
              {
                onClick: () => onSearchChange(""),
                class: "btn btn-icon",
                style: { position: "absolute", right: "0.25rem", top: "50%", transform: "translateY(-50%)", padding: "0.25rem" },
                children: /* @__PURE__ */ u$1(IconX, { size: 14 })
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ u$1("div", { style: { flex: 1, overflow: "hidden", backgroundColor: "#f9fafb", position: "relative", display: "flex", flexDirection: "column" }, children: [
          /* @__PURE__ */ u$1("div", { class: "table-container custom-scrollbar", children: /* @__PURE__ */ u$1("table", { children: [
            /* @__PURE__ */ u$1("thead", { children: /* @__PURE__ */ u$1("tr", { children: [
              /* @__PURE__ */ u$1("th", { style: { width: "7rem" }, children: "Estado" }),
              /* @__PURE__ */ u$1("th", { style: { width: "5.5rem" }, children: "Código" }),
              /* @__PURE__ */ u$1("th", { children: "Importador" }),
              /* @__PURE__ */ u$1("th", { style: { width: "9rem" }, children: "NIT" }),
              /* @__PURE__ */ u$1("th", { style: { width: "9rem" }, children: "NIT Facturación" }),
              /* @__PURE__ */ u$1("th", { children: "Correos Contables" }),
              /* @__PURE__ */ u$1("th", { style: { width: "6rem", textAlign: "right" }, children: "Acciones" })
            ] }) }),
            /* @__PURE__ */ u$1("tbody", { children: importers.map((importer) => /* @__PURE__ */ u$1("tr", { class: importer.isBlocked ? "blocked" : "", children: [
              /* @__PURE__ */ u$1("td", { children: importer.isBlocked ? /* @__PURE__ */ u$1("span", { class: "badge badge-danger", children: [
                /* @__PURE__ */ u$1(IconShieldAlert, { size: 14 }),
                "Bloqueado"
              ] }) : /* @__PURE__ */ u$1("span", { class: "badge badge-success", children: [
                /* @__PURE__ */ u$1(IconCheckCircle, { size: 14 }),
                "Activo"
              ] }) }),
              /* @__PURE__ */ u$1("td", { children: /* @__PURE__ */ u$1("span", { style: { fontFamily: "monospace", fontSize: "0.75rem", fontWeight: 700, color: "#0284c7" }, children: importer.code || "--" }) }),
              /* @__PURE__ */ u$1("td", { children: [
                /* @__PURE__ */ u$1("div", { style: { fontSize: "0.875rem", fontWeight: 500, color: "#111827" }, children: importer.name }),
                /* @__PURE__ */ u$1("div", { style: { fontSize: "0.75rem", color: "#6b7280", maxWidth: "200px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: importer.address })
              ] }),
              /* @__PURE__ */ u$1("td", { style: { fontFamily: "monospace", fontSize: "0.875rem", fontWeight: 700, color: "#0284c7" }, children: importer.identificationNumber }),
              /* @__PURE__ */ u$1("td", { children: importer.billingIdentificationNumber ? /* @__PURE__ */ u$1("span", { style: { fontFamily: "monospace", fontSize: "0.875rem", fontWeight: 700, color: "#059669" }, children: importer.billingIdentificationNumber }) : /* @__PURE__ */ u$1("span", { style: { fontSize: "0.75rem", color: "#9ca3af", fontStyle: "italic" }, children: "Usa NIT principal" }) }),
              /* @__PURE__ */ u$1("td", { children: importer.accountingEmails.length > 0 ? /* @__PURE__ */ u$1("div", { style: { display: "flex", alignItems: "flex-start", gap: "0.5rem" }, children: [
                /* @__PURE__ */ u$1("div", { style: { marginTop: "0.125rem" }, children: /* @__PURE__ */ u$1(IconMail, { size: 16, className: "text-primary" }) }),
                /* @__PURE__ */ u$1("div", { children: [
                  /* @__PURE__ */ u$1("span", { style: { fontWeight: 500, color: "#7034d5", fontSize: "0.75rem" }, children: [
                    importer.accountingEmails.length,
                    " configurados"
                  ] }),
                  /* @__PURE__ */ u$1("span", { style: { display: "block", fontSize: "0.75rem", color: "#9ca3af", maxWidth: "150px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: importer.accountingEmails[0].email })
                ] })
              ] }) : /* @__PURE__ */ u$1("span", { style: { color: "#9ca3af", fontSize: "0.75rem", fontStyle: "italic", paddingLeft: "1.5rem" }, children: "Sin configurar" }) }),
              /* @__PURE__ */ u$1("td", { style: { textAlign: "right" }, children: /* @__PURE__ */ u$1("button", { class: "btn btn-outline", onClick: () => onEdit(importer), children: [
                /* @__PURE__ */ u$1(IconEdit2, { size: 14 }),
                "Editar"
              ] }) })
            ] }, importer.id)) })
          ] }) }),
          importers.length === 0 && searchTerm && /* @__PURE__ */ u$1("div", { style: { position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color: "#9ca3af" }, children: [
            /* @__PURE__ */ u$1(IconSearch, { size: 48, style: { marginBottom: "0.75rem", opacity: 0.2 } }),
            /* @__PURE__ */ u$1("p", { children: [
              'No se encontraron resultados para "',
              searchTerm,
              '"'
            ] })
          ] })
        ] }),
        /* @__PURE__ */ u$1("div", { class: "modal-footer", children: /* @__PURE__ */ u$1("button", { class: "btn btn-secondary", onClick: onClose, children: "Cerrar Listado" }) })
      ] })
    ] });
  }
  function EditModal({ importer, onClose, onSave }) {
    const [formData, setFormData] = d(importer);
    const [newEmail, setNewEmail] = d("");
    const handleInputChange = (e2) => {
      const target = e2.target;
      const { name, value, type, checked } = target;
      setFormData((prev) => __spreadProps(__spreadValues({}, prev), {
        [name]: type === "checkbox" ? checked : value
      }));
    };
    const handleAddEmail = (e2) => {
      e2.preventDefault();
      if (!newEmail.trim()) return;
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(newEmail)) {
        alert("Por favor ingrese un correo válido");
        return;
      }
      const newEmailObj = {
        id: Date.now().toString(),
        email: newEmail.trim()
      };
      setFormData((prev) => __spreadProps(__spreadValues({}, prev), {
        accountingEmails: [...prev.accountingEmails, newEmailObj]
      }));
      setNewEmail("");
    };
    const handleRemoveEmail = (idToRemove) => {
      setFormData((prev) => __spreadProps(__spreadValues({}, prev), {
        accountingEmails: prev.accountingEmails.filter((e2) => e2.id !== idToRemove)
      }));
    };
    const handleSave = () => {
      onSave(formData);
    };
    return /* @__PURE__ */ u$1("div", { class: "modal-container modal-container-elevated", children: [
      /* @__PURE__ */ u$1("div", { class: "modal-backdrop modal-backdrop-dark", onClick: onClose }),
      /* @__PURE__ */ u$1("div", { class: "modal-panel modal-panel-edit", children: [
        /* @__PURE__ */ u$1("div", { class: "modal-header", children: [
          /* @__PURE__ */ u$1("div", { style: { display: "flex", gap: "1rem" }, children: [
            /* @__PURE__ */ u$1("div", { class: "modal-header-icon modal-header-icon-filled", children: /* @__PURE__ */ u$1(IconUser, { size: 24 }) }),
            /* @__PURE__ */ u$1("div", { children: [
              /* @__PURE__ */ u$1("h2", { style: { fontSize: "1.25rem", fontWeight: 700, color: "#111827", margin: 0 }, children: "Gestión de Cliente" }),
              /* @__PURE__ */ u$1("p", { style: { fontSize: "0.875rem", color: "#6b7280", margin: "0.25rem 0 0 0" }, children: "Configuración de notificaciones y estado" })
            ] })
          ] }),
          /* @__PURE__ */ u$1("button", { class: "btn btn-icon", onClick: onClose, children: /* @__PURE__ */ u$1(IconX, { size: 20 }) })
        ] }),
        /* @__PURE__ */ u$1("div", { style: { flex: 1, overflowY: "auto", padding: "1.5rem" }, class: "custom-scrollbar", children: [
          /* @__PURE__ */ u$1("div", { class: "info-section", style: { marginBottom: "2rem" }, children: /* @__PURE__ */ u$1("div", { style: { display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "1.5rem" }, children: [
            /* @__PURE__ */ u$1("div", { children: [
              /* @__PURE__ */ u$1("label", { style: { display: "flex", alignItems: "center", gap: "0.375rem", fontSize: "0.75rem", fontWeight: 700, color: "#7034d5", textTransform: "uppercase", marginBottom: "0.375rem" }, children: [
                /* @__PURE__ */ u$1(IconUser, { size: 14 }),
                "Cliente"
              ] }),
              /* @__PURE__ */ u$1("div", { style: { fontWeight: 600, color: "#111827", fontSize: "0.875rem" }, children: formData.name })
            ] }),
            /* @__PURE__ */ u$1("div", { children: [
              /* @__PURE__ */ u$1("label", { style: { display: "flex", alignItems: "center", gap: "0.375rem", fontSize: "0.75rem", fontWeight: 700, color: "#7034d5", textTransform: "uppercase", marginBottom: "0.375rem" }, children: [
                /* @__PURE__ */ u$1(IconHash, { size: 14 }),
                "Código"
              ] }),
              /* @__PURE__ */ u$1("div", { style: { fontFamily: "monospace", fontSize: "0.875rem", fontWeight: 700, color: "#0284c7", backgroundColor: "white", display: "inline-block", padding: "0.125rem 0.5rem", borderRadius: "0.25rem" }, children: formData.code || "--" })
            ] }),
            /* @__PURE__ */ u$1("div", { children: [
              /* @__PURE__ */ u$1("label", { style: { display: "flex", alignItems: "center", gap: "0.375rem", fontSize: "0.75rem", fontWeight: 700, color: "#7034d5", textTransform: "uppercase", marginBottom: "0.375rem" }, children: [
                /* @__PURE__ */ u$1(IconFileText, { size: 14 }),
                "ID Fiscal (Maestro)"
              ] }),
              /* @__PURE__ */ u$1("div", { style: { fontFamily: "monospace", fontSize: "0.875rem", fontWeight: 700, color: "#0284c7" }, children: formData.identificationNumber })
            ] }),
            /* @__PURE__ */ u$1("div", { children: [
              /* @__PURE__ */ u$1("label", { style: { display: "flex", alignItems: "center", gap: "0.375rem", fontSize: "0.75rem", fontWeight: 700, color: "#7034d5", textTransform: "uppercase", marginBottom: "0.375rem" }, children: [
                /* @__PURE__ */ u$1(IconBuilding2, { size: 14 }),
                "Dirección"
              ] }),
              /* @__PURE__ */ u$1("div", { style: { fontSize: "0.875rem", color: "#374151" }, title: formData.address, children: formData.address })
            ] })
          ] }) }),
          /* @__PURE__ */ u$1("div", { children: [
            /* @__PURE__ */ u$1("h3", { style: { fontSize: "0.875rem", fontWeight: 700, color: "#111827", borderBottom: "1px solid #f3f4f6", paddingBottom: "0.5rem", display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1.5rem" }, children: [
              /* @__PURE__ */ u$1(IconCreditCard, { size: 16, className: "text-primary" }),
              "Configuración de Facturación"
            ] }),
            /* @__PURE__ */ u$1("div", { style: { marginBottom: "1.5rem" }, children: [
              /* @__PURE__ */ u$1("label", { style: { display: "block", fontSize: "0.875rem", fontWeight: 500, color: "#374151", marginBottom: "0.25rem" }, children: "ID Fiscal para Facturación" }),
              /* @__PURE__ */ u$1("div", { style: { position: "relative" }, children: [
                /* @__PURE__ */ u$1(
                  "input",
                  {
                    type: "text",
                    name: "billingIdentificationNumber",
                    value: formData.billingIdentificationNumber || "",
                    onInput: handleInputChange,
                    placeholder: formData.identificationNumber,
                    class: "input input-with-icon",
                    style: { fontFamily: "monospace" }
                  }
                ),
                /* @__PURE__ */ u$1(IconFileText, { size: 16, className: "text-gray-400", style: { position: "absolute", left: "0.75rem", top: "50%", transform: "translateY(-50%)" } })
              ] }),
              /* @__PURE__ */ u$1("p", { style: { marginTop: "0.25rem", fontSize: "0.75rem", color: "#6b7280" }, children: [
                "Si se deja vacío, se utilizará el ID Maestro (",
                formData.identificationNumber,
                ")."
              ] })
            ] }),
            /* @__PURE__ */ u$1("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: "1rem", backgroundColor: "#f9fafb", borderRadius: "0.5rem", border: "1px solid #f3f4f6", marginBottom: "1.5rem" }, children: [
              /* @__PURE__ */ u$1("div", { children: [
                /* @__PURE__ */ u$1("span", { style: { display: "block", fontSize: "0.875rem", fontWeight: 500, color: "#111827" }, children: "Estado en Contabilidad" }),
                /* @__PURE__ */ u$1("span", { style: { fontSize: "0.75rem", color: "#6b7280" }, children: "Bloquear operaciones para este cliente" })
              ] }),
              /* @__PURE__ */ u$1("label", { class: "toggle", children: [
                /* @__PURE__ */ u$1(
                  "input",
                  {
                    type: "checkbox",
                    name: "isBlocked",
                    checked: formData.isBlocked,
                    onChange: handleInputChange
                  }
                ),
                /* @__PURE__ */ u$1("div", { class: "toggle-track", children: /* @__PURE__ */ u$1("div", { class: "toggle-thumb" }) })
              ] })
            ] }),
            /* @__PURE__ */ u$1("div", { children: [
              /* @__PURE__ */ u$1("label", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: "0.875rem", fontWeight: 500, color: "#374151", marginBottom: "0.5rem" }, children: [
                /* @__PURE__ */ u$1("span", { children: "Correos para Facturas y Notificaciones" }),
                /* @__PURE__ */ u$1("span", { class: "badge badge-neutral", children: formData.accountingEmails.length })
              ] }),
              /* @__PURE__ */ u$1("div", { class: "email-list custom-scrollbar", style: { marginBottom: "0.75rem" }, children: [
                formData.accountingEmails.length === 0 && /* @__PURE__ */ u$1("div", { class: "empty-state", children: /* @__PURE__ */ u$1("span", { style: { fontSize: "0.75rem", fontStyle: "italic" }, children: "Sin correos configurados" }) }),
                formData.accountingEmails.map((item) => /* @__PURE__ */ u$1("div", { class: "email-item", children: [
                  /* @__PURE__ */ u$1("span", { style: { fontSize: "0.875rem", color: "#374151", fontWeight: 500 }, children: item.email }),
                  /* @__PURE__ */ u$1(
                    "button",
                    {
                      onClick: () => handleRemoveEmail(item.id),
                      class: "btn btn-icon btn-danger-icon",
                      title: "Eliminar correo",
                      children: /* @__PURE__ */ u$1(IconTrash2, { size: 16 })
                    }
                  )
                ] }, item.id))
              ] }),
              /* @__PURE__ */ u$1("form", { onSubmit: handleAddEmail, style: { display: "flex", gap: "0.5rem" }, children: [
                /* @__PURE__ */ u$1(
                  "input",
                  {
                    type: "email",
                    value: newEmail,
                    onInput: (e2) => setNewEmail(e2.target.value),
                    placeholder: "ejemplo@empresa.com",
                    class: "input"
                  }
                ),
                /* @__PURE__ */ u$1("button", { type: "submit", disabled: !newEmail, class: "btn btn-primary", children: [
                  /* @__PURE__ */ u$1(IconPlus, { size: 16 }),
                  "Agregar"
                ] })
              ] })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ u$1("div", { class: "modal-footer", children: [
          /* @__PURE__ */ u$1("button", { class: "btn btn-secondary", onClick: onClose, children: "Cancelar" }),
          /* @__PURE__ */ u$1("button", { class: "btn btn-primary", onClick: handleSave, children: [
            /* @__PURE__ */ u$1(IconSave, { size: 16 }),
            "Guardar Cambios"
          ] })
        ] })
      ] })
    ] });
  }
  const widgetStyles = "/**\r\n * Widget CSS - Estilos completos para el Shadow DOM\r\n * \r\n * Todos los estilos necesarios para que el widget funcione\r\n * de forma aislada dentro del Shadow DOM del portal.\r\n */\r\n\r\n/* ============================================\r\n   RESET Y BASE\r\n   ============================================ */\r\n\r\n* {\r\n  margin: 0;\r\n  padding: 0;\r\n  box-sizing: border-box;\r\n}\r\n\r\n*::before,\r\n*::after {\r\n  box-sizing: border-box;\r\n}\r\n\r\n/* ============================================\r\n   TIPOGRAFÍA\r\n   ============================================ */\r\n\r\n.widget-root {\r\n  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;\r\n  font-size: 14px;\r\n  line-height: 1.5;\r\n  color: #1f2937;\r\n  -webkit-font-smoothing: antialiased;\r\n  -moz-osx-font-smoothing: grayscale;\r\n}\r\n\r\n/* ============================================\r\n   MODAL CONTAINER Y BACKDROP\r\n   ============================================ */\r\n\r\n.modal-container {\r\n  position: fixed;\r\n  inset: 0;\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  z-index: 50;\r\n  padding: 1rem;\r\n}\r\n\r\n.modal-container-elevated {\r\n  z-index: 60;\r\n}\r\n\r\n.modal-backdrop {\r\n  position: fixed;\r\n  inset: 0;\r\n  background-color: rgba(0, 0, 0, 0.5);\r\n  backdrop-filter: blur(4px);\r\n  -webkit-backdrop-filter: blur(4px);\r\n}\r\n\r\n.modal-backdrop-dark {\r\n  background-color: rgba(0, 0, 0, 0.6);\r\n}\r\n\r\n/* ============================================\r\n   PANEL DEL MODAL\r\n   ============================================ */\r\n\r\n.modal-panel {\r\n  position: relative;\r\n  background-color: white;\r\n  border-radius: 0.75rem;\r\n  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);\r\n  display: flex;\r\n  flex-direction: column;\r\n  overflow: hidden;\r\n  animation: modalSlideIn 0.2s ease-out;\r\n}\r\n\r\n.modal-panel-list {\r\n  width: 100%;\r\n  max-width: 1100px;\r\n  height: 90vh;\r\n  max-height: 700px;\r\n}\r\n\r\n.modal-panel-edit {\r\n  width: 100%;\r\n  max-width: 560px;\r\n  max-height: 90vh;\r\n}\r\n\r\n@keyframes modalSlideIn {\r\n  from {\r\n    opacity: 0;\r\n    transform: scale(0.95) translateY(-10px);\r\n  }\r\n  to {\r\n    opacity: 1;\r\n    transform: scale(1) translateY(0);\r\n  }\r\n}\r\n\r\n/* ============================================\r\n   HEADER DEL MODAL\r\n   ============================================ */\r\n\r\n.modal-header {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  padding: 1rem 1.5rem;\r\n  background: linear-gradient(135deg, #f8f7ff 0%, #f3f4f6 100%);\r\n  border-bottom: 1px solid #e5e7eb;\r\n}\r\n\r\n.modal-header-icon {\r\n  width: 48px;\r\n  height: 48px;\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  background-color: white;\r\n  border-radius: 0.75rem;\r\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);\r\n}\r\n\r\n.modal-header-icon-filled {\r\n  background: linear-gradient(135deg, #7034d5 0%, #5b21b6 100%);\r\n  color: white;\r\n}\r\n\r\n/* ============================================\r\n   FOOTER DEL MODAL\r\n   ============================================ */\r\n\r\n.modal-footer {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: flex-end;\r\n  gap: 0.75rem;\r\n  padding: 1rem 1.5rem;\r\n  background-color: #f9fafb;\r\n  border-top: 1px solid #e5e7eb;\r\n}\r\n\r\n/* ============================================\r\n   BOTONES\r\n   ============================================ */\r\n\r\n.btn {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  gap: 0.5rem;\r\n  padding: 0.5rem 1rem;\r\n  font-size: 0.875rem;\r\n  font-weight: 500;\r\n  line-height: 1.25rem;\r\n  border-radius: 0.5rem;\r\n  border: 1px solid transparent;\r\n  cursor: pointer;\r\n  transition: all 0.15s ease;\r\n  white-space: nowrap;\r\n  font-family: inherit;\r\n}\r\n\r\n.btn:disabled {\r\n  opacity: 0.5;\r\n  cursor: not-allowed;\r\n}\r\n\r\n.btn-primary {\r\n  background: linear-gradient(135deg, #7034d5 0%, #5b21b6 100%);\r\n  color: white;\r\n  box-shadow: 0 1px 3px rgba(112, 52, 213, 0.3);\r\n}\r\n\r\n.btn-primary:hover:not(:disabled) {\r\n  background: linear-gradient(135deg, #5b21b6 0%, #4c1d95 100%);\r\n  box-shadow: 0 4px 6px rgba(112, 52, 213, 0.4);\r\n}\r\n\r\n.btn-secondary {\r\n  background-color: white;\r\n  color: #374151;\r\n  border-color: #d1d5db;\r\n}\r\n\r\n.btn-secondary:hover:not(:disabled) {\r\n  background-color: #f9fafb;\r\n  border-color: #9ca3af;\r\n}\r\n\r\n.btn-outline {\r\n  background-color: transparent;\r\n  color: #7034d5;\r\n  border-color: #e9d5ff;\r\n  padding: 0.375rem 0.75rem;\r\n  font-size: 0.75rem;\r\n}\r\n\r\n.btn-outline:hover:not(:disabled) {\r\n  background-color: #f8f7ff;\r\n  border-color: #7034d5;\r\n}\r\n\r\n.btn-icon {\r\n  padding: 0.5rem;\r\n  background-color: transparent;\r\n  color: #6b7280;\r\n  border: none;\r\n}\r\n\r\n.btn-icon:hover:not(:disabled) {\r\n  color: #374151;\r\n  background-color: #f3f4f6;\r\n}\r\n\r\n.btn-danger-icon {\r\n  color: #ef4444;\r\n}\r\n\r\n.btn-danger-icon:hover:not(:disabled) {\r\n  color: #dc2626;\r\n  background-color: #fef2f2;\r\n}\r\n\r\n/* ============================================\r\n   INPUTS\r\n   ============================================ */\r\n\r\n.input {\r\n  width: 100%;\r\n  padding: 0.625rem 0.75rem;\r\n  font-size: 0.875rem;\r\n  line-height: 1.25rem;\r\n  color: #1f2937;\r\n  background-color: white;\r\n  border: 1px solid #d1d5db;\r\n  border-radius: 0.5rem;\r\n  transition: all 0.15s ease;\r\n  font-family: inherit;\r\n}\r\n\r\n.input:focus {\r\n  outline: none;\r\n  border-color: #7034d5;\r\n  box-shadow: 0 0 0 3px rgba(112, 52, 213, 0.1);\r\n}\r\n\r\n.input::placeholder {\r\n  color: #9ca3af;\r\n}\r\n\r\n.input-with-icon {\r\n  padding-left: 2.5rem;\r\n}\r\n\r\n/* ============================================\r\n   BADGES\r\n   ============================================ */\r\n\r\n.badge {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 0.25rem;\r\n  padding: 0.25rem 0.625rem;\r\n  font-size: 0.75rem;\r\n  font-weight: 600;\r\n  border-radius: 9999px;\r\n  white-space: nowrap;\r\n}\r\n\r\n.badge-success {\r\n  background-color: #d1fae5;\r\n  color: #065f46;\r\n}\r\n\r\n.badge-danger {\r\n  background-color: #fee2e2;\r\n  color: #991b1b;\r\n}\r\n\r\n.badge-neutral {\r\n  background-color: #f3f4f6;\r\n  color: #374151;\r\n}\r\n\r\n/* ============================================\r\n   ESTADÍSTICAS\r\n   ============================================ */\r\n\r\n.stats-grid {\r\n  display: flex;\r\n  flex-wrap: nowrap;\r\n}\r\n\r\n.stat-card {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 0.5rem;\r\n  padding: 0.5rem 0.75rem;\r\n  background-color: white;\r\n  white-space: nowrap;\r\n}\r\n\r\n.stat-icon {\r\n  width: 28px;\r\n  height: 28px;\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  background-color: #f3f4f6;\r\n  border-radius: 0.375rem;\r\n}\r\n\r\n.divide-x > * + * {\r\n  border-left: 1px solid #e5e7eb;\r\n}\r\n\r\n/* ============================================\r\n   TABLA\r\n   ============================================ */\r\n\r\n.table-container {\r\n  flex: 1;\r\n  overflow: auto;\r\n}\r\n\r\ntable {\r\n  width: 100%;\r\n  min-width: 800px;\r\n  border-collapse: collapse;\r\n}\r\n\r\nthead {\r\n  position: sticky;\r\n  top: 0;\r\n  z-index: 10;\r\n}\r\n\r\nth {\r\n  padding: 0.75rem 1rem;\r\n  font-size: 0.625rem;\r\n  font-weight: 700;\r\n  text-transform: uppercase;\r\n  letter-spacing: 0.05em;\r\n  color: #6b7280;\r\n  background-color: #f3f4f6;\r\n  text-align: left;\r\n  border-bottom: 1px solid #e5e7eb;\r\n}\r\n\r\ntd {\r\n  padding: 0.75rem 1rem;\r\n  font-size: 0.875rem;\r\n  background-color: white;\r\n  border-bottom: 1px solid #f3f4f6;\r\n  vertical-align: middle;\r\n}\r\n\r\ntr.blocked td {\r\n  background-color: #fef2f2;\r\n}\r\n\r\ntbody tr:hover td {\r\n  background-color: #f8f7ff;\r\n}\r\n\r\n/* ============================================\r\n   EMAIL LIST\r\n   ============================================ */\r\n\r\n.email-list {\r\n  max-height: 180px;\r\n  overflow-y: auto;\r\n  border: 1px solid #e5e7eb;\r\n  border-radius: 0.5rem;\r\n  background-color: white;\r\n}\r\n\r\n.email-item {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  padding: 0.625rem 0.75rem;\r\n  border-bottom: 1px solid #f3f4f6;\r\n}\r\n\r\n.email-item:last-child {\r\n  border-bottom: none;\r\n}\r\n\r\n.empty-state {\r\n  padding: 1.5rem;\r\n  text-align: center;\r\n  color: #9ca3af;\r\n}\r\n\r\n/* ============================================\r\n   INFO SECTION\r\n   ============================================ */\r\n\r\n.info-section {\r\n  background-color: #f9fafb;\r\n  border: 1px solid #e5e7eb;\r\n  border-radius: 0.5rem;\r\n  padding: 1rem;\r\n}\r\n\r\n/* ============================================\r\n   TOGGLE SWITCH\r\n   ============================================ */\r\n\r\n.toggle {\r\n  position: relative;\r\n  display: inline-flex;\r\n  cursor: pointer;\r\n}\r\n\r\n.toggle input {\r\n  position: absolute;\r\n  opacity: 0;\r\n  width: 0;\r\n  height: 0;\r\n}\r\n\r\n.toggle-track {\r\n  width: 44px;\r\n  height: 24px;\r\n  background-color: #d1d5db;\r\n  border-radius: 9999px;\r\n  transition: background-color 0.2s ease;\r\n  position: relative;\r\n}\r\n\r\n.toggle input:checked + .toggle-track {\r\n  background-color: #ef4444;\r\n}\r\n\r\n.toggle-thumb {\r\n  position: absolute;\r\n  top: 2px;\r\n  left: 2px;\r\n  width: 20px;\r\n  height: 20px;\r\n  background-color: white;\r\n  border-radius: 9999px;\r\n  transition: transform 0.2s ease;\r\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);\r\n}\r\n\r\n.toggle input:checked + .toggle-track .toggle-thumb {\r\n  transform: translateX(20px);\r\n}\r\n\r\n/* ============================================\r\n   SCROLLBAR PERSONALIZADA\r\n   ============================================ */\r\n\r\n.custom-scrollbar::-webkit-scrollbar {\r\n  width: 6px;\r\n  height: 6px;\r\n}\r\n\r\n.custom-scrollbar::-webkit-scrollbar-track {\r\n  background-color: #f3f4f6;\r\n  border-radius: 3px;\r\n}\r\n\r\n.custom-scrollbar::-webkit-scrollbar-thumb {\r\n  background-color: #d1d5db;\r\n  border-radius: 3px;\r\n}\r\n\r\n.custom-scrollbar::-webkit-scrollbar-thumb:hover {\r\n  background-color: #9ca3af;\r\n}\r\n\r\n/* ============================================\r\n   UTILIDADES\r\n   ============================================ */\r\n\r\n.flex {\r\n  display: flex;\r\n}\r\n\r\n.flex-1 {\r\n  flex: 1;\r\n}\r\n\r\n.flex-col {\r\n  flex-direction: column;\r\n}\r\n\r\n.items-center {\r\n  align-items: center;\r\n}\r\n\r\n.justify-center {\r\n  justify-content: center;\r\n}\r\n\r\n.gap-4 {\r\n  gap: 1rem;\r\n}\r\n\r\n.text-primary {\r\n  color: #7034d5;\r\n}\r\n\r\n.text-gray-400 {\r\n  color: #9ca3af;\r\n}\r\n\r\n.text-gray-500 {\r\n  color: #6b7280;\r\n}\r\n\r\n/* ============================================\r\n   RESPONSIVE\r\n   ============================================ */\r\n\r\n@media (max-width: 768px) {\r\n  .modal-panel-list {\r\n    height: 100vh;\r\n    max-height: none;\r\n    border-radius: 0;\r\n  }\r\n  \r\n  .stats-grid {\r\n    grid-template-columns: 1fr;\r\n  }\r\n  \r\n  .divide-x > * + * {\r\n    border-left: none;\r\n    border-top: 1px solid #e5e7eb;\r\n  }\r\n}\r\n";
  const STRUCTURAL_STYLES = `
  :host {
    position: fixed;
    inset: 0;
    width: 100vw;
    height: 100vh;
    z-index: 2147483647;
    isolation: isolate;
    contain: layout style;
    pointer-events: none;
    display: block;
  }

  :host([data-visible="true"]) {
    pointer-events: auto;
  }

  .widget-root {
    position: fixed;
    inset: 0;
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
  }
`;
  const EMBEDDED_STYLES = STRUCTURAL_STYLES + "\n" + widgetStyles;
  function getDemoImporters() {
    return [
      {
        id: "1",
        code: "IMP-001",
        identificationNumber: "900123456-1",
        name: "Importadora Demo S.A.S.",
        address: "Calle 100 #15-20, Bogotá",
        billingIdentificationNumber: "",
        accountingEmails: [
          { id: "e1", email: "contabilidad@demo.com" },
          { id: "e2", email: "facturas@demo.com" }
        ],
        isBlocked: false
      },
      {
        id: "2",
        code: "IMP-002",
        identificationNumber: "800987654-2",
        name: "Comercializadora Global Ltda.",
        address: "Av. El Dorado #68-51, Bogotá",
        billingIdentificationNumber: "800987654-2",
        accountingEmails: [],
        isBlocked: true
      },
      {
        id: "3",
        code: "IMP-003",
        identificationNumber: "901234567-3",
        name: "Trading International Corp.",
        address: "Zona Franca de Barranquilla",
        billingIdentificationNumber: "",
        accountingEmails: [
          { id: "e3", email: "accounting@trading.com" }
        ],
        isBlocked: false
      }
    ];
  }
  const PORTAL_ID = "importer-accounting-widget-portal";
  class ImporterAccountingWidgetElement extends HTMLElement {
    constructor() {
      super();
      this.portal = null;
      this.portalShadow = null;
      this.portalMount = null;
      this.importers = [];
      this.isVisible = false;
      this.onResultCallback = null;
      this.shadowRoot_ = this.attachShadow({ mode: "open" });
      this.mountPoint = document.createElement("div");
      this.mountPoint.setAttribute("data-widget-mount", "true");
      this.shadowRoot_.appendChild(this.mountPoint);
    }
    // ========================================
    // LIFECYCLE
    // ========================================
    connectedCallback() {
    }
    disconnectedCallback() {
      this.cleanup();
    }
    // ========================================
    // PORTAL MANAGEMENT
    // ========================================
    /**
     * Obtiene o crea el portal en document.body con Shadow DOM
     */
    getOrCreatePortal() {
      var _a;
      let portal = document.getElementById(PORTAL_ID);
      if (!portal) {
        portal = document.createElement("div");
        portal.id = PORTAL_ID;
        portal.style.cssText = `
        position: fixed;
        inset: 0;
        z-index: 2147483647;
        pointer-events: none;
      `;
        document.body.appendChild(portal);
        const shadow = portal.attachShadow({ mode: "open" });
        const styleEl = document.createElement("style");
        styleEl.textContent = EMBEDDED_STYLES;
        shadow.appendChild(styleEl);
        const mount = document.createElement("div");
        mount.id = `${PORTAL_ID}-mount`;
        mount.className = "widget-root";
        shadow.appendChild(mount);
        this.portal = portal;
        this.portalShadow = shadow;
        this.portalMount = mount;
      } else {
        this.portal = portal;
        this.portalShadow = portal.shadowRoot;
        this.portalMount = ((_a = this.portalShadow) == null ? void 0 : _a.getElementById(`${PORTAL_ID}-mount`)) || null;
      }
      return {
        portal: this.portal,
        mount: this.portalMount
      };
    }
    /**
     * Actualiza pointer-events del portal según visibilidad
     */
    updatePortalVisibility() {
      if (this.portal) {
        this.portal.style.pointerEvents = this.isVisible ? "auto" : "none";
      }
    }
    /**
     * Renderiza la app Preact en el Shadow DOM del portal
     */
    renderApp() {
      const { mount } = this.getOrCreatePortal();
      this.updatePortalVisibility();
      G(
        _(ImporterAccountingApp, {
          importers: this.importers,
          isOpen: this.isVisible,
          onClose: () => this.handleClose(),
          onSave: (importer) => this.handleSave(importer)
        }),
        mount
      );
    }
    /**
     * Limpia el portal completamente
     */
    cleanup() {
      if (this.portalMount) {
        G(null, this.portalMount);
      }
      if (this.portal) {
        this.portal.remove();
        this.portal = null;
        this.portalShadow = null;
        this.portalMount = null;
      }
      this.importers = [];
      this.isVisible = false;
      this.onResultCallback = null;
    }
    // ========================================
    // API PÚBLICA
    // ========================================
    /**
     * Abre el widget con datos demo
     */
    open() {
      this.importers = getDemoImporters();
      this.isVisible = true;
      this.onResultCallback = null;
      this.renderApp();
      this.dispatchOpenEvent();
    }
    /**
     * Abre el widget con datos del host
     * @param data - Datos opcionales: { importers?, onResult? }
     */
    openWithData(data) {
      this.importers = (data == null ? void 0 : data.importers) || getDemoImporters();
      this.isVisible = true;
      this.onResultCallback = (data == null ? void 0 : data.onResult) || null;
      this.renderApp();
      this.dispatchOpenEvent();
    }
    /**
     * Abre el widget con una lista de importadores
     * @param importers - Array de importadores
     */
    openWithItems(importers) {
      this.importers = importers || [];
      this.isVisible = true;
      this.onResultCallback = null;
      this.renderApp();
      this.dispatchOpenEvent();
    }
    /**
     * Cierra el widget y limpia
     */
    close() {
      this.handleClose();
    }
    /**
     * Retorna si el widget está abierto
     */
    isOpen() {
      return this.isVisible;
    }
    /**
     * Obtiene la lista actual de importadores
     */
    getImporters() {
      return [...this.importers];
    }
    // ========================================
    // EVENT DISPATCHING
    // ========================================
    dispatchOpenEvent() {
      this.dispatchEvent(new CustomEvent("widget-opened", {
        bubbles: true,
        composed: true,
        detail: {
          count: this.importers.length,
          timestamp: Date.now()
        }
      }));
    }
    dispatchCloseEvent() {
      this.dispatchEvent(new CustomEvent("widget-closed", {
        bubbles: true,
        composed: true,
        detail: {
          timestamp: Date.now()
        }
      }));
    }
    dispatchResultEvent(importer) {
      this.dispatchEvent(new CustomEvent("widget-result", {
        bubbles: true,
        composed: true,
        detail: importer
      }));
    }
    // ========================================
    // HANDLERS INTERNOS
    // ========================================
    handleClose() {
      this.isVisible = false;
      this.renderApp();
      this.dispatchCloseEvent();
      this.onResultCallback = null;
    }
    handleSave(updatedImporter) {
      this.importers = this.importers.map(
        (imp) => imp.id === updatedImporter.id ? updatedImporter : imp
      );
      this.renderApp();
      if (this.onResultCallback) {
        this.onResultCallback(updatedImporter);
      }
      this.dispatchResultEvent(updatedImporter);
    }
  }
  if (!customElements.get("importer-accounting-widget")) {
    customElements.define("importer-accounting-widget", ImporterAccountingWidgetElement);
  }
  let globalWidgetElement = null;
  let globalOnCancelCallback = null;
  function getOrCreateGlobalWidget() {
    if (!globalWidgetElement) {
      globalWidgetElement = document.createElement("importer-accounting-widget");
      globalWidgetElement.id = "importer-accounting-widget-global";
      document.body.appendChild(globalWidgetElement);
      globalWidgetElement.addEventListener("widget-closed", () => {
        if (globalOnCancelCallback) {
          globalOnCancelCallback();
          globalOnCancelCallback = null;
        }
      });
    }
    return globalWidgetElement;
  }
  window.ImporterAccountingWidget = {
    /**
     * Abre el modal con la lista de importadores
     * @param options - { importers: [], onSave: (importer) => {}, onCancel: () => {} }
     */
    open(options) {
      const widget = getOrCreateGlobalWidget();
      globalOnCancelCallback = options.onCancel || null;
      widget.openWithData({
        importers: options.importers || [],
        onResult: options.onSave
      });
    },
    /**
     * Cierra el modal
     */
    close() {
      if (globalWidgetElement) {
        globalWidgetElement.close();
      }
    },
    /**
     * Retorna si el modal está abierto
     */
    isOpen() {
      return (globalWidgetElement == null ? void 0 : globalWidgetElement.isOpen()) || false;
    }
  };
  exports.ImporterAccountingWidgetElement = ImporterAccountingWidgetElement;
  Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
  return exports;
})({});
