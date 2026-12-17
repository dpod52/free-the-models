"use strict";
(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // ../../../../tmp/pw/node_modules/react/cjs/react.production.min.js
  var require_react_production_min = __commonJS({
    "../../../../tmp/pw/node_modules/react/cjs/react.production.min.js"(exports) {
      "use strict";
      var l = /* @__PURE__ */ Symbol.for("react.element");
      var n = /* @__PURE__ */ Symbol.for("react.portal");
      var p = /* @__PURE__ */ Symbol.for("react.fragment");
      var q = /* @__PURE__ */ Symbol.for("react.strict_mode");
      var r = /* @__PURE__ */ Symbol.for("react.profiler");
      var t = /* @__PURE__ */ Symbol.for("react.provider");
      var u = /* @__PURE__ */ Symbol.for("react.context");
      var v = /* @__PURE__ */ Symbol.for("react.forward_ref");
      var w = /* @__PURE__ */ Symbol.for("react.suspense");
      var x = /* @__PURE__ */ Symbol.for("react.memo");
      var y = /* @__PURE__ */ Symbol.for("react.lazy");
      var z = Symbol.iterator;
      function A(a) {
        if (null === a || "object" !== typeof a) return null;
        a = z && a[z] || a["@@iterator"];
        return "function" === typeof a ? a : null;
      }
      var B = { isMounted: function() {
        return false;
      }, enqueueForceUpdate: function() {
      }, enqueueReplaceState: function() {
      }, enqueueSetState: function() {
      } };
      var C = Object.assign;
      var D2 = {};
      function E(a, b, e) {
        this.props = a;
        this.context = b;
        this.refs = D2;
        this.updater = e || B;
      }
      E.prototype.isReactComponent = {};
      E.prototype.setState = function(a, b) {
        if ("object" !== typeof a && "function" !== typeof a && null != a) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
        this.updater.enqueueSetState(this, a, b, "setState");
      };
      E.prototype.forceUpdate = function(a) {
        this.updater.enqueueForceUpdate(this, a, "forceUpdate");
      };
      function F() {
      }
      F.prototype = E.prototype;
      function G(a, b, e) {
        this.props = a;
        this.context = b;
        this.refs = D2;
        this.updater = e || B;
      }
      var H = G.prototype = new F();
      H.constructor = G;
      C(H, E.prototype);
      H.isPureReactComponent = true;
      var I = Array.isArray;
      var J = Object.prototype.hasOwnProperty;
      var K = { current: null };
      var L = { key: true, ref: true, __self: true, __source: true };
      function M(a, b, e) {
        var d, c = {}, k = null, h = null;
        if (null != b) for (d in void 0 !== b.ref && (h = b.ref), void 0 !== b.key && (k = "" + b.key), b) J.call(b, d) && !L.hasOwnProperty(d) && (c[d] = b[d]);
        var g = arguments.length - 2;
        if (1 === g) c.children = e;
        else if (1 < g) {
          for (var f = Array(g), m2 = 0; m2 < g; m2++) f[m2] = arguments[m2 + 2];
          c.children = f;
        }
        if (a && a.defaultProps) for (d in g = a.defaultProps, g) void 0 === c[d] && (c[d] = g[d]);
        return { $$typeof: l, type: a, key: k, ref: h, props: c, _owner: K.current };
      }
      function N(a, b) {
        return { $$typeof: l, type: a.type, key: b, ref: a.ref, props: a.props, _owner: a._owner };
      }
      function O(a) {
        return "object" === typeof a && null !== a && a.$$typeof === l;
      }
      function escape(a) {
        var b = { "=": "=0", ":": "=2" };
        return "$" + a.replace(/[=:]/g, function(a2) {
          return b[a2];
        });
      }
      var P = /\/+/g;
      function Q(a, b) {
        return "object" === typeof a && null !== a && null != a.key ? escape("" + a.key) : b.toString(36);
      }
      function R(a, b, e, d, c) {
        var k = typeof a;
        if ("undefined" === k || "boolean" === k) a = null;
        var h = false;
        if (null === a) h = true;
        else switch (k) {
          case "string":
          case "number":
            h = true;
            break;
          case "object":
            switch (a.$$typeof) {
              case l:
              case n:
                h = true;
            }
        }
        if (h) return h = a, c = c(h), a = "" === d ? "." + Q(h, 0) : d, I(c) ? (e = "", null != a && (e = a.replace(P, "$&/") + "/"), R(c, b, e, "", function(a2) {
          return a2;
        })) : null != c && (O(c) && (c = N(c, e + (!c.key || h && h.key === c.key ? "" : ("" + c.key).replace(P, "$&/") + "/") + a)), b.push(c)), 1;
        h = 0;
        d = "" === d ? "." : d + ":";
        if (I(a)) for (var g = 0; g < a.length; g++) {
          k = a[g];
          var f = d + Q(k, g);
          h += R(k, b, e, f, c);
        }
        else if (f = A(a), "function" === typeof f) for (a = f.call(a), g = 0; !(k = a.next()).done; ) k = k.value, f = d + Q(k, g++), h += R(k, b, e, f, c);
        else if ("object" === k) throw b = String(a), Error("Objects are not valid as a React child (found: " + ("[object Object]" === b ? "object with keys {" + Object.keys(a).join(", ") + "}" : b) + "). If you meant to render a collection of children, use an array instead.");
        return h;
      }
      function S(a, b, e) {
        if (null == a) return a;
        var d = [], c = 0;
        R(a, d, "", "", function(a2) {
          return b.call(e, a2, c++);
        });
        return d;
      }
      function T(a) {
        if (-1 === a._status) {
          var b = a._result;
          b = b();
          b.then(function(b2) {
            if (0 === a._status || -1 === a._status) a._status = 1, a._result = b2;
          }, function(b2) {
            if (0 === a._status || -1 === a._status) a._status = 2, a._result = b2;
          });
          -1 === a._status && (a._status = 0, a._result = b);
        }
        if (1 === a._status) return a._result.default;
        throw a._result;
      }
      var U = { current: null };
      var V = { transition: null };
      var W = { ReactCurrentDispatcher: U, ReactCurrentBatchConfig: V, ReactCurrentOwner: K };
      function X() {
        throw Error("act(...) is not supported in production builds of React.");
      }
      exports.Children = { map: S, forEach: function(a, b, e) {
        S(a, function() {
          b.apply(this, arguments);
        }, e);
      }, count: function(a) {
        var b = 0;
        S(a, function() {
          b++;
        });
        return b;
      }, toArray: function(a) {
        return S(a, function(a2) {
          return a2;
        }) || [];
      }, only: function(a) {
        if (!O(a)) throw Error("React.Children.only expected to receive a single React element child.");
        return a;
      } };
      exports.Component = E;
      exports.Fragment = p;
      exports.Profiler = r;
      exports.PureComponent = G;
      exports.StrictMode = q;
      exports.Suspense = w;
      exports.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = W;
      exports.act = X;
      exports.cloneElement = function(a, b, e) {
        if (null === a || void 0 === a) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + a + ".");
        var d = C({}, a.props), c = a.key, k = a.ref, h = a._owner;
        if (null != b) {
          void 0 !== b.ref && (k = b.ref, h = K.current);
          void 0 !== b.key && (c = "" + b.key);
          if (a.type && a.type.defaultProps) var g = a.type.defaultProps;
          for (f in b) J.call(b, f) && !L.hasOwnProperty(f) && (d[f] = void 0 === b[f] && void 0 !== g ? g[f] : b[f]);
        }
        var f = arguments.length - 2;
        if (1 === f) d.children = e;
        else if (1 < f) {
          g = Array(f);
          for (var m2 = 0; m2 < f; m2++) g[m2] = arguments[m2 + 2];
          d.children = g;
        }
        return { $$typeof: l, type: a.type, key: c, ref: k, props: d, _owner: h };
      };
      exports.createContext = function(a) {
        a = { $$typeof: u, _currentValue: a, _currentValue2: a, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null };
        a.Provider = { $$typeof: t, _context: a };
        return a.Consumer = a;
      };
      exports.createElement = M;
      exports.createFactory = function(a) {
        var b = M.bind(null, a);
        b.type = a;
        return b;
      };
      exports.createRef = function() {
        return { current: null };
      };
      exports.forwardRef = function(a) {
        return { $$typeof: v, render: a };
      };
      exports.isValidElement = O;
      exports.lazy = function(a) {
        return { $$typeof: y, _payload: { _status: -1, _result: a }, _init: T };
      };
      exports.memo = function(a, b) {
        return { $$typeof: x, type: a, compare: void 0 === b ? null : b };
      };
      exports.startTransition = function(a) {
        var b = V.transition;
        V.transition = {};
        try {
          a();
        } finally {
          V.transition = b;
        }
      };
      exports.unstable_act = X;
      exports.useCallback = function(a, b) {
        return U.current.useCallback(a, b);
      };
      exports.useContext = function(a) {
        return U.current.useContext(a);
      };
      exports.useDebugValue = function() {
      };
      exports.useDeferredValue = function(a) {
        return U.current.useDeferredValue(a);
      };
      exports.useEffect = function(a, b) {
        return U.current.useEffect(a, b);
      };
      exports.useId = function() {
        return U.current.useId();
      };
      exports.useImperativeHandle = function(a, b, e) {
        return U.current.useImperativeHandle(a, b, e);
      };
      exports.useInsertionEffect = function(a, b) {
        return U.current.useInsertionEffect(a, b);
      };
      exports.useLayoutEffect = function(a, b) {
        return U.current.useLayoutEffect(a, b);
      };
      exports.useMemo = function(a, b) {
        return U.current.useMemo(a, b);
      };
      exports.useReducer = function(a, b, e) {
        return U.current.useReducer(a, b, e);
      };
      exports.useRef = function(a) {
        return U.current.useRef(a);
      };
      exports.useState = function(a) {
        return U.current.useState(a);
      };
      exports.useSyncExternalStore = function(a, b, e) {
        return U.current.useSyncExternalStore(a, b, e);
      };
      exports.useTransition = function() {
        return U.current.useTransition();
      };
      exports.version = "18.3.1";
    }
  });

  // ../../../../tmp/pw/node_modules/react/index.js
  var require_react = __commonJS({
    "../../../../tmp/pw/node_modules/react/index.js"(exports, module) {
      "use strict";
      if (true) {
        module.exports = require_react_production_min();
      } else {
        module.exports = null;
      }
    }
  });

  // ../../../../tmp/pw/node_modules/scheduler/cjs/scheduler.production.min.js
  var require_scheduler_production_min = __commonJS({
    "../../../../tmp/pw/node_modules/scheduler/cjs/scheduler.production.min.js"(exports) {
      "use strict";
      function f(a, b) {
        var c = a.length;
        a.push(b);
        a: for (; 0 < c; ) {
          var d = c - 1 >>> 1, e = a[d];
          if (0 < g(e, b)) a[d] = b, a[c] = e, c = d;
          else break a;
        }
      }
      function h(a) {
        return 0 === a.length ? null : a[0];
      }
      function k(a) {
        if (0 === a.length) return null;
        var b = a[0], c = a.pop();
        if (c !== b) {
          a[0] = c;
          a: for (var d = 0, e = a.length, w = e >>> 1; d < w; ) {
            var m2 = 2 * (d + 1) - 1, C = a[m2], n = m2 + 1, x = a[n];
            if (0 > g(C, c)) n < e && 0 > g(x, C) ? (a[d] = x, a[n] = c, d = n) : (a[d] = C, a[m2] = c, d = m2);
            else if (n < e && 0 > g(x, c)) a[d] = x, a[n] = c, d = n;
            else break a;
          }
        }
        return b;
      }
      function g(a, b) {
        var c = a.sortIndex - b.sortIndex;
        return 0 !== c ? c : a.id - b.id;
      }
      if ("object" === typeof performance && "function" === typeof performance.now) {
        l = performance;
        exports.unstable_now = function() {
          return l.now();
        };
      } else {
        p = Date, q = p.now();
        exports.unstable_now = function() {
          return p.now() - q;
        };
      }
      var l;
      var p;
      var q;
      var r = [];
      var t = [];
      var u = 1;
      var v = null;
      var y = 3;
      var z = false;
      var A = false;
      var B = false;
      var D2 = "function" === typeof setTimeout ? setTimeout : null;
      var E = "function" === typeof clearTimeout ? clearTimeout : null;
      var F = "undefined" !== typeof setImmediate ? setImmediate : null;
      "undefined" !== typeof navigator && void 0 !== navigator.scheduling && void 0 !== navigator.scheduling.isInputPending && navigator.scheduling.isInputPending.bind(navigator.scheduling);
      function G(a) {
        for (var b = h(t); null !== b; ) {
          if (null === b.callback) k(t);
          else if (b.startTime <= a) k(t), b.sortIndex = b.expirationTime, f(r, b);
          else break;
          b = h(t);
        }
      }
      function H(a) {
        B = false;
        G(a);
        if (!A) if (null !== h(r)) A = true, I(J);
        else {
          var b = h(t);
          null !== b && K(H, b.startTime - a);
        }
      }
      function J(a, b) {
        A = false;
        B && (B = false, E(L), L = -1);
        z = true;
        var c = y;
        try {
          G(b);
          for (v = h(r); null !== v && (!(v.expirationTime > b) || a && !M()); ) {
            var d = v.callback;
            if ("function" === typeof d) {
              v.callback = null;
              y = v.priorityLevel;
              var e = d(v.expirationTime <= b);
              b = exports.unstable_now();
              "function" === typeof e ? v.callback = e : v === h(r) && k(r);
              G(b);
            } else k(r);
            v = h(r);
          }
          if (null !== v) var w = true;
          else {
            var m2 = h(t);
            null !== m2 && K(H, m2.startTime - b);
            w = false;
          }
          return w;
        } finally {
          v = null, y = c, z = false;
        }
      }
      var N = false;
      var O = null;
      var L = -1;
      var P = 5;
      var Q = -1;
      function M() {
        return exports.unstable_now() - Q < P ? false : true;
      }
      function R() {
        if (null !== O) {
          var a = exports.unstable_now();
          Q = a;
          var b = true;
          try {
            b = O(true, a);
          } finally {
            b ? S() : (N = false, O = null);
          }
        } else N = false;
      }
      var S;
      if ("function" === typeof F) S = function() {
        F(R);
      };
      else if ("undefined" !== typeof MessageChannel) {
        T = new MessageChannel(), U = T.port2;
        T.port1.onmessage = R;
        S = function() {
          U.postMessage(null);
        };
      } else S = function() {
        D2(R, 0);
      };
      var T;
      var U;
      function I(a) {
        O = a;
        N || (N = true, S());
      }
      function K(a, b) {
        L = D2(function() {
          a(exports.unstable_now());
        }, b);
      }
      exports.unstable_IdlePriority = 5;
      exports.unstable_ImmediatePriority = 1;
      exports.unstable_LowPriority = 4;
      exports.unstable_NormalPriority = 3;
      exports.unstable_Profiling = null;
      exports.unstable_UserBlockingPriority = 2;
      exports.unstable_cancelCallback = function(a) {
        a.callback = null;
      };
      exports.unstable_continueExecution = function() {
        A || z || (A = true, I(J));
      };
      exports.unstable_forceFrameRate = function(a) {
        0 > a || 125 < a ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : P = 0 < a ? Math.floor(1e3 / a) : 5;
      };
      exports.unstable_getCurrentPriorityLevel = function() {
        return y;
      };
      exports.unstable_getFirstCallbackNode = function() {
        return h(r);
      };
      exports.unstable_next = function(a) {
        switch (y) {
          case 1:
          case 2:
          case 3:
            var b = 3;
            break;
          default:
            b = y;
        }
        var c = y;
        y = b;
        try {
          return a();
        } finally {
          y = c;
        }
      };
      exports.unstable_pauseExecution = function() {
      };
      exports.unstable_requestPaint = function() {
      };
      exports.unstable_runWithPriority = function(a, b) {
        switch (a) {
          case 1:
          case 2:
          case 3:
          case 4:
          case 5:
            break;
          default:
            a = 3;
        }
        var c = y;
        y = a;
        try {
          return b();
        } finally {
          y = c;
        }
      };
      exports.unstable_scheduleCallback = function(a, b, c) {
        var d = exports.unstable_now();
        "object" === typeof c && null !== c ? (c = c.delay, c = "number" === typeof c && 0 < c ? d + c : d) : c = d;
        switch (a) {
          case 1:
            var e = -1;
            break;
          case 2:
            e = 250;
            break;
          case 5:
            e = 1073741823;
            break;
          case 4:
            e = 1e4;
            break;
          default:
            e = 5e3;
        }
        e = c + e;
        a = { id: u++, callback: b, priorityLevel: a, startTime: c, expirationTime: e, sortIndex: -1 };
        c > d ? (a.sortIndex = c, f(t, a), null === h(r) && a === h(t) && (B ? (E(L), L = -1) : B = true, K(H, c - d))) : (a.sortIndex = e, f(r, a), A || z || (A = true, I(J)));
        return a;
      };
      exports.unstable_shouldYield = M;
      exports.unstable_wrapCallback = function(a) {
        var b = y;
        return function() {
          var c = y;
          y = b;
          try {
            return a.apply(this, arguments);
          } finally {
            y = c;
          }
        };
      };
    }
  });

  // ../../../../tmp/pw/node_modules/scheduler/index.js
  var require_scheduler = __commonJS({
    "../../../../tmp/pw/node_modules/scheduler/index.js"(exports, module) {
      "use strict";
      if (true) {
        module.exports = require_scheduler_production_min();
      } else {
        module.exports = null;
      }
    }
  });

  // ../../../../tmp/pw/node_modules/react-dom/cjs/react-dom.production.min.js
  var require_react_dom_production_min = __commonJS({
    "../../../../tmp/pw/node_modules/react-dom/cjs/react-dom.production.min.js"(exports) {
      "use strict";
      var aa = require_react();
      var ca = require_scheduler();
      function p(a) {
        for (var b = "https://reactjs.org/docs/error-decoder.html?invariant=" + a, c = 1; c < arguments.length; c++) b += "&args[]=" + encodeURIComponent(arguments[c]);
        return "Minified React error #" + a + "; visit " + b + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
      }
      var da = /* @__PURE__ */ new Set();
      var ea = {};
      function fa(a, b) {
        ha(a, b);
        ha(a + "Capture", b);
      }
      function ha(a, b) {
        ea[a] = b;
        for (a = 0; a < b.length; a++) da.add(b[a]);
      }
      var ia = !("undefined" === typeof window || "undefined" === typeof window.document || "undefined" === typeof window.document.createElement);
      var ja = Object.prototype.hasOwnProperty;
      var ka = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/;
      var la = {};
      var ma = {};
      function oa(a) {
        if (ja.call(ma, a)) return true;
        if (ja.call(la, a)) return false;
        if (ka.test(a)) return ma[a] = true;
        la[a] = true;
        return false;
      }
      function pa(a, b, c, d) {
        if (null !== c && 0 === c.type) return false;
        switch (typeof b) {
          case "function":
          case "symbol":
            return true;
          case "boolean":
            if (d) return false;
            if (null !== c) return !c.acceptsBooleans;
            a = a.toLowerCase().slice(0, 5);
            return "data-" !== a && "aria-" !== a;
          default:
            return false;
        }
      }
      function qa(a, b, c, d) {
        if (null === b || "undefined" === typeof b || pa(a, b, c, d)) return true;
        if (d) return false;
        if (null !== c) switch (c.type) {
          case 3:
            return !b;
          case 4:
            return false === b;
          case 5:
            return isNaN(b);
          case 6:
            return isNaN(b) || 1 > b;
        }
        return false;
      }
      function v(a, b, c, d, e, f, g) {
        this.acceptsBooleans = 2 === b || 3 === b || 4 === b;
        this.attributeName = d;
        this.attributeNamespace = e;
        this.mustUseProperty = c;
        this.propertyName = a;
        this.type = b;
        this.sanitizeURL = f;
        this.removeEmptyString = g;
      }
      var z = {};
      "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(a) {
        z[a] = new v(a, 0, false, a, null, false, false);
      });
      [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(a) {
        var b = a[0];
        z[b] = new v(b, 1, false, a[1], null, false, false);
      });
      ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(a) {
        z[a] = new v(a, 2, false, a.toLowerCase(), null, false, false);
      });
      ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(a) {
        z[a] = new v(a, 2, false, a, null, false, false);
      });
      "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(a) {
        z[a] = new v(a, 3, false, a.toLowerCase(), null, false, false);
      });
      ["checked", "multiple", "muted", "selected"].forEach(function(a) {
        z[a] = new v(a, 3, true, a, null, false, false);
      });
      ["capture", "download"].forEach(function(a) {
        z[a] = new v(a, 4, false, a, null, false, false);
      });
      ["cols", "rows", "size", "span"].forEach(function(a) {
        z[a] = new v(a, 6, false, a, null, false, false);
      });
      ["rowSpan", "start"].forEach(function(a) {
        z[a] = new v(a, 5, false, a.toLowerCase(), null, false, false);
      });
      var ra = /[\-:]([a-z])/g;
      function sa(a) {
        return a[1].toUpperCase();
      }
      "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(a) {
        var b = a.replace(
          ra,
          sa
        );
        z[b] = new v(b, 1, false, a, null, false, false);
      });
      "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(a) {
        var b = a.replace(ra, sa);
        z[b] = new v(b, 1, false, a, "http://www.w3.org/1999/xlink", false, false);
      });
      ["xml:base", "xml:lang", "xml:space"].forEach(function(a) {
        var b = a.replace(ra, sa);
        z[b] = new v(b, 1, false, a, "http://www.w3.org/XML/1998/namespace", false, false);
      });
      ["tabIndex", "crossOrigin"].forEach(function(a) {
        z[a] = new v(a, 1, false, a.toLowerCase(), null, false, false);
      });
      z.xlinkHref = new v("xlinkHref", 1, false, "xlink:href", "http://www.w3.org/1999/xlink", true, false);
      ["src", "href", "action", "formAction"].forEach(function(a) {
        z[a] = new v(a, 1, false, a.toLowerCase(), null, true, true);
      });
      function ta(a, b, c, d) {
        var e = z.hasOwnProperty(b) ? z[b] : null;
        if (null !== e ? 0 !== e.type : d || !(2 < b.length) || "o" !== b[0] && "O" !== b[0] || "n" !== b[1] && "N" !== b[1]) qa(b, c, e, d) && (c = null), d || null === e ? oa(b) && (null === c ? a.removeAttribute(b) : a.setAttribute(b, "" + c)) : e.mustUseProperty ? a[e.propertyName] = null === c ? 3 === e.type ? false : "" : c : (b = e.attributeName, d = e.attributeNamespace, null === c ? a.removeAttribute(b) : (e = e.type, c = 3 === e || 4 === e && true === c ? "" : "" + c, d ? a.setAttributeNS(d, b, c) : a.setAttribute(b, c)));
      }
      var ua = aa.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
      var va = /* @__PURE__ */ Symbol.for("react.element");
      var wa = /* @__PURE__ */ Symbol.for("react.portal");
      var ya = /* @__PURE__ */ Symbol.for("react.fragment");
      var za = /* @__PURE__ */ Symbol.for("react.strict_mode");
      var Aa = /* @__PURE__ */ Symbol.for("react.profiler");
      var Ba = /* @__PURE__ */ Symbol.for("react.provider");
      var Ca = /* @__PURE__ */ Symbol.for("react.context");
      var Da = /* @__PURE__ */ Symbol.for("react.forward_ref");
      var Ea = /* @__PURE__ */ Symbol.for("react.suspense");
      var Fa = /* @__PURE__ */ Symbol.for("react.suspense_list");
      var Ga = /* @__PURE__ */ Symbol.for("react.memo");
      var Ha = /* @__PURE__ */ Symbol.for("react.lazy");
      var Ia = /* @__PURE__ */ Symbol.for("react.offscreen");
      var Ja = Symbol.iterator;
      function Ka(a) {
        if (null === a || "object" !== typeof a) return null;
        a = Ja && a[Ja] || a["@@iterator"];
        return "function" === typeof a ? a : null;
      }
      var A = Object.assign;
      var La;
      function Ma(a) {
        if (void 0 === La) try {
          throw Error();
        } catch (c) {
          var b = c.stack.trim().match(/\n( *(at )?)/);
          La = b && b[1] || "";
        }
        return "\n" + La + a;
      }
      var Na = false;
      function Oa(a, b) {
        if (!a || Na) return "";
        Na = true;
        var c = Error.prepareStackTrace;
        Error.prepareStackTrace = void 0;
        try {
          if (b) if (b = function() {
            throw Error();
          }, Object.defineProperty(b.prototype, "props", { set: function() {
            throw Error();
          } }), "object" === typeof Reflect && Reflect.construct) {
            try {
              Reflect.construct(b, []);
            } catch (l) {
              var d = l;
            }
            Reflect.construct(a, [], b);
          } else {
            try {
              b.call();
            } catch (l) {
              d = l;
            }
            a.call(b.prototype);
          }
          else {
            try {
              throw Error();
            } catch (l) {
              d = l;
            }
            a();
          }
        } catch (l) {
          if (l && d && "string" === typeof l.stack) {
            for (var e = l.stack.split("\n"), f = d.stack.split("\n"), g = e.length - 1, h = f.length - 1; 1 <= g && 0 <= h && e[g] !== f[h]; ) h--;
            for (; 1 <= g && 0 <= h; g--, h--) if (e[g] !== f[h]) {
              if (1 !== g || 1 !== h) {
                do
                  if (g--, h--, 0 > h || e[g] !== f[h]) {
                    var k = "\n" + e[g].replace(" at new ", " at ");
                    a.displayName && k.includes("<anonymous>") && (k = k.replace("<anonymous>", a.displayName));
                    return k;
                  }
                while (1 <= g && 0 <= h);
              }
              break;
            }
          }
        } finally {
          Na = false, Error.prepareStackTrace = c;
        }
        return (a = a ? a.displayName || a.name : "") ? Ma(a) : "";
      }
      function Pa(a) {
        switch (a.tag) {
          case 5:
            return Ma(a.type);
          case 16:
            return Ma("Lazy");
          case 13:
            return Ma("Suspense");
          case 19:
            return Ma("SuspenseList");
          case 0:
          case 2:
          case 15:
            return a = Oa(a.type, false), a;
          case 11:
            return a = Oa(a.type.render, false), a;
          case 1:
            return a = Oa(a.type, true), a;
          default:
            return "";
        }
      }
      function Qa(a) {
        if (null == a) return null;
        if ("function" === typeof a) return a.displayName || a.name || null;
        if ("string" === typeof a) return a;
        switch (a) {
          case ya:
            return "Fragment";
          case wa:
            return "Portal";
          case Aa:
            return "Profiler";
          case za:
            return "StrictMode";
          case Ea:
            return "Suspense";
          case Fa:
            return "SuspenseList";
        }
        if ("object" === typeof a) switch (a.$$typeof) {
          case Ca:
            return (a.displayName || "Context") + ".Consumer";
          case Ba:
            return (a._context.displayName || "Context") + ".Provider";
          case Da:
            var b = a.render;
            a = a.displayName;
            a || (a = b.displayName || b.name || "", a = "" !== a ? "ForwardRef(" + a + ")" : "ForwardRef");
            return a;
          case Ga:
            return b = a.displayName || null, null !== b ? b : Qa(a.type) || "Memo";
          case Ha:
            b = a._payload;
            a = a._init;
            try {
              return Qa(a(b));
            } catch (c) {
            }
        }
        return null;
      }
      function Ra(a) {
        var b = a.type;
        switch (a.tag) {
          case 24:
            return "Cache";
          case 9:
            return (b.displayName || "Context") + ".Consumer";
          case 10:
            return (b._context.displayName || "Context") + ".Provider";
          case 18:
            return "DehydratedFragment";
          case 11:
            return a = b.render, a = a.displayName || a.name || "", b.displayName || ("" !== a ? "ForwardRef(" + a + ")" : "ForwardRef");
          case 7:
            return "Fragment";
          case 5:
            return b;
          case 4:
            return "Portal";
          case 3:
            return "Root";
          case 6:
            return "Text";
          case 16:
            return Qa(b);
          case 8:
            return b === za ? "StrictMode" : "Mode";
          case 22:
            return "Offscreen";
          case 12:
            return "Profiler";
          case 21:
            return "Scope";
          case 13:
            return "Suspense";
          case 19:
            return "SuspenseList";
          case 25:
            return "TracingMarker";
          case 1:
          case 0:
          case 17:
          case 2:
          case 14:
          case 15:
            if ("function" === typeof b) return b.displayName || b.name || null;
            if ("string" === typeof b) return b;
        }
        return null;
      }
      function Sa(a) {
        switch (typeof a) {
          case "boolean":
          case "number":
          case "string":
          case "undefined":
            return a;
          case "object":
            return a;
          default:
            return "";
        }
      }
      function Ta(a) {
        var b = a.type;
        return (a = a.nodeName) && "input" === a.toLowerCase() && ("checkbox" === b || "radio" === b);
      }
      function Ua(a) {
        var b = Ta(a) ? "checked" : "value", c = Object.getOwnPropertyDescriptor(a.constructor.prototype, b), d = "" + a[b];
        if (!a.hasOwnProperty(b) && "undefined" !== typeof c && "function" === typeof c.get && "function" === typeof c.set) {
          var e = c.get, f = c.set;
          Object.defineProperty(a, b, { configurable: true, get: function() {
            return e.call(this);
          }, set: function(a2) {
            d = "" + a2;
            f.call(this, a2);
          } });
          Object.defineProperty(a, b, { enumerable: c.enumerable });
          return { getValue: function() {
            return d;
          }, setValue: function(a2) {
            d = "" + a2;
          }, stopTracking: function() {
            a._valueTracker = null;
            delete a[b];
          } };
        }
      }
      function Va(a) {
        a._valueTracker || (a._valueTracker = Ua(a));
      }
      function Wa(a) {
        if (!a) return false;
        var b = a._valueTracker;
        if (!b) return true;
        var c = b.getValue();
        var d = "";
        a && (d = Ta(a) ? a.checked ? "true" : "false" : a.value);
        a = d;
        return a !== c ? (b.setValue(a), true) : false;
      }
      function Xa(a) {
        a = a || ("undefined" !== typeof document ? document : void 0);
        if ("undefined" === typeof a) return null;
        try {
          return a.activeElement || a.body;
        } catch (b) {
          return a.body;
        }
      }
      function Ya(a, b) {
        var c = b.checked;
        return A({}, b, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: null != c ? c : a._wrapperState.initialChecked });
      }
      function Za(a, b) {
        var c = null == b.defaultValue ? "" : b.defaultValue, d = null != b.checked ? b.checked : b.defaultChecked;
        c = Sa(null != b.value ? b.value : c);
        a._wrapperState = { initialChecked: d, initialValue: c, controlled: "checkbox" === b.type || "radio" === b.type ? null != b.checked : null != b.value };
      }
      function ab(a, b) {
        b = b.checked;
        null != b && ta(a, "checked", b, false);
      }
      function bb(a, b) {
        ab(a, b);
        var c = Sa(b.value), d = b.type;
        if (null != c) if ("number" === d) {
          if (0 === c && "" === a.value || a.value != c) a.value = "" + c;
        } else a.value !== "" + c && (a.value = "" + c);
        else if ("submit" === d || "reset" === d) {
          a.removeAttribute("value");
          return;
        }
        b.hasOwnProperty("value") ? cb(a, b.type, c) : b.hasOwnProperty("defaultValue") && cb(a, b.type, Sa(b.defaultValue));
        null == b.checked && null != b.defaultChecked && (a.defaultChecked = !!b.defaultChecked);
      }
      function db(a, b, c) {
        if (b.hasOwnProperty("value") || b.hasOwnProperty("defaultValue")) {
          var d = b.type;
          if (!("submit" !== d && "reset" !== d || void 0 !== b.value && null !== b.value)) return;
          b = "" + a._wrapperState.initialValue;
          c || b === a.value || (a.value = b);
          a.defaultValue = b;
        }
        c = a.name;
        "" !== c && (a.name = "");
        a.defaultChecked = !!a._wrapperState.initialChecked;
        "" !== c && (a.name = c);
      }
      function cb(a, b, c) {
        if ("number" !== b || Xa(a.ownerDocument) !== a) null == c ? a.defaultValue = "" + a._wrapperState.initialValue : a.defaultValue !== "" + c && (a.defaultValue = "" + c);
      }
      var eb = Array.isArray;
      function fb(a, b, c, d) {
        a = a.options;
        if (b) {
          b = {};
          for (var e = 0; e < c.length; e++) b["$" + c[e]] = true;
          for (c = 0; c < a.length; c++) e = b.hasOwnProperty("$" + a[c].value), a[c].selected !== e && (a[c].selected = e), e && d && (a[c].defaultSelected = true);
        } else {
          c = "" + Sa(c);
          b = null;
          for (e = 0; e < a.length; e++) {
            if (a[e].value === c) {
              a[e].selected = true;
              d && (a[e].defaultSelected = true);
              return;
            }
            null !== b || a[e].disabled || (b = a[e]);
          }
          null !== b && (b.selected = true);
        }
      }
      function gb(a, b) {
        if (null != b.dangerouslySetInnerHTML) throw Error(p(91));
        return A({}, b, { value: void 0, defaultValue: void 0, children: "" + a._wrapperState.initialValue });
      }
      function hb(a, b) {
        var c = b.value;
        if (null == c) {
          c = b.children;
          b = b.defaultValue;
          if (null != c) {
            if (null != b) throw Error(p(92));
            if (eb(c)) {
              if (1 < c.length) throw Error(p(93));
              c = c[0];
            }
            b = c;
          }
          null == b && (b = "");
          c = b;
        }
        a._wrapperState = { initialValue: Sa(c) };
      }
      function ib(a, b) {
        var c = Sa(b.value), d = Sa(b.defaultValue);
        null != c && (c = "" + c, c !== a.value && (a.value = c), null == b.defaultValue && a.defaultValue !== c && (a.defaultValue = c));
        null != d && (a.defaultValue = "" + d);
      }
      function jb(a) {
        var b = a.textContent;
        b === a._wrapperState.initialValue && "" !== b && null !== b && (a.value = b);
      }
      function kb(a) {
        switch (a) {
          case "svg":
            return "http://www.w3.org/2000/svg";
          case "math":
            return "http://www.w3.org/1998/Math/MathML";
          default:
            return "http://www.w3.org/1999/xhtml";
        }
      }
      function lb(a, b) {
        return null == a || "http://www.w3.org/1999/xhtml" === a ? kb(b) : "http://www.w3.org/2000/svg" === a && "foreignObject" === b ? "http://www.w3.org/1999/xhtml" : a;
      }
      var mb;
      var nb = (function(a) {
        return "undefined" !== typeof MSApp && MSApp.execUnsafeLocalFunction ? function(b, c, d, e) {
          MSApp.execUnsafeLocalFunction(function() {
            return a(b, c, d, e);
          });
        } : a;
      })(function(a, b) {
        if ("http://www.w3.org/2000/svg" !== a.namespaceURI || "innerHTML" in a) a.innerHTML = b;
        else {
          mb = mb || document.createElement("div");
          mb.innerHTML = "<svg>" + b.valueOf().toString() + "</svg>";
          for (b = mb.firstChild; a.firstChild; ) a.removeChild(a.firstChild);
          for (; b.firstChild; ) a.appendChild(b.firstChild);
        }
      });
      function ob(a, b) {
        if (b) {
          var c = a.firstChild;
          if (c && c === a.lastChild && 3 === c.nodeType) {
            c.nodeValue = b;
            return;
          }
        }
        a.textContent = b;
      }
      var pb = {
        animationIterationCount: true,
        aspectRatio: true,
        borderImageOutset: true,
        borderImageSlice: true,
        borderImageWidth: true,
        boxFlex: true,
        boxFlexGroup: true,
        boxOrdinalGroup: true,
        columnCount: true,
        columns: true,
        flex: true,
        flexGrow: true,
        flexPositive: true,
        flexShrink: true,
        flexNegative: true,
        flexOrder: true,
        gridArea: true,
        gridRow: true,
        gridRowEnd: true,
        gridRowSpan: true,
        gridRowStart: true,
        gridColumn: true,
        gridColumnEnd: true,
        gridColumnSpan: true,
        gridColumnStart: true,
        fontWeight: true,
        lineClamp: true,
        lineHeight: true,
        opacity: true,
        order: true,
        orphans: true,
        tabSize: true,
        widows: true,
        zIndex: true,
        zoom: true,
        fillOpacity: true,
        floodOpacity: true,
        stopOpacity: true,
        strokeDasharray: true,
        strokeDashoffset: true,
        strokeMiterlimit: true,
        strokeOpacity: true,
        strokeWidth: true
      };
      var qb = ["Webkit", "ms", "Moz", "O"];
      Object.keys(pb).forEach(function(a) {
        qb.forEach(function(b) {
          b = b + a.charAt(0).toUpperCase() + a.substring(1);
          pb[b] = pb[a];
        });
      });
      function rb(a, b, c) {
        return null == b || "boolean" === typeof b || "" === b ? "" : c || "number" !== typeof b || 0 === b || pb.hasOwnProperty(a) && pb[a] ? ("" + b).trim() : b + "px";
      }
      function sb(a, b) {
        a = a.style;
        for (var c in b) if (b.hasOwnProperty(c)) {
          var d = 0 === c.indexOf("--"), e = rb(c, b[c], d);
          "float" === c && (c = "cssFloat");
          d ? a.setProperty(c, e) : a[c] = e;
        }
      }
      var tb = A({ menuitem: true }, { area: true, base: true, br: true, col: true, embed: true, hr: true, img: true, input: true, keygen: true, link: true, meta: true, param: true, source: true, track: true, wbr: true });
      function ub(a, b) {
        if (b) {
          if (tb[a] && (null != b.children || null != b.dangerouslySetInnerHTML)) throw Error(p(137, a));
          if (null != b.dangerouslySetInnerHTML) {
            if (null != b.children) throw Error(p(60));
            if ("object" !== typeof b.dangerouslySetInnerHTML || !("__html" in b.dangerouslySetInnerHTML)) throw Error(p(61));
          }
          if (null != b.style && "object" !== typeof b.style) throw Error(p(62));
        }
      }
      function vb(a, b) {
        if (-1 === a.indexOf("-")) return "string" === typeof b.is;
        switch (a) {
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
      var wb = null;
      function xb(a) {
        a = a.target || a.srcElement || window;
        a.correspondingUseElement && (a = a.correspondingUseElement);
        return 3 === a.nodeType ? a.parentNode : a;
      }
      var yb = null;
      var zb = null;
      var Ab = null;
      function Bb(a) {
        if (a = Cb(a)) {
          if ("function" !== typeof yb) throw Error(p(280));
          var b = a.stateNode;
          b && (b = Db(b), yb(a.stateNode, a.type, b));
        }
      }
      function Eb(a) {
        zb ? Ab ? Ab.push(a) : Ab = [a] : zb = a;
      }
      function Fb() {
        if (zb) {
          var a = zb, b = Ab;
          Ab = zb = null;
          Bb(a);
          if (b) for (a = 0; a < b.length; a++) Bb(b[a]);
        }
      }
      function Gb(a, b) {
        return a(b);
      }
      function Hb() {
      }
      var Ib = false;
      function Jb(a, b, c) {
        if (Ib) return a(b, c);
        Ib = true;
        try {
          return Gb(a, b, c);
        } finally {
          if (Ib = false, null !== zb || null !== Ab) Hb(), Fb();
        }
      }
      function Kb(a, b) {
        var c = a.stateNode;
        if (null === c) return null;
        var d = Db(c);
        if (null === d) return null;
        c = d[b];
        a: switch (b) {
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
            (d = !d.disabled) || (a = a.type, d = !("button" === a || "input" === a || "select" === a || "textarea" === a));
            a = !d;
            break a;
          default:
            a = false;
        }
        if (a) return null;
        if (c && "function" !== typeof c) throw Error(p(231, b, typeof c));
        return c;
      }
      var Lb = false;
      if (ia) try {
        Mb = {};
        Object.defineProperty(Mb, "passive", { get: function() {
          Lb = true;
        } });
        window.addEventListener("test", Mb, Mb);
        window.removeEventListener("test", Mb, Mb);
      } catch (a) {
        Lb = false;
      }
      var Mb;
      function Nb(a, b, c, d, e, f, g, h, k) {
        var l = Array.prototype.slice.call(arguments, 3);
        try {
          b.apply(c, l);
        } catch (m2) {
          this.onError(m2);
        }
      }
      var Ob = false;
      var Pb = null;
      var Qb = false;
      var Rb = null;
      var Sb = { onError: function(a) {
        Ob = true;
        Pb = a;
      } };
      function Tb(a, b, c, d, e, f, g, h, k) {
        Ob = false;
        Pb = null;
        Nb.apply(Sb, arguments);
      }
      function Ub(a, b, c, d, e, f, g, h, k) {
        Tb.apply(this, arguments);
        if (Ob) {
          if (Ob) {
            var l = Pb;
            Ob = false;
            Pb = null;
          } else throw Error(p(198));
          Qb || (Qb = true, Rb = l);
        }
      }
      function Vb(a) {
        var b = a, c = a;
        if (a.alternate) for (; b.return; ) b = b.return;
        else {
          a = b;
          do
            b = a, 0 !== (b.flags & 4098) && (c = b.return), a = b.return;
          while (a);
        }
        return 3 === b.tag ? c : null;
      }
      function Wb(a) {
        if (13 === a.tag) {
          var b = a.memoizedState;
          null === b && (a = a.alternate, null !== a && (b = a.memoizedState));
          if (null !== b) return b.dehydrated;
        }
        return null;
      }
      function Xb(a) {
        if (Vb(a) !== a) throw Error(p(188));
      }
      function Yb(a) {
        var b = a.alternate;
        if (!b) {
          b = Vb(a);
          if (null === b) throw Error(p(188));
          return b !== a ? null : a;
        }
        for (var c = a, d = b; ; ) {
          var e = c.return;
          if (null === e) break;
          var f = e.alternate;
          if (null === f) {
            d = e.return;
            if (null !== d) {
              c = d;
              continue;
            }
            break;
          }
          if (e.child === f.child) {
            for (f = e.child; f; ) {
              if (f === c) return Xb(e), a;
              if (f === d) return Xb(e), b;
              f = f.sibling;
            }
            throw Error(p(188));
          }
          if (c.return !== d.return) c = e, d = f;
          else {
            for (var g = false, h = e.child; h; ) {
              if (h === c) {
                g = true;
                c = e;
                d = f;
                break;
              }
              if (h === d) {
                g = true;
                d = e;
                c = f;
                break;
              }
              h = h.sibling;
            }
            if (!g) {
              for (h = f.child; h; ) {
                if (h === c) {
                  g = true;
                  c = f;
                  d = e;
                  break;
                }
                if (h === d) {
                  g = true;
                  d = f;
                  c = e;
                  break;
                }
                h = h.sibling;
              }
              if (!g) throw Error(p(189));
            }
          }
          if (c.alternate !== d) throw Error(p(190));
        }
        if (3 !== c.tag) throw Error(p(188));
        return c.stateNode.current === c ? a : b;
      }
      function Zb(a) {
        a = Yb(a);
        return null !== a ? $b(a) : null;
      }
      function $b(a) {
        if (5 === a.tag || 6 === a.tag) return a;
        for (a = a.child; null !== a; ) {
          var b = $b(a);
          if (null !== b) return b;
          a = a.sibling;
        }
        return null;
      }
      var ac = ca.unstable_scheduleCallback;
      var bc = ca.unstable_cancelCallback;
      var cc = ca.unstable_shouldYield;
      var dc = ca.unstable_requestPaint;
      var B = ca.unstable_now;
      var ec = ca.unstable_getCurrentPriorityLevel;
      var fc = ca.unstable_ImmediatePriority;
      var gc = ca.unstable_UserBlockingPriority;
      var hc = ca.unstable_NormalPriority;
      var ic = ca.unstable_LowPriority;
      var jc = ca.unstable_IdlePriority;
      var kc = null;
      var lc = null;
      function mc(a) {
        if (lc && "function" === typeof lc.onCommitFiberRoot) try {
          lc.onCommitFiberRoot(kc, a, void 0, 128 === (a.current.flags & 128));
        } catch (b) {
        }
      }
      var oc = Math.clz32 ? Math.clz32 : nc;
      var pc = Math.log;
      var qc = Math.LN2;
      function nc(a) {
        a >>>= 0;
        return 0 === a ? 32 : 31 - (pc(a) / qc | 0) | 0;
      }
      var rc = 64;
      var sc = 4194304;
      function tc(a) {
        switch (a & -a) {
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
            return a & 4194240;
          case 4194304:
          case 8388608:
          case 16777216:
          case 33554432:
          case 67108864:
            return a & 130023424;
          case 134217728:
            return 134217728;
          case 268435456:
            return 268435456;
          case 536870912:
            return 536870912;
          case 1073741824:
            return 1073741824;
          default:
            return a;
        }
      }
      function uc(a, b) {
        var c = a.pendingLanes;
        if (0 === c) return 0;
        var d = 0, e = a.suspendedLanes, f = a.pingedLanes, g = c & 268435455;
        if (0 !== g) {
          var h = g & ~e;
          0 !== h ? d = tc(h) : (f &= g, 0 !== f && (d = tc(f)));
        } else g = c & ~e, 0 !== g ? d = tc(g) : 0 !== f && (d = tc(f));
        if (0 === d) return 0;
        if (0 !== b && b !== d && 0 === (b & e) && (e = d & -d, f = b & -b, e >= f || 16 === e && 0 !== (f & 4194240))) return b;
        0 !== (d & 4) && (d |= c & 16);
        b = a.entangledLanes;
        if (0 !== b) for (a = a.entanglements, b &= d; 0 < b; ) c = 31 - oc(b), e = 1 << c, d |= a[c], b &= ~e;
        return d;
      }
      function vc(a, b) {
        switch (a) {
          case 1:
          case 2:
          case 4:
            return b + 250;
          case 8:
          case 16:
          case 32:
          case 64:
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
            return b + 5e3;
          case 4194304:
          case 8388608:
          case 16777216:
          case 33554432:
          case 67108864:
            return -1;
          case 134217728:
          case 268435456:
          case 536870912:
          case 1073741824:
            return -1;
          default:
            return -1;
        }
      }
      function wc(a, b) {
        for (var c = a.suspendedLanes, d = a.pingedLanes, e = a.expirationTimes, f = a.pendingLanes; 0 < f; ) {
          var g = 31 - oc(f), h = 1 << g, k = e[g];
          if (-1 === k) {
            if (0 === (h & c) || 0 !== (h & d)) e[g] = vc(h, b);
          } else k <= b && (a.expiredLanes |= h);
          f &= ~h;
        }
      }
      function xc(a) {
        a = a.pendingLanes & -1073741825;
        return 0 !== a ? a : a & 1073741824 ? 1073741824 : 0;
      }
      function yc() {
        var a = rc;
        rc <<= 1;
        0 === (rc & 4194240) && (rc = 64);
        return a;
      }
      function zc(a) {
        for (var b = [], c = 0; 31 > c; c++) b.push(a);
        return b;
      }
      function Ac(a, b, c) {
        a.pendingLanes |= b;
        536870912 !== b && (a.suspendedLanes = 0, a.pingedLanes = 0);
        a = a.eventTimes;
        b = 31 - oc(b);
        a[b] = c;
      }
      function Bc(a, b) {
        var c = a.pendingLanes & ~b;
        a.pendingLanes = b;
        a.suspendedLanes = 0;
        a.pingedLanes = 0;
        a.expiredLanes &= b;
        a.mutableReadLanes &= b;
        a.entangledLanes &= b;
        b = a.entanglements;
        var d = a.eventTimes;
        for (a = a.expirationTimes; 0 < c; ) {
          var e = 31 - oc(c), f = 1 << e;
          b[e] = 0;
          d[e] = -1;
          a[e] = -1;
          c &= ~f;
        }
      }
      function Cc(a, b) {
        var c = a.entangledLanes |= b;
        for (a = a.entanglements; c; ) {
          var d = 31 - oc(c), e = 1 << d;
          e & b | a[d] & b && (a[d] |= b);
          c &= ~e;
        }
      }
      var C = 0;
      function Dc(a) {
        a &= -a;
        return 1 < a ? 4 < a ? 0 !== (a & 268435455) ? 16 : 536870912 : 4 : 1;
      }
      var Ec;
      var Fc;
      var Gc;
      var Hc;
      var Ic;
      var Jc = false;
      var Kc = [];
      var Lc = null;
      var Mc = null;
      var Nc = null;
      var Oc = /* @__PURE__ */ new Map();
      var Pc = /* @__PURE__ */ new Map();
      var Qc = [];
      var Rc = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
      function Sc(a, b) {
        switch (a) {
          case "focusin":
          case "focusout":
            Lc = null;
            break;
          case "dragenter":
          case "dragleave":
            Mc = null;
            break;
          case "mouseover":
          case "mouseout":
            Nc = null;
            break;
          case "pointerover":
          case "pointerout":
            Oc.delete(b.pointerId);
            break;
          case "gotpointercapture":
          case "lostpointercapture":
            Pc.delete(b.pointerId);
        }
      }
      function Tc(a, b, c, d, e, f) {
        if (null === a || a.nativeEvent !== f) return a = { blockedOn: b, domEventName: c, eventSystemFlags: d, nativeEvent: f, targetContainers: [e] }, null !== b && (b = Cb(b), null !== b && Fc(b)), a;
        a.eventSystemFlags |= d;
        b = a.targetContainers;
        null !== e && -1 === b.indexOf(e) && b.push(e);
        return a;
      }
      function Uc(a, b, c, d, e) {
        switch (b) {
          case "focusin":
            return Lc = Tc(Lc, a, b, c, d, e), true;
          case "dragenter":
            return Mc = Tc(Mc, a, b, c, d, e), true;
          case "mouseover":
            return Nc = Tc(Nc, a, b, c, d, e), true;
          case "pointerover":
            var f = e.pointerId;
            Oc.set(f, Tc(Oc.get(f) || null, a, b, c, d, e));
            return true;
          case "gotpointercapture":
            return f = e.pointerId, Pc.set(f, Tc(Pc.get(f) || null, a, b, c, d, e)), true;
        }
        return false;
      }
      function Vc(a) {
        var b = Wc(a.target);
        if (null !== b) {
          var c = Vb(b);
          if (null !== c) {
            if (b = c.tag, 13 === b) {
              if (b = Wb(c), null !== b) {
                a.blockedOn = b;
                Ic(a.priority, function() {
                  Gc(c);
                });
                return;
              }
            } else if (3 === b && c.stateNode.current.memoizedState.isDehydrated) {
              a.blockedOn = 3 === c.tag ? c.stateNode.containerInfo : null;
              return;
            }
          }
        }
        a.blockedOn = null;
      }
      function Xc(a) {
        if (null !== a.blockedOn) return false;
        for (var b = a.targetContainers; 0 < b.length; ) {
          var c = Yc(a.domEventName, a.eventSystemFlags, b[0], a.nativeEvent);
          if (null === c) {
            c = a.nativeEvent;
            var d = new c.constructor(c.type, c);
            wb = d;
            c.target.dispatchEvent(d);
            wb = null;
          } else return b = Cb(c), null !== b && Fc(b), a.blockedOn = c, false;
          b.shift();
        }
        return true;
      }
      function Zc(a, b, c) {
        Xc(a) && c.delete(b);
      }
      function $c() {
        Jc = false;
        null !== Lc && Xc(Lc) && (Lc = null);
        null !== Mc && Xc(Mc) && (Mc = null);
        null !== Nc && Xc(Nc) && (Nc = null);
        Oc.forEach(Zc);
        Pc.forEach(Zc);
      }
      function ad(a, b) {
        a.blockedOn === b && (a.blockedOn = null, Jc || (Jc = true, ca.unstable_scheduleCallback(ca.unstable_NormalPriority, $c)));
      }
      function bd(a) {
        function b(b2) {
          return ad(b2, a);
        }
        if (0 < Kc.length) {
          ad(Kc[0], a);
          for (var c = 1; c < Kc.length; c++) {
            var d = Kc[c];
            d.blockedOn === a && (d.blockedOn = null);
          }
        }
        null !== Lc && ad(Lc, a);
        null !== Mc && ad(Mc, a);
        null !== Nc && ad(Nc, a);
        Oc.forEach(b);
        Pc.forEach(b);
        for (c = 0; c < Qc.length; c++) d = Qc[c], d.blockedOn === a && (d.blockedOn = null);
        for (; 0 < Qc.length && (c = Qc[0], null === c.blockedOn); ) Vc(c), null === c.blockedOn && Qc.shift();
      }
      var cd = ua.ReactCurrentBatchConfig;
      var dd = true;
      function ed(a, b, c, d) {
        var e = C, f = cd.transition;
        cd.transition = null;
        try {
          C = 1, fd(a, b, c, d);
        } finally {
          C = e, cd.transition = f;
        }
      }
      function gd(a, b, c, d) {
        var e = C, f = cd.transition;
        cd.transition = null;
        try {
          C = 4, fd(a, b, c, d);
        } finally {
          C = e, cd.transition = f;
        }
      }
      function fd(a, b, c, d) {
        if (dd) {
          var e = Yc(a, b, c, d);
          if (null === e) hd(a, b, d, id, c), Sc(a, d);
          else if (Uc(e, a, b, c, d)) d.stopPropagation();
          else if (Sc(a, d), b & 4 && -1 < Rc.indexOf(a)) {
            for (; null !== e; ) {
              var f = Cb(e);
              null !== f && Ec(f);
              f = Yc(a, b, c, d);
              null === f && hd(a, b, d, id, c);
              if (f === e) break;
              e = f;
            }
            null !== e && d.stopPropagation();
          } else hd(a, b, d, null, c);
        }
      }
      var id = null;
      function Yc(a, b, c, d) {
        id = null;
        a = xb(d);
        a = Wc(a);
        if (null !== a) if (b = Vb(a), null === b) a = null;
        else if (c = b.tag, 13 === c) {
          a = Wb(b);
          if (null !== a) return a;
          a = null;
        } else if (3 === c) {
          if (b.stateNode.current.memoizedState.isDehydrated) return 3 === b.tag ? b.stateNode.containerInfo : null;
          a = null;
        } else b !== a && (a = null);
        id = a;
        return null;
      }
      function jd(a) {
        switch (a) {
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
            return 1;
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
          case "toggle":
          case "touchmove":
          case "wheel":
          case "mouseenter":
          case "mouseleave":
          case "pointerenter":
          case "pointerleave":
            return 4;
          case "message":
            switch (ec()) {
              case fc:
                return 1;
              case gc:
                return 4;
              case hc:
              case ic:
                return 16;
              case jc:
                return 536870912;
              default:
                return 16;
            }
          default:
            return 16;
        }
      }
      var kd = null;
      var ld = null;
      var md = null;
      function nd() {
        if (md) return md;
        var a, b = ld, c = b.length, d, e = "value" in kd ? kd.value : kd.textContent, f = e.length;
        for (a = 0; a < c && b[a] === e[a]; a++) ;
        var g = c - a;
        for (d = 1; d <= g && b[c - d] === e[f - d]; d++) ;
        return md = e.slice(a, 1 < d ? 1 - d : void 0);
      }
      function od(a) {
        var b = a.keyCode;
        "charCode" in a ? (a = a.charCode, 0 === a && 13 === b && (a = 13)) : a = b;
        10 === a && (a = 13);
        return 32 <= a || 13 === a ? a : 0;
      }
      function pd() {
        return true;
      }
      function qd() {
        return false;
      }
      function rd(a) {
        function b(b2, d, e, f, g) {
          this._reactName = b2;
          this._targetInst = e;
          this.type = d;
          this.nativeEvent = f;
          this.target = g;
          this.currentTarget = null;
          for (var c in a) a.hasOwnProperty(c) && (b2 = a[c], this[c] = b2 ? b2(f) : f[c]);
          this.isDefaultPrevented = (null != f.defaultPrevented ? f.defaultPrevented : false === f.returnValue) ? pd : qd;
          this.isPropagationStopped = qd;
          return this;
        }
        A(b.prototype, { preventDefault: function() {
          this.defaultPrevented = true;
          var a2 = this.nativeEvent;
          a2 && (a2.preventDefault ? a2.preventDefault() : "unknown" !== typeof a2.returnValue && (a2.returnValue = false), this.isDefaultPrevented = pd);
        }, stopPropagation: function() {
          var a2 = this.nativeEvent;
          a2 && (a2.stopPropagation ? a2.stopPropagation() : "unknown" !== typeof a2.cancelBubble && (a2.cancelBubble = true), this.isPropagationStopped = pd);
        }, persist: function() {
        }, isPersistent: pd });
        return b;
      }
      var sd = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(a) {
        return a.timeStamp || Date.now();
      }, defaultPrevented: 0, isTrusted: 0 };
      var td = rd(sd);
      var ud = A({}, sd, { view: 0, detail: 0 });
      var vd = rd(ud);
      var wd;
      var xd;
      var yd;
      var Ad = A({}, ud, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: zd, button: 0, buttons: 0, relatedTarget: function(a) {
        return void 0 === a.relatedTarget ? a.fromElement === a.srcElement ? a.toElement : a.fromElement : a.relatedTarget;
      }, movementX: function(a) {
        if ("movementX" in a) return a.movementX;
        a !== yd && (yd && "mousemove" === a.type ? (wd = a.screenX - yd.screenX, xd = a.screenY - yd.screenY) : xd = wd = 0, yd = a);
        return wd;
      }, movementY: function(a) {
        return "movementY" in a ? a.movementY : xd;
      } });
      var Bd = rd(Ad);
      var Cd = A({}, Ad, { dataTransfer: 0 });
      var Dd = rd(Cd);
      var Ed = A({}, ud, { relatedTarget: 0 });
      var Fd = rd(Ed);
      var Gd = A({}, sd, { animationName: 0, elapsedTime: 0, pseudoElement: 0 });
      var Hd = rd(Gd);
      var Id = A({}, sd, { clipboardData: function(a) {
        return "clipboardData" in a ? a.clipboardData : window.clipboardData;
      } });
      var Jd = rd(Id);
      var Kd = A({}, sd, { data: 0 });
      var Ld = rd(Kd);
      var Md = {
        Esc: "Escape",
        Spacebar: " ",
        Left: "ArrowLeft",
        Up: "ArrowUp",
        Right: "ArrowRight",
        Down: "ArrowDown",
        Del: "Delete",
        Win: "OS",
        Menu: "ContextMenu",
        Apps: "ContextMenu",
        Scroll: "ScrollLock",
        MozPrintableKey: "Unidentified"
      };
      var Nd = {
        8: "Backspace",
        9: "Tab",
        12: "Clear",
        13: "Enter",
        16: "Shift",
        17: "Control",
        18: "Alt",
        19: "Pause",
        20: "CapsLock",
        27: "Escape",
        32: " ",
        33: "PageUp",
        34: "PageDown",
        35: "End",
        36: "Home",
        37: "ArrowLeft",
        38: "ArrowUp",
        39: "ArrowRight",
        40: "ArrowDown",
        45: "Insert",
        46: "Delete",
        112: "F1",
        113: "F2",
        114: "F3",
        115: "F4",
        116: "F5",
        117: "F6",
        118: "F7",
        119: "F8",
        120: "F9",
        121: "F10",
        122: "F11",
        123: "F12",
        144: "NumLock",
        145: "ScrollLock",
        224: "Meta"
      };
      var Od = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
      function Pd(a) {
        var b = this.nativeEvent;
        return b.getModifierState ? b.getModifierState(a) : (a = Od[a]) ? !!b[a] : false;
      }
      function zd() {
        return Pd;
      }
      var Qd = A({}, ud, { key: function(a) {
        if (a.key) {
          var b = Md[a.key] || a.key;
          if ("Unidentified" !== b) return b;
        }
        return "keypress" === a.type ? (a = od(a), 13 === a ? "Enter" : String.fromCharCode(a)) : "keydown" === a.type || "keyup" === a.type ? Nd[a.keyCode] || "Unidentified" : "";
      }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: zd, charCode: function(a) {
        return "keypress" === a.type ? od(a) : 0;
      }, keyCode: function(a) {
        return "keydown" === a.type || "keyup" === a.type ? a.keyCode : 0;
      }, which: function(a) {
        return "keypress" === a.type ? od(a) : "keydown" === a.type || "keyup" === a.type ? a.keyCode : 0;
      } });
      var Rd = rd(Qd);
      var Sd = A({}, Ad, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 });
      var Td = rd(Sd);
      var Ud = A({}, ud, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: zd });
      var Vd = rd(Ud);
      var Wd = A({}, sd, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 });
      var Xd = rd(Wd);
      var Yd = A({}, Ad, {
        deltaX: function(a) {
          return "deltaX" in a ? a.deltaX : "wheelDeltaX" in a ? -a.wheelDeltaX : 0;
        },
        deltaY: function(a) {
          return "deltaY" in a ? a.deltaY : "wheelDeltaY" in a ? -a.wheelDeltaY : "wheelDelta" in a ? -a.wheelDelta : 0;
        },
        deltaZ: 0,
        deltaMode: 0
      });
      var Zd = rd(Yd);
      var $d = [9, 13, 27, 32];
      var ae = ia && "CompositionEvent" in window;
      var be = null;
      ia && "documentMode" in document && (be = document.documentMode);
      var ce = ia && "TextEvent" in window && !be;
      var de = ia && (!ae || be && 8 < be && 11 >= be);
      var ee = String.fromCharCode(32);
      var fe = false;
      function ge(a, b) {
        switch (a) {
          case "keyup":
            return -1 !== $d.indexOf(b.keyCode);
          case "keydown":
            return 229 !== b.keyCode;
          case "keypress":
          case "mousedown":
          case "focusout":
            return true;
          default:
            return false;
        }
      }
      function he(a) {
        a = a.detail;
        return "object" === typeof a && "data" in a ? a.data : null;
      }
      var ie = false;
      function je(a, b) {
        switch (a) {
          case "compositionend":
            return he(b);
          case "keypress":
            if (32 !== b.which) return null;
            fe = true;
            return ee;
          case "textInput":
            return a = b.data, a === ee && fe ? null : a;
          default:
            return null;
        }
      }
      function ke(a, b) {
        if (ie) return "compositionend" === a || !ae && ge(a, b) ? (a = nd(), md = ld = kd = null, ie = false, a) : null;
        switch (a) {
          case "paste":
            return null;
          case "keypress":
            if (!(b.ctrlKey || b.altKey || b.metaKey) || b.ctrlKey && b.altKey) {
              if (b.char && 1 < b.char.length) return b.char;
              if (b.which) return String.fromCharCode(b.which);
            }
            return null;
          case "compositionend":
            return de && "ko" !== b.locale ? null : b.data;
          default:
            return null;
        }
      }
      var le = { color: true, date: true, datetime: true, "datetime-local": true, email: true, month: true, number: true, password: true, range: true, search: true, tel: true, text: true, time: true, url: true, week: true };
      function me(a) {
        var b = a && a.nodeName && a.nodeName.toLowerCase();
        return "input" === b ? !!le[a.type] : "textarea" === b ? true : false;
      }
      function ne(a, b, c, d) {
        Eb(d);
        b = oe(b, "onChange");
        0 < b.length && (c = new td("onChange", "change", null, c, d), a.push({ event: c, listeners: b }));
      }
      var pe = null;
      var qe = null;
      function re(a) {
        se(a, 0);
      }
      function te(a) {
        var b = ue(a);
        if (Wa(b)) return a;
      }
      function ve(a, b) {
        if ("change" === a) return b;
      }
      var we = false;
      if (ia) {
        if (ia) {
          ye = "oninput" in document;
          if (!ye) {
            ze = document.createElement("div");
            ze.setAttribute("oninput", "return;");
            ye = "function" === typeof ze.oninput;
          }
          xe = ye;
        } else xe = false;
        we = xe && (!document.documentMode || 9 < document.documentMode);
      }
      var xe;
      var ye;
      var ze;
      function Ae() {
        pe && (pe.detachEvent("onpropertychange", Be), qe = pe = null);
      }
      function Be(a) {
        if ("value" === a.propertyName && te(qe)) {
          var b = [];
          ne(b, qe, a, xb(a));
          Jb(re, b);
        }
      }
      function Ce(a, b, c) {
        "focusin" === a ? (Ae(), pe = b, qe = c, pe.attachEvent("onpropertychange", Be)) : "focusout" === a && Ae();
      }
      function De(a) {
        if ("selectionchange" === a || "keyup" === a || "keydown" === a) return te(qe);
      }
      function Ee(a, b) {
        if ("click" === a) return te(b);
      }
      function Fe(a, b) {
        if ("input" === a || "change" === a) return te(b);
      }
      function Ge(a, b) {
        return a === b && (0 !== a || 1 / a === 1 / b) || a !== a && b !== b;
      }
      var He = "function" === typeof Object.is ? Object.is : Ge;
      function Ie(a, b) {
        if (He(a, b)) return true;
        if ("object" !== typeof a || null === a || "object" !== typeof b || null === b) return false;
        var c = Object.keys(a), d = Object.keys(b);
        if (c.length !== d.length) return false;
        for (d = 0; d < c.length; d++) {
          var e = c[d];
          if (!ja.call(b, e) || !He(a[e], b[e])) return false;
        }
        return true;
      }
      function Je(a) {
        for (; a && a.firstChild; ) a = a.firstChild;
        return a;
      }
      function Ke(a, b) {
        var c = Je(a);
        a = 0;
        for (var d; c; ) {
          if (3 === c.nodeType) {
            d = a + c.textContent.length;
            if (a <= b && d >= b) return { node: c, offset: b - a };
            a = d;
          }
          a: {
            for (; c; ) {
              if (c.nextSibling) {
                c = c.nextSibling;
                break a;
              }
              c = c.parentNode;
            }
            c = void 0;
          }
          c = Je(c);
        }
      }
      function Le(a, b) {
        return a && b ? a === b ? true : a && 3 === a.nodeType ? false : b && 3 === b.nodeType ? Le(a, b.parentNode) : "contains" in a ? a.contains(b) : a.compareDocumentPosition ? !!(a.compareDocumentPosition(b) & 16) : false : false;
      }
      function Me() {
        for (var a = window, b = Xa(); b instanceof a.HTMLIFrameElement; ) {
          try {
            var c = "string" === typeof b.contentWindow.location.href;
          } catch (d) {
            c = false;
          }
          if (c) a = b.contentWindow;
          else break;
          b = Xa(a.document);
        }
        return b;
      }
      function Ne(a) {
        var b = a && a.nodeName && a.nodeName.toLowerCase();
        return b && ("input" === b && ("text" === a.type || "search" === a.type || "tel" === a.type || "url" === a.type || "password" === a.type) || "textarea" === b || "true" === a.contentEditable);
      }
      function Oe(a) {
        var b = Me(), c = a.focusedElem, d = a.selectionRange;
        if (b !== c && c && c.ownerDocument && Le(c.ownerDocument.documentElement, c)) {
          if (null !== d && Ne(c)) {
            if (b = d.start, a = d.end, void 0 === a && (a = b), "selectionStart" in c) c.selectionStart = b, c.selectionEnd = Math.min(a, c.value.length);
            else if (a = (b = c.ownerDocument || document) && b.defaultView || window, a.getSelection) {
              a = a.getSelection();
              var e = c.textContent.length, f = Math.min(d.start, e);
              d = void 0 === d.end ? f : Math.min(d.end, e);
              !a.extend && f > d && (e = d, d = f, f = e);
              e = Ke(c, f);
              var g = Ke(
                c,
                d
              );
              e && g && (1 !== a.rangeCount || a.anchorNode !== e.node || a.anchorOffset !== e.offset || a.focusNode !== g.node || a.focusOffset !== g.offset) && (b = b.createRange(), b.setStart(e.node, e.offset), a.removeAllRanges(), f > d ? (a.addRange(b), a.extend(g.node, g.offset)) : (b.setEnd(g.node, g.offset), a.addRange(b)));
            }
          }
          b = [];
          for (a = c; a = a.parentNode; ) 1 === a.nodeType && b.push({ element: a, left: a.scrollLeft, top: a.scrollTop });
          "function" === typeof c.focus && c.focus();
          for (c = 0; c < b.length; c++) a = b[c], a.element.scrollLeft = a.left, a.element.scrollTop = a.top;
        }
      }
      var Pe = ia && "documentMode" in document && 11 >= document.documentMode;
      var Qe = null;
      var Re = null;
      var Se = null;
      var Te = false;
      function Ue(a, b, c) {
        var d = c.window === c ? c.document : 9 === c.nodeType ? c : c.ownerDocument;
        Te || null == Qe || Qe !== Xa(d) || (d = Qe, "selectionStart" in d && Ne(d) ? d = { start: d.selectionStart, end: d.selectionEnd } : (d = (d.ownerDocument && d.ownerDocument.defaultView || window).getSelection(), d = { anchorNode: d.anchorNode, anchorOffset: d.anchorOffset, focusNode: d.focusNode, focusOffset: d.focusOffset }), Se && Ie(Se, d) || (Se = d, d = oe(Re, "onSelect"), 0 < d.length && (b = new td("onSelect", "select", null, b, c), a.push({ event: b, listeners: d }), b.target = Qe)));
      }
      function Ve(a, b) {
        var c = {};
        c[a.toLowerCase()] = b.toLowerCase();
        c["Webkit" + a] = "webkit" + b;
        c["Moz" + a] = "moz" + b;
        return c;
      }
      var We = { animationend: Ve("Animation", "AnimationEnd"), animationiteration: Ve("Animation", "AnimationIteration"), animationstart: Ve("Animation", "AnimationStart"), transitionend: Ve("Transition", "TransitionEnd") };
      var Xe = {};
      var Ye = {};
      ia && (Ye = document.createElement("div").style, "AnimationEvent" in window || (delete We.animationend.animation, delete We.animationiteration.animation, delete We.animationstart.animation), "TransitionEvent" in window || delete We.transitionend.transition);
      function Ze(a) {
        if (Xe[a]) return Xe[a];
        if (!We[a]) return a;
        var b = We[a], c;
        for (c in b) if (b.hasOwnProperty(c) && c in Ye) return Xe[a] = b[c];
        return a;
      }
      var $e = Ze("animationend");
      var af = Ze("animationiteration");
      var bf = Ze("animationstart");
      var cf = Ze("transitionend");
      var df = /* @__PURE__ */ new Map();
      var ef = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
      function ff(a, b) {
        df.set(a, b);
        fa(b, [a]);
      }
      for (gf = 0; gf < ef.length; gf++) {
        hf = ef[gf], jf = hf.toLowerCase(), kf = hf[0].toUpperCase() + hf.slice(1);
        ff(jf, "on" + kf);
      }
      var hf;
      var jf;
      var kf;
      var gf;
      ff($e, "onAnimationEnd");
      ff(af, "onAnimationIteration");
      ff(bf, "onAnimationStart");
      ff("dblclick", "onDoubleClick");
      ff("focusin", "onFocus");
      ff("focusout", "onBlur");
      ff(cf, "onTransitionEnd");
      ha("onMouseEnter", ["mouseout", "mouseover"]);
      ha("onMouseLeave", ["mouseout", "mouseover"]);
      ha("onPointerEnter", ["pointerout", "pointerover"]);
      ha("onPointerLeave", ["pointerout", "pointerover"]);
      fa("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
      fa("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
      fa("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
      fa("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
      fa("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
      fa("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
      var lf = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" ");
      var mf = new Set("cancel close invalid load scroll toggle".split(" ").concat(lf));
      function nf2(a, b, c) {
        var d = a.type || "unknown-event";
        a.currentTarget = c;
        Ub(d, b, void 0, a);
        a.currentTarget = null;
      }
      function se(a, b) {
        b = 0 !== (b & 4);
        for (var c = 0; c < a.length; c++) {
          var d = a[c], e = d.event;
          d = d.listeners;
          a: {
            var f = void 0;
            if (b) for (var g = d.length - 1; 0 <= g; g--) {
              var h = d[g], k = h.instance, l = h.currentTarget;
              h = h.listener;
              if (k !== f && e.isPropagationStopped()) break a;
              nf2(e, h, l);
              f = k;
            }
            else for (g = 0; g < d.length; g++) {
              h = d[g];
              k = h.instance;
              l = h.currentTarget;
              h = h.listener;
              if (k !== f && e.isPropagationStopped()) break a;
              nf2(e, h, l);
              f = k;
            }
          }
        }
        if (Qb) throw a = Rb, Qb = false, Rb = null, a;
      }
      function D2(a, b) {
        var c = b[of];
        void 0 === c && (c = b[of] = /* @__PURE__ */ new Set());
        var d = a + "__bubble";
        c.has(d) || (pf(b, a, 2, false), c.add(d));
      }
      function qf(a, b, c) {
        var d = 0;
        b && (d |= 4);
        pf(c, a, d, b);
      }
      var rf = "_reactListening" + Math.random().toString(36).slice(2);
      function sf(a) {
        if (!a[rf]) {
          a[rf] = true;
          da.forEach(function(b2) {
            "selectionchange" !== b2 && (mf.has(b2) || qf(b2, false, a), qf(b2, true, a));
          });
          var b = 9 === a.nodeType ? a : a.ownerDocument;
          null === b || b[rf] || (b[rf] = true, qf("selectionchange", false, b));
        }
      }
      function pf(a, b, c, d) {
        switch (jd(b)) {
          case 1:
            var e = ed;
            break;
          case 4:
            e = gd;
            break;
          default:
            e = fd;
        }
        c = e.bind(null, b, c, a);
        e = void 0;
        !Lb || "touchstart" !== b && "touchmove" !== b && "wheel" !== b || (e = true);
        d ? void 0 !== e ? a.addEventListener(b, c, { capture: true, passive: e }) : a.addEventListener(b, c, true) : void 0 !== e ? a.addEventListener(b, c, { passive: e }) : a.addEventListener(b, c, false);
      }
      function hd(a, b, c, d, e) {
        var f = d;
        if (0 === (b & 1) && 0 === (b & 2) && null !== d) a: for (; ; ) {
          if (null === d) return;
          var g = d.tag;
          if (3 === g || 4 === g) {
            var h = d.stateNode.containerInfo;
            if (h === e || 8 === h.nodeType && h.parentNode === e) break;
            if (4 === g) for (g = d.return; null !== g; ) {
              var k = g.tag;
              if (3 === k || 4 === k) {
                if (k = g.stateNode.containerInfo, k === e || 8 === k.nodeType && k.parentNode === e) return;
              }
              g = g.return;
            }
            for (; null !== h; ) {
              g = Wc(h);
              if (null === g) return;
              k = g.tag;
              if (5 === k || 6 === k) {
                d = f = g;
                continue a;
              }
              h = h.parentNode;
            }
          }
          d = d.return;
        }
        Jb(function() {
          var d2 = f, e2 = xb(c), g2 = [];
          a: {
            var h2 = df.get(a);
            if (void 0 !== h2) {
              var k2 = td, n = a;
              switch (a) {
                case "keypress":
                  if (0 === od(c)) break a;
                case "keydown":
                case "keyup":
                  k2 = Rd;
                  break;
                case "focusin":
                  n = "focus";
                  k2 = Fd;
                  break;
                case "focusout":
                  n = "blur";
                  k2 = Fd;
                  break;
                case "beforeblur":
                case "afterblur":
                  k2 = Fd;
                  break;
                case "click":
                  if (2 === c.button) break a;
                case "auxclick":
                case "dblclick":
                case "mousedown":
                case "mousemove":
                case "mouseup":
                case "mouseout":
                case "mouseover":
                case "contextmenu":
                  k2 = Bd;
                  break;
                case "drag":
                case "dragend":
                case "dragenter":
                case "dragexit":
                case "dragleave":
                case "dragover":
                case "dragstart":
                case "drop":
                  k2 = Dd;
                  break;
                case "touchcancel":
                case "touchend":
                case "touchmove":
                case "touchstart":
                  k2 = Vd;
                  break;
                case $e:
                case af:
                case bf:
                  k2 = Hd;
                  break;
                case cf:
                  k2 = Xd;
                  break;
                case "scroll":
                  k2 = vd;
                  break;
                case "wheel":
                  k2 = Zd;
                  break;
                case "copy":
                case "cut":
                case "paste":
                  k2 = Jd;
                  break;
                case "gotpointercapture":
                case "lostpointercapture":
                case "pointercancel":
                case "pointerdown":
                case "pointermove":
                case "pointerout":
                case "pointerover":
                case "pointerup":
                  k2 = Td;
              }
              var t = 0 !== (b & 4), J = !t && "scroll" === a, x = t ? null !== h2 ? h2 + "Capture" : null : h2;
              t = [];
              for (var w = d2, u; null !== w; ) {
                u = w;
                var F = u.stateNode;
                5 === u.tag && null !== F && (u = F, null !== x && (F = Kb(w, x), null != F && t.push(tf(w, F, u))));
                if (J) break;
                w = w.return;
              }
              0 < t.length && (h2 = new k2(h2, n, null, c, e2), g2.push({ event: h2, listeners: t }));
            }
          }
          if (0 === (b & 7)) {
            a: {
              h2 = "mouseover" === a || "pointerover" === a;
              k2 = "mouseout" === a || "pointerout" === a;
              if (h2 && c !== wb && (n = c.relatedTarget || c.fromElement) && (Wc(n) || n[uf])) break a;
              if (k2 || h2) {
                h2 = e2.window === e2 ? e2 : (h2 = e2.ownerDocument) ? h2.defaultView || h2.parentWindow : window;
                if (k2) {
                  if (n = c.relatedTarget || c.toElement, k2 = d2, n = n ? Wc(n) : null, null !== n && (J = Vb(n), n !== J || 5 !== n.tag && 6 !== n.tag)) n = null;
                } else k2 = null, n = d2;
                if (k2 !== n) {
                  t = Bd;
                  F = "onMouseLeave";
                  x = "onMouseEnter";
                  w = "mouse";
                  if ("pointerout" === a || "pointerover" === a) t = Td, F = "onPointerLeave", x = "onPointerEnter", w = "pointer";
                  J = null == k2 ? h2 : ue(k2);
                  u = null == n ? h2 : ue(n);
                  h2 = new t(F, w + "leave", k2, c, e2);
                  h2.target = J;
                  h2.relatedTarget = u;
                  F = null;
                  Wc(e2) === d2 && (t = new t(x, w + "enter", n, c, e2), t.target = u, t.relatedTarget = J, F = t);
                  J = F;
                  if (k2 && n) b: {
                    t = k2;
                    x = n;
                    w = 0;
                    for (u = t; u; u = vf(u)) w++;
                    u = 0;
                    for (F = x; F; F = vf(F)) u++;
                    for (; 0 < w - u; ) t = vf(t), w--;
                    for (; 0 < u - w; ) x = vf(x), u--;
                    for (; w--; ) {
                      if (t === x || null !== x && t === x.alternate) break b;
                      t = vf(t);
                      x = vf(x);
                    }
                    t = null;
                  }
                  else t = null;
                  null !== k2 && wf(g2, h2, k2, t, false);
                  null !== n && null !== J && wf(g2, J, n, t, true);
                }
              }
            }
            a: {
              h2 = d2 ? ue(d2) : window;
              k2 = h2.nodeName && h2.nodeName.toLowerCase();
              if ("select" === k2 || "input" === k2 && "file" === h2.type) var na = ve;
              else if (me(h2)) if (we) na = Fe;
              else {
                na = De;
                var xa = Ce;
              }
              else (k2 = h2.nodeName) && "input" === k2.toLowerCase() && ("checkbox" === h2.type || "radio" === h2.type) && (na = Ee);
              if (na && (na = na(a, d2))) {
                ne(g2, na, c, e2);
                break a;
              }
              xa && xa(a, h2, d2);
              "focusout" === a && (xa = h2._wrapperState) && xa.controlled && "number" === h2.type && cb(h2, "number", h2.value);
            }
            xa = d2 ? ue(d2) : window;
            switch (a) {
              case "focusin":
                if (me(xa) || "true" === xa.contentEditable) Qe = xa, Re = d2, Se = null;
                break;
              case "focusout":
                Se = Re = Qe = null;
                break;
              case "mousedown":
                Te = true;
                break;
              case "contextmenu":
              case "mouseup":
              case "dragend":
                Te = false;
                Ue(g2, c, e2);
                break;
              case "selectionchange":
                if (Pe) break;
              case "keydown":
              case "keyup":
                Ue(g2, c, e2);
            }
            var $a;
            if (ae) b: {
              switch (a) {
                case "compositionstart":
                  var ba = "onCompositionStart";
                  break b;
                case "compositionend":
                  ba = "onCompositionEnd";
                  break b;
                case "compositionupdate":
                  ba = "onCompositionUpdate";
                  break b;
              }
              ba = void 0;
            }
            else ie ? ge(a, c) && (ba = "onCompositionEnd") : "keydown" === a && 229 === c.keyCode && (ba = "onCompositionStart");
            ba && (de && "ko" !== c.locale && (ie || "onCompositionStart" !== ba ? "onCompositionEnd" === ba && ie && ($a = nd()) : (kd = e2, ld = "value" in kd ? kd.value : kd.textContent, ie = true)), xa = oe(d2, ba), 0 < xa.length && (ba = new Ld(ba, a, null, c, e2), g2.push({ event: ba, listeners: xa }), $a ? ba.data = $a : ($a = he(c), null !== $a && (ba.data = $a))));
            if ($a = ce ? je(a, c) : ke(a, c)) d2 = oe(d2, "onBeforeInput"), 0 < d2.length && (e2 = new Ld("onBeforeInput", "beforeinput", null, c, e2), g2.push({ event: e2, listeners: d2 }), e2.data = $a);
          }
          se(g2, b);
        });
      }
      function tf(a, b, c) {
        return { instance: a, listener: b, currentTarget: c };
      }
      function oe(a, b) {
        for (var c = b + "Capture", d = []; null !== a; ) {
          var e = a, f = e.stateNode;
          5 === e.tag && null !== f && (e = f, f = Kb(a, c), null != f && d.unshift(tf(a, f, e)), f = Kb(a, b), null != f && d.push(tf(a, f, e)));
          a = a.return;
        }
        return d;
      }
      function vf(a) {
        if (null === a) return null;
        do
          a = a.return;
        while (a && 5 !== a.tag);
        return a ? a : null;
      }
      function wf(a, b, c, d, e) {
        for (var f = b._reactName, g = []; null !== c && c !== d; ) {
          var h = c, k = h.alternate, l = h.stateNode;
          if (null !== k && k === d) break;
          5 === h.tag && null !== l && (h = l, e ? (k = Kb(c, f), null != k && g.unshift(tf(c, k, h))) : e || (k = Kb(c, f), null != k && g.push(tf(c, k, h))));
          c = c.return;
        }
        0 !== g.length && a.push({ event: b, listeners: g });
      }
      var xf = /\r\n?/g;
      var yf = /\u0000|\uFFFD/g;
      function zf(a) {
        return ("string" === typeof a ? a : "" + a).replace(xf, "\n").replace(yf, "");
      }
      function Af(a, b, c) {
        b = zf(b);
        if (zf(a) !== b && c) throw Error(p(425));
      }
      function Bf() {
      }
      var Cf = null;
      var Df = null;
      function Ef(a, b) {
        return "textarea" === a || "noscript" === a || "string" === typeof b.children || "number" === typeof b.children || "object" === typeof b.dangerouslySetInnerHTML && null !== b.dangerouslySetInnerHTML && null != b.dangerouslySetInnerHTML.__html;
      }
      var Ff = "function" === typeof setTimeout ? setTimeout : void 0;
      var Gf = "function" === typeof clearTimeout ? clearTimeout : void 0;
      var Hf = "function" === typeof Promise ? Promise : void 0;
      var Jf = "function" === typeof queueMicrotask ? queueMicrotask : "undefined" !== typeof Hf ? function(a) {
        return Hf.resolve(null).then(a).catch(If);
      } : Ff;
      function If(a) {
        setTimeout(function() {
          throw a;
        });
      }
      function Kf(a, b) {
        var c = b, d = 0;
        do {
          var e = c.nextSibling;
          a.removeChild(c);
          if (e && 8 === e.nodeType) if (c = e.data, "/$" === c) {
            if (0 === d) {
              a.removeChild(e);
              bd(b);
              return;
            }
            d--;
          } else "$" !== c && "$?" !== c && "$!" !== c || d++;
          c = e;
        } while (c);
        bd(b);
      }
      function Lf(a) {
        for (; null != a; a = a.nextSibling) {
          var b = a.nodeType;
          if (1 === b || 3 === b) break;
          if (8 === b) {
            b = a.data;
            if ("$" === b || "$!" === b || "$?" === b) break;
            if ("/$" === b) return null;
          }
        }
        return a;
      }
      function Mf(a) {
        a = a.previousSibling;
        for (var b = 0; a; ) {
          if (8 === a.nodeType) {
            var c = a.data;
            if ("$" === c || "$!" === c || "$?" === c) {
              if (0 === b) return a;
              b--;
            } else "/$" === c && b++;
          }
          a = a.previousSibling;
        }
        return null;
      }
      var Nf = Math.random().toString(36).slice(2);
      var Of = "__reactFiber$" + Nf;
      var Pf = "__reactProps$" + Nf;
      var uf = "__reactContainer$" + Nf;
      var of = "__reactEvents$" + Nf;
      var Qf = "__reactListeners$" + Nf;
      var Rf = "__reactHandles$" + Nf;
      function Wc(a) {
        var b = a[Of];
        if (b) return b;
        for (var c = a.parentNode; c; ) {
          if (b = c[uf] || c[Of]) {
            c = b.alternate;
            if (null !== b.child || null !== c && null !== c.child) for (a = Mf(a); null !== a; ) {
              if (c = a[Of]) return c;
              a = Mf(a);
            }
            return b;
          }
          a = c;
          c = a.parentNode;
        }
        return null;
      }
      function Cb(a) {
        a = a[Of] || a[uf];
        return !a || 5 !== a.tag && 6 !== a.tag && 13 !== a.tag && 3 !== a.tag ? null : a;
      }
      function ue(a) {
        if (5 === a.tag || 6 === a.tag) return a.stateNode;
        throw Error(p(33));
      }
      function Db(a) {
        return a[Pf] || null;
      }
      var Sf = [];
      var Tf = -1;
      function Uf(a) {
        return { current: a };
      }
      function E(a) {
        0 > Tf || (a.current = Sf[Tf], Sf[Tf] = null, Tf--);
      }
      function G(a, b) {
        Tf++;
        Sf[Tf] = a.current;
        a.current = b;
      }
      var Vf = {};
      var H = Uf(Vf);
      var Wf = Uf(false);
      var Xf = Vf;
      function Yf(a, b) {
        var c = a.type.contextTypes;
        if (!c) return Vf;
        var d = a.stateNode;
        if (d && d.__reactInternalMemoizedUnmaskedChildContext === b) return d.__reactInternalMemoizedMaskedChildContext;
        var e = {}, f;
        for (f in c) e[f] = b[f];
        d && (a = a.stateNode, a.__reactInternalMemoizedUnmaskedChildContext = b, a.__reactInternalMemoizedMaskedChildContext = e);
        return e;
      }
      function Zf(a) {
        a = a.childContextTypes;
        return null !== a && void 0 !== a;
      }
      function $f() {
        E(Wf);
        E(H);
      }
      function ag(a, b, c) {
        if (H.current !== Vf) throw Error(p(168));
        G(H, b);
        G(Wf, c);
      }
      function bg(a, b, c) {
        var d = a.stateNode;
        b = b.childContextTypes;
        if ("function" !== typeof d.getChildContext) return c;
        d = d.getChildContext();
        for (var e in d) if (!(e in b)) throw Error(p(108, Ra(a) || "Unknown", e));
        return A({}, c, d);
      }
      function cg(a) {
        a = (a = a.stateNode) && a.__reactInternalMemoizedMergedChildContext || Vf;
        Xf = H.current;
        G(H, a);
        G(Wf, Wf.current);
        return true;
      }
      function dg(a, b, c) {
        var d = a.stateNode;
        if (!d) throw Error(p(169));
        c ? (a = bg(a, b, Xf), d.__reactInternalMemoizedMergedChildContext = a, E(Wf), E(H), G(H, a)) : E(Wf);
        G(Wf, c);
      }
      var eg = null;
      var fg = false;
      var gg = false;
      function hg(a) {
        null === eg ? eg = [a] : eg.push(a);
      }
      function ig(a) {
        fg = true;
        hg(a);
      }
      function jg() {
        if (!gg && null !== eg) {
          gg = true;
          var a = 0, b = C;
          try {
            var c = eg;
            for (C = 1; a < c.length; a++) {
              var d = c[a];
              do
                d = d(true);
              while (null !== d);
            }
            eg = null;
            fg = false;
          } catch (e) {
            throw null !== eg && (eg = eg.slice(a + 1)), ac(fc, jg), e;
          } finally {
            C = b, gg = false;
          }
        }
        return null;
      }
      var kg = [];
      var lg = 0;
      var mg = null;
      var ng = 0;
      var og = [];
      var pg = 0;
      var qg = null;
      var rg = 1;
      var sg = "";
      function tg(a, b) {
        kg[lg++] = ng;
        kg[lg++] = mg;
        mg = a;
        ng = b;
      }
      function ug(a, b, c) {
        og[pg++] = rg;
        og[pg++] = sg;
        og[pg++] = qg;
        qg = a;
        var d = rg;
        a = sg;
        var e = 32 - oc(d) - 1;
        d &= ~(1 << e);
        c += 1;
        var f = 32 - oc(b) + e;
        if (30 < f) {
          var g = e - e % 5;
          f = (d & (1 << g) - 1).toString(32);
          d >>= g;
          e -= g;
          rg = 1 << 32 - oc(b) + e | c << e | d;
          sg = f + a;
        } else rg = 1 << f | c << e | d, sg = a;
      }
      function vg(a) {
        null !== a.return && (tg(a, 1), ug(a, 1, 0));
      }
      function wg(a) {
        for (; a === mg; ) mg = kg[--lg], kg[lg] = null, ng = kg[--lg], kg[lg] = null;
        for (; a === qg; ) qg = og[--pg], og[pg] = null, sg = og[--pg], og[pg] = null, rg = og[--pg], og[pg] = null;
      }
      var xg = null;
      var yg = null;
      var I = false;
      var zg = null;
      function Ag(a, b) {
        var c = Bg(5, null, null, 0);
        c.elementType = "DELETED";
        c.stateNode = b;
        c.return = a;
        b = a.deletions;
        null === b ? (a.deletions = [c], a.flags |= 16) : b.push(c);
      }
      function Cg(a, b) {
        switch (a.tag) {
          case 5:
            var c = a.type;
            b = 1 !== b.nodeType || c.toLowerCase() !== b.nodeName.toLowerCase() ? null : b;
            return null !== b ? (a.stateNode = b, xg = a, yg = Lf(b.firstChild), true) : false;
          case 6:
            return b = "" === a.pendingProps || 3 !== b.nodeType ? null : b, null !== b ? (a.stateNode = b, xg = a, yg = null, true) : false;
          case 13:
            return b = 8 !== b.nodeType ? null : b, null !== b ? (c = null !== qg ? { id: rg, overflow: sg } : null, a.memoizedState = { dehydrated: b, treeContext: c, retryLane: 1073741824 }, c = Bg(18, null, null, 0), c.stateNode = b, c.return = a, a.child = c, xg = a, yg = null, true) : false;
          default:
            return false;
        }
      }
      function Dg(a) {
        return 0 !== (a.mode & 1) && 0 === (a.flags & 128);
      }
      function Eg(a) {
        if (I) {
          var b = yg;
          if (b) {
            var c = b;
            if (!Cg(a, b)) {
              if (Dg(a)) throw Error(p(418));
              b = Lf(c.nextSibling);
              var d = xg;
              b && Cg(a, b) ? Ag(d, c) : (a.flags = a.flags & -4097 | 2, I = false, xg = a);
            }
          } else {
            if (Dg(a)) throw Error(p(418));
            a.flags = a.flags & -4097 | 2;
            I = false;
            xg = a;
          }
        }
      }
      function Fg(a) {
        for (a = a.return; null !== a && 5 !== a.tag && 3 !== a.tag && 13 !== a.tag; ) a = a.return;
        xg = a;
      }
      function Gg(a) {
        if (a !== xg) return false;
        if (!I) return Fg(a), I = true, false;
        var b;
        (b = 3 !== a.tag) && !(b = 5 !== a.tag) && (b = a.type, b = "head" !== b && "body" !== b && !Ef(a.type, a.memoizedProps));
        if (b && (b = yg)) {
          if (Dg(a)) throw Hg(), Error(p(418));
          for (; b; ) Ag(a, b), b = Lf(b.nextSibling);
        }
        Fg(a);
        if (13 === a.tag) {
          a = a.memoizedState;
          a = null !== a ? a.dehydrated : null;
          if (!a) throw Error(p(317));
          a: {
            a = a.nextSibling;
            for (b = 0; a; ) {
              if (8 === a.nodeType) {
                var c = a.data;
                if ("/$" === c) {
                  if (0 === b) {
                    yg = Lf(a.nextSibling);
                    break a;
                  }
                  b--;
                } else "$" !== c && "$!" !== c && "$?" !== c || b++;
              }
              a = a.nextSibling;
            }
            yg = null;
          }
        } else yg = xg ? Lf(a.stateNode.nextSibling) : null;
        return true;
      }
      function Hg() {
        for (var a = yg; a; ) a = Lf(a.nextSibling);
      }
      function Ig() {
        yg = xg = null;
        I = false;
      }
      function Jg(a) {
        null === zg ? zg = [a] : zg.push(a);
      }
      var Kg = ua.ReactCurrentBatchConfig;
      function Lg(a, b, c) {
        a = c.ref;
        if (null !== a && "function" !== typeof a && "object" !== typeof a) {
          if (c._owner) {
            c = c._owner;
            if (c) {
              if (1 !== c.tag) throw Error(p(309));
              var d = c.stateNode;
            }
            if (!d) throw Error(p(147, a));
            var e = d, f = "" + a;
            if (null !== b && null !== b.ref && "function" === typeof b.ref && b.ref._stringRef === f) return b.ref;
            b = function(a2) {
              var b2 = e.refs;
              null === a2 ? delete b2[f] : b2[f] = a2;
            };
            b._stringRef = f;
            return b;
          }
          if ("string" !== typeof a) throw Error(p(284));
          if (!c._owner) throw Error(p(290, a));
        }
        return a;
      }
      function Mg(a, b) {
        a = Object.prototype.toString.call(b);
        throw Error(p(31, "[object Object]" === a ? "object with keys {" + Object.keys(b).join(", ") + "}" : a));
      }
      function Ng(a) {
        var b = a._init;
        return b(a._payload);
      }
      function Og(a) {
        function b(b2, c2) {
          if (a) {
            var d2 = b2.deletions;
            null === d2 ? (b2.deletions = [c2], b2.flags |= 16) : d2.push(c2);
          }
        }
        function c(c2, d2) {
          if (!a) return null;
          for (; null !== d2; ) b(c2, d2), d2 = d2.sibling;
          return null;
        }
        function d(a2, b2) {
          for (a2 = /* @__PURE__ */ new Map(); null !== b2; ) null !== b2.key ? a2.set(b2.key, b2) : a2.set(b2.index, b2), b2 = b2.sibling;
          return a2;
        }
        function e(a2, b2) {
          a2 = Pg(a2, b2);
          a2.index = 0;
          a2.sibling = null;
          return a2;
        }
        function f(b2, c2, d2) {
          b2.index = d2;
          if (!a) return b2.flags |= 1048576, c2;
          d2 = b2.alternate;
          if (null !== d2) return d2 = d2.index, d2 < c2 ? (b2.flags |= 2, c2) : d2;
          b2.flags |= 2;
          return c2;
        }
        function g(b2) {
          a && null === b2.alternate && (b2.flags |= 2);
          return b2;
        }
        function h(a2, b2, c2, d2) {
          if (null === b2 || 6 !== b2.tag) return b2 = Qg(c2, a2.mode, d2), b2.return = a2, b2;
          b2 = e(b2, c2);
          b2.return = a2;
          return b2;
        }
        function k(a2, b2, c2, d2) {
          var f2 = c2.type;
          if (f2 === ya) return m2(a2, b2, c2.props.children, d2, c2.key);
          if (null !== b2 && (b2.elementType === f2 || "object" === typeof f2 && null !== f2 && f2.$$typeof === Ha && Ng(f2) === b2.type)) return d2 = e(b2, c2.props), d2.ref = Lg(a2, b2, c2), d2.return = a2, d2;
          d2 = Rg(c2.type, c2.key, c2.props, null, a2.mode, d2);
          d2.ref = Lg(a2, b2, c2);
          d2.return = a2;
          return d2;
        }
        function l(a2, b2, c2, d2) {
          if (null === b2 || 4 !== b2.tag || b2.stateNode.containerInfo !== c2.containerInfo || b2.stateNode.implementation !== c2.implementation) return b2 = Sg(c2, a2.mode, d2), b2.return = a2, b2;
          b2 = e(b2, c2.children || []);
          b2.return = a2;
          return b2;
        }
        function m2(a2, b2, c2, d2, f2) {
          if (null === b2 || 7 !== b2.tag) return b2 = Tg(c2, a2.mode, d2, f2), b2.return = a2, b2;
          b2 = e(b2, c2);
          b2.return = a2;
          return b2;
        }
        function q(a2, b2, c2) {
          if ("string" === typeof b2 && "" !== b2 || "number" === typeof b2) return b2 = Qg("" + b2, a2.mode, c2), b2.return = a2, b2;
          if ("object" === typeof b2 && null !== b2) {
            switch (b2.$$typeof) {
              case va:
                return c2 = Rg(b2.type, b2.key, b2.props, null, a2.mode, c2), c2.ref = Lg(a2, null, b2), c2.return = a2, c2;
              case wa:
                return b2 = Sg(b2, a2.mode, c2), b2.return = a2, b2;
              case Ha:
                var d2 = b2._init;
                return q(a2, d2(b2._payload), c2);
            }
            if (eb(b2) || Ka(b2)) return b2 = Tg(b2, a2.mode, c2, null), b2.return = a2, b2;
            Mg(a2, b2);
          }
          return null;
        }
        function r(a2, b2, c2, d2) {
          var e2 = null !== b2 ? b2.key : null;
          if ("string" === typeof c2 && "" !== c2 || "number" === typeof c2) return null !== e2 ? null : h(a2, b2, "" + c2, d2);
          if ("object" === typeof c2 && null !== c2) {
            switch (c2.$$typeof) {
              case va:
                return c2.key === e2 ? k(a2, b2, c2, d2) : null;
              case wa:
                return c2.key === e2 ? l(a2, b2, c2, d2) : null;
              case Ha:
                return e2 = c2._init, r(
                  a2,
                  b2,
                  e2(c2._payload),
                  d2
                );
            }
            if (eb(c2) || Ka(c2)) return null !== e2 ? null : m2(a2, b2, c2, d2, null);
            Mg(a2, c2);
          }
          return null;
        }
        function y(a2, b2, c2, d2, e2) {
          if ("string" === typeof d2 && "" !== d2 || "number" === typeof d2) return a2 = a2.get(c2) || null, h(b2, a2, "" + d2, e2);
          if ("object" === typeof d2 && null !== d2) {
            switch (d2.$$typeof) {
              case va:
                return a2 = a2.get(null === d2.key ? c2 : d2.key) || null, k(b2, a2, d2, e2);
              case wa:
                return a2 = a2.get(null === d2.key ? c2 : d2.key) || null, l(b2, a2, d2, e2);
              case Ha:
                var f2 = d2._init;
                return y(a2, b2, c2, f2(d2._payload), e2);
            }
            if (eb(d2) || Ka(d2)) return a2 = a2.get(c2) || null, m2(b2, a2, d2, e2, null);
            Mg(b2, d2);
          }
          return null;
        }
        function n(e2, g2, h2, k2) {
          for (var l2 = null, m3 = null, u = g2, w = g2 = 0, x = null; null !== u && w < h2.length; w++) {
            u.index > w ? (x = u, u = null) : x = u.sibling;
            var n2 = r(e2, u, h2[w], k2);
            if (null === n2) {
              null === u && (u = x);
              break;
            }
            a && u && null === n2.alternate && b(e2, u);
            g2 = f(n2, g2, w);
            null === m3 ? l2 = n2 : m3.sibling = n2;
            m3 = n2;
            u = x;
          }
          if (w === h2.length) return c(e2, u), I && tg(e2, w), l2;
          if (null === u) {
            for (; w < h2.length; w++) u = q(e2, h2[w], k2), null !== u && (g2 = f(u, g2, w), null === m3 ? l2 = u : m3.sibling = u, m3 = u);
            I && tg(e2, w);
            return l2;
          }
          for (u = d(e2, u); w < h2.length; w++) x = y(u, e2, w, h2[w], k2), null !== x && (a && null !== x.alternate && u.delete(null === x.key ? w : x.key), g2 = f(x, g2, w), null === m3 ? l2 = x : m3.sibling = x, m3 = x);
          a && u.forEach(function(a2) {
            return b(e2, a2);
          });
          I && tg(e2, w);
          return l2;
        }
        function t(e2, g2, h2, k2) {
          var l2 = Ka(h2);
          if ("function" !== typeof l2) throw Error(p(150));
          h2 = l2.call(h2);
          if (null == h2) throw Error(p(151));
          for (var u = l2 = null, m3 = g2, w = g2 = 0, x = null, n2 = h2.next(); null !== m3 && !n2.done; w++, n2 = h2.next()) {
            m3.index > w ? (x = m3, m3 = null) : x = m3.sibling;
            var t2 = r(e2, m3, n2.value, k2);
            if (null === t2) {
              null === m3 && (m3 = x);
              break;
            }
            a && m3 && null === t2.alternate && b(e2, m3);
            g2 = f(t2, g2, w);
            null === u ? l2 = t2 : u.sibling = t2;
            u = t2;
            m3 = x;
          }
          if (n2.done) return c(
            e2,
            m3
          ), I && tg(e2, w), l2;
          if (null === m3) {
            for (; !n2.done; w++, n2 = h2.next()) n2 = q(e2, n2.value, k2), null !== n2 && (g2 = f(n2, g2, w), null === u ? l2 = n2 : u.sibling = n2, u = n2);
            I && tg(e2, w);
            return l2;
          }
          for (m3 = d(e2, m3); !n2.done; w++, n2 = h2.next()) n2 = y(m3, e2, w, n2.value, k2), null !== n2 && (a && null !== n2.alternate && m3.delete(null === n2.key ? w : n2.key), g2 = f(n2, g2, w), null === u ? l2 = n2 : u.sibling = n2, u = n2);
          a && m3.forEach(function(a2) {
            return b(e2, a2);
          });
          I && tg(e2, w);
          return l2;
        }
        function J(a2, d2, f2, h2) {
          "object" === typeof f2 && null !== f2 && f2.type === ya && null === f2.key && (f2 = f2.props.children);
          if ("object" === typeof f2 && null !== f2) {
            switch (f2.$$typeof) {
              case va:
                a: {
                  for (var k2 = f2.key, l2 = d2; null !== l2; ) {
                    if (l2.key === k2) {
                      k2 = f2.type;
                      if (k2 === ya) {
                        if (7 === l2.tag) {
                          c(a2, l2.sibling);
                          d2 = e(l2, f2.props.children);
                          d2.return = a2;
                          a2 = d2;
                          break a;
                        }
                      } else if (l2.elementType === k2 || "object" === typeof k2 && null !== k2 && k2.$$typeof === Ha && Ng(k2) === l2.type) {
                        c(a2, l2.sibling);
                        d2 = e(l2, f2.props);
                        d2.ref = Lg(a2, l2, f2);
                        d2.return = a2;
                        a2 = d2;
                        break a;
                      }
                      c(a2, l2);
                      break;
                    } else b(a2, l2);
                    l2 = l2.sibling;
                  }
                  f2.type === ya ? (d2 = Tg(f2.props.children, a2.mode, h2, f2.key), d2.return = a2, a2 = d2) : (h2 = Rg(f2.type, f2.key, f2.props, null, a2.mode, h2), h2.ref = Lg(a2, d2, f2), h2.return = a2, a2 = h2);
                }
                return g(a2);
              case wa:
                a: {
                  for (l2 = f2.key; null !== d2; ) {
                    if (d2.key === l2) if (4 === d2.tag && d2.stateNode.containerInfo === f2.containerInfo && d2.stateNode.implementation === f2.implementation) {
                      c(a2, d2.sibling);
                      d2 = e(d2, f2.children || []);
                      d2.return = a2;
                      a2 = d2;
                      break a;
                    } else {
                      c(a2, d2);
                      break;
                    }
                    else b(a2, d2);
                    d2 = d2.sibling;
                  }
                  d2 = Sg(f2, a2.mode, h2);
                  d2.return = a2;
                  a2 = d2;
                }
                return g(a2);
              case Ha:
                return l2 = f2._init, J(a2, d2, l2(f2._payload), h2);
            }
            if (eb(f2)) return n(a2, d2, f2, h2);
            if (Ka(f2)) return t(a2, d2, f2, h2);
            Mg(a2, f2);
          }
          return "string" === typeof f2 && "" !== f2 || "number" === typeof f2 ? (f2 = "" + f2, null !== d2 && 6 === d2.tag ? (c(a2, d2.sibling), d2 = e(d2, f2), d2.return = a2, a2 = d2) : (c(a2, d2), d2 = Qg(f2, a2.mode, h2), d2.return = a2, a2 = d2), g(a2)) : c(a2, d2);
        }
        return J;
      }
      var Ug = Og(true);
      var Vg = Og(false);
      var Wg = Uf(null);
      var Xg = null;
      var Yg = null;
      var Zg = null;
      function $g() {
        Zg = Yg = Xg = null;
      }
      function ah(a) {
        var b = Wg.current;
        E(Wg);
        a._currentValue = b;
      }
      function bh(a, b, c) {
        for (; null !== a; ) {
          var d = a.alternate;
          (a.childLanes & b) !== b ? (a.childLanes |= b, null !== d && (d.childLanes |= b)) : null !== d && (d.childLanes & b) !== b && (d.childLanes |= b);
          if (a === c) break;
          a = a.return;
        }
      }
      function ch(a, b) {
        Xg = a;
        Zg = Yg = null;
        a = a.dependencies;
        null !== a && null !== a.firstContext && (0 !== (a.lanes & b) && (dh = true), a.firstContext = null);
      }
      function eh(a) {
        var b = a._currentValue;
        if (Zg !== a) if (a = { context: a, memoizedValue: b, next: null }, null === Yg) {
          if (null === Xg) throw Error(p(308));
          Yg = a;
          Xg.dependencies = { lanes: 0, firstContext: a };
        } else Yg = Yg.next = a;
        return b;
      }
      var fh = null;
      function gh(a) {
        null === fh ? fh = [a] : fh.push(a);
      }
      function hh(a, b, c, d) {
        var e = b.interleaved;
        null === e ? (c.next = c, gh(b)) : (c.next = e.next, e.next = c);
        b.interleaved = c;
        return ih(a, d);
      }
      function ih(a, b) {
        a.lanes |= b;
        var c = a.alternate;
        null !== c && (c.lanes |= b);
        c = a;
        for (a = a.return; null !== a; ) a.childLanes |= b, c = a.alternate, null !== c && (c.childLanes |= b), c = a, a = a.return;
        return 3 === c.tag ? c.stateNode : null;
      }
      var jh = false;
      function kh(a) {
        a.updateQueue = { baseState: a.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
      }
      function lh(a, b) {
        a = a.updateQueue;
        b.updateQueue === a && (b.updateQueue = { baseState: a.baseState, firstBaseUpdate: a.firstBaseUpdate, lastBaseUpdate: a.lastBaseUpdate, shared: a.shared, effects: a.effects });
      }
      function mh(a, b) {
        return { eventTime: a, lane: b, tag: 0, payload: null, callback: null, next: null };
      }
      function nh(a, b, c) {
        var d = a.updateQueue;
        if (null === d) return null;
        d = d.shared;
        if (0 !== (K & 2)) {
          var e = d.pending;
          null === e ? b.next = b : (b.next = e.next, e.next = b);
          d.pending = b;
          return ih(a, c);
        }
        e = d.interleaved;
        null === e ? (b.next = b, gh(d)) : (b.next = e.next, e.next = b);
        d.interleaved = b;
        return ih(a, c);
      }
      function oh(a, b, c) {
        b = b.updateQueue;
        if (null !== b && (b = b.shared, 0 !== (c & 4194240))) {
          var d = b.lanes;
          d &= a.pendingLanes;
          c |= d;
          b.lanes = c;
          Cc(a, c);
        }
      }
      function ph(a, b) {
        var c = a.updateQueue, d = a.alternate;
        if (null !== d && (d = d.updateQueue, c === d)) {
          var e = null, f = null;
          c = c.firstBaseUpdate;
          if (null !== c) {
            do {
              var g = { eventTime: c.eventTime, lane: c.lane, tag: c.tag, payload: c.payload, callback: c.callback, next: null };
              null === f ? e = f = g : f = f.next = g;
              c = c.next;
            } while (null !== c);
            null === f ? e = f = b : f = f.next = b;
          } else e = f = b;
          c = { baseState: d.baseState, firstBaseUpdate: e, lastBaseUpdate: f, shared: d.shared, effects: d.effects };
          a.updateQueue = c;
          return;
        }
        a = c.lastBaseUpdate;
        null === a ? c.firstBaseUpdate = b : a.next = b;
        c.lastBaseUpdate = b;
      }
      function qh(a, b, c, d) {
        var e = a.updateQueue;
        jh = false;
        var f = e.firstBaseUpdate, g = e.lastBaseUpdate, h = e.shared.pending;
        if (null !== h) {
          e.shared.pending = null;
          var k = h, l = k.next;
          k.next = null;
          null === g ? f = l : g.next = l;
          g = k;
          var m2 = a.alternate;
          null !== m2 && (m2 = m2.updateQueue, h = m2.lastBaseUpdate, h !== g && (null === h ? m2.firstBaseUpdate = l : h.next = l, m2.lastBaseUpdate = k));
        }
        if (null !== f) {
          var q = e.baseState;
          g = 0;
          m2 = l = k = null;
          h = f;
          do {
            var r = h.lane, y = h.eventTime;
            if ((d & r) === r) {
              null !== m2 && (m2 = m2.next = {
                eventTime: y,
                lane: 0,
                tag: h.tag,
                payload: h.payload,
                callback: h.callback,
                next: null
              });
              a: {
                var n = a, t = h;
                r = b;
                y = c;
                switch (t.tag) {
                  case 1:
                    n = t.payload;
                    if ("function" === typeof n) {
                      q = n.call(y, q, r);
                      break a;
                    }
                    q = n;
                    break a;
                  case 3:
                    n.flags = n.flags & -65537 | 128;
                  case 0:
                    n = t.payload;
                    r = "function" === typeof n ? n.call(y, q, r) : n;
                    if (null === r || void 0 === r) break a;
                    q = A({}, q, r);
                    break a;
                  case 2:
                    jh = true;
                }
              }
              null !== h.callback && 0 !== h.lane && (a.flags |= 64, r = e.effects, null === r ? e.effects = [h] : r.push(h));
            } else y = { eventTime: y, lane: r, tag: h.tag, payload: h.payload, callback: h.callback, next: null }, null === m2 ? (l = m2 = y, k = q) : m2 = m2.next = y, g |= r;
            h = h.next;
            if (null === h) if (h = e.shared.pending, null === h) break;
            else r = h, h = r.next, r.next = null, e.lastBaseUpdate = r, e.shared.pending = null;
          } while (1);
          null === m2 && (k = q);
          e.baseState = k;
          e.firstBaseUpdate = l;
          e.lastBaseUpdate = m2;
          b = e.shared.interleaved;
          if (null !== b) {
            e = b;
            do
              g |= e.lane, e = e.next;
            while (e !== b);
          } else null === f && (e.shared.lanes = 0);
          rh |= g;
          a.lanes = g;
          a.memoizedState = q;
        }
      }
      function sh(a, b, c) {
        a = b.effects;
        b.effects = null;
        if (null !== a) for (b = 0; b < a.length; b++) {
          var d = a[b], e = d.callback;
          if (null !== e) {
            d.callback = null;
            d = c;
            if ("function" !== typeof e) throw Error(p(191, e));
            e.call(d);
          }
        }
      }
      var th = {};
      var uh = Uf(th);
      var vh = Uf(th);
      var wh = Uf(th);
      function xh(a) {
        if (a === th) throw Error(p(174));
        return a;
      }
      function yh(a, b) {
        G(wh, b);
        G(vh, a);
        G(uh, th);
        a = b.nodeType;
        switch (a) {
          case 9:
          case 11:
            b = (b = b.documentElement) ? b.namespaceURI : lb(null, "");
            break;
          default:
            a = 8 === a ? b.parentNode : b, b = a.namespaceURI || null, a = a.tagName, b = lb(b, a);
        }
        E(uh);
        G(uh, b);
      }
      function zh() {
        E(uh);
        E(vh);
        E(wh);
      }
      function Ah(a) {
        xh(wh.current);
        var b = xh(uh.current);
        var c = lb(b, a.type);
        b !== c && (G(vh, a), G(uh, c));
      }
      function Bh(a) {
        vh.current === a && (E(uh), E(vh));
      }
      var L = Uf(0);
      function Ch(a) {
        for (var b = a; null !== b; ) {
          if (13 === b.tag) {
            var c = b.memoizedState;
            if (null !== c && (c = c.dehydrated, null === c || "$?" === c.data || "$!" === c.data)) return b;
          } else if (19 === b.tag && void 0 !== b.memoizedProps.revealOrder) {
            if (0 !== (b.flags & 128)) return b;
          } else if (null !== b.child) {
            b.child.return = b;
            b = b.child;
            continue;
          }
          if (b === a) break;
          for (; null === b.sibling; ) {
            if (null === b.return || b.return === a) return null;
            b = b.return;
          }
          b.sibling.return = b.return;
          b = b.sibling;
        }
        return null;
      }
      var Dh = [];
      function Eh() {
        for (var a = 0; a < Dh.length; a++) Dh[a]._workInProgressVersionPrimary = null;
        Dh.length = 0;
      }
      var Fh = ua.ReactCurrentDispatcher;
      var Gh = ua.ReactCurrentBatchConfig;
      var Hh = 0;
      var M = null;
      var N = null;
      var O = null;
      var Ih = false;
      var Jh = false;
      var Kh = 0;
      var Lh = 0;
      function P() {
        throw Error(p(321));
      }
      function Mh(a, b) {
        if (null === b) return false;
        for (var c = 0; c < b.length && c < a.length; c++) if (!He(a[c], b[c])) return false;
        return true;
      }
      function Nh(a, b, c, d, e, f) {
        Hh = f;
        M = b;
        b.memoizedState = null;
        b.updateQueue = null;
        b.lanes = 0;
        Fh.current = null === a || null === a.memoizedState ? Oh : Ph;
        a = c(d, e);
        if (Jh) {
          f = 0;
          do {
            Jh = false;
            Kh = 0;
            if (25 <= f) throw Error(p(301));
            f += 1;
            O = N = null;
            b.updateQueue = null;
            Fh.current = Qh;
            a = c(d, e);
          } while (Jh);
        }
        Fh.current = Rh;
        b = null !== N && null !== N.next;
        Hh = 0;
        O = N = M = null;
        Ih = false;
        if (b) throw Error(p(300));
        return a;
      }
      function Sh() {
        var a = 0 !== Kh;
        Kh = 0;
        return a;
      }
      function Th() {
        var a = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
        null === O ? M.memoizedState = O = a : O = O.next = a;
        return O;
      }
      function Uh() {
        if (null === N) {
          var a = M.alternate;
          a = null !== a ? a.memoizedState : null;
        } else a = N.next;
        var b = null === O ? M.memoizedState : O.next;
        if (null !== b) O = b, N = a;
        else {
          if (null === a) throw Error(p(310));
          N = a;
          a = { memoizedState: N.memoizedState, baseState: N.baseState, baseQueue: N.baseQueue, queue: N.queue, next: null };
          null === O ? M.memoizedState = O = a : O = O.next = a;
        }
        return O;
      }
      function Vh(a, b) {
        return "function" === typeof b ? b(a) : b;
      }
      function Wh(a) {
        var b = Uh(), c = b.queue;
        if (null === c) throw Error(p(311));
        c.lastRenderedReducer = a;
        var d = N, e = d.baseQueue, f = c.pending;
        if (null !== f) {
          if (null !== e) {
            var g = e.next;
            e.next = f.next;
            f.next = g;
          }
          d.baseQueue = e = f;
          c.pending = null;
        }
        if (null !== e) {
          f = e.next;
          d = d.baseState;
          var h = g = null, k = null, l = f;
          do {
            var m2 = l.lane;
            if ((Hh & m2) === m2) null !== k && (k = k.next = { lane: 0, action: l.action, hasEagerState: l.hasEagerState, eagerState: l.eagerState, next: null }), d = l.hasEagerState ? l.eagerState : a(d, l.action);
            else {
              var q = {
                lane: m2,
                action: l.action,
                hasEagerState: l.hasEagerState,
                eagerState: l.eagerState,
                next: null
              };
              null === k ? (h = k = q, g = d) : k = k.next = q;
              M.lanes |= m2;
              rh |= m2;
            }
            l = l.next;
          } while (null !== l && l !== f);
          null === k ? g = d : k.next = h;
          He(d, b.memoizedState) || (dh = true);
          b.memoizedState = d;
          b.baseState = g;
          b.baseQueue = k;
          c.lastRenderedState = d;
        }
        a = c.interleaved;
        if (null !== a) {
          e = a;
          do
            f = e.lane, M.lanes |= f, rh |= f, e = e.next;
          while (e !== a);
        } else null === e && (c.lanes = 0);
        return [b.memoizedState, c.dispatch];
      }
      function Xh(a) {
        var b = Uh(), c = b.queue;
        if (null === c) throw Error(p(311));
        c.lastRenderedReducer = a;
        var d = c.dispatch, e = c.pending, f = b.memoizedState;
        if (null !== e) {
          c.pending = null;
          var g = e = e.next;
          do
            f = a(f, g.action), g = g.next;
          while (g !== e);
          He(f, b.memoizedState) || (dh = true);
          b.memoizedState = f;
          null === b.baseQueue && (b.baseState = f);
          c.lastRenderedState = f;
        }
        return [f, d];
      }
      function Yh() {
      }
      function Zh(a, b) {
        var c = M, d = Uh(), e = b(), f = !He(d.memoizedState, e);
        f && (d.memoizedState = e, dh = true);
        d = d.queue;
        $h(ai.bind(null, c, d, a), [a]);
        if (d.getSnapshot !== b || f || null !== O && O.memoizedState.tag & 1) {
          c.flags |= 2048;
          bi(9, ci.bind(null, c, d, e, b), void 0, null);
          if (null === Q) throw Error(p(349));
          0 !== (Hh & 30) || di(c, b, e);
        }
        return e;
      }
      function di(a, b, c) {
        a.flags |= 16384;
        a = { getSnapshot: b, value: c };
        b = M.updateQueue;
        null === b ? (b = { lastEffect: null, stores: null }, M.updateQueue = b, b.stores = [a]) : (c = b.stores, null === c ? b.stores = [a] : c.push(a));
      }
      function ci(a, b, c, d) {
        b.value = c;
        b.getSnapshot = d;
        ei(b) && fi(a);
      }
      function ai(a, b, c) {
        return c(function() {
          ei(b) && fi(a);
        });
      }
      function ei(a) {
        var b = a.getSnapshot;
        a = a.value;
        try {
          var c = b();
          return !He(a, c);
        } catch (d) {
          return true;
        }
      }
      function fi(a) {
        var b = ih(a, 1);
        null !== b && gi(b, a, 1, -1);
      }
      function hi(a) {
        var b = Th();
        "function" === typeof a && (a = a());
        b.memoizedState = b.baseState = a;
        a = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Vh, lastRenderedState: a };
        b.queue = a;
        a = a.dispatch = ii.bind(null, M, a);
        return [b.memoizedState, a];
      }
      function bi(a, b, c, d) {
        a = { tag: a, create: b, destroy: c, deps: d, next: null };
        b = M.updateQueue;
        null === b ? (b = { lastEffect: null, stores: null }, M.updateQueue = b, b.lastEffect = a.next = a) : (c = b.lastEffect, null === c ? b.lastEffect = a.next = a : (d = c.next, c.next = a, a.next = d, b.lastEffect = a));
        return a;
      }
      function ji() {
        return Uh().memoizedState;
      }
      function ki(a, b, c, d) {
        var e = Th();
        M.flags |= a;
        e.memoizedState = bi(1 | b, c, void 0, void 0 === d ? null : d);
      }
      function li(a, b, c, d) {
        var e = Uh();
        d = void 0 === d ? null : d;
        var f = void 0;
        if (null !== N) {
          var g = N.memoizedState;
          f = g.destroy;
          if (null !== d && Mh(d, g.deps)) {
            e.memoizedState = bi(b, c, f, d);
            return;
          }
        }
        M.flags |= a;
        e.memoizedState = bi(1 | b, c, f, d);
      }
      function mi(a, b) {
        return ki(8390656, 8, a, b);
      }
      function $h(a, b) {
        return li(2048, 8, a, b);
      }
      function ni(a, b) {
        return li(4, 2, a, b);
      }
      function oi(a, b) {
        return li(4, 4, a, b);
      }
      function pi(a, b) {
        if ("function" === typeof b) return a = a(), b(a), function() {
          b(null);
        };
        if (null !== b && void 0 !== b) return a = a(), b.current = a, function() {
          b.current = null;
        };
      }
      function qi(a, b, c) {
        c = null !== c && void 0 !== c ? c.concat([a]) : null;
        return li(4, 4, pi.bind(null, b, a), c);
      }
      function ri() {
      }
      function si(a, b) {
        var c = Uh();
        b = void 0 === b ? null : b;
        var d = c.memoizedState;
        if (null !== d && null !== b && Mh(b, d[1])) return d[0];
        c.memoizedState = [a, b];
        return a;
      }
      function ti(a, b) {
        var c = Uh();
        b = void 0 === b ? null : b;
        var d = c.memoizedState;
        if (null !== d && null !== b && Mh(b, d[1])) return d[0];
        a = a();
        c.memoizedState = [a, b];
        return a;
      }
      function ui(a, b, c) {
        if (0 === (Hh & 21)) return a.baseState && (a.baseState = false, dh = true), a.memoizedState = c;
        He(c, b) || (c = yc(), M.lanes |= c, rh |= c, a.baseState = true);
        return b;
      }
      function vi(a, b) {
        var c = C;
        C = 0 !== c && 4 > c ? c : 4;
        a(true);
        var d = Gh.transition;
        Gh.transition = {};
        try {
          a(false), b();
        } finally {
          C = c, Gh.transition = d;
        }
      }
      function wi() {
        return Uh().memoizedState;
      }
      function xi(a, b, c) {
        var d = yi(a);
        c = { lane: d, action: c, hasEagerState: false, eagerState: null, next: null };
        if (zi(a)) Ai(b, c);
        else if (c = hh(a, b, c, d), null !== c) {
          var e = R();
          gi(c, a, d, e);
          Bi(c, b, d);
        }
      }
      function ii(a, b, c) {
        var d = yi(a), e = { lane: d, action: c, hasEagerState: false, eagerState: null, next: null };
        if (zi(a)) Ai(b, e);
        else {
          var f = a.alternate;
          if (0 === a.lanes && (null === f || 0 === f.lanes) && (f = b.lastRenderedReducer, null !== f)) try {
            var g = b.lastRenderedState, h = f(g, c);
            e.hasEagerState = true;
            e.eagerState = h;
            if (He(h, g)) {
              var k = b.interleaved;
              null === k ? (e.next = e, gh(b)) : (e.next = k.next, k.next = e);
              b.interleaved = e;
              return;
            }
          } catch (l) {
          } finally {
          }
          c = hh(a, b, e, d);
          null !== c && (e = R(), gi(c, a, d, e), Bi(c, b, d));
        }
      }
      function zi(a) {
        var b = a.alternate;
        return a === M || null !== b && b === M;
      }
      function Ai(a, b) {
        Jh = Ih = true;
        var c = a.pending;
        null === c ? b.next = b : (b.next = c.next, c.next = b);
        a.pending = b;
      }
      function Bi(a, b, c) {
        if (0 !== (c & 4194240)) {
          var d = b.lanes;
          d &= a.pendingLanes;
          c |= d;
          b.lanes = c;
          Cc(a, c);
        }
      }
      var Rh = { readContext: eh, useCallback: P, useContext: P, useEffect: P, useImperativeHandle: P, useInsertionEffect: P, useLayoutEffect: P, useMemo: P, useReducer: P, useRef: P, useState: P, useDebugValue: P, useDeferredValue: P, useTransition: P, useMutableSource: P, useSyncExternalStore: P, useId: P, unstable_isNewReconciler: false };
      var Oh = { readContext: eh, useCallback: function(a, b) {
        Th().memoizedState = [a, void 0 === b ? null : b];
        return a;
      }, useContext: eh, useEffect: mi, useImperativeHandle: function(a, b, c) {
        c = null !== c && void 0 !== c ? c.concat([a]) : null;
        return ki(
          4194308,
          4,
          pi.bind(null, b, a),
          c
        );
      }, useLayoutEffect: function(a, b) {
        return ki(4194308, 4, a, b);
      }, useInsertionEffect: function(a, b) {
        return ki(4, 2, a, b);
      }, useMemo: function(a, b) {
        var c = Th();
        b = void 0 === b ? null : b;
        a = a();
        c.memoizedState = [a, b];
        return a;
      }, useReducer: function(a, b, c) {
        var d = Th();
        b = void 0 !== c ? c(b) : b;
        d.memoizedState = d.baseState = b;
        a = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: a, lastRenderedState: b };
        d.queue = a;
        a = a.dispatch = xi.bind(null, M, a);
        return [d.memoizedState, a];
      }, useRef: function(a) {
        var b = Th();
        a = { current: a };
        return b.memoizedState = a;
      }, useState: hi, useDebugValue: ri, useDeferredValue: function(a) {
        return Th().memoizedState = a;
      }, useTransition: function() {
        var a = hi(false), b = a[0];
        a = vi.bind(null, a[1]);
        Th().memoizedState = a;
        return [b, a];
      }, useMutableSource: function() {
      }, useSyncExternalStore: function(a, b, c) {
        var d = M, e = Th();
        if (I) {
          if (void 0 === c) throw Error(p(407));
          c = c();
        } else {
          c = b();
          if (null === Q) throw Error(p(349));
          0 !== (Hh & 30) || di(d, b, c);
        }
        e.memoizedState = c;
        var f = { value: c, getSnapshot: b };
        e.queue = f;
        mi(ai.bind(
          null,
          d,
          f,
          a
        ), [a]);
        d.flags |= 2048;
        bi(9, ci.bind(null, d, f, c, b), void 0, null);
        return c;
      }, useId: function() {
        var a = Th(), b = Q.identifierPrefix;
        if (I) {
          var c = sg;
          var d = rg;
          c = (d & ~(1 << 32 - oc(d) - 1)).toString(32) + c;
          b = ":" + b + "R" + c;
          c = Kh++;
          0 < c && (b += "H" + c.toString(32));
          b += ":";
        } else c = Lh++, b = ":" + b + "r" + c.toString(32) + ":";
        return a.memoizedState = b;
      }, unstable_isNewReconciler: false };
      var Ph = {
        readContext: eh,
        useCallback: si,
        useContext: eh,
        useEffect: $h,
        useImperativeHandle: qi,
        useInsertionEffect: ni,
        useLayoutEffect: oi,
        useMemo: ti,
        useReducer: Wh,
        useRef: ji,
        useState: function() {
          return Wh(Vh);
        },
        useDebugValue: ri,
        useDeferredValue: function(a) {
          var b = Uh();
          return ui(b, N.memoizedState, a);
        },
        useTransition: function() {
          var a = Wh(Vh)[0], b = Uh().memoizedState;
          return [a, b];
        },
        useMutableSource: Yh,
        useSyncExternalStore: Zh,
        useId: wi,
        unstable_isNewReconciler: false
      };
      var Qh = { readContext: eh, useCallback: si, useContext: eh, useEffect: $h, useImperativeHandle: qi, useInsertionEffect: ni, useLayoutEffect: oi, useMemo: ti, useReducer: Xh, useRef: ji, useState: function() {
        return Xh(Vh);
      }, useDebugValue: ri, useDeferredValue: function(a) {
        var b = Uh();
        return null === N ? b.memoizedState = a : ui(b, N.memoizedState, a);
      }, useTransition: function() {
        var a = Xh(Vh)[0], b = Uh().memoizedState;
        return [a, b];
      }, useMutableSource: Yh, useSyncExternalStore: Zh, useId: wi, unstable_isNewReconciler: false };
      function Ci(a, b) {
        if (a && a.defaultProps) {
          b = A({}, b);
          a = a.defaultProps;
          for (var c in a) void 0 === b[c] && (b[c] = a[c]);
          return b;
        }
        return b;
      }
      function Di(a, b, c, d) {
        b = a.memoizedState;
        c = c(d, b);
        c = null === c || void 0 === c ? b : A({}, b, c);
        a.memoizedState = c;
        0 === a.lanes && (a.updateQueue.baseState = c);
      }
      var Ei = { isMounted: function(a) {
        return (a = a._reactInternals) ? Vb(a) === a : false;
      }, enqueueSetState: function(a, b, c) {
        a = a._reactInternals;
        var d = R(), e = yi(a), f = mh(d, e);
        f.payload = b;
        void 0 !== c && null !== c && (f.callback = c);
        b = nh(a, f, e);
        null !== b && (gi(b, a, e, d), oh(b, a, e));
      }, enqueueReplaceState: function(a, b, c) {
        a = a._reactInternals;
        var d = R(), e = yi(a), f = mh(d, e);
        f.tag = 1;
        f.payload = b;
        void 0 !== c && null !== c && (f.callback = c);
        b = nh(a, f, e);
        null !== b && (gi(b, a, e, d), oh(b, a, e));
      }, enqueueForceUpdate: function(a, b) {
        a = a._reactInternals;
        var c = R(), d = yi(a), e = mh(c, d);
        e.tag = 2;
        void 0 !== b && null !== b && (e.callback = b);
        b = nh(a, e, d);
        null !== b && (gi(b, a, d, c), oh(b, a, d));
      } };
      function Fi(a, b, c, d, e, f, g) {
        a = a.stateNode;
        return "function" === typeof a.shouldComponentUpdate ? a.shouldComponentUpdate(d, f, g) : b.prototype && b.prototype.isPureReactComponent ? !Ie(c, d) || !Ie(e, f) : true;
      }
      function Gi(a, b, c) {
        var d = false, e = Vf;
        var f = b.contextType;
        "object" === typeof f && null !== f ? f = eh(f) : (e = Zf(b) ? Xf : H.current, d = b.contextTypes, f = (d = null !== d && void 0 !== d) ? Yf(a, e) : Vf);
        b = new b(c, f);
        a.memoizedState = null !== b.state && void 0 !== b.state ? b.state : null;
        b.updater = Ei;
        a.stateNode = b;
        b._reactInternals = a;
        d && (a = a.stateNode, a.__reactInternalMemoizedUnmaskedChildContext = e, a.__reactInternalMemoizedMaskedChildContext = f);
        return b;
      }
      function Hi(a, b, c, d) {
        a = b.state;
        "function" === typeof b.componentWillReceiveProps && b.componentWillReceiveProps(c, d);
        "function" === typeof b.UNSAFE_componentWillReceiveProps && b.UNSAFE_componentWillReceiveProps(c, d);
        b.state !== a && Ei.enqueueReplaceState(b, b.state, null);
      }
      function Ii(a, b, c, d) {
        var e = a.stateNode;
        e.props = c;
        e.state = a.memoizedState;
        e.refs = {};
        kh(a);
        var f = b.contextType;
        "object" === typeof f && null !== f ? e.context = eh(f) : (f = Zf(b) ? Xf : H.current, e.context = Yf(a, f));
        e.state = a.memoizedState;
        f = b.getDerivedStateFromProps;
        "function" === typeof f && (Di(a, b, f, c), e.state = a.memoizedState);
        "function" === typeof b.getDerivedStateFromProps || "function" === typeof e.getSnapshotBeforeUpdate || "function" !== typeof e.UNSAFE_componentWillMount && "function" !== typeof e.componentWillMount || (b = e.state, "function" === typeof e.componentWillMount && e.componentWillMount(), "function" === typeof e.UNSAFE_componentWillMount && e.UNSAFE_componentWillMount(), b !== e.state && Ei.enqueueReplaceState(e, e.state, null), qh(a, c, e, d), e.state = a.memoizedState);
        "function" === typeof e.componentDidMount && (a.flags |= 4194308);
      }
      function Ji(a, b) {
        try {
          var c = "", d = b;
          do
            c += Pa(d), d = d.return;
          while (d);
          var e = c;
        } catch (f) {
          e = "\nError generating stack: " + f.message + "\n" + f.stack;
        }
        return { value: a, source: b, stack: e, digest: null };
      }
      function Ki(a, b, c) {
        return { value: a, source: null, stack: null != c ? c : null, digest: null != b ? b : null };
      }
      function Li(a, b) {
        try {
          console.error(b.value);
        } catch (c) {
          setTimeout(function() {
            throw c;
          });
        }
      }
      var Mi = "function" === typeof WeakMap ? WeakMap : Map;
      function Ni(a, b, c) {
        c = mh(-1, c);
        c.tag = 3;
        c.payload = { element: null };
        var d = b.value;
        c.callback = function() {
          Oi || (Oi = true, Pi = d);
          Li(a, b);
        };
        return c;
      }
      function Qi(a, b, c) {
        c = mh(-1, c);
        c.tag = 3;
        var d = a.type.getDerivedStateFromError;
        if ("function" === typeof d) {
          var e = b.value;
          c.payload = function() {
            return d(e);
          };
          c.callback = function() {
            Li(a, b);
          };
        }
        var f = a.stateNode;
        null !== f && "function" === typeof f.componentDidCatch && (c.callback = function() {
          Li(a, b);
          "function" !== typeof d && (null === Ri ? Ri = /* @__PURE__ */ new Set([this]) : Ri.add(this));
          var c2 = b.stack;
          this.componentDidCatch(b.value, { componentStack: null !== c2 ? c2 : "" });
        });
        return c;
      }
      function Si(a, b, c) {
        var d = a.pingCache;
        if (null === d) {
          d = a.pingCache = new Mi();
          var e = /* @__PURE__ */ new Set();
          d.set(b, e);
        } else e = d.get(b), void 0 === e && (e = /* @__PURE__ */ new Set(), d.set(b, e));
        e.has(c) || (e.add(c), a = Ti.bind(null, a, b, c), b.then(a, a));
      }
      function Ui(a) {
        do {
          var b;
          if (b = 13 === a.tag) b = a.memoizedState, b = null !== b ? null !== b.dehydrated ? true : false : true;
          if (b) return a;
          a = a.return;
        } while (null !== a);
        return null;
      }
      function Vi(a, b, c, d, e) {
        if (0 === (a.mode & 1)) return a === b ? a.flags |= 65536 : (a.flags |= 128, c.flags |= 131072, c.flags &= -52805, 1 === c.tag && (null === c.alternate ? c.tag = 17 : (b = mh(-1, 1), b.tag = 2, nh(c, b, 1))), c.lanes |= 1), a;
        a.flags |= 65536;
        a.lanes = e;
        return a;
      }
      var Wi = ua.ReactCurrentOwner;
      var dh = false;
      function Xi(a, b, c, d) {
        b.child = null === a ? Vg(b, null, c, d) : Ug(b, a.child, c, d);
      }
      function Yi(a, b, c, d, e) {
        c = c.render;
        var f = b.ref;
        ch(b, e);
        d = Nh(a, b, c, d, f, e);
        c = Sh();
        if (null !== a && !dh) return b.updateQueue = a.updateQueue, b.flags &= -2053, a.lanes &= ~e, Zi(a, b, e);
        I && c && vg(b);
        b.flags |= 1;
        Xi(a, b, d, e);
        return b.child;
      }
      function $i(a, b, c, d, e) {
        if (null === a) {
          var f = c.type;
          if ("function" === typeof f && !aj(f) && void 0 === f.defaultProps && null === c.compare && void 0 === c.defaultProps) return b.tag = 15, b.type = f, bj(a, b, f, d, e);
          a = Rg(c.type, null, d, b, b.mode, e);
          a.ref = b.ref;
          a.return = b;
          return b.child = a;
        }
        f = a.child;
        if (0 === (a.lanes & e)) {
          var g = f.memoizedProps;
          c = c.compare;
          c = null !== c ? c : Ie;
          if (c(g, d) && a.ref === b.ref) return Zi(a, b, e);
        }
        b.flags |= 1;
        a = Pg(f, d);
        a.ref = b.ref;
        a.return = b;
        return b.child = a;
      }
      function bj(a, b, c, d, e) {
        if (null !== a) {
          var f = a.memoizedProps;
          if (Ie(f, d) && a.ref === b.ref) if (dh = false, b.pendingProps = d = f, 0 !== (a.lanes & e)) 0 !== (a.flags & 131072) && (dh = true);
          else return b.lanes = a.lanes, Zi(a, b, e);
        }
        return cj(a, b, c, d, e);
      }
      function dj(a, b, c) {
        var d = b.pendingProps, e = d.children, f = null !== a ? a.memoizedState : null;
        if ("hidden" === d.mode) if (0 === (b.mode & 1)) b.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, G(ej, fj), fj |= c;
        else {
          if (0 === (c & 1073741824)) return a = null !== f ? f.baseLanes | c : c, b.lanes = b.childLanes = 1073741824, b.memoizedState = { baseLanes: a, cachePool: null, transitions: null }, b.updateQueue = null, G(ej, fj), fj |= a, null;
          b.memoizedState = { baseLanes: 0, cachePool: null, transitions: null };
          d = null !== f ? f.baseLanes : c;
          G(ej, fj);
          fj |= d;
        }
        else null !== f ? (d = f.baseLanes | c, b.memoizedState = null) : d = c, G(ej, fj), fj |= d;
        Xi(a, b, e, c);
        return b.child;
      }
      function gj(a, b) {
        var c = b.ref;
        if (null === a && null !== c || null !== a && a.ref !== c) b.flags |= 512, b.flags |= 2097152;
      }
      function cj(a, b, c, d, e) {
        var f = Zf(c) ? Xf : H.current;
        f = Yf(b, f);
        ch(b, e);
        c = Nh(a, b, c, d, f, e);
        d = Sh();
        if (null !== a && !dh) return b.updateQueue = a.updateQueue, b.flags &= -2053, a.lanes &= ~e, Zi(a, b, e);
        I && d && vg(b);
        b.flags |= 1;
        Xi(a, b, c, e);
        return b.child;
      }
      function hj(a, b, c, d, e) {
        if (Zf(c)) {
          var f = true;
          cg(b);
        } else f = false;
        ch(b, e);
        if (null === b.stateNode) ij(a, b), Gi(b, c, d), Ii(b, c, d, e), d = true;
        else if (null === a) {
          var g = b.stateNode, h = b.memoizedProps;
          g.props = h;
          var k = g.context, l = c.contextType;
          "object" === typeof l && null !== l ? l = eh(l) : (l = Zf(c) ? Xf : H.current, l = Yf(b, l));
          var m2 = c.getDerivedStateFromProps, q = "function" === typeof m2 || "function" === typeof g.getSnapshotBeforeUpdate;
          q || "function" !== typeof g.UNSAFE_componentWillReceiveProps && "function" !== typeof g.componentWillReceiveProps || (h !== d || k !== l) && Hi(b, g, d, l);
          jh = false;
          var r = b.memoizedState;
          g.state = r;
          qh(b, d, g, e);
          k = b.memoizedState;
          h !== d || r !== k || Wf.current || jh ? ("function" === typeof m2 && (Di(b, c, m2, d), k = b.memoizedState), (h = jh || Fi(b, c, h, d, r, k, l)) ? (q || "function" !== typeof g.UNSAFE_componentWillMount && "function" !== typeof g.componentWillMount || ("function" === typeof g.componentWillMount && g.componentWillMount(), "function" === typeof g.UNSAFE_componentWillMount && g.UNSAFE_componentWillMount()), "function" === typeof g.componentDidMount && (b.flags |= 4194308)) : ("function" === typeof g.componentDidMount && (b.flags |= 4194308), b.memoizedProps = d, b.memoizedState = k), g.props = d, g.state = k, g.context = l, d = h) : ("function" === typeof g.componentDidMount && (b.flags |= 4194308), d = false);
        } else {
          g = b.stateNode;
          lh(a, b);
          h = b.memoizedProps;
          l = b.type === b.elementType ? h : Ci(b.type, h);
          g.props = l;
          q = b.pendingProps;
          r = g.context;
          k = c.contextType;
          "object" === typeof k && null !== k ? k = eh(k) : (k = Zf(c) ? Xf : H.current, k = Yf(b, k));
          var y = c.getDerivedStateFromProps;
          (m2 = "function" === typeof y || "function" === typeof g.getSnapshotBeforeUpdate) || "function" !== typeof g.UNSAFE_componentWillReceiveProps && "function" !== typeof g.componentWillReceiveProps || (h !== q || r !== k) && Hi(b, g, d, k);
          jh = false;
          r = b.memoizedState;
          g.state = r;
          qh(b, d, g, e);
          var n = b.memoizedState;
          h !== q || r !== n || Wf.current || jh ? ("function" === typeof y && (Di(b, c, y, d), n = b.memoizedState), (l = jh || Fi(b, c, l, d, r, n, k) || false) ? (m2 || "function" !== typeof g.UNSAFE_componentWillUpdate && "function" !== typeof g.componentWillUpdate || ("function" === typeof g.componentWillUpdate && g.componentWillUpdate(d, n, k), "function" === typeof g.UNSAFE_componentWillUpdate && g.UNSAFE_componentWillUpdate(d, n, k)), "function" === typeof g.componentDidUpdate && (b.flags |= 4), "function" === typeof g.getSnapshotBeforeUpdate && (b.flags |= 1024)) : ("function" !== typeof g.componentDidUpdate || h === a.memoizedProps && r === a.memoizedState || (b.flags |= 4), "function" !== typeof g.getSnapshotBeforeUpdate || h === a.memoizedProps && r === a.memoizedState || (b.flags |= 1024), b.memoizedProps = d, b.memoizedState = n), g.props = d, g.state = n, g.context = k, d = l) : ("function" !== typeof g.componentDidUpdate || h === a.memoizedProps && r === a.memoizedState || (b.flags |= 4), "function" !== typeof g.getSnapshotBeforeUpdate || h === a.memoizedProps && r === a.memoizedState || (b.flags |= 1024), d = false);
        }
        return jj(a, b, c, d, f, e);
      }
      function jj(a, b, c, d, e, f) {
        gj(a, b);
        var g = 0 !== (b.flags & 128);
        if (!d && !g) return e && dg(b, c, false), Zi(a, b, f);
        d = b.stateNode;
        Wi.current = b;
        var h = g && "function" !== typeof c.getDerivedStateFromError ? null : d.render();
        b.flags |= 1;
        null !== a && g ? (b.child = Ug(b, a.child, null, f), b.child = Ug(b, null, h, f)) : Xi(a, b, h, f);
        b.memoizedState = d.state;
        e && dg(b, c, true);
        return b.child;
      }
      function kj(a) {
        var b = a.stateNode;
        b.pendingContext ? ag(a, b.pendingContext, b.pendingContext !== b.context) : b.context && ag(a, b.context, false);
        yh(a, b.containerInfo);
      }
      function lj(a, b, c, d, e) {
        Ig();
        Jg(e);
        b.flags |= 256;
        Xi(a, b, c, d);
        return b.child;
      }
      var mj = { dehydrated: null, treeContext: null, retryLane: 0 };
      function nj(a) {
        return { baseLanes: a, cachePool: null, transitions: null };
      }
      function oj(a, b, c) {
        var d = b.pendingProps, e = L.current, f = false, g = 0 !== (b.flags & 128), h;
        (h = g) || (h = null !== a && null === a.memoizedState ? false : 0 !== (e & 2));
        if (h) f = true, b.flags &= -129;
        else if (null === a || null !== a.memoizedState) e |= 1;
        G(L, e & 1);
        if (null === a) {
          Eg(b);
          a = b.memoizedState;
          if (null !== a && (a = a.dehydrated, null !== a)) return 0 === (b.mode & 1) ? b.lanes = 1 : "$!" === a.data ? b.lanes = 8 : b.lanes = 1073741824, null;
          g = d.children;
          a = d.fallback;
          return f ? (d = b.mode, f = b.child, g = { mode: "hidden", children: g }, 0 === (d & 1) && null !== f ? (f.childLanes = 0, f.pendingProps = g) : f = pj(g, d, 0, null), a = Tg(a, d, c, null), f.return = b, a.return = b, f.sibling = a, b.child = f, b.child.memoizedState = nj(c), b.memoizedState = mj, a) : qj(b, g);
        }
        e = a.memoizedState;
        if (null !== e && (h = e.dehydrated, null !== h)) return rj(a, b, g, d, h, e, c);
        if (f) {
          f = d.fallback;
          g = b.mode;
          e = a.child;
          h = e.sibling;
          var k = { mode: "hidden", children: d.children };
          0 === (g & 1) && b.child !== e ? (d = b.child, d.childLanes = 0, d.pendingProps = k, b.deletions = null) : (d = Pg(e, k), d.subtreeFlags = e.subtreeFlags & 14680064);
          null !== h ? f = Pg(h, f) : (f = Tg(f, g, c, null), f.flags |= 2);
          f.return = b;
          d.return = b;
          d.sibling = f;
          b.child = d;
          d = f;
          f = b.child;
          g = a.child.memoizedState;
          g = null === g ? nj(c) : { baseLanes: g.baseLanes | c, cachePool: null, transitions: g.transitions };
          f.memoizedState = g;
          f.childLanes = a.childLanes & ~c;
          b.memoizedState = mj;
          return d;
        }
        f = a.child;
        a = f.sibling;
        d = Pg(f, { mode: "visible", children: d.children });
        0 === (b.mode & 1) && (d.lanes = c);
        d.return = b;
        d.sibling = null;
        null !== a && (c = b.deletions, null === c ? (b.deletions = [a], b.flags |= 16) : c.push(a));
        b.child = d;
        b.memoizedState = null;
        return d;
      }
      function qj(a, b) {
        b = pj({ mode: "visible", children: b }, a.mode, 0, null);
        b.return = a;
        return a.child = b;
      }
      function sj(a, b, c, d) {
        null !== d && Jg(d);
        Ug(b, a.child, null, c);
        a = qj(b, b.pendingProps.children);
        a.flags |= 2;
        b.memoizedState = null;
        return a;
      }
      function rj(a, b, c, d, e, f, g) {
        if (c) {
          if (b.flags & 256) return b.flags &= -257, d = Ki(Error(p(422))), sj(a, b, g, d);
          if (null !== b.memoizedState) return b.child = a.child, b.flags |= 128, null;
          f = d.fallback;
          e = b.mode;
          d = pj({ mode: "visible", children: d.children }, e, 0, null);
          f = Tg(f, e, g, null);
          f.flags |= 2;
          d.return = b;
          f.return = b;
          d.sibling = f;
          b.child = d;
          0 !== (b.mode & 1) && Ug(b, a.child, null, g);
          b.child.memoizedState = nj(g);
          b.memoizedState = mj;
          return f;
        }
        if (0 === (b.mode & 1)) return sj(a, b, g, null);
        if ("$!" === e.data) {
          d = e.nextSibling && e.nextSibling.dataset;
          if (d) var h = d.dgst;
          d = h;
          f = Error(p(419));
          d = Ki(f, d, void 0);
          return sj(a, b, g, d);
        }
        h = 0 !== (g & a.childLanes);
        if (dh || h) {
          d = Q;
          if (null !== d) {
            switch (g & -g) {
              case 4:
                e = 2;
                break;
              case 16:
                e = 8;
                break;
              case 64:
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
              case 4194304:
              case 8388608:
              case 16777216:
              case 33554432:
              case 67108864:
                e = 32;
                break;
              case 536870912:
                e = 268435456;
                break;
              default:
                e = 0;
            }
            e = 0 !== (e & (d.suspendedLanes | g)) ? 0 : e;
            0 !== e && e !== f.retryLane && (f.retryLane = e, ih(a, e), gi(d, a, e, -1));
          }
          tj();
          d = Ki(Error(p(421)));
          return sj(a, b, g, d);
        }
        if ("$?" === e.data) return b.flags |= 128, b.child = a.child, b = uj.bind(null, a), e._reactRetry = b, null;
        a = f.treeContext;
        yg = Lf(e.nextSibling);
        xg = b;
        I = true;
        zg = null;
        null !== a && (og[pg++] = rg, og[pg++] = sg, og[pg++] = qg, rg = a.id, sg = a.overflow, qg = b);
        b = qj(b, d.children);
        b.flags |= 4096;
        return b;
      }
      function vj(a, b, c) {
        a.lanes |= b;
        var d = a.alternate;
        null !== d && (d.lanes |= b);
        bh(a.return, b, c);
      }
      function wj(a, b, c, d, e) {
        var f = a.memoizedState;
        null === f ? a.memoizedState = { isBackwards: b, rendering: null, renderingStartTime: 0, last: d, tail: c, tailMode: e } : (f.isBackwards = b, f.rendering = null, f.renderingStartTime = 0, f.last = d, f.tail = c, f.tailMode = e);
      }
      function xj(a, b, c) {
        var d = b.pendingProps, e = d.revealOrder, f = d.tail;
        Xi(a, b, d.children, c);
        d = L.current;
        if (0 !== (d & 2)) d = d & 1 | 2, b.flags |= 128;
        else {
          if (null !== a && 0 !== (a.flags & 128)) a: for (a = b.child; null !== a; ) {
            if (13 === a.tag) null !== a.memoizedState && vj(a, c, b);
            else if (19 === a.tag) vj(a, c, b);
            else if (null !== a.child) {
              a.child.return = a;
              a = a.child;
              continue;
            }
            if (a === b) break a;
            for (; null === a.sibling; ) {
              if (null === a.return || a.return === b) break a;
              a = a.return;
            }
            a.sibling.return = a.return;
            a = a.sibling;
          }
          d &= 1;
        }
        G(L, d);
        if (0 === (b.mode & 1)) b.memoizedState = null;
        else switch (e) {
          case "forwards":
            c = b.child;
            for (e = null; null !== c; ) a = c.alternate, null !== a && null === Ch(a) && (e = c), c = c.sibling;
            c = e;
            null === c ? (e = b.child, b.child = null) : (e = c.sibling, c.sibling = null);
            wj(b, false, e, c, f);
            break;
          case "backwards":
            c = null;
            e = b.child;
            for (b.child = null; null !== e; ) {
              a = e.alternate;
              if (null !== a && null === Ch(a)) {
                b.child = e;
                break;
              }
              a = e.sibling;
              e.sibling = c;
              c = e;
              e = a;
            }
            wj(b, true, c, null, f);
            break;
          case "together":
            wj(b, false, null, null, void 0);
            break;
          default:
            b.memoizedState = null;
        }
        return b.child;
      }
      function ij(a, b) {
        0 === (b.mode & 1) && null !== a && (a.alternate = null, b.alternate = null, b.flags |= 2);
      }
      function Zi(a, b, c) {
        null !== a && (b.dependencies = a.dependencies);
        rh |= b.lanes;
        if (0 === (c & b.childLanes)) return null;
        if (null !== a && b.child !== a.child) throw Error(p(153));
        if (null !== b.child) {
          a = b.child;
          c = Pg(a, a.pendingProps);
          b.child = c;
          for (c.return = b; null !== a.sibling; ) a = a.sibling, c = c.sibling = Pg(a, a.pendingProps), c.return = b;
          c.sibling = null;
        }
        return b.child;
      }
      function yj(a, b, c) {
        switch (b.tag) {
          case 3:
            kj(b);
            Ig();
            break;
          case 5:
            Ah(b);
            break;
          case 1:
            Zf(b.type) && cg(b);
            break;
          case 4:
            yh(b, b.stateNode.containerInfo);
            break;
          case 10:
            var d = b.type._context, e = b.memoizedProps.value;
            G(Wg, d._currentValue);
            d._currentValue = e;
            break;
          case 13:
            d = b.memoizedState;
            if (null !== d) {
              if (null !== d.dehydrated) return G(L, L.current & 1), b.flags |= 128, null;
              if (0 !== (c & b.child.childLanes)) return oj(a, b, c);
              G(L, L.current & 1);
              a = Zi(a, b, c);
              return null !== a ? a.sibling : null;
            }
            G(L, L.current & 1);
            break;
          case 19:
            d = 0 !== (c & b.childLanes);
            if (0 !== (a.flags & 128)) {
              if (d) return xj(a, b, c);
              b.flags |= 128;
            }
            e = b.memoizedState;
            null !== e && (e.rendering = null, e.tail = null, e.lastEffect = null);
            G(L, L.current);
            if (d) break;
            else return null;
          case 22:
          case 23:
            return b.lanes = 0, dj(a, b, c);
        }
        return Zi(a, b, c);
      }
      var zj;
      var Aj;
      var Bj;
      var Cj;
      zj = function(a, b) {
        for (var c = b.child; null !== c; ) {
          if (5 === c.tag || 6 === c.tag) a.appendChild(c.stateNode);
          else if (4 !== c.tag && null !== c.child) {
            c.child.return = c;
            c = c.child;
            continue;
          }
          if (c === b) break;
          for (; null === c.sibling; ) {
            if (null === c.return || c.return === b) return;
            c = c.return;
          }
          c.sibling.return = c.return;
          c = c.sibling;
        }
      };
      Aj = function() {
      };
      Bj = function(a, b, c, d) {
        var e = a.memoizedProps;
        if (e !== d) {
          a = b.stateNode;
          xh(uh.current);
          var f = null;
          switch (c) {
            case "input":
              e = Ya(a, e);
              d = Ya(a, d);
              f = [];
              break;
            case "select":
              e = A({}, e, { value: void 0 });
              d = A({}, d, { value: void 0 });
              f = [];
              break;
            case "textarea":
              e = gb(a, e);
              d = gb(a, d);
              f = [];
              break;
            default:
              "function" !== typeof e.onClick && "function" === typeof d.onClick && (a.onclick = Bf);
          }
          ub(c, d);
          var g;
          c = null;
          for (l in e) if (!d.hasOwnProperty(l) && e.hasOwnProperty(l) && null != e[l]) if ("style" === l) {
            var h = e[l];
            for (g in h) h.hasOwnProperty(g) && (c || (c = {}), c[g] = "");
          } else "dangerouslySetInnerHTML" !== l && "children" !== l && "suppressContentEditableWarning" !== l && "suppressHydrationWarning" !== l && "autoFocus" !== l && (ea.hasOwnProperty(l) ? f || (f = []) : (f = f || []).push(l, null));
          for (l in d) {
            var k = d[l];
            h = null != e ? e[l] : void 0;
            if (d.hasOwnProperty(l) && k !== h && (null != k || null != h)) if ("style" === l) if (h) {
              for (g in h) !h.hasOwnProperty(g) || k && k.hasOwnProperty(g) || (c || (c = {}), c[g] = "");
              for (g in k) k.hasOwnProperty(g) && h[g] !== k[g] && (c || (c = {}), c[g] = k[g]);
            } else c || (f || (f = []), f.push(
              l,
              c
            )), c = k;
            else "dangerouslySetInnerHTML" === l ? (k = k ? k.__html : void 0, h = h ? h.__html : void 0, null != k && h !== k && (f = f || []).push(l, k)) : "children" === l ? "string" !== typeof k && "number" !== typeof k || (f = f || []).push(l, "" + k) : "suppressContentEditableWarning" !== l && "suppressHydrationWarning" !== l && (ea.hasOwnProperty(l) ? (null != k && "onScroll" === l && D2("scroll", a), f || h === k || (f = [])) : (f = f || []).push(l, k));
          }
          c && (f = f || []).push("style", c);
          var l = f;
          if (b.updateQueue = l) b.flags |= 4;
        }
      };
      Cj = function(a, b, c, d) {
        c !== d && (b.flags |= 4);
      };
      function Dj(a, b) {
        if (!I) switch (a.tailMode) {
          case "hidden":
            b = a.tail;
            for (var c = null; null !== b; ) null !== b.alternate && (c = b), b = b.sibling;
            null === c ? a.tail = null : c.sibling = null;
            break;
          case "collapsed":
            c = a.tail;
            for (var d = null; null !== c; ) null !== c.alternate && (d = c), c = c.sibling;
            null === d ? b || null === a.tail ? a.tail = null : a.tail.sibling = null : d.sibling = null;
        }
      }
      function S(a) {
        var b = null !== a.alternate && a.alternate.child === a.child, c = 0, d = 0;
        if (b) for (var e = a.child; null !== e; ) c |= e.lanes | e.childLanes, d |= e.subtreeFlags & 14680064, d |= e.flags & 14680064, e.return = a, e = e.sibling;
        else for (e = a.child; null !== e; ) c |= e.lanes | e.childLanes, d |= e.subtreeFlags, d |= e.flags, e.return = a, e = e.sibling;
        a.subtreeFlags |= d;
        a.childLanes = c;
        return b;
      }
      function Ej(a, b, c) {
        var d = b.pendingProps;
        wg(b);
        switch (b.tag) {
          case 2:
          case 16:
          case 15:
          case 0:
          case 11:
          case 7:
          case 8:
          case 12:
          case 9:
          case 14:
            return S(b), null;
          case 1:
            return Zf(b.type) && $f(), S(b), null;
          case 3:
            d = b.stateNode;
            zh();
            E(Wf);
            E(H);
            Eh();
            d.pendingContext && (d.context = d.pendingContext, d.pendingContext = null);
            if (null === a || null === a.child) Gg(b) ? b.flags |= 4 : null === a || a.memoizedState.isDehydrated && 0 === (b.flags & 256) || (b.flags |= 1024, null !== zg && (Fj(zg), zg = null));
            Aj(a, b);
            S(b);
            return null;
          case 5:
            Bh(b);
            var e = xh(wh.current);
            c = b.type;
            if (null !== a && null != b.stateNode) Bj(a, b, c, d, e), a.ref !== b.ref && (b.flags |= 512, b.flags |= 2097152);
            else {
              if (!d) {
                if (null === b.stateNode) throw Error(p(166));
                S(b);
                return null;
              }
              a = xh(uh.current);
              if (Gg(b)) {
                d = b.stateNode;
                c = b.type;
                var f = b.memoizedProps;
                d[Of] = b;
                d[Pf] = f;
                a = 0 !== (b.mode & 1);
                switch (c) {
                  case "dialog":
                    D2("cancel", d);
                    D2("close", d);
                    break;
                  case "iframe":
                  case "object":
                  case "embed":
                    D2("load", d);
                    break;
                  case "video":
                  case "audio":
                    for (e = 0; e < lf.length; e++) D2(lf[e], d);
                    break;
                  case "source":
                    D2("error", d);
                    break;
                  case "img":
                  case "image":
                  case "link":
                    D2(
                      "error",
                      d
                    );
                    D2("load", d);
                    break;
                  case "details":
                    D2("toggle", d);
                    break;
                  case "input":
                    Za(d, f);
                    D2("invalid", d);
                    break;
                  case "select":
                    d._wrapperState = { wasMultiple: !!f.multiple };
                    D2("invalid", d);
                    break;
                  case "textarea":
                    hb(d, f), D2("invalid", d);
                }
                ub(c, f);
                e = null;
                for (var g in f) if (f.hasOwnProperty(g)) {
                  var h = f[g];
                  "children" === g ? "string" === typeof h ? d.textContent !== h && (true !== f.suppressHydrationWarning && Af(d.textContent, h, a), e = ["children", h]) : "number" === typeof h && d.textContent !== "" + h && (true !== f.suppressHydrationWarning && Af(
                    d.textContent,
                    h,
                    a
                  ), e = ["children", "" + h]) : ea.hasOwnProperty(g) && null != h && "onScroll" === g && D2("scroll", d);
                }
                switch (c) {
                  case "input":
                    Va(d);
                    db(d, f, true);
                    break;
                  case "textarea":
                    Va(d);
                    jb(d);
                    break;
                  case "select":
                  case "option":
                    break;
                  default:
                    "function" === typeof f.onClick && (d.onclick = Bf);
                }
                d = e;
                b.updateQueue = d;
                null !== d && (b.flags |= 4);
              } else {
                g = 9 === e.nodeType ? e : e.ownerDocument;
                "http://www.w3.org/1999/xhtml" === a && (a = kb(c));
                "http://www.w3.org/1999/xhtml" === a ? "script" === c ? (a = g.createElement("div"), a.innerHTML = "<script><\/script>", a = a.removeChild(a.firstChild)) : "string" === typeof d.is ? a = g.createElement(c, { is: d.is }) : (a = g.createElement(c), "select" === c && (g = a, d.multiple ? g.multiple = true : d.size && (g.size = d.size))) : a = g.createElementNS(a, c);
                a[Of] = b;
                a[Pf] = d;
                zj(a, b, false, false);
                b.stateNode = a;
                a: {
                  g = vb(c, d);
                  switch (c) {
                    case "dialog":
                      D2("cancel", a);
                      D2("close", a);
                      e = d;
                      break;
                    case "iframe":
                    case "object":
                    case "embed":
                      D2("load", a);
                      e = d;
                      break;
                    case "video":
                    case "audio":
                      for (e = 0; e < lf.length; e++) D2(lf[e], a);
                      e = d;
                      break;
                    case "source":
                      D2("error", a);
                      e = d;
                      break;
                    case "img":
                    case "image":
                    case "link":
                      D2(
                        "error",
                        a
                      );
                      D2("load", a);
                      e = d;
                      break;
                    case "details":
                      D2("toggle", a);
                      e = d;
                      break;
                    case "input":
                      Za(a, d);
                      e = Ya(a, d);
                      D2("invalid", a);
                      break;
                    case "option":
                      e = d;
                      break;
                    case "select":
                      a._wrapperState = { wasMultiple: !!d.multiple };
                      e = A({}, d, { value: void 0 });
                      D2("invalid", a);
                      break;
                    case "textarea":
                      hb(a, d);
                      e = gb(a, d);
                      D2("invalid", a);
                      break;
                    default:
                      e = d;
                  }
                  ub(c, e);
                  h = e;
                  for (f in h) if (h.hasOwnProperty(f)) {
                    var k = h[f];
                    "style" === f ? sb(a, k) : "dangerouslySetInnerHTML" === f ? (k = k ? k.__html : void 0, null != k && nb(a, k)) : "children" === f ? "string" === typeof k ? ("textarea" !== c || "" !== k) && ob(a, k) : "number" === typeof k && ob(a, "" + k) : "suppressContentEditableWarning" !== f && "suppressHydrationWarning" !== f && "autoFocus" !== f && (ea.hasOwnProperty(f) ? null != k && "onScroll" === f && D2("scroll", a) : null != k && ta(a, f, k, g));
                  }
                  switch (c) {
                    case "input":
                      Va(a);
                      db(a, d, false);
                      break;
                    case "textarea":
                      Va(a);
                      jb(a);
                      break;
                    case "option":
                      null != d.value && a.setAttribute("value", "" + Sa(d.value));
                      break;
                    case "select":
                      a.multiple = !!d.multiple;
                      f = d.value;
                      null != f ? fb(a, !!d.multiple, f, false) : null != d.defaultValue && fb(
                        a,
                        !!d.multiple,
                        d.defaultValue,
                        true
                      );
                      break;
                    default:
                      "function" === typeof e.onClick && (a.onclick = Bf);
                  }
                  switch (c) {
                    case "button":
                    case "input":
                    case "select":
                    case "textarea":
                      d = !!d.autoFocus;
                      break a;
                    case "img":
                      d = true;
                      break a;
                    default:
                      d = false;
                  }
                }
                d && (b.flags |= 4);
              }
              null !== b.ref && (b.flags |= 512, b.flags |= 2097152);
            }
            S(b);
            return null;
          case 6:
            if (a && null != b.stateNode) Cj(a, b, a.memoizedProps, d);
            else {
              if ("string" !== typeof d && null === b.stateNode) throw Error(p(166));
              c = xh(wh.current);
              xh(uh.current);
              if (Gg(b)) {
                d = b.stateNode;
                c = b.memoizedProps;
                d[Of] = b;
                if (f = d.nodeValue !== c) {
                  if (a = xg, null !== a) switch (a.tag) {
                    case 3:
                      Af(d.nodeValue, c, 0 !== (a.mode & 1));
                      break;
                    case 5:
                      true !== a.memoizedProps.suppressHydrationWarning && Af(d.nodeValue, c, 0 !== (a.mode & 1));
                  }
                }
                f && (b.flags |= 4);
              } else d = (9 === c.nodeType ? c : c.ownerDocument).createTextNode(d), d[Of] = b, b.stateNode = d;
            }
            S(b);
            return null;
          case 13:
            E(L);
            d = b.memoizedState;
            if (null === a || null !== a.memoizedState && null !== a.memoizedState.dehydrated) {
              if (I && null !== yg && 0 !== (b.mode & 1) && 0 === (b.flags & 128)) Hg(), Ig(), b.flags |= 98560, f = false;
              else if (f = Gg(b), null !== d && null !== d.dehydrated) {
                if (null === a) {
                  if (!f) throw Error(p(318));
                  f = b.memoizedState;
                  f = null !== f ? f.dehydrated : null;
                  if (!f) throw Error(p(317));
                  f[Of] = b;
                } else Ig(), 0 === (b.flags & 128) && (b.memoizedState = null), b.flags |= 4;
                S(b);
                f = false;
              } else null !== zg && (Fj(zg), zg = null), f = true;
              if (!f) return b.flags & 65536 ? b : null;
            }
            if (0 !== (b.flags & 128)) return b.lanes = c, b;
            d = null !== d;
            d !== (null !== a && null !== a.memoizedState) && d && (b.child.flags |= 8192, 0 !== (b.mode & 1) && (null === a || 0 !== (L.current & 1) ? 0 === T && (T = 3) : tj()));
            null !== b.updateQueue && (b.flags |= 4);
            S(b);
            return null;
          case 4:
            return zh(), Aj(a, b), null === a && sf(b.stateNode.containerInfo), S(b), null;
          case 10:
            return ah(b.type._context), S(b), null;
          case 17:
            return Zf(b.type) && $f(), S(b), null;
          case 19:
            E(L);
            f = b.memoizedState;
            if (null === f) return S(b), null;
            d = 0 !== (b.flags & 128);
            g = f.rendering;
            if (null === g) if (d) Dj(f, false);
            else {
              if (0 !== T || null !== a && 0 !== (a.flags & 128)) for (a = b.child; null !== a; ) {
                g = Ch(a);
                if (null !== g) {
                  b.flags |= 128;
                  Dj(f, false);
                  d = g.updateQueue;
                  null !== d && (b.updateQueue = d, b.flags |= 4);
                  b.subtreeFlags = 0;
                  d = c;
                  for (c = b.child; null !== c; ) f = c, a = d, f.flags &= 14680066, g = f.alternate, null === g ? (f.childLanes = 0, f.lanes = a, f.child = null, f.subtreeFlags = 0, f.memoizedProps = null, f.memoizedState = null, f.updateQueue = null, f.dependencies = null, f.stateNode = null) : (f.childLanes = g.childLanes, f.lanes = g.lanes, f.child = g.child, f.subtreeFlags = 0, f.deletions = null, f.memoizedProps = g.memoizedProps, f.memoizedState = g.memoizedState, f.updateQueue = g.updateQueue, f.type = g.type, a = g.dependencies, f.dependencies = null === a ? null : { lanes: a.lanes, firstContext: a.firstContext }), c = c.sibling;
                  G(L, L.current & 1 | 2);
                  return b.child;
                }
                a = a.sibling;
              }
              null !== f.tail && B() > Gj && (b.flags |= 128, d = true, Dj(f, false), b.lanes = 4194304);
            }
            else {
              if (!d) if (a = Ch(g), null !== a) {
                if (b.flags |= 128, d = true, c = a.updateQueue, null !== c && (b.updateQueue = c, b.flags |= 4), Dj(f, true), null === f.tail && "hidden" === f.tailMode && !g.alternate && !I) return S(b), null;
              } else 2 * B() - f.renderingStartTime > Gj && 1073741824 !== c && (b.flags |= 128, d = true, Dj(f, false), b.lanes = 4194304);
              f.isBackwards ? (g.sibling = b.child, b.child = g) : (c = f.last, null !== c ? c.sibling = g : b.child = g, f.last = g);
            }
            if (null !== f.tail) return b = f.tail, f.rendering = b, f.tail = b.sibling, f.renderingStartTime = B(), b.sibling = null, c = L.current, G(L, d ? c & 1 | 2 : c & 1), b;
            S(b);
            return null;
          case 22:
          case 23:
            return Hj(), d = null !== b.memoizedState, null !== a && null !== a.memoizedState !== d && (b.flags |= 8192), d && 0 !== (b.mode & 1) ? 0 !== (fj & 1073741824) && (S(b), b.subtreeFlags & 6 && (b.flags |= 8192)) : S(b), null;
          case 24:
            return null;
          case 25:
            return null;
        }
        throw Error(p(156, b.tag));
      }
      function Ij(a, b) {
        wg(b);
        switch (b.tag) {
          case 1:
            return Zf(b.type) && $f(), a = b.flags, a & 65536 ? (b.flags = a & -65537 | 128, b) : null;
          case 3:
            return zh(), E(Wf), E(H), Eh(), a = b.flags, 0 !== (a & 65536) && 0 === (a & 128) ? (b.flags = a & -65537 | 128, b) : null;
          case 5:
            return Bh(b), null;
          case 13:
            E(L);
            a = b.memoizedState;
            if (null !== a && null !== a.dehydrated) {
              if (null === b.alternate) throw Error(p(340));
              Ig();
            }
            a = b.flags;
            return a & 65536 ? (b.flags = a & -65537 | 128, b) : null;
          case 19:
            return E(L), null;
          case 4:
            return zh(), null;
          case 10:
            return ah(b.type._context), null;
          case 22:
          case 23:
            return Hj(), null;
          case 24:
            return null;
          default:
            return null;
        }
      }
      var Jj = false;
      var U = false;
      var Kj = "function" === typeof WeakSet ? WeakSet : Set;
      var V = null;
      function Lj(a, b) {
        var c = a.ref;
        if (null !== c) if ("function" === typeof c) try {
          c(null);
        } catch (d) {
          W(a, b, d);
        }
        else c.current = null;
      }
      function Mj(a, b, c) {
        try {
          c();
        } catch (d) {
          W(a, b, d);
        }
      }
      var Nj = false;
      function Oj(a, b) {
        Cf = dd;
        a = Me();
        if (Ne(a)) {
          if ("selectionStart" in a) var c = { start: a.selectionStart, end: a.selectionEnd };
          else a: {
            c = (c = a.ownerDocument) && c.defaultView || window;
            var d = c.getSelection && c.getSelection();
            if (d && 0 !== d.rangeCount) {
              c = d.anchorNode;
              var e = d.anchorOffset, f = d.focusNode;
              d = d.focusOffset;
              try {
                c.nodeType, f.nodeType;
              } catch (F) {
                c = null;
                break a;
              }
              var g = 0, h = -1, k = -1, l = 0, m2 = 0, q = a, r = null;
              b: for (; ; ) {
                for (var y; ; ) {
                  q !== c || 0 !== e && 3 !== q.nodeType || (h = g + e);
                  q !== f || 0 !== d && 3 !== q.nodeType || (k = g + d);
                  3 === q.nodeType && (g += q.nodeValue.length);
                  if (null === (y = q.firstChild)) break;
                  r = q;
                  q = y;
                }
                for (; ; ) {
                  if (q === a) break b;
                  r === c && ++l === e && (h = g);
                  r === f && ++m2 === d && (k = g);
                  if (null !== (y = q.nextSibling)) break;
                  q = r;
                  r = q.parentNode;
                }
                q = y;
              }
              c = -1 === h || -1 === k ? null : { start: h, end: k };
            } else c = null;
          }
          c = c || { start: 0, end: 0 };
        } else c = null;
        Df = { focusedElem: a, selectionRange: c };
        dd = false;
        for (V = b; null !== V; ) if (b = V, a = b.child, 0 !== (b.subtreeFlags & 1028) && null !== a) a.return = b, V = a;
        else for (; null !== V; ) {
          b = V;
          try {
            var n = b.alternate;
            if (0 !== (b.flags & 1024)) switch (b.tag) {
              case 0:
              case 11:
              case 15:
                break;
              case 1:
                if (null !== n) {
                  var t = n.memoizedProps, J = n.memoizedState, x = b.stateNode, w = x.getSnapshotBeforeUpdate(b.elementType === b.type ? t : Ci(b.type, t), J);
                  x.__reactInternalSnapshotBeforeUpdate = w;
                }
                break;
              case 3:
                var u = b.stateNode.containerInfo;
                1 === u.nodeType ? u.textContent = "" : 9 === u.nodeType && u.documentElement && u.removeChild(u.documentElement);
                break;
              case 5:
              case 6:
              case 4:
              case 17:
                break;
              default:
                throw Error(p(163));
            }
          } catch (F) {
            W(b, b.return, F);
          }
          a = b.sibling;
          if (null !== a) {
            a.return = b.return;
            V = a;
            break;
          }
          V = b.return;
        }
        n = Nj;
        Nj = false;
        return n;
      }
      function Pj(a, b, c) {
        var d = b.updateQueue;
        d = null !== d ? d.lastEffect : null;
        if (null !== d) {
          var e = d = d.next;
          do {
            if ((e.tag & a) === a) {
              var f = e.destroy;
              e.destroy = void 0;
              void 0 !== f && Mj(b, c, f);
            }
            e = e.next;
          } while (e !== d);
        }
      }
      function Qj(a, b) {
        b = b.updateQueue;
        b = null !== b ? b.lastEffect : null;
        if (null !== b) {
          var c = b = b.next;
          do {
            if ((c.tag & a) === a) {
              var d = c.create;
              c.destroy = d();
            }
            c = c.next;
          } while (c !== b);
        }
      }
      function Rj(a) {
        var b = a.ref;
        if (null !== b) {
          var c = a.stateNode;
          switch (a.tag) {
            case 5:
              a = c;
              break;
            default:
              a = c;
          }
          "function" === typeof b ? b(a) : b.current = a;
        }
      }
      function Sj(a) {
        var b = a.alternate;
        null !== b && (a.alternate = null, Sj(b));
        a.child = null;
        a.deletions = null;
        a.sibling = null;
        5 === a.tag && (b = a.stateNode, null !== b && (delete b[Of], delete b[Pf], delete b[of], delete b[Qf], delete b[Rf]));
        a.stateNode = null;
        a.return = null;
        a.dependencies = null;
        a.memoizedProps = null;
        a.memoizedState = null;
        a.pendingProps = null;
        a.stateNode = null;
        a.updateQueue = null;
      }
      function Tj(a) {
        return 5 === a.tag || 3 === a.tag || 4 === a.tag;
      }
      function Uj(a) {
        a: for (; ; ) {
          for (; null === a.sibling; ) {
            if (null === a.return || Tj(a.return)) return null;
            a = a.return;
          }
          a.sibling.return = a.return;
          for (a = a.sibling; 5 !== a.tag && 6 !== a.tag && 18 !== a.tag; ) {
            if (a.flags & 2) continue a;
            if (null === a.child || 4 === a.tag) continue a;
            else a.child.return = a, a = a.child;
          }
          if (!(a.flags & 2)) return a.stateNode;
        }
      }
      function Vj(a, b, c) {
        var d = a.tag;
        if (5 === d || 6 === d) a = a.stateNode, b ? 8 === c.nodeType ? c.parentNode.insertBefore(a, b) : c.insertBefore(a, b) : (8 === c.nodeType ? (b = c.parentNode, b.insertBefore(a, c)) : (b = c, b.appendChild(a)), c = c._reactRootContainer, null !== c && void 0 !== c || null !== b.onclick || (b.onclick = Bf));
        else if (4 !== d && (a = a.child, null !== a)) for (Vj(a, b, c), a = a.sibling; null !== a; ) Vj(a, b, c), a = a.sibling;
      }
      function Wj(a, b, c) {
        var d = a.tag;
        if (5 === d || 6 === d) a = a.stateNode, b ? c.insertBefore(a, b) : c.appendChild(a);
        else if (4 !== d && (a = a.child, null !== a)) for (Wj(a, b, c), a = a.sibling; null !== a; ) Wj(a, b, c), a = a.sibling;
      }
      var X = null;
      var Xj = false;
      function Yj(a, b, c) {
        for (c = c.child; null !== c; ) Zj(a, b, c), c = c.sibling;
      }
      function Zj(a, b, c) {
        if (lc && "function" === typeof lc.onCommitFiberUnmount) try {
          lc.onCommitFiberUnmount(kc, c);
        } catch (h) {
        }
        switch (c.tag) {
          case 5:
            U || Lj(c, b);
          case 6:
            var d = X, e = Xj;
            X = null;
            Yj(a, b, c);
            X = d;
            Xj = e;
            null !== X && (Xj ? (a = X, c = c.stateNode, 8 === a.nodeType ? a.parentNode.removeChild(c) : a.removeChild(c)) : X.removeChild(c.stateNode));
            break;
          case 18:
            null !== X && (Xj ? (a = X, c = c.stateNode, 8 === a.nodeType ? Kf(a.parentNode, c) : 1 === a.nodeType && Kf(a, c), bd(a)) : Kf(X, c.stateNode));
            break;
          case 4:
            d = X;
            e = Xj;
            X = c.stateNode.containerInfo;
            Xj = true;
            Yj(a, b, c);
            X = d;
            Xj = e;
            break;
          case 0:
          case 11:
          case 14:
          case 15:
            if (!U && (d = c.updateQueue, null !== d && (d = d.lastEffect, null !== d))) {
              e = d = d.next;
              do {
                var f = e, g = f.destroy;
                f = f.tag;
                void 0 !== g && (0 !== (f & 2) ? Mj(c, b, g) : 0 !== (f & 4) && Mj(c, b, g));
                e = e.next;
              } while (e !== d);
            }
            Yj(a, b, c);
            break;
          case 1:
            if (!U && (Lj(c, b), d = c.stateNode, "function" === typeof d.componentWillUnmount)) try {
              d.props = c.memoizedProps, d.state = c.memoizedState, d.componentWillUnmount();
            } catch (h) {
              W(c, b, h);
            }
            Yj(a, b, c);
            break;
          case 21:
            Yj(a, b, c);
            break;
          case 22:
            c.mode & 1 ? (U = (d = U) || null !== c.memoizedState, Yj(a, b, c), U = d) : Yj(a, b, c);
            break;
          default:
            Yj(a, b, c);
        }
      }
      function ak(a) {
        var b = a.updateQueue;
        if (null !== b) {
          a.updateQueue = null;
          var c = a.stateNode;
          null === c && (c = a.stateNode = new Kj());
          b.forEach(function(b2) {
            var d = bk.bind(null, a, b2);
            c.has(b2) || (c.add(b2), b2.then(d, d));
          });
        }
      }
      function ck(a, b) {
        var c = b.deletions;
        if (null !== c) for (var d = 0; d < c.length; d++) {
          var e = c[d];
          try {
            var f = a, g = b, h = g;
            a: for (; null !== h; ) {
              switch (h.tag) {
                case 5:
                  X = h.stateNode;
                  Xj = false;
                  break a;
                case 3:
                  X = h.stateNode.containerInfo;
                  Xj = true;
                  break a;
                case 4:
                  X = h.stateNode.containerInfo;
                  Xj = true;
                  break a;
              }
              h = h.return;
            }
            if (null === X) throw Error(p(160));
            Zj(f, g, e);
            X = null;
            Xj = false;
            var k = e.alternate;
            null !== k && (k.return = null);
            e.return = null;
          } catch (l) {
            W(e, b, l);
          }
        }
        if (b.subtreeFlags & 12854) for (b = b.child; null !== b; ) dk(b, a), b = b.sibling;
      }
      function dk(a, b) {
        var c = a.alternate, d = a.flags;
        switch (a.tag) {
          case 0:
          case 11:
          case 14:
          case 15:
            ck(b, a);
            ek(a);
            if (d & 4) {
              try {
                Pj(3, a, a.return), Qj(3, a);
              } catch (t) {
                W(a, a.return, t);
              }
              try {
                Pj(5, a, a.return);
              } catch (t) {
                W(a, a.return, t);
              }
            }
            break;
          case 1:
            ck(b, a);
            ek(a);
            d & 512 && null !== c && Lj(c, c.return);
            break;
          case 5:
            ck(b, a);
            ek(a);
            d & 512 && null !== c && Lj(c, c.return);
            if (a.flags & 32) {
              var e = a.stateNode;
              try {
                ob(e, "");
              } catch (t) {
                W(a, a.return, t);
              }
            }
            if (d & 4 && (e = a.stateNode, null != e)) {
              var f = a.memoizedProps, g = null !== c ? c.memoizedProps : f, h = a.type, k = a.updateQueue;
              a.updateQueue = null;
              if (null !== k) try {
                "input" === h && "radio" === f.type && null != f.name && ab(e, f);
                vb(h, g);
                var l = vb(h, f);
                for (g = 0; g < k.length; g += 2) {
                  var m2 = k[g], q = k[g + 1];
                  "style" === m2 ? sb(e, q) : "dangerouslySetInnerHTML" === m2 ? nb(e, q) : "children" === m2 ? ob(e, q) : ta(e, m2, q, l);
                }
                switch (h) {
                  case "input":
                    bb(e, f);
                    break;
                  case "textarea":
                    ib(e, f);
                    break;
                  case "select":
                    var r = e._wrapperState.wasMultiple;
                    e._wrapperState.wasMultiple = !!f.multiple;
                    var y = f.value;
                    null != y ? fb(e, !!f.multiple, y, false) : r !== !!f.multiple && (null != f.defaultValue ? fb(
                      e,
                      !!f.multiple,
                      f.defaultValue,
                      true
                    ) : fb(e, !!f.multiple, f.multiple ? [] : "", false));
                }
                e[Pf] = f;
              } catch (t) {
                W(a, a.return, t);
              }
            }
            break;
          case 6:
            ck(b, a);
            ek(a);
            if (d & 4) {
              if (null === a.stateNode) throw Error(p(162));
              e = a.stateNode;
              f = a.memoizedProps;
              try {
                e.nodeValue = f;
              } catch (t) {
                W(a, a.return, t);
              }
            }
            break;
          case 3:
            ck(b, a);
            ek(a);
            if (d & 4 && null !== c && c.memoizedState.isDehydrated) try {
              bd(b.containerInfo);
            } catch (t) {
              W(a, a.return, t);
            }
            break;
          case 4:
            ck(b, a);
            ek(a);
            break;
          case 13:
            ck(b, a);
            ek(a);
            e = a.child;
            e.flags & 8192 && (f = null !== e.memoizedState, e.stateNode.isHidden = f, !f || null !== e.alternate && null !== e.alternate.memoizedState || (fk = B()));
            d & 4 && ak(a);
            break;
          case 22:
            m2 = null !== c && null !== c.memoizedState;
            a.mode & 1 ? (U = (l = U) || m2, ck(b, a), U = l) : ck(b, a);
            ek(a);
            if (d & 8192) {
              l = null !== a.memoizedState;
              if ((a.stateNode.isHidden = l) && !m2 && 0 !== (a.mode & 1)) for (V = a, m2 = a.child; null !== m2; ) {
                for (q = V = m2; null !== V; ) {
                  r = V;
                  y = r.child;
                  switch (r.tag) {
                    case 0:
                    case 11:
                    case 14:
                    case 15:
                      Pj(4, r, r.return);
                      break;
                    case 1:
                      Lj(r, r.return);
                      var n = r.stateNode;
                      if ("function" === typeof n.componentWillUnmount) {
                        d = r;
                        c = r.return;
                        try {
                          b = d, n.props = b.memoizedProps, n.state = b.memoizedState, n.componentWillUnmount();
                        } catch (t) {
                          W(d, c, t);
                        }
                      }
                      break;
                    case 5:
                      Lj(r, r.return);
                      break;
                    case 22:
                      if (null !== r.memoizedState) {
                        gk(q);
                        continue;
                      }
                  }
                  null !== y ? (y.return = r, V = y) : gk(q);
                }
                m2 = m2.sibling;
              }
              a: for (m2 = null, q = a; ; ) {
                if (5 === q.tag) {
                  if (null === m2) {
                    m2 = q;
                    try {
                      e = q.stateNode, l ? (f = e.style, "function" === typeof f.setProperty ? f.setProperty("display", "none", "important") : f.display = "none") : (h = q.stateNode, k = q.memoizedProps.style, g = void 0 !== k && null !== k && k.hasOwnProperty("display") ? k.display : null, h.style.display = rb("display", g));
                    } catch (t) {
                      W(a, a.return, t);
                    }
                  }
                } else if (6 === q.tag) {
                  if (null === m2) try {
                    q.stateNode.nodeValue = l ? "" : q.memoizedProps;
                  } catch (t) {
                    W(a, a.return, t);
                  }
                } else if ((22 !== q.tag && 23 !== q.tag || null === q.memoizedState || q === a) && null !== q.child) {
                  q.child.return = q;
                  q = q.child;
                  continue;
                }
                if (q === a) break a;
                for (; null === q.sibling; ) {
                  if (null === q.return || q.return === a) break a;
                  m2 === q && (m2 = null);
                  q = q.return;
                }
                m2 === q && (m2 = null);
                q.sibling.return = q.return;
                q = q.sibling;
              }
            }
            break;
          case 19:
            ck(b, a);
            ek(a);
            d & 4 && ak(a);
            break;
          case 21:
            break;
          default:
            ck(
              b,
              a
            ), ek(a);
        }
      }
      function ek(a) {
        var b = a.flags;
        if (b & 2) {
          try {
            a: {
              for (var c = a.return; null !== c; ) {
                if (Tj(c)) {
                  var d = c;
                  break a;
                }
                c = c.return;
              }
              throw Error(p(160));
            }
            switch (d.tag) {
              case 5:
                var e = d.stateNode;
                d.flags & 32 && (ob(e, ""), d.flags &= -33);
                var f = Uj(a);
                Wj(a, f, e);
                break;
              case 3:
              case 4:
                var g = d.stateNode.containerInfo, h = Uj(a);
                Vj(a, h, g);
                break;
              default:
                throw Error(p(161));
            }
          } catch (k) {
            W(a, a.return, k);
          }
          a.flags &= -3;
        }
        b & 4096 && (a.flags &= -4097);
      }
      function hk(a, b, c) {
        V = a;
        ik(a, b, c);
      }
      function ik(a, b, c) {
        for (var d = 0 !== (a.mode & 1); null !== V; ) {
          var e = V, f = e.child;
          if (22 === e.tag && d) {
            var g = null !== e.memoizedState || Jj;
            if (!g) {
              var h = e.alternate, k = null !== h && null !== h.memoizedState || U;
              h = Jj;
              var l = U;
              Jj = g;
              if ((U = k) && !l) for (V = e; null !== V; ) g = V, k = g.child, 22 === g.tag && null !== g.memoizedState ? jk(e) : null !== k ? (k.return = g, V = k) : jk(e);
              for (; null !== f; ) V = f, ik(f, b, c), f = f.sibling;
              V = e;
              Jj = h;
              U = l;
            }
            kk(a, b, c);
          } else 0 !== (e.subtreeFlags & 8772) && null !== f ? (f.return = e, V = f) : kk(a, b, c);
        }
      }
      function kk(a) {
        for (; null !== V; ) {
          var b = V;
          if (0 !== (b.flags & 8772)) {
            var c = b.alternate;
            try {
              if (0 !== (b.flags & 8772)) switch (b.tag) {
                case 0:
                case 11:
                case 15:
                  U || Qj(5, b);
                  break;
                case 1:
                  var d = b.stateNode;
                  if (b.flags & 4 && !U) if (null === c) d.componentDidMount();
                  else {
                    var e = b.elementType === b.type ? c.memoizedProps : Ci(b.type, c.memoizedProps);
                    d.componentDidUpdate(e, c.memoizedState, d.__reactInternalSnapshotBeforeUpdate);
                  }
                  var f = b.updateQueue;
                  null !== f && sh(b, f, d);
                  break;
                case 3:
                  var g = b.updateQueue;
                  if (null !== g) {
                    c = null;
                    if (null !== b.child) switch (b.child.tag) {
                      case 5:
                        c = b.child.stateNode;
                        break;
                      case 1:
                        c = b.child.stateNode;
                    }
                    sh(b, g, c);
                  }
                  break;
                case 5:
                  var h = b.stateNode;
                  if (null === c && b.flags & 4) {
                    c = h;
                    var k = b.memoizedProps;
                    switch (b.type) {
                      case "button":
                      case "input":
                      case "select":
                      case "textarea":
                        k.autoFocus && c.focus();
                        break;
                      case "img":
                        k.src && (c.src = k.src);
                    }
                  }
                  break;
                case 6:
                  break;
                case 4:
                  break;
                case 12:
                  break;
                case 13:
                  if (null === b.memoizedState) {
                    var l = b.alternate;
                    if (null !== l) {
                      var m2 = l.memoizedState;
                      if (null !== m2) {
                        var q = m2.dehydrated;
                        null !== q && bd(q);
                      }
                    }
                  }
                  break;
                case 19:
                case 17:
                case 21:
                case 22:
                case 23:
                case 25:
                  break;
                default:
                  throw Error(p(163));
              }
              U || b.flags & 512 && Rj(b);
            } catch (r) {
              W(b, b.return, r);
            }
          }
          if (b === a) {
            V = null;
            break;
          }
          c = b.sibling;
          if (null !== c) {
            c.return = b.return;
            V = c;
            break;
          }
          V = b.return;
        }
      }
      function gk(a) {
        for (; null !== V; ) {
          var b = V;
          if (b === a) {
            V = null;
            break;
          }
          var c = b.sibling;
          if (null !== c) {
            c.return = b.return;
            V = c;
            break;
          }
          V = b.return;
        }
      }
      function jk(a) {
        for (; null !== V; ) {
          var b = V;
          try {
            switch (b.tag) {
              case 0:
              case 11:
              case 15:
                var c = b.return;
                try {
                  Qj(4, b);
                } catch (k) {
                  W(b, c, k);
                }
                break;
              case 1:
                var d = b.stateNode;
                if ("function" === typeof d.componentDidMount) {
                  var e = b.return;
                  try {
                    d.componentDidMount();
                  } catch (k) {
                    W(b, e, k);
                  }
                }
                var f = b.return;
                try {
                  Rj(b);
                } catch (k) {
                  W(b, f, k);
                }
                break;
              case 5:
                var g = b.return;
                try {
                  Rj(b);
                } catch (k) {
                  W(b, g, k);
                }
            }
          } catch (k) {
            W(b, b.return, k);
          }
          if (b === a) {
            V = null;
            break;
          }
          var h = b.sibling;
          if (null !== h) {
            h.return = b.return;
            V = h;
            break;
          }
          V = b.return;
        }
      }
      var lk = Math.ceil;
      var mk = ua.ReactCurrentDispatcher;
      var nk = ua.ReactCurrentOwner;
      var ok = ua.ReactCurrentBatchConfig;
      var K = 0;
      var Q = null;
      var Y = null;
      var Z = 0;
      var fj = 0;
      var ej = Uf(0);
      var T = 0;
      var pk = null;
      var rh = 0;
      var qk = 0;
      var rk = 0;
      var sk = null;
      var tk = null;
      var fk = 0;
      var Gj = Infinity;
      var uk = null;
      var Oi = false;
      var Pi = null;
      var Ri = null;
      var vk = false;
      var wk = null;
      var xk = 0;
      var yk = 0;
      var zk = null;
      var Ak = -1;
      var Bk = 0;
      function R() {
        return 0 !== (K & 6) ? B() : -1 !== Ak ? Ak : Ak = B();
      }
      function yi(a) {
        if (0 === (a.mode & 1)) return 1;
        if (0 !== (K & 2) && 0 !== Z) return Z & -Z;
        if (null !== Kg.transition) return 0 === Bk && (Bk = yc()), Bk;
        a = C;
        if (0 !== a) return a;
        a = window.event;
        a = void 0 === a ? 16 : jd(a.type);
        return a;
      }
      function gi(a, b, c, d) {
        if (50 < yk) throw yk = 0, zk = null, Error(p(185));
        Ac(a, c, d);
        if (0 === (K & 2) || a !== Q) a === Q && (0 === (K & 2) && (qk |= c), 4 === T && Ck(a, Z)), Dk(a, d), 1 === c && 0 === K && 0 === (b.mode & 1) && (Gj = B() + 500, fg && jg());
      }
      function Dk(a, b) {
        var c = a.callbackNode;
        wc(a, b);
        var d = uc(a, a === Q ? Z : 0);
        if (0 === d) null !== c && bc(c), a.callbackNode = null, a.callbackPriority = 0;
        else if (b = d & -d, a.callbackPriority !== b) {
          null != c && bc(c);
          if (1 === b) 0 === a.tag ? ig(Ek.bind(null, a)) : hg(Ek.bind(null, a)), Jf(function() {
            0 === (K & 6) && jg();
          }), c = null;
          else {
            switch (Dc(d)) {
              case 1:
                c = fc;
                break;
              case 4:
                c = gc;
                break;
              case 16:
                c = hc;
                break;
              case 536870912:
                c = jc;
                break;
              default:
                c = hc;
            }
            c = Fk(c, Gk.bind(null, a));
          }
          a.callbackPriority = b;
          a.callbackNode = c;
        }
      }
      function Gk(a, b) {
        Ak = -1;
        Bk = 0;
        if (0 !== (K & 6)) throw Error(p(327));
        var c = a.callbackNode;
        if (Hk() && a.callbackNode !== c) return null;
        var d = uc(a, a === Q ? Z : 0);
        if (0 === d) return null;
        if (0 !== (d & 30) || 0 !== (d & a.expiredLanes) || b) b = Ik(a, d);
        else {
          b = d;
          var e = K;
          K |= 2;
          var f = Jk();
          if (Q !== a || Z !== b) uk = null, Gj = B() + 500, Kk(a, b);
          do
            try {
              Lk();
              break;
            } catch (h) {
              Mk(a, h);
            }
          while (1);
          $g();
          mk.current = f;
          K = e;
          null !== Y ? b = 0 : (Q = null, Z = 0, b = T);
        }
        if (0 !== b) {
          2 === b && (e = xc(a), 0 !== e && (d = e, b = Nk(a, e)));
          if (1 === b) throw c = pk, Kk(a, 0), Ck(a, d), Dk(a, B()), c;
          if (6 === b) Ck(a, d);
          else {
            e = a.current.alternate;
            if (0 === (d & 30) && !Ok(e) && (b = Ik(a, d), 2 === b && (f = xc(a), 0 !== f && (d = f, b = Nk(a, f))), 1 === b)) throw c = pk, Kk(a, 0), Ck(a, d), Dk(a, B()), c;
            a.finishedWork = e;
            a.finishedLanes = d;
            switch (b) {
              case 0:
              case 1:
                throw Error(p(345));
              case 2:
                Pk(a, tk, uk);
                break;
              case 3:
                Ck(a, d);
                if ((d & 130023424) === d && (b = fk + 500 - B(), 10 < b)) {
                  if (0 !== uc(a, 0)) break;
                  e = a.suspendedLanes;
                  if ((e & d) !== d) {
                    R();
                    a.pingedLanes |= a.suspendedLanes & e;
                    break;
                  }
                  a.timeoutHandle = Ff(Pk.bind(null, a, tk, uk), b);
                  break;
                }
                Pk(a, tk, uk);
                break;
              case 4:
                Ck(a, d);
                if ((d & 4194240) === d) break;
                b = a.eventTimes;
                for (e = -1; 0 < d; ) {
                  var g = 31 - oc(d);
                  f = 1 << g;
                  g = b[g];
                  g > e && (e = g);
                  d &= ~f;
                }
                d = e;
                d = B() - d;
                d = (120 > d ? 120 : 480 > d ? 480 : 1080 > d ? 1080 : 1920 > d ? 1920 : 3e3 > d ? 3e3 : 4320 > d ? 4320 : 1960 * lk(d / 1960)) - d;
                if (10 < d) {
                  a.timeoutHandle = Ff(Pk.bind(null, a, tk, uk), d);
                  break;
                }
                Pk(a, tk, uk);
                break;
              case 5:
                Pk(a, tk, uk);
                break;
              default:
                throw Error(p(329));
            }
          }
        }
        Dk(a, B());
        return a.callbackNode === c ? Gk.bind(null, a) : null;
      }
      function Nk(a, b) {
        var c = sk;
        a.current.memoizedState.isDehydrated && (Kk(a, b).flags |= 256);
        a = Ik(a, b);
        2 !== a && (b = tk, tk = c, null !== b && Fj(b));
        return a;
      }
      function Fj(a) {
        null === tk ? tk = a : tk.push.apply(tk, a);
      }
      function Ok(a) {
        for (var b = a; ; ) {
          if (b.flags & 16384) {
            var c = b.updateQueue;
            if (null !== c && (c = c.stores, null !== c)) for (var d = 0; d < c.length; d++) {
              var e = c[d], f = e.getSnapshot;
              e = e.value;
              try {
                if (!He(f(), e)) return false;
              } catch (g) {
                return false;
              }
            }
          }
          c = b.child;
          if (b.subtreeFlags & 16384 && null !== c) c.return = b, b = c;
          else {
            if (b === a) break;
            for (; null === b.sibling; ) {
              if (null === b.return || b.return === a) return true;
              b = b.return;
            }
            b.sibling.return = b.return;
            b = b.sibling;
          }
        }
        return true;
      }
      function Ck(a, b) {
        b &= ~rk;
        b &= ~qk;
        a.suspendedLanes |= b;
        a.pingedLanes &= ~b;
        for (a = a.expirationTimes; 0 < b; ) {
          var c = 31 - oc(b), d = 1 << c;
          a[c] = -1;
          b &= ~d;
        }
      }
      function Ek(a) {
        if (0 !== (K & 6)) throw Error(p(327));
        Hk();
        var b = uc(a, 0);
        if (0 === (b & 1)) return Dk(a, B()), null;
        var c = Ik(a, b);
        if (0 !== a.tag && 2 === c) {
          var d = xc(a);
          0 !== d && (b = d, c = Nk(a, d));
        }
        if (1 === c) throw c = pk, Kk(a, 0), Ck(a, b), Dk(a, B()), c;
        if (6 === c) throw Error(p(345));
        a.finishedWork = a.current.alternate;
        a.finishedLanes = b;
        Pk(a, tk, uk);
        Dk(a, B());
        return null;
      }
      function Qk(a, b) {
        var c = K;
        K |= 1;
        try {
          return a(b);
        } finally {
          K = c, 0 === K && (Gj = B() + 500, fg && jg());
        }
      }
      function Rk(a) {
        null !== wk && 0 === wk.tag && 0 === (K & 6) && Hk();
        var b = K;
        K |= 1;
        var c = ok.transition, d = C;
        try {
          if (ok.transition = null, C = 1, a) return a();
        } finally {
          C = d, ok.transition = c, K = b, 0 === (K & 6) && jg();
        }
      }
      function Hj() {
        fj = ej.current;
        E(ej);
      }
      function Kk(a, b) {
        a.finishedWork = null;
        a.finishedLanes = 0;
        var c = a.timeoutHandle;
        -1 !== c && (a.timeoutHandle = -1, Gf(c));
        if (null !== Y) for (c = Y.return; null !== c; ) {
          var d = c;
          wg(d);
          switch (d.tag) {
            case 1:
              d = d.type.childContextTypes;
              null !== d && void 0 !== d && $f();
              break;
            case 3:
              zh();
              E(Wf);
              E(H);
              Eh();
              break;
            case 5:
              Bh(d);
              break;
            case 4:
              zh();
              break;
            case 13:
              E(L);
              break;
            case 19:
              E(L);
              break;
            case 10:
              ah(d.type._context);
              break;
            case 22:
            case 23:
              Hj();
          }
          c = c.return;
        }
        Q = a;
        Y = a = Pg(a.current, null);
        Z = fj = b;
        T = 0;
        pk = null;
        rk = qk = rh = 0;
        tk = sk = null;
        if (null !== fh) {
          for (b = 0; b < fh.length; b++) if (c = fh[b], d = c.interleaved, null !== d) {
            c.interleaved = null;
            var e = d.next, f = c.pending;
            if (null !== f) {
              var g = f.next;
              f.next = e;
              d.next = g;
            }
            c.pending = d;
          }
          fh = null;
        }
        return a;
      }
      function Mk(a, b) {
        do {
          var c = Y;
          try {
            $g();
            Fh.current = Rh;
            if (Ih) {
              for (var d = M.memoizedState; null !== d; ) {
                var e = d.queue;
                null !== e && (e.pending = null);
                d = d.next;
              }
              Ih = false;
            }
            Hh = 0;
            O = N = M = null;
            Jh = false;
            Kh = 0;
            nk.current = null;
            if (null === c || null === c.return) {
              T = 1;
              pk = b;
              Y = null;
              break;
            }
            a: {
              var f = a, g = c.return, h = c, k = b;
              b = Z;
              h.flags |= 32768;
              if (null !== k && "object" === typeof k && "function" === typeof k.then) {
                var l = k, m2 = h, q = m2.tag;
                if (0 === (m2.mode & 1) && (0 === q || 11 === q || 15 === q)) {
                  var r = m2.alternate;
                  r ? (m2.updateQueue = r.updateQueue, m2.memoizedState = r.memoizedState, m2.lanes = r.lanes) : (m2.updateQueue = null, m2.memoizedState = null);
                }
                var y = Ui(g);
                if (null !== y) {
                  y.flags &= -257;
                  Vi(y, g, h, f, b);
                  y.mode & 1 && Si(f, l, b);
                  b = y;
                  k = l;
                  var n = b.updateQueue;
                  if (null === n) {
                    var t = /* @__PURE__ */ new Set();
                    t.add(k);
                    b.updateQueue = t;
                  } else n.add(k);
                  break a;
                } else {
                  if (0 === (b & 1)) {
                    Si(f, l, b);
                    tj();
                    break a;
                  }
                  k = Error(p(426));
                }
              } else if (I && h.mode & 1) {
                var J = Ui(g);
                if (null !== J) {
                  0 === (J.flags & 65536) && (J.flags |= 256);
                  Vi(J, g, h, f, b);
                  Jg(Ji(k, h));
                  break a;
                }
              }
              f = k = Ji(k, h);
              4 !== T && (T = 2);
              null === sk ? sk = [f] : sk.push(f);
              f = g;
              do {
                switch (f.tag) {
                  case 3:
                    f.flags |= 65536;
                    b &= -b;
                    f.lanes |= b;
                    var x = Ni(f, k, b);
                    ph(f, x);
                    break a;
                  case 1:
                    h = k;
                    var w = f.type, u = f.stateNode;
                    if (0 === (f.flags & 128) && ("function" === typeof w.getDerivedStateFromError || null !== u && "function" === typeof u.componentDidCatch && (null === Ri || !Ri.has(u)))) {
                      f.flags |= 65536;
                      b &= -b;
                      f.lanes |= b;
                      var F = Qi(f, h, b);
                      ph(f, F);
                      break a;
                    }
                }
                f = f.return;
              } while (null !== f);
            }
            Sk(c);
          } catch (na) {
            b = na;
            Y === c && null !== c && (Y = c = c.return);
            continue;
          }
          break;
        } while (1);
      }
      function Jk() {
        var a = mk.current;
        mk.current = Rh;
        return null === a ? Rh : a;
      }
      function tj() {
        if (0 === T || 3 === T || 2 === T) T = 4;
        null === Q || 0 === (rh & 268435455) && 0 === (qk & 268435455) || Ck(Q, Z);
      }
      function Ik(a, b) {
        var c = K;
        K |= 2;
        var d = Jk();
        if (Q !== a || Z !== b) uk = null, Kk(a, b);
        do
          try {
            Tk();
            break;
          } catch (e) {
            Mk(a, e);
          }
        while (1);
        $g();
        K = c;
        mk.current = d;
        if (null !== Y) throw Error(p(261));
        Q = null;
        Z = 0;
        return T;
      }
      function Tk() {
        for (; null !== Y; ) Uk(Y);
      }
      function Lk() {
        for (; null !== Y && !cc(); ) Uk(Y);
      }
      function Uk(a) {
        var b = Vk(a.alternate, a, fj);
        a.memoizedProps = a.pendingProps;
        null === b ? Sk(a) : Y = b;
        nk.current = null;
      }
      function Sk(a) {
        var b = a;
        do {
          var c = b.alternate;
          a = b.return;
          if (0 === (b.flags & 32768)) {
            if (c = Ej(c, b, fj), null !== c) {
              Y = c;
              return;
            }
          } else {
            c = Ij(c, b);
            if (null !== c) {
              c.flags &= 32767;
              Y = c;
              return;
            }
            if (null !== a) a.flags |= 32768, a.subtreeFlags = 0, a.deletions = null;
            else {
              T = 6;
              Y = null;
              return;
            }
          }
          b = b.sibling;
          if (null !== b) {
            Y = b;
            return;
          }
          Y = b = a;
        } while (null !== b);
        0 === T && (T = 5);
      }
      function Pk(a, b, c) {
        var d = C, e = ok.transition;
        try {
          ok.transition = null, C = 1, Wk(a, b, c, d);
        } finally {
          ok.transition = e, C = d;
        }
        return null;
      }
      function Wk(a, b, c, d) {
        do
          Hk();
        while (null !== wk);
        if (0 !== (K & 6)) throw Error(p(327));
        c = a.finishedWork;
        var e = a.finishedLanes;
        if (null === c) return null;
        a.finishedWork = null;
        a.finishedLanes = 0;
        if (c === a.current) throw Error(p(177));
        a.callbackNode = null;
        a.callbackPriority = 0;
        var f = c.lanes | c.childLanes;
        Bc(a, f);
        a === Q && (Y = Q = null, Z = 0);
        0 === (c.subtreeFlags & 2064) && 0 === (c.flags & 2064) || vk || (vk = true, Fk(hc, function() {
          Hk();
          return null;
        }));
        f = 0 !== (c.flags & 15990);
        if (0 !== (c.subtreeFlags & 15990) || f) {
          f = ok.transition;
          ok.transition = null;
          var g = C;
          C = 1;
          var h = K;
          K |= 4;
          nk.current = null;
          Oj(a, c);
          dk(c, a);
          Oe(Df);
          dd = !!Cf;
          Df = Cf = null;
          a.current = c;
          hk(c, a, e);
          dc();
          K = h;
          C = g;
          ok.transition = f;
        } else a.current = c;
        vk && (vk = false, wk = a, xk = e);
        f = a.pendingLanes;
        0 === f && (Ri = null);
        mc(c.stateNode, d);
        Dk(a, B());
        if (null !== b) for (d = a.onRecoverableError, c = 0; c < b.length; c++) e = b[c], d(e.value, { componentStack: e.stack, digest: e.digest });
        if (Oi) throw Oi = false, a = Pi, Pi = null, a;
        0 !== (xk & 1) && 0 !== a.tag && Hk();
        f = a.pendingLanes;
        0 !== (f & 1) ? a === zk ? yk++ : (yk = 0, zk = a) : yk = 0;
        jg();
        return null;
      }
      function Hk() {
        if (null !== wk) {
          var a = Dc(xk), b = ok.transition, c = C;
          try {
            ok.transition = null;
            C = 16 > a ? 16 : a;
            if (null === wk) var d = false;
            else {
              a = wk;
              wk = null;
              xk = 0;
              if (0 !== (K & 6)) throw Error(p(331));
              var e = K;
              K |= 4;
              for (V = a.current; null !== V; ) {
                var f = V, g = f.child;
                if (0 !== (V.flags & 16)) {
                  var h = f.deletions;
                  if (null !== h) {
                    for (var k = 0; k < h.length; k++) {
                      var l = h[k];
                      for (V = l; null !== V; ) {
                        var m2 = V;
                        switch (m2.tag) {
                          case 0:
                          case 11:
                          case 15:
                            Pj(8, m2, f);
                        }
                        var q = m2.child;
                        if (null !== q) q.return = m2, V = q;
                        else for (; null !== V; ) {
                          m2 = V;
                          var r = m2.sibling, y = m2.return;
                          Sj(m2);
                          if (m2 === l) {
                            V = null;
                            break;
                          }
                          if (null !== r) {
                            r.return = y;
                            V = r;
                            break;
                          }
                          V = y;
                        }
                      }
                    }
                    var n = f.alternate;
                    if (null !== n) {
                      var t = n.child;
                      if (null !== t) {
                        n.child = null;
                        do {
                          var J = t.sibling;
                          t.sibling = null;
                          t = J;
                        } while (null !== t);
                      }
                    }
                    V = f;
                  }
                }
                if (0 !== (f.subtreeFlags & 2064) && null !== g) g.return = f, V = g;
                else b: for (; null !== V; ) {
                  f = V;
                  if (0 !== (f.flags & 2048)) switch (f.tag) {
                    case 0:
                    case 11:
                    case 15:
                      Pj(9, f, f.return);
                  }
                  var x = f.sibling;
                  if (null !== x) {
                    x.return = f.return;
                    V = x;
                    break b;
                  }
                  V = f.return;
                }
              }
              var w = a.current;
              for (V = w; null !== V; ) {
                g = V;
                var u = g.child;
                if (0 !== (g.subtreeFlags & 2064) && null !== u) u.return = g, V = u;
                else b: for (g = w; null !== V; ) {
                  h = V;
                  if (0 !== (h.flags & 2048)) try {
                    switch (h.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Qj(9, h);
                    }
                  } catch (na) {
                    W(h, h.return, na);
                  }
                  if (h === g) {
                    V = null;
                    break b;
                  }
                  var F = h.sibling;
                  if (null !== F) {
                    F.return = h.return;
                    V = F;
                    break b;
                  }
                  V = h.return;
                }
              }
              K = e;
              jg();
              if (lc && "function" === typeof lc.onPostCommitFiberRoot) try {
                lc.onPostCommitFiberRoot(kc, a);
              } catch (na) {
              }
              d = true;
            }
            return d;
          } finally {
            C = c, ok.transition = b;
          }
        }
        return false;
      }
      function Xk(a, b, c) {
        b = Ji(c, b);
        b = Ni(a, b, 1);
        a = nh(a, b, 1);
        b = R();
        null !== a && (Ac(a, 1, b), Dk(a, b));
      }
      function W(a, b, c) {
        if (3 === a.tag) Xk(a, a, c);
        else for (; null !== b; ) {
          if (3 === b.tag) {
            Xk(b, a, c);
            break;
          } else if (1 === b.tag) {
            var d = b.stateNode;
            if ("function" === typeof b.type.getDerivedStateFromError || "function" === typeof d.componentDidCatch && (null === Ri || !Ri.has(d))) {
              a = Ji(c, a);
              a = Qi(b, a, 1);
              b = nh(b, a, 1);
              a = R();
              null !== b && (Ac(b, 1, a), Dk(b, a));
              break;
            }
          }
          b = b.return;
        }
      }
      function Ti(a, b, c) {
        var d = a.pingCache;
        null !== d && d.delete(b);
        b = R();
        a.pingedLanes |= a.suspendedLanes & c;
        Q === a && (Z & c) === c && (4 === T || 3 === T && (Z & 130023424) === Z && 500 > B() - fk ? Kk(a, 0) : rk |= c);
        Dk(a, b);
      }
      function Yk(a, b) {
        0 === b && (0 === (a.mode & 1) ? b = 1 : (b = sc, sc <<= 1, 0 === (sc & 130023424) && (sc = 4194304)));
        var c = R();
        a = ih(a, b);
        null !== a && (Ac(a, b, c), Dk(a, c));
      }
      function uj(a) {
        var b = a.memoizedState, c = 0;
        null !== b && (c = b.retryLane);
        Yk(a, c);
      }
      function bk(a, b) {
        var c = 0;
        switch (a.tag) {
          case 13:
            var d = a.stateNode;
            var e = a.memoizedState;
            null !== e && (c = e.retryLane);
            break;
          case 19:
            d = a.stateNode;
            break;
          default:
            throw Error(p(314));
        }
        null !== d && d.delete(b);
        Yk(a, c);
      }
      var Vk;
      Vk = function(a, b, c) {
        if (null !== a) if (a.memoizedProps !== b.pendingProps || Wf.current) dh = true;
        else {
          if (0 === (a.lanes & c) && 0 === (b.flags & 128)) return dh = false, yj(a, b, c);
          dh = 0 !== (a.flags & 131072) ? true : false;
        }
        else dh = false, I && 0 !== (b.flags & 1048576) && ug(b, ng, b.index);
        b.lanes = 0;
        switch (b.tag) {
          case 2:
            var d = b.type;
            ij(a, b);
            a = b.pendingProps;
            var e = Yf(b, H.current);
            ch(b, c);
            e = Nh(null, b, d, a, e, c);
            var f = Sh();
            b.flags |= 1;
            "object" === typeof e && null !== e && "function" === typeof e.render && void 0 === e.$$typeof ? (b.tag = 1, b.memoizedState = null, b.updateQueue = null, Zf(d) ? (f = true, cg(b)) : f = false, b.memoizedState = null !== e.state && void 0 !== e.state ? e.state : null, kh(b), e.updater = Ei, b.stateNode = e, e._reactInternals = b, Ii(b, d, a, c), b = jj(null, b, d, true, f, c)) : (b.tag = 0, I && f && vg(b), Xi(null, b, e, c), b = b.child);
            return b;
          case 16:
            d = b.elementType;
            a: {
              ij(a, b);
              a = b.pendingProps;
              e = d._init;
              d = e(d._payload);
              b.type = d;
              e = b.tag = Zk(d);
              a = Ci(d, a);
              switch (e) {
                case 0:
                  b = cj(null, b, d, a, c);
                  break a;
                case 1:
                  b = hj(null, b, d, a, c);
                  break a;
                case 11:
                  b = Yi(null, b, d, a, c);
                  break a;
                case 14:
                  b = $i(null, b, d, Ci(d.type, a), c);
                  break a;
              }
              throw Error(p(
                306,
                d,
                ""
              ));
            }
            return b;
          case 0:
            return d = b.type, e = b.pendingProps, e = b.elementType === d ? e : Ci(d, e), cj(a, b, d, e, c);
          case 1:
            return d = b.type, e = b.pendingProps, e = b.elementType === d ? e : Ci(d, e), hj(a, b, d, e, c);
          case 3:
            a: {
              kj(b);
              if (null === a) throw Error(p(387));
              d = b.pendingProps;
              f = b.memoizedState;
              e = f.element;
              lh(a, b);
              qh(b, d, null, c);
              var g = b.memoizedState;
              d = g.element;
              if (f.isDehydrated) if (f = { element: d, isDehydrated: false, cache: g.cache, pendingSuspenseBoundaries: g.pendingSuspenseBoundaries, transitions: g.transitions }, b.updateQueue.baseState = f, b.memoizedState = f, b.flags & 256) {
                e = Ji(Error(p(423)), b);
                b = lj(a, b, d, c, e);
                break a;
              } else if (d !== e) {
                e = Ji(Error(p(424)), b);
                b = lj(a, b, d, c, e);
                break a;
              } else for (yg = Lf(b.stateNode.containerInfo.firstChild), xg = b, I = true, zg = null, c = Vg(b, null, d, c), b.child = c; c; ) c.flags = c.flags & -3 | 4096, c = c.sibling;
              else {
                Ig();
                if (d === e) {
                  b = Zi(a, b, c);
                  break a;
                }
                Xi(a, b, d, c);
              }
              b = b.child;
            }
            return b;
          case 5:
            return Ah(b), null === a && Eg(b), d = b.type, e = b.pendingProps, f = null !== a ? a.memoizedProps : null, g = e.children, Ef(d, e) ? g = null : null !== f && Ef(d, f) && (b.flags |= 32), gj(a, b), Xi(a, b, g, c), b.child;
          case 6:
            return null === a && Eg(b), null;
          case 13:
            return oj(a, b, c);
          case 4:
            return yh(b, b.stateNode.containerInfo), d = b.pendingProps, null === a ? b.child = Ug(b, null, d, c) : Xi(a, b, d, c), b.child;
          case 11:
            return d = b.type, e = b.pendingProps, e = b.elementType === d ? e : Ci(d, e), Yi(a, b, d, e, c);
          case 7:
            return Xi(a, b, b.pendingProps, c), b.child;
          case 8:
            return Xi(a, b, b.pendingProps.children, c), b.child;
          case 12:
            return Xi(a, b, b.pendingProps.children, c), b.child;
          case 10:
            a: {
              d = b.type._context;
              e = b.pendingProps;
              f = b.memoizedProps;
              g = e.value;
              G(Wg, d._currentValue);
              d._currentValue = g;
              if (null !== f) if (He(f.value, g)) {
                if (f.children === e.children && !Wf.current) {
                  b = Zi(a, b, c);
                  break a;
                }
              } else for (f = b.child, null !== f && (f.return = b); null !== f; ) {
                var h = f.dependencies;
                if (null !== h) {
                  g = f.child;
                  for (var k = h.firstContext; null !== k; ) {
                    if (k.context === d) {
                      if (1 === f.tag) {
                        k = mh(-1, c & -c);
                        k.tag = 2;
                        var l = f.updateQueue;
                        if (null !== l) {
                          l = l.shared;
                          var m2 = l.pending;
                          null === m2 ? k.next = k : (k.next = m2.next, m2.next = k);
                          l.pending = k;
                        }
                      }
                      f.lanes |= c;
                      k = f.alternate;
                      null !== k && (k.lanes |= c);
                      bh(
                        f.return,
                        c,
                        b
                      );
                      h.lanes |= c;
                      break;
                    }
                    k = k.next;
                  }
                } else if (10 === f.tag) g = f.type === b.type ? null : f.child;
                else if (18 === f.tag) {
                  g = f.return;
                  if (null === g) throw Error(p(341));
                  g.lanes |= c;
                  h = g.alternate;
                  null !== h && (h.lanes |= c);
                  bh(g, c, b);
                  g = f.sibling;
                } else g = f.child;
                if (null !== g) g.return = f;
                else for (g = f; null !== g; ) {
                  if (g === b) {
                    g = null;
                    break;
                  }
                  f = g.sibling;
                  if (null !== f) {
                    f.return = g.return;
                    g = f;
                    break;
                  }
                  g = g.return;
                }
                f = g;
              }
              Xi(a, b, e.children, c);
              b = b.child;
            }
            return b;
          case 9:
            return e = b.type, d = b.pendingProps.children, ch(b, c), e = eh(e), d = d(e), b.flags |= 1, Xi(a, b, d, c), b.child;
          case 14:
            return d = b.type, e = Ci(d, b.pendingProps), e = Ci(d.type, e), $i(a, b, d, e, c);
          case 15:
            return bj(a, b, b.type, b.pendingProps, c);
          case 17:
            return d = b.type, e = b.pendingProps, e = b.elementType === d ? e : Ci(d, e), ij(a, b), b.tag = 1, Zf(d) ? (a = true, cg(b)) : a = false, ch(b, c), Gi(b, d, e), Ii(b, d, e, c), jj(null, b, d, true, a, c);
          case 19:
            return xj(a, b, c);
          case 22:
            return dj(a, b, c);
        }
        throw Error(p(156, b.tag));
      };
      function Fk(a, b) {
        return ac(a, b);
      }
      function $k(a, b, c, d) {
        this.tag = a;
        this.key = c;
        this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null;
        this.index = 0;
        this.ref = null;
        this.pendingProps = b;
        this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null;
        this.mode = d;
        this.subtreeFlags = this.flags = 0;
        this.deletions = null;
        this.childLanes = this.lanes = 0;
        this.alternate = null;
      }
      function Bg(a, b, c, d) {
        return new $k(a, b, c, d);
      }
      function aj(a) {
        a = a.prototype;
        return !(!a || !a.isReactComponent);
      }
      function Zk(a) {
        if ("function" === typeof a) return aj(a) ? 1 : 0;
        if (void 0 !== a && null !== a) {
          a = a.$$typeof;
          if (a === Da) return 11;
          if (a === Ga) return 14;
        }
        return 2;
      }
      function Pg(a, b) {
        var c = a.alternate;
        null === c ? (c = Bg(a.tag, b, a.key, a.mode), c.elementType = a.elementType, c.type = a.type, c.stateNode = a.stateNode, c.alternate = a, a.alternate = c) : (c.pendingProps = b, c.type = a.type, c.flags = 0, c.subtreeFlags = 0, c.deletions = null);
        c.flags = a.flags & 14680064;
        c.childLanes = a.childLanes;
        c.lanes = a.lanes;
        c.child = a.child;
        c.memoizedProps = a.memoizedProps;
        c.memoizedState = a.memoizedState;
        c.updateQueue = a.updateQueue;
        b = a.dependencies;
        c.dependencies = null === b ? null : { lanes: b.lanes, firstContext: b.firstContext };
        c.sibling = a.sibling;
        c.index = a.index;
        c.ref = a.ref;
        return c;
      }
      function Rg(a, b, c, d, e, f) {
        var g = 2;
        d = a;
        if ("function" === typeof a) aj(a) && (g = 1);
        else if ("string" === typeof a) g = 5;
        else a: switch (a) {
          case ya:
            return Tg(c.children, e, f, b);
          case za:
            g = 8;
            e |= 8;
            break;
          case Aa:
            return a = Bg(12, c, b, e | 2), a.elementType = Aa, a.lanes = f, a;
          case Ea:
            return a = Bg(13, c, b, e), a.elementType = Ea, a.lanes = f, a;
          case Fa:
            return a = Bg(19, c, b, e), a.elementType = Fa, a.lanes = f, a;
          case Ia:
            return pj(c, e, f, b);
          default:
            if ("object" === typeof a && null !== a) switch (a.$$typeof) {
              case Ba:
                g = 10;
                break a;
              case Ca:
                g = 9;
                break a;
              case Da:
                g = 11;
                break a;
              case Ga:
                g = 14;
                break a;
              case Ha:
                g = 16;
                d = null;
                break a;
            }
            throw Error(p(130, null == a ? a : typeof a, ""));
        }
        b = Bg(g, c, b, e);
        b.elementType = a;
        b.type = d;
        b.lanes = f;
        return b;
      }
      function Tg(a, b, c, d) {
        a = Bg(7, a, d, b);
        a.lanes = c;
        return a;
      }
      function pj(a, b, c, d) {
        a = Bg(22, a, d, b);
        a.elementType = Ia;
        a.lanes = c;
        a.stateNode = { isHidden: false };
        return a;
      }
      function Qg(a, b, c) {
        a = Bg(6, a, null, b);
        a.lanes = c;
        return a;
      }
      function Sg(a, b, c) {
        b = Bg(4, null !== a.children ? a.children : [], a.key, b);
        b.lanes = c;
        b.stateNode = { containerInfo: a.containerInfo, pendingChildren: null, implementation: a.implementation };
        return b;
      }
      function al(a, b, c, d, e) {
        this.tag = b;
        this.containerInfo = a;
        this.finishedWork = this.pingCache = this.current = this.pendingChildren = null;
        this.timeoutHandle = -1;
        this.callbackNode = this.pendingContext = this.context = null;
        this.callbackPriority = 0;
        this.eventTimes = zc(0);
        this.expirationTimes = zc(-1);
        this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0;
        this.entanglements = zc(0);
        this.identifierPrefix = d;
        this.onRecoverableError = e;
        this.mutableSourceEagerHydrationData = null;
      }
      function bl(a, b, c, d, e, f, g, h, k) {
        a = new al(a, b, c, h, k);
        1 === b ? (b = 1, true === f && (b |= 8)) : b = 0;
        f = Bg(3, null, null, b);
        a.current = f;
        f.stateNode = a;
        f.memoizedState = { element: d, isDehydrated: c, cache: null, transitions: null, pendingSuspenseBoundaries: null };
        kh(f);
        return a;
      }
      function cl(a, b, c) {
        var d = 3 < arguments.length && void 0 !== arguments[3] ? arguments[3] : null;
        return { $$typeof: wa, key: null == d ? null : "" + d, children: a, containerInfo: b, implementation: c };
      }
      function dl(a) {
        if (!a) return Vf;
        a = a._reactInternals;
        a: {
          if (Vb(a) !== a || 1 !== a.tag) throw Error(p(170));
          var b = a;
          do {
            switch (b.tag) {
              case 3:
                b = b.stateNode.context;
                break a;
              case 1:
                if (Zf(b.type)) {
                  b = b.stateNode.__reactInternalMemoizedMergedChildContext;
                  break a;
                }
            }
            b = b.return;
          } while (null !== b);
          throw Error(p(171));
        }
        if (1 === a.tag) {
          var c = a.type;
          if (Zf(c)) return bg(a, c, b);
        }
        return b;
      }
      function el(a, b, c, d, e, f, g, h, k) {
        a = bl(c, d, true, a, e, f, g, h, k);
        a.context = dl(null);
        c = a.current;
        d = R();
        e = yi(c);
        f = mh(d, e);
        f.callback = void 0 !== b && null !== b ? b : null;
        nh(c, f, e);
        a.current.lanes = e;
        Ac(a, e, d);
        Dk(a, d);
        return a;
      }
      function fl(a, b, c, d) {
        var e = b.current, f = R(), g = yi(e);
        c = dl(c);
        null === b.context ? b.context = c : b.pendingContext = c;
        b = mh(f, g);
        b.payload = { element: a };
        d = void 0 === d ? null : d;
        null !== d && (b.callback = d);
        a = nh(e, b, g);
        null !== a && (gi(a, e, g, f), oh(a, e, g));
        return g;
      }
      function gl(a) {
        a = a.current;
        if (!a.child) return null;
        switch (a.child.tag) {
          case 5:
            return a.child.stateNode;
          default:
            return a.child.stateNode;
        }
      }
      function hl(a, b) {
        a = a.memoizedState;
        if (null !== a && null !== a.dehydrated) {
          var c = a.retryLane;
          a.retryLane = 0 !== c && c < b ? c : b;
        }
      }
      function il(a, b) {
        hl(a, b);
        (a = a.alternate) && hl(a, b);
      }
      function jl() {
        return null;
      }
      var kl = "function" === typeof reportError ? reportError : function(a) {
        console.error(a);
      };
      function ll(a) {
        this._internalRoot = a;
      }
      ml.prototype.render = ll.prototype.render = function(a) {
        var b = this._internalRoot;
        if (null === b) throw Error(p(409));
        fl(a, b, null, null);
      };
      ml.prototype.unmount = ll.prototype.unmount = function() {
        var a = this._internalRoot;
        if (null !== a) {
          this._internalRoot = null;
          var b = a.containerInfo;
          Rk(function() {
            fl(null, a, null, null);
          });
          b[uf] = null;
        }
      };
      function ml(a) {
        this._internalRoot = a;
      }
      ml.prototype.unstable_scheduleHydration = function(a) {
        if (a) {
          var b = Hc();
          a = { blockedOn: null, target: a, priority: b };
          for (var c = 0; c < Qc.length && 0 !== b && b < Qc[c].priority; c++) ;
          Qc.splice(c, 0, a);
          0 === c && Vc(a);
        }
      };
      function nl(a) {
        return !(!a || 1 !== a.nodeType && 9 !== a.nodeType && 11 !== a.nodeType);
      }
      function ol(a) {
        return !(!a || 1 !== a.nodeType && 9 !== a.nodeType && 11 !== a.nodeType && (8 !== a.nodeType || " react-mount-point-unstable " !== a.nodeValue));
      }
      function pl() {
      }
      function ql(a, b, c, d, e) {
        if (e) {
          if ("function" === typeof d) {
            var f = d;
            d = function() {
              var a2 = gl(g);
              f.call(a2);
            };
          }
          var g = el(b, d, a, 0, null, false, false, "", pl);
          a._reactRootContainer = g;
          a[uf] = g.current;
          sf(8 === a.nodeType ? a.parentNode : a);
          Rk();
          return g;
        }
        for (; e = a.lastChild; ) a.removeChild(e);
        if ("function" === typeof d) {
          var h = d;
          d = function() {
            var a2 = gl(k);
            h.call(a2);
          };
        }
        var k = bl(a, 0, false, null, null, false, false, "", pl);
        a._reactRootContainer = k;
        a[uf] = k.current;
        sf(8 === a.nodeType ? a.parentNode : a);
        Rk(function() {
          fl(b, k, c, d);
        });
        return k;
      }
      function rl(a, b, c, d, e) {
        var f = c._reactRootContainer;
        if (f) {
          var g = f;
          if ("function" === typeof e) {
            var h = e;
            e = function() {
              var a2 = gl(g);
              h.call(a2);
            };
          }
          fl(b, g, a, e);
        } else g = ql(c, b, a, e, d);
        return gl(g);
      }
      Ec = function(a) {
        switch (a.tag) {
          case 3:
            var b = a.stateNode;
            if (b.current.memoizedState.isDehydrated) {
              var c = tc(b.pendingLanes);
              0 !== c && (Cc(b, c | 1), Dk(b, B()), 0 === (K & 6) && (Gj = B() + 500, jg()));
            }
            break;
          case 13:
            Rk(function() {
              var b2 = ih(a, 1);
              if (null !== b2) {
                var c2 = R();
                gi(b2, a, 1, c2);
              }
            }), il(a, 1);
        }
      };
      Fc = function(a) {
        if (13 === a.tag) {
          var b = ih(a, 134217728);
          if (null !== b) {
            var c = R();
            gi(b, a, 134217728, c);
          }
          il(a, 134217728);
        }
      };
      Gc = function(a) {
        if (13 === a.tag) {
          var b = yi(a), c = ih(a, b);
          if (null !== c) {
            var d = R();
            gi(c, a, b, d);
          }
          il(a, b);
        }
      };
      Hc = function() {
        return C;
      };
      Ic = function(a, b) {
        var c = C;
        try {
          return C = a, b();
        } finally {
          C = c;
        }
      };
      yb = function(a, b, c) {
        switch (b) {
          case "input":
            bb(a, c);
            b = c.name;
            if ("radio" === c.type && null != b) {
              for (c = a; c.parentNode; ) c = c.parentNode;
              c = c.querySelectorAll("input[name=" + JSON.stringify("" + b) + '][type="radio"]');
              for (b = 0; b < c.length; b++) {
                var d = c[b];
                if (d !== a && d.form === a.form) {
                  var e = Db(d);
                  if (!e) throw Error(p(90));
                  Wa(d);
                  bb(d, e);
                }
              }
            }
            break;
          case "textarea":
            ib(a, c);
            break;
          case "select":
            b = c.value, null != b && fb(a, !!c.multiple, b, false);
        }
      };
      Gb = Qk;
      Hb = Rk;
      var sl = { usingClientEntryPoint: false, Events: [Cb, ue, Db, Eb, Fb, Qk] };
      var tl = { findFiberByHostInstance: Wc, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" };
      var ul = { bundleType: tl.bundleType, version: tl.version, rendererPackageName: tl.rendererPackageName, rendererConfig: tl.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: ua.ReactCurrentDispatcher, findHostInstanceByFiber: function(a) {
        a = Zb(a);
        return null === a ? null : a.stateNode;
      }, findFiberByHostInstance: tl.findFiberByHostInstance || jl, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
      if ("undefined" !== typeof __REACT_DEVTOOLS_GLOBAL_HOOK__) {
        vl = __REACT_DEVTOOLS_GLOBAL_HOOK__;
        if (!vl.isDisabled && vl.supportsFiber) try {
          kc = vl.inject(ul), lc = vl;
        } catch (a) {
        }
      }
      var vl;
      exports.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = sl;
      exports.createPortal = function(a, b) {
        var c = 2 < arguments.length && void 0 !== arguments[2] ? arguments[2] : null;
        if (!nl(b)) throw Error(p(200));
        return cl(a, b, null, c);
      };
      exports.createRoot = function(a, b) {
        if (!nl(a)) throw Error(p(299));
        var c = false, d = "", e = kl;
        null !== b && void 0 !== b && (true === b.unstable_strictMode && (c = true), void 0 !== b.identifierPrefix && (d = b.identifierPrefix), void 0 !== b.onRecoverableError && (e = b.onRecoverableError));
        b = bl(a, 1, false, null, null, c, false, d, e);
        a[uf] = b.current;
        sf(8 === a.nodeType ? a.parentNode : a);
        return new ll(b);
      };
      exports.findDOMNode = function(a) {
        if (null == a) return null;
        if (1 === a.nodeType) return a;
        var b = a._reactInternals;
        if (void 0 === b) {
          if ("function" === typeof a.render) throw Error(p(188));
          a = Object.keys(a).join(",");
          throw Error(p(268, a));
        }
        a = Zb(b);
        a = null === a ? null : a.stateNode;
        return a;
      };
      exports.flushSync = function(a) {
        return Rk(a);
      };
      exports.hydrate = function(a, b, c) {
        if (!ol(b)) throw Error(p(200));
        return rl(null, a, b, true, c);
      };
      exports.hydrateRoot = function(a, b, c) {
        if (!nl(a)) throw Error(p(405));
        var d = null != c && c.hydratedSources || null, e = false, f = "", g = kl;
        null !== c && void 0 !== c && (true === c.unstable_strictMode && (e = true), void 0 !== c.identifierPrefix && (f = c.identifierPrefix), void 0 !== c.onRecoverableError && (g = c.onRecoverableError));
        b = el(b, null, a, 1, null != c ? c : null, e, false, f, g);
        a[uf] = b.current;
        sf(a);
        if (d) for (a = 0; a < d.length; a++) c = d[a], e = c._getVersion, e = e(c._source), null == b.mutableSourceEagerHydrationData ? b.mutableSourceEagerHydrationData = [c, e] : b.mutableSourceEagerHydrationData.push(
          c,
          e
        );
        return new ml(b);
      };
      exports.render = function(a, b, c) {
        if (!ol(b)) throw Error(p(200));
        return rl(null, a, b, false, c);
      };
      exports.unmountComponentAtNode = function(a) {
        if (!ol(a)) throw Error(p(40));
        return a._reactRootContainer ? (Rk(function() {
          rl(null, null, a, false, function() {
            a._reactRootContainer = null;
            a[uf] = null;
          });
        }), true) : false;
      };
      exports.unstable_batchedUpdates = Qk;
      exports.unstable_renderSubtreeIntoContainer = function(a, b, c, d) {
        if (!ol(c)) throw Error(p(200));
        if (null == a || void 0 === a._reactInternals) throw Error(p(38));
        return rl(a, b, c, false, d);
      };
      exports.version = "18.3.1-next-f1338f8080-20240426";
    }
  });

  // ../../../../tmp/pw/node_modules/react-dom/index.js
  var require_react_dom = __commonJS({
    "../../../../tmp/pw/node_modules/react-dom/index.js"(exports, module) {
      "use strict";
      function checkDCE() {
        if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ === "undefined" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE !== "function") {
          return;
        }
        if (false) {
          throw new Error("^_^");
        }
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(checkDCE);
        } catch (err) {
          console.error(err);
        }
      }
      if (true) {
        checkDCE();
        module.exports = require_react_dom_production_min();
      } else {
        module.exports = null;
      }
    }
  });

  // ../../../../tmp/pw/node_modules/react-dom/client.js
  var require_client = __commonJS({
    "../../../../tmp/pw/node_modules/react-dom/client.js"(exports) {
      "use strict";
      var m2 = require_react_dom();
      if (true) {
        exports.createRoot = m2.createRoot;
        exports.hydrateRoot = m2.hydrateRoot;
      } else {
        i = m2.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
        exports.createRoot = function(c, o) {
          i.usingClientEntryPoint = true;
          try {
            return m2.createRoot(c, o);
          } finally {
            i.usingClientEntryPoint = false;
          }
        };
        exports.hydrateRoot = function(c, h, o) {
          i.usingClientEntryPoint = true;
          try {
            return m2.hydrateRoot(c, h, o);
          } finally {
            i.usingClientEntryPoint = false;
          }
        };
      }
      var i;
    }
  });

  // ../../../../tmp/pw/node_modules/react/cjs/react-jsx-runtime.production.min.js
  var require_react_jsx_runtime_production_min = __commonJS({
    "../../../../tmp/pw/node_modules/react/cjs/react-jsx-runtime.production.min.js"(exports) {
      "use strict";
      var f = require_react();
      var k = /* @__PURE__ */ Symbol.for("react.element");
      var l = /* @__PURE__ */ Symbol.for("react.fragment");
      var m2 = Object.prototype.hasOwnProperty;
      var n = f.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner;
      var p = { key: true, ref: true, __self: true, __source: true };
      function q(c, a, g) {
        var b, d = {}, e = null, h = null;
        void 0 !== g && (e = "" + g);
        void 0 !== a.key && (e = "" + a.key);
        void 0 !== a.ref && (h = a.ref);
        for (b in a) m2.call(a, b) && !p.hasOwnProperty(b) && (d[b] = a[b]);
        if (c && c.defaultProps) for (b in a = c.defaultProps, a) void 0 === d[b] && (d[b] = a[b]);
        return { $$typeof: k, type: c, key: e, ref: h, props: d, _owner: n.current };
      }
      exports.Fragment = l;
      exports.jsx = q;
      exports.jsxs = q;
    }
  });

  // ../../../../tmp/pw/node_modules/react/jsx-runtime.js
  var require_jsx_runtime = __commonJS({
    "../../../../tmp/pw/node_modules/react/jsx-runtime.js"(exports, module) {
      "use strict";
      if (true) {
        module.exports = require_react_jsx_runtime_production_min();
      } else {
        module.exports = null;
      }
    }
  });

  // main.tsx
  var import_client = __toESM(require_client());

  // grok-canvas.tsx
  var import_react = __toESM(require_react());
  var import_react2 = __toESM(require_react());
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  var m = (s) => "media/" + s.replace("asset:", "");
  function Image({ src, alt, fit }) {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { src: m(src), alt, style: { width: "100%", height: "100%", objectFit: fit || "contain", display: "block" } });
  }
  function Video({ src, alt, poster, controls }) {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", { src: m(src), poster: poster ? m(poster) : void 0, "aria-label": alt, controls, playsInline: true, preload: "metadata", style: { width: "100%", aspectRatio: "16/9", display: "block" } });
  }
  function useGrokTheme() {
    const q = (location.search.match(/host=(\w+)/) || [])[1] || "dark";
    const [k] = (0, import_react.useState)(q.indexOf("light") === 0 ? "light" : "dark");
    return { kind: k, font: { family: "-apple-system, system-ui, Segoe UI, Roboto, sans-serif" } };
  }

  // page.tsx
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var D = { "refs": [{ "id": "R1", "pub": "The Atlantic", "title": "As We May Think", "by": "Vannevar Bush, July 1945", "url": "https://www.theatlantic.com/magazine/archive/1945/07/as-we-may-think/303881/", "note": "The essay itself. Read in full; quotes are from it." }, { "id": "R2", "pub": "Wikipedia", "title": "Memex", "by": "Wikipedia contributors", "url": "https://en.wikipedia.org/wiki/Memex", "note": "Microfilm desk; no links inside a page." }, { "id": "R3", "pub": "Wikipedia", "title": "Ted Nelson", "by": "Wikipedia contributors", "url": "https://en.wikipedia.org/wiki/Ted_Nelson", "note": "Coined hypertext in 1963, published 1965." }, { "id": "R4", "pub": "Wikipedia", "title": "Project Xanadu", "by": "Wikipedia contributors", "url": "https://en.wikipedia.org/wiki/Project_Xanadu", "note": "Founded 1960; partial release 1998; OpenXanadu 2014." }, { "id": "R5", "pub": "Doug Engelbart Institute", "title": "Firsts: The Demo", "by": "Doug Engelbart Institute", "url": "https://dougengelbart.org/content/view/209/", "note": "9 Dec 1968, San Francisco, about 90 minutes, NLS 30 miles away." }, { "id": "R6", "pub": "Wikipedia", "title": "HyperCard", "by": "Wikipedia contributors", "url": "https://en.wikipedia.org/wiki/HyperCard", "note": "Released 11 Aug 1987; free on new Macs." }, { "id": "R7", "pub": "Wikipedia", "title": "Hypertext", "by": "Wikipedia contributors", "url": "https://en.wikipedia.org/wiki/Hypertext", "note": "ENQUIRE 1980; the Web written late 1990, released 1991." }, { "id": "R8", "pub": "Wikipedia", "title": "Transclusion", "by": "Wikipedia contributors", "url": "https://en.wikipedia.org/wiki/Transclusion", "note": "Nelson coined the word in Literary Machines (1980)." }, { "id": "R9", "pub": "WikiWikiWeb (c2.com)", "title": "WikiHistory", "by": "Ward Cunningham and contributors", "url": "https://wiki.c2.com/?WikiHistory", "note": "First wiki, 25 Mar 1995; about 30,690 pages in 2005; feature timeline." }, { "id": "R10", "pub": "c2.com", "title": "Correspondence on the Etymology of Wiki", "by": "Ward Cunningham, Nov 2003", "url": "https://c2.com/doc/etymology.html", "note": "His own account of the name, to the American Heritage Dictionary." }, { "id": "R11", "pub": "WikiWikiWeb (c2.com)", "title": "WikiDesignPrinciples", "by": "Ward Cunningham", "url": "https://wiki.c2.com/?WikiDesignPrinciples", "note": "Twelve principles, reconstructed from memory by Cunningham." }, { "id": "R12", "pub": "WikiWikiWeb (c2.com)", "title": "TextFormattingRules", "by": "WikiWikiWeb contributors", "url": "https://wiki.c2.com/?TextFormattingRules", "note": "Four hyphens for a rule, asterisks for bullets." }, { "id": "R13", "pub": "Wikipedia", "title": "WikiWikiWeb", "by": "Wikipedia contributors", "url": "https://en.wikipedia.org/wiki/WikiWikiWeb", "note": "Read-only after vandal attacks in Dec 2014; an archive since 2015." }, { "id": "R14", "pub": "Wikimedia Commons", "title": "Ward Cunningham, Inventor of the Wiki (video)", "by": "Vgrigas, CC BY-SA 3.0, recorded 2011", "url": "https://commons.wikimedia.org/wiki/File:Ward_Cunningham,_Inventor_of_the_Wiki.webm", "note": "The 51-second clip on this page is cut from it and re-encoded smaller." }, { "id": "R15", "pub": "Wikipedia", "title": "Ward Cunningham", "by": "Wikipedia contributors", "url": "https://en.wikipedia.org/wiki/Ward_Cunningham", "note": "Born 26 May 1949; began coding WikiWikiWeb in 1994." }, { "id": "R16", "pub": "Wikipedia", "title": "Camel case", "by": "Wikipedia contributors", "url": "https://en.wikipedia.org/wiki/Camel_case", "note": "CamelCase links began with WikiWikiWeb." }, { "id": "R17", "pub": "Wikipedia", "title": "Nupedia", "by": "Wikipedia contributors", "url": "https://en.wikipedia.org/wiki/Nupedia", "note": "March 2000 to Sept 2003; 21 articles in year one vs 18,000 for Wikipedia." }, { "id": "R18", "pub": "Wikipedia", "title": "History of Wikipedia", "by": "Wikipedia contributors", "url": "https://en.wikipedia.org/wiki/History_of_Wikipedia", "note": "Launch on 15 Jan 2001; first language editions; skins." }, { "id": "R19", "pub": "MediaWiki.org", "title": "MediaWiki history", "by": "MediaWiki contributors", "url": "https://www.mediawiki.org/wiki/MediaWiki_history", "note": "Phase I to III; free links; the name in July 2003." }, { "id": "R20", "pub": "Wikimedia APIs", "title": "Site statistics for English Wikipedia, Wikidata and Commons", "by": "Wikimedia Foundation", "url": "https://en.wikipedia.org/wiki/Special:Statistics", "note": "Read live through the API on 10 Dec 2026, evening, Lisbon time." }, { "id": "R21", "pub": "Wikipedia", "title": "Wikipedia:Size of Wikipedia", "by": "Wikipedia contributors", "url": "https://en.wikipedia.org/wiki/Wikipedia:Size_of_Wikipedia", "note": "Article counts on 1 January each year; 2002\u20132016 rounded in the source." }, { "id": "R22", "pub": "Wikipedia", "title": "Wikipedia", "by": "Wikipedia contributors", "url": "https://en.wikipedia.org/wiki/Wikipedia", "note": "Over 300 languages; about 69 million articles in all editions (Nov 2026); five pillars." }, { "id": "R23", "pub": "Wikipedia", "title": "English Wikipedia", "by": "Wikipedia contributors", "url": "https://en.wikipedia.org/wiki/English_Wikipedia", "note": "Passed 7 million articles on 28 May 2025." }, { "id": "R24", "pub": "Wikipedia", "title": "Wikipedia:Neutral point of view", "by": "Wikipedia community (policy)", "url": "https://en.wikipedia.org/wiki/Wikipedia:Neutral_point_of_view", "note": "The NPOV policy text." }, { "id": "R25", "pub": "Wikipedia", "title": "Wikipedia:Edit warring", "by": "Wikipedia community (policy)", "url": "https://en.wikipedia.org/wiki/Wikipedia:Edit_warring", "note": "The three-revert rule." }, { "id": "R26", "pub": "Wikipedia", "title": "Wikimedia Foundation", "by": "Wikipedia contributors", "url": "https://en.wikipedia.org/wiki/Wikimedia_Foundation", "note": "Founded 20 June 2003; small donations; Enterprise launched 25 Oct 2021." }, { "id": "R27", "pub": "Wikipedia", "title": "Vandalism on Wikipedia", "by": "Wikipedia contributors", "url": "https://en.wikipedia.org/wiki/Vandalism_on_Wikipedia", "note": "ClueBot NG (2010); a 2013 study on its effect." }, { "id": "R28", "pub": "Wikipedia", "title": "Wikipedia and artificial intelligence", "by": "Wikipedia contributors", "url": "https://en.wikipedia.org/wiki/Wikipedia_and_artificial_intelligence", "note": "Bots since 2002; AI training data; Aug 2025 and Mar 2026 LLM rules." }, { "id": "R29", "pub": "Wikipedia", "title": "Wikipedia:Writing articles with large language models", "by": "Wikipedia community (policy)", "url": "https://en.wikipedia.org/wiki/Wikipedia:Writing_articles_with_large_language_models", "note": "LLM-generated article text is prohibited, with two exceptions." }, { "id": "R30", "pub": "Wikimedia Diff", "title": "How crawlers impact the operations of the Wikimedia projects", "by": "Birgit Mueller, Chris Danis and Giuseppe Lavagetto, 1 Apr 2025", "url": "https://diff.wikimedia.org/2025/04/01/how-crawlers-impact-the-operations-of-the-wikimedia-projects/", "note": "Bandwidth and bot-traffic figures from the Foundation itself." }, { "id": "R31", "pub": "Wikipedia + Wikidata", "title": "Wikidata, and item Q42", "by": "Wikipedia contributors; Wikidata API", "url": "https://en.wikipedia.org/wiki/Wikidata", "note": "Launched Oct 2012, CC0. Q42 read live on 10 Dec 2026." }, { "id": "R32", "pub": "Wikipedia", "title": "Semantic MediaWiki", "by": "Wikipedia contributors", "url": "https://en.wikipedia.org/wiki/Semantic_MediaWiki", "note": "First released 2005." }, { "id": "R33", "pub": "Wikipedia", "title": "Conflict-free replicated data type", "by": "Wikipedia contributors", "url": "https://en.wikipedia.org/wiki/Conflict-free_replicated_data_type", "note": "Defined in 2011 by Shapiro, Pregui\xE7a, Baquero and Zawirski." }, { "id": "R34", "pub": "Wikipedia", "title": "Operational transformation", "by": "Wikipedia contributors", "url": "https://en.wikipedia.org/wiki/Operational_transformation", "note": "Ellis and Gibbs, 1989; Google Wave and Docs, 2009." }, { "id": "R35", "pub": "Ink & Switch", "title": "Local-first software", "by": "Martin Kleppmann, Adam Wiggins, Peter van Hardenberg, Mark McGranaghan, 2019", "url": "https://www.inkandswitch.com/essay/local-first/", "note": "Title, authors and year from the Ink & Switch and ACM listings found by search; not read in full." }, { "id": "R36", "pub": "Wikipedia", "title": "Federated Wiki", "by": "Wikipedia contributors", "url": "https://en.wikipedia.org/wiki/Federated_Wiki", "note": "Launched at IndieWebCamp 2011; forkable pages." }, { "id": "R37", "pub": "Wikipedia", "title": "UseModWiki", "by": "Wikipedia contributors", "url": "https://en.wikipedia.org/wiki/UseModWiki", "note": "Perl, GPL, by Clifford Adams." }, { "id": "R38", "pub": "Wikipedia", "title": "TWiki", "by": "Wikipedia contributors", "url": "https://en.wikipedia.org/wiki/TWiki", "note": "Peter Thoeny, 1998; Foswiki fork, 2008." }, { "id": "R39", "pub": "Wikipedia", "title": "DokuWiki", "by": "Wikipedia contributors", "url": "https://en.wikipedia.org/wiki/DokuWiki", "note": "Andreas Gohr, June 2004; plain text files." }, { "id": "R40", "pub": "Wikipedia", "title": "Confluence", "by": "Wikipedia contributors", "url": "https://en.wikipedia.org/wiki/Confluence_(software)", "note": "Atlassian, Java, 2004." }, { "id": "R41", "pub": "Wikipedia", "title": "TiddlyWiki", "by": "Wikipedia contributors", "url": "https://en.wikipedia.org/wiki/TiddlyWiki", "note": "Jeremy Ruston, Sept 2004; one HTML file." }, { "id": "R42", "pub": "Wikipedia", "title": "Notion", "by": "Wikipedia contributors", "url": "https://en.wikipedia.org/wiki/Notion_(productivity_software)", "note": "Founded 2013; Notion 1.0 in Aug 2016." }, { "id": "R43", "pub": "Wikipedia", "title": "Obsidian", "by": "Wikipedia contributors", "url": "https://en.wikipedia.org/wiki/Obsidian_(software)", "note": "Beta 30 Mar 2020; 1.0 on 13 Oct 2022; Markdown files." }, { "id": "R44", "pub": "Maggie Appleton", "title": "A Brief History & Ethos of the Digital Garden", "by": "Maggie Appleton", "url": "https://maggieappleton.com/garden-history", "note": "Mark Bernstein's 1998 essay; who the gardeners are." }, { "id": "R45", "pub": "Wikipedia", "title": "Fandom", "by": "Wikipedia contributors", "url": "https://en.wikipedia.org/wiki/Fandom_(website)", "note": "Wikicities 18 Oct 2004; Wikia 2006; fandom.com 2019." }, { "id": "R46", "pub": "Wikipedia", "title": "Grokipedia", "by": "Wikipedia contributors", "url": "https://en.wikipedia.org/wiki/Grokipedia", "note": "Launch, size, editing model and press reviews." }, { "id": "R47", "pub": "Cognition", "title": "DeepWiki: AI docs for any repo", "by": "The Cognition Team, 5 May 2025", "url": "https://cognition.com/blog/deepwiki", "note": "50,000+ public repos indexed at launch." }, { "id": "R48", "pub": "GitHub Gist", "title": "LLM Wiki", "by": "Andrej Karpathy, 4 Apr 2026", "url": "https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f", "note": "An idea file for LLM-maintained personal wikis." }, { "id": "R49", "pub": "Wikipedia", "title": "Wikipedia logo", "by": "Wikipedia contributors", "url": "https://en.wikipedia.org/wiki/Wikipedia_logo", "note": "Puzzle globe, 2003 contest. Studied, not used." }, { "id": "R50", "pub": "MediaWiki", "title": "Skin and diff stylesheets (MonoBook, Vector 2022, Nostalgia, diff)", "by": "Wikimedia Foundation", "url": "https://www.mediawiki.org/wiki/Manual:Skins", "note": "Colours read from load.php on 10 Dec 2026 for the visual study." }, { "id": "R51", "pub": "Wikipedia", "title": "Reliability of Wikipedia", "by": "Wikipedia contributors", "url": "https://en.wikipedia.org/wiki/Reliability_of_Wikipedia", "note": "The 2005 Nature comparison and Britannica's reply." }, { "id": "R52", "pub": "Wikipedia", "title": "Seigenthaler biography incident", "by": "Wikipedia contributors", "url": "https://en.wikipedia.org/wiki/Seigenthaler_biography_incident", "note": "A hoax biography, May to Sept 2005." }, { "id": "R53", "pub": "Wikipedia", "title": "Wikipedia community", "by": "Wikipedia contributors", "url": "https://en.wikipedia.org/wiki/Wikipedia_community", "note": "A 2010 study: barely 13% women." }, { "id": "R54", "pub": "Wikipedia", "title": "Wikimedia Commons", "by": "Wikipedia contributors", "url": "https://en.wikipedia.org/wiki/Wikimedia_Commons", "note": "Started 7 Sept 2004." }, { "id": "R55", "pub": "Wikipedia", "title": "Kiwix", "by": "Wikipedia contributors", "url": "https://en.wikipedia.org/wiki/Kiwix", "note": "Offline reader, 2007." }, { "id": "R56", "pub": "Wikipedia", "title": "Zettelkasten", "by": "Wikipedia contributors", "url": "https://en.wikipedia.org/wiki/Zettelkasten", "note": "Luhmann's 90,000 cards." }, { "id": "R57", "pub": "Wikipedia", "title": "Help:Page history and Help:Diff", "by": "Wikipedia contributors", "url": "https://en.wikipedia.org/wiki/Help:Page_history", "note": "What a history row holds." }, { "id": "R58", "pub": "Wikipedia", "title": "Help:Transclusion", "by": "Wikipedia contributors", "url": "https://en.wikipedia.org/wiki/Help:Transclusion", "note": "Templates and transclusion." }, { "id": "R59", "pub": "TED", "title": "The birth of Wikipedia", "by": "Jimmy Wales, TEDGlobal, July 2005", "url": "https://www.ted.com/talks/jimmy_wales_the_birth_of_wikipedia", "note": "The talk page on TED; embeddable." }, { "id": "R60", "pub": "Wikipedia", "title": "Wiki", "by": "Wikipedia contributors", "url": "https://en.wikipedia.org/wiki/Wiki", "note": 'Definition; "the simplest online database that could possibly work".' }, { "id": "R61", "pub": "Wikipedia", "title": "The Mother of All Demos", "by": "Wikipedia contributors", "url": "https://en.wikipedia.org/wiki/The_Mother_of_All_Demos", "note": "ACM/IEEE Fall Joint Computer Conference, 9 Dec 1968." }, { "id": "R62", "pub": "Wikipedia", "title": "Hypertext Editing System", "by": "Wikipedia contributors", "url": "https://en.wikipedia.org/wiki/Hypertext_Editing_System", "note": "Brown University, 1967." }, { "id": "R63", "pub": "Wikipedia", "title": "Wikipedia:Red link", "by": "Wikipedia community (guideline)", "url": "https://en.wikipedia.org/wiki/Wikipedia:Red_link", "note": '"Red links help Wikipedia grow."' }, { "id": "R64", "pub": "Wikipedia", "title": "Wikipedia:Talk page guidelines", "by": "Wikipedia community (guideline)", "url": "https://en.wikipedia.org/wiki/Wikipedia:Talk_page_guidelines", "note": "What talk pages are for." }, { "id": "R65", "pub": "Wikidata Query Service", "title": "Wiki software listed in Wikidata", "by": "Wikidata contributors", "url": "https://query.wikidata.org/", "note": "Query run 10 Dec 2026: 64 items, 38 with a start year." }, { "id": "R66", "pub": "Wikipedia", "title": "Wikimania", "by": "Wikipedia contributors", "url": "https://en.wikipedia.org/wiki/Wikimania", "note": "First held 4\u20138 Aug 2005 in Frankfurt." }, { "id": "R67", "pub": "Wikipedia", "title": "Roam (software)", "by": "Wikipedia contributors", "url": "https://en.wikipedia.org/wiki/Roam_(software)", "note": "Built on a directed graph." }, { "id": "R68", "pub": "Wikipedia", "title": "Wikipedia:WikiProject AI Cleanup", "by": "Wikipedia community", "url": "https://en.wikipedia.org/wiki/Wikipedia:WikiProject_AI_Cleanup", "note": "Volunteers removing AI-generated text." }, { "id": "R69", "pub": "Wikipedia", "title": "Wikipedia:Administrators", "by": "Wikipedia community (policy)", "url": "https://en.wikipedia.org/wiki/Wikipedia:Administrators", "note": "What administrators can do." }, { "id": "R70", "pub": "Wikipedia", "title": "Wikipedia:Namespace", "by": "Wikipedia contributors", "url": "https://en.wikipedia.org/wiki/Wikipedia:Namespace", "note": "Prefixes such as User: and Talk:." }], "gl": [{ "id": "wiki", "term": "Wiki", "s": "A website whose readers edit its pages directly in the browser.", "org": 'From WikiWikiWeb (1995); Hawaiian "wiki" means quick. Cunningham first called it "the simplest online database that could possibly work".', "src": "R60" }, { "id": "memex", "term": "Memex", "s": "Vannevar Bush's 1945 imagined desk that stores documents and ties any two together.", "org": '"An enlarged intimate supplement to his memory." Never built.', "src": "R1" }, { "id": "trail", "term": "Trail", "s": "Bush's word for a named chain of linked items that you can save and share.", "ex": `A historian's "skip trail which stops only on the salient items".`, "src": "R1" }, { "id": "hypertext", "term": "Hypertext", "s": "Text with links, so a reader can branch from one piece to another.", "org": "Coined by Ted Nelson; dated 1963 or 1965 depending on the source.", "src": "R3" }, { "id": "transclusion", "term": "Transclusion", "s": "Showing the same content in more than one place, live, rather than copying it.", "org": "Ted Nelson's word, from Literary Machines (1980).", "ex": "On Wikipedia, a template is transcluded into every page that uses it.", "src": "R8" }, { "id": "camelcase", "term": "CamelCase / WikiWord", "s": "Capitalised words run together, like RecentChanges, which the first wiki turned into links.", "ex": "WikiWikiWeb, WardCunningham, PortlandPatternRepository.", "src": "R16" }, { "id": "freelink", "term": "Free link", "s": "A link written in double square brackets, so any title can be a link.", "org": "Added to UseModWiki by Clifford Adams in late January 2001 for Wikipedia.", "ex": "[[Ward Cunningham]]", "src": "R19" }, { "id": "redlink", "term": "Red link", "s": "A link to a page that does not exist yet, shown in red.", "ex": '"Red links help Wikipedia grow."', "src": "R63" }, { "id": "wikitext", "term": "Wikitext", "s": "The plain-text markup a wiki page is written in.", "ex": "'''bold''', ''italic'', [[link]], {{template}}", "src": "R19" }, { "id": "revision", "term": "Revision", "s": "One saved version of a page. Each save makes a new one.", "src": "R57" }, { "id": "history", "term": "Page history", "s": "The list of every revision of a page, with time, editor and summary.", "ex": 'c2 added a page history around 2002; Wikipedia shows "cur" and "prev" links to compare versions.', "src": "R57" }, { "id": "diff", "term": "Diff", "s": "A view that shows what changed between two revisions.", "ex": "MediaWiki colours added text blue and removed text yellow.", "src": "R50" }, { "id": "summary", "term": "Edit summary", "s": "A short note an editor writes to explain a change.", "src": "R57" }, { "id": "recent", "term": "Recent changes", "s": "A page listing the latest edits across the whole wiki.", "org": "On c2 it was never pruned automatically; its regular readers were nicknamed RecentChangesJunkies.", "src": "R9" }, { "id": "talk", "term": "Talk page", "s": "The page beside an article where editors discuss changes to it.", "src": "R64" }, { "id": "namespace", "term": "Namespace", "s": "A prefix like User: or Talk: that groups pages of one kind.", "ex": "Articles have no prefix; user pages start with User:.", "src": "R70" }, { "id": "template", "term": "Template", "s": "A reusable piece of a page, inserted with double curly braces.", "ex": "{{Infobox person}} puts the same kind of box on many biographies.", "src": "R58" }, { "id": "backlink", "term": "Backlink", "s": 'A link pointing to the page you are on; a wiki lists them as "What links here".', "src": "R57" }, { "id": "npov", "term": "NPOV", "s": "Neutral point of view: Wikipedia's rule to present all significant views fairly.", "ex": '"Fairly, proportionately, and, as far as possible, without editorial bias."', "src": "R24" }, { "id": "editwar", "term": "Edit war", "s": "Two or more editors repeatedly undoing each other's changes.", "src": "R25" }, { "id": "threerr", "term": "Three-revert rule", "s": "On Wikipedia, no more than three reverts on one page in 24 hours.", "ex": "Reverting obvious vandalism is exempt.", "src": "R25" }, { "id": "vandalism", "term": "Vandalism", "s": "Editing a page on purpose to damage it.", "ex": "Hoaxes, nonsense, insults.", "src": "R27" }, { "id": "bot", "term": "Bot", "s": "A program that edits a wiki automatically, approved and supervised by people.", "ex": "ClueBot NG spots likely vandalism with machine learning.", "src": "R28" }, { "id": "admin", "term": "Administrator", "s": "A trusted editor who can block users, protect pages and delete pages.", "src": "R69" }, { "id": "item", "term": "Wikidata item", "s": "A thing described as data, with an ID like Q42.", "ex": 'Q42 is Douglas Adams; P31 "instance of" says he is a human (Q5).', "src": "R31" }, { "id": "semantic", "term": "Semantic wiki", "s": 'A wiki whose links carry meaning, like "born in", so pages can be queried.', "org": "Semantic MediaWiki, first released in 2005.", "src": "R32" }, { "id": "fork", "term": "Fork (Federated Wiki)", "s": "Copying someone's page to your own site and editing your copy.", "org": "Ward Cunningham's Federated Wiki, launched at IndieWebCamp 2011.", "src": "R36" }, { "id": "ot", "term": "Operational transformation", "s": "A method that adjusts each edit so people typing at once end up with the same text.", "org": "Ellis and Gibbs, 1989; used by Google Docs from 2009.", "src": "R34" }, { "id": "crdt", "term": "CRDT", "s": "A data structure that copies can merge on their own, with no central server needed.", "org": "Defined in 2011 by Shapiro and colleagues. Libraries: Yjs, Automerge.", "src": "R33" }, { "id": "garden", "term": "Digital garden", "s": "A personal, public set of linked notes that grows over time.", "org": "Traced to Mark Bernstein's 1998 essay.", "src": "R44" }, { "id": "llmwiki", "term": "LLM wiki", "s": "A wiki that a language model writes and keeps up to date from sources you give it.", "org": "Andrej Karpathy's idea file, 4 April 2026.", "src": "R48" }], "rev": [{ "id": "r1945", "date": "Jul 1945", "y": 1945.5, "user": "VannevarBush", "sum": '"As We May Think" in The Atlantic', "ch": "ideas", "skin": "memo", "title": "Memex", "text": "A desk that stores your books, records and letters, and ties any two items together into a trail you can name and share." }, { "id": "r1965", "date": "1965", "y": 1965, "user": "TedNelson", "sum": 'coins "hypertext" in print', "ch": "ideas", "skin": "memo", "title": "Hypertext", "text": "Writing that branches: any two pieces of text can be linked, and every reader follows a trail of their own." }, { "id": "r1968", "date": "9 Dec 1968", "y": 1968.9, "user": "DouglasEngelbart", "sum": "live demo of NLS, with a mouse", "ch": "ideas", "skin": "memo", "title": "Hypertext, on screen", "text": "Linked text on a screen that a team can edit together, live, with a mouse and a keyboard." }, { "id": "r1987", "date": "11 Aug 1987", "y": 1987.6, "user": "BillAtkinson", "sum": "HyperCard ships, free on new Macs", "ch": "ideas", "skin": "card", "title": "HyperCard", "text": "Stacks of cards anyone with a Mac can link, draw and edit, on one computer." }, { "id": "r1995", "date": "25 Mar 1995", "y": 1995.2, "user": "WardCunningham", "sum": "WikiWikiWeb goes live on c2.com", "ch": "c2", "skin": "c2", "title": "WikiWikiWeb", "text": "Pages on the web that any reader can edit, joined by CamelCase links, even to pages nobody has written yet." }, { "id": "r2001", "date": "15 Jan 2001", "y": 2001.04, "user": "Wikipedia", "sum": '"This is the new WikiPedia!"', "ch": "wp", "skin": "nost", "title": "Wikipedia", "text": "A free encyclopedia built on a wiki, where anyone can edit any page and the community decides what stays." }, { "id": "r2012", "date": "Oct 2012", "y": 2012.8, "user": "Wikidata", "sum": "facts become shared data", "ch": "tech", "skin": "mono", "title": "Wikidata", "text": "Facts stored as data, as items with properties and values, that every Wikipedia can reuse." }, { "id": "r2020", "date": "30 Mar 2020", "y": 2020.25, "user": "Obsidian", "sum": "first beta of a local Markdown wiki", "ch": "now", "skin": "vec", "title": "Personal wikis", "text": "Your own notes as a wiki: plain files on your computer, linked with double brackets, with backlinks showing what points here." }, { "id": "r2025", "date": "27 Oct 2025", "y": 2025.8, "user": "Grokipedia", "sum": "an encyclopedia written by an AI model", "ch": "now", "skin": "ai", "title": "Machine-written wikis", "text": "Articles written by a language model; readers can suggest changes, but they cannot edit the page directly." }, { "id": "rnow", "date": "10 Dec 2026", "y": 2026.94, "user": "ThisWiki", "sum": "current revision", "ch": "now", "skin": "vec", "title": "Wiki", "text": "A set of pages that its readers write together, linked to each other, with every version kept and every change visible." }], "tldr": [{ "rev": "r1995", "ch": "c2", "t": "The wiki is 1995 technology built on a 1945 dream: Vannevar Bush imagined linked trails; Ward Cunningham let every reader edit the page." }, { "rev": "r2001", "ch": "wp", "t": "Wikipedia proved strangers can write an encyclopedia together: 7,275,971 English articles today, kept honest by page history, talk pages and a few rules." }, { "rev": "r2025", "ch": "now", "t": "The new question is who writes. Notes apps made wikis personal; AI now writes whole wikis, and leans on Wikipedia to learn." }], "ch": [{ "id": "ideas", "n": 1, "t": "Trails before the web", "era": "1945\u20131991", "lede": "A wiki is an old dream with a new trick. The dream, from 1945, was a machine that ties any two documents together with a link. The trick, from 1995, was letting every reader edit the pages.", "facts": [["Jul 1945", "Vannevar Bush describes the memex in The Atlantic.", "R1"], ["1965", `Ted Nelson's word "hypertext" appears in print.`, "R3"], ["9 Dec 1968", "Douglas Engelbart demos linked text, live, with a mouse.", "R5"], ["11 Aug 1987", "Apple ships HyperCard, free on new Macs.", "R6"], ["1991", "The World Wide Web is released on the internet.", "R7"]], "deep": [`In July 1945 the engineer Vannevar Bush, who had run the US Office of Scientific Research and Development during the war, published "As We May Think" in The Atlantic.{{R1}} He imagined the [[memex|memex]]: "a sort of mechanized private file and library", a desk holding a person's books, records and letters on microfilm.{{R1}}{{R2}}`, 'Its key feature was what Bush called associative indexing: "The process of tying two items together is the important thing."{{R1}} A reader could build a named [[trail|trail]] through many items and hand a copy to a friend. He even saw the encyclopedia coming: "Wholly new forms of encyclopedias will appear, ready made with a mesh of associative trails running through them."{{R1}} The memex was never built, and its links joined whole pages, not words inside them.{{R2}}', 'Ted Nelson gave the idea its words. He coined [[hypertext|hypertext]] and hypermedia; his Wikipedia biography dates the coinage to 1963 and the first publication to 1965, while the Hypertext article gives 1965 for both.{{R3}}{{R7}} His Project Xanadu, begun in 1960, aimed at a world library with two-way links and [[transclusion|transclusion]], "the same content knowably in more than one place". An incomplete version came out only in 1998, and OpenXanadu in 2014.{{R4}}{{R8}}', 'Then came working machines. In 1967 Andries van Dam, Nelson and students at Brown University built the Hypertext Editing System on an IBM mainframe they could use "between midnight and 4 AM".{{R62}} On 9 December 1968 Douglas Engelbart and his team spent about 90 minutes in San Francisco demonstrating NLS live: a mouse, linked text and shared screens, run from a computer 30 miles away.{{R5}}{{R61}} It is now remembered as the Mother of All Demos.', `In 1987 Apple released Bill Atkinson's HyperCard, a "software erector set" of linked cards, free on every new Mac.{{R6}} Ward Cunningham wrote a HyperCard stack in the late 1980s; he later traced the wiki back to it.{{R9}} At CERN, Tim Berners-Lee wrote ENQUIRE in 1980, then the World Wide Web, written in the last months of 1990 and released in 1991.{{R7}} The web made links global, but for most readers it was read-only. That is the gap the wiki filled.`], "people": ["bush", "nelson", "engelbart"], "embeds": ["demo", "xanadu"], "links": ["R1", "R61"] }, { "id": "c2", "n": 2, "t": "WikiWikiWeb, the quick web", "era": "1994\u20132015", "lede": 'On 25 March 1995 Ward Cunningham put the first wiki online: a website where any reader could change any page. He named it after the Wiki Wiki bus at Honolulu airport, because "wiki wiki" means quick.', "facts": [["1994", "Cunningham starts coding WikiWikiWeb.", "R15"], ["25 Mar 1995", "It goes live on c2.com, beside the Portland Pattern Repository.", "R9"], ["Mar 2005", "About 30,690 pages at the tenth anniversary.", "R9"], ["2015", "Read-only archive after vandal attacks in Dec 2014.", "R13"]], "deep": ["Cunningham, a programmer born in 1949 who also helped create software design patterns and extreme programming, began coding WikiWikiWeb in 1994.{{R15}} He installed it on c2.com, the site of his consulting firm, on 25 March 1995, as an add-on to the Portland Pattern Repository, where programmers collected design patterns.{{R9}}{{R15}} An invitation to the patterns mailing list on 1 May 1995 brought a wave of new writers.{{R9}}", `The name came from his first trip to Hawaii: "The airport counter agent directed me to take the wiki wiki bus between terminals. I said what? He explained that wiki wiki meant quick."{{R10}} He "thought 'wiki wiki web' was more fun to say than 'quick web'". His script was a Unix CGI program called "wiki", and the short name stuck. He prefers the Hawaiian way to say it, "wee-kee", with "wick-ey" an acceptable alternative.{{R10}}`, 'The rules were few. Join capitalised words, like RecentChanges, and the text becomes a link: [[camelcase|CamelCase]], or a WikiWord.{{R16}} Link to a page nobody has written yet and you have invited someone to write it: "Pages can cite other pages, including pages that have not been written yet."{{R11}} Formatting was plain text: four hyphens make a rule, an asterisk makes a bullet.{{R12}} Cunningham later wrote down the design principles he had in mind; the twelve are below.{{R11}}', "Growth was steady rather than explosive: 5 to 12 new pages a day, and about 30,690 pages by the tenth anniversary in March 2005.{{R9}} Copies spread fast. Patrick Mueller wrote probably the first clone, in Rexx, in a night; other implementers added features, raw HTML most often.{{R9}} The site itself gained [[history|page history]] only around 2002 (the date is marked approximate on c2) and edit-conflict detection in 2000.{{R9}} After vandal attacks in December 2014 it was made read-only, and it has been an archive since 2015.{{R13}} Cunningham kept going: his Federated Wiki of 2011 lets anyone fork a page. See <<tech|How a wiki works>>.{{R36}}"], "principles": [["Simple", "easier to use than abuse."], ["Open", "any reader can edit a page that is incomplete or badly organised."], ["Incremental", "pages can cite pages that have not been written yet."], ["Organic", "the structure and text are open to editing and evolution."], ["Mundane", "a few text conventions give the most useful markup."], ["Universal", "editing and organising work like writing, so every writer is an editor."], ["Overt", "the output suggests the input needed to make it."], ["Unified", "page names come from one flat space."], ["Precise", "titles are precise enough to avoid most clashes."], ["Tolerant", "odd behaviour is better than an error message."], ["Observable", "anyone can watch and review what happens on the site."], ["Convergent", "duplication is reduced by finding and citing related content."]], "people": ["cunningham"], "embeds": ["ward", "c2live"], "links": ["R10", "R11"] }, { "id": "wp", "n": 3, "t": "Wikipedia and the people who write it", "era": "2000\u2013today", "lede": "Wikipedia began on 15 January 2001 as a side project of a slower, expert-written encyclopedia. Today the English edition alone has 7,275,971 articles, written and policed by volunteers under a small set of rules.", "facts": [["Mar 2000", "Nupedia opens: experts write, a seven-step review approves.", "R17"], ["15 Jan 2001", "Wikipedia opens at wikipedia.com.", "R18"], ["20 Jun 2003", "The Wikimedia Foundation is set up.", "R26"], ["28 May 2025", "English Wikipedia passes 7 million articles.", "R23"]], "deep": ['Jimmy Wales and Larry Sanger ran Nupedia from March 2000: experts wrote, and a seven-step review approved each article. It published 21 articles in its first year.{{R17}} After a conversation with Ben Kovitz, Sanger proposed a wiki built on UseModWiki. A Nupedia wiki opened on 10 January 2001 and moved to its own name, wikipedia.com, on 15 January. The first recovered edit reads "This is the new WikiPedia!"{{R18}} It had 200 articles in its first month and 18,000 in its first year.{{R17}}', "The first non-English editions, German and Catalan, opened in March 2001; there were 161 language editions by the end of 2004 and over 300 today.{{R18}}{{R22}} English passed 2 million articles on 9 September 2007 and 7 million on 28 May 2025.{{R22}}{{R23}} Growth has slowed: the article count more than doubled in 2005 and again in 2006, but rose by about 2.6% in 2025.{{R21}}", 'Editors govern themselves. The five pillars say Wikipedia is an encyclopedia, written from a neutral point of view, free for anyone to use, edit and share, by editors who treat each other with respect, and that it has no firm rules.{{R22}} The neutrality policy, [[npov|NPOV]], asks editors to represent "fairly, proportionately, and, as far as possible, without editorial bias, all the significant views that have been published by reliable sources".{{R24}} Disputes go to the [[talk|talk page]], which exists "to provide space for editors to discuss editing that page".{{R64}} When two editors keep undoing each other, that is an [[editwar|edit war]], and the [[threerr|three-revert rule]] says no editor may revert a page more than three times in 24 hours.{{R25}}', "Software helps keep order. [[bot|Bots]] have been allowed since 2002, approved and supervised by humans; one early bot, rambot, started most of the articles on US towns from census data.{{R28}} ClueBot NG, created in 2010, uses machine learning to spot [[vandalism|vandalism]]; a 2013 study estimated that without it vandalism would stay live twice as long.{{R27}} Today the English edition has 813 [[admin|administrators]] and 250,699 accounts active in the last 30 days.{{R20}}", 'Trust was earned in public. A 2005 study in Nature compared its science articles with Encyclopaedia Britannica; Britannica disputed the study and the authors replied.{{R51}} The same year, a hoax biography of the journalist John Seigenthaler stayed up from May until it was found in September.{{R52}} Who writes is a question too: a 2010 study found the contributors were "barely 13% women".{{R53}}', "The Wikimedia Foundation, set up on 20 June 2003, is a nonprofit in San Francisco funded mainly by small donations. Since October 2021 its Wikimedia Enterprise service also sells high-volume access to big companies.{{R26}} Its sister projects include Wiktionary, Wikimedia Commons (started 7 September 2004; 151,217,340 files today) and Wikidata.{{R54}}{{R20}} Editors have met at Wikimania since August 2005.{{R66}}"], "people": ["wales", "sanger"], "embeds": ["listen", "ted"], "links": ["R24", "R59"] }, { "id": "tech", "n": 4, "t": "How a wiki works", "era": "the technology", "lede": "Under every wiki sit the same five parts: plain-text markup, a history that keeps every version, diffs that show what changed, links that work in both directions, and templates that reuse content.", "facts": [["1995", "CamelCase links and plain-text rules on WikiWikiWeb.", "R12"], ["Jan 2001", "Free links in [[double brackets]] added to UseModWiki.", "R19"], ["Jul 2003", "Wikipedia's software is named MediaWiki.", "R19"], ["Oct 2012", "Wikidata launches structured facts for every Wikipedia.", "R31"]], "deep": ["Markup first. WikiWikiWeb used a few plain-text rules.{{R12}} Wikipedia started on UseModWiki, which stored pages as text files and linked by CamelCase; because CamelCase did not suit encyclopedia titles, the developer Clifford Adams added free links in double square brackets in late January 2001.{{R19}} MediaWiki's [[wikitext|wikitext]] grew from there. Try it below.", `Engines came in waves. UseModWiki was written in Perl by Clifford Adams.{{R37}} Wikipedia's own PHP software, "Phase II" by Magnus Manske, replaced it in January 2002; Lee Daniel Crocker rewrote it as "Phase III" the same year, and in July 2003 it was named MediaWiki, a pun by Daniel Mayer on the foundation's name.{{R19}} TWiki (1998, Peter Thoeny) served companies and later forked into Foswiki.{{R38}} DokuWiki (2004, Andreas Gohr) needs no database.{{R39}} Confluence (2004, Atlassian) became the corporate wiki.{{R40}} TiddlyWiki (2004, Jeremy Ruston) fits a whole wiki in one HTML file.{{R41}}`, "Then the memory. Every save adds a [[revision|revision]]. The [[history|page history]] lists each one with its time, the editor and an [[summary|edit summary]], and a [[diff|diff]] shows the difference between any two.{{R57}} MediaWiki marks added text blue and removed text yellow; the demo below uses the same colours.{{R50}} Because every version is kept, a bad edit can always be rolled back.", `Links work both ways. Each page has a "What links here" list, its [[backlink|backlinks]]. A [[redlink|red link]] points to a page that does not exist yet, and Wikipedia's guideline says "Red links help Wikipedia grow."{{R63}} [[namespace|Namespaces]] such as User: and Talk: keep the chatter apart from the articles. [[template|Templates]] are pages inside pages: "the inclusion of content from a source page, often a template, into the content of a target page", which is Nelson's [[transclusion|transclusion]] made practical.{{R58}}{{R8}}`, 'Then facts became data. Semantic MediaWiki (2005) added typed properties to wiki links.{{R32}} Wikidata, launched in October 2012 and released under CC0, now holds more than 123 million entities.{{R31}} Item Q42 is Douglas Adams: it is an "instance of" (P31) "human" (Q5), with 355 statements and 134 links to wiki pages in other languages, read live today.{{R31}} The same query service lists the wiki engines themselves.{{R65}}', `Finally, editing together. Classic wikis do not lock pages; c2 added detection of edit conflicts, two people saving the same page at once, in 2000.{{R9}} Real-time editors solve this with [[ot|operational transformation]] (Ellis and Gibbs, 1989; used in Google Wave and Google Docs from 2009) or with [[crdt|CRDTs]], defined in 2011 by Shapiro, Pregui\xE7a, Baquero and Zawirski and used by libraries such as Yjs and Automerge.{{R34}}{{R33}} The 2019 essay "Local-first software" argues for keeping the main copy on your own device.{{R35}} Cunningham's [[fork|Federated Wiki]] (2011) goes the other way from Wikipedia: everyone keeps a copy and forks it.{{R36}} And Kiwix (2007) puts all of Wikipedia offline.{{R55}}`], "embeds": ["wdqs"], "links": ["R19", "R57"] }, { "id": "now", "n": 5, "t": "Wikis now: personal, for profit, written by machines", "era": "2004\u2013today", "lede": "The wiki split three ways: personal note wikis (Notion, Obsidian), fan wikis run as a business (Fandom), and wikis written by AI (DeepWiki, Grokipedia, LLM wikis). Meanwhile, AI companies lean on Wikipedia to learn.", "facts": [["Oct 2004", "Wikicities, later Fandom, launches.", "R45"], ["30 Mar 2020", "Obsidian's first beta: a wiki of local Markdown files.", "R43"], ["5 May 2025", "DeepWiki writes wikis for GitHub code.", "R47"], ["27 Oct 2025", "Grokipedia launches with over 800,000 articles.", "R46"]], "deep": ["Personal wikis have long roots. The sociologist Niklas Luhmann kept a Zettelkasten of some 90,000 linked index cards from 1952.{{R56}} TiddlyWiki put a wiki in one file in 2004.{{R41}} Notion, founded in 2013, released 1.0 in August 2016.{{R42}} Roam is built on a directed graph of linked notes, and Obsidian, first released as a beta on 30 March 2020, works on plain Markdown files on your own computer.{{R67}}{{R43}} Their fans call a public set of such notes a [[garden|digital garden]]; Maggie Appleton traces the term to a 1998 essay by Mark Bernstein and to the IndieWeb and Roam communities.{{R44}}", "Wikis also became a business. Jimmy Wales and Angela Beesley Starling launched Wikicities on 18 October 2004; it became Wikia in 2006 and moved fully to fandom.com in 2019. Fandom is a for-profit company backed by the private equity firm TPG.{{R45}} At work, Confluence became the default company wiki.{{R40}}", 'Now machines write wikis. Cognition launched DeepWiki on 5 May 2025: swap github.com for deepwiki.com in a URL and you get a generated wiki for that code, with over 50,000 public repositories indexed at launch.{{R47}} Grokipedia launched on 27 October 2025, labelled "v 0.1", with over 800,000 articles, and had over 5.6 million by early 2026. Some entries are generated by the Grok model and others forked from Wikipedia. Readers cannot edit articles directly; logged-in visitors suggest changes, which Grok reviews. Reviewers at Wired and The Verge found articles giving credence to conspiracy theories and views against scientific consensus.{{R46}} And on 4 April 2026 Andrej Karpathy published an "idea file" for an [[llmwiki|LLM wiki]], a personal wiki that "the LLM writes and maintains".{{R48}}', "Wikipedia is also one of AI's textbooks. Subsets of it are among the largest well-curated datasets used to train language models.{{R28}} The cost shows up on the servers: since January 2024 bandwidth for downloading media from Commons has grown 50%, mostly from scrapers feeding AI models, and bots cause at least 65% of the most expensive traffic while making up about 35% of pageviews.{{R30}} Editors pushed back too: in August 2025 English Wikipedia allowed speedy deletion of suspected LLM-written articles, and in March 2026 it banned LLM-generated or rewritten article text, except for copyediting your own writing and translation.{{R28}}{{R29}} A volunteer group, WikiProject AI Cleanup, hunts for AI text.{{R68}}", "So what still makes a wiki a wiki? Cunningham's list is a good test. Is it open: can a reader edit? Is it observable: can anyone see what changed and who changed it? Is it incremental: can a page point at what is not written yet? The table below asks those questions of today's wikis, using only what their sources say."], "compare": [["Wikipedia", "Volunteers: anyone can edit, except protected pages", "A public site run by a nonprofit", "R27"], ["Fandom", "Fans, on wikis about their topics", "fandom.com, run by a for-profit company", "R45"], ["Notion", "Teams, on a platform with wikis and databases", "Web, desktop and mobile apps", "R42"], ["Obsidian", "You", "A folder of text files on your device", "R43"], ["DeepWiki", "Cognition's AI, from a code repository", "deepwiki.com", "R47"], ["Grokipedia", "The Grok model, plus pages forked from Wikipedia; readers only suggest", "A public site run by Elon Musk's AI company", "R46"], ["LLM wiki", "An LLM agent, from sources you collect", "Markdown files, browsed in Obsidian", "R48"]], "links": ["R44", "R48", "R30"] }], "people": { "bush": { "name": "Vannevar Bush", "role": 'Engineer; wrote "As We May Think", 1945', "credit": "Harris & Ewing, 1938. Public domain, via Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Vannevar_Bush,_1938,_Harris_%26_Ewing_(cropped).jpg", "w": 160, "h": 224 }, "nelson": { "name": "Ted Nelson", "role": 'Coined "hypertext"; founded Project Xanadu', "credit": "Dgies, CC BY-SA 3.0, via Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Ted_Nelson_cropped.jpg", "w": 160, "h": 192 }, "engelbart": { "name": "Douglas Engelbart", "role": "Led NLS and the 1968 demo", "credit": "SRI International, CC BY-SA 3.0, via Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:SRI_Douglas_Engelbart_1968_(cropped).jpg", "w": 160, "h": 220 }, "cunningham": { "name": "Ward Cunningham", "role": "Made the first wiki, 1995", "credit": "Carrigg Photography for the Wikimedia Foundation, CC BY-SA 3.0, via Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Ward_Cunningham_-_Commons-1_(cropped).jpg", "w": 160, "h": 214 }, "wales": { "name": "Jimmy Wales", "role": "Co-founded Wikipedia and Fandom", "credit": "Philip Romano, CC BY-SA 4.0, via Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Jimmy_Wales_by_Philip_Romano_(3x4_cropped).jpg", "w": 160, "h": 214 }, "sanger": { "name": "Larry Sanger", "role": "Co-founded Wikipedia; proposed the wiki and the name", "credit": "Larry Sanger, CC BY-SA 4.0, via Wikimedia Commons", "page": "https://commons.wikimedia.org/wiki/File:Larry-Sanger-headshot-768x1024_(cropped).jpg", "w": 160, "h": 214 } }, "emb": { "ward": { "kind": "video", "title": 'Ward Cunningham on the name "wiki"', "by": "Interview recorded 2011, Wikimedia Commons (Vgrigas, CC BY-SA 3.0). 51-second excerpt.", "src": "https://commons.wikimedia.org/wiki/File:Ward_Cunningham,_Inventor_of_the_Wiki.webm", "ratio": "16/9" }, "demo": { "kind": "frame", "title": "The Mother of All Demos, part 1 of 3", "by": "Doug Engelbart Institute, on YouTube (remastered)", "frame": "https://www.youtube-nocookie.com/embed/UhpTiWyVa6k", "src": "https://www.youtube.com/watch?v=UhpTiWyVa6k", "ratio": "16/9" }, "xanadu": { "kind": "frame", "title": "Ted Nelson demonstrates XanaduSpace", "by": "Ted Nelson's own channel, on YouTube", "frame": "https://www.youtube-nocookie.com/embed/1yLNGUeHapA", "src": "https://www.youtube.com/watch?v=1yLNGUeHapA", "ratio": "16/9" }, "c2live": { "kind": "frame", "title": "WikiWikiWeb today, read-only", "by": "wiki.c2.com, the original site", "frame": "https://wiki.c2.com/?WikiWikiWeb", "src": "https://wiki.c2.com/?WikiWikiWeb", "ratio": "4/3" }, "listen": { "kind": "frame", "title": "Listen to Wikipedia", "by": "Hatnote. Live edits become sound: bells for additions, plucks for removals. Turn your volume down first.", "frame": "https://listen.hatnote.com/", "src": "https://listen.hatnote.com/", "ratio": "4/3" }, "ted": { "kind": "frame", "title": "Jimmy Wales: The birth of Wikipedia", "by": "TEDGlobal, July 2005", "frame": "https://embed.ted.com/talks/jimmy_wales_the_birth_of_wikipedia", "src": "https://www.ted.com/talks/jimmy_wales_the_birth_of_wikipedia", "ratio": "16/9" }, "wdqs": { "kind": "frame", "title": "Wiki software, as listed in Wikidata", "by": 'Wikidata Query Service, a live query of every item that is an "instance of" wiki software', "frame": "https://query.wikidata.org/embed.html#SELECT%20%3Fitem%20%3FitemLabel%20(MIN(YEAR(%3Finc))%20AS%20%3Fyear)%20WHERE%20%7B%20%3Fitem%20wdt%3AP31%20wd%3AQ6686945%20.%20OPTIONAL%20%7B%20%3Fitem%20wdt%3AP571%20%3Finc%20%7D%20SERVICE%20wikibase%3Alabel%20%7B%20bd%3AserviceParam%20wikibase%3Alanguage%20%22en%22.%20%3Fitem%20rdfs%3Alabel%20%3FitemLabel%20%7D%20%7D%20GROUP%20BY%20%3Fitem%20%3FitemLabel%20ORDER%20BY%20%3Fyear", "src": "https://query.wikidata.org/", "ratio": "4/3" } }, "res": [{ "k": "Watch", "t": "The Mother of All Demos (1968)", "d": "Engelbart's 90-minute live demo, remastered in three parts.", "u": "https://www.youtube.com/watch?v=UhpTiWyVa6k", "e": "demo" }, { "k": "Watch", "t": "Ward Cunningham, Inventor of the Wiki", "d": "The 2011 interview on Wikimedia Commons, with editable subtitles.", "u": "https://commons.wikimedia.org/wiki/File:Ward_Cunningham,_Inventor_of_the_Wiki.webm", "e": "ward" }, { "k": "Watch", "t": "Ted Nelson demonstrates XanaduSpace", "d": "Two-way links and transclusion, by the man who named them.", "u": "https://www.youtube.com/watch?v=1yLNGUeHapA", "e": "xanadu" }, { "k": "Watch", "t": "Jimmy Wales: The birth of Wikipedia", "d": "TEDGlobal 2005, four years in.", "u": "https://www.ted.com/talks/jimmy_wales_the_birth_of_wikipedia", "e": "ted" }, { "k": "Try", "t": "Listen to Wikipedia", "d": "Hear edits as they happen, in many languages.", "u": "https://listen.hatnote.com/", "e": "listen" }, { "k": "Try", "t": "WikiWikiWeb", "d": "The first wiki, still online as a read-only archive.", "u": "https://wiki.c2.com/?WikiWikiWeb", "e": "c2live" }, { "k": "Try", "t": "Nostalgia Wikipedia", "d": "A copy of Wikipedia in its 2001 look, kept by Wikimedia.", "u": "https://nostalgia.wikipedia.org/wiki/HomePage", "e": "" }, { "k": "Try", "t": "Wikidata Query Service", "d": "Ask the world's facts questions in SPARQL.", "u": "https://query.wikidata.org/", "e": "wdqs" }, { "k": "Try", "t": "Pageviews Analysis", "d": "How many people read any Wikipedia page, day by day.", "u": "https://pageviews.wmcloud.org/", "e": "" }, { "k": "Try", "t": "Wikimedia Statistics", "d": "Official charts of editors, edits and readers.", "u": "https://stats.wikimedia.org/", "e": "" }, { "k": "Try", "t": "Kiwix", "d": "All of Wikipedia, offline, on a phone or a laptop.", "u": "https://kiwix.org/", "e": "" }, { "k": "Read", "t": "As We May Think", "d": "Vannevar Bush's 1945 essay in The Atlantic.", "u": "https://www.theatlantic.com/magazine/archive/1945/07/as-we-may-think/303881/", "e": "" }, { "k": "Read", "t": "Correspondence on the Etymology of Wiki", "d": "Ward Cunningham explains the name to a dictionary.", "u": "https://c2.com/doc/etymology.html", "e": "" }, { "k": "Read", "t": "Wikipedia @ 20", "d": "Essays on Wikipedia's first twenty years. Open access, MIT Press.", "u": "https://wikipedia20.mitpress.mit.edu/", "e": "" }, { "k": "Read", "t": "Good Faith Collaboration", "d": "Joseph Reagle on Wikipedia's culture. Open access, MIT Press.", "u": "https://reagle.org/joseph/2010/gfc/preface-web.html", "e": "" }, { "k": "Read", "t": "A Brief History & Ethos of the Digital Garden", "d": "Maggie Appleton on personal wikis.", "u": "https://maggieappleton.com/garden-history", "e": "" }, { "k": "Read", "t": "Local-first software", "d": "Ink & Switch on owning your data, and CRDTs.", "u": "https://www.inkandswitch.com/essay/local-first/", "e": "" }, { "k": "Read", "t": "LLM Wiki", "d": "Andrej Karpathy's idea file for a wiki an AI keeps.", "u": "https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f", "e": "" }, { "k": "Tool", "t": "MediaWiki", "d": "The free software behind Wikipedia.", "u": "https://www.mediawiki.org/", "e": "" }, { "k": "Tool", "t": "DokuWiki", "d": "A wiki on plain text files, no database.", "u": "https://www.dokuwiki.org/", "e": "" }, { "k": "Tool", "t": "TiddlyWiki", "d": "A whole wiki in one HTML file.", "u": "https://tiddlywiki.com/", "e": "" }, { "k": "Read", "t": "Federated Wiki", "d": "Ward Cunningham's forkable wiki, explained.", "u": "https://en.wikipedia.org/wiki/Federated_Wiki", "e": "" }], "growth": [[2002, 19700], [2003, 96500], [2004, 188800], [2005, 438500], [2006, 895e3], [2007, 156e4], [2008, 2153e3], [2009, 2679e3], [2010, 3144e3], [2011, 3518e3], [2012, 3835e3], [2013, 4133e3], [2014, 4413e3], [2015, 4682e3], [2016, 5045e3], [2017, 5321200], [2018, 5541900], [2019, 5773600], [2020, 5989400], [2021, 6219700], [2022, 6431400], [2023, 6595468], [2024, 6764335], [2025, 6933296], [2026, 7114903]], "live": { "articles": 7275971, "edits": 1385980931, "active": 250699, "admins": 813, "pages": 66641494, "users": 55855380, "commons": 151217340, "wikidata": 124304892 }, "eng": [{ "n": "Wiki Base", "y": 1994 }, { "n": "TWiki", "y": 1998 }, { "n": "AtisWiki", "y": 1998 }, { "n": "UseModWiki", "y": 1999 }, { "n": "Zwiki", "y": 1999 }, { "n": "Traction TeamPage", "y": 1999 }, { "n": "MoinMoin", "y": 2e3 }, { "n": "MediaWiki", "y": 2002 }, { "n": "Tiki Wiki CMS Groupware", "y": 2002 }, { "n": "PmWiki", "y": 2002 }, { "n": "CLiki", "y": 2002 }, { "n": "Phase II software", "y": 2002 }, { "n": "WackoWiki", "y": 2003 }, { "n": "PurpleWiki", "y": 2003 }, { "n": "XWiki", "y": 2004 }, { "n": "Trac", "y": 2004 }, { "n": "DokuWiki", "y": 2004 }, { "n": "Confluence", "y": 2004 }, { "n": "TiddlyWiki", "y": 2004 }, { "n": "FlexWiki", "y": 2004 }, { "n": "Redmine", "y": 2006 }, { "n": "Fossil", "y": 2006 }, { "n": "GForge", "y": 2006 }, { "n": "ikiwiki", "y": 2006 }, { "n": "SamePage", "y": 2006 }, { "n": "GitHub", "y": 2007 }, { "n": "FusionForge", "y": 2009 }, { "n": "Foswiki", "y": 2009 }, { "n": "Apache Allura", "y": 2009 }, { "n": "Gollum Wiki", "y": 2009 }, { "n": "BlueSpice", "y": 2011 }, { "n": "Federated Wiki", "y": 2011 }, { "n": "GitHub Enterprise", "y": 2011 }, { "n": "BookStack", "y": 2015 }, { "n": "Heptapod", "y": 2019 }, { "n": "Framework", "y": 2020 }, { "n": "AppFlowy", "y": 2021 }, { "n": "Phorge", "y": 2022 }], "clip": [[0.5, "to make a really great program. It was my first Hawaiian word"], [5.6, "that I learned as they were trying to direct me to the Wiki-wiki bus between"], [8.9, "terminals."], [10.4, '"Wiki" is a Hawaiian word that means "quick", and so "wiki-wiki" means "very quick",'], [15, "so it's the very quick web. It's always been"], [18.1, 'technically called "WikiWikiWeb". But'], [22.2, "when I wrote the script, the CGI script that made it work,"], [26.7, "it was on a UNIX system, and of course on UNIX you always use"], [32.5, 'abbreviations and lower case. So I called it "wiki.cgi" in UNIX,'], [40.2, `and so most people didn't want to bother to say "WikiWikiWeb";`], [42.7, 'they just called it "wiki".'], [45.5, "And that's fine with me."], [47.2, `So it's like saying "here's a system called 'quick'".`]], "words": { "lite": 386, "deep": 2804 } };
  var REFN = {};
  D.refs.forEach((r, i) => {
    REFN[r.id] = i + 1;
  });
  var GL = {};
  D.gl.forEach((g) => {
    GL[g.id] = g;
  });
  var CHN = {};
  D.ch.forEach((c) => {
    CHN[c.id] = c;
  });
  var ASSET = { bush: "asset:bush.webp", nelson: "asset:nelson.webp", engelbart: "asset:engelbart.webp", cunningham: "asset:cunningham.webp", wales: "asset:wales.webp", sanger: "asset:sanger.webp" };
  var nf = (n) => n.toLocaleString("en-GB");
  var pad = (n) => (n < 10 ? "0" : "") + n;
  function reduced() {
    try {
      return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    } catch (_e) {
      return false;
    }
  }
  function jumpTo(id) {
    try {
      const el = document.getElementById(id);
      if (!el) return;
      el.scrollIntoView({ block: "start", behavior: reduced() ? "auto" : "smooth" });
      if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
      el.focus({ preventScroll: true });
    } catch (_e) {
    }
  }
  function stored() {
    try {
      const v = window.localStorage.getItem("ww-theme");
      return v === "light" || v === "dark" ? v : null;
    } catch (_e) {
      return null;
    }
  }
  function save(t) {
    try {
      window.localStorage.setItem("ww-theme", t);
    } catch (_e) {
    }
  }
  function bytes(s) {
    try {
      return new TextEncoder().encode(s).length;
    } catch (_e) {
      return s.length;
    }
  }
  function Rich({ s, onTerm }) {
    const parts = s.split(/(\[\[[a-z0-9]+\|[^\]]+\]\]|\{\{R\d+\}\}|<<[a-z0-9]+\|[^>]+>>)/g);
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_react2.Fragment, { children: parts.map((p, i) => {
      const t = p.match(/^\[\[([a-z0-9]+)\|([^\]]+)\]\]$/);
      if (t) {
        if (!onTerm) return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_react2.Fragment, { children: t[2] }, i);
        const id = t[1];
        return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: "ww-term", "aria-haspopup": "dialog", "aria-label": t[2] + ": what this means", onClick: (e) => onTerm(id, e.currentTarget), children: t[2] }, i);
      }
      const r = p.match(/^\{\{(R\d+)\}\}$/);
      if (r) {
        const n = REFN[r[1]];
        const ref = D.refs[n - 1];
        return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { className: "ww-cite", href: "#ref-" + r[1], title: ref.pub + ": " + ref.title, "aria-label": "Source " + n, onClick: (e) => {
          e.preventDefault();
          jumpTo("ref-" + r[1]);
        }, children: n }, i);
      }
      const c = p.match(/^<<([a-z0-9]+)\|([^>]+)>>$/);
      if (c) return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { className: "ww-in", href: "#" + c[1], onClick: (e) => {
        e.preventDefault();
        jumpTo(c[1]);
      }, children: c[2] }, i);
      return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_react2.Fragment, { children: p }, i);
    }) });
  }
  var plain = (s) => s.replace(/\{\{R\d+\}\}/g, "").replace(/\[\[[a-z0-9]+\|([^\]]+)\]\]/g, "$1").replace(/<<[a-z0-9]+\|([^>]+)>>/g, "$1");
  function Seg({ label, value, options, onChange }) {
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ww-seg", role: "group", "aria-label": label, children: options.map((o) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", "aria-pressed": value === o.v, className: value === o.v ? "on" : "", onClick: () => onChange(o.v), children: o.l }, o.v)) });
  }
  function diffWords(a, b) {
    const A = a.split(/(\s+)/).filter((x) => x.length > 0), B = b.split(/(\s+)/).filter((x) => x.length > 0);
    const n = A.length, m2 = B.length;
    const L = [];
    for (let i2 = 0; i2 <= n; i2++) {
      L.push(new Array(m2 + 1).fill(0));
    }
    for (let i2 = n - 1; i2 >= 0; i2--) for (let j2 = m2 - 1; j2 >= 0; j2--) L[i2][j2] = A[i2] === B[j2] ? L[i2 + 1][j2 + 1] + 1 : Math.max(L[i2 + 1][j2], L[i2][j2 + 1]);
    const out = [];
    let i = 0, j = 0;
    while (i < n && j < m2) {
      if (A[i] === B[j]) {
        out.push({ t: A[i], k: "same" });
        i++;
        j++;
      } else if (L[i + 1][j] >= L[i][j + 1]) {
        out.push({ t: A[i], k: "del" });
        i++;
      } else {
        out.push({ t: B[j], k: "add" });
        j++;
      }
    }
    while (i < n) out.push({ t: A[i++], k: "del" });
    while (j < m2) out.push({ t: B[j++], k: "add" });
    return group(out);
  }
  function group(t) {
    const isW = (x) => /^\s+$/.test(x.t);
    const res = [];
    let k = 0;
    while (k < t.length) {
      if (t[k].k === "same") {
        res.push(t[k]);
        k++;
        continue;
      }
      let e = k;
      const dels = [], adds = [];
      while (e < t.length) {
        const x = t[e];
        if (x.k === "same") {
          let f = e, words = 0;
          while (f < t.length && t[f].k === "same") {
            if (!isW(t[f])) words++;
            f++;
          }
          if (f >= t.length || words >= 2) break;
          for (let q = e; q < f; q++) {
            dels.push(t[q].t);
            adds.push(t[q].t);
          }
          e = f;
          continue;
        }
        if (x.k === "del") dels.push(x.t);
        else adds.push(x.t);
        e++;
      }
      const ds = dels.join("").replace(/\s+/g, " ").trim(), as = adds.join("").replace(/\s+/g, " ").trim();
      if (ds) {
        res.push({ t: ds, k: "del" });
        if (as) res.push({ t: " ", k: "same" });
      }
      if (as) res.push({ t: as, k: "add" });
      k = e;
    }
    return res;
  }
  function camel(s, on) {
    if (!on) return s;
    return s.split(/(\b(?:[A-Z][a-z]+){2,}\b)/g).map((p, i) => i % 2 ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "ww-c2l", children: p }, i) : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_react2.Fragment, { children: p }, i));
  }
  function DiffText({ toks, skin, mode }) {
    const c2 = skin === "c2";
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_react2.Fragment, { children: toks.map((x, i) => {
      if (mode === "fresh") {
        if (x.k === "del") return null;
        if (x.k === "add") return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "ww-fresh", children: camel(x.t, c2) }, i);
        return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_react2.Fragment, { children: camel(x.t, c2) }, i);
      }
      if (x.k === "add") return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("ins", { children: camel(x.t, c2) }, i);
      if (x.k === "del") return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("del", { children: x.t }, i);
      return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_react2.Fragment, { children: camel(x.t, c2) }, i);
    }) });
  }
  var Y0 = 1940;
  var Y1 = 2030;
  function History({ idx, setIdx }) {
    const R = D.rev;
    const r = R[idx];
    const prev = idx > 0 ? R[idx - 1] : null;
    const [showDiff, setShowDiff] = (0, import_react2.useState)(false);
    const [playing, setPlaying] = (0, import_react2.useState)(false);
    const [list, setList] = (0, import_react2.useState)(false);
    const rail = (0, import_react2.useRef)(null);
    const drag = (0, import_react2.useRef)(false);
    const pins = {};
    D.tldr.forEach((t, i) => {
      pins[t.rev] = i + 1;
    });
    (0, import_react2.useEffect)(() => {
      if (!playing) return;
      if (idx >= R.length - 1) {
        setPlaying(false);
        return;
      }
      const h = window.setTimeout(() => setIdx(idx + 1), 1900);
      return () => window.clearTimeout(h);
    }, [playing, idx]);
    const toks = (0, import_react2.useMemo)(() => diffWords(prev ? prev.text : "", r.text), [idx]);
    const delta = bytes(r.title + r.text) - (prev ? bytes(prev.title + prev.text) : 0);
    const pct = (y) => (y - Y0) / (Y1 - Y0) * 100;
    const nearest = (clientX) => {
      const el = rail.current;
      if (!el) return;
      const b = el.getBoundingClientRect();
      const y = Y0 + (clientX - b.left) / b.width * (Y1 - Y0);
      let best = 0, bd = 1e9;
      R.forEach((x, i) => {
        const d = Math.abs(x.y - y);
        if (d < bd) {
          bd = d;
          best = i;
        }
      });
      if (best !== idx) setIdx(best);
    };
    const onKey = (e) => {
      let n = idx;
      if (e.key === "ArrowRight" || e.key === "ArrowUp") n = Math.min(R.length - 1, idx + 1);
      else if (e.key === "ArrowLeft" || e.key === "ArrowDown") n = Math.max(0, idx - 1);
      else if (e.key === "Home") n = 0;
      else if (e.key === "End") n = R.length - 1;
      else return;
      e.preventDefault();
      setPlaying(false);
      setIdx(n);
    };
    const ch = CHN[r.ch];
    const rows = R.map((x, i) => {
      const p = i > 0 ? R[i - 1] : null;
      const d = bytes(x.title + x.text) - (p ? bytes(p.title + p.text) : 0);
      return { x, i, d };
    }).reverse();
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ww-hist", "data-skin": r.skin, children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ww-sheet-page", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ww-pg-top", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "ww-mono", children: [
            "rev ",
            pad(idx + 1),
            "/",
            pad(R.length)
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: "ww-chip" + (showDiff ? " on" : ""), "aria-pressed": showDiff, onClick: () => setShowDiff(!showDiff), children: showDiff ? "Hide changes" : "Show changes" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ww-pg", "aria-live": "polite", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("p", { className: "ww-pg-meta", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "ww-mono", children: [
              "Revision as of ",
              r.date
            ] }),
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "by", children: [
              "by ",
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("b", { children: r.user })
            ] }),
            " ",
            r.skin === "ai" ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "ww-gen", children: "machine-written" }) : null
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h2", { className: "ww-pg-t", children: r.title }, "t" + idx),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "ww-pg-x", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(DiffText, { toks, skin: r.skin, mode: showDiff ? "diff" : "fresh" }) }, "x" + idx),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("p", { className: "ww-pg-sum", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("i", { children: [
              "(",
              r.sum,
              ")"
            ] }),
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "ww-bytes " + (delta >= 0 ? "pos" : "neg"), children: [
              delta >= 0 ? "+" : "\u2212",
              nf(Math.abs(delta))
            ] })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ww-pg-act", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("a", { className: "ww-btn pri", href: "#" + ch.id, onClick: (e) => {
            e.preventDefault();
            jumpTo(ch.id);
          }, children: [
            "Read chapter ",
            pad(ch.n),
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { "aria-hidden": "true", children: "\u2192" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "ww-step", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: "ww-btn ic", "aria-label": "Older revision", disabled: idx === 0, onClick: () => {
              setPlaying(false);
              setIdx(idx - 1);
            }, children: "\u2190" }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: "ww-btn ic", "aria-label": "Newer revision", disabled: idx === R.length - 1, onClick: () => {
              setPlaying(false);
              setIdx(idx + 1);
            }, children: "\u2192" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ww-rail-w", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ww-rail-h", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "ww-mono", children: "Drag through 1945 \u2192 today" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: "ww-btn sm", onClick: () => {
            if (playing) setPlaying(false);
            else {
              if (idx >= R.length - 1) setIdx(0);
              setPlaying(true);
            }
          }, children: playing ? "Pause" : "Replay history" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
          "div",
          {
            className: "ww-rail",
            ref: rail,
            role: "slider",
            tabIndex: 0,
            "aria-label": "Revision",
            "aria-valuemin": 1,
            "aria-valuemax": R.length,
            "aria-valuenow": idx + 1,
            "aria-valuetext": r.date + ": " + r.title,
            onKeyDown: onKey,
            onPointerDown: (e) => {
              drag.current = true;
              setPlaying(false);
              try {
                e.currentTarget.setPointerCapture(e.pointerId);
              } catch (_e) {
              }
              nearest(e.clientX);
            },
            onPointerMove: (e) => {
              if (drag.current) nearest(e.clientX);
            },
            onPointerUp: () => {
              drag.current = false;
            },
            onPointerCancel: () => {
              drag.current = false;
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ww-rail-line" }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ww-rail-fill", style: { width: pct(r.y) + "%" } }),
              [1950, 1970, 1990, 2010, 2030].map((y) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "ww-tick", style: { left: pct(y) + "%" }, children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("i", { children: y === 2030 ? "" : y }) }, y)),
              R.map((x, i) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "ww-dot" + (i === idx ? " on" : "") + (i < idx ? " past" : ""), style: { left: pct(x.y) + "%" }, "aria-hidden": "true", children: pins[x.id] ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("b", { className: "ww-pin", children: pins[x.id] }) : null }, x.id))
            ]
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ww-hlist" + (list ? " open" : ""), children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ww-hlist-h", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h3", { children: "Page history" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: "ww-btn sm only-narrow", "aria-expanded": list, onClick: () => setList(!list), children: list ? "Hide" : "All " + R.length + " revisions" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("ol", { children: rows.map((o) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("button", { type: "button", className: o.i === idx ? "on" : "", "aria-current": o.i === idx ? "true" : void 0, onClick: () => {
          setPlaying(false);
          setIdx(o.i);
        }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "d ww-mono", children: o.x.date }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "u", children: [
            o.x.user,
            D.tldr.findIndex((t) => t.rev === o.x.id) >= 0 ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("b", { className: "ww-pin sm", "aria-label": "In short, point " + pins[o.x.id], children: pins[o.x.id] }) : null
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "ww-bytes " + (o.d >= 0 ? "pos" : "neg"), children: [
            o.d >= 0 ? "+" : "\u2212",
            nf(Math.abs(o.d))
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "s", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("i", { children: o.x.sum }) })
        ] }) }, o.x.id)) }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "ww-fine", children: "Byte changes count this wiki's own one-line summaries, the way a page history counts an edit." })
      ] })
    ] });
  }
  function TermNote({ open, onClose }) {
    const ref = (0, import_react2.useRef)(null);
    const [pos, setPos] = (0, import_react2.useState)({ l: -9999, t: -9999 });
    (0, import_react2.useEffect)(() => {
      if (!open) return;
      const el = ref.current;
      if (!el) return;
      const vw = window.innerWidth, vh = window.innerHeight;
      const b = el.getBoundingClientRect();
      const l = Math.max(8, Math.min(open.x, vw - b.width - 8));
      let t = open.y + open.h + 8;
      if (t + b.height > vh - 8) t = Math.max(8, open.y - b.height - 8);
      setPos({ l, t });
      try {
        el.focus({ preventScroll: true });
      } catch (_e) {
      }
    }, [open]);
    (0, import_react2.useEffect)(() => {
      if (!open) return;
      const k = (e) => {
        if (e.key === "Escape") onClose();
      };
      const d = (e) => {
        const el = ref.current;
        if (el && !el.contains(e.target) && !e.target.closest(".ww-term")) onClose();
      };
      const s = () => onClose();
      window.addEventListener("keydown", k);
      document.addEventListener("pointerdown", d);
      window.addEventListener("scroll", s, { passive: true });
      return () => {
        window.removeEventListener("keydown", k);
        document.removeEventListener("pointerdown", d);
        window.removeEventListener("scroll", s);
      };
    }, [open]);
    if (!open) return null;
    const g = GL[open.id];
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { ref, className: "ww-note", role: "dialog", "aria-label": g.term, tabIndex: -1, style: { left: pos.l, top: pos.t }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ww-note-h", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: g.term }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", onClick: onClose, "aria-label": "Close", children: "\xD7" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { children: g.s }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("a", { href: "#g-" + g.id, onClick: (e) => {
        e.preventDefault();
        onClose();
        jumpTo("g-" + g.id);
      }, children: [
        "In the glossary ",
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { "aria-hidden": "true", children: "\u2192" })
      ] })
    ] });
  }
  function Frame({ id }) {
    const e = D.emb[id];
    const host = new URL(e.src).hostname.replace("www.", "");
    const vid = /youtube|youtu\.be|ted\.com/.test(e.src);
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("figure", { className: "ww-emb", id: "emb-" + id, children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ww-emb-box", style: { aspectRatio: e.ratio }, children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("a", { className: "ww-emb-load", href: e.src, target: "_blank", rel: "noopener noreferrer", "aria-label": e.title + ", opens " + host + " in a new tab", children: [
        vid ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "pl", "aria-hidden": "true" }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "go", "aria-hidden": "true", children: "\u2197" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "t", children: e.title }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "h", children: [
          vid ? "Plays" : "Opens",
          " on ",
          host,
          ", in a new tab"
        ] })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("figcaption", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "t", children: e.title }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "b", children: e.by })
      ] })
    ] });
  }
  function WardClip() {
    const e = D.emb.ward;
    const [tr, setTr] = (0, import_react2.useState)(false);
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("figure", { className: "ww-emb", id: "emb-ward", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ww-emb-box vid", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Video, { src: "asset:ward-name.mp4", poster: "asset:ward-poster.jpg", alt: "Ward Cunningham explains where the word wiki comes from", ratio: "16/9", autoplay: false, loop: false, controls: true }) }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("figcaption", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "t", children: e.title }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "b", children: [
          e.by,
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Rich, { s: "{{R14}}" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: "ww-link-btn", "aria-expanded": tr, onClick: () => setTr(!tr), children: tr ? "Hide transcript" : "Transcript" })
      ] }),
      tr ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("ol", { className: "ww-clip-tr", children: D.clip.map((l) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("li", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "ww-mono", children: [
          "0:",
          pad(Math.floor(l[0]))
        ] }),
        " ",
        l[1]
      ] }, l[0])) }) : null
    ] });
  }
  function People({ ids }) {
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("ul", { className: "ww-people", children: ids.map((k) => {
      const p = D.people[k];
      return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("li", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "ph", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Image, { src: ASSET[k], alt: "Portrait of " + p.name, ratio: p.w + "/" + p.h, fit: "cover" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "tx", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("b", { children: p.name }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: p.role })
        ] })
      ] }, k);
    }) });
  }
  function LinkCards({ ids }) {
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("ul", { className: "ww-cards", children: ids.map((k) => {
      const r = D.refs[REFN[k] - 1];
      return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("a", { href: r.url, target: "_blank", rel: "noopener noreferrer", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "p", children: r.pub }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "t", children: [
          r.title,
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { "aria-hidden": "true", children: "\u2197" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "b", children: r.by })
      ] }) }, k);
    }) });
  }
  var C2PAGES = ["WikiWikiWeb", "WikiHistory", "WikiDesignPrinciples", "TextFormattingRules", "WikiName", "JoinCapitalizedWords", "WelcomeVisitors"];
  function CamelPlay() {
    const [s, setS] = (0, import_react2.useState)("Read the WikiHistory, then try JoinCapitalizedWords to make a NewPageNobodyWrote.");
    const parts = s.split(/(\b(?:[A-Z][a-z0-9]+){2,}\b)/g);
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ww-play", "data-skin": "c2", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ww-play-h", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "ww-mono", children: "Try it \xB7 a 1995 wiki line" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: "vh", htmlFor: "ww-camel", children: "Type a line with CamelCase words" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { id: "ww-camel", className: "ww-input", value: s, onChange: (e) => setS(e.target.value), spellCheck: false, autoCapitalize: "off", autoComplete: "off" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "ww-play-out", children: parts.map((p, i) => {
        if (i % 2 === 0) return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_react2.Fragment, { children: p }, i);
        return C2PAGES.indexOf(p) >= 0 ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { className: "ww-c2l", href: "https://wiki.c2.com/?" + p, target: "_blank", rel: "noopener noreferrer", children: p }, i) : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "ww-red", title: "No page by this name in the demo", children: p }, i);
      }) }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "ww-fine", children: "Blue: a real page on c2, checked on 10 Dec 2026, opens in a new tab. Red: a page this demo doesn't know, the way a wiki shows a page nobody has written yet." })
    ] });
  }
  var KNOWN = ["wiki", "ward cunningham", "wikipedia", "hypertext", "memex", "wikiwikiweb"];
  var TPL = { quick: "wiki wiki (Hawaiian: quick)", born: "born 26 May 1949" };
  function inl(s, k) {
    const out = [];
    const re = /('''[^']+'''|''[^']+''|\[\[[^\]]+\]\]|\{\{[^}]+\}\})/g;
    let last = 0;
    let m2;
    let i = 0;
    while (m2 = re.exec(s)) {
      if (m2.index > last) out.push(s.slice(last, m2.index));
      const t = m2[0];
      if (t.startsWith("'''")) out.push(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)("b", { children: t.slice(3, -3) }, k + i));
      else if (t.startsWith("''")) out.push(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)("i", { children: t.slice(2, -2) }, k + i));
      else if (t.startsWith("[[")) {
        const [pg, lab] = t.slice(2, -2).split("|");
        const ok = KNOWN.indexOf(pg.trim().toLowerCase()) >= 0;
        out.push(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: ok ? "ww-c2l" : "ww-red", title: ok ? "Page exists" : "Page does not exist yet", children: lab || pg }, k + i));
      } else {
        const n = t.slice(2, -2).trim().toLowerCase();
        out.push(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "ww-tpl", title: "Transcluded from a template", children: TPL[n] || "{{" + t.slice(2, -2) + "}}" }, k + i));
      }
      last = m2.index + t.length;
      i++;
    }
    if (last < s.length) out.push(s.slice(last));
    return out;
  }
  function WikitextPlay() {
    const [src, setSrc] = (0, import_react2.useState)("== Wiki ==\n'''Wiki''' comes from {{Quick}}.\nThe first one was made by [[Ward Cunningham]] ({{Born}}).\n* It links to [[Hypertext]]\n* and to a page nobody wrote: [[Wiki etiquette]]\n----\n''Every save is kept in the history.''");
    const lines = src.split("\n");
    const out = [];
    let ul = [];
    const flush = (k) => {
      if (ul.length) {
        out.push(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)("ul", { children: ul }, "u" + k));
        ul = [];
      }
    };
    lines.forEach((l, i) => {
      const k = String(i);
      if (/^\*\s?/.test(l)) {
        ul.push(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)("li", { children: inl(l.replace(/^\*\s?/, ""), k) }, k));
        return;
      }
      flush(k);
      const h = l.match(/^==\s*(.+?)\s*==$/);
      if (h) out.push(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h4", { children: h[1] }, k));
      else if (/^-{4,}$/.test(l.trim())) out.push(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)("hr", {}, k));
      else if (l.trim()) out.push(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { children: inl(l, k) }, k));
    });
    flush("end");
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ww-play two", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ww-play-h", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "ww-mono", children: "Try it \xB7 wikitext" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: "ww-link-btn", onClick: () => setSrc(""), children: "Clear" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ww-wt", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: "ww-k", htmlFor: "ww-wt-src", children: "Wikitext" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("textarea", { id: "ww-wt-src", className: "ww-input ww-mono", value: src, rows: 7, spellCheck: false, autoCapitalize: "off", onChange: (e) => setSrc(e.target.value) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "ww-k", children: "Result" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ww-wt-out", "aria-live": "polite", children: out.length ? out : /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("p", { className: "ww-dim", children: [
            "Type wikitext on the left: '''bold''', ''italic'', [[link]], ",
            "{{Quick}}",
            ", * bullets."
          ] }) })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "ww-fine", children: "A tiny subset of MediaWiki's wikitext, rendered here. Blue links exist in this demo; red ones don't. Dotted text came from a template." })
    ] });
  }
  function DiffDemo() {
    const A = "Wiki is a Hawaiian word for fast.";
    const B = "Wiki is a Hawaiian word meaning quick, and wiki wiki means very quick.";
    const [mode, setMode] = (0, import_react2.useState)("inline");
    const t = diffWords(A, B);
    const d = bytes(B) - bytes(A);
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ww-play", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ww-play-h", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "ww-mono", children: "A diff \xB7 two revisions of one sentence" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Seg, { label: "Diff view", value: mode, onChange: setMode, options: [{ v: "inline", l: "Inline" }, { v: "side", l: "Side by side" }] })
      ] }),
      mode === "inline" ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "ww-diff-in", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(DiffText, { toks: t }) }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ww-diff-side", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "del", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "ww-k", children: "Older" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(DiffText, { toks: t.filter((x) => x.k !== "add") }) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "add", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "ww-k", children: "Newer" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(DiffText, { toks: t.filter((x) => x.k !== "del") }) })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("p", { className: "ww-fine", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "ww-key add", children: "added" }),
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "ww-key del", children: "removed" }),
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "ww-bytes " + (d >= 0 ? "pos" : "neg"), children: [
          "+",
          d
        ] }),
        " bytes. Colours as in MediaWiki's own diffs.",
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Rich, { s: "{{R50}}{{R10}}" })
      ] })
    ] });
  }
  function useW(min) {
    const box = (0, import_react2.useRef)(null);
    const [w, setW] = (0, import_react2.useState)(640);
    (0, import_react2.useEffect)(() => {
      const el = box.current;
      if (!el) return;
      const f = () => setW(Math.max(min, Math.round(el.getBoundingClientRect().width)));
      f();
      let ro = null;
      try {
        ro = new ResizeObserver(f);
        ro.observe(el);
      } catch (_e) {
        window.addEventListener("resize", f);
      }
      return () => {
        if (ro) ro.disconnect();
        else window.removeEventListener("resize", f);
      };
    }, []);
    return [box, w];
  }
  function Growth() {
    const [box, w] = useW(280);
    const pts = D.growth.concat([[2026.94, D.live.articles]]);
    const [sel, setSel] = (0, import_react2.useState)(pts.length - 1);
    const narrow = w < 520;
    const H = narrow ? 170 : 220, L = narrow ? 34 : 40, Rr = 14, T = 16, B = 26;
    const X = (y) => L + (y - 2001) / (2027.2 - 2001) * (w - L - Rr);
    const Y = (v) => T + (1 - v / 8e6) * (H - T - B);
    const path = pts.map((p2, i) => (i ? "L" : "M") + X(p2[0]).toFixed(1) + " " + Y(p2[1]).toFixed(1)).join(" ");
    const p = pts[sel];
    const isLive = sel === pts.length - 1;
    const move = (cx) => {
      const el = box.current;
      if (!el) return;
      const b = el.getBoundingClientRect();
      const yr = 2001 + (cx - b.left - L) / (w - L - Rr) * (2027.2 - 2001);
      let bi = 0, bd = 1e9;
      pts.forEach((q, i) => {
        const d = Math.abs(q[0] - yr);
        if (d < bd) {
          bd = d;
          bi = i;
        }
      });
      setSel(bi);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("figure", { className: "ww-fig", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("figcaption", { className: "ww-fig-h", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("b", { children: "English Wikipedia, articles" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "ww-mono ww-read", children: [
          isLive ? "10 Dec 2026 (live)" : "1 Jan " + p[0],
          " \xB7 ",
          nf(p[1])
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
        "div",
        {
          ref: box,
          className: "ww-chart",
          tabIndex: 0,
          role: "img",
          "aria-label": "Article count on 1 January each year, from 19,700 in 2002 to 7,114,903 in 2026, and " + nf(D.live.articles) + " on 10 December 2026.",
          onPointerMove: (e) => move(e.clientX),
          onPointerDown: (e) => move(e.clientX),
          onKeyDown: (e) => {
            if (e.key === "ArrowLeft") {
              e.preventDefault();
              setSel(Math.max(0, sel - 1));
            }
            if (e.key === "ArrowRight") {
              e.preventDefault();
              setSel(Math.min(pts.length - 1, sel + 1));
            }
          },
          children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("svg", { width: "100%", height: H, viewBox: "0 0 " + w + " " + H, "aria-hidden": "true", children: [
            [2, 4, 6, 8].map((m2) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("g", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("line", { x1: L, x2: w - Rr, y1: Y(m2 * 1e6), y2: Y(m2 * 1e6), className: "grid" }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("text", { x: L - 6, y: Y(m2 * 1e6) + 4, textAnchor: "end", className: "tick", children: [
                m2,
                "M"
              ] })
            ] }, m2)),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("line", { x1: L, x2: w - Rr, y1: Y(0), y2: Y(0), className: "axis" }),
            (narrow ? [2005, 2015, 2025] : [2005, 2010, 2015, 2020, 2025]).map((y) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("text", { x: X(y), y: H - 8, textAnchor: "middle", className: "tick", children: y }, y)),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: path, className: "line" }),
            pts.map((q, i) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("circle", { cx: X(q[0]), cy: Y(q[1]), r: i === sel ? 5 : 2.4, className: i === sel ? "dot on" : "dot" }, i)),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("line", { x1: X(p[0]), x2: X(p[0]), y1: T, y2: Y(0), className: "cursor" })
          ] })
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("p", { className: "ww-fine", children: [
        "Counts on 1 January each year (2002\u20132016 rounded in the source) and the live count read today.",
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Rich, { s: "{{R21}}{{R20}}" }),
        " Drag or use the arrow keys to read a year."
      ] })
    ] });
  }
  function Engines() {
    const [box, w] = useW(280);
    const [sel, setSel] = (0, import_react2.useState)("MediaWiki");
    const yrs = {};
    D.eng.forEach((e) => {
      (yrs[e.y] = yrs[e.y] || []).push(e.n);
    });
    const y0 = 1993, y1 = 2023;
    const narrow = w < 520;
    const H = narrow ? 120 : 130, L = 10, Rr = 10, base = H - 26;
    const X = (y) => L + (y - y0) / (y1 - y0) * (w - L - Rr);
    const r = narrow ? 4.2 : 5;
    const cur = D.eng.find((e) => e.n === sel);
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("figure", { className: "ww-fig", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("figcaption", { className: "ww-fig-h", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("b", { children: "Wiki engines by first year" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "ww-mono ww-read", children: cur ? cur.n + " \xB7 " + cur.y : "" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { ref: box, className: "ww-chart", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("svg", { width: "100%", height: H, viewBox: "0 0 " + w + " " + H, role: "img", "aria-label": "Dot plot: " + D.eng.length + " wiki engines in Wikidata by their first year, from 1994 to 2022.", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("line", { x1: L, x2: w - Rr, y1: base + r + 2, y2: base + r + 2, className: "axis" }),
        [1995, 2e3, 2005, 2010, 2015, 2020].map((y) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("text", { x: X(y), y: H - 6, textAnchor: "middle", className: "tick", children: y }, y)),
        Object.keys(yrs).map((ys) => yrs[Number(ys)].map((n, k) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("circle", { cx: X(Number(ys)), cy: base - k * (r * 2 + 1.5), r, className: "edot" + (n === sel ? " on" : ""), onClick: () => setSel(n), children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("title", { children: n + ", " + ys }) }, n)))
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("ul", { className: "ww-eng-l", children: D.eng.map((e) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("button", { type: "button", className: e.n === sel ? "on" : "", "aria-pressed": e.n === sel, onClick: () => setSel(e.n), children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "ww-mono", children: e.y }),
        " ",
        e.n
      ] }) }, e.n)) }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("p", { className: "ww-fine", children: [
        'Items Wikidata lists as an instance of "wiki software" that have a start date: ',
        D.eng.length,
        " of 64, queried 10 Dec 2026. Wikidata's dates can differ from other sources; it gives UseModWiki 1999, for example.",
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Rich, { s: "{{R65}}" })
      ] })
    ] });
  }
  function LiveStats() {
    const L = D.live;
    const items = [["Articles", L.articles, "English Wikipedia"], ["Edits, all time", L.edits, "English Wikipedia"], ["Active accounts", L.active, "Acted in the last 30 days"], ["Administrators", L.admins, "English Wikipedia"]];
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ww-live", children: [
      items.map((x) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "c", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "k", children: x[0] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "v ww-mono", children: nf(x[1]) }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "s", children: x[2] })
      ] }, x[0])),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("p", { className: "ww-fine full", children: [
        "Read from Wikipedia's API on 10 Dec 2026, evening, Lisbon time.",
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Rich, { s: "{{R20}}" })
      ] })
    ] });
  }
  function Compare({ rows }) {
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ww-cmp", role: "table", "aria-label": "Who writes each wiki, and where it lives", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ww-cmp-r h", role: "row", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { role: "columnheader", children: "Wiki" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { role: "columnheader", children: "Who writes" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { role: "columnheader", children: "Where it lives" })
      ] }),
      rows.map((r) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ww-cmp-r", role: "row", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { role: "cell", className: "n", children: [
          r[0],
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Rich, { s: "{{" + r[3] + "}}" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { role: "cell", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("i", { className: "lab", children: "Who writes" }),
          r[1]
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { role: "cell", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("i", { className: "lab", children: "Where" }),
          r[2]
        ] })
      ] }, r[0]))
    ] });
  }
  function GlossItem({ g }) {
    const tabs = [];
    if (g.ex) tabs.push({ k: "ex", l: "Example" });
    if (g.org) tabs.push({ k: "org", l: "Origin" });
    if (g.src) tabs.push({ k: "src", l: "Source" });
    const [t, setT] = (0, import_react2.useState)("");
    const ref = g.src ? D.refs[REFN[g.src] - 1] : null;
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ww-gi", id: "g-" + g.id, children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dt", { children: g.term }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("dd", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { children: g.s }),
        tabs.length ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ww-gtabs", role: "group", "aria-label": "More about " + g.term, children: tabs.map((x) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", "aria-expanded": t === x.k, className: t === x.k ? "on" : "", onClick: () => setT(t === x.k ? "" : x.k), children: x.l }, x.k)) }) : null,
        t === "ex" ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "ww-gp ww-mono-soft", children: g.ex }) : null,
        t === "org" ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "ww-gp", children: g.org }) : null,
        t === "src" && ref ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "ww-gp", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("a", { href: ref.url, target: "_blank", rel: "noopener noreferrer", children: [
          ref.pub,
          ": ",
          ref.title,
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { "aria-hidden": "true", children: "\u2197" })
        ] }) }) : null
      ] })
    ] });
  }
  function App() {
    const theme = useGrokTheme();
    const [scheme, setS] = (0, import_react2.useState)(() => stored() || (theme.kind === "light" ? "light" : "dark"));
    const setScheme = (t) => {
      setS(t);
      save(t);
    };
    const [depth, setDepth] = (0, import_react2.useState)("deep");
    const [idx, setIdx] = (0, import_react2.useState)(D.rev.length - 1);
    const [term, setTerm] = (0, import_react2.useState)(null);
    const bar = (0, import_react2.useRef)(null);
    (0, import_react2.useEffect)(() => {
      const el = document.documentElement;
      const pb = el.style.backgroundColor, pc = el.style.colorScheme;
      try {
        el.style.backgroundColor = scheme === "dark" ? "#0F1113" : "#FAFAF7";
        el.style.colorScheme = scheme;
      } catch (_e) {
      }
      return () => {
        try {
          el.style.backgroundColor = pb;
          el.style.colorScheme = pc;
        } catch (_e) {
        }
      };
    }, [scheme]);
    (0, import_react2.useEffect)(() => {
      let raf = 0;
      const f = () => {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => {
          const h = document.documentElement.scrollHeight - window.innerHeight;
          const p = h > 0 ? Math.min(1, Math.max(0, window.scrollY / h)) : 0;
          if (bar.current) bar.current.style.transform = "scaleX(" + p.toFixed(4) + ")";
        });
      };
      f();
      window.addEventListener("scroll", f, { passive: true });
      window.addEventListener("resize", f);
      return () => {
        window.removeEventListener("scroll", f);
        window.removeEventListener("resize", f);
        cancelAnimationFrame(raf);
      };
    }, []);
    const onTerm = (id, el) => {
      const r = el.getBoundingClientRect();
      setTerm((o) => o && o.id === id && Math.abs(o.y - r.top) < 2 ? null : { id, x: r.left, y: r.top, h: r.height });
    };
    const deep = depth === "deep";
    const nEmb = Object.keys(D.emb).length;
    const kinds = ["Watch", "Try", "Read", "Tool"];
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ww", "data-theme": scheme, "data-depth": depth, "data-grok-keep-colors": "", style: { ["--ff"]: theme.font.family }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("style", { children: CSS }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ww-prog", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { ref: bar }) }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { className: "ww-skip", href: "#ideas", onClick: (e) => {
        e.preventDefault();
        jumpTo("ideas");
      }, children: "Skip to chapter 1" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("header", { className: "ww-open", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ww-bar", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("p", { className: "ww-kick", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "sq", "aria-hidden": "true" }),
            "A deep-dive wiki ",
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "dim", children: "\xB7 wikis, 1945 to today" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ww-ctl", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Seg, { label: "Depth", value: depth, onChange: setDepth, options: [{ v: "lite", l: "Lite" }, { v: "deep", l: "Deep" }] }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Seg, { label: "Theme", value: scheme, onChange: setScheme, options: [{ v: "light", l: "Light" }, { v: "dark", l: "Dark" }] })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { className: "ww-hero", "aria-labelledby": "ww-h1", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h1", { id: "ww-h1", children: "The page anyone can edit" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "ww-dek", children: "Where wikis came from, how they work, and who writes them now. This page's history is the index: drag through it from Vannevar Bush's 1945 memex to wikis written by AI." }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(History, { idx, setIdx })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { className: "ww-short", "aria-labelledby": "ww-short-h", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h2", { id: "ww-short-h", children: "In short" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("ol", { children: D.tldr.map((x, i) => {
            const c = CHN[x.ch];
            return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("a", { href: "#" + c.id, onClick: (e) => {
              e.preventDefault();
              jumpTo(c.id);
            }, children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "ww-pin", "aria-hidden": "true", children: i + 1 }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "tx", children: [
                x.t,
                " ",
                /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "go", children: [
                  "Chapter ",
                  pad(c.n),
                  " ",
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { "aria-hidden": "true", children: "\u2192" })
                ] })
              ] })
            ] }) }, x.rev);
          }) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { className: "ww-sheet", "aria-label": "About this wiki", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "cell", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "k", children: "Kind" }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "v", children: "Original deep dive" }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "s", children: "Many sources, no single one" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "cell", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "k", children: "Researched" }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "v", children: "10 Dec 2026" }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "s", children: "Lisbon time" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "cell", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "k", children: "Reading time" }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "v ww-mono", children: [
              Math.round(D.words.deep / 230),
              " min",
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "s in", children: " deep" }),
              " \xB7 ",
              Math.max(2, Math.round(D.words.lite / 230)),
              " min",
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "s in", children: " lite" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "s", children: "Estimate, 230 words a minute" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "cell", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "k", children: "Inside" }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "v ww-mono", children: [
              D.ch.length,
              " chapters \xB7 ",
              D.gl.length,
              " terms"
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "s", children: [
              D.rev.length,
              " revisions in the hero"
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "cell", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "k", children: "Sources" }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "v ww-mono", children: D.refs.length }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "s", children: "Each linked; most read in full" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "cell", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "k", children: "Watch and try here" }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "v ww-mono", children: [
              nEmb,
              " embeds"
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "s", children: [
              D.res.length,
              " resources in all"
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "cell wide", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "k", children: "Live figures" }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "s", children: "Wikipedia, Wikidata and Commons counts were read from their APIs on 10 Dec 2026. Quotes are short and credited; photos are from Wikimedia Commons." })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { className: "ww-how", "aria-labelledby": "ww-how-h", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h2", { id: "ww-how-h", children: "How to read this" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("p", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { className: "ww-in", href: "#glossary", onClick: (e) => {
              e.preventDefault();
              jumpTo("glossary");
            }, children: "Blue words" }),
            " move you around this wiki. Dotted words like ",
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: "ww-term", onClick: (e) => onTerm("redlink", e.currentTarget), children: "red link" }),
            " open a short note. Small numbers",
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Rich, { s: "{{R9}}" }),
            " jump to the source. In diffs, ",
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("ins", { className: "ww-ins", children: "blue is added" }),
            " and ",
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("del", { className: "ww-del", children: "yellow is removed" }),
            ", as on Wikipedia. Lite keeps each chapter to its summary and key dates; Deep adds the full story, demos and videos."
          ] })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("main", { className: "ww-main", children: [
        D.ch.map((c) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { id: c.id, className: "ww-ch", "aria-labelledby": "h-" + c.id, children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ww-ch-h", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "n ww-mono", "aria-hidden": "true", children: pad(c.n) }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("h2", { id: "h-" + c.id, children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "vh", children: [
                  "Chapter ",
                  c.n,
                  ": "
                ] }),
                c.t
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "era ww-mono", children: c.era })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "ww-lede", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Rich, { s: c.lede, onTerm }) }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("ol", { className: "ww-facts", "aria-label": "Key dates", children: c.facts.map((f) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("li", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "d ww-mono", children: f[0] }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "t", children: [
              plain(f[1]),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Rich, { s: "{{" + f[2] + "}}" })
            ] })
          ] }, f[0] + f[1])) }),
          c.people ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(People, { ids: c.people }) : null,
          c.id === "wp" ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(LiveStats, {}) : null,
          c.id === "c2" ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(WardClip, {}) : null,
          c.id === "wp" ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Growth, {}) : null,
          c.id === "tech" ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Engines, {}) : null,
          c.id === "now" ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Compare, { rows: c.compare || [] }) : null,
          deep ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ww-deep", children: [
            c.deep.map((p, i) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_react2.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "ww-p", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Rich, { s: p, onTerm }) }),
              c.id === "c2" && i === 2 ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(CamelPlay, {}) : null,
              c.id === "tech" && i === 0 ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(WikitextPlay, {}) : null,
              c.id === "tech" && i === 2 ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(DiffDemo, {}) : null
            ] }, i)),
            c.principles ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ww-prin", children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h3", { children: "Cunningham's design principles" }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("ol", { children: c.principles.map((p) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("li", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("b", { children: p[0] }),
                " ",
                p[1]
              ] }, p[0])) }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("p", { className: "ww-fine", children: [
                "Paraphrased from his reconstruction on c2.",
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Rich, { s: "{{R11}}" })
              ] })
            ] }) : null,
            c.embeds && c.embeds.filter((e) => e !== "ward").length ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ww-embs", children: c.embeds.filter((e) => e !== "ward").map((e) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Frame, { id: e }, e)) }) : null,
            c.links ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_react2.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h3", { className: "ww-h3", children: "Go further" }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(LinkCards, { ids: c.links })
            ] }) : null
          ] }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("p", { className: "ww-more", children: [
            "Deep adds ",
            c.deep.length,
            " sections",
            c.embeds && c.embeds.filter((e) => e !== "ward").length ? ", " + c.embeds.filter((e) => e !== "ward").length + " embedded " + (c.embeds.filter((e) => e !== "ward").length > 1 ? "players" : "player") : "",
            c.id === "c2" || c.id === "tech" ? " and hands-on demos" : "",
            ". ",
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: "ww-link-btn", onClick: () => setDepth("deep"), children: "Switch to Deep" })
          ] })
        ] }, c.id)),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { id: "resources", className: "ww-sec", "aria-labelledby": "h-res", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h2", { id: "h-res", children: "Watch, try, read" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("p", { className: "ww-p", children: [
            "The best places to go next. ",
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "ww-here", children: "Here" }),
            " means it also plays inside this wiki."
          ] }),
          kinds.map((k) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ww-resg", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h3", { children: k }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("ul", { className: "ww-cards", children: D.res.filter((r) => r.k === k).map((r) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("li", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("a", { href: r.u, target: "_blank", rel: "noopener noreferrer", children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "t", children: [
                  r.t,
                  " ",
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { "aria-hidden": "true", children: "\u2197" })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "b", children: r.d })
              ] }),
              r.e ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: "ww-here", onClick: () => {
                if (!deep && r.e !== "ward") setDepth("deep");
                window.setTimeout(() => jumpTo("emb-" + r.e), 60);
              }, children: "Here" }) : null
            ] }, r.t)) })
          ] }, k))
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { id: "glossary", className: "ww-sec", "aria-labelledby": "h-gl", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h2", { id: "h-gl", children: "Glossary" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dl", { className: "ww-gl", children: D.gl.map((g) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(GlossItem, { g }, g.id)) })
        ] }),
        deep ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { id: "open", className: "ww-sec", "aria-labelledby": "h-open", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h2", { id: "h-open", children: "Where sources disagree" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("ul", { className: "ww-open-q", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("li", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("b", { children: 'When "hypertext" was coined.' }),
              " Nelson's biography says 1963, published 1965; the Hypertext article gives 1965 for both.",
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Rich, { s: "{{R3}}{{R7}}" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("li", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("b", { children: "When c2 got a page history." }),
              ` c2's own timeline marks it "2002?".`,
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Rich, { s: "{{R9}}" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("li", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("b", { children: "Where wiki began." }),
              " Cunningham traces it to his late-1980s HyperCard stack; some on c2 point to the ZOG system at Carnegie Mellon in 1972.",
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Rich, { s: "{{R9}}" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("li", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("b", { children: "When Roam launched." }),
              " We found no source we trust for its launch date, so it has none here."
            ] })
          ] })
        ] }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { id: "references", className: "ww-sec", "aria-labelledby": "h-refs", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h2", { id: "h-refs", children: "Sources" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "ww-p", children: "All read or queried on 10 Dec 2026. Wikipedia articles are used for dates and context and are cited as such; primary sources are used where they exist." }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("ol", { className: "ww-refs", children: D.refs.map((r) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("li", { id: "ref-" + r.id, children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "rn ww-mono", children: REFN[r.id] }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { href: r.url, target: "_blank", rel: "noopener noreferrer", children: r.title }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "by", children: [
                r.pub,
                " \xB7 ",
                r.by
              ] }),
              deep ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "nt", children: r.note }) : null
            ] })
          ] }, r.id)) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("footer", { className: "ww-foot", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("p", { children: [
          "Photos: ",
          Object.keys(D.people).map((k) => D.people[k].name + " (" + D.people[k].credit + ")").join("; "),
          ". Video: Vgrigas, CC BY-SA 3.0. Colours and type were studied from the first wikis, MediaWiki's skins and its diff pages; no Wikipedia or Wikimedia logos are used."
        ] }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(TermNote, { open: term, onClose: () => setTerm(null) })
    ] });
  }
  var page_default = App;
  var CSS = `
.ww :where(h1,h2,h3,h4,h5,h6,p,blockquote,li,ol,ul,dl,dt,dd,figure,figcaption,label,span,div,b,strong,em,i,small,section,article,header,footer,main,code,pre,table,th,td,ins,del){color:inherit}
.ww :where(h1,h2,h3,h4,h5,h6,p,blockquote,dl,dd,figure,ol,ul,li,figcaption){font-family:inherit;margin:0;padding:0}
/* Host reset for lists: the live Cursor host (light mode) draws its own li::before counter ("1.") over ol items, and
   in both modes an li::before dot on ul items (link cards). Counters/markers are switched off here; the one list that
   numbers itself (design principles) re-declares its ::before below. */
.ww :where(ol,ul){list-style:none;margin:0;padding:0}
.ww :where(li){list-style:none}
.ww :where(li)::marker{content:none}
.ww :where(ol,ul)>:where(li)::before,.ww :where(ol,ul)>:where(li)::after{content:none}
.ww{container-type:inline-size;--serif:"Iowan Old Style","Palatino Linotype",Palatino,"Book Antiqua",Georgia,"Times New Roman",serif;--mono:ui-monospace,"SF Mono",SFMono-Regular,Menlo,Consolas,"Liberation Mono",monospace;font-family:var(--ff),-apple-system,system-ui,"Segoe UI",Roboto,sans-serif;background:var(--bg);color:var(--ink);-webkit-text-size-adjust:100%;text-size-adjust:100%;overflow-anchor:none;font-size:16px;line-height:1.6;position:relative;overflow-x:clip}
.ww[data-theme="light"]{--bg:#FAFAF7;--surf:#FFFFFF;--surf2:#F2F2ED;--line:#E3E3DC;--line2:#CDCDC4;--ink:#17181A;--ink2:#3F4247;--ink3:#5C6067;--link:#2D5BC0;--linkbg:rgba(45,91,192,.09);--red:#B4231B;--add:#A3D3FF;--del:#FFE49C;--addink:#0B1B33;--delink:#2B2100;--pos:#1A6B2E;--neg:#A3221B;--shadow:0 1px 0 rgba(0,0,0,.03),0 12px 32px rgba(20,20,10,.07);color-scheme:light}
.ww[data-theme="dark"]{--bg:#0F1113;--surf:#16191C;--surf2:#1C2024;--line:#2A2F35;--line2:#3B4249;--ink:#ECEDEE;--ink2:#BCC1C7;--ink3:#959CA4;--link:#8FB2FF;--linkbg:rgba(143,178,255,.12);--red:#FF8E85;--add:rgba(97,160,255,.30);--del:rgba(255,206,77,.26);--addink:#E8F0FF;--delink:#FFF4D6;--pos:#7AD493;--neg:#FF8E85;--shadow:0 1px 0 rgba(255,255,255,.02),0 16px 40px rgba(0,0,0,.45);color-scheme:dark}
.ww *,.ww *::before,.ww *::after{box-sizing:border-box}
.ww a{color:var(--link)!important;text-decoration:none}
.ww a:hover{text-decoration:underline;text-underline-offset:3px}
.ww :focus-visible{outline:2px solid var(--link);outline-offset:2px;border-radius:4px}
.ww button{font-family:inherit;color:inherit;-webkit-tap-highlight-color:transparent;cursor:pointer}
.ww-mono{font-family:var(--mono);font-variant-numeric:tabular-nums;letter-spacing:-.01em}
.vh{position:absolute!important;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.ww a.ww-skip{position:absolute;left:-9999px;top:8px;z-index:70;background:var(--ink);color:var(--bg)!important;padding:10px 14px;border-radius:8px}
.ww a.ww-skip:focus{left:12px}
.ww-prog{position:fixed;left:0;right:0;top:0;height:2px;z-index:60;pointer-events:none}
.ww-prog>div{height:100%;background:var(--link);transform-origin:0 50%;transform:scaleX(0)}
.ww-open>*,.ww-main>*{max-width:1120px;margin-left:auto;margin-right:auto;padding-left:20px;padding-right:20px}
.ww-open{border-bottom:1px solid var(--line)}
.ww-bar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px 12px;padding-top:12px;padding-bottom:12px;border-bottom:1px solid var(--line)}
.ww-kick{font-size:12px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:var(--ink2);display:flex;align-items:center;gap:8px;line-height:1.3}
.ww-kick .sq{width:9px;height:9px;border-radius:2px;background:var(--link);flex:0 0 auto}
.ww-kick .dim{color:var(--ink3);font-weight:500}
.ww-ctl{display:flex;gap:8px;flex-wrap:wrap}
.ww-seg{display:inline-flex;border:1px solid var(--line2);border-radius:999px;padding:3px;background:var(--surf)}
.ww-seg button{border:0;background:transparent;min-height:38px;padding:0 13px;border-radius:999px;font-size:14px;font-weight:600;color:var(--ink2);position:relative;white-space:nowrap}
.ww-seg button::before{content:"";position:absolute;inset:-4px 0}
.ww-seg button.on{background:var(--ink);color:var(--bg)}
.ww-hero{padding-top:28px;padding-bottom:22px}
.ww-hero h1{font-family:var(--serif);font-weight:500;font-size:clamp(38px,6.4cqi,76px);line-height:1.02;letter-spacing:-.02em;color:var(--ink);max-width:16ch}
.ww-dek{margin-top:14px!important;font-size:clamp(16px,1.9cqi,20px);line-height:1.5;color:var(--ink2);max-width:58ch}
/* hero history */
.ww-hist{margin-top:22px;display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);grid-template-areas:"page list" "rail list";grid-template-rows:auto 1fr;gap:14px 22px;align-items:start}
.ww-sheet-page{grid-area:page;background:var(--surf);border:1px solid var(--line);border-radius:12px;box-shadow:var(--shadow);display:flex;flex-direction:column;min-height:330px}
.ww-pg-top{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:10px 14px;border-bottom:1px solid var(--line);font-size:12px;color:var(--ink3)}
.ww-chip{border:1px solid var(--line2);background:transparent;border-radius:999px;min-height:32px;padding:0 12px;font-size:12px;font-weight:600;color:var(--ink2);position:relative}
.ww-chip::before{content:"";position:absolute;inset:-6px 0}
.ww-chip.on{background:var(--linkbg);border-color:transparent;color:var(--link)}
.ww-pg{padding:16px 18px 12px;flex:1 1 auto}
.ww-pg-meta{font-size:12.5px;color:var(--ink3);display:flex;flex-wrap:wrap;gap:4px 8px;align-items:baseline}
.ww-pg-meta b{color:var(--link);font-weight:600}
.ww-gen{font-family:var(--mono);font-size:11px;border:1px dashed var(--line2);border-radius:6px;padding:0 6px;color:var(--ink2)}
.ww-pg-t{margin-top:10px!important;font-family:var(--serif);font-weight:500;font-size:clamp(28px,3.6cqi,40px);line-height:1.1;letter-spacing:-.01em;color:var(--ink);border-bottom:1px solid var(--line);padding-bottom:8px!important}
.ww-pg-x{margin-top:12px!important;font-size:clamp(17px,1.9cqi,20px);line-height:1.6;color:var(--ink)}
.ww ins,.ww-ins{text-decoration:none;background:var(--add);color:var(--addink);border-radius:3px;padding:0 2px;box-decoration-break:clone;-webkit-box-decoration-break:clone}
.ww del,.ww-del{text-decoration:line-through;text-decoration-thickness:1px;background:var(--del);color:var(--delink);border-radius:3px;padding:0 2px;box-decoration-break:clone;-webkit-box-decoration-break:clone}
.ww-pg-sum{margin-top:12px!important;font-size:13px;color:var(--ink3)}
.ww-bytes{font-family:var(--mono);font-size:12px;font-weight:600;font-variant-numeric:tabular-nums}
.ww-bytes.pos{color:var(--pos)}.ww-bytes.neg{color:var(--neg)}
.ww-pg-act{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:10px 14px 14px;flex-wrap:wrap}
.ww-step{display:flex;gap:6px}
.ww-btn{display:inline-flex;align-items:center;gap:6px;min-height:44px;padding:0 16px;border-radius:10px;border:1px solid var(--line2);background:var(--surf);font-size:14px;font-weight:600;color:var(--ink)!important;text-decoration:none!important;white-space:nowrap}
.ww-btn.pri{background:var(--link);border-color:var(--link);color:var(--bg)!important}
.ww-btn.ic{width:44px;justify-content:center;padding:0;font-size:18px}
.ww-btn.sm{min-height:36px;padding:0 12px;font-size:13px;position:relative}
.ww-btn.sm::before{content:"";position:absolute;inset:-4px 0}
.ww-btn:disabled{opacity:.4;cursor:default}
/* era skins: type and frame only, colours stay on tokens */
.ww-hist[data-skin="memo"] .ww-pg-t,.ww-hist[data-skin="memo"] .ww-pg-x{font-family:var(--mono);letter-spacing:-.02em}
.ww-hist[data-skin="memo"] .ww-pg-x{font-size:clamp(15px,1.7cqi,18px)}
.ww-hist[data-skin="memo"] .ww-sheet-page{background:var(--surf2)}
.ww-hist[data-skin="card"] .ww-sheet-page{border:2px solid var(--ink);border-radius:14px;box-shadow:4px 4px 0 var(--ink)}
.ww-hist[data-skin="card"] .ww-pg-t{font-family:var(--ff),system-ui,sans-serif;font-weight:800;border-bottom:2px solid var(--ink)}
.ww-hist[data-skin="c2"] .ww-sheet-page{border-radius:2px;box-shadow:none;background:var(--surf2)}
.ww-hist[data-skin="c2"] .ww-pg-t,.ww-hist[data-skin="c2"] .ww-pg-x{font-family:"Times New Roman",Times,serif}
.ww-hist[data-skin="c2"] .ww-pg-t{font-weight:700;border-bottom:3px double var(--line2)}
.ww-hist[data-skin="nost"] .ww-sheet-page{border-radius:4px;box-shadow:none}
.ww-hist[data-skin="nost"] .ww-pg-t{font-family:var(--serif);font-weight:700}
.ww-hist[data-skin="mono"] .ww-sheet-page{border-radius:4px;border-color:var(--line2)}
.ww-hist[data-skin="mono"] .ww-pg-t{font-family:var(--ff),system-ui,sans-serif;font-weight:400;font-size:clamp(26px,3.2cqi,34px)}
.ww-hist[data-skin="mono"] .ww-pg-x{font-size:clamp(15.5px,1.7cqi,17px)}
.ww-hist[data-skin="ai"] .ww-sheet-page{border-style:dashed;border-color:var(--line2)}
.ww-fresh{border-radius:3px;animation:ww-fresh 1.8s ease-out both}
@keyframes ww-fresh{0%{background:var(--add);color:var(--addink)}60%{background:var(--add);color:var(--addink)}100%{background:transparent}}
.ww-c2l{color:var(--link);text-decoration:underline;text-underline-offset:2px;text-decoration-thickness:1px}
.ww-red{color:var(--red);text-decoration:underline dotted;text-underline-offset:2px}
.ww-pg-t,.ww-pg-x{animation:ww-in .42s ease both}
@keyframes ww-in{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}
/* rail */
.ww-rail-w{grid-area:rail}
.ww-rail-h{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;color:var(--ink3);margin-bottom:6px}
.ww-rail{position:relative;height:62px;touch-action:pan-y;cursor:ew-resize;border-radius:10px;user-select:none;-webkit-user-select:none}
.ww-rail-line{position:absolute;left:0;right:0;top:30px;height:2px;background:var(--line2);border-radius:2px}
.ww-rail-fill{position:absolute;left:0;top:30px;height:2px;background:var(--link);border-radius:2px;transition:width .35s ease}
.ww-tick{position:absolute;top:36px;width:1px;height:6px;background:var(--line2)}
.ww-tick i{position:absolute;top:8px;left:0;transform:translateX(-50%);font-style:normal;font-family:var(--mono);font-size:11px;color:var(--ink3)}
.ww-dot{position:absolute;top:31px;width:12px;height:12px;margin:-6px 0 0 -6px;border-radius:50%;background:var(--surf);border:2px solid var(--line2);transition:transform .2s ease,background .2s,border-color .2s}
.ww-dot.past{border-color:var(--link)}
.ww-dot.on{background:var(--link);border-color:var(--link);transform:scale(1.45);box-shadow:0 0 0 5px var(--linkbg)}
.ww-pin{display:inline-flex;align-items:center;justify-content:center;width:18px;height:18px;border-radius:50%;background:var(--ink);color:var(--bg);font-size:11px;font-weight:700;font-family:var(--mono);flex:0 0 auto}
.ww-dot .ww-pin{position:absolute;bottom:14px;left:50%;transform:translateX(-50%);width:16px;height:16px;font-size:10px}
.ww-dot.on .ww-pin{transform:translateX(-50%) scale(.7)}
.ww-pin.sm{width:16px;height:16px;font-size:10px;margin-left:6px}
.ww-rail:focus-visible{outline-offset:4px}
/* history list */
.ww-hlist{grid-area:list;display:flex;flex-direction:column;min-width:0}
.ww-hlist-h{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px}
.ww-hlist h3{font-family:var(--serif);font-weight:500;font-size:19px;color:var(--ink)}
.ww-hlist ol{list-style:none;border-top:1px solid var(--line)}
.ww-hlist li{border-bottom:1px solid var(--line)}
.ww-hlist li button{width:100%;display:grid;grid-template-columns:88px minmax(0,1fr) auto;grid-template-areas:"d u b" "d s s";gap:0 10px;align-items:baseline;text-align:left;background:transparent;border:0;padding:7px 8px;min-height:44px;border-radius:6px;font-size:13px;line-height:1.35}
.ww-hlist li button:hover{background:var(--surf2)}
.ww-hlist li button.on{background:var(--linkbg)}
.ww-hlist .d{grid-area:d;color:var(--ink3);font-size:12px}
.ww-hlist .u{grid-area:u;color:var(--link);font-weight:600;display:flex;align-items:center;min-width:0;overflow:hidden;text-overflow:ellipsis}
.ww-hlist .ww-bytes{grid-area:b}
.ww-hlist .s{grid-area:s;color:var(--ink2);font-size:12.5px}
.only-narrow{display:none!important}
.ww-fine{font-size:12.5px;color:var(--ink3);line-height:1.5;margin-top:8px!important}
/* in short */
.ww-short{padding-top:8px;padding-bottom:18px}
.ww-short h2,.ww-how h2{font-family:var(--serif);font-weight:500;font-size:22px;color:var(--ink);margin-bottom:10px!important}
.ww-short ol{list-style:none;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
.ww-short a{display:flex;gap:10px;align-items:flex-start;color:var(--ink)!important;text-decoration:none!important;background:var(--surf);border:1px solid var(--line);border-radius:12px;padding:14px;height:100%;font-size:15px;line-height:1.5}
.ww-short a:hover{border-color:var(--link)}
.ww-short .ww-pin{margin-top:2px}
.ww-short .go{display:block;margin-top:6px;color:var(--link);font-size:13px;font-weight:600}
/* sheet */
.ww-sheet{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));border-top:1px solid var(--line);border-left:1px solid var(--line);margin-top:4px;padding-left:0!important;padding-right:0!important;max-width:1080px!important}
.ww-sheet .cell{border-right:1px solid var(--line);border-bottom:1px solid var(--line);padding:12px 14px;display:flex;flex-direction:column;gap:2px;min-width:0}
.ww-sheet .cell.wide{grid-column:1/-1}
.ww-sheet .k{font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--ink3)}
.ww-sheet .v{font-size:16px;font-weight:600;color:var(--ink)}
.ww-sheet .s{font-size:13px;color:var(--ink2)}
.ww-sheet .s.in{font-size:12px;color:var(--ink3);font-weight:500}
.ww-how{padding-top:20px;padding-bottom:28px}
.ww-how p{max-width:70ch;color:var(--ink2);font-size:15.5px}
.ww-in{color:var(--link)!important;border-bottom:1px solid color-mix(in srgb,var(--link) 40%,transparent)}
.ww-in:hover{text-decoration:none!important;border-bottom-color:var(--link)}
.ww-term{background:none;border:0;padding:0;font:inherit;color:inherit;text-decoration:underline dotted;text-decoration-color:var(--ink3);text-underline-offset:4px;text-decoration-thickness:1.5px;cursor:help}
.ww-term:hover{color:var(--link);text-decoration-color:var(--link)}
.ww-cite{display:inline-block;font-family:var(--mono);font-size:10.5px;font-weight:600;line-height:1;vertical-align:super;margin-left:2px;padding:2px 3px;border-radius:4px;color:var(--link)!important;background:var(--linkbg);text-decoration:none!important}
.ww-cite+.ww-cite{margin-left:2px}
/* chapters */
.ww-main{padding-bottom:40px}
.ww-ch{padding-top:44px;padding-bottom:18px;border-bottom:1px solid var(--line);max-width:780px!important;scroll-margin-top:12px}
.ww-ch-h{display:flex;gap:16px;align-items:flex-start}
.ww-ch-h .n{font-size:13px;font-weight:600;color:var(--link);border:1px solid var(--line2);border-radius:6px;padding:4px 7px;margin-top:8px}
.ww-ch-h h2{font-family:var(--serif);font-weight:500;font-size:clamp(28px,4.4cqi,42px);line-height:1.1;letter-spacing:-.015em;color:var(--ink)}
.ww-ch-h .era{display:block;margin-top:6px;font-size:12.5px;color:var(--ink3)}
.ww-lede{margin-top:18px!important;font-size:clamp(17px,2cqi,20px);line-height:1.55;color:var(--ink)}
.ww-facts{list-style:none;margin-top:18px!important;border-top:1px solid var(--line)}
.ww-facts li{display:grid;grid-template-columns:108px minmax(0,1fr);gap:12px;padding:9px 0;border-bottom:1px solid var(--line);font-size:15px}
.ww-facts .d{color:var(--ink3);font-size:13px;padding-top:2px}
.ww-facts .t{color:var(--ink2)}
.ww-p{margin-top:16px!important;color:var(--ink2);font-size:16.5px;line-height:1.7;max-width:68ch}
.ww-deep{margin-top:8px}
.ww-more{margin-top:14px!important;color:var(--ink3);font-size:14px}
.ww-link-btn{background:none;border:0;padding:0 2px;min-height:32px;font:inherit;font-weight:600;color:var(--link);position:relative}
.ww-link-btn::before{content:"";position:absolute;inset:-6px -4px}
.ww-h3,.ww-prin h3,.ww-resg h3{font-family:var(--serif);font-weight:500;font-size:20px;color:var(--ink);margin-top:26px!important;margin-bottom:10px!important}
/* people */
.ww-people{list-style:none;display:flex;flex-wrap:wrap;gap:10px 18px;margin-top:18px!important}
.ww-people li{display:flex;gap:10px;align-items:center;min-width:0;max-width:260px}
.ww-people .ph{width:44px;height:56px;border-radius:8px;overflow:hidden;flex:0 0 auto;background:var(--surf2);border:1px solid var(--line)}
.ww-people .tx{display:flex;flex-direction:column;font-size:12.5px;line-height:1.35;color:var(--ink3)}
.ww-people b{font-size:14px;color:var(--ink);font-weight:600}
/* embeds */
.ww-embs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;margin-top:22px}
.ww-emb{margin-top:22px!important}
.ww-embs .ww-emb{margin-top:0!important}
.ww-emb-box{position:relative;width:100%;border-radius:10px;overflow:hidden;background:var(--surf2);border:1px solid var(--line)}
.ww-emb-box.vid{aspect-ratio:auto}
.ww-emb-box iframe{position:absolute;inset:0;width:100%;height:100%;border:0;background:#fff}
.ww-emb-load{position:absolute;inset:0;width:100%;height:100%;border:0;background:transparent;display:flex;flex-direction:column;align-items:flex-start;justify-content:flex-end;gap:4px;padding:14px;text-align:left;background-image:repeating-linear-gradient(0deg,transparent 0 23px,var(--line) 23px 24px)}
.ww-emb-load .pl{position:absolute;left:50%;top:44%;width:56px;height:56px;margin:-28px 0 0 -28px;border-radius:50%;background:var(--link)}
.ww-emb-load{text-decoration:none!important;color:inherit}
.ww-emb-load .go{position:absolute;left:50%;top:44%;margin:-30px 0 0 -30px;width:60px;height:60px;border-radius:50%;background:var(--link);color:var(--bg);display:grid;place-items:center;font-size:28px;font-weight:600}
.ww-emb-load .pl::after{content:"";position:absolute;left:22px;top:17px;border-style:solid;border-width:11px 0 11px 17px;border-color:transparent transparent transparent var(--bg)}
.ww-emb-load .t{font-weight:600;font-size:15px;color:var(--ink);background:var(--surf);padding:2px 6px;border-radius:4px}
.ww-emb-load .h{font-size:12px;color:var(--ink2);background:var(--surf);padding:1px 6px;border-radius:4px}
.ww-emb-load:hover .pl{transform:scale(1.06)}
.ww-emb figcaption{display:flex;flex-wrap:wrap;gap:2px 10px;align-items:baseline;margin-top:8px;font-size:13px;color:var(--ink3)}
.ww-emb figcaption .t{color:var(--ink);font-weight:600;width:100%}
.ww-emb figcaption a{font-weight:600}
.ww-clip-tr{list-style:none;margin-top:8px!important;padding:10px 12px!important;border-left:2px solid var(--line2);font-size:14px;color:var(--ink2);display:grid;gap:4px}
.ww-clip-tr .ww-mono{color:var(--ink3);font-size:12px;margin-right:6px}
/* playgrounds */
.ww-play{margin-top:20px;border:1px solid var(--line);border-radius:12px;background:var(--surf);padding:12px 14px 14px}
.ww-play-h{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;font-size:12px;color:var(--ink3);margin-bottom:10px}
.ww-input{width:100%;font:inherit;font-size:16px;color:var(--ink);background:var(--bg);border:1px solid var(--line2);border-radius:8px;padding:10px 12px;min-height:44px}
.ww-input:focus{outline:2px solid var(--link);outline-offset:1px}
textarea.ww-input{font-family:var(--mono);font-size:14px;line-height:1.55;resize:vertical;min-height:150px}
.ww-play-out{margin-top:10px!important;font-family:"Times New Roman",Times,serif;font-size:19px;line-height:1.55;color:var(--ink);overflow-wrap:anywhere}
.ww-wt{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px}
.ww-k{display:block;font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--ink3);margin-bottom:6px}
.ww-wt-out{border:1px solid var(--line);border-radius:8px;padding:10px 12px;min-height:150px;font-size:15px;color:var(--ink);background:var(--bg);overflow-wrap:anywhere}
.ww-wt-out h4{font-family:var(--serif);font-weight:500;font-size:20px;border-bottom:1px solid var(--line);margin-bottom:6px!important}
.ww-wt-out p{margin:4px 0!important}
.ww-wt-out ul{padding-left:20px!important;margin:4px 0!important}
.ww-wt-out hr{border:0;border-top:1px solid var(--line2);margin:8px 0}
.ww-tpl{border-bottom:1px dotted var(--ink3)}
.ww-dim{color:var(--ink3)}
.ww-diff-in{font-size:18px;line-height:1.7;color:var(--ink)}
.ww-diff-side{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:10px}
.ww-diff-side>div{border:1px solid var(--line);border-left-width:4px;border-radius:.33em;padding:8px 10px;font-size:16px;line-height:1.6;color:var(--ink)}
.ww-diff-side .del{border-left-color:var(--del)}.ww-diff-side .add{border-left-color:var(--add)}
.ww-key{display:inline-block;padding:0 6px;border-radius:3px;font-size:12px}
.ww-key.add{background:var(--add);color:var(--addink)}.ww-key.del{background:var(--del);color:var(--delink)}
.ww-play .ww-seg button{min-height:32px;font-size:12.5px;padding:0 10px}
/* principles */
.ww-prin ol{list-style:none;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px 18px;counter-reset:p}
.ww-prin li{font-size:14.5px;color:var(--ink2);line-height:1.45;padding-left:28px;position:relative;counter-increment:p}
.ww-prin li::before{content:counter(p,decimal-leading-zero);position:absolute;left:0;top:2px;font-family:var(--mono);font-size:11px;color:var(--ink3)}
.ww-prin b{color:var(--ink)}
/* figures */
.ww-fig{margin-top:22px!important;border:1px solid var(--line);border-radius:12px;background:var(--surf);padding:12px 14px}
.ww-fig-h{display:flex;flex-wrap:wrap;justify-content:space-between;gap:4px 12px;align-items:baseline;font-size:14px;color:var(--ink)}
.ww-read{font-size:13px;color:var(--link)}
.ww-chart{margin-top:6px;touch-action:pan-y;border-radius:6px}
.ww-chart svg{display:block;overflow:visible}
.ww-chart .grid{stroke:var(--line);stroke-dasharray:2 4}
.ww-chart .axis{stroke:var(--line2)}
.ww-chart .tick{fill:var(--ink3);font-size:11px;font-family:var(--mono)}
.ww-chart .line{fill:none;stroke:var(--link);stroke-width:2.2;stroke-linejoin:round}
.ww-chart .dot{fill:var(--surf);stroke:var(--link);stroke-width:1.5}
.ww-chart .dot.on{fill:var(--link)}
.ww-chart .cursor{stroke:var(--link);stroke-opacity:.35;stroke-dasharray:3 3}
.ww-chart .edot{fill:var(--linkbg);stroke:var(--link);stroke-width:1.2;cursor:pointer}
.ww-chart .edot.on{fill:var(--link)}
.ww-eng-l{list-style:none;display:flex;flex-wrap:wrap;gap:4px;margin-top:10px!important}
.ww-eng-l button{border:1px solid var(--line);background:transparent;border-radius:6px;font-size:12.5px;padding:0 8px;min-height:30px;color:var(--ink2);position:relative}
.ww-eng-l button::before{content:"";position:absolute;inset:-3px 0}
.ww-eng-l button .ww-mono{color:var(--ink3);font-size:11px}
.ww-eng-l button.on{border-color:var(--link);color:var(--link)}
.ww-live{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:0;margin-top:20px;border:1px solid var(--line);border-radius:12px;overflow:hidden;background:var(--surf)}
.ww-live .c{padding:12px 14px;border-right:1px solid var(--line);display:flex;flex-direction:column;gap:2px;min-width:0}
.ww-live .c:nth-child(4){border-right:0}
.ww-live .k{font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--ink3)}
.ww-live .v{font-size:clamp(17px,2.3cqi,22px);font-weight:600;color:var(--ink)}
.ww-live .s{font-size:12px;color:var(--ink3)}
.ww-live .full{grid-column:1/-1;margin:0!important;padding:8px 14px;border-top:1px solid var(--line)}
/* compare */
.ww-cmp{margin-top:20px;border-top:1px solid var(--line)}
.ww-cmp-r{display:grid;grid-template-columns:150px minmax(0,1.3fr) minmax(0,1fr);gap:12px;padding:10px 0;border-bottom:1px solid var(--line);font-size:14.5px;color:var(--ink2)}
.ww-cmp-r.h{font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--ink3);padding:8px 0}
.ww-cmp-r .n{color:var(--ink);font-weight:600}
.ww-cmp-r .lab{display:none}
/* resources */
.ww-sec{padding-top:44px;padding-bottom:8px;max-width:780px!important;scroll-margin-top:12px}
.ww-sec>h2{font-family:var(--serif);font-weight:500;font-size:clamp(26px,4cqi,36px);color:var(--ink)}
.ww-cards{list-style:none;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.ww-cards li{position:relative;min-width:0}
.ww-cards a{display:flex;flex-direction:column;gap:2px;height:100%;border:1px solid var(--line);border-radius:10px;padding:11px 13px;background:var(--surf);text-decoration:none!important;min-height:44px}
.ww-cards a:hover{border-color:var(--link)}
.ww-cards .p{font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--ink3)}
.ww-cards .t{font-weight:600;font-size:15px;color:var(--link);line-height:1.35}
.ww-cards .b{font-size:13px;color:var(--ink2);line-height:1.4}
.ww-here{font-family:var(--mono);font-size:11px;font-weight:600;border:1px solid var(--link);color:var(--link);border-radius:999px;padding:1px 8px;background:var(--bg)}
button.ww-here{position:absolute;top:8px;right:8px;min-height:28px}
button.ww-here::before{content:"";position:absolute;inset:-8px -6px}
.ww-cards li:has(button.ww-here) a{padding-right:64px}
/* glossary */
.ww-gl{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 24px;margin-top:14px!important;border-top:1px solid var(--line)}
.ww-gi{border-bottom:1px solid var(--line);padding:12px 0;scroll-margin-top:12px}
.ww-gi dt{font-family:var(--serif);font-weight:600;font-size:17px;color:var(--ink)}
.ww-gi dd p{font-size:14.5px;color:var(--ink2);line-height:1.5;margin-top:2px!important}
.ww-gtabs{display:flex;gap:6px;margin-top:8px}
.ww-gtabs button{border:1px solid var(--line);background:transparent;border-radius:999px;font-size:12px;font-weight:600;color:var(--ink3);min-height:30px;padding:0 10px;position:relative}
.ww-gtabs button::before{content:"";position:absolute;inset:-7px 0}
.ww-gtabs button.on{border-color:var(--link);color:var(--link);background:var(--linkbg)}
.ww-gp{margin-top:8px!important;padding:8px 10px!important;background:var(--surf2);border-radius:8px;font-size:14px!important}
.ww-mono-soft{font-family:var(--mono);font-size:13px!important}
/* open questions, refs, foot */
.ww-open-q{list-style:none;margin-top:12px!important;display:grid;gap:10px}
.ww-open-q li{font-size:15px;color:var(--ink2);padding-left:14px;border-left:2px solid var(--del)}
.ww-open-q b{color:var(--ink)}
.ww-refs{list-style:none;margin-top:12px!important;display:grid;gap:8px}
.ww-refs li{display:grid;grid-template-columns:30px minmax(0,1fr);gap:8px;font-size:14px;scroll-margin-top:16px}
.ww-refs .rn{color:var(--ink3);font-size:12px;padding-top:2px}
.ww-refs a{font-weight:600;overflow-wrap:anywhere}
.ww-refs .by{display:block;font-size:12.5px;color:var(--ink3)}
.ww-refs .nt{display:block;font-size:13px;color:var(--ink2)}
.ww-refs li:target,.ww-gi:target{background:var(--linkbg);border-radius:6px}
.ww-foot{max-width:780px!important;margin-top:36px!important;padding-top:16px!important;border-top:1px solid var(--line);font-size:12.5px;color:var(--ink3);line-height:1.55}
/* term note */
.ww-note{position:fixed;z-index:80;width:min(320px,calc(100vw - 16px));background:var(--surf);color:var(--ink);border:1px solid var(--line2);border-radius:12px;box-shadow:var(--shadow);padding:12px 14px}
.ww-note:focus{outline:none}
.ww-note-h{display:flex;justify-content:space-between;align-items:center;gap:8px;font-family:var(--serif);font-weight:600;font-size:17px}
.ww-note-h button{border:0;background:transparent;font-size:22px;line-height:1;width:44px;height:44px;margin:-10px -12px -10px 0;color:var(--ink3)}
.ww-note p{font-size:14.5px;color:var(--ink2);margin-top:4px!important}
.ww-note a{display:inline-block;margin-top:8px;font-size:13.5px;font-weight:600}
.xs-hide{display:inline}
/* tablet */
@container (max-width: 900px){
  .ww-short ol{grid-template-columns:minmax(0,1fr)}
  .ww-sheet{grid-template-columns:repeat(2,minmax(0,1fr))}
}
@container (max-width: 760px){
  .ww-hist{grid-template-columns:minmax(0,1fr);grid-template-areas:"page" "rail" "list";grid-template-rows:auto}
  .only-narrow{display:inline-flex!important}
  .ww-hlist ol{display:none}
  .ww-hlist.open ol{display:block}
  .ww-hlist .ww-fine{display:none}
  .ww-hlist.open .ww-fine{display:block}
  .ww-embs{grid-template-columns:minmax(0,1fr)}
  .ww-live{grid-template-columns:repeat(2,minmax(0,1fr))}
  .ww-live .c:nth-child(2){border-right:0}
  .ww-live .c:nth-child(1),.ww-live .c:nth-child(2){border-bottom:1px solid var(--line)}
  .ww-wt,.ww-diff-side{grid-template-columns:minmax(0,1fr)}
  .ww-gl{grid-template-columns:minmax(0,1fr)}
}
@container (max-width: 560px){
  .ww-open>*,.ww-main>*{padding-left:16px;padding-right:16px}
  .ww-sheet{margin-left:16px!important;margin-right:16px!important}
  .ww-kick .dim{display:none}
  .ww-hero{padding-top:20px}
  .ww-pg{padding:14px 14px 10px}
  .xs-hide{display:none}
  .ww-cards,.ww-prin ol{grid-template-columns:minmax(0,1fr)}
  .ww-facts li{grid-template-columns:86px minmax(0,1fr);font-size:14.5px}
  .ww-cmp-r.h{display:none}
  .ww-cmp-r{grid-template-columns:minmax(0,1fr);gap:2px}
  .ww-cmp-r .lab{display:inline;font-style:normal;font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--ink3);margin-right:6px}
  .ww-ch-h{gap:10px}
  .ww-ch{padding-top:34px}
}
@media (prefers-reduced-motion: reduce){
  .ww *,.ww *::before,.ww *::after{animation:none!important;transition:none!important}
}
`;

  // main.tsx
  var import_jsx_runtime3 = __toESM(require_jsx_runtime());
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime3.jsx)(page_default, {}));
})();
/*! Bundled license information:

react/cjs/react.production.min.js:
  (**
   * @license React
   * react.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

scheduler/cjs/scheduler.production.min.js:
  (**
   * @license React
   * scheduler.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.min.js:
  (**
   * @license React
   * react-dom.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.production.min.js:
  (**
   * @license React
   * react-jsx-runtime.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)
*/
