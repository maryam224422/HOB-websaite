var GS = Object.defineProperty;
var $S = (i, n, l) =>
  n in i
    ? GS(i, n, { enumerable: !0, configurable: !0, writable: !0, value: l })
    : (i[n] = l);
var YS = (i, n) => () => (n || i((n = { exports: {} }).exports, n), n.exports);
var ht = (i, n, l) => $S(i, typeof n != "symbol" ? n + "" : n, l);
var SC = YS((ll, al) => {
  (function () {
    const n = document.createElement("link").relList;
    if (n && n.supports && n.supports("modulepreload")) return;
    for (const o of document.querySelectorAll('link[rel="modulepreload"]'))
      s(o);
    new MutationObserver((o) => {
      for (const c of o)
        if (c.type === "childList")
          for (const d of c.addedNodes)
            d.tagName === "LINK" && d.rel === "modulepreload" && s(d);
    }).observe(document, { childList: !0, subtree: !0 });
    function l(o) {
      const c = {};
      return (
        o.integrity && (c.integrity = o.integrity),
        o.referrerPolicy && (c.referrerPolicy = o.referrerPolicy),
        o.crossOrigin === "use-credentials"
          ? (c.credentials = "include")
          : o.crossOrigin === "anonymous"
          ? (c.credentials = "omit")
          : (c.credentials = "same-origin"),
        c
      );
    }
    function s(o) {
      if (o.ep) return;
      o.ep = !0;
      const c = l(o);
      fetch(o.href, c);
    }
  })();
  var Li =
    typeof globalThis < "u"
      ? globalThis
      : typeof window < "u"
      ? window
      : typeof global < "u"
      ? global
      : typeof self < "u"
      ? self
      : {};
  function _h(i) {
    return i &&
      i.__esModule &&
      Object.prototype.hasOwnProperty.call(i, "default")
      ? i.default
      : i;
  }
  var Ed = { exports: {} },
    to = {};
  /**
   * @license React
   * react-jsx-runtime.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   */ var C0;
  function VS() {
    if (C0) return to;
    C0 = 1;
    var i = Symbol.for("react.transitional.element"),
      n = Symbol.for("react.fragment");
    function l(s, o, c) {
      var d = null;
      if (
        (c !== void 0 && (d = "" + c),
        o.key !== void 0 && (d = "" + o.key),
        "key" in o)
      ) {
        c = {};
        for (var h in o) h !== "key" && (c[h] = o[h]);
      } else c = o;
      return (
        (o = c.ref),
        { $$typeof: i, type: s, key: d, ref: o !== void 0 ? o : null, props: c }
      );
    }
    return (to.Fragment = n), (to.jsx = l), (to.jsxs = l), to;
  }
  var O0;
  function XS() {
    return O0 || ((O0 = 1), (Ed.exports = VS())), Ed.exports;
  }
  var b = XS(),
    xd = { exports: {} },
    jt = {};
  /**
   * @license React
   * react.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   */ var L0;
  function KS() {
    if (L0) return jt;
    L0 = 1;
    var i = Symbol.for("react.transitional.element"),
      n = Symbol.for("react.portal"),
      l = Symbol.for("react.fragment"),
      s = Symbol.for("react.strict_mode"),
      o = Symbol.for("react.profiler"),
      c = Symbol.for("react.consumer"),
      d = Symbol.for("react.context"),
      h = Symbol.for("react.forward_ref"),
      m = Symbol.for("react.suspense"),
      g = Symbol.for("react.memo"),
      v = Symbol.for("react.lazy"),
      T = Symbol.for("react.activity"),
      E = Symbol.iterator;
    function N(w) {
      return w === null || typeof w != "object"
        ? null
        : ((w = (E && w[E]) || w["@@iterator"]),
          typeof w == "function" ? w : null);
    }
    var O = {
        isMounted: function () {
          return !1;
        },
        enqueueForceUpdate: function () {},
        enqueueReplaceState: function () {},
        enqueueSetState: function () {},
      },
      j = Object.assign,
      A = {};
    function _(w, H, Z) {
      (this.props = w),
        (this.context = H),
        (this.refs = A),
        (this.updater = Z || O);
    }
    (_.prototype.isReactComponent = {}),
      (_.prototype.setState = function (w, H) {
        if (typeof w != "object" && typeof w != "function" && w != null)
          throw Error(
            "takes an object of state variables to update or a function which returns an object of state variables."
          );
        this.updater.enqueueSetState(this, w, H, "setState");
      }),
      (_.prototype.forceUpdate = function (w) {
        this.updater.enqueueForceUpdate(this, w, "forceUpdate");
      });
    function B() {}
    B.prototype = _.prototype;
    function V(w, H, Z) {
      (this.props = w),
        (this.context = H),
        (this.refs = A),
        (this.updater = Z || O);
    }
    var at = (V.prototype = new B());
    (at.constructor = V), j(at, _.prototype), (at.isPureReactComponent = !0);
    var ct = Array.isArray;
    function wt() {}
    var lt = { H: null, A: null, T: null, S: null },
      Rt = Object.prototype.hasOwnProperty;
    function ot(w, H, Z) {
      var it = Z.ref;
      return {
        $$typeof: i,
        type: w,
        key: H,
        ref: it !== void 0 ? it : null,
        props: Z,
      };
    }
    function At(w, H) {
      return ot(w.type, H, w.props);
    }
    function C(w) {
      return typeof w == "object" && w !== null && w.$$typeof === i;
    }
    function et(w) {
      var H = { "=": "=0", ":": "=2" };
      return (
        "$" +
        w.replace(/[=:]/g, function (Z) {
          return H[Z];
        })
      );
    }
    var k = /\/+/g;
    function ut(w, H) {
      return typeof w == "object" && w !== null && w.key != null
        ? et("" + w.key)
        : H.toString(36);
    }
    function rt(w) {
      switch (w.status) {
        case "fulfilled":
          return w.value;
        case "rejected":
          throw w.reason;
        default:
          switch (
            (typeof w.status == "string"
              ? w.then(wt, wt)
              : ((w.status = "pending"),
                w.then(
                  function (H) {
                    w.status === "pending" &&
                      ((w.status = "fulfilled"), (w.value = H));
                  },
                  function (H) {
                    w.status === "pending" &&
                      ((w.status = "rejected"), (w.reason = H));
                  }
                )),
            w.status)
          ) {
            case "fulfilled":
              return w.value;
            case "rejected":
              throw w.reason;
          }
      }
      throw w;
    }
    function R(w, H, Z, it, P) {
      var mt = typeof w;
      (mt === "undefined" || mt === "boolean") && (w = null);
      var Tt = !1;
      if (w === null) Tt = !0;
      else
        switch (mt) {
          case "bigint":
          case "string":
          case "number":
            Tt = !0;
            break;
          case "object":
            switch (w.$$typeof) {
              case i:
              case n:
                Tt = !0;
                break;
              case v:
                return (Tt = w._init), R(Tt(w._payload), H, Z, it, P);
            }
        }
      if (Tt)
        return (
          (P = P(w)),
          (Tt = it === "" ? "." + ut(w, 0) : it),
          ct(P)
            ? ((Z = ""),
              Tt != null && (Z = Tt.replace(k, "$&/") + "/"),
              R(P, H, Z, "", function (qt) {
                return qt;
              }))
            : P != null &&
              (C(P) &&
                (P = At(
                  P,
                  Z +
                    (P.key == null || (w && w.key === P.key)
                      ? ""
                      : ("" + P.key).replace(k, "$&/") + "/") +
                    Tt
                )),
              H.push(P)),
          1
        );
      Tt = 0;
      var bt = it === "" ? "." : it + ":";
      if (ct(w))
        for (var Nt = 0; Nt < w.length; Nt++)
          (it = w[Nt]), (mt = bt + ut(it, Nt)), (Tt += R(it, H, Z, mt, P));
      else if (((Nt = N(w)), typeof Nt == "function"))
        for (w = Nt.call(w), Nt = 0; !(it = w.next()).done; )
          (it = it.value), (mt = bt + ut(it, Nt++)), (Tt += R(it, H, Z, mt, P));
      else if (mt === "object") {
        if (typeof w.then == "function") return R(rt(w), H, Z, it, P);
        throw (
          ((H = String(w)),
          Error(
            "Objects are not valid as a React child (found: " +
              (H === "[object Object]"
                ? "object with keys {" + Object.keys(w).join(", ") + "}"
                : H) +
              "). If you meant to render a collection of children, use an array instead."
          ))
        );
      }
      return Tt;
    }
    function $(w, H, Z) {
      if (w == null) return w;
      var it = [],
        P = 0;
      return (
        R(w, it, "", "", function (mt) {
          return H.call(Z, mt, P++);
        }),
        it
      );
    }
    function tt(w) {
      if (w._status === -1) {
        var H = w._result;
        (H = H()),
          H.then(
            function (Z) {
              (w._status === 0 || w._status === -1) &&
                ((w._status = 1), (w._result = Z));
            },
            function (Z) {
              (w._status === 0 || w._status === -1) &&
                ((w._status = 2), (w._result = Z));
            }
          ),
          w._status === -1 && ((w._status = 0), (w._result = H));
      }
      if (w._status === 1) return w._result.default;
      throw w._result;
    }
    var ft =
        typeof reportError == "function"
          ? reportError
          : function (w) {
              if (
                typeof window == "object" &&
                typeof window.ErrorEvent == "function"
              ) {
                var H = new window.ErrorEvent("error", {
                  bubbles: !0,
                  cancelable: !0,
                  message:
                    typeof w == "object" &&
                    w !== null &&
                    typeof w.message == "string"
                      ? String(w.message)
                      : String(w),
                  error: w,
                });
                if (!window.dispatchEvent(H)) return;
              } else if (
                typeof process == "object" &&
                typeof process.emit == "function"
              ) {
                process.emit("uncaughtException", w);
                return;
              }
              console.error(w);
            },
      st = {
        map: $,
        forEach: function (w, H, Z) {
          $(
            w,
            function () {
              H.apply(this, arguments);
            },
            Z
          );
        },
        count: function (w) {
          var H = 0;
          return (
            $(w, function () {
              H++;
            }),
            H
          );
        },
        toArray: function (w) {
          return (
            $(w, function (H) {
              return H;
            }) || []
          );
        },
        only: function (w) {
          if (!C(w))
            throw Error(
              "React.Children.only expected to receive a single React element child."
            );
          return w;
        },
      };
    return (
      (jt.Activity = T),
      (jt.Children = st),
      (jt.Component = _),
      (jt.Fragment = l),
      (jt.Profiler = o),
      (jt.PureComponent = V),
      (jt.StrictMode = s),
      (jt.Suspense = m),
      (jt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = lt),
      (jt.__COMPILER_RUNTIME = {
        __proto__: null,
        c: function (w) {
          return lt.H.useMemoCache(w);
        },
      }),
      (jt.cache = function (w) {
        return function () {
          return w.apply(null, arguments);
        };
      }),
      (jt.cacheSignal = function () {
        return null;
      }),
      (jt.cloneElement = function (w, H, Z) {
        if (w == null)
          throw Error(
            "The argument must be a React element, but you passed " + w + "."
          );
        var it = j({}, w.props),
          P = w.key;
        if (H != null)
          for (mt in (H.key !== void 0 && (P = "" + H.key), H))
            !Rt.call(H, mt) ||
              mt === "key" ||
              mt === "__self" ||
              mt === "__source" ||
              (mt === "ref" && H.ref === void 0) ||
              (it[mt] = H[mt]);
        var mt = arguments.length - 2;
        if (mt === 1) it.children = Z;
        else if (1 < mt) {
          for (var Tt = Array(mt), bt = 0; bt < mt; bt++)
            Tt[bt] = arguments[bt + 2];
          it.children = Tt;
        }
        return ot(w.type, P, it);
      }),
      (jt.createContext = function (w) {
        return (
          (w = {
            $$typeof: d,
            _currentValue: w,
            _currentValue2: w,
            _threadCount: 0,
            Provider: null,
            Consumer: null,
          }),
          (w.Provider = w),
          (w.Consumer = { $$typeof: c, _context: w }),
          w
        );
      }),
      (jt.createElement = function (w, H, Z) {
        var it,
          P = {},
          mt = null;
        if (H != null)
          for (it in (H.key !== void 0 && (mt = "" + H.key), H))
            Rt.call(H, it) &&
              it !== "key" &&
              it !== "__self" &&
              it !== "__source" &&
              (P[it] = H[it]);
        var Tt = arguments.length - 2;
        if (Tt === 1) P.children = Z;
        else if (1 < Tt) {
          for (var bt = Array(Tt), Nt = 0; Nt < Tt; Nt++)
            bt[Nt] = arguments[Nt + 2];
          P.children = bt;
        }
        if (w && w.defaultProps)
          for (it in ((Tt = w.defaultProps), Tt))
            P[it] === void 0 && (P[it] = Tt[it]);
        return ot(w, mt, P);
      }),
      (jt.createRef = function () {
        return { current: null };
      }),
      (jt.forwardRef = function (w) {
        return { $$typeof: h, render: w };
      }),
      (jt.isValidElement = C),
      (jt.lazy = function (w) {
        return {
          $$typeof: v,
          _payload: { _status: -1, _result: w },
          _init: tt,
        };
      }),
      (jt.memo = function (w, H) {
        return { $$typeof: g, type: w, compare: H === void 0 ? null : H };
      }),
      (jt.startTransition = function (w) {
        var H = lt.T,
          Z = {};
        lt.T = Z;
        try {
          var it = w(),
            P = lt.S;
          P !== null && P(Z, it),
            typeof it == "object" &&
              it !== null &&
              typeof it.then == "function" &&
              it.then(wt, ft);
        } catch (mt) {
          ft(mt);
        } finally {
          H !== null && Z.types !== null && (H.types = Z.types), (lt.T = H);
        }
      }),
      (jt.unstable_useCacheRefresh = function () {
        return lt.H.useCacheRefresh();
      }),
      (jt.use = function (w) {
        return lt.H.use(w);
      }),
      (jt.useActionState = function (w, H, Z) {
        return lt.H.useActionState(w, H, Z);
      }),
      (jt.useCallback = function (w, H) {
        return lt.H.useCallback(w, H);
      }),
      (jt.useContext = function (w) {
        return lt.H.useContext(w);
      }),
      (jt.useDebugValue = function () {}),
      (jt.useDeferredValue = function (w, H) {
        return lt.H.useDeferredValue(w, H);
      }),
      (jt.useEffect = function (w, H) {
        return lt.H.useEffect(w, H);
      }),
      (jt.useEffectEvent = function (w) {
        return lt.H.useEffectEvent(w);
      }),
      (jt.useId = function () {
        return lt.H.useId();
      }),
      (jt.useImperativeHandle = function (w, H, Z) {
        return lt.H.useImperativeHandle(w, H, Z);
      }),
      (jt.useInsertionEffect = function (w, H) {
        return lt.H.useInsertionEffect(w, H);
      }),
      (jt.useLayoutEffect = function (w, H) {
        return lt.H.useLayoutEffect(w, H);
      }),
      (jt.useMemo = function (w, H) {
        return lt.H.useMemo(w, H);
      }),
      (jt.useOptimistic = function (w, H) {
        return lt.H.useOptimistic(w, H);
      }),
      (jt.useReducer = function (w, H, Z) {
        return lt.H.useReducer(w, H, Z);
      }),
      (jt.useRef = function (w) {
        return lt.H.useRef(w);
      }),
      (jt.useState = function (w) {
        return lt.H.useState(w);
      }),
      (jt.useSyncExternalStore = function (w, H, Z) {
        return lt.H.useSyncExternalStore(w, H, Z);
      }),
      (jt.useTransition = function () {
        return lt.H.useTransition();
      }),
      (jt.version = "19.2.0"),
      jt
    );
  }
  var R0;
  function wh() {
    return R0 || ((R0 = 1), (xd.exports = KS())), xd.exports;
  }
  var M = wh();
  const la = _h(M);
  var Td = { exports: {} },
    eo = {},
    Ad = { exports: {} },
    Nd = {};
  /**
   * @license React
   * scheduler.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   */ var j0;
  function ZS() {
    return (
      j0 ||
        ((j0 = 1),
        (function (i) {
          function n(R, $) {
            var tt = R.length;
            R.push($);
            t: for (; 0 < tt; ) {
              var ft = (tt - 1) >>> 1,
                st = R[ft];
              if (0 < o(st, $)) (R[ft] = $), (R[tt] = st), (tt = ft);
              else break t;
            }
          }
          function l(R) {
            return R.length === 0 ? null : R[0];
          }
          function s(R) {
            if (R.length === 0) return null;
            var $ = R[0],
              tt = R.pop();
            if (tt !== $) {
              R[0] = tt;
              t: for (var ft = 0, st = R.length, w = st >>> 1; ft < w; ) {
                var H = 2 * (ft + 1) - 1,
                  Z = R[H],
                  it = H + 1,
                  P = R[it];
                if (0 > o(Z, tt))
                  it < st && 0 > o(P, Z)
                    ? ((R[ft] = P), (R[it] = tt), (ft = it))
                    : ((R[ft] = Z), (R[H] = tt), (ft = H));
                else if (it < st && 0 > o(P, tt))
                  (R[ft] = P), (R[it] = tt), (ft = it);
                else break t;
              }
            }
            return $;
          }
          function o(R, $) {
            var tt = R.sortIndex - $.sortIndex;
            return tt !== 0 ? tt : R.id - $.id;
          }
          if (
            ((i.unstable_now = void 0),
            typeof performance == "object" &&
              typeof performance.now == "function")
          ) {
            var c = performance;
            i.unstable_now = function () {
              return c.now();
            };
          } else {
            var d = Date,
              h = d.now();
            i.unstable_now = function () {
              return d.now() - h;
            };
          }
          var m = [],
            g = [],
            v = 1,
            T = null,
            E = 3,
            N = !1,
            O = !1,
            j = !1,
            A = !1,
            _ = typeof setTimeout == "function" ? setTimeout : null,
            B = typeof clearTimeout == "function" ? clearTimeout : null,
            V = typeof setImmediate < "u" ? setImmediate : null;
          function at(R) {
            for (var $ = l(g); $ !== null; ) {
              if ($.callback === null) s(g);
              else if ($.startTime <= R)
                s(g), ($.sortIndex = $.expirationTime), n(m, $);
              else break;
              $ = l(g);
            }
          }
          function ct(R) {
            if (((j = !1), at(R), !O))
              if (l(m) !== null) (O = !0), wt || ((wt = !0), et());
              else {
                var $ = l(g);
                $ !== null && rt(ct, $.startTime - R);
              }
          }
          var wt = !1,
            lt = -1,
            Rt = 5,
            ot = -1;
          function At() {
            return A ? !0 : !(i.unstable_now() - ot < Rt);
          }
          function C() {
            if (((A = !1), wt)) {
              var R = i.unstable_now();
              ot = R;
              var $ = !0;
              try {
                t: {
                  (O = !1), j && ((j = !1), B(lt), (lt = -1)), (N = !0);
                  var tt = E;
                  try {
                    e: {
                      for (
                        at(R), T = l(m);
                        T !== null && !(T.expirationTime > R && At());

                      ) {
                        var ft = T.callback;
                        if (typeof ft == "function") {
                          (T.callback = null), (E = T.priorityLevel);
                          var st = ft(T.expirationTime <= R);
                          if (
                            ((R = i.unstable_now()), typeof st == "function")
                          ) {
                            (T.callback = st), at(R), ($ = !0);
                            break e;
                          }
                          T === l(m) && s(m), at(R);
                        } else s(m);
                        T = l(m);
                      }
                      if (T !== null) $ = !0;
                      else {
                        var w = l(g);
                        w !== null && rt(ct, w.startTime - R), ($ = !1);
                      }
                    }
                    break t;
                  } finally {
                    (T = null), (E = tt), (N = !1);
                  }
                  $ = void 0;
                }
              } finally {
                $ ? et() : (wt = !1);
              }
            }
          }
          var et;
          if (typeof V == "function")
            et = function () {
              V(C);
            };
          else if (typeof MessageChannel < "u") {
            var k = new MessageChannel(),
              ut = k.port2;
            (k.port1.onmessage = C),
              (et = function () {
                ut.postMessage(null);
              });
          } else
            et = function () {
              _(C, 0);
            };
          function rt(R, $) {
            lt = _(function () {
              R(i.unstable_now());
            }, $);
          }
          (i.unstable_IdlePriority = 5),
            (i.unstable_ImmediatePriority = 1),
            (i.unstable_LowPriority = 4),
            (i.unstable_NormalPriority = 3),
            (i.unstable_Profiling = null),
            (i.unstable_UserBlockingPriority = 2),
            (i.unstable_cancelCallback = function (R) {
              R.callback = null;
            }),
            (i.unstable_forceFrameRate = function (R) {
              0 > R || 125 < R
                ? console.error(
                    "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
                  )
                : (Rt = 0 < R ? Math.floor(1e3 / R) : 5);
            }),
            (i.unstable_getCurrentPriorityLevel = function () {
              return E;
            }),
            (i.unstable_next = function (R) {
              switch (E) {
                case 1:
                case 2:
                case 3:
                  var $ = 3;
                  break;
                default:
                  $ = E;
              }
              var tt = E;
              E = $;
              try {
                return R();
              } finally {
                E = tt;
              }
            }),
            (i.unstable_requestPaint = function () {
              A = !0;
            }),
            (i.unstable_runWithPriority = function (R, $) {
              switch (R) {
                case 1:
                case 2:
                case 3:
                case 4:
                case 5:
                  break;
                default:
                  R = 3;
              }
              var tt = E;
              E = R;
              try {
                return $();
              } finally {
                E = tt;
              }
            }),
            (i.unstable_scheduleCallback = function (R, $, tt) {
              var ft = i.unstable_now();
              switch (
                (typeof tt == "object" && tt !== null
                  ? ((tt = tt.delay),
                    (tt = typeof tt == "number" && 0 < tt ? ft + tt : ft))
                  : (tt = ft),
                R)
              ) {
                case 1:
                  var st = -1;
                  break;
                case 2:
                  st = 250;
                  break;
                case 5:
                  st = 1073741823;
                  break;
                case 4:
                  st = 1e4;
                  break;
                default:
                  st = 5e3;
              }
              return (
                (st = tt + st),
                (R = {
                  id: v++,
                  callback: $,
                  priorityLevel: R,
                  startTime: tt,
                  expirationTime: st,
                  sortIndex: -1,
                }),
                tt > ft
                  ? ((R.sortIndex = tt),
                    n(g, R),
                    l(m) === null &&
                      R === l(g) &&
                      (j ? (B(lt), (lt = -1)) : (j = !0), rt(ct, tt - ft)))
                  : ((R.sortIndex = st),
                    n(m, R),
                    O || N || ((O = !0), wt || ((wt = !0), et()))),
                R
              );
            }),
            (i.unstable_shouldYield = At),
            (i.unstable_wrapCallback = function (R) {
              var $ = E;
              return function () {
                var tt = E;
                E = $;
                try {
                  return R.apply(this, arguments);
                } finally {
                  E = tt;
                }
              };
            });
        })(Nd)),
      Nd
    );
  }
  var D0;
  function QS() {
    return D0 || ((D0 = 1), (Ad.exports = ZS())), Ad.exports;
  }
  var _d = { exports: {} },
    dn = {};
  /**
   * @license React
   * react-dom.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   */ var M0;
  function JS() {
    if (M0) return dn;
    M0 = 1;
    var i = wh();
    function n(m) {
      var g = "https://react.dev/errors/" + m;
      if (1 < arguments.length) {
        g += "?args[]=" + encodeURIComponent(arguments[1]);
        for (var v = 2; v < arguments.length; v++)
          g += "&args[]=" + encodeURIComponent(arguments[v]);
      }
      return (
        "Minified React error #" +
        m +
        "; visit " +
        g +
        " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
      );
    }
    function l() {}
    var s = {
        d: {
          f: l,
          r: function () {
            throw Error(n(522));
          },
          D: l,
          C: l,
          L: l,
          m: l,
          X: l,
          S: l,
          M: l,
        },
        p: 0,
        findDOMNode: null,
      },
      o = Symbol.for("react.portal");
    function c(m, g, v) {
      var T =
        3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
      return {
        $$typeof: o,
        key: T == null ? null : "" + T,
        children: m,
        containerInfo: g,
        implementation: v,
      };
    }
    var d = i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
    function h(m, g) {
      if (m === "font") return "";
      if (typeof g == "string") return g === "use-credentials" ? g : "";
    }
    return (
      (dn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = s),
      (dn.createPortal = function (m, g) {
        var v =
          2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
        if (!g || (g.nodeType !== 1 && g.nodeType !== 9 && g.nodeType !== 11))
          throw Error(n(299));
        return c(m, g, null, v);
      }),
      (dn.flushSync = function (m) {
        var g = d.T,
          v = s.p;
        try {
          if (((d.T = null), (s.p = 2), m)) return m();
        } finally {
          (d.T = g), (s.p = v), s.d.f();
        }
      }),
      (dn.preconnect = function (m, g) {
        typeof m == "string" &&
          (g
            ? ((g = g.crossOrigin),
              (g =
                typeof g == "string"
                  ? g === "use-credentials"
                    ? g
                    : ""
                  : void 0))
            : (g = null),
          s.d.C(m, g));
      }),
      (dn.prefetchDNS = function (m) {
        typeof m == "string" && s.d.D(m);
      }),
      (dn.preinit = function (m, g) {
        if (typeof m == "string" && g && typeof g.as == "string") {
          var v = g.as,
            T = h(v, g.crossOrigin),
            E = typeof g.integrity == "string" ? g.integrity : void 0,
            N = typeof g.fetchPriority == "string" ? g.fetchPriority : void 0;
          v === "style"
            ? s.d.S(
                m,
                typeof g.precedence == "string" ? g.precedence : void 0,
                { crossOrigin: T, integrity: E, fetchPriority: N }
              )
            : v === "script" &&
              s.d.X(m, {
                crossOrigin: T,
                integrity: E,
                fetchPriority: N,
                nonce: typeof g.nonce == "string" ? g.nonce : void 0,
              });
        }
      }),
      (dn.preinitModule = function (m, g) {
        if (typeof m == "string")
          if (typeof g == "object" && g !== null) {
            if (g.as == null || g.as === "script") {
              var v = h(g.as, g.crossOrigin);
              s.d.M(m, {
                crossOrigin: v,
                integrity:
                  typeof g.integrity == "string" ? g.integrity : void 0,
                nonce: typeof g.nonce == "string" ? g.nonce : void 0,
              });
            }
          } else g == null && s.d.M(m);
      }),
      (dn.preload = function (m, g) {
        if (
          typeof m == "string" &&
          typeof g == "object" &&
          g !== null &&
          typeof g.as == "string"
        ) {
          var v = g.as,
            T = h(v, g.crossOrigin);
          s.d.L(m, v, {
            crossOrigin: T,
            integrity: typeof g.integrity == "string" ? g.integrity : void 0,
            nonce: typeof g.nonce == "string" ? g.nonce : void 0,
            type: typeof g.type == "string" ? g.type : void 0,
            fetchPriority:
              typeof g.fetchPriority == "string" ? g.fetchPriority : void 0,
            referrerPolicy:
              typeof g.referrerPolicy == "string" ? g.referrerPolicy : void 0,
            imageSrcSet:
              typeof g.imageSrcSet == "string" ? g.imageSrcSet : void 0,
            imageSizes: typeof g.imageSizes == "string" ? g.imageSizes : void 0,
            media: typeof g.media == "string" ? g.media : void 0,
          });
        }
      }),
      (dn.preloadModule = function (m, g) {
        if (typeof m == "string")
          if (g) {
            var v = h(g.as, g.crossOrigin);
            s.d.m(m, {
              as: typeof g.as == "string" && g.as !== "script" ? g.as : void 0,
              crossOrigin: v,
              integrity: typeof g.integrity == "string" ? g.integrity : void 0,
            });
          } else s.d.m(m);
      }),
      (dn.requestFormReset = function (m) {
        s.d.r(m);
      }),
      (dn.unstable_batchedUpdates = function (m, g) {
        return m(g);
      }),
      (dn.useFormState = function (m, g, v) {
        return d.H.useFormState(m, g, v);
      }),
      (dn.useFormStatus = function () {
        return d.H.useHostTransitionStatus();
      }),
      (dn.version = "19.2.0"),
      dn
    );
  }
  var q0;
  function PS() {
    if (q0) return _d.exports;
    q0 = 1;
    function i() {
      if (
        !(
          typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
          typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
        )
      )
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i);
        } catch (n) {
          console.error(n);
        }
    }
    return i(), (_d.exports = JS()), _d.exports;
  }
  /**
   * @license React
   * react-dom-client.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   */ var U0;
  function WS() {
    if (U0) return eo;
    U0 = 1;
    var i = QS(),
      n = wh(),
      l = PS();
    function s(t) {
      var e = "https://react.dev/errors/" + t;
      if (1 < arguments.length) {
        e += "?args[]=" + encodeURIComponent(arguments[1]);
        for (var a = 2; a < arguments.length; a++)
          e += "&args[]=" + encodeURIComponent(arguments[a]);
      }
      return (
        "Minified React error #" +
        t +
        "; visit " +
        e +
        " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
      );
    }
    function o(t) {
      return !(
        !t ||
        (t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11)
      );
    }
    function c(t) {
      var e = t,
        a = t;
      if (t.alternate) for (; e.return; ) e = e.return;
      else {
        t = e;
        do (e = t), (e.flags & 4098) !== 0 && (a = e.return), (t = e.return);
        while (t);
      }
      return e.tag === 3 ? a : null;
    }
    function d(t) {
      if (t.tag === 13) {
        var e = t.memoizedState;
        if (
          (e === null &&
            ((t = t.alternate), t !== null && (e = t.memoizedState)),
          e !== null)
        )
          return e.dehydrated;
      }
      return null;
    }
    function h(t) {
      if (t.tag === 31) {
        var e = t.memoizedState;
        if (
          (e === null &&
            ((t = t.alternate), t !== null && (e = t.memoizedState)),
          e !== null)
        )
          return e.dehydrated;
      }
      return null;
    }
    function m(t) {
      if (c(t) !== t) throw Error(s(188));
    }
    function g(t) {
      var e = t.alternate;
      if (!e) {
        if (((e = c(t)), e === null)) throw Error(s(188));
        return e !== t ? null : t;
      }
      for (var a = t, r = e; ; ) {
        var u = a.return;
        if (u === null) break;
        var f = u.alternate;
        if (f === null) {
          if (((r = u.return), r !== null)) {
            a = r;
            continue;
          }
          break;
        }
        if (u.child === f.child) {
          for (f = u.child; f; ) {
            if (f === a) return m(u), t;
            if (f === r) return m(u), e;
            f = f.sibling;
          }
          throw Error(s(188));
        }
        if (a.return !== r.return) (a = u), (r = f);
        else {
          for (var y = !1, S = u.child; S; ) {
            if (S === a) {
              (y = !0), (a = u), (r = f);
              break;
            }
            if (S === r) {
              (y = !0), (r = u), (a = f);
              break;
            }
            S = S.sibling;
          }
          if (!y) {
            for (S = f.child; S; ) {
              if (S === a) {
                (y = !0), (a = f), (r = u);
                break;
              }
              if (S === r) {
                (y = !0), (r = f), (a = u);
                break;
              }
              S = S.sibling;
            }
            if (!y) throw Error(s(189));
          }
        }
        if (a.alternate !== r) throw Error(s(190));
      }
      if (a.tag !== 3) throw Error(s(188));
      return a.stateNode.current === a ? t : e;
    }
    function v(t) {
      var e = t.tag;
      if (e === 5 || e === 26 || e === 27 || e === 6) return t;
      for (t = t.child; t !== null; ) {
        if (((e = v(t)), e !== null)) return e;
        t = t.sibling;
      }
      return null;
    }
    var T = Object.assign,
      E = Symbol.for("react.element"),
      N = Symbol.for("react.transitional.element"),
      O = Symbol.for("react.portal"),
      j = Symbol.for("react.fragment"),
      A = Symbol.for("react.strict_mode"),
      _ = Symbol.for("react.profiler"),
      B = Symbol.for("react.consumer"),
      V = Symbol.for("react.context"),
      at = Symbol.for("react.forward_ref"),
      ct = Symbol.for("react.suspense"),
      wt = Symbol.for("react.suspense_list"),
      lt = Symbol.for("react.memo"),
      Rt = Symbol.for("react.lazy"),
      ot = Symbol.for("react.activity"),
      At = Symbol.for("react.memo_cache_sentinel"),
      C = Symbol.iterator;
    function et(t) {
      return t === null || typeof t != "object"
        ? null
        : ((t = (C && t[C]) || t["@@iterator"]),
          typeof t == "function" ? t : null);
    }
    var k = Symbol.for("react.client.reference");
    function ut(t) {
      if (t == null) return null;
      if (typeof t == "function")
        return t.$$typeof === k ? null : t.displayName || t.name || null;
      if (typeof t == "string") return t;
      switch (t) {
        case j:
          return "Fragment";
        case _:
          return "Profiler";
        case A:
          return "StrictMode";
        case ct:
          return "Suspense";
        case wt:
          return "SuspenseList";
        case ot:
          return "Activity";
      }
      if (typeof t == "object")
        switch (t.$$typeof) {
          case O:
            return "Portal";
          case V:
            return t.displayName || "Context";
          case B:
            return (t._context.displayName || "Context") + ".Consumer";
          case at:
            var e = t.render;
            return (
              (t = t.displayName),
              t ||
                ((t = e.displayName || e.name || ""),
                (t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef")),
              t
            );
          case lt:
            return (
              (e = t.displayName || null), e !== null ? e : ut(t.type) || "Memo"
            );
          case Rt:
            (e = t._payload), (t = t._init);
            try {
              return ut(t(e));
            } catch {}
        }
      return null;
    }
    var rt = Array.isArray,
      R = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
      $ = l.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
      tt = { pending: !1, data: null, method: null, action: null },
      ft = [],
      st = -1;
    function w(t) {
      return { current: t };
    }
    function H(t) {
      0 > st || ((t.current = ft[st]), (ft[st] = null), st--);
    }
    function Z(t, e) {
      st++, (ft[st] = t.current), (t.current = e);
    }
    var it = w(null),
      P = w(null),
      mt = w(null),
      Tt = w(null);
    function bt(t, e) {
      switch ((Z(mt, e), Z(P, t), Z(it, null), e.nodeType)) {
        case 9:
        case 11:
          t = (t = e.documentElement) && (t = t.namespaceURI) ? Pg(t) : 0;
          break;
        default:
          if (((t = e.tagName), (e = e.namespaceURI)))
            (e = Pg(e)), (t = Wg(e, t));
          else
            switch (t) {
              case "svg":
                t = 1;
                break;
              case "math":
                t = 2;
                break;
              default:
                t = 0;
            }
      }
      H(it), Z(it, t);
    }
    function Nt() {
      H(it), H(P), H(mt);
    }
    function qt(t) {
      t.memoizedState !== null && Z(Tt, t);
      var e = it.current,
        a = Wg(e, t.type);
      e !== a && (Z(P, t), Z(it, a));
    }
    function Bt(t) {
      P.current === t && (H(it), H(P)),
        Tt.current === t && (H(Tt), (Jr._currentValue = tt));
    }
    var Vt, kt;
    function Ft(t) {
      if (Vt === void 0)
        try {
          throw Error();
        } catch (a) {
          var e = a.stack.trim().match(/\n( *(at )?)/);
          (Vt = (e && e[1]) || ""),
            (kt =
              -1 <
              a.stack.indexOf(`
    at`)
                ? " (<anonymous>)"
                : -1 < a.stack.indexOf("@")
                ? "@unknown:0:0"
                : "");
        }
      return (
        `
` +
        Vt +
        t +
        kt
      );
    }
    var se = !1;
    function Bn(t, e) {
      if (!t || se) return "";
      se = !0;
      var a = Error.prepareStackTrace;
      Error.prepareStackTrace = void 0;
      try {
        var r = {
          DetermineComponentFrameRoot: function () {
            try {
              if (e) {
                var W = function () {
                  throw Error();
                };
                if (
                  (Object.defineProperty(W.prototype, "props", {
                    set: function () {
                      throw Error();
                    },
                  }),
                  typeof Reflect == "object" && Reflect.construct)
                ) {
                  try {
                    Reflect.construct(W, []);
                  } catch (K) {
                    var Y = K;
                  }
                  Reflect.construct(t, [], W);
                } else {
                  try {
                    W.call();
                  } catch (K) {
                    Y = K;
                  }
                  t.call(W.prototype);
                }
              } else {
                try {
                  throw Error();
                } catch (K) {
                  Y = K;
                }
                (W = t()) &&
                  typeof W.catch == "function" &&
                  W.catch(function () {});
              }
            } catch (K) {
              if (K && Y && typeof K.stack == "string")
                return [K.stack, Y.stack];
            }
            return [null, null];
          },
        };
        r.DetermineComponentFrameRoot.displayName =
          "DetermineComponentFrameRoot";
        var u = Object.getOwnPropertyDescriptor(
          r.DetermineComponentFrameRoot,
          "name"
        );
        u &&
          u.configurable &&
          Object.defineProperty(r.DetermineComponentFrameRoot, "name", {
            value: "DetermineComponentFrameRoot",
          });
        var f = r.DetermineComponentFrameRoot(),
          y = f[0],
          S = f[1];
        if (y && S) {
          var L = y.split(`
`),
            G = S.split(`
`);
          for (
            u = r = 0;
            r < L.length && !L[r].includes("DetermineComponentFrameRoot");

          )
            r++;
          for (
            ;
            u < G.length && !G[u].includes("DetermineComponentFrameRoot");

          )
            u++;
          if (r === L.length || u === G.length)
            for (
              r = L.length - 1, u = G.length - 1;
              1 <= r && 0 <= u && L[r] !== G[u];

            )
              u--;
          for (; 1 <= r && 0 <= u; r--, u--)
            if (L[r] !== G[u]) {
              if (r !== 1 || u !== 1)
                do
                  if ((r--, u--, 0 > u || L[r] !== G[u])) {
                    var Q =
                      `
` + L[r].replace(" at new ", " at ");
                    return (
                      t.displayName &&
                        Q.includes("<anonymous>") &&
                        (Q = Q.replace("<anonymous>", t.displayName)),
                      Q
                    );
                  }
                while (1 <= r && 0 <= u);
              break;
            }
        }
      } finally {
        (se = !1), (Error.prepareStackTrace = a);
      }
      return (a = t ? t.displayName || t.name : "") ? Ft(a) : "";
    }
    function Vl(t, e) {
      switch (t.tag) {
        case 26:
        case 27:
        case 5:
          return Ft(t.type);
        case 16:
          return Ft("Lazy");
        case 13:
          return t.child !== e && e !== null
            ? Ft("Suspense Fallback")
            : Ft("Suspense");
        case 19:
          return Ft("SuspenseList");
        case 0:
        case 15:
          return Bn(t.type, !1);
        case 11:
          return Bn(t.type.render, !1);
        case 1:
          return Bn(t.type, !0);
        case 31:
          return Ft("Activity");
        default:
          return "";
      }
    }
    function kn(t) {
      try {
        var e = "",
          a = null;
        do (e += Vl(t, a)), (a = t), (t = t.return);
        while (t);
        return e;
      } catch (r) {
        return (
          `
Error generating stack: ` +
          r.message +
          `
` +
          r.stack
        );
      }
    }
    var sl = Object.prototype.hasOwnProperty,
      pn = i.unstable_scheduleCallback,
      rl = i.unstable_cancelCallback,
      ca = i.unstable_shouldYield,
      Ya = i.unstable_requestPaint,
      re = i.unstable_now,
      Nn = i.unstable_getCurrentPriorityLevel,
      Hn = i.unstable_ImmediatePriority,
      We = i.unstable_UserBlockingPriority,
      _n = i.unstable_NormalPriority,
      Xl = i.unstable_LowPriority,
      Qe = i.unstable_IdlePriority,
      Kl = i.log,
      fa = i.unstable_setDisableYieldValue,
      wn = null,
      Ee = null;
    function ge(t) {
      if (
        (typeof Kl == "function" && fa(t),
        Ee && typeof Ee.setStrictMode == "function")
      )
        try {
          Ee.setStrictMode(wn, t);
        } catch {}
    }
    var ye = Math.clz32 ? Math.clz32 : gn,
      ol = Math.log,
      In = Math.LN2;
    function gn(t) {
      return (t >>>= 0), t === 0 ? 32 : (31 - ((ol(t) / In) | 0)) | 0;
    }
    var rn = 256,
      yn = 262144,
      Cn = 4194304;
    function ke(t) {
      var e = t & 42;
      if (e !== 0) return e;
      switch (t & -t) {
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
          return t & 261888;
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
          return t & 3932160;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          return t & 62914560;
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
          return t;
      }
    }
    function On(t, e, a) {
      var r = t.pendingLanes;
      if (r === 0) return 0;
      var u = 0,
        f = t.suspendedLanes,
        y = t.pingedLanes;
      t = t.warmLanes;
      var S = r & 134217727;
      return (
        S !== 0
          ? ((r = S & ~f),
            r !== 0
              ? (u = ke(r))
              : ((y &= S),
                y !== 0
                  ? (u = ke(y))
                  : a || ((a = S & ~t), a !== 0 && (u = ke(a)))))
          : ((S = r & ~f),
            S !== 0
              ? (u = ke(S))
              : y !== 0
              ? (u = ke(y))
              : a || ((a = r & ~t), a !== 0 && (u = ke(a)))),
        u === 0
          ? 0
          : e !== 0 &&
            e !== u &&
            (e & f) === 0 &&
            ((f = u & -u),
            (a = e & -e),
            f >= a || (f === 32 && (a & 4194048) !== 0))
          ? e
          : u
      );
    }
    function Gn(t, e) {
      return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0;
    }
    function me(t, e) {
      switch (t) {
        case 1:
        case 2:
        case 4:
        case 8:
        case 64:
          return e + 250;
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
          return e + 5e3;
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
    function bn() {
      var t = Cn;
      return (Cn <<= 1), (Cn & 62914560) === 0 && (Cn = 4194304), t;
    }
    function Ln(t) {
      for (var e = [], a = 0; 31 > a; a++) e.push(t);
      return e;
    }
    function $n(t, e) {
      (t.pendingLanes |= e),
        e !== 268435456 &&
          ((t.suspendedLanes = 0), (t.pingedLanes = 0), (t.warmLanes = 0));
    }
    function vn(t, e, a, r, u, f) {
      var y = t.pendingLanes;
      (t.pendingLanes = a),
        (t.suspendedLanes = 0),
        (t.pingedLanes = 0),
        (t.warmLanes = 0),
        (t.expiredLanes &= a),
        (t.entangledLanes &= a),
        (t.errorRecoveryDisabledLanes &= a),
        (t.shellSuspendCounter = 0);
      var S = t.entanglements,
        L = t.expirationTimes,
        G = t.hiddenUpdates;
      for (a = y & ~a; 0 < a; ) {
        var Q = 31 - ye(a),
          W = 1 << Q;
        (S[Q] = 0), (L[Q] = -1);
        var Y = G[Q];
        if (Y !== null)
          for (G[Q] = null, Q = 0; Q < Y.length; Q++) {
            var K = Y[Q];
            K !== null && (K.lane &= -536870913);
          }
        a &= ~W;
      }
      r !== 0 && da(t, r, 0),
        f !== 0 &&
          u === 0 &&
          t.tag !== 0 &&
          (t.suspendedLanes |= f & ~(y & ~e));
    }
    function da(t, e, a) {
      (t.pendingLanes |= e), (t.suspendedLanes &= ~e);
      var r = 31 - ye(e);
      (t.entangledLanes |= e),
        (t.entanglements[r] = t.entanglements[r] | 1073741824 | (a & 261930));
    }
    function ha(t, e) {
      var a = (t.entangledLanes |= e);
      for (t = t.entanglements; a; ) {
        var r = 31 - ye(a),
          u = 1 << r;
        (u & e) | (t[r] & e) && (t[r] |= e), (a &= ~u);
      }
    }
    function Va(t, e) {
      var a = e & -e;
      return (
        (a = (a & 42) !== 0 ? 1 : He(a)),
        (a & (t.suspendedLanes | e)) !== 0 ? 0 : a
      );
    }
    function He(t) {
      switch (t) {
        case 2:
          t = 1;
          break;
        case 8:
          t = 4;
          break;
        case 32:
          t = 16;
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
          t = 128;
          break;
        case 268435456:
          t = 134217728;
          break;
        default:
          t = 0;
      }
      return t;
    }
    function Fe(t) {
      return (
        (t &= -t),
        2 < t ? (8 < t ? ((t & 134217727) !== 0 ? 32 : 268435456) : 8) : 2
      );
    }
    function _e() {
      var t = $.p;
      return t !== 0 ? t : ((t = window.event), t === void 0 ? 32 : E0(t.type));
    }
    function ma(t, e) {
      var a = $.p;
      try {
        return ($.p = t), e();
      } finally {
        $.p = a;
      }
    }
    var on = Math.random().toString(36).slice(2),
      xe = "__reactFiber$" + on,
      oe = "__reactProps$" + on,
      Yn = "__reactContainer$" + on,
      we = "__reactEvents$" + on,
      Xa = "__reactListeners$" + on,
      Ka = "__reactHandles$" + on,
      Za = "__reactResources$" + on,
      pt = "__reactMarker$" + on;
    function q(t) {
      delete t[xe], delete t[oe], delete t[we], delete t[Xa], delete t[Ka];
    }
    function nt(t) {
      var e = t[xe];
      if (e) return e;
      for (var a = t.parentNode; a; ) {
        if ((e = a[Yn] || a[xe])) {
          if (
            ((a = e.alternate),
            e.child !== null || (a !== null && a.child !== null))
          )
            for (t = i0(t); t !== null; ) {
              if ((a = t[xe])) return a;
              t = i0(t);
            }
          return e;
        }
        (t = a), (a = t.parentNode);
      }
      return null;
    }
    function dt(t) {
      if ((t = t[xe] || t[Yn])) {
        var e = t.tag;
        if (
          e === 5 ||
          e === 6 ||
          e === 13 ||
          e === 31 ||
          e === 26 ||
          e === 27 ||
          e === 3
        )
          return t;
      }
      return null;
    }
    function Jt(t) {
      var e = t.tag;
      if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
      throw Error(s(33));
    }
    function de(t) {
      var e = t[Za];
      return (
        e ||
          (e = t[Za] =
            { hoistableStyles: new Map(), hoistableScripts: new Map() }),
        e
      );
    }
    function Dt(t) {
      t[pt] = !0;
    }
    var je = new Set(),
      Ie = {};
    function Ge(t, e) {
      tn(t, e), tn(t + "Capture", e);
    }
    function tn(t, e) {
      for (Ie[t] = e, t = 0; t < e.length; t++) je.add(e[t]);
    }
    var le = RegExp(
        "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
      ),
      _l = {},
      pa = {};
    function hr(t) {
      return sl.call(pa, t)
        ? !0
        : sl.call(_l, t)
        ? !1
        : le.test(t)
        ? (pa[t] = !0)
        : ((_l[t] = !0), !1);
    }
    function Qa(t, e, a) {
      if (hr(e))
        if (a === null) t.removeAttribute(e);
        else {
          switch (typeof a) {
            case "undefined":
            case "function":
            case "symbol":
              t.removeAttribute(e);
              return;
            case "boolean":
              var r = e.toLowerCase().slice(0, 5);
              if (r !== "data-" && r !== "aria-") {
                t.removeAttribute(e);
                return;
              }
          }
          t.setAttribute(e, "" + a);
        }
    }
    function Ja(t, e, a) {
      if (a === null) t.removeAttribute(e);
      else {
        switch (typeof a) {
          case "undefined":
          case "function":
          case "symbol":
          case "boolean":
            t.removeAttribute(e);
            return;
        }
        t.setAttribute(e, "" + a);
      }
    }
    function Vn(t, e, a, r) {
      if (r === null) t.removeAttribute(a);
      else {
        switch (typeof r) {
          case "undefined":
          case "function":
          case "symbol":
          case "boolean":
            t.removeAttribute(a);
            return;
        }
        t.setAttributeNS(e, a, "" + r);
      }
    }
    function $e(t) {
      switch (typeof t) {
        case "bigint":
        case "boolean":
        case "number":
        case "string":
        case "undefined":
          return t;
        case "object":
          return t;
        default:
          return "";
      }
    }
    function Pa(t) {
      var e = t.type;
      return (
        (t = t.nodeName) &&
        t.toLowerCase() === "input" &&
        (e === "checkbox" || e === "radio")
      );
    }
    function ga(t, e, a) {
      var r = Object.getOwnPropertyDescriptor(t.constructor.prototype, e);
      if (
        !t.hasOwnProperty(e) &&
        typeof r < "u" &&
        typeof r.get == "function" &&
        typeof r.set == "function"
      ) {
        var u = r.get,
          f = r.set;
        return (
          Object.defineProperty(t, e, {
            configurable: !0,
            get: function () {
              return u.call(this);
            },
            set: function (y) {
              (a = "" + y), f.call(this, y);
            },
          }),
          Object.defineProperty(t, e, { enumerable: r.enumerable }),
          {
            getValue: function () {
              return a;
            },
            setValue: function (y) {
              a = "" + y;
            },
            stopTracking: function () {
              (t._valueTracker = null), delete t[e];
            },
          }
        );
      }
    }
    function Wa(t) {
      if (!t._valueTracker) {
        var e = Pa(t) ? "checked" : "value";
        t._valueTracker = ga(t, e, "" + t[e]);
      }
    }
    function Bi(t) {
      if (!t) return !1;
      var e = t._valueTracker;
      if (!e) return !0;
      var a = e.getValue(),
        r = "";
      return (
        t && (r = Pa(t) ? (t.checked ? "true" : "false") : t.value),
        (t = r),
        t !== a ? (e.setValue(t), !0) : !1
      );
    }
    function Fa(t) {
      if (
        ((t = t || (typeof document < "u" ? document : void 0)), typeof t > "u")
      )
        return null;
      try {
        return t.activeElement || t.body;
      } catch {
        return t.body;
      }
    }
    var mr = /[\n"\\]/g;
    function un(t) {
      return t.replace(mr, function (e) {
        return "\\" + e.charCodeAt(0).toString(16) + " ";
      });
    }
    function ki(t, e, a, r, u, f, y, S) {
      (t.name = ""),
        y != null &&
        typeof y != "function" &&
        typeof y != "symbol" &&
        typeof y != "boolean"
          ? (t.type = y)
          : t.removeAttribute("type"),
        e != null
          ? y === "number"
            ? ((e === 0 && t.value === "") || t.value != e) &&
              (t.value = "" + $e(e))
            : t.value !== "" + $e(e) && (t.value = "" + $e(e))
          : (y !== "submit" && y !== "reset") || t.removeAttribute("value"),
        e != null
          ? Hi(t, y, $e(e))
          : a != null
          ? Hi(t, y, $e(a))
          : r != null && t.removeAttribute("value"),
        u == null && f != null && (t.defaultChecked = !!f),
        u != null &&
          (t.checked = u && typeof u != "function" && typeof u != "symbol"),
        S != null &&
        typeof S != "function" &&
        typeof S != "symbol" &&
        typeof S != "boolean"
          ? (t.name = "" + $e(S))
          : t.removeAttribute("name");
    }
    function ti(t, e, a, r, u, f, y, S) {
      if (
        (f != null &&
          typeof f != "function" &&
          typeof f != "symbol" &&
          typeof f != "boolean" &&
          (t.type = f),
        e != null || a != null)
      ) {
        if (!((f !== "submit" && f !== "reset") || e != null)) {
          Wa(t);
          return;
        }
        (a = a != null ? "" + $e(a) : ""),
          (e = e != null ? "" + $e(e) : a),
          S || e === t.value || (t.value = e),
          (t.defaultValue = e);
      }
      (r = r ?? u),
        (r = typeof r != "function" && typeof r != "symbol" && !!r),
        (t.checked = S ? t.checked : !!r),
        (t.defaultChecked = !!r),
        y != null &&
          typeof y != "function" &&
          typeof y != "symbol" &&
          typeof y != "boolean" &&
          (t.name = y),
        Wa(t);
    }
    function Hi(t, e, a) {
      (e === "number" && Fa(t.ownerDocument) === t) ||
        t.defaultValue === "" + a ||
        (t.defaultValue = "" + a);
    }
    function Zl(t, e, a, r) {
      if (((t = t.options), e)) {
        e = {};
        for (var u = 0; u < a.length; u++) e["$" + a[u]] = !0;
        for (a = 0; a < t.length; a++)
          (u = e.hasOwnProperty("$" + t[a].value)),
            t[a].selected !== u && (t[a].selected = u),
            u && r && (t[a].defaultSelected = !0);
      } else {
        for (a = "" + $e(a), e = null, u = 0; u < t.length; u++) {
          if (t[u].value === a) {
            (t[u].selected = !0), r && (t[u].defaultSelected = !0);
            return;
          }
          e !== null || t[u].disabled || (e = t[u]);
        }
        e !== null && (e.selected = !0);
      }
    }
    function Ql(t, e, a) {
      if (
        e != null &&
        ((e = "" + $e(e)), e !== t.value && (t.value = e), a == null)
      ) {
        t.defaultValue !== e && (t.defaultValue = e);
        return;
      }
      t.defaultValue = a != null ? "" + $e(a) : "";
    }
    function Rn(t, e, a, r) {
      if (e == null) {
        if (r != null) {
          if (a != null) throw Error(s(92));
          if (rt(r)) {
            if (1 < r.length) throw Error(s(93));
            r = r[0];
          }
          a = r;
        }
        a == null && (a = ""), (e = a);
      }
      (a = $e(e)),
        (t.defaultValue = a),
        (r = t.textContent),
        r === a && r !== "" && r !== null && (t.value = r),
        Wa(t);
    }
    function cn(t, e) {
      if (e) {
        var a = t.firstChild;
        if (a && a === t.lastChild && a.nodeType === 3) {
          a.nodeValue = e;
          return;
        }
      }
      t.textContent = e;
    }
    var wl = new Set(
      "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
        " "
      )
    );
    function hs(t, e, a) {
      var r = e.indexOf("--") === 0;
      a == null || typeof a == "boolean" || a === ""
        ? r
          ? t.setProperty(e, "")
          : e === "float"
          ? (t.cssFloat = "")
          : (t[e] = "")
        : r
        ? t.setProperty(e, a)
        : typeof a != "number" || a === 0 || wl.has(e)
        ? e === "float"
          ? (t.cssFloat = a)
          : (t[e] = ("" + a).trim())
        : (t[e] = a + "px");
    }
    function Xn(t, e, a) {
      if (e != null && typeof e != "object") throw Error(s(62));
      if (((t = t.style), a != null)) {
        for (var r in a)
          !a.hasOwnProperty(r) ||
            (e != null && e.hasOwnProperty(r)) ||
            (r.indexOf("--") === 0
              ? t.setProperty(r, "")
              : r === "float"
              ? (t.cssFloat = "")
              : (t[r] = ""));
        for (var u in e)
          (r = e[u]), e.hasOwnProperty(u) && a[u] !== r && hs(t, u, r);
      } else for (var f in e) e.hasOwnProperty(f) && hs(t, f, e[f]);
    }
    function Ii(t) {
      if (t.indexOf("-") === -1) return !1;
      switch (t) {
        case "annotation-xml":
        case "color-profile":
        case "font-face":
        case "font-face-src":
        case "font-face-uri":
        case "font-face-format":
        case "font-face-name":
        case "missing-glyph":
          return !1;
        default:
          return !0;
      }
    }
    var pr = new Map([
        ["acceptCharset", "accept-charset"],
        ["htmlFor", "for"],
        ["httpEquiv", "http-equiv"],
        ["crossOrigin", "crossorigin"],
        ["accentHeight", "accent-height"],
        ["alignmentBaseline", "alignment-baseline"],
        ["arabicForm", "arabic-form"],
        ["baselineShift", "baseline-shift"],
        ["capHeight", "cap-height"],
        ["clipPath", "clip-path"],
        ["clipRule", "clip-rule"],
        ["colorInterpolation", "color-interpolation"],
        ["colorInterpolationFilters", "color-interpolation-filters"],
        ["colorProfile", "color-profile"],
        ["colorRendering", "color-rendering"],
        ["dominantBaseline", "dominant-baseline"],
        ["enableBackground", "enable-background"],
        ["fillOpacity", "fill-opacity"],
        ["fillRule", "fill-rule"],
        ["floodColor", "flood-color"],
        ["floodOpacity", "flood-opacity"],
        ["fontFamily", "font-family"],
        ["fontSize", "font-size"],
        ["fontSizeAdjust", "font-size-adjust"],
        ["fontStretch", "font-stretch"],
        ["fontStyle", "font-style"],
        ["fontVariant", "font-variant"],
        ["fontWeight", "font-weight"],
        ["glyphName", "glyph-name"],
        ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
        ["glyphOrientationVertical", "glyph-orientation-vertical"],
        ["horizAdvX", "horiz-adv-x"],
        ["horizOriginX", "horiz-origin-x"],
        ["imageRendering", "image-rendering"],
        ["letterSpacing", "letter-spacing"],
        ["lightingColor", "lighting-color"],
        ["markerEnd", "marker-end"],
        ["markerMid", "marker-mid"],
        ["markerStart", "marker-start"],
        ["overlinePosition", "overline-position"],
        ["overlineThickness", "overline-thickness"],
        ["paintOrder", "paint-order"],
        ["panose-1", "panose-1"],
        ["pointerEvents", "pointer-events"],
        ["renderingIntent", "rendering-intent"],
        ["shapeRendering", "shape-rendering"],
        ["stopColor", "stop-color"],
        ["stopOpacity", "stop-opacity"],
        ["strikethroughPosition", "strikethrough-position"],
        ["strikethroughThickness", "strikethrough-thickness"],
        ["strokeDasharray", "stroke-dasharray"],
        ["strokeDashoffset", "stroke-dashoffset"],
        ["strokeLinecap", "stroke-linecap"],
        ["strokeLinejoin", "stroke-linejoin"],
        ["strokeMiterlimit", "stroke-miterlimit"],
        ["strokeOpacity", "stroke-opacity"],
        ["strokeWidth", "stroke-width"],
        ["textAnchor", "text-anchor"],
        ["textDecoration", "text-decoration"],
        ["textRendering", "text-rendering"],
        ["transformOrigin", "transform-origin"],
        ["underlinePosition", "underline-position"],
        ["underlineThickness", "underline-thickness"],
        ["unicodeBidi", "unicode-bidi"],
        ["unicodeRange", "unicode-range"],
        ["unitsPerEm", "units-per-em"],
        ["vAlphabetic", "v-alphabetic"],
        ["vHanging", "v-hanging"],
        ["vIdeographic", "v-ideographic"],
        ["vMathematical", "v-mathematical"],
        ["vectorEffect", "vector-effect"],
        ["vertAdvY", "vert-adv-y"],
        ["vertOriginX", "vert-origin-x"],
        ["vertOriginY", "vert-origin-y"],
        ["wordSpacing", "word-spacing"],
        ["writingMode", "writing-mode"],
        ["xmlnsXlink", "xmlns:xlink"],
        ["xHeight", "x-height"],
      ]),
      gr =
        /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
    function ei(t) {
      return gr.test("" + t)
        ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')"
        : t;
    }
    function jn() {}
    var Ye = null;
    function ni(t) {
      return (
        (t = t.target || t.srcElement || window),
        t.correspondingUseElement && (t = t.correspondingUseElement),
        t.nodeType === 3 ? t.parentNode : t
      );
    }
    var Cl = null,
      Kn = null;
    function li(t) {
      var e = dt(t);
      if (e && (t = e.stateNode)) {
        var a = t[oe] || null;
        t: switch (((t = e.stateNode), e.type)) {
          case "input":
            if (
              (ki(
                t,
                a.value,
                a.defaultValue,
                a.defaultValue,
                a.checked,
                a.defaultChecked,
                a.type,
                a.name
              ),
              (e = a.name),
              a.type === "radio" && e != null)
            ) {
              for (a = t; a.parentNode; ) a = a.parentNode;
              for (
                a = a.querySelectorAll(
                  'input[name="' + un("" + e) + '"][type="radio"]'
                ),
                  e = 0;
                e < a.length;
                e++
              ) {
                var r = a[e];
                if (r !== t && r.form === t.form) {
                  var u = r[oe] || null;
                  if (!u) throw Error(s(90));
                  ki(
                    r,
                    u.value,
                    u.defaultValue,
                    u.defaultValue,
                    u.checked,
                    u.defaultChecked,
                    u.type,
                    u.name
                  );
                }
              }
              for (e = 0; e < a.length; e++)
                (r = a[e]), r.form === t.form && Bi(r);
            }
            break t;
          case "textarea":
            Ql(t, a.value, a.defaultValue);
            break t;
          case "select":
            (e = a.value), e != null && Zl(t, !!a.multiple, e, !1);
        }
      }
    }
    var Jl = !1;
    function ms(t, e, a) {
      if (Jl) return t(e, a);
      Jl = !0;
      try {
        var r = t(e);
        return r;
      } finally {
        if (
          ((Jl = !1),
          (Cl !== null || Kn !== null) &&
            (yu(), Cl && ((e = Cl), (t = Kn), (Kn = Cl = null), li(e), t)))
        )
          for (e = 0; e < t.length; e++) li(t[e]);
      }
    }
    function Pl(t, e) {
      var a = t.stateNode;
      if (a === null) return null;
      var r = a[oe] || null;
      if (r === null) return null;
      a = r[e];
      t: switch (e) {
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
          (r = !r.disabled) ||
            ((t = t.type),
            (r = !(
              t === "button" ||
              t === "input" ||
              t === "select" ||
              t === "textarea"
            ))),
            (t = !r);
          break t;
        default:
          t = !1;
      }
      if (t) return null;
      if (a && typeof a != "function") throw Error(s(231, e, typeof a));
      return a;
    }
    var Sn = !(
        typeof window > "u" ||
        typeof window.document > "u" ||
        typeof window.document.createElement > "u"
      ),
      ai = !1;
    if (Sn)
      try {
        var fn = {};
        Object.defineProperty(fn, "passive", {
          get: function () {
            ai = !0;
          },
        }),
          window.addEventListener("test", fn, fn),
          window.removeEventListener("test", fn, fn);
      } catch {
        ai = !1;
      }
    var Zn = null,
      ya = null,
      ii = null;
    function ps() {
      if (ii) return ii;
      var t,
        e = ya,
        a = e.length,
        r,
        u = "value" in Zn ? Zn.value : Zn.textContent,
        f = u.length;
      for (t = 0; t < a && e[t] === u[t]; t++);
      var y = a - t;
      for (r = 1; r <= y && e[a - r] === u[f - r]; r++);
      return (ii = u.slice(t, 1 < r ? 1 - r : void 0));
    }
    function p(t) {
      var e = t.keyCode;
      return (
        "charCode" in t
          ? ((t = t.charCode), t === 0 && e === 13 && (t = 13))
          : (t = e),
        t === 10 && (t = 13),
        32 <= t || t === 13 ? t : 0
      );
    }
    function x() {
      return !0;
    }
    function D() {
      return !1;
    }
    function X(t) {
      function e(a, r, u, f, y) {
        (this._reactName = a),
          (this._targetInst = u),
          (this.type = r),
          (this.nativeEvent = f),
          (this.target = y),
          (this.currentTarget = null);
        for (var S in t)
          t.hasOwnProperty(S) && ((a = t[S]), (this[S] = a ? a(f) : f[S]));
        return (
          (this.isDefaultPrevented = (
            f.defaultPrevented != null
              ? f.defaultPrevented
              : f.returnValue === !1
          )
            ? x
            : D),
          (this.isPropagationStopped = D),
          this
        );
      }
      return (
        T(e.prototype, {
          preventDefault: function () {
            this.defaultPrevented = !0;
            var a = this.nativeEvent;
            a &&
              (a.preventDefault
                ? a.preventDefault()
                : typeof a.returnValue != "unknown" && (a.returnValue = !1),
              (this.isDefaultPrevented = x));
          },
          stopPropagation: function () {
            var a = this.nativeEvent;
            a &&
              (a.stopPropagation
                ? a.stopPropagation()
                : typeof a.cancelBubble != "unknown" && (a.cancelBubble = !0),
              (this.isPropagationStopped = x));
          },
          persist: function () {},
          isPersistent: x,
        }),
        e
      );
    }
    var Ot = {
        eventPhase: 0,
        bubbles: 0,
        cancelable: 0,
        timeStamp: function (t) {
          return t.timeStamp || Date.now();
        },
        defaultPrevented: 0,
        isTrusted: 0,
      },
      vt = X(Ot),
      Ht = T({}, Ot, { view: 0, detail: 0 }),
      Zt = X(Ht),
      Te,
      Pt,
      Ce,
      Ve = T({}, Ht, {
        screenX: 0,
        screenY: 0,
        clientX: 0,
        clientY: 0,
        pageX: 0,
        pageY: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        getModifierState: Nc,
        button: 0,
        buttons: 0,
        relatedTarget: function (t) {
          return t.relatedTarget === void 0
            ? t.fromElement === t.srcElement
              ? t.toElement
              : t.fromElement
            : t.relatedTarget;
        },
        movementX: function (t) {
          return "movementX" in t
            ? t.movementX
            : (t !== Ce &&
                (Ce && t.type === "mousemove"
                  ? ((Te = t.screenX - Ce.screenX),
                    (Pt = t.screenY - Ce.screenY))
                  : (Pt = Te = 0),
                (Ce = t)),
              Te);
        },
        movementY: function (t) {
          return "movementY" in t ? t.movementY : Pt;
        },
      }),
      Oe = X(Ve),
      Je = T({}, Ve, { dataTransfer: 0 }),
      Xe = X(Je),
      Wl = T({}, Ht, { relatedTarget: 0 }),
      Qn = X(Wl),
      ba = T({}, Ot, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
      qo = X(ba),
      gs = T({}, Ot, {
        clipboardData: function (t) {
          return "clipboardData" in t ? t.clipboardData : window.clipboardData;
        },
      }),
      ys = X(gs),
      Zb = T({}, Ot, { data: 0 }),
      em = X(Zb),
      Qb = {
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
        MozPrintableKey: "Unidentified",
      },
      Jb = {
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
        224: "Meta",
      },
      Pb = {
        Alt: "altKey",
        Control: "ctrlKey",
        Meta: "metaKey",
        Shift: "shiftKey",
      };
    function Wb(t) {
      var e = this.nativeEvent;
      return e.getModifierState
        ? e.getModifierState(t)
        : (t = Pb[t])
        ? !!e[t]
        : !1;
    }
    function Nc() {
      return Wb;
    }
    var Fb = T({}, Ht, {
        key: function (t) {
          if (t.key) {
            var e = Qb[t.key] || t.key;
            if (e !== "Unidentified") return e;
          }
          return t.type === "keypress"
            ? ((t = p(t)), t === 13 ? "Enter" : String.fromCharCode(t))
            : t.type === "keydown" || t.type === "keyup"
            ? Jb[t.keyCode] || "Unidentified"
            : "";
        },
        code: 0,
        location: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        repeat: 0,
        locale: 0,
        getModifierState: Nc,
        charCode: function (t) {
          return t.type === "keypress" ? p(t) : 0;
        },
        keyCode: function (t) {
          return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
        },
        which: function (t) {
          return t.type === "keypress"
            ? p(t)
            : t.type === "keydown" || t.type === "keyup"
            ? t.keyCode
            : 0;
        },
      }),
      tv = X(Fb),
      ev = T({}, Ve, {
        pointerId: 0,
        width: 0,
        height: 0,
        pressure: 0,
        tangentialPressure: 0,
        tiltX: 0,
        tiltY: 0,
        twist: 0,
        pointerType: 0,
        isPrimary: 0,
      }),
      nm = X(ev),
      nv = T({}, Ht, {
        touches: 0,
        targetTouches: 0,
        changedTouches: 0,
        altKey: 0,
        metaKey: 0,
        ctrlKey: 0,
        shiftKey: 0,
        getModifierState: Nc,
      }),
      lv = X(nv),
      av = T({}, Ot, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
      iv = X(av),
      sv = T({}, Ve, {
        deltaX: function (t) {
          return "deltaX" in t
            ? t.deltaX
            : "wheelDeltaX" in t
            ? -t.wheelDeltaX
            : 0;
        },
        deltaY: function (t) {
          return "deltaY" in t
            ? t.deltaY
            : "wheelDeltaY" in t
            ? -t.wheelDeltaY
            : "wheelDelta" in t
            ? -t.wheelDelta
            : 0;
        },
        deltaZ: 0,
        deltaMode: 0,
      }),
      rv = X(sv),
      ov = T({}, Ot, { newState: 0, oldState: 0 }),
      uv = X(ov),
      cv = [9, 13, 27, 32],
      _c = Sn && "CompositionEvent" in window,
      yr = null;
    Sn && "documentMode" in document && (yr = document.documentMode);
    var fv = Sn && "TextEvent" in window && !yr,
      lm = Sn && (!_c || (yr && 8 < yr && 11 >= yr)),
      am = " ",
      im = !1;
    function sm(t, e) {
      switch (t) {
        case "keyup":
          return cv.indexOf(e.keyCode) !== -1;
        case "keydown":
          return e.keyCode !== 229;
        case "keypress":
        case "mousedown":
        case "focusout":
          return !0;
        default:
          return !1;
      }
    }
    function rm(t) {
      return (
        (t = t.detail), typeof t == "object" && "data" in t ? t.data : null
      );
    }
    var bs = !1;
    function dv(t, e) {
      switch (t) {
        case "compositionend":
          return rm(e);
        case "keypress":
          return e.which !== 32 ? null : ((im = !0), am);
        case "textInput":
          return (t = e.data), t === am && im ? null : t;
        default:
          return null;
      }
    }
    function hv(t, e) {
      if (bs)
        return t === "compositionend" || (!_c && sm(t, e))
          ? ((t = ps()), (ii = ya = Zn = null), (bs = !1), t)
          : null;
      switch (t) {
        case "paste":
          return null;
        case "keypress":
          if (
            !(e.ctrlKey || e.altKey || e.metaKey) ||
            (e.ctrlKey && e.altKey)
          ) {
            if (e.char && 1 < e.char.length) return e.char;
            if (e.which) return String.fromCharCode(e.which);
          }
          return null;
        case "compositionend":
          return lm && e.locale !== "ko" ? null : e.data;
        default:
          return null;
      }
    }
    var mv = {
      color: !0,
      date: !0,
      datetime: !0,
      "datetime-local": !0,
      email: !0,
      month: !0,
      number: !0,
      password: !0,
      range: !0,
      search: !0,
      tel: !0,
      text: !0,
      time: !0,
      url: !0,
      week: !0,
    };
    function om(t) {
      var e = t && t.nodeName && t.nodeName.toLowerCase();
      return e === "input" ? !!mv[t.type] : e === "textarea";
    }
    function um(t, e, a, r) {
      Cl ? (Kn ? Kn.push(r) : (Kn = [r])) : (Cl = r),
        (e = Au(e, "onChange")),
        0 < e.length &&
          ((a = new vt("onChange", "change", null, a, r)),
          t.push({ event: a, listeners: e }));
    }
    var br = null,
      vr = null;
    function pv(t) {
      Vg(t, 0);
    }
    function Uo(t) {
      var e = Jt(t);
      if (Bi(e)) return t;
    }
    function cm(t, e) {
      if (t === "change") return e;
    }
    var fm = !1;
    if (Sn) {
      var wc;
      if (Sn) {
        var Cc = "oninput" in document;
        if (!Cc) {
          var dm = document.createElement("div");
          dm.setAttribute("oninput", "return;"),
            (Cc = typeof dm.oninput == "function");
        }
        wc = Cc;
      } else wc = !1;
      fm = wc && (!document.documentMode || 9 < document.documentMode);
    }
    function hm() {
      br && (br.detachEvent("onpropertychange", mm), (vr = br = null));
    }
    function mm(t) {
      if (t.propertyName === "value" && Uo(vr)) {
        var e = [];
        um(e, vr, t, ni(t)), ms(pv, e);
      }
    }
    function gv(t, e, a) {
      t === "focusin"
        ? (hm(), (br = e), (vr = a), br.attachEvent("onpropertychange", mm))
        : t === "focusout" && hm();
    }
    function yv(t) {
      if (t === "selectionchange" || t === "keyup" || t === "keydown")
        return Uo(vr);
    }
    function bv(t, e) {
      if (t === "click") return Uo(e);
    }
    function vv(t, e) {
      if (t === "input" || t === "change") return Uo(e);
    }
    function Sv(t, e) {
      return (t === e && (t !== 0 || 1 / t === 1 / e)) || (t !== t && e !== e);
    }
    var Jn = typeof Object.is == "function" ? Object.is : Sv;
    function Sr(t, e) {
      if (Jn(t, e)) return !0;
      if (
        typeof t != "object" ||
        t === null ||
        typeof e != "object" ||
        e === null
      )
        return !1;
      var a = Object.keys(t),
        r = Object.keys(e);
      if (a.length !== r.length) return !1;
      for (r = 0; r < a.length; r++) {
        var u = a[r];
        if (!sl.call(e, u) || !Jn(t[u], e[u])) return !1;
      }
      return !0;
    }
    function pm(t) {
      for (; t && t.firstChild; ) t = t.firstChild;
      return t;
    }
    function gm(t, e) {
      var a = pm(t);
      t = 0;
      for (var r; a; ) {
        if (a.nodeType === 3) {
          if (((r = t + a.textContent.length), t <= e && r >= e))
            return { node: a, offset: e - t };
          t = r;
        }
        t: {
          for (; a; ) {
            if (a.nextSibling) {
              a = a.nextSibling;
              break t;
            }
            a = a.parentNode;
          }
          a = void 0;
        }
        a = pm(a);
      }
    }
    function ym(t, e) {
      return t && e
        ? t === e
          ? !0
          : t && t.nodeType === 3
          ? !1
          : e && e.nodeType === 3
          ? ym(t, e.parentNode)
          : "contains" in t
          ? t.contains(e)
          : t.compareDocumentPosition
          ? !!(t.compareDocumentPosition(e) & 16)
          : !1
        : !1;
    }
    function bm(t) {
      t =
        t != null &&
        t.ownerDocument != null &&
        t.ownerDocument.defaultView != null
          ? t.ownerDocument.defaultView
          : window;
      for (var e = Fa(t.document); e instanceof t.HTMLIFrameElement; ) {
        try {
          var a = typeof e.contentWindow.location.href == "string";
        } catch {
          a = !1;
        }
        if (a) t = e.contentWindow;
        else break;
        e = Fa(t.document);
      }
      return e;
    }
    function Oc(t) {
      var e = t && t.nodeName && t.nodeName.toLowerCase();
      return (
        e &&
        ((e === "input" &&
          (t.type === "text" ||
            t.type === "search" ||
            t.type === "tel" ||
            t.type === "url" ||
            t.type === "password")) ||
          e === "textarea" ||
          t.contentEditable === "true")
      );
    }
    var Ev = Sn && "documentMode" in document && 11 >= document.documentMode,
      vs = null,
      Lc = null,
      Er = null,
      Rc = !1;
    function vm(t, e, a) {
      var r =
        a.window === a ? a.document : a.nodeType === 9 ? a : a.ownerDocument;
      Rc ||
        vs == null ||
        vs !== Fa(r) ||
        ((r = vs),
        "selectionStart" in r && Oc(r)
          ? (r = { start: r.selectionStart, end: r.selectionEnd })
          : ((r = (
              (r.ownerDocument && r.ownerDocument.defaultView) ||
              window
            ).getSelection()),
            (r = {
              anchorNode: r.anchorNode,
              anchorOffset: r.anchorOffset,
              focusNode: r.focusNode,
              focusOffset: r.focusOffset,
            })),
        (Er && Sr(Er, r)) ||
          ((Er = r),
          (r = Au(Lc, "onSelect")),
          0 < r.length &&
            ((e = new vt("onSelect", "select", null, e, a)),
            t.push({ event: e, listeners: r }),
            (e.target = vs))));
    }
    function Gi(t, e) {
      var a = {};
      return (
        (a[t.toLowerCase()] = e.toLowerCase()),
        (a["Webkit" + t] = "webkit" + e),
        (a["Moz" + t] = "moz" + e),
        a
      );
    }
    var Ss = {
        animationend: Gi("Animation", "AnimationEnd"),
        animationiteration: Gi("Animation", "AnimationIteration"),
        animationstart: Gi("Animation", "AnimationStart"),
        transitionrun: Gi("Transition", "TransitionRun"),
        transitionstart: Gi("Transition", "TransitionStart"),
        transitioncancel: Gi("Transition", "TransitionCancel"),
        transitionend: Gi("Transition", "TransitionEnd"),
      },
      jc = {},
      Sm = {};
    Sn &&
      ((Sm = document.createElement("div").style),
      "AnimationEvent" in window ||
        (delete Ss.animationend.animation,
        delete Ss.animationiteration.animation,
        delete Ss.animationstart.animation),
      "TransitionEvent" in window || delete Ss.transitionend.transition);
    function $i(t) {
      if (jc[t]) return jc[t];
      if (!Ss[t]) return t;
      var e = Ss[t],
        a;
      for (a in e) if (e.hasOwnProperty(a) && a in Sm) return (jc[t] = e[a]);
      return t;
    }
    var Em = $i("animationend"),
      xm = $i("animationiteration"),
      Tm = $i("animationstart"),
      xv = $i("transitionrun"),
      Tv = $i("transitionstart"),
      Av = $i("transitioncancel"),
      Am = $i("transitionend"),
      Nm = new Map(),
      Dc =
        "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
          " "
        );
    Dc.push("scrollEnd");
    function Ol(t, e) {
      Nm.set(t, e), Ge(e, [t]);
    }
    var zo =
        typeof reportError == "function"
          ? reportError
          : function (t) {
              if (
                typeof window == "object" &&
                typeof window.ErrorEvent == "function"
              ) {
                var e = new window.ErrorEvent("error", {
                  bubbles: !0,
                  cancelable: !0,
                  message:
                    typeof t == "object" &&
                    t !== null &&
                    typeof t.message == "string"
                      ? String(t.message)
                      : String(t),
                  error: t,
                });
                if (!window.dispatchEvent(e)) return;
              } else if (
                typeof process == "object" &&
                typeof process.emit == "function"
              ) {
                process.emit("uncaughtException", t);
                return;
              }
              console.error(t);
            },
      ul = [],
      Es = 0,
      Mc = 0;
    function Bo() {
      for (var t = Es, e = (Mc = Es = 0); e < t; ) {
        var a = ul[e];
        ul[e++] = null;
        var r = ul[e];
        ul[e++] = null;
        var u = ul[e];
        ul[e++] = null;
        var f = ul[e];
        if (((ul[e++] = null), r !== null && u !== null)) {
          var y = r.pending;
          y === null ? (u.next = u) : ((u.next = y.next), (y.next = u)),
            (r.pending = u);
        }
        f !== 0 && _m(a, u, f);
      }
    }
    function ko(t, e, a, r) {
      (ul[Es++] = t),
        (ul[Es++] = e),
        (ul[Es++] = a),
        (ul[Es++] = r),
        (Mc |= r),
        (t.lanes |= r),
        (t = t.alternate),
        t !== null && (t.lanes |= r);
    }
    function qc(t, e, a, r) {
      return ko(t, e, a, r), Ho(t);
    }
    function Yi(t, e) {
      return ko(t, null, null, e), Ho(t);
    }
    function _m(t, e, a) {
      t.lanes |= a;
      var r = t.alternate;
      r !== null && (r.lanes |= a);
      for (var u = !1, f = t.return; f !== null; )
        (f.childLanes |= a),
          (r = f.alternate),
          r !== null && (r.childLanes |= a),
          f.tag === 22 &&
            ((t = f.stateNode), t === null || t._visibility & 1 || (u = !0)),
          (t = f),
          (f = f.return);
      return t.tag === 3
        ? ((f = t.stateNode),
          u &&
            e !== null &&
            ((u = 31 - ye(a)),
            (t = f.hiddenUpdates),
            (r = t[u]),
            r === null ? (t[u] = [e]) : r.push(e),
            (e.lane = a | 536870912)),
          f)
        : null;
    }
    function Ho(t) {
      if (50 < $r) throw (($r = 0), (Vf = null), Error(s(185)));
      for (var e = t.return; e !== null; ) (t = e), (e = t.return);
      return t.tag === 3 ? t.stateNode : null;
    }
    var xs = {};
    function Nv(t, e, a, r) {
      (this.tag = t),
        (this.key = a),
        (this.sibling =
          this.child =
          this.return =
          this.stateNode =
          this.type =
          this.elementType =
            null),
        (this.index = 0),
        (this.refCleanup = this.ref = null),
        (this.pendingProps = e),
        (this.dependencies =
          this.memoizedState =
          this.updateQueue =
          this.memoizedProps =
            null),
        (this.mode = r),
        (this.subtreeFlags = this.flags = 0),
        (this.deletions = null),
        (this.childLanes = this.lanes = 0),
        (this.alternate = null);
    }
    function Pn(t, e, a, r) {
      return new Nv(t, e, a, r);
    }
    function Uc(t) {
      return (t = t.prototype), !(!t || !t.isReactComponent);
    }
    function va(t, e) {
      var a = t.alternate;
      return (
        a === null
          ? ((a = Pn(t.tag, e, t.key, t.mode)),
            (a.elementType = t.elementType),
            (a.type = t.type),
            (a.stateNode = t.stateNode),
            (a.alternate = t),
            (t.alternate = a))
          : ((a.pendingProps = e),
            (a.type = t.type),
            (a.flags = 0),
            (a.subtreeFlags = 0),
            (a.deletions = null)),
        (a.flags = t.flags & 65011712),
        (a.childLanes = t.childLanes),
        (a.lanes = t.lanes),
        (a.child = t.child),
        (a.memoizedProps = t.memoizedProps),
        (a.memoizedState = t.memoizedState),
        (a.updateQueue = t.updateQueue),
        (e = t.dependencies),
        (a.dependencies =
          e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }),
        (a.sibling = t.sibling),
        (a.index = t.index),
        (a.ref = t.ref),
        (a.refCleanup = t.refCleanup),
        a
      );
    }
    function wm(t, e) {
      t.flags &= 65011714;
      var a = t.alternate;
      return (
        a === null
          ? ((t.childLanes = 0),
            (t.lanes = e),
            (t.child = null),
            (t.subtreeFlags = 0),
            (t.memoizedProps = null),
            (t.memoizedState = null),
            (t.updateQueue = null),
            (t.dependencies = null),
            (t.stateNode = null))
          : ((t.childLanes = a.childLanes),
            (t.lanes = a.lanes),
            (t.child = a.child),
            (t.subtreeFlags = 0),
            (t.deletions = null),
            (t.memoizedProps = a.memoizedProps),
            (t.memoizedState = a.memoizedState),
            (t.updateQueue = a.updateQueue),
            (t.type = a.type),
            (e = a.dependencies),
            (t.dependencies =
              e === null
                ? null
                : { lanes: e.lanes, firstContext: e.firstContext })),
        t
      );
    }
    function Io(t, e, a, r, u, f) {
      var y = 0;
      if (((r = t), typeof t == "function")) Uc(t) && (y = 1);
      else if (typeof t == "string")
        y = LS(t, a, it.current)
          ? 26
          : t === "html" || t === "head" || t === "body"
          ? 27
          : 5;
      else
        t: switch (t) {
          case ot:
            return (
              (t = Pn(31, a, e, u)), (t.elementType = ot), (t.lanes = f), t
            );
          case j:
            return Vi(a.children, u, f, e);
          case A:
            (y = 8), (u |= 24);
            break;
          case _:
            return (
              (t = Pn(12, a, e, u | 2)), (t.elementType = _), (t.lanes = f), t
            );
          case ct:
            return (
              (t = Pn(13, a, e, u)), (t.elementType = ct), (t.lanes = f), t
            );
          case wt:
            return (
              (t = Pn(19, a, e, u)), (t.elementType = wt), (t.lanes = f), t
            );
          default:
            if (typeof t == "object" && t !== null)
              switch (t.$$typeof) {
                case V:
                  y = 10;
                  break t;
                case B:
                  y = 9;
                  break t;
                case at:
                  y = 11;
                  break t;
                case lt:
                  y = 14;
                  break t;
                case Rt:
                  (y = 16), (r = null);
                  break t;
              }
            (y = 29),
              (a = Error(s(130, t === null ? "null" : typeof t, ""))),
              (r = null);
        }
      return (
        (e = Pn(y, a, e, u)),
        (e.elementType = t),
        (e.type = r),
        (e.lanes = f),
        e
      );
    }
    function Vi(t, e, a, r) {
      return (t = Pn(7, t, r, e)), (t.lanes = a), t;
    }
    function zc(t, e, a) {
      return (t = Pn(6, t, null, e)), (t.lanes = a), t;
    }
    function Cm(t) {
      var e = Pn(18, null, null, 0);
      return (e.stateNode = t), e;
    }
    function Bc(t, e, a) {
      return (
        (e = Pn(4, t.children !== null ? t.children : [], t.key, e)),
        (e.lanes = a),
        (e.stateNode = {
          containerInfo: t.containerInfo,
          pendingChildren: null,
          implementation: t.implementation,
        }),
        e
      );
    }
    var Om = new WeakMap();
    function cl(t, e) {
      if (typeof t == "object" && t !== null) {
        var a = Om.get(t);
        return a !== void 0
          ? a
          : ((e = { value: t, source: e, stack: kn(e) }), Om.set(t, e), e);
      }
      return { value: t, source: e, stack: kn(e) };
    }
    var Ts = [],
      As = 0,
      Go = null,
      xr = 0,
      fl = [],
      dl = 0,
      si = null,
      Fl = 1,
      ta = "";
    function Sa(t, e) {
      (Ts[As++] = xr), (Ts[As++] = Go), (Go = t), (xr = e);
    }
    function Lm(t, e, a) {
      (fl[dl++] = Fl), (fl[dl++] = ta), (fl[dl++] = si), (si = t);
      var r = Fl;
      t = ta;
      var u = 32 - ye(r) - 1;
      (r &= ~(1 << u)), (a += 1);
      var f = 32 - ye(e) + u;
      if (30 < f) {
        var y = u - (u % 5);
        (f = (r & ((1 << y) - 1)).toString(32)),
          (r >>= y),
          (u -= y),
          (Fl = (1 << (32 - ye(e) + u)) | (a << u) | r),
          (ta = f + t);
      } else (Fl = (1 << f) | (a << u) | r), (ta = t);
    }
    function kc(t) {
      t.return !== null && (Sa(t, 1), Lm(t, 1, 0));
    }
    function Hc(t) {
      for (; t === Go; )
        (Go = Ts[--As]), (Ts[As] = null), (xr = Ts[--As]), (Ts[As] = null);
      for (; t === si; )
        (si = fl[--dl]),
          (fl[dl] = null),
          (ta = fl[--dl]),
          (fl[dl] = null),
          (Fl = fl[--dl]),
          (fl[dl] = null);
    }
    function Rm(t, e) {
      (fl[dl++] = Fl),
        (fl[dl++] = ta),
        (fl[dl++] = si),
        (Fl = e.id),
        (ta = e.overflow),
        (si = t);
    }
    var en = null,
      be = null,
      Qt = !1,
      ri = null,
      hl = !1,
      Ic = Error(s(519));
    function oi(t) {
      var e = Error(
        s(
          418,
          1 < arguments.length && arguments[1] !== void 0 && arguments[1]
            ? "text"
            : "HTML",
          ""
        )
      );
      throw (Tr(cl(e, t)), Ic);
    }
    function jm(t) {
      var e = t.stateNode,
        a = t.type,
        r = t.memoizedProps;
      switch (((e[xe] = t), (e[oe] = r), a)) {
        case "dialog":
          $t("cancel", e), $t("close", e);
          break;
        case "iframe":
        case "object":
        case "embed":
          $t("load", e);
          break;
        case "video":
        case "audio":
          for (a = 0; a < Vr.length; a++) $t(Vr[a], e);
          break;
        case "source":
          $t("error", e);
          break;
        case "img":
        case "image":
        case "link":
          $t("error", e), $t("load", e);
          break;
        case "details":
          $t("toggle", e);
          break;
        case "input":
          $t("invalid", e),
            ti(
              e,
              r.value,
              r.defaultValue,
              r.checked,
              r.defaultChecked,
              r.type,
              r.name,
              !0
            );
          break;
        case "select":
          $t("invalid", e);
          break;
        case "textarea":
          $t("invalid", e), Rn(e, r.value, r.defaultValue, r.children);
      }
      (a = r.children),
        (typeof a != "string" &&
          typeof a != "number" &&
          typeof a != "bigint") ||
        e.textContent === "" + a ||
        r.suppressHydrationWarning === !0 ||
        Qg(e.textContent, a)
          ? (r.popover != null && ($t("beforetoggle", e), $t("toggle", e)),
            r.onScroll != null && $t("scroll", e),
            r.onScrollEnd != null && $t("scrollend", e),
            r.onClick != null && (e.onclick = jn),
            (e = !0))
          : (e = !1),
        e || oi(t, !0);
    }
    function Dm(t) {
      for (en = t.return; en; )
        switch (en.tag) {
          case 5:
          case 31:
          case 13:
            hl = !1;
            return;
          case 27:
          case 3:
            hl = !0;
            return;
          default:
            en = en.return;
        }
    }
    function Ns(t) {
      if (t !== en) return !1;
      if (!Qt) return Dm(t), (Qt = !0), !1;
      var e = t.tag,
        a;
      if (
        ((a = e !== 3 && e !== 27) &&
          ((a = e === 5) &&
            ((a = t.type),
            (a =
              !(a !== "form" && a !== "button") ||
              sd(t.type, t.memoizedProps))),
          (a = !a)),
        a && be && oi(t),
        Dm(t),
        e === 13)
      ) {
        if (((t = t.memoizedState), (t = t !== null ? t.dehydrated : null), !t))
          throw Error(s(317));
        be = a0(t);
      } else if (e === 31) {
        if (((t = t.memoizedState), (t = t !== null ? t.dehydrated : null), !t))
          throw Error(s(317));
        be = a0(t);
      } else
        e === 27
          ? ((e = be),
            xi(t.type) ? ((t = fd), (fd = null), (be = t)) : (be = e))
          : (be = en ? pl(t.stateNode.nextSibling) : null);
      return !0;
    }
    function Xi() {
      (be = en = null), (Qt = !1);
    }
    function Gc() {
      var t = ri;
      return (
        t !== null &&
          (Un === null ? (Un = t) : Un.push.apply(Un, t), (ri = null)),
        t
      );
    }
    function Tr(t) {
      ri === null ? (ri = [t]) : ri.push(t);
    }
    var $c = w(null),
      Ki = null,
      Ea = null;
    function ui(t, e, a) {
      Z($c, e._currentValue), (e._currentValue = a);
    }
    function xa(t) {
      (t._currentValue = $c.current), H($c);
    }
    function Yc(t, e, a) {
      for (; t !== null; ) {
        var r = t.alternate;
        if (
          ((t.childLanes & e) !== e
            ? ((t.childLanes |= e), r !== null && (r.childLanes |= e))
            : r !== null && (r.childLanes & e) !== e && (r.childLanes |= e),
          t === a)
        )
          break;
        t = t.return;
      }
    }
    function Vc(t, e, a, r) {
      var u = t.child;
      for (u !== null && (u.return = t); u !== null; ) {
        var f = u.dependencies;
        if (f !== null) {
          var y = u.child;
          f = f.firstContext;
          t: for (; f !== null; ) {
            var S = f;
            f = u;
            for (var L = 0; L < e.length; L++)
              if (S.context === e[L]) {
                (f.lanes |= a),
                  (S = f.alternate),
                  S !== null && (S.lanes |= a),
                  Yc(f.return, a, t),
                  r || (y = null);
                break t;
              }
            f = S.next;
          }
        } else if (u.tag === 18) {
          if (((y = u.return), y === null)) throw Error(s(341));
          (y.lanes |= a),
            (f = y.alternate),
            f !== null && (f.lanes |= a),
            Yc(y, a, t),
            (y = null);
        } else y = u.child;
        if (y !== null) y.return = u;
        else
          for (y = u; y !== null; ) {
            if (y === t) {
              y = null;
              break;
            }
            if (((u = y.sibling), u !== null)) {
              (u.return = y.return), (y = u);
              break;
            }
            y = y.return;
          }
        u = y;
      }
    }
    function _s(t, e, a, r) {
      t = null;
      for (var u = e, f = !1; u !== null; ) {
        if (!f) {
          if ((u.flags & 524288) !== 0) f = !0;
          else if ((u.flags & 262144) !== 0) break;
        }
        if (u.tag === 10) {
          var y = u.alternate;
          if (y === null) throw Error(s(387));
          if (((y = y.memoizedProps), y !== null)) {
            var S = u.type;
            Jn(u.pendingProps.value, y.value) ||
              (t !== null ? t.push(S) : (t = [S]));
          }
        } else if (u === Tt.current) {
          if (((y = u.alternate), y === null)) throw Error(s(387));
          y.memoizedState.memoizedState !== u.memoizedState.memoizedState &&
            (t !== null ? t.push(Jr) : (t = [Jr]));
        }
        u = u.return;
      }
      t !== null && Vc(e, t, a, r), (e.flags |= 262144);
    }
    function $o(t) {
      for (t = t.firstContext; t !== null; ) {
        if (!Jn(t.context._currentValue, t.memoizedValue)) return !0;
        t = t.next;
      }
      return !1;
    }
    function Zi(t) {
      (Ki = t),
        (Ea = null),
        (t = t.dependencies),
        t !== null && (t.firstContext = null);
    }
    function nn(t) {
      return Mm(Ki, t);
    }
    function Yo(t, e) {
      return Ki === null && Zi(t), Mm(t, e);
    }
    function Mm(t, e) {
      var a = e._currentValue;
      if (((e = { context: e, memoizedValue: a, next: null }), Ea === null)) {
        if (t === null) throw Error(s(308));
        (Ea = e),
          (t.dependencies = { lanes: 0, firstContext: e }),
          (t.flags |= 524288);
      } else Ea = Ea.next = e;
      return a;
    }
    var _v =
        typeof AbortController < "u"
          ? AbortController
          : function () {
              var t = [],
                e = (this.signal = {
                  aborted: !1,
                  addEventListener: function (a, r) {
                    t.push(r);
                  },
                });
              this.abort = function () {
                (e.aborted = !0),
                  t.forEach(function (a) {
                    return a();
                  });
              };
            },
      wv = i.unstable_scheduleCallback,
      Cv = i.unstable_NormalPriority,
      qe = {
        $$typeof: V,
        Consumer: null,
        Provider: null,
        _currentValue: null,
        _currentValue2: null,
        _threadCount: 0,
      };
    function Xc() {
      return { controller: new _v(), data: new Map(), refCount: 0 };
    }
    function Ar(t) {
      t.refCount--,
        t.refCount === 0 &&
          wv(Cv, function () {
            t.controller.abort();
          });
    }
    var Nr = null,
      Kc = 0,
      ws = 0,
      Cs = null;
    function Ov(t, e) {
      if (Nr === null) {
        var a = (Nr = []);
        (Kc = 0),
          (ws = Pf()),
          (Cs = {
            status: "pending",
            value: void 0,
            then: function (r) {
              a.push(r);
            },
          });
      }
      return Kc++, e.then(qm, qm), e;
    }
    function qm() {
      if (--Kc === 0 && Nr !== null) {
        Cs !== null && (Cs.status = "fulfilled");
        var t = Nr;
        (Nr = null), (ws = 0), (Cs = null);
        for (var e = 0; e < t.length; e++) (0, t[e])();
      }
    }
    function Lv(t, e) {
      var a = [],
        r = {
          status: "pending",
          value: null,
          reason: null,
          then: function (u) {
            a.push(u);
          },
        };
      return (
        t.then(
          function () {
            (r.status = "fulfilled"), (r.value = e);
            for (var u = 0; u < a.length; u++) (0, a[u])(e);
          },
          function (u) {
            for (r.status = "rejected", r.reason = u, u = 0; u < a.length; u++)
              (0, a[u])(void 0);
          }
        ),
        r
      );
    }
    var Um = R.S;
    R.S = function (t, e) {
      (vg = re()),
        typeof e == "object" &&
          e !== null &&
          typeof e.then == "function" &&
          Ov(t, e),
        Um !== null && Um(t, e);
    };
    var Qi = w(null);
    function Zc() {
      var t = Qi.current;
      return t !== null ? t : he.pooledCache;
    }
    function Vo(t, e) {
      e === null ? Z(Qi, Qi.current) : Z(Qi, e.pool);
    }
    function zm() {
      var t = Zc();
      return t === null ? null : { parent: qe._currentValue, pool: t };
    }
    var Os = Error(s(460)),
      Qc = Error(s(474)),
      Xo = Error(s(542)),
      Ko = { then: function () {} };
    function Bm(t) {
      return (t = t.status), t === "fulfilled" || t === "rejected";
    }
    function km(t, e, a) {
      switch (
        ((a = t[a]),
        a === void 0 ? t.push(e) : a !== e && (e.then(jn, jn), (e = a)),
        e.status)
      ) {
        case "fulfilled":
          return e.value;
        case "rejected":
          throw ((t = e.reason), Im(t), t);
        default:
          if (typeof e.status == "string") e.then(jn, jn);
          else {
            if (((t = he), t !== null && 100 < t.shellSuspendCounter))
              throw Error(s(482));
            (t = e),
              (t.status = "pending"),
              t.then(
                function (r) {
                  if (e.status === "pending") {
                    var u = e;
                    (u.status = "fulfilled"), (u.value = r);
                  }
                },
                function (r) {
                  if (e.status === "pending") {
                    var u = e;
                    (u.status = "rejected"), (u.reason = r);
                  }
                }
              );
          }
          switch (e.status) {
            case "fulfilled":
              return e.value;
            case "rejected":
              throw ((t = e.reason), Im(t), t);
          }
          throw ((Pi = e), Os);
      }
    }
    function Ji(t) {
      try {
        var e = t._init;
        return e(t._payload);
      } catch (a) {
        throw a !== null && typeof a == "object" && typeof a.then == "function"
          ? ((Pi = a), Os)
          : a;
      }
    }
    var Pi = null;
    function Hm() {
      if (Pi === null) throw Error(s(459));
      var t = Pi;
      return (Pi = null), t;
    }
    function Im(t) {
      if (t === Os || t === Xo) throw Error(s(483));
    }
    var Ls = null,
      _r = 0;
    function Zo(t) {
      var e = _r;
      return (_r += 1), Ls === null && (Ls = []), km(Ls, t, e);
    }
    function wr(t, e) {
      (e = e.props.ref), (t.ref = e !== void 0 ? e : null);
    }
    function Qo(t, e) {
      throw e.$$typeof === E
        ? Error(s(525))
        : ((t = Object.prototype.toString.call(e)),
          Error(
            s(
              31,
              t === "[object Object]"
                ? "object with keys {" + Object.keys(e).join(", ") + "}"
                : t
            )
          ));
    }
    function Gm(t) {
      function e(z, U) {
        if (t) {
          var I = z.deletions;
          I === null ? ((z.deletions = [U]), (z.flags |= 16)) : I.push(U);
        }
      }
      function a(z, U) {
        if (!t) return null;
        for (; U !== null; ) e(z, U), (U = U.sibling);
        return null;
      }
      function r(z) {
        for (var U = new Map(); z !== null; )
          z.key !== null ? U.set(z.key, z) : U.set(z.index, z), (z = z.sibling);
        return U;
      }
      function u(z, U) {
        return (z = va(z, U)), (z.index = 0), (z.sibling = null), z;
      }
      function f(z, U, I) {
        return (
          (z.index = I),
          t
            ? ((I = z.alternate),
              I !== null
                ? ((I = I.index), I < U ? ((z.flags |= 67108866), U) : I)
                : ((z.flags |= 67108866), U))
            : ((z.flags |= 1048576), U)
        );
      }
      function y(z) {
        return t && z.alternate === null && (z.flags |= 67108866), z;
      }
      function S(z, U, I, J) {
        return U === null || U.tag !== 6
          ? ((U = zc(I, z.mode, J)), (U.return = z), U)
          : ((U = u(U, I)), (U.return = z), U);
      }
      function L(z, U, I, J) {
        var _t = I.type;
        return _t === j
          ? Q(z, U, I.props.children, J, I.key)
          : U !== null &&
            (U.elementType === _t ||
              (typeof _t == "object" &&
                _t !== null &&
                _t.$$typeof === Rt &&
                Ji(_t) === U.type))
          ? ((U = u(U, I.props)), wr(U, I), (U.return = z), U)
          : ((U = Io(I.type, I.key, I.props, null, z.mode, J)),
            wr(U, I),
            (U.return = z),
            U);
      }
      function G(z, U, I, J) {
        return U === null ||
          U.tag !== 4 ||
          U.stateNode.containerInfo !== I.containerInfo ||
          U.stateNode.implementation !== I.implementation
          ? ((U = Bc(I, z.mode, J)), (U.return = z), U)
          : ((U = u(U, I.children || [])), (U.return = z), U);
      }
      function Q(z, U, I, J, _t) {
        return U === null || U.tag !== 7
          ? ((U = Vi(I, z.mode, J, _t)), (U.return = z), U)
          : ((U = u(U, I)), (U.return = z), U);
      }
      function W(z, U, I) {
        if (
          (typeof U == "string" && U !== "") ||
          typeof U == "number" ||
          typeof U == "bigint"
        )
          return (U = zc("" + U, z.mode, I)), (U.return = z), U;
        if (typeof U == "object" && U !== null) {
          switch (U.$$typeof) {
            case N:
              return (
                (I = Io(U.type, U.key, U.props, null, z.mode, I)),
                wr(I, U),
                (I.return = z),
                I
              );
            case O:
              return (U = Bc(U, z.mode, I)), (U.return = z), U;
            case Rt:
              return (U = Ji(U)), W(z, U, I);
          }
          if (rt(U) || et(U))
            return (U = Vi(U, z.mode, I, null)), (U.return = z), U;
          if (typeof U.then == "function") return W(z, Zo(U), I);
          if (U.$$typeof === V) return W(z, Yo(z, U), I);
          Qo(z, U);
        }
        return null;
      }
      function Y(z, U, I, J) {
        var _t = U !== null ? U.key : null;
        if (
          (typeof I == "string" && I !== "") ||
          typeof I == "number" ||
          typeof I == "bigint"
        )
          return _t !== null ? null : S(z, U, "" + I, J);
        if (typeof I == "object" && I !== null) {
          switch (I.$$typeof) {
            case N:
              return I.key === _t ? L(z, U, I, J) : null;
            case O:
              return I.key === _t ? G(z, U, I, J) : null;
            case Rt:
              return (I = Ji(I)), Y(z, U, I, J);
          }
          if (rt(I) || et(I)) return _t !== null ? null : Q(z, U, I, J, null);
          if (typeof I.then == "function") return Y(z, U, Zo(I), J);
          if (I.$$typeof === V) return Y(z, U, Yo(z, I), J);
          Qo(z, I);
        }
        return null;
      }
      function K(z, U, I, J, _t) {
        if (
          (typeof J == "string" && J !== "") ||
          typeof J == "number" ||
          typeof J == "bigint"
        )
          return (z = z.get(I) || null), S(U, z, "" + J, _t);
        if (typeof J == "object" && J !== null) {
          switch (J.$$typeof) {
            case N:
              return (
                (z = z.get(J.key === null ? I : J.key) || null), L(U, z, J, _t)
              );
            case O:
              return (
                (z = z.get(J.key === null ? I : J.key) || null), G(U, z, J, _t)
              );
            case Rt:
              return (J = Ji(J)), K(z, U, I, J, _t);
          }
          if (rt(J) || et(J))
            return (z = z.get(I) || null), Q(U, z, J, _t, null);
          if (typeof J.then == "function") return K(z, U, I, Zo(J), _t);
          if (J.$$typeof === V) return K(z, U, I, Yo(U, J), _t);
          Qo(U, J);
        }
        return null;
      }
      function gt(z, U, I, J) {
        for (
          var _t = null, te = null, St = U, Ut = (U = 0), Kt = null;
          St !== null && Ut < I.length;
          Ut++
        ) {
          St.index > Ut ? ((Kt = St), (St = null)) : (Kt = St.sibling);
          var ee = Y(z, St, I[Ut], J);
          if (ee === null) {
            St === null && (St = Kt);
            break;
          }
          t && St && ee.alternate === null && e(z, St),
            (U = f(ee, U, Ut)),
            te === null ? (_t = ee) : (te.sibling = ee),
            (te = ee),
            (St = Kt);
        }
        if (Ut === I.length) return a(z, St), Qt && Sa(z, Ut), _t;
        if (St === null) {
          for (; Ut < I.length; Ut++)
            (St = W(z, I[Ut], J)),
              St !== null &&
                ((U = f(St, U, Ut)),
                te === null ? (_t = St) : (te.sibling = St),
                (te = St));
          return Qt && Sa(z, Ut), _t;
        }
        for (St = r(St); Ut < I.length; Ut++)
          (Kt = K(St, z, Ut, I[Ut], J)),
            Kt !== null &&
              (t &&
                Kt.alternate !== null &&
                St.delete(Kt.key === null ? Ut : Kt.key),
              (U = f(Kt, U, Ut)),
              te === null ? (_t = Kt) : (te.sibling = Kt),
              (te = Kt));
        return (
          t &&
            St.forEach(function (wi) {
              return e(z, wi);
            }),
          Qt && Sa(z, Ut),
          _t
        );
      }
      function Lt(z, U, I, J) {
        if (I == null) throw Error(s(151));
        for (
          var _t = null,
            te = null,
            St = U,
            Ut = (U = 0),
            Kt = null,
            ee = I.next();
          St !== null && !ee.done;
          Ut++, ee = I.next()
        ) {
          St.index > Ut ? ((Kt = St), (St = null)) : (Kt = St.sibling);
          var wi = Y(z, St, ee.value, J);
          if (wi === null) {
            St === null && (St = Kt);
            break;
          }
          t && St && wi.alternate === null && e(z, St),
            (U = f(wi, U, Ut)),
            te === null ? (_t = wi) : (te.sibling = wi),
            (te = wi),
            (St = Kt);
        }
        if (ee.done) return a(z, St), Qt && Sa(z, Ut), _t;
        if (St === null) {
          for (; !ee.done; Ut++, ee = I.next())
            (ee = W(z, ee.value, J)),
              ee !== null &&
                ((U = f(ee, U, Ut)),
                te === null ? (_t = ee) : (te.sibling = ee),
                (te = ee));
          return Qt && Sa(z, Ut), _t;
        }
        for (St = r(St); !ee.done; Ut++, ee = I.next())
          (ee = K(St, z, Ut, ee.value, J)),
            ee !== null &&
              (t &&
                ee.alternate !== null &&
                St.delete(ee.key === null ? Ut : ee.key),
              (U = f(ee, U, Ut)),
              te === null ? (_t = ee) : (te.sibling = ee),
              (te = ee));
        return (
          t &&
            St.forEach(function (IS) {
              return e(z, IS);
            }),
          Qt && Sa(z, Ut),
          _t
        );
      }
      function fe(z, U, I, J) {
        if (
          (typeof I == "object" &&
            I !== null &&
            I.type === j &&
            I.key === null &&
            (I = I.props.children),
          typeof I == "object" && I !== null)
        ) {
          switch (I.$$typeof) {
            case N:
              t: {
                for (var _t = I.key; U !== null; ) {
                  if (U.key === _t) {
                    if (((_t = I.type), _t === j)) {
                      if (U.tag === 7) {
                        a(z, U.sibling),
                          (J = u(U, I.props.children)),
                          (J.return = z),
                          (z = J);
                        break t;
                      }
                    } else if (
                      U.elementType === _t ||
                      (typeof _t == "object" &&
                        _t !== null &&
                        _t.$$typeof === Rt &&
                        Ji(_t) === U.type)
                    ) {
                      a(z, U.sibling),
                        (J = u(U, I.props)),
                        wr(J, I),
                        (J.return = z),
                        (z = J);
                      break t;
                    }
                    a(z, U);
                    break;
                  } else e(z, U);
                  U = U.sibling;
                }
                I.type === j
                  ? ((J = Vi(I.props.children, z.mode, J, I.key)),
                    (J.return = z),
                    (z = J))
                  : ((J = Io(I.type, I.key, I.props, null, z.mode, J)),
                    wr(J, I),
                    (J.return = z),
                    (z = J));
              }
              return y(z);
            case O:
              t: {
                for (_t = I.key; U !== null; ) {
                  if (U.key === _t)
                    if (
                      U.tag === 4 &&
                      U.stateNode.containerInfo === I.containerInfo &&
                      U.stateNode.implementation === I.implementation
                    ) {
                      a(z, U.sibling),
                        (J = u(U, I.children || [])),
                        (J.return = z),
                        (z = J);
                      break t;
                    } else {
                      a(z, U);
                      break;
                    }
                  else e(z, U);
                  U = U.sibling;
                }
                (J = Bc(I, z.mode, J)), (J.return = z), (z = J);
              }
              return y(z);
            case Rt:
              return (I = Ji(I)), fe(z, U, I, J);
          }
          if (rt(I)) return gt(z, U, I, J);
          if (et(I)) {
            if (((_t = et(I)), typeof _t != "function")) throw Error(s(150));
            return (I = _t.call(I)), Lt(z, U, I, J);
          }
          if (typeof I.then == "function") return fe(z, U, Zo(I), J);
          if (I.$$typeof === V) return fe(z, U, Yo(z, I), J);
          Qo(z, I);
        }
        return (typeof I == "string" && I !== "") ||
          typeof I == "number" ||
          typeof I == "bigint"
          ? ((I = "" + I),
            U !== null && U.tag === 6
              ? (a(z, U.sibling), (J = u(U, I)), (J.return = z), (z = J))
              : (a(z, U), (J = zc(I, z.mode, J)), (J.return = z), (z = J)),
            y(z))
          : a(z, U);
      }
      return function (z, U, I, J) {
        try {
          _r = 0;
          var _t = fe(z, U, I, J);
          return (Ls = null), _t;
        } catch (St) {
          if (St === Os || St === Xo) throw St;
          var te = Pn(29, St, null, z.mode);
          return (te.lanes = J), (te.return = z), te;
        } finally {
        }
      };
    }
    var Wi = Gm(!0),
      $m = Gm(!1),
      ci = !1;
    function Jc(t) {
      t.updateQueue = {
        baseState: t.memoizedState,
        firstBaseUpdate: null,
        lastBaseUpdate: null,
        shared: { pending: null, lanes: 0, hiddenCallbacks: null },
        callbacks: null,
      };
    }
    function Pc(t, e) {
      (t = t.updateQueue),
        e.updateQueue === t &&
          (e.updateQueue = {
            baseState: t.baseState,
            firstBaseUpdate: t.firstBaseUpdate,
            lastBaseUpdate: t.lastBaseUpdate,
            shared: t.shared,
            callbacks: null,
          });
    }
    function fi(t) {
      return { lane: t, tag: 0, payload: null, callback: null, next: null };
    }
    function di(t, e, a) {
      var r = t.updateQueue;
      if (r === null) return null;
      if (((r = r.shared), (ne & 2) !== 0)) {
        var u = r.pending;
        return (
          u === null ? (e.next = e) : ((e.next = u.next), (u.next = e)),
          (r.pending = e),
          (e = Ho(t)),
          _m(t, null, a),
          e
        );
      }
      return ko(t, r, e, a), Ho(t);
    }
    function Cr(t, e, a) {
      if (
        ((e = e.updateQueue),
        e !== null && ((e = e.shared), (a & 4194048) !== 0))
      ) {
        var r = e.lanes;
        (r &= t.pendingLanes), (a |= r), (e.lanes = a), ha(t, a);
      }
    }
    function Wc(t, e) {
      var a = t.updateQueue,
        r = t.alternate;
      if (r !== null && ((r = r.updateQueue), a === r)) {
        var u = null,
          f = null;
        if (((a = a.firstBaseUpdate), a !== null)) {
          do {
            var y = {
              lane: a.lane,
              tag: a.tag,
              payload: a.payload,
              callback: null,
              next: null,
            };
            f === null ? (u = f = y) : (f = f.next = y), (a = a.next);
          } while (a !== null);
          f === null ? (u = f = e) : (f = f.next = e);
        } else u = f = e;
        (a = {
          baseState: r.baseState,
          firstBaseUpdate: u,
          lastBaseUpdate: f,
          shared: r.shared,
          callbacks: r.callbacks,
        }),
          (t.updateQueue = a);
        return;
      }
      (t = a.lastBaseUpdate),
        t === null ? (a.firstBaseUpdate = e) : (t.next = e),
        (a.lastBaseUpdate = e);
    }
    var Fc = !1;
    function Or() {
      if (Fc) {
        var t = Cs;
        if (t !== null) throw t;
      }
    }
    function Lr(t, e, a, r) {
      Fc = !1;
      var u = t.updateQueue;
      ci = !1;
      var f = u.firstBaseUpdate,
        y = u.lastBaseUpdate,
        S = u.shared.pending;
      if (S !== null) {
        u.shared.pending = null;
        var L = S,
          G = L.next;
        (L.next = null), y === null ? (f = G) : (y.next = G), (y = L);
        var Q = t.alternate;
        Q !== null &&
          ((Q = Q.updateQueue),
          (S = Q.lastBaseUpdate),
          S !== y &&
            (S === null ? (Q.firstBaseUpdate = G) : (S.next = G),
            (Q.lastBaseUpdate = L)));
      }
      if (f !== null) {
        var W = u.baseState;
        (y = 0), (Q = G = L = null), (S = f);
        do {
          var Y = S.lane & -536870913,
            K = Y !== S.lane;
          if (K ? (Xt & Y) === Y : (r & Y) === Y) {
            Y !== 0 && Y === ws && (Fc = !0),
              Q !== null &&
                (Q = Q.next =
                  {
                    lane: 0,
                    tag: S.tag,
                    payload: S.payload,
                    callback: null,
                    next: null,
                  });
            t: {
              var gt = t,
                Lt = S;
              Y = e;
              var fe = a;
              switch (Lt.tag) {
                case 1:
                  if (((gt = Lt.payload), typeof gt == "function")) {
                    W = gt.call(fe, W, Y);
                    break t;
                  }
                  W = gt;
                  break t;
                case 3:
                  gt.flags = (gt.flags & -65537) | 128;
                case 0:
                  if (
                    ((gt = Lt.payload),
                    (Y = typeof gt == "function" ? gt.call(fe, W, Y) : gt),
                    Y == null)
                  )
                    break t;
                  W = T({}, W, Y);
                  break t;
                case 2:
                  ci = !0;
              }
            }
            (Y = S.callback),
              Y !== null &&
                ((t.flags |= 64),
                K && (t.flags |= 8192),
                (K = u.callbacks),
                K === null ? (u.callbacks = [Y]) : K.push(Y));
          } else
            (K = {
              lane: Y,
              tag: S.tag,
              payload: S.payload,
              callback: S.callback,
              next: null,
            }),
              Q === null ? ((G = Q = K), (L = W)) : (Q = Q.next = K),
              (y |= Y);
          if (((S = S.next), S === null)) {
            if (((S = u.shared.pending), S === null)) break;
            (K = S),
              (S = K.next),
              (K.next = null),
              (u.lastBaseUpdate = K),
              (u.shared.pending = null);
          }
        } while (!0);
        Q === null && (L = W),
          (u.baseState = L),
          (u.firstBaseUpdate = G),
          (u.lastBaseUpdate = Q),
          f === null && (u.shared.lanes = 0),
          (yi |= y),
          (t.lanes = y),
          (t.memoizedState = W);
      }
    }
    function Ym(t, e) {
      if (typeof t != "function") throw Error(s(191, t));
      t.call(e);
    }
    function Vm(t, e) {
      var a = t.callbacks;
      if (a !== null)
        for (t.callbacks = null, t = 0; t < a.length; t++) Ym(a[t], e);
    }
    var Rs = w(null),
      Jo = w(0);
    function Xm(t, e) {
      (t = Ra), Z(Jo, t), Z(Rs, e), (Ra = t | e.baseLanes);
    }
    function tf() {
      Z(Jo, Ra), Z(Rs, Rs.current);
    }
    function ef() {
      (Ra = Jo.current), H(Rs), H(Jo);
    }
    var Wn = w(null),
      ml = null;
    function hi(t) {
      var e = t.alternate;
      Z(De, De.current & 1),
        Z(Wn, t),
        ml === null &&
          (e === null || Rs.current !== null || e.memoizedState !== null) &&
          (ml = t);
    }
    function nf(t) {
      Z(De, De.current), Z(Wn, t), ml === null && (ml = t);
    }
    function Km(t) {
      t.tag === 22
        ? (Z(De, De.current), Z(Wn, t), ml === null && (ml = t))
        : mi();
    }
    function mi() {
      Z(De, De.current), Z(Wn, Wn.current);
    }
    function Fn(t) {
      H(Wn), ml === t && (ml = null), H(De);
    }
    var De = w(0);
    function Po(t) {
      for (var e = t; e !== null; ) {
        if (e.tag === 13) {
          var a = e.memoizedState;
          if (a !== null && ((a = a.dehydrated), a === null || ud(a) || cd(a)))
            return e;
        } else if (
          e.tag === 19 &&
          (e.memoizedProps.revealOrder === "forwards" ||
            e.memoizedProps.revealOrder === "backwards" ||
            e.memoizedProps.revealOrder === "unstable_legacy-backwards" ||
            e.memoizedProps.revealOrder === "together")
        ) {
          if ((e.flags & 128) !== 0) return e;
        } else if (e.child !== null) {
          (e.child.return = e), (e = e.child);
          continue;
        }
        if (e === t) break;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t) return null;
          e = e.return;
        }
        (e.sibling.return = e.return), (e = e.sibling);
      }
      return null;
    }
    var Ta = 0,
      Mt = null,
      ue = null,
      Ue = null,
      Wo = !1,
      js = !1,
      Fi = !1,
      Fo = 0,
      Rr = 0,
      Ds = null,
      Rv = 0;
    function Le() {
      throw Error(s(321));
    }
    function lf(t, e) {
      if (e === null) return !1;
      for (var a = 0; a < e.length && a < t.length; a++)
        if (!Jn(t[a], e[a])) return !1;
      return !0;
    }
    function af(t, e, a, r, u, f) {
      return (
        (Ta = f),
        (Mt = e),
        (e.memoizedState = null),
        (e.updateQueue = null),
        (e.lanes = 0),
        (R.H = t === null || t.memoizedState === null ? Lp : Sf),
        (Fi = !1),
        (f = a(r, u)),
        (Fi = !1),
        js && (f = Qm(e, a, r, u)),
        Zm(t),
        f
      );
    }
    function Zm(t) {
      R.H = Mr;
      var e = ue !== null && ue.next !== null;
      if (
        ((Ta = 0), (Ue = ue = Mt = null), (Wo = !1), (Rr = 0), (Ds = null), e)
      )
        throw Error(s(300));
      t === null ||
        ze ||
        ((t = t.dependencies), t !== null && $o(t) && (ze = !0));
    }
    function Qm(t, e, a, r) {
      Mt = t;
      var u = 0;
      do {
        if ((js && (Ds = null), (Rr = 0), (js = !1), 25 <= u))
          throw Error(s(301));
        if (((u += 1), (Ue = ue = null), t.updateQueue != null)) {
          var f = t.updateQueue;
          (f.lastEffect = null),
            (f.events = null),
            (f.stores = null),
            f.memoCache != null && (f.memoCache.index = 0);
        }
        (R.H = Rp), (f = e(a, r));
      } while (js);
      return f;
    }
    function jv() {
      var t = R.H,
        e = t.useState()[0];
      return (
        (e = typeof e.then == "function" ? jr(e) : e),
        (t = t.useState()[0]),
        (ue !== null ? ue.memoizedState : null) !== t && (Mt.flags |= 1024),
        e
      );
    }
    function sf() {
      var t = Fo !== 0;
      return (Fo = 0), t;
    }
    function rf(t, e, a) {
      (e.updateQueue = t.updateQueue), (e.flags &= -2053), (t.lanes &= ~a);
    }
    function of(t) {
      if (Wo) {
        for (t = t.memoizedState; t !== null; ) {
          var e = t.queue;
          e !== null && (e.pending = null), (t = t.next);
        }
        Wo = !1;
      }
      (Ta = 0), (Ue = ue = Mt = null), (js = !1), (Rr = Fo = 0), (Ds = null);
    }
    function En() {
      var t = {
        memoizedState: null,
        baseState: null,
        baseQueue: null,
        queue: null,
        next: null,
      };
      return Ue === null ? (Mt.memoizedState = Ue = t) : (Ue = Ue.next = t), Ue;
    }
    function Me() {
      if (ue === null) {
        var t = Mt.alternate;
        t = t !== null ? t.memoizedState : null;
      } else t = ue.next;
      var e = Ue === null ? Mt.memoizedState : Ue.next;
      if (e !== null) (Ue = e), (ue = t);
      else {
        if (t === null)
          throw Mt.alternate === null ? Error(s(467)) : Error(s(310));
        (ue = t),
          (t = {
            memoizedState: ue.memoizedState,
            baseState: ue.baseState,
            baseQueue: ue.baseQueue,
            queue: ue.queue,
            next: null,
          }),
          Ue === null ? (Mt.memoizedState = Ue = t) : (Ue = Ue.next = t);
      }
      return Ue;
    }
    function tu() {
      return { lastEffect: null, events: null, stores: null, memoCache: null };
    }
    function jr(t) {
      var e = Rr;
      return (
        (Rr += 1),
        Ds === null && (Ds = []),
        (t = km(Ds, t, e)),
        (e = Mt),
        (Ue === null ? e.memoizedState : Ue.next) === null &&
          ((e = e.alternate),
          (R.H = e === null || e.memoizedState === null ? Lp : Sf)),
        t
      );
    }
    function eu(t) {
      if (t !== null && typeof t == "object") {
        if (typeof t.then == "function") return jr(t);
        if (t.$$typeof === V) return nn(t);
      }
      throw Error(s(438, String(t)));
    }
    function uf(t) {
      var e = null,
        a = Mt.updateQueue;
      if ((a !== null && (e = a.memoCache), e == null)) {
        var r = Mt.alternate;
        r !== null &&
          ((r = r.updateQueue),
          r !== null &&
            ((r = r.memoCache),
            r != null &&
              (e = {
                data: r.data.map(function (u) {
                  return u.slice();
                }),
                index: 0,
              })));
      }
      if (
        (e == null && (e = { data: [], index: 0 }),
        a === null && ((a = tu()), (Mt.updateQueue = a)),
        (a.memoCache = e),
        (a = e.data[e.index]),
        a === void 0)
      )
        for (a = e.data[e.index] = Array(t), r = 0; r < t; r++) a[r] = At;
      return e.index++, a;
    }
    function Aa(t, e) {
      return typeof e == "function" ? e(t) : e;
    }
    function nu(t) {
      var e = Me();
      return cf(e, ue, t);
    }
    function cf(t, e, a) {
      var r = t.queue;
      if (r === null) throw Error(s(311));
      r.lastRenderedReducer = a;
      var u = t.baseQueue,
        f = r.pending;
      if (f !== null) {
        if (u !== null) {
          var y = u.next;
          (u.next = f.next), (f.next = y);
        }
        (e.baseQueue = u = f), (r.pending = null);
      }
      if (((f = t.baseState), u === null)) t.memoizedState = f;
      else {
        e = u.next;
        var S = (y = null),
          L = null,
          G = e,
          Q = !1;
        do {
          var W = G.lane & -536870913;
          if (W !== G.lane ? (Xt & W) === W : (Ta & W) === W) {
            var Y = G.revertLane;
            if (Y === 0)
              L !== null &&
                (L = L.next =
                  {
                    lane: 0,
                    revertLane: 0,
                    gesture: null,
                    action: G.action,
                    hasEagerState: G.hasEagerState,
                    eagerState: G.eagerState,
                    next: null,
                  }),
                W === ws && (Q = !0);
            else if ((Ta & Y) === Y) {
              (G = G.next), Y === ws && (Q = !0);
              continue;
            } else
              (W = {
                lane: 0,
                revertLane: G.revertLane,
                gesture: null,
                action: G.action,
                hasEagerState: G.hasEagerState,
                eagerState: G.eagerState,
                next: null,
              }),
                L === null ? ((S = L = W), (y = f)) : (L = L.next = W),
                (Mt.lanes |= Y),
                (yi |= Y);
            (W = G.action),
              Fi && a(f, W),
              (f = G.hasEagerState ? G.eagerState : a(f, W));
          } else
            (Y = {
              lane: W,
              revertLane: G.revertLane,
              gesture: G.gesture,
              action: G.action,
              hasEagerState: G.hasEagerState,
              eagerState: G.eagerState,
              next: null,
            }),
              L === null ? ((S = L = Y), (y = f)) : (L = L.next = Y),
              (Mt.lanes |= W),
              (yi |= W);
          G = G.next;
        } while (G !== null && G !== e);
        if (
          (L === null ? (y = f) : (L.next = S),
          !Jn(f, t.memoizedState) && ((ze = !0), Q && ((a = Cs), a !== null)))
        )
          throw a;
        (t.memoizedState = f),
          (t.baseState = y),
          (t.baseQueue = L),
          (r.lastRenderedState = f);
      }
      return u === null && (r.lanes = 0), [t.memoizedState, r.dispatch];
    }
    function ff(t) {
      var e = Me(),
        a = e.queue;
      if (a === null) throw Error(s(311));
      a.lastRenderedReducer = t;
      var r = a.dispatch,
        u = a.pending,
        f = e.memoizedState;
      if (u !== null) {
        a.pending = null;
        var y = (u = u.next);
        do (f = t(f, y.action)), (y = y.next);
        while (y !== u);
        Jn(f, e.memoizedState) || (ze = !0),
          (e.memoizedState = f),
          e.baseQueue === null && (e.baseState = f),
          (a.lastRenderedState = f);
      }
      return [f, r];
    }
    function Jm(t, e, a) {
      var r = Mt,
        u = Me(),
        f = Qt;
      if (f) {
        if (a === void 0) throw Error(s(407));
        a = a();
      } else a = e();
      var y = !Jn((ue || u).memoizedState, a);
      if (
        (y && ((u.memoizedState = a), (ze = !0)),
        (u = u.queue),
        mf(Fm.bind(null, r, u, t), [t]),
        u.getSnapshot !== e || y || (Ue !== null && Ue.memoizedState.tag & 1))
      ) {
        if (
          ((r.flags |= 2048),
          Ms(9, { destroy: void 0 }, Wm.bind(null, r, u, a, e), null),
          he === null)
        )
          throw Error(s(349));
        f || (Ta & 127) !== 0 || Pm(r, e, a);
      }
      return a;
    }
    function Pm(t, e, a) {
      (t.flags |= 16384),
        (t = { getSnapshot: e, value: a }),
        (e = Mt.updateQueue),
        e === null
          ? ((e = tu()), (Mt.updateQueue = e), (e.stores = [t]))
          : ((a = e.stores), a === null ? (e.stores = [t]) : a.push(t));
    }
    function Wm(t, e, a, r) {
      (e.value = a), (e.getSnapshot = r), tp(e) && ep(t);
    }
    function Fm(t, e, a) {
      return a(function () {
        tp(e) && ep(t);
      });
    }
    function tp(t) {
      var e = t.getSnapshot;
      t = t.value;
      try {
        var a = e();
        return !Jn(t, a);
      } catch {
        return !0;
      }
    }
    function ep(t) {
      var e = Yi(t, 2);
      e !== null && zn(e, t, 2);
    }
    function df(t) {
      var e = En();
      if (typeof t == "function") {
        var a = t;
        if (((t = a()), Fi)) {
          ge(!0);
          try {
            a();
          } finally {
            ge(!1);
          }
        }
      }
      return (
        (e.memoizedState = e.baseState = t),
        (e.queue = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: Aa,
          lastRenderedState: t,
        }),
        e
      );
    }
    function np(t, e, a, r) {
      return (t.baseState = a), cf(t, ue, typeof r == "function" ? r : Aa);
    }
    function Dv(t, e, a, r, u) {
      if (iu(t)) throw Error(s(485));
      if (((t = e.action), t !== null)) {
        var f = {
          payload: u,
          action: t,
          next: null,
          isTransition: !0,
          status: "pending",
          value: null,
          reason: null,
          listeners: [],
          then: function (y) {
            f.listeners.push(y);
          },
        };
        R.T !== null ? a(!0) : (f.isTransition = !1),
          r(f),
          (a = e.pending),
          a === null
            ? ((f.next = e.pending = f), lp(e, f))
            : ((f.next = a.next), (e.pending = a.next = f));
      }
    }
    function lp(t, e) {
      var a = e.action,
        r = e.payload,
        u = t.state;
      if (e.isTransition) {
        var f = R.T,
          y = {};
        R.T = y;
        try {
          var S = a(u, r),
            L = R.S;
          L !== null && L(y, S), ap(t, e, S);
        } catch (G) {
          hf(t, e, G);
        } finally {
          f !== null && y.types !== null && (f.types = y.types), (R.T = f);
        }
      } else
        try {
          (f = a(u, r)), ap(t, e, f);
        } catch (G) {
          hf(t, e, G);
        }
    }
    function ap(t, e, a) {
      a !== null && typeof a == "object" && typeof a.then == "function"
        ? a.then(
            function (r) {
              ip(t, e, r);
            },
            function (r) {
              return hf(t, e, r);
            }
          )
        : ip(t, e, a);
    }
    function ip(t, e, a) {
      (e.status = "fulfilled"),
        (e.value = a),
        sp(e),
        (t.state = a),
        (e = t.pending),
        e !== null &&
          ((a = e.next),
          a === e
            ? (t.pending = null)
            : ((a = a.next), (e.next = a), lp(t, a)));
    }
    function hf(t, e, a) {
      var r = t.pending;
      if (((t.pending = null), r !== null)) {
        r = r.next;
        do (e.status = "rejected"), (e.reason = a), sp(e), (e = e.next);
        while (e !== r);
      }
      t.action = null;
    }
    function sp(t) {
      t = t.listeners;
      for (var e = 0; e < t.length; e++) (0, t[e])();
    }
    function rp(t, e) {
      return e;
    }
    function op(t, e) {
      if (Qt) {
        var a = he.formState;
        if (a !== null) {
          t: {
            var r = Mt;
            if (Qt) {
              if (be) {
                e: {
                  for (var u = be, f = hl; u.nodeType !== 8; ) {
                    if (!f) {
                      u = null;
                      break e;
                    }
                    if (((u = pl(u.nextSibling)), u === null)) {
                      u = null;
                      break e;
                    }
                  }
                  (f = u.data), (u = f === "F!" || f === "F" ? u : null);
                }
                if (u) {
                  (be = pl(u.nextSibling)), (r = u.data === "F!");
                  break t;
                }
              }
              oi(r);
            }
            r = !1;
          }
          r && (e = a[0]);
        }
      }
      return (
        (a = En()),
        (a.memoizedState = a.baseState = e),
        (r = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: rp,
          lastRenderedState: e,
        }),
        (a.queue = r),
        (a = wp.bind(null, Mt, r)),
        (r.dispatch = a),
        (r = df(!1)),
        (f = vf.bind(null, Mt, !1, r.queue)),
        (r = En()),
        (u = { state: e, dispatch: null, action: t, pending: null }),
        (r.queue = u),
        (a = Dv.bind(null, Mt, u, f, a)),
        (u.dispatch = a),
        (r.memoizedState = t),
        [e, a, !1]
      );
    }
    function up(t) {
      var e = Me();
      return cp(e, ue, t);
    }
    function cp(t, e, a) {
      if (
        ((e = cf(t, e, rp)[0]),
        (t = nu(Aa)[0]),
        typeof e == "object" && e !== null && typeof e.then == "function")
      )
        try {
          var r = jr(e);
        } catch (y) {
          throw y === Os ? Xo : y;
        }
      else r = e;
      e = Me();
      var u = e.queue,
        f = u.dispatch;
      return (
        a !== e.memoizedState &&
          ((Mt.flags |= 2048),
          Ms(9, { destroy: void 0 }, Mv.bind(null, u, a), null)),
        [r, f, t]
      );
    }
    function Mv(t, e) {
      t.action = e;
    }
    function fp(t) {
      var e = Me(),
        a = ue;
      if (a !== null) return cp(e, a, t);
      Me(), (e = e.memoizedState), (a = Me());
      var r = a.queue.dispatch;
      return (a.memoizedState = t), [e, r, !1];
    }
    function Ms(t, e, a, r) {
      return (
        (t = { tag: t, create: a, deps: r, inst: e, next: null }),
        (e = Mt.updateQueue),
        e === null && ((e = tu()), (Mt.updateQueue = e)),
        (a = e.lastEffect),
        a === null
          ? (e.lastEffect = t.next = t)
          : ((r = a.next), (a.next = t), (t.next = r), (e.lastEffect = t)),
        t
      );
    }
    function dp() {
      return Me().memoizedState;
    }
    function lu(t, e, a, r) {
      var u = En();
      (Mt.flags |= t),
        (u.memoizedState = Ms(
          1 | e,
          { destroy: void 0 },
          a,
          r === void 0 ? null : r
        ));
    }
    function au(t, e, a, r) {
      var u = Me();
      r = r === void 0 ? null : r;
      var f = u.memoizedState.inst;
      ue !== null && r !== null && lf(r, ue.memoizedState.deps)
        ? (u.memoizedState = Ms(e, f, a, r))
        : ((Mt.flags |= t), (u.memoizedState = Ms(1 | e, f, a, r)));
    }
    function hp(t, e) {
      lu(8390656, 8, t, e);
    }
    function mf(t, e) {
      au(2048, 8, t, e);
    }
    function qv(t) {
      Mt.flags |= 4;
      var e = Mt.updateQueue;
      if (e === null) (e = tu()), (Mt.updateQueue = e), (e.events = [t]);
      else {
        var a = e.events;
        a === null ? (e.events = [t]) : a.push(t);
      }
    }
    function mp(t) {
      var e = Me().memoizedState;
      return (
        qv({ ref: e, nextImpl: t }),
        function () {
          if ((ne & 2) !== 0) throw Error(s(440));
          return e.impl.apply(void 0, arguments);
        }
      );
    }
    function pp(t, e) {
      return au(4, 2, t, e);
    }
    function gp(t, e) {
      return au(4, 4, t, e);
    }
    function yp(t, e) {
      if (typeof e == "function") {
        t = t();
        var a = e(t);
        return function () {
          typeof a == "function" ? a() : e(null);
        };
      }
      if (e != null)
        return (
          (t = t()),
          (e.current = t),
          function () {
            e.current = null;
          }
        );
    }
    function bp(t, e, a) {
      (a = a != null ? a.concat([t]) : null), au(4, 4, yp.bind(null, e, t), a);
    }
    function pf() {}
    function vp(t, e) {
      var a = Me();
      e = e === void 0 ? null : e;
      var r = a.memoizedState;
      return e !== null && lf(e, r[1]) ? r[0] : ((a.memoizedState = [t, e]), t);
    }
    function Sp(t, e) {
      var a = Me();
      e = e === void 0 ? null : e;
      var r = a.memoizedState;
      if (e !== null && lf(e, r[1])) return r[0];
      if (((r = t()), Fi)) {
        ge(!0);
        try {
          t();
        } finally {
          ge(!1);
        }
      }
      return (a.memoizedState = [r, e]), r;
    }
    function gf(t, e, a) {
      return a === void 0 || ((Ta & 1073741824) !== 0 && (Xt & 261930) === 0)
        ? (t.memoizedState = e)
        : ((t.memoizedState = a), (t = Eg()), (Mt.lanes |= t), (yi |= t), a);
    }
    function Ep(t, e, a, r) {
      return Jn(a, e)
        ? a
        : Rs.current !== null
        ? ((t = gf(t, a, r)), Jn(t, e) || (ze = !0), t)
        : (Ta & 42) === 0 || ((Ta & 1073741824) !== 0 && (Xt & 261930) === 0)
        ? ((ze = !0), (t.memoizedState = a))
        : ((t = Eg()), (Mt.lanes |= t), (yi |= t), e);
    }
    function xp(t, e, a, r, u) {
      var f = $.p;
      $.p = f !== 0 && 8 > f ? f : 8;
      var y = R.T,
        S = {};
      (R.T = S), vf(t, !1, e, a);
      try {
        var L = u(),
          G = R.S;
        if (
          (G !== null && G(S, L),
          L !== null && typeof L == "object" && typeof L.then == "function")
        ) {
          var Q = Lv(L, r);
          Dr(t, e, Q, nl(t));
        } else Dr(t, e, r, nl(t));
      } catch (W) {
        Dr(t, e, { then: function () {}, status: "rejected", reason: W }, nl());
      } finally {
        ($.p = f),
          y !== null && S.types !== null && (y.types = S.types),
          (R.T = y);
      }
    }
    function Uv() {}
    function yf(t, e, a, r) {
      if (t.tag !== 5) throw Error(s(476));
      var u = Tp(t).queue;
      xp(
        t,
        u,
        e,
        tt,
        a === null
          ? Uv
          : function () {
              return Ap(t), a(r);
            }
      );
    }
    function Tp(t) {
      var e = t.memoizedState;
      if (e !== null) return e;
      e = {
        memoizedState: tt,
        baseState: tt,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: Aa,
          lastRenderedState: tt,
        },
        next: null,
      };
      var a = {};
      return (
        (e.next = {
          memoizedState: a,
          baseState: a,
          baseQueue: null,
          queue: {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: Aa,
            lastRenderedState: a,
          },
          next: null,
        }),
        (t.memoizedState = e),
        (t = t.alternate),
        t !== null && (t.memoizedState = e),
        e
      );
    }
    function Ap(t) {
      var e = Tp(t);
      e.next === null && (e = t.alternate.memoizedState),
        Dr(t, e.next.queue, {}, nl());
    }
    function bf() {
      return nn(Jr);
    }
    function Np() {
      return Me().memoizedState;
    }
    function _p() {
      return Me().memoizedState;
    }
    function zv(t) {
      for (var e = t.return; e !== null; ) {
        switch (e.tag) {
          case 24:
          case 3:
            var a = nl();
            t = fi(a);
            var r = di(e, t, a);
            r !== null && (zn(r, e, a), Cr(r, e, a)),
              (e = { cache: Xc() }),
              (t.payload = e);
            return;
        }
        e = e.return;
      }
    }
    function Bv(t, e, a) {
      var r = nl();
      (a = {
        lane: r,
        revertLane: 0,
        gesture: null,
        action: a,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
        iu(t)
          ? Cp(e, a)
          : ((a = qc(t, e, a, r)), a !== null && (zn(a, t, r), Op(a, e, r)));
    }
    function wp(t, e, a) {
      var r = nl();
      Dr(t, e, a, r);
    }
    function Dr(t, e, a, r) {
      var u = {
        lane: r,
        revertLane: 0,
        gesture: null,
        action: a,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      };
      if (iu(t)) Cp(e, u);
      else {
        var f = t.alternate;
        if (
          t.lanes === 0 &&
          (f === null || f.lanes === 0) &&
          ((f = e.lastRenderedReducer), f !== null)
        )
          try {
            var y = e.lastRenderedState,
              S = f(y, a);
            if (((u.hasEagerState = !0), (u.eagerState = S), Jn(S, y)))
              return ko(t, e, u, 0), he === null && Bo(), !1;
          } catch {
          } finally {
          }
        if (((a = qc(t, e, u, r)), a !== null))
          return zn(a, t, r), Op(a, e, r), !0;
      }
      return !1;
    }
    function vf(t, e, a, r) {
      if (
        ((r = {
          lane: 2,
          revertLane: Pf(),
          gesture: null,
          action: r,
          hasEagerState: !1,
          eagerState: null,
          next: null,
        }),
        iu(t))
      ) {
        if (e) throw Error(s(479));
      } else (e = qc(t, a, r, 2)), e !== null && zn(e, t, 2);
    }
    function iu(t) {
      var e = t.alternate;
      return t === Mt || (e !== null && e === Mt);
    }
    function Cp(t, e) {
      js = Wo = !0;
      var a = t.pending;
      a === null ? (e.next = e) : ((e.next = a.next), (a.next = e)),
        (t.pending = e);
    }
    function Op(t, e, a) {
      if ((a & 4194048) !== 0) {
        var r = e.lanes;
        (r &= t.pendingLanes), (a |= r), (e.lanes = a), ha(t, a);
      }
    }
    var Mr = {
      readContext: nn,
      use: eu,
      useCallback: Le,
      useContext: Le,
      useEffect: Le,
      useImperativeHandle: Le,
      useLayoutEffect: Le,
      useInsertionEffect: Le,
      useMemo: Le,
      useReducer: Le,
      useRef: Le,
      useState: Le,
      useDebugValue: Le,
      useDeferredValue: Le,
      useTransition: Le,
      useSyncExternalStore: Le,
      useId: Le,
      useHostTransitionStatus: Le,
      useFormState: Le,
      useActionState: Le,
      useOptimistic: Le,
      useMemoCache: Le,
      useCacheRefresh: Le,
    };
    Mr.useEffectEvent = Le;
    var Lp = {
        readContext: nn,
        use: eu,
        useCallback: function (t, e) {
          return (En().memoizedState = [t, e === void 0 ? null : e]), t;
        },
        useContext: nn,
        useEffect: hp,
        useImperativeHandle: function (t, e, a) {
          (a = a != null ? a.concat([t]) : null),
            lu(4194308, 4, yp.bind(null, e, t), a);
        },
        useLayoutEffect: function (t, e) {
          return lu(4194308, 4, t, e);
        },
        useInsertionEffect: function (t, e) {
          lu(4, 2, t, e);
        },
        useMemo: function (t, e) {
          var a = En();
          e = e === void 0 ? null : e;
          var r = t();
          if (Fi) {
            ge(!0);
            try {
              t();
            } finally {
              ge(!1);
            }
          }
          return (a.memoizedState = [r, e]), r;
        },
        useReducer: function (t, e, a) {
          var r = En();
          if (a !== void 0) {
            var u = a(e);
            if (Fi) {
              ge(!0);
              try {
                a(e);
              } finally {
                ge(!1);
              }
            }
          } else u = e;
          return (
            (r.memoizedState = r.baseState = u),
            (t = {
              pending: null,
              lanes: 0,
              dispatch: null,
              lastRenderedReducer: t,
              lastRenderedState: u,
            }),
            (r.queue = t),
            (t = t.dispatch = Bv.bind(null, Mt, t)),
            [r.memoizedState, t]
          );
        },
        useRef: function (t) {
          var e = En();
          return (t = { current: t }), (e.memoizedState = t);
        },
        useState: function (t) {
          t = df(t);
          var e = t.queue,
            a = wp.bind(null, Mt, e);
          return (e.dispatch = a), [t.memoizedState, a];
        },
        useDebugValue: pf,
        useDeferredValue: function (t, e) {
          var a = En();
          return gf(a, t, e);
        },
        useTransition: function () {
          var t = df(!1);
          return (
            (t = xp.bind(null, Mt, t.queue, !0, !1)),
            (En().memoizedState = t),
            [!1, t]
          );
        },
        useSyncExternalStore: function (t, e, a) {
          var r = Mt,
            u = En();
          if (Qt) {
            if (a === void 0) throw Error(s(407));
            a = a();
          } else {
            if (((a = e()), he === null)) throw Error(s(349));
            (Xt & 127) !== 0 || Pm(r, e, a);
          }
          u.memoizedState = a;
          var f = { value: a, getSnapshot: e };
          return (
            (u.queue = f),
            hp(Fm.bind(null, r, f, t), [t]),
            (r.flags |= 2048),
            Ms(9, { destroy: void 0 }, Wm.bind(null, r, f, a, e), null),
            a
          );
        },
        useId: function () {
          var t = En(),
            e = he.identifierPrefix;
          if (Qt) {
            var a = ta,
              r = Fl;
            (a = (r & ~(1 << (32 - ye(r) - 1))).toString(32) + a),
              (e = "_" + e + "R_" + a),
              (a = Fo++),
              0 < a && (e += "H" + a.toString(32)),
              (e += "_");
          } else (a = Rv++), (e = "_" + e + "r_" + a.toString(32) + "_");
          return (t.memoizedState = e);
        },
        useHostTransitionStatus: bf,
        useFormState: op,
        useActionState: op,
        useOptimistic: function (t) {
          var e = En();
          e.memoizedState = e.baseState = t;
          var a = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: null,
            lastRenderedState: null,
          };
          return (
            (e.queue = a),
            (e = vf.bind(null, Mt, !0, a)),
            (a.dispatch = e),
            [t, e]
          );
        },
        useMemoCache: uf,
        useCacheRefresh: function () {
          return (En().memoizedState = zv.bind(null, Mt));
        },
        useEffectEvent: function (t) {
          var e = En(),
            a = { impl: t };
          return (
            (e.memoizedState = a),
            function () {
              if ((ne & 2) !== 0) throw Error(s(440));
              return a.impl.apply(void 0, arguments);
            }
          );
        },
      },
      Sf = {
        readContext: nn,
        use: eu,
        useCallback: vp,
        useContext: nn,
        useEffect: mf,
        useImperativeHandle: bp,
        useInsertionEffect: pp,
        useLayoutEffect: gp,
        useMemo: Sp,
        useReducer: nu,
        useRef: dp,
        useState: function () {
          return nu(Aa);
        },
        useDebugValue: pf,
        useDeferredValue: function (t, e) {
          var a = Me();
          return Ep(a, ue.memoizedState, t, e);
        },
        useTransition: function () {
          var t = nu(Aa)[0],
            e = Me().memoizedState;
          return [typeof t == "boolean" ? t : jr(t), e];
        },
        useSyncExternalStore: Jm,
        useId: Np,
        useHostTransitionStatus: bf,
        useFormState: up,
        useActionState: up,
        useOptimistic: function (t, e) {
          var a = Me();
          return np(a, ue, t, e);
        },
        useMemoCache: uf,
        useCacheRefresh: _p,
      };
    Sf.useEffectEvent = mp;
    var Rp = {
      readContext: nn,
      use: eu,
      useCallback: vp,
      useContext: nn,
      useEffect: mf,
      useImperativeHandle: bp,
      useInsertionEffect: pp,
      useLayoutEffect: gp,
      useMemo: Sp,
      useReducer: ff,
      useRef: dp,
      useState: function () {
        return ff(Aa);
      },
      useDebugValue: pf,
      useDeferredValue: function (t, e) {
        var a = Me();
        return ue === null ? gf(a, t, e) : Ep(a, ue.memoizedState, t, e);
      },
      useTransition: function () {
        var t = ff(Aa)[0],
          e = Me().memoizedState;
        return [typeof t == "boolean" ? t : jr(t), e];
      },
      useSyncExternalStore: Jm,
      useId: Np,
      useHostTransitionStatus: bf,
      useFormState: fp,
      useActionState: fp,
      useOptimistic: function (t, e) {
        var a = Me();
        return ue !== null
          ? np(a, ue, t, e)
          : ((a.baseState = t), [t, a.queue.dispatch]);
      },
      useMemoCache: uf,
      useCacheRefresh: _p,
    };
    Rp.useEffectEvent = mp;
    function Ef(t, e, a, r) {
      (e = t.memoizedState),
        (a = a(r, e)),
        (a = a == null ? e : T({}, e, a)),
        (t.memoizedState = a),
        t.lanes === 0 && (t.updateQueue.baseState = a);
    }
    var xf = {
      enqueueSetState: function (t, e, a) {
        t = t._reactInternals;
        var r = nl(),
          u = fi(r);
        (u.payload = e),
          a != null && (u.callback = a),
          (e = di(t, u, r)),
          e !== null && (zn(e, t, r), Cr(e, t, r));
      },
      enqueueReplaceState: function (t, e, a) {
        t = t._reactInternals;
        var r = nl(),
          u = fi(r);
        (u.tag = 1),
          (u.payload = e),
          a != null && (u.callback = a),
          (e = di(t, u, r)),
          e !== null && (zn(e, t, r), Cr(e, t, r));
      },
      enqueueForceUpdate: function (t, e) {
        t = t._reactInternals;
        var a = nl(),
          r = fi(a);
        (r.tag = 2),
          e != null && (r.callback = e),
          (e = di(t, r, a)),
          e !== null && (zn(e, t, a), Cr(e, t, a));
      },
    };
    function jp(t, e, a, r, u, f, y) {
      return (
        (t = t.stateNode),
        typeof t.shouldComponentUpdate == "function"
          ? t.shouldComponentUpdate(r, f, y)
          : e.prototype && e.prototype.isPureReactComponent
          ? !Sr(a, r) || !Sr(u, f)
          : !0
      );
    }
    function Dp(t, e, a, r) {
      (t = e.state),
        typeof e.componentWillReceiveProps == "function" &&
          e.componentWillReceiveProps(a, r),
        typeof e.UNSAFE_componentWillReceiveProps == "function" &&
          e.UNSAFE_componentWillReceiveProps(a, r),
        e.state !== t && xf.enqueueReplaceState(e, e.state, null);
    }
    function ts(t, e) {
      var a = e;
      if ("ref" in e) {
        a = {};
        for (var r in e) r !== "ref" && (a[r] = e[r]);
      }
      if ((t = t.defaultProps)) {
        a === e && (a = T({}, a));
        for (var u in t) a[u] === void 0 && (a[u] = t[u]);
      }
      return a;
    }
    function Mp(t) {
      zo(t);
    }
    function qp(t) {
      console.error(t);
    }
    function Up(t) {
      zo(t);
    }
    function su(t, e) {
      try {
        var a = t.onUncaughtError;
        a(e.value, { componentStack: e.stack });
      } catch (r) {
        setTimeout(function () {
          throw r;
        });
      }
    }
    function zp(t, e, a) {
      try {
        var r = t.onCaughtError;
        r(a.value, {
          componentStack: a.stack,
          errorBoundary: e.tag === 1 ? e.stateNode : null,
        });
      } catch (u) {
        setTimeout(function () {
          throw u;
        });
      }
    }
    function Tf(t, e, a) {
      return (
        (a = fi(a)),
        (a.tag = 3),
        (a.payload = { element: null }),
        (a.callback = function () {
          su(t, e);
        }),
        a
      );
    }
    function Bp(t) {
      return (t = fi(t)), (t.tag = 3), t;
    }
    function kp(t, e, a, r) {
      var u = a.type.getDerivedStateFromError;
      if (typeof u == "function") {
        var f = r.value;
        (t.payload = function () {
          return u(f);
        }),
          (t.callback = function () {
            zp(e, a, r);
          });
      }
      var y = a.stateNode;
      y !== null &&
        typeof y.componentDidCatch == "function" &&
        (t.callback = function () {
          zp(e, a, r),
            typeof u != "function" &&
              (bi === null ? (bi = new Set([this])) : bi.add(this));
          var S = r.stack;
          this.componentDidCatch(r.value, {
            componentStack: S !== null ? S : "",
          });
        });
    }
    function kv(t, e, a, r, u) {
      if (
        ((a.flags |= 32768),
        r !== null && typeof r == "object" && typeof r.then == "function")
      ) {
        if (
          ((e = a.alternate),
          e !== null && _s(e, a, u, !0),
          (a = Wn.current),
          a !== null)
        ) {
          switch (a.tag) {
            case 31:
            case 13:
              return (
                ml === null
                  ? bu()
                  : a.alternate === null && Re === 0 && (Re = 3),
                (a.flags &= -257),
                (a.flags |= 65536),
                (a.lanes = u),
                r === Ko
                  ? (a.flags |= 16384)
                  : ((e = a.updateQueue),
                    e === null ? (a.updateQueue = new Set([r])) : e.add(r),
                    Zf(t, r, u)),
                !1
              );
            case 22:
              return (
                (a.flags |= 65536),
                r === Ko
                  ? (a.flags |= 16384)
                  : ((e = a.updateQueue),
                    e === null
                      ? ((e = {
                          transitions: null,
                          markerInstances: null,
                          retryQueue: new Set([r]),
                        }),
                        (a.updateQueue = e))
                      : ((a = e.retryQueue),
                        a === null ? (e.retryQueue = new Set([r])) : a.add(r)),
                    Zf(t, r, u)),
                !1
              );
          }
          throw Error(s(435, a.tag));
        }
        return Zf(t, r, u), bu(), !1;
      }
      if (Qt)
        return (
          (e = Wn.current),
          e !== null
            ? ((e.flags & 65536) === 0 && (e.flags |= 256),
              (e.flags |= 65536),
              (e.lanes = u),
              r !== Ic && ((t = Error(s(422), { cause: r })), Tr(cl(t, a))))
            : (r !== Ic && ((e = Error(s(423), { cause: r })), Tr(cl(e, a))),
              (t = t.current.alternate),
              (t.flags |= 65536),
              (u &= -u),
              (t.lanes |= u),
              (r = cl(r, a)),
              (u = Tf(t.stateNode, r, u)),
              Wc(t, u),
              Re !== 4 && (Re = 2)),
          !1
        );
      var f = Error(s(520), { cause: r });
      if (
        ((f = cl(f, a)),
        Gr === null ? (Gr = [f]) : Gr.push(f),
        Re !== 4 && (Re = 2),
        e === null)
      )
        return !0;
      (r = cl(r, a)), (a = e);
      do {
        switch (a.tag) {
          case 3:
            return (
              (a.flags |= 65536),
              (t = u & -u),
              (a.lanes |= t),
              (t = Tf(a.stateNode, r, t)),
              Wc(a, t),
              !1
            );
          case 1:
            if (
              ((e = a.type),
              (f = a.stateNode),
              (a.flags & 128) === 0 &&
                (typeof e.getDerivedStateFromError == "function" ||
                  (f !== null &&
                    typeof f.componentDidCatch == "function" &&
                    (bi === null || !bi.has(f)))))
            )
              return (
                (a.flags |= 65536),
                (u &= -u),
                (a.lanes |= u),
                (u = Bp(u)),
                kp(u, t, a, r),
                Wc(a, u),
                !1
              );
        }
        a = a.return;
      } while (a !== null);
      return !1;
    }
    var Af = Error(s(461)),
      ze = !1;
    function ln(t, e, a, r) {
      e.child = t === null ? $m(e, null, a, r) : Wi(e, t.child, a, r);
    }
    function Hp(t, e, a, r, u) {
      a = a.render;
      var f = e.ref;
      if ("ref" in r) {
        var y = {};
        for (var S in r) S !== "ref" && (y[S] = r[S]);
      } else y = r;
      return (
        Zi(e),
        (r = af(t, e, a, y, f, u)),
        (S = sf()),
        t !== null && !ze
          ? (rf(t, e, u), Na(t, e, u))
          : (Qt && S && kc(e), (e.flags |= 1), ln(t, e, r, u), e.child)
      );
    }
    function Ip(t, e, a, r, u) {
      if (t === null) {
        var f = a.type;
        return typeof f == "function" &&
          !Uc(f) &&
          f.defaultProps === void 0 &&
          a.compare === null
          ? ((e.tag = 15), (e.type = f), Gp(t, e, f, r, u))
          : ((t = Io(a.type, null, r, e, e.mode, u)),
            (t.ref = e.ref),
            (t.return = e),
            (e.child = t));
      }
      if (((f = t.child), !jf(t, u))) {
        var y = f.memoizedProps;
        if (
          ((a = a.compare),
          (a = a !== null ? a : Sr),
          a(y, r) && t.ref === e.ref)
        )
          return Na(t, e, u);
      }
      return (
        (e.flags |= 1),
        (t = va(f, r)),
        (t.ref = e.ref),
        (t.return = e),
        (e.child = t)
      );
    }
    function Gp(t, e, a, r, u) {
      if (t !== null) {
        var f = t.memoizedProps;
        if (Sr(f, r) && t.ref === e.ref)
          if (((ze = !1), (e.pendingProps = r = f), jf(t, u)))
            (t.flags & 131072) !== 0 && (ze = !0);
          else return (e.lanes = t.lanes), Na(t, e, u);
      }
      return Nf(t, e, a, r, u);
    }
    function $p(t, e, a, r) {
      var u = r.children,
        f = t !== null ? t.memoizedState : null;
      if (
        (t === null &&
          e.stateNode === null &&
          (e.stateNode = {
            _visibility: 1,
            _pendingMarkers: null,
            _retryCache: null,
            _transitions: null,
          }),
        r.mode === "hidden")
      ) {
        if ((e.flags & 128) !== 0) {
          if (((f = f !== null ? f.baseLanes | a : a), t !== null)) {
            for (r = e.child = t.child, u = 0; r !== null; )
              (u = u | r.lanes | r.childLanes), (r = r.sibling);
            r = u & ~f;
          } else (r = 0), (e.child = null);
          return Yp(t, e, f, a, r);
        }
        if ((a & 536870912) !== 0)
          (e.memoizedState = { baseLanes: 0, cachePool: null }),
            t !== null && Vo(e, f !== null ? f.cachePool : null),
            f !== null ? Xm(e, f) : tf(),
            Km(e);
        else
          return (
            (r = e.lanes = 536870912),
            Yp(t, e, f !== null ? f.baseLanes | a : a, a, r)
          );
      } else
        f !== null
          ? (Vo(e, f.cachePool), Xm(e, f), mi(), (e.memoizedState = null))
          : (t !== null && Vo(e, null), tf(), mi());
      return ln(t, e, u, a), e.child;
    }
    function qr(t, e) {
      return (
        (t !== null && t.tag === 22) ||
          e.stateNode !== null ||
          (e.stateNode = {
            _visibility: 1,
            _pendingMarkers: null,
            _retryCache: null,
            _transitions: null,
          }),
        e.sibling
      );
    }
    function Yp(t, e, a, r, u) {
      var f = Zc();
      return (
        (f = f === null ? null : { parent: qe._currentValue, pool: f }),
        (e.memoizedState = { baseLanes: a, cachePool: f }),
        t !== null && Vo(e, null),
        tf(),
        Km(e),
        t !== null && _s(t, e, r, !0),
        (e.childLanes = u),
        null
      );
    }
    function ru(t, e) {
      return (
        (e = uu({ mode: e.mode, children: e.children }, t.mode)),
        (e.ref = t.ref),
        (t.child = e),
        (e.return = t),
        e
      );
    }
    function Vp(t, e, a) {
      return (
        Wi(e, t.child, null, a),
        (t = ru(e, e.pendingProps)),
        (t.flags |= 2),
        Fn(e),
        (e.memoizedState = null),
        t
      );
    }
    function Hv(t, e, a) {
      var r = e.pendingProps,
        u = (e.flags & 128) !== 0;
      if (((e.flags &= -129), t === null)) {
        if (Qt) {
          if (r.mode === "hidden")
            return (t = ru(e, r)), (e.lanes = 536870912), qr(null, t);
          if (
            (nf(e),
            (t = be)
              ? ((t = l0(t, hl)),
                (t = t !== null && t.data === "&" ? t : null),
                t !== null &&
                  ((e.memoizedState = {
                    dehydrated: t,
                    treeContext: si !== null ? { id: Fl, overflow: ta } : null,
                    retryLane: 536870912,
                    hydrationErrors: null,
                  }),
                  (a = Cm(t)),
                  (a.return = e),
                  (e.child = a),
                  (en = e),
                  (be = null)))
              : (t = null),
            t === null)
          )
            throw oi(e);
          return (e.lanes = 536870912), null;
        }
        return ru(e, r);
      }
      var f = t.memoizedState;
      if (f !== null) {
        var y = f.dehydrated;
        if ((nf(e), u))
          if (e.flags & 256) (e.flags &= -257), (e = Vp(t, e, a));
          else if (e.memoizedState !== null)
            (e.child = t.child), (e.flags |= 128), (e = null);
          else throw Error(s(558));
        else if (
          (ze || _s(t, e, a, !1), (u = (a & t.childLanes) !== 0), ze || u)
        ) {
          if (
            ((r = he),
            r !== null && ((y = Va(r, a)), y !== 0 && y !== f.retryLane))
          )
            throw ((f.retryLane = y), Yi(t, y), zn(r, t, y), Af);
          bu(), (e = Vp(t, e, a));
        } else
          (t = f.treeContext),
            (be = pl(y.nextSibling)),
            (en = e),
            (Qt = !0),
            (ri = null),
            (hl = !1),
            t !== null && Rm(e, t),
            (e = ru(e, r)),
            (e.flags |= 4096);
        return e;
      }
      return (
        (t = va(t.child, { mode: r.mode, children: r.children })),
        (t.ref = e.ref),
        (e.child = t),
        (t.return = e),
        t
      );
    }
    function ou(t, e) {
      var a = e.ref;
      if (a === null) t !== null && t.ref !== null && (e.flags |= 4194816);
      else {
        if (typeof a != "function" && typeof a != "object") throw Error(s(284));
        (t === null || t.ref !== a) && (e.flags |= 4194816);
      }
    }
    function Nf(t, e, a, r, u) {
      return (
        Zi(e),
        (a = af(t, e, a, r, void 0, u)),
        (r = sf()),
        t !== null && !ze
          ? (rf(t, e, u), Na(t, e, u))
          : (Qt && r && kc(e), (e.flags |= 1), ln(t, e, a, u), e.child)
      );
    }
    function Xp(t, e, a, r, u, f) {
      return (
        Zi(e),
        (e.updateQueue = null),
        (a = Qm(e, r, a, u)),
        Zm(t),
        (r = sf()),
        t !== null && !ze
          ? (rf(t, e, f), Na(t, e, f))
          : (Qt && r && kc(e), (e.flags |= 1), ln(t, e, a, f), e.child)
      );
    }
    function Kp(t, e, a, r, u) {
      if ((Zi(e), e.stateNode === null)) {
        var f = xs,
          y = a.contextType;
        typeof y == "object" && y !== null && (f = nn(y)),
          (f = new a(r, f)),
          (e.memoizedState =
            f.state !== null && f.state !== void 0 ? f.state : null),
          (f.updater = xf),
          (e.stateNode = f),
          (f._reactInternals = e),
          (f = e.stateNode),
          (f.props = r),
          (f.state = e.memoizedState),
          (f.refs = {}),
          Jc(e),
          (y = a.contextType),
          (f.context = typeof y == "object" && y !== null ? nn(y) : xs),
          (f.state = e.memoizedState),
          (y = a.getDerivedStateFromProps),
          typeof y == "function" &&
            (Ef(e, a, y, r), (f.state = e.memoizedState)),
          typeof a.getDerivedStateFromProps == "function" ||
            typeof f.getSnapshotBeforeUpdate == "function" ||
            (typeof f.UNSAFE_componentWillMount != "function" &&
              typeof f.componentWillMount != "function") ||
            ((y = f.state),
            typeof f.componentWillMount == "function" && f.componentWillMount(),
            typeof f.UNSAFE_componentWillMount == "function" &&
              f.UNSAFE_componentWillMount(),
            y !== f.state && xf.enqueueReplaceState(f, f.state, null),
            Lr(e, r, f, u),
            Or(),
            (f.state = e.memoizedState)),
          typeof f.componentDidMount == "function" && (e.flags |= 4194308),
          (r = !0);
      } else if (t === null) {
        f = e.stateNode;
        var S = e.memoizedProps,
          L = ts(a, S);
        f.props = L;
        var G = f.context,
          Q = a.contextType;
        (y = xs), typeof Q == "object" && Q !== null && (y = nn(Q));
        var W = a.getDerivedStateFromProps;
        (Q =
          typeof W == "function" ||
          typeof f.getSnapshotBeforeUpdate == "function"),
          (S = e.pendingProps !== S),
          Q ||
            (typeof f.UNSAFE_componentWillReceiveProps != "function" &&
              typeof f.componentWillReceiveProps != "function") ||
            ((S || G !== y) && Dp(e, f, r, y)),
          (ci = !1);
        var Y = e.memoizedState;
        (f.state = Y),
          Lr(e, r, f, u),
          Or(),
          (G = e.memoizedState),
          S || Y !== G || ci
            ? (typeof W == "function" &&
                (Ef(e, a, W, r), (G = e.memoizedState)),
              (L = ci || jp(e, a, L, r, Y, G, y))
                ? (Q ||
                    (typeof f.UNSAFE_componentWillMount != "function" &&
                      typeof f.componentWillMount != "function") ||
                    (typeof f.componentWillMount == "function" &&
                      f.componentWillMount(),
                    typeof f.UNSAFE_componentWillMount == "function" &&
                      f.UNSAFE_componentWillMount()),
                  typeof f.componentDidMount == "function" &&
                    (e.flags |= 4194308))
                : (typeof f.componentDidMount == "function" &&
                    (e.flags |= 4194308),
                  (e.memoizedProps = r),
                  (e.memoizedState = G)),
              (f.props = r),
              (f.state = G),
              (f.context = y),
              (r = L))
            : (typeof f.componentDidMount == "function" && (e.flags |= 4194308),
              (r = !1));
      } else {
        (f = e.stateNode),
          Pc(t, e),
          (y = e.memoizedProps),
          (Q = ts(a, y)),
          (f.props = Q),
          (W = e.pendingProps),
          (Y = f.context),
          (G = a.contextType),
          (L = xs),
          typeof G == "object" && G !== null && (L = nn(G)),
          (S = a.getDerivedStateFromProps),
          (G =
            typeof S == "function" ||
            typeof f.getSnapshotBeforeUpdate == "function") ||
            (typeof f.UNSAFE_componentWillReceiveProps != "function" &&
              typeof f.componentWillReceiveProps != "function") ||
            ((y !== W || Y !== L) && Dp(e, f, r, L)),
          (ci = !1),
          (Y = e.memoizedState),
          (f.state = Y),
          Lr(e, r, f, u),
          Or();
        var K = e.memoizedState;
        y !== W ||
        Y !== K ||
        ci ||
        (t !== null && t.dependencies !== null && $o(t.dependencies))
          ? (typeof S == "function" && (Ef(e, a, S, r), (K = e.memoizedState)),
            (Q =
              ci ||
              jp(e, a, Q, r, Y, K, L) ||
              (t !== null && t.dependencies !== null && $o(t.dependencies)))
              ? (G ||
                  (typeof f.UNSAFE_componentWillUpdate != "function" &&
                    typeof f.componentWillUpdate != "function") ||
                  (typeof f.componentWillUpdate == "function" &&
                    f.componentWillUpdate(r, K, L),
                  typeof f.UNSAFE_componentWillUpdate == "function" &&
                    f.UNSAFE_componentWillUpdate(r, K, L)),
                typeof f.componentDidUpdate == "function" && (e.flags |= 4),
                typeof f.getSnapshotBeforeUpdate == "function" &&
                  (e.flags |= 1024))
              : (typeof f.componentDidUpdate != "function" ||
                  (y === t.memoizedProps && Y === t.memoizedState) ||
                  (e.flags |= 4),
                typeof f.getSnapshotBeforeUpdate != "function" ||
                  (y === t.memoizedProps && Y === t.memoizedState) ||
                  (e.flags |= 1024),
                (e.memoizedProps = r),
                (e.memoizedState = K)),
            (f.props = r),
            (f.state = K),
            (f.context = L),
            (r = Q))
          : (typeof f.componentDidUpdate != "function" ||
              (y === t.memoizedProps && Y === t.memoizedState) ||
              (e.flags |= 4),
            typeof f.getSnapshotBeforeUpdate != "function" ||
              (y === t.memoizedProps && Y === t.memoizedState) ||
              (e.flags |= 1024),
            (r = !1));
      }
      return (
        (f = r),
        ou(t, e),
        (r = (e.flags & 128) !== 0),
        f || r
          ? ((f = e.stateNode),
            (a =
              r && typeof a.getDerivedStateFromError != "function"
                ? null
                : f.render()),
            (e.flags |= 1),
            t !== null && r
              ? ((e.child = Wi(e, t.child, null, u)),
                (e.child = Wi(e, null, a, u)))
              : ln(t, e, a, u),
            (e.memoizedState = f.state),
            (t = e.child))
          : (t = Na(t, e, u)),
        t
      );
    }
    function Zp(t, e, a, r) {
      return Xi(), (e.flags |= 256), ln(t, e, a, r), e.child;
    }
    var _f = {
      dehydrated: null,
      treeContext: null,
      retryLane: 0,
      hydrationErrors: null,
    };
    function wf(t) {
      return { baseLanes: t, cachePool: zm() };
    }
    function Cf(t, e, a) {
      return (t = t !== null ? t.childLanes & ~a : 0), e && (t |= el), t;
    }
    function Qp(t, e, a) {
      var r = e.pendingProps,
        u = !1,
        f = (e.flags & 128) !== 0,
        y;
      if (
        ((y = f) ||
          (y =
            t !== null && t.memoizedState === null
              ? !1
              : (De.current & 2) !== 0),
        y && ((u = !0), (e.flags &= -129)),
        (y = (e.flags & 32) !== 0),
        (e.flags &= -33),
        t === null)
      ) {
        if (Qt) {
          if (
            (u ? hi(e) : mi(),
            (t = be)
              ? ((t = l0(t, hl)),
                (t = t !== null && t.data !== "&" ? t : null),
                t !== null &&
                  ((e.memoizedState = {
                    dehydrated: t,
                    treeContext: si !== null ? { id: Fl, overflow: ta } : null,
                    retryLane: 536870912,
                    hydrationErrors: null,
                  }),
                  (a = Cm(t)),
                  (a.return = e),
                  (e.child = a),
                  (en = e),
                  (be = null)))
              : (t = null),
            t === null)
          )
            throw oi(e);
          return cd(t) ? (e.lanes = 32) : (e.lanes = 536870912), null;
        }
        var S = r.children;
        return (
          (r = r.fallback),
          u
            ? (mi(),
              (u = e.mode),
              (S = uu({ mode: "hidden", children: S }, u)),
              (r = Vi(r, u, a, null)),
              (S.return = e),
              (r.return = e),
              (S.sibling = r),
              (e.child = S),
              (r = e.child),
              (r.memoizedState = wf(a)),
              (r.childLanes = Cf(t, y, a)),
              (e.memoizedState = _f),
              qr(null, r))
            : (hi(e), Of(e, S))
        );
      }
      var L = t.memoizedState;
      if (L !== null && ((S = L.dehydrated), S !== null)) {
        if (f)
          e.flags & 256
            ? (hi(e), (e.flags &= -257), (e = Lf(t, e, a)))
            : e.memoizedState !== null
            ? (mi(), (e.child = t.child), (e.flags |= 128), (e = null))
            : (mi(),
              (S = r.fallback),
              (u = e.mode),
              (r = uu({ mode: "visible", children: r.children }, u)),
              (S = Vi(S, u, a, null)),
              (S.flags |= 2),
              (r.return = e),
              (S.return = e),
              (r.sibling = S),
              (e.child = r),
              Wi(e, t.child, null, a),
              (r = e.child),
              (r.memoizedState = wf(a)),
              (r.childLanes = Cf(t, y, a)),
              (e.memoizedState = _f),
              (e = qr(null, r)));
        else if ((hi(e), cd(S))) {
          if (((y = S.nextSibling && S.nextSibling.dataset), y)) var G = y.dgst;
          (y = G),
            (r = Error(s(419))),
            (r.stack = ""),
            (r.digest = y),
            Tr({ value: r, source: null, stack: null }),
            (e = Lf(t, e, a));
        } else if (
          (ze || _s(t, e, a, !1), (y = (a & t.childLanes) !== 0), ze || y)
        ) {
          if (
            ((y = he),
            y !== null && ((r = Va(y, a)), r !== 0 && r !== L.retryLane))
          )
            throw ((L.retryLane = r), Yi(t, r), zn(y, t, r), Af);
          ud(S) || bu(), (e = Lf(t, e, a));
        } else
          ud(S)
            ? ((e.flags |= 192), (e.child = t.child), (e = null))
            : ((t = L.treeContext),
              (be = pl(S.nextSibling)),
              (en = e),
              (Qt = !0),
              (ri = null),
              (hl = !1),
              t !== null && Rm(e, t),
              (e = Of(e, r.children)),
              (e.flags |= 4096));
        return e;
      }
      return u
        ? (mi(),
          (S = r.fallback),
          (u = e.mode),
          (L = t.child),
          (G = L.sibling),
          (r = va(L, { mode: "hidden", children: r.children })),
          (r.subtreeFlags = L.subtreeFlags & 65011712),
          G !== null
            ? (S = va(G, S))
            : ((S = Vi(S, u, a, null)), (S.flags |= 2)),
          (S.return = e),
          (r.return = e),
          (r.sibling = S),
          (e.child = r),
          qr(null, r),
          (r = e.child),
          (S = t.child.memoizedState),
          S === null
            ? (S = wf(a))
            : ((u = S.cachePool),
              u !== null
                ? ((L = qe._currentValue),
                  (u = u.parent !== L ? { parent: L, pool: L } : u))
                : (u = zm()),
              (S = { baseLanes: S.baseLanes | a, cachePool: u })),
          (r.memoizedState = S),
          (r.childLanes = Cf(t, y, a)),
          (e.memoizedState = _f),
          qr(t.child, r))
        : (hi(e),
          (a = t.child),
          (t = a.sibling),
          (a = va(a, { mode: "visible", children: r.children })),
          (a.return = e),
          (a.sibling = null),
          t !== null &&
            ((y = e.deletions),
            y === null ? ((e.deletions = [t]), (e.flags |= 16)) : y.push(t)),
          (e.child = a),
          (e.memoizedState = null),
          a);
    }
    function Of(t, e) {
      return (
        (e = uu({ mode: "visible", children: e }, t.mode)),
        (e.return = t),
        (t.child = e)
      );
    }
    function uu(t, e) {
      return (t = Pn(22, t, null, e)), (t.lanes = 0), t;
    }
    function Lf(t, e, a) {
      return (
        Wi(e, t.child, null, a),
        (t = Of(e, e.pendingProps.children)),
        (t.flags |= 2),
        (e.memoizedState = null),
        t
      );
    }
    function Jp(t, e, a) {
      t.lanes |= e;
      var r = t.alternate;
      r !== null && (r.lanes |= e), Yc(t.return, e, a);
    }
    function Rf(t, e, a, r, u, f) {
      var y = t.memoizedState;
      y === null
        ? (t.memoizedState = {
            isBackwards: e,
            rendering: null,
            renderingStartTime: 0,
            last: r,
            tail: a,
            tailMode: u,
            treeForkCount: f,
          })
        : ((y.isBackwards = e),
          (y.rendering = null),
          (y.renderingStartTime = 0),
          (y.last = r),
          (y.tail = a),
          (y.tailMode = u),
          (y.treeForkCount = f));
    }
    function Pp(t, e, a) {
      var r = e.pendingProps,
        u = r.revealOrder,
        f = r.tail;
      r = r.children;
      var y = De.current,
        S = (y & 2) !== 0;
      if (
        (S ? ((y = (y & 1) | 2), (e.flags |= 128)) : (y &= 1),
        Z(De, y),
        ln(t, e, r, a),
        (r = Qt ? xr : 0),
        !S && t !== null && (t.flags & 128) !== 0)
      )
        t: for (t = e.child; t !== null; ) {
          if (t.tag === 13) t.memoizedState !== null && Jp(t, a, e);
          else if (t.tag === 19) Jp(t, a, e);
          else if (t.child !== null) {
            (t.child.return = t), (t = t.child);
            continue;
          }
          if (t === e) break t;
          for (; t.sibling === null; ) {
            if (t.return === null || t.return === e) break t;
            t = t.return;
          }
          (t.sibling.return = t.return), (t = t.sibling);
        }
      switch (u) {
        case "forwards":
          for (a = e.child, u = null; a !== null; )
            (t = a.alternate),
              t !== null && Po(t) === null && (u = a),
              (a = a.sibling);
          (a = u),
            a === null
              ? ((u = e.child), (e.child = null))
              : ((u = a.sibling), (a.sibling = null)),
            Rf(e, !1, u, a, f, r);
          break;
        case "backwards":
        case "unstable_legacy-backwards":
          for (a = null, u = e.child, e.child = null; u !== null; ) {
            if (((t = u.alternate), t !== null && Po(t) === null)) {
              e.child = u;
              break;
            }
            (t = u.sibling), (u.sibling = a), (a = u), (u = t);
          }
          Rf(e, !0, a, null, f, r);
          break;
        case "together":
          Rf(e, !1, null, null, void 0, r);
          break;
        default:
          e.memoizedState = null;
      }
      return e.child;
    }
    function Na(t, e, a) {
      if (
        (t !== null && (e.dependencies = t.dependencies),
        (yi |= e.lanes),
        (a & e.childLanes) === 0)
      )
        if (t !== null) {
          if ((_s(t, e, a, !1), (a & e.childLanes) === 0)) return null;
        } else return null;
      if (t !== null && e.child !== t.child) throw Error(s(153));
      if (e.child !== null) {
        for (
          t = e.child, a = va(t, t.pendingProps), e.child = a, a.return = e;
          t.sibling !== null;

        )
          (t = t.sibling),
            (a = a.sibling = va(t, t.pendingProps)),
            (a.return = e);
        a.sibling = null;
      }
      return e.child;
    }
    function jf(t, e) {
      return (t.lanes & e) !== 0
        ? !0
        : ((t = t.dependencies), !!(t !== null && $o(t)));
    }
    function Iv(t, e, a) {
      switch (e.tag) {
        case 3:
          bt(e, e.stateNode.containerInfo),
            ui(e, qe, t.memoizedState.cache),
            Xi();
          break;
        case 27:
        case 5:
          qt(e);
          break;
        case 4:
          bt(e, e.stateNode.containerInfo);
          break;
        case 10:
          ui(e, e.type, e.memoizedProps.value);
          break;
        case 31:
          if (e.memoizedState !== null) return (e.flags |= 128), nf(e), null;
          break;
        case 13:
          var r = e.memoizedState;
          if (r !== null)
            return r.dehydrated !== null
              ? (hi(e), (e.flags |= 128), null)
              : (a & e.child.childLanes) !== 0
              ? Qp(t, e, a)
              : (hi(e), (t = Na(t, e, a)), t !== null ? t.sibling : null);
          hi(e);
          break;
        case 19:
          var u = (t.flags & 128) !== 0;
          if (
            ((r = (a & e.childLanes) !== 0),
            r || (_s(t, e, a, !1), (r = (a & e.childLanes) !== 0)),
            u)
          ) {
            if (r) return Pp(t, e, a);
            e.flags |= 128;
          }
          if (
            ((u = e.memoizedState),
            u !== null &&
              ((u.rendering = null), (u.tail = null), (u.lastEffect = null)),
            Z(De, De.current),
            r)
          )
            break;
          return null;
        case 22:
          return (e.lanes = 0), $p(t, e, a, e.pendingProps);
        case 24:
          ui(e, qe, t.memoizedState.cache);
      }
      return Na(t, e, a);
    }
    function Wp(t, e, a) {
      if (t !== null)
        if (t.memoizedProps !== e.pendingProps) ze = !0;
        else {
          if (!jf(t, a) && (e.flags & 128) === 0) return (ze = !1), Iv(t, e, a);
          ze = (t.flags & 131072) !== 0;
        }
      else (ze = !1), Qt && (e.flags & 1048576) !== 0 && Lm(e, xr, e.index);
      switch (((e.lanes = 0), e.tag)) {
        case 16:
          t: {
            var r = e.pendingProps;
            if (((t = Ji(e.elementType)), (e.type = t), typeof t == "function"))
              Uc(t)
                ? ((r = ts(t, r)), (e.tag = 1), (e = Kp(null, e, t, r, a)))
                : ((e.tag = 0), (e = Nf(null, e, t, r, a)));
            else {
              if (t != null) {
                var u = t.$$typeof;
                if (u === at) {
                  (e.tag = 11), (e = Hp(null, e, t, r, a));
                  break t;
                } else if (u === lt) {
                  (e.tag = 14), (e = Ip(null, e, t, r, a));
                  break t;
                }
              }
              throw ((e = ut(t) || t), Error(s(306, e, "")));
            }
          }
          return e;
        case 0:
          return Nf(t, e, e.type, e.pendingProps, a);
        case 1:
          return (r = e.type), (u = ts(r, e.pendingProps)), Kp(t, e, r, u, a);
        case 3:
          t: {
            if ((bt(e, e.stateNode.containerInfo), t === null))
              throw Error(s(387));
            r = e.pendingProps;
            var f = e.memoizedState;
            (u = f.element), Pc(t, e), Lr(e, r, null, a);
            var y = e.memoizedState;
            if (
              ((r = y.cache),
              ui(e, qe, r),
              r !== f.cache && Vc(e, [qe], a, !0),
              Or(),
              (r = y.element),
              f.isDehydrated)
            )
              if (
                ((f = { element: r, isDehydrated: !1, cache: y.cache }),
                (e.updateQueue.baseState = f),
                (e.memoizedState = f),
                e.flags & 256)
              ) {
                e = Zp(t, e, r, a);
                break t;
              } else if (r !== u) {
                (u = cl(Error(s(424)), e)), Tr(u), (e = Zp(t, e, r, a));
                break t;
              } else {
                switch (((t = e.stateNode.containerInfo), t.nodeType)) {
                  case 9:
                    t = t.body;
                    break;
                  default:
                    t = t.nodeName === "HTML" ? t.ownerDocument.body : t;
                }
                for (
                  be = pl(t.firstChild),
                    en = e,
                    Qt = !0,
                    ri = null,
                    hl = !0,
                    a = $m(e, null, r, a),
                    e.child = a;
                  a;

                )
                  (a.flags = (a.flags & -3) | 4096), (a = a.sibling);
              }
            else {
              if ((Xi(), r === u)) {
                e = Na(t, e, a);
                break t;
              }
              ln(t, e, r, a);
            }
            e = e.child;
          }
          return e;
        case 26:
          return (
            ou(t, e),
            t === null
              ? (a = u0(e.type, null, e.pendingProps, null))
                ? (e.memoizedState = a)
                : Qt ||
                  ((a = e.type),
                  (t = e.pendingProps),
                  (r = Nu(mt.current).createElement(a)),
                  (r[xe] = e),
                  (r[oe] = t),
                  an(r, a, t),
                  Dt(r),
                  (e.stateNode = r))
              : (e.memoizedState = u0(
                  e.type,
                  t.memoizedProps,
                  e.pendingProps,
                  t.memoizedState
                )),
            null
          );
        case 27:
          return (
            qt(e),
            t === null &&
              Qt &&
              ((r = e.stateNode = s0(e.type, e.pendingProps, mt.current)),
              (en = e),
              (hl = !0),
              (u = be),
              xi(e.type) ? ((fd = u), (be = pl(r.firstChild))) : (be = u)),
            ln(t, e, e.pendingProps.children, a),
            ou(t, e),
            t === null && (e.flags |= 4194304),
            e.child
          );
        case 5:
          return (
            t === null &&
              Qt &&
              ((u = r = be) &&
                ((r = yS(r, e.type, e.pendingProps, hl)),
                r !== null
                  ? ((e.stateNode = r),
                    (en = e),
                    (be = pl(r.firstChild)),
                    (hl = !1),
                    (u = !0))
                  : (u = !1)),
              u || oi(e)),
            qt(e),
            (u = e.type),
            (f = e.pendingProps),
            (y = t !== null ? t.memoizedProps : null),
            (r = f.children),
            sd(u, f) ? (r = null) : y !== null && sd(u, y) && (e.flags |= 32),
            e.memoizedState !== null &&
              ((u = af(t, e, jv, null, null, a)), (Jr._currentValue = u)),
            ou(t, e),
            ln(t, e, r, a),
            e.child
          );
        case 6:
          return (
            t === null &&
              Qt &&
              ((t = a = be) &&
                ((a = bS(a, e.pendingProps, hl)),
                a !== null
                  ? ((e.stateNode = a), (en = e), (be = null), (t = !0))
                  : (t = !1)),
              t || oi(e)),
            null
          );
        case 13:
          return Qp(t, e, a);
        case 4:
          return (
            bt(e, e.stateNode.containerInfo),
            (r = e.pendingProps),
            t === null ? (e.child = Wi(e, null, r, a)) : ln(t, e, r, a),
            e.child
          );
        case 11:
          return Hp(t, e, e.type, e.pendingProps, a);
        case 7:
          return ln(t, e, e.pendingProps, a), e.child;
        case 8:
          return ln(t, e, e.pendingProps.children, a), e.child;
        case 12:
          return ln(t, e, e.pendingProps.children, a), e.child;
        case 10:
          return (
            (r = e.pendingProps),
            ui(e, e.type, r.value),
            ln(t, e, r.children, a),
            e.child
          );
        case 9:
          return (
            (u = e.type._context),
            (r = e.pendingProps.children),
            Zi(e),
            (u = nn(u)),
            (r = r(u)),
            (e.flags |= 1),
            ln(t, e, r, a),
            e.child
          );
        case 14:
          return Ip(t, e, e.type, e.pendingProps, a);
        case 15:
          return Gp(t, e, e.type, e.pendingProps, a);
        case 19:
          return Pp(t, e, a);
        case 31:
          return Hv(t, e, a);
        case 22:
          return $p(t, e, a, e.pendingProps);
        case 24:
          return (
            Zi(e),
            (r = nn(qe)),
            t === null
              ? ((u = Zc()),
                u === null &&
                  ((u = he),
                  (f = Xc()),
                  (u.pooledCache = f),
                  f.refCount++,
                  f !== null && (u.pooledCacheLanes |= a),
                  (u = f)),
                (e.memoizedState = { parent: r, cache: u }),
                Jc(e),
                ui(e, qe, u))
              : ((t.lanes & a) !== 0 && (Pc(t, e), Lr(e, null, null, a), Or()),
                (u = t.memoizedState),
                (f = e.memoizedState),
                u.parent !== r
                  ? ((u = { parent: r, cache: r }),
                    (e.memoizedState = u),
                    e.lanes === 0 &&
                      (e.memoizedState = e.updateQueue.baseState = u),
                    ui(e, qe, r))
                  : ((r = f.cache),
                    ui(e, qe, r),
                    r !== u.cache && Vc(e, [qe], a, !0))),
            ln(t, e, e.pendingProps.children, a),
            e.child
          );
        case 29:
          throw e.pendingProps;
      }
      throw Error(s(156, e.tag));
    }
    function _a(t) {
      t.flags |= 4;
    }
    function Df(t, e, a, r, u) {
      if (((e = (t.mode & 32) !== 0) && (e = !1), e)) {
        if (((t.flags |= 16777216), (u & 335544128) === u))
          if (t.stateNode.complete) t.flags |= 8192;
          else if (Ng()) t.flags |= 8192;
          else throw ((Pi = Ko), Qc);
      } else t.flags &= -16777217;
    }
    function Fp(t, e) {
      if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
        t.flags &= -16777217;
      else if (((t.flags |= 16777216), !m0(e)))
        if (Ng()) t.flags |= 8192;
        else throw ((Pi = Ko), Qc);
    }
    function cu(t, e) {
      e !== null && (t.flags |= 4),
        t.flags & 16384 &&
          ((e = t.tag !== 22 ? bn() : 536870912), (t.lanes |= e), (Bs |= e));
    }
    function Ur(t, e) {
      if (!Qt)
        switch (t.tailMode) {
          case "hidden":
            e = t.tail;
            for (var a = null; e !== null; )
              e.alternate !== null && (a = e), (e = e.sibling);
            a === null ? (t.tail = null) : (a.sibling = null);
            break;
          case "collapsed":
            a = t.tail;
            for (var r = null; a !== null; )
              a.alternate !== null && (r = a), (a = a.sibling);
            r === null
              ? e || t.tail === null
                ? (t.tail = null)
                : (t.tail.sibling = null)
              : (r.sibling = null);
        }
    }
    function ve(t) {
      var e = t.alternate !== null && t.alternate.child === t.child,
        a = 0,
        r = 0;
      if (e)
        for (var u = t.child; u !== null; )
          (a |= u.lanes | u.childLanes),
            (r |= u.subtreeFlags & 65011712),
            (r |= u.flags & 65011712),
            (u.return = t),
            (u = u.sibling);
      else
        for (u = t.child; u !== null; )
          (a |= u.lanes | u.childLanes),
            (r |= u.subtreeFlags),
            (r |= u.flags),
            (u.return = t),
            (u = u.sibling);
      return (t.subtreeFlags |= r), (t.childLanes = a), e;
    }
    function Gv(t, e, a) {
      var r = e.pendingProps;
      switch ((Hc(e), e.tag)) {
        case 16:
        case 15:
        case 0:
        case 11:
        case 7:
        case 8:
        case 12:
        case 9:
        case 14:
          return ve(e), null;
        case 1:
          return ve(e), null;
        case 3:
          return (
            (a = e.stateNode),
            (r = null),
            t !== null && (r = t.memoizedState.cache),
            e.memoizedState.cache !== r && (e.flags |= 2048),
            xa(qe),
            Nt(),
            a.pendingContext &&
              ((a.context = a.pendingContext), (a.pendingContext = null)),
            (t === null || t.child === null) &&
              (Ns(e)
                ? _a(e)
                : t === null ||
                  (t.memoizedState.isDehydrated && (e.flags & 256) === 0) ||
                  ((e.flags |= 1024), Gc())),
            ve(e),
            null
          );
        case 26:
          var u = e.type,
            f = e.memoizedState;
          return (
            t === null
              ? (_a(e),
                f !== null ? (ve(e), Fp(e, f)) : (ve(e), Df(e, u, null, r, a)))
              : f
              ? f !== t.memoizedState
                ? (_a(e), ve(e), Fp(e, f))
                : (ve(e), (e.flags &= -16777217))
              : ((t = t.memoizedProps),
                t !== r && _a(e),
                ve(e),
                Df(e, u, t, r, a)),
            null
          );
        case 27:
          if (
            (Bt(e),
            (a = mt.current),
            (u = e.type),
            t !== null && e.stateNode != null)
          )
            t.memoizedProps !== r && _a(e);
          else {
            if (!r) {
              if (e.stateNode === null) throw Error(s(166));
              return ve(e), null;
            }
            (t = it.current),
              Ns(e) ? jm(e) : ((t = s0(u, r, a)), (e.stateNode = t), _a(e));
          }
          return ve(e), null;
        case 5:
          if ((Bt(e), (u = e.type), t !== null && e.stateNode != null))
            t.memoizedProps !== r && _a(e);
          else {
            if (!r) {
              if (e.stateNode === null) throw Error(s(166));
              return ve(e), null;
            }
            if (((f = it.current), Ns(e))) jm(e);
            else {
              var y = Nu(mt.current);
              switch (f) {
                case 1:
                  f = y.createElementNS("http://www.w3.org/2000/svg", u);
                  break;
                case 2:
                  f = y.createElementNS(
                    "http://www.w3.org/1998/Math/MathML",
                    u
                  );
                  break;
                default:
                  switch (u) {
                    case "svg":
                      f = y.createElementNS("http://www.w3.org/2000/svg", u);
                      break;
                    case "math":
                      f = y.createElementNS(
                        "http://www.w3.org/1998/Math/MathML",
                        u
                      );
                      break;
                    case "script":
                      (f = y.createElement("div")),
                        (f.innerHTML = "<script></script>"),
                        (f = f.removeChild(f.firstChild));
                      break;
                    case "select":
                      (f =
                        typeof r.is == "string"
                          ? y.createElement("select", { is: r.is })
                          : y.createElement("select")),
                        r.multiple
                          ? (f.multiple = !0)
                          : r.size && (f.size = r.size);
                      break;
                    default:
                      f =
                        typeof r.is == "string"
                          ? y.createElement(u, { is: r.is })
                          : y.createElement(u);
                  }
              }
              (f[xe] = e), (f[oe] = r);
              t: for (y = e.child; y !== null; ) {
                if (y.tag === 5 || y.tag === 6) f.appendChild(y.stateNode);
                else if (y.tag !== 4 && y.tag !== 27 && y.child !== null) {
                  (y.child.return = y), (y = y.child);
                  continue;
                }
                if (y === e) break t;
                for (; y.sibling === null; ) {
                  if (y.return === null || y.return === e) break t;
                  y = y.return;
                }
                (y.sibling.return = y.return), (y = y.sibling);
              }
              e.stateNode = f;
              t: switch ((an(f, u, r), u)) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  r = !!r.autoFocus;
                  break t;
                case "img":
                  r = !0;
                  break t;
                default:
                  r = !1;
              }
              r && _a(e);
            }
          }
          return (
            ve(e),
            Df(
              e,
              e.type,
              t === null ? null : t.memoizedProps,
              e.pendingProps,
              a
            ),
            null
          );
        case 6:
          if (t && e.stateNode != null) t.memoizedProps !== r && _a(e);
          else {
            if (typeof r != "string" && e.stateNode === null)
              throw Error(s(166));
            if (((t = mt.current), Ns(e))) {
              if (
                ((t = e.stateNode),
                (a = e.memoizedProps),
                (r = null),
                (u = en),
                u !== null)
              )
                switch (u.tag) {
                  case 27:
                  case 5:
                    r = u.memoizedProps;
                }
              (t[xe] = e),
                (t = !!(
                  t.nodeValue === a ||
                  (r !== null && r.suppressHydrationWarning === !0) ||
                  Qg(t.nodeValue, a)
                )),
                t || oi(e, !0);
            } else
              (t = Nu(t).createTextNode(r)), (t[xe] = e), (e.stateNode = t);
          }
          return ve(e), null;
        case 31:
          if (((a = e.memoizedState), t === null || t.memoizedState !== null)) {
            if (((r = Ns(e)), a !== null)) {
              if (t === null) {
                if (!r) throw Error(s(318));
                if (
                  ((t = e.memoizedState),
                  (t = t !== null ? t.dehydrated : null),
                  !t)
                )
                  throw Error(s(557));
                t[xe] = e;
              } else
                Xi(),
                  (e.flags & 128) === 0 && (e.memoizedState = null),
                  (e.flags |= 4);
              ve(e), (t = !1);
            } else
              (a = Gc()),
                t !== null &&
                  t.memoizedState !== null &&
                  (t.memoizedState.hydrationErrors = a),
                (t = !0);
            if (!t) return e.flags & 256 ? (Fn(e), e) : (Fn(e), null);
            if ((e.flags & 128) !== 0) throw Error(s(558));
          }
          return ve(e), null;
        case 13:
          if (
            ((r = e.memoizedState),
            t === null ||
              (t.memoizedState !== null && t.memoizedState.dehydrated !== null))
          ) {
            if (((u = Ns(e)), r !== null && r.dehydrated !== null)) {
              if (t === null) {
                if (!u) throw Error(s(318));
                if (
                  ((u = e.memoizedState),
                  (u = u !== null ? u.dehydrated : null),
                  !u)
                )
                  throw Error(s(317));
                u[xe] = e;
              } else
                Xi(),
                  (e.flags & 128) === 0 && (e.memoizedState = null),
                  (e.flags |= 4);
              ve(e), (u = !1);
            } else
              (u = Gc()),
                t !== null &&
                  t.memoizedState !== null &&
                  (t.memoizedState.hydrationErrors = u),
                (u = !0);
            if (!u) return e.flags & 256 ? (Fn(e), e) : (Fn(e), null);
          }
          return (
            Fn(e),
            (e.flags & 128) !== 0
              ? ((e.lanes = a), e)
              : ((a = r !== null),
                (t = t !== null && t.memoizedState !== null),
                a &&
                  ((r = e.child),
                  (u = null),
                  r.alternate !== null &&
                    r.alternate.memoizedState !== null &&
                    r.alternate.memoizedState.cachePool !== null &&
                    (u = r.alternate.memoizedState.cachePool.pool),
                  (f = null),
                  r.memoizedState !== null &&
                    r.memoizedState.cachePool !== null &&
                    (f = r.memoizedState.cachePool.pool),
                  f !== u && (r.flags |= 2048)),
                a !== t && a && (e.child.flags |= 8192),
                cu(e, e.updateQueue),
                ve(e),
                null)
          );
        case 4:
          return Nt(), t === null && ed(e.stateNode.containerInfo), ve(e), null;
        case 10:
          return xa(e.type), ve(e), null;
        case 19:
          if ((H(De), (r = e.memoizedState), r === null)) return ve(e), null;
          if (((u = (e.flags & 128) !== 0), (f = r.rendering), f === null))
            if (u) Ur(r, !1);
            else {
              if (Re !== 0 || (t !== null && (t.flags & 128) !== 0))
                for (t = e.child; t !== null; ) {
                  if (((f = Po(t)), f !== null)) {
                    for (
                      e.flags |= 128,
                        Ur(r, !1),
                        t = f.updateQueue,
                        e.updateQueue = t,
                        cu(e, t),
                        e.subtreeFlags = 0,
                        t = a,
                        a = e.child;
                      a !== null;

                    )
                      wm(a, t), (a = a.sibling);
                    return (
                      Z(De, (De.current & 1) | 2),
                      Qt && Sa(e, r.treeForkCount),
                      e.child
                    );
                  }
                  t = t.sibling;
                }
              r.tail !== null &&
                re() > pu &&
                ((e.flags |= 128), (u = !0), Ur(r, !1), (e.lanes = 4194304));
            }
          else {
            if (!u)
              if (((t = Po(f)), t !== null)) {
                if (
                  ((e.flags |= 128),
                  (u = !0),
                  (t = t.updateQueue),
                  (e.updateQueue = t),
                  cu(e, t),
                  Ur(r, !0),
                  r.tail === null &&
                    r.tailMode === "hidden" &&
                    !f.alternate &&
                    !Qt)
                )
                  return ve(e), null;
              } else
                2 * re() - r.renderingStartTime > pu &&
                  a !== 536870912 &&
                  ((e.flags |= 128), (u = !0), Ur(r, !1), (e.lanes = 4194304));
            r.isBackwards
              ? ((f.sibling = e.child), (e.child = f))
              : ((t = r.last),
                t !== null ? (t.sibling = f) : (e.child = f),
                (r.last = f));
          }
          return r.tail !== null
            ? ((t = r.tail),
              (r.rendering = t),
              (r.tail = t.sibling),
              (r.renderingStartTime = re()),
              (t.sibling = null),
              (a = De.current),
              Z(De, u ? (a & 1) | 2 : a & 1),
              Qt && Sa(e, r.treeForkCount),
              t)
            : (ve(e), null);
        case 22:
        case 23:
          return (
            Fn(e),
            ef(),
            (r = e.memoizedState !== null),
            t !== null
              ? (t.memoizedState !== null) !== r && (e.flags |= 8192)
              : r && (e.flags |= 8192),
            r
              ? (a & 536870912) !== 0 &&
                (e.flags & 128) === 0 &&
                (ve(e), e.subtreeFlags & 6 && (e.flags |= 8192))
              : ve(e),
            (a = e.updateQueue),
            a !== null && cu(e, a.retryQueue),
            (a = null),
            t !== null &&
              t.memoizedState !== null &&
              t.memoizedState.cachePool !== null &&
              (a = t.memoizedState.cachePool.pool),
            (r = null),
            e.memoizedState !== null &&
              e.memoizedState.cachePool !== null &&
              (r = e.memoizedState.cachePool.pool),
            r !== a && (e.flags |= 2048),
            t !== null && H(Qi),
            null
          );
        case 24:
          return (
            (a = null),
            t !== null && (a = t.memoizedState.cache),
            e.memoizedState.cache !== a && (e.flags |= 2048),
            xa(qe),
            ve(e),
            null
          );
        case 25:
          return null;
        case 30:
          return null;
      }
      throw Error(s(156, e.tag));
    }
    function $v(t, e) {
      switch ((Hc(e), e.tag)) {
        case 1:
          return (
            (t = e.flags),
            t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
          );
        case 3:
          return (
            xa(qe),
            Nt(),
            (t = e.flags),
            (t & 65536) !== 0 && (t & 128) === 0
              ? ((e.flags = (t & -65537) | 128), e)
              : null
          );
        case 26:
        case 27:
        case 5:
          return Bt(e), null;
        case 31:
          if (e.memoizedState !== null) {
            if ((Fn(e), e.alternate === null)) throw Error(s(340));
            Xi();
          }
          return (
            (t = e.flags),
            t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
          );
        case 13:
          if (
            (Fn(e), (t = e.memoizedState), t !== null && t.dehydrated !== null)
          ) {
            if (e.alternate === null) throw Error(s(340));
            Xi();
          }
          return (
            (t = e.flags),
            t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
          );
        case 19:
          return H(De), null;
        case 4:
          return Nt(), null;
        case 10:
          return xa(e.type), null;
        case 22:
        case 23:
          return (
            Fn(e),
            ef(),
            t !== null && H(Qi),
            (t = e.flags),
            t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
          );
        case 24:
          return xa(qe), null;
        case 25:
          return null;
        default:
          return null;
      }
    }
    function tg(t, e) {
      switch ((Hc(e), e.tag)) {
        case 3:
          xa(qe), Nt();
          break;
        case 26:
        case 27:
        case 5:
          Bt(e);
          break;
        case 4:
          Nt();
          break;
        case 31:
          e.memoizedState !== null && Fn(e);
          break;
        case 13:
          Fn(e);
          break;
        case 19:
          H(De);
          break;
        case 10:
          xa(e.type);
          break;
        case 22:
        case 23:
          Fn(e), ef(), t !== null && H(Qi);
          break;
        case 24:
          xa(qe);
      }
    }
    function zr(t, e) {
      try {
        var a = e.updateQueue,
          r = a !== null ? a.lastEffect : null;
        if (r !== null) {
          var u = r.next;
          a = u;
          do {
            if ((a.tag & t) === t) {
              r = void 0;
              var f = a.create,
                y = a.inst;
              (r = f()), (y.destroy = r);
            }
            a = a.next;
          } while (a !== u);
        }
      } catch (S) {
        ie(e, e.return, S);
      }
    }
    function pi(t, e, a) {
      try {
        var r = e.updateQueue,
          u = r !== null ? r.lastEffect : null;
        if (u !== null) {
          var f = u.next;
          r = f;
          do {
            if ((r.tag & t) === t) {
              var y = r.inst,
                S = y.destroy;
              if (S !== void 0) {
                (y.destroy = void 0), (u = e);
                var L = a,
                  G = S;
                try {
                  G();
                } catch (Q) {
                  ie(u, L, Q);
                }
              }
            }
            r = r.next;
          } while (r !== f);
        }
      } catch (Q) {
        ie(e, e.return, Q);
      }
    }
    function eg(t) {
      var e = t.updateQueue;
      if (e !== null) {
        var a = t.stateNode;
        try {
          Vm(e, a);
        } catch (r) {
          ie(t, t.return, r);
        }
      }
    }
    function ng(t, e, a) {
      (a.props = ts(t.type, t.memoizedProps)), (a.state = t.memoizedState);
      try {
        a.componentWillUnmount();
      } catch (r) {
        ie(t, e, r);
      }
    }
    function Br(t, e) {
      try {
        var a = t.ref;
        if (a !== null) {
          switch (t.tag) {
            case 26:
            case 27:
            case 5:
              var r = t.stateNode;
              break;
            case 30:
              r = t.stateNode;
              break;
            default:
              r = t.stateNode;
          }
          typeof a == "function" ? (t.refCleanup = a(r)) : (a.current = r);
        }
      } catch (u) {
        ie(t, e, u);
      }
    }
    function ea(t, e) {
      var a = t.ref,
        r = t.refCleanup;
      if (a !== null)
        if (typeof r == "function")
          try {
            r();
          } catch (u) {
            ie(t, e, u);
          } finally {
            (t.refCleanup = null),
              (t = t.alternate),
              t != null && (t.refCleanup = null);
          }
        else if (typeof a == "function")
          try {
            a(null);
          } catch (u) {
            ie(t, e, u);
          }
        else a.current = null;
    }
    function lg(t) {
      var e = t.type,
        a = t.memoizedProps,
        r = t.stateNode;
      try {
        t: switch (e) {
          case "button":
          case "input":
          case "select":
          case "textarea":
            a.autoFocus && r.focus();
            break t;
          case "img":
            a.src ? (r.src = a.src) : a.srcSet && (r.srcset = a.srcSet);
        }
      } catch (u) {
        ie(t, t.return, u);
      }
    }
    function Mf(t, e, a) {
      try {
        var r = t.stateNode;
        fS(r, t.type, a, e), (r[oe] = e);
      } catch (u) {
        ie(t, t.return, u);
      }
    }
    function ag(t) {
      return (
        t.tag === 5 ||
        t.tag === 3 ||
        t.tag === 26 ||
        (t.tag === 27 && xi(t.type)) ||
        t.tag === 4
      );
    }
    function qf(t) {
      t: for (;;) {
        for (; t.sibling === null; ) {
          if (t.return === null || ag(t.return)) return null;
          t = t.return;
        }
        for (
          t.sibling.return = t.return, t = t.sibling;
          t.tag !== 5 && t.tag !== 6 && t.tag !== 18;

        ) {
          if (
            (t.tag === 27 && xi(t.type)) ||
            t.flags & 2 ||
            t.child === null ||
            t.tag === 4
          )
            continue t;
          (t.child.return = t), (t = t.child);
        }
        if (!(t.flags & 2)) return t.stateNode;
      }
    }
    function Uf(t, e, a) {
      var r = t.tag;
      if (r === 5 || r === 6)
        (t = t.stateNode),
          e
            ? (a.nodeType === 9
                ? a.body
                : a.nodeName === "HTML"
                ? a.ownerDocument.body
                : a
              ).insertBefore(t, e)
            : ((e =
                a.nodeType === 9
                  ? a.body
                  : a.nodeName === "HTML"
                  ? a.ownerDocument.body
                  : a),
              e.appendChild(t),
              (a = a._reactRootContainer),
              a != null || e.onclick !== null || (e.onclick = jn));
      else if (
        r !== 4 &&
        (r === 27 && xi(t.type) && ((a = t.stateNode), (e = null)),
        (t = t.child),
        t !== null)
      )
        for (Uf(t, e, a), t = t.sibling; t !== null; )
          Uf(t, e, a), (t = t.sibling);
    }
    function fu(t, e, a) {
      var r = t.tag;
      if (r === 5 || r === 6)
        (t = t.stateNode), e ? a.insertBefore(t, e) : a.appendChild(t);
      else if (
        r !== 4 &&
        (r === 27 && xi(t.type) && (a = t.stateNode), (t = t.child), t !== null)
      )
        for (fu(t, e, a), t = t.sibling; t !== null; )
          fu(t, e, a), (t = t.sibling);
    }
    function ig(t) {
      var e = t.stateNode,
        a = t.memoizedProps;
      try {
        for (var r = t.type, u = e.attributes; u.length; )
          e.removeAttributeNode(u[0]);
        an(e, r, a), (e[xe] = t), (e[oe] = a);
      } catch (f) {
        ie(t, t.return, f);
      }
    }
    var wa = !1,
      Be = !1,
      zf = !1,
      sg = typeof WeakSet == "function" ? WeakSet : Set,
      Pe = null;
    function Yv(t, e) {
      if (((t = t.containerInfo), (ad = ju), (t = bm(t)), Oc(t))) {
        if ("selectionStart" in t)
          var a = { start: t.selectionStart, end: t.selectionEnd };
        else
          t: {
            a = ((a = t.ownerDocument) && a.defaultView) || window;
            var r = a.getSelection && a.getSelection();
            if (r && r.rangeCount !== 0) {
              a = r.anchorNode;
              var u = r.anchorOffset,
                f = r.focusNode;
              r = r.focusOffset;
              try {
                a.nodeType, f.nodeType;
              } catch {
                a = null;
                break t;
              }
              var y = 0,
                S = -1,
                L = -1,
                G = 0,
                Q = 0,
                W = t,
                Y = null;
              e: for (;;) {
                for (
                  var K;
                  W !== a || (u !== 0 && W.nodeType !== 3) || (S = y + u),
                    W !== f || (r !== 0 && W.nodeType !== 3) || (L = y + r),
                    W.nodeType === 3 && (y += W.nodeValue.length),
                    (K = W.firstChild) !== null;

                )
                  (Y = W), (W = K);
                for (;;) {
                  if (W === t) break e;
                  if (
                    (Y === a && ++G === u && (S = y),
                    Y === f && ++Q === r && (L = y),
                    (K = W.nextSibling) !== null)
                  )
                    break;
                  (W = Y), (Y = W.parentNode);
                }
                W = K;
              }
              a = S === -1 || L === -1 ? null : { start: S, end: L };
            } else a = null;
          }
        a = a || { start: 0, end: 0 };
      } else a = null;
      for (
        id = { focusedElem: t, selectionRange: a }, ju = !1, Pe = e;
        Pe !== null;

      )
        if (
          ((e = Pe), (t = e.child), (e.subtreeFlags & 1028) !== 0 && t !== null)
        )
          (t.return = e), (Pe = t);
        else
          for (; Pe !== null; ) {
            switch (((e = Pe), (f = e.alternate), (t = e.flags), e.tag)) {
              case 0:
                if (
                  (t & 4) !== 0 &&
                  ((t = e.updateQueue),
                  (t = t !== null ? t.events : null),
                  t !== null)
                )
                  for (a = 0; a < t.length; a++)
                    (u = t[a]), (u.ref.impl = u.nextImpl);
                break;
              case 11:
              case 15:
                break;
              case 1:
                if ((t & 1024) !== 0 && f !== null) {
                  (t = void 0),
                    (a = e),
                    (u = f.memoizedProps),
                    (f = f.memoizedState),
                    (r = a.stateNode);
                  try {
                    var gt = ts(a.type, u);
                    (t = r.getSnapshotBeforeUpdate(gt, f)),
                      (r.__reactInternalSnapshotBeforeUpdate = t);
                  } catch (Lt) {
                    ie(a, a.return, Lt);
                  }
                }
                break;
              case 3:
                if ((t & 1024) !== 0) {
                  if (
                    ((t = e.stateNode.containerInfo), (a = t.nodeType), a === 9)
                  )
                    od(t);
                  else if (a === 1)
                    switch (t.nodeName) {
                      case "HEAD":
                      case "HTML":
                      case "BODY":
                        od(t);
                        break;
                      default:
                        t.textContent = "";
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
                if ((t & 1024) !== 0) throw Error(s(163));
            }
            if (((t = e.sibling), t !== null)) {
              (t.return = e.return), (Pe = t);
              break;
            }
            Pe = e.return;
          }
    }
    function rg(t, e, a) {
      var r = a.flags;
      switch (a.tag) {
        case 0:
        case 11:
        case 15:
          Oa(t, a), r & 4 && zr(5, a);
          break;
        case 1:
          if ((Oa(t, a), r & 4))
            if (((t = a.stateNode), e === null))
              try {
                t.componentDidMount();
              } catch (y) {
                ie(a, a.return, y);
              }
            else {
              var u = ts(a.type, e.memoizedProps);
              e = e.memoizedState;
              try {
                t.componentDidUpdate(
                  u,
                  e,
                  t.__reactInternalSnapshotBeforeUpdate
                );
              } catch (y) {
                ie(a, a.return, y);
              }
            }
          r & 64 && eg(a), r & 512 && Br(a, a.return);
          break;
        case 3:
          if ((Oa(t, a), r & 64 && ((t = a.updateQueue), t !== null))) {
            if (((e = null), a.child !== null))
              switch (a.child.tag) {
                case 27:
                case 5:
                  e = a.child.stateNode;
                  break;
                case 1:
                  e = a.child.stateNode;
              }
            try {
              Vm(t, e);
            } catch (y) {
              ie(a, a.return, y);
            }
          }
          break;
        case 27:
          e === null && r & 4 && ig(a);
        case 26:
        case 5:
          Oa(t, a), e === null && r & 4 && lg(a), r & 512 && Br(a, a.return);
          break;
        case 12:
          Oa(t, a);
          break;
        case 31:
          Oa(t, a), r & 4 && cg(t, a);
          break;
        case 13:
          Oa(t, a),
            r & 4 && fg(t, a),
            r & 64 &&
              ((t = a.memoizedState),
              t !== null &&
                ((t = t.dehydrated),
                t !== null && ((a = Fv.bind(null, a)), vS(t, a))));
          break;
        case 22:
          if (((r = a.memoizedState !== null || wa), !r)) {
            (e = (e !== null && e.memoizedState !== null) || Be), (u = wa);
            var f = Be;
            (wa = r),
              (Be = e) && !f
                ? La(t, a, (a.subtreeFlags & 8772) !== 0)
                : Oa(t, a),
              (wa = u),
              (Be = f);
          }
          break;
        case 30:
          break;
        default:
          Oa(t, a);
      }
    }
    function og(t) {
      var e = t.alternate;
      e !== null && ((t.alternate = null), og(e)),
        (t.child = null),
        (t.deletions = null),
        (t.sibling = null),
        t.tag === 5 && ((e = t.stateNode), e !== null && q(e)),
        (t.stateNode = null),
        (t.return = null),
        (t.dependencies = null),
        (t.memoizedProps = null),
        (t.memoizedState = null),
        (t.pendingProps = null),
        (t.stateNode = null),
        (t.updateQueue = null);
    }
    var Ae = null,
      Dn = !1;
    function Ca(t, e, a) {
      for (a = a.child; a !== null; ) ug(t, e, a), (a = a.sibling);
    }
    function ug(t, e, a) {
      if (Ee && typeof Ee.onCommitFiberUnmount == "function")
        try {
          Ee.onCommitFiberUnmount(wn, a);
        } catch {}
      switch (a.tag) {
        case 26:
          Be || ea(a, e),
            Ca(t, e, a),
            a.memoizedState
              ? a.memoizedState.count--
              : a.stateNode && ((a = a.stateNode), a.parentNode.removeChild(a));
          break;
        case 27:
          Be || ea(a, e);
          var r = Ae,
            u = Dn;
          xi(a.type) && ((Ae = a.stateNode), (Dn = !1)),
            Ca(t, e, a),
            Kr(a.stateNode),
            (Ae = r),
            (Dn = u);
          break;
        case 5:
          Be || ea(a, e);
        case 6:
          if (
            ((r = Ae),
            (u = Dn),
            (Ae = null),
            Ca(t, e, a),
            (Ae = r),
            (Dn = u),
            Ae !== null)
          )
            if (Dn)
              try {
                (Ae.nodeType === 9
                  ? Ae.body
                  : Ae.nodeName === "HTML"
                  ? Ae.ownerDocument.body
                  : Ae
                ).removeChild(a.stateNode);
              } catch (f) {
                ie(a, e, f);
              }
            else
              try {
                Ae.removeChild(a.stateNode);
              } catch (f) {
                ie(a, e, f);
              }
          break;
        case 18:
          Ae !== null &&
            (Dn
              ? ((t = Ae),
                e0(
                  t.nodeType === 9
                    ? t.body
                    : t.nodeName === "HTML"
                    ? t.ownerDocument.body
                    : t,
                  a.stateNode
                ),
                Xs(t))
              : e0(Ae, a.stateNode));
          break;
        case 4:
          (r = Ae),
            (u = Dn),
            (Ae = a.stateNode.containerInfo),
            (Dn = !0),
            Ca(t, e, a),
            (Ae = r),
            (Dn = u);
          break;
        case 0:
        case 11:
        case 14:
        case 15:
          pi(2, a, e), Be || pi(4, a, e), Ca(t, e, a);
          break;
        case 1:
          Be ||
            (ea(a, e),
            (r = a.stateNode),
            typeof r.componentWillUnmount == "function" && ng(a, e, r)),
            Ca(t, e, a);
          break;
        case 21:
          Ca(t, e, a);
          break;
        case 22:
          (Be = (r = Be) || a.memoizedState !== null), Ca(t, e, a), (Be = r);
          break;
        default:
          Ca(t, e, a);
      }
    }
    function cg(t, e) {
      if (
        e.memoizedState === null &&
        ((t = e.alternate), t !== null && ((t = t.memoizedState), t !== null))
      ) {
        t = t.dehydrated;
        try {
          Xs(t);
        } catch (a) {
          ie(e, e.return, a);
        }
      }
    }
    function fg(t, e) {
      if (
        e.memoizedState === null &&
        ((t = e.alternate),
        t !== null &&
          ((t = t.memoizedState),
          t !== null && ((t = t.dehydrated), t !== null)))
      )
        try {
          Xs(t);
        } catch (a) {
          ie(e, e.return, a);
        }
    }
    function Vv(t) {
      switch (t.tag) {
        case 31:
        case 13:
        case 19:
          var e = t.stateNode;
          return e === null && (e = t.stateNode = new sg()), e;
        case 22:
          return (
            (t = t.stateNode),
            (e = t._retryCache),
            e === null && (e = t._retryCache = new sg()),
            e
          );
        default:
          throw Error(s(435, t.tag));
      }
    }
    function du(t, e) {
      var a = Vv(t);
      e.forEach(function (r) {
        if (!a.has(r)) {
          a.add(r);
          var u = tS.bind(null, t, r);
          r.then(u, u);
        }
      });
    }
    function Mn(t, e) {
      var a = e.deletions;
      if (a !== null)
        for (var r = 0; r < a.length; r++) {
          var u = a[r],
            f = t,
            y = e,
            S = y;
          t: for (; S !== null; ) {
            switch (S.tag) {
              case 27:
                if (xi(S.type)) {
                  (Ae = S.stateNode), (Dn = !1);
                  break t;
                }
                break;
              case 5:
                (Ae = S.stateNode), (Dn = !1);
                break t;
              case 3:
              case 4:
                (Ae = S.stateNode.containerInfo), (Dn = !0);
                break t;
            }
            S = S.return;
          }
          if (Ae === null) throw Error(s(160));
          ug(f, y, u),
            (Ae = null),
            (Dn = !1),
            (f = u.alternate),
            f !== null && (f.return = null),
            (u.return = null);
        }
      if (e.subtreeFlags & 13886)
        for (e = e.child; e !== null; ) dg(e, t), (e = e.sibling);
    }
    var Ll = null;
    function dg(t, e) {
      var a = t.alternate,
        r = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Mn(e, t),
            qn(t),
            r & 4 && (pi(3, t, t.return), zr(3, t), pi(5, t, t.return));
          break;
        case 1:
          Mn(e, t),
            qn(t),
            r & 512 && (Be || a === null || ea(a, a.return)),
            r & 64 &&
              wa &&
              ((t = t.updateQueue),
              t !== null &&
                ((r = t.callbacks),
                r !== null &&
                  ((a = t.shared.hiddenCallbacks),
                  (t.shared.hiddenCallbacks = a === null ? r : a.concat(r)))));
          break;
        case 26:
          var u = Ll;
          if (
            (Mn(e, t),
            qn(t),
            r & 512 && (Be || a === null || ea(a, a.return)),
            r & 4)
          ) {
            var f = a !== null ? a.memoizedState : null;
            if (((r = t.memoizedState), a === null))
              if (r === null)
                if (t.stateNode === null) {
                  t: {
                    (r = t.type),
                      (a = t.memoizedProps),
                      (u = u.ownerDocument || u);
                    e: switch (r) {
                      case "title":
                        (f = u.getElementsByTagName("title")[0]),
                          (!f ||
                            f[pt] ||
                            f[xe] ||
                            f.namespaceURI === "http://www.w3.org/2000/svg" ||
                            f.hasAttribute("itemprop")) &&
                            ((f = u.createElement(r)),
                            u.head.insertBefore(
                              f,
                              u.querySelector("head > title")
                            )),
                          an(f, r, a),
                          (f[xe] = t),
                          Dt(f),
                          (r = f);
                        break t;
                      case "link":
                        var y = d0("link", "href", u).get(r + (a.href || ""));
                        if (y) {
                          for (var S = 0; S < y.length; S++)
                            if (
                              ((f = y[S]),
                              f.getAttribute("href") ===
                                (a.href == null || a.href === ""
                                  ? null
                                  : a.href) &&
                                f.getAttribute("rel") ===
                                  (a.rel == null ? null : a.rel) &&
                                f.getAttribute("title") ===
                                  (a.title == null ? null : a.title) &&
                                f.getAttribute("crossorigin") ===
                                  (a.crossOrigin == null
                                    ? null
                                    : a.crossOrigin))
                            ) {
                              y.splice(S, 1);
                              break e;
                            }
                        }
                        (f = u.createElement(r)),
                          an(f, r, a),
                          u.head.appendChild(f);
                        break;
                      case "meta":
                        if (
                          (y = d0("meta", "content", u).get(
                            r + (a.content || "")
                          ))
                        ) {
                          for (S = 0; S < y.length; S++)
                            if (
                              ((f = y[S]),
                              f.getAttribute("content") ===
                                (a.content == null ? null : "" + a.content) &&
                                f.getAttribute("name") ===
                                  (a.name == null ? null : a.name) &&
                                f.getAttribute("property") ===
                                  (a.property == null ? null : a.property) &&
                                f.getAttribute("http-equiv") ===
                                  (a.httpEquiv == null ? null : a.httpEquiv) &&
                                f.getAttribute("charset") ===
                                  (a.charSet == null ? null : a.charSet))
                            ) {
                              y.splice(S, 1);
                              break e;
                            }
                        }
                        (f = u.createElement(r)),
                          an(f, r, a),
                          u.head.appendChild(f);
                        break;
                      default:
                        throw Error(s(468, r));
                    }
                    (f[xe] = t), Dt(f), (r = f);
                  }
                  t.stateNode = r;
                } else h0(u, t.type, t.stateNode);
              else t.stateNode = f0(u, r, t.memoizedProps);
            else
              f !== r
                ? (f === null
                    ? a.stateNode !== null &&
                      ((a = a.stateNode), a.parentNode.removeChild(a))
                    : f.count--,
                  r === null
                    ? h0(u, t.type, t.stateNode)
                    : f0(u, r, t.memoizedProps))
                : r === null &&
                  t.stateNode !== null &&
                  Mf(t, t.memoizedProps, a.memoizedProps);
          }
          break;
        case 27:
          Mn(e, t),
            qn(t),
            r & 512 && (Be || a === null || ea(a, a.return)),
            a !== null && r & 4 && Mf(t, t.memoizedProps, a.memoizedProps);
          break;
        case 5:
          if (
            (Mn(e, t),
            qn(t),
            r & 512 && (Be || a === null || ea(a, a.return)),
            t.flags & 32)
          ) {
            u = t.stateNode;
            try {
              cn(u, "");
            } catch (gt) {
              ie(t, t.return, gt);
            }
          }
          r & 4 &&
            t.stateNode != null &&
            ((u = t.memoizedProps), Mf(t, u, a !== null ? a.memoizedProps : u)),
            r & 1024 && (zf = !0);
          break;
        case 6:
          if ((Mn(e, t), qn(t), r & 4)) {
            if (t.stateNode === null) throw Error(s(162));
            (r = t.memoizedProps), (a = t.stateNode);
            try {
              a.nodeValue = r;
            } catch (gt) {
              ie(t, t.return, gt);
            }
          }
          break;
        case 3:
          if (
            ((Cu = null),
            (u = Ll),
            (Ll = _u(e.containerInfo)),
            Mn(e, t),
            (Ll = u),
            qn(t),
            r & 4 && a !== null && a.memoizedState.isDehydrated)
          )
            try {
              Xs(e.containerInfo);
            } catch (gt) {
              ie(t, t.return, gt);
            }
          zf && ((zf = !1), hg(t));
          break;
        case 4:
          (r = Ll),
            (Ll = _u(t.stateNode.containerInfo)),
            Mn(e, t),
            qn(t),
            (Ll = r);
          break;
        case 12:
          Mn(e, t), qn(t);
          break;
        case 31:
          Mn(e, t),
            qn(t),
            r & 4 &&
              ((r = t.updateQueue),
              r !== null && ((t.updateQueue = null), du(t, r)));
          break;
        case 13:
          Mn(e, t),
            qn(t),
            t.child.flags & 8192 &&
              (t.memoizedState !== null) !=
                (a !== null && a.memoizedState !== null) &&
              (mu = re()),
            r & 4 &&
              ((r = t.updateQueue),
              r !== null && ((t.updateQueue = null), du(t, r)));
          break;
        case 22:
          u = t.memoizedState !== null;
          var L = a !== null && a.memoizedState !== null,
            G = wa,
            Q = Be;
          if (
            ((wa = G || u),
            (Be = Q || L),
            Mn(e, t),
            (Be = Q),
            (wa = G),
            qn(t),
            r & 8192)
          )
            t: for (
              e = t.stateNode,
                e._visibility = u ? e._visibility & -2 : e._visibility | 1,
                u && (a === null || L || wa || Be || es(t)),
                a = null,
                e = t;
              ;

            ) {
              if (e.tag === 5 || e.tag === 26) {
                if (a === null) {
                  L = a = e;
                  try {
                    if (((f = L.stateNode), u))
                      (y = f.style),
                        typeof y.setProperty == "function"
                          ? y.setProperty("display", "none", "important")
                          : (y.display = "none");
                    else {
                      S = L.stateNode;
                      var W = L.memoizedProps.style,
                        Y =
                          W != null && W.hasOwnProperty("display")
                            ? W.display
                            : null;
                      S.style.display =
                        Y == null || typeof Y == "boolean"
                          ? ""
                          : ("" + Y).trim();
                    }
                  } catch (gt) {
                    ie(L, L.return, gt);
                  }
                }
              } else if (e.tag === 6) {
                if (a === null) {
                  L = e;
                  try {
                    L.stateNode.nodeValue = u ? "" : L.memoizedProps;
                  } catch (gt) {
                    ie(L, L.return, gt);
                  }
                }
              } else if (e.tag === 18) {
                if (a === null) {
                  L = e;
                  try {
                    var K = L.stateNode;
                    u ? n0(K, !0) : n0(L.stateNode, !1);
                  } catch (gt) {
                    ie(L, L.return, gt);
                  }
                }
              } else if (
                ((e.tag !== 22 && e.tag !== 23) ||
                  e.memoizedState === null ||
                  e === t) &&
                e.child !== null
              ) {
                (e.child.return = e), (e = e.child);
                continue;
              }
              if (e === t) break t;
              for (; e.sibling === null; ) {
                if (e.return === null || e.return === t) break t;
                a === e && (a = null), (e = e.return);
              }
              a === e && (a = null),
                (e.sibling.return = e.return),
                (e = e.sibling);
            }
          r & 4 &&
            ((r = t.updateQueue),
            r !== null &&
              ((a = r.retryQueue),
              a !== null && ((r.retryQueue = null), du(t, a))));
          break;
        case 19:
          Mn(e, t),
            qn(t),
            r & 4 &&
              ((r = t.updateQueue),
              r !== null && ((t.updateQueue = null), du(t, r)));
          break;
        case 30:
          break;
        case 21:
          break;
        default:
          Mn(e, t), qn(t);
      }
    }
    function qn(t) {
      var e = t.flags;
      if (e & 2) {
        try {
          for (var a, r = t.return; r !== null; ) {
            if (ag(r)) {
              a = r;
              break;
            }
            r = r.return;
          }
          if (a == null) throw Error(s(160));
          switch (a.tag) {
            case 27:
              var u = a.stateNode,
                f = qf(t);
              fu(t, f, u);
              break;
            case 5:
              var y = a.stateNode;
              a.flags & 32 && (cn(y, ""), (a.flags &= -33));
              var S = qf(t);
              fu(t, S, y);
              break;
            case 3:
            case 4:
              var L = a.stateNode.containerInfo,
                G = qf(t);
              Uf(t, G, L);
              break;
            default:
              throw Error(s(161));
          }
        } catch (Q) {
          ie(t, t.return, Q);
        }
        t.flags &= -3;
      }
      e & 4096 && (t.flags &= -4097);
    }
    function hg(t) {
      if (t.subtreeFlags & 1024)
        for (t = t.child; t !== null; ) {
          var e = t;
          hg(e),
            e.tag === 5 && e.flags & 1024 && e.stateNode.reset(),
            (t = t.sibling);
        }
    }
    function Oa(t, e) {
      if (e.subtreeFlags & 8772)
        for (e = e.child; e !== null; ) rg(t, e.alternate, e), (e = e.sibling);
    }
    function es(t) {
      for (t = t.child; t !== null; ) {
        var e = t;
        switch (e.tag) {
          case 0:
          case 11:
          case 14:
          case 15:
            pi(4, e, e.return), es(e);
            break;
          case 1:
            ea(e, e.return);
            var a = e.stateNode;
            typeof a.componentWillUnmount == "function" && ng(e, e.return, a),
              es(e);
            break;
          case 27:
            Kr(e.stateNode);
          case 26:
          case 5:
            ea(e, e.return), es(e);
            break;
          case 22:
            e.memoizedState === null && es(e);
            break;
          case 30:
            es(e);
            break;
          default:
            es(e);
        }
        t = t.sibling;
      }
    }
    function La(t, e, a) {
      for (a = a && (e.subtreeFlags & 8772) !== 0, e = e.child; e !== null; ) {
        var r = e.alternate,
          u = t,
          f = e,
          y = f.flags;
        switch (f.tag) {
          case 0:
          case 11:
          case 15:
            La(u, f, a), zr(4, f);
            break;
          case 1:
            if (
              (La(u, f, a),
              (r = f),
              (u = r.stateNode),
              typeof u.componentDidMount == "function")
            )
              try {
                u.componentDidMount();
              } catch (G) {
                ie(r, r.return, G);
              }
            if (((r = f), (u = r.updateQueue), u !== null)) {
              var S = r.stateNode;
              try {
                var L = u.shared.hiddenCallbacks;
                if (L !== null)
                  for (
                    u.shared.hiddenCallbacks = null, u = 0;
                    u < L.length;
                    u++
                  )
                    Ym(L[u], S);
              } catch (G) {
                ie(r, r.return, G);
              }
            }
            a && y & 64 && eg(f), Br(f, f.return);
            break;
          case 27:
            ig(f);
          case 26:
          case 5:
            La(u, f, a), a && r === null && y & 4 && lg(f), Br(f, f.return);
            break;
          case 12:
            La(u, f, a);
            break;
          case 31:
            La(u, f, a), a && y & 4 && cg(u, f);
            break;
          case 13:
            La(u, f, a), a && y & 4 && fg(u, f);
            break;
          case 22:
            f.memoizedState === null && La(u, f, a), Br(f, f.return);
            break;
          case 30:
            break;
          default:
            La(u, f, a);
        }
        e = e.sibling;
      }
    }
    function Bf(t, e) {
      var a = null;
      t !== null &&
        t.memoizedState !== null &&
        t.memoizedState.cachePool !== null &&
        (a = t.memoizedState.cachePool.pool),
        (t = null),
        e.memoizedState !== null &&
          e.memoizedState.cachePool !== null &&
          (t = e.memoizedState.cachePool.pool),
        t !== a && (t != null && t.refCount++, a != null && Ar(a));
    }
    function kf(t, e) {
      (t = null),
        e.alternate !== null && (t = e.alternate.memoizedState.cache),
        (e = e.memoizedState.cache),
        e !== t && (e.refCount++, t != null && Ar(t));
    }
    function Rl(t, e, a, r) {
      if (e.subtreeFlags & 10256)
        for (e = e.child; e !== null; ) mg(t, e, a, r), (e = e.sibling);
    }
    function mg(t, e, a, r) {
      var u = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          Rl(t, e, a, r), u & 2048 && zr(9, e);
          break;
        case 1:
          Rl(t, e, a, r);
          break;
        case 3:
          Rl(t, e, a, r),
            u & 2048 &&
              ((t = null),
              e.alternate !== null && (t = e.alternate.memoizedState.cache),
              (e = e.memoizedState.cache),
              e !== t && (e.refCount++, t != null && Ar(t)));
          break;
        case 12:
          if (u & 2048) {
            Rl(t, e, a, r), (t = e.stateNode);
            try {
              var f = e.memoizedProps,
                y = f.id,
                S = f.onPostCommit;
              typeof S == "function" &&
                S(
                  y,
                  e.alternate === null ? "mount" : "update",
                  t.passiveEffectDuration,
                  -0
                );
            } catch (L) {
              ie(e, e.return, L);
            }
          } else Rl(t, e, a, r);
          break;
        case 31:
          Rl(t, e, a, r);
          break;
        case 13:
          Rl(t, e, a, r);
          break;
        case 23:
          break;
        case 22:
          (f = e.stateNode),
            (y = e.alternate),
            e.memoizedState !== null
              ? f._visibility & 2
                ? Rl(t, e, a, r)
                : kr(t, e)
              : f._visibility & 2
              ? Rl(t, e, a, r)
              : ((f._visibility |= 2),
                qs(t, e, a, r, (e.subtreeFlags & 10256) !== 0 || !1)),
            u & 2048 && Bf(y, e);
          break;
        case 24:
          Rl(t, e, a, r), u & 2048 && kf(e.alternate, e);
          break;
        default:
          Rl(t, e, a, r);
      }
    }
    function qs(t, e, a, r, u) {
      for (
        u = u && ((e.subtreeFlags & 10256) !== 0 || !1), e = e.child;
        e !== null;

      ) {
        var f = t,
          y = e,
          S = a,
          L = r,
          G = y.flags;
        switch (y.tag) {
          case 0:
          case 11:
          case 15:
            qs(f, y, S, L, u), zr(8, y);
            break;
          case 23:
            break;
          case 22:
            var Q = y.stateNode;
            y.memoizedState !== null
              ? Q._visibility & 2
                ? qs(f, y, S, L, u)
                : kr(f, y)
              : ((Q._visibility |= 2), qs(f, y, S, L, u)),
              u && G & 2048 && Bf(y.alternate, y);
            break;
          case 24:
            qs(f, y, S, L, u), u && G & 2048 && kf(y.alternate, y);
            break;
          default:
            qs(f, y, S, L, u);
        }
        e = e.sibling;
      }
    }
    function kr(t, e) {
      if (e.subtreeFlags & 10256)
        for (e = e.child; e !== null; ) {
          var a = t,
            r = e,
            u = r.flags;
          switch (r.tag) {
            case 22:
              kr(a, r), u & 2048 && Bf(r.alternate, r);
              break;
            case 24:
              kr(a, r), u & 2048 && kf(r.alternate, r);
              break;
            default:
              kr(a, r);
          }
          e = e.sibling;
        }
    }
    var Hr = 8192;
    function Us(t, e, a) {
      if (t.subtreeFlags & Hr)
        for (t = t.child; t !== null; ) pg(t, e, a), (t = t.sibling);
    }
    function pg(t, e, a) {
      switch (t.tag) {
        case 26:
          Us(t, e, a),
            t.flags & Hr &&
              t.memoizedState !== null &&
              RS(a, Ll, t.memoizedState, t.memoizedProps);
          break;
        case 5:
          Us(t, e, a);
          break;
        case 3:
        case 4:
          var r = Ll;
          (Ll = _u(t.stateNode.containerInfo)), Us(t, e, a), (Ll = r);
          break;
        case 22:
          t.memoizedState === null &&
            ((r = t.alternate),
            r !== null && r.memoizedState !== null
              ? ((r = Hr), (Hr = 16777216), Us(t, e, a), (Hr = r))
              : Us(t, e, a));
          break;
        default:
          Us(t, e, a);
      }
    }
    function gg(t) {
      var e = t.alternate;
      if (e !== null && ((t = e.child), t !== null)) {
        e.child = null;
        do (e = t.sibling), (t.sibling = null), (t = e);
        while (t !== null);
      }
    }
    function Ir(t) {
      var e = t.deletions;
      if ((t.flags & 16) !== 0) {
        if (e !== null)
          for (var a = 0; a < e.length; a++) {
            var r = e[a];
            (Pe = r), bg(r, t);
          }
        gg(t);
      }
      if (t.subtreeFlags & 10256)
        for (t = t.child; t !== null; ) yg(t), (t = t.sibling);
    }
    function yg(t) {
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          Ir(t), t.flags & 2048 && pi(9, t, t.return);
          break;
        case 3:
          Ir(t);
          break;
        case 12:
          Ir(t);
          break;
        case 22:
          var e = t.stateNode;
          t.memoizedState !== null &&
          e._visibility & 2 &&
          (t.return === null || t.return.tag !== 13)
            ? ((e._visibility &= -3), hu(t))
            : Ir(t);
          break;
        default:
          Ir(t);
      }
    }
    function hu(t) {
      var e = t.deletions;
      if ((t.flags & 16) !== 0) {
        if (e !== null)
          for (var a = 0; a < e.length; a++) {
            var r = e[a];
            (Pe = r), bg(r, t);
          }
        gg(t);
      }
      for (t = t.child; t !== null; ) {
        switch (((e = t), e.tag)) {
          case 0:
          case 11:
          case 15:
            pi(8, e, e.return), hu(e);
            break;
          case 22:
            (a = e.stateNode),
              a._visibility & 2 && ((a._visibility &= -3), hu(e));
            break;
          default:
            hu(e);
        }
        t = t.sibling;
      }
    }
    function bg(t, e) {
      for (; Pe !== null; ) {
        var a = Pe;
        switch (a.tag) {
          case 0:
          case 11:
          case 15:
            pi(8, a, e);
            break;
          case 23:
          case 22:
            if (
              a.memoizedState !== null &&
              a.memoizedState.cachePool !== null
            ) {
              var r = a.memoizedState.cachePool.pool;
              r != null && r.refCount++;
            }
            break;
          case 24:
            Ar(a.memoizedState.cache);
        }
        if (((r = a.child), r !== null)) (r.return = a), (Pe = r);
        else
          t: for (a = t; Pe !== null; ) {
            r = Pe;
            var u = r.sibling,
              f = r.return;
            if ((og(r), r === a)) {
              Pe = null;
              break t;
            }
            if (u !== null) {
              (u.return = f), (Pe = u);
              break t;
            }
            Pe = f;
          }
      }
    }
    var Xv = {
        getCacheForType: function (t) {
          var e = nn(qe),
            a = e.data.get(t);
          return a === void 0 && ((a = t()), e.data.set(t, a)), a;
        },
        cacheSignal: function () {
          return nn(qe).controller.signal;
        },
      },
      Kv = typeof WeakMap == "function" ? WeakMap : Map,
      ne = 0,
      he = null,
      Gt = null,
      Xt = 0,
      ae = 0,
      tl = null,
      gi = !1,
      zs = !1,
      Hf = !1,
      Ra = 0,
      Re = 0,
      yi = 0,
      ns = 0,
      If = 0,
      el = 0,
      Bs = 0,
      Gr = null,
      Un = null,
      Gf = !1,
      mu = 0,
      vg = 0,
      pu = 1 / 0,
      gu = null,
      bi = null,
      Ke = 0,
      vi = null,
      ks = null,
      ja = 0,
      $f = 0,
      Yf = null,
      Sg = null,
      $r = 0,
      Vf = null;
    function nl() {
      return (ne & 2) !== 0 && Xt !== 0 ? Xt & -Xt : R.T !== null ? Pf() : _e();
    }
    function Eg() {
      if (el === 0)
        if ((Xt & 536870912) === 0 || Qt) {
          var t = yn;
          (yn <<= 1), (yn & 3932160) === 0 && (yn = 262144), (el = t);
        } else el = 536870912;
      return (t = Wn.current), t !== null && (t.flags |= 32), el;
    }
    function zn(t, e, a) {
      ((t === he && (ae === 2 || ae === 9)) ||
        t.cancelPendingCommit !== null) &&
        (Hs(t, 0), Si(t, Xt, el, !1)),
        $n(t, a),
        ((ne & 2) === 0 || t !== he) &&
          (t === he &&
            ((ne & 2) === 0 && (ns |= a), Re === 4 && Si(t, Xt, el, !1)),
          na(t));
    }
    function xg(t, e, a) {
      if ((ne & 6) !== 0) throw Error(s(327));
      var r = (!a && (e & 127) === 0 && (e & t.expiredLanes) === 0) || Gn(t, e),
        u = r ? Jv(t, e) : Kf(t, e, !0),
        f = r;
      do {
        if (u === 0) {
          zs && !r && Si(t, e, 0, !1);
          break;
        } else {
          if (((a = t.current.alternate), f && !Zv(a))) {
            (u = Kf(t, e, !1)), (f = !1);
            continue;
          }
          if (u === 2) {
            if (((f = e), t.errorRecoveryDisabledLanes & f)) var y = 0;
            else
              (y = t.pendingLanes & -536870913),
                (y = y !== 0 ? y : y & 536870912 ? 536870912 : 0);
            if (y !== 0) {
              e = y;
              t: {
                var S = t;
                u = Gr;
                var L = S.current.memoizedState.isDehydrated;
                if (
                  (L && (Hs(S, y).flags |= 256), (y = Kf(S, y, !1)), y !== 2)
                ) {
                  if (Hf && !L) {
                    (S.errorRecoveryDisabledLanes |= f), (ns |= f), (u = 4);
                    break t;
                  }
                  (f = Un),
                    (Un = u),
                    f !== null &&
                      (Un === null ? (Un = f) : Un.push.apply(Un, f));
                }
                u = y;
              }
              if (((f = !1), u !== 2)) continue;
            }
          }
          if (u === 1) {
            Hs(t, 0), Si(t, e, 0, !0);
            break;
          }
          t: {
            switch (((r = t), (f = u), f)) {
              case 0:
              case 1:
                throw Error(s(345));
              case 4:
                if ((e & 4194048) !== e) break;
              case 6:
                Si(r, e, el, !gi);
                break t;
              case 2:
                Un = null;
                break;
              case 3:
              case 5:
                break;
              default:
                throw Error(s(329));
            }
            if ((e & 62914560) === e && ((u = mu + 300 - re()), 10 < u)) {
              if ((Si(r, e, el, !gi), On(r, 0, !0) !== 0)) break t;
              (ja = e),
                (r.timeoutHandle = Fg(
                  Tg.bind(
                    null,
                    r,
                    a,
                    Un,
                    gu,
                    Gf,
                    e,
                    el,
                    ns,
                    Bs,
                    gi,
                    f,
                    "Throttled",
                    -0,
                    0
                  ),
                  u
                ));
              break t;
            }
            Tg(r, a, Un, gu, Gf, e, el, ns, Bs, gi, f, null, -0, 0);
          }
        }
        break;
      } while (!0);
      na(t);
    }
    function Tg(t, e, a, r, u, f, y, S, L, G, Q, W, Y, K) {
      if (
        ((t.timeoutHandle = -1),
        (W = e.subtreeFlags),
        W & 8192 || (W & 16785408) === 16785408)
      ) {
        (W = {
          stylesheets: null,
          count: 0,
          imgCount: 0,
          imgBytes: 0,
          suspenseyImages: [],
          waitingForImages: !0,
          waitingForViewTransition: !1,
          unsuspend: jn,
        }),
          pg(e, f, W);
        var gt =
          (f & 62914560) === f
            ? mu - re()
            : (f & 4194048) === f
            ? vg - re()
            : 0;
        if (((gt = jS(W, gt)), gt !== null)) {
          (ja = f),
            (t.cancelPendingCommit = gt(
              Rg.bind(null, t, e, f, a, r, u, y, S, L, Q, W, null, Y, K)
            )),
            Si(t, f, y, !G);
          return;
        }
      }
      Rg(t, e, f, a, r, u, y, S, L);
    }
    function Zv(t) {
      for (var e = t; ; ) {
        var a = e.tag;
        if (
          (a === 0 || a === 11 || a === 15) &&
          e.flags & 16384 &&
          ((a = e.updateQueue), a !== null && ((a = a.stores), a !== null))
        )
          for (var r = 0; r < a.length; r++) {
            var u = a[r],
              f = u.getSnapshot;
            u = u.value;
            try {
              if (!Jn(f(), u)) return !1;
            } catch {
              return !1;
            }
          }
        if (((a = e.child), e.subtreeFlags & 16384 && a !== null))
          (a.return = e), (e = a);
        else {
          if (e === t) break;
          for (; e.sibling === null; ) {
            if (e.return === null || e.return === t) return !0;
            e = e.return;
          }
          (e.sibling.return = e.return), (e = e.sibling);
        }
      }
      return !0;
    }
    function Si(t, e, a, r) {
      (e &= ~If),
        (e &= ~ns),
        (t.suspendedLanes |= e),
        (t.pingedLanes &= ~e),
        r && (t.warmLanes |= e),
        (r = t.expirationTimes);
      for (var u = e; 0 < u; ) {
        var f = 31 - ye(u),
          y = 1 << f;
        (r[f] = -1), (u &= ~y);
      }
      a !== 0 && da(t, a, e);
    }
    function yu() {
      return (ne & 6) === 0 ? (Yr(0), !1) : !0;
    }
    function Xf() {
      if (Gt !== null) {
        if (ae === 0) var t = Gt.return;
        else (t = Gt), (Ea = Ki = null), of(t), (Ls = null), (_r = 0), (t = Gt);
        for (; t !== null; ) tg(t.alternate, t), (t = t.return);
        Gt = null;
      }
    }
    function Hs(t, e) {
      var a = t.timeoutHandle;
      a !== -1 && ((t.timeoutHandle = -1), mS(a)),
        (a = t.cancelPendingCommit),
        a !== null && ((t.cancelPendingCommit = null), a()),
        (ja = 0),
        Xf(),
        (he = t),
        (Gt = a = va(t.current, null)),
        (Xt = e),
        (ae = 0),
        (tl = null),
        (gi = !1),
        (zs = Gn(t, e)),
        (Hf = !1),
        (Bs = el = If = ns = yi = Re = 0),
        (Un = Gr = null),
        (Gf = !1),
        (e & 8) !== 0 && (e |= e & 32);
      var r = t.entangledLanes;
      if (r !== 0)
        for (t = t.entanglements, r &= e; 0 < r; ) {
          var u = 31 - ye(r),
            f = 1 << u;
          (e |= t[u]), (r &= ~f);
        }
      return (Ra = e), Bo(), a;
    }
    function Ag(t, e) {
      (Mt = null),
        (R.H = Mr),
        e === Os || e === Xo
          ? ((e = Hm()), (ae = 3))
          : e === Qc
          ? ((e = Hm()), (ae = 4))
          : (ae =
              e === Af
                ? 8
                : e !== null &&
                  typeof e == "object" &&
                  typeof e.then == "function"
                ? 6
                : 1),
        (tl = e),
        Gt === null && ((Re = 1), su(t, cl(e, t.current)));
    }
    function Ng() {
      var t = Wn.current;
      return t === null
        ? !0
        : (Xt & 4194048) === Xt
        ? ml === null
        : (Xt & 62914560) === Xt || (Xt & 536870912) !== 0
        ? t === ml
        : !1;
    }
    function _g() {
      var t = R.H;
      return (R.H = Mr), t === null ? Mr : t;
    }
    function wg() {
      var t = R.A;
      return (R.A = Xv), t;
    }
    function bu() {
      (Re = 4),
        gi || ((Xt & 4194048) !== Xt && Wn.current !== null) || (zs = !0),
        ((yi & 134217727) === 0 && (ns & 134217727) === 0) ||
          he === null ||
          Si(he, Xt, el, !1);
    }
    function Kf(t, e, a) {
      var r = ne;
      ne |= 2;
      var u = _g(),
        f = wg();
      (he !== t || Xt !== e) && ((gu = null), Hs(t, e)), (e = !1);
      var y = Re;
      t: do
        try {
          if (ae !== 0 && Gt !== null) {
            var S = Gt,
              L = tl;
            switch (ae) {
              case 8:
                Xf(), (y = 6);
                break t;
              case 3:
              case 2:
              case 9:
              case 6:
                Wn.current === null && (e = !0);
                var G = ae;
                if (((ae = 0), (tl = null), Is(t, S, L, G), a && zs)) {
                  y = 0;
                  break t;
                }
                break;
              default:
                (G = ae), (ae = 0), (tl = null), Is(t, S, L, G);
            }
          }
          Qv(), (y = Re);
          break;
        } catch (Q) {
          Ag(t, Q);
        }
      while (!0);
      return (
        e && t.shellSuspendCounter++,
        (Ea = Ki = null),
        (ne = r),
        (R.H = u),
        (R.A = f),
        Gt === null && ((he = null), (Xt = 0), Bo()),
        y
      );
    }
    function Qv() {
      for (; Gt !== null; ) Cg(Gt);
    }
    function Jv(t, e) {
      var a = ne;
      ne |= 2;
      var r = _g(),
        u = wg();
      he !== t || Xt !== e
        ? ((gu = null), (pu = re() + 500), Hs(t, e))
        : (zs = Gn(t, e));
      t: do
        try {
          if (ae !== 0 && Gt !== null) {
            e = Gt;
            var f = tl;
            e: switch (ae) {
              case 1:
                (ae = 0), (tl = null), Is(t, e, f, 1);
                break;
              case 2:
              case 9:
                if (Bm(f)) {
                  (ae = 0), (tl = null), Og(e);
                  break;
                }
                (e = function () {
                  (ae !== 2 && ae !== 9) || he !== t || (ae = 7), na(t);
                }),
                  f.then(e, e);
                break t;
              case 3:
                ae = 7;
                break t;
              case 4:
                ae = 5;
                break t;
              case 7:
                Bm(f)
                  ? ((ae = 0), (tl = null), Og(e))
                  : ((ae = 0), (tl = null), Is(t, e, f, 7));
                break;
              case 5:
                var y = null;
                switch (Gt.tag) {
                  case 26:
                    y = Gt.memoizedState;
                  case 5:
                  case 27:
                    var S = Gt;
                    if (y ? m0(y) : S.stateNode.complete) {
                      (ae = 0), (tl = null);
                      var L = S.sibling;
                      if (L !== null) Gt = L;
                      else {
                        var G = S.return;
                        G !== null ? ((Gt = G), vu(G)) : (Gt = null);
                      }
                      break e;
                    }
                }
                (ae = 0), (tl = null), Is(t, e, f, 5);
                break;
              case 6:
                (ae = 0), (tl = null), Is(t, e, f, 6);
                break;
              case 8:
                Xf(), (Re = 6);
                break t;
              default:
                throw Error(s(462));
            }
          }
          Pv();
          break;
        } catch (Q) {
          Ag(t, Q);
        }
      while (!0);
      return (
        (Ea = Ki = null),
        (R.H = r),
        (R.A = u),
        (ne = a),
        Gt !== null ? 0 : ((he = null), (Xt = 0), Bo(), Re)
      );
    }
    function Pv() {
      for (; Gt !== null && !ca(); ) Cg(Gt);
    }
    function Cg(t) {
      var e = Wp(t.alternate, t, Ra);
      (t.memoizedProps = t.pendingProps), e === null ? vu(t) : (Gt = e);
    }
    function Og(t) {
      var e = t,
        a = e.alternate;
      switch (e.tag) {
        case 15:
        case 0:
          e = Xp(a, e, e.pendingProps, e.type, void 0, Xt);
          break;
        case 11:
          e = Xp(a, e, e.pendingProps, e.type.render, e.ref, Xt);
          break;
        case 5:
          of(e);
        default:
          tg(a, e), (e = Gt = wm(e, Ra)), (e = Wp(a, e, Ra));
      }
      (t.memoizedProps = t.pendingProps), e === null ? vu(t) : (Gt = e);
    }
    function Is(t, e, a, r) {
      (Ea = Ki = null), of(e), (Ls = null), (_r = 0);
      var u = e.return;
      try {
        if (kv(t, u, e, a, Xt)) {
          (Re = 1), su(t, cl(a, t.current)), (Gt = null);
          return;
        }
      } catch (f) {
        if (u !== null) throw ((Gt = u), f);
        (Re = 1), su(t, cl(a, t.current)), (Gt = null);
        return;
      }
      e.flags & 32768
        ? (Qt || r === 1
            ? (t = !0)
            : zs || (Xt & 536870912) !== 0
            ? (t = !1)
            : ((gi = t = !0),
              (r === 2 || r === 9 || r === 3 || r === 6) &&
                ((r = Wn.current),
                r !== null && r.tag === 13 && (r.flags |= 16384))),
          Lg(e, t))
        : vu(e);
    }
    function vu(t) {
      var e = t;
      do {
        if ((e.flags & 32768) !== 0) {
          Lg(e, gi);
          return;
        }
        t = e.return;
        var a = Gv(e.alternate, e, Ra);
        if (a !== null) {
          Gt = a;
          return;
        }
        if (((e = e.sibling), e !== null)) {
          Gt = e;
          return;
        }
        Gt = e = t;
      } while (e !== null);
      Re === 0 && (Re = 5);
    }
    function Lg(t, e) {
      do {
        var a = $v(t.alternate, t);
        if (a !== null) {
          (a.flags &= 32767), (Gt = a);
          return;
        }
        if (
          ((a = t.return),
          a !== null &&
            ((a.flags |= 32768), (a.subtreeFlags = 0), (a.deletions = null)),
          !e && ((t = t.sibling), t !== null))
        ) {
          Gt = t;
          return;
        }
        Gt = t = a;
      } while (t !== null);
      (Re = 6), (Gt = null);
    }
    function Rg(t, e, a, r, u, f, y, S, L) {
      t.cancelPendingCommit = null;
      do Su();
      while (Ke !== 0);
      if ((ne & 6) !== 0) throw Error(s(327));
      if (e !== null) {
        if (e === t.current) throw Error(s(177));
        if (
          ((f = e.lanes | e.childLanes),
          (f |= Mc),
          vn(t, a, f, y, S, L),
          t === he && ((Gt = he = null), (Xt = 0)),
          (ks = e),
          (vi = t),
          (ja = a),
          ($f = f),
          (Yf = u),
          (Sg = r),
          (e.subtreeFlags & 10256) !== 0 || (e.flags & 10256) !== 0
            ? ((t.callbackNode = null),
              (t.callbackPriority = 0),
              eS(_n, function () {
                return Ug(), null;
              }))
            : ((t.callbackNode = null), (t.callbackPriority = 0)),
          (r = (e.flags & 13878) !== 0),
          (e.subtreeFlags & 13878) !== 0 || r)
        ) {
          (r = R.T), (R.T = null), (u = $.p), ($.p = 2), (y = ne), (ne |= 4);
          try {
            Yv(t, e, a);
          } finally {
            (ne = y), ($.p = u), (R.T = r);
          }
        }
        (Ke = 1), jg(), Dg(), Mg();
      }
    }
    function jg() {
      if (Ke === 1) {
        Ke = 0;
        var t = vi,
          e = ks,
          a = (e.flags & 13878) !== 0;
        if ((e.subtreeFlags & 13878) !== 0 || a) {
          (a = R.T), (R.T = null);
          var r = $.p;
          $.p = 2;
          var u = ne;
          ne |= 4;
          try {
            dg(e, t);
            var f = id,
              y = bm(t.containerInfo),
              S = f.focusedElem,
              L = f.selectionRange;
            if (
              y !== S &&
              S &&
              S.ownerDocument &&
              ym(S.ownerDocument.documentElement, S)
            ) {
              if (L !== null && Oc(S)) {
                var G = L.start,
                  Q = L.end;
                if ((Q === void 0 && (Q = G), "selectionStart" in S))
                  (S.selectionStart = G),
                    (S.selectionEnd = Math.min(Q, S.value.length));
                else {
                  var W = S.ownerDocument || document,
                    Y = (W && W.defaultView) || window;
                  if (Y.getSelection) {
                    var K = Y.getSelection(),
                      gt = S.textContent.length,
                      Lt = Math.min(L.start, gt),
                      fe = L.end === void 0 ? Lt : Math.min(L.end, gt);
                    !K.extend && Lt > fe && ((y = fe), (fe = Lt), (Lt = y));
                    var z = gm(S, Lt),
                      U = gm(S, fe);
                    if (
                      z &&
                      U &&
                      (K.rangeCount !== 1 ||
                        K.anchorNode !== z.node ||
                        K.anchorOffset !== z.offset ||
                        K.focusNode !== U.node ||
                        K.focusOffset !== U.offset)
                    ) {
                      var I = W.createRange();
                      I.setStart(z.node, z.offset),
                        K.removeAllRanges(),
                        Lt > fe
                          ? (K.addRange(I), K.extend(U.node, U.offset))
                          : (I.setEnd(U.node, U.offset), K.addRange(I));
                    }
                  }
                }
              }
              for (W = [], K = S; (K = K.parentNode); )
                K.nodeType === 1 &&
                  W.push({ element: K, left: K.scrollLeft, top: K.scrollTop });
              for (
                typeof S.focus == "function" && S.focus(), S = 0;
                S < W.length;
                S++
              ) {
                var J = W[S];
                (J.element.scrollLeft = J.left), (J.element.scrollTop = J.top);
              }
            }
            (ju = !!ad), (id = ad = null);
          } finally {
            (ne = u), ($.p = r), (R.T = a);
          }
        }
        (t.current = e), (Ke = 2);
      }
    }
    function Dg() {
      if (Ke === 2) {
        Ke = 0;
        var t = vi,
          e = ks,
          a = (e.flags & 8772) !== 0;
        if ((e.subtreeFlags & 8772) !== 0 || a) {
          (a = R.T), (R.T = null);
          var r = $.p;
          $.p = 2;
          var u = ne;
          ne |= 4;
          try {
            rg(t, e.alternate, e);
          } finally {
            (ne = u), ($.p = r), (R.T = a);
          }
        }
        Ke = 3;
      }
    }
    function Mg() {
      if (Ke === 4 || Ke === 3) {
        (Ke = 0), Ya();
        var t = vi,
          e = ks,
          a = ja,
          r = Sg;
        (e.subtreeFlags & 10256) !== 0 || (e.flags & 10256) !== 0
          ? (Ke = 5)
          : ((Ke = 0), (ks = vi = null), qg(t, t.pendingLanes));
        var u = t.pendingLanes;
        if (
          (u === 0 && (bi = null),
          Fe(a),
          (e = e.stateNode),
          Ee && typeof Ee.onCommitFiberRoot == "function")
        )
          try {
            Ee.onCommitFiberRoot(
              wn,
              e,
              void 0,
              (e.current.flags & 128) === 128
            );
          } catch {}
        if (r !== null) {
          (e = R.T), (u = $.p), ($.p = 2), (R.T = null);
          try {
            for (var f = t.onRecoverableError, y = 0; y < r.length; y++) {
              var S = r[y];
              f(S.value, { componentStack: S.stack });
            }
          } finally {
            (R.T = e), ($.p = u);
          }
        }
        (ja & 3) !== 0 && Su(),
          na(t),
          (u = t.pendingLanes),
          (a & 261930) !== 0 && (u & 42) !== 0
            ? t === Vf
              ? $r++
              : (($r = 0), (Vf = t))
            : ($r = 0),
          Yr(0);
      }
    }
    function qg(t, e) {
      (t.pooledCacheLanes &= e) === 0 &&
        ((e = t.pooledCache), e != null && ((t.pooledCache = null), Ar(e)));
    }
    function Su() {
      return jg(), Dg(), Mg(), Ug();
    }
    function Ug() {
      if (Ke !== 5) return !1;
      var t = vi,
        e = $f;
      $f = 0;
      var a = Fe(ja),
        r = R.T,
        u = $.p;
      try {
        ($.p = 32 > a ? 32 : a), (R.T = null), (a = Yf), (Yf = null);
        var f = vi,
          y = ja;
        if (((Ke = 0), (ks = vi = null), (ja = 0), (ne & 6) !== 0))
          throw Error(s(331));
        var S = ne;
        if (
          ((ne |= 4),
          yg(f.current),
          mg(f, f.current, y, a),
          (ne = S),
          Yr(0, !1),
          Ee && typeof Ee.onPostCommitFiberRoot == "function")
        )
          try {
            Ee.onPostCommitFiberRoot(wn, f);
          } catch {}
        return !0;
      } finally {
        ($.p = u), (R.T = r), qg(t, e);
      }
    }
    function zg(t, e, a) {
      (e = cl(a, e)),
        (e = Tf(t.stateNode, e, 2)),
        (t = di(t, e, 2)),
        t !== null && ($n(t, 2), na(t));
    }
    function ie(t, e, a) {
      if (t.tag === 3) zg(t, t, a);
      else
        for (; e !== null; ) {
          if (e.tag === 3) {
            zg(e, t, a);
            break;
          } else if (e.tag === 1) {
            var r = e.stateNode;
            if (
              typeof e.type.getDerivedStateFromError == "function" ||
              (typeof r.componentDidCatch == "function" &&
                (bi === null || !bi.has(r)))
            ) {
              (t = cl(a, t)),
                (a = Bp(2)),
                (r = di(e, a, 2)),
                r !== null && (kp(a, r, e, t), $n(r, 2), na(r));
              break;
            }
          }
          e = e.return;
        }
    }
    function Zf(t, e, a) {
      var r = t.pingCache;
      if (r === null) {
        r = t.pingCache = new Kv();
        var u = new Set();
        r.set(e, u);
      } else (u = r.get(e)), u === void 0 && ((u = new Set()), r.set(e, u));
      u.has(a) ||
        ((Hf = !0), u.add(a), (t = Wv.bind(null, t, e, a)), e.then(t, t));
    }
    function Wv(t, e, a) {
      var r = t.pingCache;
      r !== null && r.delete(e),
        (t.pingedLanes |= t.suspendedLanes & a),
        (t.warmLanes &= ~a),
        he === t &&
          (Xt & a) === a &&
          (Re === 4 || (Re === 3 && (Xt & 62914560) === Xt && 300 > re() - mu)
            ? (ne & 2) === 0 && Hs(t, 0)
            : (If |= a),
          Bs === Xt && (Bs = 0)),
        na(t);
    }
    function Bg(t, e) {
      e === 0 && (e = bn()), (t = Yi(t, e)), t !== null && ($n(t, e), na(t));
    }
    function Fv(t) {
      var e = t.memoizedState,
        a = 0;
      e !== null && (a = e.retryLane), Bg(t, a);
    }
    function tS(t, e) {
      var a = 0;
      switch (t.tag) {
        case 31:
        case 13:
          var r = t.stateNode,
            u = t.memoizedState;
          u !== null && (a = u.retryLane);
          break;
        case 19:
          r = t.stateNode;
          break;
        case 22:
          r = t.stateNode._retryCache;
          break;
        default:
          throw Error(s(314));
      }
      r !== null && r.delete(e), Bg(t, a);
    }
    function eS(t, e) {
      return pn(t, e);
    }
    var Eu = null,
      Gs = null,
      Qf = !1,
      xu = !1,
      Jf = !1,
      Ei = 0;
    function na(t) {
      t !== Gs &&
        t.next === null &&
        (Gs === null ? (Eu = Gs = t) : (Gs = Gs.next = t)),
        (xu = !0),
        Qf || ((Qf = !0), lS());
    }
    function Yr(t, e) {
      if (!Jf && xu) {
        Jf = !0;
        do
          for (var a = !1, r = Eu; r !== null; ) {
            if (t !== 0) {
              var u = r.pendingLanes;
              if (u === 0) var f = 0;
              else {
                var y = r.suspendedLanes,
                  S = r.pingedLanes;
                (f = (1 << (31 - ye(42 | t) + 1)) - 1),
                  (f &= u & ~(y & ~S)),
                  (f = f & 201326741 ? (f & 201326741) | 1 : f ? f | 2 : 0);
              }
              f !== 0 && ((a = !0), Gg(r, f));
            } else
              (f = Xt),
                (f = On(
                  r,
                  r === he ? f : 0,
                  r.cancelPendingCommit !== null || r.timeoutHandle !== -1
                )),
                (f & 3) === 0 || Gn(r, f) || ((a = !0), Gg(r, f));
            r = r.next;
          }
        while (a);
        Jf = !1;
      }
    }
    function nS() {
      kg();
    }
    function kg() {
      xu = Qf = !1;
      var t = 0;
      Ei !== 0 && hS() && (t = Ei);
      for (var e = re(), a = null, r = Eu; r !== null; ) {
        var u = r.next,
          f = Hg(r, e);
        f === 0
          ? ((r.next = null),
            a === null ? (Eu = u) : (a.next = u),
            u === null && (Gs = a))
          : ((a = r), (t !== 0 || (f & 3) !== 0) && (xu = !0)),
          (r = u);
      }
      (Ke !== 0 && Ke !== 5) || Yr(t), Ei !== 0 && (Ei = 0);
    }
    function Hg(t, e) {
      for (
        var a = t.suspendedLanes,
          r = t.pingedLanes,
          u = t.expirationTimes,
          f = t.pendingLanes & -62914561;
        0 < f;

      ) {
        var y = 31 - ye(f),
          S = 1 << y,
          L = u[y];
        L === -1
          ? ((S & a) === 0 || (S & r) !== 0) && (u[y] = me(S, e))
          : L <= e && (t.expiredLanes |= S),
          (f &= ~S);
      }
      if (
        ((e = he),
        (a = Xt),
        (a = On(
          t,
          t === e ? a : 0,
          t.cancelPendingCommit !== null || t.timeoutHandle !== -1
        )),
        (r = t.callbackNode),
        a === 0 ||
          (t === e && (ae === 2 || ae === 9)) ||
          t.cancelPendingCommit !== null)
      )
        return (
          r !== null && r !== null && rl(r),
          (t.callbackNode = null),
          (t.callbackPriority = 0)
        );
      if ((a & 3) === 0 || Gn(t, a)) {
        if (((e = a & -a), e === t.callbackPriority)) return e;
        switch ((r !== null && rl(r), Fe(a))) {
          case 2:
          case 8:
            a = We;
            break;
          case 32:
            a = _n;
            break;
          case 268435456:
            a = Qe;
            break;
          default:
            a = _n;
        }
        return (
          (r = Ig.bind(null, t)),
          (a = pn(a, r)),
          (t.callbackPriority = e),
          (t.callbackNode = a),
          e
        );
      }
      return (
        r !== null && r !== null && rl(r),
        (t.callbackPriority = 2),
        (t.callbackNode = null),
        2
      );
    }
    function Ig(t, e) {
      if (Ke !== 0 && Ke !== 5)
        return (t.callbackNode = null), (t.callbackPriority = 0), null;
      var a = t.callbackNode;
      if (Su() && t.callbackNode !== a) return null;
      var r = Xt;
      return (
        (r = On(
          t,
          t === he ? r : 0,
          t.cancelPendingCommit !== null || t.timeoutHandle !== -1
        )),
        r === 0
          ? null
          : (xg(t, r, e),
            Hg(t, re()),
            t.callbackNode != null && t.callbackNode === a
              ? Ig.bind(null, t)
              : null)
      );
    }
    function Gg(t, e) {
      if (Su()) return null;
      xg(t, e, !0);
    }
    function lS() {
      pS(function () {
        (ne & 6) !== 0 ? pn(Hn, nS) : kg();
      });
    }
    function Pf() {
      if (Ei === 0) {
        var t = ws;
        t === 0 && ((t = rn), (rn <<= 1), (rn & 261888) === 0 && (rn = 256)),
          (Ei = t);
      }
      return Ei;
    }
    function $g(t) {
      return t == null || typeof t == "symbol" || typeof t == "boolean"
        ? null
        : typeof t == "function"
        ? t
        : ei("" + t);
    }
    function Yg(t, e) {
      var a = e.ownerDocument.createElement("input");
      return (
        (a.name = e.name),
        (a.value = e.value),
        t.id && a.setAttribute("form", t.id),
        e.parentNode.insertBefore(a, e),
        (t = new FormData(t)),
        a.parentNode.removeChild(a),
        t
      );
    }
    function aS(t, e, a, r, u) {
      if (e === "submit" && a && a.stateNode === u) {
        var f = $g((u[oe] || null).action),
          y = r.submitter;
        y &&
          ((e = (e = y[oe] || null)
            ? $g(e.formAction)
            : y.getAttribute("formAction")),
          e !== null && ((f = e), (y = null)));
        var S = new vt("action", "action", null, r, u);
        t.push({
          event: S,
          listeners: [
            {
              instance: null,
              listener: function () {
                if (r.defaultPrevented) {
                  if (Ei !== 0) {
                    var L = y ? Yg(u, y) : new FormData(u);
                    yf(
                      a,
                      { pending: !0, data: L, method: u.method, action: f },
                      null,
                      L
                    );
                  }
                } else
                  typeof f == "function" &&
                    (S.preventDefault(),
                    (L = y ? Yg(u, y) : new FormData(u)),
                    yf(
                      a,
                      { pending: !0, data: L, method: u.method, action: f },
                      f,
                      L
                    ));
              },
              currentTarget: u,
            },
          ],
        });
      }
    }
    for (var Wf = 0; Wf < Dc.length; Wf++) {
      var Ff = Dc[Wf],
        iS = Ff.toLowerCase(),
        sS = Ff[0].toUpperCase() + Ff.slice(1);
      Ol(iS, "on" + sS);
    }
    Ol(Em, "onAnimationEnd"),
      Ol(xm, "onAnimationIteration"),
      Ol(Tm, "onAnimationStart"),
      Ol("dblclick", "onDoubleClick"),
      Ol("focusin", "onFocus"),
      Ol("focusout", "onBlur"),
      Ol(xv, "onTransitionRun"),
      Ol(Tv, "onTransitionStart"),
      Ol(Av, "onTransitionCancel"),
      Ol(Am, "onTransitionEnd"),
      tn("onMouseEnter", ["mouseout", "mouseover"]),
      tn("onMouseLeave", ["mouseout", "mouseover"]),
      tn("onPointerEnter", ["pointerout", "pointerover"]),
      tn("onPointerLeave", ["pointerout", "pointerover"]),
      Ge(
        "onChange",
        "change click focusin focusout input keydown keyup selectionchange".split(
          " "
        )
      ),
      Ge(
        "onSelect",
        "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
          " "
        )
      ),
      Ge("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]),
      Ge(
        "onCompositionEnd",
        "compositionend focusout keydown keypress keyup mousedown".split(" ")
      ),
      Ge(
        "onCompositionStart",
        "compositionstart focusout keydown keypress keyup mousedown".split(" ")
      ),
      Ge(
        "onCompositionUpdate",
        "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
      );
    var Vr =
        "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
          " "
        ),
      rS = new Set(
        "beforetoggle cancel close invalid load scroll scrollend toggle"
          .split(" ")
          .concat(Vr)
      );
    function Vg(t, e) {
      e = (e & 4) !== 0;
      for (var a = 0; a < t.length; a++) {
        var r = t[a],
          u = r.event;
        r = r.listeners;
        t: {
          var f = void 0;
          if (e)
            for (var y = r.length - 1; 0 <= y; y--) {
              var S = r[y],
                L = S.instance,
                G = S.currentTarget;
              if (((S = S.listener), L !== f && u.isPropagationStopped()))
                break t;
              (f = S), (u.currentTarget = G);
              try {
                f(u);
              } catch (Q) {
                zo(Q);
              }
              (u.currentTarget = null), (f = L);
            }
          else
            for (y = 0; y < r.length; y++) {
              if (
                ((S = r[y]),
                (L = S.instance),
                (G = S.currentTarget),
                (S = S.listener),
                L !== f && u.isPropagationStopped())
              )
                break t;
              (f = S), (u.currentTarget = G);
              try {
                f(u);
              } catch (Q) {
                zo(Q);
              }
              (u.currentTarget = null), (f = L);
            }
        }
      }
    }
    function $t(t, e) {
      var a = e[we];
      a === void 0 && (a = e[we] = new Set());
      var r = t + "__bubble";
      a.has(r) || (Xg(e, t, 2, !1), a.add(r));
    }
    function td(t, e, a) {
      var r = 0;
      e && (r |= 4), Xg(a, t, r, e);
    }
    var Tu = "_reactListening" + Math.random().toString(36).slice(2);
    function ed(t) {
      if (!t[Tu]) {
        (t[Tu] = !0),
          je.forEach(function (a) {
            a !== "selectionchange" &&
              (rS.has(a) || td(a, !1, t), td(a, !0, t));
          });
        var e = t.nodeType === 9 ? t : t.ownerDocument;
        e === null || e[Tu] || ((e[Tu] = !0), td("selectionchange", !1, e));
      }
    }
    function Xg(t, e, a, r) {
      switch (E0(e)) {
        case 2:
          var u = qS;
          break;
        case 8:
          u = US;
          break;
        default:
          u = gd;
      }
      (a = u.bind(null, e, a, t)),
        (u = void 0),
        !ai ||
          (e !== "touchstart" && e !== "touchmove" && e !== "wheel") ||
          (u = !0),
        r
          ? u !== void 0
            ? t.addEventListener(e, a, { capture: !0, passive: u })
            : t.addEventListener(e, a, !0)
          : u !== void 0
          ? t.addEventListener(e, a, { passive: u })
          : t.addEventListener(e, a, !1);
    }
    function nd(t, e, a, r, u) {
      var f = r;
      if ((e & 1) === 0 && (e & 2) === 0 && r !== null)
        t: for (;;) {
          if (r === null) return;
          var y = r.tag;
          if (y === 3 || y === 4) {
            var S = r.stateNode.containerInfo;
            if (S === u) break;
            if (y === 4)
              for (y = r.return; y !== null; ) {
                var L = y.tag;
                if ((L === 3 || L === 4) && y.stateNode.containerInfo === u)
                  return;
                y = y.return;
              }
            for (; S !== null; ) {
              if (((y = nt(S)), y === null)) return;
              if (((L = y.tag), L === 5 || L === 6 || L === 26 || L === 27)) {
                r = f = y;
                continue t;
              }
              S = S.parentNode;
            }
          }
          r = r.return;
        }
      ms(function () {
        var G = f,
          Q = ni(a),
          W = [];
        t: {
          var Y = Nm.get(t);
          if (Y !== void 0) {
            var K = vt,
              gt = t;
            switch (t) {
              case "keypress":
                if (p(a) === 0) break t;
              case "keydown":
              case "keyup":
                K = tv;
                break;
              case "focusin":
                (gt = "focus"), (K = Qn);
                break;
              case "focusout":
                (gt = "blur"), (K = Qn);
                break;
              case "beforeblur":
              case "afterblur":
                K = Qn;
                break;
              case "click":
                if (a.button === 2) break t;
              case "auxclick":
              case "dblclick":
              case "mousedown":
              case "mousemove":
              case "mouseup":
              case "mouseout":
              case "mouseover":
              case "contextmenu":
                K = Oe;
                break;
              case "drag":
              case "dragend":
              case "dragenter":
              case "dragexit":
              case "dragleave":
              case "dragover":
              case "dragstart":
              case "drop":
                K = Xe;
                break;
              case "touchcancel":
              case "touchend":
              case "touchmove":
              case "touchstart":
                K = lv;
                break;
              case Em:
              case xm:
              case Tm:
                K = qo;
                break;
              case Am:
                K = iv;
                break;
              case "scroll":
              case "scrollend":
                K = Zt;
                break;
              case "wheel":
                K = rv;
                break;
              case "copy":
              case "cut":
              case "paste":
                K = ys;
                break;
              case "gotpointercapture":
              case "lostpointercapture":
              case "pointercancel":
              case "pointerdown":
              case "pointermove":
              case "pointerout":
              case "pointerover":
              case "pointerup":
                K = nm;
                break;
              case "toggle":
              case "beforetoggle":
                K = uv;
            }
            var Lt = (e & 4) !== 0,
              fe = !Lt && (t === "scroll" || t === "scrollend"),
              z = Lt ? (Y !== null ? Y + "Capture" : null) : Y;
            Lt = [];
            for (var U = G, I; U !== null; ) {
              var J = U;
              if (
                ((I = J.stateNode),
                (J = J.tag),
                (J !== 5 && J !== 26 && J !== 27) ||
                  I === null ||
                  z === null ||
                  ((J = Pl(U, z)), J != null && Lt.push(Xr(U, J, I))),
                fe)
              )
                break;
              U = U.return;
            }
            0 < Lt.length &&
              ((Y = new K(Y, gt, null, a, Q)),
              W.push({ event: Y, listeners: Lt }));
          }
        }
        if ((e & 7) === 0) {
          t: {
            if (
              ((Y = t === "mouseover" || t === "pointerover"),
              (K = t === "mouseout" || t === "pointerout"),
              Y &&
                a !== Ye &&
                (gt = a.relatedTarget || a.fromElement) &&
                (nt(gt) || gt[Yn]))
            )
              break t;
            if (
              (K || Y) &&
              ((Y =
                Q.window === Q
                  ? Q
                  : (Y = Q.ownerDocument)
                  ? Y.defaultView || Y.parentWindow
                  : window),
              K
                ? ((gt = a.relatedTarget || a.toElement),
                  (K = G),
                  (gt = gt ? nt(gt) : null),
                  gt !== null &&
                    ((fe = c(gt)),
                    (Lt = gt.tag),
                    gt !== fe || (Lt !== 5 && Lt !== 27 && Lt !== 6)) &&
                    (gt = null))
                : ((K = null), (gt = G)),
              K !== gt)
            ) {
              if (
                ((Lt = Oe),
                (J = "onMouseLeave"),
                (z = "onMouseEnter"),
                (U = "mouse"),
                (t === "pointerout" || t === "pointerover") &&
                  ((Lt = nm),
                  (J = "onPointerLeave"),
                  (z = "onPointerEnter"),
                  (U = "pointer")),
                (fe = K == null ? Y : Jt(K)),
                (I = gt == null ? Y : Jt(gt)),
                (Y = new Lt(J, U + "leave", K, a, Q)),
                (Y.target = fe),
                (Y.relatedTarget = I),
                (J = null),
                nt(Q) === G &&
                  ((Lt = new Lt(z, U + "enter", gt, a, Q)),
                  (Lt.target = I),
                  (Lt.relatedTarget = fe),
                  (J = Lt)),
                (fe = J),
                K && gt)
              )
                e: {
                  for (Lt = oS, z = K, U = gt, I = 0, J = z; J; J = Lt(J)) I++;
                  J = 0;
                  for (var _t = U; _t; _t = Lt(_t)) J++;
                  for (; 0 < I - J; ) (z = Lt(z)), I--;
                  for (; 0 < J - I; ) (U = Lt(U)), J--;
                  for (; I--; ) {
                    if (z === U || (U !== null && z === U.alternate)) {
                      Lt = z;
                      break e;
                    }
                    (z = Lt(z)), (U = Lt(U));
                  }
                  Lt = null;
                }
              else Lt = null;
              K !== null && Kg(W, Y, K, Lt, !1),
                gt !== null && fe !== null && Kg(W, fe, gt, Lt, !0);
            }
          }
          t: {
            if (
              ((Y = G ? Jt(G) : window),
              (K = Y.nodeName && Y.nodeName.toLowerCase()),
              K === "select" || (K === "input" && Y.type === "file"))
            )
              var te = cm;
            else if (om(Y))
              if (fm) te = vv;
              else {
                te = yv;
                var St = gv;
              }
            else
              (K = Y.nodeName),
                !K ||
                K.toLowerCase() !== "input" ||
                (Y.type !== "checkbox" && Y.type !== "radio")
                  ? G && Ii(G.elementType) && (te = cm)
                  : (te = bv);
            if (te && (te = te(t, G))) {
              um(W, te, a, Q);
              break t;
            }
            St && St(t, Y, G),
              t === "focusout" &&
                G &&
                Y.type === "number" &&
                G.memoizedProps.value != null &&
                Hi(Y, "number", Y.value);
          }
          switch (((St = G ? Jt(G) : window), t)) {
            case "focusin":
              (om(St) || St.contentEditable === "true") &&
                ((vs = St), (Lc = G), (Er = null));
              break;
            case "focusout":
              Er = Lc = vs = null;
              break;
            case "mousedown":
              Rc = !0;
              break;
            case "contextmenu":
            case "mouseup":
            case "dragend":
              (Rc = !1), vm(W, a, Q);
              break;
            case "selectionchange":
              if (Ev) break;
            case "keydown":
            case "keyup":
              vm(W, a, Q);
          }
          var Ut;
          if (_c)
            t: {
              switch (t) {
                case "compositionstart":
                  var Kt = "onCompositionStart";
                  break t;
                case "compositionend":
                  Kt = "onCompositionEnd";
                  break t;
                case "compositionupdate":
                  Kt = "onCompositionUpdate";
                  break t;
              }
              Kt = void 0;
            }
          else
            bs
              ? sm(t, a) && (Kt = "onCompositionEnd")
              : t === "keydown" &&
                a.keyCode === 229 &&
                (Kt = "onCompositionStart");
          Kt &&
            (lm &&
              a.locale !== "ko" &&
              (bs || Kt !== "onCompositionStart"
                ? Kt === "onCompositionEnd" && bs && (Ut = ps())
                : ((Zn = Q),
                  (ya = "value" in Zn ? Zn.value : Zn.textContent),
                  (bs = !0))),
            (St = Au(G, Kt)),
            0 < St.length &&
              ((Kt = new em(Kt, t, null, a, Q)),
              W.push({ event: Kt, listeners: St }),
              Ut
                ? (Kt.data = Ut)
                : ((Ut = rm(a)), Ut !== null && (Kt.data = Ut)))),
            (Ut = fv ? dv(t, a) : hv(t, a)) &&
              ((Kt = Au(G, "onBeforeInput")),
              0 < Kt.length &&
                ((St = new em("onBeforeInput", "beforeinput", null, a, Q)),
                W.push({ event: St, listeners: Kt }),
                (St.data = Ut))),
            aS(W, t, G, a, Q);
        }
        Vg(W, e);
      });
    }
    function Xr(t, e, a) {
      return { instance: t, listener: e, currentTarget: a };
    }
    function Au(t, e) {
      for (var a = e + "Capture", r = []; t !== null; ) {
        var u = t,
          f = u.stateNode;
        if (
          ((u = u.tag),
          (u !== 5 && u !== 26 && u !== 27) ||
            f === null ||
            ((u = Pl(t, a)),
            u != null && r.unshift(Xr(t, u, f)),
            (u = Pl(t, e)),
            u != null && r.push(Xr(t, u, f))),
          t.tag === 3)
        )
          return r;
        t = t.return;
      }
      return [];
    }
    function oS(t) {
      if (t === null) return null;
      do t = t.return;
      while (t && t.tag !== 5 && t.tag !== 27);
      return t || null;
    }
    function Kg(t, e, a, r, u) {
      for (var f = e._reactName, y = []; a !== null && a !== r; ) {
        var S = a,
          L = S.alternate,
          G = S.stateNode;
        if (((S = S.tag), L !== null && L === r)) break;
        (S !== 5 && S !== 26 && S !== 27) ||
          G === null ||
          ((L = G),
          u
            ? ((G = Pl(a, f)), G != null && y.unshift(Xr(a, G, L)))
            : u || ((G = Pl(a, f)), G != null && y.push(Xr(a, G, L)))),
          (a = a.return);
      }
      y.length !== 0 && t.push({ event: e, listeners: y });
    }
    var uS = /\r\n?/g,
      cS = /\u0000|\uFFFD/g;
    function Zg(t) {
      return (typeof t == "string" ? t : "" + t)
        .replace(
          uS,
          `
`
        )
        .replace(cS, "");
    }
    function Qg(t, e) {
      return (e = Zg(e)), Zg(t) === e;
    }
    function ce(t, e, a, r, u, f) {
      switch (a) {
        case "children":
          typeof r == "string"
            ? e === "body" || (e === "textarea" && r === "") || cn(t, r)
            : (typeof r == "number" || typeof r == "bigint") &&
              e !== "body" &&
              cn(t, "" + r);
          break;
        case "className":
          Ja(t, "class", r);
          break;
        case "tabIndex":
          Ja(t, "tabindex", r);
          break;
        case "dir":
        case "role":
        case "viewBox":
        case "width":
        case "height":
          Ja(t, a, r);
          break;
        case "style":
          Xn(t, r, f);
          break;
        case "data":
          if (e !== "object") {
            Ja(t, "data", r);
            break;
          }
        case "src":
        case "href":
          if (r === "" && (e !== "a" || a !== "href")) {
            t.removeAttribute(a);
            break;
          }
          if (
            r == null ||
            typeof r == "function" ||
            typeof r == "symbol" ||
            typeof r == "boolean"
          ) {
            t.removeAttribute(a);
            break;
          }
          (r = ei("" + r)), t.setAttribute(a, r);
          break;
        case "action":
        case "formAction":
          if (typeof r == "function") {
            t.setAttribute(
              a,
              "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
            );
            break;
          } else
            typeof f == "function" &&
              (a === "formAction"
                ? (e !== "input" && ce(t, e, "name", u.name, u, null),
                  ce(t, e, "formEncType", u.formEncType, u, null),
                  ce(t, e, "formMethod", u.formMethod, u, null),
                  ce(t, e, "formTarget", u.formTarget, u, null))
                : (ce(t, e, "encType", u.encType, u, null),
                  ce(t, e, "method", u.method, u, null),
                  ce(t, e, "target", u.target, u, null)));
          if (r == null || typeof r == "symbol" || typeof r == "boolean") {
            t.removeAttribute(a);
            break;
          }
          (r = ei("" + r)), t.setAttribute(a, r);
          break;
        case "onClick":
          r != null && (t.onclick = jn);
          break;
        case "onScroll":
          r != null && $t("scroll", t);
          break;
        case "onScrollEnd":
          r != null && $t("scrollend", t);
          break;
        case "dangerouslySetInnerHTML":
          if (r != null) {
            if (typeof r != "object" || !("__html" in r)) throw Error(s(61));
            if (((a = r.__html), a != null)) {
              if (u.children != null) throw Error(s(60));
              t.innerHTML = a;
            }
          }
          break;
        case "multiple":
          t.multiple = r && typeof r != "function" && typeof r != "symbol";
          break;
        case "muted":
          t.muted = r && typeof r != "function" && typeof r != "symbol";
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
          if (
            r == null ||
            typeof r == "function" ||
            typeof r == "boolean" ||
            typeof r == "symbol"
          ) {
            t.removeAttribute("xlink:href");
            break;
          }
          (a = ei("" + r)),
            t.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", a);
          break;
        case "contentEditable":
        case "spellCheck":
        case "draggable":
        case "value":
        case "autoReverse":
        case "externalResourcesRequired":
        case "focusable":
        case "preserveAlpha":
          r != null && typeof r != "function" && typeof r != "symbol"
            ? t.setAttribute(a, "" + r)
            : t.removeAttribute(a);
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
          r && typeof r != "function" && typeof r != "symbol"
            ? t.setAttribute(a, "")
            : t.removeAttribute(a);
          break;
        case "capture":
        case "download":
          r === !0
            ? t.setAttribute(a, "")
            : r !== !1 &&
              r != null &&
              typeof r != "function" &&
              typeof r != "symbol"
            ? t.setAttribute(a, r)
            : t.removeAttribute(a);
          break;
        case "cols":
        case "rows":
        case "size":
        case "span":
          r != null &&
          typeof r != "function" &&
          typeof r != "symbol" &&
          !isNaN(r) &&
          1 <= r
            ? t.setAttribute(a, r)
            : t.removeAttribute(a);
          break;
        case "rowSpan":
        case "start":
          r == null ||
          typeof r == "function" ||
          typeof r == "symbol" ||
          isNaN(r)
            ? t.removeAttribute(a)
            : t.setAttribute(a, r);
          break;
        case "popover":
          $t("beforetoggle", t), $t("toggle", t), Qa(t, "popover", r);
          break;
        case "xlinkActuate":
          Vn(t, "http://www.w3.org/1999/xlink", "xlink:actuate", r);
          break;
        case "xlinkArcrole":
          Vn(t, "http://www.w3.org/1999/xlink", "xlink:arcrole", r);
          break;
        case "xlinkRole":
          Vn(t, "http://www.w3.org/1999/xlink", "xlink:role", r);
          break;
        case "xlinkShow":
          Vn(t, "http://www.w3.org/1999/xlink", "xlink:show", r);
          break;
        case "xlinkTitle":
          Vn(t, "http://www.w3.org/1999/xlink", "xlink:title", r);
          break;
        case "xlinkType":
          Vn(t, "http://www.w3.org/1999/xlink", "xlink:type", r);
          break;
        case "xmlBase":
          Vn(t, "http://www.w3.org/XML/1998/namespace", "xml:base", r);
          break;
        case "xmlLang":
          Vn(t, "http://www.w3.org/XML/1998/namespace", "xml:lang", r);
          break;
        case "xmlSpace":
          Vn(t, "http://www.w3.org/XML/1998/namespace", "xml:space", r);
          break;
        case "is":
          Qa(t, "is", r);
          break;
        case "innerText":
        case "textContent":
          break;
        default:
          (!(2 < a.length) ||
            (a[0] !== "o" && a[0] !== "O") ||
            (a[1] !== "n" && a[1] !== "N")) &&
            ((a = pr.get(a) || a), Qa(t, a, r));
      }
    }
    function ld(t, e, a, r, u, f) {
      switch (a) {
        case "style":
          Xn(t, r, f);
          break;
        case "dangerouslySetInnerHTML":
          if (r != null) {
            if (typeof r != "object" || !("__html" in r)) throw Error(s(61));
            if (((a = r.__html), a != null)) {
              if (u.children != null) throw Error(s(60));
              t.innerHTML = a;
            }
          }
          break;
        case "children":
          typeof r == "string"
            ? cn(t, r)
            : (typeof r == "number" || typeof r == "bigint") && cn(t, "" + r);
          break;
        case "onScroll":
          r != null && $t("scroll", t);
          break;
        case "onScrollEnd":
          r != null && $t("scrollend", t);
          break;
        case "onClick":
          r != null && (t.onclick = jn);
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
          if (!Ie.hasOwnProperty(a))
            t: {
              if (
                a[0] === "o" &&
                a[1] === "n" &&
                ((u = a.endsWith("Capture")),
                (e = a.slice(2, u ? a.length - 7 : void 0)),
                (f = t[oe] || null),
                (f = f != null ? f[a] : null),
                typeof f == "function" && t.removeEventListener(e, f, u),
                typeof r == "function")
              ) {
                typeof f != "function" &&
                  f !== null &&
                  (a in t
                    ? (t[a] = null)
                    : t.hasAttribute(a) && t.removeAttribute(a)),
                  t.addEventListener(e, r, u);
                break t;
              }
              a in t
                ? (t[a] = r)
                : r === !0
                ? t.setAttribute(a, "")
                : Qa(t, a, r);
            }
      }
    }
    function an(t, e, a) {
      switch (e) {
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
          $t("error", t), $t("load", t);
          var r = !1,
            u = !1,
            f;
          for (f in a)
            if (a.hasOwnProperty(f)) {
              var y = a[f];
              if (y != null)
                switch (f) {
                  case "src":
                    r = !0;
                    break;
                  case "srcSet":
                    u = !0;
                    break;
                  case "children":
                  case "dangerouslySetInnerHTML":
                    throw Error(s(137, e));
                  default:
                    ce(t, e, f, y, a, null);
                }
            }
          u && ce(t, e, "srcSet", a.srcSet, a, null),
            r && ce(t, e, "src", a.src, a, null);
          return;
        case "input":
          $t("invalid", t);
          var S = (f = y = u = null),
            L = null,
            G = null;
          for (r in a)
            if (a.hasOwnProperty(r)) {
              var Q = a[r];
              if (Q != null)
                switch (r) {
                  case "name":
                    u = Q;
                    break;
                  case "type":
                    y = Q;
                    break;
                  case "checked":
                    L = Q;
                    break;
                  case "defaultChecked":
                    G = Q;
                    break;
                  case "value":
                    f = Q;
                    break;
                  case "defaultValue":
                    S = Q;
                    break;
                  case "children":
                  case "dangerouslySetInnerHTML":
                    if (Q != null) throw Error(s(137, e));
                    break;
                  default:
                    ce(t, e, r, Q, a, null);
                }
            }
          ti(t, f, S, L, G, y, u, !1);
          return;
        case "select":
          $t("invalid", t), (r = y = f = null);
          for (u in a)
            if (a.hasOwnProperty(u) && ((S = a[u]), S != null))
              switch (u) {
                case "value":
                  f = S;
                  break;
                case "defaultValue":
                  y = S;
                  break;
                case "multiple":
                  r = S;
                default:
                  ce(t, e, u, S, a, null);
              }
          (e = f),
            (a = y),
            (t.multiple = !!r),
            e != null ? Zl(t, !!r, e, !1) : a != null && Zl(t, !!r, a, !0);
          return;
        case "textarea":
          $t("invalid", t), (f = u = r = null);
          for (y in a)
            if (a.hasOwnProperty(y) && ((S = a[y]), S != null))
              switch (y) {
                case "value":
                  r = S;
                  break;
                case "defaultValue":
                  u = S;
                  break;
                case "children":
                  f = S;
                  break;
                case "dangerouslySetInnerHTML":
                  if (S != null) throw Error(s(91));
                  break;
                default:
                  ce(t, e, y, S, a, null);
              }
          Rn(t, r, u, f);
          return;
        case "option":
          for (L in a)
            if (a.hasOwnProperty(L) && ((r = a[L]), r != null))
              switch (L) {
                case "selected":
                  t.selected =
                    r && typeof r != "function" && typeof r != "symbol";
                  break;
                default:
                  ce(t, e, L, r, a, null);
              }
          return;
        case "dialog":
          $t("beforetoggle", t),
            $t("toggle", t),
            $t("cancel", t),
            $t("close", t);
          break;
        case "iframe":
        case "object":
          $t("load", t);
          break;
        case "video":
        case "audio":
          for (r = 0; r < Vr.length; r++) $t(Vr[r], t);
          break;
        case "image":
          $t("error", t), $t("load", t);
          break;
        case "details":
          $t("toggle", t);
          break;
        case "embed":
        case "source":
        case "link":
          $t("error", t), $t("load", t);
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
          for (G in a)
            if (a.hasOwnProperty(G) && ((r = a[G]), r != null))
              switch (G) {
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(s(137, e));
                default:
                  ce(t, e, G, r, a, null);
              }
          return;
        default:
          if (Ii(e)) {
            for (Q in a)
              a.hasOwnProperty(Q) &&
                ((r = a[Q]), r !== void 0 && ld(t, e, Q, r, a, void 0));
            return;
          }
      }
      for (S in a)
        a.hasOwnProperty(S) &&
          ((r = a[S]), r != null && ce(t, e, S, r, a, null));
    }
    function fS(t, e, a, r) {
      switch (e) {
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
          var u = null,
            f = null,
            y = null,
            S = null,
            L = null,
            G = null,
            Q = null;
          for (K in a) {
            var W = a[K];
            if (a.hasOwnProperty(K) && W != null)
              switch (K) {
                case "checked":
                  break;
                case "value":
                  break;
                case "defaultValue":
                  L = W;
                default:
                  r.hasOwnProperty(K) || ce(t, e, K, null, r, W);
              }
          }
          for (var Y in r) {
            var K = r[Y];
            if (((W = a[Y]), r.hasOwnProperty(Y) && (K != null || W != null)))
              switch (Y) {
                case "type":
                  f = K;
                  break;
                case "name":
                  u = K;
                  break;
                case "checked":
                  G = K;
                  break;
                case "defaultChecked":
                  Q = K;
                  break;
                case "value":
                  y = K;
                  break;
                case "defaultValue":
                  S = K;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (K != null) throw Error(s(137, e));
                  break;
                default:
                  K !== W && ce(t, e, Y, K, r, W);
              }
          }
          ki(t, y, S, L, G, Q, f, u);
          return;
        case "select":
          K = y = S = Y = null;
          for (f in a)
            if (((L = a[f]), a.hasOwnProperty(f) && L != null))
              switch (f) {
                case "value":
                  break;
                case "multiple":
                  K = L;
                default:
                  r.hasOwnProperty(f) || ce(t, e, f, null, r, L);
              }
          for (u in r)
            if (
              ((f = r[u]),
              (L = a[u]),
              r.hasOwnProperty(u) && (f != null || L != null))
            )
              switch (u) {
                case "value":
                  Y = f;
                  break;
                case "defaultValue":
                  S = f;
                  break;
                case "multiple":
                  y = f;
                default:
                  f !== L && ce(t, e, u, f, r, L);
              }
          (e = S),
            (a = y),
            (r = K),
            Y != null
              ? Zl(t, !!a, Y, !1)
              : !!r != !!a &&
                (e != null ? Zl(t, !!a, e, !0) : Zl(t, !!a, a ? [] : "", !1));
          return;
        case "textarea":
          K = Y = null;
          for (S in a)
            if (
              ((u = a[S]),
              a.hasOwnProperty(S) && u != null && !r.hasOwnProperty(S))
            )
              switch (S) {
                case "value":
                  break;
                case "children":
                  break;
                default:
                  ce(t, e, S, null, r, u);
              }
          for (y in r)
            if (
              ((u = r[y]),
              (f = a[y]),
              r.hasOwnProperty(y) && (u != null || f != null))
            )
              switch (y) {
                case "value":
                  Y = u;
                  break;
                case "defaultValue":
                  K = u;
                  break;
                case "children":
                  break;
                case "dangerouslySetInnerHTML":
                  if (u != null) throw Error(s(91));
                  break;
                default:
                  u !== f && ce(t, e, y, u, r, f);
              }
          Ql(t, Y, K);
          return;
        case "option":
          for (var gt in a)
            if (
              ((Y = a[gt]),
              a.hasOwnProperty(gt) && Y != null && !r.hasOwnProperty(gt))
            )
              switch (gt) {
                case "selected":
                  t.selected = !1;
                  break;
                default:
                  ce(t, e, gt, null, r, Y);
              }
          for (L in r)
            if (
              ((Y = r[L]),
              (K = a[L]),
              r.hasOwnProperty(L) && Y !== K && (Y != null || K != null))
            )
              switch (L) {
                case "selected":
                  t.selected =
                    Y && typeof Y != "function" && typeof Y != "symbol";
                  break;
                default:
                  ce(t, e, L, Y, r, K);
              }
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
          for (var Lt in a)
            (Y = a[Lt]),
              a.hasOwnProperty(Lt) &&
                Y != null &&
                !r.hasOwnProperty(Lt) &&
                ce(t, e, Lt, null, r, Y);
          for (G in r)
            if (
              ((Y = r[G]),
              (K = a[G]),
              r.hasOwnProperty(G) && Y !== K && (Y != null || K != null))
            )
              switch (G) {
                case "children":
                case "dangerouslySetInnerHTML":
                  if (Y != null) throw Error(s(137, e));
                  break;
                default:
                  ce(t, e, G, Y, r, K);
              }
          return;
        default:
          if (Ii(e)) {
            for (var fe in a)
              (Y = a[fe]),
                a.hasOwnProperty(fe) &&
                  Y !== void 0 &&
                  !r.hasOwnProperty(fe) &&
                  ld(t, e, fe, void 0, r, Y);
            for (Q in r)
              (Y = r[Q]),
                (K = a[Q]),
                !r.hasOwnProperty(Q) ||
                  Y === K ||
                  (Y === void 0 && K === void 0) ||
                  ld(t, e, Q, Y, r, K);
            return;
          }
      }
      for (var z in a)
        (Y = a[z]),
          a.hasOwnProperty(z) &&
            Y != null &&
            !r.hasOwnProperty(z) &&
            ce(t, e, z, null, r, Y);
      for (W in r)
        (Y = r[W]),
          (K = a[W]),
          !r.hasOwnProperty(W) ||
            Y === K ||
            (Y == null && K == null) ||
            ce(t, e, W, Y, r, K);
    }
    function Jg(t) {
      switch (t) {
        case "css":
        case "script":
        case "font":
        case "img":
        case "image":
        case "input":
        case "link":
          return !0;
        default:
          return !1;
      }
    }
    function dS() {
      if (typeof performance.getEntriesByType == "function") {
        for (
          var t = 0, e = 0, a = performance.getEntriesByType("resource"), r = 0;
          r < a.length;
          r++
        ) {
          var u = a[r],
            f = u.transferSize,
            y = u.initiatorType,
            S = u.duration;
          if (f && S && Jg(y)) {
            for (y = 0, S = u.responseEnd, r += 1; r < a.length; r++) {
              var L = a[r],
                G = L.startTime;
              if (G > S) break;
              var Q = L.transferSize,
                W = L.initiatorType;
              Q &&
                Jg(W) &&
                ((L = L.responseEnd),
                (y += Q * (L < S ? 1 : (S - G) / (L - G))));
            }
            if ((--r, (e += (8 * (f + y)) / (u.duration / 1e3)), t++, 10 < t))
              break;
          }
        }
        if (0 < t) return e / t / 1e6;
      }
      return navigator.connection &&
        ((t = navigator.connection.downlink), typeof t == "number")
        ? t
        : 5;
    }
    var ad = null,
      id = null;
    function Nu(t) {
      return t.nodeType === 9 ? t : t.ownerDocument;
    }
    function Pg(t) {
      switch (t) {
        case "http://www.w3.org/2000/svg":
          return 1;
        case "http://www.w3.org/1998/Math/MathML":
          return 2;
        default:
          return 0;
      }
    }
    function Wg(t, e) {
      if (t === 0)
        switch (e) {
          case "svg":
            return 1;
          case "math":
            return 2;
          default:
            return 0;
        }
      return t === 1 && e === "foreignObject" ? 0 : t;
    }
    function sd(t, e) {
      return (
        t === "textarea" ||
        t === "noscript" ||
        typeof e.children == "string" ||
        typeof e.children == "number" ||
        typeof e.children == "bigint" ||
        (typeof e.dangerouslySetInnerHTML == "object" &&
          e.dangerouslySetInnerHTML !== null &&
          e.dangerouslySetInnerHTML.__html != null)
      );
    }
    var rd = null;
    function hS() {
      var t = window.event;
      return t && t.type === "popstate"
        ? t === rd
          ? !1
          : ((rd = t), !0)
        : ((rd = null), !1);
    }
    var Fg = typeof setTimeout == "function" ? setTimeout : void 0,
      mS = typeof clearTimeout == "function" ? clearTimeout : void 0,
      t0 = typeof Promise == "function" ? Promise : void 0,
      pS =
        typeof queueMicrotask == "function"
          ? queueMicrotask
          : typeof t0 < "u"
          ? function (t) {
              return t0.resolve(null).then(t).catch(gS);
            }
          : Fg;
    function gS(t) {
      setTimeout(function () {
        throw t;
      });
    }
    function xi(t) {
      return t === "head";
    }
    function e0(t, e) {
      var a = e,
        r = 0;
      do {
        var u = a.nextSibling;
        if ((t.removeChild(a), u && u.nodeType === 8))
          if (((a = u.data), a === "/$" || a === "/&")) {
            if (r === 0) {
              t.removeChild(u), Xs(e);
              return;
            }
            r--;
          } else if (
            a === "$" ||
            a === "$?" ||
            a === "$~" ||
            a === "$!" ||
            a === "&"
          )
            r++;
          else if (a === "html") Kr(t.ownerDocument.documentElement);
          else if (a === "head") {
            (a = t.ownerDocument.head), Kr(a);
            for (var f = a.firstChild; f; ) {
              var y = f.nextSibling,
                S = f.nodeName;
              f[pt] ||
                S === "SCRIPT" ||
                S === "STYLE" ||
                (S === "LINK" && f.rel.toLowerCase() === "stylesheet") ||
                a.removeChild(f),
                (f = y);
            }
          } else a === "body" && Kr(t.ownerDocument.body);
        a = u;
      } while (a);
      Xs(e);
    }
    function n0(t, e) {
      var a = t;
      t = 0;
      do {
        var r = a.nextSibling;
        if (
          (a.nodeType === 1
            ? e
              ? ((a._stashedDisplay = a.style.display),
                (a.style.display = "none"))
              : ((a.style.display = a._stashedDisplay || ""),
                a.getAttribute("style") === "" && a.removeAttribute("style"))
            : a.nodeType === 3 &&
              (e
                ? ((a._stashedText = a.nodeValue), (a.nodeValue = ""))
                : (a.nodeValue = a._stashedText || "")),
          r && r.nodeType === 8)
        )
          if (((a = r.data), a === "/$")) {
            if (t === 0) break;
            t--;
          } else (a !== "$" && a !== "$?" && a !== "$~" && a !== "$!") || t++;
        a = r;
      } while (a);
    }
    function od(t) {
      var e = t.firstChild;
      for (e && e.nodeType === 10 && (e = e.nextSibling); e; ) {
        var a = e;
        switch (((e = e.nextSibling), a.nodeName)) {
          case "HTML":
          case "HEAD":
          case "BODY":
            od(a), q(a);
            continue;
          case "SCRIPT":
          case "STYLE":
            continue;
          case "LINK":
            if (a.rel.toLowerCase() === "stylesheet") continue;
        }
        t.removeChild(a);
      }
    }
    function yS(t, e, a, r) {
      for (; t.nodeType === 1; ) {
        var u = a;
        if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
          if (!r && (t.nodeName !== "INPUT" || t.type !== "hidden")) break;
        } else if (r) {
          if (!t[pt])
            switch (e) {
              case "meta":
                if (!t.hasAttribute("itemprop")) break;
                return t;
              case "link":
                if (
                  ((f = t.getAttribute("rel")),
                  f === "stylesheet" && t.hasAttribute("data-precedence"))
                )
                  break;
                if (
                  f !== u.rel ||
                  t.getAttribute("href") !==
                    (u.href == null || u.href === "" ? null : u.href) ||
                  t.getAttribute("crossorigin") !==
                    (u.crossOrigin == null ? null : u.crossOrigin) ||
                  t.getAttribute("title") !== (u.title == null ? null : u.title)
                )
                  break;
                return t;
              case "style":
                if (t.hasAttribute("data-precedence")) break;
                return t;
              case "script":
                if (
                  ((f = t.getAttribute("src")),
                  (f !== (u.src == null ? null : u.src) ||
                    t.getAttribute("type") !==
                      (u.type == null ? null : u.type) ||
                    t.getAttribute("crossorigin") !==
                      (u.crossOrigin == null ? null : u.crossOrigin)) &&
                    f &&
                    t.hasAttribute("async") &&
                    !t.hasAttribute("itemprop"))
                )
                  break;
                return t;
              default:
                return t;
            }
        } else if (e === "input" && t.type === "hidden") {
          var f = u.name == null ? null : "" + u.name;
          if (u.type === "hidden" && t.getAttribute("name") === f) return t;
        } else return t;
        if (((t = pl(t.nextSibling)), t === null)) break;
      }
      return null;
    }
    function bS(t, e, a) {
      if (e === "") return null;
      for (; t.nodeType !== 3; )
        if (
          ((t.nodeType !== 1 ||
            t.nodeName !== "INPUT" ||
            t.type !== "hidden") &&
            !a) ||
          ((t = pl(t.nextSibling)), t === null)
        )
          return null;
      return t;
    }
    function l0(t, e) {
      for (; t.nodeType !== 8; )
        if (
          ((t.nodeType !== 1 ||
            t.nodeName !== "INPUT" ||
            t.type !== "hidden") &&
            !e) ||
          ((t = pl(t.nextSibling)), t === null)
        )
          return null;
      return t;
    }
    function ud(t) {
      return t.data === "$?" || t.data === "$~";
    }
    function cd(t) {
      return (
        t.data === "$!" ||
        (t.data === "$?" && t.ownerDocument.readyState !== "loading")
      );
    }
    function vS(t, e) {
      var a = t.ownerDocument;
      if (t.data === "$~") t._reactRetry = e;
      else if (t.data !== "$?" || a.readyState !== "loading") e();
      else {
        var r = function () {
          e(), a.removeEventListener("DOMContentLoaded", r);
        };
        a.addEventListener("DOMContentLoaded", r), (t._reactRetry = r);
      }
    }
    function pl(t) {
      for (; t != null; t = t.nextSibling) {
        var e = t.nodeType;
        if (e === 1 || e === 3) break;
        if (e === 8) {
          if (
            ((e = t.data),
            e === "$" ||
              e === "$!" ||
              e === "$?" ||
              e === "$~" ||
              e === "&" ||
              e === "F!" ||
              e === "F")
          )
            break;
          if (e === "/$" || e === "/&") return null;
        }
      }
      return t;
    }
    var fd = null;
    function a0(t) {
      t = t.nextSibling;
      for (var e = 0; t; ) {
        if (t.nodeType === 8) {
          var a = t.data;
          if (a === "/$" || a === "/&") {
            if (e === 0) return pl(t.nextSibling);
            e--;
          } else
            (a !== "$" &&
              a !== "$!" &&
              a !== "$?" &&
              a !== "$~" &&
              a !== "&") ||
              e++;
        }
        t = t.nextSibling;
      }
      return null;
    }
    function i0(t) {
      t = t.previousSibling;
      for (var e = 0; t; ) {
        if (t.nodeType === 8) {
          var a = t.data;
          if (
            a === "$" ||
            a === "$!" ||
            a === "$?" ||
            a === "$~" ||
            a === "&"
          ) {
            if (e === 0) return t;
            e--;
          } else (a !== "/$" && a !== "/&") || e++;
        }
        t = t.previousSibling;
      }
      return null;
    }
    function s0(t, e, a) {
      switch (((e = Nu(a)), t)) {
        case "html":
          if (((t = e.documentElement), !t)) throw Error(s(452));
          return t;
        case "head":
          if (((t = e.head), !t)) throw Error(s(453));
          return t;
        case "body":
          if (((t = e.body), !t)) throw Error(s(454));
          return t;
        default:
          throw Error(s(451));
      }
    }
    function Kr(t) {
      for (var e = t.attributes; e.length; ) t.removeAttributeNode(e[0]);
      q(t);
    }
    var gl = new Map(),
      r0 = new Set();
    function _u(t) {
      return typeof t.getRootNode == "function"
        ? t.getRootNode()
        : t.nodeType === 9
        ? t
        : t.ownerDocument;
    }
    var Da = $.d;
    $.d = { f: SS, r: ES, D: xS, C: TS, L: AS, m: NS, X: wS, S: _S, M: CS };
    function SS() {
      var t = Da.f(),
        e = yu();
      return t || e;
    }
    function ES(t) {
      var e = dt(t);
      e !== null && e.tag === 5 && e.type === "form" ? Ap(e) : Da.r(t);
    }
    var $s = typeof document > "u" ? null : document;
    function o0(t, e, a) {
      var r = $s;
      if (r && typeof e == "string" && e) {
        var u = un(e);
        (u = 'link[rel="' + t + '"][href="' + u + '"]'),
          typeof a == "string" && (u += '[crossorigin="' + a + '"]'),
          r0.has(u) ||
            (r0.add(u),
            (t = { rel: t, crossOrigin: a, href: e }),
            r.querySelector(u) === null &&
              ((e = r.createElement("link")),
              an(e, "link", t),
              Dt(e),
              r.head.appendChild(e)));
      }
    }
    function xS(t) {
      Da.D(t), o0("dns-prefetch", t, null);
    }
    function TS(t, e) {
      Da.C(t, e), o0("preconnect", t, e);
    }
    function AS(t, e, a) {
      Da.L(t, e, a);
      var r = $s;
      if (r && t && e) {
        var u = 'link[rel="preload"][as="' + un(e) + '"]';
        e === "image" && a && a.imageSrcSet
          ? ((u += '[imagesrcset="' + un(a.imageSrcSet) + '"]'),
            typeof a.imageSizes == "string" &&
              (u += '[imagesizes="' + un(a.imageSizes) + '"]'))
          : (u += '[href="' + un(t) + '"]');
        var f = u;
        switch (e) {
          case "style":
            f = Ys(t);
            break;
          case "script":
            f = Vs(t);
        }
        gl.has(f) ||
          ((t = T(
            {
              rel: "preload",
              href: e === "image" && a && a.imageSrcSet ? void 0 : t,
              as: e,
            },
            a
          )),
          gl.set(f, t),
          r.querySelector(u) !== null ||
            (e === "style" && r.querySelector(Zr(f))) ||
            (e === "script" && r.querySelector(Qr(f))) ||
            ((e = r.createElement("link")),
            an(e, "link", t),
            Dt(e),
            r.head.appendChild(e)));
      }
    }
    function NS(t, e) {
      Da.m(t, e);
      var a = $s;
      if (a && t) {
        var r = e && typeof e.as == "string" ? e.as : "script",
          u =
            'link[rel="modulepreload"][as="' +
            un(r) +
            '"][href="' +
            un(t) +
            '"]',
          f = u;
        switch (r) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            f = Vs(t);
        }
        if (
          !gl.has(f) &&
          ((t = T({ rel: "modulepreload", href: t }, e)),
          gl.set(f, t),
          a.querySelector(u) === null)
        ) {
          switch (r) {
            case "audioworklet":
            case "paintworklet":
            case "serviceworker":
            case "sharedworker":
            case "worker":
            case "script":
              if (a.querySelector(Qr(f))) return;
          }
          (r = a.createElement("link")),
            an(r, "link", t),
            Dt(r),
            a.head.appendChild(r);
        }
      }
    }
    function _S(t, e, a) {
      Da.S(t, e, a);
      var r = $s;
      if (r && t) {
        var u = de(r).hoistableStyles,
          f = Ys(t);
        e = e || "default";
        var y = u.get(f);
        if (!y) {
          var S = { loading: 0, preload: null };
          if ((y = r.querySelector(Zr(f)))) S.loading = 5;
          else {
            (t = T({ rel: "stylesheet", href: t, "data-precedence": e }, a)),
              (a = gl.get(f)) && dd(t, a);
            var L = (y = r.createElement("link"));
            Dt(L),
              an(L, "link", t),
              (L._p = new Promise(function (G, Q) {
                (L.onload = G), (L.onerror = Q);
              })),
              L.addEventListener("load", function () {
                S.loading |= 1;
              }),
              L.addEventListener("error", function () {
                S.loading |= 2;
              }),
              (S.loading |= 4),
              wu(y, e, r);
          }
          (y = { type: "stylesheet", instance: y, count: 1, state: S }),
            u.set(f, y);
        }
      }
    }
    function wS(t, e) {
      Da.X(t, e);
      var a = $s;
      if (a && t) {
        var r = de(a).hoistableScripts,
          u = Vs(t),
          f = r.get(u);
        f ||
          ((f = a.querySelector(Qr(u))),
          f ||
            ((t = T({ src: t, async: !0 }, e)),
            (e = gl.get(u)) && hd(t, e),
            (f = a.createElement("script")),
            Dt(f),
            an(f, "link", t),
            a.head.appendChild(f)),
          (f = { type: "script", instance: f, count: 1, state: null }),
          r.set(u, f));
      }
    }
    function CS(t, e) {
      Da.M(t, e);
      var a = $s;
      if (a && t) {
        var r = de(a).hoistableScripts,
          u = Vs(t),
          f = r.get(u);
        f ||
          ((f = a.querySelector(Qr(u))),
          f ||
            ((t = T({ src: t, async: !0, type: "module" }, e)),
            (e = gl.get(u)) && hd(t, e),
            (f = a.createElement("script")),
            Dt(f),
            an(f, "link", t),
            a.head.appendChild(f)),
          (f = { type: "script", instance: f, count: 1, state: null }),
          r.set(u, f));
      }
    }
    function u0(t, e, a, r) {
      var u = (u = mt.current) ? _u(u) : null;
      if (!u) throw Error(s(446));
      switch (t) {
        case "meta":
        case "title":
          return null;
        case "style":
          return typeof a.precedence == "string" && typeof a.href == "string"
            ? ((e = Ys(a.href)),
              (a = de(u).hoistableStyles),
              (r = a.get(e)),
              r ||
                ((r = { type: "style", instance: null, count: 0, state: null }),
                a.set(e, r)),
              r)
            : { type: "void", instance: null, count: 0, state: null };
        case "link":
          if (
            a.rel === "stylesheet" &&
            typeof a.href == "string" &&
            typeof a.precedence == "string"
          ) {
            t = Ys(a.href);
            var f = de(u).hoistableStyles,
              y = f.get(t);
            if (
              (y ||
                ((u = u.ownerDocument || u),
                (y = {
                  type: "stylesheet",
                  instance: null,
                  count: 0,
                  state: { loading: 0, preload: null },
                }),
                f.set(t, y),
                (f = u.querySelector(Zr(t))) &&
                  !f._p &&
                  ((y.instance = f), (y.state.loading = 5)),
                gl.has(t) ||
                  ((a = {
                    rel: "preload",
                    as: "style",
                    href: a.href,
                    crossOrigin: a.crossOrigin,
                    integrity: a.integrity,
                    media: a.media,
                    hrefLang: a.hrefLang,
                    referrerPolicy: a.referrerPolicy,
                  }),
                  gl.set(t, a),
                  f || OS(u, t, a, y.state))),
              e && r === null)
            )
              throw Error(s(528, ""));
            return y;
          }
          if (e && r !== null) throw Error(s(529, ""));
          return null;
        case "script":
          return (
            (e = a.async),
            (a = a.src),
            typeof a == "string" &&
            e &&
            typeof e != "function" &&
            typeof e != "symbol"
              ? ((e = Vs(a)),
                (a = de(u).hoistableScripts),
                (r = a.get(e)),
                r ||
                  ((r = {
                    type: "script",
                    instance: null,
                    count: 0,
                    state: null,
                  }),
                  a.set(e, r)),
                r)
              : { type: "void", instance: null, count: 0, state: null }
          );
        default:
          throw Error(s(444, t));
      }
    }
    function Ys(t) {
      return 'href="' + un(t) + '"';
    }
    function Zr(t) {
      return 'link[rel="stylesheet"][' + t + "]";
    }
    function c0(t) {
      return T({}, t, { "data-precedence": t.precedence, precedence: null });
    }
    function OS(t, e, a, r) {
      t.querySelector('link[rel="preload"][as="style"][' + e + "]")
        ? (r.loading = 1)
        : ((e = t.createElement("link")),
          (r.preload = e),
          e.addEventListener("load", function () {
            return (r.loading |= 1);
          }),
          e.addEventListener("error", function () {
            return (r.loading |= 2);
          }),
          an(e, "link", a),
          Dt(e),
          t.head.appendChild(e));
    }
    function Vs(t) {
      return '[src="' + un(t) + '"]';
    }
    function Qr(t) {
      return "script[async]" + t;
    }
    function f0(t, e, a) {
      if ((e.count++, e.instance === null))
        switch (e.type) {
          case "style":
            var r = t.querySelector('style[data-href~="' + un(a.href) + '"]');
            if (r) return (e.instance = r), Dt(r), r;
            var u = T({}, a, {
              "data-href": a.href,
              "data-precedence": a.precedence,
              href: null,
              precedence: null,
            });
            return (
              (r = (t.ownerDocument || t).createElement("style")),
              Dt(r),
              an(r, "style", u),
              wu(r, a.precedence, t),
              (e.instance = r)
            );
          case "stylesheet":
            u = Ys(a.href);
            var f = t.querySelector(Zr(u));
            if (f) return (e.state.loading |= 4), (e.instance = f), Dt(f), f;
            (r = c0(a)),
              (u = gl.get(u)) && dd(r, u),
              (f = (t.ownerDocument || t).createElement("link")),
              Dt(f);
            var y = f;
            return (
              (y._p = new Promise(function (S, L) {
                (y.onload = S), (y.onerror = L);
              })),
              an(f, "link", r),
              (e.state.loading |= 4),
              wu(f, a.precedence, t),
              (e.instance = f)
            );
          case "script":
            return (
              (f = Vs(a.src)),
              (u = t.querySelector(Qr(f)))
                ? ((e.instance = u), Dt(u), u)
                : ((r = a),
                  (u = gl.get(f)) && ((r = T({}, a)), hd(r, u)),
                  (t = t.ownerDocument || t),
                  (u = t.createElement("script")),
                  Dt(u),
                  an(u, "link", r),
                  t.head.appendChild(u),
                  (e.instance = u))
            );
          case "void":
            return null;
          default:
            throw Error(s(443, e.type));
        }
      else
        e.type === "stylesheet" &&
          (e.state.loading & 4) === 0 &&
          ((r = e.instance), (e.state.loading |= 4), wu(r, a.precedence, t));
      return e.instance;
    }
    function wu(t, e, a) {
      for (
        var r = a.querySelectorAll(
            'link[rel="stylesheet"][data-precedence],style[data-precedence]'
          ),
          u = r.length ? r[r.length - 1] : null,
          f = u,
          y = 0;
        y < r.length;
        y++
      ) {
        var S = r[y];
        if (S.dataset.precedence === e) f = S;
        else if (f !== u) break;
      }
      f
        ? f.parentNode.insertBefore(t, f.nextSibling)
        : ((e = a.nodeType === 9 ? a.head : a),
          e.insertBefore(t, e.firstChild));
    }
    function dd(t, e) {
      t.crossOrigin == null && (t.crossOrigin = e.crossOrigin),
        t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy),
        t.title == null && (t.title = e.title);
    }
    function hd(t, e) {
      t.crossOrigin == null && (t.crossOrigin = e.crossOrigin),
        t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy),
        t.integrity == null && (t.integrity = e.integrity);
    }
    var Cu = null;
    function d0(t, e, a) {
      if (Cu === null) {
        var r = new Map(),
          u = (Cu = new Map());
        u.set(a, r);
      } else (u = Cu), (r = u.get(a)), r || ((r = new Map()), u.set(a, r));
      if (r.has(t)) return r;
      for (
        r.set(t, null), a = a.getElementsByTagName(t), u = 0;
        u < a.length;
        u++
      ) {
        var f = a[u];
        if (
          !(
            f[pt] ||
            f[xe] ||
            (t === "link" && f.getAttribute("rel") === "stylesheet")
          ) &&
          f.namespaceURI !== "http://www.w3.org/2000/svg"
        ) {
          var y = f.getAttribute(e) || "";
          y = t + y;
          var S = r.get(y);
          S ? S.push(f) : r.set(y, [f]);
        }
      }
      return r;
    }
    function h0(t, e, a) {
      (t = t.ownerDocument || t),
        t.head.insertBefore(
          a,
          e === "title" ? t.querySelector("head > title") : null
        );
    }
    function LS(t, e, a) {
      if (a === 1 || e.itemProp != null) return !1;
      switch (t) {
        case "meta":
        case "title":
          return !0;
        case "style":
          if (
            typeof e.precedence != "string" ||
            typeof e.href != "string" ||
            e.href === ""
          )
            break;
          return !0;
        case "link":
          if (
            typeof e.rel != "string" ||
            typeof e.href != "string" ||
            e.href === "" ||
            e.onLoad ||
            e.onError
          )
            break;
          switch (e.rel) {
            case "stylesheet":
              return (
                (t = e.disabled), typeof e.precedence == "string" && t == null
              );
            default:
              return !0;
          }
        case "script":
          if (
            e.async &&
            typeof e.async != "function" &&
            typeof e.async != "symbol" &&
            !e.onLoad &&
            !e.onError &&
            e.src &&
            typeof e.src == "string"
          )
            return !0;
      }
      return !1;
    }
    function m0(t) {
      return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
    }
    function RS(t, e, a, r) {
      if (
        a.type === "stylesheet" &&
        (typeof r.media != "string" || matchMedia(r.media).matches !== !1) &&
        (a.state.loading & 4) === 0
      ) {
        if (a.instance === null) {
          var u = Ys(r.href),
            f = e.querySelector(Zr(u));
          if (f) {
            (e = f._p),
              e !== null &&
                typeof e == "object" &&
                typeof e.then == "function" &&
                (t.count++, (t = Ou.bind(t)), e.then(t, t)),
              (a.state.loading |= 4),
              (a.instance = f),
              Dt(f);
            return;
          }
          (f = e.ownerDocument || e),
            (r = c0(r)),
            (u = gl.get(u)) && dd(r, u),
            (f = f.createElement("link")),
            Dt(f);
          var y = f;
          (y._p = new Promise(function (S, L) {
            (y.onload = S), (y.onerror = L);
          })),
            an(f, "link", r),
            (a.instance = f);
        }
        t.stylesheets === null && (t.stylesheets = new Map()),
          t.stylesheets.set(a, e),
          (e = a.state.preload) &&
            (a.state.loading & 3) === 0 &&
            (t.count++,
            (a = Ou.bind(t)),
            e.addEventListener("load", a),
            e.addEventListener("error", a));
      }
    }
    var md = 0;
    function jS(t, e) {
      return (
        t.stylesheets && t.count === 0 && Ru(t, t.stylesheets),
        0 < t.count || 0 < t.imgCount
          ? function (a) {
              var r = setTimeout(function () {
                if ((t.stylesheets && Ru(t, t.stylesheets), t.unsuspend)) {
                  var f = t.unsuspend;
                  (t.unsuspend = null), f();
                }
              }, 6e4 + e);
              0 < t.imgBytes && md === 0 && (md = 62500 * dS());
              var u = setTimeout(function () {
                if (
                  ((t.waitingForImages = !1),
                  t.count === 0 &&
                    (t.stylesheets && Ru(t, t.stylesheets), t.unsuspend))
                ) {
                  var f = t.unsuspend;
                  (t.unsuspend = null), f();
                }
              }, (t.imgBytes > md ? 50 : 800) + e);
              return (
                (t.unsuspend = a),
                function () {
                  (t.unsuspend = null), clearTimeout(r), clearTimeout(u);
                }
              );
            }
          : null
      );
    }
    function Ou() {
      if (
        (this.count--,
        this.count === 0 && (this.imgCount === 0 || !this.waitingForImages))
      ) {
        if (this.stylesheets) Ru(this, this.stylesheets);
        else if (this.unsuspend) {
          var t = this.unsuspend;
          (this.unsuspend = null), t();
        }
      }
    }
    var Lu = null;
    function Ru(t, e) {
      (t.stylesheets = null),
        t.unsuspend !== null &&
          (t.count++,
          (Lu = new Map()),
          e.forEach(DS, t),
          (Lu = null),
          Ou.call(t));
    }
    function DS(t, e) {
      if (!(e.state.loading & 4)) {
        var a = Lu.get(t);
        if (a) var r = a.get(null);
        else {
          (a = new Map()), Lu.set(t, a);
          for (
            var u = t.querySelectorAll(
                "link[data-precedence],style[data-precedence]"
              ),
              f = 0;
            f < u.length;
            f++
          ) {
            var y = u[f];
            (y.nodeName === "LINK" || y.getAttribute("media") !== "not all") &&
              (a.set(y.dataset.precedence, y), (r = y));
          }
          r && a.set(null, r);
        }
        (u = e.instance),
          (y = u.getAttribute("data-precedence")),
          (f = a.get(y) || r),
          f === r && a.set(null, u),
          a.set(y, u),
          this.count++,
          (r = Ou.bind(this)),
          u.addEventListener("load", r),
          u.addEventListener("error", r),
          f
            ? f.parentNode.insertBefore(u, f.nextSibling)
            : ((t = t.nodeType === 9 ? t.head : t),
              t.insertBefore(u, t.firstChild)),
          (e.state.loading |= 4);
      }
    }
    var Jr = {
      $$typeof: V,
      Provider: null,
      Consumer: null,
      _currentValue: tt,
      _currentValue2: tt,
      _threadCount: 0,
    };
    function MS(t, e, a, r, u, f, y, S, L) {
      (this.tag = 1),
        (this.containerInfo = t),
        (this.pingCache = this.current = this.pendingChildren = null),
        (this.timeoutHandle = -1),
        (this.callbackNode =
          this.next =
          this.pendingContext =
          this.context =
          this.cancelPendingCommit =
            null),
        (this.callbackPriority = 0),
        (this.expirationTimes = Ln(-1)),
        (this.entangledLanes =
          this.shellSuspendCounter =
          this.errorRecoveryDisabledLanes =
          this.expiredLanes =
          this.warmLanes =
          this.pingedLanes =
          this.suspendedLanes =
          this.pendingLanes =
            0),
        (this.entanglements = Ln(0)),
        (this.hiddenUpdates = Ln(null)),
        (this.identifierPrefix = r),
        (this.onUncaughtError = u),
        (this.onCaughtError = f),
        (this.onRecoverableError = y),
        (this.pooledCache = null),
        (this.pooledCacheLanes = 0),
        (this.formState = L),
        (this.incompleteTransitions = new Map());
    }
    function p0(t, e, a, r, u, f, y, S, L, G, Q, W) {
      return (
        (t = new MS(t, e, a, y, L, G, Q, W, S)),
        (e = 1),
        f === !0 && (e |= 24),
        (f = Pn(3, null, null, e)),
        (t.current = f),
        (f.stateNode = t),
        (e = Xc()),
        e.refCount++,
        (t.pooledCache = e),
        e.refCount++,
        (f.memoizedState = { element: r, isDehydrated: a, cache: e }),
        Jc(f),
        t
      );
    }
    function g0(t) {
      return t ? ((t = xs), t) : xs;
    }
    function y0(t, e, a, r, u, f) {
      (u = g0(u)),
        r.context === null ? (r.context = u) : (r.pendingContext = u),
        (r = fi(e)),
        (r.payload = { element: a }),
        (f = f === void 0 ? null : f),
        f !== null && (r.callback = f),
        (a = di(t, r, e)),
        a !== null && (zn(a, t, e), Cr(a, t, e));
    }
    function b0(t, e) {
      if (((t = t.memoizedState), t !== null && t.dehydrated !== null)) {
        var a = t.retryLane;
        t.retryLane = a !== 0 && a < e ? a : e;
      }
    }
    function pd(t, e) {
      b0(t, e), (t = t.alternate) && b0(t, e);
    }
    function v0(t) {
      if (t.tag === 13 || t.tag === 31) {
        var e = Yi(t, 67108864);
        e !== null && zn(e, t, 67108864), pd(t, 67108864);
      }
    }
    function S0(t) {
      if (t.tag === 13 || t.tag === 31) {
        var e = nl();
        e = He(e);
        var a = Yi(t, e);
        a !== null && zn(a, t, e), pd(t, e);
      }
    }
    var ju = !0;
    function qS(t, e, a, r) {
      var u = R.T;
      R.T = null;
      var f = $.p;
      try {
        ($.p = 2), gd(t, e, a, r);
      } finally {
        ($.p = f), (R.T = u);
      }
    }
    function US(t, e, a, r) {
      var u = R.T;
      R.T = null;
      var f = $.p;
      try {
        ($.p = 8), gd(t, e, a, r);
      } finally {
        ($.p = f), (R.T = u);
      }
    }
    function gd(t, e, a, r) {
      if (ju) {
        var u = yd(r);
        if (u === null) nd(t, e, r, Du, a), x0(t, r);
        else if (BS(u, t, e, a, r)) r.stopPropagation();
        else if ((x0(t, r), e & 4 && -1 < zS.indexOf(t))) {
          for (; u !== null; ) {
            var f = dt(u);
            if (f !== null)
              switch (f.tag) {
                case 3:
                  if (
                    ((f = f.stateNode), f.current.memoizedState.isDehydrated)
                  ) {
                    var y = ke(f.pendingLanes);
                    if (y !== 0) {
                      var S = f;
                      for (S.pendingLanes |= 2, S.entangledLanes |= 2; y; ) {
                        var L = 1 << (31 - ye(y));
                        (S.entanglements[1] |= L), (y &= ~L);
                      }
                      na(f), (ne & 6) === 0 && ((pu = re() + 500), Yr(0));
                    }
                  }
                  break;
                case 31:
                case 13:
                  (S = Yi(f, 2)), S !== null && zn(S, f, 2), yu(), pd(f, 2);
              }
            if (((f = yd(r)), f === null && nd(t, e, r, Du, a), f === u)) break;
            u = f;
          }
          u !== null && r.stopPropagation();
        } else nd(t, e, r, null, a);
      }
    }
    function yd(t) {
      return (t = ni(t)), bd(t);
    }
    var Du = null;
    function bd(t) {
      if (((Du = null), (t = nt(t)), t !== null)) {
        var e = c(t);
        if (e === null) t = null;
        else {
          var a = e.tag;
          if (a === 13) {
            if (((t = d(e)), t !== null)) return t;
            t = null;
          } else if (a === 31) {
            if (((t = h(e)), t !== null)) return t;
            t = null;
          } else if (a === 3) {
            if (e.stateNode.current.memoizedState.isDehydrated)
              return e.tag === 3 ? e.stateNode.containerInfo : null;
            t = null;
          } else e !== t && (t = null);
        }
      }
      return (Du = t), null;
    }
    function E0(t) {
      switch (t) {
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
          switch (Nn()) {
            case Hn:
              return 2;
            case We:
              return 8;
            case _n:
            case Xl:
              return 32;
            case Qe:
              return 268435456;
            default:
              return 32;
          }
        default:
          return 32;
      }
    }
    var vd = !1,
      Ti = null,
      Ai = null,
      Ni = null,
      Pr = new Map(),
      Wr = new Map(),
      _i = [],
      zS =
        "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
          " "
        );
    function x0(t, e) {
      switch (t) {
        case "focusin":
        case "focusout":
          Ti = null;
          break;
        case "dragenter":
        case "dragleave":
          Ai = null;
          break;
        case "mouseover":
        case "mouseout":
          Ni = null;
          break;
        case "pointerover":
        case "pointerout":
          Pr.delete(e.pointerId);
          break;
        case "gotpointercapture":
        case "lostpointercapture":
          Wr.delete(e.pointerId);
      }
    }
    function Fr(t, e, a, r, u, f) {
      return t === null || t.nativeEvent !== f
        ? ((t = {
            blockedOn: e,
            domEventName: a,
            eventSystemFlags: r,
            nativeEvent: f,
            targetContainers: [u],
          }),
          e !== null && ((e = dt(e)), e !== null && v0(e)),
          t)
        : ((t.eventSystemFlags |= r),
          (e = t.targetContainers),
          u !== null && e.indexOf(u) === -1 && e.push(u),
          t);
    }
    function BS(t, e, a, r, u) {
      switch (e) {
        case "focusin":
          return (Ti = Fr(Ti, t, e, a, r, u)), !0;
        case "dragenter":
          return (Ai = Fr(Ai, t, e, a, r, u)), !0;
        case "mouseover":
          return (Ni = Fr(Ni, t, e, a, r, u)), !0;
        case "pointerover":
          var f = u.pointerId;
          return Pr.set(f, Fr(Pr.get(f) || null, t, e, a, r, u)), !0;
        case "gotpointercapture":
          return (
            (f = u.pointerId),
            Wr.set(f, Fr(Wr.get(f) || null, t, e, a, r, u)),
            !0
          );
      }
      return !1;
    }
    function T0(t) {
      var e = nt(t.target);
      if (e !== null) {
        var a = c(e);
        if (a !== null) {
          if (((e = a.tag), e === 13)) {
            if (((e = d(a)), e !== null)) {
              (t.blockedOn = e),
                ma(t.priority, function () {
                  S0(a);
                });
              return;
            }
          } else if (e === 31) {
            if (((e = h(a)), e !== null)) {
              (t.blockedOn = e),
                ma(t.priority, function () {
                  S0(a);
                });
              return;
            }
          } else if (
            e === 3 &&
            a.stateNode.current.memoizedState.isDehydrated
          ) {
            t.blockedOn = a.tag === 3 ? a.stateNode.containerInfo : null;
            return;
          }
        }
      }
      t.blockedOn = null;
    }
    function Mu(t) {
      if (t.blockedOn !== null) return !1;
      for (var e = t.targetContainers; 0 < e.length; ) {
        var a = yd(t.nativeEvent);
        if (a === null) {
          a = t.nativeEvent;
          var r = new a.constructor(a.type, a);
          (Ye = r), a.target.dispatchEvent(r), (Ye = null);
        } else return (e = dt(a)), e !== null && v0(e), (t.blockedOn = a), !1;
        e.shift();
      }
      return !0;
    }
    function A0(t, e, a) {
      Mu(t) && a.delete(e);
    }
    function kS() {
      (vd = !1),
        Ti !== null && Mu(Ti) && (Ti = null),
        Ai !== null && Mu(Ai) && (Ai = null),
        Ni !== null && Mu(Ni) && (Ni = null),
        Pr.forEach(A0),
        Wr.forEach(A0);
    }
    function qu(t, e) {
      t.blockedOn === e &&
        ((t.blockedOn = null),
        vd ||
          ((vd = !0),
          i.unstable_scheduleCallback(i.unstable_NormalPriority, kS)));
    }
    var Uu = null;
    function N0(t) {
      Uu !== t &&
        ((Uu = t),
        i.unstable_scheduleCallback(i.unstable_NormalPriority, function () {
          Uu === t && (Uu = null);
          for (var e = 0; e < t.length; e += 3) {
            var a = t[e],
              r = t[e + 1],
              u = t[e + 2];
            if (typeof r != "function") {
              if (bd(r || a) === null) continue;
              break;
            }
            var f = dt(a);
            f !== null &&
              (t.splice(e, 3),
              (e -= 3),
              yf(
                f,
                { pending: !0, data: u, method: a.method, action: r },
                r,
                u
              ));
          }
        }));
    }
    function Xs(t) {
      function e(L) {
        return qu(L, t);
      }
      Ti !== null && qu(Ti, t),
        Ai !== null && qu(Ai, t),
        Ni !== null && qu(Ni, t),
        Pr.forEach(e),
        Wr.forEach(e);
      for (var a = 0; a < _i.length; a++) {
        var r = _i[a];
        r.blockedOn === t && (r.blockedOn = null);
      }
      for (; 0 < _i.length && ((a = _i[0]), a.blockedOn === null); )
        T0(a), a.blockedOn === null && _i.shift();
      if (((a = (t.ownerDocument || t).$$reactFormReplay), a != null))
        for (r = 0; r < a.length; r += 3) {
          var u = a[r],
            f = a[r + 1],
            y = u[oe] || null;
          if (typeof f == "function") y || N0(a);
          else if (y) {
            var S = null;
            if (f && f.hasAttribute("formAction")) {
              if (((u = f), (y = f[oe] || null))) S = y.formAction;
              else if (bd(u) !== null) continue;
            } else S = y.action;
            typeof S == "function"
              ? (a[r + 1] = S)
              : (a.splice(r, 3), (r -= 3)),
              N0(a);
          }
        }
    }
    function _0() {
      function t(f) {
        f.canIntercept &&
          f.info === "react-transition" &&
          f.intercept({
            handler: function () {
              return new Promise(function (y) {
                return (u = y);
              });
            },
            focusReset: "manual",
            scroll: "manual",
          });
      }
      function e() {
        u !== null && (u(), (u = null)), r || setTimeout(a, 20);
      }
      function a() {
        if (!r && !navigation.transition) {
          var f = navigation.currentEntry;
          f &&
            f.url != null &&
            navigation.navigate(f.url, {
              state: f.getState(),
              info: "react-transition",
              history: "replace",
            });
        }
      }
      if (typeof navigation == "object") {
        var r = !1,
          u = null;
        return (
          navigation.addEventListener("navigate", t),
          navigation.addEventListener("navigatesuccess", e),
          navigation.addEventListener("navigateerror", e),
          setTimeout(a, 100),
          function () {
            (r = !0),
              navigation.removeEventListener("navigate", t),
              navigation.removeEventListener("navigatesuccess", e),
              navigation.removeEventListener("navigateerror", e),
              u !== null && (u(), (u = null));
          }
        );
      }
    }
    function Sd(t) {
      this._internalRoot = t;
    }
    (zu.prototype.render = Sd.prototype.render =
      function (t) {
        var e = this._internalRoot;
        if (e === null) throw Error(s(409));
        var a = e.current,
          r = nl();
        y0(a, r, t, e, null, null);
      }),
      (zu.prototype.unmount = Sd.prototype.unmount =
        function () {
          var t = this._internalRoot;
          if (t !== null) {
            this._internalRoot = null;
            var e = t.containerInfo;
            y0(t.current, 2, null, t, null, null), yu(), (e[Yn] = null);
          }
        });
    function zu(t) {
      this._internalRoot = t;
    }
    zu.prototype.unstable_scheduleHydration = function (t) {
      if (t) {
        var e = _e();
        t = { blockedOn: null, target: t, priority: e };
        for (var a = 0; a < _i.length && e !== 0 && e < _i[a].priority; a++);
        _i.splice(a, 0, t), a === 0 && T0(t);
      }
    };
    var w0 = n.version;
    if (w0 !== "19.2.0") throw Error(s(527, w0, "19.2.0"));
    $.findDOMNode = function (t) {
      var e = t._reactInternals;
      if (e === void 0)
        throw typeof t.render == "function"
          ? Error(s(188))
          : ((t = Object.keys(t).join(",")), Error(s(268, t)));
      return (
        (t = g(e)),
        (t = t !== null ? v(t) : null),
        (t = t === null ? null : t.stateNode),
        t
      );
    };
    var HS = {
      bundleType: 0,
      version: "19.2.0",
      rendererPackageName: "react-dom",
      currentDispatcherRef: R,
      reconcilerVersion: "19.2.0",
    };
    if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
      var Bu = __REACT_DEVTOOLS_GLOBAL_HOOK__;
      if (!Bu.isDisabled && Bu.supportsFiber)
        try {
          (wn = Bu.inject(HS)), (Ee = Bu);
        } catch {}
    }
    return (
      (eo.createRoot = function (t, e) {
        if (!o(t)) throw Error(s(299));
        var a = !1,
          r = "",
          u = Mp,
          f = qp,
          y = Up;
        return (
          e != null &&
            (e.unstable_strictMode === !0 && (a = !0),
            e.identifierPrefix !== void 0 && (r = e.identifierPrefix),
            e.onUncaughtError !== void 0 && (u = e.onUncaughtError),
            e.onCaughtError !== void 0 && (f = e.onCaughtError),
            e.onRecoverableError !== void 0 && (y = e.onRecoverableError)),
          (e = p0(t, 1, !1, null, null, a, r, null, u, f, y, _0)),
          (t[Yn] = e.current),
          ed(t),
          new Sd(e)
        );
      }),
      (eo.hydrateRoot = function (t, e, a) {
        if (!o(t)) throw Error(s(299));
        var r = !1,
          u = "",
          f = Mp,
          y = qp,
          S = Up,
          L = null;
        return (
          a != null &&
            (a.unstable_strictMode === !0 && (r = !0),
            a.identifierPrefix !== void 0 && (u = a.identifierPrefix),
            a.onUncaughtError !== void 0 && (f = a.onUncaughtError),
            a.onCaughtError !== void 0 && (y = a.onCaughtError),
            a.onRecoverableError !== void 0 && (S = a.onRecoverableError),
            a.formState !== void 0 && (L = a.formState)),
          (e = p0(t, 1, !0, e, a ?? null, r, u, L, f, y, S, _0)),
          (e.context = g0(null)),
          (a = e.current),
          (r = nl()),
          (r = He(r)),
          (u = fi(r)),
          (u.callback = null),
          di(a, u, r),
          (a = r),
          (e.current.lanes = a),
          $n(e, a),
          na(e),
          (t[Yn] = e.current),
          ed(t),
          new zu(e)
        );
      }),
      (eo.version = "19.2.0"),
      eo
    );
  }
  var z0;
  function FS() {
    if (z0) return Td.exports;
    z0 = 1;
    function i() {
      if (
        !(
          typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
          typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
        )
      )
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i);
        } catch (n) {
          console.error(n);
        }
    }
    return i(), (Td.exports = WS()), Td.exports;
  }
  var tE = FS();
  function wd(i, n, l, s) {
    function o(c) {
      return c instanceof l
        ? c
        : new l(function (d) {
            d(c);
          });
    }
    return new (l || (l = Promise))(function (c, d) {
      function h(v) {
        try {
          g(s.next(v));
        } catch (T) {
          d(T);
        }
      }
      function m(v) {
        try {
          g(s.throw(v));
        } catch (T) {
          d(T);
        }
      }
      function g(v) {
        v.done ? c(v.value) : o(v.value).then(h, m);
      }
      g((s = s.apply(i, [])).next());
    });
  }
  function eE(i, n, l, s) {
    if (typeof n == "function" ? i !== n || !s : !n.has(i))
      throw new TypeError(
        "Cannot read private member from an object whose class did not declare it"
      );
    return l === "m" ? s : l === "a" ? s.call(i) : s ? s.value : n.get(i);
  }
  class Ct {
    constructor(n, l, s) {
      (this.method = n),
        (this.attribute = l),
        s !== void 0 &&
          (Array.isArray(s) ? (this.values = s) : (this.values = [s]));
    }
    toString() {
      return JSON.stringify({
        method: this.method,
        attribute: this.attribute,
        values: this.values,
      });
    }
  }
  Ct.equal = (i, n) => new Ct("equal", i, n).toString();
  Ct.notEqual = (i, n) => new Ct("notEqual", i, n).toString();
  Ct.lessThan = (i, n) => new Ct("lessThan", i, n).toString();
  Ct.lessThanEqual = (i, n) => new Ct("lessThanEqual", i, n).toString();
  Ct.greaterThan = (i, n) => new Ct("greaterThan", i, n).toString();
  Ct.greaterThanEqual = (i, n) => new Ct("greaterThanEqual", i, n).toString();
  Ct.isNull = (i) => new Ct("isNull", i).toString();
  Ct.isNotNull = (i) => new Ct("isNotNull", i).toString();
  Ct.between = (i, n, l) => new Ct("between", i, [n, l]).toString();
  Ct.startsWith = (i, n) => new Ct("startsWith", i, n).toString();
  Ct.endsWith = (i, n) => new Ct("endsWith", i, n).toString();
  Ct.select = (i) => new Ct("select", void 0, i).toString();
  Ct.search = (i, n) => new Ct("search", i, n).toString();
  Ct.orderDesc = (i) => new Ct("orderDesc", i).toString();
  Ct.orderAsc = (i) => new Ct("orderAsc", i).toString();
  Ct.cursorAfter = (i) => new Ct("cursorAfter", void 0, i).toString();
  Ct.cursorBefore = (i) => new Ct("cursorBefore", void 0, i).toString();
  Ct.limit = (i) => new Ct("limit", void 0, i).toString();
  Ct.offset = (i) => new Ct("offset", void 0, i).toString();
  Ct.contains = (i, n) => new Ct("contains", i, n).toString();
  Ct.or = (i) =>
    new Ct(
      "or",
      void 0,
      i.map((n) => JSON.parse(n))
    ).toString();
  Ct.and = (i) =>
    new Ct(
      "and",
      void 0,
      i.map((n) => JSON.parse(n))
    ).toString();
  class Wt extends Error {
    constructor(n, l = 0, s = "", o = "") {
      super(n),
        (this.name = "AppwriteException"),
        (this.message = n),
        (this.code = l),
        (this.type = s),
        (this.response = o);
    }
  }
  class Ua {
    constructor() {
      (this.config = {
        endpoint: "https://cloud.appwrite.io/v1",
        endpointRealtime: "",
        project: "",
        jwt: "",
        locale: "",
        session: "",
      }),
        (this.headers = {
          "x-sdk-name": "Web",
          "x-sdk-platform": "client",
          "x-sdk-language": "web",
          "x-sdk-version": "17.0.2",
          "X-Appwrite-Response-Format": "1.6.0",
        }),
        (this.realtime = {
          socket: void 0,
          timeout: void 0,
          heartbeat: void 0,
          url: "",
          channels: new Set(),
          subscriptions: new Map(),
          subscriptionsCounter: 0,
          reconnect: !0,
          reconnectAttempts: 0,
          lastMessage: void 0,
          connect: () => {
            clearTimeout(this.realtime.timeout),
              (this.realtime.timeout =
                window == null
                  ? void 0
                  : window.setTimeout(() => {
                      this.realtime.createSocket();
                    }, 50));
          },
          getTimeout: () => {
            switch (!0) {
              case this.realtime.reconnectAttempts < 5:
                return 1e3;
              case this.realtime.reconnectAttempts < 15:
                return 5e3;
              case this.realtime.reconnectAttempts < 100:
                return 1e4;
              default:
                return 6e4;
            }
          },
          createHeartbeat: () => {
            this.realtime.heartbeat && clearTimeout(this.realtime.heartbeat),
              (this.realtime.heartbeat =
                window == null
                  ? void 0
                  : window.setInterval(() => {
                      var n;
                      (n = this.realtime.socket) === null ||
                        n === void 0 ||
                        n.send(JSON.stringify({ type: "ping" }));
                    }, 2e4));
          },
          createSocket: () => {
            var n, l, s;
            if (this.realtime.channels.size < 1) {
              (this.realtime.reconnect = !1),
                (n = this.realtime.socket) === null ||
                  n === void 0 ||
                  n.close();
              return;
            }
            const o = new URLSearchParams();
            o.set("project", this.config.project),
              this.realtime.channels.forEach((d) => {
                o.append("channels[]", d);
              });
            const c =
              this.config.endpointRealtime + "/realtime?" + o.toString();
            (c !== this.realtime.url ||
              !this.realtime.socket ||
              ((l = this.realtime.socket) === null || l === void 0
                ? void 0
                : l.readyState) > WebSocket.OPEN) &&
              (this.realtime.socket &&
                ((s = this.realtime.socket) === null || s === void 0
                  ? void 0
                  : s.readyState) < WebSocket.CLOSING &&
                ((this.realtime.reconnect = !1), this.realtime.socket.close()),
              (this.realtime.url = c),
              (this.realtime.socket = new WebSocket(c)),
              this.realtime.socket.addEventListener(
                "message",
                this.realtime.onMessage
              ),
              this.realtime.socket.addEventListener("open", (d) => {
                (this.realtime.reconnectAttempts = 0),
                  this.realtime.createHeartbeat();
              }),
              this.realtime.socket.addEventListener("close", (d) => {
                var h, m, g;
                if (
                  !this.realtime.reconnect ||
                  (((m =
                    (h = this.realtime) === null || h === void 0
                      ? void 0
                      : h.lastMessage) === null || m === void 0
                    ? void 0
                    : m.type) === "error" &&
                    ((g = this.realtime) === null || g === void 0
                      ? void 0
                      : g.lastMessage.data
                    ).code === 1008)
                ) {
                  this.realtime.reconnect = !0;
                  return;
                }
                const v = this.realtime.getTimeout();
                console.error(
                  `Realtime got disconnected. Reconnect will be attempted in ${
                    v / 1e3
                  } seconds.`,
                  d.reason
                ),
                  setTimeout(() => {
                    this.realtime.reconnectAttempts++,
                      this.realtime.createSocket();
                  }, v);
              }));
          },
          onMessage: (n) => {
            var l, s;
            try {
              const o = JSON.parse(n.data);
              switch (((this.realtime.lastMessage = o), o.type)) {
                case "connected":
                  const c = JSON.parse(
                      (l = window.localStorage.getItem("cookieFallback")) !==
                        null && l !== void 0
                        ? l
                        : "{}"
                    ),
                    d =
                      c == null
                        ? void 0
                        : c[`a_session_${this.config.project}`],
                    h = o.data;
                  d &&
                    !h.user &&
                    ((s = this.realtime.socket) === null ||
                      s === void 0 ||
                      s.send(
                        JSON.stringify({
                          type: "authentication",
                          data: { session: d },
                        })
                      ));
                  break;
                case "event":
                  let m = o.data;
                  if (m != null && m.channels) {
                    if (!m.channels.some((v) => this.realtime.channels.has(v)))
                      return;
                    this.realtime.subscriptions.forEach((v) => {
                      m.channels.some((T) => v.channels.includes(T)) &&
                        setTimeout(() => v.callback(m));
                    });
                  }
                  break;
                case "pong":
                  break;
                case "error":
                  throw o.data;
                default:
                  break;
              }
            } catch (o) {
              console.error(o);
            }
          },
          cleanUp: (n) => {
            this.realtime.channels.forEach((l) => {
              n.includes(l) &&
                (Array.from(this.realtime.subscriptions).some(([o, c]) =>
                  c.channels.includes(l)
                ) ||
                  this.realtime.channels.delete(l));
            });
          },
        });
    }
    setEndpoint(n) {
      if (!n.startsWith("http://") && !n.startsWith("https://"))
        throw new Wt("Invalid endpoint URL: " + n);
      return (
        (this.config.endpoint = n),
        (this.config.endpointRealtime = n
          .replace("https://", "wss://")
          .replace("http://", "ws://")),
        this
      );
    }
    setEndpointRealtime(n) {
      if (!n.startsWith("ws://") && !n.startsWith("wss://"))
        throw new Wt("Invalid realtime endpoint URL: " + n);
      return (this.config.endpointRealtime = n), this;
    }
    setProject(n) {
      return (
        (this.headers["X-Appwrite-Project"] = n),
        (this.config.project = n),
        this
      );
    }
    setJWT(n) {
      return (this.headers["X-Appwrite-JWT"] = n), (this.config.jwt = n), this;
    }
    setLocale(n) {
      return (
        (this.headers["X-Appwrite-Locale"] = n), (this.config.locale = n), this
      );
    }
    setSession(n) {
      return (
        (this.headers["X-Appwrite-Session"] = n),
        (this.config.session = n),
        this
      );
    }
    subscribe(n, l) {
      let s = typeof n == "string" ? [n] : n;
      s.forEach((c) => this.realtime.channels.add(c));
      const o = this.realtime.subscriptionsCounter++;
      return (
        this.realtime.subscriptions.set(o, { channels: s, callback: l }),
        this.realtime.connect(),
        () => {
          this.realtime.subscriptions.delete(o),
            this.realtime.cleanUp(s),
            this.realtime.connect();
        }
      );
    }
    prepareRequest(n, l, s = {}, o = {}) {
      if (
        ((n = n.toUpperCase()),
        (s = Object.assign({}, this.headers, s)),
        typeof window < "u" && window.localStorage)
      ) {
        const d = window.localStorage.getItem("cookieFallback");
        d && (s["X-Fallback-Cookies"] = d);
      }
      let c = { method: n, headers: s, credentials: "include" };
      if (n === "GET")
        for (const [d, h] of Object.entries(Ua.flatten(o)))
          l.searchParams.append(d, h);
      else
        switch (s["content-type"]) {
          case "application/json":
            c.body = JSON.stringify(o);
            break;
          case "multipart/form-data":
            const d = new FormData();
            for (const [h, m] of Object.entries(o))
              if (m instanceof File) d.append(h, m, m.name);
              else if (Array.isArray(m))
                for (const g of m) d.append(`${h}[]`, g);
              else d.append(h, m);
            (c.body = d), delete s["content-type"];
            break;
        }
      return { uri: l.toString(), options: c };
    }
    chunkedUpload(n, l, s = {}, o = {}, c) {
      return wd(this, void 0, void 0, function* () {
        const d = Object.values(o).find((g) => g instanceof File);
        if (!d) throw new Error("File not found in payload");
        if (d.size <= Ua.CHUNK_SIZE) return yield this.call(n, l, s, o);
        let h = 0,
          m = null;
        for (; h < d.size; ) {
          let g = h + Ua.CHUNK_SIZE;
          g >= d.size && (g = d.size),
            (s["content-range"] = `bytes ${h}-${g - 1}/${d.size}`);
          const v = d.slice(h, g);
          let T = Object.assign(Object.assign({}, o), {
            file: new File([v], d.name),
          });
          (m = yield this.call(n, l, s, T)),
            c &&
              typeof c == "function" &&
              c({
                $id: m.$id,
                progress: Math.round((g / d.size) * 100),
                sizeUploaded: g,
                chunksTotal: Math.ceil(d.size / Ua.CHUNK_SIZE),
                chunksUploaded: Math.ceil(g / Ua.CHUNK_SIZE),
              }),
            m && m.$id && (s["x-appwrite-id"] = m.$id),
            (h = g);
        }
        return m;
      });
    }
    ping() {
      return wd(this, void 0, void 0, function* () {
        return this.call("GET", new URL(this.config.endpoint + "/ping"));
      });
    }
    call(n, l, s = {}, o = {}, c = "json") {
      var d, h;
      return wd(this, void 0, void 0, function* () {
        const { uri: m, options: g } = this.prepareRequest(n, l, s, o);
        let v = null;
        const T = yield fetch(m, g),
          E = T.headers.get("x-appwrite-warning");
        if (
          (E && E.split(";").forEach((O) => console.warn("Warning: " + O)),
          !((d = T.headers.get("content-type")) === null || d === void 0) &&
          d.includes("application/json")
            ? (v = yield T.json())
            : c === "arrayBuffer"
            ? (v = yield T.arrayBuffer())
            : (v = { message: yield T.text() }),
          400 <= T.status)
        ) {
          let O = "";
          throw (
            ((!((h = T.headers.get("content-type")) === null || h === void 0) &&
              h.includes("application/json")) ||
            c === "arrayBuffer"
              ? (O = JSON.stringify(v))
              : (O = v == null ? void 0 : v.message),
            new Wt(
              v == null ? void 0 : v.message,
              T.status,
              v == null ? void 0 : v.type,
              O
            ))
          );
        }
        const N = T.headers.get("X-Fallback-Cookies");
        return (
          typeof window < "u" &&
            window.localStorage &&
            N &&
            (window.console.warn(
              "Appwrite is using localStorage for session management. Increase your security by adding a custom domain as your API endpoint."
            ),
            window.localStorage.setItem("cookieFallback", N)),
          v
        );
      });
    }
    static flatten(n, l = "") {
      let s = {};
      for (const [o, c] of Object.entries(n)) {
        let d = l ? l + "[" + o + "]" : o;
        Array.isArray(c)
          ? (s = Object.assign(Object.assign({}, s), Ua.flatten(c, d)))
          : (s[d] = c);
      }
      return s;
    }
  }
  Ua.CHUNK_SIZE = 1024 * 1024 * 5;
  class Fs {
    constructor(n) {
      this.client = n;
    }
    static flatten(n, l = "") {
      let s = {};
      for (const [o, c] of Object.entries(n)) {
        let d = l ? l + "[" + o + "]" : o;
        Array.isArray(c)
          ? (s = Object.assign(Object.assign({}, s), Fs.flatten(c, d)))
          : (s[d] = c);
      }
      return s;
    }
  }
  Fs.CHUNK_SIZE = 5 * 1024 * 1024;
  class nE {
    constructor(n) {
      this.client = n;
    }
    listDocuments(n, l, s) {
      if (typeof n > "u")
        throw new Wt('Missing required parameter: "databaseId"');
      if (typeof l > "u")
        throw new Wt('Missing required parameter: "collectionId"');
      const o = "/databases/{databaseId}/collections/{collectionId}/documents"
          .replace("{databaseId}", n)
          .replace("{collectionId}", l),
        c = {};
      typeof s < "u" && (c.queries = s);
      const d = new URL(this.client.config.endpoint + o),
        h = {};
      return this.client.call("get", d, h, c);
    }
    createDocument(n, l, s, o, c) {
      if (typeof n > "u")
        throw new Wt('Missing required parameter: "databaseId"');
      if (typeof l > "u")
        throw new Wt('Missing required parameter: "collectionId"');
      if (typeof s > "u")
        throw new Wt('Missing required parameter: "documentId"');
      if (typeof o > "u") throw new Wt('Missing required parameter: "data"');
      const d = "/databases/{databaseId}/collections/{collectionId}/documents"
          .replace("{databaseId}", n)
          .replace("{collectionId}", l),
        h = {};
      typeof s < "u" && (h.documentId = s),
        typeof o < "u" && (h.data = o),
        typeof c < "u" && (h.permissions = c);
      const m = new URL(this.client.config.endpoint + d),
        g = { "content-type": "application/json" };
      return this.client.call("post", m, g, h);
    }
    getDocument(n, l, s, o) {
      if (typeof n > "u")
        throw new Wt('Missing required parameter: "databaseId"');
      if (typeof l > "u")
        throw new Wt('Missing required parameter: "collectionId"');
      if (typeof s > "u")
        throw new Wt('Missing required parameter: "documentId"');
      const c =
          "/databases/{databaseId}/collections/{collectionId}/documents/{documentId}"
            .replace("{databaseId}", n)
            .replace("{collectionId}", l)
            .replace("{documentId}", s),
        d = {};
      typeof o < "u" && (d.queries = o);
      const h = new URL(this.client.config.endpoint + c),
        m = {};
      return this.client.call("get", h, m, d);
    }
    updateDocument(n, l, s, o, c) {
      if (typeof n > "u")
        throw new Wt('Missing required parameter: "databaseId"');
      if (typeof l > "u")
        throw new Wt('Missing required parameter: "collectionId"');
      if (typeof s > "u")
        throw new Wt('Missing required parameter: "documentId"');
      const d =
          "/databases/{databaseId}/collections/{collectionId}/documents/{documentId}"
            .replace("{databaseId}", n)
            .replace("{collectionId}", l)
            .replace("{documentId}", s),
        h = {};
      typeof o < "u" && (h.data = o), typeof c < "u" && (h.permissions = c);
      const m = new URL(this.client.config.endpoint + d),
        g = { "content-type": "application/json" };
      return this.client.call("patch", m, g, h);
    }
    deleteDocument(n, l, s) {
      if (typeof n > "u")
        throw new Wt('Missing required parameter: "databaseId"');
      if (typeof l > "u")
        throw new Wt('Missing required parameter: "collectionId"');
      if (typeof s > "u")
        throw new Wt('Missing required parameter: "documentId"');
      const o =
          "/databases/{databaseId}/collections/{collectionId}/documents/{documentId}"
            .replace("{databaseId}", n)
            .replace("{collectionId}", l)
            .replace("{documentId}", s),
        c = {},
        d = new URL(this.client.config.endpoint + o),
        h = { "content-type": "application/json" };
      return this.client.call("delete", d, h, c);
    }
  }
  class lE {
    constructor(n) {
      this.client = n;
    }
    listFiles(n, l, s) {
      if (typeof n > "u")
        throw new Wt('Missing required parameter: "bucketId"');
      const o = "/storage/buckets/{bucketId}/files".replace("{bucketId}", n),
        c = {};
      typeof l < "u" && (c.queries = l), typeof s < "u" && (c.search = s);
      const d = new URL(this.client.config.endpoint + o),
        h = {};
      return this.client.call("get", d, h, c);
    }
    createFile(n, l, s, o, c = (d) => {}) {
      if (typeof n > "u")
        throw new Wt('Missing required parameter: "bucketId"');
      if (typeof l > "u") throw new Wt('Missing required parameter: "fileId"');
      if (typeof s > "u") throw new Wt('Missing required parameter: "file"');
      const d = "/storage/buckets/{bucketId}/files".replace("{bucketId}", n),
        h = {};
      typeof l < "u" && (h.fileId = l),
        typeof s < "u" && (h.file = s),
        typeof o < "u" && (h.permissions = o);
      const m = new URL(this.client.config.endpoint + d),
        g = { "content-type": "multipart/form-data" };
      return this.client.chunkedUpload("post", m, g, h, c);
    }
    getFile(n, l) {
      if (typeof n > "u")
        throw new Wt('Missing required parameter: "bucketId"');
      if (typeof l > "u") throw new Wt('Missing required parameter: "fileId"');
      const s = "/storage/buckets/{bucketId}/files/{fileId}"
          .replace("{bucketId}", n)
          .replace("{fileId}", l),
        o = {},
        c = new URL(this.client.config.endpoint + s),
        d = {};
      return this.client.call("get", c, d, o);
    }
    updateFile(n, l, s, o) {
      if (typeof n > "u")
        throw new Wt('Missing required parameter: "bucketId"');
      if (typeof l > "u") throw new Wt('Missing required parameter: "fileId"');
      const c = "/storage/buckets/{bucketId}/files/{fileId}"
          .replace("{bucketId}", n)
          .replace("{fileId}", l),
        d = {};
      typeof s < "u" && (d.name = s), typeof o < "u" && (d.permissions = o);
      const h = new URL(this.client.config.endpoint + c),
        m = { "content-type": "application/json" };
      return this.client.call("put", h, m, d);
    }
    deleteFile(n, l) {
      if (typeof n > "u")
        throw new Wt('Missing required parameter: "bucketId"');
      if (typeof l > "u") throw new Wt('Missing required parameter: "fileId"');
      const s = "/storage/buckets/{bucketId}/files/{fileId}"
          .replace("{bucketId}", n)
          .replace("{fileId}", l),
        o = {},
        c = new URL(this.client.config.endpoint + s),
        d = { "content-type": "application/json" };
      return this.client.call("delete", c, d, o);
    }
    getFileDownload(n, l) {
      if (typeof n > "u")
        throw new Wt('Missing required parameter: "bucketId"');
      if (typeof l > "u") throw new Wt('Missing required parameter: "fileId"');
      const s = "/storage/buckets/{bucketId}/files/{fileId}/download"
          .replace("{bucketId}", n)
          .replace("{fileId}", l),
        o = {},
        c = new URL(this.client.config.endpoint + s);
      o.project = this.client.config.project;
      for (const [d, h] of Object.entries(Fs.flatten(o)))
        c.searchParams.append(d, h);
      return c.toString();
    }
    getFilePreview(n, l, s, o, c, d, h, m, g, v, T, E, N) {
      if (typeof n > "u")
        throw new Wt('Missing required parameter: "bucketId"');
      if (typeof l > "u") throw new Wt('Missing required parameter: "fileId"');
      const O = "/storage/buckets/{bucketId}/files/{fileId}/preview"
          .replace("{bucketId}", n)
          .replace("{fileId}", l),
        j = {};
      typeof s < "u" && (j.width = s),
        typeof o < "u" && (j.height = o),
        typeof c < "u" && (j.gravity = c),
        typeof d < "u" && (j.quality = d),
        typeof h < "u" && (j.borderWidth = h),
        typeof m < "u" && (j.borderColor = m),
        typeof g < "u" && (j.borderRadius = g),
        typeof v < "u" && (j.opacity = v),
        typeof T < "u" && (j.rotation = T),
        typeof E < "u" && (j.background = E),
        typeof N < "u" && (j.output = N);
      const A = new URL(this.client.config.endpoint + O);
      j.project = this.client.config.project;
      for (const [_, B] of Object.entries(Fs.flatten(j)))
        A.searchParams.append(_, B);
      return A.toString();
    }
    getFileView(n, l) {
      if (typeof n > "u")
        throw new Wt('Missing required parameter: "bucketId"');
      if (typeof l > "u") throw new Wt('Missing required parameter: "fileId"');
      const s = "/storage/buckets/{bucketId}/files/{fileId}/view"
          .replace("{bucketId}", n)
          .replace("{fileId}", l),
        o = {},
        c = new URL(this.client.config.endpoint + s);
      o.project = this.client.config.project;
      for (const [d, h] of Object.entries(Fs.flatten(o)))
        c.searchParams.append(d, h);
      return c.toString();
    }
  }
  var h1, m1;
  class Tl {
    static custom(n) {
      return n;
    }
    static unique(n = 7) {
      const l = eE(Tl, h1, "m", m1).call(Tl);
      let s = "";
      for (let o = 0; o < n; o++) {
        const c = Math.floor(Math.random() * 16).toString(16);
        s += c;
      }
      return l + s;
    }
  }
  (h1 = Tl),
    (m1 = function () {
      const n = new Date(),
        l = Math.floor(n.getTime() / 1e3),
        s = n.getMilliseconds();
      return l.toString(16) + s.toString(16).padStart(5, "0");
    });
  var B0;
  (function (i) {
    i.Totp = "totp";
  })(B0 || (B0 = {}));
  var k0;
  (function (i) {
    (i.Email = "email"),
      (i.Phone = "phone"),
      (i.Totp = "totp"),
      (i.Recoverycode = "recoverycode");
  })(k0 || (k0 = {}));
  var H0;
  (function (i) {
    (i.Amazon = "amazon"),
      (i.Apple = "apple"),
      (i.Auth0 = "auth0"),
      (i.Authentik = "authentik"),
      (i.Autodesk = "autodesk"),
      (i.Bitbucket = "bitbucket"),
      (i.Bitly = "bitly"),
      (i.Box = "box"),
      (i.Dailymotion = "dailymotion"),
      (i.Discord = "discord"),
      (i.Disqus = "disqus"),
      (i.Dropbox = "dropbox"),
      (i.Etsy = "etsy"),
      (i.Facebook = "facebook"),
      (i.Figma = "figma"),
      (i.Github = "github"),
      (i.Gitlab = "gitlab"),
      (i.Google = "google"),
      (i.Linkedin = "linkedin"),
      (i.Microsoft = "microsoft"),
      (i.Notion = "notion"),
      (i.Oidc = "oidc"),
      (i.Okta = "okta"),
      (i.Paypal = "paypal"),
      (i.PaypalSandbox = "paypalSandbox"),
      (i.Podio = "podio"),
      (i.Salesforce = "salesforce"),
      (i.Slack = "slack"),
      (i.Spotify = "spotify"),
      (i.Stripe = "stripe"),
      (i.Tradeshift = "tradeshift"),
      (i.TradeshiftBox = "tradeshiftBox"),
      (i.Twitch = "twitch"),
      (i.Wordpress = "wordpress"),
      (i.Yahoo = "yahoo"),
      (i.Yammer = "yammer"),
      (i.Yandex = "yandex"),
      (i.Zoho = "zoho"),
      (i.Zoom = "zoom"),
      (i.Mock = "mock");
  })(H0 || (H0 = {}));
  var I0;
  (function (i) {
    (i.AvantBrowser = "aa"),
      (i.AndroidWebViewBeta = "an"),
      (i.GoogleChrome = "ch"),
      (i.GoogleChromeIOS = "ci"),
      (i.GoogleChromeMobile = "cm"),
      (i.Chromium = "cr"),
      (i.MozillaFirefox = "ff"),
      (i.Safari = "sf"),
      (i.MobileSafari = "mf"),
      (i.MicrosoftEdge = "ps"),
      (i.MicrosoftEdgeIOS = "oi"),
      (i.OperaMini = "om"),
      (i.Opera = "op"),
      (i.OperaNext = "on");
  })(I0 || (I0 = {}));
  var G0;
  (function (i) {
    (i.AmericanExpress = "amex"),
      (i.Argencard = "argencard"),
      (i.Cabal = "cabal"),
      (i.Cencosud = "cencosud"),
      (i.DinersClub = "diners"),
      (i.Discover = "discover"),
      (i.Elo = "elo"),
      (i.Hipercard = "hipercard"),
      (i.JCB = "jcb"),
      (i.Mastercard = "mastercard"),
      (i.Naranja = "naranja"),
      (i.TarjetaShopping = "targeta-shopping"),
      (i.UnionChinaPay = "union-china-pay"),
      (i.Visa = "visa"),
      (i.MIR = "mir"),
      (i.Maestro = "maestro"),
      (i.Rupay = "rupay");
  })(G0 || (G0 = {}));
  var $0;
  (function (i) {
    (i.Afghanistan = "af"),
      (i.Angola = "ao"),
      (i.Albania = "al"),
      (i.Andorra = "ad"),
      (i.UnitedArabEmirates = "ae"),
      (i.Argentina = "ar"),
      (i.Armenia = "am"),
      (i.AntiguaAndBarbuda = "ag"),
      (i.Australia = "au"),
      (i.Austria = "at"),
      (i.Azerbaijan = "az"),
      (i.Burundi = "bi"),
      (i.Belgium = "be"),
      (i.Benin = "bj"),
      (i.BurkinaFaso = "bf"),
      (i.Bangladesh = "bd"),
      (i.Bulgaria = "bg"),
      (i.Bahrain = "bh"),
      (i.Bahamas = "bs"),
      (i.BosniaAndHerzegovina = "ba"),
      (i.Belarus = "by"),
      (i.Belize = "bz"),
      (i.Bolivia = "bo"),
      (i.Brazil = "br"),
      (i.Barbados = "bb"),
      (i.BruneiDarussalam = "bn"),
      (i.Bhutan = "bt"),
      (i.Botswana = "bw"),
      (i.CentralAfricanRepublic = "cf"),
      (i.Canada = "ca"),
      (i.Switzerland = "ch"),
      (i.Chile = "cl"),
      (i.China = "cn"),
      (i.CoteDIvoire = "ci"),
      (i.Cameroon = "cm"),
      (i.DemocraticRepublicOfTheCongo = "cd"),
      (i.RepublicOfTheCongo = "cg"),
      (i.Colombia = "co"),
      (i.Comoros = "km"),
      (i.CapeVerde = "cv"),
      (i.CostaRica = "cr"),
      (i.Cuba = "cu"),
      (i.Cyprus = "cy"),
      (i.CzechRepublic = "cz"),
      (i.Germany = "de"),
      (i.Djibouti = "dj"),
      (i.Dominica = "dm"),
      (i.Denmark = "dk"),
      (i.DominicanRepublic = "do"),
      (i.Algeria = "dz"),
      (i.Ecuador = "ec"),
      (i.Egypt = "eg"),
      (i.Eritrea = "er"),
      (i.Spain = "es"),
      (i.Estonia = "ee"),
      (i.Ethiopia = "et"),
      (i.Finland = "fi"),
      (i.Fiji = "fj"),
      (i.France = "fr"),
      (i.MicronesiaFederatedStatesOf = "fm"),
      (i.Gabon = "ga"),
      (i.UnitedKingdom = "gb"),
      (i.Georgia = "ge"),
      (i.Ghana = "gh"),
      (i.Guinea = "gn"),
      (i.Gambia = "gm"),
      (i.GuineaBissau = "gw"),
      (i.EquatorialGuinea = "gq"),
      (i.Greece = "gr"),
      (i.Grenada = "gd"),
      (i.Guatemala = "gt"),
      (i.Guyana = "gy"),
      (i.Honduras = "hn"),
      (i.Croatia = "hr"),
      (i.Haiti = "ht"),
      (i.Hungary = "hu"),
      (i.Indonesia = "id"),
      (i.India = "in"),
      (i.Ireland = "ie"),
      (i.IranIslamicRepublicOf = "ir"),
      (i.Iraq = "iq"),
      (i.Iceland = "is"),
      (i.Israel = "il"),
      (i.Italy = "it"),
      (i.Jamaica = "jm"),
      (i.Jordan = "jo"),
      (i.Japan = "jp"),
      (i.Kazakhstan = "kz"),
      (i.Kenya = "ke"),
      (i.Kyrgyzstan = "kg"),
      (i.Cambodia = "kh"),
      (i.Kiribati = "ki"),
      (i.SaintKittsAndNevis = "kn"),
      (i.SouthKorea = "kr"),
      (i.Kuwait = "kw"),
      (i.LaoPeopleSDemocraticRepublic = "la"),
      (i.Lebanon = "lb"),
      (i.Liberia = "lr"),
      (i.Libya = "ly"),
      (i.SaintLucia = "lc"),
      (i.Liechtenstein = "li"),
      (i.SriLanka = "lk"),
      (i.Lesotho = "ls"),
      (i.Lithuania = "lt"),
      (i.Luxembourg = "lu"),
      (i.Latvia = "lv"),
      (i.Morocco = "ma"),
      (i.Monaco = "mc"),
      (i.Moldova = "md"),
      (i.Madagascar = "mg"),
      (i.Maldives = "mv"),
      (i.Mexico = "mx"),
      (i.MarshallIslands = "mh"),
      (i.NorthMacedonia = "mk"),
      (i.Mali = "ml"),
      (i.Malta = "mt"),
      (i.Myanmar = "mm"),
      (i.Montenegro = "me"),
      (i.Mongolia = "mn"),
      (i.Mozambique = "mz"),
      (i.Mauritania = "mr"),
      (i.Mauritius = "mu"),
      (i.Malawi = "mw"),
      (i.Malaysia = "my"),
      (i.Namibia = "na"),
      (i.Niger = "ne"),
      (i.Nigeria = "ng"),
      (i.Nicaragua = "ni"),
      (i.Netherlands = "nl"),
      (i.Norway = "no"),
      (i.Nepal = "np"),
      (i.Nauru = "nr"),
      (i.NewZealand = "nz"),
      (i.Oman = "om"),
      (i.Pakistan = "pk"),
      (i.Panama = "pa"),
      (i.Peru = "pe"),
      (i.Philippines = "ph"),
      (i.Palau = "pw"),
      (i.PapuaNewGuinea = "pg"),
      (i.Poland = "pl"),
      (i.FrenchPolynesia = "pf"),
      (i.NorthKorea = "kp"),
      (i.Portugal = "pt"),
      (i.Paraguay = "py"),
      (i.Qatar = "qa"),
      (i.Romania = "ro"),
      (i.Russia = "ru"),
      (i.Rwanda = "rw"),
      (i.SaudiArabia = "sa"),
      (i.Sudan = "sd"),
      (i.Senegal = "sn"),
      (i.Singapore = "sg"),
      (i.SolomonIslands = "sb"),
      (i.SierraLeone = "sl"),
      (i.ElSalvador = "sv"),
      (i.SanMarino = "sm"),
      (i.Somalia = "so"),
      (i.Serbia = "rs"),
      (i.SouthSudan = "ss"),
      (i.SaoTomeAndPrincipe = "st"),
      (i.Suriname = "sr"),
      (i.Slovakia = "sk"),
      (i.Slovenia = "si"),
      (i.Sweden = "se"),
      (i.Eswatini = "sz"),
      (i.Seychelles = "sc"),
      (i.Syria = "sy"),
      (i.Chad = "td"),
      (i.Togo = "tg"),
      (i.Thailand = "th"),
      (i.Tajikistan = "tj"),
      (i.Turkmenistan = "tm"),
      (i.TimorLeste = "tl"),
      (i.Tonga = "to"),
      (i.TrinidadAndTobago = "tt"),
      (i.Tunisia = "tn"),
      (i.Turkey = "tr"),
      (i.Tuvalu = "tv"),
      (i.Tanzania = "tz"),
      (i.Uganda = "ug"),
      (i.Ukraine = "ua"),
      (i.Uruguay = "uy"),
      (i.UnitedStates = "us"),
      (i.Uzbekistan = "uz"),
      (i.VaticanCity = "va"),
      (i.SaintVincentAndTheGrenadines = "vc"),
      (i.Venezuela = "ve"),
      (i.Vietnam = "vn"),
      (i.Vanuatu = "vu"),
      (i.Samoa = "ws"),
      (i.Yemen = "ye"),
      (i.SouthAfrica = "za"),
      (i.Zambia = "zm"),
      (i.Zimbabwe = "zw");
  })($0 || ($0 = {}));
  var Y0;
  (function (i) {
    (i.GET = "GET"),
      (i.POST = "POST"),
      (i.PUT = "PUT"),
      (i.PATCH = "PATCH"),
      (i.DELETE = "DELETE"),
      (i.OPTIONS = "OPTIONS");
  })(Y0 || (Y0 = {}));
  var V0;
  (function (i) {
    (i.Center = "center"),
      (i.Topleft = "top-left"),
      (i.Top = "top"),
      (i.Topright = "top-right"),
      (i.Left = "left"),
      (i.Right = "right"),
      (i.Bottomleft = "bottom-left"),
      (i.Bottom = "bottom"),
      (i.Bottomright = "bottom-right");
  })(V0 || (V0 = {}));
  var X0;
  (function (i) {
    (i.Jpg = "jpg"),
      (i.Jpeg = "jpeg"),
      (i.Gif = "gif"),
      (i.Png = "png"),
      (i.Webp = "webp"),
      (i.Heic = "heic"),
      (i.Avif = "avif");
  })(X0 || (X0 = {}));
  const p1 = new Ua()
      .setEndpoint("https://cloud.appwrite.io/v1")
      .setProject("68ebbe62003e091d11d9"),
    zt = new nE(p1),
    ac = new lE(p1),
    It = "68ebc2dd001e7dd5406d",
    aE = "users",
    Ch = "modules",
    Oh = "analytics",
    Pd = "package",
    iE = "admincollection",
    fc = "nothfild",
    ic = "69294c51001b6737a37e",
    _o = "billboard",
    tr = "product";
  /**
   * react-router v7.9.4
   *
   * Copyright (c) Remix Software Inc.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE.md file in the root directory of this source tree.
   *
   * @license MIT
   */ var K0 = "popstate";
  function sE(i = {}) {
    function n(o, c) {
      let {
        pathname: d = "/",
        search: h = "",
        hash: m = "",
      } = ss(o.location.hash.substring(1));
      return (
        !d.startsWith("/") && !d.startsWith(".") && (d = "/" + d),
        Wd(
          "",
          { pathname: d, search: h, hash: m },
          (c.state && c.state.usr) || null,
          (c.state && c.state.key) || "default"
        )
      );
    }
    function l(o, c) {
      let d = o.document.querySelector("base"),
        h = "";
      if (d && d.getAttribute("href")) {
        let m = o.location.href,
          g = m.indexOf("#");
        h = g === -1 ? m : m.slice(0, g);
      }
      return h + "#" + (typeof c == "string" ? c : bo(c));
    }
    function s(o, c) {
      Al(
        o.pathname.charAt(0) === "/",
        `relative pathnames are not supported in hash history.push(${JSON.stringify(
          c
        )})`
      );
    }
    return oE(n, l, s, i);
  }
  function Ne(i, n) {
    if (i === !1 || i === null || typeof i > "u") throw new Error(n);
  }
  function Al(i, n) {
    if (!i) {
      typeof console < "u" && console.warn(n);
      try {
        throw new Error(n);
      } catch {}
    }
  }
  function rE() {
    return Math.random().toString(36).substring(2, 10);
  }
  function Z0(i, n) {
    return { usr: i.state, key: i.key, idx: n };
  }
  function Wd(i, n, l = null, s) {
    return {
      pathname: typeof i == "string" ? i : i.pathname,
      search: "",
      hash: "",
      ...(typeof n == "string" ? ss(n) : n),
      state: l,
      key: (n && n.key) || s || rE(),
    };
  }
  function bo({ pathname: i = "/", search: n = "", hash: l = "" }) {
    return (
      n && n !== "?" && (i += n.charAt(0) === "?" ? n : "?" + n),
      l && l !== "#" && (i += l.charAt(0) === "#" ? l : "#" + l),
      i
    );
  }
  function ss(i) {
    let n = {};
    if (i) {
      let l = i.indexOf("#");
      l >= 0 && ((n.hash = i.substring(l)), (i = i.substring(0, l)));
      let s = i.indexOf("?");
      s >= 0 && ((n.search = i.substring(s)), (i = i.substring(0, s))),
        i && (n.pathname = i);
    }
    return n;
  }
  function oE(i, n, l, s = {}) {
    let { window: o = document.defaultView, v5Compat: c = !1 } = s,
      d = o.history,
      h = "POP",
      m = null,
      g = v();
    g == null && ((g = 0), d.replaceState({ ...d.state, idx: g }, ""));
    function v() {
      return (d.state || { idx: null }).idx;
    }
    function T() {
      h = "POP";
      let A = v(),
        _ = A == null ? null : A - g;
      (g = A), m && m({ action: h, location: j.location, delta: _ });
    }
    function E(A, _) {
      h = "PUSH";
      let B = Wd(j.location, A, _);
      l && l(B, A), (g = v() + 1);
      let V = Z0(B, g),
        at = j.createHref(B);
      try {
        d.pushState(V, "", at);
      } catch (ct) {
        if (ct instanceof DOMException && ct.name === "DataCloneError")
          throw ct;
        o.location.assign(at);
      }
      c && m && m({ action: h, location: j.location, delta: 1 });
    }
    function N(A, _) {
      h = "REPLACE";
      let B = Wd(j.location, A, _);
      l && l(B, A), (g = v());
      let V = Z0(B, g),
        at = j.createHref(B);
      d.replaceState(V, "", at),
        c && m && m({ action: h, location: j.location, delta: 0 });
    }
    function O(A) {
      return uE(A);
    }
    let j = {
      get action() {
        return h;
      },
      get location() {
        return i(o, d);
      },
      listen(A) {
        if (m) throw new Error("A history only accepts one active listener");
        return (
          o.addEventListener(K0, T),
          (m = A),
          () => {
            o.removeEventListener(K0, T), (m = null);
          }
        );
      },
      createHref(A) {
        return n(o, A);
      },
      createURL: O,
      encodeLocation(A) {
        let _ = O(A);
        return { pathname: _.pathname, search: _.search, hash: _.hash };
      },
      push: E,
      replace: N,
      go(A) {
        return d.go(A);
      },
    };
    return j;
  }
  function uE(i, n = !1) {
    let l = "http://localhost";
    typeof window < "u" &&
      (l =
        window.location.origin !== "null"
          ? window.location.origin
          : window.location.href),
      Ne(l, "No window.location.(origin|href) available to create URL");
    let s = typeof i == "string" ? i : bo(i);
    return (
      (s = s.replace(/ $/, "%20")),
      !n && s.startsWith("//") && (s = l + s),
      new URL(s, l)
    );
  }
  function g1(i, n, l = "/") {
    return cE(i, n, l, !1);
  }
  function cE(i, n, l, s) {
    let o = typeof n == "string" ? ss(n) : n,
      c = Ba(o.pathname || "/", l);
    if (c == null) return null;
    let d = y1(i);
    fE(d);
    let h = null;
    for (let m = 0; h == null && m < d.length; ++m) {
      let g = xE(c);
      h = SE(d[m], g, s);
    }
    return h;
  }
  function y1(i, n = [], l = [], s = "", o = !1) {
    let c = (d, h, m = o, g) => {
      let v = {
        relativePath: g === void 0 ? d.path || "" : g,
        caseSensitive: d.caseSensitive === !0,
        childrenIndex: h,
        route: d,
      };
      if (v.relativePath.startsWith("/")) {
        if (!v.relativePath.startsWith(s) && m) return;
        Ne(
          v.relativePath.startsWith(s),
          `Absolute route path "${v.relativePath}" nested under path "${s}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`
        ),
          (v.relativePath = v.relativePath.slice(s.length));
      }
      let T = za([s, v.relativePath]),
        E = l.concat(v);
      d.children &&
        d.children.length > 0 &&
        (Ne(
          d.index !== !0,
          `Index routes must not have child routes. Please remove all child routes from route path "${T}".`
        ),
        y1(d.children, n, E, T, m)),
        !(d.path == null && !d.index) &&
          n.push({ path: T, score: bE(T, d.index), routesMeta: E });
    };
    return (
      i.forEach((d, h) => {
        var m;
        if (d.path === "" || !((m = d.path) != null && m.includes("?")))
          c(d, h);
        else for (let g of b1(d.path)) c(d, h, !0, g);
      }),
      n
    );
  }
  function b1(i) {
    let n = i.split("/");
    if (n.length === 0) return [];
    let [l, ...s] = n,
      o = l.endsWith("?"),
      c = l.replace(/\?$/, "");
    if (s.length === 0) return o ? [c, ""] : [c];
    let d = b1(s.join("/")),
      h = [];
    return (
      h.push(...d.map((m) => (m === "" ? c : [c, m].join("/")))),
      o && h.push(...d),
      h.map((m) => (i.startsWith("/") && m === "" ? "/" : m))
    );
  }
  function fE(i) {
    i.sort((n, l) =>
      n.score !== l.score
        ? l.score - n.score
        : vE(
            n.routesMeta.map((s) => s.childrenIndex),
            l.routesMeta.map((s) => s.childrenIndex)
          )
    );
  }
  var dE = /^:[\w-]+$/,
    hE = 3,
    mE = 2,
    pE = 1,
    gE = 10,
    yE = -2,
    Q0 = (i) => i === "*";
  function bE(i, n) {
    let l = i.split("/"),
      s = l.length;
    return (
      l.some(Q0) && (s += yE),
      n && (s += mE),
      l
        .filter((o) => !Q0(o))
        .reduce((o, c) => o + (dE.test(c) ? hE : c === "" ? pE : gE), s)
    );
  }
  function vE(i, n) {
    return i.length === n.length && i.slice(0, -1).every((s, o) => s === n[o])
      ? i[i.length - 1] - n[n.length - 1]
      : 0;
  }
  function SE(i, n, l = !1) {
    let { routesMeta: s } = i,
      o = {},
      c = "/",
      d = [];
    for (let h = 0; h < s.length; ++h) {
      let m = s[h],
        g = h === s.length - 1,
        v = c === "/" ? n : n.slice(c.length) || "/",
        T = sc(
          { path: m.relativePath, caseSensitive: m.caseSensitive, end: g },
          v
        ),
        E = m.route;
      if (
        (!T &&
          g &&
          l &&
          !s[s.length - 1].route.index &&
          (T = sc(
            { path: m.relativePath, caseSensitive: m.caseSensitive, end: !1 },
            v
          )),
        !T)
      )
        return null;
      Object.assign(o, T.params),
        d.push({
          params: o,
          pathname: za([c, T.pathname]),
          pathnameBase: _E(za([c, T.pathnameBase])),
          route: E,
        }),
        T.pathnameBase !== "/" && (c = za([c, T.pathnameBase]));
    }
    return d;
  }
  function sc(i, n) {
    typeof i == "string" && (i = { path: i, caseSensitive: !1, end: !0 });
    let [l, s] = EE(i.path, i.caseSensitive, i.end),
      o = n.match(l);
    if (!o) return null;
    let c = o[0],
      d = c.replace(/(.)\/+$/, "$1"),
      h = o.slice(1);
    return {
      params: s.reduce((g, { paramName: v, isOptional: T }, E) => {
        if (v === "*") {
          let O = h[E] || "";
          d = c.slice(0, c.length - O.length).replace(/(.)\/+$/, "$1");
        }
        const N = h[E];
        return (
          T && !N ? (g[v] = void 0) : (g[v] = (N || "").replace(/%2F/g, "/")), g
        );
      }, {}),
      pathname: c,
      pathnameBase: d,
      pattern: i,
    };
  }
  function EE(i, n = !1, l = !0) {
    Al(
      i === "*" || !i.endsWith("*") || i.endsWith("/*"),
      `Route path "${i}" will be treated as if it were "${i.replace(
        /\*$/,
        "/*"
      )}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${i.replace(
        /\*$/,
        "/*"
      )}".`
    );
    let s = [],
      o =
        "^" +
        i
          .replace(/\/*\*?$/, "")
          .replace(/^\/*/, "/")
          .replace(/[\\.*+^${}|()[\]]/g, "\\$&")
          .replace(
            /\/:([\w-]+)(\?)?/g,
            (d, h, m) => (
              s.push({ paramName: h, isOptional: m != null }),
              m ? "/?([^\\/]+)?" : "/([^\\/]+)"
            )
          )
          .replace(/\/([\w-]+)\?(\/|$)/g, "(/$1)?$2");
    return (
      i.endsWith("*")
        ? (s.push({ paramName: "*" }),
          (o += i === "*" || i === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$"))
        : l
        ? (o += "\\/*$")
        : i !== "" && i !== "/" && (o += "(?:(?=\\/|$))"),
      [new RegExp(o, n ? void 0 : "i"), s]
    );
  }
  function xE(i) {
    try {
      return i
        .split("/")
        .map((n) => decodeURIComponent(n).replace(/\//g, "%2F"))
        .join("/");
    } catch (n) {
      return (
        Al(
          !1,
          `The URL path "${i}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${n}).`
        ),
        i
      );
    }
  }
  function Ba(i, n) {
    if (n === "/") return i;
    if (!i.toLowerCase().startsWith(n.toLowerCase())) return null;
    let l = n.endsWith("/") ? n.length - 1 : n.length,
      s = i.charAt(l);
    return s && s !== "/" ? null : i.slice(l) || "/";
  }
  function TE(i, n = "/") {
    let {
      pathname: l,
      search: s = "",
      hash: o = "",
    } = typeof i == "string" ? ss(i) : i;
    return {
      pathname: l ? (l.startsWith("/") ? l : AE(l, n)) : n,
      search: wE(s),
      hash: CE(o),
    };
  }
  function AE(i, n) {
    let l = n.replace(/\/+$/, "").split("/");
    return (
      i.split("/").forEach((o) => {
        o === ".." ? l.length > 1 && l.pop() : o !== "." && l.push(o);
      }),
      l.length > 1 ? l.join("/") : "/"
    );
  }
  function Cd(i, n, l, s) {
    return `Cannot include a '${i}' character in a manually specified \`to.${n}\` field [${JSON.stringify(
      s
    )}].  Please separate it out to the \`to.${l}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`;
  }
  function NE(i) {
    return i.filter(
      (n, l) => l === 0 || (n.route.path && n.route.path.length > 0)
    );
  }
  function Lh(i) {
    let n = NE(i);
    return n.map((l, s) => (s === n.length - 1 ? l.pathname : l.pathnameBase));
  }
  function Rh(i, n, l, s = !1) {
    let o;
    typeof i == "string"
      ? (o = ss(i))
      : ((o = { ...i }),
        Ne(
          !o.pathname || !o.pathname.includes("?"),
          Cd("?", "pathname", "search", o)
        ),
        Ne(
          !o.pathname || !o.pathname.includes("#"),
          Cd("#", "pathname", "hash", o)
        ),
        Ne(!o.search || !o.search.includes("#"), Cd("#", "search", "hash", o)));
    let c = i === "" || o.pathname === "",
      d = c ? "/" : o.pathname,
      h;
    if (d == null) h = l;
    else {
      let T = n.length - 1;
      if (!s && d.startsWith("..")) {
        let E = d.split("/");
        for (; E[0] === ".."; ) E.shift(), (T -= 1);
        o.pathname = E.join("/");
      }
      h = T >= 0 ? n[T] : "/";
    }
    let m = TE(o, h),
      g = d && d !== "/" && d.endsWith("/"),
      v = (c || d === ".") && l.endsWith("/");
    return !m.pathname.endsWith("/") && (g || v) && (m.pathname += "/"), m;
  }
  var za = (i) => i.join("/").replace(/\/\/+/g, "/"),
    _E = (i) => i.replace(/\/+$/, "").replace(/^\/*/, "/"),
    wE = (i) => (!i || i === "?" ? "" : i.startsWith("?") ? i : "?" + i),
    CE = (i) => (!i || i === "#" ? "" : i.startsWith("#") ? i : "#" + i);
  function OE(i) {
    return (
      i != null &&
      typeof i.status == "number" &&
      typeof i.statusText == "string" &&
      typeof i.internal == "boolean" &&
      "data" in i
    );
  }
  var v1 = ["POST", "PUT", "PATCH", "DELETE"];
  new Set(v1);
  var LE = ["GET", ...v1];
  new Set(LE);
  var ur = M.createContext(null);
  ur.displayName = "DataRouter";
  var dc = M.createContext(null);
  dc.displayName = "DataRouterState";
  M.createContext(!1);
  var S1 = M.createContext({ isTransitioning: !1 });
  S1.displayName = "ViewTransition";
  var RE = M.createContext(new Map());
  RE.displayName = "Fetchers";
  var jE = M.createContext(null);
  jE.displayName = "Await";
  var kl = M.createContext(null);
  kl.displayName = "Navigation";
  var wo = M.createContext(null);
  wo.displayName = "Location";
  var Hl = M.createContext({ outlet: null, matches: [], isDataRoute: !1 });
  Hl.displayName = "Route";
  var jh = M.createContext(null);
  jh.displayName = "RouteError";
  function DE(i, { relative: n } = {}) {
    Ne(
      cr(),
      "useHref() may be used only in the context of a <Router> component."
    );
    let { basename: l, navigator: s } = M.useContext(kl),
      { hash: o, pathname: c, search: d } = Co(i, { relative: n }),
      h = c;
    return (
      l !== "/" && (h = c === "/" ? l : za([l, c])),
      s.createHref({ pathname: h, search: d, hash: o })
    );
  }
  function cr() {
    return M.useContext(wo) != null;
  }
  function qi() {
    return (
      Ne(
        cr(),
        "useLocation() may be used only in the context of a <Router> component."
      ),
      M.useContext(wo).location
    );
  }
  var E1 =
    "You should call navigate() in a React.useEffect(), not when your component is first rendered.";
  function x1(i) {
    M.useContext(kl).static || M.useLayoutEffect(i);
  }
  function Il() {
    let { isDataRoute: i } = M.useContext(Hl);
    return i ? XE() : ME();
  }
  function ME() {
    Ne(
      cr(),
      "useNavigate() may be used only in the context of a <Router> component."
    );
    let i = M.useContext(ur),
      { basename: n, navigator: l } = M.useContext(kl),
      { matches: s } = M.useContext(Hl),
      { pathname: o } = qi(),
      c = JSON.stringify(Lh(s)),
      d = M.useRef(!1);
    return (
      x1(() => {
        d.current = !0;
      }),
      M.useCallback(
        (m, g = {}) => {
          if ((Al(d.current, E1), !d.current)) return;
          if (typeof m == "number") {
            l.go(m);
            return;
          }
          let v = Rh(m, JSON.parse(c), o, g.relative === "path");
          i == null &&
            n !== "/" &&
            (v.pathname = v.pathname === "/" ? n : za([n, v.pathname])),
            (g.replace ? l.replace : l.push)(v, g.state, g);
        },
        [n, l, c, o, i]
      )
    );
  }
  M.createContext(null);
  function fr() {
    let { matches: i } = M.useContext(Hl),
      n = i[i.length - 1];
    return n ? n.params : {};
  }
  function Co(i, { relative: n } = {}) {
    let { matches: l } = M.useContext(Hl),
      { pathname: s } = qi(),
      o = JSON.stringify(Lh(l));
    return M.useMemo(() => Rh(i, JSON.parse(o), s, n === "path"), [i, o, s, n]);
  }
  function qE(i, n) {
    return T1(i, n);
  }
  function T1(i, n, l, s, o) {
    var B;
    Ne(
      cr(),
      "useRoutes() may be used only in the context of a <Router> component."
    );
    let { navigator: c } = M.useContext(kl),
      { matches: d } = M.useContext(Hl),
      h = d[d.length - 1],
      m = h ? h.params : {},
      g = h ? h.pathname : "/",
      v = h ? h.pathnameBase : "/",
      T = h && h.route;
    {
      let V = (T && T.path) || "";
      A1(
        g,
        !T || V.endsWith("*") || V.endsWith("*?"),
        `You rendered descendant <Routes> (or called \`useRoutes()\`) at "${g}" (under <Route path="${V}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${V}"> to <Route path="${
          V === "/" ? "*" : `${V}/*`
        }">.`
      );
    }
    let E = qi(),
      N;
    if (n) {
      let V = typeof n == "string" ? ss(n) : n;
      Ne(
        v === "/" || ((B = V.pathname) == null ? void 0 : B.startsWith(v)),
        `When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${v}" but pathname "${V.pathname}" was given in the \`location\` prop.`
      ),
        (N = V);
    } else N = E;
    let O = N.pathname || "/",
      j = O;
    if (v !== "/") {
      let V = v.replace(/^\//, "").split("/");
      j = "/" + O.replace(/^\//, "").split("/").slice(V.length).join("/");
    }
    let A = g1(i, { pathname: j });
    Al(
      T || A != null,
      `No routes matched location "${N.pathname}${N.search}${N.hash}" `
    ),
      Al(
        A == null ||
          A[A.length - 1].route.element !== void 0 ||
          A[A.length - 1].route.Component !== void 0 ||
          A[A.length - 1].route.lazy !== void 0,
        `Matched leaf route at location "${N.pathname}${N.search}${N.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`
      );
    let _ = HE(
      A &&
        A.map((V) =>
          Object.assign({}, V, {
            params: Object.assign({}, m, V.params),
            pathname: za([
              v,
              c.encodeLocation
                ? c.encodeLocation(
                    V.pathname.replace(/\?/g, "%3F").replace(/#/g, "%23")
                  ).pathname
                : V.pathname,
            ]),
            pathnameBase:
              V.pathnameBase === "/"
                ? v
                : za([
                    v,
                    c.encodeLocation
                      ? c.encodeLocation(
                          V.pathnameBase
                            .replace(/\?/g, "%3F")
                            .replace(/#/g, "%23")
                        ).pathname
                      : V.pathnameBase,
                  ]),
          })
        ),
      d,
      l,
      s,
      o
    );
    return n && _
      ? M.createElement(
          wo.Provider,
          {
            value: {
              location: {
                pathname: "/",
                search: "",
                hash: "",
                state: null,
                key: "default",
                ...N,
              },
              navigationType: "POP",
            },
          },
          _
        )
      : _;
  }
  function UE() {
    let i = VE(),
      n = OE(i)
        ? `${i.status} ${i.statusText}`
        : i instanceof Error
        ? i.message
        : JSON.stringify(i),
      l = i instanceof Error ? i.stack : null,
      s = "rgba(200,200,200, 0.5)",
      o = { padding: "0.5rem", backgroundColor: s },
      c = { padding: "2px 4px", backgroundColor: s },
      d = null;
    return (
      console.error("Error handled by React Router default ErrorBoundary:", i),
      (d = M.createElement(
        M.Fragment,
        null,
        M.createElement("p", null, "💿 Hey developer 👋"),
        M.createElement(
          "p",
          null,
          "You can provide a way better UX than this when your app throws errors by providing your own ",
          M.createElement("code", { style: c }, "ErrorBoundary"),
          " or",
          " ",
          M.createElement("code", { style: c }, "errorElement"),
          " prop on your route."
        )
      )),
      M.createElement(
        M.Fragment,
        null,
        M.createElement("h2", null, "Unexpected Application Error!"),
        M.createElement("h3", { style: { fontStyle: "italic" } }, n),
        l ? M.createElement("pre", { style: o }, l) : null,
        d
      )
    );
  }
  var zE = M.createElement(UE, null),
    BE = class extends M.Component {
      constructor(i) {
        super(i),
          (this.state = {
            location: i.location,
            revalidation: i.revalidation,
            error: i.error,
          });
      }
      static getDerivedStateFromError(i) {
        return { error: i };
      }
      static getDerivedStateFromProps(i, n) {
        return n.location !== i.location ||
          (n.revalidation !== "idle" && i.revalidation === "idle")
          ? {
              error: i.error,
              location: i.location,
              revalidation: i.revalidation,
            }
          : {
              error: i.error !== void 0 ? i.error : n.error,
              location: n.location,
              revalidation: i.revalidation || n.revalidation,
            };
      }
      componentDidCatch(i, n) {
        this.props.unstable_onError
          ? this.props.unstable_onError(i, n)
          : console.error(
              "React Router caught the following error during render",
              i
            );
      }
      render() {
        return this.state.error !== void 0
          ? M.createElement(
              Hl.Provider,
              { value: this.props.routeContext },
              M.createElement(jh.Provider, {
                value: this.state.error,
                children: this.props.component,
              })
            )
          : this.props.children;
      }
    };
  function kE({ routeContext: i, match: n, children: l }) {
    let s = M.useContext(ur);
    return (
      s &&
        s.static &&
        s.staticContext &&
        (n.route.errorElement || n.route.ErrorBoundary) &&
        (s.staticContext._deepestRenderedBoundaryId = n.route.id),
      M.createElement(Hl.Provider, { value: i }, l)
    );
  }
  function HE(i, n = [], l = null, s = null, o = null) {
    if (i == null) {
      if (!l) return null;
      if (l.errors) i = l.matches;
      else if (n.length === 0 && !l.initialized && l.matches.length > 0)
        i = l.matches;
      else return null;
    }
    let c = i,
      d = l == null ? void 0 : l.errors;
    if (d != null) {
      let g = c.findIndex(
        (v) => v.route.id && (d == null ? void 0 : d[v.route.id]) !== void 0
      );
      Ne(
        g >= 0,
        `Could not find a matching route for errors on route IDs: ${Object.keys(
          d
        ).join(",")}`
      ),
        (c = c.slice(0, Math.min(c.length, g + 1)));
    }
    let h = !1,
      m = -1;
    if (l)
      for (let g = 0; g < c.length; g++) {
        let v = c[g];
        if (
          ((v.route.HydrateFallback || v.route.hydrateFallbackElement) &&
            (m = g),
          v.route.id)
        ) {
          let { loaderData: T, errors: E } = l,
            N =
              v.route.loader &&
              !T.hasOwnProperty(v.route.id) &&
              (!E || E[v.route.id] === void 0);
          if (v.route.lazy || N) {
            (h = !0), m >= 0 ? (c = c.slice(0, m + 1)) : (c = [c[0]]);
            break;
          }
        }
      }
    return c.reduceRight((g, v, T) => {
      let E,
        N = !1,
        O = null,
        j = null;
      l &&
        ((E = d && v.route.id ? d[v.route.id] : void 0),
        (O = v.route.errorElement || zE),
        h &&
          (m < 0 && T === 0
            ? (A1(
                "route-fallback",
                !1,
                "No `HydrateFallback` element provided to render during initial hydration"
              ),
              (N = !0),
              (j = null))
            : m === T &&
              ((N = !0), (j = v.route.hydrateFallbackElement || null))));
      let A = n.concat(c.slice(0, T + 1)),
        _ = () => {
          let B;
          return (
            E
              ? (B = O)
              : N
              ? (B = j)
              : v.route.Component
              ? (B = M.createElement(v.route.Component, null))
              : v.route.element
              ? (B = v.route.element)
              : (B = g),
            M.createElement(kE, {
              match: v,
              routeContext: { outlet: g, matches: A, isDataRoute: l != null },
              children: B,
            })
          );
        };
      return l && (v.route.ErrorBoundary || v.route.errorElement || T === 0)
        ? M.createElement(BE, {
            location: l.location,
            revalidation: l.revalidation,
            component: O,
            error: E,
            children: _(),
            routeContext: { outlet: null, matches: A, isDataRoute: !0 },
            unstable_onError: s,
          })
        : _();
    }, null);
  }
  function Dh(i) {
    return `${i} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`;
  }
  function IE(i) {
    let n = M.useContext(ur);
    return Ne(n, Dh(i)), n;
  }
  function GE(i) {
    let n = M.useContext(dc);
    return Ne(n, Dh(i)), n;
  }
  function $E(i) {
    let n = M.useContext(Hl);
    return Ne(n, Dh(i)), n;
  }
  function Mh(i) {
    let n = $E(i),
      l = n.matches[n.matches.length - 1];
    return (
      Ne(
        l.route.id,
        `${i} can only be used on routes that contain a unique "id"`
      ),
      l.route.id
    );
  }
  function YE() {
    return Mh("useRouteId");
  }
  function VE() {
    var s;
    let i = M.useContext(jh),
      n = GE("useRouteError"),
      l = Mh("useRouteError");
    return i !== void 0 ? i : (s = n.errors) == null ? void 0 : s[l];
  }
  function XE() {
    let { router: i } = IE("useNavigate"),
      n = Mh("useNavigate"),
      l = M.useRef(!1);
    return (
      x1(() => {
        l.current = !0;
      }),
      M.useCallback(
        async (o, c = {}) => {
          Al(l.current, E1),
            l.current &&
              (typeof o == "number"
                ? i.navigate(o)
                : await i.navigate(o, { fromRouteId: n, ...c }));
        },
        [i, n]
      )
    );
  }
  var J0 = {};
  function A1(i, n, l) {
    !n && !J0[i] && ((J0[i] = !0), Al(!1, l));
  }
  M.memo(KE);
  function KE({ routes: i, future: n, state: l, unstable_onError: s }) {
    return T1(i, void 0, l, s, n);
  }
  function ZE({ to: i, replace: n, state: l, relative: s }) {
    Ne(
      cr(),
      "<Navigate> may be used only in the context of a <Router> component."
    );
    let { static: o } = M.useContext(kl);
    Al(
      !o,
      "<Navigate> must not be used on the initial render in a <StaticRouter>. This is a no-op, but you should modify your code so the <Navigate> is only ever rendered in response to some user interaction or state change."
    );
    let { matches: c } = M.useContext(Hl),
      { pathname: d } = qi(),
      h = Il(),
      m = Rh(i, Lh(c), d, s === "path"),
      g = JSON.stringify(m);
    return (
      M.useEffect(() => {
        h(JSON.parse(g), { replace: n, state: l, relative: s });
      }, [h, g, s, n, l]),
      null
    );
  }
  function Ze(i) {
    Ne(
      !1,
      "A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>."
    );
  }
  function QE({
    basename: i = "/",
    children: n = null,
    location: l,
    navigationType: s = "POP",
    navigator: o,
    static: c = !1,
  }) {
    Ne(
      !cr(),
      "You cannot render a <Router> inside another <Router>. You should never have more than one in your app."
    );
    let d = i.replace(/^\/*/, "/"),
      h = M.useMemo(
        () => ({ basename: d, navigator: o, static: c, future: {} }),
        [d, o, c]
      );
    typeof l == "string" && (l = ss(l));
    let {
        pathname: m = "/",
        search: g = "",
        hash: v = "",
        state: T = null,
        key: E = "default",
      } = l,
      N = M.useMemo(() => {
        let O = Ba(m, d);
        return O == null
          ? null
          : {
              location: { pathname: O, search: g, hash: v, state: T, key: E },
              navigationType: s,
            };
      }, [d, m, g, v, T, E, s]);
    return (
      Al(
        N != null,
        `<Router basename="${d}"> is not able to match the URL "${m}${g}${v}" because it does not start with the basename, so the <Router> won't render anything.`
      ),
      N == null
        ? null
        : M.createElement(
            kl.Provider,
            { value: h },
            M.createElement(wo.Provider, { children: n, value: N })
          )
    );
  }
  function JE({ children: i, location: n }) {
    return qE(Fd(i), n);
  }
  function Fd(i, n = []) {
    let l = [];
    return (
      M.Children.forEach(i, (s, o) => {
        if (!M.isValidElement(s)) return;
        let c = [...n, o];
        if (s.type === M.Fragment) {
          l.push.apply(l, Fd(s.props.children, c));
          return;
        }
        Ne(
          s.type === Ze,
          `[${
            typeof s.type == "string" ? s.type : s.type.name
          }] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`
        ),
          Ne(
            !s.props.index || !s.props.children,
            "An index route cannot have child routes."
          );
        let d = {
          id: s.props.id || c.join("-"),
          caseSensitive: s.props.caseSensitive,
          element: s.props.element,
          Component: s.props.Component,
          index: s.props.index,
          path: s.props.path,
          middleware: s.props.middleware,
          loader: s.props.loader,
          action: s.props.action,
          hydrateFallbackElement: s.props.hydrateFallbackElement,
          HydrateFallback: s.props.HydrateFallback,
          errorElement: s.props.errorElement,
          ErrorBoundary: s.props.ErrorBoundary,
          hasErrorBoundary:
            s.props.hasErrorBoundary === !0 ||
            s.props.ErrorBoundary != null ||
            s.props.errorElement != null,
          shouldRevalidate: s.props.shouldRevalidate,
          handle: s.props.handle,
          lazy: s.props.lazy,
        };
        s.props.children && (d.children = Fd(s.props.children, c)), l.push(d);
      }),
      l
    );
  }
  var Wu = "get",
    Fu = "application/x-www-form-urlencoded";
  function hc(i) {
    return i != null && typeof i.tagName == "string";
  }
  function PE(i) {
    return hc(i) && i.tagName.toLowerCase() === "button";
  }
  function WE(i) {
    return hc(i) && i.tagName.toLowerCase() === "form";
  }
  function FE(i) {
    return hc(i) && i.tagName.toLowerCase() === "input";
  }
  function tx(i) {
    return !!(i.metaKey || i.altKey || i.ctrlKey || i.shiftKey);
  }
  function ex(i, n) {
    return i.button === 0 && (!n || n === "_self") && !tx(i);
  }
  var ku = null;
  function nx() {
    if (ku === null)
      try {
        new FormData(document.createElement("form"), 0), (ku = !1);
      } catch {
        ku = !0;
      }
    return ku;
  }
  var lx = new Set([
    "application/x-www-form-urlencoded",
    "multipart/form-data",
    "text/plain",
  ]);
  function Od(i) {
    return i != null && !lx.has(i)
      ? (Al(
          !1,
          `"${i}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${Fu}"`
        ),
        null)
      : i;
  }
  function ax(i, n) {
    let l, s, o, c, d;
    if (WE(i)) {
      let h = i.getAttribute("action");
      (s = h ? Ba(h, n) : null),
        (l = i.getAttribute("method") || Wu),
        (o = Od(i.getAttribute("enctype")) || Fu),
        (c = new FormData(i));
    } else if (
      PE(i) ||
      (FE(i) && (i.type === "submit" || i.type === "image"))
    ) {
      let h = i.form;
      if (h == null)
        throw new Error(
          'Cannot submit a <button> or <input type="submit"> without a <form>'
        );
      let m = i.getAttribute("formaction") || h.getAttribute("action");
      if (
        ((s = m ? Ba(m, n) : null),
        (l = i.getAttribute("formmethod") || h.getAttribute("method") || Wu),
        (o =
          Od(i.getAttribute("formenctype")) ||
          Od(h.getAttribute("enctype")) ||
          Fu),
        (c = new FormData(h, i)),
        !nx())
      ) {
        let { name: g, type: v, value: T } = i;
        if (v === "image") {
          let E = g ? `${g}.` : "";
          c.append(`${E}x`, "0"), c.append(`${E}y`, "0");
        } else g && c.append(g, T);
      }
    } else {
      if (hc(i))
        throw new Error(
          'Cannot submit element that is not <form>, <button>, or <input type="submit|image">'
        );
      (l = Wu), (s = null), (o = Fu), (d = i);
    }
    return (
      c && o === "text/plain" && ((d = c), (c = void 0)),
      { action: s, method: l.toLowerCase(), encType: o, formData: c, body: d }
    );
  }
  Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
  function qh(i, n) {
    if (i === !1 || i === null || typeof i > "u") throw new Error(n);
  }
  function ix(i, n, l) {
    let s =
      typeof i == "string"
        ? new URL(
            i,
            typeof window > "u"
              ? "server://singlefetch/"
              : window.location.origin
          )
        : i;
    return (
      s.pathname === "/"
        ? (s.pathname = `_root.${l}`)
        : n && Ba(s.pathname, n) === "/"
        ? (s.pathname = `${n.replace(/\/$/, "")}/_root.${l}`)
        : (s.pathname = `${s.pathname.replace(/\/$/, "")}.${l}`),
      s
    );
  }
  async function sx(i, n) {
    if (i.id in n) return n[i.id];
    try {
      let l = await import(i.module);
      return (n[i.id] = l), l;
    } catch (l) {
      return (
        console.error(
          `Error loading route module \`${i.module}\`, reloading page...`
        ),
        console.error(l),
        window.__reactRouterContext && window.__reactRouterContext.isSpaMode,
        window.location.reload(),
        new Promise(() => {})
      );
    }
  }
  function rx(i) {
    return i == null
      ? !1
      : i.href == null
      ? i.rel === "preload" &&
        typeof i.imageSrcSet == "string" &&
        typeof i.imageSizes == "string"
      : typeof i.rel == "string" && typeof i.href == "string";
  }
  async function ox(i, n, l) {
    let s = await Promise.all(
      i.map(async (o) => {
        let c = n.routes[o.route.id];
        if (c) {
          let d = await sx(c, l);
          return d.links ? d.links() : [];
        }
        return [];
      })
    );
    return dx(
      s
        .flat(1)
        .filter(rx)
        .filter((o) => o.rel === "stylesheet" || o.rel === "preload")
        .map((o) =>
          o.rel === "stylesheet"
            ? { ...o, rel: "prefetch", as: "style" }
            : { ...o, rel: "prefetch" }
        )
    );
  }
  function P0(i, n, l, s, o, c) {
    let d = (m, g) => (l[g] ? m.route.id !== l[g].route.id : !0),
      h = (m, g) => {
        var v;
        return (
          l[g].pathname !== m.pathname ||
          (((v = l[g].route.path) == null ? void 0 : v.endsWith("*")) &&
            l[g].params["*"] !== m.params["*"])
        );
      };
    return c === "assets"
      ? n.filter((m, g) => d(m, g) || h(m, g))
      : c === "data"
      ? n.filter((m, g) => {
          var T;
          let v = s.routes[m.route.id];
          if (!v || !v.hasLoader) return !1;
          if (d(m, g) || h(m, g)) return !0;
          if (m.route.shouldRevalidate) {
            let E = m.route.shouldRevalidate({
              currentUrl: new URL(
                o.pathname + o.search + o.hash,
                window.origin
              ),
              currentParams: ((T = l[0]) == null ? void 0 : T.params) || {},
              nextUrl: new URL(i, window.origin),
              nextParams: m.params,
              defaultShouldRevalidate: !0,
            });
            if (typeof E == "boolean") return E;
          }
          return !0;
        })
      : [];
  }
  function ux(i, n, { includeHydrateFallback: l } = {}) {
    return cx(
      i
        .map((s) => {
          let o = n.routes[s.route.id];
          if (!o) return [];
          let c = [o.module];
          return (
            o.clientActionModule && (c = c.concat(o.clientActionModule)),
            o.clientLoaderModule && (c = c.concat(o.clientLoaderModule)),
            l &&
              o.hydrateFallbackModule &&
              (c = c.concat(o.hydrateFallbackModule)),
            o.imports && (c = c.concat(o.imports)),
            c
          );
        })
        .flat(1)
    );
  }
  function cx(i) {
    return [...new Set(i)];
  }
  function fx(i) {
    let n = {},
      l = Object.keys(i).sort();
    for (let s of l) n[s] = i[s];
    return n;
  }
  function dx(i, n) {
    let l = new Set();
    return (
      new Set(n),
      i.reduce((s, o) => {
        let c = JSON.stringify(fx(o));
        return l.has(c) || (l.add(c), s.push({ key: c, link: o })), s;
      }, [])
    );
  }
  function N1() {
    let i = M.useContext(ur);
    return (
      qh(
        i,
        "You must render this element inside a <DataRouterContext.Provider> element"
      ),
      i
    );
  }
  function hx() {
    let i = M.useContext(dc);
    return (
      qh(
        i,
        "You must render this element inside a <DataRouterStateContext.Provider> element"
      ),
      i
    );
  }
  var Uh = M.createContext(void 0);
  Uh.displayName = "FrameworkContext";
  function _1() {
    let i = M.useContext(Uh);
    return (
      qh(i, "You must render this element inside a <HydratedRouter> element"), i
    );
  }
  function mx(i, n) {
    let l = M.useContext(Uh),
      [s, o] = M.useState(!1),
      [c, d] = M.useState(!1),
      {
        onFocus: h,
        onBlur: m,
        onMouseEnter: g,
        onMouseLeave: v,
        onTouchStart: T,
      } = n,
      E = M.useRef(null);
    M.useEffect(() => {
      if ((i === "render" && d(!0), i === "viewport")) {
        let j = (_) => {
            _.forEach((B) => {
              d(B.isIntersecting);
            });
          },
          A = new IntersectionObserver(j, { threshold: 0.5 });
        return (
          E.current && A.observe(E.current),
          () => {
            A.disconnect();
          }
        );
      }
    }, [i]),
      M.useEffect(() => {
        if (s) {
          let j = setTimeout(() => {
            d(!0);
          }, 100);
          return () => {
            clearTimeout(j);
          };
        }
      }, [s]);
    let N = () => {
        o(!0);
      },
      O = () => {
        o(!1), d(!1);
      };
    return l
      ? i !== "intent"
        ? [c, E, {}]
        : [
            c,
            E,
            {
              onFocus: no(h, N),
              onBlur: no(m, O),
              onMouseEnter: no(g, N),
              onMouseLeave: no(v, O),
              onTouchStart: no(T, N),
            },
          ]
      : [!1, E, {}];
  }
  function no(i, n) {
    return (l) => {
      i && i(l), l.defaultPrevented || n(l);
    };
  }
  function px({ page: i, ...n }) {
    let { router: l } = N1(),
      s = M.useMemo(
        () => g1(l.routes, i, l.basename),
        [l.routes, i, l.basename]
      );
    return s ? M.createElement(yx, { page: i, matches: s, ...n }) : null;
  }
  function gx(i) {
    let { manifest: n, routeModules: l } = _1(),
      [s, o] = M.useState([]);
    return (
      M.useEffect(() => {
        let c = !1;
        return (
          ox(i, n, l).then((d) => {
            c || o(d);
          }),
          () => {
            c = !0;
          }
        );
      }, [i, n, l]),
      s
    );
  }
  function yx({ page: i, matches: n, ...l }) {
    let s = qi(),
      { manifest: o, routeModules: c } = _1(),
      { basename: d } = N1(),
      { loaderData: h, matches: m } = hx(),
      g = M.useMemo(() => P0(i, n, m, o, s, "data"), [i, n, m, o, s]),
      v = M.useMemo(() => P0(i, n, m, o, s, "assets"), [i, n, m, o, s]),
      T = M.useMemo(() => {
        if (i === s.pathname + s.search + s.hash) return [];
        let O = new Set(),
          j = !1;
        if (
          (n.forEach((_) => {
            var V;
            let B = o.routes[_.route.id];
            !B ||
              !B.hasLoader ||
              ((!g.some((at) => at.route.id === _.route.id) &&
                _.route.id in h &&
                (V = c[_.route.id]) != null &&
                V.shouldRevalidate) ||
              B.hasClientLoader
                ? (j = !0)
                : O.add(_.route.id));
          }),
          O.size === 0)
        )
          return [];
        let A = ix(i, d, "data");
        return (
          j &&
            O.size > 0 &&
            A.searchParams.set(
              "_routes",
              n
                .filter((_) => O.has(_.route.id))
                .map((_) => _.route.id)
                .join(",")
            ),
          [A.pathname + A.search]
        );
      }, [d, h, s, o, g, n, i, c]),
      E = M.useMemo(() => ux(v, o), [v, o]),
      N = gx(v);
    return M.createElement(
      M.Fragment,
      null,
      T.map((O) =>
        M.createElement("link", {
          key: O,
          rel: "prefetch",
          as: "fetch",
          href: O,
          ...l,
        })
      ),
      E.map((O) =>
        M.createElement("link", { key: O, rel: "modulepreload", href: O, ...l })
      ),
      N.map(({ key: O, link: j }) =>
        M.createElement("link", { key: O, nonce: l.nonce, ...j })
      )
    );
  }
  function bx(...i) {
    return (n) => {
      i.forEach((l) => {
        typeof l == "function" ? l(n) : l != null && (l.current = n);
      });
    };
  }
  var w1 =
    typeof window < "u" &&
    typeof window.document < "u" &&
    typeof window.document.createElement < "u";
  try {
    w1 && (window.__reactRouterVersion = "7.9.4");
  } catch {}
  function vx({ basename: i, children: n, window: l }) {
    let s = M.useRef();
    s.current == null && (s.current = sE({ window: l, v5Compat: !0 }));
    let o = s.current,
      [c, d] = M.useState({ action: o.action, location: o.location }),
      h = M.useCallback(
        (m) => {
          M.startTransition(() => d(m));
        },
        [d]
      );
    return (
      M.useLayoutEffect(() => o.listen(h), [o, h]),
      M.createElement(QE, {
        basename: i,
        children: n,
        location: c.location,
        navigationType: c.action,
        navigator: o,
      })
    );
  }
  var C1 = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,
    xl = M.forwardRef(function (
      {
        onClick: n,
        discover: l = "render",
        prefetch: s = "none",
        relative: o,
        reloadDocument: c,
        replace: d,
        state: h,
        target: m,
        to: g,
        preventScrollReset: v,
        viewTransition: T,
        ...E
      },
      N
    ) {
      let { basename: O } = M.useContext(kl),
        j = typeof g == "string" && C1.test(g),
        A,
        _ = !1;
      if (typeof g == "string" && j && ((A = g), w1))
        try {
          let ot = new URL(window.location.href),
            At = g.startsWith("//") ? new URL(ot.protocol + g) : new URL(g),
            C = Ba(At.pathname, O);
          At.origin === ot.origin && C != null
            ? (g = C + At.search + At.hash)
            : (_ = !0);
        } catch {
          Al(
            !1,
            `<Link to="${g}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`
          );
        }
      let B = DE(g, { relative: o }),
        [V, at, ct] = mx(s, E),
        wt = Tx(g, {
          replace: d,
          state: h,
          target: m,
          preventScrollReset: v,
          relative: o,
          viewTransition: T,
        });
      function lt(ot) {
        n && n(ot), ot.defaultPrevented || wt(ot);
      }
      let Rt = M.createElement("a", {
        ...E,
        ...ct,
        href: A || B,
        onClick: _ || c ? n : lt,
        ref: bx(N, at),
        target: m,
        "data-discover": !j && l === "render" ? "true" : void 0,
      });
      return V && !j
        ? M.createElement(
            M.Fragment,
            null,
            Rt,
            M.createElement(px, { page: B })
          )
        : Rt;
    });
  xl.displayName = "Link";
  var Sx = M.forwardRef(function (
    {
      "aria-current": n = "page",
      caseSensitive: l = !1,
      className: s = "",
      end: o = !1,
      style: c,
      to: d,
      viewTransition: h,
      children: m,
      ...g
    },
    v
  ) {
    let T = Co(d, { relative: g.relative }),
      E = qi(),
      N = M.useContext(dc),
      { navigator: O, basename: j } = M.useContext(kl),
      A = N != null && Cx(T) && h === !0,
      _ = O.encodeLocation ? O.encodeLocation(T).pathname : T.pathname,
      B = E.pathname,
      V =
        N && N.navigation && N.navigation.location
          ? N.navigation.location.pathname
          : null;
    l ||
      ((B = B.toLowerCase()),
      (V = V ? V.toLowerCase() : null),
      (_ = _.toLowerCase())),
      V && j && (V = Ba(V, j) || V);
    const at = _ !== "/" && _.endsWith("/") ? _.length - 1 : _.length;
    let ct = B === _ || (!o && B.startsWith(_) && B.charAt(at) === "/"),
      wt =
        V != null &&
        (V === _ || (!o && V.startsWith(_) && V.charAt(_.length) === "/")),
      lt = { isActive: ct, isPending: wt, isTransitioning: A },
      Rt = ct ? n : void 0,
      ot;
    typeof s == "function"
      ? (ot = s(lt))
      : (ot = [
          s,
          ct ? "active" : null,
          wt ? "pending" : null,
          A ? "transitioning" : null,
        ]
          .filter(Boolean)
          .join(" "));
    let At = typeof c == "function" ? c(lt) : c;
    return M.createElement(
      xl,
      {
        ...g,
        "aria-current": Rt,
        className: ot,
        ref: v,
        style: At,
        to: d,
        viewTransition: h,
      },
      typeof m == "function" ? m(lt) : m
    );
  });
  Sx.displayName = "NavLink";
  var Ex = M.forwardRef(
    (
      {
        discover: i = "render",
        fetcherKey: n,
        navigate: l,
        reloadDocument: s,
        replace: o,
        state: c,
        method: d = Wu,
        action: h,
        onSubmit: m,
        relative: g,
        preventScrollReset: v,
        viewTransition: T,
        ...E
      },
      N
    ) => {
      let O = _x(),
        j = wx(h, { relative: g }),
        A = d.toLowerCase() === "get" ? "get" : "post",
        _ = typeof h == "string" && C1.test(h),
        B = (V) => {
          if ((m && m(V), V.defaultPrevented)) return;
          V.preventDefault();
          let at = V.nativeEvent.submitter,
            ct = (at == null ? void 0 : at.getAttribute("formmethod")) || d;
          O(at || V.currentTarget, {
            fetcherKey: n,
            method: ct,
            navigate: l,
            replace: o,
            state: c,
            relative: g,
            preventScrollReset: v,
            viewTransition: T,
          });
        };
      return M.createElement("form", {
        ref: N,
        method: A,
        action: j,
        onSubmit: s ? m : B,
        ...E,
        "data-discover": !_ && i === "render" ? "true" : void 0,
      });
    }
  );
  Ex.displayName = "Form";
  function xx(i) {
    return `${i} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`;
  }
  function O1(i) {
    let n = M.useContext(ur);
    return Ne(n, xx(i)), n;
  }
  function Tx(
    i,
    {
      target: n,
      replace: l,
      state: s,
      preventScrollReset: o,
      relative: c,
      viewTransition: d,
    } = {}
  ) {
    let h = Il(),
      m = qi(),
      g = Co(i, { relative: c });
    return M.useCallback(
      (v) => {
        if (ex(v, n)) {
          v.preventDefault();
          let T = l !== void 0 ? l : bo(m) === bo(g);
          h(i, {
            replace: T,
            state: s,
            preventScrollReset: o,
            relative: c,
            viewTransition: d,
          });
        }
      },
      [m, h, g, l, s, n, i, o, c, d]
    );
  }
  var Ax = 0,
    Nx = () => `__${String(++Ax)}__`;
  function _x() {
    let { router: i } = O1("useSubmit"),
      { basename: n } = M.useContext(kl),
      l = YE();
    return M.useCallback(
      async (s, o = {}) => {
        let {
          action: c,
          method: d,
          encType: h,
          formData: m,
          body: g,
        } = ax(s, n);
        if (o.navigate === !1) {
          let v = o.fetcherKey || Nx();
          await i.fetch(v, l, o.action || c, {
            preventScrollReset: o.preventScrollReset,
            formData: m,
            body: g,
            formMethod: o.method || d,
            formEncType: o.encType || h,
            flushSync: o.flushSync,
          });
        } else
          await i.navigate(o.action || c, {
            preventScrollReset: o.preventScrollReset,
            formData: m,
            body: g,
            formMethod: o.method || d,
            formEncType: o.encType || h,
            replace: o.replace,
            state: o.state,
            fromRouteId: l,
            flushSync: o.flushSync,
            viewTransition: o.viewTransition,
          });
      },
      [i, n, l]
    );
  }
  function wx(i, { relative: n } = {}) {
    let { basename: l } = M.useContext(kl),
      s = M.useContext(Hl);
    Ne(s, "useFormAction must be used inside a RouteContext");
    let [o] = s.matches.slice(-1),
      c = { ...Co(i || ".", { relative: n }) },
      d = qi();
    if (i == null) {
      c.search = d.search;
      let h = new URLSearchParams(c.search),
        m = h.getAll("index");
      if (m.some((v) => v === "")) {
        h.delete("index"),
          m.filter((T) => T).forEach((T) => h.append("index", T));
        let v = h.toString();
        c.search = v ? `?${v}` : "";
      }
    }
    return (
      (!i || i === ".") &&
        o.route.index &&
        (c.search = c.search ? c.search.replace(/^\?/, "?index&") : "?index"),
      l !== "/" && (c.pathname = c.pathname === "/" ? l : za([l, c.pathname])),
      bo(c)
    );
  }
  function Cx(i, { relative: n } = {}) {
    let l = M.useContext(S1);
    Ne(
      l != null,
      "`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?"
    );
    let { basename: s } = O1("useViewTransitionState"),
      o = Co(i, { relative: n });
    if (!l.isTransitioning) return !1;
    let c = Ba(l.currentLocation.pathname, s) || l.currentLocation.pathname,
      d = Ba(l.nextLocation.pathname, s) || l.nextLocation.pathname;
    return sc(o.pathname, d) != null || sc(o.pathname, c) != null;
  }
  const Ox = "68ebc2dd001e7dd5406d",
    Lx = "admincollection";
  function Rx({ onLogin: i, admin: n }) {
    const [l, s] = M.useState(""),
      [o, c] = M.useState(""),
      [d, h] = M.useState(!1),
      [m, g] = M.useState(""),
      v = Il();
    M.useEffect(() => {
      n && v("/");
    }, [n, v]);
    const T = async (E) => {
      E.preventDefault(), h(!0), g("");
      try {
        const O = (await zt.listDocuments(Ox, Lx)).documents.find(
          (j) => j.username === l && j.password === o
        );
        O
          ? (sessionStorage.setItem("admin", JSON.stringify(O)), i(O), v("/"))
          : g("Invalid username or password");
      } catch (N) {
        console.error(N), g("Something went wrong. Please try again.");
      } finally {
        h(!1);
      }
    };
    return b.jsx("div", {
      className: "login-container",
      children: b.jsxs("div", {
        className: "login-card",
        children: [
          b.jsxs("div", {
            className: "login-header",
            children: [
              b.jsx("h1", { children: "Admin Portal" }),
              b.jsx("p", { children: "Access your dashboard" }),
            ],
          }),
          b.jsxs("form", {
            onSubmit: T,
            className: "login-form",
            children: [
              b.jsxs("div", {
                className: "form-group",
                children: [
                  b.jsx("label", { children: "Username" }),
                  b.jsx("input", {
                    type: "text",
                    placeholder: "Enter your username",
                    value: l,
                    onChange: (E) => s(E.target.value),
                    className: "form-control",
                    disabled: d,
                  }),
                ],
              }),
              b.jsxs("div", {
                className: "form-group",
                children: [
                  b.jsx("label", { children: "Password" }),
                  b.jsx("input", {
                    type: "password",
                    placeholder: "Enter your password",
                    value: o,
                    onChange: (E) => c(E.target.value),
                    className: "form-control",
                    disabled: d,
                  }),
                ],
              }),
              b.jsx("button", {
                type: "submit",
                disabled: d,
                className: "hedbut",
                children: d
                  ? b.jsxs(b.Fragment, {
                      children: [
                        b.jsx("div", { className: "loading-spinner" }),
                        "Authenticating...",
                      ],
                    })
                  : "🔐 Login",
              }),
            ],
          }),
          m && b.jsx("div", { className: "message error", children: m }),
        ],
      }),
    });
  }
  function jx({ onSelectUser: i }) {
    const [n, l] = M.useState([]),
      [s, o] = M.useState(!0);
    return (
      M.useEffect(() => {
        (async () => {
          try {
            const h = (await zt.listDocuments(It, aE)).documents.sort(
              (m, g) => new Date(g.$createdAt) - new Date(m.$createdAt)
            );
            l(h);
          } catch (d) {
            console.error("Failed to load users", d);
          } finally {
            o(!1);
          }
        })();
      }, []),
      s
        ? b.jsxs("div", {
            style: { textAlign: "center", padding: "20px" },
            children: [
              b.jsx("div", { className: "spinner" }),
              b.jsx("p", { children: "Loading users..." }),
              b.jsx("style", {
                children: `
          .spinner {
            width: 40px;
            height: 40px;
            border: 4px solid #ddd;
            border-top-color: #3c350aff;
            border-radius: 50%;
            animation: spin 0.8s linear infinite;
            margin: 0 auto 10px auto;
          }
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
        `,
              }),
            ],
          })
        : b.jsxs("div", {
            children: [
              b.jsx("h2", {
                style: { marginBottom: "1rem" },
                children: "Users",
              }),
              n.map((c) =>
                b.jsxs(
                  "div",
                  {
                    onClick: () => i(c),
                    className: "mkml",
                    children: [
                      b.jsx("div", {
                        children: b.jsx("strong", { children: c.name }),
                      }),
                      b.jsx("div", { children: c.email }),
                      b.jsxs("div", {
                        style: { color: "#444" },
                        children: ["Cass: ", c.cass],
                      }),
                    ],
                  },
                  c.$id
                )
              ),
            ],
          })
    );
  }
  function Dx({ user: i, onSelectProduct: n }) {
    const [l, s] = M.useState([]),
      [o, c] = M.useState(!1);
    return (
      M.useEffect(() => {
        if (!i) {
          s([]);
          return;
        }
        (async () => {
          c(!0);
          try {
            const h = await zt.listDocuments(It, Pd, [
              Ct.equal("userId", i.$id),
            ]);
            s(h.documents);
          } catch (h) {
            console.error("Error fetching products:", h);
          } finally {
            c(!1);
          }
        })();
      }, [i]),
      i
        ? b.jsxs("div", {
            className: "products-list",
            children: [
              b.jsxs("div", {
                className: "section-header",
                children: [
                  b.jsxs("h2", {
                    children: [i.name, "'s Products (", l.length, ")"],
                  }),
                  o && b.jsx("div", { className: "loading-spinner small" }),
                ],
              }),
              o && l.length === 0
                ? b.jsxs("div", {
                    className: "loading-state",
                    children: [
                      b.jsx("div", { className: "loading-spinner" }),
                      b.jsx("p", { children: "Loading products..." }),
                    ],
                  })
                : l.length === 0
                ? b.jsxs("div", {
                    className: "no-data-card",
                    children: [
                      b.jsx("h3", { children: "No Products Found" }),
                      b.jsx("p", {
                        children: "This user doesn't have any products yet.",
                      }),
                    ],
                  })
                : b.jsx("div", {
                    className: "products-grid",
                    children: l.map((d) =>
                      b.jsxs(
                        "div",
                        {
                          className: "product-card list-item",
                          onClick: () => n(d),
                          children: [
                            b.jsxs("div", {
                              className: "product-header",
                              children: [
                                b.jsx("h3", { children: d.title }),
                                b.jsx("span", {
                                  className: "product-badge",
                                  children: "Product",
                                }),
                              ],
                            }),
                            b.jsxs("div", {
                              className: "product-meta",
                              children: [
                                b.jsxs("p", {
                                  children: [
                                    "Created: ",
                                    new Date(d.$createdAt).toLocaleString(),
                                  ],
                                }),
                                b.jsxs("p", {
                                  children: [
                                    "Updated: ",
                                    new Date(d.$updatedAt).toLocaleString(),
                                  ],
                                }),
                              ],
                            }),
                            b.jsx("div", {
                              className: "product-actions",
                              children: b.jsx("span", {
                                className: "click-hint",
                                children: "Click to view details →",
                              }),
                            }),
                          ],
                        },
                        d.$id
                      )
                    ),
                  }),
            ],
          })
        : b.jsx("p", { children: "Select a user to view their products" })
    );
  }
  function L1({ item: i }) {
    var O;
    const [n, l] = M.useState(i.value || ""),
      [s, o] = M.useState(!1),
      [c, d] = M.useState(""),
      m = (() => {
        var A;
        switch (
          (((A = i.type) == null ? void 0 : A.toLowerCase()) || "number").trim()
        ) {
          case "currency":
          case "money":
          case "price":
            return {
              type: "text",
              placeholder: "0.00",
              prefix: "₦",
              formatValue: (_) => {
                if (!_ || _ === "") return "";
                const B = _.toString().replace(/[₦$,]/g, "").trim();
                return B === "" || isNaN(B)
                  ? ""
                  : `₦${new Intl.NumberFormat("en-NG", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    }).format(parseFloat(B))}`;
              },
              parseValue: (_) => {
                const B = _.toString().replace(/[₦$,]/g, "").trim();
                return B === "" ? "" : parseFloat(B).toFixed(2);
              },
              validate: (_) => {
                const B = _.toString().replace(/[₦$,]/g, "").trim();
                return B === "" ? !0 : !isNaN(B) && parseFloat(B) >= 0;
              },
            };
          case "percentage":
          case "percent":
            return {
              type: "text",
              placeholder: "0",
              suffix: "%",
              formatValue: (_) => {
                if (!_ || _ === "") return "";
                const B = _.toString().replace(/[%]/g, "").trim();
                return B === "" || isNaN(B)
                  ? ""
                  : `${Math.min(100, Math.max(0, parseFloat(B) || 0))}%`;
              },
              parseValue: (_) => {
                const B = _.toString().replace(/[%]/g, "").trim();
                return B === ""
                  ? ""
                  : Math.min(100, Math.max(0, parseFloat(B) || 0)).toString();
              },
              validate: (_) => {
                const B = _.toString().replace(/[%]/g, "").trim();
                if (B === "") return !0;
                const V = parseFloat(B);
                return !isNaN(V) && V >= 0 && V <= 100;
              },
            };
          case "number":
          case "integer":
          case "float":
          default:
            return {
              type: "number",
              placeholder: "Enter value...",
              formatValue: (_) => _,
              parseValue: (_) => _,
              validate: (_) => (_ === "" ? !0 : !isNaN(_)),
            };
        }
      })();
    M.useEffect(() => {
      i.value && l(m.formatValue(i.value));
    }, [i.value]);
    const g = (j) => {
        const A = j.target.value;
        if ((d(""), m.prefix === "₦")) {
          const _ = A.replace(/[₦,]/g, "");
          l(_);
        } else m.validate(A) ? l(m.formatValue(A)) : l(A);
      },
      v = (j) => {
        const A = j.target.value;
        if (!m.validate(A)) {
          d(
            `Please enter a valid ${
              m.prefix ? "amount" : m.suffix ? "percentage" : "number"
            }`
          ),
            l(m.formatValue(i.value || ""));
          return;
        }
        l(m.formatValue(A)), d("");
      },
      T = (j) => {
        if (m.prefix === "₦") {
          const A = j.which ? j.which : j.keyCode;
          (A < 48 || A > 57) &&
            A !== 46 &&
            A !== 8 &&
            A !== 9 &&
            A !== 37 &&
            A !== 39 &&
            j.preventDefault();
        }
      },
      E = async () => {
        const j = m.formatValue(i.value || "");
        if (n !== j) {
          if (!m.validate(n)) {
            d(
              `Invalid ${
                m.prefix ? "amount" : m.suffix ? "percentage" : "number"
              } format`
            );
            return;
          }
          o(!0), d("");
          try {
            const A = m.parseValue(n);
            await zt.updateDocument(It, Oh, i.$id, { value: A }), d("");
          } catch (A) {
            console.error("Error saving analytics:", A),
              d("Failed to save. Please try again.");
          } finally {
            o(!1);
          }
        }
      },
      N = () => {
        if (!n) return "";
        try {
          if (m.prefix === "₦" && n) {
            const j = n.toString().replace(/[₦,]/g, "");
            return j === "" || isNaN(j) ? n : m.formatValue(j);
          }
          return n;
        } catch {
          return n;
        }
      };
    return b.jsxs("div", {
      className: "editor-item",
      children: [
        b.jsxs("div", {
          className: "editor-header",
          children: [
            b.jsx("strong", { children: i.title }),
            b.jsx("span", {
              className: "analytics-type-badge",
              "data-type":
                ((O = i.type) == null ? void 0 : O.toLowerCase()) || "number",
              children: i.type || "number",
            }),
          ],
        }),
        b.jsxs("div", {
          className: "editor-controls",
          children: [
            b.jsxs("div", {
              className: "input-with-format",
              children: [
                m.prefix &&
                  b.jsx("span", {
                    className: "input-prefix",
                    children: m.prefix,
                  }),
                b.jsx("input", {
                  type: m.type,
                  value: N(),
                  onChange: g,
                  onBlur: v,
                  onKeyPress: T,
                  placeholder: m.placeholder,
                  disabled: s,
                  className: `form-control ${
                    m.prefix ? "currency-input" : ""
                  } ${m.suffix ? "percentage-input" : ""}`,
                  step: m.type === "number" ? "any" : void 0,
                  min: m.suffix ? "0" : void 0,
                  max: m.suffix ? "100" : void 0,
                }),
                m.suffix &&
                  b.jsx("span", {
                    className: "input-suffix",
                    children: m.suffix,
                  }),
              ],
            }),
            b.jsx("button", {
              onClick: E,
              disabled: s,
              className: "btn-primary",
              children: s
                ? b.jsxs(b.Fragment, {
                    children: [
                      b.jsx("div", { className: "loading-spinner" }),
                      "Saving...",
                    ],
                  })
                : "Save",
            }),
          ],
        }),
        c && b.jsx("div", { className: "message error", children: c }),
        b.jsxs("div", {
          className: "analytics-info",
          children: [
            b.jsxs("small", {
              children: ["Type: ", i.type || "number", " • ID: ", i.$id],
            }),
            i.description &&
              b.jsxs("small", { children: ["• ", i.description] }),
          ],
        }),
      ],
    });
  }
  function R1({ item: i }) {
    const [n, l] = M.useState(i.progress),
      [s, o] = M.useState(i.status || "Locked"),
      [c, d] = M.useState(!1),
      h = async () => {
        d(!0);
        try {
          await zt.updateDocument(It, Ch, i.$id, {
            progress: String(n) || 0,
            status: s,
          });
        } catch (m) {
          console.error("Error saving module:", m);
        } finally {
          d(!1);
        }
      };
    return b.jsxs("div", {
      className: "editor-item",
      children: [
        b.jsx("strong", { children: i.title }),
        b.jsxs("div", {
          className: "editor-controls",
          children: [
            b.jsx("input", {
              type: "number",
              value: n,
              onChange: (m) => l(m.target.value),
              placeholder: "Progress %",
              min: "0",
              max: "100",
              disabled: c,
            }),
            b.jsxs("select", {
              value: s,
              onChange: (m) => o(m.target.value),
              disabled: c,
              children: [
                b.jsx("option", { value: "Locked", children: "Locked" }),
                b.jsx("option", { value: "Upcoming", children: "Upcoming" }),
                b.jsx("option", {
                  value: "In Progress",
                  children: "In Progress",
                }),
                b.jsx("option", { value: "Completed", children: "Completed" }),
              ],
            }),
            b.jsx("button", {
              onClick: h,
              disabled: c,
              className: "btn-primary",
              children: c ? "Saving..." : "Save",
            }),
          ],
        }),
        b.jsx("div", {
          className: "progress-bar",
          children: b.jsx("div", {
            className: "progress-fill",
            style: { width: `${n}%` },
          }),
        }),
        b.jsx("span", {
          className: `status-badge status-${s.toLowerCase().replace(" ", "-")}`,
          children: s,
        }),
      ],
    });
  }
  function Mx({ product: i }) {
    const [n, l] = M.useState([]),
      [s, o] = M.useState([]),
      [c, d] = M.useState(!1);
    return (
      M.useEffect(() => {
        if (!i) {
          l([]), o([]);
          return;
        }
        (async () => {
          d(!0);
          try {
            const [m, g] = await Promise.all([
              zt.listDocuments(It, Ch, [Ct.equal("productId", i.$id)]),
              zt.listDocuments(It, Oh, [Ct.equal("productId", i.$id)]),
            ]);
            l(m.documents), o(g.documents);
          } catch (m) {
            console.error("Error fetching product details:", m);
          } finally {
            d(!1);
          }
        })();
      }, [i]),
      i
        ? b.jsxs("div", {
            className: "product-details-content",
            children: [
              b.jsxs("div", {
                className: "product-header-card",
                children: [
                  b.jsx("h3", { children: "Product Details" }),
                  b.jsxs("div", {
                    className: "info-grid",
                    children: [
                      b.jsxs("div", {
                        className: "info-item",
                        children: [
                          b.jsx("label", { children: "Product Name:" }),
                          b.jsx("span", { children: i.title }),
                        ],
                      }),
                      b.jsxs("div", {
                        className: "info-item",
                        children: [
                          b.jsx("label", { children: "Product ID:" }),
                          b.jsx("span", { className: "code", children: i.$id }),
                        ],
                      }),
                      b.jsxs("div", {
                        className: "info-item",
                        children: [
                          b.jsx("label", { children: "Created:" }),
                          b.jsx("span", {
                            children: new Date(i.$createdAt).toLocaleString(),
                          }),
                        ],
                      }),
                      b.jsxs("div", {
                        className: "info-item",
                        children: [
                          b.jsx("label", { children: "Updated:" }),
                          b.jsx("span", {
                            children: new Date(i.$updatedAt).toLocaleString(),
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              c
                ? b.jsxs("div", {
                    className: "loading-state",
                    children: [
                      b.jsx("div", { className: "loading-spinner" }),
                      b.jsx("p", { children: "Loading product data..." }),
                    ],
                  })
                : b.jsxs(b.Fragment, {
                    children: [
                      b.jsxs("div", {
                        className: "analytics-section",
                        children: [
                          b.jsx("div", {
                            className: "section-header",
                            children: b.jsxs("h3", {
                              children: ["Analytics (", s.length, ")"],
                            }),
                          }),
                          s.length === 0
                            ? b.jsx("p", {
                                className: "no-data",
                                children:
                                  "No analytics data available for this product",
                              })
                            : b.jsx("div", {
                                className: "analytics-grid",
                                children: s.map((h) =>
                                  b.jsx(L1, { item: h }, h.$id)
                                ),
                              }),
                        ],
                      }),
                      b.jsxs("div", {
                        className: "modules-section",
                        children: [
                          b.jsx("div", {
                            className: "section-header",
                            children: b.jsxs("h3", {
                              children: ["Modules (", n.length, ")"],
                            }),
                          }),
                          n.length === 0
                            ? b.jsx("p", {
                                className: "no-data",
                                children:
                                  "No modules available for this product",
                              })
                            : b.jsx("div", {
                                className: "modules-grid",
                                children: n.map((h) =>
                                  b.jsx(R1, { item: h }, h.$id)
                                ),
                              }),
                        ],
                      }),
                    ],
                  }),
            ],
          })
        : b.jsx("p", { children: "Select a product to view details" })
    );
  }
  function qx({ user: i }) {
    const [n, l] = M.useState([]),
      [s, o] = M.useState(null),
      [c, d] = M.useState([]),
      [h, m] = M.useState([]),
      [g, v] = M.useState(!0);
    M.useEffect(() => {
      if (!i) return;
      (async () => {
        v(!0);
        try {
          const N = await zt.listDocuments(It, Pd, [Ct.equal("userId", i.$id)]);
          l(N.documents), N.documents.length > 0 ? o(N.documents[0]) : o(null);
        } catch (N) {
          console.error("Error fetching data:", N);
        } finally {
          v(!1);
        }
      })();
    }, [i]);
    const T = async (E) => {
      try {
        const N = await zt.updateDocument(It, Pd, s.$id, { Activated: E });
        o(N), l((O) => O.map((j) => (j.$id === N.$id ? N : j)));
      } catch (N) {
        console.error("Failed to update activation:", N);
      }
    };
    return (
      M.useEffect(() => {
        if (!s) {
          d([]), m([]);
          return;
        }
        (async () => {
          try {
            const N = s.$id,
              [O, j] = await Promise.all([
                zt.listDocuments(It, Ch, [Ct.equal("productId", N)]),
                zt.listDocuments(It, Oh, [Ct.equal("productId", N)]),
              ]);
            d(O.documents), m(j.documents);
          } catch (N) {
            console.error("Error fetching product data:", N);
          }
        })();
      }, [s]),
      i
        ? b.jsxs("div", {
            className: "user-details-content",
            children: [
              b.jsxs("div", {
                className: "user-info-card",
                children: [
                  b.jsx("h3", { children: "User Information" }),
                  b.jsxs("div", {
                    className: "info-grid",
                    children: [
                      b.jsxs("div", {
                        className: "info-item",
                        children: [
                          b.jsx("label", { children: "Name:" }),
                          b.jsx("span", { children: i.name }),
                        ],
                      }),
                      b.jsxs("div", {
                        className: "info-item",
                        children: [
                          b.jsx("label", { children: "Email:" }),
                          b.jsx("span", { children: i.email }),
                        ],
                      }),
                      b.jsxs("div", {
                        className: "info-item",
                        children: [
                          b.jsx("label", { children: "CAC No:" }),
                          b.jsx("span", {
                            className: "code",
                            children: i.cass,
                          }),
                        ],
                      }),
                      b.jsxs("div", {
                        className: "info-item",
                        children: [
                          b.jsx("label", { children: "Created:" }),
                          b.jsx("span", {
                            children: new Date(
                              i.$createdAt
                            ).toLocaleDateString(),
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              b.jsxs("div", {
                className: "products-section",
                children: [
                  b.jsxs("h3", { children: ["Products (", n.length, ")"] }),
                  n.length === 0
                    ? b.jsx("p", {
                        className: "no-data",
                        children: "No products found for this user",
                      })
                    : b.jsxs("div", {
                        className: "products-selector",
                        children: [
                          b.jsx("label", { children: "Select Product:" }),
                          b.jsx("select", {
                            value: (s == null ? void 0 : s.$id) || "",
                            onChange: (E) => {
                              const N = n.find((O) => O.$id === E.target.value);
                              o(N);
                            },
                            className: "form-control",
                            children: n.map((E) =>
                              b.jsxs(
                                "option",
                                {
                                  value: E.$id,
                                  children: [
                                    E.title,
                                    " -",
                                    " ",
                                    new Date(E.$createdAt).toLocaleDateString(),
                                  ],
                                },
                                E.$id
                              )
                            ),
                          }),
                        ],
                      }),
                ],
              }),
              s &&
                b.jsxs(b.Fragment, {
                  children: [
                    b.jsxs("div", {
                      className: "selected-product-info",
                      children: [
                        b.jsxs("h4", {
                          children: ["Selected Product: ", s.title],
                        }),
                        b.jsxs("div", {
                          className: "info-grid",
                          children: [
                            b.jsxs("div", {
                              className: "info-item",
                              children: [
                                b.jsx("label", { children: "Product ID:" }),
                                b.jsx("span", {
                                  className: "code",
                                  children: s.$id,
                                }),
                              ],
                            }),
                            b.jsxs("div", {
                              className: "info-item",
                              children: [
                                b.jsx("label", { children: "Created:" }),
                                b.jsx("span", {
                                  children: new Date(
                                    s.$createdAt
                                  ).toLocaleString(),
                                }),
                              ],
                            }),
                            b.jsxs("div", {
                              className: "info-item",
                              children: [
                                b.jsx("label", { children: "Updated:" }),
                                b.jsx("span", {
                                  children: new Date(
                                    s.$updatedAt
                                  ).toLocaleString(),
                                }),
                              ],
                            }),
                            b.jsxs("div", {
                              className: "info-item",
                              children: [
                                b.jsx("label", { children: "Activated:" }),
                                b.jsxs("label", {
                                  className: "switch",
                                  children: [
                                    b.jsx("input", {
                                      type: "checkbox",
                                      checked: s == null ? void 0 : s.Activated,
                                      onChange: (E) => T(E.target.checked),
                                    }),
                                    b.jsx("span", {
                                      className: "slider round",
                                    }),
                                  ],
                                }),
                                b.jsx("span", {
                                  className: "status-text",
                                  children:
                                    s != null && s.Activated
                                      ? "Active"
                                      : "Inactive",
                                }),
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                    b.jsxs("div", {
                      className: "analytics-section",
                      children: [
                        b.jsx("h3", { children: "Analytics" }),
                        h.length === 0
                          ? b.jsx("p", {
                              className: "no-data",
                              children:
                                "No analytics data available for this product",
                            })
                          : h.map((E) => b.jsx(L1, { item: E }, E.$id)),
                      ],
                    }),
                    b.jsxs("div", {
                      className: "modules-section",
                      children: [
                        b.jsx("h3", { children: "Modules" }),
                        c.length === 0
                          ? b.jsx("p", {
                              className: "no-data",
                              children: "No modules available for this product",
                            })
                          : c.map((E) => b.jsx(R1, { item: E }, E.$id)),
                      ],
                    }),
                  ],
                }),
              g &&
                b.jsxs("div", {
                  className: "loading-state",
                  children: [
                    b.jsx("div", { className: "loading-spinner" }),
                    b.jsx("p", { children: "Loading user data..." }),
                  ],
                }),
            ],
          })
        : b.jsx("p", { children: "Select a user" })
    );
  }
  function Ux({ admin: i, onUpdate: n }) {
    const [l, s] = M.useState(i.username),
      [o, c] = M.useState(i.password),
      [d, h] = M.useState(!1),
      [m, g] = M.useState(""),
      v = async () => {
        if (!l || !o) {
          g("Both fields are required.");
          return;
        }
        try {
          h(!0),
            g(""),
            await zt.updateDocument(It, iE, i.$id, {
              username: l,
              password: o,
            }),
            g("✅ Admin info updated successfully."),
            n({ ...i, username: l, password: o });
        } catch (T) {
          console.error("Update failed:", T),
            g("❌ Failed to update admin info.");
        } finally {
          h(!1);
        }
      };
    return b.jsxs("div", {
      style: { padding: 20 },
      children: [
        b.jsx("h2", { children: "Admin Settings" }),
        b.jsxs("div", {
          style: { marginBottom: 10 },
          children: [
            b.jsx("label", { children: "Username" }),
            b.jsx("input", {
              type: "text",
              value: l,
              disabled: d,
              onChange: (T) => s(T.target.value),
              style: {
                display: "block",
                width: "100%",
                padding: 10,
                marginTop: 5,
                borderRadius: 0,
              },
            }),
          ],
        }),
        b.jsxs("div", {
          style: { marginBottom: 10 },
          children: [
            b.jsx("label", { children: "Password" }),
            b.jsx("input", {
              type: "password",
              value: o,
              disabled: d,
              onChange: (T) => c(T.target.value),
              style: {
                display: "block",
                width: "100%",
                padding: 10,
                marginTop: 5,
                borderRadius: 0,
              },
            }),
          ],
        }),
        b.jsx("button", {
          onClick: v,
          disabled: d,
          style: { padding: "8px 12px" },
          children: d ? "Updating..." : "Update Info",
        }),
        m &&
          b.jsx("p", {
            style: { marginTop: 10, color: m.includes("✅") ? "green" : "red" },
            children: m,
          }),
      ],
    });
  }
  function zx({ admin: i, onLogout: n }) {
    const [l, s] = M.useState(null),
      [o, c] = M.useState(null),
      [d, h] = M.useState("users"),
      [m, g] = M.useState(!1),
      [v, T] = M.useState(!1),
      E = Il(),
      N = (B) => {
        s(B), c(null), h("userDetails");
      },
      O = (B) => {
        c(B), h("productDetails");
      },
      j = () => {
        h(l ? "products" : "users"), c(null);
      },
      A = () => {
        s(null), c(null), h("users");
      },
      _ = () => {
        c(null), h("products");
      };
    return b.jsxs("div", {
      className: "admin-app",
      children: [
        b.jsxs("header", {
          className: "header_container",
          children: [
            b.jsxs("div", {
              className: "header-left",
              children: [
                b.jsx("h1", { children: "Admin Dashboard" }),
                b.jsxs("span", {
                  className: "admin-badge",
                  children: ["Welcome, ", i.username],
                }),
                l &&
                  b.jsxs("span", {
                    className: "context-badge",
                    children: ["Viewing: ", l.name],
                  }),
                o &&
                  b.jsxs("span", {
                    className: "context-badge",
                    children: ["Product: ", o.title],
                  }),
              ],
            }),
            b.jsx("button", {
              className: "header_menu_btn",
              onClick: () => T((B) => !B),
              children: "☰",
            }),
            b.jsxs("div", {
              className: `header_actions ${v ? "open" : ""}`,
              children: [
                b.jsx("button", {
                  className: "header_btn",
                  onClick: () => E("/products"),
                  children: "🛒 Products",
                }),
                b.jsx("button", {
                  className: "header_btn",
                  onClick: () => E("/billboards"),
                  children: "🪧 Billboards",
                }),
                b.jsx("button", {
                  className: "header_btn",
                  onClick: () => E("/blogs"),
                  children: "📝 Field Note",
                }),
                b.jsx("button", {
                  className: "header_btn",
                  onClick: () => g(!0),
                  children: "⚙️ Settings",
                }),
                b.jsx("button", {
                  className: "header_logout",
                  onClick: n,
                  children: "🚪 Logout",
                }),
              ],
            }),
          ],
        }),
        b.jsxs("nav", {
          className: "admin-nav",
          children: [
            b.jsx("button", {
              className: `nav-btn ${d === "users" ? "active" : ""}`,
              onClick: A,
              children: "👥 All Users",
            }),
            l &&
              b.jsx("button", {
                className: `nav-btn ${d === "products" ? "active" : ""}`,
                onClick: _,
                children: "📦 User's Products",
              }),
            o &&
              b.jsx("button", {
                className: `nav-btn ${d === "productDetails" ? "active" : ""}`,
                onClick: () => h("productDetails"),
                children: "🔍 Product Details",
              }),
          ],
        }),
        b.jsxs("main", {
          className: "admin-main",
          children: [
            d === "users" &&
              b.jsx("div", {
                className: "content-panel",
                children: b.jsx(jx, { onSelectUser: N }),
              }),
            d === "products" &&
              l &&
              b.jsx("div", {
                className: "content-panel",
                children: b.jsx(Dx, { user: l, onSelectProduct: O }),
              }),
          ],
        }),
        d === "userDetails" &&
          l &&
          b.jsx("div", {
            className: "overlay-panel active",
            children: b.jsxs("div", {
              className: "overlay-content",
              children: [
                b.jsxs("div", {
                  className: "overlay-header",
                  children: [
                    b.jsxs("h2", { children: ["User Details - ", l.name] }),
                    b.jsx("button", {
                      className: "close-btn",
                      onClick: j,
                      children: "✕",
                    }),
                  ],
                }),
                b.jsx(qx, { user: l }),
              ],
            }),
          }),
        d === "productDetails" &&
          o &&
          b.jsx("div", {
            className: "overlay-panel active",
            children: b.jsxs("div", {
              className: "overlay-content",
              children: [
                b.jsxs("div", {
                  className: "overlay-header",
                  children: [
                    b.jsxs("h2", { children: ["Product Details - ", o.title] }),
                    b.jsx("button", {
                      className: "close-btn",
                      onClick: j,
                      children: "✕",
                    }),
                  ],
                }),
                b.jsx(Mx, { product: o }),
              ],
            }),
          }),
        m &&
          b.jsx("div", {
            className: "overlay-panel active",
            children: b.jsxs("div", {
              className: "overlay-content settings-panel",
              children: [
                b.jsxs("div", {
                  className: "overlay-header",
                  children: [
                    b.jsx("h2", { children: "Admin Settings" }),
                    b.jsx("button", {
                      className: "close-btn",
                      onClick: () => g(!1),
                      children: "✕",
                    }),
                  ],
                }),
                b.jsx(Ux, {
                  admin: i,
                  onUpdate: (B) => {
                    g(!1);
                  },
                }),
              ],
            }),
          }),
      ],
    });
  }
  const Bx = async (i) => await zt.createDocument(It, fc, Tl.unique(), i),
    kx = async () =>
      await zt.listDocuments(It, fc, [Ct.orderDesc("$createdAt")]),
    j1 = async (i) => await zt.getDocument(It, fc, i),
    Hx = async (i, n) => await zt.updateDocument(It, fc, i, n);
  /*! @license DOMPurify 3.3.0 | (c) Cure53 and other contributors | Released under the Apache license 2.0 and Mozilla Public License 2.0 | github.com/cure53/DOMPurify/blob/3.3.0/LICENSE */ const {
    entries: D1,
    setPrototypeOf: W0,
    isFrozen: Ix,
    getPrototypeOf: Gx,
    getOwnPropertyDescriptor: $x,
  } = Object;
  let { freeze: Tn, seal: Nl, create: th } = Object,
    { apply: eh, construct: nh } = typeof Reflect < "u" && Reflect;
  Tn ||
    (Tn = function (n) {
      return n;
    });
  Nl ||
    (Nl = function (n) {
      return n;
    });
  eh ||
    (eh = function (n, l) {
      for (
        var s = arguments.length, o = new Array(s > 2 ? s - 2 : 0), c = 2;
        c < s;
        c++
      )
        o[c - 2] = arguments[c];
      return n.apply(l, o);
    });
  nh ||
    (nh = function (n) {
      for (
        var l = arguments.length, s = new Array(l > 1 ? l - 1 : 0), o = 1;
        o < l;
        o++
      )
        s[o - 1] = arguments[o];
      return new n(...s);
    });
  const Hu = An(Array.prototype.forEach),
    Yx = An(Array.prototype.lastIndexOf),
    F0 = An(Array.prototype.pop),
    lo = An(Array.prototype.push),
    Vx = An(Array.prototype.splice),
    tc = An(String.prototype.toLowerCase),
    Ld = An(String.prototype.toString),
    Rd = An(String.prototype.match),
    ao = An(String.prototype.replace),
    Xx = An(String.prototype.indexOf),
    Kx = An(String.prototype.trim),
    Dl = An(Object.prototype.hasOwnProperty),
    xn = An(RegExp.prototype.test),
    io = Zx(TypeError);
  function An(i) {
    return function (n) {
      n instanceof RegExp && (n.lastIndex = 0);
      for (
        var l = arguments.length, s = new Array(l > 1 ? l - 1 : 0), o = 1;
        o < l;
        o++
      )
        s[o - 1] = arguments[o];
      return eh(i, n, s);
    };
  }
  function Zx(i) {
    return function () {
      for (var n = arguments.length, l = new Array(n), s = 0; s < n; s++)
        l[s] = arguments[s];
      return nh(i, l);
    };
  }
  function Yt(i, n) {
    let l = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : tc;
    W0 && W0(i, null);
    let s = n.length;
    for (; s--; ) {
      let o = n[s];
      if (typeof o == "string") {
        const c = l(o);
        c !== o && (Ix(n) || (n[s] = c), (o = c));
      }
      i[o] = !0;
    }
    return i;
  }
  function Qx(i) {
    for (let n = 0; n < i.length; n++) Dl(i, n) || (i[n] = null);
    return i;
  }
  function qa(i) {
    const n = th(null);
    for (const [l, s] of D1(i))
      Dl(i, l) &&
        (Array.isArray(s)
          ? (n[l] = Qx(s))
          : s && typeof s == "object" && s.constructor === Object
          ? (n[l] = qa(s))
          : (n[l] = s));
    return n;
  }
  function so(i, n) {
    for (; i !== null; ) {
      const s = $x(i, n);
      if (s) {
        if (s.get) return An(s.get);
        if (typeof s.value == "function") return An(s.value);
      }
      i = Gx(i);
    }
    function l() {
      return null;
    }
    return l;
  }
  const ty = Tn([
      "a",
      "abbr",
      "acronym",
      "address",
      "area",
      "article",
      "aside",
      "audio",
      "b",
      "bdi",
      "bdo",
      "big",
      "blink",
      "blockquote",
      "body",
      "br",
      "button",
      "canvas",
      "caption",
      "center",
      "cite",
      "code",
      "col",
      "colgroup",
      "content",
      "data",
      "datalist",
      "dd",
      "decorator",
      "del",
      "details",
      "dfn",
      "dialog",
      "dir",
      "div",
      "dl",
      "dt",
      "element",
      "em",
      "fieldset",
      "figcaption",
      "figure",
      "font",
      "footer",
      "form",
      "h1",
      "h2",
      "h3",
      "h4",
      "h5",
      "h6",
      "head",
      "header",
      "hgroup",
      "hr",
      "html",
      "i",
      "img",
      "input",
      "ins",
      "kbd",
      "label",
      "legend",
      "li",
      "main",
      "map",
      "mark",
      "marquee",
      "menu",
      "menuitem",
      "meter",
      "nav",
      "nobr",
      "ol",
      "optgroup",
      "option",
      "output",
      "p",
      "picture",
      "pre",
      "progress",
      "q",
      "rp",
      "rt",
      "ruby",
      "s",
      "samp",
      "search",
      "section",
      "select",
      "shadow",
      "slot",
      "small",
      "source",
      "spacer",
      "span",
      "strike",
      "strong",
      "style",
      "sub",
      "summary",
      "sup",
      "table",
      "tbody",
      "td",
      "template",
      "textarea",
      "tfoot",
      "th",
      "thead",
      "time",
      "tr",
      "track",
      "tt",
      "u",
      "ul",
      "var",
      "video",
      "wbr",
    ]),
    jd = Tn([
      "svg",
      "a",
      "altglyph",
      "altglyphdef",
      "altglyphitem",
      "animatecolor",
      "animatemotion",
      "animatetransform",
      "circle",
      "clippath",
      "defs",
      "desc",
      "ellipse",
      "enterkeyhint",
      "exportparts",
      "filter",
      "font",
      "g",
      "glyph",
      "glyphref",
      "hkern",
      "image",
      "inputmode",
      "line",
      "lineargradient",
      "marker",
      "mask",
      "metadata",
      "mpath",
      "part",
      "path",
      "pattern",
      "polygon",
      "polyline",
      "radialgradient",
      "rect",
      "stop",
      "style",
      "switch",
      "symbol",
      "text",
      "textpath",
      "title",
      "tref",
      "tspan",
      "view",
      "vkern",
    ]),
    Dd = Tn([
      "feBlend",
      "feColorMatrix",
      "feComponentTransfer",
      "feComposite",
      "feConvolveMatrix",
      "feDiffuseLighting",
      "feDisplacementMap",
      "feDistantLight",
      "feDropShadow",
      "feFlood",
      "feFuncA",
      "feFuncB",
      "feFuncG",
      "feFuncR",
      "feGaussianBlur",
      "feImage",
      "feMerge",
      "feMergeNode",
      "feMorphology",
      "feOffset",
      "fePointLight",
      "feSpecularLighting",
      "feSpotLight",
      "feTile",
      "feTurbulence",
    ]),
    Jx = Tn([
      "animate",
      "color-profile",
      "cursor",
      "discard",
      "font-face",
      "font-face-format",
      "font-face-name",
      "font-face-src",
      "font-face-uri",
      "foreignobject",
      "hatch",
      "hatchpath",
      "mesh",
      "meshgradient",
      "meshpatch",
      "meshrow",
      "missing-glyph",
      "script",
      "set",
      "solidcolor",
      "unknown",
      "use",
    ]),
    Md = Tn([
      "math",
      "menclose",
      "merror",
      "mfenced",
      "mfrac",
      "mglyph",
      "mi",
      "mlabeledtr",
      "mmultiscripts",
      "mn",
      "mo",
      "mover",
      "mpadded",
      "mphantom",
      "mroot",
      "mrow",
      "ms",
      "mspace",
      "msqrt",
      "mstyle",
      "msub",
      "msup",
      "msubsup",
      "mtable",
      "mtd",
      "mtext",
      "mtr",
      "munder",
      "munderover",
      "mprescripts",
    ]),
    Px = Tn([
      "maction",
      "maligngroup",
      "malignmark",
      "mlongdiv",
      "mscarries",
      "mscarry",
      "msgroup",
      "mstack",
      "msline",
      "msrow",
      "semantics",
      "annotation",
      "annotation-xml",
      "mprescripts",
      "none",
    ]),
    ey = Tn(["#text"]),
    ny = Tn([
      "accept",
      "action",
      "align",
      "alt",
      "autocapitalize",
      "autocomplete",
      "autopictureinpicture",
      "autoplay",
      "background",
      "bgcolor",
      "border",
      "capture",
      "cellpadding",
      "cellspacing",
      "checked",
      "cite",
      "class",
      "clear",
      "color",
      "cols",
      "colspan",
      "controls",
      "controlslist",
      "coords",
      "crossorigin",
      "datetime",
      "decoding",
      "default",
      "dir",
      "disabled",
      "disablepictureinpicture",
      "disableremoteplayback",
      "download",
      "draggable",
      "enctype",
      "enterkeyhint",
      "exportparts",
      "face",
      "for",
      "headers",
      "height",
      "hidden",
      "high",
      "href",
      "hreflang",
      "id",
      "inert",
      "inputmode",
      "integrity",
      "ismap",
      "kind",
      "label",
      "lang",
      "list",
      "loading",
      "loop",
      "low",
      "max",
      "maxlength",
      "media",
      "method",
      "min",
      "minlength",
      "multiple",
      "muted",
      "name",
      "nonce",
      "noshade",
      "novalidate",
      "nowrap",
      "open",
      "optimum",
      "part",
      "pattern",
      "placeholder",
      "playsinline",
      "popover",
      "popovertarget",
      "popovertargetaction",
      "poster",
      "preload",
      "pubdate",
      "radiogroup",
      "readonly",
      "rel",
      "required",
      "rev",
      "reversed",
      "role",
      "rows",
      "rowspan",
      "spellcheck",
      "scope",
      "selected",
      "shape",
      "size",
      "sizes",
      "slot",
      "span",
      "srclang",
      "start",
      "src",
      "srcset",
      "step",
      "style",
      "summary",
      "tabindex",
      "title",
      "translate",
      "type",
      "usemap",
      "valign",
      "value",
      "width",
      "wrap",
      "xmlns",
      "slot",
    ]),
    qd = Tn([
      "accent-height",
      "accumulate",
      "additive",
      "alignment-baseline",
      "amplitude",
      "ascent",
      "attributename",
      "attributetype",
      "azimuth",
      "basefrequency",
      "baseline-shift",
      "begin",
      "bias",
      "by",
      "class",
      "clip",
      "clippathunits",
      "clip-path",
      "clip-rule",
      "color",
      "color-interpolation",
      "color-interpolation-filters",
      "color-profile",
      "color-rendering",
      "cx",
      "cy",
      "d",
      "dx",
      "dy",
      "diffuseconstant",
      "direction",
      "display",
      "divisor",
      "dur",
      "edgemode",
      "elevation",
      "end",
      "exponent",
      "fill",
      "fill-opacity",
      "fill-rule",
      "filter",
      "filterunits",
      "flood-color",
      "flood-opacity",
      "font-family",
      "font-size",
      "font-size-adjust",
      "font-stretch",
      "font-style",
      "font-variant",
      "font-weight",
      "fx",
      "fy",
      "g1",
      "g2",
      "glyph-name",
      "glyphref",
      "gradientunits",
      "gradienttransform",
      "height",
      "href",
      "id",
      "image-rendering",
      "in",
      "in2",
      "intercept",
      "k",
      "k1",
      "k2",
      "k3",
      "k4",
      "kerning",
      "keypoints",
      "keysplines",
      "keytimes",
      "lang",
      "lengthadjust",
      "letter-spacing",
      "kernelmatrix",
      "kernelunitlength",
      "lighting-color",
      "local",
      "marker-end",
      "marker-mid",
      "marker-start",
      "markerheight",
      "markerunits",
      "markerwidth",
      "maskcontentunits",
      "maskunits",
      "max",
      "mask",
      "mask-type",
      "media",
      "method",
      "mode",
      "min",
      "name",
      "numoctaves",
      "offset",
      "operator",
      "opacity",
      "order",
      "orient",
      "orientation",
      "origin",
      "overflow",
      "paint-order",
      "path",
      "pathlength",
      "patterncontentunits",
      "patterntransform",
      "patternunits",
      "points",
      "preservealpha",
      "preserveaspectratio",
      "primitiveunits",
      "r",
      "rx",
      "ry",
      "radius",
      "refx",
      "refy",
      "repeatcount",
      "repeatdur",
      "restart",
      "result",
      "rotate",
      "scale",
      "seed",
      "shape-rendering",
      "slope",
      "specularconstant",
      "specularexponent",
      "spreadmethod",
      "startoffset",
      "stddeviation",
      "stitchtiles",
      "stop-color",
      "stop-opacity",
      "stroke-dasharray",
      "stroke-dashoffset",
      "stroke-linecap",
      "stroke-linejoin",
      "stroke-miterlimit",
      "stroke-opacity",
      "stroke",
      "stroke-width",
      "style",
      "surfacescale",
      "systemlanguage",
      "tabindex",
      "tablevalues",
      "targetx",
      "targety",
      "transform",
      "transform-origin",
      "text-anchor",
      "text-decoration",
      "text-rendering",
      "textlength",
      "type",
      "u1",
      "u2",
      "unicode",
      "values",
      "viewbox",
      "visibility",
      "version",
      "vert-adv-y",
      "vert-origin-x",
      "vert-origin-y",
      "width",
      "word-spacing",
      "wrap",
      "writing-mode",
      "xchannelselector",
      "ychannelselector",
      "x",
      "x1",
      "x2",
      "xmlns",
      "y",
      "y1",
      "y2",
      "z",
      "zoomandpan",
    ]),
    ly = Tn([
      "accent",
      "accentunder",
      "align",
      "bevelled",
      "close",
      "columnsalign",
      "columnlines",
      "columnspan",
      "denomalign",
      "depth",
      "dir",
      "display",
      "displaystyle",
      "encoding",
      "fence",
      "frame",
      "height",
      "href",
      "id",
      "largeop",
      "length",
      "linethickness",
      "lspace",
      "lquote",
      "mathbackground",
      "mathcolor",
      "mathsize",
      "mathvariant",
      "maxsize",
      "minsize",
      "movablelimits",
      "notation",
      "numalign",
      "open",
      "rowalign",
      "rowlines",
      "rowspacing",
      "rowspan",
      "rspace",
      "rquote",
      "scriptlevel",
      "scriptminsize",
      "scriptsizemultiplier",
      "selection",
      "separator",
      "separators",
      "stretchy",
      "subscriptshift",
      "supscriptshift",
      "symmetric",
      "voffset",
      "width",
      "xmlns",
    ]),
    Iu = Tn([
      "xlink:href",
      "xml:id",
      "xlink:title",
      "xml:space",
      "xmlns:xlink",
    ]),
    Wx = Nl(/\{\{[\w\W]*|[\w\W]*\}\}/gm),
    Fx = Nl(/<%[\w\W]*|[\w\W]*%>/gm),
    tT = Nl(/\$\{[\w\W]*/gm),
    eT = Nl(/^data-[\-\w.\u00B7-\uFFFF]+$/),
    nT = Nl(/^aria-[\-\w]+$/),
    M1 = Nl(
      /^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i
    ),
    lT = Nl(/^(?:\w+script|data):/i),
    aT = Nl(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g),
    q1 = Nl(/^html$/i),
    iT = Nl(/^[a-z][.\w]*(-[.\w]+)+$/i);
  var ay = Object.freeze({
    __proto__: null,
    ARIA_ATTR: nT,
    ATTR_WHITESPACE: aT,
    CUSTOM_ELEMENT: iT,
    DATA_ATTR: eT,
    DOCTYPE_NAME: q1,
    ERB_EXPR: Fx,
    IS_ALLOWED_URI: M1,
    IS_SCRIPT_OR_DATA: lT,
    MUSTACHE_EXPR: Wx,
    TMPLIT_EXPR: tT,
  });
  const ro = {
      element: 1,
      text: 3,
      progressingInstruction: 7,
      comment: 8,
      document: 9,
    },
    sT = function () {
      return typeof window > "u" ? null : window;
    },
    rT = function (n, l) {
      if (typeof n != "object" || typeof n.createPolicy != "function")
        return null;
      let s = null;
      const o = "data-tt-policy-suffix";
      l && l.hasAttribute(o) && (s = l.getAttribute(o));
      const c = "dompurify" + (s ? "#" + s : "");
      try {
        return n.createPolicy(c, {
          createHTML(d) {
            return d;
          },
          createScriptURL(d) {
            return d;
          },
        });
      } catch {
        return (
          console.warn("TrustedTypes policy " + c + " could not be created."),
          null
        );
      }
    },
    iy = function () {
      return {
        afterSanitizeAttributes: [],
        afterSanitizeElements: [],
        afterSanitizeShadowDOM: [],
        beforeSanitizeAttributes: [],
        beforeSanitizeElements: [],
        beforeSanitizeShadowDOM: [],
        uponSanitizeAttribute: [],
        uponSanitizeElement: [],
        uponSanitizeShadowNode: [],
      };
    };
  function U1() {
    let i =
      arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : sT();
    const n = (pt) => U1(pt);
    if (
      ((n.version = "3.3.0"),
      (n.removed = []),
      !i || !i.document || i.document.nodeType !== ro.document || !i.Element)
    )
      return (n.isSupported = !1), n;
    let { document: l } = i;
    const s = l,
      o = s.currentScript,
      {
        DocumentFragment: c,
        HTMLTemplateElement: d,
        Node: h,
        Element: m,
        NodeFilter: g,
        NamedNodeMap: v = i.NamedNodeMap || i.MozNamedAttrMap,
        HTMLFormElement: T,
        DOMParser: E,
        trustedTypes: N,
      } = i,
      O = m.prototype,
      j = so(O, "cloneNode"),
      A = so(O, "remove"),
      _ = so(O, "nextSibling"),
      B = so(O, "childNodes"),
      V = so(O, "parentNode");
    if (typeof d == "function") {
      const pt = l.createElement("template");
      pt.content && pt.content.ownerDocument && (l = pt.content.ownerDocument);
    }
    let at,
      ct = "";
    const {
        implementation: wt,
        createNodeIterator: lt,
        createDocumentFragment: Rt,
        getElementsByTagName: ot,
      } = l,
      { importNode: At } = s;
    let C = iy();
    n.isSupported =
      typeof D1 == "function" &&
      typeof V == "function" &&
      wt &&
      wt.createHTMLDocument !== void 0;
    const {
      MUSTACHE_EXPR: et,
      ERB_EXPR: k,
      TMPLIT_EXPR: ut,
      DATA_ATTR: rt,
      ARIA_ATTR: R,
      IS_SCRIPT_OR_DATA: $,
      ATTR_WHITESPACE: tt,
      CUSTOM_ELEMENT: ft,
    } = ay;
    let { IS_ALLOWED_URI: st } = ay,
      w = null;
    const H = Yt({}, [...ty, ...jd, ...Dd, ...Md, ...ey]);
    let Z = null;
    const it = Yt({}, [...ny, ...qd, ...ly, ...Iu]);
    let P = Object.seal(
        th(null, {
          tagNameCheck: {
            writable: !0,
            configurable: !1,
            enumerable: !0,
            value: null,
          },
          attributeNameCheck: {
            writable: !0,
            configurable: !1,
            enumerable: !0,
            value: null,
          },
          allowCustomizedBuiltInElements: {
            writable: !0,
            configurable: !1,
            enumerable: !0,
            value: !1,
          },
        })
      ),
      mt = null,
      Tt = null;
    const bt = Object.seal(
      th(null, {
        tagCheck: {
          writable: !0,
          configurable: !1,
          enumerable: !0,
          value: null,
        },
        attributeCheck: {
          writable: !0,
          configurable: !1,
          enumerable: !0,
          value: null,
        },
      })
    );
    let Nt = !0,
      qt = !0,
      Bt = !1,
      Vt = !0,
      kt = !1,
      Ft = !0,
      se = !1,
      Bn = !1,
      Vl = !1,
      kn = !1,
      sl = !1,
      pn = !1,
      rl = !0,
      ca = !1;
    const Ya = "user-content-";
    let re = !0,
      Nn = !1,
      Hn = {},
      We = null;
    const _n = Yt({}, [
      "annotation-xml",
      "audio",
      "colgroup",
      "desc",
      "foreignobject",
      "head",
      "iframe",
      "math",
      "mi",
      "mn",
      "mo",
      "ms",
      "mtext",
      "noembed",
      "noframes",
      "noscript",
      "plaintext",
      "script",
      "style",
      "svg",
      "template",
      "thead",
      "title",
      "video",
      "xmp",
    ]);
    let Xl = null;
    const Qe = Yt({}, ["audio", "video", "img", "source", "image", "track"]);
    let Kl = null;
    const fa = Yt({}, [
        "alt",
        "class",
        "for",
        "id",
        "label",
        "name",
        "pattern",
        "placeholder",
        "role",
        "summary",
        "title",
        "value",
        "style",
        "xmlns",
      ]),
      wn = "http://www.w3.org/1998/Math/MathML",
      Ee = "http://www.w3.org/2000/svg",
      ge = "http://www.w3.org/1999/xhtml";
    let ye = ge,
      ol = !1,
      In = null;
    const gn = Yt({}, [wn, Ee, ge], Ld);
    let rn = Yt({}, ["mi", "mo", "mn", "ms", "mtext"]),
      yn = Yt({}, ["annotation-xml"]);
    const Cn = Yt({}, ["title", "style", "font", "a", "script"]);
    let ke = null;
    const On = ["application/xhtml+xml", "text/html"],
      Gn = "text/html";
    let me = null,
      bn = null;
    const Ln = l.createElement("form"),
      $n = function (q) {
        return q instanceof RegExp || q instanceof Function;
      },
      vn = function () {
        let q =
          arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
        if (!(bn && bn === q)) {
          if (
            ((!q || typeof q != "object") && (q = {}),
            (q = qa(q)),
            (ke =
              On.indexOf(q.PARSER_MEDIA_TYPE) === -1
                ? Gn
                : q.PARSER_MEDIA_TYPE),
            (me = ke === "application/xhtml+xml" ? Ld : tc),
            (w = Dl(q, "ALLOWED_TAGS") ? Yt({}, q.ALLOWED_TAGS, me) : H),
            (Z = Dl(q, "ALLOWED_ATTR") ? Yt({}, q.ALLOWED_ATTR, me) : it),
            (In = Dl(q, "ALLOWED_NAMESPACES")
              ? Yt({}, q.ALLOWED_NAMESPACES, Ld)
              : gn),
            (Kl = Dl(q, "ADD_URI_SAFE_ATTR")
              ? Yt(qa(fa), q.ADD_URI_SAFE_ATTR, me)
              : fa),
            (Xl = Dl(q, "ADD_DATA_URI_TAGS")
              ? Yt(qa(Qe), q.ADD_DATA_URI_TAGS, me)
              : Qe),
            (We = Dl(q, "FORBID_CONTENTS")
              ? Yt({}, q.FORBID_CONTENTS, me)
              : _n),
            (mt = Dl(q, "FORBID_TAGS") ? Yt({}, q.FORBID_TAGS, me) : qa({})),
            (Tt = Dl(q, "FORBID_ATTR") ? Yt({}, q.FORBID_ATTR, me) : qa({})),
            (Hn = Dl(q, "USE_PROFILES") ? q.USE_PROFILES : !1),
            (Nt = q.ALLOW_ARIA_ATTR !== !1),
            (qt = q.ALLOW_DATA_ATTR !== !1),
            (Bt = q.ALLOW_UNKNOWN_PROTOCOLS || !1),
            (Vt = q.ALLOW_SELF_CLOSE_IN_ATTR !== !1),
            (kt = q.SAFE_FOR_TEMPLATES || !1),
            (Ft = q.SAFE_FOR_XML !== !1),
            (se = q.WHOLE_DOCUMENT || !1),
            (kn = q.RETURN_DOM || !1),
            (sl = q.RETURN_DOM_FRAGMENT || !1),
            (pn = q.RETURN_TRUSTED_TYPE || !1),
            (Vl = q.FORCE_BODY || !1),
            (rl = q.SANITIZE_DOM !== !1),
            (ca = q.SANITIZE_NAMED_PROPS || !1),
            (re = q.KEEP_CONTENT !== !1),
            (Nn = q.IN_PLACE || !1),
            (st = q.ALLOWED_URI_REGEXP || M1),
            (ye = q.NAMESPACE || ge),
            (rn = q.MATHML_TEXT_INTEGRATION_POINTS || rn),
            (yn = q.HTML_INTEGRATION_POINTS || yn),
            (P = q.CUSTOM_ELEMENT_HANDLING || {}),
            q.CUSTOM_ELEMENT_HANDLING &&
              $n(q.CUSTOM_ELEMENT_HANDLING.tagNameCheck) &&
              (P.tagNameCheck = q.CUSTOM_ELEMENT_HANDLING.tagNameCheck),
            q.CUSTOM_ELEMENT_HANDLING &&
              $n(q.CUSTOM_ELEMENT_HANDLING.attributeNameCheck) &&
              (P.attributeNameCheck =
                q.CUSTOM_ELEMENT_HANDLING.attributeNameCheck),
            q.CUSTOM_ELEMENT_HANDLING &&
              typeof q.CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements ==
                "boolean" &&
              (P.allowCustomizedBuiltInElements =
                q.CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements),
            kt && (qt = !1),
            sl && (kn = !0),
            Hn &&
              ((w = Yt({}, ey)),
              (Z = []),
              Hn.html === !0 && (Yt(w, ty), Yt(Z, ny)),
              Hn.svg === !0 && (Yt(w, jd), Yt(Z, qd), Yt(Z, Iu)),
              Hn.svgFilters === !0 && (Yt(w, Dd), Yt(Z, qd), Yt(Z, Iu)),
              Hn.mathMl === !0 && (Yt(w, Md), Yt(Z, ly), Yt(Z, Iu))),
            q.ADD_TAGS &&
              (typeof q.ADD_TAGS == "function"
                ? (bt.tagCheck = q.ADD_TAGS)
                : (w === H && (w = qa(w)), Yt(w, q.ADD_TAGS, me))),
            q.ADD_ATTR &&
              (typeof q.ADD_ATTR == "function"
                ? (bt.attributeCheck = q.ADD_ATTR)
                : (Z === it && (Z = qa(Z)), Yt(Z, q.ADD_ATTR, me))),
            q.ADD_URI_SAFE_ATTR && Yt(Kl, q.ADD_URI_SAFE_ATTR, me),
            q.FORBID_CONTENTS &&
              (We === _n && (We = qa(We)), Yt(We, q.FORBID_CONTENTS, me)),
            re && (w["#text"] = !0),
            se && Yt(w, ["html", "head", "body"]),
            w.table && (Yt(w, ["tbody"]), delete mt.tbody),
            q.TRUSTED_TYPES_POLICY)
          ) {
            if (typeof q.TRUSTED_TYPES_POLICY.createHTML != "function")
              throw io(
                'TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.'
              );
            if (typeof q.TRUSTED_TYPES_POLICY.createScriptURL != "function")
              throw io(
                'TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.'
              );
            (at = q.TRUSTED_TYPES_POLICY), (ct = at.createHTML(""));
          } else
            at === void 0 && (at = rT(N, o)),
              at !== null && typeof ct == "string" && (ct = at.createHTML(""));
          Tn && Tn(q), (bn = q);
        }
      },
      da = Yt({}, [...jd, ...Dd, ...Jx]),
      ha = Yt({}, [...Md, ...Px]),
      Va = function (q) {
        let nt = V(q);
        (!nt || !nt.tagName) &&
          (nt = { namespaceURI: ye, tagName: "template" });
        const dt = tc(q.tagName),
          Jt = tc(nt.tagName);
        return In[q.namespaceURI]
          ? q.namespaceURI === Ee
            ? nt.namespaceURI === ge
              ? dt === "svg"
              : nt.namespaceURI === wn
              ? dt === "svg" && (Jt === "annotation-xml" || rn[Jt])
              : !!da[dt]
            : q.namespaceURI === wn
            ? nt.namespaceURI === ge
              ? dt === "math"
              : nt.namespaceURI === Ee
              ? dt === "math" && yn[Jt]
              : !!ha[dt]
            : q.namespaceURI === ge
            ? (nt.namespaceURI === Ee && !yn[Jt]) ||
              (nt.namespaceURI === wn && !rn[Jt])
              ? !1
              : !ha[dt] && (Cn[dt] || !da[dt])
            : !!(ke === "application/xhtml+xml" && In[q.namespaceURI])
          : !1;
      },
      He = function (q) {
        lo(n.removed, { element: q });
        try {
          V(q).removeChild(q);
        } catch {
          A(q);
        }
      },
      Fe = function (q, nt) {
        try {
          lo(n.removed, { attribute: nt.getAttributeNode(q), from: nt });
        } catch {
          lo(n.removed, { attribute: null, from: nt });
        }
        if ((nt.removeAttribute(q), q === "is"))
          if (kn || sl)
            try {
              He(nt);
            } catch {}
          else
            try {
              nt.setAttribute(q, "");
            } catch {}
      },
      _e = function (q) {
        let nt = null,
          dt = null;
        if (Vl) q = "<remove></remove>" + q;
        else {
          const Dt = Rd(q, /^[\r\n\t ]+/);
          dt = Dt && Dt[0];
        }
        ke === "application/xhtml+xml" &&
          ye === ge &&
          (q =
            '<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>' +
            q +
            "</body></html>");
        const Jt = at ? at.createHTML(q) : q;
        if (ye === ge)
          try {
            nt = new E().parseFromString(Jt, ke);
          } catch {}
        if (!nt || !nt.documentElement) {
          nt = wt.createDocument(ye, "template", null);
          try {
            nt.documentElement.innerHTML = ol ? ct : Jt;
          } catch {}
        }
        const de = nt.body || nt.documentElement;
        return (
          q &&
            dt &&
            de.insertBefore(l.createTextNode(dt), de.childNodes[0] || null),
          ye === ge
            ? ot.call(nt, se ? "html" : "body")[0]
            : se
            ? nt.documentElement
            : de
        );
      },
      ma = function (q) {
        return lt.call(
          q.ownerDocument || q,
          q,
          g.SHOW_ELEMENT |
            g.SHOW_COMMENT |
            g.SHOW_TEXT |
            g.SHOW_PROCESSING_INSTRUCTION |
            g.SHOW_CDATA_SECTION,
          null
        );
      },
      on = function (q) {
        return (
          q instanceof T &&
          (typeof q.nodeName != "string" ||
            typeof q.textContent != "string" ||
            typeof q.removeChild != "function" ||
            !(q.attributes instanceof v) ||
            typeof q.removeAttribute != "function" ||
            typeof q.setAttribute != "function" ||
            typeof q.namespaceURI != "string" ||
            typeof q.insertBefore != "function" ||
            typeof q.hasChildNodes != "function")
        );
      },
      xe = function (q) {
        return typeof h == "function" && q instanceof h;
      };
    function oe(pt, q, nt) {
      Hu(pt, (dt) => {
        dt.call(n, q, nt, bn);
      });
    }
    const Yn = function (q) {
        let nt = null;
        if ((oe(C.beforeSanitizeElements, q, null), on(q))) return He(q), !0;
        const dt = me(q.nodeName);
        if (
          (oe(C.uponSanitizeElement, q, { tagName: dt, allowedTags: w }),
          (Ft &&
            q.hasChildNodes() &&
            !xe(q.firstElementChild) &&
            xn(/<[/\w!]/g, q.innerHTML) &&
            xn(/<[/\w!]/g, q.textContent)) ||
            q.nodeType === ro.progressingInstruction ||
            (Ft && q.nodeType === ro.comment && xn(/<[/\w]/g, q.data)))
        )
          return He(q), !0;
        if (
          !(bt.tagCheck instanceof Function && bt.tagCheck(dt)) &&
          (!w[dt] || mt[dt])
        ) {
          if (
            !mt[dt] &&
            Xa(dt) &&
            ((P.tagNameCheck instanceof RegExp && xn(P.tagNameCheck, dt)) ||
              (P.tagNameCheck instanceof Function && P.tagNameCheck(dt)))
          )
            return !1;
          if (re && !We[dt]) {
            const Jt = V(q) || q.parentNode,
              de = B(q) || q.childNodes;
            if (de && Jt) {
              const Dt = de.length;
              for (let je = Dt - 1; je >= 0; --je) {
                const Ie = j(de[je], !0);
                (Ie.__removalCount = (q.__removalCount || 0) + 1),
                  Jt.insertBefore(Ie, _(q));
              }
            }
          }
          return He(q), !0;
        }
        return (q instanceof m && !Va(q)) ||
          ((dt === "noscript" || dt === "noembed" || dt === "noframes") &&
            xn(/<\/no(script|embed|frames)/i, q.innerHTML))
          ? (He(q), !0)
          : (kt &&
              q.nodeType === ro.text &&
              ((nt = q.textContent),
              Hu([et, k, ut], (Jt) => {
                nt = ao(nt, Jt, " ");
              }),
              q.textContent !== nt &&
                (lo(n.removed, { element: q.cloneNode() }),
                (q.textContent = nt))),
            oe(C.afterSanitizeElements, q, null),
            !1);
      },
      we = function (q, nt, dt) {
        if (rl && (nt === "id" || nt === "name") && (dt in l || dt in Ln))
          return !1;
        if (!(qt && !Tt[nt] && xn(rt, nt))) {
          if (!(Nt && xn(R, nt))) {
            if (
              !(
                bt.attributeCheck instanceof Function &&
                bt.attributeCheck(nt, q)
              )
            ) {
              if (!Z[nt] || Tt[nt]) {
                if (
                  !(
                    (Xa(q) &&
                      ((P.tagNameCheck instanceof RegExp &&
                        xn(P.tagNameCheck, q)) ||
                        (P.tagNameCheck instanceof Function &&
                          P.tagNameCheck(q))) &&
                      ((P.attributeNameCheck instanceof RegExp &&
                        xn(P.attributeNameCheck, nt)) ||
                        (P.attributeNameCheck instanceof Function &&
                          P.attributeNameCheck(nt, q)))) ||
                    (nt === "is" &&
                      P.allowCustomizedBuiltInElements &&
                      ((P.tagNameCheck instanceof RegExp &&
                        xn(P.tagNameCheck, dt)) ||
                        (P.tagNameCheck instanceof Function &&
                          P.tagNameCheck(dt))))
                  )
                )
                  return !1;
              } else if (!Kl[nt]) {
                if (!xn(st, ao(dt, tt, ""))) {
                  if (
                    !(
                      (nt === "src" || nt === "xlink:href" || nt === "href") &&
                      q !== "script" &&
                      Xx(dt, "data:") === 0 &&
                      Xl[q]
                    )
                  ) {
                    if (!(Bt && !xn($, ao(dt, tt, "")))) {
                      if (dt) return !1;
                    }
                  }
                }
              }
            }
          }
        }
        return !0;
      },
      Xa = function (q) {
        return q !== "annotation-xml" && Rd(q, ft);
      },
      Ka = function (q) {
        oe(C.beforeSanitizeAttributes, q, null);
        const { attributes: nt } = q;
        if (!nt || on(q)) return;
        const dt = {
          attrName: "",
          attrValue: "",
          keepAttr: !0,
          allowedAttributes: Z,
          forceKeepAttr: void 0,
        };
        let Jt = nt.length;
        for (; Jt--; ) {
          const de = nt[Jt],
            { name: Dt, namespaceURI: je, value: Ie } = de,
            Ge = me(Dt),
            tn = Ie;
          let le = Dt === "value" ? tn : Kx(tn);
          if (
            ((dt.attrName = Ge),
            (dt.attrValue = le),
            (dt.keepAttr = !0),
            (dt.forceKeepAttr = void 0),
            oe(C.uponSanitizeAttribute, q, dt),
            (le = dt.attrValue),
            ca && (Ge === "id" || Ge === "name") && (Fe(Dt, q), (le = Ya + le)),
            Ft && xn(/((--!?|])>)|<\/(style|title|textarea)/i, le))
          ) {
            Fe(Dt, q);
            continue;
          }
          if (Ge === "attributename" && Rd(le, "href")) {
            Fe(Dt, q);
            continue;
          }
          if (dt.forceKeepAttr) continue;
          if (!dt.keepAttr) {
            Fe(Dt, q);
            continue;
          }
          if (!Vt && xn(/\/>/i, le)) {
            Fe(Dt, q);
            continue;
          }
          kt &&
            Hu([et, k, ut], (pa) => {
              le = ao(le, pa, " ");
            });
          const _l = me(q.nodeName);
          if (!we(_l, Ge, le)) {
            Fe(Dt, q);
            continue;
          }
          if (
            at &&
            typeof N == "object" &&
            typeof N.getAttributeType == "function" &&
            !je
          )
            switch (N.getAttributeType(_l, Ge)) {
              case "TrustedHTML": {
                le = at.createHTML(le);
                break;
              }
              case "TrustedScriptURL": {
                le = at.createScriptURL(le);
                break;
              }
            }
          if (le !== tn)
            try {
              je ? q.setAttributeNS(je, Dt, le) : q.setAttribute(Dt, le),
                on(q) ? He(q) : F0(n.removed);
            } catch {
              Fe(Dt, q);
            }
        }
        oe(C.afterSanitizeAttributes, q, null);
      },
      Za = function pt(q) {
        let nt = null;
        const dt = ma(q);
        for (oe(C.beforeSanitizeShadowDOM, q, null); (nt = dt.nextNode()); )
          oe(C.uponSanitizeShadowNode, nt, null),
            Yn(nt),
            Ka(nt),
            nt.content instanceof c && pt(nt.content);
        oe(C.afterSanitizeShadowDOM, q, null);
      };
    return (
      (n.sanitize = function (pt) {
        let q =
            arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {},
          nt = null,
          dt = null,
          Jt = null,
          de = null;
        if (
          ((ol = !pt), ol && (pt = "<!-->"), typeof pt != "string" && !xe(pt))
        )
          if (typeof pt.toString == "function") {
            if (((pt = pt.toString()), typeof pt != "string"))
              throw io("dirty is not a string, aborting");
          } else throw io("toString is not a function");
        if (!n.isSupported) return pt;
        if (
          (Bn || vn(q),
          (n.removed = []),
          typeof pt == "string" && (Nn = !1),
          Nn)
        ) {
          if (pt.nodeName) {
            const Ie = me(pt.nodeName);
            if (!w[Ie] || mt[Ie])
              throw io(
                "root node is forbidden and cannot be sanitized in-place"
              );
          }
        } else if (pt instanceof h)
          (nt = _e("<!---->")),
            (dt = nt.ownerDocument.importNode(pt, !0)),
            (dt.nodeType === ro.element && dt.nodeName === "BODY") ||
            dt.nodeName === "HTML"
              ? (nt = dt)
              : nt.appendChild(dt);
        else {
          if (!kn && !kt && !se && pt.indexOf("<") === -1)
            return at && pn ? at.createHTML(pt) : pt;
          if (((nt = _e(pt)), !nt)) return kn ? null : pn ? ct : "";
        }
        nt && Vl && He(nt.firstChild);
        const Dt = ma(Nn ? pt : nt);
        for (; (Jt = Dt.nextNode()); )
          Yn(Jt), Ka(Jt), Jt.content instanceof c && Za(Jt.content);
        if (Nn) return pt;
        if (kn) {
          if (sl)
            for (de = Rt.call(nt.ownerDocument); nt.firstChild; )
              de.appendChild(nt.firstChild);
          else de = nt;
          return (
            (Z.shadowroot || Z.shadowrootmode) && (de = At.call(s, de, !0)), de
          );
        }
        let je = se ? nt.outerHTML : nt.innerHTML;
        return (
          se &&
            w["!doctype"] &&
            nt.ownerDocument &&
            nt.ownerDocument.doctype &&
            nt.ownerDocument.doctype.name &&
            xn(q1, nt.ownerDocument.doctype.name) &&
            (je =
              "<!DOCTYPE " +
              nt.ownerDocument.doctype.name +
              `>
` +
              je),
          kt &&
            Hu([et, k, ut], (Ie) => {
              je = ao(je, Ie, " ");
            }),
          at && pn ? at.createHTML(je) : je
        );
      }),
      (n.setConfig = function () {
        let pt =
          arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
        vn(pt), (Bn = !0);
      }),
      (n.clearConfig = function () {
        (bn = null), (Bn = !1);
      }),
      (n.isValidAttribute = function (pt, q, nt) {
        bn || vn({});
        const dt = me(pt),
          Jt = me(q);
        return we(dt, Jt, nt);
      }),
      (n.addHook = function (pt, q) {
        typeof q == "function" && lo(C[pt], q);
      }),
      (n.removeHook = function (pt, q) {
        if (q !== void 0) {
          const nt = Yx(C[pt], q);
          return nt === -1 ? void 0 : Vx(C[pt], nt, 1)[0];
        }
        return F0(C[pt]);
      }),
      (n.removeHooks = function (pt) {
        C[pt] = [];
      }),
      (n.removeAllHooks = function () {
        C = iy();
      }),
      n
    );
  }
  var z1 = U1();
  function oT() {
    const [i, n] = M.useState([]),
      [l, s] = M.useState(!0);
    console.log(i),
      M.useEffect(() => {
        o();
      }, []);
    const o = async () => {
      try {
        const c = await kx();
        n(c.documents);
      } catch (c) {
        console.error(c);
      } finally {
        s(!1);
      }
    };
    return l
      ? b.jsx("div", { children: "Loading blogs..." })
      : b.jsxs("div", {
          className: "",
          children: [
            b.jsxs("div", {
              className: "hed",
              children: [
                b.jsx("h1", {
                  className: "text-4xl font-bold",
                  children: "Field Note Posts",
                }),
                b.jsx(xl, {
                  to: "/blogs/create",
                  className: "hedbut",
                  children: "+ New Field Note",
                }),
                b.jsx(xl, {
                  to: "/tags/blog",
                  className: "hedbut",
                  children: "+ Tag Field Note",
                }),
              ],
            }),
            b.jsx("div", {
              className: "blog-grid",
              children: i.map((c) =>
                b.jsxs(
                  xl,
                  {
                    to: `/blogs/${c.$id}`,
                    className: "blog-card",
                    children: [
                      b.jsx("img", {
                        src: c.image,
                        alt: c.title,
                        className: "blog-imagee",
                      }),
                      b.jsxs("div", {
                        className: "blog-contentt",
                        children: [
                          b.jsx("div", {
                            className: "blog-numberr",
                            children: c.number,
                          }),
                          b.jsx("h2", {
                            className: "blog-titlee",
                            children: c.title,
                          }),
                          b.jsx("p", {
                            className: "blog-descriptionn",
                            children: c.description,
                          }),
                          b.jsx("div", {
                            className: "blog-tagss",
                            children: JSON.parse(c.tags || "[]").map((d, h) =>
                              b.jsx(
                                "span",
                                { className: "blog-tagg", children: d },
                                h
                              )
                            ),
                          }),
                          b.jsxs("div", {
                            className: "blog-footer",
                            children: [
                              "By ",
                              c.author,
                              " •",
                              " ",
                              new Date(c.$createdAt).toLocaleDateString(),
                            ],
                          }),
                        ],
                      }),
                    ],
                  },
                  c.$id
                )
              ),
            }),
          ],
        });
  }
  var B1 =
      typeof global == "object" && global && global.Object === Object && global,
    uT = typeof self == "object" && self && self.Object === Object && self,
    ua = B1 || uT || Function("return this")(),
    Mi = ua.Symbol,
    k1 = Object.prototype,
    cT = k1.hasOwnProperty,
    fT = k1.toString,
    oo = Mi ? Mi.toStringTag : void 0;
  function dT(i) {
    var n = cT.call(i, oo),
      l = i[oo];
    try {
      i[oo] = void 0;
      var s = !0;
    } catch {}
    var o = fT.call(i);
    return s && (n ? (i[oo] = l) : delete i[oo]), o;
  }
  var hT = Object.prototype,
    mT = hT.toString;
  function pT(i) {
    return mT.call(i);
  }
  var gT = "[object Null]",
    yT = "[object Undefined]",
    sy = Mi ? Mi.toStringTag : void 0;
  function dr(i) {
    return i == null
      ? i === void 0
        ? yT
        : gT
      : sy && sy in Object(i)
      ? dT(i)
      : pT(i);
  }
  function ka(i) {
    return i != null && typeof i == "object";
  }
  var ls = Array.isArray;
  function Ui(i) {
    var n = typeof i;
    return i != null && (n == "object" || n == "function");
  }
  function H1(i) {
    return i;
  }
  var bT = "[object AsyncFunction]",
    vT = "[object Function]",
    ST = "[object GeneratorFunction]",
    ET = "[object Proxy]";
  function zh(i) {
    if (!Ui(i)) return !1;
    var n = dr(i);
    return n == vT || n == ST || n == bT || n == ET;
  }
  var Ud = ua["__core-js_shared__"],
    ry = (function () {
      var i = /[^.]+$/.exec((Ud && Ud.keys && Ud.keys.IE_PROTO) || "");
      return i ? "Symbol(src)_1." + i : "";
    })();
  function xT(i) {
    return !!ry && ry in i;
  }
  var TT = Function.prototype,
    AT = TT.toString;
  function rs(i) {
    if (i != null) {
      try {
        return AT.call(i);
      } catch {}
      try {
        return i + "";
      } catch {}
    }
    return "";
  }
  var NT = /[\\^$.*+?()[\]{}|]/g,
    _T = /^\[object .+?Constructor\]$/,
    wT = Function.prototype,
    CT = Object.prototype,
    OT = wT.toString,
    LT = CT.hasOwnProperty,
    RT = RegExp(
      "^" +
        OT.call(LT)
          .replace(NT, "\\$&")
          .replace(
            /hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g,
            "$1.*?"
          ) +
        "$"
    );
  function jT(i) {
    if (!Ui(i) || xT(i)) return !1;
    var n = zh(i) ? RT : _T;
    return n.test(rs(i));
  }
  function DT(i, n) {
    return i == null ? void 0 : i[n];
  }
  function os(i, n) {
    var l = DT(i, n);
    return jT(l) ? l : void 0;
  }
  var lh = os(ua, "WeakMap"),
    oy = Object.create,
    MT = (function () {
      function i() {}
      return function (n) {
        if (!Ui(n)) return {};
        if (oy) return oy(n);
        i.prototype = n;
        var l = new i();
        return (i.prototype = void 0), l;
      };
    })();
  function qT(i, n, l) {
    switch (l.length) {
      case 0:
        return i.call(n);
      case 1:
        return i.call(n, l[0]);
      case 2:
        return i.call(n, l[0], l[1]);
      case 3:
        return i.call(n, l[0], l[1], l[2]);
    }
    return i.apply(n, l);
  }
  function UT(i, n) {
    var l = -1,
      s = i.length;
    for (n || (n = Array(s)); ++l < s; ) n[l] = i[l];
    return n;
  }
  var zT = 800,
    BT = 16,
    kT = Date.now;
  function HT(i) {
    var n = 0,
      l = 0;
    return function () {
      var s = kT(),
        o = BT - (s - l);
      if (((l = s), o > 0)) {
        if (++n >= zT) return arguments[0];
      } else n = 0;
      return i.apply(void 0, arguments);
    };
  }
  function IT(i) {
    return function () {
      return i;
    };
  }
  var rc = (function () {
      try {
        var i = os(Object, "defineProperty");
        return i({}, "", {}), i;
      } catch {}
    })(),
    GT = rc
      ? function (i, n) {
          return rc(i, "toString", {
            configurable: !0,
            enumerable: !1,
            value: IT(n),
            writable: !0,
          });
        }
      : H1,
    $T = HT(GT);
  function YT(i, n) {
    for (
      var l = -1, s = i == null ? 0 : i.length;
      ++l < s && n(i[l], l, i) !== !1;

    );
    return i;
  }
  var VT = 9007199254740991,
    XT = /^(?:0|[1-9]\d*)$/;
  function I1(i, n) {
    var l = typeof i;
    return (
      (n = n ?? VT),
      !!n &&
        (l == "number" || (l != "symbol" && XT.test(i))) &&
        i > -1 &&
        i % 1 == 0 &&
        i < n
    );
  }
  function Bh(i, n, l) {
    n == "__proto__" && rc
      ? rc(i, n, { configurable: !0, enumerable: !0, value: l, writable: !0 })
      : (i[n] = l);
  }
  function Oo(i, n) {
    return i === n || (i !== i && n !== n);
  }
  var KT = Object.prototype,
    ZT = KT.hasOwnProperty;
  function G1(i, n, l) {
    var s = i[n];
    (!(ZT.call(i, n) && Oo(s, l)) || (l === void 0 && !(n in i))) &&
      Bh(i, n, l);
  }
  function QT(i, n, l, s) {
    var o = !l;
    l || (l = {});
    for (var c = -1, d = n.length; ++c < d; ) {
      var h = n[c],
        m = void 0;
      m === void 0 && (m = i[h]), o ? Bh(l, h, m) : G1(l, h, m);
    }
    return l;
  }
  var uy = Math.max;
  function JT(i, n, l) {
    return (
      (n = uy(n === void 0 ? i.length - 1 : n, 0)),
      function () {
        for (
          var s = arguments, o = -1, c = uy(s.length - n, 0), d = Array(c);
          ++o < c;

        )
          d[o] = s[n + o];
        o = -1;
        for (var h = Array(n + 1); ++o < n; ) h[o] = s[o];
        return (h[n] = l(d)), qT(i, this, h);
      }
    );
  }
  function PT(i, n) {
    return $T(JT(i, n, H1), i + "");
  }
  var WT = 9007199254740991;
  function $1(i) {
    return typeof i == "number" && i > -1 && i % 1 == 0 && i <= WT;
  }
  function mc(i) {
    return i != null && $1(i.length) && !zh(i);
  }
  function FT(i, n, l) {
    if (!Ui(l)) return !1;
    var s = typeof n;
    return (s == "number" ? mc(l) && I1(n, l.length) : s == "string" && n in l)
      ? Oo(l[n], i)
      : !1;
  }
  function tA(i) {
    return PT(function (n, l) {
      var s = -1,
        o = l.length,
        c = o > 1 ? l[o - 1] : void 0,
        d = o > 2 ? l[2] : void 0;
      for (
        c = i.length > 3 && typeof c == "function" ? (o--, c) : void 0,
          d && FT(l[0], l[1], d) && ((c = o < 3 ? void 0 : c), (o = 1)),
          n = Object(n);
        ++s < o;

      ) {
        var h = l[s];
        h && i(n, h, s, c);
      }
      return n;
    });
  }
  var eA = Object.prototype;
  function kh(i) {
    var n = i && i.constructor,
      l = (typeof n == "function" && n.prototype) || eA;
    return i === l;
  }
  function nA(i, n) {
    for (var l = -1, s = Array(i); ++l < i; ) s[l] = n(l);
    return s;
  }
  var lA = "[object Arguments]";
  function cy(i) {
    return ka(i) && dr(i) == lA;
  }
  var Y1 = Object.prototype,
    aA = Y1.hasOwnProperty,
    iA = Y1.propertyIsEnumerable,
    ah = cy(
      (function () {
        return arguments;
      })()
    )
      ? cy
      : function (i) {
          return ka(i) && aA.call(i, "callee") && !iA.call(i, "callee");
        };
  function sA() {
    return !1;
  }
  var V1 = typeof ll == "object" && ll && !ll.nodeType && ll,
    fy = V1 && typeof al == "object" && al && !al.nodeType && al,
    rA = fy && fy.exports === V1,
    dy = rA ? ua.Buffer : void 0,
    oA = dy ? dy.isBuffer : void 0,
    vo = oA || sA,
    uA = "[object Arguments]",
    cA = "[object Array]",
    fA = "[object Boolean]",
    dA = "[object Date]",
    hA = "[object Error]",
    mA = "[object Function]",
    pA = "[object Map]",
    gA = "[object Number]",
    yA = "[object Object]",
    bA = "[object RegExp]",
    vA = "[object Set]",
    SA = "[object String]",
    EA = "[object WeakMap]",
    xA = "[object ArrayBuffer]",
    TA = "[object DataView]",
    AA = "[object Float32Array]",
    NA = "[object Float64Array]",
    _A = "[object Int8Array]",
    wA = "[object Int16Array]",
    CA = "[object Int32Array]",
    OA = "[object Uint8Array]",
    LA = "[object Uint8ClampedArray]",
    RA = "[object Uint16Array]",
    jA = "[object Uint32Array]",
    Se = {};
  Se[AA] =
    Se[NA] =
    Se[_A] =
    Se[wA] =
    Se[CA] =
    Se[OA] =
    Se[LA] =
    Se[RA] =
    Se[jA] =
      !0;
  Se[uA] =
    Se[cA] =
    Se[xA] =
    Se[fA] =
    Se[TA] =
    Se[dA] =
    Se[hA] =
    Se[mA] =
    Se[pA] =
    Se[gA] =
    Se[yA] =
    Se[bA] =
    Se[vA] =
    Se[SA] =
    Se[EA] =
      !1;
  function DA(i) {
    return ka(i) && $1(i.length) && !!Se[dr(i)];
  }
  function Hh(i) {
    return function (n) {
      return i(n);
    };
  }
  var X1 = typeof ll == "object" && ll && !ll.nodeType && ll,
    mo = X1 && typeof al == "object" && al && !al.nodeType && al,
    MA = mo && mo.exports === X1,
    zd = MA && B1.process,
    ar = (function () {
      try {
        var i = mo && mo.require && mo.require("util").types;
        return i || (zd && zd.binding && zd.binding("util"));
      } catch {}
    })(),
    hy = ar && ar.isTypedArray,
    Ih = hy ? Hh(hy) : DA,
    qA = Object.prototype,
    UA = qA.hasOwnProperty;
  function K1(i, n) {
    var l = ls(i),
      s = !l && ah(i),
      o = !l && !s && vo(i),
      c = !l && !s && !o && Ih(i),
      d = l || s || o || c,
      h = d ? nA(i.length, String) : [],
      m = h.length;
    for (var g in i)
      (n || UA.call(i, g)) &&
        !(
          d &&
          (g == "length" ||
            (o && (g == "offset" || g == "parent")) ||
            (c && (g == "buffer" || g == "byteLength" || g == "byteOffset")) ||
            I1(g, m))
        ) &&
        h.push(g);
    return h;
  }
  function Z1(i, n) {
    return function (l) {
      return i(n(l));
    };
  }
  var zA = Z1(Object.keys, Object),
    BA = Object.prototype,
    kA = BA.hasOwnProperty;
  function HA(i) {
    if (!kh(i)) return zA(i);
    var n = [];
    for (var l in Object(i)) kA.call(i, l) && l != "constructor" && n.push(l);
    return n;
  }
  function IA(i) {
    return mc(i) ? K1(i) : HA(i);
  }
  function GA(i) {
    var n = [];
    if (i != null) for (var l in Object(i)) n.push(l);
    return n;
  }
  var $A = Object.prototype,
    YA = $A.hasOwnProperty;
  function VA(i) {
    if (!Ui(i)) return GA(i);
    var n = kh(i),
      l = [];
    for (var s in i) (s == "constructor" && (n || !YA.call(i, s))) || l.push(s);
    return l;
  }
  function Q1(i) {
    return mc(i) ? K1(i, !0) : VA(i);
  }
  var So = os(Object, "create");
  function XA() {
    (this.__data__ = So ? So(null) : {}), (this.size = 0);
  }
  function KA(i) {
    var n = this.has(i) && delete this.__data__[i];
    return (this.size -= n ? 1 : 0), n;
  }
  var ZA = "__lodash_hash_undefined__",
    QA = Object.prototype,
    JA = QA.hasOwnProperty;
  function PA(i) {
    var n = this.__data__;
    if (So) {
      var l = n[i];
      return l === ZA ? void 0 : l;
    }
    return JA.call(n, i) ? n[i] : void 0;
  }
  var WA = Object.prototype,
    FA = WA.hasOwnProperty;
  function tN(i) {
    var n = this.__data__;
    return So ? n[i] !== void 0 : FA.call(n, i);
  }
  var eN = "__lodash_hash_undefined__";
  function nN(i, n) {
    var l = this.__data__;
    return (
      (this.size += this.has(i) ? 0 : 1),
      (l[i] = So && n === void 0 ? eN : n),
      this
    );
  }
  function as(i) {
    var n = -1,
      l = i == null ? 0 : i.length;
    for (this.clear(); ++n < l; ) {
      var s = i[n];
      this.set(s[0], s[1]);
    }
  }
  as.prototype.clear = XA;
  as.prototype.delete = KA;
  as.prototype.get = PA;
  as.prototype.has = tN;
  as.prototype.set = nN;
  function lN() {
    (this.__data__ = []), (this.size = 0);
  }
  function pc(i, n) {
    for (var l = i.length; l--; ) if (Oo(i[l][0], n)) return l;
    return -1;
  }
  var aN = Array.prototype,
    iN = aN.splice;
  function sN(i) {
    var n = this.__data__,
      l = pc(n, i);
    if (l < 0) return !1;
    var s = n.length - 1;
    return l == s ? n.pop() : iN.call(n, l, 1), --this.size, !0;
  }
  function rN(i) {
    var n = this.__data__,
      l = pc(n, i);
    return l < 0 ? void 0 : n[l][1];
  }
  function oN(i) {
    return pc(this.__data__, i) > -1;
  }
  function uN(i, n) {
    var l = this.__data__,
      s = pc(l, i);
    return s < 0 ? (++this.size, l.push([i, n])) : (l[s][1] = n), this;
  }
  function Ga(i) {
    var n = -1,
      l = i == null ? 0 : i.length;
    for (this.clear(); ++n < l; ) {
      var s = i[n];
      this.set(s[0], s[1]);
    }
  }
  Ga.prototype.clear = lN;
  Ga.prototype.delete = sN;
  Ga.prototype.get = rN;
  Ga.prototype.has = oN;
  Ga.prototype.set = uN;
  var Eo = os(ua, "Map");
  function cN() {
    (this.size = 0),
      (this.__data__ = {
        hash: new as(),
        map: new (Eo || Ga)(),
        string: new as(),
      });
  }
  function fN(i) {
    var n = typeof i;
    return n == "string" || n == "number" || n == "symbol" || n == "boolean"
      ? i !== "__proto__"
      : i === null;
  }
  function gc(i, n) {
    var l = i.__data__;
    return fN(n) ? l[typeof n == "string" ? "string" : "hash"] : l.map;
  }
  function dN(i) {
    var n = gc(this, i).delete(i);
    return (this.size -= n ? 1 : 0), n;
  }
  function hN(i) {
    return gc(this, i).get(i);
  }
  function mN(i) {
    return gc(this, i).has(i);
  }
  function pN(i, n) {
    var l = gc(this, i),
      s = l.size;
    return l.set(i, n), (this.size += l.size == s ? 0 : 1), this;
  }
  function us(i) {
    var n = -1,
      l = i == null ? 0 : i.length;
    for (this.clear(); ++n < l; ) {
      var s = i[n];
      this.set(s[0], s[1]);
    }
  }
  us.prototype.clear = cN;
  us.prototype.delete = dN;
  us.prototype.get = hN;
  us.prototype.has = mN;
  us.prototype.set = pN;
  function gN(i, n) {
    for (var l = -1, s = n.length, o = i.length; ++l < s; ) i[o + l] = n[l];
    return i;
  }
  var J1 = Z1(Object.getPrototypeOf, Object),
    yN = "[object Object]",
    bN = Function.prototype,
    vN = Object.prototype,
    P1 = bN.toString,
    SN = vN.hasOwnProperty,
    EN = P1.call(Object);
  function xN(i) {
    if (!ka(i) || dr(i) != yN) return !1;
    var n = J1(i);
    if (n === null) return !0;
    var l = SN.call(n, "constructor") && n.constructor;
    return typeof l == "function" && l instanceof l && P1.call(l) == EN;
  }
  function TN() {
    (this.__data__ = new Ga()), (this.size = 0);
  }
  function AN(i) {
    var n = this.__data__,
      l = n.delete(i);
    return (this.size = n.size), l;
  }
  function NN(i) {
    return this.__data__.get(i);
  }
  function _N(i) {
    return this.__data__.has(i);
  }
  var wN = 200;
  function CN(i, n) {
    var l = this.__data__;
    if (l instanceof Ga) {
      var s = l.__data__;
      if (!Eo || s.length < wN - 1)
        return s.push([i, n]), (this.size = ++l.size), this;
      l = this.__data__ = new us(s);
    }
    return l.set(i, n), (this.size = l.size), this;
  }
  function ia(i) {
    var n = (this.__data__ = new Ga(i));
    this.size = n.size;
  }
  ia.prototype.clear = TN;
  ia.prototype.delete = AN;
  ia.prototype.get = NN;
  ia.prototype.has = _N;
  ia.prototype.set = CN;
  var W1 = typeof ll == "object" && ll && !ll.nodeType && ll,
    my = W1 && typeof al == "object" && al && !al.nodeType && al,
    ON = my && my.exports === W1,
    py = ON ? ua.Buffer : void 0,
    gy = py ? py.allocUnsafe : void 0;
  function F1(i, n) {
    if (n) return i.slice();
    var l = i.length,
      s = gy ? gy(l) : new i.constructor(l);
    return i.copy(s), s;
  }
  function LN(i, n) {
    for (var l = -1, s = i == null ? 0 : i.length, o = 0, c = []; ++l < s; ) {
      var d = i[l];
      n(d, l, i) && (c[o++] = d);
    }
    return c;
  }
  function RN() {
    return [];
  }
  var jN = Object.prototype,
    DN = jN.propertyIsEnumerable,
    yy = Object.getOwnPropertySymbols,
    MN = yy
      ? function (i) {
          return i == null
            ? []
            : ((i = Object(i)),
              LN(yy(i), function (n) {
                return DN.call(i, n);
              }));
        }
      : RN;
  function qN(i, n, l) {
    var s = n(i);
    return ls(i) ? s : gN(s, l(i));
  }
  function ih(i) {
    return qN(i, IA, MN);
  }
  var sh = os(ua, "DataView"),
    rh = os(ua, "Promise"),
    oh = os(ua, "Set"),
    by = "[object Map]",
    UN = "[object Object]",
    vy = "[object Promise]",
    Sy = "[object Set]",
    Ey = "[object WeakMap]",
    xy = "[object DataView]",
    zN = rs(sh),
    BN = rs(Eo),
    kN = rs(rh),
    HN = rs(oh),
    IN = rs(lh),
    ql = dr;
  ((sh && ql(new sh(new ArrayBuffer(1))) != xy) ||
    (Eo && ql(new Eo()) != by) ||
    (rh && ql(rh.resolve()) != vy) ||
    (oh && ql(new oh()) != Sy) ||
    (lh && ql(new lh()) != Ey)) &&
    (ql = function (i) {
      var n = dr(i),
        l = n == UN ? i.constructor : void 0,
        s = l ? rs(l) : "";
      if (s)
        switch (s) {
          case zN:
            return xy;
          case BN:
            return by;
          case kN:
            return vy;
          case HN:
            return Sy;
          case IN:
            return Ey;
        }
      return n;
    });
  var GN = Object.prototype,
    $N = GN.hasOwnProperty;
  function YN(i) {
    var n = i.length,
      l = new i.constructor(n);
    return (
      n &&
        typeof i[0] == "string" &&
        $N.call(i, "index") &&
        ((l.index = i.index), (l.input = i.input)),
      l
    );
  }
  var oc = ua.Uint8Array;
  function Gh(i) {
    var n = new i.constructor(i.byteLength);
    return new oc(n).set(new oc(i)), n;
  }
  function VN(i, n) {
    var l = Gh(i.buffer);
    return new i.constructor(l, i.byteOffset, i.byteLength);
  }
  var XN = /\w*$/;
  function KN(i) {
    var n = new i.constructor(i.source, XN.exec(i));
    return (n.lastIndex = i.lastIndex), n;
  }
  var Ty = Mi ? Mi.prototype : void 0,
    Ay = Ty ? Ty.valueOf : void 0;
  function ZN(i) {
    return Ay ? Object(Ay.call(i)) : {};
  }
  function tb(i, n) {
    var l = n ? Gh(i.buffer) : i.buffer;
    return new i.constructor(l, i.byteOffset, i.length);
  }
  var QN = "[object Boolean]",
    JN = "[object Date]",
    PN = "[object Map]",
    WN = "[object Number]",
    FN = "[object RegExp]",
    t2 = "[object Set]",
    e2 = "[object String]",
    n2 = "[object Symbol]",
    l2 = "[object ArrayBuffer]",
    a2 = "[object DataView]",
    i2 = "[object Float32Array]",
    s2 = "[object Float64Array]",
    r2 = "[object Int8Array]",
    o2 = "[object Int16Array]",
    u2 = "[object Int32Array]",
    c2 = "[object Uint8Array]",
    f2 = "[object Uint8ClampedArray]",
    d2 = "[object Uint16Array]",
    h2 = "[object Uint32Array]";
  function m2(i, n, l) {
    var s = i.constructor;
    switch (n) {
      case l2:
        return Gh(i);
      case QN:
      case JN:
        return new s(+i);
      case a2:
        return VN(i);
      case i2:
      case s2:
      case r2:
      case o2:
      case u2:
      case c2:
      case f2:
      case d2:
      case h2:
        return tb(i, l);
      case PN:
        return new s();
      case WN:
      case e2:
        return new s(i);
      case FN:
        return KN(i);
      case t2:
        return new s();
      case n2:
        return ZN(i);
    }
  }
  function eb(i) {
    return typeof i.constructor == "function" && !kh(i) ? MT(J1(i)) : {};
  }
  var p2 = "[object Map]";
  function g2(i) {
    return ka(i) && ql(i) == p2;
  }
  var Ny = ar && ar.isMap,
    y2 = Ny ? Hh(Ny) : g2,
    b2 = "[object Set]";
  function v2(i) {
    return ka(i) && ql(i) == b2;
  }
  var _y = ar && ar.isSet,
    S2 = _y ? Hh(_y) : v2,
    E2 = 1,
    nb = "[object Arguments]",
    x2 = "[object Array]",
    T2 = "[object Boolean]",
    A2 = "[object Date]",
    N2 = "[object Error]",
    lb = "[object Function]",
    _2 = "[object GeneratorFunction]",
    w2 = "[object Map]",
    C2 = "[object Number]",
    ab = "[object Object]",
    O2 = "[object RegExp]",
    L2 = "[object Set]",
    R2 = "[object String]",
    j2 = "[object Symbol]",
    D2 = "[object WeakMap]",
    M2 = "[object ArrayBuffer]",
    q2 = "[object DataView]",
    U2 = "[object Float32Array]",
    z2 = "[object Float64Array]",
    B2 = "[object Int8Array]",
    k2 = "[object Int16Array]",
    H2 = "[object Int32Array]",
    I2 = "[object Uint8Array]",
    G2 = "[object Uint8ClampedArray]",
    $2 = "[object Uint16Array]",
    Y2 = "[object Uint32Array]",
    pe = {};
  pe[nb] =
    pe[x2] =
    pe[M2] =
    pe[q2] =
    pe[T2] =
    pe[A2] =
    pe[U2] =
    pe[z2] =
    pe[B2] =
    pe[k2] =
    pe[H2] =
    pe[w2] =
    pe[C2] =
    pe[ab] =
    pe[O2] =
    pe[L2] =
    pe[R2] =
    pe[j2] =
    pe[I2] =
    pe[G2] =
    pe[$2] =
    pe[Y2] =
      !0;
  pe[N2] = pe[lb] = pe[D2] = !1;
  function ec(i, n, l, s, o, c) {
    var d,
      h = n & E2;
    if (d !== void 0) return d;
    if (!Ui(i)) return i;
    var m = ls(i);
    if (m) d = YN(i);
    else {
      var g = ql(i),
        v = g == lb || g == _2;
      if (vo(i)) return F1(i, h);
      if (g == ab || g == nb || (v && !o)) d = v ? {} : eb(i);
      else {
        if (!pe[g]) return o ? i : {};
        d = m2(i, g, h);
      }
    }
    c || (c = new ia());
    var T = c.get(i);
    if (T) return T;
    c.set(i, d),
      S2(i)
        ? i.forEach(function (O) {
            d.add(ec(O, n, l, O, i, c));
          })
        : y2(i) &&
          i.forEach(function (O, j) {
            d.set(j, ec(O, n, l, j, i, c));
          });
    var E = ih,
      N = m ? void 0 : E(i);
    return (
      YT(N || i, function (O, j) {
        N && ((j = O), (O = i[j])), G1(d, j, ec(O, n, l, j, i, c));
      }),
      d
    );
  }
  var V2 = 1,
    X2 = 4;
  function er(i) {
    return ec(i, V2 | X2);
  }
  var K2 = "__lodash_hash_undefined__";
  function Z2(i) {
    return this.__data__.set(i, K2), this;
  }
  function Q2(i) {
    return this.__data__.has(i);
  }
  function uc(i) {
    var n = -1,
      l = i == null ? 0 : i.length;
    for (this.__data__ = new us(); ++n < l; ) this.add(i[n]);
  }
  uc.prototype.add = uc.prototype.push = Z2;
  uc.prototype.has = Q2;
  function J2(i, n) {
    for (var l = -1, s = i == null ? 0 : i.length; ++l < s; )
      if (n(i[l], l, i)) return !0;
    return !1;
  }
  function P2(i, n) {
    return i.has(n);
  }
  var W2 = 1,
    F2 = 2;
  function ib(i, n, l, s, o, c) {
    var d = l & W2,
      h = i.length,
      m = n.length;
    if (h != m && !(d && m > h)) return !1;
    var g = c.get(i),
      v = c.get(n);
    if (g && v) return g == n && v == i;
    var T = -1,
      E = !0,
      N = l & F2 ? new uc() : void 0;
    for (c.set(i, n), c.set(n, i); ++T < h; ) {
      var O = i[T],
        j = n[T];
      if (s) var A = d ? s(j, O, T, n, i, c) : s(O, j, T, i, n, c);
      if (A !== void 0) {
        if (A) continue;
        E = !1;
        break;
      }
      if (N) {
        if (
          !J2(n, function (_, B) {
            if (!P2(N, B) && (O === _ || o(O, _, l, s, c))) return N.push(B);
          })
        ) {
          E = !1;
          break;
        }
      } else if (!(O === j || o(O, j, l, s, c))) {
        E = !1;
        break;
      }
    }
    return c.delete(i), c.delete(n), E;
  }
  function t_(i) {
    var n = -1,
      l = Array(i.size);
    return (
      i.forEach(function (s, o) {
        l[++n] = [o, s];
      }),
      l
    );
  }
  function e_(i) {
    var n = -1,
      l = Array(i.size);
    return (
      i.forEach(function (s) {
        l[++n] = s;
      }),
      l
    );
  }
  var n_ = 1,
    l_ = 2,
    a_ = "[object Boolean]",
    i_ = "[object Date]",
    s_ = "[object Error]",
    r_ = "[object Map]",
    o_ = "[object Number]",
    u_ = "[object RegExp]",
    c_ = "[object Set]",
    f_ = "[object String]",
    d_ = "[object Symbol]",
    h_ = "[object ArrayBuffer]",
    m_ = "[object DataView]",
    wy = Mi ? Mi.prototype : void 0,
    Bd = wy ? wy.valueOf : void 0;
  function p_(i, n, l, s, o, c, d) {
    switch (l) {
      case m_:
        if (i.byteLength != n.byteLength || i.byteOffset != n.byteOffset)
          return !1;
        (i = i.buffer), (n = n.buffer);
      case h_:
        return !(i.byteLength != n.byteLength || !c(new oc(i), new oc(n)));
      case a_:
      case i_:
      case o_:
        return Oo(+i, +n);
      case s_:
        return i.name == n.name && i.message == n.message;
      case u_:
      case f_:
        return i == n + "";
      case r_:
        var h = t_;
      case c_:
        var m = s & n_;
        if ((h || (h = e_), i.size != n.size && !m)) return !1;
        var g = d.get(i);
        if (g) return g == n;
        (s |= l_), d.set(i, n);
        var v = ib(h(i), h(n), s, o, c, d);
        return d.delete(i), v;
      case d_:
        if (Bd) return Bd.call(i) == Bd.call(n);
    }
    return !1;
  }
  var g_ = 1,
    y_ = Object.prototype,
    b_ = y_.hasOwnProperty;
  function v_(i, n, l, s, o, c) {
    var d = l & g_,
      h = ih(i),
      m = h.length,
      g = ih(n),
      v = g.length;
    if (m != v && !d) return !1;
    for (var T = m; T--; ) {
      var E = h[T];
      if (!(d ? E in n : b_.call(n, E))) return !1;
    }
    var N = c.get(i),
      O = c.get(n);
    if (N && O) return N == n && O == i;
    var j = !0;
    c.set(i, n), c.set(n, i);
    for (var A = d; ++T < m; ) {
      E = h[T];
      var _ = i[E],
        B = n[E];
      if (s) var V = d ? s(B, _, E, n, i, c) : s(_, B, E, i, n, c);
      if (!(V === void 0 ? _ === B || o(_, B, l, s, c) : V)) {
        j = !1;
        break;
      }
      A || (A = E == "constructor");
    }
    if (j && !A) {
      var at = i.constructor,
        ct = n.constructor;
      at != ct &&
        "constructor" in i &&
        "constructor" in n &&
        !(
          typeof at == "function" &&
          at instanceof at &&
          typeof ct == "function" &&
          ct instanceof ct
        ) &&
        (j = !1);
    }
    return c.delete(i), c.delete(n), j;
  }
  var S_ = 1,
    Cy = "[object Arguments]",
    Oy = "[object Array]",
    Gu = "[object Object]",
    E_ = Object.prototype,
    Ly = E_.hasOwnProperty;
  function x_(i, n, l, s, o, c) {
    var d = ls(i),
      h = ls(n),
      m = d ? Oy : ql(i),
      g = h ? Oy : ql(n);
    (m = m == Cy ? Gu : m), (g = g == Cy ? Gu : g);
    var v = m == Gu,
      T = g == Gu,
      E = m == g;
    if (E && vo(i)) {
      if (!vo(n)) return !1;
      (d = !0), (v = !1);
    }
    if (E && !v)
      return (
        c || (c = new ia()),
        d || Ih(i) ? ib(i, n, l, s, o, c) : p_(i, n, m, l, s, o, c)
      );
    if (!(l & S_)) {
      var N = v && Ly.call(i, "__wrapped__"),
        O = T && Ly.call(n, "__wrapped__");
      if (N || O) {
        var j = N ? i.value() : i,
          A = O ? n.value() : n;
        return c || (c = new ia()), o(j, A, l, s, c);
      }
    }
    return E ? (c || (c = new ia()), v_(i, n, l, s, o, c)) : !1;
  }
  function sb(i, n, l, s, o) {
    return i === n
      ? !0
      : i == null || n == null || (!ka(i) && !ka(n))
      ? i !== i && n !== n
      : x_(i, n, l, s, sb, o);
  }
  function T_(i) {
    return function (n, l, s) {
      for (var o = -1, c = Object(n), d = s(n), h = d.length; h--; ) {
        var m = d[++o];
        if (l(c[m], m, c) === !1) break;
      }
      return n;
    };
  }
  var A_ = T_();
  function uh(i, n, l) {
    ((l !== void 0 && !Oo(i[n], l)) || (l === void 0 && !(n in i))) &&
      Bh(i, n, l);
  }
  function N_(i) {
    return ka(i) && mc(i);
  }
  function ch(i, n) {
    if (!(n === "constructor" && typeof i[n] == "function") && n != "__proto__")
      return i[n];
  }
  function __(i) {
    return QT(i, Q1(i));
  }
  function w_(i, n, l, s, o, c, d) {
    var h = ch(i, l),
      m = ch(n, l),
      g = d.get(m);
    if (g) {
      uh(i, l, g);
      return;
    }
    var v = c ? c(h, m, l + "", i, n, d) : void 0,
      T = v === void 0;
    if (T) {
      var E = ls(m),
        N = !E && vo(m),
        O = !E && !N && Ih(m);
      (v = m),
        E || N || O
          ? ls(h)
            ? (v = h)
            : N_(h)
            ? (v = UT(h))
            : N
            ? ((T = !1), (v = F1(m, !0)))
            : O
            ? ((T = !1), (v = tb(m, !0)))
            : (v = [])
          : xN(m) || ah(m)
          ? ((v = h), ah(h) ? (v = __(h)) : (!Ui(h) || zh(h)) && (v = eb(m)))
          : (T = !1);
    }
    T && (d.set(m, v), o(v, m, s, c, d), d.delete(m)), uh(i, l, v);
  }
  function rb(i, n, l, s, o) {
    i !== n &&
      A_(
        n,
        function (c, d) {
          if ((o || (o = new ia()), Ui(c))) w_(i, n, d, l, rb, s, o);
          else {
            var h = s ? s(ch(i, d), c, d + "", i, n, o) : void 0;
            h === void 0 && (h = c), uh(i, d, h);
          }
        },
        Q1
      );
  }
  function Oi(i, n) {
    return sb(i, n);
  }
  var Di = tA(function (i, n, l) {
      rb(i, n, l);
    }),
    xt = ((i) => (
      (i[(i.TYPE = 3)] = "TYPE"),
      (i[(i.LEVEL = 12)] = "LEVEL"),
      (i[(i.ATTRIBUTE = 13)] = "ATTRIBUTE"),
      (i[(i.BLOT = 14)] = "BLOT"),
      (i[(i.INLINE = 7)] = "INLINE"),
      (i[(i.BLOCK = 11)] = "BLOCK"),
      (i[(i.BLOCK_BLOT = 10)] = "BLOCK_BLOT"),
      (i[(i.INLINE_BLOT = 6)] = "INLINE_BLOT"),
      (i[(i.BLOCK_ATTRIBUTE = 9)] = "BLOCK_ATTRIBUTE"),
      (i[(i.INLINE_ATTRIBUTE = 5)] = "INLINE_ATTRIBUTE"),
      (i[(i.ANY = 15)] = "ANY"),
      i
    ))(xt || {});
  class ra {
    constructor(n, l, s = {}) {
      (this.attrName = n), (this.keyName = l);
      const o = xt.TYPE & xt.ATTRIBUTE;
      (this.scope = s.scope != null ? (s.scope & xt.LEVEL) | o : xt.ATTRIBUTE),
        s.whitelist != null && (this.whitelist = s.whitelist);
    }
    static keys(n) {
      return Array.from(n.attributes).map((l) => l.name);
    }
    add(n, l) {
      return this.canAdd(n, l) ? (n.setAttribute(this.keyName, l), !0) : !1;
    }
    canAdd(n, l) {
      return this.whitelist == null
        ? !0
        : typeof l == "string"
        ? this.whitelist.indexOf(l.replace(/["']/g, "")) > -1
        : this.whitelist.indexOf(l) > -1;
    }
    remove(n) {
      n.removeAttribute(this.keyName);
    }
    value(n) {
      const l = n.getAttribute(this.keyName);
      return this.canAdd(n, l) && l ? l : "";
    }
  }
  class nr extends Error {
    constructor(n) {
      (n = "[Parchment] " + n),
        super(n),
        (this.message = n),
        (this.name = this.constructor.name);
    }
  }
  const ob = class fh {
    constructor() {
      (this.attributes = {}),
        (this.classes = {}),
        (this.tags = {}),
        (this.types = {});
    }
    static find(n, l = !1) {
      if (n == null) return null;
      if (this.blots.has(n)) return this.blots.get(n) || null;
      if (l) {
        let s = null;
        try {
          s = n.parentNode;
        } catch {
          return null;
        }
        return this.find(s, l);
      }
      return null;
    }
    create(n, l, s) {
      const o = this.query(l);
      if (o == null) throw new nr(`Unable to create ${l} blot`);
      const c = o,
        d =
          l instanceof Node || l.nodeType === Node.TEXT_NODE ? l : c.create(s),
        h = new c(n, d, s);
      return fh.blots.set(h.domNode, h), h;
    }
    find(n, l = !1) {
      return fh.find(n, l);
    }
    query(n, l = xt.ANY) {
      let s;
      return (
        typeof n == "string"
          ? (s = this.types[n] || this.attributes[n])
          : n instanceof Text || n.nodeType === Node.TEXT_NODE
          ? (s = this.types.text)
          : typeof n == "number"
          ? n & xt.LEVEL & xt.BLOCK
            ? (s = this.types.block)
            : n & xt.LEVEL & xt.INLINE && (s = this.types.inline)
          : n instanceof Element &&
            ((n.getAttribute("class") || "")
              .split(/\s+/)
              .some((o) => ((s = this.classes[o]), !!s)),
            (s = s || this.tags[n.tagName])),
        s == null
          ? null
          : "scope" in s && l & xt.LEVEL & s.scope && l & xt.TYPE & s.scope
          ? s
          : null
      );
    }
    register(...n) {
      return n.map((l) => {
        const s = "blotName" in l,
          o = "attrName" in l;
        if (!s && !o) throw new nr("Invalid definition");
        if (s && l.blotName === "abstract")
          throw new nr("Cannot register abstract class");
        const c = s ? l.blotName : o ? l.attrName : void 0;
        return (
          (this.types[c] = l),
          o
            ? typeof l.keyName == "string" && (this.attributes[l.keyName] = l)
            : s &&
              (l.className && (this.classes[l.className] = l),
              l.tagName &&
                (Array.isArray(l.tagName)
                  ? (l.tagName = l.tagName.map((d) => d.toUpperCase()))
                  : (l.tagName = l.tagName.toUpperCase()),
                (Array.isArray(l.tagName) ? l.tagName : [l.tagName]).forEach(
                  (d) => {
                    (this.tags[d] == null || l.className == null) &&
                      (this.tags[d] = l);
                  }
                ))),
          l
        );
      });
    }
  };
  ob.blots = new WeakMap();
  let ir = ob;
  function Ry(i, n) {
    return (i.getAttribute("class") || "")
      .split(/\s+/)
      .filter((l) => l.indexOf(`${n}-`) === 0);
  }
  class C_ extends ra {
    static keys(n) {
      return (n.getAttribute("class") || "")
        .split(/\s+/)
        .map((l) => l.split("-").slice(0, -1).join("-"));
    }
    add(n, l) {
      return this.canAdd(n, l)
        ? (this.remove(n), n.classList.add(`${this.keyName}-${l}`), !0)
        : !1;
    }
    remove(n) {
      Ry(n, this.keyName).forEach((l) => {
        n.classList.remove(l);
      }),
        n.classList.length === 0 && n.removeAttribute("class");
    }
    value(n) {
      const l = (Ry(n, this.keyName)[0] || "").slice(this.keyName.length + 1);
      return this.canAdd(n, l) ? l : "";
    }
  }
  const Gl = C_;
  function kd(i) {
    const n = i.split("-"),
      l = n
        .slice(1)
        .map((s) => s[0].toUpperCase() + s.slice(1))
        .join("");
    return n[0] + l;
  }
  class O_ extends ra {
    static keys(n) {
      return (n.getAttribute("style") || "")
        .split(";")
        .map((l) => l.split(":")[0].trim());
    }
    add(n, l) {
      return this.canAdd(n, l) ? ((n.style[kd(this.keyName)] = l), !0) : !1;
    }
    remove(n) {
      (n.style[kd(this.keyName)] = ""),
        n.getAttribute("style") || n.removeAttribute("style");
    }
    value(n) {
      const l = n.style[kd(this.keyName)];
      return this.canAdd(n, l) ? l : "";
    }
  }
  const zi = O_;
  class L_ {
    constructor(n) {
      (this.attributes = {}), (this.domNode = n), this.build();
    }
    attribute(n, l) {
      l
        ? n.add(this.domNode, l) &&
          (n.value(this.domNode) != null
            ? (this.attributes[n.attrName] = n)
            : delete this.attributes[n.attrName])
        : (n.remove(this.domNode), delete this.attributes[n.attrName]);
    }
    build() {
      this.attributes = {};
      const n = ir.find(this.domNode);
      if (n == null) return;
      const l = ra.keys(this.domNode),
        s = Gl.keys(this.domNode),
        o = zi.keys(this.domNode);
      l.concat(s)
        .concat(o)
        .forEach((c) => {
          const d = n.scroll.query(c, xt.ATTRIBUTE);
          d instanceof ra && (this.attributes[d.attrName] = d);
        });
    }
    copy(n) {
      Object.keys(this.attributes).forEach((l) => {
        const s = this.attributes[l].value(this.domNode);
        n.format(l, s);
      });
    }
    move(n) {
      this.copy(n),
        Object.keys(this.attributes).forEach((l) => {
          this.attributes[l].remove(this.domNode);
        }),
        (this.attributes = {});
    }
    values() {
      return Object.keys(this.attributes).reduce(
        (n, l) => ((n[l] = this.attributes[l].value(this.domNode)), n),
        {}
      );
    }
  }
  const yc = L_,
    ub = class {
      constructor(n, l) {
        (this.scroll = n),
          (this.domNode = l),
          ir.blots.set(l, this),
          (this.prev = null),
          (this.next = null);
      }
      static create(n) {
        if (this.tagName == null)
          throw new nr("Blot definition missing tagName");
        let l, s;
        return (
          Array.isArray(this.tagName)
            ? (typeof n == "string"
                ? ((s = n.toUpperCase()),
                  parseInt(s, 10).toString() === s && (s = parseInt(s, 10)))
                : typeof n == "number" && (s = n),
              typeof s == "number"
                ? (l = document.createElement(this.tagName[s - 1]))
                : s && this.tagName.indexOf(s) > -1
                ? (l = document.createElement(s))
                : (l = document.createElement(this.tagName[0])))
            : (l = document.createElement(this.tagName)),
          this.className && l.classList.add(this.className),
          l
        );
      }
      get statics() {
        return this.constructor;
      }
      attach() {}
      clone() {
        const n = this.domNode.cloneNode(!1);
        return this.scroll.create(n);
      }
      detach() {
        this.parent != null && this.parent.removeChild(this),
          ir.blots.delete(this.domNode);
      }
      deleteAt(n, l) {
        this.isolate(n, l).remove();
      }
      formatAt(n, l, s, o) {
        const c = this.isolate(n, l);
        if (this.scroll.query(s, xt.BLOT) != null && o) c.wrap(s, o);
        else if (this.scroll.query(s, xt.ATTRIBUTE) != null) {
          const d = this.scroll.create(this.statics.scope);
          c.wrap(d), d.format(s, o);
        }
      }
      insertAt(n, l, s) {
        const o =
            s == null
              ? this.scroll.create("text", l)
              : this.scroll.create(l, s),
          c = this.split(n);
        this.parent.insertBefore(o, c || void 0);
      }
      isolate(n, l) {
        const s = this.split(n);
        if (s == null) throw new Error("Attempt to isolate at end");
        return s.split(l), s;
      }
      length() {
        return 1;
      }
      offset(n = this.parent) {
        return this.parent == null || this === n
          ? 0
          : this.parent.children.offset(this) + this.parent.offset(n);
      }
      optimize(n) {
        this.statics.requiredContainer &&
          !(this.parent instanceof this.statics.requiredContainer) &&
          this.wrap(this.statics.requiredContainer.blotName);
      }
      remove() {
        this.domNode.parentNode != null &&
          this.domNode.parentNode.removeChild(this.domNode),
          this.detach();
      }
      replaceWith(n, l) {
        const s = typeof n == "string" ? this.scroll.create(n, l) : n;
        return (
          this.parent != null &&
            (this.parent.insertBefore(s, this.next || void 0), this.remove()),
          s
        );
      }
      split(n, l) {
        return n === 0 ? this : this.next;
      }
      update(n, l) {}
      wrap(n, l) {
        const s = typeof n == "string" ? this.scroll.create(n, l) : n;
        if (
          (this.parent != null &&
            this.parent.insertBefore(s, this.next || void 0),
          typeof s.appendChild != "function")
        )
          throw new nr(`Cannot wrap ${n}`);
        return s.appendChild(this), s;
      }
    };
  ub.blotName = "abstract";
  let cb = ub;
  const fb = class extends cb {
    static value(n) {
      return !0;
    }
    index(n, l) {
      return this.domNode === n ||
        this.domNode.compareDocumentPosition(n) &
          Node.DOCUMENT_POSITION_CONTAINED_BY
        ? Math.min(l, 1)
        : -1;
    }
    position(n, l) {
      let s = Array.from(this.parent.domNode.childNodes).indexOf(this.domNode);
      return n > 0 && (s += 1), [this.parent.domNode, s];
    }
    value() {
      return {
        [this.statics.blotName]: this.statics.value(this.domNode) || !0,
      };
    }
  };
  fb.scope = xt.INLINE_BLOT;
  let R_ = fb;
  const hn = R_;
  class j_ {
    constructor() {
      (this.head = null), (this.tail = null), (this.length = 0);
    }
    append(...n) {
      if ((this.insertBefore(n[0], null), n.length > 1)) {
        const l = n.slice(1);
        this.append(...l);
      }
    }
    at(n) {
      const l = this.iterator();
      let s = l();
      for (; s && n > 0; ) (n -= 1), (s = l());
      return s;
    }
    contains(n) {
      const l = this.iterator();
      let s = l();
      for (; s; ) {
        if (s === n) return !0;
        s = l();
      }
      return !1;
    }
    indexOf(n) {
      const l = this.iterator();
      let s = l(),
        o = 0;
      for (; s; ) {
        if (s === n) return o;
        (o += 1), (s = l());
      }
      return -1;
    }
    insertBefore(n, l) {
      n != null &&
        (this.remove(n),
        (n.next = l),
        l != null
          ? ((n.prev = l.prev),
            l.prev != null && (l.prev.next = n),
            (l.prev = n),
            l === this.head && (this.head = n))
          : this.tail != null
          ? ((this.tail.next = n), (n.prev = this.tail), (this.tail = n))
          : ((n.prev = null), (this.head = this.tail = n)),
        (this.length += 1));
    }
    offset(n) {
      let l = 0,
        s = this.head;
      for (; s != null; ) {
        if (s === n) return l;
        (l += s.length()), (s = s.next);
      }
      return -1;
    }
    remove(n) {
      this.contains(n) &&
        (n.prev != null && (n.prev.next = n.next),
        n.next != null && (n.next.prev = n.prev),
        n === this.head && (this.head = n.next),
        n === this.tail && (this.tail = n.prev),
        (this.length -= 1));
    }
    iterator(n = this.head) {
      return () => {
        const l = n;
        return n != null && (n = n.next), l;
      };
    }
    find(n, l = !1) {
      const s = this.iterator();
      let o = s();
      for (; o; ) {
        const c = o.length();
        if (
          n < c ||
          (l && n === c && (o.next == null || o.next.length() !== 0))
        )
          return [o, n];
        (n -= c), (o = s());
      }
      return [null, 0];
    }
    forEach(n) {
      const l = this.iterator();
      let s = l();
      for (; s; ) n(s), (s = l());
    }
    forEachAt(n, l, s) {
      if (l <= 0) return;
      const [o, c] = this.find(n);
      let d = n - c;
      const h = this.iterator(o);
      let m = h();
      for (; m && d < n + l; ) {
        const g = m.length();
        n > d
          ? s(m, n - d, Math.min(l, d + g - n))
          : s(m, 0, Math.min(g, n + l - d)),
          (d += g),
          (m = h());
      }
    }
    map(n) {
      return this.reduce((l, s) => (l.push(n(s)), l), []);
    }
    reduce(n, l) {
      const s = this.iterator();
      let o = s();
      for (; o; ) (l = n(l, o)), (o = s());
      return l;
    }
  }
  function jy(i, n) {
    const l = n.find(i);
    if (l) return l;
    try {
      return n.create(i);
    } catch {
      const s = n.create(xt.INLINE);
      return (
        Array.from(i.childNodes).forEach((o) => {
          s.domNode.appendChild(o);
        }),
        i.parentNode && i.parentNode.replaceChild(s.domNode, i),
        s.attach(),
        s
      );
    }
  }
  const db = class Ci extends cb {
    constructor(n, l) {
      super(n, l), (this.uiNode = null), this.build();
    }
    appendChild(n) {
      this.insertBefore(n);
    }
    attach() {
      super.attach(),
        this.children.forEach((n) => {
          n.attach();
        });
    }
    attachUI(n) {
      this.uiNode != null && this.uiNode.remove(),
        (this.uiNode = n),
        Ci.uiClass && this.uiNode.classList.add(Ci.uiClass),
        this.uiNode.setAttribute("contenteditable", "false"),
        this.domNode.insertBefore(this.uiNode, this.domNode.firstChild);
    }
    build() {
      (this.children = new j_()),
        Array.from(this.domNode.childNodes)
          .filter((n) => n !== this.uiNode)
          .reverse()
          .forEach((n) => {
            try {
              const l = jy(n, this.scroll);
              this.insertBefore(l, this.children.head || void 0);
            } catch (l) {
              if (l instanceof nr) return;
              throw l;
            }
          });
    }
    deleteAt(n, l) {
      if (n === 0 && l === this.length()) return this.remove();
      this.children.forEachAt(n, l, (s, o, c) => {
        s.deleteAt(o, c);
      });
    }
    descendant(n, l = 0) {
      const [s, o] = this.children.find(l);
      return (n.blotName == null && n(s)) ||
        (n.blotName != null && s instanceof n)
        ? [s, o]
        : s instanceof Ci
        ? s.descendant(n, o)
        : [null, -1];
    }
    descendants(n, l = 0, s = Number.MAX_VALUE) {
      let o = [],
        c = s;
      return (
        this.children.forEachAt(l, s, (d, h, m) => {
          ((n.blotName == null && n(d)) ||
            (n.blotName != null && d instanceof n)) &&
            o.push(d),
            d instanceof Ci && (o = o.concat(d.descendants(n, h, c))),
            (c -= m);
        }),
        o
      );
    }
    detach() {
      this.children.forEach((n) => {
        n.detach();
      }),
        super.detach();
    }
    enforceAllowedChildren() {
      let n = !1;
      this.children.forEach((l) => {
        n ||
          this.statics.allowedChildren.some((s) => l instanceof s) ||
          (l.statics.scope === xt.BLOCK_BLOT
            ? (l.next != null && this.splitAfter(l),
              l.prev != null && this.splitAfter(l.prev),
              l.parent.unwrap(),
              (n = !0))
            : l instanceof Ci
            ? l.unwrap()
            : l.remove());
      });
    }
    formatAt(n, l, s, o) {
      this.children.forEachAt(n, l, (c, d, h) => {
        c.formatAt(d, h, s, o);
      });
    }
    insertAt(n, l, s) {
      const [o, c] = this.children.find(n);
      if (o) o.insertAt(c, l, s);
      else {
        const d =
          s == null ? this.scroll.create("text", l) : this.scroll.create(l, s);
        this.appendChild(d);
      }
    }
    insertBefore(n, l) {
      n.parent != null && n.parent.children.remove(n);
      let s = null;
      this.children.insertBefore(n, l || null),
        (n.parent = this),
        l != null && (s = l.domNode),
        (this.domNode.parentNode !== n.domNode ||
          this.domNode.nextSibling !== s) &&
          this.domNode.insertBefore(n.domNode, s),
        n.attach();
    }
    length() {
      return this.children.reduce((n, l) => n + l.length(), 0);
    }
    moveChildren(n, l) {
      this.children.forEach((s) => {
        n.insertBefore(s, l);
      });
    }
    optimize(n) {
      if (
        (super.optimize(n),
        this.enforceAllowedChildren(),
        this.uiNode != null &&
          this.uiNode !== this.domNode.firstChild &&
          this.domNode.insertBefore(this.uiNode, this.domNode.firstChild),
        this.children.length === 0)
      )
        if (this.statics.defaultChild != null) {
          const l = this.scroll.create(this.statics.defaultChild.blotName);
          this.appendChild(l);
        } else this.remove();
    }
    path(n, l = !1) {
      const [s, o] = this.children.find(n, l),
        c = [[this, n]];
      return s instanceof Ci
        ? c.concat(s.path(o, l))
        : (s != null && c.push([s, o]), c);
    }
    removeChild(n) {
      this.children.remove(n);
    }
    replaceWith(n, l) {
      const s = typeof n == "string" ? this.scroll.create(n, l) : n;
      return s instanceof Ci && this.moveChildren(s), super.replaceWith(s);
    }
    split(n, l = !1) {
      if (!l) {
        if (n === 0) return this;
        if (n === this.length()) return this.next;
      }
      const s = this.clone();
      return (
        this.parent && this.parent.insertBefore(s, this.next || void 0),
        this.children.forEachAt(n, this.length(), (o, c, d) => {
          const h = o.split(c, l);
          h != null && s.appendChild(h);
        }),
        s
      );
    }
    splitAfter(n) {
      const l = this.clone();
      for (; n.next != null; ) l.appendChild(n.next);
      return this.parent && this.parent.insertBefore(l, this.next || void 0), l;
    }
    unwrap() {
      this.parent && this.moveChildren(this.parent, this.next || void 0),
        this.remove();
    }
    update(n, l) {
      const s = [],
        o = [];
      n.forEach((c) => {
        c.target === this.domNode &&
          c.type === "childList" &&
          (s.push(...c.addedNodes), o.push(...c.removedNodes));
      }),
        o.forEach((c) => {
          if (
            c.parentNode != null &&
            c.tagName !== "IFRAME" &&
            document.body.compareDocumentPosition(c) &
              Node.DOCUMENT_POSITION_CONTAINED_BY
          )
            return;
          const d = this.scroll.find(c);
          d != null &&
            (d.domNode.parentNode == null ||
              d.domNode.parentNode === this.domNode) &&
            d.detach();
        }),
        s
          .filter((c) => c.parentNode === this.domNode && c !== this.uiNode)
          .sort((c, d) =>
            c === d
              ? 0
              : c.compareDocumentPosition(d) & Node.DOCUMENT_POSITION_FOLLOWING
              ? 1
              : -1
          )
          .forEach((c) => {
            let d = null;
            c.nextSibling != null && (d = this.scroll.find(c.nextSibling));
            const h = jy(c, this.scroll);
            (h.next !== d || h.next == null) &&
              (h.parent != null && h.parent.removeChild(this),
              this.insertBefore(h, d || void 0));
          }),
        this.enforceAllowedChildren();
    }
  };
  db.uiClass = "";
  let D_ = db;
  const zl = D_;
  function M_(i, n) {
    if (Object.keys(i).length !== Object.keys(n).length) return !1;
    for (const l in i) if (i[l] !== n[l]) return !1;
    return !0;
  }
  const Ks = class Zs extends zl {
    static create(n) {
      return super.create(n);
    }
    static formats(n, l) {
      const s = l.query(Zs.blotName);
      if (!(s != null && n.tagName === s.tagName)) {
        if (typeof this.tagName == "string") return !0;
        if (Array.isArray(this.tagName)) return n.tagName.toLowerCase();
      }
    }
    constructor(n, l) {
      super(n, l), (this.attributes = new yc(this.domNode));
    }
    format(n, l) {
      if (n === this.statics.blotName && !l)
        this.children.forEach((s) => {
          s instanceof Zs || (s = s.wrap(Zs.blotName, !0)),
            this.attributes.copy(s);
        }),
          this.unwrap();
      else {
        const s = this.scroll.query(n, xt.INLINE);
        if (s == null) return;
        s instanceof ra
          ? this.attributes.attribute(s, l)
          : l &&
            (n !== this.statics.blotName || this.formats()[n] !== l) &&
            this.replaceWith(n, l);
      }
    }
    formats() {
      const n = this.attributes.values(),
        l = this.statics.formats(this.domNode, this.scroll);
      return l != null && (n[this.statics.blotName] = l), n;
    }
    formatAt(n, l, s, o) {
      this.formats()[s] != null || this.scroll.query(s, xt.ATTRIBUTE)
        ? this.isolate(n, l).format(s, o)
        : super.formatAt(n, l, s, o);
    }
    optimize(n) {
      super.optimize(n);
      const l = this.formats();
      if (Object.keys(l).length === 0) return this.unwrap();
      const s = this.next;
      s instanceof Zs &&
        s.prev === this &&
        M_(l, s.formats()) &&
        (s.moveChildren(this), s.remove());
    }
    replaceWith(n, l) {
      const s = super.replaceWith(n, l);
      return this.attributes.copy(s), s;
    }
    update(n, l) {
      super.update(n, l),
        n.some((s) => s.target === this.domNode && s.type === "attributes") &&
          this.attributes.build();
    }
    wrap(n, l) {
      const s = super.wrap(n, l);
      return s instanceof Zs && this.attributes.move(s), s;
    }
  };
  (Ks.allowedChildren = [Ks, hn]),
    (Ks.blotName = "inline"),
    (Ks.scope = xt.INLINE_BLOT),
    (Ks.tagName = "SPAN");
  let q_ = Ks;
  const $h = q_,
    Qs = class dh extends zl {
      static create(n) {
        return super.create(n);
      }
      static formats(n, l) {
        const s = l.query(dh.blotName);
        if (!(s != null && n.tagName === s.tagName)) {
          if (typeof this.tagName == "string") return !0;
          if (Array.isArray(this.tagName)) return n.tagName.toLowerCase();
        }
      }
      constructor(n, l) {
        super(n, l), (this.attributes = new yc(this.domNode));
      }
      format(n, l) {
        const s = this.scroll.query(n, xt.BLOCK);
        s != null &&
          (s instanceof ra
            ? this.attributes.attribute(s, l)
            : n === this.statics.blotName && !l
            ? this.replaceWith(dh.blotName)
            : l &&
              (n !== this.statics.blotName || this.formats()[n] !== l) &&
              this.replaceWith(n, l));
      }
      formats() {
        const n = this.attributes.values(),
          l = this.statics.formats(this.domNode, this.scroll);
        return l != null && (n[this.statics.blotName] = l), n;
      }
      formatAt(n, l, s, o) {
        this.scroll.query(s, xt.BLOCK) != null
          ? this.format(s, o)
          : super.formatAt(n, l, s, o);
      }
      insertAt(n, l, s) {
        if (s == null || this.scroll.query(l, xt.INLINE) != null)
          super.insertAt(n, l, s);
        else {
          const o = this.split(n);
          if (o != null) {
            const c = this.scroll.create(l, s);
            o.parent.insertBefore(c, o);
          } else throw new Error("Attempt to insertAt after block boundaries");
        }
      }
      replaceWith(n, l) {
        const s = super.replaceWith(n, l);
        return this.attributes.copy(s), s;
      }
      update(n, l) {
        super.update(n, l),
          n.some((s) => s.target === this.domNode && s.type === "attributes") &&
            this.attributes.build();
      }
    };
  (Qs.blotName = "block"),
    (Qs.scope = xt.BLOCK_BLOT),
    (Qs.tagName = "P"),
    (Qs.allowedChildren = [$h, Qs, hn]);
  let U_ = Qs;
  const xo = U_,
    hh = class extends zl {
      checkMerge() {
        return (
          this.next !== null &&
          this.next.statics.blotName === this.statics.blotName
        );
      }
      deleteAt(n, l) {
        super.deleteAt(n, l), this.enforceAllowedChildren();
      }
      formatAt(n, l, s, o) {
        super.formatAt(n, l, s, o), this.enforceAllowedChildren();
      }
      insertAt(n, l, s) {
        super.insertAt(n, l, s), this.enforceAllowedChildren();
      }
      optimize(n) {
        super.optimize(n),
          this.children.length > 0 &&
            this.next != null &&
            this.checkMerge() &&
            (this.next.moveChildren(this), this.next.remove());
      }
    };
  (hh.blotName = "container"), (hh.scope = xt.BLOCK_BLOT);
  let z_ = hh;
  const bc = z_;
  class B_ extends hn {
    static formats(n, l) {}
    format(n, l) {
      super.formatAt(0, this.length(), n, l);
    }
    formatAt(n, l, s, o) {
      n === 0 && l === this.length()
        ? this.format(s, o)
        : super.formatAt(n, l, s, o);
    }
    formats() {
      return this.statics.formats(this.domNode, this.scroll);
    }
  }
  const il = B_,
    k_ = {
      attributes: !0,
      characterData: !0,
      characterDataOldValue: !0,
      childList: !0,
      subtree: !0,
    },
    H_ = 100,
    Js = class extends zl {
      constructor(n, l) {
        super(null, l),
          (this.registry = n),
          (this.scroll = this),
          this.build(),
          (this.observer = new MutationObserver((s) => {
            this.update(s);
          })),
          this.observer.observe(this.domNode, k_),
          this.attach();
      }
      create(n, l) {
        return this.registry.create(this, n, l);
      }
      find(n, l = !1) {
        const s = this.registry.find(n, l);
        return s
          ? s.scroll === this
            ? s
            : l
            ? this.find(s.scroll.domNode.parentNode, !0)
            : null
          : null;
      }
      query(n, l = xt.ANY) {
        return this.registry.query(n, l);
      }
      register(...n) {
        return this.registry.register(...n);
      }
      build() {
        this.scroll != null && super.build();
      }
      detach() {
        super.detach(), this.observer.disconnect();
      }
      deleteAt(n, l) {
        this.update(),
          n === 0 && l === this.length()
            ? this.children.forEach((s) => {
                s.remove();
              })
            : super.deleteAt(n, l);
      }
      formatAt(n, l, s, o) {
        this.update(), super.formatAt(n, l, s, o);
      }
      insertAt(n, l, s) {
        this.update(), super.insertAt(n, l, s);
      }
      optimize(n = [], l = {}) {
        super.optimize(l);
        const s = l.mutationsMap || new WeakMap();
        let o = Array.from(this.observer.takeRecords());
        for (; o.length > 0; ) n.push(o.pop());
        const c = (m, g = !0) => {
            m == null ||
              m === this ||
              (m.domNode.parentNode != null &&
                (s.has(m.domNode) || s.set(m.domNode, []), g && c(m.parent)));
          },
          d = (m) => {
            s.has(m.domNode) &&
              (m instanceof zl && m.children.forEach(d),
              s.delete(m.domNode),
              m.optimize(l));
          };
        let h = n;
        for (let m = 0; h.length > 0; m += 1) {
          if (m >= H_)
            throw new Error("[Parchment] Maximum optimize iterations reached");
          for (
            h.forEach((g) => {
              const v = this.find(g.target, !0);
              v != null &&
                (v.domNode === g.target &&
                  (g.type === "childList"
                    ? (c(this.find(g.previousSibling, !1)),
                      Array.from(g.addedNodes).forEach((T) => {
                        const E = this.find(T, !1);
                        c(E, !1),
                          E instanceof zl &&
                            E.children.forEach((N) => {
                              c(N, !1);
                            });
                      }))
                    : g.type === "attributes" && c(v.prev)),
                c(v));
            }),
              this.children.forEach(d),
              h = Array.from(this.observer.takeRecords()),
              o = h.slice();
            o.length > 0;

          )
            n.push(o.pop());
        }
      }
      update(n, l = {}) {
        n = n || this.observer.takeRecords();
        const s = new WeakMap();
        n
          .map((o) => {
            const c = this.find(o.target, !0);
            return c == null
              ? null
              : s.has(c.domNode)
              ? (s.get(c.domNode).push(o), null)
              : (s.set(c.domNode, [o]), c);
          })
          .forEach((o) => {
            o != null &&
              o !== this &&
              s.has(o.domNode) &&
              o.update(s.get(o.domNode) || [], l);
          }),
          (l.mutationsMap = s),
          s.has(this.domNode) && super.update(s.get(this.domNode), l),
          this.optimize(n, l);
      }
    };
  (Js.blotName = "scroll"),
    (Js.defaultChild = xo),
    (Js.allowedChildren = [xo, bc]),
    (Js.scope = xt.BLOCK_BLOT),
    (Js.tagName = "DIV");
  let I_ = Js;
  const Yh = I_,
    mh = class hb extends hn {
      static create(n) {
        return document.createTextNode(n);
      }
      static value(n) {
        return n.data;
      }
      constructor(n, l) {
        super(n, l), (this.text = this.statics.value(this.domNode));
      }
      deleteAt(n, l) {
        this.domNode.data = this.text =
          this.text.slice(0, n) + this.text.slice(n + l);
      }
      index(n, l) {
        return this.domNode === n ? l : -1;
      }
      insertAt(n, l, s) {
        s == null
          ? ((this.text = this.text.slice(0, n) + l + this.text.slice(n)),
            (this.domNode.data = this.text))
          : super.insertAt(n, l, s);
      }
      length() {
        return this.text.length;
      }
      optimize(n) {
        super.optimize(n),
          (this.text = this.statics.value(this.domNode)),
          this.text.length === 0
            ? this.remove()
            : this.next instanceof hb &&
              this.next.prev === this &&
              (this.insertAt(this.length(), this.next.value()),
              this.next.remove());
      }
      position(n, l = !1) {
        return [this.domNode, n];
      }
      split(n, l = !1) {
        if (!l) {
          if (n === 0) return this;
          if (n === this.length()) return this.next;
        }
        const s = this.scroll.create(this.domNode.splitText(n));
        return (
          this.parent.insertBefore(s, this.next || void 0),
          (this.text = this.statics.value(this.domNode)),
          s
        );
      }
      update(n, l) {
        n.some(
          (s) => s.type === "characterData" && s.target === this.domNode
        ) && (this.text = this.statics.value(this.domNode));
      }
      value() {
        return this.text;
      }
    };
  (mh.blotName = "text"), (mh.scope = xt.INLINE_BLOT);
  let G_ = mh;
  const cc = G_,
    $_ = Object.freeze(
      Object.defineProperty(
        {
          __proto__: null,
          Attributor: ra,
          AttributorStore: yc,
          BlockBlot: xo,
          ClassAttributor: Gl,
          ContainerBlot: bc,
          EmbedBlot: il,
          InlineBlot: $h,
          LeafBlot: hn,
          ParentBlot: zl,
          Registry: ir,
          Scope: xt,
          ScrollBlot: Yh,
          StyleAttributor: zi,
          TextBlot: cc,
        },
        Symbol.toStringTag,
        { value: "Module" }
      )
    );
  var $u = { exports: {} },
    Hd,
    Dy;
  function Y_() {
    if (Dy) return Hd;
    Dy = 1;
    var i = -1,
      n = 1,
      l = 0;
    function s(C, et, k, ut, rt) {
      if (C === et) return C ? [[l, C]] : [];
      if (k != null) {
        var R = ot(C, et, k);
        if (R) return R;
      }
      var $ = h(C, et),
        tt = C.substring(0, $);
      (C = C.substring($)), (et = et.substring($)), ($ = g(C, et));
      var ft = C.substring(C.length - $);
      (C = C.substring(0, C.length - $)), (et = et.substring(0, et.length - $));
      var st = o(C, et);
      return (
        tt && st.unshift([l, tt]),
        ft && st.push([l, ft]),
        B(st, rt),
        ut && T(st),
        st
      );
    }
    function o(C, et) {
      var k;
      if (!C) return [[n, et]];
      if (!et) return [[i, C]];
      var ut = C.length > et.length ? C : et,
        rt = C.length > et.length ? et : C,
        R = ut.indexOf(rt);
      if (R !== -1)
        return (
          (k = [
            [n, ut.substring(0, R)],
            [l, rt],
            [n, ut.substring(R + rt.length)],
          ]),
          C.length > et.length && (k[0][0] = k[2][0] = i),
          k
        );
      if (rt.length === 1)
        return [
          [i, C],
          [n, et],
        ];
      var $ = v(C, et);
      if ($) {
        var tt = $[0],
          ft = $[1],
          st = $[2],
          w = $[3],
          H = $[4],
          Z = s(tt, st),
          it = s(ft, w);
        return Z.concat([[l, H]], it);
      }
      return c(C, et);
    }
    function c(C, et) {
      for (
        var k = C.length,
          ut = et.length,
          rt = Math.ceil((k + ut) / 2),
          R = rt,
          $ = 2 * rt,
          tt = new Array($),
          ft = new Array($),
          st = 0;
        st < $;
        st++
      )
        (tt[st] = -1), (ft[st] = -1);
      (tt[R + 1] = 0), (ft[R + 1] = 0);
      for (
        var w = k - ut, H = w % 2 !== 0, Z = 0, it = 0, P = 0, mt = 0, Tt = 0;
        Tt < rt;
        Tt++
      ) {
        for (var bt = -Tt + Z; bt <= Tt - it; bt += 2) {
          var Nt = R + bt,
            qt;
          bt === -Tt || (bt !== Tt && tt[Nt - 1] < tt[Nt + 1])
            ? (qt = tt[Nt + 1])
            : (qt = tt[Nt - 1] + 1);
          for (
            var Bt = qt - bt;
            qt < k && Bt < ut && C.charAt(qt) === et.charAt(Bt);

          )
            qt++, Bt++;
          if (((tt[Nt] = qt), qt > k)) it += 2;
          else if (Bt > ut) Z += 2;
          else if (H) {
            var Vt = R + w - bt;
            if (Vt >= 0 && Vt < $ && ft[Vt] !== -1) {
              var kt = k - ft[Vt];
              if (qt >= kt) return d(C, et, qt, Bt);
            }
          }
        }
        for (var Ft = -Tt + P; Ft <= Tt - mt; Ft += 2) {
          var Vt = R + Ft,
            kt;
          Ft === -Tt || (Ft !== Tt && ft[Vt - 1] < ft[Vt + 1])
            ? (kt = ft[Vt + 1])
            : (kt = ft[Vt - 1] + 1);
          for (
            var se = kt - Ft;
            kt < k &&
            se < ut &&
            C.charAt(k - kt - 1) === et.charAt(ut - se - 1);

          )
            kt++, se++;
          if (((ft[Vt] = kt), kt > k)) mt += 2;
          else if (se > ut) P += 2;
          else if (!H) {
            var Nt = R + w - Ft;
            if (Nt >= 0 && Nt < $ && tt[Nt] !== -1) {
              var qt = tt[Nt],
                Bt = R + qt - Nt;
              if (((kt = k - kt), qt >= kt)) return d(C, et, qt, Bt);
            }
          }
        }
      }
      return [
        [i, C],
        [n, et],
      ];
    }
    function d(C, et, k, ut) {
      var rt = C.substring(0, k),
        R = et.substring(0, ut),
        $ = C.substring(k),
        tt = et.substring(ut),
        ft = s(rt, R),
        st = s($, tt);
      return ft.concat(st);
    }
    function h(C, et) {
      if (!C || !et || C.charAt(0) !== et.charAt(0)) return 0;
      for (
        var k = 0, ut = Math.min(C.length, et.length), rt = ut, R = 0;
        k < rt;

      )
        C.substring(R, rt) == et.substring(R, rt)
          ? ((k = rt), (R = k))
          : (ut = rt),
          (rt = Math.floor((ut - k) / 2 + k));
      return V(C.charCodeAt(rt - 1)) && rt--, rt;
    }
    function m(C, et) {
      var k = C.length,
        ut = et.length;
      if (k == 0 || ut == 0) return 0;
      k > ut ? (C = C.substring(k - ut)) : k < ut && (et = et.substring(0, k));
      var rt = Math.min(k, ut);
      if (C == et) return rt;
      for (var R = 0, $ = 1; ; ) {
        var tt = C.substring(rt - $),
          ft = et.indexOf(tt);
        if (ft == -1) return R;
        ($ += ft),
          (ft == 0 || C.substring(rt - $) == et.substring(0, $)) &&
            ((R = $), $++);
      }
    }
    function g(C, et) {
      if (!C || !et || C.slice(-1) !== et.slice(-1)) return 0;
      for (
        var k = 0, ut = Math.min(C.length, et.length), rt = ut, R = 0;
        k < rt;

      )
        C.substring(C.length - rt, C.length - R) ==
        et.substring(et.length - rt, et.length - R)
          ? ((k = rt), (R = k))
          : (ut = rt),
          (rt = Math.floor((ut - k) / 2 + k));
      return at(C.charCodeAt(C.length - rt)) && rt--, rt;
    }
    function v(C, et) {
      var k = C.length > et.length ? C : et,
        ut = C.length > et.length ? et : C;
      if (k.length < 4 || ut.length * 2 < k.length) return null;
      function rt(it, P, mt) {
        for (
          var Tt = it.substring(mt, mt + Math.floor(it.length / 4)),
            bt = -1,
            Nt = "",
            qt,
            Bt,
            Vt,
            kt;
          (bt = P.indexOf(Tt, bt + 1)) !== -1;

        ) {
          var Ft = h(it.substring(mt), P.substring(bt)),
            se = g(it.substring(0, mt), P.substring(0, bt));
          Nt.length < se + Ft &&
            ((Nt = P.substring(bt - se, bt) + P.substring(bt, bt + Ft)),
            (qt = it.substring(0, mt - se)),
            (Bt = it.substring(mt + Ft)),
            (Vt = P.substring(0, bt - se)),
            (kt = P.substring(bt + Ft)));
        }
        return Nt.length * 2 >= it.length ? [qt, Bt, Vt, kt, Nt] : null;
      }
      var R = rt(k, ut, Math.ceil(k.length / 4)),
        $ = rt(k, ut, Math.ceil(k.length / 2)),
        tt;
      if (!R && !$) return null;
      $ ? (R ? (tt = R[4].length > $[4].length ? R : $) : (tt = $)) : (tt = R);
      var ft, st, w, H;
      C.length > et.length
        ? ((ft = tt[0]), (st = tt[1]), (w = tt[2]), (H = tt[3]))
        : ((w = tt[0]), (H = tt[1]), (ft = tt[2]), (st = tt[3]));
      var Z = tt[4];
      return [ft, st, w, H, Z];
    }
    function T(C) {
      for (
        var et = !1,
          k = [],
          ut = 0,
          rt = null,
          R = 0,
          $ = 0,
          tt = 0,
          ft = 0,
          st = 0;
        R < C.length;

      )
        C[R][0] == l
          ? ((k[ut++] = R),
            ($ = ft),
            (tt = st),
            (ft = 0),
            (st = 0),
            (rt = C[R][1]))
          : (C[R][0] == n ? (ft += C[R][1].length) : (st += C[R][1].length),
            rt &&
              rt.length <= Math.max($, tt) &&
              rt.length <= Math.max(ft, st) &&
              (C.splice(k[ut - 1], 0, [i, rt]),
              (C[k[ut - 1] + 1][0] = n),
              ut--,
              ut--,
              (R = ut > 0 ? k[ut - 1] : -1),
              ($ = 0),
              (tt = 0),
              (ft = 0),
              (st = 0),
              (rt = null),
              (et = !0))),
          R++;
      for (et && B(C), _(C), R = 1; R < C.length; ) {
        if (C[R - 1][0] == i && C[R][0] == n) {
          var w = C[R - 1][1],
            H = C[R][1],
            Z = m(w, H),
            it = m(H, w);
          Z >= it
            ? (Z >= w.length / 2 || Z >= H.length / 2) &&
              (C.splice(R, 0, [l, H.substring(0, Z)]),
              (C[R - 1][1] = w.substring(0, w.length - Z)),
              (C[R + 1][1] = H.substring(Z)),
              R++)
            : (it >= w.length / 2 || it >= H.length / 2) &&
              (C.splice(R, 0, [l, w.substring(0, it)]),
              (C[R - 1][0] = n),
              (C[R - 1][1] = H.substring(0, H.length - it)),
              (C[R + 1][0] = i),
              (C[R + 1][1] = w.substring(it)),
              R++),
            R++;
        }
        R++;
      }
    }
    var E = /[^a-zA-Z0-9]/,
      N = /\s/,
      O = /[\r\n]/,
      j = /\n\r?\n$/,
      A = /^\r?\n\r?\n/;
    function _(C) {
      function et(it, P) {
        if (!it || !P) return 6;
        var mt = it.charAt(it.length - 1),
          Tt = P.charAt(0),
          bt = mt.match(E),
          Nt = Tt.match(E),
          qt = bt && mt.match(N),
          Bt = Nt && Tt.match(N),
          Vt = qt && mt.match(O),
          kt = Bt && Tt.match(O),
          Ft = Vt && it.match(j),
          se = kt && P.match(A);
        return Ft || se
          ? 5
          : Vt || kt
          ? 4
          : bt && !qt && Bt
          ? 3
          : qt || Bt
          ? 2
          : bt || Nt
          ? 1
          : 0;
      }
      for (var k = 1; k < C.length - 1; ) {
        if (C[k - 1][0] == l && C[k + 1][0] == l) {
          var ut = C[k - 1][1],
            rt = C[k][1],
            R = C[k + 1][1],
            $ = g(ut, rt);
          if ($) {
            var tt = rt.substring(rt.length - $);
            (ut = ut.substring(0, ut.length - $)),
              (rt = tt + rt.substring(0, rt.length - $)),
              (R = tt + R);
          }
          for (
            var ft = ut, st = rt, w = R, H = et(ut, rt) + et(rt, R);
            rt.charAt(0) === R.charAt(0);

          ) {
            (ut += rt.charAt(0)),
              (rt = rt.substring(1) + R.charAt(0)),
              (R = R.substring(1));
            var Z = et(ut, rt) + et(rt, R);
            Z >= H && ((H = Z), (ft = ut), (st = rt), (w = R));
          }
          C[k - 1][1] != ft &&
            (ft ? (C[k - 1][1] = ft) : (C.splice(k - 1, 1), k--),
            (C[k][1] = st),
            w ? (C[k + 1][1] = w) : (C.splice(k + 1, 1), k--));
        }
        k++;
      }
    }
    function B(C, et) {
      C.push([l, ""]);
      for (var k = 0, ut = 0, rt = 0, R = "", $ = "", tt; k < C.length; ) {
        if (k < C.length - 1 && !C[k][1]) {
          C.splice(k, 1);
          continue;
        }
        switch (C[k][0]) {
          case n:
            rt++, ($ += C[k][1]), k++;
            break;
          case i:
            ut++, (R += C[k][1]), k++;
            break;
          case l:
            var ft = k - rt - ut - 1;
            if (et) {
              if (ft >= 0 && wt(C[ft][1])) {
                var st = C[ft][1].slice(-1);
                if (
                  ((C[ft][1] = C[ft][1].slice(0, -1)),
                  (R = st + R),
                  ($ = st + $),
                  !C[ft][1])
                ) {
                  C.splice(ft, 1), k--;
                  var w = ft - 1;
                  C[w] && C[w][0] === n && (rt++, ($ = C[w][1] + $), w--),
                    C[w] && C[w][0] === i && (ut++, (R = C[w][1] + R), w--),
                    (ft = w);
                }
              }
              if (ct(C[k][1])) {
                var st = C[k][1].charAt(0);
                (C[k][1] = C[k][1].slice(1)), (R += st), ($ += st);
              }
            }
            if (k < C.length - 1 && !C[k][1]) {
              C.splice(k, 1);
              break;
            }
            if (R.length > 0 || $.length > 0) {
              R.length > 0 &&
                $.length > 0 &&
                ((tt = h($, R)),
                tt !== 0 &&
                  (ft >= 0
                    ? (C[ft][1] += $.substring(0, tt))
                    : (C.splice(0, 0, [l, $.substring(0, tt)]), k++),
                  ($ = $.substring(tt)),
                  (R = R.substring(tt))),
                (tt = g($, R)),
                tt !== 0 &&
                  ((C[k][1] = $.substring($.length - tt) + C[k][1]),
                  ($ = $.substring(0, $.length - tt)),
                  (R = R.substring(0, R.length - tt))));
              var H = rt + ut;
              R.length === 0 && $.length === 0
                ? (C.splice(k - H, H), (k = k - H))
                : R.length === 0
                ? (C.splice(k - H, H, [n, $]), (k = k - H + 1))
                : $.length === 0
                ? (C.splice(k - H, H, [i, R]), (k = k - H + 1))
                : (C.splice(k - H, H, [i, R], [n, $]), (k = k - H + 2));
            }
            k !== 0 && C[k - 1][0] === l
              ? ((C[k - 1][1] += C[k][1]), C.splice(k, 1))
              : k++,
              (rt = 0),
              (ut = 0),
              (R = ""),
              ($ = "");
            break;
        }
      }
      C[C.length - 1][1] === "" && C.pop();
      var Z = !1;
      for (k = 1; k < C.length - 1; )
        C[k - 1][0] === l &&
          C[k + 1][0] === l &&
          (C[k][1].substring(C[k][1].length - C[k - 1][1].length) ===
          C[k - 1][1]
            ? ((C[k][1] =
                C[k - 1][1] +
                C[k][1].substring(0, C[k][1].length - C[k - 1][1].length)),
              (C[k + 1][1] = C[k - 1][1] + C[k + 1][1]),
              C.splice(k - 1, 1),
              (Z = !0))
            : C[k][1].substring(0, C[k + 1][1].length) == C[k + 1][1] &&
              ((C[k - 1][1] += C[k + 1][1]),
              (C[k][1] = C[k][1].substring(C[k + 1][1].length) + C[k + 1][1]),
              C.splice(k + 1, 1),
              (Z = !0))),
          k++;
      Z && B(C, et);
    }
    function V(C) {
      return C >= 55296 && C <= 56319;
    }
    function at(C) {
      return C >= 56320 && C <= 57343;
    }
    function ct(C) {
      return at(C.charCodeAt(0));
    }
    function wt(C) {
      return V(C.charCodeAt(C.length - 1));
    }
    function lt(C) {
      for (var et = [], k = 0; k < C.length; k++)
        C[k][1].length > 0 && et.push(C[k]);
      return et;
    }
    function Rt(C, et, k, ut) {
      return wt(C) || ct(ut)
        ? null
        : lt([
            [l, C],
            [i, et],
            [n, k],
            [l, ut],
          ]);
    }
    function ot(C, et, k) {
      var ut = typeof k == "number" ? { index: k, length: 0 } : k.oldRange,
        rt = typeof k == "number" ? null : k.newRange,
        R = C.length,
        $ = et.length;
      if (ut.length === 0 && (rt === null || rt.length === 0)) {
        var tt = ut.index,
          ft = C.slice(0, tt),
          st = C.slice(tt),
          w = rt ? rt.index : null;
        t: {
          var H = tt + $ - R;
          if ((w !== null && w !== H) || H < 0 || H > $) break t;
          var Z = et.slice(0, H),
            it = et.slice(H);
          if (it !== st) break t;
          var P = Math.min(tt, H),
            mt = ft.slice(0, P),
            Tt = Z.slice(0, P);
          if (mt !== Tt) break t;
          var bt = ft.slice(P),
            Nt = Z.slice(P);
          return Rt(mt, bt, Nt, st);
        }
        t: {
          if (w !== null && w !== tt) break t;
          var qt = tt,
            Z = et.slice(0, qt),
            it = et.slice(qt);
          if (Z !== ft) break t;
          var Bt = Math.min(R - qt, $ - qt),
            Vt = st.slice(st.length - Bt),
            kt = it.slice(it.length - Bt);
          if (Vt !== kt) break t;
          var bt = st.slice(0, st.length - Bt),
            Nt = it.slice(0, it.length - Bt);
          return Rt(ft, bt, Nt, Vt);
        }
      }
      if (ut.length > 0 && rt && rt.length === 0)
        t: {
          var mt = C.slice(0, ut.index),
            Vt = C.slice(ut.index + ut.length),
            P = mt.length,
            Bt = Vt.length;
          if ($ < P + Bt) break t;
          var Tt = et.slice(0, P),
            kt = et.slice($ - Bt);
          if (mt !== Tt || Vt !== kt) break t;
          var bt = C.slice(P, R - Bt),
            Nt = et.slice(P, $ - Bt);
          return Rt(mt, bt, Nt, Vt);
        }
      return null;
    }
    function At(C, et, k, ut) {
      return s(C, et, k, ut, !0);
    }
    return (At.INSERT = n), (At.DELETE = i), (At.EQUAL = l), (Hd = At), Hd;
  }
  var co = { exports: {} };
  co.exports;
  var My;
  function mb() {
    return (
      My ||
        ((My = 1),
        (function (i, n) {
          var l = 200,
            s = "__lodash_hash_undefined__",
            o = 9007199254740991,
            c = "[object Arguments]",
            d = "[object Array]",
            h = "[object Boolean]",
            m = "[object Date]",
            g = "[object Error]",
            v = "[object Function]",
            T = "[object GeneratorFunction]",
            E = "[object Map]",
            N = "[object Number]",
            O = "[object Object]",
            j = "[object Promise]",
            A = "[object RegExp]",
            _ = "[object Set]",
            B = "[object String]",
            V = "[object Symbol]",
            at = "[object WeakMap]",
            ct = "[object ArrayBuffer]",
            wt = "[object DataView]",
            lt = "[object Float32Array]",
            Rt = "[object Float64Array]",
            ot = "[object Int8Array]",
            At = "[object Int16Array]",
            C = "[object Int32Array]",
            et = "[object Uint8Array]",
            k = "[object Uint8ClampedArray]",
            ut = "[object Uint16Array]",
            rt = "[object Uint32Array]",
            R = /[\\^$.*+?()[\]{}|]/g,
            $ = /\w*$/,
            tt = /^\[object .+?Constructor\]$/,
            ft = /^(?:0|[1-9]\d*)$/,
            st = {};
          (st[c] =
            st[d] =
            st[ct] =
            st[wt] =
            st[h] =
            st[m] =
            st[lt] =
            st[Rt] =
            st[ot] =
            st[At] =
            st[C] =
            st[E] =
            st[N] =
            st[O] =
            st[A] =
            st[_] =
            st[B] =
            st[V] =
            st[et] =
            st[k] =
            st[ut] =
            st[rt] =
              !0),
            (st[g] = st[v] = st[at] = !1);
          var w = typeof Li == "object" && Li && Li.Object === Object && Li,
            H =
              typeof self == "object" && self && self.Object === Object && self,
            Z = w || H || Function("return this")(),
            it = n && !n.nodeType && n,
            P = it && !0 && i && !i.nodeType && i,
            mt = P && P.exports === it;
          function Tt(p, x) {
            return p.set(x[0], x[1]), p;
          }
          function bt(p, x) {
            return p.add(x), p;
          }
          function Nt(p, x) {
            for (
              var D = -1, X = p ? p.length : 0;
              ++D < X && x(p[D], D, p) !== !1;

            );
            return p;
          }
          function qt(p, x) {
            for (var D = -1, X = x.length, Ot = p.length; ++D < X; )
              p[Ot + D] = x[D];
            return p;
          }
          function Bt(p, x, D, X) {
            for (var Ot = -1, vt = p ? p.length : 0; ++Ot < vt; )
              D = x(D, p[Ot], Ot, p);
            return D;
          }
          function Vt(p, x) {
            for (var D = -1, X = Array(p); ++D < p; ) X[D] = x(D);
            return X;
          }
          function kt(p, x) {
            return p == null ? void 0 : p[x];
          }
          function Ft(p) {
            var x = !1;
            if (p != null && typeof p.toString != "function")
              try {
                x = !!(p + "");
              } catch {}
            return x;
          }
          function se(p) {
            var x = -1,
              D = Array(p.size);
            return (
              p.forEach(function (X, Ot) {
                D[++x] = [Ot, X];
              }),
              D
            );
          }
          function Bn(p, x) {
            return function (D) {
              return p(x(D));
            };
          }
          function Vl(p) {
            var x = -1,
              D = Array(p.size);
            return (
              p.forEach(function (X) {
                D[++x] = X;
              }),
              D
            );
          }
          var kn = Array.prototype,
            sl = Function.prototype,
            pn = Object.prototype,
            rl = Z["__core-js_shared__"],
            ca = (function () {
              var p = /[^.]+$/.exec((rl && rl.keys && rl.keys.IE_PROTO) || "");
              return p ? "Symbol(src)_1." + p : "";
            })(),
            Ya = sl.toString,
            re = pn.hasOwnProperty,
            Nn = pn.toString,
            Hn = RegExp(
              "^" +
                Ya.call(re)
                  .replace(R, "\\$&")
                  .replace(
                    /hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g,
                    "$1.*?"
                  ) +
                "$"
            ),
            We = mt ? Z.Buffer : void 0,
            _n = Z.Symbol,
            Xl = Z.Uint8Array,
            Qe = Bn(Object.getPrototypeOf, Object),
            Kl = Object.create,
            fa = pn.propertyIsEnumerable,
            wn = kn.splice,
            Ee = Object.getOwnPropertySymbols,
            ge = We ? We.isBuffer : void 0,
            ye = Bn(Object.keys, Object),
            ol = Rn(Z, "DataView"),
            In = Rn(Z, "Map"),
            gn = Rn(Z, "Promise"),
            rn = Rn(Z, "Set"),
            yn = Rn(Z, "WeakMap"),
            Cn = Rn(Object, "create"),
            ke = Ye(ol),
            On = Ye(In),
            Gn = Ye(gn),
            me = Ye(rn),
            bn = Ye(yn),
            Ln = _n ? _n.prototype : void 0,
            $n = Ln ? Ln.valueOf : void 0;
          function vn(p) {
            var x = -1,
              D = p ? p.length : 0;
            for (this.clear(); ++x < D; ) {
              var X = p[x];
              this.set(X[0], X[1]);
            }
          }
          function da() {
            this.__data__ = Cn ? Cn(null) : {};
          }
          function ha(p) {
            return this.has(p) && delete this.__data__[p];
          }
          function Va(p) {
            var x = this.__data__;
            if (Cn) {
              var D = x[p];
              return D === s ? void 0 : D;
            }
            return re.call(x, p) ? x[p] : void 0;
          }
          function He(p) {
            var x = this.__data__;
            return Cn ? x[p] !== void 0 : re.call(x, p);
          }
          function Fe(p, x) {
            var D = this.__data__;
            return (D[p] = Cn && x === void 0 ? s : x), this;
          }
          (vn.prototype.clear = da),
            (vn.prototype.delete = ha),
            (vn.prototype.get = Va),
            (vn.prototype.has = He),
            (vn.prototype.set = Fe);
          function _e(p) {
            var x = -1,
              D = p ? p.length : 0;
            for (this.clear(); ++x < D; ) {
              var X = p[x];
              this.set(X[0], X[1]);
            }
          }
          function ma() {
            this.__data__ = [];
          }
          function on(p) {
            var x = this.__data__,
              D = tn(x, p);
            if (D < 0) return !1;
            var X = x.length - 1;
            return D == X ? x.pop() : wn.call(x, D, 1), !0;
          }
          function xe(p) {
            var x = this.__data__,
              D = tn(x, p);
            return D < 0 ? void 0 : x[D][1];
          }
          function oe(p) {
            return tn(this.__data__, p) > -1;
          }
          function Yn(p, x) {
            var D = this.__data__,
              X = tn(D, p);
            return X < 0 ? D.push([p, x]) : (D[X][1] = x), this;
          }
          (_e.prototype.clear = ma),
            (_e.prototype.delete = on),
            (_e.prototype.get = xe),
            (_e.prototype.has = oe),
            (_e.prototype.set = Yn);
          function we(p) {
            var x = -1,
              D = p ? p.length : 0;
            for (this.clear(); ++x < D; ) {
              var X = p[x];
              this.set(X[0], X[1]);
            }
          }
          function Xa() {
            this.__data__ = {
              hash: new vn(),
              map: new (In || _e)(),
              string: new vn(),
            };
          }
          function Ka(p) {
            return Ql(this, p).delete(p);
          }
          function Za(p) {
            return Ql(this, p).get(p);
          }
          function pt(p) {
            return Ql(this, p).has(p);
          }
          function q(p, x) {
            return Ql(this, p).set(p, x), this;
          }
          (we.prototype.clear = Xa),
            (we.prototype.delete = Ka),
            (we.prototype.get = Za),
            (we.prototype.has = pt),
            (we.prototype.set = q);
          function nt(p) {
            this.__data__ = new _e(p);
          }
          function dt() {
            this.__data__ = new _e();
          }
          function Jt(p) {
            return this.__data__.delete(p);
          }
          function de(p) {
            return this.__data__.get(p);
          }
          function Dt(p) {
            return this.__data__.has(p);
          }
          function je(p, x) {
            var D = this.__data__;
            if (D instanceof _e) {
              var X = D.__data__;
              if (!In || X.length < l - 1) return X.push([p, x]), this;
              D = this.__data__ = new we(X);
            }
            return D.set(p, x), this;
          }
          (nt.prototype.clear = dt),
            (nt.prototype.delete = Jt),
            (nt.prototype.get = de),
            (nt.prototype.has = Dt),
            (nt.prototype.set = je);
          function Ie(p, x) {
            var D = li(p) || Kn(p) ? Vt(p.length, String) : [],
              X = D.length,
              Ot = !!X;
            for (var vt in p)
              re.call(p, vt) &&
                !(Ot && (vt == "length" || pr(vt, X))) &&
                D.push(vt);
            return D;
          }
          function Ge(p, x, D) {
            var X = p[x];
            (!(re.call(p, x) && Cl(X, D)) || (D === void 0 && !(x in p))) &&
              (p[x] = D);
          }
          function tn(p, x) {
            for (var D = p.length; D--; ) if (Cl(p[D][0], x)) return D;
            return -1;
          }
          function le(p, x) {
            return p && ti(x, ya(x), p);
          }
          function _l(p, x, D, X, Ot, vt, Ht) {
            var Zt;
            if ((X && (Zt = vt ? X(p, Ot, vt, Ht) : X(p)), Zt !== void 0))
              return Zt;
            if (!fn(p)) return p;
            var Te = li(p);
            if (Te) {
              if (((Zt = hs(p)), !x)) return ki(p, Zt);
            } else {
              var Pt = wl(p),
                Ce = Pt == v || Pt == T;
              if (Pl(p)) return $e(p, x);
              if (Pt == O || Pt == c || (Ce && !vt)) {
                if (Ft(p)) return vt ? p : {};
                if (((Zt = Xn(Ce ? {} : p)), !x)) return Hi(p, le(Zt, p));
              } else {
                if (!st[Pt]) return vt ? p : {};
                Zt = Ii(p, Pt, _l, x);
              }
            }
            Ht || (Ht = new nt());
            var Ve = Ht.get(p);
            if (Ve) return Ve;
            if ((Ht.set(p, Zt), !Te)) var Oe = D ? Zl(p) : ya(p);
            return (
              Nt(Oe || p, function (Je, Xe) {
                Oe && ((Xe = Je), (Je = p[Xe])),
                  Ge(Zt, Xe, _l(Je, x, D, X, Xe, p, Ht));
              }),
              Zt
            );
          }
          function pa(p) {
            return fn(p) ? Kl(p) : {};
          }
          function hr(p, x, D) {
            var X = x(p);
            return li(p) ? X : qt(X, D(p));
          }
          function Qa(p) {
            return Nn.call(p);
          }
          function Ja(p) {
            if (!fn(p) || ei(p)) return !1;
            var x = Sn(p) || Ft(p) ? Hn : tt;
            return x.test(Ye(p));
          }
          function Vn(p) {
            if (!jn(p)) return ye(p);
            var x = [];
            for (var D in Object(p))
              re.call(p, D) && D != "constructor" && x.push(D);
            return x;
          }
          function $e(p, x) {
            if (x) return p.slice();
            var D = new p.constructor(p.length);
            return p.copy(D), D;
          }
          function Pa(p) {
            var x = new p.constructor(p.byteLength);
            return new Xl(x).set(new Xl(p)), x;
          }
          function ga(p, x) {
            var D = x ? Pa(p.buffer) : p.buffer;
            return new p.constructor(D, p.byteOffset, p.byteLength);
          }
          function Wa(p, x, D) {
            var X = x ? D(se(p), !0) : se(p);
            return Bt(X, Tt, new p.constructor());
          }
          function Bi(p) {
            var x = new p.constructor(p.source, $.exec(p));
            return (x.lastIndex = p.lastIndex), x;
          }
          function Fa(p, x, D) {
            var X = x ? D(Vl(p), !0) : Vl(p);
            return Bt(X, bt, new p.constructor());
          }
          function mr(p) {
            return $n ? Object($n.call(p)) : {};
          }
          function un(p, x) {
            var D = x ? Pa(p.buffer) : p.buffer;
            return new p.constructor(D, p.byteOffset, p.length);
          }
          function ki(p, x) {
            var D = -1,
              X = p.length;
            for (x || (x = Array(X)); ++D < X; ) x[D] = p[D];
            return x;
          }
          function ti(p, x, D, X) {
            D || (D = {});
            for (var Ot = -1, vt = x.length; ++Ot < vt; ) {
              var Ht = x[Ot],
                Zt = void 0;
              Ge(D, Ht, Zt === void 0 ? p[Ht] : Zt);
            }
            return D;
          }
          function Hi(p, x) {
            return ti(p, cn(p), x);
          }
          function Zl(p) {
            return hr(p, ya, cn);
          }
          function Ql(p, x) {
            var D = p.__data__;
            return gr(x) ? D[typeof x == "string" ? "string" : "hash"] : D.map;
          }
          function Rn(p, x) {
            var D = kt(p, x);
            return Ja(D) ? D : void 0;
          }
          var cn = Ee ? Bn(Ee, Object) : ii,
            wl = Qa;
          ((ol && wl(new ol(new ArrayBuffer(1))) != wt) ||
            (In && wl(new In()) != E) ||
            (gn && wl(gn.resolve()) != j) ||
            (rn && wl(new rn()) != _) ||
            (yn && wl(new yn()) != at)) &&
            (wl = function (p) {
              var x = Nn.call(p),
                D = x == O ? p.constructor : void 0,
                X = D ? Ye(D) : void 0;
              if (X)
                switch (X) {
                  case ke:
                    return wt;
                  case On:
                    return E;
                  case Gn:
                    return j;
                  case me:
                    return _;
                  case bn:
                    return at;
                }
              return x;
            });
          function hs(p) {
            var x = p.length,
              D = p.constructor(x);
            return (
              x &&
                typeof p[0] == "string" &&
                re.call(p, "index") &&
                ((D.index = p.index), (D.input = p.input)),
              D
            );
          }
          function Xn(p) {
            return typeof p.constructor == "function" && !jn(p)
              ? pa(Qe(p))
              : {};
          }
          function Ii(p, x, D, X) {
            var Ot = p.constructor;
            switch (x) {
              case ct:
                return Pa(p);
              case h:
              case m:
                return new Ot(+p);
              case wt:
                return ga(p, X);
              case lt:
              case Rt:
              case ot:
              case At:
              case C:
              case et:
              case k:
              case ut:
              case rt:
                return un(p, X);
              case E:
                return Wa(p, X, D);
              case N:
              case B:
                return new Ot(p);
              case A:
                return Bi(p);
              case _:
                return Fa(p, X, D);
              case V:
                return mr(p);
            }
          }
          function pr(p, x) {
            return (
              (x = x ?? o),
              !!x &&
                (typeof p == "number" || ft.test(p)) &&
                p > -1 &&
                p % 1 == 0 &&
                p < x
            );
          }
          function gr(p) {
            var x = typeof p;
            return x == "string" ||
              x == "number" ||
              x == "symbol" ||
              x == "boolean"
              ? p !== "__proto__"
              : p === null;
          }
          function ei(p) {
            return !!ca && ca in p;
          }
          function jn(p) {
            var x = p && p.constructor,
              D = (typeof x == "function" && x.prototype) || pn;
            return p === D;
          }
          function Ye(p) {
            if (p != null) {
              try {
                return Ya.call(p);
              } catch {}
              try {
                return p + "";
              } catch {}
            }
            return "";
          }
          function ni(p) {
            return _l(p, !0, !0);
          }
          function Cl(p, x) {
            return p === x || (p !== p && x !== x);
          }
          function Kn(p) {
            return (
              ms(p) &&
              re.call(p, "callee") &&
              (!fa.call(p, "callee") || Nn.call(p) == c)
            );
          }
          var li = Array.isArray;
          function Jl(p) {
            return p != null && ai(p.length) && !Sn(p);
          }
          function ms(p) {
            return Zn(p) && Jl(p);
          }
          var Pl = ge || ps;
          function Sn(p) {
            var x = fn(p) ? Nn.call(p) : "";
            return x == v || x == T;
          }
          function ai(p) {
            return typeof p == "number" && p > -1 && p % 1 == 0 && p <= o;
          }
          function fn(p) {
            var x = typeof p;
            return !!p && (x == "object" || x == "function");
          }
          function Zn(p) {
            return !!p && typeof p == "object";
          }
          function ya(p) {
            return Jl(p) ? Ie(p) : Vn(p);
          }
          function ii() {
            return [];
          }
          function ps() {
            return !1;
          }
          i.exports = ni;
        })(co, co.exports)),
      co.exports
    );
  }
  var fo = { exports: {} };
  fo.exports;
  var qy;
  function pb() {
    return (
      qy ||
        ((qy = 1),
        (function (i, n) {
          var l = 200,
            s = "__lodash_hash_undefined__",
            o = 1,
            c = 2,
            d = 9007199254740991,
            h = "[object Arguments]",
            m = "[object Array]",
            g = "[object AsyncFunction]",
            v = "[object Boolean]",
            T = "[object Date]",
            E = "[object Error]",
            N = "[object Function]",
            O = "[object GeneratorFunction]",
            j = "[object Map]",
            A = "[object Number]",
            _ = "[object Null]",
            B = "[object Object]",
            V = "[object Promise]",
            at = "[object Proxy]",
            ct = "[object RegExp]",
            wt = "[object Set]",
            lt = "[object String]",
            Rt = "[object Symbol]",
            ot = "[object Undefined]",
            At = "[object WeakMap]",
            C = "[object ArrayBuffer]",
            et = "[object DataView]",
            k = "[object Float32Array]",
            ut = "[object Float64Array]",
            rt = "[object Int8Array]",
            R = "[object Int16Array]",
            $ = "[object Int32Array]",
            tt = "[object Uint8Array]",
            ft = "[object Uint8ClampedArray]",
            st = "[object Uint16Array]",
            w = "[object Uint32Array]",
            H = /[\\^$.*+?()[\]{}|]/g,
            Z = /^\[object .+?Constructor\]$/,
            it = /^(?:0|[1-9]\d*)$/,
            P = {};
          (P[k] =
            P[ut] =
            P[rt] =
            P[R] =
            P[$] =
            P[tt] =
            P[ft] =
            P[st] =
            P[w] =
              !0),
            (P[h] =
              P[m] =
              P[C] =
              P[v] =
              P[et] =
              P[T] =
              P[E] =
              P[N] =
              P[j] =
              P[A] =
              P[B] =
              P[ct] =
              P[wt] =
              P[lt] =
              P[At] =
                !1);
          var mt = typeof Li == "object" && Li && Li.Object === Object && Li,
            Tt =
              typeof self == "object" && self && self.Object === Object && self,
            bt = mt || Tt || Function("return this")(),
            Nt = n && !n.nodeType && n,
            qt = Nt && !0 && i && !i.nodeType && i,
            Bt = qt && qt.exports === Nt,
            Vt = Bt && mt.process,
            kt = (function () {
              try {
                return Vt && Vt.binding && Vt.binding("util");
              } catch {}
            })(),
            Ft = kt && kt.isTypedArray;
          function se(p, x) {
            for (
              var D = -1, X = p == null ? 0 : p.length, Ot = 0, vt = [];
              ++D < X;

            ) {
              var Ht = p[D];
              x(Ht, D, p) && (vt[Ot++] = Ht);
            }
            return vt;
          }
          function Bn(p, x) {
            for (var D = -1, X = x.length, Ot = p.length; ++D < X; )
              p[Ot + D] = x[D];
            return p;
          }
          function Vl(p, x) {
            for (var D = -1, X = p == null ? 0 : p.length; ++D < X; )
              if (x(p[D], D, p)) return !0;
            return !1;
          }
          function kn(p, x) {
            for (var D = -1, X = Array(p); ++D < p; ) X[D] = x(D);
            return X;
          }
          function sl(p) {
            return function (x) {
              return p(x);
            };
          }
          function pn(p, x) {
            return p.has(x);
          }
          function rl(p, x) {
            return p == null ? void 0 : p[x];
          }
          function ca(p) {
            var x = -1,
              D = Array(p.size);
            return (
              p.forEach(function (X, Ot) {
                D[++x] = [Ot, X];
              }),
              D
            );
          }
          function Ya(p, x) {
            return function (D) {
              return p(x(D));
            };
          }
          function re(p) {
            var x = -1,
              D = Array(p.size);
            return (
              p.forEach(function (X) {
                D[++x] = X;
              }),
              D
            );
          }
          var Nn = Array.prototype,
            Hn = Function.prototype,
            We = Object.prototype,
            _n = bt["__core-js_shared__"],
            Xl = Hn.toString,
            Qe = We.hasOwnProperty,
            Kl = (function () {
              var p = /[^.]+$/.exec((_n && _n.keys && _n.keys.IE_PROTO) || "");
              return p ? "Symbol(src)_1." + p : "";
            })(),
            fa = We.toString,
            wn = RegExp(
              "^" +
                Xl.call(Qe)
                  .replace(H, "\\$&")
                  .replace(
                    /hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g,
                    "$1.*?"
                  ) +
                "$"
            ),
            Ee = Bt ? bt.Buffer : void 0,
            ge = bt.Symbol,
            ye = bt.Uint8Array,
            ol = We.propertyIsEnumerable,
            In = Nn.splice,
            gn = ge ? ge.toStringTag : void 0,
            rn = Object.getOwnPropertySymbols,
            yn = Ee ? Ee.isBuffer : void 0,
            Cn = Ya(Object.keys, Object),
            ke = cn(bt, "DataView"),
            On = cn(bt, "Map"),
            Gn = cn(bt, "Promise"),
            me = cn(bt, "Set"),
            bn = cn(bt, "WeakMap"),
            Ln = cn(Object, "create"),
            $n = Ye(ke),
            vn = Ye(On),
            da = Ye(Gn),
            ha = Ye(me),
            Va = Ye(bn),
            He = ge ? ge.prototype : void 0,
            Fe = He ? He.valueOf : void 0;
          function _e(p) {
            var x = -1,
              D = p == null ? 0 : p.length;
            for (this.clear(); ++x < D; ) {
              var X = p[x];
              this.set(X[0], X[1]);
            }
          }
          function ma() {
            (this.__data__ = Ln ? Ln(null) : {}), (this.size = 0);
          }
          function on(p) {
            var x = this.has(p) && delete this.__data__[p];
            return (this.size -= x ? 1 : 0), x;
          }
          function xe(p) {
            var x = this.__data__;
            if (Ln) {
              var D = x[p];
              return D === s ? void 0 : D;
            }
            return Qe.call(x, p) ? x[p] : void 0;
          }
          function oe(p) {
            var x = this.__data__;
            return Ln ? x[p] !== void 0 : Qe.call(x, p);
          }
          function Yn(p, x) {
            var D = this.__data__;
            return (
              (this.size += this.has(p) ? 0 : 1),
              (D[p] = Ln && x === void 0 ? s : x),
              this
            );
          }
          (_e.prototype.clear = ma),
            (_e.prototype.delete = on),
            (_e.prototype.get = xe),
            (_e.prototype.has = oe),
            (_e.prototype.set = Yn);
          function we(p) {
            var x = -1,
              D = p == null ? 0 : p.length;
            for (this.clear(); ++x < D; ) {
              var X = p[x];
              this.set(X[0], X[1]);
            }
          }
          function Xa() {
            (this.__data__ = []), (this.size = 0);
          }
          function Ka(p) {
            var x = this.__data__,
              D = $e(x, p);
            if (D < 0) return !1;
            var X = x.length - 1;
            return D == X ? x.pop() : In.call(x, D, 1), --this.size, !0;
          }
          function Za(p) {
            var x = this.__data__,
              D = $e(x, p);
            return D < 0 ? void 0 : x[D][1];
          }
          function pt(p) {
            return $e(this.__data__, p) > -1;
          }
          function q(p, x) {
            var D = this.__data__,
              X = $e(D, p);
            return X < 0 ? (++this.size, D.push([p, x])) : (D[X][1] = x), this;
          }
          (we.prototype.clear = Xa),
            (we.prototype.delete = Ka),
            (we.prototype.get = Za),
            (we.prototype.has = pt),
            (we.prototype.set = q);
          function nt(p) {
            var x = -1,
              D = p == null ? 0 : p.length;
            for (this.clear(); ++x < D; ) {
              var X = p[x];
              this.set(X[0], X[1]);
            }
          }
          function dt() {
            (this.size = 0),
              (this.__data__ = {
                hash: new _e(),
                map: new (On || we)(),
                string: new _e(),
              });
          }
          function Jt(p) {
            var x = Rn(this, p).delete(p);
            return (this.size -= x ? 1 : 0), x;
          }
          function de(p) {
            return Rn(this, p).get(p);
          }
          function Dt(p) {
            return Rn(this, p).has(p);
          }
          function je(p, x) {
            var D = Rn(this, p),
              X = D.size;
            return D.set(p, x), (this.size += D.size == X ? 0 : 1), this;
          }
          (nt.prototype.clear = dt),
            (nt.prototype.delete = Jt),
            (nt.prototype.get = de),
            (nt.prototype.has = Dt),
            (nt.prototype.set = je);
          function Ie(p) {
            var x = -1,
              D = p == null ? 0 : p.length;
            for (this.__data__ = new nt(); ++x < D; ) this.add(p[x]);
          }
          function Ge(p) {
            return this.__data__.set(p, s), this;
          }
          function tn(p) {
            return this.__data__.has(p);
          }
          (Ie.prototype.add = Ie.prototype.push = Ge), (Ie.prototype.has = tn);
          function le(p) {
            var x = (this.__data__ = new we(p));
            this.size = x.size;
          }
          function _l() {
            (this.__data__ = new we()), (this.size = 0);
          }
          function pa(p) {
            var x = this.__data__,
              D = x.delete(p);
            return (this.size = x.size), D;
          }
          function hr(p) {
            return this.__data__.get(p);
          }
          function Qa(p) {
            return this.__data__.has(p);
          }
          function Ja(p, x) {
            var D = this.__data__;
            if (D instanceof we) {
              var X = D.__data__;
              if (!On || X.length < l - 1)
                return X.push([p, x]), (this.size = ++D.size), this;
              D = this.__data__ = new nt(X);
            }
            return D.set(p, x), (this.size = D.size), this;
          }
          (le.prototype.clear = _l),
            (le.prototype.delete = pa),
            (le.prototype.get = hr),
            (le.prototype.has = Qa),
            (le.prototype.set = Ja);
          function Vn(p, x) {
            var D = Kn(p),
              X = !D && Cl(p),
              Ot = !D && !X && Jl(p),
              vt = !D && !X && !Ot && Zn(p),
              Ht = D || X || Ot || vt,
              Zt = Ht ? kn(p.length, String) : [],
              Te = Zt.length;
            for (var Pt in p)
              Qe.call(p, Pt) &&
                !(
                  Ht &&
                  (Pt == "length" ||
                    (Ot && (Pt == "offset" || Pt == "parent")) ||
                    (vt &&
                      (Pt == "buffer" ||
                        Pt == "byteLength" ||
                        Pt == "byteOffset")) ||
                    Ii(Pt, Te))
                ) &&
                Zt.push(Pt);
            return Zt;
          }
          function $e(p, x) {
            for (var D = p.length; D--; ) if (ni(p[D][0], x)) return D;
            return -1;
          }
          function Pa(p, x, D) {
            var X = x(p);
            return Kn(p) ? X : Bn(X, D(p));
          }
          function ga(p) {
            return p == null
              ? p === void 0
                ? ot
                : _
              : gn && gn in Object(p)
              ? wl(p)
              : jn(p);
          }
          function Wa(p) {
            return fn(p) && ga(p) == h;
          }
          function Bi(p, x, D, X, Ot) {
            return p === x
              ? !0
              : p == null || x == null || (!fn(p) && !fn(x))
              ? p !== p && x !== x
              : Fa(p, x, D, X, Bi, Ot);
          }
          function Fa(p, x, D, X, Ot, vt) {
            var Ht = Kn(p),
              Zt = Kn(x),
              Te = Ht ? m : Xn(p),
              Pt = Zt ? m : Xn(x);
            (Te = Te == h ? B : Te), (Pt = Pt == h ? B : Pt);
            var Ce = Te == B,
              Ve = Pt == B,
              Oe = Te == Pt;
            if (Oe && Jl(p)) {
              if (!Jl(x)) return !1;
              (Ht = !0), (Ce = !1);
            }
            if (Oe && !Ce)
              return (
                vt || (vt = new le()),
                Ht || Zn(p)
                  ? ti(p, x, D, X, Ot, vt)
                  : Hi(p, x, Te, D, X, Ot, vt)
              );
            if (!(D & o)) {
              var Je = Ce && Qe.call(p, "__wrapped__"),
                Xe = Ve && Qe.call(x, "__wrapped__");
              if (Je || Xe) {
                var Wl = Je ? p.value() : p,
                  Qn = Xe ? x.value() : x;
                return vt || (vt = new le()), Ot(Wl, Qn, D, X, vt);
              }
            }
            return Oe ? (vt || (vt = new le()), Zl(p, x, D, X, Ot, vt)) : !1;
          }
          function mr(p) {
            if (!ai(p) || gr(p)) return !1;
            var x = Pl(p) ? wn : Z;
            return x.test(Ye(p));
          }
          function un(p) {
            return fn(p) && Sn(p.length) && !!P[ga(p)];
          }
          function ki(p) {
            if (!ei(p)) return Cn(p);
            var x = [];
            for (var D in Object(p))
              Qe.call(p, D) && D != "constructor" && x.push(D);
            return x;
          }
          function ti(p, x, D, X, Ot, vt) {
            var Ht = D & o,
              Zt = p.length,
              Te = x.length;
            if (Zt != Te && !(Ht && Te > Zt)) return !1;
            var Pt = vt.get(p);
            if (Pt && vt.get(x)) return Pt == x;
            var Ce = -1,
              Ve = !0,
              Oe = D & c ? new Ie() : void 0;
            for (vt.set(p, x), vt.set(x, p); ++Ce < Zt; ) {
              var Je = p[Ce],
                Xe = x[Ce];
              if (X)
                var Wl = Ht ? X(Xe, Je, Ce, x, p, vt) : X(Je, Xe, Ce, p, x, vt);
              if (Wl !== void 0) {
                if (Wl) continue;
                Ve = !1;
                break;
              }
              if (Oe) {
                if (
                  !Vl(x, function (Qn, ba) {
                    if (!pn(Oe, ba) && (Je === Qn || Ot(Je, Qn, D, X, vt)))
                      return Oe.push(ba);
                  })
                ) {
                  Ve = !1;
                  break;
                }
              } else if (!(Je === Xe || Ot(Je, Xe, D, X, vt))) {
                Ve = !1;
                break;
              }
            }
            return vt.delete(p), vt.delete(x), Ve;
          }
          function Hi(p, x, D, X, Ot, vt, Ht) {
            switch (D) {
              case et:
                if (
                  p.byteLength != x.byteLength ||
                  p.byteOffset != x.byteOffset
                )
                  return !1;
                (p = p.buffer), (x = x.buffer);
              case C:
                return !(
                  p.byteLength != x.byteLength || !vt(new ye(p), new ye(x))
                );
              case v:
              case T:
              case A:
                return ni(+p, +x);
              case E:
                return p.name == x.name && p.message == x.message;
              case ct:
              case lt:
                return p == x + "";
              case j:
                var Zt = ca;
              case wt:
                var Te = X & o;
                if ((Zt || (Zt = re), p.size != x.size && !Te)) return !1;
                var Pt = Ht.get(p);
                if (Pt) return Pt == x;
                (X |= c), Ht.set(p, x);
                var Ce = ti(Zt(p), Zt(x), X, Ot, vt, Ht);
                return Ht.delete(p), Ce;
              case Rt:
                if (Fe) return Fe.call(p) == Fe.call(x);
            }
            return !1;
          }
          function Zl(p, x, D, X, Ot, vt) {
            var Ht = D & o,
              Zt = Ql(p),
              Te = Zt.length,
              Pt = Ql(x),
              Ce = Pt.length;
            if (Te != Ce && !Ht) return !1;
            for (var Ve = Te; Ve--; ) {
              var Oe = Zt[Ve];
              if (!(Ht ? Oe in x : Qe.call(x, Oe))) return !1;
            }
            var Je = vt.get(p);
            if (Je && vt.get(x)) return Je == x;
            var Xe = !0;
            vt.set(p, x), vt.set(x, p);
            for (var Wl = Ht; ++Ve < Te; ) {
              Oe = Zt[Ve];
              var Qn = p[Oe],
                ba = x[Oe];
              if (X)
                var qo = Ht ? X(ba, Qn, Oe, x, p, vt) : X(Qn, ba, Oe, p, x, vt);
              if (!(qo === void 0 ? Qn === ba || Ot(Qn, ba, D, X, vt) : qo)) {
                Xe = !1;
                break;
              }
              Wl || (Wl = Oe == "constructor");
            }
            if (Xe && !Wl) {
              var gs = p.constructor,
                ys = x.constructor;
              gs != ys &&
                "constructor" in p &&
                "constructor" in x &&
                !(
                  typeof gs == "function" &&
                  gs instanceof gs &&
                  typeof ys == "function" &&
                  ys instanceof ys
                ) &&
                (Xe = !1);
            }
            return vt.delete(p), vt.delete(x), Xe;
          }
          function Ql(p) {
            return Pa(p, ya, hs);
          }
          function Rn(p, x) {
            var D = p.__data__;
            return pr(x) ? D[typeof x == "string" ? "string" : "hash"] : D.map;
          }
          function cn(p, x) {
            var D = rl(p, x);
            return mr(D) ? D : void 0;
          }
          function wl(p) {
            var x = Qe.call(p, gn),
              D = p[gn];
            try {
              p[gn] = void 0;
              var X = !0;
            } catch {}
            var Ot = fa.call(p);
            return X && (x ? (p[gn] = D) : delete p[gn]), Ot;
          }
          var hs = rn
              ? function (p) {
                  return p == null
                    ? []
                    : ((p = Object(p)),
                      se(rn(p), function (x) {
                        return ol.call(p, x);
                      }));
                }
              : ii,
            Xn = ga;
          ((ke && Xn(new ke(new ArrayBuffer(1))) != et) ||
            (On && Xn(new On()) != j) ||
            (Gn && Xn(Gn.resolve()) != V) ||
            (me && Xn(new me()) != wt) ||
            (bn && Xn(new bn()) != At)) &&
            (Xn = function (p) {
              var x = ga(p),
                D = x == B ? p.constructor : void 0,
                X = D ? Ye(D) : "";
              if (X)
                switch (X) {
                  case $n:
                    return et;
                  case vn:
                    return j;
                  case da:
                    return V;
                  case ha:
                    return wt;
                  case Va:
                    return At;
                }
              return x;
            });
          function Ii(p, x) {
            return (
              (x = x ?? d),
              !!x &&
                (typeof p == "number" || it.test(p)) &&
                p > -1 &&
                p % 1 == 0 &&
                p < x
            );
          }
          function pr(p) {
            var x = typeof p;
            return x == "string" ||
              x == "number" ||
              x == "symbol" ||
              x == "boolean"
              ? p !== "__proto__"
              : p === null;
          }
          function gr(p) {
            return !!Kl && Kl in p;
          }
          function ei(p) {
            var x = p && p.constructor,
              D = (typeof x == "function" && x.prototype) || We;
            return p === D;
          }
          function jn(p) {
            return fa.call(p);
          }
          function Ye(p) {
            if (p != null) {
              try {
                return Xl.call(p);
              } catch {}
              try {
                return p + "";
              } catch {}
            }
            return "";
          }
          function ni(p, x) {
            return p === x || (p !== p && x !== x);
          }
          var Cl = Wa(
              (function () {
                return arguments;
              })()
            )
              ? Wa
              : function (p) {
                  return fn(p) && Qe.call(p, "callee") && !ol.call(p, "callee");
                },
            Kn = Array.isArray;
          function li(p) {
            return p != null && Sn(p.length) && !Pl(p);
          }
          var Jl = yn || ps;
          function ms(p, x) {
            return Bi(p, x);
          }
          function Pl(p) {
            if (!ai(p)) return !1;
            var x = ga(p);
            return x == N || x == O || x == g || x == at;
          }
          function Sn(p) {
            return typeof p == "number" && p > -1 && p % 1 == 0 && p <= d;
          }
          function ai(p) {
            var x = typeof p;
            return p != null && (x == "object" || x == "function");
          }
          function fn(p) {
            return p != null && typeof p == "object";
          }
          var Zn = Ft ? sl(Ft) : un;
          function ya(p) {
            return li(p) ? Vn(p) : ki(p);
          }
          function ii() {
            return [];
          }
          function ps() {
            return !1;
          }
          i.exports = ms;
        })(fo, fo.exports)),
      fo.exports
    );
  }
  var Yu = {},
    Uy;
  function V_() {
    if (Uy) return Yu;
    (Uy = 1), Object.defineProperty(Yu, "__esModule", { value: !0 });
    const i = mb(),
      n = pb();
    var l;
    return (
      (function (s) {
        function o(m = {}, g = {}, v = !1) {
          typeof m != "object" && (m = {}), typeof g != "object" && (g = {});
          let T = i(g);
          v ||
            (T = Object.keys(T).reduce(
              (E, N) => (T[N] != null && (E[N] = T[N]), E),
              {}
            ));
          for (const E in m)
            m[E] !== void 0 && g[E] === void 0 && (T[E] = m[E]);
          return Object.keys(T).length > 0 ? T : void 0;
        }
        s.compose = o;
        function c(m = {}, g = {}) {
          typeof m != "object" && (m = {}), typeof g != "object" && (g = {});
          const v = Object.keys(m)
            .concat(Object.keys(g))
            .reduce(
              (T, E) => (
                n(m[E], g[E]) || (T[E] = g[E] === void 0 ? null : g[E]), T
              ),
              {}
            );
          return Object.keys(v).length > 0 ? v : void 0;
        }
        s.diff = c;
        function d(m = {}, g = {}) {
          m = m || {};
          const v = Object.keys(g).reduce(
            (T, E) => (g[E] !== m[E] && m[E] !== void 0 && (T[E] = g[E]), T),
            {}
          );
          return Object.keys(m).reduce(
            (T, E) => (m[E] !== g[E] && g[E] === void 0 && (T[E] = null), T),
            v
          );
        }
        s.invert = d;
        function h(m, g, v = !1) {
          if (typeof m != "object") return g;
          if (typeof g != "object") return;
          if (!v) return g;
          const T = Object.keys(g).reduce(
            (E, N) => (m[N] === void 0 && (E[N] = g[N]), E),
            {}
          );
          return Object.keys(T).length > 0 ? T : void 0;
        }
        s.transform = h;
      })(l || (l = {})),
      (Yu.default = l),
      Yu
    );
  }
  var Vu = {},
    zy;
  function gb() {
    if (zy) return Vu;
    (zy = 1), Object.defineProperty(Vu, "__esModule", { value: !0 });
    var i;
    return (
      (function (n) {
        function l(s) {
          return typeof s.delete == "number"
            ? s.delete
            : typeof s.retain == "number"
            ? s.retain
            : typeof s.retain == "object" && s.retain !== null
            ? 1
            : typeof s.insert == "string"
            ? s.insert.length
            : 1;
        }
        n.length = l;
      })(i || (i = {})),
      (Vu.default = i),
      Vu
    );
  }
  var Xu = {},
    By;
  function X_() {
    if (By) return Xu;
    (By = 1), Object.defineProperty(Xu, "__esModule", { value: !0 });
    const i = gb();
    class n {
      constructor(s) {
        (this.ops = s), (this.index = 0), (this.offset = 0);
      }
      hasNext() {
        return this.peekLength() < 1 / 0;
      }
      next(s) {
        s || (s = 1 / 0);
        const o = this.ops[this.index];
        if (o) {
          const c = this.offset,
            d = i.default.length(o);
          if (
            (s >= d - c
              ? ((s = d - c), (this.index += 1), (this.offset = 0))
              : (this.offset += s),
            typeof o.delete == "number")
          )
            return { delete: s };
          {
            const h = {};
            return (
              o.attributes && (h.attributes = o.attributes),
              typeof o.retain == "number"
                ? (h.retain = s)
                : typeof o.retain == "object" && o.retain !== null
                ? (h.retain = o.retain)
                : typeof o.insert == "string"
                ? (h.insert = o.insert.substr(c, s))
                : (h.insert = o.insert),
              h
            );
          }
        } else return { retain: 1 / 0 };
      }
      peek() {
        return this.ops[this.index];
      }
      peekLength() {
        return this.ops[this.index]
          ? i.default.length(this.ops[this.index]) - this.offset
          : 1 / 0;
      }
      peekType() {
        const s = this.ops[this.index];
        return s
          ? typeof s.delete == "number"
            ? "delete"
            : typeof s.retain == "number" ||
              (typeof s.retain == "object" && s.retain !== null)
            ? "retain"
            : "insert"
          : "retain";
      }
      rest() {
        if (this.hasNext()) {
          if (this.offset === 0) return this.ops.slice(this.index);
          {
            const s = this.offset,
              o = this.index,
              c = this.next(),
              d = this.ops.slice(this.index);
            return (this.offset = s), (this.index = o), [c].concat(d);
          }
        } else return [];
      }
    }
    return (Xu.default = n), Xu;
  }
  var ky;
  function K_() {
    return (
      ky ||
        ((ky = 1),
        (function (i, n) {
          Object.defineProperty(n, "__esModule", { value: !0 }),
            (n.AttributeMap = n.OpIterator = n.Op = void 0);
          const l = Y_(),
            s = mb(),
            o = pb(),
            c = V_();
          n.AttributeMap = c.default;
          const d = gb();
          n.Op = d.default;
          const h = X_();
          n.OpIterator = h.default;
          const m = "\0",
            g = (T, E) => {
              if (typeof T != "object" || T === null)
                throw new Error(`cannot retain a ${typeof T}`);
              if (typeof E != "object" || E === null)
                throw new Error(`cannot retain a ${typeof E}`);
              const N = Object.keys(T)[0];
              if (!N || N !== Object.keys(E)[0])
                throw new Error(
                  `embed types not matched: ${N} != ${Object.keys(E)[0]}`
                );
              return [N, T[N], E[N]];
            };
          class v {
            constructor(E) {
              Array.isArray(E)
                ? (this.ops = E)
                : E != null && Array.isArray(E.ops)
                ? (this.ops = E.ops)
                : (this.ops = []);
            }
            static registerEmbed(E, N) {
              this.handlers[E] = N;
            }
            static unregisterEmbed(E) {
              delete this.handlers[E];
            }
            static getHandler(E) {
              const N = this.handlers[E];
              if (!N) throw new Error(`no handlers for embed type "${E}"`);
              return N;
            }
            insert(E, N) {
              const O = {};
              return typeof E == "string" && E.length === 0
                ? this
                : ((O.insert = E),
                  N != null &&
                    typeof N == "object" &&
                    Object.keys(N).length > 0 &&
                    (O.attributes = N),
                  this.push(O));
            }
            delete(E) {
              return E <= 0 ? this : this.push({ delete: E });
            }
            retain(E, N) {
              if (typeof E == "number" && E <= 0) return this;
              const O = { retain: E };
              return (
                N != null &&
                  typeof N == "object" &&
                  Object.keys(N).length > 0 &&
                  (O.attributes = N),
                this.push(O)
              );
            }
            push(E) {
              let N = this.ops.length,
                O = this.ops[N - 1];
              if (((E = s(E)), typeof O == "object")) {
                if (typeof E.delete == "number" && typeof O.delete == "number")
                  return (
                    (this.ops[N - 1] = { delete: O.delete + E.delete }), this
                  );
                if (
                  typeof O.delete == "number" &&
                  E.insert != null &&
                  ((N -= 1), (O = this.ops[N - 1]), typeof O != "object")
                )
                  return this.ops.unshift(E), this;
                if (o(E.attributes, O.attributes)) {
                  if (
                    typeof E.insert == "string" &&
                    typeof O.insert == "string"
                  )
                    return (
                      (this.ops[N - 1] = { insert: O.insert + E.insert }),
                      typeof E.attributes == "object" &&
                        (this.ops[N - 1].attributes = E.attributes),
                      this
                    );
                  if (
                    typeof E.retain == "number" &&
                    typeof O.retain == "number"
                  )
                    return (
                      (this.ops[N - 1] = { retain: O.retain + E.retain }),
                      typeof E.attributes == "object" &&
                        (this.ops[N - 1].attributes = E.attributes),
                      this
                    );
                }
              }
              return (
                N === this.ops.length
                  ? this.ops.push(E)
                  : this.ops.splice(N, 0, E),
                this
              );
            }
            chop() {
              const E = this.ops[this.ops.length - 1];
              return (
                E &&
                  typeof E.retain == "number" &&
                  !E.attributes &&
                  this.ops.pop(),
                this
              );
            }
            filter(E) {
              return this.ops.filter(E);
            }
            forEach(E) {
              this.ops.forEach(E);
            }
            map(E) {
              return this.ops.map(E);
            }
            partition(E) {
              const N = [],
                O = [];
              return (
                this.forEach((j) => {
                  (E(j) ? N : O).push(j);
                }),
                [N, O]
              );
            }
            reduce(E, N) {
              return this.ops.reduce(E, N);
            }
            changeLength() {
              return this.reduce(
                (E, N) =>
                  N.insert
                    ? E + d.default.length(N)
                    : N.delete
                    ? E - N.delete
                    : E,
                0
              );
            }
            length() {
              return this.reduce((E, N) => E + d.default.length(N), 0);
            }
            slice(E = 0, N = 1 / 0) {
              const O = [],
                j = new h.default(this.ops);
              let A = 0;
              for (; A < N && j.hasNext(); ) {
                let _;
                A < E ? (_ = j.next(E - A)) : ((_ = j.next(N - A)), O.push(_)),
                  (A += d.default.length(_));
              }
              return new v(O);
            }
            compose(E) {
              const N = new h.default(this.ops),
                O = new h.default(E.ops),
                j = [],
                A = O.peek();
              if (
                A != null &&
                typeof A.retain == "number" &&
                A.attributes == null
              ) {
                let B = A.retain;
                for (; N.peekType() === "insert" && N.peekLength() <= B; )
                  (B -= N.peekLength()), j.push(N.next());
                A.retain - B > 0 && O.next(A.retain - B);
              }
              const _ = new v(j);
              for (; N.hasNext() || O.hasNext(); )
                if (O.peekType() === "insert") _.push(O.next());
                else if (N.peekType() === "delete") _.push(N.next());
                else {
                  const B = Math.min(N.peekLength(), O.peekLength()),
                    V = N.next(B),
                    at = O.next(B);
                  if (at.retain) {
                    const ct = {};
                    if (typeof V.retain == "number")
                      ct.retain = typeof at.retain == "number" ? B : at.retain;
                    else if (typeof at.retain == "number")
                      V.retain == null
                        ? (ct.insert = V.insert)
                        : (ct.retain = V.retain);
                    else {
                      const lt = V.retain == null ? "insert" : "retain",
                        [Rt, ot, At] = g(V[lt], at.retain),
                        C = v.getHandler(Rt);
                      ct[lt] = { [Rt]: C.compose(ot, At, lt === "retain") };
                    }
                    const wt = c.default.compose(
                      V.attributes,
                      at.attributes,
                      typeof V.retain == "number"
                    );
                    if (
                      (wt && (ct.attributes = wt),
                      _.push(ct),
                      !O.hasNext() && o(_.ops[_.ops.length - 1], ct))
                    ) {
                      const lt = new v(N.rest());
                      return _.concat(lt).chop();
                    }
                  } else
                    typeof at.delete == "number" &&
                      (typeof V.retain == "number" ||
                        (typeof V.retain == "object" && V.retain !== null)) &&
                      _.push(at);
                }
              return _.chop();
            }
            concat(E) {
              const N = new v(this.ops.slice());
              return (
                E.ops.length > 0 &&
                  (N.push(E.ops[0]), (N.ops = N.ops.concat(E.ops.slice(1)))),
                N
              );
            }
            diff(E, N) {
              if (this.ops === E.ops) return new v();
              const O = [this, E].map((V) =>
                  V.map((at) => {
                    if (at.insert != null)
                      return typeof at.insert == "string" ? at.insert : m;
                    const ct = V === E ? "on" : "with";
                    throw new Error("diff() called " + ct + " non-document");
                  }).join("")
                ),
                j = new v(),
                A = l(O[0], O[1], N, !0),
                _ = new h.default(this.ops),
                B = new h.default(E.ops);
              return (
                A.forEach((V) => {
                  let at = V[1].length;
                  for (; at > 0; ) {
                    let ct = 0;
                    switch (V[0]) {
                      case l.INSERT:
                        (ct = Math.min(B.peekLength(), at)), j.push(B.next(ct));
                        break;
                      case l.DELETE:
                        (ct = Math.min(at, _.peekLength())),
                          _.next(ct),
                          j.delete(ct);
                        break;
                      case l.EQUAL:
                        ct = Math.min(_.peekLength(), B.peekLength(), at);
                        const wt = _.next(ct),
                          lt = B.next(ct);
                        o(wt.insert, lt.insert)
                          ? j.retain(
                              ct,
                              c.default.diff(wt.attributes, lt.attributes)
                            )
                          : j.push(lt).delete(ct);
                        break;
                    }
                    at -= ct;
                  }
                }),
                j.chop()
              );
            }
            eachLine(
              E,
              N = `
`
            ) {
              const O = new h.default(this.ops);
              let j = new v(),
                A = 0;
              for (; O.hasNext(); ) {
                if (O.peekType() !== "insert") return;
                const _ = O.peek(),
                  B = d.default.length(_) - O.peekLength(),
                  V =
                    typeof _.insert == "string"
                      ? _.insert.indexOf(N, B) - B
                      : -1;
                if (V < 0) j.push(O.next());
                else if (V > 0) j.push(O.next(V));
                else {
                  if (E(j, O.next(1).attributes || {}, A) === !1) return;
                  (A += 1), (j = new v());
                }
              }
              j.length() > 0 && E(j, {}, A);
            }
            invert(E) {
              const N = new v();
              return (
                this.reduce((O, j) => {
                  if (j.insert) N.delete(d.default.length(j));
                  else {
                    if (typeof j.retain == "number" && j.attributes == null)
                      return N.retain(j.retain), O + j.retain;
                    if (j.delete || typeof j.retain == "number") {
                      const A = j.delete || j.retain;
                      return (
                        E.slice(O, O + A).forEach((B) => {
                          j.delete
                            ? N.push(B)
                            : j.retain &&
                              j.attributes &&
                              N.retain(
                                d.default.length(B),
                                c.default.invert(j.attributes, B.attributes)
                              );
                        }),
                        O + A
                      );
                    } else if (
                      typeof j.retain == "object" &&
                      j.retain !== null
                    ) {
                      const A = E.slice(O, O + 1),
                        _ = new h.default(A.ops).next(),
                        [B, V, at] = g(j.retain, _.insert),
                        ct = v.getHandler(B);
                      return (
                        N.retain(
                          { [B]: ct.invert(V, at) },
                          c.default.invert(j.attributes, _.attributes)
                        ),
                        O + 1
                      );
                    }
                  }
                  return O;
                }, 0),
                N.chop()
              );
            }
            transform(E, N = !1) {
              if (((N = !!N), typeof E == "number"))
                return this.transformPosition(E, N);
              const O = E,
                j = new h.default(this.ops),
                A = new h.default(O.ops),
                _ = new v();
              for (; j.hasNext() || A.hasNext(); )
                if (
                  j.peekType() === "insert" &&
                  (N || A.peekType() !== "insert")
                )
                  _.retain(d.default.length(j.next()));
                else if (A.peekType() === "insert") _.push(A.next());
                else {
                  const B = Math.min(j.peekLength(), A.peekLength()),
                    V = j.next(B),
                    at = A.next(B);
                  if (V.delete) continue;
                  if (at.delete) _.push(at);
                  else {
                    const ct = V.retain,
                      wt = at.retain;
                    let lt = typeof wt == "object" && wt !== null ? wt : B;
                    if (
                      typeof ct == "object" &&
                      ct !== null &&
                      typeof wt == "object" &&
                      wt !== null
                    ) {
                      const Rt = Object.keys(ct)[0];
                      if (Rt === Object.keys(wt)[0]) {
                        const ot = v.getHandler(Rt);
                        ot && (lt = { [Rt]: ot.transform(ct[Rt], wt[Rt], N) });
                      }
                    }
                    _.retain(
                      lt,
                      c.default.transform(V.attributes, at.attributes, N)
                    );
                  }
                }
              return _.chop();
            }
            transformPosition(E, N = !1) {
              N = !!N;
              const O = new h.default(this.ops);
              let j = 0;
              for (; O.hasNext() && j <= E; ) {
                const A = O.peekLength(),
                  _ = O.peekType();
                if ((O.next(), _ === "delete")) {
                  E -= Math.min(A, E - j);
                  continue;
                } else _ === "insert" && (j < E || !N) && (E += A);
                j += A;
              }
              return E;
            }
          }
          (v.Op = d.default),
            (v.OpIterator = h.default),
            (v.AttributeMap = c.default),
            (v.handlers = {}),
            (n.default = v),
            (i.exports = v),
            (i.exports.default = v);
        })($u, $u.exports)),
      $u.exports
    );
  }
  var El = K_();
  const Et = _h(El);
  class $l extends il {
    static value() {}
    optimize() {
      (this.prev || this.next) && this.remove();
    }
    length() {
      return 0;
    }
    value() {
      return "";
    }
  }
  $l.blotName = "break";
  $l.tagName = "BR";
  let Bl = class extends cc {};
  const Z_ = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  };
  function vc(i) {
    return i.replace(/[&<>"']/g, (n) => Z_[n]);
  }
  const aa = class aa extends $h {
    static compare(n, l) {
      const s = aa.order.indexOf(n),
        o = aa.order.indexOf(l);
      return s >= 0 || o >= 0 ? s - o : n === l ? 0 : n < l ? -1 : 1;
    }
    formatAt(n, l, s, o) {
      if (
        aa.compare(this.statics.blotName, s) < 0 &&
        this.scroll.query(s, xt.BLOT)
      ) {
        const c = this.isolate(n, l);
        o && c.wrap(s, o);
      } else super.formatAt(n, l, s, o);
    }
    optimize(n) {
      if (
        (super.optimize(n),
        this.parent instanceof aa &&
          aa.compare(this.statics.blotName, this.parent.statics.blotName) > 0)
      ) {
        const l = this.parent.isolate(this.offset(), this.length());
        this.moveChildren(l), l.wrap(this);
      }
    }
  };
  ht(aa, "allowedChildren", [aa, $l, il, Bl]),
    ht(aa, "order", [
      "cursor",
      "inline",
      "link",
      "underline",
      "strike",
      "italic",
      "bold",
      "script",
      "code",
    ]);
  let oa = aa;
  const Hy = 1;
  class sn extends xo {
    constructor() {
      super(...arguments);
      ht(this, "cache", {});
    }
    delta() {
      return (
        this.cache.delta == null && (this.cache.delta = yb(this)),
        this.cache.delta
      );
    }
    deleteAt(l, s) {
      super.deleteAt(l, s), (this.cache = {});
    }
    formatAt(l, s, o, c) {
      s <= 0 ||
        (this.scroll.query(o, xt.BLOCK)
          ? l + s === this.length() && this.format(o, c)
          : super.formatAt(l, Math.min(s, this.length() - l - 1), o, c),
        (this.cache = {}));
    }
    insertAt(l, s, o) {
      if (o != null) {
        super.insertAt(l, s, o), (this.cache = {});
        return;
      }
      if (s.length === 0) return;
      const c = s.split(`
`),
        d = c.shift();
      d.length > 0 &&
        (l < this.length() - 1 || this.children.tail == null
          ? super.insertAt(Math.min(l, this.length() - 1), d)
          : this.children.tail.insertAt(this.children.tail.length(), d),
        (this.cache = {}));
      let h = this;
      c.reduce(
        (m, g) => ((h = h.split(m, !0)), h.insertAt(0, g), g.length),
        l + d.length
      );
    }
    insertBefore(l, s) {
      const { head: o } = this.children;
      super.insertBefore(l, s),
        o instanceof $l && o.remove(),
        (this.cache = {});
    }
    length() {
      return (
        this.cache.length == null && (this.cache.length = super.length() + Hy),
        this.cache.length
      );
    }
    moveChildren(l, s) {
      super.moveChildren(l, s), (this.cache = {});
    }
    optimize(l) {
      super.optimize(l), (this.cache = {});
    }
    path(l) {
      return super.path(l, !0);
    }
    removeChild(l) {
      super.removeChild(l), (this.cache = {});
    }
    split(l) {
      let s =
        arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
      if (s && (l === 0 || l >= this.length() - Hy)) {
        const c = this.clone();
        return l === 0
          ? (this.parent.insertBefore(c, this), this)
          : (this.parent.insertBefore(c, this.next), c);
      }
      const o = super.split(l, s);
      return (this.cache = {}), o;
    }
  }
  sn.blotName = "block";
  sn.tagName = "P";
  sn.defaultChild = $l;
  sn.allowedChildren = [$l, oa, il, Bl];
  class Sl extends il {
    attach() {
      super.attach(), (this.attributes = new yc(this.domNode));
    }
    delta() {
      return new Et().insert(this.value(), {
        ...this.formats(),
        ...this.attributes.values(),
      });
    }
    format(n, l) {
      const s = this.scroll.query(n, xt.BLOCK_ATTRIBUTE);
      s != null && this.attributes.attribute(s, l);
    }
    formatAt(n, l, s, o) {
      this.format(s, o);
    }
    insertAt(n, l, s) {
      if (s != null) {
        super.insertAt(n, l, s);
        return;
      }
      const o = l.split(`
`),
        c = o.pop(),
        d = o.map((m) => {
          const g = this.scroll.create(sn.blotName);
          return g.insertAt(0, m), g;
        }),
        h = this.split(n);
      d.forEach((m) => {
        this.parent.insertBefore(m, h);
      }),
        c && this.parent.insertBefore(this.scroll.create("text", c), h);
    }
  }
  Sl.scope = xt.BLOCK_BLOT;
  function yb(i) {
    let n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !0;
    return i
      .descendants(hn)
      .reduce(
        (l, s) => (s.length() === 0 ? l : l.insert(s.value(), bl(s, {}, n))),
        new Et()
      )
      .insert(
        `
`,
        bl(i)
      );
  }
  function bl(i) {
    let n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {},
      l = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !0;
    return i == null ||
      ("formats" in i &&
        typeof i.formats == "function" &&
        ((n = { ...n, ...i.formats() }), l && delete n["code-token"]),
      i.parent == null ||
        i.parent.statics.blotName === "scroll" ||
        i.parent.statics.scope !== i.statics.scope)
      ? n
      : bl(i.parent, n, l);
  }
  const yl = class yl extends il {
    static value() {}
    constructor(n, l, s) {
      super(n, l),
        (this.selection = s),
        (this.textNode = document.createTextNode(yl.CONTENTS)),
        this.domNode.appendChild(this.textNode),
        (this.savedLength = 0);
    }
    detach() {
      this.parent != null && this.parent.removeChild(this);
    }
    format(n, l) {
      if (this.savedLength !== 0) {
        super.format(n, l);
        return;
      }
      let s = this,
        o = 0;
      for (; s != null && s.statics.scope !== xt.BLOCK_BLOT; )
        (o += s.offset(s.parent)), (s = s.parent);
      s != null &&
        ((this.savedLength = yl.CONTENTS.length),
        s.optimize(),
        s.formatAt(o, yl.CONTENTS.length, n, l),
        (this.savedLength = 0));
    }
    index(n, l) {
      return n === this.textNode ? 0 : super.index(n, l);
    }
    length() {
      return this.savedLength;
    }
    position() {
      return [this.textNode, this.textNode.data.length];
    }
    remove() {
      super.remove(), (this.parent = null);
    }
    restore() {
      if (this.selection.composing || this.parent == null) return null;
      const n = this.selection.getNativeRange();
      for (
        ;
        this.domNode.lastChild != null &&
        this.domNode.lastChild !== this.textNode;

      )
        this.domNode.parentNode.insertBefore(
          this.domNode.lastChild,
          this.domNode
        );
      const l = this.prev instanceof Bl ? this.prev : null,
        s = l ? l.length() : 0,
        o = this.next instanceof Bl ? this.next : null,
        c = o ? o.text : "",
        { textNode: d } = this,
        h = d.data.split(yl.CONTENTS).join("");
      d.data = yl.CONTENTS;
      let m;
      if (l)
        (m = l), (h || o) && (l.insertAt(l.length(), h + c), o && o.remove());
      else if (o) (m = o), o.insertAt(0, h);
      else {
        const g = document.createTextNode(h);
        (m = this.scroll.create(g)), this.parent.insertBefore(m, this);
      }
      if ((this.remove(), n)) {
        const g = (E, N) =>
            l && E === l.domNode
              ? N
              : E === d
              ? s + N - 1
              : o && E === o.domNode
              ? s + h.length + N
              : null,
          v = g(n.start.node, n.start.offset),
          T = g(n.end.node, n.end.offset);
        if (v !== null && T !== null)
          return {
            startNode: m.domNode,
            startOffset: v,
            endNode: m.domNode,
            endOffset: T,
          };
      }
      return null;
    }
    update(n, l) {
      if (
        n.some((s) => s.type === "characterData" && s.target === this.textNode)
      ) {
        const s = this.restore();
        s && (l.range = s);
      }
    }
    optimize(n) {
      super.optimize(n);
      let { parent: l } = this;
      for (; l; ) {
        if (l.domNode.tagName === "A") {
          (this.savedLength = yl.CONTENTS.length),
            l.isolate(this.offset(l), this.length()).unwrap(),
            (this.savedLength = 0);
          break;
        }
        l = l.parent;
      }
    }
    value() {
      return "";
    }
  };
  ht(yl, "blotName", "cursor"),
    ht(yl, "className", "ql-cursor"),
    ht(yl, "tagName", "span"),
    ht(yl, "CONTENTS", "\uFEFF");
  let sr = yl;
  var Id = { exports: {} },
    Iy;
  function Q_() {
    return (
      Iy ||
        ((Iy = 1),
        (function (i) {
          var n = Object.prototype.hasOwnProperty,
            l = "~";
          function s() {}
          Object.create &&
            ((s.prototype = Object.create(null)),
            new s().__proto__ || (l = !1));
          function o(m, g, v) {
            (this.fn = m), (this.context = g), (this.once = v || !1);
          }
          function c(m, g, v, T, E) {
            if (typeof v != "function")
              throw new TypeError("The listener must be a function");
            var N = new o(v, T || m, E),
              O = l ? l + g : g;
            return (
              m._events[O]
                ? m._events[O].fn
                  ? (m._events[O] = [m._events[O], N])
                  : m._events[O].push(N)
                : ((m._events[O] = N), m._eventsCount++),
              m
            );
          }
          function d(m, g) {
            --m._eventsCount === 0
              ? (m._events = new s())
              : delete m._events[g];
          }
          function h() {
            (this._events = new s()), (this._eventsCount = 0);
          }
          (h.prototype.eventNames = function () {
            var g = [],
              v,
              T;
            if (this._eventsCount === 0) return g;
            for (T in (v = this._events))
              n.call(v, T) && g.push(l ? T.slice(1) : T);
            return Object.getOwnPropertySymbols
              ? g.concat(Object.getOwnPropertySymbols(v))
              : g;
          }),
            (h.prototype.listeners = function (g) {
              var v = l ? l + g : g,
                T = this._events[v];
              if (!T) return [];
              if (T.fn) return [T.fn];
              for (var E = 0, N = T.length, O = new Array(N); E < N; E++)
                O[E] = T[E].fn;
              return O;
            }),
            (h.prototype.listenerCount = function (g) {
              var v = l ? l + g : g,
                T = this._events[v];
              return T ? (T.fn ? 1 : T.length) : 0;
            }),
            (h.prototype.emit = function (g, v, T, E, N, O) {
              var j = l ? l + g : g;
              if (!this._events[j]) return !1;
              var A = this._events[j],
                _ = arguments.length,
                B,
                V;
              if (A.fn) {
                switch (
                  (A.once && this.removeListener(g, A.fn, void 0, !0), _)
                ) {
                  case 1:
                    return A.fn.call(A.context), !0;
                  case 2:
                    return A.fn.call(A.context, v), !0;
                  case 3:
                    return A.fn.call(A.context, v, T), !0;
                  case 4:
                    return A.fn.call(A.context, v, T, E), !0;
                  case 5:
                    return A.fn.call(A.context, v, T, E, N), !0;
                  case 6:
                    return A.fn.call(A.context, v, T, E, N, O), !0;
                }
                for (V = 1, B = new Array(_ - 1); V < _; V++)
                  B[V - 1] = arguments[V];
                A.fn.apply(A.context, B);
              } else {
                var at = A.length,
                  ct;
                for (V = 0; V < at; V++)
                  switch (
                    (A[V].once && this.removeListener(g, A[V].fn, void 0, !0),
                    _)
                  ) {
                    case 1:
                      A[V].fn.call(A[V].context);
                      break;
                    case 2:
                      A[V].fn.call(A[V].context, v);
                      break;
                    case 3:
                      A[V].fn.call(A[V].context, v, T);
                      break;
                    case 4:
                      A[V].fn.call(A[V].context, v, T, E);
                      break;
                    default:
                      if (!B)
                        for (ct = 1, B = new Array(_ - 1); ct < _; ct++)
                          B[ct - 1] = arguments[ct];
                      A[V].fn.apply(A[V].context, B);
                  }
              }
              return !0;
            }),
            (h.prototype.on = function (g, v, T) {
              return c(this, g, v, T, !1);
            }),
            (h.prototype.once = function (g, v, T) {
              return c(this, g, v, T, !0);
            }),
            (h.prototype.removeListener = function (g, v, T, E) {
              var N = l ? l + g : g;
              if (!this._events[N]) return this;
              if (!v) return d(this, N), this;
              var O = this._events[N];
              if (O.fn)
                O.fn === v &&
                  (!E || O.once) &&
                  (!T || O.context === T) &&
                  d(this, N);
              else {
                for (var j = 0, A = [], _ = O.length; j < _; j++)
                  (O[j].fn !== v ||
                    (E && !O[j].once) ||
                    (T && O[j].context !== T)) &&
                    A.push(O[j]);
                A.length
                  ? (this._events[N] = A.length === 1 ? A[0] : A)
                  : d(this, N);
              }
              return this;
            }),
            (h.prototype.removeAllListeners = function (g) {
              var v;
              return (
                g
                  ? ((v = l ? l + g : g), this._events[v] && d(this, v))
                  : ((this._events = new s()), (this._eventsCount = 0)),
                this
              );
            }),
            (h.prototype.off = h.prototype.removeListener),
            (h.prototype.addListener = h.prototype.on),
            (h.prefixed = l),
            (h.EventEmitter = h),
            (i.exports = h);
        })(Id)),
      Id.exports
    );
  }
  var J_ = Q_();
  const P_ = _h(J_),
    ph = new WeakMap(),
    gh = ["error", "warn", "log", "info"];
  let yh = "warn";
  function bb(i) {
    if (yh && gh.indexOf(i) <= gh.indexOf(yh)) {
      for (
        var n = arguments.length, l = new Array(n > 1 ? n - 1 : 0), s = 1;
        s < n;
        s++
      )
        l[s - 1] = arguments[s];
      console[i](...l);
    }
  }
  function $a(i) {
    return gh.reduce((n, l) => ((n[l] = bb.bind(console, l, i)), n), {});
  }
  $a.level = (i) => {
    yh = i;
  };
  bb.level = $a.level;
  const Gd = $a("quill:events"),
    W_ = ["selectionchange", "mousedown", "mouseup", "click"];
  W_.forEach((i) => {
    document.addEventListener(i, function () {
      for (var n = arguments.length, l = new Array(n), s = 0; s < n; s++)
        l[s] = arguments[s];
      Array.from(document.querySelectorAll(".ql-container")).forEach((o) => {
        const c = ph.get(o);
        c && c.emitter && c.emitter.handleDOM(...l);
      });
    });
  });
  class yt extends P_ {
    constructor() {
      super(), (this.domListeners = {}), this.on("error", Gd.error);
    }
    emit() {
      for (var n = arguments.length, l = new Array(n), s = 0; s < n; s++)
        l[s] = arguments[s];
      return Gd.log.call(Gd, ...l), super.emit(...l);
    }
    handleDOM(n) {
      for (
        var l = arguments.length, s = new Array(l > 1 ? l - 1 : 0), o = 1;
        o < l;
        o++
      )
        s[o - 1] = arguments[o];
      (this.domListeners[n.type] || []).forEach((c) => {
        let { node: d, handler: h } = c;
        (n.target === d || d.contains(n.target)) && h(n, ...s);
      });
    }
    listenDOM(n, l, s) {
      this.domListeners[n] || (this.domListeners[n] = []),
        this.domListeners[n].push({ node: l, handler: s });
    }
  }
  ht(yt, "events", {
    EDITOR_CHANGE: "editor-change",
    SCROLL_BEFORE_UPDATE: "scroll-before-update",
    SCROLL_BLOT_MOUNT: "scroll-blot-mount",
    SCROLL_BLOT_UNMOUNT: "scroll-blot-unmount",
    SCROLL_OPTIMIZE: "scroll-optimize",
    SCROLL_UPDATE: "scroll-update",
    SCROLL_EMBED_UPDATE: "scroll-embed-update",
    SELECTION_CHANGE: "selection-change",
    TEXT_CHANGE: "text-change",
    COMPOSITION_BEFORE_START: "composition-before-start",
    COMPOSITION_START: "composition-start",
    COMPOSITION_BEFORE_END: "composition-before-end",
    COMPOSITION_END: "composition-end",
  }),
    ht(yt, "sources", { API: "api", SILENT: "silent", USER: "user" });
  const $d = $a("quill:selection");
  class is {
    constructor(n) {
      let l =
        arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
      (this.index = n), (this.length = l);
    }
  }
  class F_ {
    constructor(n, l) {
      (this.emitter = l),
        (this.scroll = n),
        (this.composing = !1),
        (this.mouseDown = !1),
        (this.root = this.scroll.domNode),
        (this.cursor = this.scroll.create("cursor", this)),
        (this.savedRange = new is(0, 0)),
        (this.lastRange = this.savedRange),
        (this.lastNative = null),
        this.handleComposition(),
        this.handleDragging(),
        this.emitter.listenDOM("selectionchange", document, () => {
          !this.mouseDown &&
            !this.composing &&
            setTimeout(this.update.bind(this, yt.sources.USER), 1);
        }),
        this.emitter.on(yt.events.SCROLL_BEFORE_UPDATE, () => {
          if (!this.hasFocus()) return;
          const s = this.getNativeRange();
          s != null &&
            s.start.node !== this.cursor.textNode &&
            this.emitter.once(yt.events.SCROLL_UPDATE, (o, c) => {
              try {
                this.root.contains(s.start.node) &&
                  this.root.contains(s.end.node) &&
                  this.setNativeRange(
                    s.start.node,
                    s.start.offset,
                    s.end.node,
                    s.end.offset
                  );
                const d = c.some(
                  (h) =>
                    h.type === "characterData" ||
                    h.type === "childList" ||
                    (h.type === "attributes" && h.target === this.root)
                );
                this.update(d ? yt.sources.SILENT : o);
              } catch {}
            });
        }),
        this.emitter.on(yt.events.SCROLL_OPTIMIZE, (s, o) => {
          if (o.range) {
            const {
              startNode: c,
              startOffset: d,
              endNode: h,
              endOffset: m,
            } = o.range;
            this.setNativeRange(c, d, h, m), this.update(yt.sources.SILENT);
          }
        }),
        this.update(yt.sources.SILENT);
    }
    handleComposition() {
      this.emitter.on(yt.events.COMPOSITION_BEFORE_START, () => {
        this.composing = !0;
      }),
        this.emitter.on(yt.events.COMPOSITION_END, () => {
          if (((this.composing = !1), this.cursor.parent)) {
            const n = this.cursor.restore();
            if (!n) return;
            setTimeout(() => {
              this.setNativeRange(
                n.startNode,
                n.startOffset,
                n.endNode,
                n.endOffset
              );
            }, 1);
          }
        });
    }
    handleDragging() {
      this.emitter.listenDOM("mousedown", document.body, () => {
        this.mouseDown = !0;
      }),
        this.emitter.listenDOM("mouseup", document.body, () => {
          (this.mouseDown = !1), this.update(yt.sources.USER);
        });
    }
    focus() {
      this.hasFocus() ||
        (this.root.focus({ preventScroll: !0 }),
        this.setRange(this.savedRange));
    }
    format(n, l) {
      this.scroll.update();
      const s = this.getNativeRange();
      if (
        !(s == null || !s.native.collapsed || this.scroll.query(n, xt.BLOCK))
      ) {
        if (s.start.node !== this.cursor.textNode) {
          const o = this.scroll.find(s.start.node, !1);
          if (o == null) return;
          if (o instanceof hn) {
            const c = o.split(s.start.offset);
            o.parent.insertBefore(this.cursor, c);
          } else o.insertBefore(this.cursor, s.start.node);
          this.cursor.attach();
        }
        this.cursor.format(n, l),
          this.scroll.optimize(),
          this.setNativeRange(
            this.cursor.textNode,
            this.cursor.textNode.data.length
          ),
          this.update();
      }
    }
    getBounds(n) {
      let l =
        arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
      const s = this.scroll.length();
      (n = Math.min(n, s - 1)), (l = Math.min(n + l, s - 1) - n);
      let o,
        [c, d] = this.scroll.leaf(n);
      if (c == null) return null;
      if (l > 0 && d === c.length()) {
        const [v] = this.scroll.leaf(n + 1);
        if (v) {
          const [T] = this.scroll.line(n),
            [E] = this.scroll.line(n + 1);
          T === E && ((c = v), (d = 0));
        }
      }
      [o, d] = c.position(d, !0);
      const h = document.createRange();
      if (l > 0)
        return (
          h.setStart(o, d),
          ([c, d] = this.scroll.leaf(n + l)),
          c == null
            ? null
            : (([o, d] = c.position(d, !0)),
              h.setEnd(o, d),
              h.getBoundingClientRect())
        );
      let m = "left",
        g;
      if (o instanceof Text) {
        if (!o.data.length) return null;
        d < o.data.length
          ? (h.setStart(o, d), h.setEnd(o, d + 1))
          : (h.setStart(o, d - 1), h.setEnd(o, d), (m = "right")),
          (g = h.getBoundingClientRect());
      } else {
        if (!(c.domNode instanceof Element)) return null;
        (g = c.domNode.getBoundingClientRect()), d > 0 && (m = "right");
      }
      return {
        bottom: g.top + g.height,
        height: g.height,
        left: g[m],
        right: g[m],
        top: g.top,
        width: 0,
      };
    }
    getNativeRange() {
      const n = document.getSelection();
      if (n == null || n.rangeCount <= 0) return null;
      const l = n.getRangeAt(0);
      if (l == null) return null;
      const s = this.normalizeNative(l);
      return $d.info("getNativeRange", s), s;
    }
    getRange() {
      const n = this.scroll.domNode;
      if ("isConnected" in n && !n.isConnected) return [null, null];
      const l = this.getNativeRange();
      return l == null ? [null, null] : [this.normalizedToRange(l), l];
    }
    hasFocus() {
      return (
        document.activeElement === this.root ||
        (document.activeElement != null &&
          Yd(this.root, document.activeElement))
      );
    }
    normalizedToRange(n) {
      const l = [[n.start.node, n.start.offset]];
      n.native.collapsed || l.push([n.end.node, n.end.offset]);
      const s = l.map((d) => {
          const [h, m] = d,
            g = this.scroll.find(h, !0),
            v = g.offset(this.scroll);
          return m === 0
            ? v
            : g instanceof hn
            ? v + g.index(h, m)
            : v + g.length();
        }),
        o = Math.min(Math.max(...s), this.scroll.length() - 1),
        c = Math.min(o, ...s);
      return new is(c, o - c);
    }
    normalizeNative(n) {
      if (
        !Yd(this.root, n.startContainer) ||
        (!n.collapsed && !Yd(this.root, n.endContainer))
      )
        return null;
      const l = {
        start: { node: n.startContainer, offset: n.startOffset },
        end: { node: n.endContainer, offset: n.endOffset },
        native: n,
      };
      return (
        [l.start, l.end].forEach((s) => {
          let { node: o, offset: c } = s;
          for (; !(o instanceof Text) && o.childNodes.length > 0; )
            if (o.childNodes.length > c) (o = o.childNodes[c]), (c = 0);
            else if (o.childNodes.length === c)
              (o = o.lastChild),
                o instanceof Text
                  ? (c = o.data.length)
                  : o.childNodes.length > 0
                  ? (c = o.childNodes.length)
                  : (c = o.childNodes.length + 1);
            else break;
          (s.node = o), (s.offset = c);
        }),
        l
      );
    }
    rangeToNative(n) {
      const l = this.scroll.length(),
        s = (o, c) => {
          o = Math.min(l - 1, o);
          const [d, h] = this.scroll.leaf(o);
          return d ? d.position(h, c) : [null, -1];
        };
      return [...s(n.index, !1), ...s(n.index + n.length, !0)];
    }
    setNativeRange(n, l) {
      let s =
          arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : n,
        o = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : l,
        c = arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : !1;
      if (
        ($d.info("setNativeRange", n, l, s, o),
        n != null &&
          (this.root.parentNode == null ||
            n.parentNode == null ||
            s.parentNode == null))
      )
        return;
      const d = document.getSelection();
      if (d != null)
        if (n != null) {
          this.hasFocus() || this.root.focus({ preventScroll: !0 });
          const { native: h } = this.getNativeRange() || {};
          if (
            h == null ||
            c ||
            n !== h.startContainer ||
            l !== h.startOffset ||
            s !== h.endContainer ||
            o !== h.endOffset
          ) {
            n instanceof Element &&
              n.tagName === "BR" &&
              ((l = Array.from(n.parentNode.childNodes).indexOf(n)),
              (n = n.parentNode)),
              s instanceof Element &&
                s.tagName === "BR" &&
                ((o = Array.from(s.parentNode.childNodes).indexOf(s)),
                (s = s.parentNode));
            const m = document.createRange();
            m.setStart(n, l),
              m.setEnd(s, o),
              d.removeAllRanges(),
              d.addRange(m);
          }
        } else d.removeAllRanges(), this.root.blur();
    }
    setRange(n) {
      let l =
          arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1,
        s =
          arguments.length > 2 && arguments[2] !== void 0
            ? arguments[2]
            : yt.sources.API;
      if (
        (typeof l == "string" && ((s = l), (l = !1)),
        $d.info("setRange", n),
        n != null)
      ) {
        const o = this.rangeToNative(n);
        this.setNativeRange(...o, l);
      } else this.setNativeRange(null);
      this.update(s);
    }
    update() {
      let n =
        arguments.length > 0 && arguments[0] !== void 0
          ? arguments[0]
          : yt.sources.USER;
      const l = this.lastRange,
        [s, o] = this.getRange();
      if (
        ((this.lastRange = s),
        (this.lastNative = o),
        this.lastRange != null && (this.savedRange = this.lastRange),
        !Oi(l, this.lastRange))
      ) {
        if (
          !this.composing &&
          o != null &&
          o.native.collapsed &&
          o.start.node !== this.cursor.textNode
        ) {
          const d = this.cursor.restore();
          d &&
            this.setNativeRange(
              d.startNode,
              d.startOffset,
              d.endNode,
              d.endOffset
            );
        }
        const c = [yt.events.SELECTION_CHANGE, er(this.lastRange), er(l), n];
        this.emitter.emit(yt.events.EDITOR_CHANGE, ...c),
          n !== yt.sources.SILENT && this.emitter.emit(...c);
      }
    }
  }
  function Yd(i, n) {
    try {
      n.parentNode;
    } catch {
      return !1;
    }
    return i.contains(n);
  }
  const tw = /^[ -~]*$/;
  class ew {
    constructor(n) {
      (this.scroll = n), (this.delta = this.getDelta());
    }
    applyDelta(n) {
      this.scroll.update();
      let l = this.scroll.length();
      this.scroll.batchStart();
      const s = Gy(n),
        o = new Et();
      return (
        lw(s.ops.slice()).reduce((d, h) => {
          const m = El.Op.length(h);
          let g = h.attributes || {},
            v = !1,
            T = !1;
          if (h.insert != null) {
            if ((o.retain(m), typeof h.insert == "string")) {
              const O = h.insert;
              (T =
                !O.endsWith(`
`) &&
                (l <= d || !!this.scroll.descendant(Sl, d)[0])),
                this.scroll.insertAt(d, O);
              const [j, A] = this.scroll.line(d);
              let _ = Di({}, bl(j));
              if (j instanceof sn) {
                const [B] = j.descendant(hn, A);
                B && (_ = Di(_, bl(B)));
              }
              g = El.AttributeMap.diff(_, g) || {};
            } else if (typeof h.insert == "object") {
              const O = Object.keys(h.insert)[0];
              if (O == null) return d;
              const j = this.scroll.query(O, xt.INLINE) != null;
              if (j) (l <= d || this.scroll.descendant(Sl, d)[0]) && (T = !0);
              else if (d > 0) {
                const [A, _] = this.scroll.descendant(hn, d - 1);
                A instanceof Bl
                  ? A.value()[_] !==
                      `
` && (v = !0)
                  : A instanceof il &&
                    A.statics.scope === xt.INLINE_BLOT &&
                    (v = !0);
              }
              if ((this.scroll.insertAt(d, O, h.insert[O]), j)) {
                const [A] = this.scroll.descendant(hn, d);
                if (A) {
                  const _ = Di({}, bl(A));
                  g = El.AttributeMap.diff(_, g) || {};
                }
              }
            }
            l += m;
          } else if (
            (o.push(h), h.retain !== null && typeof h.retain == "object")
          ) {
            const O = Object.keys(h.retain)[0];
            if (O == null) return d;
            this.scroll.updateEmbedAt(d, O, h.retain[O]);
          }
          Object.keys(g).forEach((O) => {
            this.scroll.formatAt(d, m, O, g[O]);
          });
          const E = v ? 1 : 0,
            N = T ? 1 : 0;
          return (l += E + N), o.retain(E), o.delete(N), d + m + E + N;
        }, 0),
        o.reduce(
          (d, h) =>
            typeof h.delete == "number"
              ? (this.scroll.deleteAt(d, h.delete), d)
              : d + El.Op.length(h),
          0
        ),
        this.scroll.batchEnd(),
        this.scroll.optimize(),
        this.update(s)
      );
    }
    deleteText(n, l) {
      return (
        this.scroll.deleteAt(n, l), this.update(new Et().retain(n).delete(l))
      );
    }
    formatLine(n, l) {
      let s =
        arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
      this.scroll.update(),
        Object.keys(s).forEach((c) => {
          this.scroll.lines(n, Math.max(l, 1)).forEach((d) => {
            d.format(c, s[c]);
          });
        }),
        this.scroll.optimize();
      const o = new Et().retain(n).retain(l, er(s));
      return this.update(o);
    }
    formatText(n, l) {
      let s =
        arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
      Object.keys(s).forEach((c) => {
        this.scroll.formatAt(n, l, c, s[c]);
      });
      const o = new Et().retain(n).retain(l, er(s));
      return this.update(o);
    }
    getContents(n, l) {
      return this.delta.slice(n, n + l);
    }
    getDelta() {
      return this.scroll
        .lines()
        .reduce((n, l) => n.concat(l.delta()), new Et());
    }
    getFormat(n) {
      let l =
          arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0,
        s = [],
        o = [];
      l === 0
        ? this.scroll.path(n).forEach((h) => {
            const [m] = h;
            m instanceof sn ? s.push(m) : m instanceof hn && o.push(m);
          })
        : ((s = this.scroll.lines(n, l)),
          (o = this.scroll.descendants(hn, n, l)));
      const [c, d] = [s, o].map((h) => {
        const m = h.shift();
        if (m == null) return {};
        let g = bl(m);
        for (; Object.keys(g).length > 0; ) {
          const v = h.shift();
          if (v == null) return g;
          g = nw(bl(v), g);
        }
        return g;
      });
      return { ...c, ...d };
    }
    getHTML(n, l) {
      const [s, o] = this.scroll.line(n);
      if (s) {
        const c = s.length();
        return s.length() >= o + l && !(o === 0 && l === c)
          ? To(s, o, l, !0)
          : To(this.scroll, n, l, !0);
      }
      return "";
    }
    getText(n, l) {
      return this.getContents(n, l)
        .filter((s) => typeof s.insert == "string")
        .map((s) => s.insert)
        .join("");
    }
    insertContents(n, l) {
      const s = Gy(l),
        o = new Et().retain(n).concat(s);
      return this.scroll.insertContents(n, s), this.update(o);
    }
    insertEmbed(n, l, s) {
      return (
        this.scroll.insertAt(n, l, s),
        this.update(new Et().retain(n).insert({ [l]: s }))
      );
    }
    insertText(n, l) {
      let s =
        arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
      return (
        (l = l
          .replace(
            /\r\n/g,
            `
`
          )
          .replace(
            /\r/g,
            `
`
          )),
        this.scroll.insertAt(n, l),
        Object.keys(s).forEach((o) => {
          this.scroll.formatAt(n, l.length, o, s[o]);
        }),
        this.update(new Et().retain(n).insert(l, er(s)))
      );
    }
    isBlank() {
      if (this.scroll.children.length === 0) return !0;
      if (this.scroll.children.length > 1) return !1;
      const n = this.scroll.children.head;
      if ((n == null ? void 0 : n.statics.blotName) !== sn.blotName) return !1;
      const l = n;
      return l.children.length > 1 ? !1 : l.children.head instanceof $l;
    }
    removeFormat(n, l) {
      const s = this.getText(n, l),
        [o, c] = this.scroll.line(n + l);
      let d = 0,
        h = new Et();
      o != null &&
        ((d = o.length() - c),
        (h = o.delta().slice(c, c + d - 1).insert(`
`)));
      const g = this.getContents(n, l + d).diff(new Et().insert(s).concat(h)),
        v = new Et().retain(n).concat(g);
      return this.applyDelta(v);
    }
    update(n) {
      let l =
          arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : [],
        s =
          arguments.length > 2 && arguments[2] !== void 0
            ? arguments[2]
            : void 0;
      const o = this.delta;
      if (
        l.length === 1 &&
        l[0].type === "characterData" &&
        l[0].target.data.match(tw) &&
        this.scroll.find(l[0].target)
      ) {
        const c = this.scroll.find(l[0].target),
          d = bl(c),
          h = c.offset(this.scroll),
          m = l[0].oldValue.replace(sr.CONTENTS, ""),
          g = new Et().insert(m),
          v = new Et().insert(c.value()),
          T = s && {
            oldRange: $y(s.oldRange, -h),
            newRange: $y(s.newRange, -h),
          };
        (n = new Et()
          .retain(h)
          .concat(g.diff(v, T))
          .reduce(
            (N, O) => (O.insert ? N.insert(O.insert, d) : N.push(O)),
            new Et()
          )),
          (this.delta = o.compose(n));
      } else
        (this.delta = this.getDelta()),
          (!n || !Oi(o.compose(n), this.delta)) && (n = o.diff(this.delta, s));
      return n;
    }
  }
  function Ps(i, n, l) {
    if (i.length === 0) {
      const [N] = Vd(l.pop());
      return n <= 0 ? `</li></${N}>` : `</li></${N}>${Ps([], n - 1, l)}`;
    }
    const [{ child: s, offset: o, length: c, indent: d, type: h }, ...m] = i,
      [g, v] = Vd(h);
    if (d > n)
      return (
        l.push(h),
        d === n + 1
          ? `<${g}><li${v}>${To(s, o, c)}${Ps(m, d, l)}`
          : `<${g}><li>${Ps(i, n + 1, l)}`
      );
    const T = l[l.length - 1];
    if (d === n && h === T) return `</li><li${v}>${To(s, o, c)}${Ps(m, d, l)}`;
    const [E] = Vd(l.pop());
    return `</li></${E}>${Ps(i, n - 1, l)}`;
  }
  function To(i, n, l) {
    let s = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : !1;
    if ("html" in i && typeof i.html == "function") return i.html(n, l);
    if (i instanceof Bl)
      return vc(i.value().slice(n, n + l)).replaceAll(" ", "&nbsp;");
    if (i instanceof zl) {
      if (i.statics.blotName === "list-container") {
        const g = [];
        return (
          i.children.forEachAt(n, l, (v, T, E) => {
            const N =
              "formats" in v && typeof v.formats == "function"
                ? v.formats()
                : {};
            g.push({
              child: v,
              offset: T,
              length: E,
              indent: N.indent || 0,
              type: N.list,
            });
          }),
          Ps(g, -1, [])
        );
      }
      const o = [];
      if (
        (i.children.forEachAt(n, l, (g, v, T) => {
          o.push(To(g, v, T));
        }),
        s || i.statics.blotName === "list")
      )
        return o.join("");
      const { outerHTML: c, innerHTML: d } = i.domNode,
        [h, m] = c.split(`>${d}<`);
      return h === "<table"
        ? `<table style="border: 1px solid #000;">${o.join("")}<${m}`
        : `${h}>${o.join("")}<${m}`;
    }
    return i.domNode instanceof Element ? i.domNode.outerHTML : "";
  }
  function nw(i, n) {
    return Object.keys(n).reduce((l, s) => {
      if (i[s] == null) return l;
      const o = n[s];
      return (
        o === i[s]
          ? (l[s] = o)
          : Array.isArray(o)
          ? o.indexOf(i[s]) < 0
            ? (l[s] = o.concat([i[s]]))
            : (l[s] = o)
          : (l[s] = [o, i[s]]),
        l
      );
    }, {});
  }
  function Vd(i) {
    const n = i === "ordered" ? "ol" : "ul";
    switch (i) {
      case "checked":
        return [n, ' data-list="checked"'];
      case "unchecked":
        return [n, ' data-list="unchecked"'];
      default:
        return [n, ""];
    }
  }
  function Gy(i) {
    return i.reduce((n, l) => {
      if (typeof l.insert == "string") {
        const s = l.insert
          .replace(
            /\r\n/g,
            `
`
          )
          .replace(
            /\r/g,
            `
`
          );
        return n.insert(s, l.attributes);
      }
      return n.push(l);
    }, new Et());
  }
  function $y(i, n) {
    let { index: l, length: s } = i;
    return new is(l + n, s);
  }
  function lw(i) {
    const n = [];
    return (
      i.forEach((l) => {
        typeof l.insert == "string"
          ? l.insert
              .split(
                `
`
              )
              .forEach((o, c) => {
                c &&
                  n.push({
                    insert: `
`,
                    attributes: l.attributes,
                  }),
                  o && n.push({ insert: o, attributes: l.attributes });
              })
          : n.push(l);
      }),
      n
    );
  }
  class Yl {
    constructor(n) {
      let l =
        arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
      (this.quill = n), (this.options = l);
    }
  }
  ht(Yl, "DEFAULTS", {});
  const Ku = "\uFEFF";
  class Vh extends il {
    constructor(n, l) {
      super(n, l),
        (this.contentNode = document.createElement("span")),
        this.contentNode.setAttribute("contenteditable", "false"),
        Array.from(this.domNode.childNodes).forEach((s) => {
          this.contentNode.appendChild(s);
        }),
        (this.leftGuard = document.createTextNode(Ku)),
        (this.rightGuard = document.createTextNode(Ku)),
        this.domNode.appendChild(this.leftGuard),
        this.domNode.appendChild(this.contentNode),
        this.domNode.appendChild(this.rightGuard);
    }
    index(n, l) {
      return n === this.leftGuard
        ? 0
        : n === this.rightGuard
        ? 1
        : super.index(n, l);
    }
    restore(n) {
      let l = null,
        s;
      const o = n.data.split(Ku).join("");
      if (n === this.leftGuard)
        if (this.prev instanceof Bl) {
          const c = this.prev.length();
          this.prev.insertAt(c, o),
            (l = { startNode: this.prev.domNode, startOffset: c + o.length });
        } else
          (s = document.createTextNode(o)),
            this.parent.insertBefore(this.scroll.create(s), this),
            (l = { startNode: s, startOffset: o.length });
      else
        n === this.rightGuard &&
          (this.next instanceof Bl
            ? (this.next.insertAt(0, o),
              (l = { startNode: this.next.domNode, startOffset: o.length }))
            : ((s = document.createTextNode(o)),
              this.parent.insertBefore(this.scroll.create(s), this.next),
              (l = { startNode: s, startOffset: o.length })));
      return (n.data = Ku), l;
    }
    update(n, l) {
      n.forEach((s) => {
        if (
          s.type === "characterData" &&
          (s.target === this.leftGuard || s.target === this.rightGuard)
        ) {
          const o = this.restore(s.target);
          o && (l.range = o);
        }
      });
    }
  }
  class aw {
    constructor(n, l) {
      ht(this, "isComposing", !1);
      (this.scroll = n), (this.emitter = l), this.setupListeners();
    }
    setupListeners() {
      this.scroll.domNode.addEventListener("compositionstart", (n) => {
        this.isComposing || this.handleCompositionStart(n);
      }),
        this.scroll.domNode.addEventListener("compositionend", (n) => {
          this.isComposing &&
            queueMicrotask(() => {
              this.handleCompositionEnd(n);
            });
        });
    }
    handleCompositionStart(n) {
      const l =
        n.target instanceof Node ? this.scroll.find(n.target, !0) : null;
      l &&
        !(l instanceof Vh) &&
        (this.emitter.emit(yt.events.COMPOSITION_BEFORE_START, n),
        this.scroll.batchStart(),
        this.emitter.emit(yt.events.COMPOSITION_START, n),
        (this.isComposing = !0));
    }
    handleCompositionEnd(n) {
      this.emitter.emit(yt.events.COMPOSITION_BEFORE_END, n),
        this.scroll.batchEnd(),
        this.emitter.emit(yt.events.COMPOSITION_END, n),
        (this.isComposing = !1);
    }
  }
  const go = class go {
    constructor(n, l) {
      ht(this, "modules", {});
      (this.quill = n), (this.options = l);
    }
    init() {
      Object.keys(this.options.modules).forEach((n) => {
        this.modules[n] == null && this.addModule(n);
      });
    }
    addModule(n) {
      const l = this.quill.constructor.import(`modules/${n}`);
      return (
        (this.modules[n] = new l(this.quill, this.options.modules[n] || {})),
        this.modules[n]
      );
    }
  };
  ht(go, "DEFAULTS", { modules: {} }), ht(go, "themes", { default: go });
  let rr = go;
  const iw = (i) => i.parentElement || i.getRootNode().host || null,
    sw = (i) => {
      const n = i.getBoundingClientRect(),
        l = ("offsetWidth" in i && Math.abs(n.width) / i.offsetWidth) || 1,
        s = ("offsetHeight" in i && Math.abs(n.height) / i.offsetHeight) || 1;
      return {
        top: n.top,
        right: n.left + i.clientWidth * l,
        bottom: n.top + i.clientHeight * s,
        left: n.left,
      };
    },
    Zu = (i) => {
      const n = parseInt(i, 10);
      return Number.isNaN(n) ? 0 : n;
    },
    Yy = (i, n, l, s, o, c) =>
      i < l && n > s
        ? 0
        : i < l
        ? -(l - i + o)
        : n > s
        ? n - i > s - l
          ? i + o - l
          : n - s + c
        : 0,
    rw = (i, n) => {
      var c, d, h;
      const l = i.ownerDocument;
      let s = n,
        o = i;
      for (; o; ) {
        const m = o === l.body,
          g = m
            ? {
                top: 0,
                right:
                  ((c = window.visualViewport) == null ? void 0 : c.width) ??
                  l.documentElement.clientWidth,
                bottom:
                  ((d = window.visualViewport) == null ? void 0 : d.height) ??
                  l.documentElement.clientHeight,
                left: 0,
              }
            : sw(o),
          v = getComputedStyle(o),
          T = Yy(
            s.left,
            s.right,
            g.left,
            g.right,
            Zu(v.scrollPaddingLeft),
            Zu(v.scrollPaddingRight)
          ),
          E = Yy(
            s.top,
            s.bottom,
            g.top,
            g.bottom,
            Zu(v.scrollPaddingTop),
            Zu(v.scrollPaddingBottom)
          );
        if (T || E)
          if (m) (h = l.defaultView) == null || h.scrollBy(T, E);
          else {
            const { scrollLeft: N, scrollTop: O } = o;
            E && (o.scrollTop += E), T && (o.scrollLeft += T);
            const j = o.scrollLeft - N,
              A = o.scrollTop - O;
            s = {
              left: s.left - j,
              top: s.top - A,
              right: s.right - j,
              bottom: s.bottom - A,
            };
          }
        o = m || v.position === "fixed" ? null : iw(o);
      }
    },
    ow = 100,
    uw = ["block", "break", "cursor", "inline", "scroll", "text"],
    cw = (i, n, l) => {
      const s = new ir();
      return (
        uw.forEach((o) => {
          const c = n.query(o);
          c && s.register(c);
        }),
        i.forEach((o) => {
          let c = n.query(o);
          c ||
            l.error(
              `Cannot register "${o}" specified in "formats" config. Are you sure it was registered?`
            );
          let d = 0;
          for (; c; )
            if (
              (s.register(c),
              (c = "blotName" in c ? c.requiredContainer ?? null : null),
              (d += 1),
              d > ow)
            ) {
              l.error(
                `Cycle detected in registering blot requiredContainer: "${o}"`
              );
              break;
            }
        }),
        s
      );
    },
    lr = $a("quill"),
    Qu = new ir();
  zl.uiClass = "ql-ui";
  const Ml = class Ml {
    static debug(n) {
      n === !0 && (n = "log"), $a.level(n);
    }
    static find(n) {
      let l =
        arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
      return ph.get(n) || Qu.find(n, l);
    }
    static import(n) {
      return (
        this.imports[n] == null &&
          lr.error(`Cannot import ${n}. Are you sure it was registered?`),
        this.imports[n]
      );
    }
    static register() {
      if (typeof (arguments.length <= 0 ? void 0 : arguments[0]) != "string") {
        const n = arguments.length <= 0 ? void 0 : arguments[0],
          l = !!(!(arguments.length <= 1) && arguments[1]),
          s = "attrName" in n ? n.attrName : n.blotName;
        typeof s == "string"
          ? this.register(`formats/${s}`, n, l)
          : Object.keys(n).forEach((o) => {
              this.register(o, n[o], l);
            });
      } else {
        const n = arguments.length <= 0 ? void 0 : arguments[0],
          l = arguments.length <= 1 ? void 0 : arguments[1],
          s = !!(!(arguments.length <= 2) && arguments[2]);
        this.imports[n] != null && !s && lr.warn(`Overwriting ${n} with`, l),
          (this.imports[n] = l),
          (n.startsWith("blots/") || n.startsWith("formats/")) &&
            l &&
            typeof l != "boolean" &&
            l.blotName !== "abstract" &&
            Qu.register(l),
          typeof l.register == "function" && l.register(Qu);
      }
    }
    constructor(n) {
      let l =
        arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
      if (
        ((this.options = fw(n, l)),
        (this.container = this.options.container),
        this.container == null)
      ) {
        lr.error("Invalid Quill container", n);
        return;
      }
      this.options.debug && Ml.debug(this.options.debug);
      const s = this.container.innerHTML.trim();
      this.container.classList.add("ql-container"),
        (this.container.innerHTML = ""),
        ph.set(this.container, this),
        (this.root = this.addContainer("ql-editor")),
        this.root.classList.add("ql-blank"),
        (this.emitter = new yt());
      const o = Yh.blotName,
        c = this.options.registry.query(o);
      if (!c || !("blotName" in c))
        throw new Error(`Cannot initialize Quill without "${o}" blot`);
      if (
        ((this.scroll = new c(this.options.registry, this.root, {
          emitter: this.emitter,
        })),
        (this.editor = new ew(this.scroll)),
        (this.selection = new F_(this.scroll, this.emitter)),
        (this.composition = new aw(this.scroll, this.emitter)),
        (this.theme = new this.options.theme(this, this.options)),
        (this.keyboard = this.theme.addModule("keyboard")),
        (this.clipboard = this.theme.addModule("clipboard")),
        (this.history = this.theme.addModule("history")),
        (this.uploader = this.theme.addModule("uploader")),
        this.theme.addModule("input"),
        this.theme.addModule("uiNode"),
        this.theme.init(),
        this.emitter.on(yt.events.EDITOR_CHANGE, (d) => {
          d === yt.events.TEXT_CHANGE &&
            this.root.classList.toggle("ql-blank", this.editor.isBlank());
        }),
        this.emitter.on(yt.events.SCROLL_UPDATE, (d, h) => {
          const m = this.selection.lastRange,
            [g] = this.selection.getRange(),
            v = m && g ? { oldRange: m, newRange: g } : void 0;
          jl.call(this, () => this.editor.update(null, h, v), d);
        }),
        this.emitter.on(yt.events.SCROLL_EMBED_UPDATE, (d, h) => {
          const m = this.selection.lastRange,
            [g] = this.selection.getRange(),
            v = m && g ? { oldRange: m, newRange: g } : void 0;
          jl.call(
            this,
            () => {
              const T = new Et()
                .retain(d.offset(this))
                .retain({ [d.statics.blotName]: h });
              return this.editor.update(T, [], v);
            },
            Ml.sources.USER
          );
        }),
        s)
      ) {
        const d = this.clipboard.convert({
          html: `${s}<p><br></p>`,
          text: `
`,
        });
        this.setContents(d);
      }
      this.history.clear(),
        this.options.placeholder &&
          this.root.setAttribute("data-placeholder", this.options.placeholder),
        this.options.readOnly && this.disable(),
        (this.allowReadOnlyEdits = !1);
    }
    addContainer(n) {
      let l =
        arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : null;
      if (typeof n == "string") {
        const s = n;
        (n = document.createElement("div")), n.classList.add(s);
      }
      return this.container.insertBefore(n, l), n;
    }
    blur() {
      this.selection.setRange(null);
    }
    deleteText(n, l, s) {
      return (
        ([n, l, , s] = Ma(n, l, s)),
        jl.call(this, () => this.editor.deleteText(n, l), s, n, -1 * l)
      );
    }
    disable() {
      this.enable(!1);
    }
    editReadOnly(n) {
      this.allowReadOnlyEdits = !0;
      const l = n();
      return (this.allowReadOnlyEdits = !1), l;
    }
    enable() {
      let n =
        arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !0;
      this.scroll.enable(n), this.container.classList.toggle("ql-disabled", !n);
    }
    focus() {
      let n =
        arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
      this.selection.focus(), n.preventScroll || this.scrollSelectionIntoView();
    }
    format(n, l) {
      let s =
        arguments.length > 2 && arguments[2] !== void 0
          ? arguments[2]
          : yt.sources.API;
      return jl.call(
        this,
        () => {
          const o = this.getSelection(!0);
          let c = new Et();
          if (o == null) return c;
          if (this.scroll.query(n, xt.BLOCK))
            c = this.editor.formatLine(o.index, o.length, { [n]: l });
          else {
            if (o.length === 0) return this.selection.format(n, l), c;
            c = this.editor.formatText(o.index, o.length, { [n]: l });
          }
          return this.setSelection(o, yt.sources.SILENT), c;
        },
        s
      );
    }
    formatLine(n, l, s, o, c) {
      let d;
      return (
        ([n, l, d, c] = Ma(n, l, s, o, c)),
        jl.call(this, () => this.editor.formatLine(n, l, d), c, n, 0)
      );
    }
    formatText(n, l, s, o, c) {
      let d;
      return (
        ([n, l, d, c] = Ma(n, l, s, o, c)),
        jl.call(this, () => this.editor.formatText(n, l, d), c, n, 0)
      );
    }
    getBounds(n) {
      let l =
          arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0,
        s = null;
      if (
        (typeof n == "number"
          ? (s = this.selection.getBounds(n, l))
          : (s = this.selection.getBounds(n.index, n.length)),
        !s)
      )
        return null;
      const o = this.container.getBoundingClientRect();
      return {
        bottom: s.bottom - o.top,
        height: s.height,
        left: s.left - o.left,
        right: s.right - o.left,
        top: s.top - o.top,
        width: s.width,
      };
    }
    getContents() {
      let n =
          arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0,
        l =
          arguments.length > 1 && arguments[1] !== void 0
            ? arguments[1]
            : this.getLength() - n;
      return ([n, l] = Ma(n, l)), this.editor.getContents(n, l);
    }
    getFormat() {
      let n =
          arguments.length > 0 && arguments[0] !== void 0
            ? arguments[0]
            : this.getSelection(!0),
        l = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
      return typeof n == "number"
        ? this.editor.getFormat(n, l)
        : this.editor.getFormat(n.index, n.length);
    }
    getIndex(n) {
      return n.offset(this.scroll);
    }
    getLength() {
      return this.scroll.length();
    }
    getLeaf(n) {
      return this.scroll.leaf(n);
    }
    getLine(n) {
      return this.scroll.line(n);
    }
    getLines() {
      let n =
          arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0,
        l =
          arguments.length > 1 && arguments[1] !== void 0
            ? arguments[1]
            : Number.MAX_VALUE;
      return typeof n != "number"
        ? this.scroll.lines(n.index, n.length)
        : this.scroll.lines(n, l);
    }
    getModule(n) {
      return this.theme.modules[n];
    }
    getSelection() {
      return (
        (arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !1) &&
          this.focus(),
        this.update(),
        this.selection.getRange()[0]
      );
    }
    getSemanticHTML() {
      let n =
          arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0,
        l = arguments.length > 1 ? arguments[1] : void 0;
      return (
        typeof n == "number" && (l = l ?? this.getLength() - n),
        ([n, l] = Ma(n, l)),
        this.editor.getHTML(n, l)
      );
    }
    getText() {
      let n =
          arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0,
        l = arguments.length > 1 ? arguments[1] : void 0;
      return (
        typeof n == "number" && (l = l ?? this.getLength() - n),
        ([n, l] = Ma(n, l)),
        this.editor.getText(n, l)
      );
    }
    hasFocus() {
      return this.selection.hasFocus();
    }
    insertEmbed(n, l, s) {
      let o =
        arguments.length > 3 && arguments[3] !== void 0
          ? arguments[3]
          : Ml.sources.API;
      return jl.call(this, () => this.editor.insertEmbed(n, l, s), o, n);
    }
    insertText(n, l, s, o, c) {
      let d;
      return (
        ([n, , d, c] = Ma(n, 0, s, o, c)),
        jl.call(this, () => this.editor.insertText(n, l, d), c, n, l.length)
      );
    }
    isEnabled() {
      return this.scroll.isEnabled();
    }
    off() {
      return this.emitter.off(...arguments);
    }
    on() {
      return this.emitter.on(...arguments);
    }
    once() {
      return this.emitter.once(...arguments);
    }
    removeFormat(n, l, s) {
      return (
        ([n, l, , s] = Ma(n, l, s)),
        jl.call(this, () => this.editor.removeFormat(n, l), s, n)
      );
    }
    scrollRectIntoView(n) {
      rw(this.root, n);
    }
    scrollIntoView() {
      console.warn(
        "Quill#scrollIntoView() has been deprecated and will be removed in the near future. Please use Quill#scrollSelectionIntoView() instead."
      ),
        this.scrollSelectionIntoView();
    }
    scrollSelectionIntoView() {
      const n = this.selection.lastRange,
        l = n && this.selection.getBounds(n.index, n.length);
      l && this.scrollRectIntoView(l);
    }
    setContents(n) {
      let l =
        arguments.length > 1 && arguments[1] !== void 0
          ? arguments[1]
          : yt.sources.API;
      return jl.call(
        this,
        () => {
          n = new Et(n);
          const s = this.getLength(),
            o = this.editor.deleteText(0, s),
            c = this.editor.insertContents(0, n),
            d = this.editor.deleteText(this.getLength() - 1, 1);
          return o.compose(c).compose(d);
        },
        l
      );
    }
    setSelection(n, l, s) {
      n == null
        ? this.selection.setRange(null, l || Ml.sources.API)
        : (([n, l, , s] = Ma(n, l, s)),
          this.selection.setRange(new is(Math.max(0, n), l), s),
          s !== yt.sources.SILENT && this.scrollSelectionIntoView());
    }
    setText(n) {
      let l =
        arguments.length > 1 && arguments[1] !== void 0
          ? arguments[1]
          : yt.sources.API;
      const s = new Et().insert(n);
      return this.setContents(s, l);
    }
    update() {
      let n =
        arguments.length > 0 && arguments[0] !== void 0
          ? arguments[0]
          : yt.sources.USER;
      const l = this.scroll.update(n);
      return this.selection.update(n), l;
    }
    updateContents(n) {
      let l =
        arguments.length > 1 && arguments[1] !== void 0
          ? arguments[1]
          : yt.sources.API;
      return jl.call(
        this,
        () => ((n = new Et(n)), this.editor.applyDelta(n)),
        l,
        !0
      );
    }
  };
  ht(Ml, "DEFAULTS", {
    bounds: null,
    modules: { clipboard: !0, keyboard: !0, history: !0, uploader: !0 },
    placeholder: "",
    readOnly: !1,
    registry: Qu,
    theme: "default",
  }),
    ht(Ml, "events", yt.events),
    ht(Ml, "sources", yt.sources),
    ht(Ml, "version", "2.0.3"),
    ht(Ml, "imports", {
      delta: Et,
      parchment: $_,
      "core/module": Yl,
      "core/theme": rr,
    });
  let F = Ml;
  function Vy(i) {
    return typeof i == "string" ? document.querySelector(i) : i;
  }
  function Xd(i) {
    return Object.entries(i ?? {}).reduce((n, l) => {
      let [s, o] = l;
      return { ...n, [s]: o === !0 ? {} : o };
    }, {});
  }
  function Xy(i) {
    return Object.fromEntries(Object.entries(i).filter((n) => n[1] !== void 0));
  }
  function fw(i, n) {
    const l = Vy(i);
    if (!l) throw new Error("Invalid Quill container");
    const o =
      !n.theme || n.theme === F.DEFAULTS.theme
        ? rr
        : F.import(`themes/${n.theme}`);
    if (!o) throw new Error(`Invalid theme ${n.theme}. Did you register it?`);
    const { modules: c, ...d } = F.DEFAULTS,
      { modules: h, ...m } = o.DEFAULTS;
    let g = Xd(n.modules);
    g != null &&
      g.toolbar &&
      g.toolbar.constructor !== Object &&
      (g = { ...g, toolbar: { container: g.toolbar } });
    const v = Di({}, Xd(c), Xd(h), g),
      T = { ...d, ...Xy(m), ...Xy(n) };
    let E = n.registry;
    return (
      E
        ? n.formats &&
          lr.warn('Ignoring "formats" option because "registry" is specified')
        : (E = n.formats ? cw(n.formats, T.registry, lr) : T.registry),
      {
        ...T,
        registry: E,
        container: l,
        theme: o,
        modules: Object.entries(v).reduce((N, O) => {
          let [j, A] = O;
          if (!A) return N;
          const _ = F.import(`modules/${j}`);
          return _ == null
            ? (lr.error(
                `Cannot load ${j} module. Are you sure you registered it?`
              ),
              N)
            : { ...N, [j]: Di({}, _.DEFAULTS || {}, A) };
        }, {}),
        bounds: Vy(T.bounds),
      }
    );
  }
  function jl(i, n, l, s) {
    if (!this.isEnabled() && n === yt.sources.USER && !this.allowReadOnlyEdits)
      return new Et();
    let o = l == null ? null : this.getSelection();
    const c = this.editor.delta,
      d = i();
    if (
      (o != null &&
        (l === !0 && (l = o.index),
        s == null ? (o = Ky(o, d, n)) : s !== 0 && (o = Ky(o, l, s, n)),
        this.setSelection(o, yt.sources.SILENT)),
      d.length() > 0)
    ) {
      const h = [yt.events.TEXT_CHANGE, d, c, n];
      this.emitter.emit(yt.events.EDITOR_CHANGE, ...h),
        n !== yt.sources.SILENT && this.emitter.emit(...h);
    }
    return d;
  }
  function Ma(i, n, l, s, o) {
    let c = {};
    return (
      typeof i.index == "number" && typeof i.length == "number"
        ? typeof n != "number"
          ? ((o = s), (s = l), (l = n), (n = i.length), (i = i.index))
          : ((n = i.length), (i = i.index))
        : typeof n != "number" && ((o = s), (s = l), (l = n), (n = 0)),
      typeof l == "object"
        ? ((c = l), (o = s))
        : typeof l == "string" && (s != null ? (c[l] = s) : (o = l)),
      (o = o || yt.sources.API),
      [i, n, c, o]
    );
  }
  function Ky(i, n, l, s) {
    const o = typeof l == "number" ? l : 0;
    if (i == null) return null;
    let c, d;
    return (
      n && typeof n.transformPosition == "function"
        ? ([c, d] = [i.index, i.index + i.length].map((h) =>
            n.transformPosition(h, s !== yt.sources.USER)
          ))
        : ([c, d] = [i.index, i.index + i.length].map((h) =>
            h < n || (h === n && s === yt.sources.USER)
              ? h
              : o >= 0
              ? h + o
              : Math.max(n, h + o)
          )),
      new is(c, d - c)
    );
  }
  class cs extends bc {}
  function Zy(i) {
    return i instanceof sn || i instanceof Sl;
  }
  function Qy(i) {
    return typeof i.updateContent == "function";
  }
  class Ws extends Yh {
    constructor(n, l, s) {
      let { emitter: o } = s;
      super(n, l),
        (this.emitter = o),
        (this.batch = !1),
        this.optimize(),
        this.enable(),
        this.domNode.addEventListener("dragstart", (c) =>
          this.handleDragStart(c)
        );
    }
    batchStart() {
      Array.isArray(this.batch) || (this.batch = []);
    }
    batchEnd() {
      if (!this.batch) return;
      const n = this.batch;
      (this.batch = !1), this.update(n);
    }
    emitMount(n) {
      this.emitter.emit(yt.events.SCROLL_BLOT_MOUNT, n);
    }
    emitUnmount(n) {
      this.emitter.emit(yt.events.SCROLL_BLOT_UNMOUNT, n);
    }
    emitEmbedUpdate(n, l) {
      this.emitter.emit(yt.events.SCROLL_EMBED_UPDATE, n, l);
    }
    deleteAt(n, l) {
      const [s, o] = this.line(n),
        [c] = this.line(n + l);
      if ((super.deleteAt(n, l), c != null && s !== c && o > 0)) {
        if (s instanceof Sl || c instanceof Sl) {
          this.optimize();
          return;
        }
        const d = c.children.head instanceof $l ? null : c.children.head;
        s.moveChildren(c, d), s.remove();
      }
      this.optimize();
    }
    enable() {
      let n =
        arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !0;
      this.domNode.setAttribute("contenteditable", n ? "true" : "false");
    }
    formatAt(n, l, s, o) {
      super.formatAt(n, l, s, o), this.optimize();
    }
    insertAt(n, l, s) {
      if (n >= this.length())
        if (s == null || this.scroll.query(l, xt.BLOCK) == null) {
          const o = this.scroll.create(this.statics.defaultChild.blotName);
          this.appendChild(o),
            s == null &&
            l.endsWith(`
`)
              ? o.insertAt(0, l.slice(0, -1), s)
              : o.insertAt(0, l, s);
        } else {
          const o = this.scroll.create(l, s);
          this.appendChild(o);
        }
      else super.insertAt(n, l, s);
      this.optimize();
    }
    insertBefore(n, l) {
      if (n.statics.scope === xt.INLINE_BLOT) {
        const s = this.scroll.create(this.statics.defaultChild.blotName);
        s.appendChild(n), super.insertBefore(s, l);
      } else super.insertBefore(n, l);
    }
    insertContents(n, l) {
      const s = this.deltaToRenderBlocks(
          l.concat(
            new Et().insert(`
`)
          )
        ),
        o = s.pop();
      if (o == null) return;
      this.batchStart();
      const c = s.shift();
      if (c) {
        const m =
            c.type === "block" &&
            (c.delta.length() === 0 ||
              (!this.descendant(Sl, n)[0] && n < this.length())),
          g =
            c.type === "block"
              ? c.delta
              : new Et().insert({ [c.key]: c.value });
        Kd(this, n, g);
        const v = c.type === "block" ? 1 : 0,
          T = n + g.length() + v;
        m &&
          this.insertAt(
            T - 1,
            `
`
          );
        const E = bl(this.line(n)[0]),
          N = El.AttributeMap.diff(E, c.attributes) || {};
        Object.keys(N).forEach((O) => {
          this.formatAt(T - 1, 1, O, N[O]);
        }),
          (n = T);
      }
      let [d, h] = this.children.find(n);
      if (
        (s.length &&
          (d && ((d = d.split(h)), (h = 0)),
          s.forEach((m) => {
            if (m.type === "block") {
              const g = this.createBlock(m.attributes, d || void 0);
              Kd(g, 0, m.delta);
            } else {
              const g = this.create(m.key, m.value);
              this.insertBefore(g, d || void 0),
                Object.keys(m.attributes).forEach((v) => {
                  g.format(v, m.attributes[v]);
                });
            }
          })),
        o.type === "block" && o.delta.length())
      ) {
        const m = d ? d.offset(d.scroll) + h : this.length();
        Kd(this, m, o.delta);
      }
      this.batchEnd(), this.optimize();
    }
    isEnabled() {
      return this.domNode.getAttribute("contenteditable") === "true";
    }
    leaf(n) {
      const l = this.path(n).pop();
      if (!l) return [null, -1];
      const [s, o] = l;
      return s instanceof hn ? [s, o] : [null, -1];
    }
    line(n) {
      return n === this.length() ? this.line(n - 1) : this.descendant(Zy, n);
    }
    lines() {
      let n =
          arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0,
        l =
          arguments.length > 1 && arguments[1] !== void 0
            ? arguments[1]
            : Number.MAX_VALUE;
      const s = (o, c, d) => {
        let h = [],
          m = d;
        return (
          o.children.forEachAt(c, d, (g, v, T) => {
            Zy(g) ? h.push(g) : g instanceof bc && (h = h.concat(s(g, v, m))),
              (m -= T);
          }),
          h
        );
      };
      return s(this, n, l);
    }
    optimize() {
      let n =
          arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : [],
        l = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
      this.batch ||
        (super.optimize(n, l),
        n.length > 0 && this.emitter.emit(yt.events.SCROLL_OPTIMIZE, n, l));
    }
    path(n) {
      return super.path(n).slice(1);
    }
    remove() {}
    update(n) {
      if (this.batch) {
        Array.isArray(n) && (this.batch = this.batch.concat(n));
        return;
      }
      let l = yt.sources.USER;
      typeof n == "string" && (l = n),
        Array.isArray(n) || (n = this.observer.takeRecords()),
        (n = n.filter((s) => {
          let { target: o } = s;
          const c = this.find(o, !0);
          return c && !Qy(c);
        })),
        n.length > 0 && this.emitter.emit(yt.events.SCROLL_BEFORE_UPDATE, l, n),
        super.update(n.concat([])),
        n.length > 0 && this.emitter.emit(yt.events.SCROLL_UPDATE, l, n);
    }
    updateEmbedAt(n, l, s) {
      const [o] = this.descendant((c) => c instanceof Sl, n);
      o && o.statics.blotName === l && Qy(o) && o.updateContent(s);
    }
    handleDragStart(n) {
      n.preventDefault();
    }
    deltaToRenderBlocks(n) {
      const l = [];
      let s = new Et();
      return (
        n.forEach((o) => {
          const c = o == null ? void 0 : o.insert;
          if (c)
            if (typeof c == "string") {
              const d = c.split(`
`);
              d.slice(0, -1).forEach((m) => {
                s.insert(m, o.attributes),
                  l.push({
                    type: "block",
                    delta: s,
                    attributes: o.attributes ?? {},
                  }),
                  (s = new Et());
              });
              const h = d[d.length - 1];
              h && s.insert(h, o.attributes);
            } else {
              const d = Object.keys(c)[0];
              if (!d) return;
              this.query(d, xt.INLINE)
                ? s.push(o)
                : (s.length() &&
                    l.push({ type: "block", delta: s, attributes: {} }),
                  (s = new Et()),
                  l.push({
                    type: "blockEmbed",
                    key: d,
                    value: c[d],
                    attributes: o.attributes ?? {},
                  }));
            }
        }),
        s.length() && l.push({ type: "block", delta: s, attributes: {} }),
        l
      );
    }
    createBlock(n, l) {
      let s;
      const o = {};
      Object.entries(n).forEach((h) => {
        let [m, g] = h;
        this.query(m, xt.BLOCK & xt.BLOT) != null ? (s = m) : (o[m] = g);
      });
      const c = this.create(
        s || this.statics.defaultChild.blotName,
        s ? n[s] : void 0
      );
      this.insertBefore(c, l || void 0);
      const d = c.length();
      return (
        Object.entries(o).forEach((h) => {
          let [m, g] = h;
          c.formatAt(0, d, m, g);
        }),
        c
      );
    }
  }
  ht(Ws, "blotName", "scroll"),
    ht(Ws, "className", "ql-editor"),
    ht(Ws, "tagName", "DIV"),
    ht(Ws, "defaultChild", sn),
    ht(Ws, "allowedChildren", [sn, Sl, cs]);
  function Kd(i, n, l) {
    l.reduce((s, o) => {
      const c = El.Op.length(o);
      let d = o.attributes || {};
      if (o.insert != null) {
        if (typeof o.insert == "string") {
          const h = o.insert;
          i.insertAt(s, h);
          const [m] = i.descendant(hn, s),
            g = bl(m);
          d = El.AttributeMap.diff(g, d) || {};
        } else if (typeof o.insert == "object") {
          const h = Object.keys(o.insert)[0];
          if (h == null) return s;
          if (
            (i.insertAt(s, h, o.insert[h]),
            i.scroll.query(h, xt.INLINE) != null)
          ) {
            const [g] = i.descendant(hn, s),
              v = bl(g);
            d = El.AttributeMap.diff(v, d) || {};
          }
        }
      }
      return (
        Object.keys(d).forEach((h) => {
          i.formatAt(s, c, h, d[h]);
        }),
        s + c
      );
    }, n);
  }
  const Xh = { scope: xt.BLOCK, whitelist: ["right", "center", "justify"] },
    dw = new ra("align", "align", Xh),
    vb = new Gl("align", "ql-align", Xh),
    Sb = new zi("align", "text-align", Xh);
  class Eb extends zi {
    value(n) {
      let l = super.value(n);
      return l.startsWith("rgb(")
        ? ((l = l.replace(/^[^\d]+/, "").replace(/[^\d]+$/, "")),
          `#${l
            .split(",")
            .map((o) => `00${parseInt(o, 10).toString(16)}`.slice(-2))
            .join("")}`)
        : l;
    }
  }
  const hw = new Gl("color", "ql-color", { scope: xt.INLINE }),
    Kh = new Eb("color", "color", { scope: xt.INLINE }),
    mw = new Gl("background", "ql-bg", { scope: xt.INLINE }),
    Zh = new Eb("background", "background-color", { scope: xt.INLINE });
  class fs extends cs {
    static create(n) {
      const l = super.create(n);
      return l.setAttribute("spellcheck", "false"), l;
    }
    code(n, l) {
      return this.children
        .map((s) => (s.length() <= 1 ? "" : s.domNode.innerText))
        .join(
          `
`
        )
        .slice(n, n + l);
    }
    html(n, l) {
      return `<pre>
${vc(this.code(n, l))}
</pre>`;
    }
  }
  class mn extends sn {
    static register() {
      F.register(fs);
    }
  }
  ht(mn, "TAB", "  ");
  class Qh extends oa {}
  Qh.blotName = "code";
  Qh.tagName = "CODE";
  mn.blotName = "code-block";
  mn.className = "ql-code-block";
  mn.tagName = "DIV";
  fs.blotName = "code-block-container";
  fs.className = "ql-code-block-container";
  fs.tagName = "DIV";
  fs.allowedChildren = [mn];
  mn.allowedChildren = [Bl, $l, sr];
  mn.requiredContainer = fs;
  const Jh = { scope: xt.BLOCK, whitelist: ["rtl"] },
    xb = new ra("direction", "dir", Jh),
    Tb = new Gl("direction", "ql-direction", Jh),
    Ab = new zi("direction", "direction", Jh),
    Nb = { scope: xt.INLINE, whitelist: ["serif", "monospace"] },
    _b = new Gl("font", "ql-font", Nb);
  class pw extends zi {
    value(n) {
      return super.value(n).replace(/["']/g, "");
    }
  }
  const wb = new pw("font", "font-family", Nb),
    Cb = new Gl("size", "ql-size", {
      scope: xt.INLINE,
      whitelist: ["small", "large", "huge"],
    }),
    Ob = new zi("size", "font-size", {
      scope: xt.INLINE,
      whitelist: ["10px", "18px", "32px"],
    }),
    gw = $a("quill:keyboard"),
    yw = /Mac/i.test(navigator.platform) ? "metaKey" : "ctrlKey";
  class Sc extends Yl {
    static match(n, l) {
      return ["altKey", "ctrlKey", "metaKey", "shiftKey"].some(
        (s) => !!l[s] !== n[s] && l[s] !== null
      )
        ? !1
        : l.key === n.key || l.key === n.which;
    }
    constructor(n, l) {
      super(n, l),
        (this.bindings = {}),
        Object.keys(this.options.bindings).forEach((s) => {
          this.options.bindings[s] && this.addBinding(this.options.bindings[s]);
        }),
        this.addBinding({ key: "Enter", shiftKey: null }, this.handleEnter),
        this.addBinding(
          { key: "Enter", metaKey: null, ctrlKey: null, altKey: null },
          () => {}
        ),
        /Firefox/i.test(navigator.userAgent)
          ? (this.addBinding(
              { key: "Backspace" },
              { collapsed: !0 },
              this.handleBackspace
            ),
            this.addBinding(
              { key: "Delete" },
              { collapsed: !0 },
              this.handleDelete
            ))
          : (this.addBinding(
              { key: "Backspace" },
              { collapsed: !0, prefix: /^.?$/ },
              this.handleBackspace
            ),
            this.addBinding(
              { key: "Delete" },
              { collapsed: !0, suffix: /^.?$/ },
              this.handleDelete
            )),
        this.addBinding(
          { key: "Backspace" },
          { collapsed: !1 },
          this.handleDeleteRange
        ),
        this.addBinding(
          { key: "Delete" },
          { collapsed: !1 },
          this.handleDeleteRange
        ),
        this.addBinding(
          {
            key: "Backspace",
            altKey: null,
            ctrlKey: null,
            metaKey: null,
            shiftKey: null,
          },
          { collapsed: !0, offset: 0 },
          this.handleBackspace
        ),
        this.listen();
    }
    addBinding(n) {
      let l =
          arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {},
        s = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
      const o = vw(n);
      if (o == null) {
        gw.warn("Attempted to add invalid keyboard binding", o);
        return;
      }
      typeof l == "function" && (l = { handler: l }),
        typeof s == "function" && (s = { handler: s }),
        (Array.isArray(o.key) ? o.key : [o.key]).forEach((d) => {
          const h = { ...o, key: d, ...l, ...s };
          (this.bindings[h.key] = this.bindings[h.key] || []),
            this.bindings[h.key].push(h);
        });
    }
    listen() {
      this.quill.root.addEventListener("keydown", (n) => {
        if (
          n.defaultPrevented ||
          n.isComposing ||
          (n.keyCode === 229 && (n.key === "Enter" || n.key === "Backspace"))
        )
          return;
        const o = (this.bindings[n.key] || [])
          .concat(this.bindings[n.which] || [])
          .filter((_) => Sc.match(n, _));
        if (o.length === 0) return;
        const c = F.find(n.target, !0);
        if (c && c.scroll !== this.quill.scroll) return;
        const d = this.quill.getSelection();
        if (d == null || !this.quill.hasFocus()) return;
        const [h, m] = this.quill.getLine(d.index),
          [g, v] = this.quill.getLeaf(d.index),
          [T, E] =
            d.length === 0 ? [g, v] : this.quill.getLeaf(d.index + d.length),
          N = g instanceof cc ? g.value().slice(0, v) : "",
          O = T instanceof cc ? T.value().slice(E) : "",
          j = {
            collapsed: d.length === 0,
            empty: d.length === 0 && h.length() <= 1,
            format: this.quill.getFormat(d),
            line: h,
            offset: m,
            prefix: N,
            suffix: O,
            event: n,
          };
        o.some((_) => {
          if (
            (_.collapsed != null && _.collapsed !== j.collapsed) ||
            (_.empty != null && _.empty !== j.empty) ||
            (_.offset != null && _.offset !== j.offset)
          )
            return !1;
          if (Array.isArray(_.format)) {
            if (_.format.every((B) => j.format[B] == null)) return !1;
          } else if (
            typeof _.format == "object" &&
            !Object.keys(_.format).every((B) =>
              _.format[B] === !0
                ? j.format[B] != null
                : _.format[B] === !1
                ? j.format[B] == null
                : Oi(_.format[B], j.format[B])
            )
          )
            return !1;
          return (_.prefix != null && !_.prefix.test(j.prefix)) ||
            (_.suffix != null && !_.suffix.test(j.suffix))
            ? !1
            : _.handler.call(this, d, j, _) !== !0;
        }) && n.preventDefault();
      });
    }
    handleBackspace(n, l) {
      const s = /[\uD800-\uDBFF][\uDC00-\uDFFF]$/.test(l.prefix) ? 2 : 1;
      if (n.index === 0 || this.quill.getLength() <= 1) return;
      let o = {};
      const [c] = this.quill.getLine(n.index);
      let d = new Et().retain(n.index - s).delete(s);
      if (l.offset === 0) {
        const [h] = this.quill.getLine(n.index - 1);
        if (h && !(h.statics.blotName === "block" && h.length() <= 1)) {
          const g = c.formats(),
            v = this.quill.getFormat(n.index - 1, 1);
          if (
            ((o = El.AttributeMap.diff(g, v) || {}), Object.keys(o).length > 0)
          ) {
            const T = new Et().retain(n.index + c.length() - 2).retain(1, o);
            d = d.compose(T);
          }
        }
      }
      this.quill.updateContents(d, F.sources.USER), this.quill.focus();
    }
    handleDelete(n, l) {
      const s = /^[\uD800-\uDBFF][\uDC00-\uDFFF]/.test(l.suffix) ? 2 : 1;
      if (n.index >= this.quill.getLength() - s) return;
      let o = {};
      const [c] = this.quill.getLine(n.index);
      let d = new Et().retain(n.index).delete(s);
      if (l.offset >= c.length() - 1) {
        const [h] = this.quill.getLine(n.index + 1);
        if (h) {
          const m = c.formats(),
            g = this.quill.getFormat(n.index, 1);
          (o = El.AttributeMap.diff(m, g) || {}),
            Object.keys(o).length > 0 &&
              (d = d.retain(h.length() - 1).retain(1, o));
        }
      }
      this.quill.updateContents(d, F.sources.USER), this.quill.focus();
    }
    handleDeleteRange(n) {
      Ph({ range: n, quill: this.quill }), this.quill.focus();
    }
    handleEnter(n, l) {
      const s = Object.keys(l.format).reduce(
          (c, d) => (
            this.quill.scroll.query(d, xt.BLOCK) &&
              !Array.isArray(l.format[d]) &&
              (c[d] = l.format[d]),
            c
          ),
          {}
        ),
        o = new Et()
          .retain(n.index)
          .delete(n.length)
          .insert(
            `
`,
            s
          );
      this.quill.updateContents(o, F.sources.USER),
        this.quill.setSelection(n.index + 1, F.sources.SILENT),
        this.quill.focus();
    }
  }
  const bw = {
    bindings: {
      bold: Zd("bold"),
      italic: Zd("italic"),
      underline: Zd("underline"),
      indent: {
        key: "Tab",
        format: ["blockquote", "indent", "list"],
        handler(i, n) {
          return n.collapsed && n.offset !== 0
            ? !0
            : (this.quill.format("indent", "+1", F.sources.USER), !1);
        },
      },
      outdent: {
        key: "Tab",
        shiftKey: !0,
        format: ["blockquote", "indent", "list"],
        handler(i, n) {
          return n.collapsed && n.offset !== 0
            ? !0
            : (this.quill.format("indent", "-1", F.sources.USER), !1);
        },
      },
      "outdent backspace": {
        key: "Backspace",
        collapsed: !0,
        shiftKey: null,
        metaKey: null,
        ctrlKey: null,
        altKey: null,
        format: ["indent", "list"],
        offset: 0,
        handler(i, n) {
          n.format.indent != null
            ? this.quill.format("indent", "-1", F.sources.USER)
            : n.format.list != null &&
              this.quill.format("list", !1, F.sources.USER);
        },
      },
      "indent code-block": Jy(!0),
      "outdent code-block": Jy(!1),
      "remove tab": {
        key: "Tab",
        shiftKey: !0,
        collapsed: !0,
        prefix: /\t$/,
        handler(i) {
          this.quill.deleteText(i.index - 1, 1, F.sources.USER);
        },
      },
      tab: {
        key: "Tab",
        handler(i, n) {
          if (n.format.table) return !0;
          this.quill.history.cutoff();
          const l = new Et().retain(i.index).delete(i.length).insert("	");
          return (
            this.quill.updateContents(l, F.sources.USER),
            this.quill.history.cutoff(),
            this.quill.setSelection(i.index + 1, F.sources.SILENT),
            !1
          );
        },
      },
      "blockquote empty enter": {
        key: "Enter",
        collapsed: !0,
        format: ["blockquote"],
        empty: !0,
        handler() {
          this.quill.format("blockquote", !1, F.sources.USER);
        },
      },
      "list empty enter": {
        key: "Enter",
        collapsed: !0,
        format: ["list"],
        empty: !0,
        handler(i, n) {
          const l = { list: !1 };
          n.format.indent && (l.indent = !1),
            this.quill.formatLine(i.index, i.length, l, F.sources.USER);
        },
      },
      "checklist enter": {
        key: "Enter",
        collapsed: !0,
        format: { list: "checked" },
        handler(i) {
          const [n, l] = this.quill.getLine(i.index),
            s = { ...n.formats(), list: "checked" },
            o = new Et()
              .retain(i.index)
              .insert(
                `
`,
                s
              )
              .retain(n.length() - l - 1)
              .retain(1, { list: "unchecked" });
          this.quill.updateContents(o, F.sources.USER),
            this.quill.setSelection(i.index + 1, F.sources.SILENT),
            this.quill.scrollSelectionIntoView();
        },
      },
      "header enter": {
        key: "Enter",
        collapsed: !0,
        format: ["header"],
        suffix: /^$/,
        handler(i, n) {
          const [l, s] = this.quill.getLine(i.index),
            o = new Et()
              .retain(i.index)
              .insert(
                `
`,
                n.format
              )
              .retain(l.length() - s - 1)
              .retain(1, { header: null });
          this.quill.updateContents(o, F.sources.USER),
            this.quill.setSelection(i.index + 1, F.sources.SILENT),
            this.quill.scrollSelectionIntoView();
        },
      },
      "table backspace": {
        key: "Backspace",
        format: ["table"],
        collapsed: !0,
        offset: 0,
        handler() {},
      },
      "table delete": {
        key: "Delete",
        format: ["table"],
        collapsed: !0,
        suffix: /^$/,
        handler() {},
      },
      "table enter": {
        key: "Enter",
        shiftKey: null,
        format: ["table"],
        handler(i) {
          const n = this.quill.getModule("table");
          if (n) {
            const [l, s, o, c] = n.getTable(i),
              d = Sw(l, s, o, c);
            if (d == null) return;
            let h = l.offset();
            if (d < 0) {
              const m = new Et().retain(h).insert(`
`);
              this.quill.updateContents(m, F.sources.USER),
                this.quill.setSelection(
                  i.index + 1,
                  i.length,
                  F.sources.SILENT
                );
            } else if (d > 0) {
              h += l.length();
              const m = new Et().retain(h).insert(`
`);
              this.quill.updateContents(m, F.sources.USER),
                this.quill.setSelection(h, F.sources.USER);
            }
          }
        },
      },
      "table tab": {
        key: "Tab",
        shiftKey: null,
        format: ["table"],
        handler(i, n) {
          const { event: l, line: s } = n,
            o = s.offset(this.quill.scroll);
          l.shiftKey
            ? this.quill.setSelection(o - 1, F.sources.USER)
            : this.quill.setSelection(o + s.length(), F.sources.USER);
        },
      },
      "list autofill": {
        key: " ",
        shiftKey: null,
        collapsed: !0,
        format: { "code-block": !1, blockquote: !1, table: !1 },
        prefix: /^\s*?(\d+\.|-|\*|\[ ?\]|\[x\])$/,
        handler(i, n) {
          if (this.quill.scroll.query("list") == null) return !0;
          const { length: l } = n.prefix,
            [s, o] = this.quill.getLine(i.index);
          if (o > l) return !0;
          let c;
          switch (n.prefix.trim()) {
            case "[]":
            case "[ ]":
              c = "unchecked";
              break;
            case "[x]":
              c = "checked";
              break;
            case "-":
            case "*":
              c = "bullet";
              break;
            default:
              c = "ordered";
          }
          this.quill.insertText(i.index, " ", F.sources.USER),
            this.quill.history.cutoff();
          const d = new Et()
            .retain(i.index - o)
            .delete(l + 1)
            .retain(s.length() - 2 - o)
            .retain(1, { list: c });
          return (
            this.quill.updateContents(d, F.sources.USER),
            this.quill.history.cutoff(),
            this.quill.setSelection(i.index - l, F.sources.SILENT),
            !1
          );
        },
      },
      "code exit": {
        key: "Enter",
        collapsed: !0,
        format: ["code-block"],
        prefix: /^$/,
        suffix: /^\s*$/,
        handler(i) {
          const [n, l] = this.quill.getLine(i.index);
          let s = 2,
            o = n;
          for (; o != null && o.length() <= 1 && o.formats()["code-block"]; )
            if (((o = o.prev), (s -= 1), s <= 0)) {
              const c = new Et()
                .retain(i.index + n.length() - l - 2)
                .retain(1, { "code-block": null })
                .delete(1);
              return (
                this.quill.updateContents(c, F.sources.USER),
                this.quill.setSelection(i.index - 1, F.sources.SILENT),
                !1
              );
            }
          return !0;
        },
      },
      "embed left": Ju("ArrowLeft", !1),
      "embed left shift": Ju("ArrowLeft", !0),
      "embed right": Ju("ArrowRight", !1),
      "embed right shift": Ju("ArrowRight", !0),
      "table down": Py(!1),
      "table up": Py(!0),
    },
  };
  Sc.DEFAULTS = bw;
  function Jy(i) {
    return {
      key: "Tab",
      shiftKey: !i,
      format: { "code-block": !0 },
      handler(n, l) {
        let { event: s } = l;
        const o = this.quill.scroll.query("code-block"),
          { TAB: c } = o;
        if (n.length === 0 && !s.shiftKey) {
          this.quill.insertText(n.index, c, F.sources.USER),
            this.quill.setSelection(n.index + c.length, F.sources.SILENT);
          return;
        }
        const d =
          n.length === 0
            ? this.quill.getLines(n.index, 1)
            : this.quill.getLines(n);
        let { index: h, length: m } = n;
        d.forEach((g, v) => {
          i
            ? (g.insertAt(0, c), v === 0 ? (h += c.length) : (m += c.length))
            : g.domNode.textContent.startsWith(c) &&
              (g.deleteAt(0, c.length),
              v === 0 ? (h -= c.length) : (m -= c.length));
        }),
          this.quill.update(F.sources.USER),
          this.quill.setSelection(h, m, F.sources.SILENT);
      },
    };
  }
  function Ju(i, n) {
    return {
      key: i,
      shiftKey: n,
      altKey: null,
      [i === "ArrowLeft" ? "prefix" : "suffix"]: /^$/,
      handler(s) {
        let { index: o } = s;
        i === "ArrowRight" && (o += s.length + 1);
        const [c] = this.quill.getLeaf(o);
        return c instanceof il
          ? (i === "ArrowLeft"
              ? n
                ? this.quill.setSelection(
                    s.index - 1,
                    s.length + 1,
                    F.sources.USER
                  )
                : this.quill.setSelection(s.index - 1, F.sources.USER)
              : n
              ? this.quill.setSelection(s.index, s.length + 1, F.sources.USER)
              : this.quill.setSelection(s.index + s.length + 1, F.sources.USER),
            !1)
          : !0;
      },
    };
  }
  function Zd(i) {
    return {
      key: i[0],
      shortKey: !0,
      handler(n, l) {
        this.quill.format(i, !l.format[i], F.sources.USER);
      },
    };
  }
  function Py(i) {
    return {
      key: i ? "ArrowUp" : "ArrowDown",
      collapsed: !0,
      format: ["table"],
      handler(n, l) {
        const s = i ? "prev" : "next",
          o = l.line,
          c = o.parent[s];
        if (c != null) {
          if (c.statics.blotName === "table-row") {
            let d = c.children.head,
              h = o;
            for (; h.prev != null; ) (h = h.prev), (d = d.next);
            const m =
              d.offset(this.quill.scroll) + Math.min(l.offset, d.length() - 1);
            this.quill.setSelection(m, 0, F.sources.USER);
          }
        } else {
          const d = o.table()[s];
          d != null &&
            (i
              ? this.quill.setSelection(
                  d.offset(this.quill.scroll) + d.length() - 1,
                  0,
                  F.sources.USER
                )
              : this.quill.setSelection(
                  d.offset(this.quill.scroll),
                  0,
                  F.sources.USER
                ));
        }
        return !1;
      },
    };
  }
  function vw(i) {
    if (typeof i == "string" || typeof i == "number") i = { key: i };
    else if (typeof i == "object") i = er(i);
    else return null;
    return i.shortKey && ((i[yw] = i.shortKey), delete i.shortKey), i;
  }
  function Ph(i) {
    let { quill: n, range: l } = i;
    const s = n.getLines(l);
    let o = {};
    if (s.length > 1) {
      const c = s[0].formats(),
        d = s[s.length - 1].formats();
      o = El.AttributeMap.diff(d, c) || {};
    }
    n.deleteText(l, F.sources.USER),
      Object.keys(o).length > 0 && n.formatLine(l.index, 1, o, F.sources.USER),
      n.setSelection(l.index, F.sources.SILENT);
  }
  function Sw(i, n, l, s) {
    return n.prev == null && n.next == null
      ? l.prev == null && l.next == null
        ? s === 0
          ? -1
          : 1
        : l.prev == null
        ? -1
        : 1
      : n.prev == null
      ? -1
      : n.next == null
      ? 1
      : null;
  }
  const Ew = /font-weight:\s*normal/,
    xw = ["P", "OL", "UL"],
    Wy = (i) => i && xw.includes(i.tagName),
    Tw = (i) => {
      Array.from(i.querySelectorAll("br"))
        .filter((n) => Wy(n.previousElementSibling) && Wy(n.nextElementSibling))
        .forEach((n) => {
          var l;
          (l = n.parentNode) == null || l.removeChild(n);
        });
    },
    Aw = (i) => {
      Array.from(i.querySelectorAll('b[style*="font-weight"]'))
        .filter((n) => {
          var l;
          return (l = n.getAttribute("style")) == null ? void 0 : l.match(Ew);
        })
        .forEach((n) => {
          var s;
          const l = i.createDocumentFragment();
          l.append(...n.childNodes),
            (s = n.parentNode) == null || s.replaceChild(l, n);
        });
    };
  function Nw(i) {
    i.querySelector('[id^="docs-internal-guid-"]') && (Aw(i), Tw(i));
  }
  const _w = /\bmso-list:[^;]*ignore/i,
    ww = /\bmso-list:[^;]*\bl(\d+)/i,
    Cw = /\bmso-list:[^;]*\blevel(\d+)/i,
    Ow = (i, n) => {
      const l = i.getAttribute("style"),
        s = l == null ? void 0 : l.match(ww);
      if (!s) return null;
      const o = Number(s[1]),
        c = l == null ? void 0 : l.match(Cw),
        d = c ? Number(c[1]) : 1,
        h = new RegExp(
          `@list l${o}:level${d}\\s*\\{[^\\}]*mso-level-number-format:\\s*([\\w-]+)`,
          "i"
        ),
        m = n.match(h),
        g = m && m[1] === "bullet" ? "bullet" : "ordered";
      return { id: o, indent: d, type: g, element: i };
    },
    Lw = (i) => {
      var d, h;
      const n = Array.from(i.querySelectorAll("[style*=mso-list]")),
        l = [],
        s = [];
      n.forEach((m) => {
        (m.getAttribute("style") || "").match(_w) ? l.push(m) : s.push(m);
      }),
        l.forEach((m) => {
          var g;
          return (g = m.parentNode) == null ? void 0 : g.removeChild(m);
        });
      const o = i.documentElement.innerHTML,
        c = s.map((m) => Ow(m, o)).filter((m) => m);
      for (; c.length; ) {
        const m = [];
        let g = c.shift();
        for (; g; )
          m.push(g),
            (g =
              c.length &&
              ((d = c[0]) == null ? void 0 : d.element) ===
                g.element.nextElementSibling &&
              c[0].id === g.id
                ? c.shift()
                : null);
        const v = document.createElement("ul");
        m.forEach((N) => {
          const O = document.createElement("li");
          O.setAttribute("data-list", N.type),
            N.indent > 1 &&
              O.setAttribute("class", `ql-indent-${N.indent - 1}`),
            (O.innerHTML = N.element.innerHTML),
            v.appendChild(O);
        });
        const T = (h = m[0]) == null ? void 0 : h.element,
          { parentNode: E } = T ?? {};
        T && (E == null || E.replaceChild(v, T)),
          m.slice(1).forEach((N) => {
            let { element: O } = N;
            E == null || E.removeChild(O);
          });
      }
    };
  function Rw(i) {
    i.documentElement.getAttribute("xmlns:w") ===
      "urn:schemas-microsoft-com:office:word" && Lw(i);
  }
  const jw = [Rw, Nw],
    Dw = (i) => {
      i.documentElement &&
        jw.forEach((n) => {
          n(i);
        });
    },
    Mw = $a("quill:clipboard"),
    qw = [
      [Node.TEXT_NODE, Kw],
      [Node.TEXT_NODE, t1],
      ["br", Hw],
      [Node.ELEMENT_NODE, t1],
      [Node.ELEMENT_NODE, kw],
      [Node.ELEMENT_NODE, Bw],
      [Node.ELEMENT_NODE, Vw],
      ["li", $w],
      ["ol, ul", Yw],
      ["pre", Iw],
      ["tr", Xw],
      ["b", Qd("bold")],
      ["i", Qd("italic")],
      ["strike", Qd("strike")],
      ["style", Gw],
    ],
    Uw = [dw, xb].reduce((i, n) => ((i[n.keyName] = n), i), {}),
    Fy = [Sb, Zh, Kh, Ab, wb, Ob].reduce((i, n) => ((i[n.keyName] = n), i), {});
  class Lb extends Yl {
    constructor(n, l) {
      super(n, l),
        this.quill.root.addEventListener("copy", (s) =>
          this.onCaptureCopy(s, !1)
        ),
        this.quill.root.addEventListener("cut", (s) =>
          this.onCaptureCopy(s, !0)
        ),
        this.quill.root.addEventListener(
          "paste",
          this.onCapturePaste.bind(this)
        ),
        (this.matchers = []),
        qw.concat(this.options.matchers ?? []).forEach((s) => {
          let [o, c] = s;
          this.addMatcher(o, c);
        });
    }
    addMatcher(n, l) {
      this.matchers.push([n, l]);
    }
    convert(n) {
      let { html: l, text: s } = n,
        o = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
      if (o[mn.blotName])
        return new Et().insert(s || "", { [mn.blotName]: o[mn.blotName] });
      if (!l) return new Et().insert(s || "", o);
      const c = this.convertHTML(l);
      return Lo(
        c,
        `
`
      ) &&
        (c.ops[c.ops.length - 1].attributes == null || o.table)
        ? c.compose(new Et().retain(c.length() - 1).delete(1))
        : c;
    }
    normalizeHTML(n) {
      Dw(n);
    }
    convertHTML(n) {
      const l = new DOMParser().parseFromString(n, "text/html");
      this.normalizeHTML(l);
      const s = l.body,
        o = new WeakMap(),
        [c, d] = this.prepareMatching(s, o);
      return Wh(this.quill.scroll, s, c, d, o);
    }
    dangerouslyPasteHTML(n, l) {
      let s =
        arguments.length > 2 && arguments[2] !== void 0
          ? arguments[2]
          : F.sources.API;
      if (typeof n == "string") {
        const o = this.convert({ html: n, text: "" });
        this.quill.setContents(o, l),
          this.quill.setSelection(0, F.sources.SILENT);
      } else {
        const o = this.convert({ html: l, text: "" });
        this.quill.updateContents(new Et().retain(n).concat(o), s),
          this.quill.setSelection(n + o.length(), F.sources.SILENT);
      }
    }
    onCaptureCopy(n) {
      var d, h;
      let l =
        arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
      if (n.defaultPrevented) return;
      n.preventDefault();
      const [s] = this.quill.selection.getRange();
      if (s == null) return;
      const { html: o, text: c } = this.onCopy(s, l);
      (d = n.clipboardData) == null || d.setData("text/plain", c),
        (h = n.clipboardData) == null || h.setData("text/html", o),
        l && Ph({ range: s, quill: this.quill });
    }
    normalizeURIList(n) {
      return n.split(/\r?\n/).filter((l) => l[0] !== "#").join(`
`);
    }
    onCapturePaste(n) {
      var d, h, m, g, v;
      if (n.defaultPrevented || !this.quill.isEnabled()) return;
      n.preventDefault();
      const l = this.quill.getSelection(!0);
      if (l == null) return;
      const s = (d = n.clipboardData) == null ? void 0 : d.getData("text/html");
      let o = (h = n.clipboardData) == null ? void 0 : h.getData("text/plain");
      if (!s && !o) {
        const T =
          (m = n.clipboardData) == null ? void 0 : m.getData("text/uri-list");
        T && (o = this.normalizeURIList(T));
      }
      const c = Array.from(
        ((g = n.clipboardData) == null ? void 0 : g.files) || []
      );
      if (!s && c.length > 0) {
        this.quill.uploader.upload(l, c);
        return;
      }
      if (s && c.length > 0) {
        const T = new DOMParser().parseFromString(s, "text/html");
        if (
          T.body.childElementCount === 1 &&
          ((v = T.body.firstElementChild) == null ? void 0 : v.tagName) ===
            "IMG"
        ) {
          this.quill.uploader.upload(l, c);
          return;
        }
      }
      this.onPaste(l, { html: s, text: o });
    }
    onCopy(n) {
      const l = this.quill.getText(n);
      return { html: this.quill.getSemanticHTML(n), text: l };
    }
    onPaste(n, l) {
      let { text: s, html: o } = l;
      const c = this.quill.getFormat(n.index),
        d = this.convert({ text: s, html: o }, c);
      Mw.log("onPaste", d, { text: s, html: o });
      const h = new Et().retain(n.index).delete(n.length).concat(d);
      this.quill.updateContents(h, F.sources.USER),
        this.quill.setSelection(h.length() - n.length, F.sources.SILENT),
        this.quill.scrollSelectionIntoView();
    }
    prepareMatching(n, l) {
      const s = [],
        o = [];
      return (
        this.matchers.forEach((c) => {
          const [d, h] = c;
          switch (d) {
            case Node.TEXT_NODE:
              o.push(h);
              break;
            case Node.ELEMENT_NODE:
              s.push(h);
              break;
            default:
              Array.from(n.querySelectorAll(d)).forEach((m) => {
                if (l.has(m)) {
                  const g = l.get(m);
                  g == null || g.push(h);
                } else l.set(m, [h]);
              });
              break;
          }
        }),
        [s, o]
      );
    }
  }
  ht(Lb, "DEFAULTS", { matchers: [] });
  function ds(i, n, l, s) {
    return s.query(n)
      ? i.reduce((o, c) => {
          if (!c.insert) return o;
          if (c.attributes && c.attributes[n]) return o.push(c);
          const d = l ? { [n]: l } : {};
          return o.insert(c.insert, { ...d, ...c.attributes });
        }, new Et())
      : i;
  }
  function Lo(i, n) {
    let l = "";
    for (let s = i.ops.length - 1; s >= 0 && l.length < n.length; --s) {
      const o = i.ops[s];
      if (typeof o.insert != "string") break;
      l = o.insert + l;
    }
    return l.slice(-1 * n.length) === n;
  }
  function Ri(i, n) {
    if (!(i instanceof Element)) return !1;
    const l = n.query(i);
    return l && l.prototype instanceof il
      ? !1
      : [
          "address",
          "article",
          "blockquote",
          "canvas",
          "dd",
          "div",
          "dl",
          "dt",
          "fieldset",
          "figcaption",
          "figure",
          "footer",
          "form",
          "h1",
          "h2",
          "h3",
          "h4",
          "h5",
          "h6",
          "header",
          "iframe",
          "li",
          "main",
          "nav",
          "ol",
          "output",
          "p",
          "pre",
          "section",
          "table",
          "td",
          "tr",
          "ul",
          "video",
        ].includes(i.tagName.toLowerCase());
  }
  function zw(i, n) {
    return (
      i.previousElementSibling &&
      i.nextElementSibling &&
      !Ri(i.previousElementSibling, n) &&
      !Ri(i.nextElementSibling, n)
    );
  }
  const Pu = new WeakMap();
  function Rb(i) {
    return i == null
      ? !1
      : (Pu.has(i) ||
          (i.tagName === "PRE" ? Pu.set(i, !0) : Pu.set(i, Rb(i.parentNode))),
        Pu.get(i));
  }
  function Wh(i, n, l, s, o) {
    return n.nodeType === n.TEXT_NODE
      ? s.reduce((c, d) => d(n, c, i), new Et())
      : n.nodeType === n.ELEMENT_NODE
      ? Array.from(n.childNodes || []).reduce((c, d) => {
          let h = Wh(i, d, l, s, o);
          return (
            d.nodeType === n.ELEMENT_NODE &&
              ((h = l.reduce((m, g) => g(d, m, i), h)),
              (h = (o.get(d) || []).reduce((m, g) => g(d, m, i), h))),
            c.concat(h)
          );
        }, new Et())
      : new Et();
  }
  function Qd(i) {
    return (n, l, s) => ds(l, i, !0, s);
  }
  function Bw(i, n, l) {
    const s = ra.keys(i),
      o = Gl.keys(i),
      c = zi.keys(i),
      d = {};
    return (
      s
        .concat(o)
        .concat(c)
        .forEach((h) => {
          let m = l.query(h, xt.ATTRIBUTE);
          (m != null && ((d[m.attrName] = m.value(i)), d[m.attrName])) ||
            ((m = Uw[h]),
            m != null &&
              (m.attrName === h || m.keyName === h) &&
              (d[m.attrName] = m.value(i) || void 0),
            (m = Fy[h]),
            m != null &&
              (m.attrName === h || m.keyName === h) &&
              ((m = Fy[h]), (d[m.attrName] = m.value(i) || void 0)));
        }),
      Object.entries(d).reduce((h, m) => {
        let [g, v] = m;
        return ds(h, g, v, l);
      }, n)
    );
  }
  function kw(i, n, l) {
    const s = l.query(i);
    if (s == null) return n;
    if (s.prototype instanceof il) {
      const o = {},
        c = s.value(i);
      if (c != null)
        return (o[s.blotName] = c), new Et().insert(o, s.formats(i, l));
    } else if (
      (s.prototype instanceof xo &&
        !Lo(
          n,
          `
`
        ) &&
        n.insert(`
`),
      "blotName" in s && "formats" in s && typeof s.formats == "function")
    )
      return ds(n, s.blotName, s.formats(i, l), l);
    return n;
  }
  function Hw(i, n) {
    return (
      Lo(
        n,
        `
`
      ) ||
        n.insert(`
`),
      n
    );
  }
  function Iw(i, n, l) {
    const s = l.query("code-block"),
      o =
        s && "formats" in s && typeof s.formats == "function"
          ? s.formats(i, l)
          : !0;
    return ds(n, "code-block", o, l);
  }
  function Gw() {
    return new Et();
  }
  function $w(i, n, l) {
    const s = l.query(i);
    if (
      s == null ||
      s.blotName !== "list" ||
      !Lo(
        n,
        `
`
      )
    )
      return n;
    let o = -1,
      c = i.parentNode;
    for (; c != null; )
      ["OL", "UL"].includes(c.tagName) && (o += 1), (c = c.parentNode);
    return o <= 0
      ? n
      : n.reduce(
          (d, h) =>
            h.insert
              ? h.attributes && typeof h.attributes.indent == "number"
                ? d.push(h)
                : d.insert(h.insert, { indent: o, ...(h.attributes || {}) })
              : d,
          new Et()
        );
  }
  function Yw(i, n, l) {
    const s = i;
    let o = s.tagName === "OL" ? "ordered" : "bullet";
    const c = s.getAttribute("data-checked");
    return (
      c && (o = c === "true" ? "checked" : "unchecked"), ds(n, "list", o, l)
    );
  }
  function t1(i, n, l) {
    if (
      !Lo(
        n,
        `
`
      )
    ) {
      if (
        Ri(i, l) &&
        (i.childNodes.length > 0 || i instanceof HTMLParagraphElement)
      )
        return n.insert(`
`);
      if (n.length() > 0 && i.nextSibling) {
        let s = i.nextSibling;
        for (; s != null; ) {
          if (Ri(s, l))
            return n.insert(`
`);
          const o = l.query(s);
          if (o && o.prototype instanceof Sl)
            return n.insert(`
`);
          s = s.firstChild;
        }
      }
    }
    return n;
  }
  function Vw(i, n, l) {
    var c;
    const s = {},
      o = i.style || {};
    return (
      o.fontStyle === "italic" && (s.italic = !0),
      o.textDecoration === "underline" && (s.underline = !0),
      o.textDecoration === "line-through" && (s.strike = !0),
      (((c = o.fontWeight) != null && c.startsWith("bold")) ||
        parseInt(o.fontWeight, 10) >= 700) &&
        (s.bold = !0),
      (n = Object.entries(s).reduce((d, h) => {
        let [m, g] = h;
        return ds(d, m, g, l);
      }, n)),
      parseFloat(o.textIndent || 0) > 0 ? new Et().insert("	").concat(n) : n
    );
  }
  function Xw(i, n, l) {
    var o, c;
    const s =
      ((o = i.parentElement) == null ? void 0 : o.tagName) === "TABLE"
        ? i.parentElement
        : (c = i.parentElement) == null
        ? void 0
        : c.parentElement;
    if (s != null) {
      const h = Array.from(s.querySelectorAll("tr")).indexOf(i) + 1;
      return ds(n, "table", h, l);
    }
    return n;
  }
  function Kw(i, n, l) {
    var o;
    let s = i.data;
    if (((o = i.parentElement) == null ? void 0 : o.tagName) === "O:P")
      return n.insert(s.trim());
    if (!Rb(i)) {
      if (
        s.trim().length === 0 &&
        s.includes(`
`) &&
        !zw(i, l)
      )
        return n;
      (s = s.replace(/[^\S\u00a0]/g, " ")),
        (s = s.replace(/ {2,}/g, " ")),
        ((i.previousSibling == null &&
          i.parentElement != null &&
          Ri(i.parentElement, l)) ||
          (i.previousSibling instanceof Element && Ri(i.previousSibling, l))) &&
          (s = s.replace(/^ /, "")),
        ((i.nextSibling == null &&
          i.parentElement != null &&
          Ri(i.parentElement, l)) ||
          (i.nextSibling instanceof Element && Ri(i.nextSibling, l))) &&
          (s = s.replace(/ $/, "")),
        (s = s.replaceAll(" ", " "));
    }
    return n.insert(s);
  }
  class jb extends Yl {
    constructor(l, s) {
      super(l, s);
      ht(this, "lastRecorded", 0);
      ht(this, "ignoreChange", !1);
      ht(this, "stack", { undo: [], redo: [] });
      ht(this, "currentRange", null);
      this.quill.on(F.events.EDITOR_CHANGE, (o, c, d, h) => {
        o === F.events.SELECTION_CHANGE
          ? c && h !== F.sources.SILENT && (this.currentRange = c)
          : o === F.events.TEXT_CHANGE &&
            (this.ignoreChange ||
              (!this.options.userOnly || h === F.sources.USER
                ? this.record(c, d)
                : this.transform(c)),
            (this.currentRange = bh(this.currentRange, c)));
      }),
        this.quill.keyboard.addBinding(
          { key: "z", shortKey: !0 },
          this.undo.bind(this)
        ),
        this.quill.keyboard.addBinding(
          { key: ["z", "Z"], shortKey: !0, shiftKey: !0 },
          this.redo.bind(this)
        ),
        /Win/i.test(navigator.platform) &&
          this.quill.keyboard.addBinding(
            { key: "y", shortKey: !0 },
            this.redo.bind(this)
          ),
        this.quill.root.addEventListener("beforeinput", (o) => {
          o.inputType === "historyUndo"
            ? (this.undo(), o.preventDefault())
            : o.inputType === "historyRedo" &&
              (this.redo(), o.preventDefault());
        });
    }
    change(l, s) {
      if (this.stack[l].length === 0) return;
      const o = this.stack[l].pop();
      if (!o) return;
      const c = this.quill.getContents(),
        d = o.delta.invert(c);
      this.stack[s].push({ delta: d, range: bh(o.range, d) }),
        (this.lastRecorded = 0),
        (this.ignoreChange = !0),
        this.quill.updateContents(o.delta, F.sources.USER),
        (this.ignoreChange = !1),
        this.restoreSelection(o);
    }
    clear() {
      this.stack = { undo: [], redo: [] };
    }
    cutoff() {
      this.lastRecorded = 0;
    }
    record(l, s) {
      if (l.ops.length === 0) return;
      this.stack.redo = [];
      let o = l.invert(s),
        c = this.currentRange;
      const d = Date.now();
      if (
        this.lastRecorded + this.options.delay > d &&
        this.stack.undo.length > 0
      ) {
        const h = this.stack.undo.pop();
        h && ((o = o.compose(h.delta)), (c = h.range));
      } else this.lastRecorded = d;
      o.length() !== 0 &&
        (this.stack.undo.push({ delta: o, range: c }),
        this.stack.undo.length > this.options.maxStack &&
          this.stack.undo.shift());
    }
    redo() {
      this.change("redo", "undo");
    }
    transform(l) {
      e1(this.stack.undo, l), e1(this.stack.redo, l);
    }
    undo() {
      this.change("undo", "redo");
    }
    restoreSelection(l) {
      if (l.range) this.quill.setSelection(l.range, F.sources.USER);
      else {
        const s = Qw(this.quill.scroll, l.delta);
        this.quill.setSelection(s, F.sources.USER);
      }
    }
  }
  ht(jb, "DEFAULTS", { delay: 1e3, maxStack: 100, userOnly: !1 });
  function e1(i, n) {
    let l = n;
    for (let s = i.length - 1; s >= 0; s -= 1) {
      const o = i[s];
      (i[s] = {
        delta: l.transform(o.delta, !0),
        range: o.range && bh(o.range, l),
      }),
        (l = o.delta.transform(l)),
        i[s].delta.length() === 0 && i.splice(s, 1);
    }
  }
  function Zw(i, n) {
    const l = n.ops[n.ops.length - 1];
    return l == null
      ? !1
      : l.insert != null
      ? typeof l.insert == "string" &&
        l.insert.endsWith(`
`)
      : l.attributes != null
      ? Object.keys(l.attributes).some((s) => i.query(s, xt.BLOCK) != null)
      : !1;
  }
  function Qw(i, n) {
    const l = n.reduce((o, c) => o + (c.delete || 0), 0);
    let s = n.length() - l;
    return Zw(i, n) && (s -= 1), s;
  }
  function bh(i, n) {
    if (!i) return i;
    const l = n.transformPosition(i.index),
      s = n.transformPosition(i.index + i.length);
    return { index: l, length: s - l };
  }
  class Db extends Yl {
    constructor(n, l) {
      super(n, l),
        n.root.addEventListener("drop", (s) => {
          var d;
          s.preventDefault();
          let o = null;
          if (document.caretRangeFromPoint)
            o = document.caretRangeFromPoint(s.clientX, s.clientY);
          else if (document.caretPositionFromPoint) {
            const h = document.caretPositionFromPoint(s.clientX, s.clientY);
            (o = document.createRange()),
              o.setStart(h.offsetNode, h.offset),
              o.setEnd(h.offsetNode, h.offset);
          }
          const c = o && n.selection.normalizeNative(o);
          if (c) {
            const h = n.selection.normalizedToRange(c);
            (d = s.dataTransfer) != null &&
              d.files &&
              this.upload(h, s.dataTransfer.files);
          }
        });
    }
    upload(n, l) {
      const s = [];
      Array.from(l).forEach((o) => {
        var c;
        o &&
          (c = this.options.mimetypes) != null &&
          c.includes(o.type) &&
          s.push(o);
      }),
        s.length > 0 && this.options.handler.call(this, n, s);
    }
  }
  Db.DEFAULTS = {
    mimetypes: ["image/png", "image/jpeg"],
    handler(i, n) {
      if (!this.quill.scroll.query("image")) return;
      const l = n.map(
        (s) =>
          new Promise((o) => {
            const c = new FileReader();
            (c.onload = () => {
              o(c.result);
            }),
              c.readAsDataURL(s);
          })
      );
      Promise.all(l).then((s) => {
        const o = s.reduce(
          (c, d) => c.insert({ image: d }),
          new Et().retain(i.index).delete(i.length)
        );
        this.quill.updateContents(o, yt.sources.USER),
          this.quill.setSelection(i.index + s.length, yt.sources.SILENT);
      });
    },
  };
  const Jw = ["insertText", "insertReplacementText"];
  class Pw extends Yl {
    constructor(n, l) {
      super(n, l),
        n.root.addEventListener("beforeinput", (s) => {
          this.handleBeforeInput(s);
        }),
        /Android/i.test(navigator.userAgent) ||
          n.on(F.events.COMPOSITION_BEFORE_START, () => {
            this.handleCompositionStart();
          });
    }
    deleteRange(n) {
      Ph({ range: n, quill: this.quill });
    }
    replaceText(n) {
      let l =
        arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "";
      if (n.length === 0) return !1;
      if (l) {
        const s = this.quill.getFormat(n.index, 1);
        this.deleteRange(n),
          this.quill.updateContents(
            new Et().retain(n.index).insert(l, s),
            F.sources.USER
          );
      } else this.deleteRange(n);
      return (
        this.quill.setSelection(n.index + l.length, 0, F.sources.SILENT), !0
      );
    }
    handleBeforeInput(n) {
      if (
        this.quill.composition.isComposing ||
        n.defaultPrevented ||
        !Jw.includes(n.inputType)
      )
        return;
      const l = n.getTargetRanges ? n.getTargetRanges()[0] : null;
      if (!l || l.collapsed === !0) return;
      const s = Ww(n);
      if (s == null) return;
      const o = this.quill.selection.normalizeNative(l),
        c = o ? this.quill.selection.normalizedToRange(o) : null;
      c && this.replaceText(c, s) && n.preventDefault();
    }
    handleCompositionStart() {
      const n = this.quill.getSelection();
      n && this.replaceText(n);
    }
  }
  function Ww(i) {
    var n;
    return typeof i.data == "string"
      ? i.data
      : (n = i.dataTransfer) != null && n.types.includes("text/plain")
      ? i.dataTransfer.getData("text/plain")
      : null;
  }
  const Fw = /Mac/i.test(navigator.platform),
    t3 = 100,
    e3 = (i) =>
      !!(
        i.key === "ArrowLeft" ||
        i.key === "ArrowRight" ||
        i.key === "ArrowUp" ||
        i.key === "ArrowDown" ||
        i.key === "Home" ||
        (Fw && i.key === "a" && i.ctrlKey === !0)
      );
  class n3 extends Yl {
    constructor(l, s) {
      super(l, s);
      ht(this, "isListening", !1);
      ht(this, "selectionChangeDeadline", 0);
      this.handleArrowKeys(), this.handleNavigationShortcuts();
    }
    handleArrowKeys() {
      this.quill.keyboard.addBinding({
        key: ["ArrowLeft", "ArrowRight"],
        offset: 0,
        shiftKey: null,
        handler(l, s) {
          let { line: o, event: c } = s;
          if (!(o instanceof zl) || !o.uiNode) return !0;
          const d = getComputedStyle(o.domNode).direction === "rtl";
          return (d && c.key !== "ArrowRight") || (!d && c.key !== "ArrowLeft")
            ? !0
            : (this.quill.setSelection(
                l.index - 1,
                l.length + (c.shiftKey ? 1 : 0),
                F.sources.USER
              ),
              !1);
        },
      });
    }
    handleNavigationShortcuts() {
      this.quill.root.addEventListener("keydown", (l) => {
        !l.defaultPrevented && e3(l) && this.ensureListeningToSelectionChange();
      });
    }
    ensureListeningToSelectionChange() {
      if (((this.selectionChangeDeadline = Date.now() + t3), this.isListening))
        return;
      this.isListening = !0;
      const l = () => {
        (this.isListening = !1),
          Date.now() <= this.selectionChangeDeadline &&
            this.handleSelectionChange();
      };
      document.addEventListener("selectionchange", l, { once: !0 });
    }
    handleSelectionChange() {
      const l = document.getSelection();
      if (!l) return;
      const s = l.getRangeAt(0);
      if (s.collapsed !== !0 || s.startOffset !== 0) return;
      const o = this.quill.scroll.find(s.startContainer);
      if (!(o instanceof zl) || !o.uiNode) return;
      const c = document.createRange();
      c.setStartAfter(o.uiNode),
        c.setEndAfter(o.uiNode),
        l.removeAllRanges(),
        l.addRange(c);
    }
  }
  F.register({
    "blots/block": sn,
    "blots/block/embed": Sl,
    "blots/break": $l,
    "blots/container": cs,
    "blots/cursor": sr,
    "blots/embed": Vh,
    "blots/inline": oa,
    "blots/scroll": Ws,
    "blots/text": Bl,
    "modules/clipboard": Lb,
    "modules/history": jb,
    "modules/keyboard": Sc,
    "modules/uploader": Db,
    "modules/input": Pw,
    "modules/uiNode": n3,
  });
  class l3 extends Gl {
    add(n, l) {
      let s = 0;
      if (l === "+1" || l === "-1") {
        const o = this.value(n) || 0;
        s = l === "+1" ? o + 1 : o - 1;
      } else typeof l == "number" && (s = l);
      return s === 0 ? (this.remove(n), !0) : super.add(n, s.toString());
    }
    canAdd(n, l) {
      return super.canAdd(n, l) || super.canAdd(n, parseInt(l, 10));
    }
    value(n) {
      return parseInt(super.value(n), 10) || void 0;
    }
  }
  const a3 = new l3("indent", "ql-indent", {
    scope: xt.BLOCK,
    whitelist: [1, 2, 3, 4, 5, 6, 7, 8],
  });
  class vh extends sn {}
  ht(vh, "blotName", "blockquote"), ht(vh, "tagName", "blockquote");
  class Sh extends sn {
    static formats(n) {
      return this.tagName.indexOf(n.tagName) + 1;
    }
  }
  ht(Sh, "blotName", "header"),
    ht(Sh, "tagName", ["H1", "H2", "H3", "H4", "H5", "H6"]);
  class Ro extends cs {}
  Ro.blotName = "list-container";
  Ro.tagName = "OL";
  class jo extends sn {
    static create(n) {
      const l = super.create();
      return l.setAttribute("data-list", n), l;
    }
    static formats(n) {
      return n.getAttribute("data-list") || void 0;
    }
    static register() {
      F.register(Ro);
    }
    constructor(n, l) {
      super(n, l);
      const s = l.ownerDocument.createElement("span"),
        o = (c) => {
          if (!n.isEnabled()) return;
          const d = this.statics.formats(l, n);
          d === "checked"
            ? (this.format("list", "unchecked"), c.preventDefault())
            : d === "unchecked" &&
              (this.format("list", "checked"), c.preventDefault());
        };
      s.addEventListener("mousedown", o),
        s.addEventListener("touchstart", o),
        this.attachUI(s);
    }
    format(n, l) {
      n === this.statics.blotName && l
        ? this.domNode.setAttribute("data-list", l)
        : super.format(n, l);
    }
  }
  jo.blotName = "list";
  jo.tagName = "LI";
  Ro.allowedChildren = [jo];
  jo.requiredContainer = Ro;
  class Ao extends oa {
    static create() {
      return super.create();
    }
    static formats() {
      return !0;
    }
    optimize(n) {
      super.optimize(n),
        this.domNode.tagName !== this.statics.tagName[0] &&
          this.replaceWith(this.statics.blotName);
    }
  }
  ht(Ao, "blotName", "bold"), ht(Ao, "tagName", ["STRONG", "B"]);
  class Eh extends Ao {}
  ht(Eh, "blotName", "italic"), ht(Eh, "tagName", ["EM", "I"]);
  class ji extends oa {
    static create(n) {
      const l = super.create(n);
      return (
        l.setAttribute("href", this.sanitize(n)),
        l.setAttribute("rel", "noopener noreferrer"),
        l.setAttribute("target", "_blank"),
        l
      );
    }
    static formats(n) {
      return n.getAttribute("href");
    }
    static sanitize(n) {
      return Mb(n, this.PROTOCOL_WHITELIST) ? n : this.SANITIZED_URL;
    }
    format(n, l) {
      n !== this.statics.blotName || !l
        ? super.format(n, l)
        : this.domNode.setAttribute("href", this.constructor.sanitize(l));
    }
  }
  ht(ji, "blotName", "link"),
    ht(ji, "tagName", "A"),
    ht(ji, "SANITIZED_URL", "about:blank"),
    ht(ji, "PROTOCOL_WHITELIST", ["http", "https", "mailto", "tel", "sms"]);
  function Mb(i, n) {
    const l = document.createElement("a");
    l.href = i;
    const s = l.href.slice(0, l.href.indexOf(":"));
    return n.indexOf(s) > -1;
  }
  class xh extends oa {
    static create(n) {
      return n === "super"
        ? document.createElement("sup")
        : n === "sub"
        ? document.createElement("sub")
        : super.create(n);
    }
    static formats(n) {
      if (n.tagName === "SUB") return "sub";
      if (n.tagName === "SUP") return "super";
    }
  }
  ht(xh, "blotName", "script"), ht(xh, "tagName", ["SUB", "SUP"]);
  class Th extends Ao {}
  ht(Th, "blotName", "strike"), ht(Th, "tagName", ["S", "STRIKE"]);
  class Ah extends oa {}
  ht(Ah, "blotName", "underline"), ht(Ah, "tagName", "U");
  class nc extends Vh {
    static create(n) {
      if (window.katex == null)
        throw new Error("Formula module requires KaTeX.");
      const l = super.create(n);
      return (
        typeof n == "string" &&
          (window.katex.render(n, l, { throwOnError: !1, errorColor: "#f00" }),
          l.setAttribute("data-value", n)),
        l
      );
    }
    static value(n) {
      return n.getAttribute("data-value");
    }
    html() {
      const { formula: n } = this.value();
      return `<span>${n}</span>`;
    }
  }
  ht(nc, "blotName", "formula"),
    ht(nc, "className", "ql-formula"),
    ht(nc, "tagName", "SPAN");
  const n1 = ["alt", "height", "width"];
  class Nh extends il {
    static create(n) {
      const l = super.create(n);
      return typeof n == "string" && l.setAttribute("src", this.sanitize(n)), l;
    }
    static formats(n) {
      return n1.reduce(
        (l, s) => (n.hasAttribute(s) && (l[s] = n.getAttribute(s)), l),
        {}
      );
    }
    static match(n) {
      return /\.(jpe?g|gif|png)$/.test(n) || /^data:image\/.+;base64/.test(n);
    }
    static sanitize(n) {
      return Mb(n, ["http", "https", "data"]) ? n : "//:0";
    }
    static value(n) {
      return n.getAttribute("src");
    }
    format(n, l) {
      n1.indexOf(n) > -1
        ? l
          ? this.domNode.setAttribute(n, l)
          : this.domNode.removeAttribute(n)
        : super.format(n, l);
    }
  }
  ht(Nh, "blotName", "image"), ht(Nh, "tagName", "IMG");
  const l1 = ["height", "width"];
  class lc extends Sl {
    static create(n) {
      const l = super.create(n);
      return (
        l.setAttribute("frameborder", "0"),
        l.setAttribute("allowfullscreen", "true"),
        l.setAttribute("src", this.sanitize(n)),
        l
      );
    }
    static formats(n) {
      return l1.reduce(
        (l, s) => (n.hasAttribute(s) && (l[s] = n.getAttribute(s)), l),
        {}
      );
    }
    static sanitize(n) {
      return ji.sanitize(n);
    }
    static value(n) {
      return n.getAttribute("src");
    }
    format(n, l) {
      l1.indexOf(n) > -1
        ? l
          ? this.domNode.setAttribute(n, l)
          : this.domNode.removeAttribute(n)
        : super.format(n, l);
    }
    html() {
      const { video: n } = this.value();
      return `<a href="${n}">${n}</a>`;
    }
  }
  ht(lc, "blotName", "video"),
    ht(lc, "className", "ql-video"),
    ht(lc, "tagName", "IFRAME");
  const ho = new Gl("code-token", "hljs", { scope: xt.INLINE });
  class Ha extends oa {
    static formats(n, l) {
      for (; n != null && n !== l.domNode; ) {
        if (n.classList && n.classList.contains(mn.className))
          return super.formats(n, l);
        n = n.parentNode;
      }
    }
    constructor(n, l, s) {
      super(n, l, s), ho.add(this.domNode, s);
    }
    format(n, l) {
      n !== Ha.blotName
        ? super.format(n, l)
        : l
        ? ho.add(this.domNode, l)
        : (ho.remove(this.domNode),
          this.domNode.classList.remove(this.statics.className));
    }
    optimize() {
      super.optimize(...arguments), ho.value(this.domNode) || this.unwrap();
    }
  }
  Ha.blotName = "code-token";
  Ha.className = "ql-token";
  class vl extends mn {
    static create(n) {
      const l = super.create(n);
      return typeof n == "string" && l.setAttribute("data-language", n), l;
    }
    static formats(n) {
      return n.getAttribute("data-language") || "plain";
    }
    static register() {}
    format(n, l) {
      n === this.statics.blotName && l
        ? this.domNode.setAttribute("data-language", l)
        : super.format(n, l);
    }
    replaceWith(n, l) {
      return (
        this.formatAt(0, this.length(), Ha.blotName, !1),
        super.replaceWith(n, l)
      );
    }
  }
  class po extends fs {
    attach() {
      super.attach(), (this.forceNext = !1), this.scroll.emitMount(this);
    }
    format(n, l) {
      n === vl.blotName &&
        ((this.forceNext = !0),
        this.children.forEach((s) => {
          s.format(n, l);
        }));
    }
    formatAt(n, l, s, o) {
      s === vl.blotName && (this.forceNext = !0), super.formatAt(n, l, s, o);
    }
    highlight(n) {
      let l =
        arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
      if (this.children.head == null) return;
      const o = `${Array.from(this.domNode.childNodes)
          .filter((d) => d !== this.uiNode)
          .map((d) => d.textContent).join(`
`)}
`,
        c = vl.formats(this.children.head.domNode);
      if (l || this.forceNext || this.cachedText !== o) {
        if (o.trim().length > 0 || this.cachedText == null) {
          const d = this.children.reduce(
              (m, g) => m.concat(yb(g, !1)),
              new Et()
            ),
            h = n(o, c);
          d.diff(h).reduce((m, g) => {
            let { retain: v, attributes: T } = g;
            return v
              ? (T &&
                  Object.keys(T).forEach((E) => {
                    [vl.blotName, Ha.blotName].includes(E) &&
                      this.formatAt(m, v, E, T[E]);
                  }),
                m + v)
              : m;
          }, 0);
        }
        (this.cachedText = o), (this.forceNext = !1);
      }
    }
    html(n, l) {
      const [s] = this.children.find(n);
      return `<pre data-language="${s ? vl.formats(s.domNode) : "plain"}">
${vc(this.code(n, l))}
</pre>`;
    }
    optimize(n) {
      if (
        (super.optimize(n),
        this.parent != null &&
          this.children.head != null &&
          this.uiNode != null)
      ) {
        const l = vl.formats(this.children.head.domNode);
        l !== this.uiNode.value && (this.uiNode.value = l);
      }
    }
  }
  po.allowedChildren = [vl];
  vl.requiredContainer = po;
  vl.allowedChildren = [Ha, sr, Bl, $l];
  const i3 = (i, n, l) => {
    if (typeof i.versionString == "string") {
      const s = i.versionString.split(".")[0];
      if (parseInt(s, 10) >= 11) return i.highlight(l, { language: n }).value;
    }
    return i.highlight(n, l).value;
  };
  class qb extends Yl {
    static register() {
      F.register(Ha, !0), F.register(vl, !0), F.register(po, !0);
    }
    constructor(n, l) {
      if ((super(n, l), this.options.hljs == null))
        throw new Error(
          "Syntax module requires highlight.js. Please include the library on the page before Quill."
        );
      (this.languages = this.options.languages.reduce((s, o) => {
        let { key: c } = o;
        return (s[c] = !0), s;
      }, {})),
        (this.highlightBlot = this.highlightBlot.bind(this)),
        this.initListener(),
        this.initTimer();
    }
    initListener() {
      this.quill.on(F.events.SCROLL_BLOT_MOUNT, (n) => {
        if (!(n instanceof po)) return;
        const l = this.quill.root.ownerDocument.createElement("select");
        this.options.languages.forEach((s) => {
          let { key: o, label: c } = s;
          const d = l.ownerDocument.createElement("option");
          (d.textContent = c), d.setAttribute("value", o), l.appendChild(d);
        }),
          l.addEventListener("change", () => {
            n.format(vl.blotName, l.value),
              this.quill.root.focus(),
              this.highlight(n, !0);
          }),
          n.uiNode == null &&
            (n.attachUI(l),
            n.children.head && (l.value = vl.formats(n.children.head.domNode)));
      });
    }
    initTimer() {
      let n = null;
      this.quill.on(F.events.SCROLL_OPTIMIZE, () => {
        n && clearTimeout(n),
          (n = setTimeout(() => {
            this.highlight(), (n = null);
          }, this.options.interval));
      });
    }
    highlight() {
      let n =
          arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : null,
        l = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
      if (this.quill.selection.composing) return;
      this.quill.update(F.sources.USER);
      const s = this.quill.getSelection();
      (n == null ? this.quill.scroll.descendants(po) : [n]).forEach((c) => {
        c.highlight(this.highlightBlot, l);
      }),
        this.quill.update(F.sources.SILENT),
        s != null && this.quill.setSelection(s, F.sources.SILENT);
    }
    highlightBlot(n) {
      let l =
        arguments.length > 1 && arguments[1] !== void 0
          ? arguments[1]
          : "plain";
      if (((l = this.languages[l] ? l : "plain"), l === "plain"))
        return vc(n)
          .split(
            `
`
          )
          .reduce(
            (o, c, d) => (
              d !== 0 &&
                o.insert(
                  `
`,
                  { [mn.blotName]: l }
                ),
              o.insert(c)
            ),
            new Et()
          );
      const s = this.quill.root.ownerDocument.createElement("div");
      return (
        s.classList.add(mn.className),
        (s.innerHTML = i3(this.options.hljs, l, n)),
        Wh(
          this.quill.scroll,
          s,
          [
            (o, c) => {
              const d = ho.value(o);
              return d
                ? c.compose(new Et().retain(c.length(), { [Ha.blotName]: d }))
                : c;
            },
          ],
          [
            (o, c) =>
              o.data
                .split(
                  `
`
                )
                .reduce(
                  (d, h, m) => (
                    m !== 0 &&
                      d.insert(
                        `
`,
                        { [mn.blotName]: l }
                      ),
                    d.insert(h)
                  ),
                  c
                ),
          ],
          new WeakMap()
        )
      );
    }
  }
  qb.DEFAULTS = {
    hljs: window.hljs,
    interval: 1e3,
    languages: [
      { key: "plain", label: "Plain" },
      { key: "bash", label: "Bash" },
      { key: "cpp", label: "C++" },
      { key: "cs", label: "C#" },
      { key: "css", label: "CSS" },
      { key: "diff", label: "Diff" },
      { key: "xml", label: "HTML/XML" },
      { key: "java", label: "Java" },
      { key: "javascript", label: "JavaScript" },
      { key: "markdown", label: "Markdown" },
      { key: "php", label: "PHP" },
      { key: "python", label: "Python" },
      { key: "ruby", label: "Ruby" },
      { key: "sql", label: "SQL" },
    ],
  };
  const yo = class yo extends sn {
    static create(n) {
      const l = super.create();
      return (
        n ? l.setAttribute("data-row", n) : l.setAttribute("data-row", Fh()), l
      );
    }
    static formats(n) {
      if (n.hasAttribute("data-row")) return n.getAttribute("data-row");
    }
    cellOffset() {
      return this.parent ? this.parent.children.indexOf(this) : -1;
    }
    format(n, l) {
      n === yo.blotName && l
        ? this.domNode.setAttribute("data-row", l)
        : super.format(n, l);
    }
    row() {
      return this.parent;
    }
    rowOffset() {
      return this.row() ? this.row().rowOffset() : -1;
    }
    table() {
      return this.row() && this.row().table();
    }
  };
  ht(yo, "blotName", "table"), ht(yo, "tagName", "TD");
  let Ul = yo;
  class Ia extends cs {
    checkMerge() {
      if (super.checkMerge() && this.next.children.head != null) {
        const n = this.children.head.formats(),
          l = this.children.tail.formats(),
          s = this.next.children.head.formats(),
          o = this.next.children.tail.formats();
        return (
          n.table === l.table && n.table === s.table && n.table === o.table
        );
      }
      return !1;
    }
    optimize(n) {
      super.optimize(n),
        this.children.forEach((l) => {
          if (l.next == null) return;
          const s = l.formats(),
            o = l.next.formats();
          if (s.table !== o.table) {
            const c = this.splitAfter(l);
            c && c.optimize(), this.prev && this.prev.optimize();
          }
        });
    }
    rowOffset() {
      return this.parent ? this.parent.children.indexOf(this) : -1;
    }
    table() {
      return this.parent && this.parent.parent;
    }
  }
  ht(Ia, "blotName", "table-row"), ht(Ia, "tagName", "TR");
  class sa extends cs {}
  ht(sa, "blotName", "table-body"), ht(sa, "tagName", "TBODY");
  class or extends cs {
    balanceCells() {
      const n = this.descendants(Ia),
        l = n.reduce((s, o) => Math.max(o.children.length, s), 0);
      n.forEach((s) => {
        new Array(l - s.children.length).fill(0).forEach(() => {
          let o;
          s.children.head != null && (o = Ul.formats(s.children.head.domNode));
          const c = this.scroll.create(Ul.blotName, o);
          s.appendChild(c), c.optimize();
        });
      });
    }
    cells(n) {
      return this.rows().map((l) => l.children.at(n));
    }
    deleteColumn(n) {
      const [l] = this.descendant(sa);
      l == null ||
        l.children.head == null ||
        l.children.forEach((s) => {
          const o = s.children.at(n);
          o != null && o.remove();
        });
    }
    insertColumn(n) {
      const [l] = this.descendant(sa);
      l == null ||
        l.children.head == null ||
        l.children.forEach((s) => {
          const o = s.children.at(n),
            c = Ul.formats(s.children.head.domNode),
            d = this.scroll.create(Ul.blotName, c);
          s.insertBefore(d, o);
        });
    }
    insertRow(n) {
      const [l] = this.descendant(sa);
      if (l == null || l.children.head == null) return;
      const s = Fh(),
        o = this.scroll.create(Ia.blotName);
      l.children.head.children.forEach(() => {
        const d = this.scroll.create(Ul.blotName, s);
        o.appendChild(d);
      });
      const c = l.children.at(n);
      l.insertBefore(o, c);
    }
    rows() {
      const n = this.children.head;
      return n == null ? [] : n.children.map((l) => l);
    }
  }
  ht(or, "blotName", "table-container"), ht(or, "tagName", "TABLE");
  or.allowedChildren = [sa];
  sa.requiredContainer = or;
  sa.allowedChildren = [Ia];
  Ia.requiredContainer = sa;
  Ia.allowedChildren = [Ul];
  Ul.requiredContainer = Ia;
  function Fh() {
    return `row-${Math.random().toString(36).slice(2, 6)}`;
  }
  class s3 extends Yl {
    static register() {
      F.register(Ul), F.register(Ia), F.register(sa), F.register(or);
    }
    constructor() {
      super(...arguments), this.listenBalanceCells();
    }
    balanceTables() {
      this.quill.scroll.descendants(or).forEach((n) => {
        n.balanceCells();
      });
    }
    deleteColumn() {
      const [n, , l] = this.getTable();
      l != null &&
        (n.deleteColumn(l.cellOffset()), this.quill.update(F.sources.USER));
    }
    deleteRow() {
      const [, n] = this.getTable();
      n != null && (n.remove(), this.quill.update(F.sources.USER));
    }
    deleteTable() {
      const [n] = this.getTable();
      if (n == null) return;
      const l = n.offset();
      n.remove(),
        this.quill.update(F.sources.USER),
        this.quill.setSelection(l, F.sources.SILENT);
    }
    getTable() {
      let n =
        arguments.length > 0 && arguments[0] !== void 0
          ? arguments[0]
          : this.quill.getSelection();
      if (n == null) return [null, null, null, -1];
      const [l, s] = this.quill.getLine(n.index);
      if (l == null || l.statics.blotName !== Ul.blotName)
        return [null, null, null, -1];
      const o = l.parent;
      return [o.parent.parent, o, l, s];
    }
    insertColumn(n) {
      const l = this.quill.getSelection();
      if (!l) return;
      const [s, o, c] = this.getTable(l);
      if (c == null) return;
      const d = c.cellOffset();
      s.insertColumn(d + n), this.quill.update(F.sources.USER);
      let h = o.rowOffset();
      n === 0 && (h += 1),
        this.quill.setSelection(l.index + h, l.length, F.sources.SILENT);
    }
    insertColumnLeft() {
      this.insertColumn(0);
    }
    insertColumnRight() {
      this.insertColumn(1);
    }
    insertRow(n) {
      const l = this.quill.getSelection();
      if (!l) return;
      const [s, o, c] = this.getTable(l);
      if (c == null) return;
      const d = o.rowOffset();
      s.insertRow(d + n),
        this.quill.update(F.sources.USER),
        n > 0
          ? this.quill.setSelection(l, F.sources.SILENT)
          : this.quill.setSelection(
              l.index + o.children.length,
              l.length,
              F.sources.SILENT
            );
    }
    insertRowAbove() {
      this.insertRow(0);
    }
    insertRowBelow() {
      this.insertRow(1);
    }
    insertTable(n, l) {
      const s = this.quill.getSelection();
      if (s == null) return;
      const o = new Array(n).fill(0).reduce((c) => {
        const d = new Array(l)
          .fill(
            `
`
          )
          .join("");
        return c.insert(d, { table: Fh() });
      }, new Et().retain(s.index));
      this.quill.updateContents(o, F.sources.USER),
        this.quill.setSelection(s.index, F.sources.SILENT),
        this.balanceTables();
    }
    listenBalanceCells() {
      this.quill.on(F.events.SCROLL_OPTIMIZE, (n) => {
        n.some((l) =>
          ["TD", "TR", "TBODY", "TABLE"].includes(l.target.tagName)
            ? (this.quill.once(F.events.TEXT_CHANGE, (s, o, c) => {
                c === F.sources.USER && this.balanceTables();
              }),
              !0)
            : !1
        );
      });
    }
  }
  const a1 = $a("quill:toolbar");
  class tm extends Yl {
    constructor(n, l) {
      var s, o;
      if ((super(n, l), Array.isArray(this.options.container))) {
        const c = document.createElement("div");
        c.setAttribute("role", "toolbar"),
          r3(c, this.options.container),
          (o = (s = n.container) == null ? void 0 : s.parentNode) == null ||
            o.insertBefore(c, n.container),
          (this.container = c);
      } else
        typeof this.options.container == "string"
          ? (this.container = document.querySelector(this.options.container))
          : (this.container = this.options.container);
      if (!(this.container instanceof HTMLElement)) {
        a1.error("Container required for toolbar", this.options);
        return;
      }
      this.container.classList.add("ql-toolbar"),
        (this.controls = []),
        (this.handlers = {}),
        this.options.handlers &&
          Object.keys(this.options.handlers).forEach((c) => {
            var h;
            const d = (h = this.options.handlers) == null ? void 0 : h[c];
            d && this.addHandler(c, d);
          }),
        Array.from(this.container.querySelectorAll("button, select")).forEach(
          (c) => {
            this.attach(c);
          }
        ),
        this.quill.on(F.events.EDITOR_CHANGE, () => {
          const [c] = this.quill.selection.getRange();
          this.update(c);
        });
    }
    addHandler(n, l) {
      this.handlers[n] = l;
    }
    attach(n) {
      let l = Array.from(n.classList).find((o) => o.indexOf("ql-") === 0);
      if (!l) return;
      if (
        ((l = l.slice(3)),
        n.tagName === "BUTTON" && n.setAttribute("type", "button"),
        this.handlers[l] == null && this.quill.scroll.query(l) == null)
      ) {
        a1.warn("ignoring attaching to nonexistent format", l, n);
        return;
      }
      const s = n.tagName === "SELECT" ? "change" : "click";
      n.addEventListener(s, (o) => {
        let c;
        if (n.tagName === "SELECT") {
          if (n.selectedIndex < 0) return;
          const h = n.options[n.selectedIndex];
          h.hasAttribute("selected") ? (c = !1) : (c = h.value || !1);
        } else
          n.classList.contains("ql-active")
            ? (c = !1)
            : (c = n.value || !n.hasAttribute("value")),
            o.preventDefault();
        this.quill.focus();
        const [d] = this.quill.selection.getRange();
        if (this.handlers[l] != null) this.handlers[l].call(this, c);
        else if (this.quill.scroll.query(l).prototype instanceof il) {
          if (((c = prompt(`Enter ${l}`)), !c)) return;
          this.quill.updateContents(
            new Et()
              .retain(d.index)
              .delete(d.length)
              .insert({ [l]: c }),
            F.sources.USER
          );
        } else this.quill.format(l, c, F.sources.USER);
        this.update(d);
      }),
        this.controls.push([l, n]);
    }
    update(n) {
      const l = n == null ? {} : this.quill.getFormat(n);
      this.controls.forEach((s) => {
        const [o, c] = s;
        if (c.tagName === "SELECT") {
          let d = null;
          if (n == null) d = null;
          else if (l[o] == null) d = c.querySelector("option[selected]");
          else if (!Array.isArray(l[o])) {
            let h = l[o];
            typeof h == "string" && (h = h.replace(/"/g, '\\"')),
              (d = c.querySelector(`option[value="${h}"]`));
          }
          d == null
            ? ((c.value = ""), (c.selectedIndex = -1))
            : (d.selected = !0);
        } else if (n == null)
          c.classList.remove("ql-active"),
            c.setAttribute("aria-pressed", "false");
        else if (c.hasAttribute("value")) {
          const d = l[o],
            h =
              d === c.getAttribute("value") ||
              (d != null && d.toString() === c.getAttribute("value")) ||
              (d == null && !c.getAttribute("value"));
          c.classList.toggle("ql-active", h),
            c.setAttribute("aria-pressed", h.toString());
        } else {
          const d = l[o] != null;
          c.classList.toggle("ql-active", d),
            c.setAttribute("aria-pressed", d.toString());
        }
      });
    }
  }
  tm.DEFAULTS = {};
  function i1(i, n, l) {
    const s = document.createElement("button");
    s.setAttribute("type", "button"),
      s.classList.add(`ql-${n}`),
      s.setAttribute("aria-pressed", "false"),
      l != null
        ? ((s.value = l), s.setAttribute("aria-label", `${n}: ${l}`))
        : s.setAttribute("aria-label", n),
      i.appendChild(s);
  }
  function r3(i, n) {
    Array.isArray(n[0]) || (n = [n]),
      n.forEach((l) => {
        const s = document.createElement("span");
        s.classList.add("ql-formats"),
          l.forEach((o) => {
            if (typeof o == "string") i1(s, o);
            else {
              const c = Object.keys(o)[0],
                d = o[c];
              Array.isArray(d) ? o3(s, c, d) : i1(s, c, d);
            }
          }),
          i.appendChild(s);
      });
  }
  function o3(i, n, l) {
    const s = document.createElement("select");
    s.classList.add(`ql-${n}`),
      l.forEach((o) => {
        const c = document.createElement("option");
        o !== !1
          ? c.setAttribute("value", String(o))
          : c.setAttribute("selected", "selected"),
          s.appendChild(c);
      }),
      i.appendChild(s);
  }
  tm.DEFAULTS = {
    container: null,
    handlers: {
      clean() {
        const i = this.quill.getSelection();
        if (i != null)
          if (i.length === 0) {
            const n = this.quill.getFormat();
            Object.keys(n).forEach((l) => {
              this.quill.scroll.query(l, xt.INLINE) != null &&
                this.quill.format(l, !1, F.sources.USER);
            });
          } else this.quill.removeFormat(i.index, i.length, F.sources.USER);
      },
      direction(i) {
        const { align: n } = this.quill.getFormat();
        i === "rtl" && n == null
          ? this.quill.format("align", "right", F.sources.USER)
          : !i &&
            n === "right" &&
            this.quill.format("align", !1, F.sources.USER),
          this.quill.format("direction", i, F.sources.USER);
      },
      indent(i) {
        const n = this.quill.getSelection(),
          l = this.quill.getFormat(n),
          s = parseInt(l.indent || 0, 10);
        if (i === "+1" || i === "-1") {
          let o = i === "+1" ? 1 : -1;
          l.direction === "rtl" && (o *= -1),
            this.quill.format("indent", s + o, F.sources.USER);
        }
      },
      link(i) {
        i === !0 && (i = prompt("Enter link URL:")),
          this.quill.format("link", i, F.sources.USER);
      },
      list(i) {
        const n = this.quill.getSelection(),
          l = this.quill.getFormat(n);
        i === "check"
          ? l.list === "checked" || l.list === "unchecked"
            ? this.quill.format("list", !1, F.sources.USER)
            : this.quill.format("list", "unchecked", F.sources.USER)
          : this.quill.format("list", i, F.sources.USER);
      },
    },
  };
  const u3 =
      '<svg viewbox="0 0 18 18"><line class="ql-stroke" x1="3" x2="15" y1="9" y2="9"/><line class="ql-stroke" x1="3" x2="13" y1="14" y2="14"/><line class="ql-stroke" x1="3" x2="9" y1="4" y2="4"/></svg>',
    c3 =
      '<svg viewbox="0 0 18 18"><line class="ql-stroke" x1="15" x2="3" y1="9" y2="9"/><line class="ql-stroke" x1="14" x2="4" y1="14" y2="14"/><line class="ql-stroke" x1="12" x2="6" y1="4" y2="4"/></svg>',
    f3 =
      '<svg viewbox="0 0 18 18"><line class="ql-stroke" x1="15" x2="3" y1="9" y2="9"/><line class="ql-stroke" x1="15" x2="5" y1="14" y2="14"/><line class="ql-stroke" x1="15" x2="9" y1="4" y2="4"/></svg>',
    d3 =
      '<svg viewbox="0 0 18 18"><line class="ql-stroke" x1="15" x2="3" y1="9" y2="9"/><line class="ql-stroke" x1="15" x2="3" y1="14" y2="14"/><line class="ql-stroke" x1="15" x2="3" y1="4" y2="4"/></svg>',
    h3 =
      '<svg viewbox="0 0 18 18"><g class="ql-fill ql-color-label"><polygon points="6 6.868 6 6 5 6 5 7 5.942 7 6 6.868"/><rect height="1" width="1" x="4" y="4"/><polygon points="6.817 5 6 5 6 6 6.38 6 6.817 5"/><rect height="1" width="1" x="2" y="6"/><rect height="1" width="1" x="3" y="5"/><rect height="1" width="1" x="4" y="7"/><polygon points="4 11.439 4 11 3 11 3 12 3.755 12 4 11.439"/><rect height="1" width="1" x="2" y="12"/><rect height="1" width="1" x="2" y="9"/><rect height="1" width="1" x="2" y="15"/><polygon points="4.63 10 4 10 4 11 4.192 11 4.63 10"/><rect height="1" width="1" x="3" y="8"/><path d="M10.832,4.2L11,4.582V4H10.708A1.948,1.948,0,0,1,10.832,4.2Z"/><path d="M7,4.582L7.168,4.2A1.929,1.929,0,0,1,7.292,4H7V4.582Z"/><path d="M8,13H7.683l-0.351.8a1.933,1.933,0,0,1-.124.2H8V13Z"/><rect height="1" width="1" x="12" y="2"/><rect height="1" width="1" x="11" y="3"/><path d="M9,3H8V3.282A1.985,1.985,0,0,1,9,3Z"/><rect height="1" width="1" x="2" y="3"/><rect height="1" width="1" x="6" y="2"/><rect height="1" width="1" x="3" y="2"/><rect height="1" width="1" x="5" y="3"/><rect height="1" width="1" x="9" y="2"/><rect height="1" width="1" x="15" y="14"/><polygon points="13.447 10.174 13.469 10.225 13.472 10.232 13.808 11 14 11 14 10 13.37 10 13.447 10.174"/><rect height="1" width="1" x="13" y="7"/><rect height="1" width="1" x="15" y="5"/><rect height="1" width="1" x="14" y="6"/><rect height="1" width="1" x="15" y="8"/><rect height="1" width="1" x="14" y="9"/><path d="M3.775,14H3v1H4V14.314A1.97,1.97,0,0,1,3.775,14Z"/><rect height="1" width="1" x="14" y="3"/><polygon points="12 6.868 12 6 11.62 6 12 6.868"/><rect height="1" width="1" x="15" y="2"/><rect height="1" width="1" x="12" y="5"/><rect height="1" width="1" x="13" y="4"/><polygon points="12.933 9 13 9 13 8 12.495 8 12.933 9"/><rect height="1" width="1" x="9" y="14"/><rect height="1" width="1" x="8" y="15"/><path d="M6,14.926V15H7V14.316A1.993,1.993,0,0,1,6,14.926Z"/><rect height="1" width="1" x="5" y="15"/><path d="M10.668,13.8L10.317,13H10v1h0.792A1.947,1.947,0,0,1,10.668,13.8Z"/><rect height="1" width="1" x="11" y="15"/><path d="M14.332,12.2a1.99,1.99,0,0,1,.166.8H15V12H14.245Z"/><rect height="1" width="1" x="14" y="15"/><rect height="1" width="1" x="15" y="11"/></g><polyline class="ql-stroke" points="5.5 13 9 5 12.5 13"/><line class="ql-stroke" x1="11.63" x2="6.38" y1="11" y2="11"/></svg>',
    m3 =
      '<svg viewbox="0 0 18 18"><rect class="ql-fill ql-stroke" height="3" width="3" x="4" y="5"/><rect class="ql-fill ql-stroke" height="3" width="3" x="11" y="5"/><path class="ql-even ql-fill ql-stroke" d="M7,8c0,4.031-3,5-3,5"/><path class="ql-even ql-fill ql-stroke" d="M14,8c0,4.031-3,5-3,5"/></svg>',
    p3 =
      '<svg viewbox="0 0 18 18"><path class="ql-stroke" d="M5,4H9.5A2.5,2.5,0,0,1,12,6.5v0A2.5,2.5,0,0,1,9.5,9H5A0,0,0,0,1,5,9V4A0,0,0,0,1,5,4Z"/><path class="ql-stroke" d="M5,9h5.5A2.5,2.5,0,0,1,13,11.5v0A2.5,2.5,0,0,1,10.5,14H5a0,0,0,0,1,0,0V9A0,0,0,0,1,5,9Z"/></svg>',
    g3 =
      '<svg class="" viewbox="0 0 18 18"><line class="ql-stroke" x1="5" x2="13" y1="3" y2="3"/><line class="ql-stroke" x1="6" x2="9.35" y1="12" y2="3"/><line class="ql-stroke" x1="11" x2="15" y1="11" y2="15"/><line class="ql-stroke" x1="15" x2="11" y1="11" y2="15"/><rect class="ql-fill" height="1" rx="0.5" ry="0.5" width="7" x="2" y="14"/></svg>',
    s1 =
      '<svg viewbox="0 0 18 18"><polyline class="ql-even ql-stroke" points="5 7 3 9 5 11"/><polyline class="ql-even ql-stroke" points="13 7 15 9 13 11"/><line class="ql-stroke" x1="10" x2="8" y1="5" y2="13"/></svg>',
    y3 =
      '<svg viewbox="0 0 18 18"><line class="ql-color-label ql-stroke ql-transparent" x1="3" x2="15" y1="15" y2="15"/><polyline class="ql-stroke" points="5.5 11 9 3 12.5 11"/><line class="ql-stroke" x1="11.63" x2="6.38" y1="9" y2="9"/></svg>',
    b3 =
      '<svg viewbox="0 0 18 18"><polygon class="ql-stroke ql-fill" points="3 11 5 9 3 7 3 11"/><line class="ql-stroke ql-fill" x1="15" x2="11" y1="4" y2="4"/><path class="ql-fill" d="M11,3a3,3,0,0,0,0,6h1V3H11Z"/><rect class="ql-fill" height="11" width="1" x="11" y="4"/><rect class="ql-fill" height="11" width="1" x="13" y="4"/></svg>',
    v3 =
      '<svg viewbox="0 0 18 18"><polygon class="ql-stroke ql-fill" points="15 12 13 10 15 8 15 12"/><line class="ql-stroke ql-fill" x1="9" x2="5" y1="4" y2="4"/><path class="ql-fill" d="M5,3A3,3,0,0,0,5,9H6V3H5Z"/><rect class="ql-fill" height="11" width="1" x="5" y="4"/><rect class="ql-fill" height="11" width="1" x="7" y="4"/></svg>',
    S3 =
      '<svg viewbox="0 0 18 18"><path class="ql-fill" d="M11.759,2.482a2.561,2.561,0,0,0-3.53.607A7.656,7.656,0,0,0,6.8,6.2C6.109,9.188,5.275,14.677,4.15,14.927a1.545,1.545,0,0,0-1.3-.933A0.922,0.922,0,0,0,2,15.036S1.954,16,4.119,16s3.091-2.691,3.7-5.553c0.177-.826.36-1.726,0.554-2.6L8.775,6.2c0.381-1.421.807-2.521,1.306-2.676a1.014,1.014,0,0,0,1.02.56A0.966,0.966,0,0,0,11.759,2.482Z"/><rect class="ql-fill" height="1.6" rx="0.8" ry="0.8" width="5" x="5.15" y="6.2"/><path class="ql-fill" d="M13.663,12.027a1.662,1.662,0,0,1,.266-0.276q0.193,0.069.456,0.138a2.1,2.1,0,0,0,.535.069,1.075,1.075,0,0,0,.767-0.3,1.044,1.044,0,0,0,.314-0.8,0.84,0.84,0,0,0-.238-0.619,0.8,0.8,0,0,0-.594-0.239,1.154,1.154,0,0,0-.781.3,4.607,4.607,0,0,0-.781,1q-0.091.15-.218,0.346l-0.246.38c-0.068-.288-0.137-0.582-0.212-0.885-0.459-1.847-2.494-.984-2.941-0.8-0.482.2-.353,0.647-0.094,0.529a0.869,0.869,0,0,1,1.281.585c0.217,0.751.377,1.436,0.527,2.038a5.688,5.688,0,0,1-.362.467,2.69,2.69,0,0,1-.264.271q-0.221-.08-0.471-0.147a2.029,2.029,0,0,0-.522-0.066,1.079,1.079,0,0,0-.768.3A1.058,1.058,0,0,0,9,15.131a0.82,0.82,0,0,0,.832.852,1.134,1.134,0,0,0,.787-0.3,5.11,5.11,0,0,0,.776-0.993q0.141-.219.215-0.34c0.046-.076.122-0.194,0.223-0.346a2.786,2.786,0,0,0,.918,1.726,2.582,2.582,0,0,0,2.376-.185c0.317-.181.212-0.565,0-0.494A0.807,0.807,0,0,1,14.176,15a5.159,5.159,0,0,1-.913-2.446l0,0Q13.487,12.24,13.663,12.027Z"/></svg>',
    E3 =
      '<svg viewBox="0 0 18 18"><path class="ql-fill" d="M10,4V14a1,1,0,0,1-2,0V10H3v4a1,1,0,0,1-2,0V4A1,1,0,0,1,3,4V8H8V4a1,1,0,0,1,2,0Zm6.06787,9.209H14.98975V7.59863a.54085.54085,0,0,0-.605-.60547h-.62744a1.01119,1.01119,0,0,0-.748.29688L11.645,8.56641a.5435.5435,0,0,0-.022.8584l.28613.30762a.53861.53861,0,0,0,.84717.0332l.09912-.08789a1.2137,1.2137,0,0,0,.2417-.35254h.02246s-.01123.30859-.01123.60547V13.209H12.041a.54085.54085,0,0,0-.605.60547v.43945a.54085.54085,0,0,0,.605.60547h4.02686a.54085.54085,0,0,0,.605-.60547v-.43945A.54085.54085,0,0,0,16.06787,13.209Z"/></svg>',
    x3 =
      '<svg viewBox="0 0 18 18"><path class="ql-fill" d="M16.73975,13.81445v.43945a.54085.54085,0,0,1-.605.60547H11.855a.58392.58392,0,0,1-.64893-.60547V14.0127c0-2.90527,3.39941-3.42187,3.39941-4.55469a.77675.77675,0,0,0-.84717-.78125,1.17684,1.17684,0,0,0-.83594.38477c-.2749.26367-.561.374-.85791.13184l-.4292-.34082c-.30811-.24219-.38525-.51758-.1543-.81445a2.97155,2.97155,0,0,1,2.45361-1.17676,2.45393,2.45393,0,0,1,2.68408,2.40918c0,2.45312-3.1792,2.92676-3.27832,3.93848h2.79443A.54085.54085,0,0,1,16.73975,13.81445ZM9,3A.99974.99974,0,0,0,8,4V8H3V4A1,1,0,0,0,1,4V14a1,1,0,0,0,2,0V10H8v4a1,1,0,0,0,2,0V4A.99974.99974,0,0,0,9,3Z"/></svg>',
    T3 =
      '<svg viewBox="0 0 18 18"><path class="ql-fill" d="M16.65186,12.30664a2.6742,2.6742,0,0,1-2.915,2.68457,3.96592,3.96592,0,0,1-2.25537-.6709.56007.56007,0,0,1-.13232-.83594L11.64648,13c.209-.34082.48389-.36328.82471-.1543a2.32654,2.32654,0,0,0,1.12256.33008c.71484,0,1.12207-.35156,1.12207-.78125,0-.61523-.61621-.86816-1.46338-.86816H13.2085a.65159.65159,0,0,1-.68213-.41895l-.05518-.10937a.67114.67114,0,0,1,.14307-.78125l.71533-.86914a8.55289,8.55289,0,0,1,.68213-.7373V8.58887a3.93913,3.93913,0,0,1-.748.05469H11.9873a.54085.54085,0,0,1-.605-.60547V7.59863a.54085.54085,0,0,1,.605-.60547h3.75146a.53773.53773,0,0,1,.60547.59375v.17676a1.03723,1.03723,0,0,1-.27539.748L14.74854,10.0293A2.31132,2.31132,0,0,1,16.65186,12.30664ZM9,3A.99974.99974,0,0,0,8,4V8H3V4A1,1,0,0,0,1,4V14a1,1,0,0,0,2,0V10H8v4a1,1,0,0,0,2,0V4A.99974.99974,0,0,0,9,3Z"/></svg>',
    A3 =
      '<svg viewBox="0 0 18 18"><path class="ql-fill" d="M10,4V14a1,1,0,0,1-2,0V10H3v4a1,1,0,0,1-2,0V4A1,1,0,0,1,3,4V8H8V4a1,1,0,0,1,2,0Zm7.05371,7.96582v.38477c0,.39648-.165.60547-.46191.60547h-.47314v1.29785a.54085.54085,0,0,1-.605.60547h-.69336a.54085.54085,0,0,1-.605-.60547V12.95605H11.333a.5412.5412,0,0,1-.60547-.60547v-.15332a1.199,1.199,0,0,1,.22021-.748l2.56348-4.05957a.7819.7819,0,0,1,.72607-.39648h1.27637a.54085.54085,0,0,1,.605.60547v3.7627h.33008A.54055.54055,0,0,1,17.05371,11.96582ZM14.28125,8.7207h-.022a4.18969,4.18969,0,0,1-.38525.81348l-1.188,1.80469v.02246h1.5293V9.60059A7.04058,7.04058,0,0,1,14.28125,8.7207Z"/></svg>',
    N3 =
      '<svg viewBox="0 0 18 18"><path class="ql-fill" d="M16.74023,12.18555a2.75131,2.75131,0,0,1-2.91553,2.80566,3.908,3.908,0,0,1-2.25537-.68164.54809.54809,0,0,1-.13184-.8252L11.73438,13c.209-.34082.48389-.36328.8252-.1543a2.23757,2.23757,0,0,0,1.1001.33008,1.01827,1.01827,0,0,0,1.1001-.96777c0-.61621-.53906-.97949-1.25439-.97949a2.15554,2.15554,0,0,0-.64893.09961,1.15209,1.15209,0,0,1-.814.01074l-.12109-.04395a.64116.64116,0,0,1-.45117-.71484l.231-3.00391a.56666.56666,0,0,1,.62744-.583H15.541a.54085.54085,0,0,1,.605.60547v.43945a.54085.54085,0,0,1-.605.60547H13.41748l-.04395.72559a1.29306,1.29306,0,0,1-.04395.30859h.022a2.39776,2.39776,0,0,1,.57227-.07715A2.53266,2.53266,0,0,1,16.74023,12.18555ZM9,3A.99974.99974,0,0,0,8,4V8H3V4A1,1,0,0,0,1,4V14a1,1,0,0,0,2,0V10H8v4a1,1,0,0,0,2,0V4A.99974.99974,0,0,0,9,3Z"/></svg>',
    _3 =
      '<svg viewBox="0 0 18 18"><path class="ql-fill" d="M14.51758,9.64453a1.85627,1.85627,0,0,0-1.24316.38477H13.252a1.73532,1.73532,0,0,1,1.72754-1.4082,2.66491,2.66491,0,0,1,.5498.06641c.35254.05469.57227.01074.70508-.40723l.16406-.5166a.53393.53393,0,0,0-.373-.75977,4.83723,4.83723,0,0,0-1.17773-.14258c-2.43164,0-3.7627,2.17773-3.7627,4.43359,0,2.47559,1.60645,3.69629,3.19043,3.69629A2.70585,2.70585,0,0,0,16.96,12.19727,2.43861,2.43861,0,0,0,14.51758,9.64453Zm-.23047,3.58691c-.67187,0-1.22168-.81445-1.22168-1.45215,0-.47363.30762-.583.72559-.583.96875,0,1.27734.59375,1.27734,1.12207A.82182.82182,0,0,1,14.28711,13.23145ZM10,4V14a1,1,0,0,1-2,0V10H3v4a1,1,0,0,1-2,0V4A1,1,0,0,1,3,4V8H8V4a1,1,0,0,1,2,0Z"/></svg>',
    w3 =
      '<svg viewbox="0 0 18 18"><line class="ql-stroke" x1="7" x2="13" y1="4" y2="4"/><line class="ql-stroke" x1="5" x2="11" y1="14" y2="14"/><line class="ql-stroke" x1="8" x2="10" y1="14" y2="4"/></svg>',
    C3 =
      '<svg viewbox="0 0 18 18"><rect class="ql-stroke" height="10" width="12" x="3" y="4"/><circle class="ql-fill" cx="6" cy="7" r="1"/><polyline class="ql-even ql-fill" points="5 12 5 11 7 9 8 10 11 7 13 9 13 12 5 12"/></svg>',
    O3 =
      '<svg viewbox="0 0 18 18"><line class="ql-stroke" x1="3" x2="15" y1="14" y2="14"/><line class="ql-stroke" x1="3" x2="15" y1="4" y2="4"/><line class="ql-stroke" x1="9" x2="15" y1="9" y2="9"/><polyline class="ql-fill ql-stroke" points="3 7 3 11 5 9 3 7"/></svg>',
    L3 =
      '<svg viewbox="0 0 18 18"><line class="ql-stroke" x1="3" x2="15" y1="14" y2="14"/><line class="ql-stroke" x1="3" x2="15" y1="4" y2="4"/><line class="ql-stroke" x1="9" x2="15" y1="9" y2="9"/><polyline class="ql-stroke" points="5 7 5 11 3 9 5 7"/></svg>',
    R3 =
      '<svg viewbox="0 0 18 18"><line class="ql-stroke" x1="7" x2="11" y1="7" y2="11"/><path class="ql-even ql-stroke" d="M8.9,4.577a3.476,3.476,0,0,1,.36,4.679A3.476,3.476,0,0,1,4.577,8.9C3.185,7.5,2.035,6.4,4.217,4.217S7.5,3.185,8.9,4.577Z"/><path class="ql-even ql-stroke" d="M13.423,9.1a3.476,3.476,0,0,0-4.679-.36,3.476,3.476,0,0,0,.36,4.679c1.392,1.392,2.5,2.542,4.679.36S14.815,10.5,13.423,9.1Z"/></svg>',
    j3 =
      '<svg viewbox="0 0 18 18"><line class="ql-stroke" x1="6" x2="15" y1="4" y2="4"/><line class="ql-stroke" x1="6" x2="15" y1="9" y2="9"/><line class="ql-stroke" x1="6" x2="15" y1="14" y2="14"/><line class="ql-stroke" x1="3" x2="3" y1="4" y2="4"/><line class="ql-stroke" x1="3" x2="3" y1="9" y2="9"/><line class="ql-stroke" x1="3" x2="3" y1="14" y2="14"/></svg>',
    D3 =
      '<svg class="" viewbox="0 0 18 18"><line class="ql-stroke" x1="9" x2="15" y1="4" y2="4"/><polyline class="ql-stroke" points="3 4 4 5 6 3"/><line class="ql-stroke" x1="9" x2="15" y1="14" y2="14"/><polyline class="ql-stroke" points="3 14 4 15 6 13"/><line class="ql-stroke" x1="9" x2="15" y1="9" y2="9"/><polyline class="ql-stroke" points="3 9 4 10 6 8"/></svg>',
    M3 =
      '<svg viewbox="0 0 18 18"><line class="ql-stroke" x1="7" x2="15" y1="4" y2="4"/><line class="ql-stroke" x1="7" x2="15" y1="9" y2="9"/><line class="ql-stroke" x1="7" x2="15" y1="14" y2="14"/><line class="ql-stroke ql-thin" x1="2.5" x2="4.5" y1="5.5" y2="5.5"/><path class="ql-fill" d="M3.5,6A0.5,0.5,0,0,1,3,5.5V3.085l-0.276.138A0.5,0.5,0,0,1,2.053,3c-0.124-.247-0.023-0.324.224-0.447l1-.5A0.5,0.5,0,0,1,4,2.5v3A0.5,0.5,0,0,1,3.5,6Z"/><path class="ql-stroke ql-thin" d="M4.5,10.5h-2c0-.234,1.85-1.076,1.85-2.234A0.959,0.959,0,0,0,2.5,8.156"/><path class="ql-stroke ql-thin" d="M2.5,14.846a0.959,0.959,0,0,0,1.85-.109A0.7,0.7,0,0,0,3.75,14a0.688,0.688,0,0,0,.6-0.736,0.959,0.959,0,0,0-1.85-.109"/></svg>',
    q3 =
      '<svg viewbox="0 0 18 18"><path class="ql-fill" d="M15.5,15H13.861a3.858,3.858,0,0,0,1.914-2.975,1.8,1.8,0,0,0-1.6-1.751A1.921,1.921,0,0,0,12.021,11.7a0.50013,0.50013,0,1,0,.957.291h0a0.914,0.914,0,0,1,1.053-.725,0.81,0.81,0,0,1,.744.762c0,1.076-1.16971,1.86982-1.93971,2.43082A1.45639,1.45639,0,0,0,12,15.5a0.5,0.5,0,0,0,.5.5h3A0.5,0.5,0,0,0,15.5,15Z"/><path class="ql-fill" d="M9.65,5.241a1,1,0,0,0-1.409.108L6,7.964,3.759,5.349A1,1,0,0,0,2.192,6.59178Q2.21541,6.6213,2.241,6.649L4.684,9.5,2.241,12.35A1,1,0,0,0,3.71,13.70722q0.02557-.02768.049-0.05722L6,11.036,8.241,13.65a1,1,0,1,0,1.567-1.24277Q9.78459,12.3777,9.759,12.35L7.316,9.5,9.759,6.651A1,1,0,0,0,9.65,5.241Z"/></svg>',
    U3 =
      '<svg viewbox="0 0 18 18"><path class="ql-fill" d="M15.5,7H13.861a4.015,4.015,0,0,0,1.914-2.975,1.8,1.8,0,0,0-1.6-1.751A1.922,1.922,0,0,0,12.021,3.7a0.5,0.5,0,1,0,.957.291,0.917,0.917,0,0,1,1.053-.725,0.81,0.81,0,0,1,.744.762c0,1.077-1.164,1.925-1.934,2.486A1.423,1.423,0,0,0,12,7.5a0.5,0.5,0,0,0,.5.5h3A0.5,0.5,0,0,0,15.5,7Z"/><path class="ql-fill" d="M9.651,5.241a1,1,0,0,0-1.41.108L6,7.964,3.759,5.349a1,1,0,1,0-1.519,1.3L4.683,9.5,2.241,12.35a1,1,0,1,0,1.519,1.3L6,11.036,8.241,13.65a1,1,0,0,0,1.519-1.3L7.317,9.5,9.759,6.651A1,1,0,0,0,9.651,5.241Z"/></svg>',
    z3 =
      '<svg viewbox="0 0 18 18"><line class="ql-stroke ql-thin" x1="15.5" x2="2.5" y1="8.5" y2="9.5"/><path class="ql-fill" d="M9.007,8C6.542,7.791,6,7.519,6,6.5,6,5.792,7.283,5,9,5c1.571,0,2.765.679,2.969,1.309a1,1,0,0,0,1.9-.617C13.356,4.106,11.354,3,9,3,6.2,3,4,4.538,4,6.5a3.2,3.2,0,0,0,.5,1.843Z"/><path class="ql-fill" d="M8.984,10C11.457,10.208,12,10.479,12,11.5c0,0.708-1.283,1.5-3,1.5-1.571,0-2.765-.679-2.969-1.309a1,1,0,1,0-1.9.617C4.644,13.894,6.646,15,9,15c2.8,0,5-1.538,5-3.5a3.2,3.2,0,0,0-.5-1.843Z"/></svg>',
    B3 =
      '<svg viewbox="0 0 18 18"><rect class="ql-stroke" height="12" width="12" x="3" y="3"/><rect class="ql-fill" height="2" width="3" x="5" y="5"/><rect class="ql-fill" height="2" width="4" x="9" y="5"/><g class="ql-fill ql-transparent"><rect height="2" width="3" x="5" y="8"/><rect height="2" width="4" x="9" y="8"/><rect height="2" width="3" x="5" y="11"/><rect height="2" width="4" x="9" y="11"/></g></svg>',
    k3 =
      '<svg viewbox="0 0 18 18"><path class="ql-stroke" d="M5,3V9a4.012,4.012,0,0,0,4,4H9a4.012,4.012,0,0,0,4-4V3"/><rect class="ql-fill" height="1" rx="0.5" ry="0.5" width="12" x="3" y="15"/></svg>',
    H3 =
      '<svg viewbox="0 0 18 18"><rect class="ql-stroke" height="12" width="12" x="3" y="3"/><rect class="ql-fill" height="12" width="1" x="5" y="3"/><rect class="ql-fill" height="12" width="1" x="12" y="3"/><rect class="ql-fill" height="2" width="8" x="5" y="8"/><rect class="ql-fill" height="1" width="3" x="3" y="5"/><rect class="ql-fill" height="1" width="3" x="3" y="7"/><rect class="ql-fill" height="1" width="3" x="3" y="10"/><rect class="ql-fill" height="1" width="3" x="3" y="12"/><rect class="ql-fill" height="1" width="3" x="12" y="5"/><rect class="ql-fill" height="1" width="3" x="12" y="7"/><rect class="ql-fill" height="1" width="3" x="12" y="10"/><rect class="ql-fill" height="1" width="3" x="12" y="12"/></svg>',
    No = {
      align: { "": u3, center: c3, right: f3, justify: d3 },
      background: h3,
      blockquote: m3,
      bold: p3,
      clean: g3,
      code: s1,
      "code-block": s1,
      color: y3,
      direction: { "": b3, rtl: v3 },
      formula: S3,
      header: { 1: E3, 2: x3, 3: T3, 4: A3, 5: N3, 6: _3 },
      italic: w3,
      image: C3,
      indent: { "+1": O3, "-1": L3 },
      link: R3,
      list: { bullet: j3, check: D3, ordered: M3 },
      script: { sub: q3, super: U3 },
      strike: z3,
      table: B3,
      underline: k3,
      video: H3,
    },
    I3 =
      '<svg viewbox="0 0 18 18"><polygon class="ql-stroke" points="7 11 9 13 11 11 7 11"/><polygon class="ql-stroke" points="7 7 9 5 11 7 7 7"/></svg>';
  let r1 = 0;
  function o1(i, n) {
    i.setAttribute(n, `${i.getAttribute(n) !== "true"}`);
  }
  class Ec {
    constructor(n) {
      (this.select = n),
        (this.container = document.createElement("span")),
        this.buildPicker(),
        (this.select.style.display = "none"),
        this.select.parentNode.insertBefore(this.container, this.select),
        this.label.addEventListener("mousedown", () => {
          this.togglePicker();
        }),
        this.label.addEventListener("keydown", (l) => {
          switch (l.key) {
            case "Enter":
              this.togglePicker();
              break;
            case "Escape":
              this.escape(), l.preventDefault();
              break;
          }
        }),
        this.select.addEventListener("change", this.update.bind(this));
    }
    togglePicker() {
      this.container.classList.toggle("ql-expanded"),
        o1(this.label, "aria-expanded"),
        o1(this.options, "aria-hidden");
    }
    buildItem(n) {
      const l = document.createElement("span");
      (l.tabIndex = "0"),
        l.setAttribute("role", "button"),
        l.classList.add("ql-picker-item");
      const s = n.getAttribute("value");
      return (
        s && l.setAttribute("data-value", s),
        n.textContent && l.setAttribute("data-label", n.textContent),
        l.addEventListener("click", () => {
          this.selectItem(l, !0);
        }),
        l.addEventListener("keydown", (o) => {
          switch (o.key) {
            case "Enter":
              this.selectItem(l, !0), o.preventDefault();
              break;
            case "Escape":
              this.escape(), o.preventDefault();
              break;
          }
        }),
        l
      );
    }
    buildLabel() {
      const n = document.createElement("span");
      return (
        n.classList.add("ql-picker-label"),
        (n.innerHTML = I3),
        (n.tabIndex = "0"),
        n.setAttribute("role", "button"),
        n.setAttribute("aria-expanded", "false"),
        this.container.appendChild(n),
        n
      );
    }
    buildOptions() {
      const n = document.createElement("span");
      n.classList.add("ql-picker-options"),
        n.setAttribute("aria-hidden", "true"),
        (n.tabIndex = "-1"),
        (n.id = `ql-picker-options-${r1}`),
        (r1 += 1),
        this.label.setAttribute("aria-controls", n.id),
        (this.options = n),
        Array.from(this.select.options).forEach((l) => {
          const s = this.buildItem(l);
          n.appendChild(s), l.selected === !0 && this.selectItem(s);
        }),
        this.container.appendChild(n);
    }
    buildPicker() {
      Array.from(this.select.attributes).forEach((n) => {
        this.container.setAttribute(n.name, n.value);
      }),
        this.container.classList.add("ql-picker"),
        (this.label = this.buildLabel()),
        this.buildOptions();
    }
    escape() {
      this.close(), setTimeout(() => this.label.focus(), 1);
    }
    close() {
      this.container.classList.remove("ql-expanded"),
        this.label.setAttribute("aria-expanded", "false"),
        this.options.setAttribute("aria-hidden", "true");
    }
    selectItem(n) {
      let l =
        arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
      const s = this.container.querySelector(".ql-selected");
      n !== s &&
        (s != null && s.classList.remove("ql-selected"),
        n != null &&
          (n.classList.add("ql-selected"),
          (this.select.selectedIndex = Array.from(
            n.parentNode.children
          ).indexOf(n)),
          n.hasAttribute("data-value")
            ? this.label.setAttribute(
                "data-value",
                n.getAttribute("data-value")
              )
            : this.label.removeAttribute("data-value"),
          n.hasAttribute("data-label")
            ? this.label.setAttribute(
                "data-label",
                n.getAttribute("data-label")
              )
            : this.label.removeAttribute("data-label"),
          l && (this.select.dispatchEvent(new Event("change")), this.close())));
    }
    update() {
      let n;
      if (this.select.selectedIndex > -1) {
        const s =
          this.container.querySelector(".ql-picker-options").children[
            this.select.selectedIndex
          ];
        (n = this.select.options[this.select.selectedIndex]),
          this.selectItem(s);
      } else this.selectItem(null);
      const l =
        n != null && n !== this.select.querySelector("option[selected]");
      this.label.classList.toggle("ql-active", l);
    }
  }
  class Ub extends Ec {
    constructor(n, l) {
      super(n),
        (this.label.innerHTML = l),
        this.container.classList.add("ql-color-picker"),
        Array.from(this.container.querySelectorAll(".ql-picker-item"))
          .slice(0, 7)
          .forEach((s) => {
            s.classList.add("ql-primary");
          });
    }
    buildItem(n) {
      const l = super.buildItem(n);
      return (l.style.backgroundColor = n.getAttribute("value") || ""), l;
    }
    selectItem(n, l) {
      super.selectItem(n, l);
      const s = this.label.querySelector(".ql-color-label"),
        o = (n && n.getAttribute("data-value")) || "";
      s && (s.tagName === "line" ? (s.style.stroke = o) : (s.style.fill = o));
    }
  }
  class zb extends Ec {
    constructor(n, l) {
      super(n),
        this.container.classList.add("ql-icon-picker"),
        Array.from(this.container.querySelectorAll(".ql-picker-item")).forEach(
          (s) => {
            s.innerHTML = l[s.getAttribute("data-value") || ""];
          }
        ),
        (this.defaultItem = this.container.querySelector(".ql-selected")),
        this.selectItem(this.defaultItem);
    }
    selectItem(n, l) {
      super.selectItem(n, l);
      const s = n || this.defaultItem;
      if (s != null) {
        if (this.label.innerHTML === s.innerHTML) return;
        this.label.innerHTML = s.innerHTML;
      }
    }
  }
  const G3 = (i) => {
    const { overflowY: n } = getComputedStyle(i, null);
    return n !== "visible" && n !== "clip";
  };
  class Bb {
    constructor(n, l) {
      (this.quill = n),
        (this.boundsContainer = l || document.body),
        (this.root = n.addContainer("ql-tooltip")),
        (this.root.innerHTML = this.constructor.TEMPLATE),
        G3(this.quill.root) &&
          this.quill.root.addEventListener("scroll", () => {
            this.root.style.marginTop = `${-1 * this.quill.root.scrollTop}px`;
          }),
        this.hide();
    }
    hide() {
      this.root.classList.add("ql-hidden");
    }
    position(n) {
      const l = n.left + n.width / 2 - this.root.offsetWidth / 2,
        s = n.bottom + this.quill.root.scrollTop;
      (this.root.style.left = `${l}px`),
        (this.root.style.top = `${s}px`),
        this.root.classList.remove("ql-flip");
      const o = this.boundsContainer.getBoundingClientRect(),
        c = this.root.getBoundingClientRect();
      let d = 0;
      if (
        (c.right > o.right &&
          ((d = o.right - c.right), (this.root.style.left = `${l + d}px`)),
        c.left < o.left &&
          ((d = o.left - c.left), (this.root.style.left = `${l + d}px`)),
        c.bottom > o.bottom)
      ) {
        const h = c.bottom - c.top,
          m = n.bottom - n.top + h;
        (this.root.style.top = `${s - m}px`),
          this.root.classList.add("ql-flip");
      }
      return d;
    }
    show() {
      this.root.classList.remove("ql-editing"),
        this.root.classList.remove("ql-hidden");
    }
  }
  const $3 = [!1, "center", "right", "justify"],
    Y3 = [
      "#000000",
      "#e60000",
      "#ff9900",
      "#ffff00",
      "#008a00",
      "#0066cc",
      "#9933ff",
      "#ffffff",
      "#facccc",
      "#ffebcc",
      "#ffffcc",
      "#cce8cc",
      "#cce0f5",
      "#ebd6ff",
      "#bbbbbb",
      "#f06666",
      "#ffc266",
      "#ffff66",
      "#66b966",
      "#66a3e0",
      "#c285ff",
      "#888888",
      "#a10000",
      "#b26b00",
      "#b2b200",
      "#006100",
      "#0047b2",
      "#6b24b2",
      "#444444",
      "#5c0000",
      "#663d00",
      "#666600",
      "#003700",
      "#002966",
      "#3d1466",
    ],
    V3 = [!1, "serif", "monospace"],
    X3 = ["1", "2", "3", !1],
    K3 = ["small", !1, "large", "huge"];
  class Do extends rr {
    constructor(n, l) {
      super(n, l);
      const s = (o) => {
        if (!document.body.contains(n.root)) {
          document.body.removeEventListener("click", s);
          return;
        }
        this.tooltip != null &&
          !this.tooltip.root.contains(o.target) &&
          document.activeElement !== this.tooltip.textbox &&
          !this.quill.hasFocus() &&
          this.tooltip.hide(),
          this.pickers != null &&
            this.pickers.forEach((c) => {
              c.container.contains(o.target) || c.close();
            });
      };
      n.emitter.listenDOM("click", document.body, s);
    }
    addModule(n) {
      const l = super.addModule(n);
      return n === "toolbar" && this.extendToolbar(l), l;
    }
    buildButtons(n, l) {
      Array.from(n).forEach((s) => {
        (s.getAttribute("class") || "").split(/\s+/).forEach((c) => {
          if (c.startsWith("ql-") && ((c = c.slice(3)), l[c] != null))
            if (c === "direction") s.innerHTML = l[c][""] + l[c].rtl;
            else if (typeof l[c] == "string") s.innerHTML = l[c];
            else {
              const d = s.value || "";
              d != null && l[c][d] && (s.innerHTML = l[c][d]);
            }
        });
      });
    }
    buildPickers(n, l) {
      this.pickers = Array.from(n).map((o) => {
        if (
          o.classList.contains("ql-align") &&
          (o.querySelector("option") == null && uo(o, $3),
          typeof l.align == "object")
        )
          return new zb(o, l.align);
        if (
          o.classList.contains("ql-background") ||
          o.classList.contains("ql-color")
        ) {
          const c = o.classList.contains("ql-background")
            ? "background"
            : "color";
          return (
            o.querySelector("option") == null &&
              uo(o, Y3, c === "background" ? "#ffffff" : "#000000"),
            new Ub(o, l[c])
          );
        }
        return (
          o.querySelector("option") == null &&
            (o.classList.contains("ql-font")
              ? uo(o, V3)
              : o.classList.contains("ql-header")
              ? uo(o, X3)
              : o.classList.contains("ql-size") && uo(o, K3)),
          new Ec(o)
        );
      });
      const s = () => {
        this.pickers.forEach((o) => {
          o.update();
        });
      };
      this.quill.on(yt.events.EDITOR_CHANGE, s);
    }
  }
  Do.DEFAULTS = Di({}, rr.DEFAULTS, {
    modules: {
      toolbar: {
        handlers: {
          formula() {
            this.quill.theme.tooltip.edit("formula");
          },
          image() {
            let i = this.container.querySelector("input.ql-image[type=file]");
            i == null &&
              ((i = document.createElement("input")),
              i.setAttribute("type", "file"),
              i.setAttribute(
                "accept",
                this.quill.uploader.options.mimetypes.join(", ")
              ),
              i.classList.add("ql-image"),
              i.addEventListener("change", () => {
                const n = this.quill.getSelection(!0);
                this.quill.uploader.upload(n, i.files), (i.value = "");
              }),
              this.container.appendChild(i)),
              i.click();
          },
          video() {
            this.quill.theme.tooltip.edit("video");
          },
        },
      },
    },
  });
  class kb extends Bb {
    constructor(n, l) {
      super(n, l),
        (this.textbox = this.root.querySelector('input[type="text"]')),
        this.listen();
    }
    listen() {
      this.textbox.addEventListener("keydown", (n) => {
        n.key === "Enter"
          ? (this.save(), n.preventDefault())
          : n.key === "Escape" && (this.cancel(), n.preventDefault());
      });
    }
    cancel() {
      this.hide(), this.restoreFocus();
    }
    edit() {
      let n =
          arguments.length > 0 && arguments[0] !== void 0
            ? arguments[0]
            : "link",
        l =
          arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : null;
      if (
        (this.root.classList.remove("ql-hidden"),
        this.root.classList.add("ql-editing"),
        this.textbox == null)
      )
        return;
      l != null
        ? (this.textbox.value = l)
        : n !== this.root.getAttribute("data-mode") &&
          (this.textbox.value = "");
      const s = this.quill.getBounds(this.quill.selection.savedRange);
      s != null && this.position(s),
        this.textbox.select(),
        this.textbox.setAttribute(
          "placeholder",
          this.textbox.getAttribute(`data-${n}`) || ""
        ),
        this.root.setAttribute("data-mode", n);
    }
    restoreFocus() {
      this.quill.focus({ preventScroll: !0 });
    }
    save() {
      let { value: n } = this.textbox;
      switch (this.root.getAttribute("data-mode")) {
        case "link": {
          const { scrollTop: l } = this.quill.root;
          this.linkRange
            ? (this.quill.formatText(
                this.linkRange,
                "link",
                n,
                yt.sources.USER
              ),
              delete this.linkRange)
            : (this.restoreFocus(),
              this.quill.format("link", n, yt.sources.USER)),
            (this.quill.root.scrollTop = l);
          break;
        }
        case "video":
          n = Z3(n);
        case "formula": {
          if (!n) break;
          const l = this.quill.getSelection(!0);
          if (l != null) {
            const s = l.index + l.length;
            this.quill.insertEmbed(
              s,
              this.root.getAttribute("data-mode"),
              n,
              yt.sources.USER
            ),
              this.root.getAttribute("data-mode") === "formula" &&
                this.quill.insertText(s + 1, " ", yt.sources.USER),
              this.quill.setSelection(s + 2, yt.sources.USER);
          }
          break;
        }
      }
      (this.textbox.value = ""), this.hide();
    }
  }
  function Z3(i) {
    let n =
      i.match(
        /^(?:(https?):\/\/)?(?:(?:www|m)\.)?youtube\.com\/watch.*v=([a-zA-Z0-9_-]+)/
      ) ||
      i.match(/^(?:(https?):\/\/)?(?:(?:www|m)\.)?youtu\.be\/([a-zA-Z0-9_-]+)/);
    return n
      ? `${n[1] || "https"}://www.youtube.com/embed/${n[2]}?showinfo=0`
      : (n = i.match(/^(?:(https?):\/\/)?(?:www\.)?vimeo\.com\/(\d+)/))
      ? `${n[1] || "https"}://player.vimeo.com/video/${n[2]}/`
      : i;
  }
  function uo(i, n) {
    let l = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !1;
    n.forEach((s) => {
      const o = document.createElement("option");
      s === l
        ? o.setAttribute("selected", "selected")
        : o.setAttribute("value", String(s)),
        i.appendChild(o);
    });
  }
  const Q3 = [
    ["bold", "italic", "link"],
    [{ header: 1 }, { header: 2 }, "blockquote"],
  ];
  class Hb extends kb {
    constructor(n, l) {
      super(n, l),
        this.quill.on(yt.events.EDITOR_CHANGE, (s, o, c, d) => {
          if (s === yt.events.SELECTION_CHANGE)
            if (o != null && o.length > 0 && d === yt.sources.USER) {
              this.show(),
                (this.root.style.left = "0px"),
                (this.root.style.width = ""),
                (this.root.style.width = `${this.root.offsetWidth}px`);
              const h = this.quill.getLines(o.index, o.length);
              if (h.length === 1) {
                const m = this.quill.getBounds(o);
                m != null && this.position(m);
              } else {
                const m = h[h.length - 1],
                  g = this.quill.getIndex(m),
                  v = Math.min(m.length() - 1, o.index + o.length - g),
                  T = this.quill.getBounds(new is(g, v));
                T != null && this.position(T);
              }
            } else
              document.activeElement !== this.textbox &&
                this.quill.hasFocus() &&
                this.hide();
        });
    }
    listen() {
      super.listen(),
        this.root.querySelector(".ql-close").addEventListener("click", () => {
          this.root.classList.remove("ql-editing");
        }),
        this.quill.on(yt.events.SCROLL_OPTIMIZE, () => {
          setTimeout(() => {
            if (this.root.classList.contains("ql-hidden")) return;
            const n = this.quill.getSelection();
            if (n != null) {
              const l = this.quill.getBounds(n);
              l != null && this.position(l);
            }
          }, 1);
        });
    }
    cancel() {
      this.show();
    }
    position(n) {
      const l = super.position(n),
        s = this.root.querySelector(".ql-tooltip-arrow");
      return (
        (s.style.marginLeft = ""),
        l !== 0 && (s.style.marginLeft = `${-1 * l - s.offsetWidth / 2}px`),
        l
      );
    }
  }
  ht(
    Hb,
    "TEMPLATE",
    [
      '<span class="ql-tooltip-arrow"></span>',
      '<div class="ql-tooltip-editor">',
      '<input type="text" data-formula="e=mc^2" data-link="https://quilljs.com" data-video="Embed URL">',
      '<a class="ql-close"></a>',
      "</div>",
    ].join("")
  );
  class Ib extends Do {
    constructor(n, l) {
      l.modules.toolbar != null &&
        l.modules.toolbar.container == null &&
        (l.modules.toolbar.container = Q3),
        super(n, l),
        this.quill.container.classList.add("ql-bubble");
    }
    extendToolbar(n) {
      (this.tooltip = new Hb(this.quill, this.options.bounds)),
        n.container != null &&
          (this.tooltip.root.appendChild(n.container),
          this.buildButtons(n.container.querySelectorAll("button"), No),
          this.buildPickers(n.container.querySelectorAll("select"), No));
    }
  }
  Ib.DEFAULTS = Di({}, Do.DEFAULTS, {
    modules: {
      toolbar: {
        handlers: {
          link(i) {
            i
              ? this.quill.theme.tooltip.edit()
              : this.quill.format("link", !1, F.sources.USER);
          },
        },
      },
    },
  });
  const J3 = [
    [{ header: ["1", "2", "3", !1] }],
    ["bold", "italic", "underline", "link"],
    [{ list: "ordered" }, { list: "bullet" }],
    ["clean"],
  ];
  class Gb extends kb {
    constructor() {
      super(...arguments);
      ht(this, "preview", this.root.querySelector("a.ql-preview"));
    }
    listen() {
      super.listen(),
        this.root
          .querySelector("a.ql-action")
          .addEventListener("click", (l) => {
            this.root.classList.contains("ql-editing")
              ? this.save()
              : this.edit("link", this.preview.textContent),
              l.preventDefault();
          }),
        this.root
          .querySelector("a.ql-remove")
          .addEventListener("click", (l) => {
            if (this.linkRange != null) {
              const s = this.linkRange;
              this.restoreFocus(),
                this.quill.formatText(s, "link", !1, yt.sources.USER),
                delete this.linkRange;
            }
            l.preventDefault(), this.hide();
          }),
        this.quill.on(yt.events.SELECTION_CHANGE, (l, s, o) => {
          if (l != null) {
            if (l.length === 0 && o === yt.sources.USER) {
              const [c, d] = this.quill.scroll.descendant(ji, l.index);
              if (c != null) {
                this.linkRange = new is(l.index - d, c.length());
                const h = ji.formats(c.domNode);
                (this.preview.textContent = h),
                  this.preview.setAttribute("href", h),
                  this.show();
                const m = this.quill.getBounds(this.linkRange);
                m != null && this.position(m);
                return;
              }
            } else delete this.linkRange;
            this.hide();
          }
        });
    }
    show() {
      super.show(), this.root.removeAttribute("data-mode");
    }
  }
  ht(
    Gb,
    "TEMPLATE",
    [
      '<a class="ql-preview" rel="noopener noreferrer" target="_blank" href="about:blank"></a>',
      '<input type="text" data-formula="e=mc^2" data-link="https://quilljs.com" data-video="Embed URL">',
      '<a class="ql-action"></a>',
      '<a class="ql-remove"></a>',
    ].join("")
  );
  class $b extends Do {
    constructor(n, l) {
      l.modules.toolbar != null &&
        l.modules.toolbar.container == null &&
        (l.modules.toolbar.container = J3),
        super(n, l),
        this.quill.container.classList.add("ql-snow");
    }
    extendToolbar(n) {
      n.container != null &&
        (n.container.classList.add("ql-snow"),
        this.buildButtons(n.container.querySelectorAll("button"), No),
        this.buildPickers(n.container.querySelectorAll("select"), No),
        (this.tooltip = new Gb(this.quill, this.options.bounds)),
        n.container.querySelector(".ql-link") &&
          this.quill.keyboard.addBinding({ key: "k", shortKey: !0 }, (l, s) => {
            n.handlers.link.call(n, !s.format.link);
          }));
    }
  }
  $b.DEFAULTS = Di({}, Do.DEFAULTS, {
    modules: {
      toolbar: {
        handlers: {
          link(i) {
            if (i) {
              const n = this.quill.getSelection();
              if (n == null || n.length === 0) return;
              let l = this.quill.getText(n);
              /^\S+@\S+\.\S+$/.test(l) &&
                l.indexOf("mailto:") !== 0 &&
                (l = `mailto:${l}`);
              const { tooltip: s } = this.quill.theme;
              s.edit("link", l);
            } else this.quill.format("link", !1, F.sources.USER);
          },
        },
      },
    },
  });
  F.register(
    {
      "attributors/attribute/direction": xb,
      "attributors/class/align": vb,
      "attributors/class/background": mw,
      "attributors/class/color": hw,
      "attributors/class/direction": Tb,
      "attributors/class/font": _b,
      "attributors/class/size": Cb,
      "attributors/style/align": Sb,
      "attributors/style/background": Zh,
      "attributors/style/color": Kh,
      "attributors/style/direction": Ab,
      "attributors/style/font": wb,
      "attributors/style/size": Ob,
    },
    !0
  );
  F.register(
    {
      "formats/align": vb,
      "formats/direction": Tb,
      "formats/indent": a3,
      "formats/background": Zh,
      "formats/color": Kh,
      "formats/font": _b,
      "formats/size": Cb,
      "formats/blockquote": vh,
      "formats/code-block": mn,
      "formats/header": Sh,
      "formats/list": jo,
      "formats/bold": Ao,
      "formats/code": Qh,
      "formats/italic": Eh,
      "formats/link": ji,
      "formats/script": xh,
      "formats/strike": Th,
      "formats/underline": Ah,
      "formats/formula": nc,
      "formats/image": Nh,
      "formats/video": lc,
      "modules/syntax": qb,
      "modules/table": s3,
      "modules/toolbar": tm,
      "themes/bubble": Ib,
      "themes/snow": $b,
      "ui/icons": No,
      "ui/picker": Ec,
      "ui/icon-picker": zb,
      "ui/color-picker": Ub,
      "ui/tooltip": Bb,
    },
    !0
  );
  class Mo extends la.Component {
    constructor(n) {
      super(n),
        (this.editingAreaRef = M.createRef()),
        (this.containerRef = M.createRef()),
        (this.dirtyProps = [
          "modules",
          "formats",
          "bounds",
          "theme",
          "children",
        ]),
        (this.cleanProps = [
          "id",
          "className",
          "style",
          "placeholder",
          "tabIndex",
          "onChange",
          "onChangeSelection",
          "onFocus",
          "onBlur",
          "onKeyPress",
          "onKeyDown",
          "onKeyUp",
        ]),
        (this.state = { generation: 0 }),
        (this.selection = null),
        (this.onEditorChange = (s, o, c, d) => {
          var h, m;
          s === "text-change"
            ? (h = this.onEditorChangeText) == null ||
              h.call(
                this,
                this.editor.root.innerHTML,
                o,
                d,
                this.unprivilegedEditor
              )
            : s === "selection-change" &&
              ((m = this.onEditorChangeSelection) == null ||
                m.call(this, o, d, this.unprivilegedEditor));
        });
      const l = this.isControlled() ? n.value : n.defaultValue;
      this.value = l ?? "";
    }
    validateProps(n) {
      if (la.Children.count(n.children) > 1)
        throw new Error(
          "The Quill editing area can only be composed of a single React element."
        );
      if (la.Children.count(n.children)) {
        const l = la.Children.only(n.children);
        if ((l == null ? void 0 : l.type) === "textarea")
          throw new Error(
            "Quill does not support editing on a <textarea>. Use a <div> instead."
          );
      }
      if (this.lastDeltaChangeSet && n.value === this.lastDeltaChangeSet)
        throw new Error(
          "You are passing the `delta` object from the `onChange` event back as `value`. You most probably want `editor.getContents()` instead. See: https://github.com/zenoamaro/react-quill#using-deltas"
        );
    }
    shouldComponentUpdate(n, l) {
      if (
        (this.validateProps(n),
        !this.editor || this.state.generation !== l.generation)
      )
        return !0;
      if ("value" in n) {
        const s = this.getEditorContents(),
          o = n.value ?? "";
        this.isEqualValue(o, s) || this.setEditorContents(this.editor, o);
      }
      return (
        n.readOnly !== this.props.readOnly &&
          this.setEditorReadOnly(this.editor, n.readOnly),
        [...this.cleanProps, ...this.dirtyProps].some(
          (s) => !Oi(n[s], this.props[s])
        )
      );
    }
    shouldComponentRegenerate(n) {
      return this.dirtyProps.some((l) => !Oi(n[l], this.props[l]));
    }
    componentDidMount() {
      this.instantiateEditor(),
        this.setEditorContents(this.editor, this.getEditorContents());
    }
    componentWillUnmount() {
      this.destroyEditor();
    }
    componentDidUpdate(n, l) {
      if (this.editor && this.shouldComponentRegenerate(n)) {
        const s = this.editor.getContents(),
          o = this.editor.getSelection();
        (this.regenerationSnapshot = { delta: s, selection: o }),
          this.setState({ generation: this.state.generation + 1 }),
          this.destroyEditor();
      }
      if (this.state.generation !== l.generation) {
        const { delta: s, selection: o } = this.regenerationSnapshot;
        delete this.regenerationSnapshot, this.instantiateEditor();
        const c = this.editor;
        c.setContents(s), u1(() => this.setEditorSelection(c, o));
      }
    }
    instantiateEditor() {
      this.editor
        ? this.hookEditor(this.editor)
        : (this.editor = this.createEditor(
            this.getEditingArea(),
            this.getEditorConfig()
          ));
    }
    destroyEditor() {
      var s, o;
      if (!this.editor) return;
      this.unhookEditor(this.editor);
      const n = (s = this.props.modules) == null ? void 0 : s.toolbar;
      if (
        !(
          (typeof n == "object" &&
            n &&
            "container" in n &&
            typeof n.container == "string") ||
          typeof n == "string"
        )
      ) {
        const c =
          (o = this.containerRef.current) == null
            ? void 0
            : o.querySelector(".ql-toolbar");
        c && c.remove();
      }
      delete this.editor;
    }
    isControlled() {
      return "value" in this.props;
    }
    getEditorConfig() {
      return {
        bounds: this.props.bounds,
        formats: this.props.formats,
        modules: this.props.modules,
        placeholder: this.props.placeholder,
        readOnly: this.props.readOnly,
        tabIndex: this.props.tabIndex,
        theme: this.props.theme,
      };
    }
    getEditor() {
      if (!this.editor) throw new Error("Accessing non-instantiated editor");
      return this.editor;
    }
    createEditor(n, l) {
      const s = new F(n, l);
      return (
        l.tabIndex != null && this.setEditorTabIndex(s, l.tabIndex),
        this.hookEditor(s),
        s
      );
    }
    hookEditor(n) {
      (this.unprivilegedEditor = this.makeUnprivilegedEditor(n)),
        n.on("editor-change", this.onEditorChange);
    }
    unhookEditor(n) {
      n.off("editor-change", this.onEditorChange);
    }
    getEditorContents() {
      return this.value;
    }
    getEditorSelection() {
      return this.selection;
    }
    isDelta(n) {
      return n && n.ops;
    }
    isEqualValue(n, l) {
      return this.isDelta(n) && this.isDelta(l) ? Oi(n.ops, l.ops) : Oi(n, l);
    }
    setEditorContents(n, l) {
      this.value = l;
      const s = this.getEditorSelection();
      typeof l == "string"
        ? n.setContents(n.clipboard.convert({ html: l }))
        : n.setContents(l),
        u1(() => this.setEditorSelection(n, s));
    }
    setEditorSelection(n, l) {
      if (((this.selection = l), l)) {
        const s = n.getLength();
        (l.index = Math.max(0, Math.min(l.index, s - 1))),
          (l.length = Math.max(0, Math.min(l.length, s - 1 - l.index))),
          n.setSelection(l);
      }
    }
    setEditorTabIndex(n, l) {
      var s;
      (s = n == null ? void 0 : n.scroll) != null &&
        s.domNode &&
        (n.scroll.domNode.tabIndex = l);
    }
    setEditorReadOnly(n, l) {
      l ? n.disable() : n.enable();
    }
    makeUnprivilegedEditor(n) {
      const l = n;
      return {
        getHTML: () => l.root.innerHTML,
        getSemanticHTML: l.getSemanticHTML.bind(l),
        getLength: l.getLength.bind(l),
        getText: l.getText.bind(l),
        getContents: l.getContents.bind(l),
        getSelection: l.getSelection.bind(l),
        getBounds: l.getBounds.bind(l),
      };
    }
    getEditingArea() {
      const n = this.editingAreaRef.current;
      if (!n) throw new Error("Cannot find element for editing area");
      if (n.nodeType === 3)
        throw new Error("Editing area cannot be a text node");
      return n;
    }
    renderEditingArea() {
      const { children: n, preserveWhitespace: l } = this.props,
        { generation: s } = this.state,
        o = { key: s, ref: this.editingAreaRef };
      return la.Children.count(n)
        ? la.cloneElement(la.Children.only(n), o)
        : l
        ? la.createElement("pre", { ...o })
        : la.createElement("div", { ...o });
    }
    render() {
      return la.createElement(
        "div",
        {
          ref: this.containerRef,
          id: this.props.id,
          style: this.props.style,
          key: this.state.generation,
          className: `quill ${this.props.className ?? ""}`,
          onKeyPress: this.props.onKeyPress,
          onKeyDown: this.props.onKeyDown,
          onKeyUp: this.props.onKeyUp,
        },
        this.renderEditingArea()
      );
    }
    onEditorChangeText(n, l, s, o) {
      var d, h;
      if (!this.editor) return;
      const c = this.isDelta(this.value) ? o.getContents() : o.getHTML();
      c !== this.getEditorContents() &&
        ((this.lastDeltaChangeSet = l),
        (this.value = c),
        (h = (d = this.props).onChange) == null || h.call(d, n, l, s, o));
    }
    onEditorChangeSelection(n, l, s) {
      var h, m, g, v, T, E;
      if (!this.editor) return;
      const o = this.getEditorSelection(),
        c = !o && n,
        d = o && !n;
      Oi(n, o) ||
        ((this.selection = n),
        (m = (h = this.props).onChangeSelection) == null || m.call(h, n, l, s),
        c
          ? (v = (g = this.props).onFocus) == null || v.call(g, n, l, s)
          : d && ((E = (T = this.props).onBlur) == null || E.call(T, o, l, s)));
    }
    focus() {
      this.editor && this.editor.focus();
    }
    blur() {
      this.editor && ((this.selection = null), this.editor.blur());
    }
  }
  Mo.displayName = "React Quill";
  Mo.Quill = F;
  Mo.defaultProps = { theme: "snow", modules: {}, readOnly: !1 };
  function u1(i) {
    Promise.resolve().then(i);
  }
  const xc = "billboard_tags",
    Tc = "blog_tags",
    Ac = "product_tags",
    Yb = async () => await zt.listDocuments(It, xc, [Ct.orderAsc("name")]),
    P3 = async (i) => await zt.createDocument(It, xc, Tl.unique(), { name: i }),
    W3 = async (i, n) => await zt.updateDocument(It, xc, i, { name: n }),
    F3 = async (i) => await zt.deleteDocument(It, xc, i),
    Vb = async () => await zt.listDocuments(It, Tc, [Ct.orderAsc("name")]),
    tC = async (i) => await zt.createDocument(It, Tc, Tl.unique(), { name: i }),
    eC = async (i, n) => await zt.updateDocument(It, Tc, i, { name: n }),
    nC = async (i) => await zt.deleteDocument(It, Tc, i),
    Xb = async () => await zt.listDocuments(It, Ac, [Ct.orderAsc("name")]),
    lC = async (i) => await zt.createDocument(It, Ac, Tl.unique(), { name: i }),
    aC = async (i, n) => await zt.updateDocument(It, Ac, i, { name: n }),
    iC = async (i) => await zt.deleteDocument(It, Ac, i),
    sC = {
      toolbar: [
        [{ header: [1, 2, !1] }],
        ["bold", "italic", "underline", "strike", "blockquote"],
        [{ list: "ordered" }, { list: "bullet" }],
        ["link", "image"],
        [{ align: [] }],
        ["clean"],
      ],
    },
    rC = [
      "header",
      "bold",
      "italic",
      "underline",
      "strike",
      "blockquote",
      "list",
      "bulletList",
      "link",
      "image",
      "align",
    ];
  function c1() {
    const { id: i } = fr(),
      n = Il(),
      l = !!i,
      s = M.useRef(null),
      [o, c] = M.useState({
        title: "",
        description: "",
        tags: [],
        author: "",
        number: "",
        image: "",
        imageId: "",
        text: "",
      }),
      [d, h] = M.useState(""),
      [m, g] = M.useState(!1),
      [v, T] = M.useState(""),
      [E, N] = M.useState(!1),
      [O, j] = M.useState([]),
      [A, _] = M.useState([]);
    M.useEffect(() => {
      (async () => {
        const At = await Vb();
        j(At.documents);
      })();
    }, []);
    const B = (ot) => {
      _((At) => (At.includes(ot) ? At.filter((C) => C !== ot) : [...At, ot]));
    };
    M.useEffect(() => {
      l && V();
    }, [i]);
    const V = async () => {
        try {
          const ot = await j1(i);
          c({
            title: ot.title,
            description: ot.description,
            tags: ot.tags ? JSON.parse(ot.tags) : [],
            author: ot.author,
            number: ot.number,
            image: ot.image,
            imageId: ot.imageId,
            text: ot.text || "",
          }),
            _(ot.tags ? JSON.parse(ot.tags) : []),
            T(ot.image);
        } catch {
          alert("Failed to load blog");
        }
      },
      at = async (ot) => {
        if (ot) {
          g(!0);
          try {
            const At = await ac.createFile(ic, Tl.unique(), ot),
              C = ac.getFileView(ic, At.$id);
            c((et) => ({ ...et, image: C.toString(), imageId: At.$id })), T(C);
          } catch (At) {
            console.error(At), alert("Image upload failed");
          } finally {
            g(!1);
          }
        }
      },
      ct = (ot) => {
        ot.preventDefault();
        const At = ot.dataTransfer.files[0];
        At && At.type.startsWith("image/") && at(At);
      },
      wt = (ot) => ot.preventDefault(),
      lt = async (ot) => {
        if ((ot.preventDefault(), !o.image)) {
          alert("Please upload an image");
          return;
        }
        N(!0);
        const At = {
          title: o.title,
          description: o.description,
          tags: JSON.stringify(A),
          author: o.author,
          number: o.number,
          image: o.image,
          imageId: o.imageId,
          text: o.text,
        };
        try {
          l ? await Hx(i, At) : await Bx(At), n("/blogs");
        } catch (C) {
          alert("Save failed: " + C.message);
        } finally {
          N(!1);
        }
      },
      Rt = (ot) => {
        c((At) => ({ ...At, text: ot }));
      };
    return b.jsxs("div", {
      className: "conc",
      children: [
        b.jsx("h1", {
          className: "text-3xl font-bold mb-8",
          children: l ? "Edit Field Note" : "Create New Field Note",
        }),
        b.jsxs("form", {
          onSubmit: lt,
          className: "formp",
          children: [
            b.jsx("input", {
              type: "text",
              placeholder: "Title",
              value: o.title,
              onChange: (ot) => c((At) => ({ ...At, title: ot.target.value })),
              className: "inputc",
              required: !0,
            }),
            b.jsx("textarea", {
              placeholder: "Short description",
              value: o.description,
              onChange: (ot) =>
                c((At) => ({ ...At, description: ot.target.value })),
              className: "textac",
              required: !0,
            }),
            b.jsx("input", {
              type: "text",
              placeholder: "Author name",
              value: o.author,
              onChange: (ot) => c((At) => ({ ...At, author: ot.target.value })),
              className: "inputc",
              required: !0,
            }),
            b.jsxs("div", {
              className: "mb-6",
              children: [
                b.jsx("p", {
                  className: "text-sm text-gray-600 mb-3",
                  children: "Cover Image",
                }),
                v &&
                  b.jsx("div", {
                    className: "mb-4",
                    children: b.jsx("img", {
                      src: v,
                      alt: "Preview",
                      className:
                        "w-full max-h-96 object-cover rounded-lg shadow-lg",
                    }),
                  }),
                b.jsx("div", {
                  onDrop: ct,
                  onDragOver: wt,
                  onClick: () => {
                    var ot;
                    return (ot = s.current) == null ? void 0 : ot.click();
                  },
                  className: "kk",
                  style: { background: m ? "#1d1d1dff" : "#000000ff" },
                  children: m
                    ? b.jsx("p", { children: "Uploading image..." })
                    : b.jsxs(b.Fragment, {
                        children: [
                          b.jsx("p", {
                            className: "text-lg",
                            children: "Drop image here or click to select",
                          }),
                          b.jsx("p", {
                            className: "text-sm text-gray-500 mt-2",
                            children: "Supports JPG, PNG, WebP",
                          }),
                        ],
                      }),
                }),
                b.jsx("input", {
                  ref: s,
                  type: "file",
                  accept: "image/*",
                  onChange: (ot) => at(ot.target.files[0]),
                  className: "hidden",
                }),
              ],
            }),
            b.jsx("label", { children: "Add tags" }),
            b.jsx("div", {
              className: "tag-select",
              style: { display: "flex", flexWrap: "wrap", gap: "10px" },
              children: O.map((ot) =>
                b.jsxs(
                  "label",
                  {
                    style: {
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                      padding: "6px 12px",
                      border: "1px solid #ccc",
                      color: A.includes(ot.name) ? "#fff" : "#333",
                      cursor: "pointer",
                    },
                    children: [
                      b.jsx("input", {
                        type: "checkbox",
                        checked: A.includes(ot.name),
                        onChange: () => B(ot.name),
                      }),
                      ot.name,
                    ],
                  },
                  ot.$id
                )
              ),
            }),
            b.jsx("input", {
              type: "text",
              placeholder: "#122",
              value: o.number,
              onChange: (ot) => c((At) => ({ ...At, number: ot.target.value })),
              className: "inputc",
              required: !0,
            }),
            b.jsx("div", {
              className: "bg-white rounded-lg border",
              children: b.jsx(Mo, {
                theme: "snow",
                value: o.text,
                onChange: Rt,
                modules: sC,
                formats: rC,
                placeholder: "Write your blog content here...",
                className: "ere",
              }),
            }),
            b.jsxs("div", {
              className: "spacesc",
              children: [
                b.jsx("button", {
                  type: "submit",
                  className: "hedbut",
                  disabled: m,
                  children: E
                    ? b.jsxs("div", {
                        className: "flex items-center gap-2",
                        children: [
                          b.jsx("span", { className: "loader2" }),
                          l ? "Updating..." : "Publishing...",
                        ],
                      })
                    : b.jsxs(b.Fragment, {
                        children: [l ? "Update" : "Publish", " Field Noth"],
                      }),
                }),
                b.jsx("button", {
                  type: "button",
                  onClick: () => n("/blogs"),
                  className: "hedbut",
                  children: "Cancel",
                }),
              ],
            }),
          ],
        }),
      ],
    });
  }
  function oC() {
    const { id: i } = fr(),
      [n, l] = M.useState(null),
      [s, o] = M.useState(!0),
      c = Il(),
      d = async () => {
        if (window.confirm("Are you sure you want to delete this blog?"))
          try {
            await deleteBlogWithImage(n.$id, n.imageId),
              alert("Blog deleted successfully!"),
              c("/blogs");
          } catch (T) {
            console.error(T), alert("Failed to delete blog.");
          }
      };
    M.useEffect(() => {
      h();
    }, [i]);
    const h = async () => {
      try {
        const v = await j1(i);
        l(v);
      } catch (v) {
        console.error(v);
      } finally {
        o(!1);
      }
    };
    if (s)
      return b.jsx("div", {
        style: {
          textAlign: "center",
          padding: "100px",
          color: "#00d4ff",
          fontSize: "1.5rem",
        },
        children: "Loading...",
      });
    if (!n)
      return b.jsx("div", {
        style: { textAlign: "center", padding: "100px", color: "#ff6b6b" },
        children: "Blog not found",
      });
    const m = z1.sanitize(n.text || ""),
      g = n.tags ? JSON.parse(n.tags) : [];
    return b.jsxs("div", {
      className: "blog-detail-container",
      children: [
        b.jsxs("div", {
          className: "detheder",
          children: [
            b.jsx(xl, {
              to: "/blogs",
              className: "back-link",
              children: "Back to blogs",
            }),
            b.jsxs("div", {
              className: "lts",
              children: [
                b.jsx(xl, {
                  to: `/blogs/edit/${n.$id}`,
                  className: "hedbut",
                  children: "Edit Post",
                }),
                b.jsx("button", {
                  onClick: d,
                  className: "delete-button",
                  children: "Delete Post",
                }),
              ],
            }),
          ],
        }),
        b.jsx("h1", { className: "blog-title", children: n.title }),
        b.jsx("p", { className: "blog-description", children: n.description }),
        b.jsxs("div", {
          className: "blog-meta",
          children: [
            b.jsxs("span", { children: ["By ", n.author] }),
            b.jsx("span", { children: "•" }),
            b.jsx("span", { children: n.number }),
            b.jsx("span", { children: "•" }),
            b.jsx("span", {
              children: new Date(n.$createdAt).toLocaleDateString(),
            }),
          ],
        }),
        b.jsx("div", {
          className: "blog-tags",
          children: g.map((v) =>
            b.jsx("span", { className: "tag", children: v }, v)
          ),
        }),
        b.jsx("img", { src: n.image, alt: n.title, className: "blog-image" }),
        b.jsx("div", {
          className: "blog-content",
          dangerouslySetInnerHTML: { __html: m },
        }),
      ],
    });
  }
  const uC = async (i) => await zt.createDocument(It, _o, Tl.unique(), i),
    cC = async () => await zt.listDocuments(It, _o),
    Kb = async (i) => await zt.getDocument(It, _o, i),
    fC = async (i, n) => await zt.updateDocument(It, _o, i, n),
    dC = async (i) => await zt.deleteDocument(It, _o, i);
  function hC() {
    const [i, n] = M.useState([]),
      [l, s] = M.useState(!0);
    M.useEffect(() => {
      o();
    }, []);
    const o = async () => {
      try {
        const c = await cC();
        n(c.documents);
      } catch (c) {
        console.error(c);
      } finally {
        s(!1);
      }
    };
    return l
      ? b.jsx("div", { children: "Loading billboards..." })
      : b.jsxs("div", {
          children: [
            b.jsxs("div", {
              className: "hed",
              children: [
                b.jsx("h1", {
                  className: "text-4xl font-bold",
                  children: "Billboards",
                }),
                b.jsx(xl, {
                  to: "/billboards/create",
                  className: "hedbut",
                  children: "+ New Billboard",
                }),
                b.jsx(xl, {
                  to: "/tags/billboard",
                  className: "hedbut",
                  children: "+ tag Billboard",
                }),
              ],
            }),
            b.jsx("div", {
              className: "blog-grid",
              children: i.map((c) =>
                b.jsxs(
                  xl,
                  {
                    to: `/billboards/${c.$id}`,
                    className: "blog-card",
                    children: [
                      c.image &&
                        b.jsx("img", {
                          src: c.image,
                          alt: c.title,
                          className: "blog-imagee",
                        }),
                      b.jsxs("div", {
                        className: "blog-contentt",
                        children: [
                          b.jsx("h2", {
                            className: "blog-titlee",
                            children: c.title,
                          }),
                          c.subtitle &&
                            b.jsx("p", {
                              className: "blog-descriptionn",
                              children: c.subtitle,
                            }),
                          b.jsx("div", {
                            className: "blog-tagss",
                            children: JSON.parse(c.tags || "[]").map((d, h) =>
                              b.jsx(
                                "span",
                                { className: "blog-tagg", children: d },
                                h
                              )
                            ),
                          }),
                          c.author &&
                            b.jsxs("p", {
                              className: "blog-footer",
                              children: ["By ", c.author],
                            }),
                        ],
                      }),
                    ],
                  },
                  c.$id
                )
              ),
            }),
          ],
        });
  }
  const mC = {
      toolbar: [["bold", "italic", "underline"], ["link", "image"], ["clean"]],
    },
    pC = ["bold", "italic", "underline", "link", "image"];
  function f1() {
    const { id: i } = fr(),
      n = !!i,
      l = Il(),
      s = M.useRef(null),
      [o, c] = M.useState({
        title: "",
        subtitle: "",
        text: "",
        image: "",
        imageId: "",
        buttonText: "",
        buttonLink: "",
      }),
      [d, h] = M.useState(""),
      [m, g] = M.useState(""),
      [v, T] = M.useState(!1),
      [E, N] = M.useState(!1),
      [O, j] = M.useState([]),
      [A, _] = M.useState([]);
    M.useEffect(() => {
      B();
    }, []);
    const B = async () => {
        try {
          const lt = await Yb();
          j(lt.documents);
        } catch (lt) {
          console.error("Failed to load tags:", lt);
        }
      },
      V = (lt) => {
        A.includes(lt) ? _(A.filter((Rt) => Rt !== lt)) : _([...A, lt]);
      };
    M.useEffect(() => {
      n && at();
    }, [i]);
    const at = async () => {
        try {
          const lt = await Kb(i);
          c({
            title: lt.title,
            subtitle: lt.subtitle,
            text: lt.text || "",
            image: lt.image,
            imageId: lt.imageId,
            buttonText: lt.buttonText,
            buttonLink: lt.buttonLink,
          }),
            h(lt.author || ""),
            _(lt.tags || []),
            g(lt.image);
        } catch {
          alert("Failed to load billboard");
        }
      },
      ct = async (lt) => {
        if (lt) {
          T(!0);
          try {
            const Rt = await ac.createFile(ic, Tl.unique(), lt),
              ot = ac.getFileView(ic, Rt.$id);
            c({ ...o, image: ot.toString(), imageId: Rt.$id }),
              g(ot.toString());
          } catch {
            alert("Upload failed");
          } finally {
            T(!1);
          }
        }
      },
      wt = async (lt) => {
        if ((lt.preventDefault(), !o.image)) {
          alert("Please upload an image first");
          return;
        }
        N(!0);
        const Rt = { ...o, author: d, tags: JSON.stringify(A) };
        try {
          n ? await fC(i, Rt) : await uC(Rt), l("/billboards");
        } catch (ot) {
          alert("Save failed: " + ot.message);
        } finally {
          N(!1);
        }
      };
    return b.jsxs("div", {
      className: "conc",
      children: [
        b.jsx("h1", {
          className: "text-3xl font-bold mb-8",
          children: n ? "Edit Billboard" : "Create Billboard",
        }),
        b.jsxs("form", {
          onSubmit: wt,
          className: "formp",
          children: [
            b.jsx("input", {
              type: "text",
              placeholder: "Title",
              className: "inputc",
              value: o.title,
              onChange: (lt) => c({ ...o, title: lt.target.value }),
              required: !0,
            }),
            b.jsx("input", {
              type: "text",
              placeholder: "Subtitle",
              className: "inputc",
              value: o.subtitle,
              onChange: (lt) => c({ ...o, subtitle: lt.target.value }),
              required: !0,
            }),
            b.jsx("input", {
              type: "text",
              placeholder: "Author",
              className: "inputc",
              value: d,
              onChange: (lt) => h(lt.target.value),
              required: !0,
            }),
            b.jsx("label", { style: { margin: 0 }, children: "Add tags" }),
            b.jsx("div", {
              className: "tag-select",
              style: { display: "flex", flexWrap: "wrap", gap: "10px" },
              children: O.map((lt) =>
                b.jsxs(
                  "label",
                  {
                    style: {
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                      padding: "6px 12px",
                      border: "1px solid #ccc",
                      color: A.includes(lt.name) ? "#fff" : "#333",
                      cursor: "pointer",
                      userSelect: "none",
                      transition: "all 0.2s",
                    },
                    children: [
                      b.jsx("input", {
                        type: "checkbox",
                        checked: A.includes(lt.name),
                        onChange: () => V(lt.name),
                      }),
                      " ",
                      lt.name,
                    ],
                  },
                  lt.$id
                )
              ),
            }),
            b.jsx("input", {
              type: "text",
              placeholder: "Button Text",
              className: "inputc",
              value: o.buttonText,
              onChange: (lt) => c({ ...o, buttonText: lt.target.value }),
            }),
            b.jsx("input", {
              type: "text",
              placeholder: "Button Link",
              className: "inputc",
              value: o.buttonLink,
              onChange: (lt) => c({ ...o, buttonLink: lt.target.value }),
            }),
            b.jsxs("div", {
              className: "mb-6",
              children: [
                m &&
                  b.jsx("img", {
                    src: m,
                    alt: "Preview",
                    className: "w-full max-h-96 object-cover mb-4",
                  }),
                b.jsx("div", {
                  className: "kk",
                  onClick: () => s.current.click(),
                  children: v ? "Uploading..." : "Drop or click image",
                }),
                b.jsx("input", {
                  ref: s,
                  type: "file",
                  accept: "image/*",
                  onChange: (lt) => ct(lt.target.files[0]),
                  className: "hidden",
                }),
              ],
            }),
            b.jsx(Mo, {
              value: o.text,
              onChange: (lt) => c({ ...o, text: lt }),
              modules: mC,
              formats: pC,
            }),
            b.jsxs("div", {
              className: "spacesc mt-4",
              children: [
                b.jsx("button", {
                  type: "submit",
                  className: "hedbut",
                  disabled: v,
                  children: E
                    ? n
                      ? "Updating..."
                      : "Publishing..."
                    : n
                    ? "Update"
                    : "Publish",
                }),
                b.jsx("button", {
                  type: "button",
                  className: "hedbut",
                  onClick: () => l("/billboards"),
                  children: "Cancel",
                }),
              ],
            }),
          ],
        }),
      ],
    });
  }
  function gC() {
    const { id: i } = fr(),
      [n, l] = M.useState(null),
      [s, o] = M.useState(!0),
      c = Il(),
      d = async () => {
        if (window.confirm("Are you sure you want to delete this billboard?"))
          try {
            await dC(n.$id),
              alert("Billboard deleted successfully!"),
              c("/billboards");
          } catch (v) {
            console.error(v), alert("Failed to delete billboard.");
          }
      };
    M.useEffect(() => {
      h();
    }, [i]);
    const h = async () => {
      try {
        const g = await Kb(i);
        l(g);
      } catch (g) {
        console.error(g);
      } finally {
        o(!1);
      }
    };
    if (s)
      return b.jsx("div", {
        style: {
          textAlign: "center",
          padding: "100px",
          color: "#00d4ff",
          fontSize: "1.5rem",
        },
        children: "Loading...",
      });
    if (!n)
      return b.jsx("div", {
        style: { textAlign: "center", padding: "100px", color: "#ff6b6b" },
        children: "Billboard not found",
      });
    const m = z1.sanitize(n.text || "");
    return b.jsxs("div", {
      className: "blog-detail-container",
      children: [
        b.jsxs("div", {
          className: "detheder",
          children: [
            b.jsx(xl, {
              to: "/billboards",
              className: "back-link",
              children: "Back to billboards",
            }),
            b.jsxs("div", {
              className: "lts",
              children: [
                b.jsx(xl, {
                  to: `/billboards/edit/${n.$id}`,
                  className: "hedbut",
                  children: "Edit",
                }),
                b.jsx("button", {
                  onClick: d,
                  className: "delete-button",
                  children: "Delete",
                }),
              ],
            }),
          ],
        }),
        b.jsx("h1", { className: "blog-title", children: n.title }),
        n.subtitle &&
          b.jsx("p", { className: "blog-description", children: n.subtitle }),
        n.author &&
          b.jsxs("p", {
            className: "billbord-author",
            children: ["By ", n.author],
          }),
        n.image &&
          b.jsx("img", { src: n.image, alt: n.title, className: "blog-image" }),
        b.jsx("div", {
          className: "blog-content",
          dangerouslySetInnerHTML: { __html: m },
        }),
      ],
    });
  }
  function Jd({ type: i }) {
    const [n, l] = M.useState([]),
      [s, o] = M.useState(""),
      [c, d] = M.useState(null),
      [h, m] = M.useState(""),
      [g, v] = M.useState(!1),
      [T, E] = M.useState(!1),
      N = async () => {
        v(!0);
        try {
          if (i === "billboard") {
            const _ = await Yb();
            l(_.documents);
          } else if (i === "blog") {
            const _ = await Vb();
            l(_.documents);
          } else if (i === "product") {
            const _ = await Xb();
            l(_.documents);
          }
        } catch (_) {
          console.error(_);
        } finally {
          v(!1);
        }
      };
    M.useEffect(() => {
      N();
    }, [i]);
    const O = async () => {
        if (s.trim()) {
          E(!0);
          try {
            i === "billboard"
              ? await P3(s.trim())
              : i === "blog"
              ? await tC(s.trim())
              : i === "product" && (await lC(s.trim())),
              o(""),
              N();
          } catch (_) {
            console.error(_);
          } finally {
            E(!1);
          }
        }
      },
      j = async (_) => {
        if (h.trim()) {
          E(!0);
          try {
            i === "billboard"
              ? await W3(_, h.trim())
              : i === "blog"
              ? await eC(_, h.trim())
              : i === "product" && (await aC(_, h.trim())),
              d(null),
              m(""),
              N();
          } catch (B) {
            console.error(B);
          } finally {
            E(!1);
          }
        }
      },
      A = async (_) => {
        if (window.confirm("Delete this tag?")) {
          E(!0);
          try {
            i === "billboard"
              ? await F3(_)
              : i === "blog"
              ? await nC(_)
              : i === "product" && (await iC(_)),
              N();
          } catch (B) {
            console.error(B);
          } finally {
            E(!1);
          }
        }
      };
    return b.jsxs("div", {
      className: "tag-manager",
      style: {
        maxWidth: "600px",
        margin: "20px auto",
        padding: "20px",
        border: "1px solid #ddd",
      },
      children: [
        b.jsxs("h1", {
          style: {
            fontSize: "1.75rem",
            marginBottom: "20px",
            textAlign: "center",
          },
          children: [
            "Manage",
            " ",
            i === "billboard" ? "Billboard" : i === "blog" ? "Blog" : "Product",
            " ",
            "Tags",
          ],
        }),
        b.jsxs("div", {
          style: { display: "flex", gap: "10px", marginBottom: "20px" },
          children: [
            b.jsx("input", {
              value: s,
              onChange: (_) => o(_.target.value),
              placeholder: "New tag name",
              style: { flex: 1, padding: "8px 12px", border: "1px solid #ccc" },
            }),
            b.jsx("button", {
              onClick: O,
              disabled: T,
              className: "hedbut",
              children: T ? "Adding..." : "Add Tag",
            }),
          ],
        }),
        g
          ? b.jsx("p", {
              style: { textAlign: "center", color: "#555" },
              children: "Loading tags...",
            })
          : b.jsx("ul", {
              style: { listStyle: "none", padding: 0, margin: 0 },
              children: n.map((_) =>
                b.jsx(
                  "li",
                  {
                    style: {
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "8px 12px",
                      borderBottom: "1px solid #eee",
                    },
                    children:
                      c === _.$id
                        ? b.jsxs(b.Fragment, {
                            children: [
                              b.jsx("input", {
                                value: h,
                                onChange: (B) => m(B.target.value),
                                style: {
                                  flex: 1,
                                  padding: "6px 10px",
                                  borderRadius: "6px",
                                  border: "1px solid #ccc",
                                },
                              }),
                              b.jsxs("div", {
                                style: {
                                  display: "flex",
                                  gap: "6px",
                                  marginLeft: "10px",
                                },
                                children: [
                                  b.jsx("button", {
                                    onClick: () => j(_.$id),
                                    disabled: T,
                                    style: {
                                      padding: "6px 12px",
                                      borderRadius: "6px",
                                      background: "#28a745",
                                      color: "#fff",
                                      border: "none",
                                      cursor: "pointer",
                                    },
                                    children: T ? "Saving..." : "Save",
                                  }),
                                  b.jsx("button", {
                                    onClick: () => d(null),
                                    style: {
                                      padding: "6px 12px",
                                      borderRadius: "6px",
                                      background: "#6c757d",
                                      color: "#fff",
                                      border: "none",
                                      cursor: "pointer",
                                    },
                                    children: "Cancel",
                                  }),
                                ],
                              }),
                            ],
                          })
                        : b.jsxs(b.Fragment, {
                            children: [
                              b.jsx("span", { children: _.name }),
                              b.jsxs("div", {
                                style: { display: "flex", gap: "6px" },
                                children: [
                                  b.jsx("button", {
                                    onClick: () => {
                                      d(_.$id), m(_.name);
                                    },
                                    style: {
                                      padding: "6px 12px",
                                      borderRadius: "6px",
                                      background: "#ffc107",
                                      color: "#fff",
                                      border: "none",
                                      cursor: "pointer",
                                    },
                                    children: "Edit",
                                  }),
                                  b.jsx("button", {
                                    onClick: () => A(_.$id),
                                    disabled: T,
                                    style: {
                                      padding: "6px 12px",
                                      borderRadius: "6px",
                                      background: "#dc3545",
                                      color: "#fff",
                                      border: "none",
                                      cursor: T ? "not-allowed" : "pointer",
                                    },
                                    children: "Delete",
                                  }),
                                ],
                              }),
                            ],
                          }),
                  },
                  _.$id
                )
              ),
            }),
      ],
    });
  }
  function yC() {
    const [i, n] = M.useState([]),
      [l, s] = M.useState(!0),
      o = Il(),
      c = async () => {
        s(!0);
        try {
          const h = await zt.listDocuments(It, tr);
          n(h.documents);
        } catch (h) {
          console.error(h);
        } finally {
          s(!1);
        }
      },
      d = async (h) => {
        if (window.confirm("Are you sure you want to delete this product?"))
          try {
            await zt.deleteDocument(It, tr, h), n(i.filter((m) => m.$id !== h));
          } catch (m) {
            console.error(m);
          }
      };
    return (
      M.useEffect(() => {
        c();
      }, []),
      l
        ? b.jsx("p", { children: "Loading products..." })
        : b.jsxs("div", {
            className: "pro-container",
            children: [
              b.jsxs("div", {
                className: "pro-header",
                children: [
                  b.jsxs("h2", { children: ["Products (", i.length, ")"] }),
                  b.jsx("button", {
                    className: "pro-add-btn",
                    onClick: () => o("/tags/product"),
                    children: "Tag Product",
                  }),
                  b.jsx("button", {
                    className: "pro-add-btn",
                    onClick: () => o("/products/create"),
                    children: "Add Product",
                  }),
                ],
              }),
              b.jsx("div", {
                className: "pro-grid",
                children: i.map((h) =>
                  b.jsx(
                    "div",
                    {
                      className: "pro-card",
                      onClick: () => o(`/products/${h.$id}`),
                      children: b.jsxs("div", {
                        className: "pro-content",
                        children: [
                          b.jsx("h3", {
                            className: "pro-title",
                            children: h.title,
                          }),
                          b.jsx("p", {
                            className: "pro-badge",
                            children: h.badge,
                          }),
                          b.jsx("p", {
                            className: "pro-description",
                            children: h.description,
                          }),
                          b.jsx("div", {
                            className: "pro-tags",
                            children: JSON.parse(h.tags || "[]").map((m, g) =>
                              b.jsx(
                                "span",
                                { className: "pro-tag", children: m },
                                g
                              )
                            ),
                          }),
                          b.jsxs("div", {
                            className: "pro-footer",
                            children: [
                              b.jsx("button", {
                                onClick: () => o(`/products/edit/${h.$id}`),
                                className: "pro-edit-btn",
                                children: "Edit",
                              }),
                              b.jsx("button", {
                                onClick: () => d(h.$id),
                                className: "pro-delete-btn",
                                children: "Delete",
                              }),
                            ],
                          }),
                        ],
                      }),
                    },
                    h.$id
                  )
                ),
              }),
            ],
          })
    );
  }
  function d1() {
    const { id: i } = fr(),
      n = Il(),
      [l, s] = M.useState({
        title: "",
        badge: "",
        description: "",
        details: "",
        who: "",
        whatYouGet: [],
        results: "",
        investment: "",
        buttons: [],
        testimonial: "",
        tags: [],
        price: 0,
        modules: [],
        analytics: [],
        Activated: !0,
      }),
      [o, c] = M.useState(!1),
      [d, h] = M.useState({ whatYouGet: "", buttons: "", tags: "" }),
      [m, g] = M.useState([]),
      [v, T] = M.useState(l.tags || []);
    M.useEffect(() => {
      (async () => {
        try {
          const _ = await Xb();
          g(_.documents);
        } catch (_) {
          console.error(_);
        }
      })();
    }, []);
    const E = (A) => {
      T((_) => (_.includes(A) ? _.filter((B) => B !== A) : [..._, A]));
    };
    M.useEffect(() => {
      i &&
        (async () => {
          try {
            const _ = await zt.getDocument(It, tr, i),
              B = {
                ..._,
                whatYouGet: JSON.parse(_.whatYouGet || "[]"),
                buttons: JSON.parse(_.buttons || "[]"),
                tags: JSON.parse(_.tags || "[]"),
                modules: JSON.parse(_.modules || "[]"),
                analytics: JSON.parse(_.analytics || "[]"),
              };
            s(B), T(B.tags);
          } catch (_) {
            console.error(_);
          }
        })();
    }, [i]);
    const N = (A) => {
        d[A] &&
          (s((_) => ({ ..._, [A]: [..._[A], d[A]] })),
          h((_) => ({ ..._, [A]: "" })));
      },
      O = (A, _) => {
        s((B) => ({ ...B, [A]: B[A].filter((V, at) => at !== _) }));
      },
      j = async () => {
        c(!0);
        try {
          const A = {
            ...l,
            whatYouGet: JSON.stringify(l.whatYouGet),
            buttons: JSON.stringify(l.buttons),
            tags: JSON.stringify(v),
            modules: JSON.stringify(l.modules),
            analytics: JSON.stringify(l.analytics),
          };
          i
            ? await zt.updateDocument(It, tr, i, A)
            : await zt.createDocument(It, tr, Tl.unique(), A),
            n("/products");
        } catch (A) {
          console.error(A);
        } finally {
          c(!1);
        }
      };
    return b.jsxs("div", {
      className: "pro-editor",
      children: [
        b.jsx("h2", { children: i ? "Edit Product" : "Create Product" }),
        b.jsx("input", {
          placeholder: "Title",
          value: l.title,
          onChange: (A) => s({ ...l, title: A.target.value }),
        }),
        b.jsx("input", {
          placeholder: "Badge",
          value: l.badge,
          onChange: (A) => s({ ...l, badge: A.target.value }),
        }),
        b.jsx("textarea", {
          placeholder: "Description",
          value: l.description,
          onChange: (A) => s({ ...l, description: A.target.value }),
        }),
        b.jsx("textarea", {
          placeholder: "Details",
          value: l.details,
          onChange: (A) => s({ ...l, details: A.target.value }),
        }),
        b.jsx("input", {
          placeholder: "Who",
          value: l.who,
          onChange: (A) => s({ ...l, who: A.target.value }),
        }),
        b.jsx("input", {
          placeholder: "Results",
          value: l.results,
          onChange: (A) => s({ ...l, results: A.target.value }),
        }),
        b.jsx("input", {
          placeholder: "Investment",
          value: l.investment,
          onChange: (A) => s({ ...l, investment: A.target.value }),
        }),
        b.jsx("textarea", {
          placeholder: "Testimonials",
          value: l.testimonial,
          onChange: (A) => s({ ...l, testimonial: A.target.value }),
        }),
        b.jsx("input", {
          type: "number",
          placeholder: "Price",
          value: l.price,
          onChange: (A) => s({ ...l, price: parseInt(A.target.value) }),
        }),
        b.jsxs("label", {
          children: [
            "Activated:",
            b.jsx("input", {
              type: "checkbox",
              checked: l.Activated,
              onChange: (A) => s({ ...l, Activated: A.target.checked }),
            }),
          ],
        }),
        ["whatYouGet", "buttons"].map((A) =>
          b.jsxs(
            "div",
            {
              className: "pro-array-field",
              children: [
                b.jsx("h4", { children: A }),
                b.jsx("div", {
                  className: "pro-array-list",
                  children: l[A].map((_, B) =>
                    b.jsxs(
                      "div",
                      {
                        className: "pro-array-item",
                        children: [
                          _,
                          " ",
                          b.jsx("button", {
                            onClick: () => O(A, B),
                            children: "Delete",
                          }),
                        ],
                      },
                      B
                    )
                  ),
                }),
                b.jsx("input", {
                  placeholder: `Add to ${A}`,
                  value: d[A],
                  onChange: (_) => h((B) => ({ ...B, [A]: _.target.value })),
                }),
                b.jsx("button", { onClick: () => N(A), children: "Add" }),
              ],
            },
            A
          )
        ),
        b.jsxs("div", {
          className: "pro-array-field",
          children: [
            b.jsx("label", { style: { margin: 0 }, children: "Add tags" }),
            b.jsx("div", {
              className: "tag-select",
              style: { display: "flex", flexWrap: "wrap", gap: "10px" },
              children: m.map((A) =>
                b.jsxs(
                  "label",
                  {
                    style: {
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                      padding: "6px 12px",
                      border: "1px solid #ccc",
                      color: v.includes(A.name) ? "#fff" : "#333",
                      cursor: "pointer",
                      userSelect: "none",
                      transition: "all 0.2s",
                      backgroundColor: v.includes(A.name) ? "#000" : "#fff",
                    },
                    children: [
                      b.jsx("input", {
                        type: "checkbox",
                        checked: v.includes(A.name),
                        onChange: () => E(A.name),
                      }),
                      A.name,
                    ],
                  },
                  A.$id
                )
              ),
            }),
          ],
        }),
        ["modules", "analytics"].map((A) =>
          b.jsxs(
            "div",
            {
              className: "pro-array-field",
              children: [
                b.jsx("h4", { children: A }),
                l[A].map((_, B) =>
                  b.jsxs(
                    "div",
                    {
                      className: "pro-array-item",
                      children: [
                        b.jsx("input", {
                          placeholder: "Title",
                          value: _.title,
                          onChange: (V) => {
                            const at = [...l[A]];
                            (at[B].title = V.target.value),
                              s((ct) => ({ ...ct, [A]: at }));
                          },
                        }),
                        b.jsx("input", {
                          placeholder: A === "modules" ? "Subtitle" : "Value",
                          value: A === "modules" ? _.subtitle : _.value,
                          onChange: (V) => {
                            const at = [...l[A]];
                            A === "modules"
                              ? (at[B].subtitle = V.target.value)
                              : (at[B].value = V.target.value),
                              s((ct) => ({ ...ct, [A]: at }));
                          },
                        }),
                        A === "analytics" &&
                          b.jsxs("select", {
                            value: _.type,
                            onChange: (V) => {
                              const at = [...l[A]];
                              (at[B].type = V.target.value),
                                s((ct) => ({ ...ct, [A]: at }));
                            },
                            children: [
                              b.jsx("option", {
                                value: "number",
                                children: "Number",
                              }),
                              b.jsx("option", {
                                value: "percent",
                                children: "Percent",
                              }),
                              b.jsx("option", {
                                value: "currency",
                                children: "Currency",
                              }),
                            ],
                          }),
                        b.jsx("button", {
                          onClick: () => O(A, B),
                          children: "Delete",
                        }),
                      ],
                    },
                    B
                  )
                ),
                b.jsxs("button", {
                  onClick: () =>
                    s((_) => ({
                      ..._,
                      [A]: [
                        ..._[A],
                        A === "modules"
                          ? { title: "", subtitle: "" }
                          : { title: "", value: "", type: "number" },
                      ],
                    })),
                  children: [
                    "Add New ",
                    A === "modules" ? "Module" : "Analytics",
                  ],
                }),
              ],
            },
            A
          )
        ),
        b.jsx("button", {
          onClick: j,
          disabled: o,
          className: "pro-save-btn",
          children: o ? "Saving..." : "Save Product",
        }),
      ],
    });
  }
  function bC() {
    const { id: i } = fr(),
      n = Il(),
      [l, s] = M.useState(null),
      [o, c] = M.useState(!0);
    return (
      M.useEffect(() => {
        if (!i) return;
        (async () => {
          c(!0);
          try {
            const h = await zt.getDocument(It, tr, i);
            s({
              ...h,
              whatYouGet: JSON.parse(h.whatYouGet || "[]"),
              buttons: JSON.parse(h.buttons || "[]"),
              tags: JSON.parse(h.tags || "[]"),
              modules: JSON.parse(h.modules || "[]"),
              analytics: JSON.parse(h.analytics || "[]"),
            });
          } catch (h) {
            console.error(h);
          } finally {
            c(!1);
          }
        })();
      }, [i]),
      o
        ? b.jsx("p", { children: "Loading product..." })
        : l
        ? b.jsxs("div", {
            className: "pro-detail-container",
            children: [
              b.jsx("button", {
                className: "pro-back-btn",
                onClick: () => n("/products"),
                children: "← Back to Products",
              }),
              b.jsxs("div", {
                className: "pro-detail-card",
                children: [
                  b.jsx("h1", { className: "pro-title", children: l.title }),
                  b.jsx("p", { className: "pro-badge", children: l.badge }),
                  b.jsx("p", {
                    className: "pro-description",
                    children: l.description,
                  }),
                  b.jsxs("p", {
                    children: [
                      b.jsx("strong", { children: "Details:" }),
                      " ",
                      l.details,
                    ],
                  }),
                  b.jsxs("p", {
                    children: [
                      b.jsx("strong", { children: "Who:" }),
                      " ",
                      l.who,
                    ],
                  }),
                  b.jsxs("p", {
                    children: [
                      b.jsx("strong", { children: "Results:" }),
                      " ",
                      l.results,
                    ],
                  }),
                  b.jsxs("p", {
                    children: [
                      b.jsx("strong", { children: "Investment:" }),
                      " ",
                      l.investment,
                    ],
                  }),
                  b.jsxs("p", {
                    children: [
                      b.jsx("strong", { children: "Testimonial:" }),
                      " ",
                      l.testimonial,
                    ],
                  }),
                  b.jsxs("p", {
                    children: [
                      b.jsx("strong", { children: "Price:" }),
                      " ₦",
                      l.price,
                    ],
                  }),
                  b.jsxs("p", {
                    children: [
                      b.jsx("strong", { children: "Activated:" }),
                      " ",
                      l.Activated ? "Yes" : "No",
                    ],
                  }),
                  b.jsx("div", {
                    className: "pro-tags",
                    children: l.tags.map((d, h) =>
                      b.jsx("span", { className: "pro-tag", children: d }, h)
                    ),
                  }),
                  b.jsxs("div", {
                    className: "pro-array-section",
                    children: [
                      b.jsx("h3", { children: "What You Get:" }),
                      b.jsx("ul", {
                        children: l.whatYouGet.map((d, h) =>
                          b.jsx("li", { children: d }, h)
                        ),
                      }),
                    ],
                  }),
                  b.jsxs("div", {
                    className: "pro-array-section",
                    children: [
                      b.jsx("h3", { children: "Buttons:" }),
                      b.jsx("ul", {
                        children: l.buttons.map((d, h) =>
                          b.jsx("li", { children: d }, h)
                        ),
                      }),
                    ],
                  }),
                  b.jsxs("div", {
                    className: "pro-array-section",
                    children: [
                      b.jsx("h3", { children: "Modules:" }),
                      b.jsx("ul", {
                        children: l.modules.map((d, h) =>
                          b.jsxs(
                            "li",
                            {
                              children: [
                                b.jsx("strong", { children: d.title }),
                                ": ",
                                d.subtitle,
                              ],
                            },
                            h
                          )
                        ),
                      }),
                    ],
                  }),
                  b.jsxs("div", {
                    className: "pro-array-section",
                    children: [
                      b.jsx("h3", { children: "Analytics:" }),
                      b.jsx("ul", {
                        children: l.analytics.map((d, h) =>
                          b.jsxs(
                            "li",
                            {
                              children: [
                                b.jsx("strong", { children: d.title }),
                                ": ",
                                d.value,
                                " (",
                                d.type,
                                ")",
                              ],
                            },
                            h
                          )
                        ),
                      }),
                    ],
                  }),
                ],
              }),
            ],
          })
        : b.jsx("p", { children: "Product not found" })
    );
  }
  function vC() {
    const [i, n] = M.useState(null);
    return (
      M.useEffect(() => {
        const l = sessionStorage.getItem("admin");
        console.log(l), l && n(JSON.parse(l));
      }, []),
      console.log(i),
      b.jsx(vx, {
        children: b.jsxs(JE, {
          children: [
            b.jsx(Ze, {
              path: "/login",
              element: b.jsx(Rx, { onLogin: (l) => n(l), admin: i }),
            }),
            i &&
              b.jsxs(b.Fragment, {
                children: [
                  b.jsx(Ze, {
                    path: "/",
                    element: b.jsx(zx, {
                      admin: i,
                      onLogout: () => {
                        sessionStorage.removeItem("admin"), n(null);
                      },
                    }),
                  }),
                  b.jsx(Ze, { path: "/blogs", element: b.jsx(oT, {}) }),
                  b.jsx(Ze, { path: "/blogs/create", element: b.jsx(c1, {}) }),
                  b.jsx(Ze, {
                    path: "/blogs/edit/:id",
                    element: b.jsx(c1, {}),
                  }),
                  b.jsx(Ze, { path: "/blogs/:id", element: b.jsx(oC, {}) }),
                  b.jsx(Ze, { path: "/billboards", element: b.jsx(hC, {}) }),
                  b.jsx(Ze, {
                    path: "/billboards/create",
                    element: b.jsx(f1, {}),
                  }),
                  b.jsx(Ze, {
                    path: "/billboards/edit/:id",
                    element: b.jsx(f1, {}),
                  }),
                  b.jsx(Ze, {
                    path: "/billboards/:id",
                    element: b.jsx(gC, {}),
                  }),
                  b.jsx(Ze, {
                    path: "/tags/billboard",
                    element: b.jsx(Jd, { type: "billboard" }),
                  }),
                  b.jsx(Ze, {
                    path: "/tags/product",
                    element: b.jsx(Jd, { type: "product" }),
                  }),
                  b.jsx(Ze, {
                    path: "/tags/blog",
                    element: b.jsx(Jd, { type: "blog" }),
                  }),
                  b.jsx(Ze, { path: "/products", element: b.jsx(yC, {}) }),
                  b.jsx(Ze, {
                    path: "/products/create",
                    element: b.jsx(d1, {}),
                  }),
                  b.jsx(Ze, {
                    path: "/products/edit/:id",
                    element: b.jsx(d1, {}),
                  }),
                  b.jsx(Ze, { path: "/products/:id", element: b.jsx(bC, {}) }),
                ],
              }),
            b.jsx(Ze, {
              path: "*",
              element: b.jsx(ZE, { to: "/login", replace: !0 }),
            }),
          ],
        }),
      })
    );
  }
  tE.createRoot(document.getElementById("root")).render(
    b.jsx(M.StrictMode, { children: b.jsx(vC, {}) })
  );
});
export default SC();
