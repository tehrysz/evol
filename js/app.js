(() => {
  var Ki = Object.create;
  var K0 = Object.defineProperty;
  var Pi = Object.getOwnPropertyDescriptor;
  var Fi = Object.getOwnPropertyNames;
  var $i = Object.getPrototypeOf, Ce = Object.prototype.hasOwnProperty;
  var L2 = (C, c) => () => {
    try {
      return c || C((c = { exports: {} }).exports, c), c.exports;
    } catch (a) {
      throw c = 0, a;
    }
  };
  var ce = (C, c, a, l) => {
    if (c && typeof c == "object" || typeof c == "function") for (let t of Fi(c)) !Ce.call(C, t) && t !== a && K0(C, t, { get: () => c[t], enumerable: !(l = Pi(c, t)) || l.enumerable });
    return C;
  };
  var A = (C, c, a) => (a = C != null ? Ki($i(C)) : {}, ce(c || !C || !C.__esModule ? K0(a, "default", { value: C, enumerable: true }) : a, C));
  var dC = L2((I) => {
    "use strict";
    var K7 = /* @__PURE__ */ Symbol.for("react.transitional.element"), ae = /* @__PURE__ */ Symbol.for("react.portal"), le = /* @__PURE__ */ Symbol.for("react.fragment"), te = /* @__PURE__ */ Symbol.for("react.strict_mode"), ie = /* @__PURE__ */ Symbol.for("react.profiler"), ee = /* @__PURE__ */ Symbol.for("react.consumer"), de = /* @__PURE__ */ Symbol.for("react.context"), fe = /* @__PURE__ */ Symbol.for("react.forward_ref"), Me = /* @__PURE__ */ Symbol.for("react.suspense"), pe = /* @__PURE__ */ Symbol.for("react.memo"), cC = /* @__PURE__ */ Symbol.for("react.lazy"), ne = /* @__PURE__ */ Symbol.for("react.activity"), P0 = Symbol.iterator;
    function he(C) {
      return C === null || typeof C != "object" ? null : (C = P0 && C[P0] || C["@@iterator"], typeof C == "function" ? C : null);
    }
    var aC = { isMounted: function() {
      return false;
    }, enqueueForceUpdate: function() {
    }, enqueueReplaceState: function() {
    }, enqueueSetState: function() {
    } }, lC = Object.assign, tC = {};
    function P3(C, c, a) {
      this.props = C, this.context = c, this.refs = tC, this.updater = a || aC;
    }
    P3.prototype.isReactComponent = {};
    P3.prototype.setState = function(C, c) {
      if (typeof C != "object" && typeof C != "function" && C != null) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
      this.updater.enqueueSetState(this, C, c, "setState");
    };
    P3.prototype.forceUpdate = function(C) {
      this.updater.enqueueForceUpdate(this, C, "forceUpdate");
    };
    function iC() {
    }
    iC.prototype = P3.prototype;
    function P7(C, c, a) {
      this.props = C, this.context = c, this.refs = tC, this.updater = a || aC;
    }
    var F7 = P7.prototype = new iC();
    F7.constructor = P7;
    lC(F7, P3.prototype);
    F7.isPureReactComponent = true;
    var F0 = Array.isArray;
    function V7() {
    }
    var P = { H: null, A: null, T: null, S: null }, eC = Object.prototype.hasOwnProperty;
    function $7(C, c, a) {
      var l = a.ref;
      return { $$typeof: K7, type: C, key: c, ref: l !== void 0 ? l : null, props: a };
    }
    function oe(C, c) {
      return $7(C.type, c, C.props);
    }
    function C8(C) {
      return typeof C == "object" && C !== null && C.$$typeof === K7;
    }
    function ue(C) {
      var c = { "=": "=0", ":": "=2" };
      return "$" + C.replace(/[=:]/g, function(a) {
        return c[a];
      });
    }
    var $0 = /\/+/g;
    function X7(C, c) {
      return typeof C == "object" && C !== null && C.key != null ? ue("" + C.key) : c.toString(36);
    }
    function se(C) {
      switch (C.status) {
        case "fulfilled":
          return C.value;
        case "rejected":
          throw C.reason;
        default:
          switch (typeof C.status == "string" ? C.then(V7, V7) : (C.status = "pending", C.then(function(c) {
            C.status === "pending" && (C.status = "fulfilled", C.value = c);
          }, function(c) {
            C.status === "pending" && (C.status = "rejected", C.reason = c);
          })), C.status) {
            case "fulfilled":
              return C.value;
            case "rejected":
              throw C.reason;
          }
      }
      throw C;
    }
    function K3(C, c, a, l, t) {
      var i = typeof C;
      (i === "undefined" || i === "boolean") && (C = null);
      var e = false;
      if (C === null) e = true;
      else switch (i) {
        case "bigint":
        case "string":
        case "number":
          e = true;
          break;
        case "object":
          switch (C.$$typeof) {
            case K7:
            case ae:
              e = true;
              break;
            case cC:
              return e = C._init, K3(e(C._payload), c, a, l, t);
          }
      }
      if (e) return t = t(C), e = l === "" ? "." + X7(C, 0) : l, F0(t) ? (a = "", e != null && (a = e.replace($0, "$&/") + "/"), K3(t, c, a, "", function(M) {
        return M;
      })) : t != null && (C8(t) && (t = oe(t, a + (t.key == null || C && C.key === t.key ? "" : ("" + t.key).replace($0, "$&/") + "/") + e)), c.push(t)), 1;
      e = 0;
      var d = l === "" ? "." : l + ":";
      if (F0(C)) for (var f = 0; f < C.length; f++) l = C[f], i = d + X7(l, f), e += K3(l, c, a, i, t);
      else if (f = he(C), typeof f == "function") for (C = f.call(C), f = 0; !(l = C.next()).done; ) l = l.value, i = d + X7(l, f++), e += K3(l, c, a, i, t);
      else if (i === "object") {
        if (typeof C.then == "function") return K3(se(C), c, a, l, t);
        throw c = String(C), Error("Objects are not valid as a React child (found: " + (c === "[object Object]" ? "object with keys {" + Object.keys(C).join(", ") + "}" : c) + "). If you meant to render a collection of children, use an array instead.");
      }
      return e;
    }
    function t6(C, c, a) {
      if (C == null) return C;
      var l = [], t = 0;
      return K3(C, l, "", "", function(i) {
        return c.call(a, i, t++);
      }), l;
    }
    function ze(C) {
      if (C._status === -1) {
        var c = C._result;
        c = c(), c.then(function(a) {
          (C._status === 0 || C._status === -1) && (C._status = 1, C._result = a);
        }, function(a) {
          (C._status === 0 || C._status === -1) && (C._status = 2, C._result = a);
        }), C._status === -1 && (C._status = 0, C._result = c);
      }
      if (C._status === 1) return C._result.default;
      throw C._result;
    }
    var CC = typeof reportError == "function" ? reportError : function(C) {
      if (typeof window == "object" && typeof window.ErrorEvent == "function") {
        var c = new window.ErrorEvent("error", { bubbles: true, cancelable: true, message: typeof C == "object" && C !== null && typeof C.message == "string" ? String(C.message) : String(C), error: C });
        if (!window.dispatchEvent(c)) return;
      } else if (typeof process == "object" && typeof process.emit == "function") {
        process.emit("uncaughtException", C);
        return;
      }
      console.error(C);
    }, re = { map: t6, forEach: function(C, c, a) {
      t6(C, function() {
        c.apply(this, arguments);
      }, a);
    }, count: function(C) {
      var c = 0;
      return t6(C, function() {
        c++;
      }), c;
    }, toArray: function(C) {
      return t6(C, function(c) {
        return c;
      }) || [];
    }, only: function(C) {
      if (!C8(C)) throw Error("React.Children.only expected to receive a single React element child.");
      return C;
    } };
    I.Activity = ne;
    I.Children = re;
    I.Component = P3;
    I.Fragment = le;
    I.Profiler = ie;
    I.PureComponent = P7;
    I.StrictMode = te;
    I.Suspense = Me;
    I.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = P;
    I.__COMPILER_RUNTIME = { __proto__: null, c: function(C) {
      return P.H.useMemoCache(C);
    } };
    I.cache = function(C) {
      return function() {
        return C.apply(null, arguments);
      };
    };
    I.cacheSignal = function() {
      return null;
    };
    I.cloneElement = function(C, c, a) {
      if (C == null) throw Error("The argument must be a React element, but you passed " + C + ".");
      var l = lC({}, C.props), t = C.key;
      if (c != null) for (i in c.key !== void 0 && (t = "" + c.key), c) !eC.call(c, i) || i === "key" || i === "__self" || i === "__source" || i === "ref" && c.ref === void 0 || (l[i] = c[i]);
      var i = arguments.length - 2;
      if (i === 1) l.children = a;
      else if (1 < i) {
        for (var e = Array(i), d = 0; d < i; d++) e[d] = arguments[d + 2];
        l.children = e;
      }
      return $7(C.type, t, l);
    };
    I.createContext = function(C) {
      return C = { $$typeof: de, _currentValue: C, _currentValue2: C, _threadCount: 0, Provider: null, Consumer: null }, C.Provider = C, C.Consumer = { $$typeof: ee, _context: C }, C;
    };
    I.createElement = function(C, c, a) {
      var l, t = {}, i = null;
      if (c != null) for (l in c.key !== void 0 && (i = "" + c.key), c) eC.call(c, l) && l !== "key" && l !== "__self" && l !== "__source" && (t[l] = c[l]);
      var e = arguments.length - 2;
      if (e === 1) t.children = a;
      else if (1 < e) {
        for (var d = Array(e), f = 0; f < e; f++) d[f] = arguments[f + 2];
        t.children = d;
      }
      if (C && C.defaultProps) for (l in e = C.defaultProps, e) t[l] === void 0 && (t[l] = e[l]);
      return $7(C, i, t);
    };
    I.createRef = function() {
      return { current: null };
    };
    I.forwardRef = function(C) {
      return { $$typeof: fe, render: C };
    };
    I.isValidElement = C8;
    I.lazy = function(C) {
      return { $$typeof: cC, _payload: { _status: -1, _result: C }, _init: ze };
    };
    I.memo = function(C, c) {
      return { $$typeof: pe, type: C, compare: c === void 0 ? null : c };
    };
    I.startTransition = function(C) {
      var c = P.T, a = {};
      P.T = a;
      try {
        var l = C(), t = P.S;
        t !== null && t(a, l), typeof l == "object" && l !== null && typeof l.then == "function" && l.then(V7, CC);
      } catch (i) {
        CC(i);
      } finally {
        c !== null && a.types !== null && (c.types = a.types), P.T = c;
      }
    };
    I.unstable_useCacheRefresh = function() {
      return P.H.useCacheRefresh();
    };
    I.use = function(C) {
      return P.H.use(C);
    };
    I.useActionState = function(C, c, a) {
      return P.H.useActionState(C, c, a);
    };
    I.useCallback = function(C, c) {
      return P.H.useCallback(C, c);
    };
    I.useContext = function(C) {
      return P.H.useContext(C);
    };
    I.useDebugValue = function() {
    };
    I.useDeferredValue = function(C, c) {
      return P.H.useDeferredValue(C, c);
    };
    I.useEffect = function(C, c) {
      return P.H.useEffect(C, c);
    };
    I.useEffectEvent = function(C) {
      return P.H.useEffectEvent(C);
    };
    I.useId = function() {
      return P.H.useId();
    };
    I.useImperativeHandle = function(C, c, a) {
      return P.H.useImperativeHandle(C, c, a);
    };
    I.useInsertionEffect = function(C, c) {
      return P.H.useInsertionEffect(C, c);
    };
    I.useLayoutEffect = function(C, c) {
      return P.H.useLayoutEffect(C, c);
    };
    I.useMemo = function(C, c) {
      return P.H.useMemo(C, c);
    };
    I.useOptimistic = function(C, c) {
      return P.H.useOptimistic(C, c);
    };
    I.useReducer = function(C, c, a) {
      return P.H.useReducer(C, c, a);
    };
    I.useRef = function(C) {
      return P.H.useRef(C);
    };
    I.useState = function(C) {
      return P.H.useState(C);
    };
    I.useSyncExternalStore = function(C, c, a) {
      return P.H.useSyncExternalStore(C, c, a);
    };
    I.useTransition = function() {
      return P.H.useTransition();
    };
    I.version = "19.2.8";
  });
  var u2 = L2((FM, fC) => {
    "use strict";
    fC.exports = dC();
  });
  var mC = L2((a1) => {
    "use strict";
    function t8(C, c) {
      var a = C.length;
      C.push(c);
      C: for (; 0 < a; ) {
        var l = a - 1 >>> 1, t = C[l];
        if (0 < i6(t, c)) C[l] = c, C[a] = t, a = l;
        else break C;
      }
    }
    function N2(C) {
      return C.length === 0 ? null : C[0];
    }
    function d6(C) {
      if (C.length === 0) return null;
      var c = C[0], a = C.pop();
      if (a !== c) {
        C[0] = a;
        C: for (var l = 0, t = C.length, i = t >>> 1; l < i; ) {
          var e = 2 * (l + 1) - 1, d = C[e], f = e + 1, M = C[f];
          if (0 > i6(d, a)) f < t && 0 > i6(M, d) ? (C[l] = M, C[f] = a, l = f) : (C[l] = d, C[e] = a, l = e);
          else if (f < t && 0 > i6(M, a)) C[l] = M, C[f] = a, l = f;
          else break C;
        }
      }
      return c;
    }
    function i6(C, c) {
      var a = C.sortIndex - c.sortIndex;
      return a !== 0 ? a : C.id - c.id;
    }
    a1.unstable_now = void 0;
    typeof performance == "object" && typeof performance.now == "function" ? (MC = performance, a1.unstable_now = function() {
      return MC.now();
    }) : (c8 = Date, pC = c8.now(), a1.unstable_now = function() {
      return c8.now() - pC;
    });
    var MC, c8, pC, T2 = [], F2 = [], me = 1, c2 = null, D1 = 3, i8 = false, V4 = false, K4 = false, e8 = false, oC = typeof setTimeout == "function" ? setTimeout : null, uC = typeof clearTimeout == "function" ? clearTimeout : null, nC = typeof setImmediate < "u" ? setImmediate : null;
    function e6(C) {
      for (var c = N2(F2); c !== null; ) {
        if (c.callback === null) d6(F2);
        else if (c.startTime <= C) d6(F2), c.sortIndex = c.expirationTime, t8(T2, c);
        else break;
        c = N2(F2);
      }
    }
    function d8(C) {
      if (K4 = false, e6(C), !V4) if (N2(T2) !== null) V4 = true, $3 || ($3 = true, F3());
      else {
        var c = N2(F2);
        c !== null && f8(d8, c.startTime - C);
      }
    }
    var $3 = false, P4 = -1, sC = 5, zC = -1;
    function rC() {
      return e8 ? true : !(a1.unstable_now() - zC < sC);
    }
    function a8() {
      if (e8 = false, $3) {
        var C = a1.unstable_now();
        zC = C;
        var c = true;
        try {
          C: {
            V4 = false, K4 && (K4 = false, uC(P4), P4 = -1), i8 = true;
            var a = D1;
            try {
              c: {
                for (e6(C), c2 = N2(T2); c2 !== null && !(c2.expirationTime > C && rC()); ) {
                  var l = c2.callback;
                  if (typeof l == "function") {
                    c2.callback = null, D1 = c2.priorityLevel;
                    var t = l(c2.expirationTime <= C);
                    if (C = a1.unstable_now(), typeof t == "function") {
                      c2.callback = t, e6(C), c = true;
                      break c;
                    }
                    c2 === N2(T2) && d6(T2), e6(C);
                  } else d6(T2);
                  c2 = N2(T2);
                }
                if (c2 !== null) c = true;
                else {
                  var i = N2(F2);
                  i !== null && f8(d8, i.startTime - C), c = false;
                }
              }
              break C;
            } finally {
              c2 = null, D1 = a, i8 = false;
            }
            c = void 0;
          }
        } finally {
          c ? F3() : $3 = false;
        }
      }
    }
    var F3;
    typeof nC == "function" ? F3 = function() {
      nC(a8);
    } : typeof MessageChannel < "u" ? (l8 = new MessageChannel(), hC = l8.port2, l8.port1.onmessage = a8, F3 = function() {
      hC.postMessage(null);
    }) : F3 = function() {
      oC(a8, 0);
    };
    var l8, hC;
    function f8(C, c) {
      P4 = oC(function() {
        C(a1.unstable_now());
      }, c);
    }
    a1.unstable_IdlePriority = 5;
    a1.unstable_ImmediatePriority = 1;
    a1.unstable_LowPriority = 4;
    a1.unstable_NormalPriority = 3;
    a1.unstable_Profiling = null;
    a1.unstable_UserBlockingPriority = 2;
    a1.unstable_cancelCallback = function(C) {
      C.callback = null;
    };
    a1.unstable_forceFrameRate = function(C) {
      0 > C || 125 < C ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : sC = 0 < C ? Math.floor(1e3 / C) : 5;
    };
    a1.unstable_getCurrentPriorityLevel = function() {
      return D1;
    };
    a1.unstable_next = function(C) {
      switch (D1) {
        case 1:
        case 2:
        case 3:
          var c = 3;
          break;
        default:
          c = D1;
      }
      var a = D1;
      D1 = c;
      try {
        return C();
      } finally {
        D1 = a;
      }
    };
    a1.unstable_requestPaint = function() {
      e8 = true;
    };
    a1.unstable_runWithPriority = function(C, c) {
      switch (C) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          C = 3;
      }
      var a = D1;
      D1 = C;
      try {
        return c();
      } finally {
        D1 = a;
      }
    };
    a1.unstable_scheduleCallback = function(C, c, a) {
      var l = a1.unstable_now();
      switch (typeof a == "object" && a !== null ? (a = a.delay, a = typeof a == "number" && 0 < a ? l + a : l) : a = l, C) {
        case 1:
          var t = -1;
          break;
        case 2:
          t = 250;
          break;
        case 5:
          t = 1073741823;
          break;
        case 4:
          t = 1e4;
          break;
        default:
          t = 5e3;
      }
      return t = a + t, C = { id: me++, callback: c, priorityLevel: C, startTime: a, expirationTime: t, sortIndex: -1 }, a > l ? (C.sortIndex = a, t8(F2, C), N2(T2) === null && C === N2(F2) && (K4 ? (uC(P4), P4 = -1) : K4 = true, f8(d8, a - l))) : (C.sortIndex = t, t8(T2, C), V4 || i8 || (V4 = true, $3 || ($3 = true, F3()))), C;
    };
    a1.unstable_shouldYield = rC;
    a1.unstable_wrapCallback = function(C) {
      var c = D1;
      return function() {
        var a = D1;
        D1 = c;
        try {
          return C.apply(this, arguments);
        } finally {
          D1 = a;
        }
      };
    };
  });
  var gC = L2((Cp, bC) => {
    "use strict";
    bC.exports = mC();
  });
  var NC = L2((T1) => {
    "use strict";
    var be = u2();
    function LC(C) {
      var c = "https://react.dev/errors/" + C;
      if (1 < arguments.length) {
        c += "?args[]=" + encodeURIComponent(arguments[1]);
        for (var a = 2; a < arguments.length; a++) c += "&args[]=" + encodeURIComponent(arguments[a]);
      }
      return "Minified React error #" + C + "; visit " + c + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
    }
    function $2() {
    }
    var Z1 = { d: { f: $2, r: function() {
      throw Error(LC(522));
    }, D: $2, C: $2, L: $2, m: $2, X: $2, S: $2, M: $2 }, p: 0, findDOMNode: null }, ge = /* @__PURE__ */ Symbol.for("react.portal");
    function Le(C, c, a) {
      var l = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
      return { $$typeof: ge, key: l == null ? null : "" + l, children: C, containerInfo: c, implementation: a };
    }
    var F4 = be.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
    function f6(C, c) {
      if (C === "font") return "";
      if (typeof c == "string") return c === "use-credentials" ? c : "";
    }
    T1.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = Z1;
    T1.createPortal = function(C, c) {
      var a = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!c || c.nodeType !== 1 && c.nodeType !== 9 && c.nodeType !== 11) throw Error(LC(299));
      return Le(C, c, null, a);
    };
    T1.flushSync = function(C) {
      var c = F4.T, a = Z1.p;
      try {
        if (F4.T = null, Z1.p = 2, C) return C();
      } finally {
        F4.T = c, Z1.p = a, Z1.d.f();
      }
    };
    T1.preconnect = function(C, c) {
      typeof C == "string" && (c ? (c = c.crossOrigin, c = typeof c == "string" ? c === "use-credentials" ? c : "" : void 0) : c = null, Z1.d.C(C, c));
    };
    T1.prefetchDNS = function(C) {
      typeof C == "string" && Z1.d.D(C);
    };
    T1.preinit = function(C, c) {
      if (typeof C == "string" && c && typeof c.as == "string") {
        var a = c.as, l = f6(a, c.crossOrigin), t = typeof c.integrity == "string" ? c.integrity : void 0, i = typeof c.fetchPriority == "string" ? c.fetchPriority : void 0;
        a === "style" ? Z1.d.S(C, typeof c.precedence == "string" ? c.precedence : void 0, { crossOrigin: l, integrity: t, fetchPriority: i }) : a === "script" && Z1.d.X(C, { crossOrigin: l, integrity: t, fetchPriority: i, nonce: typeof c.nonce == "string" ? c.nonce : void 0 });
      }
    };
    T1.preinitModule = function(C, c) {
      if (typeof C == "string") if (typeof c == "object" && c !== null) {
        if (c.as == null || c.as === "script") {
          var a = f6(c.as, c.crossOrigin);
          Z1.d.M(C, { crossOrigin: a, integrity: typeof c.integrity == "string" ? c.integrity : void 0, nonce: typeof c.nonce == "string" ? c.nonce : void 0 });
        }
      } else c == null && Z1.d.M(C);
    };
    T1.preload = function(C, c) {
      if (typeof C == "string" && typeof c == "object" && c !== null && typeof c.as == "string") {
        var a = c.as, l = f6(a, c.crossOrigin);
        Z1.d.L(C, a, { crossOrigin: l, integrity: typeof c.integrity == "string" ? c.integrity : void 0, nonce: typeof c.nonce == "string" ? c.nonce : void 0, type: typeof c.type == "string" ? c.type : void 0, fetchPriority: typeof c.fetchPriority == "string" ? c.fetchPriority : void 0, referrerPolicy: typeof c.referrerPolicy == "string" ? c.referrerPolicy : void 0, imageSrcSet: typeof c.imageSrcSet == "string" ? c.imageSrcSet : void 0, imageSizes: typeof c.imageSizes == "string" ? c.imageSizes : void 0, media: typeof c.media == "string" ? c.media : void 0 });
      }
    };
    T1.preloadModule = function(C, c) {
      if (typeof C == "string") if (c) {
        var a = f6(c.as, c.crossOrigin);
        Z1.d.m(C, { as: typeof c.as == "string" && c.as !== "script" ? c.as : void 0, crossOrigin: a, integrity: typeof c.integrity == "string" ? c.integrity : void 0 });
      } else Z1.d.m(C);
    };
    T1.requestFormReset = function(C) {
      Z1.d.r(C);
    };
    T1.unstable_batchedUpdates = function(C, c) {
      return C(c);
    };
    T1.useFormState = function(C, c, a) {
      return F4.H.useFormState(C, c, a);
    };
    T1.useFormStatus = function() {
      return F4.H.useHostTransitionStatus();
    };
    T1.version = "19.2.8";
  });
  var jC = L2((ap, AC) => {
    "use strict";
    function yC() {
      if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function")) try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(yC);
      } catch (C) {
        console.error(C);
      }
    }
    yC(), AC.exports = NC();
  });
  var Ut = L2((O7) => {
    "use strict";
    var s1 = gC(), Pc = u2(), Ne = jC();
    function m(C) {
      var c = "https://react.dev/errors/" + C;
      if (1 < arguments.length) {
        c += "?args[]=" + encodeURIComponent(arguments[1]);
        for (var a = 2; a < arguments.length; a++) c += "&args[]=" + encodeURIComponent(arguments[a]);
      }
      return "Minified React error #" + C + "; visit " + c + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
    }
    function Fc(C) {
      return !(!C || C.nodeType !== 1 && C.nodeType !== 9 && C.nodeType !== 11);
    }
    function k5(C) {
      var c = C, a = C;
      if (C.alternate) for (; c.return; ) c = c.return;
      else {
        C = c;
        do
          c = C, (c.flags & 4098) !== 0 && (a = c.return), C = c.return;
        while (C);
      }
      return c.tag === 3 ? a : null;
    }
    function $c(C) {
      if (C.tag === 13) {
        var c = C.memoizedState;
        if (c === null && (C = C.alternate, C !== null && (c = C.memoizedState)), c !== null) return c.dehydrated;
      }
      return null;
    }
    function Ca(C) {
      if (C.tag === 31) {
        var c = C.memoizedState;
        if (c === null && (C = C.alternate, C !== null && (c = C.memoizedState)), c !== null) return c.dehydrated;
      }
      return null;
    }
    function DC(C) {
      if (k5(C) !== C) throw Error(m(188));
    }
    function ye(C) {
      var c = C.alternate;
      if (!c) {
        if (c = k5(C), c === null) throw Error(m(188));
        return c !== C ? null : C;
      }
      for (var a = C, l = c; ; ) {
        var t = a.return;
        if (t === null) break;
        var i = t.alternate;
        if (i === null) {
          if (l = t.return, l !== null) {
            a = l;
            continue;
          }
          break;
        }
        if (t.child === i.child) {
          for (i = t.child; i; ) {
            if (i === a) return DC(t), C;
            if (i === l) return DC(t), c;
            i = i.sibling;
          }
          throw Error(m(188));
        }
        if (a.return !== l.return) a = t, l = i;
        else {
          for (var e = false, d = t.child; d; ) {
            if (d === a) {
              e = true, a = t, l = i;
              break;
            }
            if (d === l) {
              e = true, l = t, a = i;
              break;
            }
            d = d.sibling;
          }
          if (!e) {
            for (d = i.child; d; ) {
              if (d === a) {
                e = true, a = i, l = t;
                break;
              }
              if (d === l) {
                e = true, l = i, a = t;
                break;
              }
              d = d.sibling;
            }
            if (!e) throw Error(m(189));
          }
        }
        if (a.alternate !== l) throw Error(m(190));
      }
      if (a.tag !== 3) throw Error(m(188));
      return a.stateNode.current === a ? C : c;
    }
    function ca(C) {
      var c = C.tag;
      if (c === 5 || c === 26 || c === 27 || c === 6) return C;
      for (C = C.child; C !== null; ) {
        if (c = ca(C), c !== null) return c;
        C = C.sibling;
      }
      return null;
    }
    var C1 = Object.assign, Ae = /* @__PURE__ */ Symbol.for("react.element"), M6 = /* @__PURE__ */ Symbol.for("react.transitional.element"), e5 = /* @__PURE__ */ Symbol.for("react.portal"), i4 = /* @__PURE__ */ Symbol.for("react.fragment"), aa = /* @__PURE__ */ Symbol.for("react.strict_mode"), B8 = /* @__PURE__ */ Symbol.for("react.profiler"), la = /* @__PURE__ */ Symbol.for("react.consumer"), U2 = /* @__PURE__ */ Symbol.for("react.context"), U9 = /* @__PURE__ */ Symbol.for("react.forward_ref"), R8 = /* @__PURE__ */ Symbol.for("react.suspense"), _8 = /* @__PURE__ */ Symbol.for("react.suspense_list"), k9 = /* @__PURE__ */ Symbol.for("react.memo"), C3 = /* @__PURE__ */ Symbol.for("react.lazy"), q8 = /* @__PURE__ */ Symbol.for("react.activity"), je = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), IC = Symbol.iterator;
    function $4(C) {
      return C === null || typeof C != "object" ? null : (C = IC && C[IC] || C["@@iterator"], typeof C == "function" ? C : null);
    }
    var De = /* @__PURE__ */ Symbol.for("react.client.reference");
    function J8(C) {
      if (C == null) return null;
      if (typeof C == "function") return C.$$typeof === De ? null : C.displayName || C.name || null;
      if (typeof C == "string") return C;
      switch (C) {
        case i4:
          return "Fragment";
        case B8:
          return "Profiler";
        case aa:
          return "StrictMode";
        case R8:
          return "Suspense";
        case _8:
          return "SuspenseList";
        case q8:
          return "Activity";
      }
      if (typeof C == "object") switch (C.$$typeof) {
        case e5:
          return "Portal";
        case U2:
          return C.displayName || "Context";
        case la:
          return (C._context.displayName || "Context") + ".Consumer";
        case U9:
          var c = C.render;
          return C = C.displayName, C || (C = c.displayName || c.name || "", C = C !== "" ? "ForwardRef(" + C + ")" : "ForwardRef"), C;
        case k9:
          return c = C.displayName || null, c !== null ? c : J8(C.type) || "Memo";
        case C3:
          c = C._payload, C = C._init;
          try {
            return J8(C(c));
          } catch {
          }
      }
      return null;
    }
    var d5 = Array.isArray, j = Pc.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, B = Ne.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, O3 = { pending: false, data: null, method: null, action: null }, W8 = [], e4 = -1;
    function I2(C) {
      return { current: C };
    }
    function b1(C) {
      0 > e4 || (C.current = W8[e4], W8[e4] = null, e4--);
    }
    function K(C, c) {
      e4++, W8[e4] = C.current, C.current = c;
    }
    var D2 = I2(null), A5 = I2(null), n3 = I2(null), B6 = I2(null);
    function R6(C, c) {
      switch (K(n3, c), K(A5, C), K(D2, null), c.nodeType) {
        case 9:
        case 11:
          C = (C = c.documentElement) && (C = C.namespaceURI) ? Sc(C) : 0;
          break;
        default:
          if (C = c.tagName, c = c.namespaceURI) c = Sc(c), C = yt(c, C);
          else switch (C) {
            case "svg":
              C = 1;
              break;
            case "math":
              C = 2;
              break;
            default:
              C = 0;
          }
      }
      b1(D2), K(D2, C);
    }
    function A4() {
      b1(D2), b1(A5), b1(n3);
    }
    function X8(C) {
      C.memoizedState !== null && K(B6, C);
      var c = D2.current, a = yt(c, C.type);
      c !== a && (K(A5, C), K(D2, a));
    }
    function _6(C) {
      A5.current === C && (b1(D2), b1(A5)), B6.current === C && (b1(B6), E5._currentValue = O3);
    }
    var M8, ZC;
    function T3(C) {
      if (M8 === void 0) try {
        throw Error();
      } catch (a) {
        var c = a.stack.trim().match(/\n( *(at )?)/);
        M8 = c && c[1] || "", ZC = -1 < a.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < a.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
      return `
` + M8 + C + ZC;
    }
    var p8 = false;
    function n8(C, c) {
      if (!C || p8) return "";
      p8 = true;
      var a = Error.prepareStackTrace;
      Error.prepareStackTrace = void 0;
      try {
        var l = { DetermineComponentFrameRoot: function() {
          try {
            if (c) {
              var z = function() {
                throw Error();
              };
              if (Object.defineProperty(z.prototype, "props", { set: function() {
                throw Error();
              } }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(z, []);
                } catch (u) {
                  var h = u;
                }
                Reflect.construct(C, [], z);
              } else {
                try {
                  z.call();
                } catch (u) {
                  h = u;
                }
                C.call(z.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (u) {
                h = u;
              }
              (z = C()) && typeof z.catch == "function" && z.catch(function() {
              });
            }
          } catch (u) {
            if (u && h && typeof u.stack == "string") return [u.stack, h.stack];
          }
          return [null, null];
        } };
        l.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
        var t = Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot, "name");
        t && t.configurable && Object.defineProperty(l.DetermineComponentFrameRoot, "name", { value: "DetermineComponentFrameRoot" });
        var i = l.DetermineComponentFrameRoot(), e = i[0], d = i[1];
        if (e && d) {
          var f = e.split(`
`), M = d.split(`
`);
          for (t = l = 0; l < f.length && !f[l].includes("DetermineComponentFrameRoot"); ) l++;
          for (; t < M.length && !M[t].includes("DetermineComponentFrameRoot"); ) t++;
          if (l === f.length || t === M.length) for (l = f.length - 1, t = M.length - 1; 1 <= l && 0 <= t && f[l] !== M[t]; ) t--;
          for (; 1 <= l && 0 <= t; l--, t--) if (f[l] !== M[t]) {
            if (l !== 1 || t !== 1) do
              if (l--, t--, 0 > t || f[l] !== M[t]) {
                var o = `
` + f[l].replace(" at new ", " at ");
                return C.displayName && o.includes("<anonymous>") && (o = o.replace("<anonymous>", C.displayName)), o;
              }
            while (1 <= l && 0 <= t);
            break;
          }
        }
      } finally {
        p8 = false, Error.prepareStackTrace = a;
      }
      return (a = C ? C.displayName || C.name : "") ? T3(a) : "";
    }
    function Ie(C, c) {
      switch (C.tag) {
        case 26:
        case 27:
        case 5:
          return T3(C.type);
        case 16:
          return T3("Lazy");
        case 13:
          return C.child !== c && c !== null ? T3("Suspense Fallback") : T3("Suspense");
        case 19:
          return T3("SuspenseList");
        case 0:
        case 15:
          return n8(C.type, false);
        case 11:
          return n8(C.type.render, false);
        case 1:
          return n8(C.type, true);
        case 31:
          return T3("Activity");
        default:
          return "";
      }
    }
    function TC(C) {
      try {
        var c = "", a = null;
        do
          c += Ie(C, a), a = C, C = C.return;
        while (C);
        return c;
      } catch (l) {
        return `
Error generating stack: ` + l.message + `
` + l.stack;
      }
    }
    var V8 = Object.prototype.hasOwnProperty, Q9 = s1.unstable_scheduleCallback, h8 = s1.unstable_cancelCallback, Ze = s1.unstable_shouldYield, Te = s1.unstable_requestPaint, J1 = s1.unstable_now, xe = s1.unstable_getCurrentPriorityLevel, ta = s1.unstable_ImmediatePriority, ia = s1.unstable_UserBlockingPriority, q6 = s1.unstable_NormalPriority, ve = s1.unstable_LowPriority, ea = s1.unstable_IdlePriority, we = s1.log, Oe = s1.unstable_setDisableYieldValue, Q5 = null, W1 = null;
    function e3(C) {
      if (typeof we == "function" && Oe(C), W1 && typeof W1.setStrictMode == "function") try {
        W1.setStrictMode(Q5, C);
      } catch {
      }
    }
    var X1 = Math.clz32 ? Math.clz32 : Ye, Se = Math.log, Ee = Math.LN2;
    function Ye(C) {
      return C >>>= 0, C === 0 ? 32 : 31 - (Se(C) / Ee | 0) | 0;
    }
    var p6 = 256, n6 = 262144, h6 = 4194304;
    function x3(C) {
      var c = C & 42;
      if (c !== 0) return c;
      switch (C & -C) {
        case 1:
          return 1;
        case 2:
          return 2;
        case 4:
          return 4;
        case 8:
          return 8;
        case 16:
          return 16;
        case 32:
          return 32;
        case 64:
          return 64;
        case 128:
          return 128;
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
          return C & 261888;
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
          return C & 3932160;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          return C & 62914560;
        case 67108864:
          return 67108864;
        case 134217728:
          return 134217728;
        case 268435456:
          return 268435456;
        case 536870912:
          return 536870912;
        case 1073741824:
          return 0;
        default:
          return C;
      }
    }
    function r7(C, c, a) {
      var l = C.pendingLanes;
      if (l === 0) return 0;
      var t = 0, i = C.suspendedLanes, e = C.pingedLanes;
      C = C.warmLanes;
      var d = l & 134217727;
      return d !== 0 ? (l = d & ~i, l !== 0 ? t = x3(l) : (e &= d, e !== 0 ? t = x3(e) : a || (a = d & ~C, a !== 0 && (t = x3(a))))) : (d = l & ~i, d !== 0 ? t = x3(d) : e !== 0 ? t = x3(e) : a || (a = l & ~C, a !== 0 && (t = x3(a)))), t === 0 ? 0 : c !== 0 && c !== t && (c & i) === 0 && (i = t & -t, a = c & -c, i >= a || i === 32 && (a & 4194048) !== 0) ? c : t;
    }
    function H5(C, c) {
      return (C.pendingLanes & ~(C.suspendedLanes & ~C.pingedLanes) & c) === 0;
    }
    function Ue(C, c) {
      switch (C) {
        case 1:
        case 2:
        case 4:
        case 8:
        case 64:
          return c + 250;
        case 16:
        case 32:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
          return c + 5e3;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          return -1;
        case 67108864:
        case 134217728:
        case 268435456:
        case 536870912:
        case 1073741824:
          return -1;
        default:
          return -1;
      }
    }
    function da() {
      var C = h6;
      return h6 <<= 1, (h6 & 62914560) === 0 && (h6 = 4194304), C;
    }
    function o8(C) {
      for (var c = [], a = 0; 31 > a; a++) c.push(C);
      return c;
    }
    function G5(C, c) {
      C.pendingLanes |= c, c !== 268435456 && (C.suspendedLanes = 0, C.pingedLanes = 0, C.warmLanes = 0);
    }
    function ke(C, c, a, l, t, i) {
      var e = C.pendingLanes;
      C.pendingLanes = a, C.suspendedLanes = 0, C.pingedLanes = 0, C.warmLanes = 0, C.expiredLanes &= a, C.entangledLanes &= a, C.errorRecoveryDisabledLanes &= a, C.shellSuspendCounter = 0;
      var d = C.entanglements, f = C.expirationTimes, M = C.hiddenUpdates;
      for (a = e & ~a; 0 < a; ) {
        var o = 31 - X1(a), z = 1 << o;
        d[o] = 0, f[o] = -1;
        var h = M[o];
        if (h !== null) for (M[o] = null, o = 0; o < h.length; o++) {
          var u = h[o];
          u !== null && (u.lane &= -536870913);
        }
        a &= ~z;
      }
      l !== 0 && fa(C, l, 0), i !== 0 && t === 0 && C.tag !== 0 && (C.suspendedLanes |= i & ~(e & ~c));
    }
    function fa(C, c, a) {
      C.pendingLanes |= c, C.suspendedLanes &= ~c;
      var l = 31 - X1(c);
      C.entangledLanes |= c, C.entanglements[l] = C.entanglements[l] | 1073741824 | a & 261930;
    }
    function Ma(C, c) {
      var a = C.entangledLanes |= c;
      for (C = C.entanglements; a; ) {
        var l = 31 - X1(a), t = 1 << l;
        t & c | C[l] & c && (C[l] |= c), a &= ~t;
      }
    }
    function pa(C, c) {
      var a = c & -c;
      return a = (a & 42) !== 0 ? 1 : H9(a), (a & (C.suspendedLanes | c)) !== 0 ? 0 : a;
    }
    function H9(C) {
      switch (C) {
        case 2:
          C = 1;
          break;
        case 8:
          C = 4;
          break;
        case 32:
          C = 16;
          break;
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          C = 128;
          break;
        case 268435456:
          C = 134217728;
          break;
        default:
          C = 0;
      }
      return C;
    }
    function G9(C) {
      return C &= -C, 2 < C ? 8 < C ? (C & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
    }
    function na() {
      var C = B.p;
      return C !== 0 ? C : (C = window.event, C === void 0 ? 32 : St(C.type));
    }
    function xC(C, c) {
      var a = B.p;
      try {
        return B.p = C, c();
      } finally {
        B.p = a;
      }
    }
    var A3 = Math.random().toString(36).slice(2), L1 = "__reactFiber$" + A3, k1 = "__reactProps$" + A3, E4 = "__reactContainer$" + A3, K8 = "__reactEvents$" + A3, Qe = "__reactListeners$" + A3, He = "__reactHandles$" + A3, vC = "__reactResources$" + A3, B5 = "__reactMarker$" + A3;
    function B9(C) {
      delete C[L1], delete C[k1], delete C[K8], delete C[Qe], delete C[He];
    }
    function d4(C) {
      var c = C[L1];
      if (c) return c;
      for (var a = C.parentNode; a; ) {
        if (c = a[E4] || a[L1]) {
          if (a = c.alternate, c.child !== null || a !== null && a.child !== null) for (C = Qc(C); C !== null; ) {
            if (a = C[L1]) return a;
            C = Qc(C);
          }
          return c;
        }
        C = a, a = C.parentNode;
      }
      return null;
    }
    function Y4(C) {
      if (C = C[L1] || C[E4]) {
        var c = C.tag;
        if (c === 5 || c === 6 || c === 13 || c === 31 || c === 26 || c === 27 || c === 3) return C;
      }
      return null;
    }
    function f5(C) {
      var c = C.tag;
      if (c === 5 || c === 26 || c === 27 || c === 6) return C.stateNode;
      throw Error(m(33));
    }
    function r4(C) {
      var c = C[vC];
      return c || (c = C[vC] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), c;
    }
    function m1(C) {
      C[B5] = true;
    }
    var ha = /* @__PURE__ */ new Set(), oa = {};
    function R3(C, c) {
      j4(C, c), j4(C + "Capture", c);
    }
    function j4(C, c) {
      for (oa[C] = c, C = 0; C < c.length; C++) ha.add(c[C]);
    }
    var Ge = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), wC = {}, OC = {};
    function Be(C) {
      return V8.call(OC, C) ? true : V8.call(wC, C) ? false : Ge.test(C) ? OC[C] = true : (wC[C] = true, false);
    }
    function I6(C, c, a) {
      if (Be(c)) if (a === null) C.removeAttribute(c);
      else {
        switch (typeof a) {
          case "undefined":
          case "function":
          case "symbol":
            C.removeAttribute(c);
            return;
          case "boolean":
            var l = c.toLowerCase().slice(0, 5);
            if (l !== "data-" && l !== "aria-") {
              C.removeAttribute(c);
              return;
            }
        }
        C.setAttribute(c, "" + a);
      }
    }
    function o6(C, c, a) {
      if (a === null) C.removeAttribute(c);
      else {
        switch (typeof a) {
          case "undefined":
          case "function":
          case "symbol":
          case "boolean":
            C.removeAttribute(c);
            return;
        }
        C.setAttribute(c, "" + a);
      }
    }
    function x2(C, c, a, l) {
      if (l === null) C.removeAttribute(a);
      else {
        switch (typeof l) {
          case "undefined":
          case "function":
          case "symbol":
          case "boolean":
            C.removeAttribute(a);
            return;
        }
        C.setAttributeNS(c, a, "" + l);
      }
    }
    function l2(C) {
      switch (typeof C) {
        case "bigint":
        case "boolean":
        case "number":
        case "string":
        case "undefined":
          return C;
        case "object":
          return C;
        default:
          return "";
      }
    }
    function ua(C) {
      var c = C.type;
      return (C = C.nodeName) && C.toLowerCase() === "input" && (c === "checkbox" || c === "radio");
    }
    function Re(C, c, a) {
      var l = Object.getOwnPropertyDescriptor(C.constructor.prototype, c);
      if (!C.hasOwnProperty(c) && typeof l < "u" && typeof l.get == "function" && typeof l.set == "function") {
        var t = l.get, i = l.set;
        return Object.defineProperty(C, c, { configurable: true, get: function() {
          return t.call(this);
        }, set: function(e) {
          a = "" + e, i.call(this, e);
        } }), Object.defineProperty(C, c, { enumerable: l.enumerable }), { getValue: function() {
          return a;
        }, setValue: function(e) {
          a = "" + e;
        }, stopTracking: function() {
          C._valueTracker = null, delete C[c];
        } };
      }
    }
    function P8(C) {
      if (!C._valueTracker) {
        var c = ua(C) ? "checked" : "value";
        C._valueTracker = Re(C, c, "" + C[c]);
      }
    }
    function sa(C) {
      if (!C) return false;
      var c = C._valueTracker;
      if (!c) return true;
      var a = c.getValue(), l = "";
      return C && (l = ua(C) ? C.checked ? "true" : "false" : C.value), C = l, C !== a ? (c.setValue(C), true) : false;
    }
    function J6(C) {
      if (C = C || (typeof document < "u" ? document : void 0), typeof C > "u") return null;
      try {
        return C.activeElement || C.body;
      } catch {
        return C.body;
      }
    }
    var _e = /[\n"\\]/g;
    function e2(C) {
      return C.replace(_e, function(c) {
        return "\\" + c.charCodeAt(0).toString(16) + " ";
      });
    }
    function F8(C, c, a, l, t, i, e, d) {
      C.name = "", e != null && typeof e != "function" && typeof e != "symbol" && typeof e != "boolean" ? C.type = e : C.removeAttribute("type"), c != null ? e === "number" ? (c === 0 && C.value === "" || C.value != c) && (C.value = "" + l2(c)) : C.value !== "" + l2(c) && (C.value = "" + l2(c)) : e !== "submit" && e !== "reset" || C.removeAttribute("value"), c != null ? $8(C, e, l2(c)) : a != null ? $8(C, e, l2(a)) : l != null && C.removeAttribute("value"), t == null && i != null && (C.defaultChecked = !!i), t != null && (C.checked = t && typeof t != "function" && typeof t != "symbol"), d != null && typeof d != "function" && typeof d != "symbol" && typeof d != "boolean" ? C.name = "" + l2(d) : C.removeAttribute("name");
    }
    function za(C, c, a, l, t, i, e, d) {
      if (i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (C.type = i), c != null || a != null) {
        if (!(i !== "submit" && i !== "reset" || c != null)) {
          P8(C);
          return;
        }
        a = a != null ? "" + l2(a) : "", c = c != null ? "" + l2(c) : a, d || c === C.value || (C.value = c), C.defaultValue = c;
      }
      l = l ?? t, l = typeof l != "function" && typeof l != "symbol" && !!l, C.checked = d ? C.checked : !!l, C.defaultChecked = !!l, e != null && typeof e != "function" && typeof e != "symbol" && typeof e != "boolean" && (C.name = e), P8(C);
    }
    function $8(C, c, a) {
      c === "number" && J6(C.ownerDocument) === C || C.defaultValue === "" + a || (C.defaultValue = "" + a);
    }
    function m4(C, c, a, l) {
      if (C = C.options, c) {
        c = {};
        for (var t = 0; t < a.length; t++) c["$" + a[t]] = true;
        for (a = 0; a < C.length; a++) t = c.hasOwnProperty("$" + C[a].value), C[a].selected !== t && (C[a].selected = t), t && l && (C[a].defaultSelected = true);
      } else {
        for (a = "" + l2(a), c = null, t = 0; t < C.length; t++) {
          if (C[t].value === a) {
            C[t].selected = true, l && (C[t].defaultSelected = true);
            return;
          }
          c !== null || C[t].disabled || (c = C[t]);
        }
        c !== null && (c.selected = true);
      }
    }
    function ra(C, c, a) {
      if (c != null && (c = "" + l2(c), c !== C.value && (C.value = c), a == null)) {
        C.defaultValue !== c && (C.defaultValue = c);
        return;
      }
      C.defaultValue = a != null ? "" + l2(a) : "";
    }
    function ma(C, c, a, l) {
      if (c == null) {
        if (l != null) {
          if (a != null) throw Error(m(92));
          if (d5(l)) {
            if (1 < l.length) throw Error(m(93));
            l = l[0];
          }
          a = l;
        }
        a == null && (a = ""), c = a;
      }
      a = l2(c), C.defaultValue = a, l = C.textContent, l === a && l !== "" && l !== null && (C.value = l), P8(C);
    }
    function D4(C, c) {
      if (c) {
        var a = C.firstChild;
        if (a && a === C.lastChild && a.nodeType === 3) {
          a.nodeValue = c;
          return;
        }
      }
      C.textContent = c;
    }
    var qe = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
    function SC(C, c, a) {
      var l = c.indexOf("--") === 0;
      a == null || typeof a == "boolean" || a === "" ? l ? C.setProperty(c, "") : c === "float" ? C.cssFloat = "" : C[c] = "" : l ? C.setProperty(c, a) : typeof a != "number" || a === 0 || qe.has(c) ? c === "float" ? C.cssFloat = a : C[c] = ("" + a).trim() : C[c] = a + "px";
    }
    function ba(C, c, a) {
      if (c != null && typeof c != "object") throw Error(m(62));
      if (C = C.style, a != null) {
        for (var l in a) !a.hasOwnProperty(l) || c != null && c.hasOwnProperty(l) || (l.indexOf("--") === 0 ? C.setProperty(l, "") : l === "float" ? C.cssFloat = "" : C[l] = "");
        for (var t in c) l = c[t], c.hasOwnProperty(t) && a[t] !== l && SC(C, t, l);
      } else for (var i in c) c.hasOwnProperty(i) && SC(C, i, c[i]);
    }
    function R9(C) {
      if (C.indexOf("-") === -1) return false;
      switch (C) {
        case "annotation-xml":
        case "color-profile":
        case "font-face":
        case "font-face-src":
        case "font-face-uri":
        case "font-face-format":
        case "font-face-name":
        case "missing-glyph":
          return false;
        default:
          return true;
      }
    }
    var Je = /* @__PURE__ */ new Map([["acceptCharset", "accept-charset"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"], ["crossOrigin", "crossorigin"], ["accentHeight", "accent-height"], ["alignmentBaseline", "alignment-baseline"], ["arabicForm", "arabic-form"], ["baselineShift", "baseline-shift"], ["capHeight", "cap-height"], ["clipPath", "clip-path"], ["clipRule", "clip-rule"], ["colorInterpolation", "color-interpolation"], ["colorInterpolationFilters", "color-interpolation-filters"], ["colorProfile", "color-profile"], ["colorRendering", "color-rendering"], ["dominantBaseline", "dominant-baseline"], ["enableBackground", "enable-background"], ["fillOpacity", "fill-opacity"], ["fillRule", "fill-rule"], ["floodColor", "flood-color"], ["floodOpacity", "flood-opacity"], ["fontFamily", "font-family"], ["fontSize", "font-size"], ["fontSizeAdjust", "font-size-adjust"], ["fontStretch", "font-stretch"], ["fontStyle", "font-style"], ["fontVariant", "font-variant"], ["fontWeight", "font-weight"], ["glyphName", "glyph-name"], ["glyphOrientationHorizontal", "glyph-orientation-horizontal"], ["glyphOrientationVertical", "glyph-orientation-vertical"], ["horizAdvX", "horiz-adv-x"], ["horizOriginX", "horiz-origin-x"], ["imageRendering", "image-rendering"], ["letterSpacing", "letter-spacing"], ["lightingColor", "lighting-color"], ["markerEnd", "marker-end"], ["markerMid", "marker-mid"], ["markerStart", "marker-start"], ["overlinePosition", "overline-position"], ["overlineThickness", "overline-thickness"], ["paintOrder", "paint-order"], ["panose-1", "panose-1"], ["pointerEvents", "pointer-events"], ["renderingIntent", "rendering-intent"], ["shapeRendering", "shape-rendering"], ["stopColor", "stop-color"], ["stopOpacity", "stop-opacity"], ["strikethroughPosition", "strikethrough-position"], ["strikethroughThickness", "strikethrough-thickness"], ["strokeDasharray", "stroke-dasharray"], ["strokeDashoffset", "stroke-dashoffset"], ["strokeLinecap", "stroke-linecap"], ["strokeLinejoin", "stroke-linejoin"], ["strokeMiterlimit", "stroke-miterlimit"], ["strokeOpacity", "stroke-opacity"], ["strokeWidth", "stroke-width"], ["textAnchor", "text-anchor"], ["textDecoration", "text-decoration"], ["textRendering", "text-rendering"], ["transformOrigin", "transform-origin"], ["underlinePosition", "underline-position"], ["underlineThickness", "underline-thickness"], ["unicodeBidi", "unicode-bidi"], ["unicodeRange", "unicode-range"], ["unitsPerEm", "units-per-em"], ["vAlphabetic", "v-alphabetic"], ["vHanging", "v-hanging"], ["vIdeographic", "v-ideographic"], ["vMathematical", "v-mathematical"], ["vectorEffect", "vector-effect"], ["vertAdvY", "vert-adv-y"], ["vertOriginX", "vert-origin-x"], ["vertOriginY", "vert-origin-y"], ["wordSpacing", "word-spacing"], ["writingMode", "writing-mode"], ["xmlnsXlink", "xmlns:xlink"], ["xHeight", "x-height"]]), We = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
    function Z6(C) {
      return We.test("" + C) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : C;
    }
    function k2() {
    }
    var C9 = null;
    function _9(C) {
      return C = C.target || C.srcElement || window, C.correspondingUseElement && (C = C.correspondingUseElement), C.nodeType === 3 ? C.parentNode : C;
    }
    var f4 = null, b4 = null;
    function EC(C) {
      var c = Y4(C);
      if (c && (C = c.stateNode)) {
        var a = C[k1] || null;
        C: switch (C = c.stateNode, c.type) {
          case "input":
            if (F8(C, a.value, a.defaultValue, a.defaultValue, a.checked, a.defaultChecked, a.type, a.name), c = a.name, a.type === "radio" && c != null) {
              for (a = C; a.parentNode; ) a = a.parentNode;
              for (a = a.querySelectorAll('input[name="' + e2("" + c) + '"][type="radio"]'), c = 0; c < a.length; c++) {
                var l = a[c];
                if (l !== C && l.form === C.form) {
                  var t = l[k1] || null;
                  if (!t) throw Error(m(90));
                  F8(l, t.value, t.defaultValue, t.defaultValue, t.checked, t.defaultChecked, t.type, t.name);
                }
              }
              for (c = 0; c < a.length; c++) l = a[c], l.form === C.form && sa(l);
            }
            break C;
          case "textarea":
            ra(C, a.value, a.defaultValue);
            break C;
          case "select":
            c = a.value, c != null && m4(C, !!a.multiple, c, false);
        }
      }
    }
    var u8 = false;
    function ga(C, c, a) {
      if (u8) return C(c, a);
      u8 = true;
      try {
        var l = C(c);
        return l;
      } finally {
        if (u8 = false, (f4 !== null || b4 !== null) && (T7(), f4 && (c = f4, C = b4, b4 = f4 = null, EC(c), C))) for (c = 0; c < C.length; c++) EC(C[c]);
      }
    }
    function j5(C, c) {
      var a = C.stateNode;
      if (a === null) return null;
      var l = a[k1] || null;
      if (l === null) return null;
      a = l[c];
      C: switch (c) {
        case "onClick":
        case "onClickCapture":
        case "onDoubleClick":
        case "onDoubleClickCapture":
        case "onMouseDown":
        case "onMouseDownCapture":
        case "onMouseMove":
        case "onMouseMoveCapture":
        case "onMouseUp":
        case "onMouseUpCapture":
        case "onMouseEnter":
          (l = !l.disabled) || (C = C.type, l = !(C === "button" || C === "input" || C === "select" || C === "textarea")), C = !l;
          break C;
        default:
          C = false;
      }
      if (C) return null;
      if (a && typeof a != "function") throw Error(m(231, c, typeof a));
      return a;
    }
    var R2 = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), c9 = false;
    if (R2) try {
      C4 = {}, Object.defineProperty(C4, "passive", { get: function() {
        c9 = true;
      } }), window.addEventListener("test", C4, C4), window.removeEventListener("test", C4, C4);
    } catch {
      c9 = false;
    }
    var C4, d3 = null, q9 = null, T6 = null;
    function La() {
      if (T6) return T6;
      var C, c = q9, a = c.length, l, t = "value" in d3 ? d3.value : d3.textContent, i = t.length;
      for (C = 0; C < a && c[C] === t[C]; C++) ;
      var e = a - C;
      for (l = 1; l <= e && c[a - l] === t[i - l]; l++) ;
      return T6 = t.slice(C, 1 < l ? 1 - l : void 0);
    }
    function x6(C) {
      var c = C.keyCode;
      return "charCode" in C ? (C = C.charCode, C === 0 && c === 13 && (C = 13)) : C = c, C === 10 && (C = 13), 32 <= C || C === 13 ? C : 0;
    }
    function u6() {
      return true;
    }
    function YC() {
      return false;
    }
    function Q1(C) {
      function c(a, l, t, i, e) {
        this._reactName = a, this._targetInst = t, this.type = l, this.nativeEvent = i, this.target = e, this.currentTarget = null;
        for (var d in C) C.hasOwnProperty(d) && (a = C[d], this[d] = a ? a(i) : i[d]);
        return this.isDefaultPrevented = (i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === false) ? u6 : YC, this.isPropagationStopped = YC, this;
      }
      return C1(c.prototype, { preventDefault: function() {
        this.defaultPrevented = true;
        var a = this.nativeEvent;
        a && (a.preventDefault ? a.preventDefault() : typeof a.returnValue != "unknown" && (a.returnValue = false), this.isDefaultPrevented = u6);
      }, stopPropagation: function() {
        var a = this.nativeEvent;
        a && (a.stopPropagation ? a.stopPropagation() : typeof a.cancelBubble != "unknown" && (a.cancelBubble = true), this.isPropagationStopped = u6);
      }, persist: function() {
      }, isPersistent: u6 }), c;
    }
    var _3 = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(C) {
      return C.timeStamp || Date.now();
    }, defaultPrevented: 0, isTrusted: 0 }, m7 = Q1(_3), R5 = C1({}, _3, { view: 0, detail: 0 }), Xe = Q1(R5), s8, z8, C5, b7 = C1({}, R5, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: J9, button: 0, buttons: 0, relatedTarget: function(C) {
      return C.relatedTarget === void 0 ? C.fromElement === C.srcElement ? C.toElement : C.fromElement : C.relatedTarget;
    }, movementX: function(C) {
      return "movementX" in C ? C.movementX : (C !== C5 && (C5 && C.type === "mousemove" ? (s8 = C.screenX - C5.screenX, z8 = C.screenY - C5.screenY) : z8 = s8 = 0, C5 = C), s8);
    }, movementY: function(C) {
      return "movementY" in C ? C.movementY : z8;
    } }), UC = Q1(b7), Ve = C1({}, b7, { dataTransfer: 0 }), Ke = Q1(Ve), Pe = C1({}, R5, { relatedTarget: 0 }), r8 = Q1(Pe), Fe = C1({}, _3, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), $e = Q1(Fe), Cd = C1({}, _3, { clipboardData: function(C) {
      return "clipboardData" in C ? C.clipboardData : window.clipboardData;
    } }), cd = Q1(Cd), ad = C1({}, _3, { data: 0 }), kC = Q1(ad), ld = { Esc: "Escape", Spacebar: " ", Left: "ArrowLeft", Up: "ArrowUp", Right: "ArrowRight", Down: "ArrowDown", Del: "Delete", Win: "OS", Menu: "ContextMenu", Apps: "ContextMenu", Scroll: "ScrollLock", MozPrintableKey: "Unidentified" }, td = { 8: "Backspace", 9: "Tab", 12: "Clear", 13: "Enter", 16: "Shift", 17: "Control", 18: "Alt", 19: "Pause", 20: "CapsLock", 27: "Escape", 32: " ", 33: "PageUp", 34: "PageDown", 35: "End", 36: "Home", 37: "ArrowLeft", 38: "ArrowUp", 39: "ArrowRight", 40: "ArrowDown", 45: "Insert", 46: "Delete", 112: "F1", 113: "F2", 114: "F3", 115: "F4", 116: "F5", 117: "F6", 118: "F7", 119: "F8", 120: "F9", 121: "F10", 122: "F11", 123: "F12", 144: "NumLock", 145: "ScrollLock", 224: "Meta" }, id = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
    function ed(C) {
      var c = this.nativeEvent;
      return c.getModifierState ? c.getModifierState(C) : (C = id[C]) ? !!c[C] : false;
    }
    function J9() {
      return ed;
    }
    var dd = C1({}, R5, { key: function(C) {
      if (C.key) {
        var c = ld[C.key] || C.key;
        if (c !== "Unidentified") return c;
      }
      return C.type === "keypress" ? (C = x6(C), C === 13 ? "Enter" : String.fromCharCode(C)) : C.type === "keydown" || C.type === "keyup" ? td[C.keyCode] || "Unidentified" : "";
    }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: J9, charCode: function(C) {
      return C.type === "keypress" ? x6(C) : 0;
    }, keyCode: function(C) {
      return C.type === "keydown" || C.type === "keyup" ? C.keyCode : 0;
    }, which: function(C) {
      return C.type === "keypress" ? x6(C) : C.type === "keydown" || C.type === "keyup" ? C.keyCode : 0;
    } }), fd = Q1(dd), Md = C1({}, b7, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), QC = Q1(Md), pd = C1({}, R5, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: J9 }), nd = Q1(pd), hd = C1({}, _3, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), od = Q1(hd), ud = C1({}, b7, { deltaX: function(C) {
      return "deltaX" in C ? C.deltaX : "wheelDeltaX" in C ? -C.wheelDeltaX : 0;
    }, deltaY: function(C) {
      return "deltaY" in C ? C.deltaY : "wheelDeltaY" in C ? -C.wheelDeltaY : "wheelDelta" in C ? -C.wheelDelta : 0;
    }, deltaZ: 0, deltaMode: 0 }), sd = Q1(ud), zd = C1({}, _3, { newState: 0, oldState: 0 }), rd = Q1(zd), md = [9, 13, 27, 32], W9 = R2 && "CompositionEvent" in window, n5 = null;
    R2 && "documentMode" in document && (n5 = document.documentMode);
    var bd = R2 && "TextEvent" in window && !n5, Na = R2 && (!W9 || n5 && 8 < n5 && 11 >= n5), HC = " ", GC = false;
    function ya(C, c) {
      switch (C) {
        case "keyup":
          return md.indexOf(c.keyCode) !== -1;
        case "keydown":
          return c.keyCode !== 229;
        case "keypress":
        case "mousedown":
        case "focusout":
          return true;
        default:
          return false;
      }
    }
    function Aa(C) {
      return C = C.detail, typeof C == "object" && "data" in C ? C.data : null;
    }
    var M4 = false;
    function gd(C, c) {
      switch (C) {
        case "compositionend":
          return Aa(c);
        case "keypress":
          return c.which !== 32 ? null : (GC = true, HC);
        case "textInput":
          return C = c.data, C === HC && GC ? null : C;
        default:
          return null;
      }
    }
    function Ld(C, c) {
      if (M4) return C === "compositionend" || !W9 && ya(C, c) ? (C = La(), T6 = q9 = d3 = null, M4 = false, C) : null;
      switch (C) {
        case "paste":
          return null;
        case "keypress":
          if (!(c.ctrlKey || c.altKey || c.metaKey) || c.ctrlKey && c.altKey) {
            if (c.char && 1 < c.char.length) return c.char;
            if (c.which) return String.fromCharCode(c.which);
          }
          return null;
        case "compositionend":
          return Na && c.locale !== "ko" ? null : c.data;
        default:
          return null;
      }
    }
    var Nd = { color: true, date: true, datetime: true, "datetime-local": true, email: true, month: true, number: true, password: true, range: true, search: true, tel: true, text: true, time: true, url: true, week: true };
    function BC(C) {
      var c = C && C.nodeName && C.nodeName.toLowerCase();
      return c === "input" ? !!Nd[C.type] : c === "textarea";
    }
    function ja(C, c, a, l) {
      f4 ? b4 ? b4.push(l) : b4 = [l] : f4 = l, c = p7(c, "onChange"), 0 < c.length && (a = new m7("onChange", "change", null, a, l), C.push({ event: a, listeners: c }));
    }
    var h5 = null, D5 = null;
    function yd(C) {
      gt(C, 0);
    }
    function g7(C) {
      var c = f5(C);
      if (sa(c)) return C;
    }
    function RC(C, c) {
      if (C === "change") return c;
    }
    var Da = false;
    R2 && (R2 ? (z6 = "oninput" in document, z6 || (m8 = document.createElement("div"), m8.setAttribute("oninput", "return;"), z6 = typeof m8.oninput == "function"), s6 = z6) : s6 = false, Da = s6 && (!document.documentMode || 9 < document.documentMode));
    var s6, z6, m8;
    function _C() {
      h5 && (h5.detachEvent("onpropertychange", Ia), D5 = h5 = null);
    }
    function Ia(C) {
      if (C.propertyName === "value" && g7(D5)) {
        var c = [];
        ja(c, D5, C, _9(C)), ga(yd, c);
      }
    }
    function Ad(C, c, a) {
      C === "focusin" ? (_C(), h5 = c, D5 = a, h5.attachEvent("onpropertychange", Ia)) : C === "focusout" && _C();
    }
    function jd(C) {
      if (C === "selectionchange" || C === "keyup" || C === "keydown") return g7(D5);
    }
    function Dd(C, c) {
      if (C === "click") return g7(c);
    }
    function Id(C, c) {
      if (C === "input" || C === "change") return g7(c);
    }
    function Zd(C, c) {
      return C === c && (C !== 0 || 1 / C === 1 / c) || C !== C && c !== c;
    }
    var K1 = typeof Object.is == "function" ? Object.is : Zd;
    function I5(C, c) {
      if (K1(C, c)) return true;
      if (typeof C != "object" || C === null || typeof c != "object" || c === null) return false;
      var a = Object.keys(C), l = Object.keys(c);
      if (a.length !== l.length) return false;
      for (l = 0; l < a.length; l++) {
        var t = a[l];
        if (!V8.call(c, t) || !K1(C[t], c[t])) return false;
      }
      return true;
    }
    function qC(C) {
      for (; C && C.firstChild; ) C = C.firstChild;
      return C;
    }
    function JC(C, c) {
      var a = qC(C);
      C = 0;
      for (var l; a; ) {
        if (a.nodeType === 3) {
          if (l = C + a.textContent.length, C <= c && l >= c) return { node: a, offset: c - C };
          C = l;
        }
        C: {
          for (; a; ) {
            if (a.nextSibling) {
              a = a.nextSibling;
              break C;
            }
            a = a.parentNode;
          }
          a = void 0;
        }
        a = qC(a);
      }
    }
    function Za(C, c) {
      return C && c ? C === c ? true : C && C.nodeType === 3 ? false : c && c.nodeType === 3 ? Za(C, c.parentNode) : "contains" in C ? C.contains(c) : C.compareDocumentPosition ? !!(C.compareDocumentPosition(c) & 16) : false : false;
    }
    function Ta(C) {
      C = C != null && C.ownerDocument != null && C.ownerDocument.defaultView != null ? C.ownerDocument.defaultView : window;
      for (var c = J6(C.document); c instanceof C.HTMLIFrameElement; ) {
        try {
          var a = typeof c.contentWindow.location.href == "string";
        } catch {
          a = false;
        }
        if (a) C = c.contentWindow;
        else break;
        c = J6(C.document);
      }
      return c;
    }
    function X9(C) {
      var c = C && C.nodeName && C.nodeName.toLowerCase();
      return c && (c === "input" && (C.type === "text" || C.type === "search" || C.type === "tel" || C.type === "url" || C.type === "password") || c === "textarea" || C.contentEditable === "true");
    }
    var Td = R2 && "documentMode" in document && 11 >= document.documentMode, p4 = null, a9 = null, o5 = null, l9 = false;
    function WC(C, c, a) {
      var l = a.window === a ? a.document : a.nodeType === 9 ? a : a.ownerDocument;
      l9 || p4 == null || p4 !== J6(l) || (l = p4, "selectionStart" in l && X9(l) ? l = { start: l.selectionStart, end: l.selectionEnd } : (l = (l.ownerDocument && l.ownerDocument.defaultView || window).getSelection(), l = { anchorNode: l.anchorNode, anchorOffset: l.anchorOffset, focusNode: l.focusNode, focusOffset: l.focusOffset }), o5 && I5(o5, l) || (o5 = l, l = p7(a9, "onSelect"), 0 < l.length && (c = new m7("onSelect", "select", null, c, a), C.push({ event: c, listeners: l }), c.target = p4)));
    }
    function Z3(C, c) {
      var a = {};
      return a[C.toLowerCase()] = c.toLowerCase(), a["Webkit" + C] = "webkit" + c, a["Moz" + C] = "moz" + c, a;
    }
    var n4 = { animationend: Z3("Animation", "AnimationEnd"), animationiteration: Z3("Animation", "AnimationIteration"), animationstart: Z3("Animation", "AnimationStart"), transitionrun: Z3("Transition", "TransitionRun"), transitionstart: Z3("Transition", "TransitionStart"), transitioncancel: Z3("Transition", "TransitionCancel"), transitionend: Z3("Transition", "TransitionEnd") }, b8 = {}, xa = {};
    R2 && (xa = document.createElement("div").style, "AnimationEvent" in window || (delete n4.animationend.animation, delete n4.animationiteration.animation, delete n4.animationstart.animation), "TransitionEvent" in window || delete n4.transitionend.transition);
    function q3(C) {
      if (b8[C]) return b8[C];
      if (!n4[C]) return C;
      var c = n4[C], a;
      for (a in c) if (c.hasOwnProperty(a) && a in xa) return b8[C] = c[a];
      return C;
    }
    var va = q3("animationend"), wa = q3("animationiteration"), Oa = q3("animationstart"), xd = q3("transitionrun"), vd = q3("transitionstart"), wd = q3("transitioncancel"), Sa = q3("transitionend"), Ea = /* @__PURE__ */ new Map(), t9 = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
    t9.push("scrollEnd");
    function r2(C, c) {
      Ea.set(C, c), R3(c, [C]);
    }
    var W6 = typeof reportError == "function" ? reportError : function(C) {
      if (typeof window == "object" && typeof window.ErrorEvent == "function") {
        var c = new window.ErrorEvent("error", { bubbles: true, cancelable: true, message: typeof C == "object" && C !== null && typeof C.message == "string" ? String(C.message) : String(C), error: C });
        if (!window.dispatchEvent(c)) return;
      } else if (typeof process == "object" && typeof process.emit == "function") {
        process.emit("uncaughtException", C);
        return;
      }
      console.error(C);
    }, a2 = [], h4 = 0, V9 = 0;
    function L7() {
      for (var C = h4, c = V9 = h4 = 0; c < C; ) {
        var a = a2[c];
        a2[c++] = null;
        var l = a2[c];
        a2[c++] = null;
        var t = a2[c];
        a2[c++] = null;
        var i = a2[c];
        if (a2[c++] = null, l !== null && t !== null) {
          var e = l.pending;
          e === null ? t.next = t : (t.next = e.next, e.next = t), l.pending = t;
        }
        i !== 0 && Ya(a, t, i);
      }
    }
    function N7(C, c, a, l) {
      a2[h4++] = C, a2[h4++] = c, a2[h4++] = a, a2[h4++] = l, V9 |= l, C.lanes |= l, C = C.alternate, C !== null && (C.lanes |= l);
    }
    function K9(C, c, a, l) {
      return N7(C, c, a, l), X6(C);
    }
    function J3(C, c) {
      return N7(C, null, null, c), X6(C);
    }
    function Ya(C, c, a) {
      C.lanes |= a;
      var l = C.alternate;
      l !== null && (l.lanes |= a);
      for (var t = false, i = C.return; i !== null; ) i.childLanes |= a, l = i.alternate, l !== null && (l.childLanes |= a), i.tag === 22 && (C = i.stateNode, C === null || C._visibility & 1 || (t = true)), C = i, i = i.return;
      return C.tag === 3 ? (i = C.stateNode, t && c !== null && (t = 31 - X1(a), C = i.hiddenUpdates, l = C[t], l === null ? C[t] = [c] : l.push(c), c.lane = a | 536870912), i) : null;
    }
    function X6(C) {
      if (50 < N5) throw N5 = 0, j9 = null, Error(m(185));
      for (var c = C.return; c !== null; ) C = c, c = C.return;
      return C.tag === 3 ? C.stateNode : null;
    }
    var o4 = {};
    function Od(C, c, a, l) {
      this.tag = C, this.key = a, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = c, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = l, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
    }
    function _1(C, c, a, l) {
      return new Od(C, c, a, l);
    }
    function P9(C) {
      return C = C.prototype, !(!C || !C.isReactComponent);
    }
    function H2(C, c) {
      var a = C.alternate;
      return a === null ? (a = _1(C.tag, c, C.key, C.mode), a.elementType = C.elementType, a.type = C.type, a.stateNode = C.stateNode, a.alternate = C, C.alternate = a) : (a.pendingProps = c, a.type = C.type, a.flags = 0, a.subtreeFlags = 0, a.deletions = null), a.flags = C.flags & 65011712, a.childLanes = C.childLanes, a.lanes = C.lanes, a.child = C.child, a.memoizedProps = C.memoizedProps, a.memoizedState = C.memoizedState, a.updateQueue = C.updateQueue, c = C.dependencies, a.dependencies = c === null ? null : { lanes: c.lanes, firstContext: c.firstContext }, a.sibling = C.sibling, a.index = C.index, a.ref = C.ref, a.refCleanup = C.refCleanup, a;
    }
    function Ua(C, c) {
      C.flags &= 65011714;
      var a = C.alternate;
      return a === null ? (C.childLanes = 0, C.lanes = c, C.child = null, C.subtreeFlags = 0, C.memoizedProps = null, C.memoizedState = null, C.updateQueue = null, C.dependencies = null, C.stateNode = null) : (C.childLanes = a.childLanes, C.lanes = a.lanes, C.child = a.child, C.subtreeFlags = 0, C.deletions = null, C.memoizedProps = a.memoizedProps, C.memoizedState = a.memoizedState, C.updateQueue = a.updateQueue, C.type = a.type, c = a.dependencies, C.dependencies = c === null ? null : { lanes: c.lanes, firstContext: c.firstContext }), C;
    }
    function v6(C, c, a, l, t, i) {
      var e = 0;
      if (l = C, typeof C == "function") P9(C) && (e = 1);
      else if (typeof C == "string") e = Uf(C, a, D2.current) ? 26 : C === "html" || C === "head" || C === "body" ? 27 : 5;
      else C: switch (C) {
        case q8:
          return C = _1(31, a, c, t), C.elementType = q8, C.lanes = i, C;
        case i4:
          return S3(a.children, t, i, c);
        case aa:
          e = 8, t |= 24;
          break;
        case B8:
          return C = _1(12, a, c, t | 2), C.elementType = B8, C.lanes = i, C;
        case R8:
          return C = _1(13, a, c, t), C.elementType = R8, C.lanes = i, C;
        case _8:
          return C = _1(19, a, c, t), C.elementType = _8, C.lanes = i, C;
        default:
          if (typeof C == "object" && C !== null) switch (C.$$typeof) {
            case U2:
              e = 10;
              break C;
            case la:
              e = 9;
              break C;
            case U9:
              e = 11;
              break C;
            case k9:
              e = 14;
              break C;
            case C3:
              e = 16, l = null;
              break C;
          }
          e = 29, a = Error(m(130, C === null ? "null" : typeof C, "")), l = null;
      }
      return c = _1(e, a, c, t), c.elementType = C, c.type = l, c.lanes = i, c;
    }
    function S3(C, c, a, l) {
      return C = _1(7, C, l, c), C.lanes = a, C;
    }
    function g8(C, c, a) {
      return C = _1(6, C, null, c), C.lanes = a, C;
    }
    function ka(C) {
      var c = _1(18, null, null, 0);
      return c.stateNode = C, c;
    }
    function L8(C, c, a) {
      return c = _1(4, C.children !== null ? C.children : [], C.key, c), c.lanes = a, c.stateNode = { containerInfo: C.containerInfo, pendingChildren: null, implementation: C.implementation }, c;
    }
    var XC = /* @__PURE__ */ new WeakMap();
    function d2(C, c) {
      if (typeof C == "object" && C !== null) {
        var a = XC.get(C);
        return a !== void 0 ? a : (c = { value: C, source: c, stack: TC(c) }, XC.set(C, c), c);
      }
      return { value: C, source: c, stack: TC(c) };
    }
    var u4 = [], s4 = 0, V6 = null, Z5 = 0, t2 = [], i2 = 0, g3 = null, y2 = 1, A2 = "";
    function E2(C, c) {
      u4[s4++] = Z5, u4[s4++] = V6, V6 = C, Z5 = c;
    }
    function Qa(C, c, a) {
      t2[i2++] = y2, t2[i2++] = A2, t2[i2++] = g3, g3 = C;
      var l = y2;
      C = A2;
      var t = 32 - X1(l) - 1;
      l &= ~(1 << t), a += 1;
      var i = 32 - X1(c) + t;
      if (30 < i) {
        var e = t - t % 5;
        i = (l & (1 << e) - 1).toString(32), l >>= e, t -= e, y2 = 1 << 32 - X1(c) + t | a << t | l, A2 = i + C;
      } else y2 = 1 << i | a << t | l, A2 = C;
    }
    function F9(C) {
      C.return !== null && (E2(C, 1), Qa(C, 1, 0));
    }
    function $9(C) {
      for (; C === V6; ) V6 = u4[--s4], u4[s4] = null, Z5 = u4[--s4], u4[s4] = null;
      for (; C === g3; ) g3 = t2[--i2], t2[i2] = null, A2 = t2[--i2], t2[i2] = null, y2 = t2[--i2], t2[i2] = null;
    }
    function Ha(C, c) {
      t2[i2++] = y2, t2[i2++] = A2, t2[i2++] = g3, y2 = c.id, A2 = c.overflow, g3 = C;
    }
    var N1 = null, $ = null, U = false, h3 = null, f2 = false, i9 = Error(m(519));
    function L3(C) {
      var c = Error(m(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", ""));
      throw T5(d2(c, C)), i9;
    }
    function VC(C) {
      var c = C.stateNode, a = C.type, l = C.memoizedProps;
      switch (c[L1] = C, c[k1] = l, a) {
        case "dialog":
          O("cancel", c), O("close", c);
          break;
        case "iframe":
        case "object":
        case "embed":
          O("load", c);
          break;
        case "video":
        case "audio":
          for (a = 0; a < O5.length; a++) O(O5[a], c);
          break;
        case "source":
          O("error", c);
          break;
        case "img":
        case "image":
        case "link":
          O("error", c), O("load", c);
          break;
        case "details":
          O("toggle", c);
          break;
        case "input":
          O("invalid", c), za(c, l.value, l.defaultValue, l.checked, l.defaultChecked, l.type, l.name, true);
          break;
        case "select":
          O("invalid", c);
          break;
        case "textarea":
          O("invalid", c), ma(c, l.value, l.defaultValue, l.children);
      }
      a = l.children, typeof a != "string" && typeof a != "number" && typeof a != "bigint" || c.textContent === "" + a || l.suppressHydrationWarning === true || Nt(c.textContent, a) ? (l.popover != null && (O("beforetoggle", c), O("toggle", c)), l.onScroll != null && O("scroll", c), l.onScrollEnd != null && O("scrollend", c), l.onClick != null && (c.onclick = k2), c = true) : c = false, c || L3(C, true);
    }
    function KC(C) {
      for (N1 = C.return; N1; ) switch (N1.tag) {
        case 5:
        case 31:
        case 13:
          f2 = false;
          return;
        case 27:
        case 3:
          f2 = true;
          return;
        default:
          N1 = N1.return;
      }
    }
    function c4(C) {
      if (C !== N1) return false;
      if (!U) return KC(C), U = true, false;
      var c = C.tag, a;
      if ((a = c !== 3 && c !== 27) && ((a = c === 5) && (a = C.type, a = !(a !== "form" && a !== "button") || x9(C.type, C.memoizedProps)), a = !a), a && $ && L3(C), KC(C), c === 13) {
        if (C = C.memoizedState, C = C !== null ? C.dehydrated : null, !C) throw Error(m(317));
        $ = kc(C);
      } else if (c === 31) {
        if (C = C.memoizedState, C = C !== null ? C.dehydrated : null, !C) throw Error(m(317));
        $ = kc(C);
      } else c === 27 ? (c = $, j3(C.type) ? (C = S9, S9 = null, $ = C) : $ = c) : $ = N1 ? p2(C.stateNode.nextSibling) : null;
      return true;
    }
    function k3() {
      $ = N1 = null, U = false;
    }
    function N8() {
      var C = h3;
      return C !== null && (Y1 === null ? Y1 = C : Y1.push.apply(Y1, C), h3 = null), C;
    }
    function T5(C) {
      h3 === null ? h3 = [C] : h3.push(C);
    }
    var e9 = I2(null), W3 = null, Q2 = null;
    function a3(C, c, a) {
      K(e9, c._currentValue), c._currentValue = a;
    }
    function G2(C) {
      C._currentValue = e9.current, b1(e9);
    }
    function d9(C, c, a) {
      for (; C !== null; ) {
        var l = C.alternate;
        if ((C.childLanes & c) !== c ? (C.childLanes |= c, l !== null && (l.childLanes |= c)) : l !== null && (l.childLanes & c) !== c && (l.childLanes |= c), C === a) break;
        C = C.return;
      }
    }
    function f9(C, c, a, l) {
      var t = C.child;
      for (t !== null && (t.return = C); t !== null; ) {
        var i = t.dependencies;
        if (i !== null) {
          var e = t.child;
          i = i.firstContext;
          C: for (; i !== null; ) {
            var d = i;
            i = t;
            for (var f = 0; f < c.length; f++) if (d.context === c[f]) {
              i.lanes |= a, d = i.alternate, d !== null && (d.lanes |= a), d9(i.return, a, C), l || (e = null);
              break C;
            }
            i = d.next;
          }
        } else if (t.tag === 18) {
          if (e = t.return, e === null) throw Error(m(341));
          e.lanes |= a, i = e.alternate, i !== null && (i.lanes |= a), d9(e, a, C), e = null;
        } else e = t.child;
        if (e !== null) e.return = t;
        else for (e = t; e !== null; ) {
          if (e === C) {
            e = null;
            break;
          }
          if (t = e.sibling, t !== null) {
            t.return = e.return, e = t;
            break;
          }
          e = e.return;
        }
        t = e;
      }
    }
    function U4(C, c, a, l) {
      C = null;
      for (var t = c, i = false; t !== null; ) {
        if (!i) {
          if ((t.flags & 524288) !== 0) i = true;
          else if ((t.flags & 262144) !== 0) break;
        }
        if (t.tag === 10) {
          var e = t.alternate;
          if (e === null) throw Error(m(387));
          if (e = e.memoizedProps, e !== null) {
            var d = t.type;
            K1(t.pendingProps.value, e.value) || (C !== null ? C.push(d) : C = [d]);
          }
        } else if (t === B6.current) {
          if (e = t.alternate, e === null) throw Error(m(387));
          e.memoizedState.memoizedState !== t.memoizedState.memoizedState && (C !== null ? C.push(E5) : C = [E5]);
        }
        t = t.return;
      }
      C !== null && f9(c, C, a, l), c.flags |= 262144;
    }
    function K6(C) {
      for (C = C.firstContext; C !== null; ) {
        if (!K1(C.context._currentValue, C.memoizedValue)) return true;
        C = C.next;
      }
      return false;
    }
    function Q3(C) {
      W3 = C, Q2 = null, C = C.dependencies, C !== null && (C.firstContext = null);
    }
    function y1(C) {
      return Ga(W3, C);
    }
    function r6(C, c) {
      return W3 === null && Q3(C), Ga(C, c);
    }
    function Ga(C, c) {
      var a = c._currentValue;
      if (c = { context: c, memoizedValue: a, next: null }, Q2 === null) {
        if (C === null) throw Error(m(308));
        Q2 = c, C.dependencies = { lanes: 0, firstContext: c }, C.flags |= 524288;
      } else Q2 = Q2.next = c;
      return a;
    }
    var Sd = typeof AbortController < "u" ? AbortController : function() {
      var C = [], c = this.signal = { aborted: false, addEventListener: function(a, l) {
        C.push(l);
      } };
      this.abort = function() {
        c.aborted = true, C.forEach(function(a) {
          return a();
        });
      };
    }, Ed = s1.unstable_scheduleCallback, Yd = s1.unstable_NormalPriority, h1 = { $$typeof: U2, Consumer: null, Provider: null, _currentValue: null, _currentValue2: null, _threadCount: 0 };
    function C0() {
      return { controller: new Sd(), data: /* @__PURE__ */ new Map(), refCount: 0 };
    }
    function _5(C) {
      C.refCount--, C.refCount === 0 && Ed(Yd, function() {
        C.controller.abort();
      });
    }
    var u5 = null, M9 = 0, I4 = 0, g4 = null;
    function Ud(C, c) {
      if (u5 === null) {
        var a = u5 = [];
        M9 = 0, I4 = j0(), g4 = { status: "pending", value: void 0, then: function(l) {
          a.push(l);
        } };
      }
      return M9++, c.then(PC, PC), c;
    }
    function PC() {
      if (--M9 === 0 && u5 !== null) {
        g4 !== null && (g4.status = "fulfilled");
        var C = u5;
        u5 = null, I4 = 0, g4 = null;
        for (var c = 0; c < C.length; c++) (0, C[c])();
      }
    }
    function kd(C, c) {
      var a = [], l = { status: "pending", value: null, reason: null, then: function(t) {
        a.push(t);
      } };
      return C.then(function() {
        l.status = "fulfilled", l.value = c;
        for (var t = 0; t < a.length; t++) (0, a[t])(c);
      }, function(t) {
        for (l.status = "rejected", l.reason = t, t = 0; t < a.length; t++) (0, a[t])(void 0);
      }), l;
    }
    var FC = j.S;
    j.S = function(C, c) {
      ct = J1(), typeof c == "object" && c !== null && typeof c.then == "function" && Ud(C, c), FC !== null && FC(C, c);
    };
    var E3 = I2(null);
    function c0() {
      var C = E3.current;
      return C !== null ? C : X.pooledCache;
    }
    function w6(C, c) {
      c === null ? K(E3, E3.current) : K(E3, c.pool);
    }
    function Ba() {
      var C = c0();
      return C === null ? null : { parent: h1._currentValue, pool: C };
    }
    var k4 = Error(m(460)), a0 = Error(m(474)), y7 = Error(m(542)), P6 = { then: function() {
    } };
    function $C(C) {
      return C = C.status, C === "fulfilled" || C === "rejected";
    }
    function Ra(C, c, a) {
      switch (a = C[a], a === void 0 ? C.push(c) : a !== c && (c.then(k2, k2), c = a), c.status) {
        case "fulfilled":
          return c.value;
        case "rejected":
          throw C = c.reason, cc(C), C;
        default:
          if (typeof c.status == "string") c.then(k2, k2);
          else {
            if (C = X, C !== null && 100 < C.shellSuspendCounter) throw Error(m(482));
            C = c, C.status = "pending", C.then(function(l) {
              if (c.status === "pending") {
                var t = c;
                t.status = "fulfilled", t.value = l;
              }
            }, function(l) {
              if (c.status === "pending") {
                var t = c;
                t.status = "rejected", t.reason = l;
              }
            });
          }
          switch (c.status) {
            case "fulfilled":
              return c.value;
            case "rejected":
              throw C = c.reason, cc(C), C;
          }
          throw Y3 = c, k4;
      }
    }
    function v3(C) {
      try {
        var c = C._init;
        return c(C._payload);
      } catch (a) {
        throw a !== null && typeof a == "object" && typeof a.then == "function" ? (Y3 = a, k4) : a;
      }
    }
    var Y3 = null;
    function Cc() {
      if (Y3 === null) throw Error(m(459));
      var C = Y3;
      return Y3 = null, C;
    }
    function cc(C) {
      if (C === k4 || C === y7) throw Error(m(483));
    }
    var L4 = null, x5 = 0;
    function m6(C) {
      var c = x5;
      return x5 += 1, L4 === null && (L4 = []), Ra(L4, C, c);
    }
    function c5(C, c) {
      c = c.props.ref, C.ref = c !== void 0 ? c : null;
    }
    function b6(C, c) {
      throw c.$$typeof === Ae ? Error(m(525)) : (C = Object.prototype.toString.call(c), Error(m(31, C === "[object Object]" ? "object with keys {" + Object.keys(c).join(", ") + "}" : C)));
    }
    function _a(C) {
      function c(n, p) {
        if (C) {
          var s = n.deletions;
          s === null ? (n.deletions = [p], n.flags |= 16) : s.push(p);
        }
      }
      function a(n, p) {
        if (!C) return null;
        for (; p !== null; ) c(n, p), p = p.sibling;
        return null;
      }
      function l(n) {
        for (var p = /* @__PURE__ */ new Map(); n !== null; ) n.key !== null ? p.set(n.key, n) : p.set(n.index, n), n = n.sibling;
        return p;
      }
      function t(n, p) {
        return n = H2(n, p), n.index = 0, n.sibling = null, n;
      }
      function i(n, p, s) {
        return n.index = s, C ? (s = n.alternate, s !== null ? (s = s.index, s < p ? (n.flags |= 67108866, p) : s) : (n.flags |= 67108866, p)) : (n.flags |= 1048576, p);
      }
      function e(n) {
        return C && n.alternate === null && (n.flags |= 67108866), n;
      }
      function d(n, p, s, r) {
        return p === null || p.tag !== 6 ? (p = g8(s, n.mode, r), p.return = n, p) : (p = t(p, s), p.return = n, p);
      }
      function f(n, p, s, r) {
        var y = s.type;
        return y === i4 ? o(n, p, s.props.children, r, s.key) : p !== null && (p.elementType === y || typeof y == "object" && y !== null && y.$$typeof === C3 && v3(y) === p.type) ? (p = t(p, s.props), c5(p, s), p.return = n, p) : (p = v6(s.type, s.key, s.props, null, n.mode, r), c5(p, s), p.return = n, p);
      }
      function M(n, p, s, r) {
        return p === null || p.tag !== 4 || p.stateNode.containerInfo !== s.containerInfo || p.stateNode.implementation !== s.implementation ? (p = L8(s, n.mode, r), p.return = n, p) : (p = t(p, s.children || []), p.return = n, p);
      }
      function o(n, p, s, r, y) {
        return p === null || p.tag !== 7 ? (p = S3(s, n.mode, r, y), p.return = n, p) : (p = t(p, s), p.return = n, p);
      }
      function z(n, p, s) {
        if (typeof p == "string" && p !== "" || typeof p == "number" || typeof p == "bigint") return p = g8("" + p, n.mode, s), p.return = n, p;
        if (typeof p == "object" && p !== null) {
          switch (p.$$typeof) {
            case M6:
              return s = v6(p.type, p.key, p.props, null, n.mode, s), c5(s, p), s.return = n, s;
            case e5:
              return p = L8(p, n.mode, s), p.return = n, p;
            case C3:
              return p = v3(p), z(n, p, s);
          }
          if (d5(p) || $4(p)) return p = S3(p, n.mode, s, null), p.return = n, p;
          if (typeof p.then == "function") return z(n, m6(p), s);
          if (p.$$typeof === U2) return z(n, r6(n, p), s);
          b6(n, p);
        }
        return null;
      }
      function h(n, p, s, r) {
        var y = p !== null ? p.key : null;
        if (typeof s == "string" && s !== "" || typeof s == "number" || typeof s == "bigint") return y !== null ? null : d(n, p, "" + s, r);
        if (typeof s == "object" && s !== null) {
          switch (s.$$typeof) {
            case M6:
              return s.key === y ? f(n, p, s, r) : null;
            case e5:
              return s.key === y ? M(n, p, s, r) : null;
            case C3:
              return s = v3(s), h(n, p, s, r);
          }
          if (d5(s) || $4(s)) return y !== null ? null : o(n, p, s, r, null);
          if (typeof s.then == "function") return h(n, p, m6(s), r);
          if (s.$$typeof === U2) return h(n, p, r6(n, s), r);
          b6(n, s);
        }
        return null;
      }
      function u(n, p, s, r, y) {
        if (typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint") return n = n.get(s) || null, d(p, n, "" + r, y);
        if (typeof r == "object" && r !== null) {
          switch (r.$$typeof) {
            case M6:
              return n = n.get(r.key === null ? s : r.key) || null, f(p, n, r, y);
            case e5:
              return n = n.get(r.key === null ? s : r.key) || null, M(p, n, r, y);
            case C3:
              return r = v3(r), u(n, p, s, r, y);
          }
          if (d5(r) || $4(r)) return n = n.get(s) || null, o(p, n, r, y, null);
          if (typeof r.then == "function") return u(n, p, s, m6(r), y);
          if (r.$$typeof === U2) return u(n, p, s, r6(p, r), y);
          b6(p, r);
        }
        return null;
      }
      function g(n, p, s, r) {
        for (var y = null, Q = null, N = p, T = p = 0, E = null; N !== null && T < s.length; T++) {
          N.index > T ? (E = N, N = null) : E = N.sibling;
          var H = h(n, N, s[T], r);
          if (H === null) {
            N === null && (N = E);
            break;
          }
          C && N && H.alternate === null && c(n, N), p = i(H, p, T), Q === null ? y = H : Q.sibling = H, Q = H, N = E;
        }
        if (T === s.length) return a(n, N), U && E2(n, T), y;
        if (N === null) {
          for (; T < s.length; T++) N = z(n, s[T], r), N !== null && (p = i(N, p, T), Q === null ? y = N : Q.sibling = N, Q = N);
          return U && E2(n, T), y;
        }
        for (N = l(N); T < s.length; T++) E = u(N, n, T, s[T], r), E !== null && (C && E.alternate !== null && N.delete(E.key === null ? T : E.key), p = i(E, p, T), Q === null ? y = E : Q.sibling = E, Q = E);
        return C && N.forEach(function(P2) {
          return c(n, P2);
        }), U && E2(n, T), y;
      }
      function L(n, p, s, r) {
        if (s == null) throw Error(m(151));
        for (var y = null, Q = null, N = p, T = p = 0, E = null, H = s.next(); N !== null && !H.done; T++, H = s.next()) {
          N.index > T ? (E = N, N = null) : E = N.sibling;
          var P2 = h(n, N, H.value, r);
          if (P2 === null) {
            N === null && (N = E);
            break;
          }
          C && N && P2.alternate === null && c(n, N), p = i(P2, p, T), Q === null ? y = P2 : Q.sibling = P2, Q = P2, N = E;
        }
        if (H.done) return a(n, N), U && E2(n, T), y;
        if (N === null) {
          for (; !H.done; T++, H = s.next()) H = z(n, H.value, r), H !== null && (p = i(H, p, T), Q === null ? y = H : Q.sibling = H, Q = H);
          return U && E2(n, T), y;
        }
        for (N = l(N); !H.done; T++, H = s.next()) H = u(N, n, T, H.value, r), H !== null && (C && H.alternate !== null && N.delete(H.key === null ? T : H.key), p = i(H, p, T), Q === null ? y = H : Q.sibling = H, Q = H);
        return C && N.forEach(function(Vi) {
          return c(n, Vi);
        }), U && E2(n, T), y;
      }
      function v(n, p, s, r) {
        if (typeof s == "object" && s !== null && s.type === i4 && s.key === null && (s = s.props.children), typeof s == "object" && s !== null) {
          switch (s.$$typeof) {
            case M6:
              C: {
                for (var y = s.key; p !== null; ) {
                  if (p.key === y) {
                    if (y = s.type, y === i4) {
                      if (p.tag === 7) {
                        a(n, p.sibling), r = t(p, s.props.children), r.return = n, n = r;
                        break C;
                      }
                    } else if (p.elementType === y || typeof y == "object" && y !== null && y.$$typeof === C3 && v3(y) === p.type) {
                      a(n, p.sibling), r = t(p, s.props), c5(r, s), r.return = n, n = r;
                      break C;
                    }
                    a(n, p);
                    break;
                  } else c(n, p);
                  p = p.sibling;
                }
                s.type === i4 ? (r = S3(s.props.children, n.mode, r, s.key), r.return = n, n = r) : (r = v6(s.type, s.key, s.props, null, n.mode, r), c5(r, s), r.return = n, n = r);
              }
              return e(n);
            case e5:
              C: {
                for (y = s.key; p !== null; ) {
                  if (p.key === y) if (p.tag === 4 && p.stateNode.containerInfo === s.containerInfo && p.stateNode.implementation === s.implementation) {
                    a(n, p.sibling), r = t(p, s.children || []), r.return = n, n = r;
                    break C;
                  } else {
                    a(n, p);
                    break;
                  }
                  else c(n, p);
                  p = p.sibling;
                }
                r = L8(s, n.mode, r), r.return = n, n = r;
              }
              return e(n);
            case C3:
              return s = v3(s), v(n, p, s, r);
          }
          if (d5(s)) return g(n, p, s, r);
          if ($4(s)) {
            if (y = $4(s), typeof y != "function") throw Error(m(150));
            return s = y.call(s), L(n, p, s, r);
          }
          if (typeof s.then == "function") return v(n, p, m6(s), r);
          if (s.$$typeof === U2) return v(n, p, r6(n, s), r);
          b6(n, s);
        }
        return typeof s == "string" && s !== "" || typeof s == "number" || typeof s == "bigint" ? (s = "" + s, p !== null && p.tag === 6 ? (a(n, p.sibling), r = t(p, s), r.return = n, n = r) : (a(n, p), r = g8(s, n.mode, r), r.return = n, n = r), e(n)) : a(n, p);
      }
      return function(n, p, s, r) {
        try {
          x5 = 0;
          var y = v(n, p, s, r);
          return L4 = null, y;
        } catch (N) {
          if (N === k4 || N === y7) throw N;
          var Q = _1(29, N, null, n.mode);
          return Q.lanes = r, Q.return = n, Q;
        }
      };
    }
    var H3 = _a(true), qa = _a(false), c3 = false;
    function l0(C) {
      C.updateQueue = { baseState: C.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, lanes: 0, hiddenCallbacks: null }, callbacks: null };
    }
    function p9(C, c) {
      C = C.updateQueue, c.updateQueue === C && (c.updateQueue = { baseState: C.baseState, firstBaseUpdate: C.firstBaseUpdate, lastBaseUpdate: C.lastBaseUpdate, shared: C.shared, callbacks: null });
    }
    function o3(C) {
      return { lane: C, tag: 0, payload: null, callback: null, next: null };
    }
    function u3(C, c, a) {
      var l = C.updateQueue;
      if (l === null) return null;
      if (l = l.shared, (G & 2) !== 0) {
        var t = l.pending;
        return t === null ? c.next = c : (c.next = t.next, t.next = c), l.pending = c, c = X6(C), Ya(C, null, a), c;
      }
      return N7(C, l, c, a), X6(C);
    }
    function s5(C, c, a) {
      if (c = c.updateQueue, c !== null && (c = c.shared, (a & 4194048) !== 0)) {
        var l = c.lanes;
        l &= C.pendingLanes, a |= l, c.lanes = a, Ma(C, a);
      }
    }
    function y8(C, c) {
      var a = C.updateQueue, l = C.alternate;
      if (l !== null && (l = l.updateQueue, a === l)) {
        var t = null, i = null;
        if (a = a.firstBaseUpdate, a !== null) {
          do {
            var e = { lane: a.lane, tag: a.tag, payload: a.payload, callback: null, next: null };
            i === null ? t = i = e : i = i.next = e, a = a.next;
          } while (a !== null);
          i === null ? t = i = c : i = i.next = c;
        } else t = i = c;
        a = { baseState: l.baseState, firstBaseUpdate: t, lastBaseUpdate: i, shared: l.shared, callbacks: l.callbacks }, C.updateQueue = a;
        return;
      }
      C = a.lastBaseUpdate, C === null ? a.firstBaseUpdate = c : C.next = c, a.lastBaseUpdate = c;
    }
    var n9 = false;
    function z5() {
      if (n9) {
        var C = g4;
        if (C !== null) throw C;
      }
    }
    function r5(C, c, a, l) {
      n9 = false;
      var t = C.updateQueue;
      c3 = false;
      var i = t.firstBaseUpdate, e = t.lastBaseUpdate, d = t.shared.pending;
      if (d !== null) {
        t.shared.pending = null;
        var f = d, M = f.next;
        f.next = null, e === null ? i = M : e.next = M, e = f;
        var o = C.alternate;
        o !== null && (o = o.updateQueue, d = o.lastBaseUpdate, d !== e && (d === null ? o.firstBaseUpdate = M : d.next = M, o.lastBaseUpdate = f));
      }
      if (i !== null) {
        var z = t.baseState;
        e = 0, o = M = f = null, d = i;
        do {
          var h = d.lane & -536870913, u = h !== d.lane;
          if (u ? (Y & h) === h : (l & h) === h) {
            h !== 0 && h === I4 && (n9 = true), o !== null && (o = o.next = { lane: 0, tag: d.tag, payload: d.payload, callback: null, next: null });
            C: {
              var g = C, L = d;
              h = c;
              var v = a;
              switch (L.tag) {
                case 1:
                  if (g = L.payload, typeof g == "function") {
                    z = g.call(v, z, h);
                    break C;
                  }
                  z = g;
                  break C;
                case 3:
                  g.flags = g.flags & -65537 | 128;
                case 0:
                  if (g = L.payload, h = typeof g == "function" ? g.call(v, z, h) : g, h == null) break C;
                  z = C1({}, z, h);
                  break C;
                case 2:
                  c3 = true;
              }
            }
            h = d.callback, h !== null && (C.flags |= 64, u && (C.flags |= 8192), u = t.callbacks, u === null ? t.callbacks = [h] : u.push(h));
          } else u = { lane: h, tag: d.tag, payload: d.payload, callback: d.callback, next: null }, o === null ? (M = o = u, f = z) : o = o.next = u, e |= h;
          if (d = d.next, d === null) {
            if (d = t.shared.pending, d === null) break;
            u = d, d = u.next, u.next = null, t.lastBaseUpdate = u, t.shared.pending = null;
          }
        } while (true);
        o === null && (f = z), t.baseState = f, t.firstBaseUpdate = M, t.lastBaseUpdate = o, i === null && (t.shared.lanes = 0), y3 |= e, C.lanes = e, C.memoizedState = z;
      }
    }
    function Ja(C, c) {
      if (typeof C != "function") throw Error(m(191, C));
      C.call(c);
    }
    function Wa(C, c) {
      var a = C.callbacks;
      if (a !== null) for (C.callbacks = null, C = 0; C < a.length; C++) Ja(a[C], c);
    }
    var Z4 = I2(null), F6 = I2(0);
    function ac(C, c) {
      C = W2, K(F6, C), K(Z4, c), W2 = C | c.baseLanes;
    }
    function h9() {
      K(F6, W2), K(Z4, Z4.current);
    }
    function t0() {
      W2 = F6.current, b1(Z4), b1(F6);
    }
    var P1 = I2(null), M2 = null;
    function l3(C) {
      var c = C.alternate;
      K(d1, d1.current & 1), K(P1, C), M2 === null && (c === null || Z4.current !== null || c.memoizedState !== null) && (M2 = C);
    }
    function o9(C) {
      K(d1, d1.current), K(P1, C), M2 === null && (M2 = C);
    }
    function Xa(C) {
      C.tag === 22 ? (K(d1, d1.current), K(P1, C), M2 === null && (M2 = C)) : t3(C);
    }
    function t3() {
      K(d1, d1.current), K(P1, P1.current);
    }
    function R1(C) {
      b1(P1), M2 === C && (M2 = null), b1(d1);
    }
    var d1 = I2(0);
    function $6(C) {
      for (var c = C; c !== null; ) {
        if (c.tag === 13) {
          var a = c.memoizedState;
          if (a !== null && (a = a.dehydrated, a === null || w9(a) || O9(a))) return c;
        } else if (c.tag === 19 && (c.memoizedProps.revealOrder === "forwards" || c.memoizedProps.revealOrder === "backwards" || c.memoizedProps.revealOrder === "unstable_legacy-backwards" || c.memoizedProps.revealOrder === "together")) {
          if ((c.flags & 128) !== 0) return c;
        } else if (c.child !== null) {
          c.child.return = c, c = c.child;
          continue;
        }
        if (c === C) break;
        for (; c.sibling === null; ) {
          if (c.return === null || c.return === C) return null;
          c = c.return;
        }
        c.sibling.return = c.return, c = c.sibling;
      }
      return null;
    }
    var _2 = 0, Z = null, W = null, p1 = null, C7 = false, N4 = false, G3 = false, c7 = 0, v5 = 0, y4 = null, Qd = 0;
    function i1() {
      throw Error(m(321));
    }
    function i0(C, c) {
      if (c === null) return false;
      for (var a = 0; a < c.length && a < C.length; a++) if (!K1(C[a], c[a])) return false;
      return true;
    }
    function e0(C, c, a, l, t, i) {
      return _2 = i, Z = c, c.memoizedState = null, c.updateQueue = null, c.lanes = 0, j.H = C === null || C.memoizedState === null ? jl : r0, G3 = false, i = a(l, t), G3 = false, N4 && (i = Ka(c, a, l, t)), Va(C), i;
    }
    function Va(C) {
      j.H = w5;
      var c = W !== null && W.next !== null;
      if (_2 = 0, p1 = W = Z = null, C7 = false, v5 = 0, y4 = null, c) throw Error(m(300));
      C === null || o1 || (C = C.dependencies, C !== null && K6(C) && (o1 = true));
    }
    function Ka(C, c, a, l) {
      Z = C;
      var t = 0;
      do {
        if (N4 && (y4 = null), v5 = 0, N4 = false, 25 <= t) throw Error(m(301));
        if (t += 1, p1 = W = null, C.updateQueue != null) {
          var i = C.updateQueue;
          i.lastEffect = null, i.events = null, i.stores = null, i.memoCache != null && (i.memoCache.index = 0);
        }
        j.H = Dl, i = c(a, l);
      } while (N4);
      return i;
    }
    function Hd() {
      var C = j.H, c = C.useState()[0];
      return c = typeof c.then == "function" ? q5(c) : c, C = C.useState()[0], (W !== null ? W.memoizedState : null) !== C && (Z.flags |= 1024), c;
    }
    function d0() {
      var C = c7 !== 0;
      return c7 = 0, C;
    }
    function f0(C, c, a) {
      c.updateQueue = C.updateQueue, c.flags &= -2053, C.lanes &= ~a;
    }
    function M0(C) {
      if (C7) {
        for (C = C.memoizedState; C !== null; ) {
          var c = C.queue;
          c !== null && (c.pending = null), C = C.next;
        }
        C7 = false;
      }
      _2 = 0, p1 = W = Z = null, N4 = false, v5 = c7 = 0, y4 = null;
    }
    function x1() {
      var C = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
      return p1 === null ? Z.memoizedState = p1 = C : p1 = p1.next = C, p1;
    }
    function f1() {
      if (W === null) {
        var C = Z.alternate;
        C = C !== null ? C.memoizedState : null;
      } else C = W.next;
      var c = p1 === null ? Z.memoizedState : p1.next;
      if (c !== null) p1 = c, W = C;
      else {
        if (C === null) throw Z.alternate === null ? Error(m(467)) : Error(m(310));
        W = C, C = { memoizedState: W.memoizedState, baseState: W.baseState, baseQueue: W.baseQueue, queue: W.queue, next: null }, p1 === null ? Z.memoizedState = p1 = C : p1 = p1.next = C;
      }
      return p1;
    }
    function A7() {
      return { lastEffect: null, events: null, stores: null, memoCache: null };
    }
    function q5(C) {
      var c = v5;
      return v5 += 1, y4 === null && (y4 = []), C = Ra(y4, C, c), c = Z, (p1 === null ? c.memoizedState : p1.next) === null && (c = c.alternate, j.H = c === null || c.memoizedState === null ? jl : r0), C;
    }
    function j7(C) {
      if (C !== null && typeof C == "object") {
        if (typeof C.then == "function") return q5(C);
        if (C.$$typeof === U2) return y1(C);
      }
      throw Error(m(438, String(C)));
    }
    function p0(C) {
      var c = null, a = Z.updateQueue;
      if (a !== null && (c = a.memoCache), c == null) {
        var l = Z.alternate;
        l !== null && (l = l.updateQueue, l !== null && (l = l.memoCache, l != null && (c = { data: l.data.map(function(t) {
          return t.slice();
        }), index: 0 })));
      }
      if (c == null && (c = { data: [], index: 0 }), a === null && (a = A7(), Z.updateQueue = a), a.memoCache = c, a = c.data[c.index], a === void 0) for (a = c.data[c.index] = Array(C), l = 0; l < C; l++) a[l] = je;
      return c.index++, a;
    }
    function q2(C, c) {
      return typeof c == "function" ? c(C) : c;
    }
    function O6(C) {
      var c = f1();
      return n0(c, W, C);
    }
    function n0(C, c, a) {
      var l = C.queue;
      if (l === null) throw Error(m(311));
      l.lastRenderedReducer = a;
      var t = C.baseQueue, i = l.pending;
      if (i !== null) {
        if (t !== null) {
          var e = t.next;
          t.next = i.next, i.next = e;
        }
        c.baseQueue = t = i, l.pending = null;
      }
      if (i = C.baseState, t === null) C.memoizedState = i;
      else {
        c = t.next;
        var d = e = null, f = null, M = c, o = false;
        do {
          var z = M.lane & -536870913;
          if (z !== M.lane ? (Y & z) === z : (_2 & z) === z) {
            var h = M.revertLane;
            if (h === 0) f !== null && (f = f.next = { lane: 0, revertLane: 0, gesture: null, action: M.action, hasEagerState: M.hasEagerState, eagerState: M.eagerState, next: null }), z === I4 && (o = true);
            else if ((_2 & h) === h) {
              M = M.next, h === I4 && (o = true);
              continue;
            } else z = { lane: 0, revertLane: M.revertLane, gesture: null, action: M.action, hasEagerState: M.hasEagerState, eagerState: M.eagerState, next: null }, f === null ? (d = f = z, e = i) : f = f.next = z, Z.lanes |= h, y3 |= h;
            z = M.action, G3 && a(i, z), i = M.hasEagerState ? M.eagerState : a(i, z);
          } else h = { lane: z, revertLane: M.revertLane, gesture: M.gesture, action: M.action, hasEagerState: M.hasEagerState, eagerState: M.eagerState, next: null }, f === null ? (d = f = h, e = i) : f = f.next = h, Z.lanes |= z, y3 |= z;
          M = M.next;
        } while (M !== null && M !== c);
        if (f === null ? e = i : f.next = d, !K1(i, C.memoizedState) && (o1 = true, o && (a = g4, a !== null))) throw a;
        C.memoizedState = i, C.baseState = e, C.baseQueue = f, l.lastRenderedState = i;
      }
      return t === null && (l.lanes = 0), [C.memoizedState, l.dispatch];
    }
    function A8(C) {
      var c = f1(), a = c.queue;
      if (a === null) throw Error(m(311));
      a.lastRenderedReducer = C;
      var l = a.dispatch, t = a.pending, i = c.memoizedState;
      if (t !== null) {
        a.pending = null;
        var e = t = t.next;
        do
          i = C(i, e.action), e = e.next;
        while (e !== t);
        K1(i, c.memoizedState) || (o1 = true), c.memoizedState = i, c.baseQueue === null && (c.baseState = i), a.lastRenderedState = i;
      }
      return [i, l];
    }
    function Pa(C, c, a) {
      var l = Z, t = f1(), i = U;
      if (i) {
        if (a === void 0) throw Error(m(407));
        a = a();
      } else a = c();
      var e = !K1((W || t).memoizedState, a);
      if (e && (t.memoizedState = a, o1 = true), t = t.queue, h0(Cl.bind(null, l, t, C), [C]), t.getSnapshot !== c || e || p1 !== null && p1.memoizedState.tag & 1) {
        if (l.flags |= 2048, T4(9, { destroy: void 0 }, $a.bind(null, l, t, a, c), null), X === null) throw Error(m(349));
        i || (_2 & 127) !== 0 || Fa(l, c, a);
      }
      return a;
    }
    function Fa(C, c, a) {
      C.flags |= 16384, C = { getSnapshot: c, value: a }, c = Z.updateQueue, c === null ? (c = A7(), Z.updateQueue = c, c.stores = [C]) : (a = c.stores, a === null ? c.stores = [C] : a.push(C));
    }
    function $a(C, c, a, l) {
      c.value = a, c.getSnapshot = l, cl(c) && al(C);
    }
    function Cl(C, c, a) {
      return a(function() {
        cl(c) && al(C);
      });
    }
    function cl(C) {
      var c = C.getSnapshot;
      C = C.value;
      try {
        var a = c();
        return !K1(C, a);
      } catch {
        return true;
      }
    }
    function al(C) {
      var c = J3(C, 2);
      c !== null && U1(c, C, 2);
    }
    function u9(C) {
      var c = x1();
      if (typeof C == "function") {
        var a = C;
        if (C = a(), G3) {
          e3(true);
          try {
            a();
          } finally {
            e3(false);
          }
        }
      }
      return c.memoizedState = c.baseState = C, c.queue = { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: q2, lastRenderedState: C }, c;
    }
    function ll(C, c, a, l) {
      return C.baseState = a, n0(C, W, typeof l == "function" ? l : q2);
    }
    function Gd(C, c, a, l, t) {
      if (I7(C)) throw Error(m(485));
      if (C = c.action, C !== null) {
        var i = { payload: t, action: C, next: null, isTransition: true, status: "pending", value: null, reason: null, listeners: [], then: function(e) {
          i.listeners.push(e);
        } };
        j.T !== null ? a(true) : i.isTransition = false, l(i), a = c.pending, a === null ? (i.next = c.pending = i, tl(c, i)) : (i.next = a.next, c.pending = a.next = i);
      }
    }
    function tl(C, c) {
      var a = c.action, l = c.payload, t = C.state;
      if (c.isTransition) {
        var i = j.T, e = {};
        j.T = e;
        try {
          var d = a(t, l), f = j.S;
          f !== null && f(e, d), lc(C, c, d);
        } catch (M) {
          s9(C, c, M);
        } finally {
          i !== null && e.types !== null && (i.types = e.types), j.T = i;
        }
      } else try {
        i = a(t, l), lc(C, c, i);
      } catch (M) {
        s9(C, c, M);
      }
    }
    function lc(C, c, a) {
      a !== null && typeof a == "object" && typeof a.then == "function" ? a.then(function(l) {
        tc(C, c, l);
      }, function(l) {
        return s9(C, c, l);
      }) : tc(C, c, a);
    }
    function tc(C, c, a) {
      c.status = "fulfilled", c.value = a, il(c), C.state = a, c = C.pending, c !== null && (a = c.next, a === c ? C.pending = null : (a = a.next, c.next = a, tl(C, a)));
    }
    function s9(C, c, a) {
      var l = C.pending;
      if (C.pending = null, l !== null) {
        l = l.next;
        do
          c.status = "rejected", c.reason = a, il(c), c = c.next;
        while (c !== l);
      }
      C.action = null;
    }
    function il(C) {
      C = C.listeners;
      for (var c = 0; c < C.length; c++) (0, C[c])();
    }
    function el(C, c) {
      return c;
    }
    function ic(C, c) {
      if (U) {
        var a = X.formState;
        if (a !== null) {
          C: {
            var l = Z;
            if (U) {
              if ($) {
                c: {
                  for (var t = $, i = f2; t.nodeType !== 8; ) {
                    if (!i) {
                      t = null;
                      break c;
                    }
                    if (t = p2(t.nextSibling), t === null) {
                      t = null;
                      break c;
                    }
                  }
                  i = t.data, t = i === "F!" || i === "F" ? t : null;
                }
                if (t) {
                  $ = p2(t.nextSibling), l = t.data === "F!";
                  break C;
                }
              }
              L3(l);
            }
            l = false;
          }
          l && (c = a[0]);
        }
      }
      return a = x1(), a.memoizedState = a.baseState = c, l = { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: el, lastRenderedState: c }, a.queue = l, a = Nl.bind(null, Z, l), l.dispatch = a, l = u9(false), i = z0.bind(null, Z, false, l.queue), l = x1(), t = { state: c, dispatch: null, action: C, pending: null }, l.queue = t, a = Gd.bind(null, Z, t, i, a), t.dispatch = a, l.memoizedState = C, [c, a, false];
    }
    function ec(C) {
      var c = f1();
      return dl(c, W, C);
    }
    function dl(C, c, a) {
      if (c = n0(C, c, el)[0], C = O6(q2)[0], typeof c == "object" && c !== null && typeof c.then == "function") try {
        var l = q5(c);
      } catch (e) {
        throw e === k4 ? y7 : e;
      }
      else l = c;
      c = f1();
      var t = c.queue, i = t.dispatch;
      return a !== c.memoizedState && (Z.flags |= 2048, T4(9, { destroy: void 0 }, Bd.bind(null, t, a), null)), [l, i, C];
    }
    function Bd(C, c) {
      C.action = c;
    }
    function dc(C) {
      var c = f1(), a = W;
      if (a !== null) return dl(c, a, C);
      f1(), c = c.memoizedState, a = f1();
      var l = a.queue.dispatch;
      return a.memoizedState = C, [c, l, false];
    }
    function T4(C, c, a, l) {
      return C = { tag: C, create: a, deps: l, inst: c, next: null }, c = Z.updateQueue, c === null && (c = A7(), Z.updateQueue = c), a = c.lastEffect, a === null ? c.lastEffect = C.next = C : (l = a.next, a.next = C, C.next = l, c.lastEffect = C), C;
    }
    function fl() {
      return f1().memoizedState;
    }
    function S6(C, c, a, l) {
      var t = x1();
      Z.flags |= C, t.memoizedState = T4(1 | c, { destroy: void 0 }, a, l === void 0 ? null : l);
    }
    function D7(C, c, a, l) {
      var t = f1();
      l = l === void 0 ? null : l;
      var i = t.memoizedState.inst;
      W !== null && l !== null && i0(l, W.memoizedState.deps) ? t.memoizedState = T4(c, i, a, l) : (Z.flags |= C, t.memoizedState = T4(1 | c, i, a, l));
    }
    function fc(C, c) {
      S6(8390656, 8, C, c);
    }
    function h0(C, c) {
      D7(2048, 8, C, c);
    }
    function Rd(C) {
      Z.flags |= 4;
      var c = Z.updateQueue;
      if (c === null) c = A7(), Z.updateQueue = c, c.events = [C];
      else {
        var a = c.events;
        a === null ? c.events = [C] : a.push(C);
      }
    }
    function Ml(C) {
      var c = f1().memoizedState;
      return Rd({ ref: c, nextImpl: C }), function() {
        if ((G & 2) !== 0) throw Error(m(440));
        return c.impl.apply(void 0, arguments);
      };
    }
    function pl(C, c) {
      return D7(4, 2, C, c);
    }
    function nl(C, c) {
      return D7(4, 4, C, c);
    }
    function hl(C, c) {
      if (typeof c == "function") {
        C = C();
        var a = c(C);
        return function() {
          typeof a == "function" ? a() : c(null);
        };
      }
      if (c != null) return C = C(), c.current = C, function() {
        c.current = null;
      };
    }
    function ol(C, c, a) {
      a = a != null ? a.concat([C]) : null, D7(4, 4, hl.bind(null, c, C), a);
    }
    function o0() {
    }
    function ul(C, c) {
      var a = f1();
      c = c === void 0 ? null : c;
      var l = a.memoizedState;
      return c !== null && i0(c, l[1]) ? l[0] : (a.memoizedState = [C, c], C);
    }
    function sl(C, c) {
      var a = f1();
      c = c === void 0 ? null : c;
      var l = a.memoizedState;
      if (c !== null && i0(c, l[1])) return l[0];
      if (l = C(), G3) {
        e3(true);
        try {
          C();
        } finally {
          e3(false);
        }
      }
      return a.memoizedState = [l, c], l;
    }
    function u0(C, c, a) {
      return a === void 0 || (_2 & 1073741824) !== 0 && (Y & 261930) === 0 ? C.memoizedState = c : (C.memoizedState = a, C = lt(), Z.lanes |= C, y3 |= C, a);
    }
    function zl(C, c, a, l) {
      return K1(a, c) ? a : Z4.current !== null ? (C = u0(C, a, l), K1(C, c) || (o1 = true), C) : (_2 & 42) === 0 || (_2 & 1073741824) !== 0 && (Y & 261930) === 0 ? (o1 = true, C.memoizedState = a) : (C = lt(), Z.lanes |= C, y3 |= C, c);
    }
    function rl(C, c, a, l, t) {
      var i = B.p;
      B.p = i !== 0 && 8 > i ? i : 8;
      var e = j.T, d = {};
      j.T = d, z0(C, false, c, a);
      try {
        var f = t(), M = j.S;
        if (M !== null && M(d, f), f !== null && typeof f == "object" && typeof f.then == "function") {
          var o = kd(f, l);
          m5(C, c, o, V1(C));
        } else m5(C, c, l, V1(C));
      } catch (z) {
        m5(C, c, { then: function() {
        }, status: "rejected", reason: z }, V1());
      } finally {
        B.p = i, e !== null && d.types !== null && (e.types = d.types), j.T = e;
      }
    }
    function _d() {
    }
    function z9(C, c, a, l) {
      if (C.tag !== 5) throw Error(m(476));
      var t = ml(C).queue;
      rl(C, t, c, O3, a === null ? _d : function() {
        return bl(C), a(l);
      });
    }
    function ml(C) {
      var c = C.memoizedState;
      if (c !== null) return c;
      c = { memoizedState: O3, baseState: O3, baseQueue: null, queue: { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: q2, lastRenderedState: O3 }, next: null };
      var a = {};
      return c.next = { memoizedState: a, baseState: a, baseQueue: null, queue: { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: q2, lastRenderedState: a }, next: null }, C.memoizedState = c, C = C.alternate, C !== null && (C.memoizedState = c), c;
    }
    function bl(C) {
      var c = ml(C);
      c.next === null && (c = C.alternate.memoizedState), m5(C, c.next.queue, {}, V1());
    }
    function s0() {
      return y1(E5);
    }
    function gl() {
      return f1().memoizedState;
    }
    function Ll() {
      return f1().memoizedState;
    }
    function qd(C) {
      for (var c = C.return; c !== null; ) {
        switch (c.tag) {
          case 24:
          case 3:
            var a = V1();
            C = o3(a);
            var l = u3(c, C, a);
            l !== null && (U1(l, c, a), s5(l, c, a)), c = { cache: C0() }, C.payload = c;
            return;
        }
        c = c.return;
      }
    }
    function Jd(C, c, a) {
      var l = V1();
      a = { lane: l, revertLane: 0, gesture: null, action: a, hasEagerState: false, eagerState: null, next: null }, I7(C) ? yl(c, a) : (a = K9(C, c, a, l), a !== null && (U1(a, C, l), Al(a, c, l)));
    }
    function Nl(C, c, a) {
      var l = V1();
      m5(C, c, a, l);
    }
    function m5(C, c, a, l) {
      var t = { lane: l, revertLane: 0, gesture: null, action: a, hasEagerState: false, eagerState: null, next: null };
      if (I7(C)) yl(c, t);
      else {
        var i = C.alternate;
        if (C.lanes === 0 && (i === null || i.lanes === 0) && (i = c.lastRenderedReducer, i !== null)) try {
          var e = c.lastRenderedState, d = i(e, a);
          if (t.hasEagerState = true, t.eagerState = d, K1(d, e)) return N7(C, c, t, 0), X === null && L7(), false;
        } catch {
        }
        if (a = K9(C, c, t, l), a !== null) return U1(a, C, l), Al(a, c, l), true;
      }
      return false;
    }
    function z0(C, c, a, l) {
      if (l = { lane: 2, revertLane: j0(), gesture: null, action: l, hasEagerState: false, eagerState: null, next: null }, I7(C)) {
        if (c) throw Error(m(479));
      } else c = K9(C, a, l, 2), c !== null && U1(c, C, 2);
    }
    function I7(C) {
      var c = C.alternate;
      return C === Z || c !== null && c === Z;
    }
    function yl(C, c) {
      N4 = C7 = true;
      var a = C.pending;
      a === null ? c.next = c : (c.next = a.next, a.next = c), C.pending = c;
    }
    function Al(C, c, a) {
      if ((a & 4194048) !== 0) {
        var l = c.lanes;
        l &= C.pendingLanes, a |= l, c.lanes = a, Ma(C, a);
      }
    }
    var w5 = { readContext: y1, use: j7, useCallback: i1, useContext: i1, useEffect: i1, useImperativeHandle: i1, useLayoutEffect: i1, useInsertionEffect: i1, useMemo: i1, useReducer: i1, useRef: i1, useState: i1, useDebugValue: i1, useDeferredValue: i1, useTransition: i1, useSyncExternalStore: i1, useId: i1, useHostTransitionStatus: i1, useFormState: i1, useActionState: i1, useOptimistic: i1, useMemoCache: i1, useCacheRefresh: i1 };
    w5.useEffectEvent = i1;
    var jl = { readContext: y1, use: j7, useCallback: function(C, c) {
      return x1().memoizedState = [C, c === void 0 ? null : c], C;
    }, useContext: y1, useEffect: fc, useImperativeHandle: function(C, c, a) {
      a = a != null ? a.concat([C]) : null, S6(4194308, 4, hl.bind(null, c, C), a);
    }, useLayoutEffect: function(C, c) {
      return S6(4194308, 4, C, c);
    }, useInsertionEffect: function(C, c) {
      S6(4, 2, C, c);
    }, useMemo: function(C, c) {
      var a = x1();
      c = c === void 0 ? null : c;
      var l = C();
      if (G3) {
        e3(true);
        try {
          C();
        } finally {
          e3(false);
        }
      }
      return a.memoizedState = [l, c], l;
    }, useReducer: function(C, c, a) {
      var l = x1();
      if (a !== void 0) {
        var t = a(c);
        if (G3) {
          e3(true);
          try {
            a(c);
          } finally {
            e3(false);
          }
        }
      } else t = c;
      return l.memoizedState = l.baseState = t, C = { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: C, lastRenderedState: t }, l.queue = C, C = C.dispatch = Jd.bind(null, Z, C), [l.memoizedState, C];
    }, useRef: function(C) {
      var c = x1();
      return C = { current: C }, c.memoizedState = C;
    }, useState: function(C) {
      C = u9(C);
      var c = C.queue, a = Nl.bind(null, Z, c);
      return c.dispatch = a, [C.memoizedState, a];
    }, useDebugValue: o0, useDeferredValue: function(C, c) {
      var a = x1();
      return u0(a, C, c);
    }, useTransition: function() {
      var C = u9(false);
      return C = rl.bind(null, Z, C.queue, true, false), x1().memoizedState = C, [false, C];
    }, useSyncExternalStore: function(C, c, a) {
      var l = Z, t = x1();
      if (U) {
        if (a === void 0) throw Error(m(407));
        a = a();
      } else {
        if (a = c(), X === null) throw Error(m(349));
        (Y & 127) !== 0 || Fa(l, c, a);
      }
      t.memoizedState = a;
      var i = { value: a, getSnapshot: c };
      return t.queue = i, fc(Cl.bind(null, l, i, C), [C]), l.flags |= 2048, T4(9, { destroy: void 0 }, $a.bind(null, l, i, a, c), null), a;
    }, useId: function() {
      var C = x1(), c = X.identifierPrefix;
      if (U) {
        var a = A2, l = y2;
        a = (l & ~(1 << 32 - X1(l) - 1)).toString(32) + a, c = "_" + c + "R_" + a, a = c7++, 0 < a && (c += "H" + a.toString(32)), c += "_";
      } else a = Qd++, c = "_" + c + "r_" + a.toString(32) + "_";
      return C.memoizedState = c;
    }, useHostTransitionStatus: s0, useFormState: ic, useActionState: ic, useOptimistic: function(C) {
      var c = x1();
      c.memoizedState = c.baseState = C;
      var a = { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: null, lastRenderedState: null };
      return c.queue = a, c = z0.bind(null, Z, true, a), a.dispatch = c, [C, c];
    }, useMemoCache: p0, useCacheRefresh: function() {
      return x1().memoizedState = qd.bind(null, Z);
    }, useEffectEvent: function(C) {
      var c = x1(), a = { impl: C };
      return c.memoizedState = a, function() {
        if ((G & 2) !== 0) throw Error(m(440));
        return a.impl.apply(void 0, arguments);
      };
    } }, r0 = { readContext: y1, use: j7, useCallback: ul, useContext: y1, useEffect: h0, useImperativeHandle: ol, useInsertionEffect: pl, useLayoutEffect: nl, useMemo: sl, useReducer: O6, useRef: fl, useState: function() {
      return O6(q2);
    }, useDebugValue: o0, useDeferredValue: function(C, c) {
      var a = f1();
      return zl(a, W.memoizedState, C, c);
    }, useTransition: function() {
      var C = O6(q2)[0], c = f1().memoizedState;
      return [typeof C == "boolean" ? C : q5(C), c];
    }, useSyncExternalStore: Pa, useId: gl, useHostTransitionStatus: s0, useFormState: ec, useActionState: ec, useOptimistic: function(C, c) {
      var a = f1();
      return ll(a, W, C, c);
    }, useMemoCache: p0, useCacheRefresh: Ll };
    r0.useEffectEvent = Ml;
    var Dl = { readContext: y1, use: j7, useCallback: ul, useContext: y1, useEffect: h0, useImperativeHandle: ol, useInsertionEffect: pl, useLayoutEffect: nl, useMemo: sl, useReducer: A8, useRef: fl, useState: function() {
      return A8(q2);
    }, useDebugValue: o0, useDeferredValue: function(C, c) {
      var a = f1();
      return W === null ? u0(a, C, c) : zl(a, W.memoizedState, C, c);
    }, useTransition: function() {
      var C = A8(q2)[0], c = f1().memoizedState;
      return [typeof C == "boolean" ? C : q5(C), c];
    }, useSyncExternalStore: Pa, useId: gl, useHostTransitionStatus: s0, useFormState: dc, useActionState: dc, useOptimistic: function(C, c) {
      var a = f1();
      return W !== null ? ll(a, W, C, c) : (a.baseState = C, [C, a.queue.dispatch]);
    }, useMemoCache: p0, useCacheRefresh: Ll };
    Dl.useEffectEvent = Ml;
    function j8(C, c, a, l) {
      c = C.memoizedState, a = a(l, c), a = a == null ? c : C1({}, c, a), C.memoizedState = a, C.lanes === 0 && (C.updateQueue.baseState = a);
    }
    var r9 = { enqueueSetState: function(C, c, a) {
      C = C._reactInternals;
      var l = V1(), t = o3(l);
      t.payload = c, a != null && (t.callback = a), c = u3(C, t, l), c !== null && (U1(c, C, l), s5(c, C, l));
    }, enqueueReplaceState: function(C, c, a) {
      C = C._reactInternals;
      var l = V1(), t = o3(l);
      t.tag = 1, t.payload = c, a != null && (t.callback = a), c = u3(C, t, l), c !== null && (U1(c, C, l), s5(c, C, l));
    }, enqueueForceUpdate: function(C, c) {
      C = C._reactInternals;
      var a = V1(), l = o3(a);
      l.tag = 2, c != null && (l.callback = c), c = u3(C, l, a), c !== null && (U1(c, C, a), s5(c, C, a));
    } };
    function Mc(C, c, a, l, t, i, e) {
      return C = C.stateNode, typeof C.shouldComponentUpdate == "function" ? C.shouldComponentUpdate(l, i, e) : c.prototype && c.prototype.isPureReactComponent ? !I5(a, l) || !I5(t, i) : true;
    }
    function pc(C, c, a, l) {
      C = c.state, typeof c.componentWillReceiveProps == "function" && c.componentWillReceiveProps(a, l), typeof c.UNSAFE_componentWillReceiveProps == "function" && c.UNSAFE_componentWillReceiveProps(a, l), c.state !== C && r9.enqueueReplaceState(c, c.state, null);
    }
    function B3(C, c) {
      var a = c;
      if ("ref" in c) {
        a = {};
        for (var l in c) l !== "ref" && (a[l] = c[l]);
      }
      if (C = C.defaultProps) {
        a === c && (a = C1({}, a));
        for (var t in C) a[t] === void 0 && (a[t] = C[t]);
      }
      return a;
    }
    function Il(C) {
      W6(C);
    }
    function Zl(C) {
      console.error(C);
    }
    function Tl(C) {
      W6(C);
    }
    function a7(C, c) {
      try {
        var a = C.onUncaughtError;
        a(c.value, { componentStack: c.stack });
      } catch (l) {
        setTimeout(function() {
          throw l;
        });
      }
    }
    function nc(C, c, a) {
      try {
        var l = C.onCaughtError;
        l(a.value, { componentStack: a.stack, errorBoundary: c.tag === 1 ? c.stateNode : null });
      } catch (t) {
        setTimeout(function() {
          throw t;
        });
      }
    }
    function m9(C, c, a) {
      return a = o3(a), a.tag = 3, a.payload = { element: null }, a.callback = function() {
        a7(C, c);
      }, a;
    }
    function xl(C) {
      return C = o3(C), C.tag = 3, C;
    }
    function vl(C, c, a, l) {
      var t = a.type.getDerivedStateFromError;
      if (typeof t == "function") {
        var i = l.value;
        C.payload = function() {
          return t(i);
        }, C.callback = function() {
          nc(c, a, l);
        };
      }
      var e = a.stateNode;
      e !== null && typeof e.componentDidCatch == "function" && (C.callback = function() {
        nc(c, a, l), typeof t != "function" && (s3 === null ? s3 = /* @__PURE__ */ new Set([this]) : s3.add(this));
        var d = l.stack;
        this.componentDidCatch(l.value, { componentStack: d !== null ? d : "" });
      });
    }
    function Wd(C, c, a, l, t) {
      if (a.flags |= 32768, l !== null && typeof l == "object" && typeof l.then == "function") {
        if (c = a.alternate, c !== null && U4(c, a, t, true), a = P1.current, a !== null) {
          switch (a.tag) {
            case 31:
            case 13:
              return M2 === null ? d7() : a.alternate === null && e1 === 0 && (e1 = 3), a.flags &= -257, a.flags |= 65536, a.lanes = t, l === P6 ? a.flags |= 16384 : (c = a.updateQueue, c === null ? a.updateQueue = /* @__PURE__ */ new Set([l]) : c.add(l), Y8(C, l, t)), false;
            case 22:
              return a.flags |= 65536, l === P6 ? a.flags |= 16384 : (c = a.updateQueue, c === null ? (c = { transitions: null, markerInstances: null, retryQueue: /* @__PURE__ */ new Set([l]) }, a.updateQueue = c) : (a = c.retryQueue, a === null ? c.retryQueue = /* @__PURE__ */ new Set([l]) : a.add(l)), Y8(C, l, t)), false;
          }
          throw Error(m(435, a.tag));
        }
        return Y8(C, l, t), d7(), false;
      }
      if (U) return c = P1.current, c !== null ? ((c.flags & 65536) === 0 && (c.flags |= 256), c.flags |= 65536, c.lanes = t, l !== i9 && (C = Error(m(422), { cause: l }), T5(d2(C, a)))) : (l !== i9 && (c = Error(m(423), { cause: l }), T5(d2(c, a))), C = C.current.alternate, C.flags |= 65536, t &= -t, C.lanes |= t, l = d2(l, a), t = m9(C.stateNode, l, t), y8(C, t), e1 !== 4 && (e1 = 2)), false;
      var i = Error(m(520), { cause: l });
      if (i = d2(i, a), L5 === null ? L5 = [i] : L5.push(i), e1 !== 4 && (e1 = 2), c === null) return true;
      l = d2(l, a), a = c;
      do {
        switch (a.tag) {
          case 3:
            return a.flags |= 65536, C = t & -t, a.lanes |= C, C = m9(a.stateNode, l, C), y8(a, C), false;
          case 1:
            if (c = a.type, i = a.stateNode, (a.flags & 128) === 0 && (typeof c.getDerivedStateFromError == "function" || i !== null && typeof i.componentDidCatch == "function" && (s3 === null || !s3.has(i)))) return a.flags |= 65536, t &= -t, a.lanes |= t, t = xl(t), vl(t, C, a, l), y8(a, t), false;
        }
        a = a.return;
      } while (a !== null);
      return false;
    }
    var m0 = Error(m(461)), o1 = false;
    function g1(C, c, a, l) {
      c.child = C === null ? qa(c, null, a, l) : H3(c, C.child, a, l);
    }
    function hc(C, c, a, l, t) {
      a = a.render;
      var i = c.ref;
      if ("ref" in l) {
        var e = {};
        for (var d in l) d !== "ref" && (e[d] = l[d]);
      } else e = l;
      return Q3(c), l = e0(C, c, a, e, i, t), d = d0(), C !== null && !o1 ? (f0(C, c, t), J2(C, c, t)) : (U && d && F9(c), c.flags |= 1, g1(C, c, l, t), c.child);
    }
    function oc(C, c, a, l, t) {
      if (C === null) {
        var i = a.type;
        return typeof i == "function" && !P9(i) && i.defaultProps === void 0 && a.compare === null ? (c.tag = 15, c.type = i, wl(C, c, i, l, t)) : (C = v6(a.type, null, l, c, c.mode, t), C.ref = c.ref, C.return = c, c.child = C);
      }
      if (i = C.child, !b0(C, t)) {
        var e = i.memoizedProps;
        if (a = a.compare, a = a !== null ? a : I5, a(e, l) && C.ref === c.ref) return J2(C, c, t);
      }
      return c.flags |= 1, C = H2(i, l), C.ref = c.ref, C.return = c, c.child = C;
    }
    function wl(C, c, a, l, t) {
      if (C !== null) {
        var i = C.memoizedProps;
        if (I5(i, l) && C.ref === c.ref) if (o1 = false, c.pendingProps = l = i, b0(C, t)) (C.flags & 131072) !== 0 && (o1 = true);
        else return c.lanes = C.lanes, J2(C, c, t);
      }
      return b9(C, c, a, l, t);
    }
    function Ol(C, c, a, l) {
      var t = l.children, i = C !== null ? C.memoizedState : null;
      if (C === null && c.stateNode === null && (c.stateNode = { _visibility: 1, _pendingMarkers: null, _retryCache: null, _transitions: null }), l.mode === "hidden") {
        if ((c.flags & 128) !== 0) {
          if (i = i !== null ? i.baseLanes | a : a, C !== null) {
            for (l = c.child = C.child, t = 0; l !== null; ) t = t | l.lanes | l.childLanes, l = l.sibling;
            l = t & ~i;
          } else l = 0, c.child = null;
          return uc(C, c, i, a, l);
        }
        if ((a & 536870912) !== 0) c.memoizedState = { baseLanes: 0, cachePool: null }, C !== null && w6(c, i !== null ? i.cachePool : null), i !== null ? ac(c, i) : h9(), Xa(c);
        else return l = c.lanes = 536870912, uc(C, c, i !== null ? i.baseLanes | a : a, a, l);
      } else i !== null ? (w6(c, i.cachePool), ac(c, i), t3(c), c.memoizedState = null) : (C !== null && w6(c, null), h9(), t3(c));
      return g1(C, c, t, a), c.child;
    }
    function M5(C, c) {
      return C !== null && C.tag === 22 || c.stateNode !== null || (c.stateNode = { _visibility: 1, _pendingMarkers: null, _retryCache: null, _transitions: null }), c.sibling;
    }
    function uc(C, c, a, l, t) {
      var i = c0();
      return i = i === null ? null : { parent: h1._currentValue, pool: i }, c.memoizedState = { baseLanes: a, cachePool: i }, C !== null && w6(c, null), h9(), Xa(c), C !== null && U4(C, c, l, true), c.childLanes = t, null;
    }
    function E6(C, c) {
      return c = l7({ mode: c.mode, children: c.children }, C.mode), c.ref = C.ref, C.child = c, c.return = C, c;
    }
    function sc(C, c, a) {
      return H3(c, C.child, null, a), C = E6(c, c.pendingProps), C.flags |= 2, R1(c), c.memoizedState = null, C;
    }
    function Xd(C, c, a) {
      var l = c.pendingProps, t = (c.flags & 128) !== 0;
      if (c.flags &= -129, C === null) {
        if (U) {
          if (l.mode === "hidden") return C = E6(c, l), c.lanes = 536870912, M5(null, C);
          if (o9(c), (C = $) ? (C = jt(C, f2), C = C !== null && C.data === "&" ? C : null, C !== null && (c.memoizedState = { dehydrated: C, treeContext: g3 !== null ? { id: y2, overflow: A2 } : null, retryLane: 536870912, hydrationErrors: null }, a = ka(C), a.return = c, c.child = a, N1 = c, $ = null)) : C = null, C === null) throw L3(c);
          return c.lanes = 536870912, null;
        }
        return E6(c, l);
      }
      var i = C.memoizedState;
      if (i !== null) {
        var e = i.dehydrated;
        if (o9(c), t) if (c.flags & 256) c.flags &= -257, c = sc(C, c, a);
        else if (c.memoizedState !== null) c.child = C.child, c.flags |= 128, c = null;
        else throw Error(m(558));
        else if (o1 || U4(C, c, a, false), t = (a & C.childLanes) !== 0, o1 || t) {
          if (l = X, l !== null && (e = pa(l, a), e !== 0 && e !== i.retryLane)) throw i.retryLane = e, J3(C, e), U1(l, C, e), m0;
          d7(), c = sc(C, c, a);
        } else C = i.treeContext, $ = p2(e.nextSibling), N1 = c, U = true, h3 = null, f2 = false, C !== null && Ha(c, C), c = E6(c, l), c.flags |= 4096;
        return c;
      }
      return C = H2(C.child, { mode: l.mode, children: l.children }), C.ref = c.ref, c.child = C, C.return = c, C;
    }
    function Y6(C, c) {
      var a = c.ref;
      if (a === null) C !== null && C.ref !== null && (c.flags |= 4194816);
      else {
        if (typeof a != "function" && typeof a != "object") throw Error(m(284));
        (C === null || C.ref !== a) && (c.flags |= 4194816);
      }
    }
    function b9(C, c, a, l, t) {
      return Q3(c), a = e0(C, c, a, l, void 0, t), l = d0(), C !== null && !o1 ? (f0(C, c, t), J2(C, c, t)) : (U && l && F9(c), c.flags |= 1, g1(C, c, a, t), c.child);
    }
    function zc(C, c, a, l, t, i) {
      return Q3(c), c.updateQueue = null, a = Ka(c, l, a, t), Va(C), l = d0(), C !== null && !o1 ? (f0(C, c, i), J2(C, c, i)) : (U && l && F9(c), c.flags |= 1, g1(C, c, a, i), c.child);
    }
    function rc(C, c, a, l, t) {
      if (Q3(c), c.stateNode === null) {
        var i = o4, e = a.contextType;
        typeof e == "object" && e !== null && (i = y1(e)), i = new a(l, i), c.memoizedState = i.state !== null && i.state !== void 0 ? i.state : null, i.updater = r9, c.stateNode = i, i._reactInternals = c, i = c.stateNode, i.props = l, i.state = c.memoizedState, i.refs = {}, l0(c), e = a.contextType, i.context = typeof e == "object" && e !== null ? y1(e) : o4, i.state = c.memoizedState, e = a.getDerivedStateFromProps, typeof e == "function" && (j8(c, a, e, l), i.state = c.memoizedState), typeof a.getDerivedStateFromProps == "function" || typeof i.getSnapshotBeforeUpdate == "function" || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (e = i.state, typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount(), e !== i.state && r9.enqueueReplaceState(i, i.state, null), r5(c, l, i, t), z5(), i.state = c.memoizedState), typeof i.componentDidMount == "function" && (c.flags |= 4194308), l = true;
      } else if (C === null) {
        i = c.stateNode;
        var d = c.memoizedProps, f = B3(a, d);
        i.props = f;
        var M = i.context, o = a.contextType;
        e = o4, typeof o == "object" && o !== null && (e = y1(o));
        var z = a.getDerivedStateFromProps;
        o = typeof z == "function" || typeof i.getSnapshotBeforeUpdate == "function", d = c.pendingProps !== d, o || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (d || M !== e) && pc(c, i, l, e), c3 = false;
        var h = c.memoizedState;
        i.state = h, r5(c, l, i, t), z5(), M = c.memoizedState, d || h !== M || c3 ? (typeof z == "function" && (j8(c, a, z, l), M = c.memoizedState), (f = c3 || Mc(c, a, f, l, h, M, e)) ? (o || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount()), typeof i.componentDidMount == "function" && (c.flags |= 4194308)) : (typeof i.componentDidMount == "function" && (c.flags |= 4194308), c.memoizedProps = l, c.memoizedState = M), i.props = l, i.state = M, i.context = e, l = f) : (typeof i.componentDidMount == "function" && (c.flags |= 4194308), l = false);
      } else {
        i = c.stateNode, p9(C, c), e = c.memoizedProps, o = B3(a, e), i.props = o, z = c.pendingProps, h = i.context, M = a.contextType, f = o4, typeof M == "object" && M !== null && (f = y1(M)), d = a.getDerivedStateFromProps, (M = typeof d == "function" || typeof i.getSnapshotBeforeUpdate == "function") || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (e !== z || h !== f) && pc(c, i, l, f), c3 = false, h = c.memoizedState, i.state = h, r5(c, l, i, t), z5();
        var u = c.memoizedState;
        e !== z || h !== u || c3 || C !== null && C.dependencies !== null && K6(C.dependencies) ? (typeof d == "function" && (j8(c, a, d, l), u = c.memoizedState), (o = c3 || Mc(c, a, o, l, h, u, f) || C !== null && C.dependencies !== null && K6(C.dependencies)) ? (M || typeof i.UNSAFE_componentWillUpdate != "function" && typeof i.componentWillUpdate != "function" || (typeof i.componentWillUpdate == "function" && i.componentWillUpdate(l, u, f), typeof i.UNSAFE_componentWillUpdate == "function" && i.UNSAFE_componentWillUpdate(l, u, f)), typeof i.componentDidUpdate == "function" && (c.flags |= 4), typeof i.getSnapshotBeforeUpdate == "function" && (c.flags |= 1024)) : (typeof i.componentDidUpdate != "function" || e === C.memoizedProps && h === C.memoizedState || (c.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || e === C.memoizedProps && h === C.memoizedState || (c.flags |= 1024), c.memoizedProps = l, c.memoizedState = u), i.props = l, i.state = u, i.context = f, l = o) : (typeof i.componentDidUpdate != "function" || e === C.memoizedProps && h === C.memoizedState || (c.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || e === C.memoizedProps && h === C.memoizedState || (c.flags |= 1024), l = false);
      }
      return i = l, Y6(C, c), l = (c.flags & 128) !== 0, i || l ? (i = c.stateNode, a = l && typeof a.getDerivedStateFromError != "function" ? null : i.render(), c.flags |= 1, C !== null && l ? (c.child = H3(c, C.child, null, t), c.child = H3(c, null, a, t)) : g1(C, c, a, t), c.memoizedState = i.state, C = c.child) : C = J2(C, c, t), C;
    }
    function mc(C, c, a, l) {
      return k3(), c.flags |= 256, g1(C, c, a, l), c.child;
    }
    var D8 = { dehydrated: null, treeContext: null, retryLane: 0, hydrationErrors: null };
    function I8(C) {
      return { baseLanes: C, cachePool: Ba() };
    }
    function Z8(C, c, a) {
      return C = C !== null ? C.childLanes & ~a : 0, c && (C |= q1), C;
    }
    function Sl(C, c, a) {
      var l = c.pendingProps, t = false, i = (c.flags & 128) !== 0, e;
      if ((e = i) || (e = C !== null && C.memoizedState === null ? false : (d1.current & 2) !== 0), e && (t = true, c.flags &= -129), e = (c.flags & 32) !== 0, c.flags &= -33, C === null) {
        if (U) {
          if (t ? l3(c) : t3(c), (C = $) ? (C = jt(C, f2), C = C !== null && C.data !== "&" ? C : null, C !== null && (c.memoizedState = { dehydrated: C, treeContext: g3 !== null ? { id: y2, overflow: A2 } : null, retryLane: 536870912, hydrationErrors: null }, a = ka(C), a.return = c, c.child = a, N1 = c, $ = null)) : C = null, C === null) throw L3(c);
          return O9(C) ? c.lanes = 32 : c.lanes = 536870912, null;
        }
        var d = l.children;
        return l = l.fallback, t ? (t3(c), t = c.mode, d = l7({ mode: "hidden", children: d }, t), l = S3(l, t, a, null), d.return = c, l.return = c, d.sibling = l, c.child = d, l = c.child, l.memoizedState = I8(a), l.childLanes = Z8(C, e, a), c.memoizedState = D8, M5(null, l)) : (l3(c), g9(c, d));
      }
      var f = C.memoizedState;
      if (f !== null && (d = f.dehydrated, d !== null)) {
        if (i) c.flags & 256 ? (l3(c), c.flags &= -257, c = T8(C, c, a)) : c.memoizedState !== null ? (t3(c), c.child = C.child, c.flags |= 128, c = null) : (t3(c), d = l.fallback, t = c.mode, l = l7({ mode: "visible", children: l.children }, t), d = S3(d, t, a, null), d.flags |= 2, l.return = c, d.return = c, l.sibling = d, c.child = l, H3(c, C.child, null, a), l = c.child, l.memoizedState = I8(a), l.childLanes = Z8(C, e, a), c.memoizedState = D8, c = M5(null, l));
        else if (l3(c), O9(d)) {
          if (e = d.nextSibling && d.nextSibling.dataset, e) var M = e.dgst;
          e = M, l = Error(m(419)), l.stack = "", l.digest = e, T5({ value: l, source: null, stack: null }), c = T8(C, c, a);
        } else if (o1 || U4(C, c, a, false), e = (a & C.childLanes) !== 0, o1 || e) {
          if (e = X, e !== null && (l = pa(e, a), l !== 0 && l !== f.retryLane)) throw f.retryLane = l, J3(C, l), U1(e, C, l), m0;
          w9(d) || d7(), c = T8(C, c, a);
        } else w9(d) ? (c.flags |= 192, c.child = C.child, c = null) : (C = f.treeContext, $ = p2(d.nextSibling), N1 = c, U = true, h3 = null, f2 = false, C !== null && Ha(c, C), c = g9(c, l.children), c.flags |= 4096);
        return c;
      }
      return t ? (t3(c), d = l.fallback, t = c.mode, f = C.child, M = f.sibling, l = H2(f, { mode: "hidden", children: l.children }), l.subtreeFlags = f.subtreeFlags & 65011712, M !== null ? d = H2(M, d) : (d = S3(d, t, a, null), d.flags |= 2), d.return = c, l.return = c, l.sibling = d, c.child = l, M5(null, l), l = c.child, d = C.child.memoizedState, d === null ? d = I8(a) : (t = d.cachePool, t !== null ? (f = h1._currentValue, t = t.parent !== f ? { parent: f, pool: f } : t) : t = Ba(), d = { baseLanes: d.baseLanes | a, cachePool: t }), l.memoizedState = d, l.childLanes = Z8(C, e, a), c.memoizedState = D8, M5(C.child, l)) : (l3(c), a = C.child, C = a.sibling, a = H2(a, { mode: "visible", children: l.children }), a.return = c, a.sibling = null, C !== null && (e = c.deletions, e === null ? (c.deletions = [C], c.flags |= 16) : e.push(C)), c.child = a, c.memoizedState = null, a);
    }
    function g9(C, c) {
      return c = l7({ mode: "visible", children: c }, C.mode), c.return = C, C.child = c;
    }
    function l7(C, c) {
      return C = _1(22, C, null, c), C.lanes = 0, C;
    }
    function T8(C, c, a) {
      return H3(c, C.child, null, a), C = g9(c, c.pendingProps.children), C.flags |= 2, c.memoizedState = null, C;
    }
    function bc(C, c, a) {
      C.lanes |= c;
      var l = C.alternate;
      l !== null && (l.lanes |= c), d9(C.return, c, a);
    }
    function x8(C, c, a, l, t, i) {
      var e = C.memoizedState;
      e === null ? C.memoizedState = { isBackwards: c, rendering: null, renderingStartTime: 0, last: l, tail: a, tailMode: t, treeForkCount: i } : (e.isBackwards = c, e.rendering = null, e.renderingStartTime = 0, e.last = l, e.tail = a, e.tailMode = t, e.treeForkCount = i);
    }
    function El(C, c, a) {
      var l = c.pendingProps, t = l.revealOrder, i = l.tail;
      l = l.children;
      var e = d1.current, d = (e & 2) !== 0;
      if (d ? (e = e & 1 | 2, c.flags |= 128) : e &= 1, K(d1, e), g1(C, c, l, a), l = U ? Z5 : 0, !d && C !== null && (C.flags & 128) !== 0) C: for (C = c.child; C !== null; ) {
        if (C.tag === 13) C.memoizedState !== null && bc(C, a, c);
        else if (C.tag === 19) bc(C, a, c);
        else if (C.child !== null) {
          C.child.return = C, C = C.child;
          continue;
        }
        if (C === c) break C;
        for (; C.sibling === null; ) {
          if (C.return === null || C.return === c) break C;
          C = C.return;
        }
        C.sibling.return = C.return, C = C.sibling;
      }
      switch (t) {
        case "forwards":
          for (a = c.child, t = null; a !== null; ) C = a.alternate, C !== null && $6(C) === null && (t = a), a = a.sibling;
          a = t, a === null ? (t = c.child, c.child = null) : (t = a.sibling, a.sibling = null), x8(c, false, t, a, i, l);
          break;
        case "backwards":
        case "unstable_legacy-backwards":
          for (a = null, t = c.child, c.child = null; t !== null; ) {
            if (C = t.alternate, C !== null && $6(C) === null) {
              c.child = t;
              break;
            }
            C = t.sibling, t.sibling = a, a = t, t = C;
          }
          x8(c, true, a, null, i, l);
          break;
        case "together":
          x8(c, false, null, null, void 0, l);
          break;
        default:
          c.memoizedState = null;
      }
      return c.child;
    }
    function J2(C, c, a) {
      if (C !== null && (c.dependencies = C.dependencies), y3 |= c.lanes, (a & c.childLanes) === 0) if (C !== null) {
        if (U4(C, c, a, false), (a & c.childLanes) === 0) return null;
      } else return null;
      if (C !== null && c.child !== C.child) throw Error(m(153));
      if (c.child !== null) {
        for (C = c.child, a = H2(C, C.pendingProps), c.child = a, a.return = c; C.sibling !== null; ) C = C.sibling, a = a.sibling = H2(C, C.pendingProps), a.return = c;
        a.sibling = null;
      }
      return c.child;
    }
    function b0(C, c) {
      return (C.lanes & c) !== 0 ? true : (C = C.dependencies, !!(C !== null && K6(C)));
    }
    function Vd(C, c, a) {
      switch (c.tag) {
        case 3:
          R6(c, c.stateNode.containerInfo), a3(c, h1, C.memoizedState.cache), k3();
          break;
        case 27:
        case 5:
          X8(c);
          break;
        case 4:
          R6(c, c.stateNode.containerInfo);
          break;
        case 10:
          a3(c, c.type, c.memoizedProps.value);
          break;
        case 31:
          if (c.memoizedState !== null) return c.flags |= 128, o9(c), null;
          break;
        case 13:
          var l = c.memoizedState;
          if (l !== null) return l.dehydrated !== null ? (l3(c), c.flags |= 128, null) : (a & c.child.childLanes) !== 0 ? Sl(C, c, a) : (l3(c), C = J2(C, c, a), C !== null ? C.sibling : null);
          l3(c);
          break;
        case 19:
          var t = (C.flags & 128) !== 0;
          if (l = (a & c.childLanes) !== 0, l || (U4(C, c, a, false), l = (a & c.childLanes) !== 0), t) {
            if (l) return El(C, c, a);
            c.flags |= 128;
          }
          if (t = c.memoizedState, t !== null && (t.rendering = null, t.tail = null, t.lastEffect = null), K(d1, d1.current), l) break;
          return null;
        case 22:
          return c.lanes = 0, Ol(C, c, a, c.pendingProps);
        case 24:
          a3(c, h1, C.memoizedState.cache);
      }
      return J2(C, c, a);
    }
    function Yl(C, c, a) {
      if (C !== null) if (C.memoizedProps !== c.pendingProps) o1 = true;
      else {
        if (!b0(C, a) && (c.flags & 128) === 0) return o1 = false, Vd(C, c, a);
        o1 = (C.flags & 131072) !== 0;
      }
      else o1 = false, U && (c.flags & 1048576) !== 0 && Qa(c, Z5, c.index);
      switch (c.lanes = 0, c.tag) {
        case 16:
          C: {
            var l = c.pendingProps;
            if (C = v3(c.elementType), c.type = C, typeof C == "function") P9(C) ? (l = B3(C, l), c.tag = 1, c = rc(null, c, C, l, a)) : (c.tag = 0, c = b9(null, c, C, l, a));
            else {
              if (C != null) {
                var t = C.$$typeof;
                if (t === U9) {
                  c.tag = 11, c = hc(null, c, C, l, a);
                  break C;
                } else if (t === k9) {
                  c.tag = 14, c = oc(null, c, C, l, a);
                  break C;
                }
              }
              throw c = J8(C) || C, Error(m(306, c, ""));
            }
          }
          return c;
        case 0:
          return b9(C, c, c.type, c.pendingProps, a);
        case 1:
          return l = c.type, t = B3(l, c.pendingProps), rc(C, c, l, t, a);
        case 3:
          C: {
            if (R6(c, c.stateNode.containerInfo), C === null) throw Error(m(387));
            l = c.pendingProps;
            var i = c.memoizedState;
            t = i.element, p9(C, c), r5(c, l, null, a);
            var e = c.memoizedState;
            if (l = e.cache, a3(c, h1, l), l !== i.cache && f9(c, [h1], a, true), z5(), l = e.element, i.isDehydrated) if (i = { element: l, isDehydrated: false, cache: e.cache }, c.updateQueue.baseState = i, c.memoizedState = i, c.flags & 256) {
              c = mc(C, c, l, a);
              break C;
            } else if (l !== t) {
              t = d2(Error(m(424)), c), T5(t), c = mc(C, c, l, a);
              break C;
            } else for (C = c.stateNode.containerInfo, C.nodeType === 9 ? C = C.body : C = C.nodeName === "HTML" ? C.ownerDocument.body : C, $ = p2(C.firstChild), N1 = c, U = true, h3 = null, f2 = true, a = qa(c, null, l, a), c.child = a; a; ) a.flags = a.flags & -3 | 4096, a = a.sibling;
            else {
              if (k3(), l === t) {
                c = J2(C, c, a);
                break C;
              }
              g1(C, c, l, a);
            }
            c = c.child;
          }
          return c;
        case 26:
          return Y6(C, c), C === null ? (a = Gc(c.type, null, c.pendingProps, null)) ? c.memoizedState = a : U || (a = c.type, C = c.pendingProps, l = n7(n3.current).createElement(a), l[L1] = c, l[k1] = C, A1(l, a, C), m1(l), c.stateNode = l) : c.memoizedState = Gc(c.type, C.memoizedProps, c.pendingProps, C.memoizedState), null;
        case 27:
          return X8(c), C === null && U && (l = c.stateNode = Dt(c.type, c.pendingProps, n3.current), N1 = c, f2 = true, t = $, j3(c.type) ? (S9 = t, $ = p2(l.firstChild)) : $ = t), g1(C, c, c.pendingProps.children, a), Y6(C, c), C === null && (c.flags |= 4194304), c.child;
        case 5:
          return C === null && U && ((t = l = $) && (l = Af(l, c.type, c.pendingProps, f2), l !== null ? (c.stateNode = l, N1 = c, $ = p2(l.firstChild), f2 = false, t = true) : t = false), t || L3(c)), X8(c), t = c.type, i = c.pendingProps, e = C !== null ? C.memoizedProps : null, l = i.children, x9(t, i) ? l = null : e !== null && x9(t, e) && (c.flags |= 32), c.memoizedState !== null && (t = e0(C, c, Hd, null, null, a), E5._currentValue = t), Y6(C, c), g1(C, c, l, a), c.child;
        case 6:
          return C === null && U && ((C = a = $) && (a = jf(a, c.pendingProps, f2), a !== null ? (c.stateNode = a, N1 = c, $ = null, C = true) : C = false), C || L3(c)), null;
        case 13:
          return Sl(C, c, a);
        case 4:
          return R6(c, c.stateNode.containerInfo), l = c.pendingProps, C === null ? c.child = H3(c, null, l, a) : g1(C, c, l, a), c.child;
        case 11:
          return hc(C, c, c.type, c.pendingProps, a);
        case 7:
          return g1(C, c, c.pendingProps, a), c.child;
        case 8:
          return g1(C, c, c.pendingProps.children, a), c.child;
        case 12:
          return g1(C, c, c.pendingProps.children, a), c.child;
        case 10:
          return l = c.pendingProps, a3(c, c.type, l.value), g1(C, c, l.children, a), c.child;
        case 9:
          return t = c.type._context, l = c.pendingProps.children, Q3(c), t = y1(t), l = l(t), c.flags |= 1, g1(C, c, l, a), c.child;
        case 14:
          return oc(C, c, c.type, c.pendingProps, a);
        case 15:
          return wl(C, c, c.type, c.pendingProps, a);
        case 19:
          return El(C, c, a);
        case 31:
          return Xd(C, c, a);
        case 22:
          return Ol(C, c, a, c.pendingProps);
        case 24:
          return Q3(c), l = y1(h1), C === null ? (t = c0(), t === null && (t = X, i = C0(), t.pooledCache = i, i.refCount++, i !== null && (t.pooledCacheLanes |= a), t = i), c.memoizedState = { parent: l, cache: t }, l0(c), a3(c, h1, t)) : ((C.lanes & a) !== 0 && (p9(C, c), r5(c, null, null, a), z5()), t = C.memoizedState, i = c.memoizedState, t.parent !== l ? (t = { parent: l, cache: l }, c.memoizedState = t, c.lanes === 0 && (c.memoizedState = c.updateQueue.baseState = t), a3(c, h1, l)) : (l = i.cache, a3(c, h1, l), l !== t.cache && f9(c, [h1], a, true))), g1(C, c, c.pendingProps.children, a), c.child;
        case 29:
          throw c.pendingProps;
      }
      throw Error(m(156, c.tag));
    }
    function v2(C) {
      C.flags |= 4;
    }
    function v8(C, c, a, l, t) {
      if ((c = (C.mode & 32) !== 0) && (c = false), c) {
        if (C.flags |= 16777216, (t & 335544128) === t) if (C.stateNode.complete) C.flags |= 8192;
        else if (et()) C.flags |= 8192;
        else throw Y3 = P6, a0;
      } else C.flags &= -16777217;
    }
    function gc(C, c) {
      if (c.type !== "stylesheet" || (c.state.loading & 4) !== 0) C.flags &= -16777217;
      else if (C.flags |= 16777216, !Tt(c)) if (et()) C.flags |= 8192;
      else throw Y3 = P6, a0;
    }
    function g6(C, c) {
      c !== null && (C.flags |= 4), C.flags & 16384 && (c = C.tag !== 22 ? da() : 536870912, C.lanes |= c, x4 |= c);
    }
    function a5(C, c) {
      if (!U) switch (C.tailMode) {
        case "hidden":
          c = C.tail;
          for (var a = null; c !== null; ) c.alternate !== null && (a = c), c = c.sibling;
          a === null ? C.tail = null : a.sibling = null;
          break;
        case "collapsed":
          a = C.tail;
          for (var l = null; a !== null; ) a.alternate !== null && (l = a), a = a.sibling;
          l === null ? c || C.tail === null ? C.tail = null : C.tail.sibling = null : l.sibling = null;
      }
    }
    function F(C) {
      var c = C.alternate !== null && C.alternate.child === C.child, a = 0, l = 0;
      if (c) for (var t = C.child; t !== null; ) a |= t.lanes | t.childLanes, l |= t.subtreeFlags & 65011712, l |= t.flags & 65011712, t.return = C, t = t.sibling;
      else for (t = C.child; t !== null; ) a |= t.lanes | t.childLanes, l |= t.subtreeFlags, l |= t.flags, t.return = C, t = t.sibling;
      return C.subtreeFlags |= l, C.childLanes = a, c;
    }
    function Kd(C, c, a) {
      var l = c.pendingProps;
      switch ($9(c), c.tag) {
        case 16:
        case 15:
        case 0:
        case 11:
        case 7:
        case 8:
        case 12:
        case 9:
        case 14:
          return F(c), null;
        case 1:
          return F(c), null;
        case 3:
          return a = c.stateNode, l = null, C !== null && (l = C.memoizedState.cache), c.memoizedState.cache !== l && (c.flags |= 2048), G2(h1), A4(), a.pendingContext && (a.context = a.pendingContext, a.pendingContext = null), (C === null || C.child === null) && (c4(c) ? v2(c) : C === null || C.memoizedState.isDehydrated && (c.flags & 256) === 0 || (c.flags |= 1024, N8())), F(c), null;
        case 26:
          var t = c.type, i = c.memoizedState;
          return C === null ? (v2(c), i !== null ? (F(c), gc(c, i)) : (F(c), v8(c, t, null, l, a))) : i ? i !== C.memoizedState ? (v2(c), F(c), gc(c, i)) : (F(c), c.flags &= -16777217) : (C = C.memoizedProps, C !== l && v2(c), F(c), v8(c, t, C, l, a)), null;
        case 27:
          if (_6(c), a = n3.current, t = c.type, C !== null && c.stateNode != null) C.memoizedProps !== l && v2(c);
          else {
            if (!l) {
              if (c.stateNode === null) throw Error(m(166));
              return F(c), null;
            }
            C = D2.current, c4(c) ? VC(c, C) : (C = Dt(t, l, a), c.stateNode = C, v2(c));
          }
          return F(c), null;
        case 5:
          if (_6(c), t = c.type, C !== null && c.stateNode != null) C.memoizedProps !== l && v2(c);
          else {
            if (!l) {
              if (c.stateNode === null) throw Error(m(166));
              return F(c), null;
            }
            if (i = D2.current, c4(c)) VC(c, i);
            else {
              var e = n7(n3.current);
              switch (i) {
                case 1:
                  i = e.createElementNS("http://www.w3.org/2000/svg", t);
                  break;
                case 2:
                  i = e.createElementNS("http://www.w3.org/1998/Math/MathML", t);
                  break;
                default:
                  switch (t) {
                    case "svg":
                      i = e.createElementNS("http://www.w3.org/2000/svg", t);
                      break;
                    case "math":
                      i = e.createElementNS("http://www.w3.org/1998/Math/MathML", t);
                      break;
                    case "script":
                      i = e.createElement("div"), i.innerHTML = "<script><\/script>", i = i.removeChild(i.firstChild);
                      break;
                    case "select":
                      i = typeof l.is == "string" ? e.createElement("select", { is: l.is }) : e.createElement("select"), l.multiple ? i.multiple = true : l.size && (i.size = l.size);
                      break;
                    default:
                      i = typeof l.is == "string" ? e.createElement(t, { is: l.is }) : e.createElement(t);
                  }
              }
              i[L1] = c, i[k1] = l;
              C: for (e = c.child; e !== null; ) {
                if (e.tag === 5 || e.tag === 6) i.appendChild(e.stateNode);
                else if (e.tag !== 4 && e.tag !== 27 && e.child !== null) {
                  e.child.return = e, e = e.child;
                  continue;
                }
                if (e === c) break C;
                for (; e.sibling === null; ) {
                  if (e.return === null || e.return === c) break C;
                  e = e.return;
                }
                e.sibling.return = e.return, e = e.sibling;
              }
              c.stateNode = i;
              C: switch (A1(i, t, l), t) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  l = !!l.autoFocus;
                  break C;
                case "img":
                  l = true;
                  break C;
                default:
                  l = false;
              }
              l && v2(c);
            }
          }
          return F(c), v8(c, c.type, C === null ? null : C.memoizedProps, c.pendingProps, a), null;
        case 6:
          if (C && c.stateNode != null) C.memoizedProps !== l && v2(c);
          else {
            if (typeof l != "string" && c.stateNode === null) throw Error(m(166));
            if (C = n3.current, c4(c)) {
              if (C = c.stateNode, a = c.memoizedProps, l = null, t = N1, t !== null) switch (t.tag) {
                case 27:
                case 5:
                  l = t.memoizedProps;
              }
              C[L1] = c, C = !!(C.nodeValue === a || l !== null && l.suppressHydrationWarning === true || Nt(C.nodeValue, a)), C || L3(c, true);
            } else C = n7(C).createTextNode(l), C[L1] = c, c.stateNode = C;
          }
          return F(c), null;
        case 31:
          if (a = c.memoizedState, C === null || C.memoizedState !== null) {
            if (l = c4(c), a !== null) {
              if (C === null) {
                if (!l) throw Error(m(318));
                if (C = c.memoizedState, C = C !== null ? C.dehydrated : null, !C) throw Error(m(557));
                C[L1] = c;
              } else k3(), (c.flags & 128) === 0 && (c.memoizedState = null), c.flags |= 4;
              F(c), C = false;
            } else a = N8(), C !== null && C.memoizedState !== null && (C.memoizedState.hydrationErrors = a), C = true;
            if (!C) return c.flags & 256 ? (R1(c), c) : (R1(c), null);
            if ((c.flags & 128) !== 0) throw Error(m(558));
          }
          return F(c), null;
        case 13:
          if (l = c.memoizedState, C === null || C.memoizedState !== null && C.memoizedState.dehydrated !== null) {
            if (t = c4(c), l !== null && l.dehydrated !== null) {
              if (C === null) {
                if (!t) throw Error(m(318));
                if (t = c.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(m(317));
                t[L1] = c;
              } else k3(), (c.flags & 128) === 0 && (c.memoizedState = null), c.flags |= 4;
              F(c), t = false;
            } else t = N8(), C !== null && C.memoizedState !== null && (C.memoizedState.hydrationErrors = t), t = true;
            if (!t) return c.flags & 256 ? (R1(c), c) : (R1(c), null);
          }
          return R1(c), (c.flags & 128) !== 0 ? (c.lanes = a, c) : (a = l !== null, C = C !== null && C.memoizedState !== null, a && (l = c.child, t = null, l.alternate !== null && l.alternate.memoizedState !== null && l.alternate.memoizedState.cachePool !== null && (t = l.alternate.memoizedState.cachePool.pool), i = null, l.memoizedState !== null && l.memoizedState.cachePool !== null && (i = l.memoizedState.cachePool.pool), i !== t && (l.flags |= 2048)), a !== C && a && (c.child.flags |= 8192), g6(c, c.updateQueue), F(c), null);
        case 4:
          return A4(), C === null && D0(c.stateNode.containerInfo), F(c), null;
        case 10:
          return G2(c.type), F(c), null;
        case 19:
          if (b1(d1), l = c.memoizedState, l === null) return F(c), null;
          if (t = (c.flags & 128) !== 0, i = l.rendering, i === null) if (t) a5(l, false);
          else {
            if (e1 !== 0 || C !== null && (C.flags & 128) !== 0) for (C = c.child; C !== null; ) {
              if (i = $6(C), i !== null) {
                for (c.flags |= 128, a5(l, false), C = i.updateQueue, c.updateQueue = C, g6(c, C), c.subtreeFlags = 0, C = a, a = c.child; a !== null; ) Ua(a, C), a = a.sibling;
                return K(d1, d1.current & 1 | 2), U && E2(c, l.treeForkCount), c.child;
              }
              C = C.sibling;
            }
            l.tail !== null && J1() > i7 && (c.flags |= 128, t = true, a5(l, false), c.lanes = 4194304);
          }
          else {
            if (!t) if (C = $6(i), C !== null) {
              if (c.flags |= 128, t = true, C = C.updateQueue, c.updateQueue = C, g6(c, C), a5(l, true), l.tail === null && l.tailMode === "hidden" && !i.alternate && !U) return F(c), null;
            } else 2 * J1() - l.renderingStartTime > i7 && a !== 536870912 && (c.flags |= 128, t = true, a5(l, false), c.lanes = 4194304);
            l.isBackwards ? (i.sibling = c.child, c.child = i) : (C = l.last, C !== null ? C.sibling = i : c.child = i, l.last = i);
          }
          return l.tail !== null ? (C = l.tail, l.rendering = C, l.tail = C.sibling, l.renderingStartTime = J1(), C.sibling = null, a = d1.current, K(d1, t ? a & 1 | 2 : a & 1), U && E2(c, l.treeForkCount), C) : (F(c), null);
        case 22:
        case 23:
          return R1(c), t0(), l = c.memoizedState !== null, C !== null ? C.memoizedState !== null !== l && (c.flags |= 8192) : l && (c.flags |= 8192), l ? (a & 536870912) !== 0 && (c.flags & 128) === 0 && (F(c), c.subtreeFlags & 6 && (c.flags |= 8192)) : F(c), a = c.updateQueue, a !== null && g6(c, a.retryQueue), a = null, C !== null && C.memoizedState !== null && C.memoizedState.cachePool !== null && (a = C.memoizedState.cachePool.pool), l = null, c.memoizedState !== null && c.memoizedState.cachePool !== null && (l = c.memoizedState.cachePool.pool), l !== a && (c.flags |= 2048), C !== null && b1(E3), null;
        case 24:
          return a = null, C !== null && (a = C.memoizedState.cache), c.memoizedState.cache !== a && (c.flags |= 2048), G2(h1), F(c), null;
        case 25:
          return null;
        case 30:
          return null;
      }
      throw Error(m(156, c.tag));
    }
    function Pd(C, c) {
      switch ($9(c), c.tag) {
        case 1:
          return C = c.flags, C & 65536 ? (c.flags = C & -65537 | 128, c) : null;
        case 3:
          return G2(h1), A4(), C = c.flags, (C & 65536) !== 0 && (C & 128) === 0 ? (c.flags = C & -65537 | 128, c) : null;
        case 26:
        case 27:
        case 5:
          return _6(c), null;
        case 31:
          if (c.memoizedState !== null) {
            if (R1(c), c.alternate === null) throw Error(m(340));
            k3();
          }
          return C = c.flags, C & 65536 ? (c.flags = C & -65537 | 128, c) : null;
        case 13:
          if (R1(c), C = c.memoizedState, C !== null && C.dehydrated !== null) {
            if (c.alternate === null) throw Error(m(340));
            k3();
          }
          return C = c.flags, C & 65536 ? (c.flags = C & -65537 | 128, c) : null;
        case 19:
          return b1(d1), null;
        case 4:
          return A4(), null;
        case 10:
          return G2(c.type), null;
        case 22:
        case 23:
          return R1(c), t0(), C !== null && b1(E3), C = c.flags, C & 65536 ? (c.flags = C & -65537 | 128, c) : null;
        case 24:
          return G2(h1), null;
        case 25:
          return null;
        default:
          return null;
      }
    }
    function Ul(C, c) {
      switch ($9(c), c.tag) {
        case 3:
          G2(h1), A4();
          break;
        case 26:
        case 27:
        case 5:
          _6(c);
          break;
        case 4:
          A4();
          break;
        case 31:
          c.memoizedState !== null && R1(c);
          break;
        case 13:
          R1(c);
          break;
        case 19:
          b1(d1);
          break;
        case 10:
          G2(c.type);
          break;
        case 22:
        case 23:
          R1(c), t0(), C !== null && b1(E3);
          break;
        case 24:
          G2(h1);
      }
    }
    function J5(C, c) {
      try {
        var a = c.updateQueue, l = a !== null ? a.lastEffect : null;
        if (l !== null) {
          var t = l.next;
          a = t;
          do {
            if ((a.tag & C) === C) {
              l = void 0;
              var i = a.create, e = a.inst;
              l = i(), e.destroy = l;
            }
            a = a.next;
          } while (a !== t);
        }
      } catch (d) {
        _(c, c.return, d);
      }
    }
    function N3(C, c, a) {
      try {
        var l = c.updateQueue, t = l !== null ? l.lastEffect : null;
        if (t !== null) {
          var i = t.next;
          l = i;
          do {
            if ((l.tag & C) === C) {
              var e = l.inst, d = e.destroy;
              if (d !== void 0) {
                e.destroy = void 0, t = c;
                var f = a, M = d;
                try {
                  M();
                } catch (o) {
                  _(t, f, o);
                }
              }
            }
            l = l.next;
          } while (l !== i);
        }
      } catch (o) {
        _(c, c.return, o);
      }
    }
    function kl(C) {
      var c = C.updateQueue;
      if (c !== null) {
        var a = C.stateNode;
        try {
          Wa(c, a);
        } catch (l) {
          _(C, C.return, l);
        }
      }
    }
    function Ql(C, c, a) {
      a.props = B3(C.type, C.memoizedProps), a.state = C.memoizedState;
      try {
        a.componentWillUnmount();
      } catch (l) {
        _(C, c, l);
      }
    }
    function b5(C, c) {
      try {
        var a = C.ref;
        if (a !== null) {
          switch (C.tag) {
            case 26:
            case 27:
            case 5:
              var l = C.stateNode;
              break;
            case 30:
              l = C.stateNode;
              break;
            default:
              l = C.stateNode;
          }
          typeof a == "function" ? C.refCleanup = a(l) : a.current = l;
        }
      } catch (t) {
        _(C, c, t);
      }
    }
    function j2(C, c) {
      var a = C.ref, l = C.refCleanup;
      if (a !== null) if (typeof l == "function") try {
        l();
      } catch (t) {
        _(C, c, t);
      } finally {
        C.refCleanup = null, C = C.alternate, C != null && (C.refCleanup = null);
      }
      else if (typeof a == "function") try {
        a(null);
      } catch (t) {
        _(C, c, t);
      }
      else a.current = null;
    }
    function Hl(C) {
      var c = C.type, a = C.memoizedProps, l = C.stateNode;
      try {
        C: switch (c) {
          case "button":
          case "input":
          case "select":
          case "textarea":
            a.autoFocus && l.focus();
            break C;
          case "img":
            a.src ? l.src = a.src : a.srcSet && (l.srcset = a.srcSet);
        }
      } catch (t) {
        _(C, C.return, t);
      }
    }
    function w8(C, c, a) {
      try {
        var l = C.stateNode;
        mf(l, C.type, a, c), l[k1] = c;
      } catch (t) {
        _(C, C.return, t);
      }
    }
    function Gl(C) {
      return C.tag === 5 || C.tag === 3 || C.tag === 26 || C.tag === 27 && j3(C.type) || C.tag === 4;
    }
    function O8(C) {
      C: for (; ; ) {
        for (; C.sibling === null; ) {
          if (C.return === null || Gl(C.return)) return null;
          C = C.return;
        }
        for (C.sibling.return = C.return, C = C.sibling; C.tag !== 5 && C.tag !== 6 && C.tag !== 18; ) {
          if (C.tag === 27 && j3(C.type) || C.flags & 2 || C.child === null || C.tag === 4) continue C;
          C.child.return = C, C = C.child;
        }
        if (!(C.flags & 2)) return C.stateNode;
      }
    }
    function L9(C, c, a) {
      var l = C.tag;
      if (l === 5 || l === 6) C = C.stateNode, c ? (a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a).insertBefore(C, c) : (c = a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a, c.appendChild(C), a = a._reactRootContainer, a != null || c.onclick !== null || (c.onclick = k2));
      else if (l !== 4 && (l === 27 && j3(C.type) && (a = C.stateNode, c = null), C = C.child, C !== null)) for (L9(C, c, a), C = C.sibling; C !== null; ) L9(C, c, a), C = C.sibling;
    }
    function t7(C, c, a) {
      var l = C.tag;
      if (l === 5 || l === 6) C = C.stateNode, c ? a.insertBefore(C, c) : a.appendChild(C);
      else if (l !== 4 && (l === 27 && j3(C.type) && (a = C.stateNode), C = C.child, C !== null)) for (t7(C, c, a), C = C.sibling; C !== null; ) t7(C, c, a), C = C.sibling;
    }
    function Bl(C) {
      var c = C.stateNode, a = C.memoizedProps;
      try {
        for (var l = C.type, t = c.attributes; t.length; ) c.removeAttributeNode(t[0]);
        A1(c, l, a), c[L1] = C, c[k1] = a;
      } catch (i) {
        _(C, C.return, i);
      }
    }
    var Y2 = false, n1 = false, S8 = false, Lc = typeof WeakSet == "function" ? WeakSet : Set, r1 = null;
    function Fd(C, c) {
      if (C = C.containerInfo, Z9 = s7, C = Ta(C), X9(C)) {
        if ("selectionStart" in C) var a = { start: C.selectionStart, end: C.selectionEnd };
        else C: {
          a = (a = C.ownerDocument) && a.defaultView || window;
          var l = a.getSelection && a.getSelection();
          if (l && l.rangeCount !== 0) {
            a = l.anchorNode;
            var t = l.anchorOffset, i = l.focusNode;
            l = l.focusOffset;
            try {
              a.nodeType, i.nodeType;
            } catch {
              a = null;
              break C;
            }
            var e = 0, d = -1, f = -1, M = 0, o = 0, z = C, h = null;
            c: for (; ; ) {
              for (var u; z !== a || t !== 0 && z.nodeType !== 3 || (d = e + t), z !== i || l !== 0 && z.nodeType !== 3 || (f = e + l), z.nodeType === 3 && (e += z.nodeValue.length), (u = z.firstChild) !== null; ) h = z, z = u;
              for (; ; ) {
                if (z === C) break c;
                if (h === a && ++M === t && (d = e), h === i && ++o === l && (f = e), (u = z.nextSibling) !== null) break;
                z = h, h = z.parentNode;
              }
              z = u;
            }
            a = d === -1 || f === -1 ? null : { start: d, end: f };
          } else a = null;
        }
        a = a || { start: 0, end: 0 };
      } else a = null;
      for (T9 = { focusedElem: C, selectionRange: a }, s7 = false, r1 = c; r1 !== null; ) if (c = r1, C = c.child, (c.subtreeFlags & 1028) !== 0 && C !== null) C.return = c, r1 = C;
      else for (; r1 !== null; ) {
        switch (c = r1, i = c.alternate, C = c.flags, c.tag) {
          case 0:
            if ((C & 4) !== 0 && (C = c.updateQueue, C = C !== null ? C.events : null, C !== null)) for (a = 0; a < C.length; a++) t = C[a], t.ref.impl = t.nextImpl;
            break;
          case 11:
          case 15:
            break;
          case 1:
            if ((C & 1024) !== 0 && i !== null) {
              C = void 0, a = c, t = i.memoizedProps, i = i.memoizedState, l = a.stateNode;
              try {
                var g = B3(a.type, t);
                C = l.getSnapshotBeforeUpdate(g, i), l.__reactInternalSnapshotBeforeUpdate = C;
              } catch (L) {
                _(a, a.return, L);
              }
            }
            break;
          case 3:
            if ((C & 1024) !== 0) {
              if (C = c.stateNode.containerInfo, a = C.nodeType, a === 9) v9(C);
              else if (a === 1) switch (C.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  v9(C);
                  break;
                default:
                  C.textContent = "";
              }
            }
            break;
          case 5:
          case 26:
          case 27:
          case 6:
          case 4:
          case 17:
            break;
          default:
            if ((C & 1024) !== 0) throw Error(m(163));
        }
        if (C = c.sibling, C !== null) {
          C.return = c.return, r1 = C;
          break;
        }
        r1 = c.return;
      }
    }
    function Rl(C, c, a) {
      var l = a.flags;
      switch (a.tag) {
        case 0:
        case 11:
        case 15:
          O2(C, a), l & 4 && J5(5, a);
          break;
        case 1:
          if (O2(C, a), l & 4) if (C = a.stateNode, c === null) try {
            C.componentDidMount();
          } catch (e) {
            _(a, a.return, e);
          }
          else {
            var t = B3(a.type, c.memoizedProps);
            c = c.memoizedState;
            try {
              C.componentDidUpdate(t, c, C.__reactInternalSnapshotBeforeUpdate);
            } catch (e) {
              _(a, a.return, e);
            }
          }
          l & 64 && kl(a), l & 512 && b5(a, a.return);
          break;
        case 3:
          if (O2(C, a), l & 64 && (C = a.updateQueue, C !== null)) {
            if (c = null, a.child !== null) switch (a.child.tag) {
              case 27:
              case 5:
                c = a.child.stateNode;
                break;
              case 1:
                c = a.child.stateNode;
            }
            try {
              Wa(C, c);
            } catch (e) {
              _(a, a.return, e);
            }
          }
          break;
        case 27:
          c === null && l & 4 && Bl(a);
        case 26:
        case 5:
          O2(C, a), c === null && l & 4 && Hl(a), l & 512 && b5(a, a.return);
          break;
        case 12:
          O2(C, a);
          break;
        case 31:
          O2(C, a), l & 4 && Jl(C, a);
          break;
        case 13:
          O2(C, a), l & 4 && Wl(C, a), l & 64 && (C = a.memoizedState, C !== null && (C = C.dehydrated, C !== null && (a = ff.bind(null, a), Df(C, a))));
          break;
        case 22:
          if (l = a.memoizedState !== null || Y2, !l) {
            c = c !== null && c.memoizedState !== null || n1, t = Y2;
            var i = n1;
            Y2 = l, (n1 = c) && !i ? S2(C, a, (a.subtreeFlags & 8772) !== 0) : O2(C, a), Y2 = t, n1 = i;
          }
          break;
        case 30:
          break;
        default:
          O2(C, a);
      }
    }
    function _l(C) {
      var c = C.alternate;
      c !== null && (C.alternate = null, _l(c)), C.child = null, C.deletions = null, C.sibling = null, C.tag === 5 && (c = C.stateNode, c !== null && B9(c)), C.stateNode = null, C.return = null, C.dependencies = null, C.memoizedProps = null, C.memoizedState = null, C.pendingProps = null, C.stateNode = null, C.updateQueue = null;
    }
    var l1 = null, E1 = false;
    function w2(C, c, a) {
      for (a = a.child; a !== null; ) ql(C, c, a), a = a.sibling;
    }
    function ql(C, c, a) {
      if (W1 && typeof W1.onCommitFiberUnmount == "function") try {
        W1.onCommitFiberUnmount(Q5, a);
      } catch {
      }
      switch (a.tag) {
        case 26:
          n1 || j2(a, c), w2(C, c, a), a.memoizedState ? a.memoizedState.count-- : a.stateNode && (a = a.stateNode, a.parentNode.removeChild(a));
          break;
        case 27:
          n1 || j2(a, c);
          var l = l1, t = E1;
          j3(a.type) && (l1 = a.stateNode, E1 = false), w2(C, c, a), y5(a.stateNode), l1 = l, E1 = t;
          break;
        case 5:
          n1 || j2(a, c);
        case 6:
          if (l = l1, t = E1, l1 = null, w2(C, c, a), l1 = l, E1 = t, l1 !== null) if (E1) try {
            (l1.nodeType === 9 ? l1.body : l1.nodeName === "HTML" ? l1.ownerDocument.body : l1).removeChild(a.stateNode);
          } catch (i) {
            _(a, c, i);
          }
          else try {
            l1.removeChild(a.stateNode);
          } catch (i) {
            _(a, c, i);
          }
          break;
        case 18:
          l1 !== null && (E1 ? (C = l1, Yc(C.nodeType === 9 ? C.body : C.nodeName === "HTML" ? C.ownerDocument.body : C, a.stateNode), S4(C)) : Yc(l1, a.stateNode));
          break;
        case 4:
          l = l1, t = E1, l1 = a.stateNode.containerInfo, E1 = true, w2(C, c, a), l1 = l, E1 = t;
          break;
        case 0:
        case 11:
        case 14:
        case 15:
          N3(2, a, c), n1 || N3(4, a, c), w2(C, c, a);
          break;
        case 1:
          n1 || (j2(a, c), l = a.stateNode, typeof l.componentWillUnmount == "function" && Ql(a, c, l)), w2(C, c, a);
          break;
        case 21:
          w2(C, c, a);
          break;
        case 22:
          n1 = (l = n1) || a.memoizedState !== null, w2(C, c, a), n1 = l;
          break;
        default:
          w2(C, c, a);
      }
    }
    function Jl(C, c) {
      if (c.memoizedState === null && (C = c.alternate, C !== null && (C = C.memoizedState, C !== null))) {
        C = C.dehydrated;
        try {
          S4(C);
        } catch (a) {
          _(c, c.return, a);
        }
      }
    }
    function Wl(C, c) {
      if (c.memoizedState === null && (C = c.alternate, C !== null && (C = C.memoizedState, C !== null && (C = C.dehydrated, C !== null)))) try {
        S4(C);
      } catch (a) {
        _(c, c.return, a);
      }
    }
    function $d(C) {
      switch (C.tag) {
        case 31:
        case 13:
        case 19:
          var c = C.stateNode;
          return c === null && (c = C.stateNode = new Lc()), c;
        case 22:
          return C = C.stateNode, c = C._retryCache, c === null && (c = C._retryCache = new Lc()), c;
        default:
          throw Error(m(435, C.tag));
      }
    }
    function L6(C, c) {
      var a = $d(C);
      c.forEach(function(l) {
        if (!a.has(l)) {
          a.add(l);
          var t = Mf.bind(null, C, l);
          l.then(t, t);
        }
      });
    }
    function O1(C, c) {
      var a = c.deletions;
      if (a !== null) for (var l = 0; l < a.length; l++) {
        var t = a[l], i = C, e = c, d = e;
        C: for (; d !== null; ) {
          switch (d.tag) {
            case 27:
              if (j3(d.type)) {
                l1 = d.stateNode, E1 = false;
                break C;
              }
              break;
            case 5:
              l1 = d.stateNode, E1 = false;
              break C;
            case 3:
            case 4:
              l1 = d.stateNode.containerInfo, E1 = true;
              break C;
          }
          d = d.return;
        }
        if (l1 === null) throw Error(m(160));
        ql(i, e, t), l1 = null, E1 = false, i = t.alternate, i !== null && (i.return = null), t.return = null;
      }
      if (c.subtreeFlags & 13886) for (c = c.child; c !== null; ) Xl(c, C), c = c.sibling;
    }
    var z2 = null;
    function Xl(C, c) {
      var a = C.alternate, l = C.flags;
      switch (C.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          O1(c, C), S1(C), l & 4 && (N3(3, C, C.return), J5(3, C), N3(5, C, C.return));
          break;
        case 1:
          O1(c, C), S1(C), l & 512 && (n1 || a === null || j2(a, a.return)), l & 64 && Y2 && (C = C.updateQueue, C !== null && (l = C.callbacks, l !== null && (a = C.shared.hiddenCallbacks, C.shared.hiddenCallbacks = a === null ? l : a.concat(l))));
          break;
        case 26:
          var t = z2;
          if (O1(c, C), S1(C), l & 512 && (n1 || a === null || j2(a, a.return)), l & 4) {
            var i = a !== null ? a.memoizedState : null;
            if (l = C.memoizedState, a === null) if (l === null) if (C.stateNode === null) {
              C: {
                l = C.type, a = C.memoizedProps, t = t.ownerDocument || t;
                c: switch (l) {
                  case "title":
                    i = t.getElementsByTagName("title")[0], (!i || i[B5] || i[L1] || i.namespaceURI === "http://www.w3.org/2000/svg" || i.hasAttribute("itemprop")) && (i = t.createElement(l), t.head.insertBefore(i, t.querySelector("head > title"))), A1(i, l, a), i[L1] = C, m1(i), l = i;
                    break C;
                  case "link":
                    var e = Rc("link", "href", t).get(l + (a.href || ""));
                    if (e) {
                      for (var d = 0; d < e.length; d++) if (i = e[d], i.getAttribute("href") === (a.href == null || a.href === "" ? null : a.href) && i.getAttribute("rel") === (a.rel == null ? null : a.rel) && i.getAttribute("title") === (a.title == null ? null : a.title) && i.getAttribute("crossorigin") === (a.crossOrigin == null ? null : a.crossOrigin)) {
                        e.splice(d, 1);
                        break c;
                      }
                    }
                    i = t.createElement(l), A1(i, l, a), t.head.appendChild(i);
                    break;
                  case "meta":
                    if (e = Rc("meta", "content", t).get(l + (a.content || ""))) {
                      for (d = 0; d < e.length; d++) if (i = e[d], i.getAttribute("content") === (a.content == null ? null : "" + a.content) && i.getAttribute("name") === (a.name == null ? null : a.name) && i.getAttribute("property") === (a.property == null ? null : a.property) && i.getAttribute("http-equiv") === (a.httpEquiv == null ? null : a.httpEquiv) && i.getAttribute("charset") === (a.charSet == null ? null : a.charSet)) {
                        e.splice(d, 1);
                        break c;
                      }
                    }
                    i = t.createElement(l), A1(i, l, a), t.head.appendChild(i);
                    break;
                  default:
                    throw Error(m(468, l));
                }
                i[L1] = C, m1(i), l = i;
              }
              C.stateNode = l;
            } else _c(t, C.type, C.stateNode);
            else C.stateNode = Bc(t, l, C.memoizedProps);
            else i !== l ? (i === null ? a.stateNode !== null && (a = a.stateNode, a.parentNode.removeChild(a)) : i.count--, l === null ? _c(t, C.type, C.stateNode) : Bc(t, l, C.memoizedProps)) : l === null && C.stateNode !== null && w8(C, C.memoizedProps, a.memoizedProps);
          }
          break;
        case 27:
          O1(c, C), S1(C), l & 512 && (n1 || a === null || j2(a, a.return)), a !== null && l & 4 && w8(C, C.memoizedProps, a.memoizedProps);
          break;
        case 5:
          if (O1(c, C), S1(C), l & 512 && (n1 || a === null || j2(a, a.return)), C.flags & 32) {
            t = C.stateNode;
            try {
              D4(t, "");
            } catch (g) {
              _(C, C.return, g);
            }
          }
          l & 4 && C.stateNode != null && (t = C.memoizedProps, w8(C, t, a !== null ? a.memoizedProps : t)), l & 1024 && (S8 = true);
          break;
        case 6:
          if (O1(c, C), S1(C), l & 4) {
            if (C.stateNode === null) throw Error(m(162));
            l = C.memoizedProps, a = C.stateNode;
            try {
              a.nodeValue = l;
            } catch (g) {
              _(C, C.return, g);
            }
          }
          break;
        case 3:
          if (Q6 = null, t = z2, z2 = h7(c.containerInfo), O1(c, C), z2 = t, S1(C), l & 4 && a !== null && a.memoizedState.isDehydrated) try {
            S4(c.containerInfo);
          } catch (g) {
            _(C, C.return, g);
          }
          S8 && (S8 = false, Vl(C));
          break;
        case 4:
          l = z2, z2 = h7(C.stateNode.containerInfo), O1(c, C), S1(C), z2 = l;
          break;
        case 12:
          O1(c, C), S1(C);
          break;
        case 31:
          O1(c, C), S1(C), l & 4 && (l = C.updateQueue, l !== null && (C.updateQueue = null, L6(C, l)));
          break;
        case 13:
          O1(c, C), S1(C), C.child.flags & 8192 && C.memoizedState !== null != (a !== null && a.memoizedState !== null) && (Z7 = J1()), l & 4 && (l = C.updateQueue, l !== null && (C.updateQueue = null, L6(C, l)));
          break;
        case 22:
          t = C.memoizedState !== null;
          var f = a !== null && a.memoizedState !== null, M = Y2, o = n1;
          if (Y2 = M || t, n1 = o || f, O1(c, C), n1 = o, Y2 = M, S1(C), l & 8192) C: for (c = C.stateNode, c._visibility = t ? c._visibility & -2 : c._visibility | 1, t && (a === null || f || Y2 || n1 || w3(C)), a = null, c = C; ; ) {
            if (c.tag === 5 || c.tag === 26) {
              if (a === null) {
                f = a = c;
                try {
                  if (i = f.stateNode, t) e = i.style, typeof e.setProperty == "function" ? e.setProperty("display", "none", "important") : e.display = "none";
                  else {
                    d = f.stateNode;
                    var z = f.memoizedProps.style, h = z != null && z.hasOwnProperty("display") ? z.display : null;
                    d.style.display = h == null || typeof h == "boolean" ? "" : ("" + h).trim();
                  }
                } catch (g) {
                  _(f, f.return, g);
                }
              }
            } else if (c.tag === 6) {
              if (a === null) {
                f = c;
                try {
                  f.stateNode.nodeValue = t ? "" : f.memoizedProps;
                } catch (g) {
                  _(f, f.return, g);
                }
              }
            } else if (c.tag === 18) {
              if (a === null) {
                f = c;
                try {
                  var u = f.stateNode;
                  t ? Uc(u, true) : Uc(f.stateNode, false);
                } catch (g) {
                  _(f, f.return, g);
                }
              }
            } else if ((c.tag !== 22 && c.tag !== 23 || c.memoizedState === null || c === C) && c.child !== null) {
              c.child.return = c, c = c.child;
              continue;
            }
            if (c === C) break C;
            for (; c.sibling === null; ) {
              if (c.return === null || c.return === C) break C;
              a === c && (a = null), c = c.return;
            }
            a === c && (a = null), c.sibling.return = c.return, c = c.sibling;
          }
          l & 4 && (l = C.updateQueue, l !== null && (a = l.retryQueue, a !== null && (l.retryQueue = null, L6(C, a))));
          break;
        case 19:
          O1(c, C), S1(C), l & 4 && (l = C.updateQueue, l !== null && (C.updateQueue = null, L6(C, l)));
          break;
        case 30:
          break;
        case 21:
          break;
        default:
          O1(c, C), S1(C);
      }
    }
    function S1(C) {
      var c = C.flags;
      if (c & 2) {
        try {
          for (var a, l = C.return; l !== null; ) {
            if (Gl(l)) {
              a = l;
              break;
            }
            l = l.return;
          }
          if (a == null) throw Error(m(160));
          switch (a.tag) {
            case 27:
              var t = a.stateNode, i = O8(C);
              t7(C, i, t);
              break;
            case 5:
              var e = a.stateNode;
              a.flags & 32 && (D4(e, ""), a.flags &= -33);
              var d = O8(C);
              t7(C, d, e);
              break;
            case 3:
            case 4:
              var f = a.stateNode.containerInfo, M = O8(C);
              L9(C, M, f);
              break;
            default:
              throw Error(m(161));
          }
        } catch (o) {
          _(C, C.return, o);
        }
        C.flags &= -3;
      }
      c & 4096 && (C.flags &= -4097);
    }
    function Vl(C) {
      if (C.subtreeFlags & 1024) for (C = C.child; C !== null; ) {
        var c = C;
        Vl(c), c.tag === 5 && c.flags & 1024 && c.stateNode.reset(), C = C.sibling;
      }
    }
    function O2(C, c) {
      if (c.subtreeFlags & 8772) for (c = c.child; c !== null; ) Rl(C, c.alternate, c), c = c.sibling;
    }
    function w3(C) {
      for (C = C.child; C !== null; ) {
        var c = C;
        switch (c.tag) {
          case 0:
          case 11:
          case 14:
          case 15:
            N3(4, c, c.return), w3(c);
            break;
          case 1:
            j2(c, c.return);
            var a = c.stateNode;
            typeof a.componentWillUnmount == "function" && Ql(c, c.return, a), w3(c);
            break;
          case 27:
            y5(c.stateNode);
          case 26:
          case 5:
            j2(c, c.return), w3(c);
            break;
          case 22:
            c.memoizedState === null && w3(c);
            break;
          case 30:
            w3(c);
            break;
          default:
            w3(c);
        }
        C = C.sibling;
      }
    }
    function S2(C, c, a) {
      for (a = a && (c.subtreeFlags & 8772) !== 0, c = c.child; c !== null; ) {
        var l = c.alternate, t = C, i = c, e = i.flags;
        switch (i.tag) {
          case 0:
          case 11:
          case 15:
            S2(t, i, a), J5(4, i);
            break;
          case 1:
            if (S2(t, i, a), l = i, t = l.stateNode, typeof t.componentDidMount == "function") try {
              t.componentDidMount();
            } catch (M) {
              _(l, l.return, M);
            }
            if (l = i, t = l.updateQueue, t !== null) {
              var d = l.stateNode;
              try {
                var f = t.shared.hiddenCallbacks;
                if (f !== null) for (t.shared.hiddenCallbacks = null, t = 0; t < f.length; t++) Ja(f[t], d);
              } catch (M) {
                _(l, l.return, M);
              }
            }
            a && e & 64 && kl(i), b5(i, i.return);
            break;
          case 27:
            Bl(i);
          case 26:
          case 5:
            S2(t, i, a), a && l === null && e & 4 && Hl(i), b5(i, i.return);
            break;
          case 12:
            S2(t, i, a);
            break;
          case 31:
            S2(t, i, a), a && e & 4 && Jl(t, i);
            break;
          case 13:
            S2(t, i, a), a && e & 4 && Wl(t, i);
            break;
          case 22:
            i.memoizedState === null && S2(t, i, a), b5(i, i.return);
            break;
          case 30:
            break;
          default:
            S2(t, i, a);
        }
        c = c.sibling;
      }
    }
    function g0(C, c) {
      var a = null;
      C !== null && C.memoizedState !== null && C.memoizedState.cachePool !== null && (a = C.memoizedState.cachePool.pool), C = null, c.memoizedState !== null && c.memoizedState.cachePool !== null && (C = c.memoizedState.cachePool.pool), C !== a && (C != null && C.refCount++, a != null && _5(a));
    }
    function L0(C, c) {
      C = null, c.alternate !== null && (C = c.alternate.memoizedState.cache), c = c.memoizedState.cache, c !== C && (c.refCount++, C != null && _5(C));
    }
    function s2(C, c, a, l) {
      if (c.subtreeFlags & 10256) for (c = c.child; c !== null; ) Kl(C, c, a, l), c = c.sibling;
    }
    function Kl(C, c, a, l) {
      var t = c.flags;
      switch (c.tag) {
        case 0:
        case 11:
        case 15:
          s2(C, c, a, l), t & 2048 && J5(9, c);
          break;
        case 1:
          s2(C, c, a, l);
          break;
        case 3:
          s2(C, c, a, l), t & 2048 && (C = null, c.alternate !== null && (C = c.alternate.memoizedState.cache), c = c.memoizedState.cache, c !== C && (c.refCount++, C != null && _5(C)));
          break;
        case 12:
          if (t & 2048) {
            s2(C, c, a, l), C = c.stateNode;
            try {
              var i = c.memoizedProps, e = i.id, d = i.onPostCommit;
              typeof d == "function" && d(e, c.alternate === null ? "mount" : "update", C.passiveEffectDuration, -0);
            } catch (f) {
              _(c, c.return, f);
            }
          } else s2(C, c, a, l);
          break;
        case 31:
          s2(C, c, a, l);
          break;
        case 13:
          s2(C, c, a, l);
          break;
        case 23:
          break;
        case 22:
          i = c.stateNode, e = c.alternate, c.memoizedState !== null ? i._visibility & 2 ? s2(C, c, a, l) : g5(C, c) : i._visibility & 2 ? s2(C, c, a, l) : (i._visibility |= 2, l4(C, c, a, l, (c.subtreeFlags & 10256) !== 0 || false)), t & 2048 && g0(e, c);
          break;
        case 24:
          s2(C, c, a, l), t & 2048 && L0(c.alternate, c);
          break;
        default:
          s2(C, c, a, l);
      }
    }
    function l4(C, c, a, l, t) {
      for (t = t && ((c.subtreeFlags & 10256) !== 0 || false), c = c.child; c !== null; ) {
        var i = C, e = c, d = a, f = l, M = e.flags;
        switch (e.tag) {
          case 0:
          case 11:
          case 15:
            l4(i, e, d, f, t), J5(8, e);
            break;
          case 23:
            break;
          case 22:
            var o = e.stateNode;
            e.memoizedState !== null ? o._visibility & 2 ? l4(i, e, d, f, t) : g5(i, e) : (o._visibility |= 2, l4(i, e, d, f, t)), t && M & 2048 && g0(e.alternate, e);
            break;
          case 24:
            l4(i, e, d, f, t), t && M & 2048 && L0(e.alternate, e);
            break;
          default:
            l4(i, e, d, f, t);
        }
        c = c.sibling;
      }
    }
    function g5(C, c) {
      if (c.subtreeFlags & 10256) for (c = c.child; c !== null; ) {
        var a = C, l = c, t = l.flags;
        switch (l.tag) {
          case 22:
            g5(a, l), t & 2048 && g0(l.alternate, l);
            break;
          case 24:
            g5(a, l), t & 2048 && L0(l.alternate, l);
            break;
          default:
            g5(a, l);
        }
        c = c.sibling;
      }
    }
    var p5 = 8192;
    function a4(C, c, a) {
      if (C.subtreeFlags & p5) for (C = C.child; C !== null; ) Pl(C, c, a), C = C.sibling;
    }
    function Pl(C, c, a) {
      switch (C.tag) {
        case 26:
          a4(C, c, a), C.flags & p5 && C.memoizedState !== null && kf(a, z2, C.memoizedState, C.memoizedProps);
          break;
        case 5:
          a4(C, c, a);
          break;
        case 3:
        case 4:
          var l = z2;
          z2 = h7(C.stateNode.containerInfo), a4(C, c, a), z2 = l;
          break;
        case 22:
          C.memoizedState === null && (l = C.alternate, l !== null && l.memoizedState !== null ? (l = p5, p5 = 16777216, a4(C, c, a), p5 = l) : a4(C, c, a));
          break;
        default:
          a4(C, c, a);
      }
    }
    function Fl(C) {
      var c = C.alternate;
      if (c !== null && (C = c.child, C !== null)) {
        c.child = null;
        do
          c = C.sibling, C.sibling = null, C = c;
        while (C !== null);
      }
    }
    function l5(C) {
      var c = C.deletions;
      if ((C.flags & 16) !== 0) {
        if (c !== null) for (var a = 0; a < c.length; a++) {
          var l = c[a];
          r1 = l, Ct(l, C);
        }
        Fl(C);
      }
      if (C.subtreeFlags & 10256) for (C = C.child; C !== null; ) $l(C), C = C.sibling;
    }
    function $l(C) {
      switch (C.tag) {
        case 0:
        case 11:
        case 15:
          l5(C), C.flags & 2048 && N3(9, C, C.return);
          break;
        case 3:
          l5(C);
          break;
        case 12:
          l5(C);
          break;
        case 22:
          var c = C.stateNode;
          C.memoizedState !== null && c._visibility & 2 && (C.return === null || C.return.tag !== 13) ? (c._visibility &= -3, U6(C)) : l5(C);
          break;
        default:
          l5(C);
      }
    }
    function U6(C) {
      var c = C.deletions;
      if ((C.flags & 16) !== 0) {
        if (c !== null) for (var a = 0; a < c.length; a++) {
          var l = c[a];
          r1 = l, Ct(l, C);
        }
        Fl(C);
      }
      for (C = C.child; C !== null; ) {
        switch (c = C, c.tag) {
          case 0:
          case 11:
          case 15:
            N3(8, c, c.return), U6(c);
            break;
          case 22:
            a = c.stateNode, a._visibility & 2 && (a._visibility &= -3, U6(c));
            break;
          default:
            U6(c);
        }
        C = C.sibling;
      }
    }
    function Ct(C, c) {
      for (; r1 !== null; ) {
        var a = r1;
        switch (a.tag) {
          case 0:
          case 11:
          case 15:
            N3(8, a, c);
            break;
          case 23:
          case 22:
            if (a.memoizedState !== null && a.memoizedState.cachePool !== null) {
              var l = a.memoizedState.cachePool.pool;
              l != null && l.refCount++;
            }
            break;
          case 24:
            _5(a.memoizedState.cache);
        }
        if (l = a.child, l !== null) l.return = a, r1 = l;
        else C: for (a = C; r1 !== null; ) {
          l = r1;
          var t = l.sibling, i = l.return;
          if (_l(l), l === a) {
            r1 = null;
            break C;
          }
          if (t !== null) {
            t.return = i, r1 = t;
            break C;
          }
          r1 = i;
        }
      }
    }
    var Cf = { getCacheForType: function(C) {
      var c = y1(h1), a = c.data.get(C);
      return a === void 0 && (a = C(), c.data.set(C, a)), a;
    }, cacheSignal: function() {
      return y1(h1).controller.signal;
    } }, cf = typeof WeakMap == "function" ? WeakMap : Map, G = 0, X = null, S = null, Y = 0, R = 0, B1 = null, f3 = false, Q4 = false, N0 = false, W2 = 0, e1 = 0, y3 = 0, U3 = 0, y0 = 0, q1 = 0, x4 = 0, L5 = null, Y1 = null, N9 = false, Z7 = 0, ct = 0, i7 = 1 / 0, e7 = null, s3 = null, u1 = 0, z3 = null, v4 = null, B2 = 0, y9 = 0, A9 = null, at = null, N5 = 0, j9 = null;
    function V1() {
      return (G & 2) !== 0 && Y !== 0 ? Y & -Y : j.T !== null ? j0() : na();
    }
    function lt() {
      if (q1 === 0) if ((Y & 536870912) === 0 || U) {
        var C = n6;
        n6 <<= 1, (n6 & 3932160) === 0 && (n6 = 262144), q1 = C;
      } else q1 = 536870912;
      return C = P1.current, C !== null && (C.flags |= 32), q1;
    }
    function U1(C, c, a) {
      (C === X && (R === 2 || R === 9) || C.cancelPendingCommit !== null) && (w4(C, 0), M3(C, Y, q1, false)), G5(C, a), ((G & 2) === 0 || C !== X) && (C === X && ((G & 2) === 0 && (U3 |= a), e1 === 4 && M3(C, Y, q1, false)), Z2(C));
    }
    function tt(C, c, a) {
      if ((G & 6) !== 0) throw Error(m(327));
      var l = !a && (c & 127) === 0 && (c & C.expiredLanes) === 0 || H5(C, c), t = l ? tf(C, c) : E8(C, c, true), i = l;
      do {
        if (t === 0) {
          Q4 && !l && M3(C, c, 0, false);
          break;
        } else {
          if (a = C.current.alternate, i && !af(a)) {
            t = E8(C, c, false), i = false;
            continue;
          }
          if (t === 2) {
            if (i = c, C.errorRecoveryDisabledLanes & i) var e = 0;
            else e = C.pendingLanes & -536870913, e = e !== 0 ? e : e & 536870912 ? 536870912 : 0;
            if (e !== 0) {
              c = e;
              C: {
                var d = C;
                t = L5;
                var f = d.current.memoizedState.isDehydrated;
                if (f && (w4(d, e).flags |= 256), e = E8(d, e, false), e !== 2) {
                  if (N0 && !f) {
                    d.errorRecoveryDisabledLanes |= i, U3 |= i, t = 4;
                    break C;
                  }
                  i = Y1, Y1 = t, i !== null && (Y1 === null ? Y1 = i : Y1.push.apply(Y1, i));
                }
                t = e;
              }
              if (i = false, t !== 2) continue;
            }
          }
          if (t === 1) {
            w4(C, 0), M3(C, c, 0, true);
            break;
          }
          C: {
            switch (l = C, i = t, i) {
              case 0:
              case 1:
                throw Error(m(345));
              case 4:
                if ((c & 4194048) !== c) break;
              case 6:
                M3(l, c, q1, !f3);
                break C;
              case 2:
                Y1 = null;
                break;
              case 3:
              case 5:
                break;
              default:
                throw Error(m(329));
            }
            if ((c & 62914560) === c && (t = Z7 + 300 - J1(), 10 < t)) {
              if (M3(l, c, q1, !f3), r7(l, 0, true) !== 0) break C;
              B2 = c, l.timeoutHandle = At(Nc.bind(null, l, a, Y1, e7, N9, c, q1, U3, x4, f3, i, "Throttled", -0, 0), t);
              break C;
            }
            Nc(l, a, Y1, e7, N9, c, q1, U3, x4, f3, i, null, -0, 0);
          }
        }
        break;
      } while (true);
      Z2(C);
    }
    function Nc(C, c, a, l, t, i, e, d, f, M, o, z, h, u) {
      if (C.timeoutHandle = -1, z = c.subtreeFlags, z & 8192 || (z & 16785408) === 16785408) {
        z = { stylesheets: null, count: 0, imgCount: 0, imgBytes: 0, suspenseyImages: [], waitingForImages: true, waitingForViewTransition: false, unsuspend: k2 }, Pl(c, i, z);
        var g = (i & 62914560) === i ? Z7 - J1() : (i & 4194048) === i ? ct - J1() : 0;
        if (g = Qf(z, g), g !== null) {
          B2 = i, C.cancelPendingCommit = g(Ac.bind(null, C, c, i, a, l, t, e, d, f, o, z, null, h, u)), M3(C, i, e, !M);
          return;
        }
      }
      Ac(C, c, i, a, l, t, e, d, f);
    }
    function af(C) {
      for (var c = C; ; ) {
        var a = c.tag;
        if ((a === 0 || a === 11 || a === 15) && c.flags & 16384 && (a = c.updateQueue, a !== null && (a = a.stores, a !== null))) for (var l = 0; l < a.length; l++) {
          var t = a[l], i = t.getSnapshot;
          t = t.value;
          try {
            if (!K1(i(), t)) return false;
          } catch {
            return false;
          }
        }
        if (a = c.child, c.subtreeFlags & 16384 && a !== null) a.return = c, c = a;
        else {
          if (c === C) break;
          for (; c.sibling === null; ) {
            if (c.return === null || c.return === C) return true;
            c = c.return;
          }
          c.sibling.return = c.return, c = c.sibling;
        }
      }
      return true;
    }
    function M3(C, c, a, l) {
      c &= ~y0, c &= ~U3, C.suspendedLanes |= c, C.pingedLanes &= ~c, l && (C.warmLanes |= c), l = C.expirationTimes;
      for (var t = c; 0 < t; ) {
        var i = 31 - X1(t), e = 1 << i;
        l[i] = -1, t &= ~e;
      }
      a !== 0 && fa(C, a, c);
    }
    function T7() {
      return (G & 6) === 0 ? (W5(0, false), false) : true;
    }
    function A0() {
      if (S !== null) {
        if (R === 0) var C = S.return;
        else C = S, Q2 = W3 = null, M0(C), L4 = null, x5 = 0, C = S;
        for (; C !== null; ) Ul(C.alternate, C), C = C.return;
        S = null;
      }
    }
    function w4(C, c) {
      var a = C.timeoutHandle;
      a !== -1 && (C.timeoutHandle = -1, Lf(a)), a = C.cancelPendingCommit, a !== null && (C.cancelPendingCommit = null, a()), B2 = 0, A0(), X = C, S = a = H2(C.current, null), Y = c, R = 0, B1 = null, f3 = false, Q4 = H5(C, c), N0 = false, x4 = q1 = y0 = U3 = y3 = e1 = 0, Y1 = L5 = null, N9 = false, (c & 8) !== 0 && (c |= c & 32);
      var l = C.entangledLanes;
      if (l !== 0) for (C = C.entanglements, l &= c; 0 < l; ) {
        var t = 31 - X1(l), i = 1 << t;
        c |= C[t], l &= ~i;
      }
      return W2 = c, L7(), a;
    }
    function it(C, c) {
      Z = null, j.H = w5, c === k4 || c === y7 ? (c = Cc(), R = 3) : c === a0 ? (c = Cc(), R = 4) : R = c === m0 ? 8 : c !== null && typeof c == "object" && typeof c.then == "function" ? 6 : 1, B1 = c, S === null && (e1 = 1, a7(C, d2(c, C.current)));
    }
    function et() {
      var C = P1.current;
      return C === null ? true : (Y & 4194048) === Y ? M2 === null : (Y & 62914560) === Y || (Y & 536870912) !== 0 ? C === M2 : false;
    }
    function dt() {
      var C = j.H;
      return j.H = w5, C === null ? w5 : C;
    }
    function ft() {
      var C = j.A;
      return j.A = Cf, C;
    }
    function d7() {
      e1 = 4, f3 || (Y & 4194048) !== Y && P1.current !== null || (Q4 = true), (y3 & 134217727) === 0 && (U3 & 134217727) === 0 || X === null || M3(X, Y, q1, false);
    }
    function E8(C, c, a) {
      var l = G;
      G |= 2;
      var t = dt(), i = ft();
      (X !== C || Y !== c) && (e7 = null, w4(C, c)), c = false;
      var e = e1;
      C: do
        try {
          if (R !== 0 && S !== null) {
            var d = S, f = B1;
            switch (R) {
              case 8:
                A0(), e = 6;
                break C;
              case 3:
              case 2:
              case 9:
              case 6:
                P1.current === null && (c = true);
                var M = R;
                if (R = 0, B1 = null, z4(C, d, f, M), a && Q4) {
                  e = 0;
                  break C;
                }
                break;
              default:
                M = R, R = 0, B1 = null, z4(C, d, f, M);
            }
          }
          lf(), e = e1;
          break;
        } catch (o) {
          it(C, o);
        }
      while (true);
      return c && C.shellSuspendCounter++, Q2 = W3 = null, G = l, j.H = t, j.A = i, S === null && (X = null, Y = 0, L7()), e;
    }
    function lf() {
      for (; S !== null; ) Mt(S);
    }
    function tf(C, c) {
      var a = G;
      G |= 2;
      var l = dt(), t = ft();
      X !== C || Y !== c ? (e7 = null, i7 = J1() + 500, w4(C, c)) : Q4 = H5(C, c);
      C: do
        try {
          if (R !== 0 && S !== null) {
            c = S;
            var i = B1;
            c: switch (R) {
              case 1:
                R = 0, B1 = null, z4(C, c, i, 1);
                break;
              case 2:
              case 9:
                if ($C(i)) {
                  R = 0, B1 = null, yc(c);
                  break;
                }
                c = function() {
                  R !== 2 && R !== 9 || X !== C || (R = 7), Z2(C);
                }, i.then(c, c);
                break C;
              case 3:
                R = 7;
                break C;
              case 4:
                R = 5;
                break C;
              case 7:
                $C(i) ? (R = 0, B1 = null, yc(c)) : (R = 0, B1 = null, z4(C, c, i, 7));
                break;
              case 5:
                var e = null;
                switch (S.tag) {
                  case 26:
                    e = S.memoizedState;
                  case 5:
                  case 27:
                    var d = S;
                    if (e ? Tt(e) : d.stateNode.complete) {
                      R = 0, B1 = null;
                      var f = d.sibling;
                      if (f !== null) S = f;
                      else {
                        var M = d.return;
                        M !== null ? (S = M, x7(M)) : S = null;
                      }
                      break c;
                    }
                }
                R = 0, B1 = null, z4(C, c, i, 5);
                break;
              case 6:
                R = 0, B1 = null, z4(C, c, i, 6);
                break;
              case 8:
                A0(), e1 = 6;
                break C;
              default:
                throw Error(m(462));
            }
          }
          ef();
          break;
        } catch (o) {
          it(C, o);
        }
      while (true);
      return Q2 = W3 = null, j.H = l, j.A = t, G = a, S !== null ? 0 : (X = null, Y = 0, L7(), e1);
    }
    function ef() {
      for (; S !== null && !Ze(); ) Mt(S);
    }
    function Mt(C) {
      var c = Yl(C.alternate, C, W2);
      C.memoizedProps = C.pendingProps, c === null ? x7(C) : S = c;
    }
    function yc(C) {
      var c = C, a = c.alternate;
      switch (c.tag) {
        case 15:
        case 0:
          c = zc(a, c, c.pendingProps, c.type, void 0, Y);
          break;
        case 11:
          c = zc(a, c, c.pendingProps, c.type.render, c.ref, Y);
          break;
        case 5:
          M0(c);
        default:
          Ul(a, c), c = S = Ua(c, W2), c = Yl(a, c, W2);
      }
      C.memoizedProps = C.pendingProps, c === null ? x7(C) : S = c;
    }
    function z4(C, c, a, l) {
      Q2 = W3 = null, M0(c), L4 = null, x5 = 0;
      var t = c.return;
      try {
        if (Wd(C, t, c, a, Y)) {
          e1 = 1, a7(C, d2(a, C.current)), S = null;
          return;
        }
      } catch (i) {
        if (t !== null) throw S = t, i;
        e1 = 1, a7(C, d2(a, C.current)), S = null;
        return;
      }
      c.flags & 32768 ? (U || l === 1 ? C = true : Q4 || (Y & 536870912) !== 0 ? C = false : (f3 = C = true, (l === 2 || l === 9 || l === 3 || l === 6) && (l = P1.current, l !== null && l.tag === 13 && (l.flags |= 16384))), pt(c, C)) : x7(c);
    }
    function x7(C) {
      var c = C;
      do {
        if ((c.flags & 32768) !== 0) {
          pt(c, f3);
          return;
        }
        C = c.return;
        var a = Kd(c.alternate, c, W2);
        if (a !== null) {
          S = a;
          return;
        }
        if (c = c.sibling, c !== null) {
          S = c;
          return;
        }
        S = c = C;
      } while (c !== null);
      e1 === 0 && (e1 = 5);
    }
    function pt(C, c) {
      do {
        var a = Pd(C.alternate, C);
        if (a !== null) {
          a.flags &= 32767, S = a;
          return;
        }
        if (a = C.return, a !== null && (a.flags |= 32768, a.subtreeFlags = 0, a.deletions = null), !c && (C = C.sibling, C !== null)) {
          S = C;
          return;
        }
        S = C = a;
      } while (C !== null);
      e1 = 6, S = null;
    }
    function Ac(C, c, a, l, t, i, e, d, f) {
      C.cancelPendingCommit = null;
      do
        v7();
      while (u1 !== 0);
      if ((G & 6) !== 0) throw Error(m(327));
      if (c !== null) {
        if (c === C.current) throw Error(m(177));
        if (i = c.lanes | c.childLanes, i |= V9, ke(C, a, i, e, d, f), C === X && (S = X = null, Y = 0), v4 = c, z3 = C, B2 = a, y9 = i, A9 = t, at = l, (c.subtreeFlags & 10256) !== 0 || (c.flags & 10256) !== 0 ? (C.callbackNode = null, C.callbackPriority = 0, pf(q6, function() {
          return st(), null;
        })) : (C.callbackNode = null, C.callbackPriority = 0), l = (c.flags & 13878) !== 0, (c.subtreeFlags & 13878) !== 0 || l) {
          l = j.T, j.T = null, t = B.p, B.p = 2, e = G, G |= 4;
          try {
            Fd(C, c, a);
          } finally {
            G = e, B.p = t, j.T = l;
          }
        }
        u1 = 1, nt(), ht(), ot();
      }
    }
    function nt() {
      if (u1 === 1) {
        u1 = 0;
        var C = z3, c = v4, a = (c.flags & 13878) !== 0;
        if ((c.subtreeFlags & 13878) !== 0 || a) {
          a = j.T, j.T = null;
          var l = B.p;
          B.p = 2;
          var t = G;
          G |= 4;
          try {
            Xl(c, C);
            var i = T9, e = Ta(C.containerInfo), d = i.focusedElem, f = i.selectionRange;
            if (e !== d && d && d.ownerDocument && Za(d.ownerDocument.documentElement, d)) {
              if (f !== null && X9(d)) {
                var M = f.start, o = f.end;
                if (o === void 0 && (o = M), "selectionStart" in d) d.selectionStart = M, d.selectionEnd = Math.min(o, d.value.length);
                else {
                  var z = d.ownerDocument || document, h = z && z.defaultView || window;
                  if (h.getSelection) {
                    var u = h.getSelection(), g = d.textContent.length, L = Math.min(f.start, g), v = f.end === void 0 ? L : Math.min(f.end, g);
                    !u.extend && L > v && (e = v, v = L, L = e);
                    var n = JC(d, L), p = JC(d, v);
                    if (n && p && (u.rangeCount !== 1 || u.anchorNode !== n.node || u.anchorOffset !== n.offset || u.focusNode !== p.node || u.focusOffset !== p.offset)) {
                      var s = z.createRange();
                      s.setStart(n.node, n.offset), u.removeAllRanges(), L > v ? (u.addRange(s), u.extend(p.node, p.offset)) : (s.setEnd(p.node, p.offset), u.addRange(s));
                    }
                  }
                }
              }
              for (z = [], u = d; u = u.parentNode; ) u.nodeType === 1 && z.push({ element: u, left: u.scrollLeft, top: u.scrollTop });
              for (typeof d.focus == "function" && d.focus(), d = 0; d < z.length; d++) {
                var r = z[d];
                r.element.scrollLeft = r.left, r.element.scrollTop = r.top;
              }
            }
            s7 = !!Z9, T9 = Z9 = null;
          } finally {
            G = t, B.p = l, j.T = a;
          }
        }
        C.current = c, u1 = 2;
      }
    }
    function ht() {
      if (u1 === 2) {
        u1 = 0;
        var C = z3, c = v4, a = (c.flags & 8772) !== 0;
        if ((c.subtreeFlags & 8772) !== 0 || a) {
          a = j.T, j.T = null;
          var l = B.p;
          B.p = 2;
          var t = G;
          G |= 4;
          try {
            Rl(C, c.alternate, c);
          } finally {
            G = t, B.p = l, j.T = a;
          }
        }
        u1 = 3;
      }
    }
    function ot() {
      if (u1 === 4 || u1 === 3) {
        u1 = 0, Te();
        var C = z3, c = v4, a = B2, l = at;
        (c.subtreeFlags & 10256) !== 0 || (c.flags & 10256) !== 0 ? u1 = 5 : (u1 = 0, v4 = z3 = null, ut(C, C.pendingLanes));
        var t = C.pendingLanes;
        if (t === 0 && (s3 = null), G9(a), c = c.stateNode, W1 && typeof W1.onCommitFiberRoot == "function") try {
          W1.onCommitFiberRoot(Q5, c, void 0, (c.current.flags & 128) === 128);
        } catch {
        }
        if (l !== null) {
          c = j.T, t = B.p, B.p = 2, j.T = null;
          try {
            for (var i = C.onRecoverableError, e = 0; e < l.length; e++) {
              var d = l[e];
              i(d.value, { componentStack: d.stack });
            }
          } finally {
            j.T = c, B.p = t;
          }
        }
        (B2 & 3) !== 0 && v7(), Z2(C), t = C.pendingLanes, (a & 261930) !== 0 && (t & 42) !== 0 ? C === j9 ? N5++ : (N5 = 0, j9 = C) : N5 = 0, W5(0, false);
      }
    }
    function ut(C, c) {
      (C.pooledCacheLanes &= c) === 0 && (c = C.pooledCache, c != null && (C.pooledCache = null, _5(c)));
    }
    function v7() {
      return nt(), ht(), ot(), st();
    }
    function st() {
      if (u1 !== 5) return false;
      var C = z3, c = y9;
      y9 = 0;
      var a = G9(B2), l = j.T, t = B.p;
      try {
        B.p = 32 > a ? 32 : a, j.T = null, a = A9, A9 = null;
        var i = z3, e = B2;
        if (u1 = 0, v4 = z3 = null, B2 = 0, (G & 6) !== 0) throw Error(m(331));
        var d = G;
        if (G |= 4, $l(i.current), Kl(i, i.current, e, a), G = d, W5(0, false), W1 && typeof W1.onPostCommitFiberRoot == "function") try {
          W1.onPostCommitFiberRoot(Q5, i);
        } catch {
        }
        return true;
      } finally {
        B.p = t, j.T = l, ut(C, c);
      }
    }
    function jc(C, c, a) {
      c = d2(a, c), c = m9(C.stateNode, c, 2), C = u3(C, c, 2), C !== null && (G5(C, 2), Z2(C));
    }
    function _(C, c, a) {
      if (C.tag === 3) jc(C, C, a);
      else for (; c !== null; ) {
        if (c.tag === 3) {
          jc(c, C, a);
          break;
        } else if (c.tag === 1) {
          var l = c.stateNode;
          if (typeof c.type.getDerivedStateFromError == "function" || typeof l.componentDidCatch == "function" && (s3 === null || !s3.has(l))) {
            C = d2(a, C), a = xl(2), l = u3(c, a, 2), l !== null && (vl(a, l, c, C), G5(l, 2), Z2(l));
            break;
          }
        }
        c = c.return;
      }
    }
    function Y8(C, c, a) {
      var l = C.pingCache;
      if (l === null) {
        l = C.pingCache = new cf();
        var t = /* @__PURE__ */ new Set();
        l.set(c, t);
      } else t = l.get(c), t === void 0 && (t = /* @__PURE__ */ new Set(), l.set(c, t));
      t.has(a) || (N0 = true, t.add(a), C = df.bind(null, C, c, a), c.then(C, C));
    }
    function df(C, c, a) {
      var l = C.pingCache;
      l !== null && l.delete(c), C.pingedLanes |= C.suspendedLanes & a, C.warmLanes &= ~a, X === C && (Y & a) === a && (e1 === 4 || e1 === 3 && (Y & 62914560) === Y && 300 > J1() - Z7 ? (G & 2) === 0 && w4(C, 0) : y0 |= a, x4 === Y && (x4 = 0)), Z2(C);
    }
    function zt(C, c) {
      c === 0 && (c = da()), C = J3(C, c), C !== null && (G5(C, c), Z2(C));
    }
    function ff(C) {
      var c = C.memoizedState, a = 0;
      c !== null && (a = c.retryLane), zt(C, a);
    }
    function Mf(C, c) {
      var a = 0;
      switch (C.tag) {
        case 31:
        case 13:
          var l = C.stateNode, t = C.memoizedState;
          t !== null && (a = t.retryLane);
          break;
        case 19:
          l = C.stateNode;
          break;
        case 22:
          l = C.stateNode._retryCache;
          break;
        default:
          throw Error(m(314));
      }
      l !== null && l.delete(c), zt(C, a);
    }
    function pf(C, c) {
      return Q9(C, c);
    }
    var f7 = null, t4 = null, D9 = false, M7 = false, U8 = false, p3 = 0;
    function Z2(C) {
      C !== t4 && C.next === null && (t4 === null ? f7 = t4 = C : t4 = t4.next = C), M7 = true, D9 || (D9 = true, hf());
    }
    function W5(C, c) {
      if (!U8 && M7) {
        U8 = true;
        do
          for (var a = false, l = f7; l !== null; ) {
            if (!c) if (C !== 0) {
              var t = l.pendingLanes;
              if (t === 0) var i = 0;
              else {
                var e = l.suspendedLanes, d = l.pingedLanes;
                i = (1 << 31 - X1(42 | C) + 1) - 1, i &= t & ~(e & ~d), i = i & 201326741 ? i & 201326741 | 1 : i ? i | 2 : 0;
              }
              i !== 0 && (a = true, Dc(l, i));
            } else i = Y, i = r7(l, l === X ? i : 0, l.cancelPendingCommit !== null || l.timeoutHandle !== -1), (i & 3) === 0 || H5(l, i) || (a = true, Dc(l, i));
            l = l.next;
          }
        while (a);
        U8 = false;
      }
    }
    function nf() {
      rt();
    }
    function rt() {
      M7 = D9 = false;
      var C = 0;
      p3 !== 0 && gf() && (C = p3);
      for (var c = J1(), a = null, l = f7; l !== null; ) {
        var t = l.next, i = mt(l, c);
        i === 0 ? (l.next = null, a === null ? f7 = t : a.next = t, t === null && (t4 = a)) : (a = l, (C !== 0 || (i & 3) !== 0) && (M7 = true)), l = t;
      }
      u1 !== 0 && u1 !== 5 || W5(C, false), p3 !== 0 && (p3 = 0);
    }
    function mt(C, c) {
      for (var a = C.suspendedLanes, l = C.pingedLanes, t = C.expirationTimes, i = C.pendingLanes & -62914561; 0 < i; ) {
        var e = 31 - X1(i), d = 1 << e, f = t[e];
        f === -1 ? ((d & a) === 0 || (d & l) !== 0) && (t[e] = Ue(d, c)) : f <= c && (C.expiredLanes |= d), i &= ~d;
      }
      if (c = X, a = Y, a = r7(C, C === c ? a : 0, C.cancelPendingCommit !== null || C.timeoutHandle !== -1), l = C.callbackNode, a === 0 || C === c && (R === 2 || R === 9) || C.cancelPendingCommit !== null) return l !== null && l !== null && h8(l), C.callbackNode = null, C.callbackPriority = 0;
      if ((a & 3) === 0 || H5(C, a)) {
        if (c = a & -a, c === C.callbackPriority) return c;
        switch (l !== null && h8(l), G9(a)) {
          case 2:
          case 8:
            a = ia;
            break;
          case 32:
            a = q6;
            break;
          case 268435456:
            a = ea;
            break;
          default:
            a = q6;
        }
        return l = bt.bind(null, C), a = Q9(a, l), C.callbackPriority = c, C.callbackNode = a, c;
      }
      return l !== null && l !== null && h8(l), C.callbackPriority = 2, C.callbackNode = null, 2;
    }
    function bt(C, c) {
      if (u1 !== 0 && u1 !== 5) return C.callbackNode = null, C.callbackPriority = 0, null;
      var a = C.callbackNode;
      if (v7() && C.callbackNode !== a) return null;
      var l = Y;
      return l = r7(C, C === X ? l : 0, C.cancelPendingCommit !== null || C.timeoutHandle !== -1), l === 0 ? null : (tt(C, l, c), mt(C, J1()), C.callbackNode != null && C.callbackNode === a ? bt.bind(null, C) : null);
    }
    function Dc(C, c) {
      if (v7()) return null;
      tt(C, c, true);
    }
    function hf() {
      Nf(function() {
        (G & 6) !== 0 ? Q9(ta, nf) : rt();
      });
    }
    function j0() {
      if (p3 === 0) {
        var C = I4;
        C === 0 && (C = p6, p6 <<= 1, (p6 & 261888) === 0 && (p6 = 256)), p3 = C;
      }
      return p3;
    }
    function Ic(C) {
      return C == null || typeof C == "symbol" || typeof C == "boolean" ? null : typeof C == "function" ? C : Z6("" + C);
    }
    function Zc(C, c) {
      var a = c.ownerDocument.createElement("input");
      return a.name = c.name, a.value = c.value, C.id && a.setAttribute("form", C.id), c.parentNode.insertBefore(a, c), C = new FormData(C), a.parentNode.removeChild(a), C;
    }
    function of(C, c, a, l, t) {
      if (c === "submit" && a && a.stateNode === t) {
        var i = Ic((t[k1] || null).action), e = l.submitter;
        e && (c = (c = e[k1] || null) ? Ic(c.formAction) : e.getAttribute("formAction"), c !== null && (i = c, e = null));
        var d = new m7("action", "action", null, l, t);
        C.push({ event: d, listeners: [{ instance: null, listener: function() {
          if (l.defaultPrevented) {
            if (p3 !== 0) {
              var f = e ? Zc(t, e) : new FormData(t);
              z9(a, { pending: true, data: f, method: t.method, action: i }, null, f);
            }
          } else typeof i == "function" && (d.preventDefault(), f = e ? Zc(t, e) : new FormData(t), z9(a, { pending: true, data: f, method: t.method, action: i }, i, f));
        }, currentTarget: t }] });
      }
    }
    for (N6 = 0; N6 < t9.length; N6++) y6 = t9[N6], Tc = y6.toLowerCase(), xc = y6[0].toUpperCase() + y6.slice(1), r2(Tc, "on" + xc);
    var y6, Tc, xc, N6;
    r2(va, "onAnimationEnd");
    r2(wa, "onAnimationIteration");
    r2(Oa, "onAnimationStart");
    r2("dblclick", "onDoubleClick");
    r2("focusin", "onFocus");
    r2("focusout", "onBlur");
    r2(xd, "onTransitionRun");
    r2(vd, "onTransitionStart");
    r2(wd, "onTransitionCancel");
    r2(Sa, "onTransitionEnd");
    j4("onMouseEnter", ["mouseout", "mouseover"]);
    j4("onMouseLeave", ["mouseout", "mouseover"]);
    j4("onPointerEnter", ["pointerout", "pointerover"]);
    j4("onPointerLeave", ["pointerout", "pointerover"]);
    R3("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
    R3("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
    R3("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
    R3("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
    R3("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
    R3("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
    var O5 = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), uf = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(O5));
    function gt(C, c) {
      c = (c & 4) !== 0;
      for (var a = 0; a < C.length; a++) {
        var l = C[a], t = l.event;
        l = l.listeners;
        C: {
          var i = void 0;
          if (c) for (var e = l.length - 1; 0 <= e; e--) {
            var d = l[e], f = d.instance, M = d.currentTarget;
            if (d = d.listener, f !== i && t.isPropagationStopped()) break C;
            i = d, t.currentTarget = M;
            try {
              i(t);
            } catch (o) {
              W6(o);
            }
            t.currentTarget = null, i = f;
          }
          else for (e = 0; e < l.length; e++) {
            if (d = l[e], f = d.instance, M = d.currentTarget, d = d.listener, f !== i && t.isPropagationStopped()) break C;
            i = d, t.currentTarget = M;
            try {
              i(t);
            } catch (o) {
              W6(o);
            }
            t.currentTarget = null, i = f;
          }
        }
      }
    }
    function O(C, c) {
      var a = c[K8];
      a === void 0 && (a = c[K8] = /* @__PURE__ */ new Set());
      var l = C + "__bubble";
      a.has(l) || (Lt(c, C, 2, false), a.add(l));
    }
    function k8(C, c, a) {
      var l = 0;
      c && (l |= 4), Lt(a, C, l, c);
    }
    var A6 = "_reactListening" + Math.random().toString(36).slice(2);
    function D0(C) {
      if (!C[A6]) {
        C[A6] = true, ha.forEach(function(a) {
          a !== "selectionchange" && (uf.has(a) || k8(a, false, C), k8(a, true, C));
        });
        var c = C.nodeType === 9 ? C : C.ownerDocument;
        c === null || c[A6] || (c[A6] = true, k8("selectionchange", false, c));
      }
    }
    function Lt(C, c, a, l) {
      switch (St(c)) {
        case 2:
          var t = Bf;
          break;
        case 8:
          t = Rf;
          break;
        default:
          t = x0;
      }
      a = t.bind(null, c, a, C), t = void 0, !c9 || c !== "touchstart" && c !== "touchmove" && c !== "wheel" || (t = true), l ? t !== void 0 ? C.addEventListener(c, a, { capture: true, passive: t }) : C.addEventListener(c, a, true) : t !== void 0 ? C.addEventListener(c, a, { passive: t }) : C.addEventListener(c, a, false);
    }
    function Q8(C, c, a, l, t) {
      var i = l;
      if ((c & 1) === 0 && (c & 2) === 0 && l !== null) C: for (; ; ) {
        if (l === null) return;
        var e = l.tag;
        if (e === 3 || e === 4) {
          var d = l.stateNode.containerInfo;
          if (d === t) break;
          if (e === 4) for (e = l.return; e !== null; ) {
            var f = e.tag;
            if ((f === 3 || f === 4) && e.stateNode.containerInfo === t) return;
            e = e.return;
          }
          for (; d !== null; ) {
            if (e = d4(d), e === null) return;
            if (f = e.tag, f === 5 || f === 6 || f === 26 || f === 27) {
              l = i = e;
              continue C;
            }
            d = d.parentNode;
          }
        }
        l = l.return;
      }
      ga(function() {
        var M = i, o = _9(a), z = [];
        C: {
          var h = Ea.get(C);
          if (h !== void 0) {
            var u = m7, g = C;
            switch (C) {
              case "keypress":
                if (x6(a) === 0) break C;
              case "keydown":
              case "keyup":
                u = fd;
                break;
              case "focusin":
                g = "focus", u = r8;
                break;
              case "focusout":
                g = "blur", u = r8;
                break;
              case "beforeblur":
              case "afterblur":
                u = r8;
                break;
              case "click":
                if (a.button === 2) break C;
              case "auxclick":
              case "dblclick":
              case "mousedown":
              case "mousemove":
              case "mouseup":
              case "mouseout":
              case "mouseover":
              case "contextmenu":
                u = UC;
                break;
              case "drag":
              case "dragend":
              case "dragenter":
              case "dragexit":
              case "dragleave":
              case "dragover":
              case "dragstart":
              case "drop":
                u = Ke;
                break;
              case "touchcancel":
              case "touchend":
              case "touchmove":
              case "touchstart":
                u = nd;
                break;
              case va:
              case wa:
              case Oa:
                u = $e;
                break;
              case Sa:
                u = od;
                break;
              case "scroll":
              case "scrollend":
                u = Xe;
                break;
              case "wheel":
                u = sd;
                break;
              case "copy":
              case "cut":
              case "paste":
                u = cd;
                break;
              case "gotpointercapture":
              case "lostpointercapture":
              case "pointercancel":
              case "pointerdown":
              case "pointermove":
              case "pointerout":
              case "pointerover":
              case "pointerup":
                u = QC;
                break;
              case "toggle":
              case "beforetoggle":
                u = rd;
            }
            var L = (c & 4) !== 0, v = !L && (C === "scroll" || C === "scrollend"), n = L ? h !== null ? h + "Capture" : null : h;
            L = [];
            for (var p = M, s; p !== null; ) {
              var r = p;
              if (s = r.stateNode, r = r.tag, r !== 5 && r !== 26 && r !== 27 || s === null || n === null || (r = j5(p, n), r != null && L.push(S5(p, r, s))), v) break;
              p = p.return;
            }
            0 < L.length && (h = new u(h, g, null, a, o), z.push({ event: h, listeners: L }));
          }
        }
        if ((c & 7) === 0) {
          C: {
            if (h = C === "mouseover" || C === "pointerover", u = C === "mouseout" || C === "pointerout", h && a !== C9 && (g = a.relatedTarget || a.fromElement) && (d4(g) || g[E4])) break C;
            if ((u || h) && (h = o.window === o ? o : (h = o.ownerDocument) ? h.defaultView || h.parentWindow : window, u ? (g = a.relatedTarget || a.toElement, u = M, g = g ? d4(g) : null, g !== null && (v = k5(g), L = g.tag, g !== v || L !== 5 && L !== 27 && L !== 6) && (g = null)) : (u = null, g = M), u !== g)) {
              if (L = UC, r = "onMouseLeave", n = "onMouseEnter", p = "mouse", (C === "pointerout" || C === "pointerover") && (L = QC, r = "onPointerLeave", n = "onPointerEnter", p = "pointer"), v = u == null ? h : f5(u), s = g == null ? h : f5(g), h = new L(r, p + "leave", u, a, o), h.target = v, h.relatedTarget = s, r = null, d4(o) === M && (L = new L(n, p + "enter", g, a, o), L.target = s, L.relatedTarget = v, r = L), v = r, u && g) c: {
                for (L = sf, n = u, p = g, s = 0, r = n; r; r = L(r)) s++;
                r = 0;
                for (var y = p; y; y = L(y)) r++;
                for (; 0 < s - r; ) n = L(n), s--;
                for (; 0 < r - s; ) p = L(p), r--;
                for (; s--; ) {
                  if (n === p || p !== null && n === p.alternate) {
                    L = n;
                    break c;
                  }
                  n = L(n), p = L(p);
                }
                L = null;
              }
              else L = null;
              u !== null && vc(z, h, u, L, false), g !== null && v !== null && vc(z, v, g, L, true);
            }
          }
          C: {
            if (h = M ? f5(M) : window, u = h.nodeName && h.nodeName.toLowerCase(), u === "select" || u === "input" && h.type === "file") var Q = RC;
            else if (BC(h)) if (Da) Q = Id;
            else {
              Q = jd;
              var N = Ad;
            }
            else u = h.nodeName, !u || u.toLowerCase() !== "input" || h.type !== "checkbox" && h.type !== "radio" ? M && R9(M.elementType) && (Q = RC) : Q = Dd;
            if (Q && (Q = Q(C, M))) {
              ja(z, Q, a, o);
              break C;
            }
            N && N(C, h, M), C === "focusout" && M && h.type === "number" && M.memoizedProps.value != null && $8(h, "number", h.value);
          }
          switch (N = M ? f5(M) : window, C) {
            case "focusin":
              (BC(N) || N.contentEditable === "true") && (p4 = N, a9 = M, o5 = null);
              break;
            case "focusout":
              o5 = a9 = p4 = null;
              break;
            case "mousedown":
              l9 = true;
              break;
            case "contextmenu":
            case "mouseup":
            case "dragend":
              l9 = false, WC(z, a, o);
              break;
            case "selectionchange":
              if (Td) break;
            case "keydown":
            case "keyup":
              WC(z, a, o);
          }
          var T;
          if (W9) C: {
            switch (C) {
              case "compositionstart":
                var E = "onCompositionStart";
                break C;
              case "compositionend":
                E = "onCompositionEnd";
                break C;
              case "compositionupdate":
                E = "onCompositionUpdate";
                break C;
            }
            E = void 0;
          }
          else M4 ? ya(C, a) && (E = "onCompositionEnd") : C === "keydown" && a.keyCode === 229 && (E = "onCompositionStart");
          E && (Na && a.locale !== "ko" && (M4 || E !== "onCompositionStart" ? E === "onCompositionEnd" && M4 && (T = La()) : (d3 = o, q9 = "value" in d3 ? d3.value : d3.textContent, M4 = true)), N = p7(M, E), 0 < N.length && (E = new kC(E, C, null, a, o), z.push({ event: E, listeners: N }), T ? E.data = T : (T = Aa(a), T !== null && (E.data = T)))), (T = bd ? gd(C, a) : Ld(C, a)) && (E = p7(M, "onBeforeInput"), 0 < E.length && (N = new kC("onBeforeInput", "beforeinput", null, a, o), z.push({ event: N, listeners: E }), N.data = T)), of(z, C, M, a, o);
        }
        gt(z, c);
      });
    }
    function S5(C, c, a) {
      return { instance: C, listener: c, currentTarget: a };
    }
    function p7(C, c) {
      for (var a = c + "Capture", l = []; C !== null; ) {
        var t = C, i = t.stateNode;
        if (t = t.tag, t !== 5 && t !== 26 && t !== 27 || i === null || (t = j5(C, a), t != null && l.unshift(S5(C, t, i)), t = j5(C, c), t != null && l.push(S5(C, t, i))), C.tag === 3) return l;
        C = C.return;
      }
      return [];
    }
    function sf(C) {
      if (C === null) return null;
      do
        C = C.return;
      while (C && C.tag !== 5 && C.tag !== 27);
      return C || null;
    }
    function vc(C, c, a, l, t) {
      for (var i = c._reactName, e = []; a !== null && a !== l; ) {
        var d = a, f = d.alternate, M = d.stateNode;
        if (d = d.tag, f !== null && f === l) break;
        d !== 5 && d !== 26 && d !== 27 || M === null || (f = M, t ? (M = j5(a, i), M != null && e.unshift(S5(a, M, f))) : t || (M = j5(a, i), M != null && e.push(S5(a, M, f)))), a = a.return;
      }
      e.length !== 0 && C.push({ event: c, listeners: e });
    }
    var zf = /\r\n?/g, rf = /\u0000|\uFFFD/g;
    function wc(C) {
      return (typeof C == "string" ? C : "" + C).replace(zf, `
`).replace(rf, "");
    }
    function Nt(C, c) {
      return c = wc(c), wc(C) === c;
    }
    function J(C, c, a, l, t, i) {
      switch (a) {
        case "children":
          typeof l == "string" ? c === "body" || c === "textarea" && l === "" || D4(C, l) : (typeof l == "number" || typeof l == "bigint") && c !== "body" && D4(C, "" + l);
          break;
        case "className":
          o6(C, "class", l);
          break;
        case "tabIndex":
          o6(C, "tabindex", l);
          break;
        case "dir":
        case "role":
        case "viewBox":
        case "width":
        case "height":
          o6(C, a, l);
          break;
        case "style":
          ba(C, l, i);
          break;
        case "data":
          if (c !== "object") {
            o6(C, "data", l);
            break;
          }
        case "src":
        case "href":
          if (l === "" && (c !== "a" || a !== "href")) {
            C.removeAttribute(a);
            break;
          }
          if (l == null || typeof l == "function" || typeof l == "symbol" || typeof l == "boolean") {
            C.removeAttribute(a);
            break;
          }
          l = Z6("" + l), C.setAttribute(a, l);
          break;
        case "action":
        case "formAction":
          if (typeof l == "function") {
            C.setAttribute(a, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
            break;
          } else typeof i == "function" && (a === "formAction" ? (c !== "input" && J(C, c, "name", t.name, t, null), J(C, c, "formEncType", t.formEncType, t, null), J(C, c, "formMethod", t.formMethod, t, null), J(C, c, "formTarget", t.formTarget, t, null)) : (J(C, c, "encType", t.encType, t, null), J(C, c, "method", t.method, t, null), J(C, c, "target", t.target, t, null)));
          if (l == null || typeof l == "symbol" || typeof l == "boolean") {
            C.removeAttribute(a);
            break;
          }
          l = Z6("" + l), C.setAttribute(a, l);
          break;
        case "onClick":
          l != null && (C.onclick = k2);
          break;
        case "onScroll":
          l != null && O("scroll", C);
          break;
        case "onScrollEnd":
          l != null && O("scrollend", C);
          break;
        case "dangerouslySetInnerHTML":
          if (l != null) {
            if (typeof l != "object" || !("__html" in l)) throw Error(m(61));
            if (a = l.__html, a != null) {
              if (t.children != null) throw Error(m(60));
              C.innerHTML = a;
            }
          }
          break;
        case "multiple":
          C.multiple = l && typeof l != "function" && typeof l != "symbol";
          break;
        case "muted":
          C.muted = l && typeof l != "function" && typeof l != "symbol";
          break;
        case "suppressContentEditableWarning":
        case "suppressHydrationWarning":
        case "defaultValue":
        case "defaultChecked":
        case "innerHTML":
        case "ref":
          break;
        case "autoFocus":
          break;
        case "xlinkHref":
          if (l == null || typeof l == "function" || typeof l == "boolean" || typeof l == "symbol") {
            C.removeAttribute("xlink:href");
            break;
          }
          a = Z6("" + l), C.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", a);
          break;
        case "contentEditable":
        case "spellCheck":
        case "draggable":
        case "value":
        case "autoReverse":
        case "externalResourcesRequired":
        case "focusable":
        case "preserveAlpha":
          l != null && typeof l != "function" && typeof l != "symbol" ? C.setAttribute(a, "" + l) : C.removeAttribute(a);
          break;
        case "inert":
        case "allowFullScreen":
        case "async":
        case "autoPlay":
        case "controls":
        case "default":
        case "defer":
        case "disabled":
        case "disablePictureInPicture":
        case "disableRemotePlayback":
        case "formNoValidate":
        case "hidden":
        case "loop":
        case "noModule":
        case "noValidate":
        case "open":
        case "playsInline":
        case "readOnly":
        case "required":
        case "reversed":
        case "scoped":
        case "seamless":
        case "itemScope":
          l && typeof l != "function" && typeof l != "symbol" ? C.setAttribute(a, "") : C.removeAttribute(a);
          break;
        case "capture":
        case "download":
          l === true ? C.setAttribute(a, "") : l !== false && l != null && typeof l != "function" && typeof l != "symbol" ? C.setAttribute(a, l) : C.removeAttribute(a);
          break;
        case "cols":
        case "rows":
        case "size":
        case "span":
          l != null && typeof l != "function" && typeof l != "symbol" && !isNaN(l) && 1 <= l ? C.setAttribute(a, l) : C.removeAttribute(a);
          break;
        case "rowSpan":
        case "start":
          l == null || typeof l == "function" || typeof l == "symbol" || isNaN(l) ? C.removeAttribute(a) : C.setAttribute(a, l);
          break;
        case "popover":
          O("beforetoggle", C), O("toggle", C), I6(C, "popover", l);
          break;
        case "xlinkActuate":
          x2(C, "http://www.w3.org/1999/xlink", "xlink:actuate", l);
          break;
        case "xlinkArcrole":
          x2(C, "http://www.w3.org/1999/xlink", "xlink:arcrole", l);
          break;
        case "xlinkRole":
          x2(C, "http://www.w3.org/1999/xlink", "xlink:role", l);
          break;
        case "xlinkShow":
          x2(C, "http://www.w3.org/1999/xlink", "xlink:show", l);
          break;
        case "xlinkTitle":
          x2(C, "http://www.w3.org/1999/xlink", "xlink:title", l);
          break;
        case "xlinkType":
          x2(C, "http://www.w3.org/1999/xlink", "xlink:type", l);
          break;
        case "xmlBase":
          x2(C, "http://www.w3.org/XML/1998/namespace", "xml:base", l);
          break;
        case "xmlLang":
          x2(C, "http://www.w3.org/XML/1998/namespace", "xml:lang", l);
          break;
        case "xmlSpace":
          x2(C, "http://www.w3.org/XML/1998/namespace", "xml:space", l);
          break;
        case "is":
          I6(C, "is", l);
          break;
        case "innerText":
        case "textContent":
          break;
        default:
          (!(2 < a.length) || a[0] !== "o" && a[0] !== "O" || a[1] !== "n" && a[1] !== "N") && (a = Je.get(a) || a, I6(C, a, l));
      }
    }
    function I9(C, c, a, l, t, i) {
      switch (a) {
        case "style":
          ba(C, l, i);
          break;
        case "dangerouslySetInnerHTML":
          if (l != null) {
            if (typeof l != "object" || !("__html" in l)) throw Error(m(61));
            if (a = l.__html, a != null) {
              if (t.children != null) throw Error(m(60));
              C.innerHTML = a;
            }
          }
          break;
        case "children":
          typeof l == "string" ? D4(C, l) : (typeof l == "number" || typeof l == "bigint") && D4(C, "" + l);
          break;
        case "onScroll":
          l != null && O("scroll", C);
          break;
        case "onScrollEnd":
          l != null && O("scrollend", C);
          break;
        case "onClick":
          l != null && (C.onclick = k2);
          break;
        case "suppressContentEditableWarning":
        case "suppressHydrationWarning":
        case "innerHTML":
        case "ref":
          break;
        case "innerText":
        case "textContent":
          break;
        default:
          if (!oa.hasOwnProperty(a)) C: {
            if (a[0] === "o" && a[1] === "n" && (t = a.endsWith("Capture"), c = a.slice(2, t ? a.length - 7 : void 0), i = C[k1] || null, i = i != null ? i[a] : null, typeof i == "function" && C.removeEventListener(c, i, t), typeof l == "function")) {
              typeof i != "function" && i !== null && (a in C ? C[a] = null : C.hasAttribute(a) && C.removeAttribute(a)), C.addEventListener(c, l, t);
              break C;
            }
            a in C ? C[a] = l : l === true ? C.setAttribute(a, "") : I6(C, a, l);
          }
      }
    }
    function A1(C, c, a) {
      switch (c) {
        case "div":
        case "span":
        case "svg":
        case "path":
        case "a":
        case "g":
        case "p":
        case "li":
          break;
        case "img":
          O("error", C), O("load", C);
          var l = false, t = false, i;
          for (i in a) if (a.hasOwnProperty(i)) {
            var e = a[i];
            if (e != null) switch (i) {
              case "src":
                l = true;
                break;
              case "srcSet":
                t = true;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(m(137, c));
              default:
                J(C, c, i, e, a, null);
            }
          }
          t && J(C, c, "srcSet", a.srcSet, a, null), l && J(C, c, "src", a.src, a, null);
          return;
        case "input":
          O("invalid", C);
          var d = i = e = t = null, f = null, M = null;
          for (l in a) if (a.hasOwnProperty(l)) {
            var o = a[l];
            if (o != null) switch (l) {
              case "name":
                t = o;
                break;
              case "type":
                e = o;
                break;
              case "checked":
                f = o;
                break;
              case "defaultChecked":
                M = o;
                break;
              case "value":
                i = o;
                break;
              case "defaultValue":
                d = o;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (o != null) throw Error(m(137, c));
                break;
              default:
                J(C, c, l, o, a, null);
            }
          }
          za(C, i, d, f, M, e, t, false);
          return;
        case "select":
          O("invalid", C), l = e = i = null;
          for (t in a) if (a.hasOwnProperty(t) && (d = a[t], d != null)) switch (t) {
            case "value":
              i = d;
              break;
            case "defaultValue":
              e = d;
              break;
            case "multiple":
              l = d;
            default:
              J(C, c, t, d, a, null);
          }
          c = i, a = e, C.multiple = !!l, c != null ? m4(C, !!l, c, false) : a != null && m4(C, !!l, a, true);
          return;
        case "textarea":
          O("invalid", C), i = t = l = null;
          for (e in a) if (a.hasOwnProperty(e) && (d = a[e], d != null)) switch (e) {
            case "value":
              l = d;
              break;
            case "defaultValue":
              t = d;
              break;
            case "children":
              i = d;
              break;
            case "dangerouslySetInnerHTML":
              if (d != null) throw Error(m(91));
              break;
            default:
              J(C, c, e, d, a, null);
          }
          ma(C, l, t, i);
          return;
        case "option":
          for (f in a) a.hasOwnProperty(f) && (l = a[f], l != null) && (f === "selected" ? C.selected = l && typeof l != "function" && typeof l != "symbol" : J(C, c, f, l, a, null));
          return;
        case "dialog":
          O("beforetoggle", C), O("toggle", C), O("cancel", C), O("close", C);
          break;
        case "iframe":
        case "object":
          O("load", C);
          break;
        case "video":
        case "audio":
          for (l = 0; l < O5.length; l++) O(O5[l], C);
          break;
        case "image":
          O("error", C), O("load", C);
          break;
        case "details":
          O("toggle", C);
          break;
        case "embed":
        case "source":
        case "link":
          O("error", C), O("load", C);
        case "area":
        case "base":
        case "br":
        case "col":
        case "hr":
        case "keygen":
        case "meta":
        case "param":
        case "track":
        case "wbr":
        case "menuitem":
          for (M in a) if (a.hasOwnProperty(M) && (l = a[M], l != null)) switch (M) {
            case "children":
            case "dangerouslySetInnerHTML":
              throw Error(m(137, c));
            default:
              J(C, c, M, l, a, null);
          }
          return;
        default:
          if (R9(c)) {
            for (o in a) a.hasOwnProperty(o) && (l = a[o], l !== void 0 && I9(C, c, o, l, a, void 0));
            return;
          }
      }
      for (d in a) a.hasOwnProperty(d) && (l = a[d], l != null && J(C, c, d, l, a, null));
    }
    function mf(C, c, a, l) {
      switch (c) {
        case "div":
        case "span":
        case "svg":
        case "path":
        case "a":
        case "g":
        case "p":
        case "li":
          break;
        case "input":
          var t = null, i = null, e = null, d = null, f = null, M = null, o = null;
          for (u in a) {
            var z = a[u];
            if (a.hasOwnProperty(u) && z != null) switch (u) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                f = z;
              default:
                l.hasOwnProperty(u) || J(C, c, u, null, l, z);
            }
          }
          for (var h in l) {
            var u = l[h];
            if (z = a[h], l.hasOwnProperty(h) && (u != null || z != null)) switch (h) {
              case "type":
                i = u;
                break;
              case "name":
                t = u;
                break;
              case "checked":
                M = u;
                break;
              case "defaultChecked":
                o = u;
                break;
              case "value":
                e = u;
                break;
              case "defaultValue":
                d = u;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (u != null) throw Error(m(137, c));
                break;
              default:
                u !== z && J(C, c, h, u, l, z);
            }
          }
          F8(C, e, d, f, M, o, i, t);
          return;
        case "select":
          u = e = d = h = null;
          for (i in a) if (f = a[i], a.hasOwnProperty(i) && f != null) switch (i) {
            case "value":
              break;
            case "multiple":
              u = f;
            default:
              l.hasOwnProperty(i) || J(C, c, i, null, l, f);
          }
          for (t in l) if (i = l[t], f = a[t], l.hasOwnProperty(t) && (i != null || f != null)) switch (t) {
            case "value":
              h = i;
              break;
            case "defaultValue":
              d = i;
              break;
            case "multiple":
              e = i;
            default:
              i !== f && J(C, c, t, i, l, f);
          }
          c = d, a = e, l = u, h != null ? m4(C, !!a, h, false) : !!l != !!a && (c != null ? m4(C, !!a, c, true) : m4(C, !!a, a ? [] : "", false));
          return;
        case "textarea":
          u = h = null;
          for (d in a) if (t = a[d], a.hasOwnProperty(d) && t != null && !l.hasOwnProperty(d)) switch (d) {
            case "value":
              break;
            case "children":
              break;
            default:
              J(C, c, d, null, l, t);
          }
          for (e in l) if (t = l[e], i = a[e], l.hasOwnProperty(e) && (t != null || i != null)) switch (e) {
            case "value":
              h = t;
              break;
            case "defaultValue":
              u = t;
              break;
            case "children":
              break;
            case "dangerouslySetInnerHTML":
              if (t != null) throw Error(m(91));
              break;
            default:
              t !== i && J(C, c, e, t, l, i);
          }
          ra(C, h, u);
          return;
        case "option":
          for (var g in a) h = a[g], a.hasOwnProperty(g) && h != null && !l.hasOwnProperty(g) && (g === "selected" ? C.selected = false : J(C, c, g, null, l, h));
          for (f in l) h = l[f], u = a[f], l.hasOwnProperty(f) && h !== u && (h != null || u != null) && (f === "selected" ? C.selected = h && typeof h != "function" && typeof h != "symbol" : J(C, c, f, h, l, u));
          return;
        case "img":
        case "link":
        case "area":
        case "base":
        case "br":
        case "col":
        case "embed":
        case "hr":
        case "keygen":
        case "meta":
        case "param":
        case "source":
        case "track":
        case "wbr":
        case "menuitem":
          for (var L in a) h = a[L], a.hasOwnProperty(L) && h != null && !l.hasOwnProperty(L) && J(C, c, L, null, l, h);
          for (M in l) if (h = l[M], u = a[M], l.hasOwnProperty(M) && h !== u && (h != null || u != null)) switch (M) {
            case "children":
            case "dangerouslySetInnerHTML":
              if (h != null) throw Error(m(137, c));
              break;
            default:
              J(C, c, M, h, l, u);
          }
          return;
        default:
          if (R9(c)) {
            for (var v in a) h = a[v], a.hasOwnProperty(v) && h !== void 0 && !l.hasOwnProperty(v) && I9(C, c, v, void 0, l, h);
            for (o in l) h = l[o], u = a[o], !l.hasOwnProperty(o) || h === u || h === void 0 && u === void 0 || I9(C, c, o, h, l, u);
            return;
          }
      }
      for (var n in a) h = a[n], a.hasOwnProperty(n) && h != null && !l.hasOwnProperty(n) && J(C, c, n, null, l, h);
      for (z in l) h = l[z], u = a[z], !l.hasOwnProperty(z) || h === u || h == null && u == null || J(C, c, z, h, l, u);
    }
    function Oc(C) {
      switch (C) {
        case "css":
        case "script":
        case "font":
        case "img":
        case "image":
        case "input":
        case "link":
          return true;
        default:
          return false;
      }
    }
    function bf() {
      if (typeof performance.getEntriesByType == "function") {
        for (var C = 0, c = 0, a = performance.getEntriesByType("resource"), l = 0; l < a.length; l++) {
          var t = a[l], i = t.transferSize, e = t.initiatorType, d = t.duration;
          if (i && d && Oc(e)) {
            for (e = 0, d = t.responseEnd, l += 1; l < a.length; l++) {
              var f = a[l], M = f.startTime;
              if (M > d) break;
              var o = f.transferSize, z = f.initiatorType;
              o && Oc(z) && (f = f.responseEnd, e += o * (f < d ? 1 : (d - M) / (f - M)));
            }
            if (--l, c += 8 * (i + e) / (t.duration / 1e3), C++, 10 < C) break;
          }
        }
        if (0 < C) return c / C / 1e6;
      }
      return navigator.connection && (C = navigator.connection.downlink, typeof C == "number") ? C : 5;
    }
    var Z9 = null, T9 = null;
    function n7(C) {
      return C.nodeType === 9 ? C : C.ownerDocument;
    }
    function Sc(C) {
      switch (C) {
        case "http://www.w3.org/2000/svg":
          return 1;
        case "http://www.w3.org/1998/Math/MathML":
          return 2;
        default:
          return 0;
      }
    }
    function yt(C, c) {
      if (C === 0) switch (c) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
      return C === 1 && c === "foreignObject" ? 0 : C;
    }
    function x9(C, c) {
      return C === "textarea" || C === "noscript" || typeof c.children == "string" || typeof c.children == "number" || typeof c.children == "bigint" || typeof c.dangerouslySetInnerHTML == "object" && c.dangerouslySetInnerHTML !== null && c.dangerouslySetInnerHTML.__html != null;
    }
    var H8 = null;
    function gf() {
      var C = window.event;
      return C && C.type === "popstate" ? C === H8 ? false : (H8 = C, true) : (H8 = null, false);
    }
    var At = typeof setTimeout == "function" ? setTimeout : void 0, Lf = typeof clearTimeout == "function" ? clearTimeout : void 0, Ec = typeof Promise == "function" ? Promise : void 0, Nf = typeof queueMicrotask == "function" ? queueMicrotask : typeof Ec < "u" ? function(C) {
      return Ec.resolve(null).then(C).catch(yf);
    } : At;
    function yf(C) {
      setTimeout(function() {
        throw C;
      });
    }
    function j3(C) {
      return C === "head";
    }
    function Yc(C, c) {
      var a = c, l = 0;
      do {
        var t = a.nextSibling;
        if (C.removeChild(a), t && t.nodeType === 8) if (a = t.data, a === "/$" || a === "/&") {
          if (l === 0) {
            C.removeChild(t), S4(c);
            return;
          }
          l--;
        } else if (a === "$" || a === "$?" || a === "$~" || a === "$!" || a === "&") l++;
        else if (a === "html") y5(C.ownerDocument.documentElement);
        else if (a === "head") {
          a = C.ownerDocument.head, y5(a);
          for (var i = a.firstChild; i; ) {
            var e = i.nextSibling, d = i.nodeName;
            i[B5] || d === "SCRIPT" || d === "STYLE" || d === "LINK" && i.rel.toLowerCase() === "stylesheet" || a.removeChild(i), i = e;
          }
        } else a === "body" && y5(C.ownerDocument.body);
        a = t;
      } while (a);
      S4(c);
    }
    function Uc(C, c) {
      var a = C;
      C = 0;
      do {
        var l = a.nextSibling;
        if (a.nodeType === 1 ? c ? (a._stashedDisplay = a.style.display, a.style.display = "none") : (a.style.display = a._stashedDisplay || "", a.getAttribute("style") === "" && a.removeAttribute("style")) : a.nodeType === 3 && (c ? (a._stashedText = a.nodeValue, a.nodeValue = "") : a.nodeValue = a._stashedText || ""), l && l.nodeType === 8) if (a = l.data, a === "/$") {
          if (C === 0) break;
          C--;
        } else a !== "$" && a !== "$?" && a !== "$~" && a !== "$!" || C++;
        a = l;
      } while (a);
    }
    function v9(C) {
      var c = C.firstChild;
      for (c && c.nodeType === 10 && (c = c.nextSibling); c; ) {
        var a = c;
        switch (c = c.nextSibling, a.nodeName) {
          case "HTML":
          case "HEAD":
          case "BODY":
            v9(a), B9(a);
            continue;
          case "SCRIPT":
          case "STYLE":
            continue;
          case "LINK":
            if (a.rel.toLowerCase() === "stylesheet") continue;
        }
        C.removeChild(a);
      }
    }
    function Af(C, c, a, l) {
      for (; C.nodeType === 1; ) {
        var t = a;
        if (C.nodeName.toLowerCase() !== c.toLowerCase()) {
          if (!l && (C.nodeName !== "INPUT" || C.type !== "hidden")) break;
        } else if (l) {
          if (!C[B5]) switch (c) {
            case "meta":
              if (!C.hasAttribute("itemprop")) break;
              return C;
            case "link":
              if (i = C.getAttribute("rel"), i === "stylesheet" && C.hasAttribute("data-precedence")) break;
              if (i !== t.rel || C.getAttribute("href") !== (t.href == null || t.href === "" ? null : t.href) || C.getAttribute("crossorigin") !== (t.crossOrigin == null ? null : t.crossOrigin) || C.getAttribute("title") !== (t.title == null ? null : t.title)) break;
              return C;
            case "style":
              if (C.hasAttribute("data-precedence")) break;
              return C;
            case "script":
              if (i = C.getAttribute("src"), (i !== (t.src == null ? null : t.src) || C.getAttribute("type") !== (t.type == null ? null : t.type) || C.getAttribute("crossorigin") !== (t.crossOrigin == null ? null : t.crossOrigin)) && i && C.hasAttribute("async") && !C.hasAttribute("itemprop")) break;
              return C;
            default:
              return C;
          }
        } else if (c === "input" && C.type === "hidden") {
          var i = t.name == null ? null : "" + t.name;
          if (t.type === "hidden" && C.getAttribute("name") === i) return C;
        } else return C;
        if (C = p2(C.nextSibling), C === null) break;
      }
      return null;
    }
    function jf(C, c, a) {
      if (c === "") return null;
      for (; C.nodeType !== 3; ) if ((C.nodeType !== 1 || C.nodeName !== "INPUT" || C.type !== "hidden") && !a || (C = p2(C.nextSibling), C === null)) return null;
      return C;
    }
    function jt(C, c) {
      for (; C.nodeType !== 8; ) if ((C.nodeType !== 1 || C.nodeName !== "INPUT" || C.type !== "hidden") && !c || (C = p2(C.nextSibling), C === null)) return null;
      return C;
    }
    function w9(C) {
      return C.data === "$?" || C.data === "$~";
    }
    function O9(C) {
      return C.data === "$!" || C.data === "$?" && C.ownerDocument.readyState !== "loading";
    }
    function Df(C, c) {
      var a = C.ownerDocument;
      if (C.data === "$~") C._reactRetry = c;
      else if (C.data !== "$?" || a.readyState !== "loading") c();
      else {
        var l = function() {
          c(), a.removeEventListener("DOMContentLoaded", l);
        };
        a.addEventListener("DOMContentLoaded", l), C._reactRetry = l;
      }
    }
    function p2(C) {
      for (; C != null; C = C.nextSibling) {
        var c = C.nodeType;
        if (c === 1 || c === 3) break;
        if (c === 8) {
          if (c = C.data, c === "$" || c === "$!" || c === "$?" || c === "$~" || c === "&" || c === "F!" || c === "F") break;
          if (c === "/$" || c === "/&") return null;
        }
      }
      return C;
    }
    var S9 = null;
    function kc(C) {
      C = C.nextSibling;
      for (var c = 0; C; ) {
        if (C.nodeType === 8) {
          var a = C.data;
          if (a === "/$" || a === "/&") {
            if (c === 0) return p2(C.nextSibling);
            c--;
          } else a !== "$" && a !== "$!" && a !== "$?" && a !== "$~" && a !== "&" || c++;
        }
        C = C.nextSibling;
      }
      return null;
    }
    function Qc(C) {
      C = C.previousSibling;
      for (var c = 0; C; ) {
        if (C.nodeType === 8) {
          var a = C.data;
          if (a === "$" || a === "$!" || a === "$?" || a === "$~" || a === "&") {
            if (c === 0) return C;
            c--;
          } else a !== "/$" && a !== "/&" || c++;
        }
        C = C.previousSibling;
      }
      return null;
    }
    function Dt(C, c, a) {
      switch (c = n7(a), C) {
        case "html":
          if (C = c.documentElement, !C) throw Error(m(452));
          return C;
        case "head":
          if (C = c.head, !C) throw Error(m(453));
          return C;
        case "body":
          if (C = c.body, !C) throw Error(m(454));
          return C;
        default:
          throw Error(m(451));
      }
    }
    function y5(C) {
      for (var c = C.attributes; c.length; ) C.removeAttributeNode(c[0]);
      B9(C);
    }
    var n2 = /* @__PURE__ */ new Map(), Hc = /* @__PURE__ */ new Set();
    function h7(C) {
      return typeof C.getRootNode == "function" ? C.getRootNode() : C.nodeType === 9 ? C : C.ownerDocument;
    }
    var X2 = B.d;
    B.d = { f: If, r: Zf, D: Tf, C: xf, L: vf, m: wf, X: Sf, S: Of, M: Ef };
    function If() {
      var C = X2.f(), c = T7();
      return C || c;
    }
    function Zf(C) {
      var c = Y4(C);
      c !== null && c.tag === 5 && c.type === "form" ? bl(c) : X2.r(C);
    }
    var H4 = typeof document > "u" ? null : document;
    function It(C, c, a) {
      var l = H4;
      if (l && typeof c == "string" && c) {
        var t = e2(c);
        t = 'link[rel="' + C + '"][href="' + t + '"]', typeof a == "string" && (t += '[crossorigin="' + a + '"]'), Hc.has(t) || (Hc.add(t), C = { rel: C, crossOrigin: a, href: c }, l.querySelector(t) === null && (c = l.createElement("link"), A1(c, "link", C), m1(c), l.head.appendChild(c)));
      }
    }
    function Tf(C) {
      X2.D(C), It("dns-prefetch", C, null);
    }
    function xf(C, c) {
      X2.C(C, c), It("preconnect", C, c);
    }
    function vf(C, c, a) {
      X2.L(C, c, a);
      var l = H4;
      if (l && C && c) {
        var t = 'link[rel="preload"][as="' + e2(c) + '"]';
        c === "image" && a && a.imageSrcSet ? (t += '[imagesrcset="' + e2(a.imageSrcSet) + '"]', typeof a.imageSizes == "string" && (t += '[imagesizes="' + e2(a.imageSizes) + '"]')) : t += '[href="' + e2(C) + '"]';
        var i = t;
        switch (c) {
          case "style":
            i = O4(C);
            break;
          case "script":
            i = G4(C);
        }
        n2.has(i) || (C = C1({ rel: "preload", href: c === "image" && a && a.imageSrcSet ? void 0 : C, as: c }, a), n2.set(i, C), l.querySelector(t) !== null || c === "style" && l.querySelector(X5(i)) || c === "script" && l.querySelector(V5(i)) || (c = l.createElement("link"), A1(c, "link", C), m1(c), l.head.appendChild(c)));
      }
    }
    function wf(C, c) {
      X2.m(C, c);
      var a = H4;
      if (a && C) {
        var l = c && typeof c.as == "string" ? c.as : "script", t = 'link[rel="modulepreload"][as="' + e2(l) + '"][href="' + e2(C) + '"]', i = t;
        switch (l) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            i = G4(C);
        }
        if (!n2.has(i) && (C = C1({ rel: "modulepreload", href: C }, c), n2.set(i, C), a.querySelector(t) === null)) {
          switch (l) {
            case "audioworklet":
            case "paintworklet":
            case "serviceworker":
            case "sharedworker":
            case "worker":
            case "script":
              if (a.querySelector(V5(i))) return;
          }
          l = a.createElement("link"), A1(l, "link", C), m1(l), a.head.appendChild(l);
        }
      }
    }
    function Of(C, c, a) {
      X2.S(C, c, a);
      var l = H4;
      if (l && C) {
        var t = r4(l).hoistableStyles, i = O4(C);
        c = c || "default";
        var e = t.get(i);
        if (!e) {
          var d = { loading: 0, preload: null };
          if (e = l.querySelector(X5(i))) d.loading = 5;
          else {
            C = C1({ rel: "stylesheet", href: C, "data-precedence": c }, a), (a = n2.get(i)) && I0(C, a);
            var f = e = l.createElement("link");
            m1(f), A1(f, "link", C), f._p = new Promise(function(M, o) {
              f.onload = M, f.onerror = o;
            }), f.addEventListener("load", function() {
              d.loading |= 1;
            }), f.addEventListener("error", function() {
              d.loading |= 2;
            }), d.loading |= 4, k6(e, c, l);
          }
          e = { type: "stylesheet", instance: e, count: 1, state: d }, t.set(i, e);
        }
      }
    }
    function Sf(C, c) {
      X2.X(C, c);
      var a = H4;
      if (a && C) {
        var l = r4(a).hoistableScripts, t = G4(C), i = l.get(t);
        i || (i = a.querySelector(V5(t)), i || (C = C1({ src: C, async: true }, c), (c = n2.get(t)) && Z0(C, c), i = a.createElement("script"), m1(i), A1(i, "link", C), a.head.appendChild(i)), i = { type: "script", instance: i, count: 1, state: null }, l.set(t, i));
      }
    }
    function Ef(C, c) {
      X2.M(C, c);
      var a = H4;
      if (a && C) {
        var l = r4(a).hoistableScripts, t = G4(C), i = l.get(t);
        i || (i = a.querySelector(V5(t)), i || (C = C1({ src: C, async: true, type: "module" }, c), (c = n2.get(t)) && Z0(C, c), i = a.createElement("script"), m1(i), A1(i, "link", C), a.head.appendChild(i)), i = { type: "script", instance: i, count: 1, state: null }, l.set(t, i));
      }
    }
    function Gc(C, c, a, l) {
      var t = (t = n3.current) ? h7(t) : null;
      if (!t) throw Error(m(446));
      switch (C) {
        case "meta":
        case "title":
          return null;
        case "style":
          return typeof a.precedence == "string" && typeof a.href == "string" ? (c = O4(a.href), a = r4(t).hoistableStyles, l = a.get(c), l || (l = { type: "style", instance: null, count: 0, state: null }, a.set(c, l)), l) : { type: "void", instance: null, count: 0, state: null };
        case "link":
          if (a.rel === "stylesheet" && typeof a.href == "string" && typeof a.precedence == "string") {
            C = O4(a.href);
            var i = r4(t).hoistableStyles, e = i.get(C);
            if (e || (t = t.ownerDocument || t, e = { type: "stylesheet", instance: null, count: 0, state: { loading: 0, preload: null } }, i.set(C, e), (i = t.querySelector(X5(C))) && !i._p && (e.instance = i, e.state.loading = 5), n2.has(C) || (a = { rel: "preload", as: "style", href: a.href, crossOrigin: a.crossOrigin, integrity: a.integrity, media: a.media, hrefLang: a.hrefLang, referrerPolicy: a.referrerPolicy }, n2.set(C, a), i || Yf(t, C, a, e.state))), c && l === null) throw Error(m(528, ""));
            return e;
          }
          if (c && l !== null) throw Error(m(529, ""));
          return null;
        case "script":
          return c = a.async, a = a.src, typeof a == "string" && c && typeof c != "function" && typeof c != "symbol" ? (c = G4(a), a = r4(t).hoistableScripts, l = a.get(c), l || (l = { type: "script", instance: null, count: 0, state: null }, a.set(c, l)), l) : { type: "void", instance: null, count: 0, state: null };
        default:
          throw Error(m(444, C));
      }
    }
    function O4(C) {
      return 'href="' + e2(C) + '"';
    }
    function X5(C) {
      return 'link[rel="stylesheet"][' + C + "]";
    }
    function Zt(C) {
      return C1({}, C, { "data-precedence": C.precedence, precedence: null });
    }
    function Yf(C, c, a, l) {
      C.querySelector('link[rel="preload"][as="style"][' + c + "]") ? l.loading = 1 : (c = C.createElement("link"), l.preload = c, c.addEventListener("load", function() {
        return l.loading |= 1;
      }), c.addEventListener("error", function() {
        return l.loading |= 2;
      }), A1(c, "link", a), m1(c), C.head.appendChild(c));
    }
    function G4(C) {
      return '[src="' + e2(C) + '"]';
    }
    function V5(C) {
      return "script[async]" + C;
    }
    function Bc(C, c, a) {
      if (c.count++, c.instance === null) switch (c.type) {
        case "style":
          var l = C.querySelector('style[data-href~="' + e2(a.href) + '"]');
          if (l) return c.instance = l, m1(l), l;
          var t = C1({}, a, { "data-href": a.href, "data-precedence": a.precedence, href: null, precedence: null });
          return l = (C.ownerDocument || C).createElement("style"), m1(l), A1(l, "style", t), k6(l, a.precedence, C), c.instance = l;
        case "stylesheet":
          t = O4(a.href);
          var i = C.querySelector(X5(t));
          if (i) return c.state.loading |= 4, c.instance = i, m1(i), i;
          l = Zt(a), (t = n2.get(t)) && I0(l, t), i = (C.ownerDocument || C).createElement("link"), m1(i);
          var e = i;
          return e._p = new Promise(function(d, f) {
            e.onload = d, e.onerror = f;
          }), A1(i, "link", l), c.state.loading |= 4, k6(i, a.precedence, C), c.instance = i;
        case "script":
          return i = G4(a.src), (t = C.querySelector(V5(i))) ? (c.instance = t, m1(t), t) : (l = a, (t = n2.get(i)) && (l = C1({}, a), Z0(l, t)), C = C.ownerDocument || C, t = C.createElement("script"), m1(t), A1(t, "link", l), C.head.appendChild(t), c.instance = t);
        case "void":
          return null;
        default:
          throw Error(m(443, c.type));
      }
      else c.type === "stylesheet" && (c.state.loading & 4) === 0 && (l = c.instance, c.state.loading |= 4, k6(l, a.precedence, C));
      return c.instance;
    }
    function k6(C, c, a) {
      for (var l = a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'), t = l.length ? l[l.length - 1] : null, i = t, e = 0; e < l.length; e++) {
        var d = l[e];
        if (d.dataset.precedence === c) i = d;
        else if (i !== t) break;
      }
      i ? i.parentNode.insertBefore(C, i.nextSibling) : (c = a.nodeType === 9 ? a.head : a, c.insertBefore(C, c.firstChild));
    }
    function I0(C, c) {
      C.crossOrigin == null && (C.crossOrigin = c.crossOrigin), C.referrerPolicy == null && (C.referrerPolicy = c.referrerPolicy), C.title == null && (C.title = c.title);
    }
    function Z0(C, c) {
      C.crossOrigin == null && (C.crossOrigin = c.crossOrigin), C.referrerPolicy == null && (C.referrerPolicy = c.referrerPolicy), C.integrity == null && (C.integrity = c.integrity);
    }
    var Q6 = null;
    function Rc(C, c, a) {
      if (Q6 === null) {
        var l = /* @__PURE__ */ new Map(), t = Q6 = /* @__PURE__ */ new Map();
        t.set(a, l);
      } else t = Q6, l = t.get(a), l || (l = /* @__PURE__ */ new Map(), t.set(a, l));
      if (l.has(C)) return l;
      for (l.set(C, null), a = a.getElementsByTagName(C), t = 0; t < a.length; t++) {
        var i = a[t];
        if (!(i[B5] || i[L1] || C === "link" && i.getAttribute("rel") === "stylesheet") && i.namespaceURI !== "http://www.w3.org/2000/svg") {
          var e = i.getAttribute(c) || "";
          e = C + e;
          var d = l.get(e);
          d ? d.push(i) : l.set(e, [i]);
        }
      }
      return l;
    }
    function _c(C, c, a) {
      C = C.ownerDocument || C, C.head.insertBefore(a, c === "title" ? C.querySelector("head > title") : null);
    }
    function Uf(C, c, a) {
      if (a === 1 || c.itemProp != null) return false;
      switch (C) {
        case "meta":
        case "title":
          return true;
        case "style":
          if (typeof c.precedence != "string" || typeof c.href != "string" || c.href === "") break;
          return true;
        case "link":
          if (typeof c.rel != "string" || typeof c.href != "string" || c.href === "" || c.onLoad || c.onError) break;
          return c.rel === "stylesheet" ? (C = c.disabled, typeof c.precedence == "string" && C == null) : true;
        case "script":
          if (c.async && typeof c.async != "function" && typeof c.async != "symbol" && !c.onLoad && !c.onError && c.src && typeof c.src == "string") return true;
      }
      return false;
    }
    function Tt(C) {
      return !(C.type === "stylesheet" && (C.state.loading & 3) === 0);
    }
    function kf(C, c, a, l) {
      if (a.type === "stylesheet" && (typeof l.media != "string" || matchMedia(l.media).matches !== false) && (a.state.loading & 4) === 0) {
        if (a.instance === null) {
          var t = O4(l.href), i = c.querySelector(X5(t));
          if (i) {
            c = i._p, c !== null && typeof c == "object" && typeof c.then == "function" && (C.count++, C = o7.bind(C), c.then(C, C)), a.state.loading |= 4, a.instance = i, m1(i);
            return;
          }
          i = c.ownerDocument || c, l = Zt(l), (t = n2.get(t)) && I0(l, t), i = i.createElement("link"), m1(i);
          var e = i;
          e._p = new Promise(function(d, f) {
            e.onload = d, e.onerror = f;
          }), A1(i, "link", l), a.instance = i;
        }
        C.stylesheets === null && (C.stylesheets = /* @__PURE__ */ new Map()), C.stylesheets.set(a, c), (c = a.state.preload) && (a.state.loading & 3) === 0 && (C.count++, a = o7.bind(C), c.addEventListener("load", a), c.addEventListener("error", a));
      }
    }
    var G8 = 0;
    function Qf(C, c) {
      return C.stylesheets && C.count === 0 && H6(C, C.stylesheets), 0 < C.count || 0 < C.imgCount ? function(a) {
        var l = setTimeout(function() {
          if (C.stylesheets && H6(C, C.stylesheets), C.unsuspend) {
            var i = C.unsuspend;
            C.unsuspend = null, i();
          }
        }, 6e4 + c);
        0 < C.imgBytes && G8 === 0 && (G8 = 62500 * bf());
        var t = setTimeout(function() {
          if (C.waitingForImages = false, C.count === 0 && (C.stylesheets && H6(C, C.stylesheets), C.unsuspend)) {
            var i = C.unsuspend;
            C.unsuspend = null, i();
          }
        }, (C.imgBytes > G8 ? 50 : 800) + c);
        return C.unsuspend = a, function() {
          C.unsuspend = null, clearTimeout(l), clearTimeout(t);
        };
      } : null;
    }
    function o7() {
      if (this.count--, this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
        if (this.stylesheets) H6(this, this.stylesheets);
        else if (this.unsuspend) {
          var C = this.unsuspend;
          this.unsuspend = null, C();
        }
      }
    }
    var u7 = null;
    function H6(C, c) {
      C.stylesheets = null, C.unsuspend !== null && (C.count++, u7 = /* @__PURE__ */ new Map(), c.forEach(Hf, C), u7 = null, o7.call(C));
    }
    function Hf(C, c) {
      if (!(c.state.loading & 4)) {
        var a = u7.get(C);
        if (a) var l = a.get(null);
        else {
          a = /* @__PURE__ */ new Map(), u7.set(C, a);
          for (var t = C.querySelectorAll("link[data-precedence],style[data-precedence]"), i = 0; i < t.length; i++) {
            var e = t[i];
            (e.nodeName === "LINK" || e.getAttribute("media") !== "not all") && (a.set(e.dataset.precedence, e), l = e);
          }
          l && a.set(null, l);
        }
        t = c.instance, e = t.getAttribute("data-precedence"), i = a.get(e) || l, i === l && a.set(null, t), a.set(e, t), this.count++, l = o7.bind(this), t.addEventListener("load", l), t.addEventListener("error", l), i ? i.parentNode.insertBefore(t, i.nextSibling) : (C = C.nodeType === 9 ? C.head : C, C.insertBefore(t, C.firstChild)), c.state.loading |= 4;
      }
    }
    var E5 = { $$typeof: U2, Provider: null, Consumer: null, _currentValue: O3, _currentValue2: O3, _threadCount: 0 };
    function Gf(C, c, a, l, t, i, e, d, f) {
      this.tag = 1, this.containerInfo = C, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = o8(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = o8(0), this.hiddenUpdates = o8(null), this.identifierPrefix = l, this.onUncaughtError = t, this.onCaughtError = i, this.onRecoverableError = e, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = f, this.incompleteTransitions = /* @__PURE__ */ new Map();
    }
    function xt(C, c, a, l, t, i, e, d, f, M, o, z) {
      return C = new Gf(C, c, a, e, f, M, o, z, d), c = 1, i === true && (c |= 24), i = _1(3, null, null, c), C.current = i, i.stateNode = C, c = C0(), c.refCount++, C.pooledCache = c, c.refCount++, i.memoizedState = { element: l, isDehydrated: a, cache: c }, l0(i), C;
    }
    function vt(C) {
      return C ? (C = o4, C) : o4;
    }
    function wt(C, c, a, l, t, i) {
      t = vt(t), l.context === null ? l.context = t : l.pendingContext = t, l = o3(c), l.payload = { element: a }, i = i === void 0 ? null : i, i !== null && (l.callback = i), a = u3(C, l, c), a !== null && (U1(a, C, c), s5(a, C, c));
    }
    function qc(C, c) {
      if (C = C.memoizedState, C !== null && C.dehydrated !== null) {
        var a = C.retryLane;
        C.retryLane = a !== 0 && a < c ? a : c;
      }
    }
    function T0(C, c) {
      qc(C, c), (C = C.alternate) && qc(C, c);
    }
    function Ot(C) {
      if (C.tag === 13 || C.tag === 31) {
        var c = J3(C, 67108864);
        c !== null && U1(c, C, 67108864), T0(C, 67108864);
      }
    }
    function Jc(C) {
      if (C.tag === 13 || C.tag === 31) {
        var c = V1();
        c = H9(c);
        var a = J3(C, c);
        a !== null && U1(a, C, c), T0(C, c);
      }
    }
    var s7 = true;
    function Bf(C, c, a, l) {
      var t = j.T;
      j.T = null;
      var i = B.p;
      try {
        B.p = 2, x0(C, c, a, l);
      } finally {
        B.p = i, j.T = t;
      }
    }
    function Rf(C, c, a, l) {
      var t = j.T;
      j.T = null;
      var i = B.p;
      try {
        B.p = 8, x0(C, c, a, l);
      } finally {
        B.p = i, j.T = t;
      }
    }
    function x0(C, c, a, l) {
      if (s7) {
        var t = E9(l);
        if (t === null) Q8(C, c, l, z7, a), Wc(C, l);
        else if (qf(t, C, c, a, l)) l.stopPropagation();
        else if (Wc(C, l), c & 4 && -1 < _f.indexOf(C)) {
          for (; t !== null; ) {
            var i = Y4(t);
            if (i !== null) switch (i.tag) {
              case 3:
                if (i = i.stateNode, i.current.memoizedState.isDehydrated) {
                  var e = x3(i.pendingLanes);
                  if (e !== 0) {
                    var d = i;
                    for (d.pendingLanes |= 2, d.entangledLanes |= 2; e; ) {
                      var f = 1 << 31 - X1(e);
                      d.entanglements[1] |= f, e &= ~f;
                    }
                    Z2(i), (G & 6) === 0 && (i7 = J1() + 500, W5(0, false));
                  }
                }
                break;
              case 31:
              case 13:
                d = J3(i, 2), d !== null && U1(d, i, 2), T7(), T0(i, 2);
            }
            if (i = E9(l), i === null && Q8(C, c, l, z7, a), i === t) break;
            t = i;
          }
          t !== null && l.stopPropagation();
        } else Q8(C, c, l, null, a);
      }
    }
    function E9(C) {
      return C = _9(C), v0(C);
    }
    var z7 = null;
    function v0(C) {
      if (z7 = null, C = d4(C), C !== null) {
        var c = k5(C);
        if (c === null) C = null;
        else {
          var a = c.tag;
          if (a === 13) {
            if (C = $c(c), C !== null) return C;
            C = null;
          } else if (a === 31) {
            if (C = Ca(c), C !== null) return C;
            C = null;
          } else if (a === 3) {
            if (c.stateNode.current.memoizedState.isDehydrated) return c.tag === 3 ? c.stateNode.containerInfo : null;
            C = null;
          } else c !== C && (C = null);
        }
      }
      return z7 = C, null;
    }
    function St(C) {
      switch (C) {
        case "beforetoggle":
        case "cancel":
        case "click":
        case "close":
        case "contextmenu":
        case "copy":
        case "cut":
        case "auxclick":
        case "dblclick":
        case "dragend":
        case "dragstart":
        case "drop":
        case "focusin":
        case "focusout":
        case "input":
        case "invalid":
        case "keydown":
        case "keypress":
        case "keyup":
        case "mousedown":
        case "mouseup":
        case "paste":
        case "pause":
        case "play":
        case "pointercancel":
        case "pointerdown":
        case "pointerup":
        case "ratechange":
        case "reset":
        case "resize":
        case "seeked":
        case "submit":
        case "toggle":
        case "touchcancel":
        case "touchend":
        case "touchstart":
        case "volumechange":
        case "change":
        case "selectionchange":
        case "textInput":
        case "compositionstart":
        case "compositionend":
        case "compositionupdate":
        case "beforeblur":
        case "afterblur":
        case "beforeinput":
        case "blur":
        case "fullscreenchange":
        case "focus":
        case "hashchange":
        case "popstate":
        case "select":
        case "selectstart":
          return 2;
        case "drag":
        case "dragenter":
        case "dragexit":
        case "dragleave":
        case "dragover":
        case "mousemove":
        case "mouseout":
        case "mouseover":
        case "pointermove":
        case "pointerout":
        case "pointerover":
        case "scroll":
        case "touchmove":
        case "wheel":
        case "mouseenter":
        case "mouseleave":
        case "pointerenter":
        case "pointerleave":
          return 8;
        case "message":
          switch (xe()) {
            case ta:
              return 2;
            case ia:
              return 8;
            case q6:
            case ve:
              return 32;
            case ea:
              return 268435456;
            default:
              return 32;
          }
        default:
          return 32;
      }
    }
    var Y9 = false, r3 = null, m3 = null, b3 = null, Y5 = /* @__PURE__ */ new Map(), U5 = /* @__PURE__ */ new Map(), i3 = [], _f = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");
    function Wc(C, c) {
      switch (C) {
        case "focusin":
        case "focusout":
          r3 = null;
          break;
        case "dragenter":
        case "dragleave":
          m3 = null;
          break;
        case "mouseover":
        case "mouseout":
          b3 = null;
          break;
        case "pointerover":
        case "pointerout":
          Y5.delete(c.pointerId);
          break;
        case "gotpointercapture":
        case "lostpointercapture":
          U5.delete(c.pointerId);
      }
    }
    function t5(C, c, a, l, t, i) {
      return C === null || C.nativeEvent !== i ? (C = { blockedOn: c, domEventName: a, eventSystemFlags: l, nativeEvent: i, targetContainers: [t] }, c !== null && (c = Y4(c), c !== null && Ot(c)), C) : (C.eventSystemFlags |= l, c = C.targetContainers, t !== null && c.indexOf(t) === -1 && c.push(t), C);
    }
    function qf(C, c, a, l, t) {
      switch (c) {
        case "focusin":
          return r3 = t5(r3, C, c, a, l, t), true;
        case "dragenter":
          return m3 = t5(m3, C, c, a, l, t), true;
        case "mouseover":
          return b3 = t5(b3, C, c, a, l, t), true;
        case "pointerover":
          var i = t.pointerId;
          return Y5.set(i, t5(Y5.get(i) || null, C, c, a, l, t)), true;
        case "gotpointercapture":
          return i = t.pointerId, U5.set(i, t5(U5.get(i) || null, C, c, a, l, t)), true;
      }
      return false;
    }
    function Et(C) {
      var c = d4(C.target);
      if (c !== null) {
        var a = k5(c);
        if (a !== null) {
          if (c = a.tag, c === 13) {
            if (c = $c(a), c !== null) {
              C.blockedOn = c, xC(C.priority, function() {
                Jc(a);
              });
              return;
            }
          } else if (c === 31) {
            if (c = Ca(a), c !== null) {
              C.blockedOn = c, xC(C.priority, function() {
                Jc(a);
              });
              return;
            }
          } else if (c === 3 && a.stateNode.current.memoizedState.isDehydrated) {
            C.blockedOn = a.tag === 3 ? a.stateNode.containerInfo : null;
            return;
          }
        }
      }
      C.blockedOn = null;
    }
    function G6(C) {
      if (C.blockedOn !== null) return false;
      for (var c = C.targetContainers; 0 < c.length; ) {
        var a = E9(C.nativeEvent);
        if (a === null) {
          a = C.nativeEvent;
          var l = new a.constructor(a.type, a);
          C9 = l, a.target.dispatchEvent(l), C9 = null;
        } else return c = Y4(a), c !== null && Ot(c), C.blockedOn = a, false;
        c.shift();
      }
      return true;
    }
    function Xc(C, c, a) {
      G6(C) && a.delete(c);
    }
    function Jf() {
      Y9 = false, r3 !== null && G6(r3) && (r3 = null), m3 !== null && G6(m3) && (m3 = null), b3 !== null && G6(b3) && (b3 = null), Y5.forEach(Xc), U5.forEach(Xc);
    }
    function j6(C, c) {
      C.blockedOn === c && (C.blockedOn = null, Y9 || (Y9 = true, s1.unstable_scheduleCallback(s1.unstable_NormalPriority, Jf)));
    }
    var D6 = null;
    function Vc(C) {
      D6 !== C && (D6 = C, s1.unstable_scheduleCallback(s1.unstable_NormalPriority, function() {
        D6 === C && (D6 = null);
        for (var c = 0; c < C.length; c += 3) {
          var a = C[c], l = C[c + 1], t = C[c + 2];
          if (typeof l != "function") {
            if (v0(l || a) === null) continue;
            break;
          }
          var i = Y4(a);
          i !== null && (C.splice(c, 3), c -= 3, z9(i, { pending: true, data: t, method: a.method, action: l }, l, t));
        }
      }));
    }
    function S4(C) {
      function c(f) {
        return j6(f, C);
      }
      r3 !== null && j6(r3, C), m3 !== null && j6(m3, C), b3 !== null && j6(b3, C), Y5.forEach(c), U5.forEach(c);
      for (var a = 0; a < i3.length; a++) {
        var l = i3[a];
        l.blockedOn === C && (l.blockedOn = null);
      }
      for (; 0 < i3.length && (a = i3[0], a.blockedOn === null); ) Et(a), a.blockedOn === null && i3.shift();
      if (a = (C.ownerDocument || C).$$reactFormReplay, a != null) for (l = 0; l < a.length; l += 3) {
        var t = a[l], i = a[l + 1], e = t[k1] || null;
        if (typeof i == "function") e || Vc(a);
        else if (e) {
          var d = null;
          if (i && i.hasAttribute("formAction")) {
            if (t = i, e = i[k1] || null) d = e.formAction;
            else if (v0(t) !== null) continue;
          } else d = e.action;
          typeof d == "function" ? a[l + 1] = d : (a.splice(l, 3), l -= 3), Vc(a);
        }
      }
    }
    function Yt() {
      function C(i) {
        i.canIntercept && i.info === "react-transition" && i.intercept({ handler: function() {
          return new Promise(function(e) {
            return t = e;
          });
        }, focusReset: "manual", scroll: "manual" });
      }
      function c() {
        t !== null && (t(), t = null), l || setTimeout(a, 20);
      }
      function a() {
        if (!l && !navigation.transition) {
          var i = navigation.currentEntry;
          i && i.url != null && navigation.navigate(i.url, { state: i.getState(), info: "react-transition", history: "replace" });
        }
      }
      if (typeof navigation == "object") {
        var l = false, t = null;
        return navigation.addEventListener("navigate", C), navigation.addEventListener("navigatesuccess", c), navigation.addEventListener("navigateerror", c), setTimeout(a, 100), function() {
          l = true, navigation.removeEventListener("navigate", C), navigation.removeEventListener("navigatesuccess", c), navigation.removeEventListener("navigateerror", c), t !== null && (t(), t = null);
        };
      }
    }
    function w0(C) {
      this._internalRoot = C;
    }
    w7.prototype.render = w0.prototype.render = function(C) {
      var c = this._internalRoot;
      if (c === null) throw Error(m(409));
      var a = c.current, l = V1();
      wt(a, l, C, c, null, null);
    };
    w7.prototype.unmount = w0.prototype.unmount = function() {
      var C = this._internalRoot;
      if (C !== null) {
        this._internalRoot = null;
        var c = C.containerInfo;
        wt(C.current, 2, null, C, null, null), T7(), c[E4] = null;
      }
    };
    function w7(C) {
      this._internalRoot = C;
    }
    w7.prototype.unstable_scheduleHydration = function(C) {
      if (C) {
        var c = na();
        C = { blockedOn: null, target: C, priority: c };
        for (var a = 0; a < i3.length && c !== 0 && c < i3[a].priority; a++) ;
        i3.splice(a, 0, C), a === 0 && Et(C);
      }
    };
    var Kc = Pc.version;
    if (Kc !== "19.2.8") throw Error(m(527, Kc, "19.2.8"));
    B.findDOMNode = function(C) {
      var c = C._reactInternals;
      if (c === void 0) throw typeof C.render == "function" ? Error(m(188)) : (C = Object.keys(C).join(","), Error(m(268, C)));
      return C = ye(c), C = C !== null ? ca(C) : null, C = C === null ? null : C.stateNode, C;
    };
    var Wf = { bundleType: 0, version: "19.2.8", rendererPackageName: "react-dom", currentDispatcherRef: j, reconcilerVersion: "19.2.8" };
    if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && (i5 = __REACT_DEVTOOLS_GLOBAL_HOOK__, !i5.isDisabled && i5.supportsFiber)) try {
      Q5 = i5.inject(Wf), W1 = i5;
    } catch {
    }
    var i5;
    O7.createRoot = function(C, c) {
      if (!Fc(C)) throw Error(m(299));
      var a = false, l = "", t = Il, i = Zl, e = Tl;
      return c != null && (c.unstable_strictMode === true && (a = true), c.identifierPrefix !== void 0 && (l = c.identifierPrefix), c.onUncaughtError !== void 0 && (t = c.onUncaughtError), c.onCaughtError !== void 0 && (i = c.onCaughtError), c.onRecoverableError !== void 0 && (e = c.onRecoverableError)), c = xt(C, 1, false, null, null, a, l, null, t, i, e, Yt), C[E4] = c.current, D0(C), new w0(c);
    };
    O7.hydrateRoot = function(C, c, a) {
      if (!Fc(C)) throw Error(m(299));
      var l = false, t = "", i = Il, e = Zl, d = Tl, f = null;
      return a != null && (a.unstable_strictMode === true && (l = true), a.identifierPrefix !== void 0 && (t = a.identifierPrefix), a.onUncaughtError !== void 0 && (i = a.onUncaughtError), a.onCaughtError !== void 0 && (e = a.onCaughtError), a.onRecoverableError !== void 0 && (d = a.onRecoverableError), a.formState !== void 0 && (f = a.formState)), c = xt(C, 1, true, c, a ?? null, l, t, f, i, e, d, Yt), c.context = vt(null), a = c.current, l = V1(), l = H9(l), t = o3(l), t.callback = null, u3(a, t, l), a = l, c.current.lanes = a, G5(c, a), Z2(c), C[E4] = c.current, D0(C), new w7(c);
    };
    O7.version = "19.2.8";
  });
  var Ht = L2((tp, Qt) => {
    "use strict";
    function kt() {
      if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function")) try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(kt);
      } catch (C) {
        console.error(C);
      }
    }
    kt(), Qt.exports = Ut();
  });
  var Kt = L2((U7) => {
    "use strict";
    var Vf = /* @__PURE__ */ Symbol.for("react.transitional.element"), Kf = /* @__PURE__ */ Symbol.for("react.fragment");
    function Vt(C, c, a) {
      var l = null;
      if (a !== void 0 && (l = "" + a), c.key !== void 0 && (l = "" + c.key), "key" in c) {
        a = {};
        for (var t in c) t !== "key" && (a[t] = c[t]);
      } else a = c;
      return c = a.ref, { $$typeof: Vf, type: C, key: l, ref: c !== void 0 ? c : null, props: a };
    }
    U7.Fragment = Kf;
    U7.jsx = Vt;
    U7.jsxs = Vt;
  });
  var x = L2((Mp, Pt) => {
    "use strict";
    Pt.exports = Kt();
  });
  var Wi = A(u2(), 1), Xi = A(Ht(), 1);
  var W7 = A(u2(), 1);
  var Bt = ["index", "hadeano", "arqueano", "proterozoico", "fanerozoico", "paleozoico", "mesozoico", "cenozoico", "galeria", "referencias"], S7 = { index: "#35d7ff", hadeano: "#ff3b30", arqueano: "#ffd60a", proterozoico: "#a3f20d", fanerozoico: "#2f9bff", paleozoico: "#12d2b4", mesozoico: "#78d91a", cenozoico: "#5b8cff", galeria: "#ffd60a", referencias: "#a3f20d" }, F1 = { hadeano: "Hadeano", arqueano: "Arqueano", proterozoico: "Proterozóico", fanerozoico: "Fanerozóico", paleozoico: "Paleozóico", mesozoico: "Mesozóico", cenozoico: "Cenozóico" }, X3 = 4560, K5 = { hadeano: [4560, 4e3, "Primeiros oceanos"], arqueano: [4e3, 2500, "Vida microbiana (≥ 3,5 bi)"], proterozoico: [2500, 538.8, "Grande Evento de Oxigenação"], fanerozoico: [538.8, 0, "Explosão Cambriana"], paleozoico: [538.8, 251.9, "Formação da Pangeia"], mesozoico: [251.9, 66, "Domínio dos dinossauros não avianos"], cenozoico: [66, 0, "Diversificação dos mamíferos"] }, P5 = [["hadeano", 560, "var(--c1)"], ["arqueano", 1500, "var(--c2)"], ["proterozoico", 1961.2, "var(--c3)"], ["fanerozoico", 538.8, "var(--c4)"]], E7 = ["paleozoico", "mesozoico", "cenozoico"], Rt = ["vida visível", "Explosão Cambriana", "período Cambriano", "Pangeia", "maior extinção em massa", "Grande Evento de Oxigenação", "estromatólitos", "Criogeniano", "Ediacarano", "cristais de zircão", "Homo sapiens", "dinossauros não avianos"], Gt = (C) => String(C).replace(".", ","), F5 = (C) => C ? C >= 1e3 ? [Gt(+(C / 1e3).toFixed(2)), "bilhões de anos"] : [Gt(+C.toFixed(1)), "milhões de anos"] : ["Hoje", ""], $5 = (C) => (C / X3 * 100).toFixed(1).replace(".", ",") + "%";
  var m2 = A(u2(), 1);
  var O0 = typeof matchMedia == "function" ? matchMedia("(prefers-reduced-motion: reduce)") : null;
  function B4() {
    return (0, m2.useSyncExternalStore)((C) => (O0?.addEventListener("change", C), () => O0?.removeEventListener("change", C)), () => !!O0?.matches, () => false);
  }
  var _t = () => {
    let C = location.hash.slice(1);
    return Bt.includes(C) ? C : null;
  };
  function Jt() {
    let [C, c] = (0, m2.useState)(() => _t() || "index");
    return (0, m2.useEffect)(() => {
      let a = () => {
        let l = _t();
        l ? c(l) : location.hash || c("index");
      };
      return addEventListener("hashchange", a), () => removeEventListener("hashchange", a);
    }, []), C;
  }
  var qt = "tema";
  function Wt() {
    let C = () => matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light", [c, a] = (0, m2.useState)(() => {
      try {
        return localStorage.getItem(qt);
      } catch {
        return null;
      }
    });
    (0, m2.useEffect)(() => {
      c && (document.documentElement.dataset.theme = c);
    }, [c]);
    let l = c || C();
    return [l, () => {
      let i = l === "dark" ? "light" : "dark";
      a(i);
      try {
        localStorage.setItem(qt, i);
      } catch {
      }
    }];
  }
  function Xt(C) {
    (0, m2.useEffect)(() => {
      let c = 0, a = () => {
        c || (c = requestAnimationFrame(() => {
          c = 0;
          let l = document.documentElement.scrollHeight - innerHeight;
          C.current && (C.current.style.width = (l > 0 ? scrollY / l * 100 : 0) + "%");
        }));
      };
      return addEventListener("scroll", a, { passive: true }), () => {
        removeEventListener("scroll", a), cancelAnimationFrame(c);
      };
    }, [C]);
  }
  var Xf = ".bl>div,.cards .card,.refs li,.gal figure,.eon-fig,.imp,.pn a,.txt p";
  function C6(C, c = []) {
    let a = B4();
    (0, m2.useEffect)(() => {
      let l = C.current;
      if (!l || a || !("IntersectionObserver" in window)) return;
      let t = new IntersectionObserver((i) => i.forEach((e) => {
        e.isIntersecting && (e.target.classList.add("in"), t.unobserve(e.target));
      }), { rootMargin: "0px 0px -8% 0px" });
      return l.querySelectorAll(Xf).forEach((i, e) => {
        i.classList.add("rv"), i.classList.remove("in"), i.style.setProperty("--d", e % 4 * 70 + "ms"), t.observe(i);
      }), () => t.disconnect();
    }, [a, ...c]);
  }
  function Y7(C) {
    let c = B4();
    (0, m2.useEffect)(() => {
      let a = C.current;
      if (!a || c) return;
      let l = 0, t = 0, i = 0, e = 0, d = 0, f = () => {
        i += (l - i) * 0.08, e += (t - e) * 0.08, a.style.setProperty("--px", i.toFixed(3)), a.style.setProperty("--py", e.toFixed(3)), d = Math.abs(l - i) + Math.abs(t - e) > 2e-3 ? requestAnimationFrame(f) : 0;
      }, M = () => {
        d || (d = requestAnimationFrame(f));
      }, o = (u) => {
        if (u.pointerType !== "mouse") return;
        let g = a.getBoundingClientRect();
        l = (u.clientX - g.left) / g.width * 2 - 1, t = (u.clientY - g.top) / g.height * 2 - 1, M();
      }, z = () => {
        l = t = 0, M();
      }, h = () => a.style.setProperty("--sy", Math.min(scrollY, a.offsetHeight));
      return a.addEventListener("pointermove", o), a.addEventListener("pointerleave", z), addEventListener("scroll", h, { passive: true }), h(), () => {
        a.removeEventListener("pointermove", o), a.removeEventListener("pointerleave", z), removeEventListener("scroll", h), cancelAnimationFrame(d);
      };
    }, [C, c]);
  }
  var V2 = A(u2(), 1);
  var t1 = A(x(), 1), Pf = [["index", "Início"], ["hadeano", "Hadeano"], ["arqueano", "Arqueano"], ["proterozoico", "Proterozóico"]], Ff = ["paleozoico", "mesozoico", "cenozoico"], $f = 14;
  function Ft() {
    return (0, t1.jsx)("a", { className: "skip", href: "#main", onClick: (c) => {
      c.preventDefault(), document.getElementById("main")?.focus();
    }, children: "Pular para o conteúdo" });
  }
  function $t({ slug: C }) {
    let [c, a] = (0, V2.useState)(false), [l, t] = (0, V2.useState)(false), [i, e] = Wt();
    (0, V2.useEffect)(() => {
      a(false), t(false);
    }, [C]), (0, V2.useEffect)(() => {
      let f = (o) => {
        o.key === "Escape" && (t(false), a(false));
      }, M = (o) => {
        o.target.closest(".dd") || t(false);
      };
      return document.addEventListener("keydown", f), document.addEventListener("click", M), () => {
        document.removeEventListener("keydown", f), document.removeEventListener("click", M);
      };
    }, []);
    let d = (f, M = F1[f]) => (0, t1.jsx)("a", { href: "#" + f, className: C === f ? "on" : void 0, "aria-current": C === f ? "page" : void 0, children: M }, f);
    return (0, t1.jsx)("header", { children: (0, t1.jsxs)("div", { className: "w bar", children: [(0, t1.jsx)("a", { className: "logo", href: "#index", "aria-label": "Evol, página inicial" }), (0, t1.jsxs)("nav", { id: "nav", className: "top" + (c ? " open" : ""), "aria-label": "Principal", children: [Pf.map(([f, M]) => d(f, M)), (0, t1.jsxs)("div", { className: "dd" + (l ? " open" : ""), children: [d("fanerozoico"), (0, t1.jsx)("button", { className: "ddb", "aria-label": "Mostrar eras do Fanerozóico", "aria-expanded": l, onClick: (f) => {
      f.stopPropagation(), t((M) => !M);
    }, children: "▾" }), (0, t1.jsx)("div", { className: "dm", children: Ff.map((f) => d(f)) })] }), d("galeria", "Galeria"), d("referencias", "Referências")] }), (0, t1.jsxs)("div", { className: "act", children: [(0, t1.jsx)("button", { id: "tg", "aria-label": "Alternar tema", "aria-pressed": i === "dark", onClick: e, children: "◐" }), (0, t1.jsx)("button", { id: "mb", "aria-label": "Abrir menu", "aria-expanded": c, onClick: (f) => {
      f.stopPropagation(), a((M) => !M);
    }, children: "☰" })] })] }) });
  }
  function Ci() {
    let C = Array.from({ length: $f }, (c, a) => (0, t1.jsx)("span", { children: (0, t1.jsx)("b", { children: "PROJETO DE EXTENSÃO" }) }, a));
    return (0, t1.jsx)("div", { className: "tick", "aria-hidden": "true", children: (0, t1.jsxs)("div", { className: "tk", children: [(0, t1.jsx)("span", { children: C }), (0, t1.jsx)("span", { children: C })] }) });
  }
  function ci() {
    return (0, t1.jsx)("footer", { children: (0, t1.jsx)("div", { className: "w", children: "© 2026 Evol — Projeto de extensão." }) });
  }
  function ai() {
    let C = (0, V2.useRef)(null);
    return Xt(C), (0, t1.jsx)("div", { className: "prog", ref: C, "aria-hidden": "true" });
  }
  function li(C) {
    (0, V2.useEffect)(() => {
      let c = (a) => {
        let l = a.target.closest("a[data-t]");
        l && (a.preventDefault(), document.getElementById(l.dataset.t)?.scrollIntoView({ behavior: C ? "auto" : "smooth" }));
      };
      return document.addEventListener("click", c), () => document.removeEventListener("click", c);
    }, [C]);
  }
  var g2 = A(u2(), 1);
  var R4 = { hadeano: { tag: "Éon", title: "Hadeano", age: "4,56 – 4 bilhões de anos", paragraphs: ["O Hadeano é o primeiro éon da história geológica da Terra, iniciado há aproximadamente 4,56 bilhões de anos e encerrado há cerca de 4 bilhões de anos. Esse período foi marcado pela formação do planeta a partir da agregação de materiais presentes no início do Sistema Solar. Durante seus primeiros estágios, a Terra apresentava temperaturas extremamente elevadas, causadas pela energia liberada durante os impactos de corpos celestes, pela compressão gravitacional e pela intensa atividade interna do planeta. Nesse contexto, ocorreu a diferenciação dos materiais terrestres, com a formação do núcleo metálico e das camadas externas, incluindo o manto e as primeiras porções da crosta.", "Ao longo do Hadeano, a superfície terrestre passou por um processo gradual de resfriamento, permitindo a formação de uma crosta mais estável e a possível presença de água líquida. Evidências minerais antigas, como cristais de zircão encontrados na Austrália, indicam que já existiam condições compatíveis com a presença de água líquida há mais de 4 bilhões de anos. A atmosfera primitiva era muito diferente da atual, provavelmente composta principalmente por gases liberados pela atividade vulcânica e sem a abundância de oxigênio livre que caracteriza a atmosfera moderna. Embora ainda não existam evidências conclusivas e universalmente aceitas sobre a existência de vida durante todo esse eon, o Hadeano foi fundamental para estabelecer as condições geológicas e químicas que possibilitaram o desenvolvimento posterior da vida na Terra.", "Ao fim deste eon começou a resfriar a temperatura da Terra, nisto grandes quantidades da água que aparecia como vapor conseguiram condensar-se, formando grandes corpos de água em um evento que marca o fim deste eon, o começo de oceanos."], features: [{ title: "Formação da Terra", text: "o planeta se formou há aproximadamente 4,54 bilhões de anos, a partir de materiais do início do Sistema Solar." }, { title: "Superfície extremamente quente", text: "a Terra primitiva sofreu impactos de corpos celestes e intensa atividade geológica." }, { title: "Formação das primeiras estruturas", text: "ocorreu a diferenciação do planeta em camadas, incluindo núcleo, manto e crosta inicial." }, { title: "Resfriamento gradual", text: "com o passar do tempo, a superfície começou a se solidificar e as condições permitiram a formação de água líquida." }, { title: "Registros geológicos escassos", text: "poucas rochas dessa idade sobreviveram, tornando a reconstrução desse período difícil." }], importance: { title: "Importância", text: "Foi o eon em que a Terra se formou e começou a adquirir características fundamentais para se tornar habitável." }, featuresTitle: "Principais características", eraCards: [], h2: ["Principais características"], media: [{ "file": "eon-hadeano.jpg", "title": "Bombardeamento no Hadeano", "text": "Reconstrução artística da Terra durante o intenso bombardeamento de asteroides no Hadeano. Os impactos contribuíram para modificar a superfície e reprocessar a crosta terrestre primitiva.", "source": "Fonte: Simone Marchi et al. (2014), pesquisa publicada na revista Nature.", "after": 0 }], pn: [{ slug: "index", dir: "← Voltar", name: "Início" }, { slug: "arqueano", dir: "Próxima →", name: "Arqueano" }] }, arqueano: { tag: "Éon", title: "Arqueano", age: "4 – 2,5 bilhões de anos", paragraphs: ["O Arqueano foi o segundo éon da história geológica da Terra, estendendo-se de aproximadamente 4 bilhões a 2,5 bilhões de anos atrás. Durante esse intervalo, o planeta passou por importantes transformações geológicas, químicas e biológicas. A crosta terrestre começou a se desenvolver e a se estabilizar em determinadas regiões, enquanto o vulcanismo e a erosão contribuíam para a formação e a transformação das primeiras massas continentais. Os oceanos já existiam e constituíam ambientes importantes para o desenvolvimento das primeiras formas de vida.", "A atmosfera arqueana era muito diferente da atual, apresentando quantidades extremamente reduzidas de oxigênio livre. Sua composição incluía gases como dióxido de carbono e metano, embora as concentrações variassem ao longo do éon e ainda sejam objeto de investigação científica. Nesse cenário, surgiram e se desenvolveram organismos microscópicos unicelulares, principalmente procariontes, que não possuíam núcleo celular. Evidências preservadas em rochas indicam a presença de vida há pelo menos 3,5 bilhões de anos, incluindo estruturas chamadas estromatólitos, formadas pela atividade de comunidades microbianas que capturavam e acumulavam sedimentos.", "Ao longo do Arqueano, alguns microrganismos desenvolveram formas de fotossíntese, processo que utiliza a energia solar para produzir matéria orgânica. As cianobactérias, em particular, realizavam a fotossíntese oxigênica, liberando oxigênio. Entretanto, esse gás não se acumulou imediatamente em grandes quantidades na atmosfera, pois reagia com outras substâncias presentes nos oceanos e nas rochas. O aumento expressivo do oxigênio atmosférico ocorreu principalmente no Proterozóico, durante o Grande Evento de Oxigenação, há cerca de 2,4 bilhões de anos.", "Portanto, o Arqueano foi fundamental para a história da Terra, pois marcou o desenvolvimento de ambientes geológicos mais estáveis e a consolidação da vida microbiana. As interações entre os organismos, os oceanos, a atmosfera e a crosta terrestre estabeleceram condições que influenciaram profundamente a evolução posterior do planeta."], features: [{ title: "Estabilização da crosta", text: "desenvolveram-se partes antigas da crosta terrestre e os primeiros núcleos continentais." }, { title: "Oceanos primitivos", text: "a água líquida passou a desempenhar um papel importante nos ambientes da superfície." }, { title: "Surgimento da vida", text: "evidências indicam que organismos simples, unicelulares e procariontes já existiam nesse intervalo." }, { title: "Predomínio de microrganismos", text: "a vida era microscópica, sem animais ou plantas terrestres como os conhecemos hoje." }, { title: "Atmosfera com pouco oxigênio livre", text: "a atmosfera apresentava condições muito diferentes das atuais." }, { title: "Atividade geológica intensa", text: "vulcanismo e processos que contribuíram para a evolução da crosta moldaram o planeta." }], importance: { title: "Importância", text: "Marcou o estabelecimento dos primeiros ecossistemas e o início da longa história da vida na Terra." }, featuresTitle: "Principais características", eraCards: [], h2: ["Principais características"], media: [{ "file": "eon-arqueano.jpg", "title": "Tapetes microbianos arqueanos", "text": "Estruturas laminadas associadas a antigos tapetes microbianos. Essas comunidades de microrganismos contribuíram para a formação de estruturas sedimentares preservadas no registro geológico arqueano.", "source": "Fonte: Archean Microbial Mat Communities (2011), Annual Review of Earth and Planetary Sciences.", "after": 1 }], pn: [{ slug: "hadeano", dir: "← Anterior", name: "Hadeano" }, { slug: "proterozoico", dir: "Próxima →", name: "Proterozóico" }] }, proterozoico: { tag: "Éon", title: "Proterozóico", age: "2,5 bilhões – 538,8 milhões de anos", paragraphs: ["O Proterozóico foi o terceiro éon da história geológica da Terra, estendendo-se de aproximadamente 2,5 bilhões a 538,8 milhões de anos atrás. Esse intervalo foi marcado por profundas transformações na atmosfera, nos oceanos, nos continentes e na evolução dos seres vivos. Durante o Proterozóico, ocorreu o Grande Evento de Oxigenação, há cerca de 2,4 bilhões de anos, quando o oxigênio produzido por organismos fotossintetizantes começou a se acumular de maneira significativa na atmosfera. Essa mudança alterou as condições ambientais do planeta e favoreceu a evolução de formas de vida capazes de utilizar o oxigênio em seu metabolismo. Entretanto, os níveis de oxigênio permaneceram variáveis, e muitos ambientes oceânicos continuaram pobres nesse gás durante boa parte do eon.", "Durante esse período, também surgiram e se diversificaram os eucariontes, organismos cujas células possuem núcleo delimitado por membrana. Posteriormente, desenvolveram-se formas de vida multicelulares, ampliando a complexidade biológica dos ecossistemas, sobretudo nos ambientes marinhos. O Proterozóico também foi marcado por importantes mudanças tectônicas, pela formação e fragmentação de supercontinentes e por episódios de glaciação extrema, especialmente durante o período Criogeniano, entre aproximadamente 720 e 635 milhões de anos atrás.", "Na parte final do Proterozóico, especialmente durante o Ediacarano, surgiram organismos multicelulares macroscópicos, muitos deles de corpo mole, cujos fósseis foram encontrados em diferentes regiões do mundo. Essas comunidades representam uma etapa importante na evolução da vida complexa e antecederam a grande diversificação dos animais ocorrida no início do Fanerozóico, durante a Explosão Cambriana. Assim, o Proterozóico foi essencial para a transformação da Terra em um planeta com condições ambientais e biológicas mais favoráveis à diversificação dos organismos complexos."], features: [{ title: "Oxigenação da atmosfera", text: "a atividade de organismos fotossintetizantes contribuiu para o aumento do oxigênio livre, especialmente durante o Grande Evento de Oxigenação." }, { title: "Evolução celular", text: "surgiram e se diversificaram os eucariontes, organismos cujas células possuem núcleo." }, { title: "Organismos multicelulares", text: "formas de vida multicelulares tornaram-se mais complexas ao longo do eon." }, { title: "Glaciações importantes", text: "ocorreram episódios de resfriamento global extremo, incluindo as glaciações do Criogeniano." }, { title: "Diversificação da vida marinha", text: "no Ediacarano, surgiram comunidades de organismos multicelulares macroscópicos." }, { title: "Mudanças nos continentes", text: "os continentes se uniram e se fragmentaram em diferentes configurações ao longo do tempo." }], importance: { title: "Importância", text: "Preparou as condições ambientais e biológicas para a grande diversificação dos animais no eon seguinte." }, featuresTitle: "Principais características", eraCards: [], h2: ["Principais características"], media: [{ "file": "eon-ediacara-biota.jpg", "title": "Biota ediacarana", "text": "Reconstrução artística de um ambiente marinho durante o Ediacarano, no final do Éon Proterozoico.", "source": "Fonte: Field Museum – Diorama da biota ediacarana", "after": 2 }, { "file": "eon-ediacara-dickinsonia.jpg", "title": "Fóssil de Dickinsonia", "text": "Fóssil de Dickinsonia, organismo de corpo mole que viveu nos mares durante o Ediacarano.", "source": "Fonte: Ediacaran.org – Dickinsonia", "after": 2 }], pn: [{ slug: "arqueano", dir: "← Anterior", name: "Arqueano" }, { slug: "fanerozoico", dir: "Próxima →", name: "Fanerozóico" }] }, fanerozoico: { tag: "Éon", title: "Fanerozóico", age: "538,8 milhões de anos – presente", paragraphs: ["O Fanerozóico é o eon mais recente da história geológica da Terra, iniciado há aproximadamente 538,8 milhões de anos e estendendo-se até o presente. Seu nome significa “**vida visível**”, em referência à diversidade de organismos que começam a deixar registros fósseis evidentes, graças à capacidade de mineralização, isto é, à secreção de minerais para a formação de esqueletos ou conchas.", "Durante esse eon, ocorreu uma grande diversificação dos animais, especialmente no início do **período Cambriano**, em um evento chamado explosão cambriana. Ao longo do tempo, a vida se diversificou nos oceanos e passou a ocupar também os ambientes terrestres.", "Também ocorreu, ao longo de suas três eras, a formação do supercontinente **Pangeia** e, depois, sua divisão em **Laurásia e Gondwana**, que dariam origem aos continentes atuais. Com a divisão desses supercontinentes, observamos a formação dos oceanos que temos hoje, com o surgimento do Atlântico.", "Embora corresponda a menos de 12% da existência da Terra, o Fanerozóico representa uma etapa fundamental da história terrestre, caracterizada pela diversificação da vida, seja pela transformação dos ambientes, seja pelo surgimento de seres vivos mais complexos. Concentra grande parte dos registros fósseis, o que permite reconstruir a evolução da biodiversidade ao longo de centenas de milhões de anos."], features: [{ title: "Explosão Cambriana", text: "ocorreu uma grande diversificação dos animais, com o aparecimento de muitos grupos reconhecíveis no registro fóssil." }, { title: "Colonização do ambiente terrestre", text: "plantas, artrópodes e, posteriormente, vertebrados passaram a ocupar ambientes terrestres." }, { title: "Diversificação dos vertebrados", text: "peixes, anfíbios, répteis, aves e mamíferos evoluíram ao longo deste eon." }, { title: "Surgimento e domínio dos dinossauros não avianos", text: "esses animais dominaram muitos ecossistemas terrestres durante a Era Mesozoica." }, { title: "Extinções em massa", text: "ocorreram crises biológicas que eliminaram grande parte das espécies existentes em determinados momentos." }, { title: "Diversificação dos mamíferos", text: "após a extinção dos dinossauros não avianos, há cerca de 66 milhões de anos, muitos grupos de mamíferos se diversificaram." }, { title: "Evolução humana", text: "os seres humanos surgiram muito recentemente em comparação com a longa história geológica do planeta." }], importance: { title: "Importância", text: "É o eon que apresenta o registro fóssil mais abundante e diversificado de organismos complexos e inclui a evolução dos ecossistemas modernos." }, featuresTitle: "Principais características", eraCards: [{ slug: "paleozoico", color: "var(--c2)", title: "Paleozóico", range: "538,8 – 251,9 milhões de anos" }, { slug: "mesozoico", color: "var(--c3)", title: "Mesozóico", range: "251,9 – 66 milhões de anos" }, { slug: "cenozoico", color: "var(--c4)", title: "Cenozóico", range: "66 milhões de anos – presente" }], h2: ["Principais características", "As três eras"], media: [{ "file": "eon-cambriano.jpg", "title": "Explosão Cambriana", "text": "Reconstrução da diversidade de organismos marinhos durante a Explosão Cambriana.", "source": "Fonte: Serviço Geológico do Brasil", "after": 1 }], pn: [{ slug: "proterozoico", dir: "← Anterior", name: "Proterozóico" }, { slug: "paleozoico", dir: "Próxima →", name: "Paleozóico" }] }, paleozoico: { tag: "Era", title: "Paleozóico", age: "538,8 – 251,9 milhões de anos", paragraphs: ["Na Era Paleozóica, houve uma grande diversificação da vida marinha, seguida pelo aparecimento e pela expansão de plantas e animais nos continentes. Também ocorreu a formação do supercontinente **Pangeia**.", "Essa era pode ser caracterizada como a era do domínio dos peixes, já que grande parte dos organismos ainda não havia se adaptado à vida em ambiente terrestre. Isso contribuiu para uma enorme diversidade de formas de vida marinha, incluindo grupos que não existem mais atualmente, como os **trilobitas**, **placodermos** e **ostracodermos**.", "A colonização dos ambientes terrestres ocorreu gradualmente durante o Paleozóico. Ao longo de seus períodos, surgiram as **primeiras plantas terrestres**, ainda pequenas e simples. Essas plantas, posteriormente, desenvolveram-se nas plantas vasculares e criaram um nicho para os **primeiros artrópodes terrestres**. Eventualmente, as plantas vasculares levaram às primeiras florestas, acompanhadas pela diversificação de insetos e outros animais. Nesse mesmo período, vertebrados ancestrais dos tetrápodes, como o ***Tiktaalik roseae***, começaram a conquistar o ambiente terrestre, dando origem aos primeiros anfíbios e répteis.", "Essa era terminou há cerca de 251,9 milhões de anos, com a maior extinção em massa conhecida do registro geológico, denominada **Grande Mortandade**. Nesse evento, intensas erupções vulcânicas na região da atual Sibéria provocaram profundas alterações na atmosfera e nos ecossistemas terrestres e marinhos. Esse acontecimento fechou as cortinas do Paleozóico e deu início à era seguinte, marcada pela diversificação e pelo domínio de diversos grupos de sauropsídeos, o **Mesozóico**."], features: [], importance: null, featuresTitle: null, eraCards: [], h2: [], media: [{ "file": "eon-devoniano.jpg", "title": "Ambiente do Devoniano", "text": "Reconstrução de um ambiente do Devoniano, período marcado pela diversificação dos peixes e pelos primeiros tetrápodes.", "source": "Fonte: UNESP – Conceitos básicos da Geologia", "after": 2 }], pn: [{ slug: "fanerozoico", dir: "← Anterior", name: "Fanerozóico" }, { slug: "mesozoico", dir: "Próxima →", name: "Mesozóico" }] }, mesozoico: { tag: "Era", title: "Mesozóico", age: "251,9 – 66 milhões de anos", paragraphs: ["Durante o Mesozóico, ocorreu uma extraordinária diversificação zoológica. Nos céus, os **pterossauros** foram os primeiros vertebrados a desenvolver o voo ativo, enquanto os mares eram habitados por grandes répteis marinhos, como **ictiossauros**, **plesiossauros** e **mosassauros**. Também surgiram os primeiros mamíferos, pertencentes à linhagem dos **sinapsídeos**, embora fossem inicialmente pequenos e pouco diversificados.", "Os protagonistas dessa era, porém, eram os dinossauros, que se diversificaram e dominaram grande parte dos ambientes terrestres, ocupando diferentes nichos ecológicos. Dividiram-se em diversos grupos, desde pequenos predadores bípedes, como os **raptores**, até enormes herbívoros quadrúpedes, como os **saurópodes**. Entre os principais grupos estavam os **saurísquios**, representados pelos saurópodes, os “pescoçudos”, e pelos **terópodes**, geralmente carnívoros. O outro grupo era o dos **ornitísquios**, predominantemente herbívoros. Os dinossauros espalharam-se por todos os continentes, apresentando grande diversidade de formas, tamanhos e adaptações.", "Entre os terópodes, encontramos também os ancestrais das aves, representados por espécies como ***Archaeopteryx lithographica***, que ainda apresentava características típicas dos dinossauros não avianos, como dentes, garras nas asas e uma longa cauda óssea. Posteriormente, a linhagem das aves continuou a se diversificar, dando origem às aves modernas. Entre os primeiros representantes conhecidos do grupo Neornithes está ***Asteriornis maastrichtensis***, que viveu há aproximadamente 66,7 milhões de anos, pouco antes do fim do Cretáceo.", "A era terminou há aproximadamente 66 milhões de anos, com uma extinção em massa conhecida como **extinção K–Pg**, associada ao famoso impacto de um asteroide, que levou ao desaparecimento dos dinossauros não avianos e de diversas outras espécies. Entretanto, mesmo com a extinção de grande parte da biota, a vida persistiu. Com o desaparecimento dos dinossauros não avianos, o cenário estava preparado para a diversificação de outros grupos, especialmente aves e mamíferos, durante o **Cenozóico**."], features: [], importance: null, featuresTitle: null, eraCards: [], h2: [], media: [{ "file": "eon-mesozoico.jpg", "title": "Ambiente mesozoico", "text": "Reconstrução de um ambiente mesozoico com dinossauros.", "source": "Fonte: Atlas Virtual da Pré-História", "after": 1 }], pn: [{ slug: "paleozoico", dir: "← Anterior", name: "Paleozóico" }, { slug: "cenozoico", dir: "Próxima →", name: "Cenozóico" }] }, cenozoico: { tag: "Era", title: "Cenozóico", age: "66 milhões de anos – presente", paragraphs: ["Conhecido como a Era dos Mamíferos e das Aves, o Cenozóico começou há aproximadamente 66 milhões de anos, após a extinção em massa que encerrou o Mesozóico, e se estende até os dias atuais. Nele, diversos grupos de mamíferos e aves passaram por uma intensa diversificação, ocupando diferentes ambientes e nichos ecológicos. Já os répteis, os peixes e os invertebrados passaram por seus próprios processos evolutivos.", "As mudanças geográficas foram fundamentais para a evolução da vida durante o Cenozóico. Os continentes continuaram se deslocando em direção às suas posições atuais, com a **colisão da Índia com a Ásia** contribuindo para a formação do Himalaia. A **separação da Antártida** em relação à América do Sul e à Austrália modificou as correntes oceânicas, favorecendo o resfriamento global. Posteriormente, a formação do **Istmo do Panamá** conectou as Américas do Norte e do Sul, permitindo a migração de diversas espécies entre os continentes. Essas transformações, associadas às glaciações, contribuíram para a configuração dos ecossistemas e de suas diversidades, como os vemos hoje em dia.", "A biota cenozoica foi marcada pelo surgimento e pela expansão de diversos grupos de mamíferos, incluindo **primatas**, **cetáceos**, **carnívoros** (ordem Carnivora) e **grandes herbívoros**. As angiospermas continuaram sua diversificação, enquanto as gramíneas se espalharam ao redor do mundo.", "Os primatas surgiram durante o início do Cenozóico, e seus membros basais eram próximos aos **prossímios** atuais. Inicialmente adaptados a hábitos arborícolas, eventualmente deram origem aos **símios**, grupo que inclui gibões, orangotangos, gorilas, chimpanzés, bonobos e os hominídeos, grupo no qual, há aproximadamente 300 mil anos, surgiu o ***Homo sapiens***."], features: [], importance: null, featuresTitle: null, eraCards: [], h2: [], media: [{ "file": "eon-cenozoico.jpg", "title": "Megafauna do Cenozoico", "text": "Reconstrução da megafauna do Cenozoico, com mamíferos de grande porte.", "source": "Fonte: Atlas Virtual da Pré-História", "after": 2 }], pn: [{ slug: "mesozoico", dir: "← Anterior", name: "Mesozóico" }, { slug: "galeria", dir: "Próxima →", name: "Galeria" }] } };
  var c6 = { sub: "Um percurso pelos éons e eras que marcaram os mais de 4,5 bilhões de anos do planeta, da sua formação à diversificação da vida complexa.", cta: "Começar a viagem", aboutTitle: "Sobre o projeto", about: "O Evol é um projeto de extensão do componente curricular de Paleontologia, produzido pelos alunos do 7º período do curso de Ciências Biológicas da PUC-Campinas e orientado pelo Prof. Dr. Rafael Farias.", moreTitle: "Mais", more: [{ slug: "galeria", title: "Galeria", text: "Registros das aulas práticas" }, { slug: "referencias", title: "Referências", text: "Fontes consultadas" }] };
  var V3 = {"tag":"Galeria","title":"Registros das aulas práticas","sections":[{"id":"rochas","title":"Rochas e minerais","items":[{"file":"basalto-colunar.jpg","title":"Basalto colunar","text":"Rocha ígnea de granulação fina e cor cinza-escura, identificada como basalto colunar. A amostra mede cerca de 6 cm.","alt":"Basalto colunar: Rocha ígnea de granulação fina e cor cinza-escura, identificada como basalto colunar. A amostra mede cerca de 6 cm."},{"file":"basalto-vesicular.jpg","title":"Basalto vesicular","text":"Um tipo de basalto que, diferente do colunar (que resfria lentamente), é formado no contato com a água, resfriando rapidamente e formando vesículas onde havia bolhas de ar.","alt":"Basalto vesicular: Um tipo de basalto formado no contato com a água, resfriando rapidamente e formando vesículas onde havia bolhas de ar."},{"file":"gnaisse.jpg","title":"Gnaisse","text":"Rocha metamórfica originada a partir do granito, notável pelas bandas claramente visíveis.","alt":"Gnaisse: Rocha metamórfica originada a partir do granito, notável pelas bandas claramente visíveis."},{"file":"arenito-siltito-1.jpg","title":"Arenito/siltito","text":"Estas são rochas sedimentares formadas a partir de camadas de areia nas partes mais claras e silte nas partes mais escuras.","views":[{"label":"Conjunto 1","file":"arenito-siltito-1.jpg","text":"Estas são rochas sedimentares formadas a partir de camadas de areia nas partes mais claras e silte nas partes mais escuras.","alt":"Arenito/siltito, conjunto 1: Rochas sedimentares formadas por camadas de areia nas partes mais claras e silte nas partes mais escuras."},{"label":"Conjunto 2","file":"arenito-siltito-2.jpg","text":"Estas são rochas sedimentares formadas a partir de camadas de areia nas partes mais claras e silte nas partes mais escuras.","alt":"Arenito/siltito, conjunto 2: Rochas sedimentares formadas por camadas de areia nas partes mais claras e silte nas partes mais escuras."}],"alt":"Arenito/siltito, conjunto 1: Rochas sedimentares formadas por camadas de areia nas partes mais claras e silte nas partes mais escuras."},{"file":"mica-muscovita-1.jpg","title":"Mica muscovita","text":"A rocha fotografada é uma rocha metamórfica notável por sua característica de foliação e por ter um reflexo vítreo.","views":[{"label":"Conjunto 1","file":"mica-muscovita-1.jpg","text":"A rocha fotografada é uma rocha metamórfica notável por sua característica de foliação e por ter um reflexo vítreo.","alt":"Mica muscovita, conjunto 1: Amostra notável por sua característica de foliação e reflexo vítreo."},{"label":"Conjunto 2","file":"mica-muscovita-2.jpg","text":"A rocha fotografada é uma rocha metamórfica notável por sua característica de foliação e por ter um reflexo vítreo.","alt":"Mica muscovita, conjunto 2: Amostra notável por sua característica de foliação e reflexo vítreo."}],"alt":"Mica muscovita, conjunto 1: Amostra notável por sua característica de foliação e reflexo vítreo."},{"file":"amostras-claras.jpg","title":"Quartzito","text":"Uma rocha metamórfica à base de quartzo, retendo o brilho dele, mas perdendo a translucidez.","alt":"Quartzito: Uma rocha metamórfica à base de quartzo, retendo o brilho dele, mas perdendo a translucidez."},{"file":"ametista-quartzo-1.jpg","title":"Quartzos","text":"Quartzos são minerais de silício (SiO₂) que podem variar de cor e são frequentemente confundidos com rochas completamente diferentes.","views":[{"label":"Conjunto 1","file":"ametista-quartzo-1.jpg","text":"Quartzos são minerais de silício (SiO₂) que podem variar de cor e são frequentemente confundidos com rochas completamente diferentes.","alt":"Quartzos, conjunto 1: Ametista e quartzo hialino, minerais de silício (SiO₂) que variam de cor."},{"label":"Conjunto 2","file":"ametista-quartzo-2.jpg","text":"Quartzos são minerais de silício (SiO₂) que podem variar de cor e são frequentemente confundidos com rochas completamente diferentes.","alt":"Quartzos, conjunto 2: Cristais de ametista, variedade roxa do quartzo."},{"label":"Conjunto 3","file":"agata-azul.jpg","text":"Quartzos são minerais de silício (SiO₂) que podem variar de cor e são frequentemente confundidos com rochas completamente diferentes.","alt":"Quartzos, conjunto 3: Ágata azul, ametista e quartzo hialino, variedades de quartzo."}],"alt":"Quartzos, conjunto 1: Ametista e quartzo hialino, minerais de silício (SiO₂) que variam de cor."},{"file":"pirita.jpg","title":"Pirita","text":"O famoso “ouro dos tolos”: a pirita é um minério de ferro com enxofre, o que lhe dá sua coloração mais dourada.","alt":"Pirita: O famoso “ouro dos tolos”, um minério de ferro com enxofre de coloração dourada."},{"file":"magnetita.jpg","title":"Magnetita","text":"Minério de ferro nomeado por ter características de magnetismo. Notável por sua formação em polígonos.","alt":"Magnetita: Minério de ferro com características magnéticas, notável por sua formação em polígonos."},{"file":"hematita-1.jpg","title":"Hematita","text":"A hematita é um minério de ferro; a coloração mais avermelhada é devido à oxidação.","views":[{"label":"Conjunto 1","file":"hematita-1.jpg","text":"A hematita é um minério de ferro; a coloração mais avermelhada é devido à oxidação.","alt":"Hematita, conjunto 1: Minério de ferro cuja coloração mais avermelhada deve-se à oxidação."},{"label":"Conjunto 2","file":"hematita-2.jpg","text":"A hematita é um minério de ferro; a coloração mais avermelhada é devido à oxidação.","alt":"Hematita, conjunto 2: Minério de ferro cuja coloração mais avermelhada deve-se à oxidação."},{"label":"Conjunto 3","file":"hematita-3.jpg","text":"A hematita é um minério de ferro; a coloração mais avermelhada é devido à oxidação.","alt":"Hematita, conjunto 3: Minério de ferro cuja coloração mais avermelhada deve-se à oxidação."}],"alt":"Hematita, conjunto 1: Minério de ferro cuja coloração mais avermelhada deve-se à oxidação."},{"file":"rocha-clara-grande.jpg","title":"Rocha clara de grande porte","text":"Rocha de cor bege-alaranjada e superfície rugosa, com cerca de 28,5 cm. Identificação a confirmar.","alt":"Rocha clara de grande porte: Rocha de cor bege-alaranjada e superfície rugosa, com cerca de 28,5 cm. Identificação a confirmar."},{"file":"fragmento-claro.jpg","title":"Fragmento claro com sulco","text":"Fragmento de rocha clara de 7,5 cm, com um sulco vertical e pequenas marcas arredondadas. Identificação a confirmar.","alt":"Fragmento claro com sulco: Fragmento de rocha clara de 7,5 cm, com um sulco vertical e pequenas marcas arredondadas. Identificação a confirmar."},{"file":"rocha-prateada.jpg","title":"Rocha com porção escura e prateada","text":"Rocha de 7,5 cm com uma face escura e brilhante e outra cinza-prateada, em uma borda bege. Identificação a confirmar.","alt":"Rocha com porção escura e prateada: Rocha de 7,5 cm com uma face escura e brilhante e outra cinza-prateada, em uma borda bege. Identificação a confirmar."},{"file":"fragmento-esverdeado.jpg","title":"Fragmento esverdeado com sulcos","text":"Pequeno fragmento de 3,7 cm, de cor esverdeada e superfície marcada por sulcos curvos. Identificação a confirmar.","alt":"Fragmento esverdeado com sulcos: Pequeno fragmento de 3,7 cm, de cor esverdeada e superfície marcada por sulcos curvos. Identificação a confirmar."},{"file":"bloco-bege.jpg","title":"Bloco de rocha bege","text":"Bloco alongado de rocha bege, com 10 cm de comprimento e 4 cm de altura, e uma leve marca arredondada na superfície. Identificação a confirmar.","alt":"Bloco de rocha bege: Bloco alongado de rocha bege, com 10 cm de comprimento e 4 cm de altura, e uma leve marca arredondada na superfície. Identificação a confirmar."}]},{"id":"fosseis","title":"Fósseis","items":[{"file":"fossil-peixe-1.jpg","title":"Fóssil de peixe","text":"A imagem contém um fóssil de peixe com permineralização e substituição ainda em uma matriz de calcário. A primeira vista mostra a face com o fóssil, e a segunda, a face oposta da matriz.","views":[{"label":"Vista 1","file":"fossil-peixe-1.jpg","text":"A imagem contém um fóssil de peixe com permineralização e substituição ainda em uma matriz de calcário. A primeira vista mostra a face com o fóssil, e a segunda, a face oposta da matriz.","alt":"Fóssil de peixe, vista 1: Fóssil de peixe com permineralização e substituição em matriz de calcário (face com o fóssil)."},{"label":"Vista 2","file":"fossil-peixe-2.jpg","text":"Face oposta da matriz de calcário do mesmo fóssil de peixe com permineralização e substituição.","alt":"Fóssil de peixe, vista 2: Face oposta da matriz de calcário do fóssil de peixe."}],"alt":"Fóssil de peixe, vista 1: Fóssil de peixe com permineralização e substituição em matriz de calcário (face com o fóssil)."},{"file":"rocha-costelas-laje.jpg","title":"Carbonificação de folha (topo) e fósseis de costelas (abaixo)","text":"Ambos os fósseis observados estão na matriz e apresentam impressões. Porém, podemos distinguir o superior como uma carbonificação devido ao filme escuro de carbono, e notar que houve permineralização e substituição no inferior pela distinção entre os ossos e a matriz.","alt":"Carbonificação de folha (topo) e fósseis de costelas (abaixo): Bloco superior com carbonificação foliar e laje inferior com costelas fossilizadas."},{"file":"rocha-costelas.jpg","title":"Rocha com fósseis de vértebras e costelas","text":"A imagem apresenta uma rocha onde podemos identificar múltiplas impressões, permineralizações e substituições de vértebras e costelas de um vertebrado pré-histórico.","alt":"Rocha com fósseis de vértebras e costelas: Rocha com múltiplas impressões, permineralizações e substituições de vértebras e costelas."},{"file":"amonite-1.jpg","title":"Fósseis de amonites","text":"As amonites eram um dos grupos mais diversos no início do Fanerozoico. Eram muito similares aos atuais Nautilus, diferenciando-se pela presença de “ondas” em suas conchas e de um sifão periférico.","views":[{"label":"Conjunto 1","file":"amonite-1.jpg","text":"As amonites eram um dos grupos mais diversos no início do Fanerozoico. Eram muito similares aos atuais Nautilus, diferenciando-se pela presença de “ondas” em suas conchas e de um sifão periférico.","alt":"Fósseis de amonites, conjunto 1: Concha em espiral de amonite com 6 cm."},{"label":"Conjunto 2","file":"amonite-2.jpg","text":"As amonites eram um dos grupos mais diversos no início do Fanerozoico. Eram muito similares aos atuais Nautilus, diferenciando-se pela presença de “ondas” em suas conchas e de um sifão periférico.","alt":"Fósseis de amonites, conjunto 2: Concha em espiral de amonite com 5 cm."}],"alt":"Fósseis de amonites, conjunto 1: Concha em espiral de amonite com 6 cm."},{"file":"nautilus.jpg","title":"Concha de Nautilus","text":"Aqui observamos a concha de um Nautilus contemporâneo. Identificamos como um nautiloide pela concha lisa, que difere dos extintos amonites, os quais apresentavam conchas rugosas com mais vilosidades para ter um controle melhor de sua verticalidade na coluna d’água. São considerados uma espécie relictual.","alt":"Concha de Nautilus: Concha lisa de Nautilus contemporâneo (20 cm), espécie relictual."},{"file":"ortoceridio.jpg","title":"Fóssil de Nautilus retilíneo","text":"No passado, havia uma diversidade muito maior de Nautiloidea; este exemplar mostra um que possuía a concha em formato reto. Hoje em dia, os Nautilus viventes são todos helicoides, sendo uma relíquia da grande diversidade que poderíamos encontrar durante o Paleozóico. Podemos observar certas características diagnósticas de Nautilus, como o sifão centralizado e a segmentação lisa da concha.","alt":"Fóssil de Nautilus retilíneo: Concha reta e alongada de nautiloide com sifão centralizado e segmentação lisa."},{"file":"trilobita-pequeno.jpg","title":"Fóssil de trilobitas","text":"O fóssil mostra artrópodes extintos do clado Trilobitomorpha, animais externamente similares ao caranguejo-ferradura.","alt":"Fóssil de trilobitas: Artrópodes extintos do clado Trilobitomorpha, externamente similares ao caranguejo-ferradura."},{"file":"euripterido-replica.jpg","title":"Molde com réplica de euriptérido","text":"Os euriptéridos eram uma linhagem de artrópodes extintos, conhecidos como “escorpiões-do-mar” pela presença do télson e por sua semelhança superficial com o ferrão de um escorpião, mesmo sendo mais parecido com o télson que encontramos no caranguejo-ferradura.","alt":"Molde com réplica de euriptérido: Molde com dois euriptéridos (escorpiões-do-mar) exibindo o télson."},{"file":"limulo-dorsal.jpg","title":"Caranguejo-ferradura","text":"Foto dorsal de um exemplar de Xiphosura. Considerado uma espécie relictual, é visto como muito próximo aos trilobitas.","link":{"target":"gal-trilobita-pequeno","label":"Ver fóssil de trilobitas →"},"views":[{"label":"Vista dorsal","file":"limulo-dorsal.jpg","text":"Foto dorsal de um exemplar de Xiphosura. Considerado uma espécie relictual, é visto como muito próximo aos trilobitas.","alt":"Caranguejo-ferradura, vista dorsal: Exemplar de Xiphosura visto dorsalmente."},{"label":"Vista ventral","file":"limulo-ventral.jpg","text":"Face ventral do mesmo exemplar de Xiphosura (caranguejo-ferradura), exibindo as patas e o télson.","alt":"Caranguejo-ferradura, vista ventral: Face ventral do exemplar de Xiphosura com patas e télson."}],"alt":"Caranguejo-ferradura, vista dorsal: Exemplar de Xiphosura visto dorsalmente."},{"file":"ambar.jpg","title":"Âmbar","text":"Esta imagem mostra um âmbar, uma matriz para fósseis que podem ser preservados completamente pela desidratação, em um processo similar à mumificação.","alt":"Âmbar: Resina fóssil (2,5 cm) que preserva organismos por desidratação em processo similar à mumificação."},{"file":"possivel-basalto.jpg","title":"Possível basalto","text":"Rocha com camadas onduladas amarelas e escuras, de 8 cm por 5,5 cm. Lembra um estromatólito, mas provavelmente é basalto (a confirmar).","alt":"Possível basalto: Rocha com camadas onduladas amarelas e escuras, de 8 cm por 5,5 cm. Lembra um estromatólito, mas provavelmente é basalto (a confirmar)."},{"file":"arenito-acido.jpg","title":"Arenito e teste com ácido","text":"Bloco de arenito visto de quatro lados (5 cm, 6 cm, 7 cm e 6 cm), com uma marca avermelhada na superfície: é do teste com ácido, que mostra que o arenito não reage.","alt":"Arenito e teste com ácido: Bloco de arenito visto de quatro lados (5 cm, 6 cm, 7 cm e 6 cm), com uma marca avermelhada na superfície: é do teste com ácido, que mostra que o arenito não reage."},{"file":"impressao-bivalve.jpg","title":"Fóssil de bivalve","text":"A imagem retrata um bivalve antigo na forma de uma impressão de sua concha.","alt":"Fóssil de bivalve: Impressão de concha de bivalve antigo em rocha de 8,5 cm."},{"file":"impressao-planta.jpg","title":"Carbonificação de planta","text":"A planta que vemos neste fóssil teve sua matéria volátil substituída por carbono, o que leva a esse característico filme escuro de sua estrutura na carbonificação.","alt":"Carbonificação de planta: Fóssil vegetal em matriz rochosa evidenciando filme de carbono."},{"file":"parvancorina.jpg","title":"Réplica de Parvancorina sp.","text":"Este é um molde que recria o fóssil encontrado em Ediacara, representando um dos primeiros animais com exoesqueleto e sendo provavelmente um dos primeiros exemplos de artrópodes.","alt":"Réplica de Parvancorina sp.: Molde do fóssil de Ediacara (4,1 cm por 2,4 cm)."},{"file":"replica-ediacara-placa.jpg","title":"Réplica de Dickinsonia sp.","text":"Este é um molde que recria o fóssil encontrado em Ediacara, representando provavelmente um dos primeiros exemplos de anelídeos.","alt":"Réplica de Dickinsonia sp.: Molde do fóssil de Ediacara em placa (6,8 cm por 4,9 cm)."},{"file":"replica-ediacara-oval.jpg","title":"Réplica de Spriggina sp.","text":"Este é um molde que recria o fóssil encontrado em Ediacara, representando provavelmente um dos primeiros artrópodes.","alt":"Réplica de Spriggina sp.: Molde oval do fóssil de Ediacara (3,0 cm)."},{"file":"concha-matriz.jpg","title":"Concha fóssil em matriz","text":"Rocha de 8,7 cm por 6,4 cm com uma concha em relevo presa à matriz, de aspecto semelhante ao de um braquiópode ou de um bivalve. Identificação a confirmar.","alt":"Concha fóssil em matriz: Rocha de 8,7 cm por 6,4 cm com uma concha em relevo presa à matriz, de aspecto semelhante ao de um braquiópode ou de um bivalve. Identificação a confirmar."},{"file":"fossil-concha-bivalve.jpg","title":"Fóssil de concha de bivalve","text":"Fóssil de concha de bivalve preservada em matriz rochosa amarelo-alaranjada. A amostra mede 7 cm.","alt":"Fóssil de concha de bivalve: Concha fossilizada em matriz rochosa medindo 7 cm."}]},{"id":"visita-tecnica","chip":"Visita técnica — Zooparque Itatiba","title":"Visita técnica — Museu de História Natural (Zooparque Itatiba)","items":[{"file":"visita-anomalocaris.jpg","title":"Anomalocaris","text":"Réplica fóssil de Anomalocaris em matriz, um dos principais predadores marinhos do período Cambriano, reconhecido pelos apêndices frontais e pela boca circular.","alt":"Anomalocaris: Réplica fóssil em exposição no Museu de História Natural do Zooparque Itatiba."},{"file":"visita-braquiopodes-trilobita.jpg","title":"Braquiópodes e trilobita","text":"Réplicas em vitrine de invertebrados marinhos do Paleozóico: dois braquiópodes com concha estriada e pedúnculo à esquerda, e um trilobita segmentado à direita.","alt":"Braquiópodes e trilobita: Réplicas em matriz no Museu de História Natural do Zooparque Itatiba."},{"file":"visita-euripterido.jpg","title":"Euriptérido","text":"Réplica fóssil de euriptérido (“escorpião-do-mar”), artrópode aquático do Paleozóico com grandes apêndices frontais espinhosos, nadadeiras e longo télson.","alt":"Euriptérido: Réplica fóssil de escorpião-do-mar no Museu de História Natural do Zooparque Itatiba."},{"file":"visita-helicoprion.jpg","title":"Helicoprion","text":"Réplica do característico verticilo dentário em espiral de Helicoprion, peixe cartilaginoso do Permiano parente das quimeras atuais.","alt":"Helicoprion: Réplica da espiral dentária de Helicoprion em exposição no museu."},{"file":"visita-seymouria.jpg","title":"Seymouria","text":"Réplica articulada de Seymouria, tetrápode basal do Permiano que reúne características anatômicas intermediárias entre anfíbios e répteis.","alt":"Seymouria: Réplica de esqueleto articulado em matriz no Museu de História Natural."},{"file":"visita-devoniano-1.jpg","title":"Diorama do Devoniano","text":"Reconstrução cenográfica de um ambiente aquático devoniano, destacando um sarcopterígio de nadadeiras lobadas apoiado sobre rochas, cercado por peixes, corais e crinoides.","views":[{"label":"Vista 1","file":"visita-devoniano-1.jpg","text":"Reconstrução cenográfica de um ambiente aquático devoniano, destacando um sarcopterígio de nadadeiras lobadas apoiado sobre rochas, cercado por peixes, corais e crinoides.","alt":"Diorama do Devoniano, vista 1: Reconstrução de peixe de nadadeiras lobadas e fauna marinha."},{"label":"Vista 2","file":"visita-devoniano-2.jpg","text":"Outro ângulo do diorama devoniano, evidenciando os peixes placodermos/ósseos, estrelas-do-mar, braquiópodes e crinoides no fundo marinho.","alt":"Diorama do Devoniano, vista 2: Outro ângulo da reconstrução do ambiente devoniano."}],"alt":"Diorama do Devoniano, vista 1: Reconstrução de peixe de nadadeiras lobadas e fauna marinha."},{"file":"visita-mesossauro.jpg","title":"Mesossauro (Mesosaurus)","text":"Reconstrução tridimensional e molde em rocha estratificada de mesossauro, réptil aquático do Permiano cujo registro na América do Sul e na África é uma das principais evidências da deriva continental.","alt":"Mesossauro: Esqueleto tridimensional sobre rocha e molde em parede estratificada."},{"file":"visita-dicinodonte.jpg","title":"Dicinodonte e répteis do Triássico","text":"Réplica de esqueleto de terapsídeo dicinodonte em primeiro plano (notável pelo bico córneo e pelas presas superiores), junto à placa informativa de Notossauro e grandes esqueletos ao fundo.","alt":"Dicinodonte e répteis do Triássico: Esqueleto quadrúpede no salão dos répteis pré-históricos."},{"file":"visita-teropode-1.jpg","title":"Grande dinossauro terópode","text":"Montagem completa de esqueleto de grande terópode carnívoro do Mesozóico, destacando o crânio fenestrado, os dentes serrilhados e os membros anteriores com três dedos.","views":[{"label":"Vista 1","file":"visita-teropode-1.jpg","text":"Montagem completa de esqueleto de grande terópode carnívoro do Mesozóico, destacando o crânio fenestrado, os dentes serrilhados e os membros anteriores com três dedos.","alt":"Grande dinossauro terópode, vista 1: Vista frontal e inferior do esqueleto."},{"label":"Vista 2","file":"visita-teropode-2.jpg","text":"Detalhe lateral do crânio e da caixa torácica do grande terópode, evidenciando as grandes aberturas cranianas (fenestras) que reduziam o peso do crânio.","alt":"Grande dinossauro terópode, vista 2: Detalhe lateral do crânio e costelas."},{"label":"Vista 3","file":"visita-teropode-3.jpg","text":"Vista panorâmica do esqueleto completo do grande terópode no salão do Mesozóico, mostrando a longa cauda usada para equilíbrio.","alt":"Grande dinossauro terópode, vista 3: Perfil completo do esqueleto no salão."}],"alt":"Grande dinossauro terópode, vista 1: Vista frontal e inferior do esqueleto."},{"file":"visita-sauropode-deinonico-1.jpg","title":"Saurópode e Deinônico (Deinonychus)","text":"Esqueleto de grande dinossauro saurópode herbívoro acompanhado pelo pequeno terópode ágil Deinonychus, conhecido pelas garras curvas nos membros posteriores usadas na caça.","views":[{"label":"Vista 1","file":"visita-sauropode-deinonico-1.jpg","text":"Esqueleto de grande dinossauro saurópode herbívoro acompanhado pelo pequeno terópode ágil Deinonychus, conhecido pelas garras curvas nos membros posteriores usadas na caça.","alt":"Saurópode e Deinônico, vista 1: Esqueletos e placa informativa do Deinônico."},{"label":"Vista 2","file":"visita-sauropode-deinonico-2.jpg","text":"Vista lateral completa do esqueleto do saurópode de pescoço e cauda longos, em comparação de escala com o Deinônico ao lado.","alt":"Saurópode e Deinônico, vista 2: Perfil completo do saurópode no salão."}],"alt":"Saurópode e Deinônico, vista 1: Esqueletos e placa informativa do Deinônico."},{"file":"visita-pterossauro.jpg","title":"Pterossauro do Jurássico","text":"Esqueleto suspenso de pterossauro dentado, réptil voador do Mesozóico com quarto dedo da mão extremamente alongado para sustentar a membrana da asa.","alt":"Pterossauro do Jurássico: Esqueleto suspenso no teto do salão com painel do Jurássico abaixo."},{"file":"visita-megafauna-1.jpg","title":"Megafauna sul-americana (preguiça-gigante e ave-do-terror)","text":"Conjunto expositivo do Cenozóico com esqueletos de ave-do-terror (forusracídeo, à esquerda), preguiça-gigante (ao centro) e carapaça de gliptodonte ao fundo.","views":[{"label":"Vista 1","file":"visita-megafauna-1.jpg","text":"Conjunto expositivo do Cenozóico com esqueletos de ave-do-terror (forusracídeo, à esquerda), preguiça-gigante (ao centro) e carapaça de gliptodonte ao fundo.","alt":"Megafauna sul-americana, vista 1: Ave-do-terror e preguiça-gigante no mesmo cenário."},{"label":"Vista 2","file":"visita-megafauna-2.jpg","text":"Detalhe do esqueleto da preguiça-gigante em postura bípede apoiada na cauda e nos membros posteriores robustos, ao lado da carapaça do gliptodonte.","alt":"Megafauna sul-americana, vista 2: Esqueleto de preguiça-gigante em destaque."},{"label":"Vista 3","file":"visita-megafauna-3.jpg","text":"Esqueleto da ave-do-terror, grande ave predadora não voadora típica da América do Sul durante o Cenozóico.","alt":"Megafauna sul-americana, vista 3: Esqueleto de ave-do-terror."}],"alt":"Megafauna sul-americana, vista 1: Ave-do-terror e preguiça-gigante no mesmo cenário."},{"file":"visita-pleistoceno-1.jpg","title":"Diorama da megafauna do Pleistoceno","text":"Reconstrução cenográfica da fauna da Era do Gelo, com mamute-lanoso de grandes presas, urso em postura defensiva e galhada de alce-gigante.","views":[{"label":"Vista 1","file":"visita-pleistoceno-1.jpg","text":"Reconstrução cenográfica da fauna da Era do Gelo, com mamute-lanoso de grandes presas, urso em postura defensiva e galhada de alce-gigante.","alt":"Diorama da megafauna do Pleistoceno, vista 1: Mamute-lanoso, urso e alce-gigante."},{"label":"Vista 2","file":"visita-pleistoceno-2.jpg","text":"Outro trecho do diorama cenozóico mostrando ursos em ambiente florestal e de transição climática.","alt":"Diorama da megafauna do Pleistoceno, vista 2: Ursos no diorama do museu."}],"alt":"Diorama da megafauna do Pleistoceno, vista 1: Mamute-lanoso, urso e alce-gigante."},{"file":"visita-lucy.jpg","title":"Australopithecus afarensis (“Lucy”)","text":"Réplica do esqueleto parcial encontrado na Etiópia em 1974 (datado de cerca de 3,2 milhões de anos), cujos ossos pélvicos e dos membros inferiores demonstram adaptação à locomoção bípede.","alt":"Australopithecus afarensis (Lucy): Réplica de esqueleto parcial e painel explicativo em vitrine."},{"file":"visita-evolucao-humana.jpg","title":"Evolução humana — série craniana","text":"Painel comparativo com réplicas de crânios de hominídeos e hominíneos em escala temporal, ilustrando a variação morfológica e o aumento do volume craniano de Proconsul africanus e Sahelanthropus tchadensis até o gênero Homo.","alt":"Evolução humana: Vitrine com réplicas de crânios e linha do tempo evolutiva."},{"file":"visita-diorama-artico.jpg","title":"Diorama do Ártico (urso-polar)","text":"Reconstituição cenográfica de ambiente polar ártico sobre bloco de gelo com exemplar taxidermizado de urso-polar (Ursus maritimus), ilustrando adaptações ao frio extremo.","alt":"Diorama do Ártico: Urso-polar em cenário glacial no museu."},{"file":"visita-diorama-rapina.jpg","title":"Diorama de montanha (aves de rapina)","text":"Reconstituição de encosta rochosa de altitude com exemplares taxidermizados de grandes aves de rapina em pose de pouso e abertura alar.","alt":"Diorama de montanha: Duas grandes aves de rapina sobre rochas."},{"file":"visita-diorama-montanha-1.jpg","title":"Diorama de fauna alpina e montanhosa","text":"Cenário de relevo escarpado representando mamíferos adaptados a regiões montanhosas, como íbex de grandes chifres curvos e camurças.","views":[{"label":"Vista 1","file":"visita-diorama-montanha-1.jpg","text":"Cenário de relevo escarpado representando mamíferos adaptados a regiões montanhosas, como íbex de grandes chifres curvos e camurças.","alt":"Diorama de fauna alpina e montanhosa, vista 1: Íbex e camurças em encosta rochosa."},{"label":"Vista 2","file":"visita-diorama-montanha-2.jpg","text":"Outro setor do diorama montanhoso, exibindo caprinos silvestres e ave de rapina empoleirada sobre as rochas.","alt":"Diorama de fauna alpina e montanhosa, vista 2: Caprinos e ave de rapina nas rochas."}],"alt":"Diorama de fauna alpina e montanhosa, vista 1: Íbex e camurças em encosta rochosa."},{"file":"visita-diorama-pandas.jpg","title":"Diorama de floresta de bambu (pandas-gigantes)","text":"Reconstituição de habitat asiático de bambuzais com exemplares de panda-gigante (Ailuropoda melanoleuca), espécie adaptada a uma dieta quase exclusiva de bambu.","alt":"Diorama de floresta de bambu: Dois pandas-gigantes entre ramos de bambu."},{"file":"visita-diorama-aves-australia.jpg","title":"Diorama australiano (psitacídeos e cacatuas)","text":"Reconstituição de vegetação árida australiana com exemplares de cacatuas e outros psitacídeos nativos, destacando a biodiversidade biogeográfica da Oceania.","alt":"Diorama australiano de aves: Cacatuas e psitacídeos empoleirados em galhos secos."},{"file":"visita-diorama-australia.jpg","title":"Diorama australiano (cangurus e Outback)","text":"Reconstituição cenográfica do ambiente árido australiano com marsupiais nativos (cangurus e wallabies) e representação de ocupação humana tradicional na região.","alt":"Diorama australiano: Cangurus e wallabies em cenário desértico."}]}]};
  var _4 = { tag: "Referências", title: "Fontes consultadas", items: ['INTERNATIONAL COMMISSION ON STRATIGRAPHY. <b>International chronostratigraphic chart</b>. [S. l.]: ICS, 2025. Disponível em: <a href="https://stratigraphy.org/chart/" rel="noopener" target="_blank">https://stratigraphy.org/chart/</a>. Acesso em: 16 out. 2026.', 'MARCHI, S. et al. Widespread mixing and burial of Earth’s Hadean crust by asteroid impacts. <b>Nature</b>, London, v. 511, p. 578–582, 2014. DOI: <a href="https://doi.org/10.1038/nature13539" rel="noopener" target="_blank">https://doi.org/10.1038/nature13539</a>. Disponível em: <a href="https://www.nature.com/articles/nature13539" rel="noopener" target="_blank">https://www.nature.com/articles/nature13539</a>. Acesso em: 16 out. 2026.', 'GAMALDIELEN, H. et al. Onset of the Earth’s hydrological cycle four billion years ago or earlier. <b>Nature Geoscience</b>, London, v. 17, p. 560–565, 2024. DOI: <a href="https://doi.org/10.1038/s41561-024-01450-0" rel="noopener" target="_blank">https://doi.org/10.1038/s41561-024-01450-0</a>. Disponível em: <a href="https://www.nature.com/articles/s41561-024-01450-0" rel="noopener" target="_blank">https://www.nature.com/articles/s41561-024-01450-0</a>. Acesso em: 16 out. 2026.', 'HARRISON, T. Mark. The Hadean Crust: Evidence from >4 Ga Zircons. <b>Annual Review of Earth and Planetary Sciences</b>, v. 37, n. 1, p. 479–505, 1 maio 2009. Disponível em: <a href="https://faculty.washington.edu/stn/ess_501/reading/Harrison_Hadean_Ann_Revs_09.pdf" rel="noopener" target="_blank">https://faculty.washington.edu/stn/ess_501/reading/Harrison_Hadean_Ann_Revs_09.pdf</a>. Acesso em: 16 out. 2026.', 'PHYSICAL conditions on the early Earth. <b>Philosophical Transactions of the Royal Society B: Biological Sciences</b>, London, 2006. Disponível em: <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC1664683/" rel="noopener" target="_blank">https://pmc.ncbi.nlm.nih.gov/articles/PMC1664683/</a>. Acesso em: 16 out. 2026.', 'INTERNATIONAL COMMISSION ON STRATIGRAPHY. <b>International chronostratigraphic chart</b>. [S. l.]: ICS, 2026. Disponível em: <a href="https://stratigraphy.org/chart/?language=pt-br" rel="noopener" target="_blank">https://stratigraphy.org/chart/?language=pt-br</a>. Acesso em: 16 out. 2026.', 'SMITHSONIAN INSTITUTION. <b>History of life on Earth</b>. Washington, D.C.: Smithsonian National Museum of Natural History, [s. d.]. Disponível em: <a href="https://naturalhistory.si.edu/education/teaching-resources/life-science/early-life-earth-animal-origins" rel="noopener" target="_blank">https://naturalhistory.si.edu/education/teaching-resources/life-science/early-life-earth-animal-origins</a>. Acesso em: 16 out. 2026.', 'SMITHSONIAN INSTITUTION. <b>Ocean through time</b>. Washington, D.C.: Smithsonian Ocean, [s. d.]. Disponível em: <a href="https://ocean.si.edu/through-time/ocean-through-time" rel="noopener" target="_blank">https://ocean.si.edu/through-time/ocean-through-time</a>. Acesso em: 16 out. 2026.', 'SMITHSONIAN INSTITUTION. <b>Natural history</b>. Washington, D.C.: Smithsonian Institution, [s. d.]. Disponível em: <a href="https://www.si.edu/explore/science/natural-history" rel="noopener" target="_blank">https://www.si.edu/explore/science/natural-history</a>. Acesso em: 16 out. 2026.', 'OSTRANDER, Chadlin M.; JOHNSON, Aleisha C.; ANBAR, Ariel D. Earth’s first redox revolution. <b>Annual Review of Earth and Planetary Sciences</b>, v. 49, p. 337–366, 2021. DOI: <a href="https://doi.org/10.1146/annurev-earth-072020-055249" rel="noopener" target="_blank">https://doi.org/10.1146/annurev-earth-072020-055249</a>. Disponível em: <a href="https://www.annualreviews.org/content/journals/10.1146/annurev-earth-072020-055249" rel="noopener" target="_blank">https://www.annualreviews.org/content/journals/10.1146/annurev-earth-072020-055249</a>. Acesso em: 16 out. 2026.', 'SCOTT, C. et al. Tracing the stepwise oxygenation of the Proterozoic ocean. <b>Nature</b>, v. 452, p. 456–459, 2008. DOI: <a href="https://doi.org/10.1038/nature06811" rel="noopener" target="_blank">https://doi.org/10.1038/nature06811</a>. Disponível em: <a href="https://www.nature.com/articles/nature06811" rel="noopener" target="_blank">https://www.nature.com/articles/nature06811</a>. Acesso em: 16 out. 2026.', 'SMITHSONIAN INSTITUTION. <b>Ediacaran community, Proterozoic Eon (2,500–542 million years ago)</b>. Washington, D.C.: Smithsonian Institution, 2011. Disponível em: <a href="https://ocean.si.edu/through-time/ancient-seas/ediacaran-community-proterozoic-eon-2500-542-million-years-ago" rel="noopener" target="_blank">https://ocean.si.edu/through-time/ancient-seas/ediacaran-community-proterozoic-eon-2500-542-million-years-ago</a>. Acesso em: 16 out. 2026.', 'CATLING, David C.; ZAHNLE, Kevin J. The Archean atmosphere. <b>Science Advances</b>, v. 6, n. 9, eaax1420, 2020. DOI: <a href="https://doi.org/10.1126/sciadv.aax1420" rel="noopener" target="_blank">https://doi.org/10.1126/sciadv.aax1420</a>. Disponível em: <a href="https://www.science.org/doi/10.1126/sciadv.aax1420" rel="noopener" target="_blank">https://www.science.org/doi/10.1126/sciadv.aax1420</a>. Acesso em: 16 out. 2026.', 'SMITHSONIAN INSTITUTION. <b>The Archean Eon (4,600–2,500 million years ago)</b>. Smithsonian Ocean, [s. d.]. Disponível em: <a href="https://ocean.si.edu/through-time/ancient-seas/archean-eon-4600-2500-million-years-ago" rel="noopener" target="_blank">https://ocean.si.edu/through-time/ancient-seas/archean-eon-4600-2500-million-years-ago</a>. Acesso em: 16 out. 2026.', 'SMITHSONIAN NATIONAL MUSEUM OF NATURAL HISTORY. <b>Early Life on Earth – Animal Origins</b>. Washington, D.C.: Smithsonian Institution, [s. d.]. Disponível em: <a href="https://naturalhistory.si.edu/education/teaching-resources/life-science/early-life-earth-animal-origins" rel="noopener" target="_blank">https://naturalhistory.si.edu/education/teaching-resources/life-science/early-life-earth-animal-origins</a>. Acesso em: 16 out. 2026.', 'INTERNATIONAL COMMISSION ON STRATIGRAPHY. <b>International Chronostratigraphic Chart</b>. [S. l.]: ICS, 2025. Disponível em: <a href="https://stratigraphy.org/chart/" rel="noopener" target="_blank">https://stratigraphy.org/chart/</a>. Acesso em: 16 out. 2026.', 'KENRICK, Paul; WELLMAN, Charles H.; SCHNEIDER, Harald; EDGECOMBE, Gregory D. A timeline for terrestrialization: consequences for the carbon cycle in the Palaeozoic. <b>Philosophical Transactions of the Royal Society B: Biological Sciences</b>, v. 367, n. 1588, p. 519–536, 2012. DOI: <a href="https://doi.org/10.1098/rstb.2011.0271" rel="noopener" target="_blank">https://doi.org/10.1098/rstb.2011.0271</a>.', 'MINTER, Nicholas J. et al. The invasion of the land in deep time: integrating Paleozoic records of paleobiology, ichnology, sedimentology, and geomorphology. <b>Integrative and Comparative Biology</b>, v. 62, n. 2, p. 297–331, 2022. DOI: <a href="https://doi.org/10.1093/icb/icac059" rel="noopener" target="_blank">https://doi.org/10.1093/icb/icac059</a>.', 'FIELD, Daniel J. et al. Late Cretaceous neornithine from Europe illuminates the origins of crown birds. <b>Nature</b>, v. 579, n. 7799, p. 397–401, 2020. DOI: <a href="https://doi.org/10.1038/s41586-020-2096-0" rel="noopener" target="_blank">https://doi.org/10.1038/s41586-020-2096-0</a>.', 'OSTERLOFF, Emily. <b>Pterosaurs: the truth about these ‘flying dinosaurs’</b>. London: Natural History Museum, [s. d.]. Disponível em: <a href="https://www.nhm.ac.uk/discover/the-truth-about-pterosaurs.html" rel="noopener" target="_blank">https://www.nhm.ac.uk/discover/the-truth-about-pterosaurs.html</a>.', 'NATIONAL PARK SERVICE. <b>Dinosaurs: fossils and paleontology</b>. Washington, D.C.: U.S. Department of the Interior, [s. d.]. Disponível em: <a href="https://www.nps.gov/subjects/fossils/dinosaurs.htm" rel="noopener" target="_blank">https://www.nps.gov/subjects/fossils/dinosaurs.htm</a>.', 'BRUSATTE, Stephen L. et al. The extinction of the dinosaurs. <b>Biological Reviews</b>, v. 90, n. 2, p. 628–642, 2015. DOI: <a href="https://doi.org/10.1111/brv.12128" rel="noopener" target="_blank">https://doi.org/10.1111/brv.12128</a>.', 'NATURAL HISTORY MUSEUM. <b>The Cretaceous Period: what was Earth like before dinosaurs went extinct?</b> London: Natural History Museum, [s. d.]. Disponível em: <a href="https://www.nhm.ac.uk/discover/the-cretaceous-period.html" rel="noopener" target="_blank">https://www.nhm.ac.uk/discover/the-cretaceous-period.html</a>.', 'OPENSTAX. <b>Introduction to Anthropology: 4.6 Origin of and classification of primates</b>. Houston: Rice University, 2021. Disponível em: <a href="https://openstax.org/books/introduction-anthropology/pages/4-6-origin-of-and-classification-of-primates" rel="noopener" target="_blank">https://openstax.org/books/introduction-anthropology/pages/4-6-origin-of-and-classification-of-primates</a>.', 'HEADS, Michael. Evolution and biogeography of primates: a new model based on molecular phylogenetics, vicariance and plate tectonics. <b>Zoologica Scripta</b>, v. 39, n. 2, p. 107–127, 2010. DOI: <a href="https://doi.org/10.1111/j.1463-6409.2009.00411.x" rel="noopener" target="_blank">https://doi.org/10.1111/j.1463-6409.2009.00411.x</a>.', 'ZACHOS, James C. et al. Trends, rhythms, and aberrations in global climate 65 Ma to present. <b>Science</b>, v. 292, n. 5517, p. 686–693, 2001. DOI: <a href="https://doi.org/10.1126/science.1059412" rel="noopener" target="_blank">https://doi.org/10.1126/science.1059412</a>.'] };
  var w = A(x(), 1);
  function ti({ slug: C }) {
    let c = E7.includes(C);
    return (0, w.jsxs)("nav", { className: "bc", "aria-label": "Você está em", children: [(0, w.jsx)("a", { href: "#index", children: "Início" }), (0, w.jsx)("span", { children: "/" }), c && (0, w.jsxs)(w.Fragment, { children: [(0, w.jsx)("a", { href: "#fanerozoico", children: "Fanerozóico" }), (0, w.jsx)("span", { children: "/" })] }), F1[C]] });
  }
  function ii({ slug: C }) {
    let [c, a] = K5[C], l = c - a;
    return (0, w.jsxs)("aside", { className: "rl", "aria-label": "Posição na história da Terra", children: [(0, w.jsx)("b", { children: "Linha do tempo" }), (0, w.jsxs)("div", { className: "rbar", children: [P5.map(([t, i, e]) => (0, w.jsx)("a", { href: "#" + t, style: { flex: i, background: e }, title: F1[t], children: F1[t] }, t)), (0, w.jsx)("u", { className: "mk", style: { "--s": (X3 - c) / X3 * 100 + "%", "--l": l / X3 * 100 + "%" } })] }), (0, w.jsxs)("p", { className: "rn", children: [F1[C], " = ", $5(l), " da história da Terra", (0, w.jsx)("br", {}), (0, w.jsx)("em", { children: "4,56 bi anos atrás → hoje" })] })] });
  }
  function k7({ label: C, value: c, wide: a }) {
    let l = typeof c == "number" ? F5(c) : null;
    return (0, w.jsxs)("div", { className: "fxc" + (a ? " w2" : ""), children: [(0, w.jsx)("small", { children: C }), (0, w.jsx)("b", { children: l ? l[0] : c }), l && (0, w.jsx)("em", { children: l[1] })] });
  }
  function CM({ href: C, current: c, children: a, ...l }) {
    return (0, w.jsx)("a", { href: C, className: c ? "on" : void 0, "aria-current": c ? "page" : void 0, ...l, children: a });
  }
  function ei({ slug: C, headings: c }) {
    let [a, l, t] = K5[C], i = a - l, e = E7.includes(C);
    return (0, w.jsxs)("aside", { className: "fx", "aria-label": "Fatos rápidos", children: [(0, w.jsxs)("div", { className: "fxg", children: [(0, w.jsx)(k7, { label: "Início", value: a }), (0, w.jsx)(k7, { label: "Fim", value: l }), (0, w.jsx)(k7, { label: "Duração", value: i }), (0, w.jsxs)("div", { className: "fxc", children: [(0, w.jsx)("small", { children: "Da Terra" }), (0, w.jsx)("b", { children: $5(i) }), (0, w.jsx)("em", { children: "da sua história" })] }), (0, w.jsx)(k7, { label: "Marco", value: t, wide: true })] }), (C === "fanerozoico" || e) && (0, w.jsxs)("nav", { className: "toc", "aria-label": "Eras do Fanerozóico", children: [(0, w.jsx)("b", { children: "Eras" }), E7.map((d) => (0, w.jsx)(CM, { href: "#" + d, current: d === C, children: F1[d] }, d))] }), c.length > 0 && (0, w.jsxs)("nav", { className: "toc", "aria-label": "Nesta página", children: [(0, w.jsx)("b", { children: "Nesta página" }), c.map((d) => (0, w.jsx)("a", { href: "#" + d.id, "data-t": d.id, children: d.text }, d.id))] })] });
  }
  var Q7 = A(u2(), 1), $1 = A(x(), 1);
  function di({ item: C, onClose: c, onView: a }) {
    let l = (0, Q7.useRef)(null);
    return (0, Q7.useEffect)(() => {
      let i = l.current;
      C && !i.open && i.showModal?.(), !C && i.open && i.close();
    }, [C]), (0, $1.jsxs)("dialog", { className: "lb", ref: l, "aria-label": "Imagem ampliada", onClose: c, onClick: (i) => {
      i.target === l.current && l.current.close();
    }, children: [(0, $1.jsx)("button", { type: "button", "aria-label": "Fechar", onClick: () => l.current.close(), children: "✕" }), (0, $1.jsx)("img", { src: C?.src, alt: C?.alt || "" }), (0, $1.jsx)("div", { className: "lb-cap", children: C && (0, $1.jsxs)($1.Fragment, { children: [(0, $1.jsx)("h3", { children: C.title }), C.views && (0, $1.jsx)("div", { className: "gal-views lb-views", role: "group", "aria-label": "Alternar vista", children: C.views.map((i, e) => (0, $1.jsx)("button", { type: "button", "aria-pressed": e === C.current, onClick: () => a(e), children: i.label }, i.file)) }), (0, $1.jsx)("p", { children: C.text }), C.link && (0, $1.jsx)("a", { className: "gal-link", href: "#" + C.link.target, onClick: (i) => { i.preventDefault(); l.current.close(); document.getElementById(C.link.target)?.scrollIntoView({ behavior: "smooth" }); }, children: C.link.label }), C.source && (0, $1.jsx)("p", { className: "lb-src", children: C.source })] }) })] });
  }
  var G7 = A(u2(), 1);
  var v1 = A(x(), 1), a6 = 1e3, H7 = 420;
  function S0({ slug: C, tag: c, title: a, age: l, enter: t = "rise", stage: i = false, edge: e = [520, 380], children: d }) {
    let f = (0, G7.useRef)(null);
    Y7(f), (0, G7.useLayoutEffect)(() => {
      let h = f.current;
      if (!h) return;
      let u = (i === true ? 700 : i || 700) / a6, g = () => {
        let v = h.clientWidth, n = h.clientHeight, p = Math.max(v, n * a6 / H7), s = i ? Math.min(0, Math.max(v - p, v * 0.58 - u * p)) : v - p, r = s + (e[0] + e[1]) / 2 * p / a6, y = -Math.atan((e[0] - e[1]) / H7) * (180 / Math.PI);
        h.style.setProperty("--sw", p + "px"), h.style.setProperty("--st", (n - p * H7 / a6) / 2 + "px"), h.style.setProperty("--sl", s + "px"), h.style.setProperty("--ex", r + "px"), h.style.setProperty("--sk", y + "deg"), h.dataset.band = r < v * 0.08 || r > v * 0.97 ? "off" : "on";
      };
      g();
      let L = new ResizeObserver(g);
      return L.observe(h), () => L.disconnect();
    }, [i, e[0], e[1]]);
    let M = 0, o = a.split(" ").map((h, u) => (0, v1.jsx)("span", { className: "hx-w", children: [...h].map((g) => {
      let L = M++;
      return (0, v1.jsx)("i", { "aria-hidden": "true", style: { "--i": L }, children: g }, L);
    }) }, u)), z = `hero hx hx-${C}${a.length > 10 ? " hx-long" : ""}`;
    return (0, v1.jsxs)("div", { ref: f, className: z, "data-enter": t, "data-stage": i || void 0, style: { "--ac": S7[C] }, children: [i ? (0, v1.jsx)("div", { className: "hx-stage", "aria-hidden": "true", children: d }) : (0, v1.jsx)("svg", { className: "hx-art", viewBox: `0 0 ${a6} ${H7}`, preserveAspectRatio: "xMaxYMid slice", "aria-hidden": "true", focusable: "false", children: d }), (0, v1.jsxs)("div", { className: "hx-cut", "aria-hidden": "true", children: [(0, v1.jsx)("i", {}), (0, v1.jsx)("i", {}), (0, v1.jsx)("i", {})] }), (0, v1.jsxs)("div", { className: "hx-copy", children: [(0, v1.jsx)("span", { className: "tag", children: c }), (0, v1.jsx)("h1", { "aria-label": a, children: o }), l && (0, v1.jsx)("div", { className: "age", children: l })] })] });
  }
  var c1 = A(x(), 1), E0 = "#0b0814", cM = { stroke: E0, strokeWidth: 6, strokeLinejoin: "round", strokeLinecap: "round" }, yp = { ...cM, strokeWidth: 4 }, aM = ({ i: C = 0, fx: c, fy: a, fr: l, fs: t }) => {
    let i = { "--i": C };
    return c != null && (i["--fx"] = c + "px"), a != null && (i["--fy"] = a + "px"), l != null && (i["--fr"] = l + "deg"), t != null && (i["--fs"] = t), i;
  };
  var z1 = ({ d: C = 0, children: c, ...a }) => (0, c1.jsx)("div", { className: "ly hly", style: { "--d": C }, children: (0, c1.jsx)("div", { className: "en hly", style: aM(a), children: c }) }), h2 = ({ id: C, color: c = "#fff", o: a = 0.25, r: l = 2.4, gap: t = 14 }) => (0, c1.jsx)("pattern", { id: C, width: t, height: t, patternUnits: "userSpaceOnUse", patternTransform: "rotate(30)", children: (0, c1.jsx)("circle", { cx: t / 2, cy: t / 2, r: l, fill: c, opacity: a }) });
  var fi = (C, c, a) => ({ left: C / 10 + "%", top: c / 4.2 + "%", width: a / 10 + "%" }), V = ({ src: C, x: c, y: a, w: l, rot: t = 0, d: i = 0, cls: e = "", imgCls: d, flip: f, style: M, ...o }) => (0, c1.jsx)(z1, { d: i, ...o, children: (0, c1.jsx)("div", { className: "pic " + e, style: { ...fi(c, a, l), ...M }, children: (0, c1.jsx)("img", { className: d, src: C, alt: "", draggable: "false", decoding: "async", style: { transform: `${f ? "scaleX(-1) " : ""}rotate(${t}deg)` } }) }) }), B7 = ({ src: C, x: c, y: a, w: l, dx: t, h: i, g: e, t: d, dl: f, d: M = 20, rot: o = 0 }) => (0, c1.jsx)(z1, { d: M, i: 9, children: (0, c1.jsx)("div", { className: "pic bomb", style: { ...fi(c, a, l), "--dx": t + "px", "--h": i + "px", "--g": e + "px", "--t": d + "s", "--dl": f + "s" }, children: (0, c1.jsx)("div", { className: "bomb-y", children: (0, c1.jsx)("img", { className: "m-tumble", src: C, alt: "", draggable: "false", style: { "--r0": o + "deg", "--t": d * 0.8 + "s" } }) }) }) }), H1 = ({ children: C, d: c = 0, defs: a, ...l }) => (0, c1.jsx)(z1, { d: c, ...l, children: (0, c1.jsxs)("svg", { className: "hx-fx", viewBox: "0 0 1000 420", "aria-hidden": "true", focusable: "false", overflow: "visible", children: [a, C] }) }), b2 = ({ x: C, y: c, to: a, children: l, w: t = 90, color: i = "var(--ac)" }) => (0, c1.jsxs)("g", { className: "hx-hud", children: [a && (0, c1.jsxs)(c1.Fragment, { children: [(0, c1.jsx)("path", { d: `M${C + 6} ${c + 22}L${a[0]} ${a[1]}`, stroke: "#fff", strokeWidth: "2", strokeDasharray: "4 4", fill: "none" }), (0, c1.jsx)("circle", { cx: a[0], cy: a[1], r: "4", fill: i, stroke: E0, strokeWidth: "2" })] }), (0, c1.jsxs)("g", { transform: `translate(${C} ${c})`, children: [(0, c1.jsx)("polygon", { points: `6,0 ${t},0 ${t - 8},24 -2,24`, fill: E0, stroke: "#fff", strokeWidth: "2" }), (0, c1.jsx)("polygon", { points: "6,0 14,0 6,24 -2,24", fill: i }), (0, c1.jsx)("text", { x: t / 2 + 6, y: "17", textAnchor: "middle", className: "hx-t", fontSize: "13", fill: "#fff", children: l })] })] });
  var Mi = 'assets/svg/ilustracoes/vulcao.svg';
  var pi = 'assets/svg/ilustracoes/cristais.svg';
  var Y0 = 'assets/svg/ilustracoes/rocha-escura-1.svg';
  var ni = 'assets/svg/ilustracoes/rocha-escura-2.svg';
  var hi = 'assets/svg/ilustracoes/rocha-laranja.svg';
  var oi = 'assets/svg/ilustracoes/rochas-pequenas.svg';
  var ui = 'assets/svg/ilustracoes/rocha-escura-3.svg';
  var si = 'assets/svg/ilustracoes/rochedo.svg';
  var zi = 'assets/svg/ilustracoes/rocha-escura-4.svg';
  var k = A(x(), 1), I1 = [684, 196], hM = Array.from({ length: 16 }, (C, c) => [I1[0] - 34 + c * 37 % 70, I1[1] - 6 + c * 11 % 24, 1.6 + c % 4 * 0.7, 3 + c % 5 * 0.8, -(c * 0.45), 70 + c % 4 * 30]);
  function U0() {
    return (0, k.jsxs)(k.Fragment, { children: [(0, k.jsx)(z1, { d: 0, children: (0, k.jsxs)("svg", { className: "hx-svgbg", viewBox: "0 0 1000 420", preserveAspectRatio: "none", "aria-hidden": "true", children: [(0, k.jsx)("defs", { children: (0, k.jsx)(h2, { id: "h-had", color: "#ff8a1f", o: ".3" }) }), (0, k.jsx)("rect", { width: "1000", height: "420", fill: "#1f0407" }), (0, k.jsx)("path", { d: "M520 0H1000V420H360Z", fill: "#5a0610" }), (0, k.jsx)("path", { d: "M520 0H1000V420H360Z", fill: "url(#h-had)" }), (0, k.jsx)("g", { className: "m-spin", style: { transformOrigin: `${I1[0]}px ${I1[1]}px`, "--s": "120s" }, stroke: "#ff3b30", strokeWidth: "5", opacity: ".38", children: Array.from({ length: 18 }, (C, c) => {
      let a = c * Math.PI / 9;
      return (0, k.jsx)("path", { d: `M${I1[0] + Math.cos(a) * 120} ${I1[1] + Math.sin(a) * 120}L${I1[0] + Math.cos(a) * 760} ${I1[1] + Math.sin(a) * 760}` }, c);
    }) })] }) }), (0, k.jsx)(V, { src: Mi, x: 460, y: 92, w: 640, d: 9, i: 0, fy: 70, imgCls: "fade-lt" }), (0, k.jsxs)(H1, { d: 12, i: 1, defs: (0, k.jsxs)("radialGradient", { id: "glow", cx: ".5", cy: ".5", r: ".5", children: [(0, k.jsx)("stop", { offset: "0", stopColor: "#fff3c4", stopOpacity: ".95" }), (0, k.jsx)("stop", { offset: ".35", stopColor: "#ff8a1f", stopOpacity: ".55" }), (0, k.jsx)("stop", { offset: "1", stopColor: "#ff3b30", stopOpacity: "0" })] }), children: [(0, k.jsx)("circle", { className: "m-glow", cx: I1[0], cy: I1[1] + 6, r: "92", fill: "url(#glow)", style: { mixBlendMode: "screen" } }), hM.map(([C, c, a, l, t, i], e) => (0, k.jsx)("circle", { className: "m-rise", cx: C, cy: c, r: a, fill: e % 3 ? "#ffd23f" : "#ff8a1f", style: { "--rise": i + "px", "--t": l + "s", animationDelay: t + "s" } }, e))] }), (0, k.jsx)(V, { src: ni, x: 592, y: 58, w: 62, rot: 16, d: 24, i: 2, fy: -130, fr: -40, cls: "m-float" }), (0, k.jsx)(V, { src: Y0, x: 918, y: 92, w: 80, rot: -12, d: 30, i: 3, fy: -140, fr: 50, cls: "m-float slow" }), (0, k.jsx)(B7, { src: ui, x: I1[0] - 17, y: I1[1] - 18, w: 34, dx: -120, h: -150, g: 190, t: 5.2, dl: 0, rot: 20 }), (0, k.jsx)(B7, { src: hi, x: I1[0] - 13, y: I1[1] - 18, w: 26, dx: 105, h: -175, g: 200, t: 6.4, dl: -2.1, rot: -30 }), (0, k.jsx)(B7, { src: Y0, x: I1[0] - 20, y: I1[1] - 18, w: 40, dx: 45, h: -130, g: 170, t: 4.6, dl: -3.4, rot: 10 }), (0, k.jsx)(V, { src: oi, x: 640, y: 352, w: 172, d: 30, i: 5, fy: 60 }), (0, k.jsx)(V, { src: zi, x: 498, y: 310, w: 218, rot: -2, d: 46, i: 6, fy: 80 }), (0, k.jsx)(V, { src: si, x: 868, y: 286, w: 178, rot: 3, d: 40, i: 7, fy: 80 }), (0, k.jsx)(z1, { d: 54, i: 8, fs: 0.2, children: (0, k.jsx)("div", { className: "pic crystal-glow", style: { left: "56%", top: "53%", width: "15%" } }) }), (0, k.jsx)(V, { src: pi, x: 604, y: 234, w: 120, d: 54, i: 8, fs: 0.2, cls: "m-pop" })] });
  }
  var ri = "assets/cenas/rochas-agua.webp";
  var M1 = A(x(), 1);
  function k0() {
    return (0, M1.jsxs)(M1.Fragment, { children: [(0, M1.jsx)(z1, { d: 0, children: (0, M1.jsxs)("svg", { className: "hx-svgbg", viewBox: "0 0 1000 420", preserveAspectRatio: "none", "aria-hidden": "true", children: [(0, M1.jsxs)("defs", { children: [(0, M1.jsx)(h2, { id: "h-arq", color: "#ffd23f", o: ".32" }), (0, M1.jsxs)("radialGradient", { id: "g-arq", cx: ".72", cy: ".25", r: ".8", children: [(0, M1.jsx)("stop", { offset: "0", stopColor: "#ffb347" }), (0, M1.jsx)("stop", { offset: "1", stopColor: "#7a4a06" })] })] }), (0, M1.jsx)("rect", { width: "1000", height: "420", fill: "#06212b" }), (0, M1.jsx)("path", { d: "M470 0H1000V420H330Z", fill: "url(#g-arq)" }), (0, M1.jsx)("path", { d: "M470 0H1000V420H330Z", fill: "url(#h-arq)" }), (0, M1.jsx)("g", { className: "m-spin", style: { transformOrigin: "790px 150px", "--s": "140s" }, stroke: "#ffe27a", strokeWidth: "5", opacity: ".28", children: Array.from({ length: 16 }, (C, c) => {
      let a = c * Math.PI / 8;
      return (0, M1.jsx)("path", { d: `M${790 + Math.cos(a) * 90} ${150 + Math.sin(a) * 90}L${790 + Math.cos(a) * 700} ${150 + Math.sin(a) * 700}` }, c);
    }) })] }) }), (0, M1.jsx)(V, { src: ri, x: 540, y: 170, w: 462, d: 14, i: 0, fy: 70 }), (0, M1.jsxs)(H1, { d: 10, i: 10, fy: -30, children: [(0, M1.jsx)(b2, { x: 560, y: 126, to: [740, 300], w: 166, children: "OCEANO PRIMITIVO" }), (0, M1.jsx)(b2, { x: 780, y: 96, to: [850, 214], w: 146, children: "ESTROMATÓLITOS" })] })] });
  }
  var mi = 'assets/svg/ilustracoes/tapete-microbiano-3.svg';
  var bi = 'assets/svg/ilustracoes/tapete-microbiano-1.svg';
  var gi = 'assets/svg/ilustracoes/tapete-microbiano-2.svg';
  var Li = 'assets/svg/ilustracoes/colonia-verde.svg';
  var Ni = 'assets/svg/ilustracoes/alga-verde.svg';
  var yi = 'assets/svg/ilustracoes/planta-amarela.svg';
  var Ai = 'assets/svg/ilustracoes/bolhas.svg';
  var ji = 'assets/svg/ilustracoes/bolha-azulada.svg';
  var Q0 = 'assets/svg/ilustracoes/bolha-grande.svg';
  var Di = 'assets/svg/ilustracoes/bolha-clara.svg';
  var Ii = 'assets/svg/ilustracoes/bolha-contorno.svg';
  var Zi = "assets/cenas/criatura-ediacara.webp";
  var q = A(x(), 1), DM = [[ji, 560, 280, 34, 150, 6, 0], [Q0, 668, 274, 24, 140, 7.5, -2], [Di, 730, 264, 30, 150, 6.5, -3.2], [Ii, 812, 292, 22, 120, 5.5, -1], [Q0, 905, 250, 26, 130, 8, -4.5]];
  function H0() {
    return (0, q.jsxs)(q.Fragment, { children: [(0, q.jsx)(z1, { d: 0, children: (0, q.jsxs)("svg", { className: "hx-svgbg", viewBox: "0 0 1000 420", preserveAspectRatio: "none", "aria-hidden": "true", children: [(0, q.jsxs)("defs", { children: [(0, q.jsx)(h2, { id: "h-pro", color: "#a3f20d", o: ".3" }), (0, q.jsxs)("radialGradient", { id: "g-pro", cx: ".72", cy: ".12", r: ".95", children: [(0, q.jsx)("stop", { offset: "0", stopColor: "#3fd0c4" }), (0, q.jsx)("stop", { offset: ".55", stopColor: "#127a86" }), (0, q.jsx)("stop", { offset: "1", stopColor: "#06364a" })] })] }), (0, q.jsx)("rect", { width: "1000", height: "420", fill: "#04212e" }), (0, q.jsx)("path", { d: "M470 0H1000V420H330Z", fill: "url(#g-pro)" }), (0, q.jsx)("path", { d: "M470 0H1000V420H330Z", fill: "url(#h-pro)" }), (0, q.jsx)("g", { fill: "#d8fff3", children: [[560, 40], [690, 60], [820, 30], [930, 70]].map(([C, c], a) => (0, q.jsx)("polygon", { className: "m-glow", style: { animationDelay: -a * 0.7 + "s", animationDuration: 3.4 + a * 0.5 + "s" }, opacity: ".1", points: `${C},0 ${C + c},0 ${C + c * 2.2 - 60},420 ${C - 90},420` }, a)) })] }) }), (0, q.jsx)(V, { src: mi, x: 466, y: 296, w: 480, d: 14, i: 1, fy: 50 }), (0, q.jsx)(V, { src: bi, x: 700, y: 316, w: 330, d: 24, i: 2, fy: 50 }), (0, q.jsx)(V, { src: gi, x: 560, y: 338, w: 250, d: 30, i: 2, fy: 50 }), (0, q.jsx)(V, { src: Li, x: 520, y: 250, w: 185, d: 38, i: 3, fy: 70 }), (0, q.jsx)(V, { src: Ni, x: 652, y: 224, w: 92, d: 44, i: 4, fy: 70, cls: "m-sway", style: { "--t": "3.8s" } }), (0, q.jsx)(V, { src: yi, x: 888, y: 250, w: 84, d: 44, i: 4, fy: 70, cls: "m-sway", style: { "--t": "3.2s" } }), (0, q.jsx)(V, { src: Zi, x: 750, y: 278, w: 184, d: 48, i: 5, fy: 60, cls: "m-breathe" }), (0, q.jsx)(V, { src: Ai, x: 586, y: 224, w: 62, d: 50, i: 8, cls: "m-rise", style: { "--rise": "170px", "--t": "9s", animationDelay: "-3s" } }), DM.map(([C, c, a, l, t, i, e], d) => (0, q.jsx)(V, { src: C, x: c, y: a, w: l, d: 52, i: 9, cls: "m-rise", style: { "--rise": t + "px", "--t": i + "s", animationDelay: e + "s" } }, d)), (0, q.jsx)(H1, { d: 10, i: 10, fy: -30, children: (0, q.jsx)(b2, { x: 790, y: 196, to: [836, 306], w: 150, children: "DICKINSONIA" }) })] });
  }
  var Ti = "assets/cenas/arvore.webp";
  var j1 = A(x(), 1), xi = 12, vi = 372;
  function G0() {
    return (0, j1.jsxs)(j1.Fragment, { children: [(0, j1.jsx)(z1, { d: 0, children: (0, j1.jsxs)("svg", { className: "hx-svgbg", viewBox: "0 0 1000 420", preserveAspectRatio: "none", "aria-hidden": "true", children: [(0, j1.jsx)("defs", { children: (0, j1.jsx)(h2, { id: "h-fan", color: "#9be7ff", o: ".3" }) }), (0, j1.jsx)("rect", { width: "1000", height: "420", fill: "#06163f" }), (0, j1.jsx)("path", { d: "M520 0H1000V420H400Z", fill: "#0b3a9a" }), (0, j1.jsx)("path", { d: "M520 0H1000V420H400Z", fill: "url(#h-fan)" }), (0, j1.jsx)("path", { d: "M430 392Q640 366 1000 380V420H400Z", fill: "#082a73" }), (0, j1.jsx)("path", { d: "M430 392Q640 366 1000 380", fill: "none", stroke: "#2f9bff", strokeWidth: "3", opacity: ".55" })] }) }), (0, j1.jsx)(H1, { d: xi, i: 0, children: (0, j1.jsx)("ellipse", { cx: "790", cy: vi + 3, rx: "185", ry: "10", fill: "#020a22", opacity: ".5" }) }), (0, j1.jsx)(V, { src: Ti, x: 598, y: vi - 316, w: 386, d: xi, i: 0, fy: 70, cls: "m-breathe" })] });
  }
  var D3 = A(x(), 1), wi = (C, c, a) => ({ left: C / 10 + "%", top: c / 4.2 + "%", width: a / 10 + "%" });
  function q4({ src: C, ratio: c, x: a = -30, w: l = 1060, y: t = 0, start: i = 0, t: e = 44, d = 6, children: f }) {
    let M = l / c, o = Math.max(0, (M - (420 - t)) / M * 100);
    return (0, D3.jsx)(z1, { d, i: 0, fx: 0, fy: 0, fr: 0, fs: 1.07, children: (0, D3.jsxs)("div", { className: "pic m-pan photo", style: { ...wi(a, t, l), "--pan0": i + "%", "--pan": o.toFixed(2) + "%", "--pt": e + "s" }, children: [(0, D3.jsx)("img", { src: C, alt: "", draggable: "false", decoding: "async", fetchPriority: "high" }), f] }) });
  }
  var Oi = ({ left: C, top: c, size: a = 11 }) => (0, D3.jsx)("span", { className: "photo-glow", style: { left: C + "%", top: c + "%", width: a + "%" } }), l6 = ({ x: C, y: c, w: a, rise: l = 130, t = 6, dl: i = 0, d: e = 30 }) => (0, D3.jsx)(z1, { d: e, i: 3, children: (0, D3.jsx)("div", { className: "pic m-rise photo-bubble", style: { ...wi(C, c, a), "--rise": l + "px", "--t": t + "s", animationDelay: i + "s" } }) });
  var Si = "assets/cenas/cena-vida-marinha.webp";
  var o2 = A(x(), 1);
  function B0() {
    return (0, o2.jsxs)(o2.Fragment, { children: [(0, o2.jsx)(q4, { src: Si, ratio: 768 / 404, y: -70, t: 36 }), (0, o2.jsx)(l6, { x: 640, y: 330, w: 11, rise: 150, t: 7, dl: 0 }), (0, o2.jsx)(l6, { x: 702, y: 346, w: 7, rise: 120, t: 5.5, dl: -2.4 }), (0, o2.jsx)(l6, { x: 812, y: 322, w: 9, rise: 140, t: 6.5, dl: -4 }), (0, o2.jsx)(l6, { x: 900, y: 350, w: 6, rise: 110, t: 5, dl: -1.2 }), (0, o2.jsx)(H1, { d: 10, i: 4, fy: -30, children: (0, o2.jsx)(b2, { x: 790, y: 300, w: 176, children: "VIDA MARINHA" }) })] });
  }
  var Ei = "assets/cenas/cena-mesozoico.webp";
  var K2 = A(x(), 1);
  function R0() {
    return (0, K2.jsxs)(K2.Fragment, { children: [(0, K2.jsx)(q4, { src: Ei, ratio: 601 / 469, y: 0, start: 20.3, t: 46, children: (0, K2.jsx)(Oi, { left: 58.2, top: 33.7, size: 12 }) }), (0, K2.jsx)(H1, { d: 10, i: 4, fy: -30, children: (0, K2.jsx)(b2, { x: 770, y: 296, w: 196, children: "FIM DA ERA · 66 MA" }) })] });
  }
  var Yi = "assets/cenas/cena-cenozoico.webp";
  var I3 = A(x(), 1);
  function _0() {
    return (0, I3.jsxs)(I3.Fragment, { children: [(0, I3.jsx)(q4, { src: Yi, ratio: 800 / 510, y: 0, start: 18, t: 40 }), (0, I3.jsx)(H1, { d: 10, i: 4, fy: -30, children: (0, I3.jsx)(b2, { x: 760, y: 296, w: 206, children: "MAMÍFEROS E AVES" }) })] });
  }
  var Ui = "assets/cenas/icone-camera.webp";
  var C2 = A(x(), 1);
  function q0() {
    return (0, C2.jsxs)(C2.Fragment, { children: [(0, C2.jsx)(z1, { d: 0, children: (0, C2.jsxs)("svg", { className: "hx-svgbg", viewBox: "0 0 1000 420", preserveAspectRatio: "none", "aria-hidden": "true", children: [(0, C2.jsx)("defs", { children: (0, C2.jsx)(h2, { id: "h-gal", color: "#c4a1ff", o: ".3" }) }), (0, C2.jsx)("rect", { width: "1000", height: "420", fill: "#1d0640" }), (0, C2.jsx)("path", { d: "M520 0H1000V420H380Z", fill: "#4c1d95" }), (0, C2.jsx)("path", { d: "M520 0H1000V420H380Z", fill: "url(#h-gal)" })] }) }), (0, C2.jsx)(V, { src: Ui, x: 610, y: 84, w: 360, d: 16, i: 0, fy: 70, cls: "m-float slow" })] });
  }
  var ki = "assets/cenas/icone-caderno.webp";
  var Qi = "assets/cenas/icone-caneta.webp";
  var G1 = A(x(), 1);
  function J0() {
    return (0, G1.jsxs)(G1.Fragment, { children: [(0, G1.jsx)(z1, { d: 0, children: (0, G1.jsxs)("svg", { className: "hx-svgbg", viewBox: "0 0 1000 420", preserveAspectRatio: "none", "aria-hidden": "true", children: [(0, G1.jsx)("defs", { children: (0, G1.jsx)(h2, { id: "h-ref", color: "#ff9ccf", o: ".3" }) }), (0, G1.jsx)("rect", { width: "1000", height: "420", fill: "#3b0a2a" }), (0, G1.jsx)("path", { d: "M520 0H1000V420H380Z", fill: "#a3174f" }), (0, G1.jsx)("path", { d: "M520 0H1000V420H380Z", fill: "url(#h-ref)" })] }) }), (0, G1.jsx)(V, { src: ki, x: 612, y: 78, w: 272, d: 14, i: 0, fy: 70, cls: "m-float slow" }), (0, G1.jsx)(V, { src: Qi, x: 896, y: 128, w: 72, d: 30, i: 1, fy: 70, cls: "m-float" })] });
  }
  var q7 = A(u2(), 1);
  var D = A(x(), 1), SM = [["hadeano", 560, "var(--c1)", "Hadeano", "4,56 a 4 bilhões"], ["arqueano", 1500, "var(--c2)", "Arqueano", "4 a 2,5 bilhões"], ["proterozoico", 1961.2, "var(--c3)", "Proterozóico", "2,5 bilhões a 538,8 milhões"], ["fanerozoico", 538.8, "var(--c4)", "Fanerozóico", "538,8 milhões ao presente"]], EM = 4560, _7 = 215, Hi = 2 * Math.PI * _7, J4 = (C, c) => {
    let a = c * Math.PI / 180;
    return (C * Math.sin(a)).toFixed(1) + " " + (-C * Math.cos(a)).toFixed(1);
  };
  function UM() {
    let C = 0, c = SM.map(([a, l, t, i, e], d) => {
      let f = l / EM, M = C, o = C + f * 360, z = (M + o) / 2, h = z > 90 && z < 270, u = h ? _7 + 9 : _7 - 9, g = o - M > 180 ? 1 : 0, L = h ? `M${J4(u, o - 2)}A${u} ${u} 0 ${g} 0 ${J4(u, M + 2)}` : `M${J4(u, M + 2)}A${u} ${u} 0 ${g} 1 ${J4(u, o - 2)}`, v = u * (o - M - 4) * Math.PI / 180, n = Math.min(22, v / (i.length * 0.8));
      return C = o, (0, D.jsxs)("a", { className: "nh-arc", href: "#" + a, "aria-label": `${i}: ${e} de anos`, children: [(0, D.jsx)("circle", { r: _7, style: { stroke: t }, strokeDasharray: `${(f * Hi - 7).toFixed(1)} ${Hi.toFixed(1)}`, transform: `rotate(${M - 89})` }), (0, D.jsx)("path", { id: "nha" + d, d: L, fill: "none" }), (0, D.jsx)("text", { style: { fontSize: n.toFixed(1) + "px", letterSpacing: (n * 0.13).toFixed(1) + "px" }, children: (0, D.jsx)("textPath", { href: "#nha" + d, startOffset: "50%", textAnchor: "middle", children: i.toUpperCase() }) })] }, a);
    });
    return (0, D.jsxs)("svg", { className: "nh-dial", viewBox: "-300 -300 600 600", role: "group", "aria-label": "Relógio geológico: os 4,56 bilhões de anos da Terra divididos em quatro éons", children: [(0, D.jsx)("circle", { className: "nh-ring", r: "176" }), (0, D.jsx)("circle", { className: "nh-ring", r: "140" }), c, (0, D.jsx)("text", { className: "nh-n", y: "30", textAnchor: "middle", children: "4,56" }), (0, D.jsx)("text", { className: "nh-u", y: "62", textAnchor: "middle", children: "BILHÕES DE ANOS" })] });
  }
  var kM = "cubic-bezier(.16,1,.3,1)";
  function QM(C, c) {
    (0, q7.useEffect)(() => {
      if (c) return;
      let a = C.current, l = [], t = (o) => [...a.querySelectorAll(o)], i = (o, z, { delay: h = 0, stagger: u = 0, ...g } = {}) => o.forEach((L, v) => {
        l.push(L.animate([z, {}], { fill: "backwards", easing: kM, duration: 900, ...g, delay: h + v * u }));
      });
      i(t(".nh-wipe i"), { transform: "scaleY(1) skewX(-14deg)" }, { duration: 800, stagger: 70, easing: "cubic-bezier(.76,0,.24,1)" }), i(t(".nh-cut"), { transform: "translateX(-105%)" }, { delay: 250, duration: 1100 }), i(t(".nh-arc circle"), { strokeDashoffset: 1400 }, { delay: 450, duration: 1400, stagger: 140, easing: "cubic-bezier(.65,0,.35,1)" }), i(t(".nh-dial"), { transform: "scale(.7) rotate(-70deg)" }, { delay: 350, duration: 1700 }), i(t(".nh-arc text"), { opacity: 0 }, { delay: 1300, duration: 500, stagger: 100, easing: "linear" }), i(t(".nh-ban b"), { transform: "translateX(-110%)" }, { delay: 700 }), i(t(".nh-big i"), { transform: "translateY(118%)" }, { delay: 850, duration: 1e3, stagger: 70 }), i(t(".nh-ghost"), { opacity: 0, transform: "translateX(-80px)" }, { delay: 1e3, duration: 1400 }), i(t(".nh-bl"), { transform: "translateX(130%)" }, { delay: 900, duration: 1100, stagger: 100 }), i(t(".nh-meta,.sub,.nh-cta"), { opacity: 0, transform: "translateY(26px)" }, { delay: 1300, duration: 750, stagger: 120 });
      let e = a.querySelector(".nh-n"), d = performance.now() + 600, f, M = (o) => {
        let z = Math.min(1, Math.max(0, (o - d) / 1800)), h = 4.56 * (1 - Math.pow(1 - z, 2));
        e.textContent = h.toFixed(2).replace(".", ","), z < 1 && (f = requestAnimationFrame(M));
      };
      return f = requestAnimationFrame(M), () => {
        l.forEach((o) => o.cancel()), cancelAnimationFrame(f), e.textContent = "4,56";
      };
    }, [C, c]);
  }
  var R7 = ({ depth: C, className: c, decorative: a = true, children: l }) => (0, D.jsx)("div", { className: "nh-l " + c, style: { "--d": C }, "aria-hidden": a ? true : void 0, children: l });
  function W0() {
    let C = (0, q7.useRef)(null), c = B4();
    return Y7(C), QM(C, c), (0, D.jsxs)("div", { className: "hero nh", id: "nh", ref: C, children: [(0, D.jsx)("div", { className: "nh-bg", "aria-hidden": "true" }), (0, D.jsx)(R7, { depth: 26, className: "nh-dialw", decorative: false, children: (0, D.jsx)(UM, {}) }), (0, D.jsxs)(R7, { depth: 48, className: "nh-bw", children: [(0, D.jsx)("i", { className: "nh-bl b1" }), (0, D.jsx)("i", { className: "nh-bl b2" }), (0, D.jsx)("i", { className: "nh-bl b3" })] }), (0, D.jsx)(R7, { depth: 6, className: "nh-cutw", children: (0, D.jsx)("div", { className: "nh-cut" }) }), (0, D.jsx)(R7, { depth: -12, className: "nh-gw", children: (0, D.jsx)("span", { className: "nh-ghost", children: "TERRA" }) }), (0, D.jsxs)("div", { className: "nh-c", children: [(0, D.jsx)("span", { className: "nh-meta", children: "Tempo geológico" }), (0, D.jsxs)("div", { className: "nh-h", role: "heading", "aria-level": "1", "aria-label": "A história geológica da Terra", children: [(0, D.jsx)("span", { className: "nh-ban", "aria-hidden": "true", children: (0, D.jsx)("b", { children: "A história geológica da" }) }), (0, D.jsx)("span", { className: "nh-big", "aria-hidden": "true", children: [..."TERRA"].map((a, l) => (0, D.jsx)("span", { className: "nh-m", children: (0, D.jsx)("i", { children: a }) }, l)) })] }), (0, D.jsx)("p", { className: "sub", children: c6.sub }), (0, D.jsxs)("a", { className: "nh-cta", href: "#hadeano", children: [c6.cta, " ", (0, D.jsx)("span", { "aria-hidden": "true", children: "→" })] })] }), (0, D.jsxs)("div", { className: "nh-wipe", "aria-hidden": "true", children: [(0, D.jsx)("i", {}), (0, D.jsx)("i", {}), (0, D.jsx)("i", {}), (0, D.jsx)("i", {}), (0, D.jsx)("i", {})] })] });
  }
  var J7 = A(x(), 1), HM = { hadeano: { Art: U0, enter: "slam", stage: 684, edge: [520, 360] }, arqueano: { Art: k0, enter: "rise", stage: 770, edge: [470, 330] }, proterozoico: { Art: H0, enter: "wipe", stage: 770, edge: [470, 330] }, fanerozoico: { Art: G0, enter: "radial", stage: 770, edge: [520, 400] }, paleozoico: { Art: B0, enter: "slide", stage: 600 }, mesozoico: { Art: R0, enter: "fade", stage: 600 }, cenozoico: { Art: _0, enter: "spin", stage: 600 }, galeria: { Art: q0, enter: "flip", stage: 770 }, referencias: { Art: J0, enter: "deal", stage: 770 } };
  function W4({ slug: C }) {
    if (C === "index") return (0, J7.jsx)(W0, {});
    let c = R4[C] || (C === "galeria" ? V3 : _4), a = HM[C];
    return a ? (0, J7.jsx)(S0, { slug: C, tag: c.tag, title: c.title, age: c.age, enter: a.enter, stage: a.stage, edge: a.edge, children: (0, J7.jsx)(a.Art, {}) }) : null;
  }
  var b = A(x(), 1);
  function GM(C) {
    let c = C.map(() => []);
    return Rt.forEach((a) => {
      let l = C.findIndex((t) => t.includes(a));
      l > -1 && c[l].push(a);
    }), C.map((a, l) => {
      let t = [a];
      return c[l].forEach((i) => {
        t = t.flatMap((e) => {
          if (typeof e != "string") return [e];
          let d = e.indexOf(i);
          return d < 0 ? [e] : [e.slice(0, d), (0, b.jsx)("mark", { children: i }, i), e.slice(d + i.length)];
        });
      }), t.map((i, e) => (0, b.jsx)(g2.Fragment, { children: i }, e));
    });
  }
  var BM = /\*\*\*(.+?)\*\*\*|\*\*(.+?)\*\*|\*(.+?)\*/g;
  function RM(C) {
    let c = [], a = 0, l = 0;
    for (let t of C.matchAll(BM)) t.index > a && c.push(C.slice(a, t.index)), t[1] ? c.push((0, b.jsx)("mark", { children: (0, b.jsx)("i", { children: t[1] }) }, l++)) : t[2] ? c.push((0, b.jsx)("mark", { children: t[2] }, l++)) : c.push((0, b.jsx)("i", { children: t[3] }, l++)), a = t.index + t[0].length;
    return a < C.length && c.push(C.slice(a)), c;
  }
  var X4 = (C) => "#" + C, Gi = (C) => C.split(" ")[0];
  function _M({ slug: C, color: c, index: a }) {
    let [l, t, i] = K5[C], [e, d] = F5(l), [f, M] = F5(t), o = $5(l - t);
    return (0, b.jsxs)("a", { className: "card", href: X4(C), style: { "--k": c }, children: [(0, b.jsxs)("small", { children: ["Éon ", a + 1] }), (0, b.jsx)("h3", { children: F1[C] }), (0, b.jsxs)("span", { children: [e + (d ? " " + Gi(d) : ""), " → ", M ? f + " " + Gi(M) : "hoje"] }), (0, b.jsxs)("span", { children: ["Marco: ", i] }), (0, b.jsx)("div", { className: "bar", role: "img", "aria-label": o + " da história da Terra", children: (0, b.jsx)("i", { style: { width: (l - t) / X3 * 100 + "%" } }) }), (0, b.jsxs)("small", { children: [o, " da história da Terra"] })] });
  }
  function Ri({ slug: C }) {
    let c = R4[C], a = (0, g2.useRef)(null), [f, M] = (0, g2.useState)(null), l = c.h2.map((e, d) => ({ id: C + "-" + d, text: e })), i = c.paragraphs.some((e) => e.includes("*")) ? c.paragraphs.map(RM) : GM(c.paragraphs), o = c.media || [];
    return C6(a, [C]), (0, b.jsxs)("section", { className: "pg dp", "data-s": C, ref: a, children: [(0, b.jsx)(ti, { slug: C }), (0, b.jsx)(W4, { slug: C }), (0, b.jsxs)("div", { className: "side", children: [(0, b.jsx)(ei, { slug: C, headings: l }), (0, b.jsx)(ii, { slug: C })] }), (0, b.jsx)("div", { className: "txt", children: i.map((e, d) => {
      let z = o.filter((h) => h.after === d);
      return (0, b.jsxs)(g2.Fragment, { children: [(0, b.jsx)("p", { children: e }), z.length > 0 && (0, b.jsx)("div", { className: "eon-figs" + (z.length > 1 ? " cols-2" : ""), children: z.map((h) => (0, b.jsxs)("figure", { className: "eon-fig", children: [(0, b.jsxs)("button", { type: "button", className: "eon-zoom", "aria-label": "Ampliar imagem: " + h.title, onClick: () => M({ src: window.__GAL[h.file], alt: h.text, title: h.title, text: h.text, source: h.source }), children: [(0, b.jsx)("img", { src: window.__GAL[h.file], alt: h.text, loading: "lazy" }), (0, b.jsx)("span", { className: "eon-badge", "aria-hidden": "true", children: "Ampliar" })] }), (0, b.jsxs)("figcaption", { children: [(0, b.jsx)("b", { children: h.title }), (0, b.jsx)("span", { children: h.text }), (0, b.jsx)("small", { className: "eon-src", children: h.source })] })] }, h.file)) })] }, d);
    }) }), c.features.length > 0 && (0, b.jsxs)(b.Fragment, { children: [(0, b.jsx)("h2", { id: l[0].id, children: c.featuresTitle }), (0, b.jsx)("div", { className: "bl", children: c.features.map((e) => (0, b.jsxs)("div", { children: [(0, b.jsx)("b", { children: e.title }), e.text] }, e.title)) }), c.importance && (0, b.jsxs)("div", { className: "imp", children: [(0, b.jsx)("b", { children: c.importance.title }), c.importance.text] })] }), c.eraCards.length > 0 && (0, b.jsxs)(b.Fragment, { children: [(0, b.jsx)("h2", { id: l[1].id, children: c.h2[1] }), (0, b.jsx)("div", { className: "cards", children: c.eraCards.map((e) => (0, b.jsxs)("a", { className: "card", href: X4(e.slug), style: { "--k": e.color }, children: [(0, b.jsx)("h3", { children: e.title }), (0, b.jsx)("span", { children: e.range })] }, e.slug)) })] }), (0, b.jsx)("div", { className: "pn", children: c.pn.map((e) => (0, b.jsxs)("a", { href: X4(e.slug), children: [(0, b.jsx)("small", { children: e.dir }), (0, b.jsx)("b", { children: e.name })] }, e.slug)) }), (0, b.jsx)(di, { item: f, onClose: () => M(null) })] });
  }
  function _i() {
    let C = (0, g2.useRef)(null), c = c6;
    return C6(C, []), (0, b.jsxs)("section", { className: "pg", "data-s": "index", ref: C, children: [(0, b.jsx)(W4, { slug: "index" }), (0, b.jsx)("h2", { children: "Os quatro éons" }), (0, b.jsx)("div", { className: "cards eons", children: P5.map(([a, , l], t) => (0, b.jsx)(_M, { slug: a, color: l, index: t }, a)) }), (0, b.jsx)("h2", { id: "sobre", children: c.aboutTitle }), (0, b.jsx)("div", { className: "txt", children: (0, b.jsx)("p", { children: c.about }) }), (0, b.jsx)("h2", { children: c.moreTitle }), (0, b.jsx)("div", { className: "cards", children: c.more.map((a) => (0, b.jsxs)("a", { className: "card", href: X4(a.slug), style: { "--k": "var(--accent)" }, children: [(0, b.jsx)("h3", { children: a.title }), (0, b.jsx)("span", { children: a.text })] }, a.slug)) })] });
  }
  var Bi = (C, c) => C.views ? { ...C, ...C.views[c] } : C;
  function qM({ views: C, current: c, onChange: a, className: l }) {
    return (0, b.jsx)("div", { className: l, role: "group", "aria-label": "Alternar vista", children: C.map((t, i) => (0, b.jsx)("button", { type: "button", "aria-pressed": i === c, onClick: () => a(i), children: t.label }, t.file)) });
  }
  function qi() {
    let C = (0, g2.useRef)(null), [c, a] = (0, g2.useState)(null), [l, t] = (0, g2.useState)({});
    C6(C, []);
    let i = (M) => window.__GAL[M], e = (M, o) => t((z) => ({ ...z, [M]: o })), d = (M, o) => a({ item: M, file: M.file, view: o }), f = c && (() => {
      let M = c.item, o = Bi(M, l[M.file] || 0);
      return { src: i(o.file), alt: o.alt, title: M.title, text: o.text, views: M.views, link: M.link, current: l[M.file] || 0 };
    })();
    return (0, b.jsxs)("section", { className: "pg", "data-s": "galeria", ref: C, children: [(0, b.jsx)(W4, { slug: "galeria" }), (0, b.jsx)("nav", { className: "chips", "aria-label": "Seções da galeria", children: V3.sections.map((M) => (0, b.jsx)("a", { href: X4(M.id), "data-t": M.id, children: M.chip || M.title }, M.id)) }), V3.sections.map((M) => (0, b.jsxs)(g2.Fragment, { children: [(0, b.jsx)("h2", { id: M.id, children: M.title }), (0, b.jsx)("div", { className: "gal", children: M.items.map((o) => {
      let z = l[o.file] || 0, h = Bi(o, z);
      return (0, b.jsxs)("figure", { id: "gal-" + o.file.replace(/\.[^.]+$/, ""), children: [(0, b.jsx)("img", { src: i(h.file), alt: h.alt, loading: "lazy", onClick: () => d(o) }), o.views && (0, b.jsx)(qM, { className: "gal-views", views: o.views, current: z, onChange: (u) => e(o.file, u) }), (0, b.jsxs)("figcaption", { children: [(0, b.jsx)("b", { children: o.title }), h.text, o.link && (0, b.jsx)("a", { className: "gal-link", href: "#" + o.link.target, "data-t": o.link.target, children: o.link.label })] })] }, o.file);
    }) })] }, M.id)), (0, b.jsx)(di, { item: f, onClose: () => a(null), onView: (M) => c && e(c.file, M) })] });
  }
  function Ji() {
    let C = (0, g2.useRef)(null);
    return C6(C, []), (0, b.jsxs)("section", { className: "pg", "data-s": "referencias", ref: C, children: [(0, b.jsx)(W4, { slug: "referencias" }), (0, b.jsx)("ol", { className: "refs", style: { marginTop: 20 }, children: _4.items.map((c, a) => (0, b.jsx)("li", { dangerouslySetInnerHTML: { __html: c } }, a)) }), (0, b.jsx)("h2", { id: "imagens", children: "Fontes das imagens" }), (0, b.jsx)("ol", { className: "refs", style: { marginTop: 20 }, children: ["MARCHI, Simone et al. <b>Widespread mixing and burial of Earth’s Hadean crust by asteroid impacts</b>. Nature, 2014 (Éon Hadeano — reconstrução artística do bombardeamento de asteroides).", "ANNUAL REVIEW OF EARTH AND PLANETARY SCIENCES. <b>Archean Microbial Mat Communities</b>, 2011 (Éon Arqueano — estruturas laminadas associadas a antigos tapetes microbianos).", "EDIACARAN.ORG. <b>Dickinsonia</b> (Éon Proterozoico — fóssil de <i>Dickinsonia</i>).", "FIELD MUSEUM. <b>Diorama da biota ediacarana</b> (Éon Proterozoico — reconstrução de ambiente marinho durante o Ediacarano).", "SERVIÇO GEOLÓGICO DO BRASIL. <b>Explosão Cambriana</b> (Éon Fanerozoico — reconstrução da diversidade de organismos marinhos).", "UNESP – CONCEITOS BÁSICOS DA GEOLOGIA. <b>Ambiente do Devoniano</b> (Era Paleozoica — diversificação dos peixes e primeiros tetrápodes).", "ATLAS VIRTUAL DA PRÉ-HISTÓRIA. <b>Ambiente mesozoico com dinossauros e megafauna do Cenozoico</b> (Eras Mesozoica e Cenozoica)."].map((c, a) => (0, b.jsx)("li", { dangerouslySetInnerHTML: { __html: c } }, a)) })] });
  }
  var w1 = A(x(), 1), JM = "Evol — A história geológica da Terra";
  function WM(C) {
    return C === "galeria" ? V3.title : C === "referencias" ? _4.title : R4[C]?.title;
  }
  function XM(C) {
    return C === "index" ? "Evol" : C === "galeria" ? "Galeria" : C === "referencias" ? "Referências" : F1[C];
  }
  function VM({ slug: C }) {
    return C === "index" ? (0, w1.jsx)(_i, {}) : C === "galeria" ? (0, w1.jsx)(qi, {}) : C === "referencias" ? (0, w1.jsx)(Ji, {}) : (0, w1.jsx)(Ri, { slug: C }, C);
  }
  function X0() {
    let C = Jt(), c = B4(), [a, l] = (0, W7.useState)("");
    return li(c), (0, W7.useEffect)(() => {
      document.documentElement.style.setProperty("--ac", S7[C]), document.title = C === "index" ? JM : `${WM(C)} — Evol`, l("Página: " + XM(C)), scrollTo({ top: 0, left: 0, behavior: "instant" });
    }, [C]), (0, w1.jsxs)("div", { className: "evol-app", children: [(0, w1.jsx)(Ft, {}), (0, w1.jsx)($t, { slug: C }), (0, w1.jsx)(ai, {}), (0, w1.jsx)(Ci, {}), (0, w1.jsx)("main", { className: "w", id: "main", tabIndex: -1, children: (0, w1.jsx)(VM, { slug: C }) }), (0, w1.jsx)(ci, {}), (0, w1.jsx)("div", { className: "sr", role: "status", "aria-live": "polite", children: a })] });
  }
  var V0 = A(x(), 1);
  (0, Xi.createRoot)(document.getElementById("root")).render((0, V0.jsx)(Wi.StrictMode, { children: (0, V0.jsx)(X0, {}) }));
})();
/*! Bundled license information:

react/cjs/react.production.js:
  (**
   * @license React
   * react.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

scheduler/cjs/scheduler.production.js:
  (**
   * @license React
   * scheduler.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.js:
  (**
   * @license React
   * react-dom.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom-client.production.js:
  (**
   * @license React
   * react-dom-client.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.production.js:
  (**
   * @license React
   * react-jsx-runtime.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)
*/
