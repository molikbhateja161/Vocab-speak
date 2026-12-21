// ../../../../../tmp/claude-1000/jellico-re.DSzFGZ/assets/index-Bk7vxgwL.js
var e = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports);
(function() {
	let e = document.createElement(`link`).relList;
	if (e && e.supports && e.supports(`modulepreload`)) return;
	for (let e of document.querySelectorAll(`link[rel="modulepreload"]`)) n(e);
	new MutationObserver((e) => {
		for (let t of e) if (t.type === `childList`) for (let e of t.addedNodes) e.tagName === `LINK` && e.rel === `modulepreload` && n(e);
	}).observe(document, {
		childList: !0,
		subtree: !0
	});
	function t(e) {
		let t = {};
		return e.integrity && (t.integrity = e.integrity), e.referrerPolicy && (t.referrerPolicy = e.referrerPolicy), t.credentials = e.crossOrigin === `use-credentials` ? `include` : e.crossOrigin === `anonymous` ? `omit` : `same-origin`, t;
	}
	function n(e) {
		if (e.ep) return;
		e.ep = !0;
		let n = t(e);
		fetch(e.href, n);
	}
})();
var t = e(((e) => {
	function t(e, t) {
		var n = e.length;
		for (e.push(t); 0 < n;) {
			var r = n - 1 >>> 1, a = e[r];
			if (0 < i(a, t)) e[r] = t, e[n] = a, n = r;
			else break;
		}
	}
	function n(e) {
		return e.length === 0 ? null : e[0];
	}
	function r(e) {
		if (e.length === 0) return null;
		var t = e[0], n = e.pop();
		if (n !== t) {
			e[0] = n;
			for (var r = 0, a = e.length, o = a >>> 1; r < o;) {
				var s = 2 * (r + 1) - 1, c = e[s], l = s + 1, u = e[l];
				if (0 > i(c, n)) l < a && 0 > i(u, c) ? (e[r] = u, e[l] = n, r = l) : (e[r] = c, e[s] = n, r = s);
				else if (l < a && 0 > i(u, n)) e[r] = u, e[l] = n, r = l;
				else break;
			}
		}
		return t;
	}
	function i(e, t) {
		var n = e.sortIndex - t.sortIndex;
		return n === 0 ? e.id - t.id : n;
	}
	if (e.unstable_now = void 0, typeof performance == `object` && typeof performance.now == `function`) {
		var a = performance;
		e.unstable_now = function() {
			return a.now();
		};
	} else {
		var o = Date, s = o.now();
		e.unstable_now = function() {
			return o.now() - s;
		};
	}
	var c = [], l = [], u = 1, d = null, f = 3, p = !1, m = !1, h = !1, g = !1, _ = typeof setTimeout == `function` ? setTimeout : null, v = typeof clearTimeout == `function` ? clearTimeout : null, y = typeof setImmediate < `u` ? setImmediate : null;
	function b(e) {
		for (var i = n(l); i !== null;) {
			if (i.callback === null) r(l);
			else if (i.startTime <= e) r(l), i.sortIndex = i.expirationTime, t(c, i);
			else break;
			i = n(l);
		}
	}
	function x(e) {
		if (h = !1, b(e), !m) {
			if (n(c) !== null) m = !0, S || (S = !0, ee());
			else {
				var t = n(l);
				t !== null && k(x, t.startTime - e);
			}
		}
	}
	var S = !1, C = -1, w = 5, T = -1;
	function E() {
		return g ? !0 : !(e.unstable_now() - T < w);
	}
	function D() {
		if (g = !1, S) {
			var t = e.unstable_now();
			T = t;
			var i = !0;
			try {
				e: {
					m = !1, h && (h = !1, v(C), C = -1), p = !0;
					var a = f;
					try {
						t: {
							for (b(t), d = n(c); d !== null && !(d.expirationTime > t && E());) {
								var o = d.callback;
								if (typeof o == `function`) {
									d.callback = null, f = d.priorityLevel;
									var s = o(d.expirationTime <= t);
									if (t = e.unstable_now(), typeof s == `function`) {
										d.callback = s, b(t), i = !0;
										break t;
									}
									d === n(c) && r(c), b(t);
								} else r(c);
								d = n(c);
							}
							if (d !== null) i = !0;
							else {
								var u = n(l);
								u !== null && k(x, u.startTime - t), i = !1;
							}
						}
						break e;
					} finally {
						d = null, f = a, p = !1;
					}
					i = void 0;
				}
			} finally {
				i ? ee() : S = !1;
			}
		}
	}
	var ee;
	if (typeof y == `function`) ee = function() {
		y(D);
	};
	else if (typeof MessageChannel < `u`) {
		var O = new MessageChannel(), te = O.port2;
		O.port1.onmessage = D, ee = function() {
			te.postMessage(null);
		};
	} else ee = function() {
		_(D, 0);
	};
	function k(t, n) {
		C = _(function() {
			t(e.unstable_now());
		}, n);
	}
	e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(e) {
		e.callback = null;
	}, e.unstable_forceFrameRate = function(e) {
		0 > e || 125 < e ? console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`) : w = 0 < e ? Math.floor(1e3 / e) : 5;
	}, e.unstable_getCurrentPriorityLevel = function() {
		return f;
	}, e.unstable_next = function(e) {
		switch (f) {
			case 1:
			case 2:
			case 3:
				var t = 3;
				break;
			default: t = f;
		}
		var n = f;
		f = t;
		try {
			return e();
		} finally {
			f = n;
		}
	}, e.unstable_requestPaint = function() {
		g = !0;
	}, e.unstable_runWithPriority = function(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 3:
			case 4:
			case 5: break;
			default: e = 3;
		}
		var n = f;
		f = e;
		try {
			return t();
		} finally {
			f = n;
		}
	}, e.unstable_scheduleCallback = function(r, i, a) {
		var o = e.unstable_now();
		switch (typeof a == `object` && a ? (a = a.delay, a = typeof a == `number` && 0 < a ? o + a : o) : a = o, r) {
			case 1:
				var s = -1;
				break;
			case 2:
				s = 250;
				break;
			case 5:
				s = 0x3fffffff;
				break;
			case 4:
				s = 1e4;
				break;
			default: s = 5e3;
		}
		return s = a + s, r = {
			id: u++,
			callback: i,
			priorityLevel: r,
			startTime: a,
			expirationTime: s,
			sortIndex: -1
		}, a > o ? (r.sortIndex = a, t(l, r), n(c) === null && r === n(l) && (h ? (v(C), C = -1) : h = !0, k(x, a - o))) : (r.sortIndex = s, t(c, r), m || p || (m = !0, S || (S = !0, ee()))), r;
	}, e.unstable_shouldYield = E, e.unstable_wrapCallback = function(e) {
		var t = f;
		return function() {
			var n = f;
			f = t;
			try {
				return e.apply(this, arguments);
			} finally {
				f = n;
			}
		};
	};
}));
var n = e(((e, n) => {
	n.exports = t();
}));
var r = e(((e) => {
	var t = Symbol.for(`react.transitional.element`), n = Symbol.for(`react.portal`), r = Symbol.for(`react.fragment`), i = Symbol.for(`react.strict_mode`), a = Symbol.for(`react.profiler`), o = Symbol.for(`react.consumer`), s = Symbol.for(`react.context`), c = Symbol.for(`react.forward_ref`), l = Symbol.for(`react.suspense`), u = Symbol.for(`react.memo`), d = Symbol.for(`react.lazy`), f = Symbol.for(`react.activity`), p = Symbol.for(`react.view_transition`), m = Symbol.iterator;
	function h(e) {
		return typeof e != `object` || !e ? null : (e = m && e[m] || e[`@@iterator`], typeof e == `function` ? e : null);
	}
	var g = {
		isMounted: function() {
			return !1;
		},
		enqueueForceUpdate: function() {},
		enqueueReplaceState: function() {},
		enqueueSetState: function() {}
	}, _ = Object.assign, v = {};
	function y(e, t, n) {
		this.props = e, this.context = t, this.refs = v, this.updater = n || g;
	}
	y.prototype.isReactComponent = {}, y.prototype.setState = function(e, t) {
		if (typeof e != `object` && typeof e != `function` && e != null) throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);
		this.updater.enqueueSetState(this, e, t, `setState`);
	}, y.prototype.forceUpdate = function(e) {
		this.updater.enqueueForceUpdate(this, e, `forceUpdate`);
	};
	function b() {}
	b.prototype = y.prototype;
	function x(e, t, n) {
		this.props = e, this.context = t, this.refs = v, this.updater = n || g;
	}
	var S = x.prototype = new b();
	S.constructor = x, _(S, y.prototype), S.isPureReactComponent = !0;
	var C = Array.isArray;
	function w() {}
	var T = {
		H: null,
		A: null,
		T: null,
		S: null
	}, E = Object.prototype.hasOwnProperty;
	function D(e, n, r) {
		var i = r.ref;
		return {
			$$typeof: t,
			type: e,
			key: n,
			ref: i === void 0 ? null : i,
			props: r
		};
	}
	function ee(e, t) {
		return D(e.type, t, e.props);
	}
	function O(e) {
		return typeof e == `object` && !!e && e.$$typeof === t;
	}
	function te(e) {
		var t = {
			"=": `=0`,
			":": `=2`
		};
		return `$` + e.replace(/[=:]/g, function(e) {
			return t[e];
		});
	}
	var k = /\/+/g;
	function A(e, t) {
		return typeof e == `object` && e && e.key != null ? te(`` + e.key) : t.toString(36);
	}
	function j(e) {
		switch (e.status) {
			case `fulfilled`: return e.value;
			case `rejected`: throw e.reason;
			default: switch (typeof e.status == `string` ? e.then(w, w) : (e.status = `pending`, e.then(function(t) {
				e.status === `pending` && (e.status = `fulfilled`, e.value = t);
			}, function(t) {
				e.status === `pending` && (e.status = `rejected`, e.reason = t);
			})), e.status) {
				case `fulfilled`: return e.value;
				case `rejected`: throw e.reason;
			}
		}
		throw e;
	}
	function M(e, r, i, a, o) {
		var s = typeof e;
		(s === `undefined` || s === `boolean`) && (e = null);
		var c = !1;
		if (e === null) c = !0;
		else switch (s) {
			case `bigint`:
			case `string`:
			case `number`:
				c = !0;
				break;
			case `object`: switch (e.$$typeof) {
				case t:
				case n:
					c = !0;
					break;
				case d: return c = e._init, M(c(e._payload), r, i, a, o);
			}
		}
		if (c) return o = o(e), c = a === `` ? `.` + A(e, 0) : a, C(o) ? (i = ``, c != null && (i = c.replace(k, `$&/`) + `/`), M(o, r, i, ``, function(e) {
			return e;
		})) : o != null && (O(o) && (o = ee(o, i + (o.key == null || e && e.key === o.key ? `` : (`` + o.key).replace(k, `$&/`) + `/`) + c)), r.push(o)), 1;
		c = 0;
		var l = a === `` ? `.` : a + `:`;
		if (C(e)) for (var u = 0; u < e.length; u++) a = e[u], s = l + A(a, u), c += M(a, r, i, s, o);
		else if (u = h(e), typeof u == `function`) for (e = u.call(e), u = 0; !(a = e.next()).done;) a = a.value, s = l + A(a, u++), c += M(a, r, i, s, o);
		else if (s === `object`) {
			if (typeof e.then == `function`) return M(j(e), r, i, a, o);
			throw r = String(e), Error(`Objects are not valid as a React child (found: ` + (r === `[object Object]` ? `object with keys {` + Object.keys(e).join(`, `) + `}` : r) + `). If you meant to render a collection of children, use an array instead.`);
		}
		return c;
	}
	function N(e, t, n) {
		if (e == null) return e;
		var r = [], i = 0;
		return M(e, r, ``, ``, function(e) {
			return t.call(n, e, i++);
		}), r;
	}
	function ne(e) {
		if (e._status === -1) {
			var t = (0, e._result)();
			t.then(function(n) {
				(e._status === 0 || e._status === -1) && (e._status = 1, e._result = n, t.status === void 0 && (t.status = `fulfilled`, t.value = n));
			}, function(n) {
				(e._status === 0 || e._status === -1) && (e._status = 2, e._result = n, t.status === void 0 && (t.status = `rejected`, t.reason = n));
			}), e._status === -1 && (e._status = 0, e._result = t);
		}
		if (e._status === 1) return e._result.default;
		throw e._result;
	}
	var P = typeof reportError == `function` ? reportError : function(e) {
		if (typeof window == `object` && typeof window.ErrorEvent == `function`) {
			var t = new window.ErrorEvent(`error`, {
				bubbles: !0,
				cancelable: !0,
				message: typeof e == `object` && e && typeof e.message == `string` ? String(e.message) : String(e),
				error: e
			});
			if (!window.dispatchEvent(t)) return;
		} else if (typeof process == `object` && typeof process.emit == `function`) {
			process.emit(`uncaughtException`, e);
			return;
		}
		console.error(e);
	};
	function re(e) {
		var t = T.T, n = {};
		n.types = t === null ? null : t.types, T.T = n;
		try {
			var r = e(), i = T.S;
			i !== null && i(n, r), typeof r == `object` && r && typeof r.then == `function` && r.then(w, P);
		} catch (e) {
			P(e);
		} finally {
			t !== null && n.types !== null && (t.types = n.types), T.T = t;
		}
	}
	function ie(e) {
		var t = T.T;
		if (t !== null) {
			var n = t.types;
			n === null ? t.types = [e] : n.indexOf(e) === -1 && n.push(e);
		} else re(ie.bind(null, e));
	}
	var ae = {
		map: N,
		forEach: function(e, t, n) {
			N(e, function() {
				t.apply(this, arguments);
			}, n);
		},
		count: function(e) {
			var t = 0;
			return N(e, function() {
				t++;
			}), t;
		},
		toArray: function(e) {
			return N(e, function(e) {
				return e;
			}) || [];
		},
		only: function(e) {
			if (!O(e)) throw Error(`React.Children.only expected to receive a single React element child.`);
			return e;
		}
	};
	e.Activity = f, e.Children = ae, e.Component = y, e.Fragment = r, e.Profiler = a, e.PureComponent = x, e.StrictMode = i, e.Suspense = l, e.ViewTransition = p, e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = T, e.__COMPILER_RUNTIME = {
		__proto__: null,
		c: function(e) {
			return T.H.useMemoCache(e);
		}
	}, e.addTransitionType = ie, e.cache = function(e) {
		return function() {
			return e.apply(null, arguments);
		};
	}, e.cacheSignal = function() {
		return null;
	}, e.cloneElement = function(e, t, n) {
		if (e == null) throw Error(`The argument must be a React element, but you passed ` + e + `.`);
		var r = _({}, e.props), i = e.key;
		if (t != null) for (a in t.key !== void 0 && (i = `` + t.key), t) !E.call(t, a) || a === `key` || a === `__self` || a === `__source` || a === `ref` && t.ref === void 0 || (r[a] = t[a]);
		var a = arguments.length - 2;
		if (a === 1) r.children = n;
		else if (1 < a) {
			for (var o = Array(a), s = 0; s < a; s++) o[s] = arguments[s + 2];
			r.children = o;
		}
		return D(e.type, i, r);
	}, e.createContext = function(e) {
		return e = {
			$$typeof: s,
			_currentValue: e,
			_currentValue2: e,
			_threadCount: 0,
			Provider: null,
			Consumer: null
		}, e.Provider = e, e.Consumer = {
			$$typeof: o,
			_context: e
		}, e;
	}, e.createElement = function(e, t, n) {
		var r, i = {}, a = null;
		if (t != null) for (r in t.key !== void 0 && (a = `` + t.key), t) E.call(t, r) && r !== `key` && r !== `__self` && r !== `__source` && (i[r] = t[r]);
		var o = arguments.length - 2;
		if (o === 1) i.children = n;
		else if (1 < o) {
			for (var s = Array(o), c = 0; c < o; c++) s[c] = arguments[c + 2];
			i.children = s;
		}
		if (e && e.defaultProps) for (r in o = e.defaultProps, o) i[r] === void 0 && (i[r] = o[r]);
		return D(e, a, i);
	}, e.createRef = function() {
		return { current: null };
	}, e.forwardRef = function(e) {
		return {
			$$typeof: c,
			render: e
		};
	}, e.isValidElement = O, e.lazy = function(e) {
		return {
			$$typeof: d,
			_payload: {
				_status: -1,
				_result: e
			},
			_init: ne
		};
	}, e.memo = function(e, t) {
		return {
			$$typeof: u,
			type: e,
			compare: t === void 0 ? null : t
		};
	}, e.startTransition = re, e.unstable_useCacheRefresh = function() {
		return T.H.useCacheRefresh();
	}, e.use = function(e) {
		return T.H.use(e);
	}, e.useActionState = function(e, t, n) {
		return T.H.useActionState(e, t, n);
	}, e.useCallback = function(e, t) {
		return T.H.useCallback(e, t);
	}, e.useContext = function(e) {
		return T.H.useContext(e);
	}, e.useDebugValue = function() {}, e.useDeferredValue = function(e, t) {
		return T.H.useDeferredValue(e, t);
	}, e.useEffect = function(e, t) {
		return T.H.useEffect(e, t);
	}, e.useEffectEvent = function(e) {
		return T.H.useEffectEvent(e);
	}, e.useId = function() {
		return T.H.useId();
	}, e.useImperativeHandle = function(e, t, n) {
		return T.H.useImperativeHandle(e, t, n);
	}, e.useInsertionEffect = function(e, t) {
		return T.H.useInsertionEffect(e, t);
	}, e.useLayoutEffect = function(e, t) {
		return T.H.useLayoutEffect(e, t);
	}, e.useMemo = function(e, t) {
		return T.H.useMemo(e, t);
	}, e.useOptimistic = function(e, t) {
		return T.H.useOptimistic(e, t);
	}, e.useReducer = function(e, t, n) {
		return T.H.useReducer(e, t, n);
	}, e.useRef = function(e) {
		return T.H.useRef(e);
	}, e.useState = function(e) {
		return T.H.useState(e);
	}, e.useSyncExternalStore = function(e, t, n) {
		return T.H.useSyncExternalStore(e, t, n);
	}, e.useTransition = function() {
		return T.H.useTransition();
	}, e.version = `19.3.1`;
}));
var i = e(((e, t) => {
	t.exports = r();
}));
var a = e(((e) => {
	var t = i();
	function n(e) {
		var t = `https://react.dev/errors/` + e;
		if (1 < arguments.length) {
			t += `?args[]=` + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += `&args[]=` + encodeURIComponent(arguments[n]);
		}
		return `Minified React error #` + e + `; visit ` + t + ` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`;
	}
	function r() {}
	var a = {
		d: {
			f: r,
			r: function() {
				throw Error(n(522));
			},
			D: r,
			C: r,
			L: r,
			m: r,
			X: r,
			S: r,
			M: r
		},
		p: 0,
		findDOMNode: null
	}, o = Symbol.for(`react.portal`), s = Symbol.for(`react.recoverable`), c = Symbol.for(`react.optimistic_key`);
	function l(e, t, n) {
		var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
		return {
			$$typeof: o,
			key: r == null ? null : r === c ? c : `` + r,
			children: e,
			containerInfo: t,
			implementation: n
		};
	}
	var u = t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
	function d(e, t) {
		if (e === `font`) return ``;
		if (typeof t == `string`) return t === `use-credentials` ? t : ``;
	}
	e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = a, e.browser = function(e) {
		return {
			$$typeof: s,
			_reason: e
		};
	}, e.createPortal = function(e, t) {
		var r = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
		if (!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11) throw Error(n(299));
		return l(e, t, null, r);
	}, e.flushSync = function(e) {
		var t = u.T, n = a.p;
		try {
			if (u.T = null, a.p = 2, e) return e();
		} finally {
			u.T = t, a.p = n, a.d.f();
		}
	}, e.preconnect = function(e, t) {
		typeof e == `string` && (t ? (t = t.crossOrigin, t = typeof t == `string` ? t === `use-credentials` ? t : `` : void 0) : t = null, a.d.C(e, t));
	}, e.prefetchDNS = function(e) {
		typeof e == `string` && a.d.D(e);
	}, e.preinit = function(e, t) {
		if (typeof e == `string` && t && typeof t.as == `string`) {
			var n = t.as, r = d(n, t.crossOrigin), i = typeof t.integrity == `string` ? t.integrity : void 0, o = typeof t.fetchPriority == `string` ? t.fetchPriority : void 0;
			n === `style` ? a.d.S(e, typeof t.precedence == `string` ? t.precedence : void 0, {
				crossOrigin: r,
				integrity: i,
				fetchPriority: o
			}) : n === `script` && a.d.X(e, {
				crossOrigin: r,
				integrity: i,
				fetchPriority: o,
				nonce: typeof t.nonce == `string` ? t.nonce : void 0
			});
		}
	}, e.preinitModule = function(e, t) {
		if (typeof e == `string`) {
			if (typeof t == `object` && t) {
				if (t.as == null || t.as === `script`) {
					var n = d(t.as, t.crossOrigin);
					a.d.M(e, {
						crossOrigin: n,
						integrity: typeof t.integrity == `string` ? t.integrity : void 0,
						nonce: typeof t.nonce == `string` ? t.nonce : void 0,
						fetchPriority: typeof t.fetchPriority == `string` ? t.fetchPriority : void 0
					});
				}
			} else t ?? a.d.M(e);
		}
	}, e.preload = function(e, t) {
		if (typeof e == `string` && typeof t == `object` && t && typeof t.as == `string`) {
			var n = t.as, r = d(n, t.crossOrigin);
			a.d.L(e, n, {
				crossOrigin: r,
				integrity: typeof t.integrity == `string` ? t.integrity : void 0,
				nonce: typeof t.nonce == `string` ? t.nonce : void 0,
				type: typeof t.type == `string` ? t.type : void 0,
				fetchPriority: typeof t.fetchPriority == `string` ? t.fetchPriority : void 0,
				referrerPolicy: typeof t.referrerPolicy == `string` ? t.referrerPolicy : void 0,
				imageSrcSet: typeof t.imageSrcSet == `string` ? t.imageSrcSet : void 0,
				imageSizes: typeof t.imageSizes == `string` ? t.imageSizes : void 0,
				media: typeof t.media == `string` ? t.media : void 0
			});
		}
	}, e.preloadModule = function(e, t) {
		if (typeof e == `string`) {
			if (t) {
				var n = d(t.as, t.crossOrigin);
				a.d.m(e, {
					as: typeof t.as == `string` && t.as !== `script` ? t.as : void 0,
					crossOrigin: n,
					integrity: typeof t.integrity == `string` ? t.integrity : void 0,
					nonce: typeof t.nonce == `string` ? t.nonce : void 0,
					fetchPriority: typeof t.fetchPriority == `string` ? t.fetchPriority : void 0
				});
			} else a.d.m(e);
		}
	}, e.requestFormReset = function(e) {
		a.d.r(e);
	}, e.unstable_batchedUpdates = function(e, t) {
		return e(t);
	}, e.useFormState = function(e, t, n) {
		return u.H.useFormState(e, t, n);
	}, e.useFormStatus = function() {
		return u.H.useHostTransitionStatus();
	}, e.version = `19.3.1`;
}));
var o = e(((e, t) => {
	function n() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < `u` && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == `function`) try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = a();
}));
var s = e(((e) => {
	var t = n(), r = i(), a = o();
	function s(e) {
		var t = `https://react.dev/errors/` + e;
		if (1 < arguments.length) {
			t += `?args[]=` + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += `&args[]=` + encodeURIComponent(arguments[n]);
		}
		return `Minified React error #` + e + `; visit ` + t + ` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`;
	}
	function c(e) {
		return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
	}
	function l(e) {
		for (var t = e, n = t; n && !n.alternate;) t = n, t.flags & 4098 && (e = t.return), n = t.return;
		for (; t.return;) t = t.return;
		return t.tag === 3 ? e : null;
	}
	function u(e) {
		if (e.tag === 13) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
		}
		return null;
	}
	function d(e) {
		if (e.tag === 31) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
		}
		return null;
	}
	function f(e) {
		if (l(e) !== e) throw Error(s(188));
	}
	function p(e) {
		var t = e.alternate;
		if (!t) {
			if (t = l(e), t === null) throw Error(s(188));
			return t === e ? e : null;
		}
		for (var n = e, r = t;;) {
			var i = n.return;
			if (i === null) break;
			var a = i.alternate;
			if (a === null) {
				if (r = i.return, r !== null) {
					n = r;
					continue;
				}
				break;
			}
			if (i.child === a.child) {
				for (a = i.child; a;) {
					if (a === n) return f(i), e;
					if (a === r) return f(i), t;
					a = a.sibling;
				}
				throw Error(s(188));
			}
			if (n.return !== r.return) n = i, r = a;
			else {
				for (var o = !1, c = i.child; c;) {
					if (c === n) {
						o = !0, n = i, r = a;
						break;
					}
					if (c === r) {
						o = !0, r = i, n = a;
						break;
					}
					c = c.sibling;
				}
				if (!o) {
					for (c = a.child; c;) {
						if (c === n) {
							o = !0, n = a, r = i;
							break;
						}
						if (c === r) {
							o = !0, r = a, n = i;
							break;
						}
						c = c.sibling;
					}
					if (!o) throw Error(s(189));
				}
			}
			if (n.alternate !== r) throw Error(s(190));
		}
		if (n.tag !== 3) throw Error(s(188));
		return n.stateNode.current === n ? e : t;
	}
	function m(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e;
		for (e = e.child; e !== null;) {
			if (t = m(e), t !== null) return t;
			e = e.sibling;
		}
		return null;
	}
	function h(e, t, n, r, i, a) {
		for (; e !== null;) {
			if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && n(e, r, i, a) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && h(e.child, t, n, r, i, a)) return !0;
			e = e.sibling;
		}
		return !1;
	}
	function g(e) {
		for (e = e.return; e !== null;) {
			if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
			e = e.return;
		}
		return null;
	}
	function _(e) {
		var t = !1;
		for (e = e.return; e !== null && (e.tag === 4 && (t = !0), e.tag !== 3 && e.tag !== 5 && e.tag !== 27);) e = e.return;
		return t;
	}
	function v(e) {
		var t = [null, null], n = g(e);
		return n === null || y(t, e, n.child, { foundSelf: !1 }), t;
	}
	function y(e, t, n, r) {
		for (; n !== null;) {
			if (n === t) r.foundSelf = !0;
			else if (n.tag === 5 || n.tag === 27 || n.tag === 6) {
				if (r.foundSelf) return e[1] = n, !0;
				e[0] = n;
			} else if ((n.tag !== 22 || n.memoizedState === null) && y(e, t, n.child, r)) return !0;
			n = n.sibling;
		}
		return !1;
	}
	function b(e) {
		switch (e.tag) {
			case 5:
			case 27:
			case 6: return e.stateNode;
			case 3: return e.stateNode.containerInfo;
			default: throw Error(s(559));
		}
	}
	var x = null, S = null;
	function C(e, t, n) {
		return e === n || e === t && (x = e, !0);
	}
	function w(e, t, n) {
		return e === n ? (S = e, !1) : e === t && (S !== null && (x = e), !0);
	}
	function T(e) {
		if (e === null) return null;
		do
			e = e === null ? null : e.return;
		while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
		return e || null;
	}
	function E(e, t, n) {
		for (var r = 0, i = e; i; i = n(i)) r++;
		i = 0;
		for (var a = t; a; a = n(a)) i++;
		for (; 0 < r - i;) e = n(e), r--;
		for (; 0 < i - r;) t = n(t), i--;
		for (; r--;) {
			if (e === t || t !== null && e === t.alternate) return e;
			e = n(e), t = n(t);
		}
		return null;
	}
	var D = Object.assign, ee = Symbol.for(`react.element`), O = Symbol.for(`react.transitional.element`), te = Symbol.for(`react.portal`), k = Symbol.for(`react.fragment`), A = Symbol.for(`react.strict_mode`), j = Symbol.for(`react.profiler`), M = Symbol.for(`react.consumer`), N = Symbol.for(`react.context`), ne = Symbol.for(`react.forward_ref`), P = Symbol.for(`react.suspense`), re = Symbol.for(`react.suspense_list`), ie = Symbol.for(`react.memo`), ae = Symbol.for(`react.lazy`), oe = Symbol.for(`react.activity`), se = Symbol.for(`react.legacy_hidden`), ce = Symbol.for(`react.memo_cache_sentinel`), le = Symbol.for(`react.view_transition`), ue = Symbol.for(`react.recoverable`), de = Symbol.iterator;
	function fe(e) {
		return typeof e != `object` || !e ? null : (e = de && e[de] || e[`@@iterator`], typeof e == `function` ? e : null);
	}
	var pe = Symbol.for(`react.client.reference`);
	function me(e) {
		if (e == null) return null;
		if (typeof e == `function`) return e.$$typeof === pe ? null : e.displayName || e.name || null;
		if (typeof e == `string`) return e;
		switch (e) {
			case k: return `Fragment`;
			case j: return `Profiler`;
			case A: return `StrictMode`;
			case P: return `Suspense`;
			case re: return `SuspenseList`;
			case oe: return `Activity`;
			case le: return `ViewTransition`;
		}
		if (typeof e == `object`) switch (e.$$typeof) {
			case te: return `Portal`;
			case N: return e.displayName || `Context`;
			case M: return (e._context.displayName || `Context`) + `.Consumer`;
			case ne:
				var t = e.render;
				return e = e.displayName, e ||= (e = t.displayName || t.name || ``, e === `` ? `ForwardRef` : `ForwardRef(` + e + `)`);
			case ie: return t = e.displayName || null, t === null ? me(e.type) || `Memo` : t;
			case ae:
				t = e._payload, e = e._init;
				try {
					return me(e(t));
				} catch {}
		}
		return null;
	}
	var he = Array.isArray, F = r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, I = a.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ge = {
		pending: !1,
		data: null,
		method: null,
		action: null
	}, _e = [], ve = -1;
	function ye(e) {
		return { current: e };
	}
	function be(e) {
		0 > ve || (e.current = _e[ve], _e[ve] = null, ve--);
	}
	function xe(e, t) {
		ve++, _e[ve] = e.current, e.current = t;
	}
	var Se = ye(null), Ce = ye(null), we = ye(null), Te = ye(null);
	function Ee(e, t) {
		switch (xe(we, t), xe(Ce, e), xe(Se, null), t.nodeType) {
			case 9:
			case 11:
				e = (e = t.documentElement) && (e = e.namespaceURI) ? up(e) : 0;
				break;
			default: if (e = t.tagName, t = t.namespaceURI) t = up(t), e = dp(t, e);
			else switch (e) {
				case `svg`:
					e = 1;
					break;
				case `math`:
					e = 2;
					break;
				default: e = 0;
			}
		}
		be(Se), xe(Se, e);
	}
	function De() {
		be(Se), be(Ce), be(we);
	}
	function Oe(e) {
		var t = e.memoizedState;
		t !== null && (sh._currentValue = t.memoizedState, xe(Te, e)), t = Se.current;
		var n = dp(t, e.type);
		t !== n && (xe(Ce, e), xe(Se, n));
	}
	function ke(e) {
		Ce.current === e && (be(Se), be(Ce)), Te.current === e && (be(Te), sh._currentValue = ge);
	}
	var Ae, je;
	function Me(e) {
		if (Ae === void 0) try {
			throw Error();
		} catch (e) {
			var t = e.stack.trim().match(/\n( *(at )?)/);
			Ae = t && t[1] || ``, je = -1 < e.stack.indexOf(`
    at`) ? ` (<anonymous>)` : -1 < e.stack.indexOf(`@`) ? `@unknown:0:0` : ``;
		}
		return `
` + Ae + e + je;
	}
	var Ne = !1;
	function Pe(e, t) {
		if (!e || Ne) return ``;
		Ne = !0;
		var n = Error.prepareStackTrace;
		Error.prepareStackTrace = void 0;
		try {
			var r = { DetermineComponentFrameRoot: function() {
				try {
					if (t) {
						var n = function() {
							throw Error();
						};
						if (Object.defineProperty(n.prototype, "props", { set: function() {
							throw Error();
						} }), typeof Reflect == `object` && Reflect.construct) {
							try {
								Reflect.construct(n, []);
							} catch (e) {
								var r = e;
							}
							Reflect.construct(e, [], n);
						} else {
							try {
								n.call();
							} catch (e) {
								r = e;
							}
							n = !1;
							try {
								var i = Object.getOwnPropertyDescriptor(e.prototype, `props`);
								Object.defineProperty(e.prototype, "props", {
									configurable: !0,
									set: function() {
										throw Error();
									}
								}), n = !0, new e();
							} finally {
								n && (i === void 0 ? delete e.prototype.props : Object.defineProperty(e.prototype, "props", i));
							}
						}
					} else {
						try {
							throw Error();
						} catch (e) {
							r = e;
						}
						(n = e()) && typeof n.catch == `function` && n.catch(function() {});
					}
				} catch (e) {
					if (e && r && typeof e.stack == `string`) return [e.stack, r.stack];
				}
				return [null, null];
			} };
			r.DetermineComponentFrameRoot.displayName = `DetermineComponentFrameRoot`;
			var i = Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot, `name`);
			i && i.configurable && Object.defineProperty(r.DetermineComponentFrameRoot, "name", { value: `DetermineComponentFrameRoot` });
			var a = r.DetermineComponentFrameRoot(), o = a[0], s = a[1];
			if (o && s) {
				var c = o.split(`
`), l = s.split(`
`);
				for (i = r = 0; r < c.length && !c[r].includes(`DetermineComponentFrameRoot`);) r++;
				for (; i < l.length && !l[i].includes(`DetermineComponentFrameRoot`);) i++;
				if (r === c.length || i === l.length) for (r = c.length - 1, i = l.length - 1; 1 <= r && 0 <= i && c[r] !== l[i];) i--;
				for (; 1 <= r && 0 <= i; r--, i--) if (c[r] !== l[i]) {
					if (r !== 1 || i !== 1) do
						if (r--, i--, 0 > i || c[r] !== l[i]) {
							var u = `
` + c[r].replace(` at new `, ` at `);
							return e.displayName && u.includes(`<anonymous>`) && (u = u.replace(`<anonymous>`, e.displayName)), u;
						}
					while (1 <= r && 0 <= i);
					break;
				}
			}
		} finally {
			Ne = !1, Error.prepareStackTrace = n;
		}
		return (n = e ? e.displayName || e.name : ``) ? Me(n) : ``;
	}
	function Fe(e, t) {
		switch (e.tag) {
			case 26:
			case 27:
			case 5: return Me(e.type);
			case 16: return Me(`Lazy`);
			case 13: return e.child !== t && t !== null ? Me(`Suspense Fallback`) : Me(`Suspense`);
			case 19: return Me(`SuspenseList`);
			case 0:
			case 15: return Pe(e.type, !1);
			case 11: return Pe(e.type.render, !1);
			case 1: return Pe(e.type, !0);
			case 31: return Me(`Activity`);
			case 30: return Me(`ViewTransition`);
			default: return ``;
		}
	}
	function Ie(e) {
		try {
			var t = ``, n = null;
			do
				t += Fe(e, n), n = e, e = e.return;
			while (e);
			return t;
		} catch (e) {
			return `
Error generating stack: ` + e.message + `
` + e.stack;
		}
	}
	var Le = Object.prototype.hasOwnProperty, Re = t.unstable_scheduleCallback, ze = t.unstable_cancelCallback, Be = t.unstable_shouldYield, Ve = t.unstable_requestPaint, He = t.unstable_now, Ue = t.unstable_getCurrentPriorityLevel, We = t.unstable_ImmediatePriority, Ge = t.unstable_UserBlockingPriority, Ke = t.unstable_NormalPriority, qe = t.unstable_LowPriority, Je = t.unstable_IdlePriority, Ye = t.log, Xe = t.unstable_setDisableYieldValue, Ze = null, L = null;
	function Qe(e) {
		if (typeof Ye == `function` && Xe(e), L && typeof L.setStrictMode == `function`) try {
			L.setStrictMode(Ze, e);
		} catch {}
	}
	var $e = Math.clz32 ? Math.clz32 : nt, et = Math.log, tt = Math.LN2;
	function nt(e) {
		return e >>>= 0, e === 0 ? 32 : 31 - (et(e) / tt | 0) | 0;
	}
	var rt = 256, it = 262144, at = 4194304;
	function ot(e) {
		var t = e & 42;
		if (t !== 0) return t;
		switch (e & -e) {
			case 1: return 1;
			case 2: return 2;
			case 4: return 4;
			case 8: return 8;
			case 16: return 16;
			case 32: return 32;
			case 64: return 64;
			case 128: return 128;
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072: return e & -e;
			case 262144:
			case 524288:
			case 1048576:
			case 2097152: return e & 3932160;
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432: return e & 62914560;
			case 67108864: return 67108864;
			case 0x8000000: return 0x8000000;
			case 268435456: return 268435456;
			case 536870912: return 536870912;
			case 0x40000000: return 0;
			default: return e;
		}
	}
	function st(e, t, n) {
		var r = e.pendingLanes;
		if (r === 0) return 0;
		var i = 0, a = e.suspendedLanes, o = e.pingedLanes;
		e = e.warmLanes;
		var s = r & 0x7ffffff;
		return s === 0 ? (s = r & ~a, s === 0 ? o === 0 ? n || (n = r & ~e, n !== 0 && (i = ot(n))) : i = ot(o) : i = ot(s)) : (r = s & ~a, r === 0 ? (o &= s, o === 0 ? n || (n = s & ~e, n !== 0 && (i = ot(n))) : i = ot(o)) : i = ot(r)), i === 0 ? 0 : t !== 0 && t !== i && (t & a) === 0 && (a = i & -i, n = t & -t, a >= n || a === 32 && n & 4194048) ? t : i;
	}
	function ct(e, t) {
		return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
	}
	function lt(e, t) {
		t & 8 && (t |= t & 32);
		var n = e.entangledLanes;
		if (n !== 0) for (e = e.entanglements, n &= t; 0 < n;) {
			var r = 31 - $e(n), i = 1 << r;
			t |= e[r], n &= ~i;
		}
		return t;
	}
	function ut(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 4:
			case 8:
			case 64: return t + 250;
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
			case 2097152: return t + 5e3;
			default: return -1;
		}
	}
	function dt() {
		var e = at;
		return at <<= 1, !(at & 62914560) && (at = 4194304), e;
	}
	function ft(e) {
		for (var t = [], n = 0; 31 > n; n++) t.push(e);
		return t;
	}
	function pt(e, t) {
		e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
	}
	function mt(e, t, n, r, i, a) {
		var o = e.pendingLanes;
		e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
		var s = e.entanglements, c = e.expirationTimes, l = e.hiddenUpdates;
		for (n = o & ~n; 0 < n;) {
			var u = 31 - $e(n), d = 1 << u;
			s[u] = 0, c[u] = -1;
			var f = l[u];
			if (f !== null) for (l[u] = null, u = 0; u < f.length; u++) {
				var p = f[u];
				p !== null && (p.lane &= -536870913);
			}
			n &= ~d;
		}
		r !== 0 && ht(e, r, 0), a !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= a & ~(o & ~t));
	}
	function ht(e, t, n) {
		e.pendingLanes |= t, e.suspendedLanes &= ~t;
		var r = 31 - $e(t);
		e.entangledLanes |= t, e.entanglements[r] = e.entanglements[r] | 0x40000000 | n & 261930;
	}
	function gt(e, t) {
		var n = e.entangledLanes |= t;
		for (e = e.entanglements; n;) {
			var r = 31 - $e(n), i = 1 << r;
			i & t | e[r] & t && (e[r] |= t), n &= ~i;
		}
	}
	function _t(e, t) {
		var n = t & -t;
		return n = n & 42 ? 1 : vt(n), (n & (e.suspendedLanes | t)) === 0 ? n : 0;
	}
	function vt(e) {
		switch (e) {
			case 2:
				e = 1;
				break;
			case 8:
				e = 4;
				break;
			case 32:
				e = 16;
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
				e = 128;
				break;
			case 268435456:
				e = 0x8000000;
				break;
			default: e = 0;
		}
		return e;
	}
	function yt(e) {
		return e &= -e, 2 < e ? 8 < e ? e & 0x7ffffff ? 32 : 268435456 : 8 : 2;
	}
	function bt() {
		var e = I.p;
		return e === 0 ? (e = window.event, e === void 0 ? 32 : Ch(e.type)) : e;
	}
	function xt(e, t) {
		var n = I.p;
		try {
			return I.p = e, t();
		} finally {
			I.p = n;
		}
	}
	var St = Math.random().toString(36).slice(2), Ct = `__reactFiber$` + St, wt = `__reactProps$` + St, Tt = `__reactContainer$` + St, Et = `__reactEvents$` + St, Dt = `__reactListeners$` + St, Ot = `__reactHandles$` + St, kt = `__reactResources$` + St, At = `__reactMarker$` + St, jt = `__reactLoad$` + St;
	function Mt(e) {
		delete e[Ct], delete e[wt], delete e[Dt], delete e[Ot];
	}
	function Nt(e) {
		var t;
		if (t = e[Ct]) return t;
		for (var n = e.parentNode; n;) {
			if (t = n[Tt] || n[Ct]) {
				if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = fm(e); e !== null;) {
					if (n = e[Ct]) return n;
					e = fm(e);
				}
				return t;
			}
			e = n, n = e.parentNode;
		}
		return null;
	}
	function Pt(e) {
		if (e = e[Ct] || e[Tt]) {
			var t = e.tag;
			if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3) return e;
		}
		return null;
	}
	function Ft(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
		throw Error(s(33));
	}
	function It(e) {
		var t = e[kt];
		return t ||= e[kt] = {
			hoistableStyles: /* @__PURE__ */ new Map(),
			hoistableScripts: /* @__PURE__ */ new Map()
		};
	}
	function Lt(e) {
		e[At] = !0;
	}
	function Rt(e) {
		e[jt] = void 0;
	}
	var zt = /* @__PURE__ */ new Set(), Bt = {};
	function Vt(e, t) {
		Ht(e, t), Ht(e + `Capture`, t);
	}
	function Ht(e, t) {
		for (Bt[e] = t, e = 0; e < t.length; e++) zt.add(t[e]);
	}
	var Ut = RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`), Wt = {}, Gt = {};
	function Kt(e) {
		return Le.call(Gt, e) ? !0 : Le.call(Wt, e) ? !1 : Ut.test(e) ? Gt[e] = !0 : (Wt[e] = !0, !1);
	}
	var R = !1;
	function qt() {
		var e = R;
		return R = !1, e;
	}
	function Jt(e, t, n) {
		if (Kt(t)) {
			if (n === null) e.removeAttribute(t);
			else {
				switch (typeof n) {
					case `undefined`:
					case `function`:
					case `symbol`:
						e.removeAttribute(t);
						return;
					case `boolean`:
						var r = t.toLowerCase().slice(0, 5);
						if (r !== `data-` && r !== `aria-`) {
							e.removeAttribute(t);
							return;
						}
				}
				e.setAttribute(t, n);
			}
		}
	}
	function Yt(e, t, n) {
		if (n === null) e.removeAttribute(t);
		else {
			switch (typeof n) {
				case `undefined`:
				case `function`:
				case `symbol`:
				case `boolean`:
					e.removeAttribute(t);
					return;
			}
			e.setAttribute(t, n);
		}
	}
	function Xt(e, t, n, r) {
		if (r === null) e.removeAttribute(n);
		else {
			switch (typeof r) {
				case `undefined`:
				case `function`:
				case `symbol`:
				case `boolean`:
					e.removeAttribute(n);
					return;
			}
			e.setAttributeNS(t, n, r);
		}
	}
	function Zt(e) {
		switch (typeof e) {
			case `bigint`:
			case `boolean`:
			case `number`:
			case `string`:
			case `undefined`:
			case `object`: return e;
			default: return ``;
		}
	}
	function Qt(e) {
		var t = e.type;
		return (e = e.nodeName) && e.toLowerCase() === `input` && (t === `checkbox` || t === `radio`);
	}
	function $t(e, t, n) {
		var r = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
		if (!e.hasOwnProperty(t) && r !== void 0 && typeof r.get == `function` && typeof r.set == `function`) {
			var i = r.get, a = r.set;
			return Object.defineProperty(e, t, {
				configurable: !0,
				get: function() {
					return i.call(this);
				},
				set: function(e) {
					n = `` + e, a.call(this, e);
				}
			}), Object.defineProperty(e, t, { enumerable: r.enumerable }), {
				getValue: function() {
					return n;
				},
				setValue: function(e) {
					n = `` + e;
				},
				stopTracking: function() {
					e._valueTracker = null, delete e[t];
				}
			};
		}
	}
	function en(e) {
		if (!e._valueTracker) {
			var t = Qt(e) ? `checked` : `value`;
			e._valueTracker = $t(e, t, `` + e[t]);
		}
	}
	function tn(e) {
		if (!e) return !1;
		var t = e._valueTracker;
		if (!t) return !0;
		var n = t.getValue(), r = ``;
		return e && (r = Qt(e) ? e.checked ? `true` : `false` : e.value), e = r, e !== n && (t.setValue(e), !0);
	}
	var nn = /[\n"\\]/g;
	function rn(e) {
		return e.replace(nn, function(e) {
			return `\\` + e.charCodeAt(0).toString(16) + ` `;
		});
	}
	function an(e, t, n, r, i, a, o, s) {
		e.name = ``, o != null && typeof o != `function` && typeof o != `symbol` && typeof o != `boolean` ? e.type = o : e.removeAttribute(`type`), t == null ? o !== `submit` && o !== `reset` || e.removeAttribute(`value`) : o === `number` ? (t === 0 && e.value === `` || e.value != t) && (e.value = `` + Zt(t)) : e.value !== `` + Zt(t) && (e.value = `` + Zt(t)), t == null ? n == null ? r != null && e.removeAttribute(`value`) : sn(e, Zt(n)) : o === `number` && e.value == t ? sn(e, Zt(e.value)) : sn(e, Zt(t)), i == null && a != null && (e.defaultChecked = !!a), i != null && (e.checked = i && typeof i != `function` && typeof i != `symbol`), s != null && typeof s != `function` && typeof s != `symbol` && typeof s != `boolean` ? e.name = `` + Zt(s) : e.removeAttribute(`name`);
	}
	function on(e, t, n, r, i, a, o, s) {
		if (a != null && typeof a != `function` && typeof a != `symbol` && typeof a != `boolean` && (e.type = a), t != null || n != null) {
			if (!(a !== `submit` && a !== `reset` || t != null)) {
				en(e);
				return;
			}
			n = n == null ? `` : `` + Zt(n), t = t == null ? n : `` + Zt(t), s || t === e.value || (e.value = t), e.defaultValue = t;
		}
		r ??= i, r = typeof r != `function` && typeof r != `symbol` && !!r, e.checked = s ? e.checked : !!r, e.defaultChecked = !!r, o != null && typeof o != `function` && typeof o != `symbol` && typeof o != `boolean` && (e.name = o), en(e);
	}
	function sn(e, t) {
		e.defaultValue !== `` + t && (e.defaultValue = `` + t);
	}
	function cn(e, t, n, r) {
		if (e = e.options, t) {
			t = {};
			for (var i = 0; i < n.length; i++) t[`$` + n[i]] = !0;
			for (n = 0; n < e.length; n++) i = t.hasOwnProperty(`$` + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0);
		} else {
			for (n = `` + Zt(n), t = null, i = 0; i < e.length; i++) {
				if (e[i].value === n) {
					e[i].selected = !0, r && (e[i].defaultSelected = !0);
					return;
				}
				t !== null || e[i].disabled || (t = e[i]);
			}
			t !== null && (t.selected = !0);
		}
	}
	function ln(e, t, n) {
		t != null && (t = `` + Zt(t), t !== e.value && (e.value = t), n == null) ? e.defaultValue !== t && (e.defaultValue = t) : e.defaultValue = n == null ? `` : `` + Zt(n);
	}
	function un(e, t, n, r) {
		if (t == null) {
			if (r != null) {
				if (n != null) throw Error(s(92));
				if (he(r)) {
					if (1 < r.length) throw Error(s(93));
					r = r[0];
				}
				n = r;
			}
			n ??= ``, t = n;
		}
		n = Zt(t), e.defaultValue = n, r = e.textContent, r === n && r !== `` && r !== null && (e.value = r), en(e);
	}
	function dn(e, t) {
		if (t) {
			var n = e.firstChild;
			if (n && n === e.lastChild && n.nodeType === 3) {
				n.nodeValue = t;
				return;
			}
		}
		e.textContent = t;
	}
	var fn = new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));
	function pn(e, t, n) {
		var r = t.indexOf(`--`) === 0;
		n == null || typeof n == `boolean` || n === `` ? r ? e.setProperty(t, ``) : t === `float` ? e.cssFloat = `` : e[t] = `` : r ? e.setProperty(t, n) : typeof n != `number` || n === 0 || fn.has(t) ? t === `float` ? e.cssFloat = n : e[t] = (`` + n).trim() : e[t] = n + `px`;
	}
	function mn(e, t, n) {
		if (t != null && typeof t != `object`) throw Error(s(62));
		if (e = e.style, n != null) {
			for (var r in n) !n.hasOwnProperty(r) || t != null && t.hasOwnProperty(r) || (r.indexOf(`--`) === 0 ? e.setProperty(r, ``) : r === `float` ? e.cssFloat = `` : e[r] = ``, R = !0);
			for (var i in t) r = t[i], t.hasOwnProperty(i) && n[i] !== r && (pn(e, i, r), R = !0);
		} else for (var a in t) t.hasOwnProperty(a) && pn(e, a, t[a]);
	}
	function hn(e) {
		if (e.indexOf(`-`) === -1) return !1;
		switch (e) {
			case `annotation-xml`:
			case `color-profile`:
			case `font-face`:
			case `font-face-src`:
			case `font-face-uri`:
			case `font-face-format`:
			case `font-face-name`:
			case `missing-glyph`: return !1;
			default: return !0;
		}
	}
	var gn = /* @__PURE__ */ new Map([
		[`acceptCharset`, `accept-charset`],
		[`htmlFor`, `for`],
		[`httpEquiv`, `http-equiv`],
		[`crossOrigin`, `crossorigin`],
		[`accentHeight`, `accent-height`],
		[`alignmentBaseline`, `alignment-baseline`],
		[`arabicForm`, `arabic-form`],
		[`baselineShift`, `baseline-shift`],
		[`capHeight`, `cap-height`],
		[`clipPath`, `clip-path`],
		[`clipRule`, `clip-rule`],
		[`colorInterpolation`, `color-interpolation`],
		[`colorInterpolationFilters`, `color-interpolation-filters`],
		[`colorProfile`, `color-profile`],
		[`colorRendering`, `color-rendering`],
		[`dominantBaseline`, `dominant-baseline`],
		[`enableBackground`, `enable-background`],
		[`fillOpacity`, `fill-opacity`],
		[`fillRule`, `fill-rule`],
		[`floodColor`, `flood-color`],
		[`floodOpacity`, `flood-opacity`],
		[`fontFamily`, `font-family`],
		[`fontSize`, `font-size`],
		[`fontSizeAdjust`, `font-size-adjust`],
		[`fontStretch`, `font-stretch`],
		[`fontStyle`, `font-style`],
		[`fontVariant`, `font-variant`],
		[`fontWeight`, `font-weight`],
		[`glyphName`, `glyph-name`],
		[`glyphOrientationHorizontal`, `glyph-orientation-horizontal`],
		[`glyphOrientationVertical`, `glyph-orientation-vertical`],
		[`horizAdvX`, `horiz-adv-x`],
		[`horizOriginX`, `horiz-origin-x`],
		[`imageRendering`, `image-rendering`],
		[`letterSpacing`, `letter-spacing`],
		[`lightingColor`, `lighting-color`],
		[`markerEnd`, `marker-end`],
		[`markerMid`, `marker-mid`],
		[`markerStart`, `marker-start`],
		[`maskType`, `mask-type`],
		[`overlinePosition`, `overline-position`],
		[`overlineThickness`, `overline-thickness`],
		[`paintOrder`, `paint-order`],
		[`panose-1`, `panose-1`],
		[`pointerEvents`, `pointer-events`],
		[`renderingIntent`, `rendering-intent`],
		[`shapeRendering`, `shape-rendering`],
		[`stopColor`, `stop-color`],
		[`stopOpacity`, `stop-opacity`],
		[`strikethroughPosition`, `strikethrough-position`],
		[`strikethroughThickness`, `strikethrough-thickness`],
		[`strokeDasharray`, `stroke-dasharray`],
		[`strokeDashoffset`, `stroke-dashoffset`],
		[`strokeLinecap`, `stroke-linecap`],
		[`strokeLinejoin`, `stroke-linejoin`],
		[`strokeMiterlimit`, `stroke-miterlimit`],
		[`strokeOpacity`, `stroke-opacity`],
		[`strokeWidth`, `stroke-width`],
		[`textAnchor`, `text-anchor`],
		[`textDecoration`, `text-decoration`],
		[`textRendering`, `text-rendering`],
		[`transformOrigin`, `transform-origin`],
		[`underlinePosition`, `underline-position`],
		[`underlineThickness`, `underline-thickness`],
		[`unicodeBidi`, `unicode-bidi`],
		[`unicodeRange`, `unicode-range`],
		[`unitsPerEm`, `units-per-em`],
		[`vAlphabetic`, `v-alphabetic`],
		[`vHanging`, `v-hanging`],
		[`vIdeographic`, `v-ideographic`],
		[`vMathematical`, `v-mathematical`],
		[`vectorEffect`, `vector-effect`],
		[`vertAdvY`, `vert-adv-y`],
		[`vertOriginX`, `vert-origin-x`],
		[`vertOriginY`, `vert-origin-y`],
		[`wordSpacing`, `word-spacing`],
		[`writingMode`, `writing-mode`],
		[`xmlnsXlink`, `xmlns:xlink`],
		[`xHeight`, `x-height`]
	]), _n = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
	function vn(e) {
		return _n.test(`` + e) ? `javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')` : e;
	}
	function yn() {}
	var bn = null;
	function xn(e) {
		return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
	}
	var Sn = null, Cn = null;
	function z(e) {
		var t = Pt(e);
		if (t && (e = t.stateNode)) {
			var n = e[wt] || null;
			switch (e = t.stateNode, t.type) {
				case `input`:
					if (an(e, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name), t = n.name, n.type === `radio` && t != null) {
						for (n = e; n.parentNode;) n = n.parentNode;
						for (n = n.querySelectorAll(`input[name="` + rn(`` + t) + `"][type="radio"]`), t = 0; t < n.length; t++) {
							var r = n[t];
							if (r !== e && r.form === e.form) {
								var i = r[wt] || null;
								if (!i) throw Error(s(90));
								an(r, i.value, i.defaultValue, i.defaultValue, i.checked, i.defaultChecked, i.type, i.name);
							}
						}
						for (t = 0; t < n.length; t++) r = n[t], r.form === e.form && tn(r);
					}
					break;
				case `textarea`:
					ln(e, n.value, n.defaultValue);
					break;
				case `select`: t = n.value, t != null && cn(e, !!n.multiple, t, !1);
			}
		}
	}
	var wn = !1;
	function Tn(e, t, n) {
		if (wn) return e(t, n);
		wn = !0;
		try {
			return e(t);
		} finally {
			if (wn = !1, (Sn !== null || Cn !== null) && (Ld(), Sn && (t = Sn, e = Cn, Cn = Sn = null, z(t), e))) for (t = 0; t < e.length; t++) z(e[t]);
		}
	}
	function En(e, t) {
		var n = e.stateNode;
		if (n === null) return null;
		var r = n[wt] || null;
		if (r === null) return null;
		switch (n = r[t], t) {
			case `onClick`:
			case `onClickCapture`:
			case `onDoubleClick`:
			case `onDoubleClickCapture`:
			case `onMouseDown`:
			case `onMouseDownCapture`:
			case `onMouseMove`:
			case `onMouseMoveCapture`:
			case `onMouseUp`:
			case `onMouseUpCapture`:
			case `onMouseEnter`:
				(r = !r.disabled) || (e = e.type, r = e !== `button` && e !== `input` && e !== `select` && e !== `textarea`), e = !r;
				break;
			default: e = !1;
		}
		if (e) return null;
		if (n && typeof n != `function`) throw Error(s(231, t, typeof n));
		return n;
	}
	var Dn = typeof window < `u` && window.document !== void 0 && window.document.createElement !== void 0, On = !1;
	if (Dn) try {
		var kn = {};
		Object.defineProperty(kn, "passive", { get: function() {
			On = !0;
		} }), window.addEventListener(`test`, kn, kn), window.removeEventListener(`test`, kn, kn);
	} catch {
		On = !1;
	}
	var An = null, jn = null, Mn = null;
	function Nn() {
		if (Mn) return Mn;
		var e, t = jn, n = t.length, r, i = `value` in An ? An.value : An.textContent, a = i.length;
		for (e = 0; e < n && t[e] === i[e]; e++);
		var o = n - e;
		for (r = 1; r <= o && t[n - r] === i[a - r]; r++);
		return Mn = i.slice(e, 1 < r ? 1 - r : void 0);
	}
	function Pn(e) {
		var t = e.keyCode;
		return `charCode` in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
	}
	function Fn() {
		return !0;
	}
	function In() {
		return !1;
	}
	function Ln(e) {
		function t(t, n, r, i, a) {
			for (var o in this._reactName = t, this._targetInst = r, this.type = n, this.nativeEvent = i, this.target = a, this.currentTarget = null, e) e.hasOwnProperty(o) && (t = e[o], this[o] = t ? t(i) : i[o]);
			return this.isDefaultPrevented = (i.defaultPrevented == null ? !1 === i.returnValue : i.defaultPrevented) ? Fn : In, this.isPropagationStopped = In, this;
		}
		return D(t.prototype, {
			preventDefault: function() {
				this.defaultPrevented = !0;
				var e = this.nativeEvent;
				e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != `unknown` && (e.returnValue = !1), this.isDefaultPrevented = Fn);
			},
			stopPropagation: function() {
				var e = this.nativeEvent;
				e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != `unknown` && (e.cancelBubble = !0), this.isPropagationStopped = Fn);
			},
			persist: function() {},
			isPersistent: Fn
		}), t;
	}
	var Rn = {
		eventPhase: 0,
		bubbles: 0,
		cancelable: 0,
		timeStamp: function(e) {
			return e.timeStamp || Date.now();
		},
		defaultPrevented: 0,
		isTrusted: 0
	}, zn = Ln(Rn), Bn = D({}, Rn, {
		view: 0,
		detail: 0
	}), Vn = Ln(Bn), Hn, Un, Wn, Gn = D({}, Bn, {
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
		getModifierState: nr,
		button: 0,
		buttons: 0,
		relatedTarget: function(e) {
			return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
		},
		movementX: function(e) {
			return `movementX` in e ? e.movementX : (e !== Wn && (Wn && e.type === `mousemove` ? (Hn = e.screenX - Wn.screenX, Un = e.screenY - Wn.screenY) : Un = Hn = 0, Wn = e), Hn);
		},
		movementY: function(e) {
			return `movementY` in e ? e.movementY : Un;
		}
	}), Kn = Ln(Gn), qn = Ln(D({}, Gn, { dataTransfer: 0 })), Jn = Ln(D({}, Bn, { relatedTarget: 0 })), Yn = Ln(D({}, Rn, {
		animationName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), Xn = Ln(D({}, Rn, { clipboardData: function(e) {
		return `clipboardData` in e ? e.clipboardData : window.clipboardData;
	} })), Zn = Ln(D({}, Rn, { data: 0 })), Qn = {
		Esc: `Escape`,
		Spacebar: ` `,
		Left: `ArrowLeft`,
		Up: `ArrowUp`,
		Right: `ArrowRight`,
		Down: `ArrowDown`,
		Del: `Delete`,
		Win: `OS`,
		Menu: `ContextMenu`,
		Apps: `ContextMenu`,
		Scroll: `ScrollLock`,
		MozPrintableKey: `Unidentified`
	}, $n = {
		8: `Backspace`,
		9: `Tab`,
		12: `Clear`,
		13: `Enter`,
		16: `Shift`,
		17: `Control`,
		18: `Alt`,
		19: `Pause`,
		20: `CapsLock`,
		27: `Escape`,
		32: ` `,
		33: `PageUp`,
		34: `PageDown`,
		35: `End`,
		36: `Home`,
		37: `ArrowLeft`,
		38: `ArrowUp`,
		39: `ArrowRight`,
		40: `ArrowDown`,
		45: `Insert`,
		46: `Delete`,
		112: `F1`,
		113: `F2`,
		114: `F3`,
		115: `F4`,
		116: `F5`,
		117: `F6`,
		118: `F7`,
		119: `F8`,
		120: `F9`,
		121: `F10`,
		122: `F11`,
		123: `F12`,
		144: `NumLock`,
		145: `ScrollLock`,
		224: `Meta`
	}, er = {
		Alt: `altKey`,
		Control: `ctrlKey`,
		Meta: `metaKey`,
		Shift: `shiftKey`
	};
	function tr(e) {
		var t = this.nativeEvent;
		return t.getModifierState ? t.getModifierState(e) : (e = er[e]) ? !!t[e] : !1;
	}
	function nr() {
		return tr;
	}
	var rr = Ln(D({}, Bn, {
		key: function(e) {
			if (e.key) {
				var t = Qn[e.key] || e.key;
				if (t !== `Unidentified`) return t;
			}
			return e.type === `keypress` ? (e = Pn(e), e === 13 ? `Enter` : String.fromCharCode(e)) : e.type === `keydown` || e.type === `keyup` ? $n[e.keyCode] || `Unidentified` : ``;
		},
		code: 0,
		location: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		repeat: 0,
		locale: 0,
		getModifierState: nr,
		charCode: function(e) {
			return e.type === `keypress` ? Pn(e) : 0;
		},
		keyCode: function(e) {
			return e.type === `keydown` || e.type === `keyup` ? e.keyCode : 0;
		},
		which: function(e) {
			return e.type === `keypress` ? Pn(e) : e.type === `keydown` || e.type === `keyup` ? e.keyCode : 0;
		}
	})), ir = Ln(D({}, Gn, {
		pointerId: 0,
		width: 0,
		height: 0,
		pressure: 0,
		tangentialPressure: 0,
		tiltX: 0,
		tiltY: 0,
		twist: 0,
		pointerType: 0,
		isPrimary: 0
	})), ar = Ln(D({}, Rn, { submitter: 0 })), or = Ln(D({}, Bn, {
		touches: 0,
		targetTouches: 0,
		changedTouches: 0,
		altKey: 0,
		metaKey: 0,
		ctrlKey: 0,
		shiftKey: 0,
		getModifierState: nr
	})), sr = Ln(D({}, Rn, {
		propertyName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), cr = Ln(D({}, Gn, {
		deltaX: function(e) {
			return `deltaX` in e ? e.deltaX : `wheelDeltaX` in e ? -e.wheelDeltaX : 0;
		},
		deltaY: function(e) {
			return `deltaY` in e ? e.deltaY : `wheelDeltaY` in e ? -e.wheelDeltaY : `wheelDelta` in e ? -e.wheelDelta : 0;
		},
		deltaZ: 0,
		deltaMode: 0
	})), lr = Ln(D({}, Rn, {
		newState: 0,
		oldState: 0,
		source: 0
	})), ur = [
		9,
		13,
		27,
		32
	], dr = Dn && `CompositionEvent` in window, fr = null;
	Dn && `documentMode` in document && (fr = document.documentMode);
	var pr = Dn && `TextEvent` in window && !fr, mr = Dn && (!dr || fr && 8 < fr && 11 >= fr), hr = ` `, gr = !1;
	function _r(e, t) {
		switch (e) {
			case `keyup`: return ur.indexOf(t.keyCode) !== -1;
			case `keydown`: return t.keyCode !== 229;
			case `keypress`:
			case `mousedown`:
			case `focusout`: return !0;
			default: return !1;
		}
	}
	function vr(e) {
		return e = e.detail, typeof e == `object` && `data` in e ? e.data : null;
	}
	var yr = !1;
	function br(e, t) {
		switch (e) {
			case `compositionend`: return vr(t);
			case `keypress`: return t.which === 32 ? (gr = !0, hr) : null;
			case `textInput`: return e = t.data, e === hr && gr ? null : e;
			default: return null;
		}
	}
	function xr(e, t) {
		if (yr) return e === `compositionend` || !dr && _r(e, t) ? (e = Nn(), Mn = jn = An = null, yr = !1, e) : null;
		switch (e) {
			case `paste`: return null;
			case `keypress`:
				if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
					if (t.char && 1 < t.char.length) return t.char;
					if (t.which) return String.fromCharCode(t.which);
				}
				return null;
			case `compositionend`: return mr && t.locale !== `ko` ? null : t.data;
			default: return null;
		}
	}
	var Sr = {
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
		week: !0
	};
	function Cr(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t === `input` ? !!Sr[e.type] : t === `textarea`;
	}
	function wr(e, t, n, r) {
		Sn ? Cn ? Cn.push(r) : Cn = [r] : Sn = r, t = qf(t, `onChange`), 0 < t.length && (n = new zn(`onChange`, `change`, null, n, r), e.push({
			event: n,
			listeners: t
		}));
	}
	var Tr = null, Er = null;
	function Dr(e) {
		Bf(e, 0);
	}
	function Or(e) {
		if (tn(Ft(e))) return e;
	}
	function kr(e, t) {
		if (e === `change`) return t;
	}
	var Ar = !1;
	if (Dn) {
		var jr;
		if (Dn) {
			var Mr = `oninput` in document;
			if (!Mr) {
				var Nr = document.createElement(`div`);
				Nr.setAttribute(`oninput`, `return;`), Mr = typeof Nr.oninput == `function`;
			}
			jr = Mr;
		} else jr = !1;
		Ar = jr && (!document.documentMode || 9 < document.documentMode);
	}
	function Pr() {
		Tr && (Tr.detachEvent(`onpropertychange`, Fr), Er = Tr = null);
	}
	function Fr(e) {
		if (e.propertyName === `value` && Or(Er)) {
			var t = [];
			wr(t, Er, e, xn(e)), Tn(Dr, t);
		}
	}
	function Ir(e, t, n) {
		e === `focusin` ? (Pr(), Tr = t, Er = n, Tr.attachEvent(`onpropertychange`, Fr)) : e === `focusout` && Pr();
	}
	function Lr(e) {
		if (e === `selectionchange` || e === `keyup` || e === `keydown`) return Or(Er);
	}
	function Rr(e, t) {
		if (e === `click`) return Or(t);
	}
	function zr(e, t) {
		if (e === `input` || e === `change`) return Or(t);
	}
	function Br(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	}
	var Vr = typeof Object.is == `function` ? Object.is : Br;
	function Hr(e, t) {
		if (Vr(e, t)) return !0;
		if (typeof e != `object` || !e || typeof t != `object` || !t) return !1;
		var n = Object.keys(e), r = Object.keys(t);
		if (n.length !== r.length) return !1;
		for (r = 0; r < n.length; r++) {
			var i = n[r];
			if (!Le.call(t, i) || !Vr(e[i], t[i])) return !1;
		}
		return !0;
	}
	function Ur(e) {
		if (e ||= typeof document < `u` ? document : void 0, e === void 0) return null;
		try {
			return e.activeElement || e.body;
		} catch {
			return e.body;
		}
	}
	function Wr(e) {
		for (; e && e.firstChild;) e = e.firstChild;
		return e;
	}
	function Gr(e, t) {
		var n = Wr(e);
		e = 0;
		for (var r; n;) {
			if (n.nodeType === 3) {
				if (r = e + n.textContent.length, e <= t && r >= t) return {
					node: n,
					offset: t - e
				};
				e = r;
			}
			e: {
				for (; n;) {
					if (n.nextSibling) {
						n = n.nextSibling;
						break e;
					}
					n = n.parentNode;
				}
				n = void 0;
			}
			n = Wr(n);
		}
	}
	function Kr(e, t) {
		return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Kr(e, t.parentNode) : `contains` in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
	}
	function qr(e) {
		e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
		for (var t = Ur(e.document); t instanceof e.HTMLIFrameElement;) {
			try {
				var n = typeof t.contentWindow.location.href == `string`;
			} catch {
				n = !1;
			}
			if (n) e = t.contentWindow;
			else break;
			t = Ur(e.document);
		}
		return t;
	}
	function Jr(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t && (t === `input` && (e.type === `text` || e.type === `search` || e.type === `tel` || e.type === `url` || e.type === `password`) || t === `textarea` || e.contentEditable === `true`);
	}
	var Yr = Dn && `documentMode` in document && 11 >= document.documentMode, Xr = null, Zr = null, Qr = null, $r = !1;
	function ei(e, t, n) {
		var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
		$r || Xr == null || Xr !== Ur(r) || (r = Xr, `selectionStart` in r && Jr(r) ? r = {
			start: r.selectionStart,
			end: r.selectionEnd
		} : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
			anchorNode: r.anchorNode,
			anchorOffset: r.anchorOffset,
			focusNode: r.focusNode,
			focusOffset: r.focusOffset
		}), Qr && Hr(Qr, r) || (Qr = r, r = qf(Zr, `onSelect`), 0 < r.length && (t = new zn(`onSelect`, `select`, null, t, n), e.push({
			event: t,
			listeners: r
		}), t.target = Xr)));
	}
	function ti(e, t) {
		var n = {};
		return n[e.toLowerCase()] = t.toLowerCase(), n[`Webkit` + e] = `webkit` + t, n[`Moz` + e] = `moz` + t, n;
	}
	var ni = {
		animationend: ti(`Animation`, `AnimationEnd`),
		animationiteration: ti(`Animation`, `AnimationIteration`),
		animationstart: ti(`Animation`, `AnimationStart`),
		transitionrun: ti(`Transition`, `TransitionRun`),
		transitionstart: ti(`Transition`, `TransitionStart`),
		transitioncancel: ti(`Transition`, `TransitionCancel`),
		transitionend: ti(`Transition`, `TransitionEnd`)
	}, ri = {}, ii = {};
	Dn && (ii = document.createElement(`div`).style, `AnimationEvent` in window || (delete ni.animationend.animation, delete ni.animationiteration.animation, delete ni.animationstart.animation), `TransitionEvent` in window || delete ni.transitionend.transition);
	function ai(e) {
		if (ri[e]) return ri[e];
		if (!ni[e]) return e;
		var t = ni[e], n;
		for (n in t) if (t.hasOwnProperty(n) && n in ii) return ri[e] = t[n];
		return e;
	}
	var oi = ai(`animationend`), si = ai(`animationiteration`), ci = ai(`animationstart`), li = ai(`transitionrun`), ui = ai(`transitionstart`), di = ai(`transitioncancel`), fi = ai(`transitionend`), pi = /* @__PURE__ */ new Map(), mi = `abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);
	mi.push(`scrollEnd`);
	function hi(e, t) {
		pi.set(e, t), Vt(t, [e]);
	}
	var gi = 0;
	function _i(e, t) {
		if (e.name != null && e.name !== `auto`) return e.name;
		if (t.autoName !== null) return t.autoName;
		e = vd.identifierPrefix;
		var n = gi++;
		return e = `_` + e + `t_` + n.toString(32) + `_`, t.autoName = e;
	}
	function vi(e) {
		if (e == null || typeof e == `string`) return e;
		var t = null, n = Ed;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = e[n[r]];
			if (i != null) {
				if (i === `none`) return `none`;
				t = t == null ? i : t + (` ` + i);
			}
		}
		return t ?? e.default;
	}
	function yi(e, t) {
		return e = vi(e), t = vi(t), t == null ? e === `auto` ? null : e : t === `auto` ? null : t;
	}
	var bi = typeof reportError == `function` ? reportError : function(e) {
		if (typeof window == `object` && typeof window.ErrorEvent == `function`) {
			var t = new window.ErrorEvent(`error`, {
				bubbles: !0,
				cancelable: !0,
				message: typeof e == `object` && e && typeof e.message == `string` ? String(e.message) : String(e),
				error: e
			});
			if (!window.dispatchEvent(t)) return;
		} else if (typeof process == `object` && typeof process.emit == `function`) {
			process.emit(`uncaughtException`, e);
			return;
		}
		console.error(e);
	}, xi = [], Si = 0, Ci = 0;
	function wi() {
		for (var e = Si, t = Ci = Si = 0; t < e;) {
			var n = xi[t];
			xi[t++] = null;
			var r = xi[t];
			xi[t++] = null;
			var i = xi[t];
			xi[t++] = null;
			var a = xi[t];
			if (xi[t++] = null, r !== null && i !== null) {
				var o = r.pending;
				o === null ? i.next = i : (i.next = o.next, o.next = i), r.pending = i;
			}
			a !== 0 && Oi(n, i, a);
		}
	}
	function Ti(e, t, n, r) {
		xi[Si++] = e, xi[Si++] = t, xi[Si++] = n, xi[Si++] = r, Ci |= r, e.lanes |= r, e = e.alternate, e !== null && (e.lanes |= r);
	}
	function Ei(e, t, n, r) {
		return Ti(e, t, n, r), ki(e);
	}
	function Di(e, t) {
		return Ti(e, null, null, t), ki(e);
	}
	function Oi(e, t, n) {
		e.lanes |= n;
		var r = e.alternate;
		r !== null && (r.lanes |= n);
		for (var i = !1, a = e.return; a !== null;) a.childLanes |= n, r = a.alternate, r !== null && (r.childLanes |= n), a.tag === 22 && (e = a.stateNode, e === null || e._visibility & 1 || (i = !0)), e = a, a = a.return;
		return e.tag === 3 ? (a = e.stateNode, i && t !== null && (i = 31 - $e(n), e = a.hiddenUpdates, r = e[i], r === null ? e[i] = [t] : r.push(t), t.lane = n | 536870912), a) : null;
	}
	function ki(e) {
		if (50 < Dd) throw Dd = 0, Od = null, Error(s(185));
		for (var t = e.return; t !== null;) e = t, t = e.return;
		return e.tag === 3 ? e.stateNode : null;
	}
	var Ai = {};
	function ji(e, t, n, r) {
		this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
	}
	function Mi(e, t, n, r) {
		return new ji(e, t, n, r);
	}
	function Ni(e) {
		return e = e.prototype, !(!e || !e.isReactComponent);
	}
	function Pi(e, t) {
		var n = e.alternate;
		return n === null ? (n = Mi(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 0x47f00000, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
	}
	function Fi(e, t) {
		e.flags &= 0x47f00002;
		var n = e.alternate;
		return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}), e;
	}
	function Ii(e, t, n, r, i, a) {
		var o = 0;
		if (r = e, typeof r == `function`) Ni(r) && (o = 1);
		else if (typeof r == `string`) o = qm(e, n, Se.current) ? 26 : e === `html` || e === `head` || e === `body` ? 27 : 5;
		else e: switch (r) {
			case oe: return e = Mi(31, n, t, i), e.elementType = oe, e.lanes = a, e;
			case k: return Li(n.children, i, a, t);
			case A:
				o = 8, i |= 24;
				break;
			case j: return e = Mi(12, n, t, i | 2), e.elementType = j, e.lanes = a, e;
			case P: return e = Mi(13, n, t, i), e.elementType = P, e.lanes = a, e;
			case re: return e = Mi(19, n, t, i), e.elementType = re, e.lanes = a, e;
			case se:
			case le: return e = i | 32, e = Mi(30, n, t, e), e.elementType = le, e.lanes = a, e.stateNode = {
				autoName: null,
				paired: null,
				clones: null,
				ref: null
			}, e;
			default:
				if (typeof r == `object` && r) switch (r.$$typeof) {
					case N:
						o = 10;
						break e;
					case M:
						o = 9;
						break e;
					case ne:
						o = 11;
						break e;
					case ie:
						o = 14;
						break e;
					case ae:
						o = 16, r = null;
						break e;
				}
				o = 29, n = Error(s(130, e === null ? `null` : typeof e, ``)), r = null;
		}
		return t = Mi(o, n, t, i), t.elementType = e, t.type = r, t.lanes = a, t;
	}
	function Li(e, t, n, r) {
		return e = Mi(7, e, r, t), e.lanes = n, e;
	}
	function Ri(e, t, n) {
		return e = Mi(6, e, null, t), e.lanes = n, e;
	}
	function zi(e) {
		var t = Mi(18, null, null, 0);
		return t.stateNode = e, t;
	}
	function Bi(e, t, n) {
		return t = Mi(4, e.children === null ? [] : e.children, e.key, t), t.lanes = n, t.stateNode = {
			containerInfo: e.containerInfo,
			pendingChildren: null,
			implementation: e.implementation
		}, t;
	}
	var Vi = /* @__PURE__ */ new WeakMap();
	function Hi(e, t) {
		if (typeof e == `object` && e) {
			var n = Vi.get(e);
			return n === void 0 ? (t = {
				value: e,
				source: t,
				stack: Ie(t)
			}, Vi.set(e, t), t) : n;
		}
		return {
			value: e,
			source: t,
			stack: Ie(t)
		};
	}
	var Ui = [], Wi = 0, Gi = null, Ki = 0, qi = [], B = 0, V = null, Ji = 1, Yi = ``;
	function Xi(e, t) {
		Ui[Wi++] = Ki, Ui[Wi++] = Gi, Gi = e, Ki = t;
	}
	function Zi(e, t, n) {
		qi[B++] = Ji, qi[B++] = Yi, qi[B++] = V, V = e;
		var r = Ji;
		e = Yi;
		var i = 32 - $e(r) - 1;
		r &= ~(1 << i), n += 1;
		var a = 32 - $e(t) + i;
		if (30 < a) {
			var o = i - i % 5;
			a = (r & (1 << o) - 1).toString(32), r >>= o, i -= o, Ji = 1 << 32 - $e(t) + i | n << i | r, Yi = a + e;
		} else Ji = 1 << a | n << i | r, Yi = e;
	}
	function Qi(e) {
		e.return !== null && (Xi(e, 1), Zi(e, 1, 0));
	}
	function $i(e) {
		for (; e === Gi;) Gi = Ui[--Wi], Ui[Wi] = null, Ki = Ui[--Wi], Ui[Wi] = null;
		for (; e === V;) V = qi[--B], qi[B] = null, Yi = qi[--B], qi[B] = null, Ji = qi[--B], qi[B] = null;
	}
	function ea(e, t) {
		qi[B++] = Ji, qi[B++] = Yi, qi[B++] = V, Ji = t.id, Yi = t.overflow, V = e;
	}
	var H = null, U = null, W = !1, ta = null, na = !1, ra = Error(s(519));
	function ia(e) {
		throw ua(Hi(Error(s(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? `text` : `HTML`, ``)), e)), ra;
	}
	function aa(e) {
		var t = e.stateNode, n = e.type, r = e.memoizedProps;
		switch (t[Ct] = e, t[wt] = r, n) {
			case `dialog`:
				$(`cancel`, t), $(`close`, t);
				break;
			case `iframe`:
			case `object`:
			case `embed`:
				$(`load`, t);
				break;
			case `video`:
			case `audio`:
				for (n = 0; n < Rf.length; n++) $(Rf[n], t);
				break;
			case `source`:
				$(`error`, t);
				break;
			case `img`:
			case `image`:
			case `link`:
				$(`error`, t), $(`load`, t);
				break;
			case `details`:
				$(`toggle`, t);
				break;
			case `input`:
				$(`invalid`, t), on(t, r.value, r.defaultValue, r.checked, r.defaultChecked, r.type, r.name, !0);
				break;
			case `select`:
				$(`invalid`, t);
				break;
			case `textarea`: $(`invalid`, t), un(t, r.value, r.defaultValue, r.children);
		}
		n = r.children, typeof n != `string` && typeof n != `number` && typeof n != `bigint` || t.textContent === `` + n || !0 === r.suppressHydrationWarning || $f(t.textContent, n) ? (r.popover != null && ($(`beforetoggle`, t), $(`toggle`, t)), r.onScroll != null && $(`scroll`, t), r.onScrollEnd != null && $(`scrollend`, t), r.onClick != null && (t.onclick = yn), t = !0) : t = !1, t || ia(e, !0);
	}
	function oa(e) {
		for (H = e.return; H;) switch (H.tag) {
			case 5:
			case 31:
			case 13:
				na = !1;
				return;
			case 27:
			case 3:
				na = !0;
				return;
			default: H = H.return;
		}
	}
	function sa(e) {
		if (e !== H) return !1;
		if (!W) return oa(e), W = !0, !1;
		var t = e.tag, n;
		if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = n === `form` || n === `button` || pp(e.type, e.memoizedProps)), n = !n), n && U && ia(e), oa(e), t === 13) {
			if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(s(317));
			U = dm(e);
		} else if (t === 31) {
			if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(s(317));
			U = dm(e);
		} else t === 27 ? (t = U, Sp(e.type) ? (e = um, um = null, U = e) : U = t) : U = H ? lm(e.stateNode.nextSibling) : null;
		return !0;
	}
	function ca() {
		U = H = null, W = !1;
	}
	function la() {
		var e = ta;
		return e !== null && (ud === null ? ud = e : ud.push.apply(ud, e), ta = null), e;
	}
	function ua(e) {
		ta === null ? ta = [e] : ta.push(e);
	}
	var da = ye(null), G = null, fa = null;
	function pa(e, t, n) {
		xe(da, t._currentValue), t._currentValue = n;
	}
	function ma(e) {
		e._currentValue = da.current, be(da);
	}
	function ha(e, t, n) {
		for (; e !== null;) {
			var r = e.alternate;
			if ((e.childLanes & t) === t ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t) : (e.childLanes |= t, r !== null && (r.childLanes |= t)), e === n) break;
			e = e.return;
		}
	}
	function ga(e, t, n, r) {
		var i = e.child;
		for (i !== null && (i.return = e); i !== null;) {
			var a = i.dependencies;
			if (a !== null) {
				var o = i.child;
				a = a.firstContext;
				e: for (; a !== null;) {
					var c = a;
					a = i;
					for (var l = 0; l < t.length; l++) if (c.context === t[l]) {
						a.lanes |= n, c = a.alternate, c !== null && (c.lanes |= n), ha(a.return, n, e), r || (o = null);
						break e;
					}
					a = c.next;
				}
			} else if (i.tag === 18) {
				if (o = i.return, o === null) throw Error(s(341));
				o.lanes |= n, a = o.alternate, a !== null && (a.lanes |= n), ha(o, n, e), o = null;
			} else i.tag === 13 && i.memoizedState !== null && i.memoizedState.dehydrated === null ? (i.lanes |= n, o = i.alternate, o !== null && (o.lanes |= n), ha(i.return, n, e), o = i.child, o = o === null ? null : o.sibling) : o = i.child;
			if (o !== null) o.return = i;
			else for (o = i; o !== null;) {
				if (o === e) {
					o = null;
					break;
				}
				if (i = o.sibling, i !== null) {
					i.return = o.return, o = i;
					break;
				}
				o = o.return;
			}
			i = o;
		}
	}
	function _a(e, t, n, r) {
		e = null;
		for (var i = t, a = !1; i !== null;) {
			if (!a) {
				if (i.flags & 524288) a = !0;
				else if (i.flags & 262144) break;
			}
			if (i.tag === 10) {
				var o = i.alternate;
				if (o === null) throw Error(s(387));
				if (o = o.memoizedProps, o !== null) {
					var c = i.type;
					Vr(i.pendingProps.value, o.value) || (e === null ? e = [c] : e.push(c));
				}
			} else if (i === Te.current) {
				if (o = i.alternate, o === null) throw Error(s(387));
				o.memoizedState.memoizedState !== i.memoizedState.memoizedState && (e === null ? e = [sh] : e.push(sh));
			}
			i = i.return;
		}
		return e !== null && ga(t, e, n, r), t.flags |= 262144, e !== null;
	}
	function va(e) {
		for (e = e.firstContext; e !== null;) {
			if (!Vr(e.context._currentValue, e.memoizedValue)) return !0;
			e = e.next;
		}
		return !1;
	}
	function ya(e) {
		G = e, fa = null, e = e.dependencies, e !== null && (e.firstContext = null);
	}
	function ba(e) {
		return Sa(G, e);
	}
	function xa(e, t) {
		return G === null && ya(e), Sa(e, t);
	}
	function Sa(e, t) {
		var n = t._currentValue;
		if (t = {
			context: t,
			memoizedValue: n,
			next: null
		}, fa === null) {
			if (e === null) throw Error(s(308));
			fa = t, e.dependencies = {
				lanes: 0,
				firstContext: t
			}, e.flags |= 524288;
		} else fa = fa.next = t;
		return n;
	}
	var Ca = typeof AbortController < `u` ? AbortController : function() {
		var e = [], t = this.signal = {
			aborted: !1,
			addEventListener: function(t, n) {
				e.push(n);
			}
		};
		this.abort = function() {
			t.aborted = !0, e.forEach(function(e) {
				return e();
			});
		};
	}, wa = t.unstable_scheduleCallback, Ta = t.unstable_NormalPriority, Ea = {
		$$typeof: N,
		Consumer: null,
		Provider: null,
		_currentValue: null,
		_currentValue2: null,
		_threadCount: 0
	};
	function Da() {
		return {
			controller: new Ca(),
			data: /* @__PURE__ */ new Map(),
			refCount: 0
		};
	}
	function Oa(e) {
		e.refCount--, e.refCount === 0 && wa(Ta, function() {
			e.controller.abort();
		});
	}
	function ka(e, t) {
		if (e.pendingLanes & 4194048) {
			var n = e.transitionTypes;
			for (n === null && (n = e.transitionTypes = []), e = 0; e < t.length; e++) {
				var r = t[e];
				n.indexOf(r) === -1 && n.push(r);
			}
		}
	}
	var Aa = null;
	function ja(e) {
		var t = e.transitionTypes;
		return e.transitionTypes = null, t;
	}
	var Ma = null, Na = 0, Pa = 0, Fa = null;
	function Ia(e, t) {
		if (Ma === null) {
			var n = Ma = [];
			Na = 0, Pa = Nf(), Fa = {
				status: `pending`,
				value: void 0,
				then: function(e) {
					n.push(e);
				}
			};
		}
		return Na++, t.then(La, La), t;
	}
	function La() {
		if (--Na === 0 && (Aa = null, Ma !== null)) {
			Fa !== null && (Fa.status = `fulfilled`);
			var e = Ma;
			Ma = null, Pa = 0, Fa = null;
			for (var t = 0; t < e.length; t++) (0, e[t])();
		}
	}
	function Ra(e, t) {
		var n = [], r = {
			status: `pending`,
			value: null,
			reason: null,
			then: function(e) {
				n.push(e);
			}
		};
		return e.then(function() {
			r.status = `fulfilled`, r.value = t;
			for (var e = 0; e < n.length; e++) (0, n[e])(t);
		}, function(e) {
			for (r.status = `rejected`, r.reason = e, e = 0; e < n.length; e++) (0, n[e])(void 0);
		}), r;
	}
	var za = F.S;
	F.S = function(e, t) {
		if (pd = He(), typeof t == `object` && t && typeof t.then == `function` && Ia(e, t), Aa !== null) for (var n = yf; n !== null;) ka(n, Aa), n = n.next;
		if (n = e.types, n !== null) {
			for (var r = yf; r !== null;) ka(r, n), r = r.next;
			if (Pa !== 0) {
				r = Aa, r === null && (r = Aa = []);
				for (var i = 0; i < n.length; i++) {
					var a = n[i];
					r.indexOf(a) === -1 && r.push(a);
				}
			}
		}
		za !== null && za(e, t);
	};
	var Ba = ye(null);
	function Va() {
		var e = Ba.current;
		return e === null ? Xu.pooledCache : e;
	}
	function Ha(e, t) {
		t === null ? xe(Ba, Ba.current) : xe(Ba, t.pool);
	}
	function Ua() {
		var e = Va();
		return e === null ? null : {
			parent: Ea._currentValue,
			pool: e
		};
	}
	var Wa = Error(s(460)), Ga = Error(s(474)), Ka = Error(s(542)), qa = { then: function() {} };
	function Ja(e) {
		return e = e.status, e === `fulfilled` || e === `rejected`;
	}
	function Ya(e, t, n) {
		switch (n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then(yn, yn), t = n), t.status) {
			case `fulfilled`: return t.value;
			case `rejected`: throw e = t.reason, $a(e), e === void 0 && !(`reason` in t) ? Error(s(600)) : e;
			default:
				if (typeof t.status == `string`) t.then(yn, yn);
				else {
					if (e = Xu, e !== null && 100 < e.shellSuspendCounter) throw Error(s(482));
					e = t, e.status = `pending`, e.then(function(e) {
						if (t.status === `pending`) {
							var n = t;
							n.status = `fulfilled`, n.value = e;
						}
					}, function(e) {
						if (t.status === `pending`) {
							var n = t;
							n.status = `rejected`, n.reason = e;
						}
					});
				}
				switch (t.status) {
					case `fulfilled`: return t.value;
					case `rejected`: throw e = t.reason, $a(e), e;
				}
				throw Za = t, Wa;
		}
	}
	function Xa(e) {
		try {
			return (0, e._init)(e._payload);
		} catch (e) {
			throw typeof e == `object` && e && typeof e.then == `function` ? (Za = e, Wa) : e;
		}
	}
	var Za = null;
	function Qa() {
		if (Za === null) throw Error(s(459));
		var e = Za;
		return Za = null, e;
	}
	function $a(e) {
		if (e === Wa || e === Ka) throw Error(s(483));
	}
	var eo = null, to = 0;
	function no(e) {
		var t = to;
		return to += 1, eo === null && (eo = []), Ya(eo, e, t);
	}
	function ro(e, t) {
		t = t.props.ref, e.ref = t === void 0 ? null : t;
	}
	function io(e, t) {
		throw t.$$typeof === ee ? Error(s(525)) : (e = Object.prototype.toString.call(t), Error(s(31, e === `[object Object]` ? `object with keys {` + Object.keys(t).join(`, `) + `}` : e)));
	}
	function ao(e) {
		function t(t, n) {
			if (e) {
				var r = t.deletions;
				r === null ? (t.deletions = [n], t.flags |= 16) : r.push(n);
			}
		}
		function n(n, r) {
			if (!e) return null;
			for (; r !== null;) t(n, r), r = r.sibling;
			return null;
		}
		function r(e) {
			for (var t = /* @__PURE__ */ new Map(); e !== null;) e.key === null ? t.set(e.index, e) : t.set(e.key, e), e = e.sibling;
			return t;
		}
		function i(e, t) {
			return e = Pi(e, t), e.index = 0, e.sibling = null, e;
		}
		function a(t, n, r) {
			return t.index = r, e ? (r = t.alternate, r === null ? (t.flags |= 0x8000002, n) : (r = r.index, r < n ? (t.flags |= 2, n) : r)) : (t.flags |= 1048576, n);
		}
		function o(t) {
			return e && t.alternate === null && (t.flags |= 0x8000002), t;
		}
		function c(e, t, n, r) {
			return t === null || t.tag !== 6 ? (t = Ri(n, e.mode, r), t.return = e, t) : (t = i(t, n), t.return = e, t);
		}
		function l(e, t, n, r) {
			var a = n.type;
			return a === k ? (e = d(e, t, n.props.children, r, n.key), ro(e, n), e) : t !== null && (t.elementType === a || typeof a == `object` && a && a.$$typeof === ae && Xa(a) === t.type) ? (t = i(t, n.props), ro(t, n), t.return = e, t) : (t = Ii(n.type, n.key, n.props, null, e.mode, r), ro(t, n), t.return = e, t);
		}
		function u(e, t, n, r) {
			return t === null || t.tag !== 4 || t.stateNode.containerInfo !== n.containerInfo || t.stateNode.implementation !== n.implementation ? (t = Bi(n, e.mode, r), t.return = e, t) : (t = i(t, n.children || []), t.return = e, t);
		}
		function d(e, t, n, r, a) {
			return t === null || t.tag !== 7 ? (t = Li(n, e.mode, r, a), t.return = e, t) : (t = i(t, n), t.return = e, t);
		}
		function f(e, t, n) {
			if (typeof t == `string` && t !== `` || typeof t == `number` || typeof t == `bigint`) return t = Ri(`` + t, e.mode, n), t.return = e, t;
			if (typeof t == `object` && t) {
				switch (t.$$typeof) {
					case O: return n = Ii(t.type, t.key, t.props, null, e.mode, n), ro(n, t), n.return = e, n;
					case te: return t = Bi(t, e.mode, n), t.return = e, t;
					case ae: return t = Xa(t), f(e, t, n);
				}
				if (he(t) || fe(t)) return t = Li(t, e.mode, n, null), t.return = e, t;
				if (typeof t.then == `function`) return f(e, no(t), n);
				if (t.$$typeof === N) return f(e, xa(e, t), n);
				io(e, t);
			}
			return null;
		}
		function p(e, t, n, r) {
			var i = t === null ? null : t.key;
			if (typeof n == `string` && n !== `` || typeof n == `number` || typeof n == `bigint`) return i === null ? c(e, t, `` + n, r) : null;
			if (typeof n == `object` && n) {
				switch (n.$$typeof) {
					case O: return n.key === i ? l(e, t, n, r) : null;
					case te: return n.key === i ? u(e, t, n, r) : null;
					case ae: return n = Xa(n), p(e, t, n, r);
				}
				if (he(n) || fe(n)) return i === null ? d(e, t, n, r, null) : null;
				if (typeof n.then == `function`) return p(e, t, no(n), r);
				if (n.$$typeof === N) return p(e, t, xa(e, n), r);
				io(e, n);
			}
			return null;
		}
		function m(e, t, n, r, i) {
			if (typeof r == `string` && r !== `` || typeof r == `number` || typeof r == `bigint`) return e = e.get(n) || null, c(t, e, `` + r, i);
			if (typeof r == `object` && r) {
				switch (r.$$typeof) {
					case O: return e = e.get(r.key === null ? n : r.key) || null, l(t, e, r, i);
					case te: return e = e.get(r.key === null ? n : r.key) || null, u(t, e, r, i);
					case ae: return r = Xa(r), m(e, t, n, r, i);
				}
				if (he(r) || fe(r)) return e = e.get(n) || null, d(t, e, r, i, null);
				if (typeof r.then == `function`) return m(e, t, n, no(r), i);
				if (r.$$typeof === N) return m(e, t, n, xa(t, r), i);
				io(t, r);
			}
			return null;
		}
		function h(i, o, s, c) {
			for (var l = null, u = null, d = o, h = o = 0, g = null; d !== null && h < s.length; h++) {
				d.index > h ? (g = d, d = null) : g = d.sibling;
				var _ = p(i, d, s[h], c);
				if (_ === null) {
					d === null && (d = g);
					break;
				}
				e && d && _.alternate === null && t(i, d), o = a(_, o, h), u === null ? l = _ : u.sibling = _, u = _, d = g;
			}
			if (h === s.length) return n(i, d), W && Xi(i, h), l;
			if (d === null) {
				for (; h < s.length; h++) d = f(i, s[h], c), d !== null && (o = a(d, o, h), u === null ? l = d : u.sibling = d, u = d);
				return W && Xi(i, h), l;
			}
			for (d = r(d); h < s.length; h++) g = m(d, i, h, s[h], c), g !== null && (e && (_ = g.alternate, _ !== null && d.delete(_.key === null ? h : _.key)), o = a(g, o, h), u === null ? l = g : u.sibling = g, u = g);
			return e && d.forEach(function(e) {
				return t(i, e);
			}), W && Xi(i, h), l;
		}
		function g(i, o, c, l) {
			if (c == null) throw Error(s(151));
			for (var u = null, d = null, h = o, g = o = 0, _ = null, v = c.next(); h !== null && !v.done; g++, v = c.next()) {
				h.index > g ? (_ = h, h = null) : _ = h.sibling;
				var y = p(i, h, v.value, l);
				if (y === null) {
					h === null && (h = _);
					break;
				}
				e && h && y.alternate === null && t(i, h), o = a(y, o, g), d === null ? u = y : d.sibling = y, d = y, h = _;
			}
			if (v.done) return n(i, h), W && Xi(i, g), u;
			if (h === null) {
				for (; !v.done; g++, v = c.next()) v = f(i, v.value, l), v !== null && (o = a(v, o, g), d === null ? u = v : d.sibling = v, d = v);
				return W && Xi(i, g), u;
			}
			for (h = r(h); !v.done; g++, v = c.next()) v = m(h, i, g, v.value, l), v !== null && (e && (_ = v.alternate, _ !== null && h.delete(_.key === null ? g : _.key)), o = a(v, o, g), d === null ? u = v : d.sibling = v, d = v);
			return e && h.forEach(function(e) {
				return t(i, e);
			}), W && Xi(i, g), u;
		}
		function _(e, r, a, c) {
			if (typeof a == `object` && a && a.type === k && a.key === null && a.props.ref === void 0 && (a = a.props.children), typeof a == `object` && a) {
				switch (a.$$typeof) {
					case O:
						e: {
							for (var l = a.key; r !== null;) {
								if (r.key === l) {
									if (l = a.type, l === k) {
										if (r.tag === 7) {
											n(e, r.sibling), c = i(r, a.props.children), ro(c, a), c.return = e, e = c;
											break e;
										}
									} else if (r.elementType === l || typeof l == `object` && l && l.$$typeof === ae && Xa(l) === r.type) {
										n(e, r.sibling), c = i(r, a.props), ro(c, a), c.return = e, e = c;
										break e;
									}
									n(e, r);
									break;
								}
								t(e, r), r = r.sibling;
							}
							a.type === k ? (c = Li(a.props.children, e.mode, c, a.key), ro(c, a), c.return = e, e = c) : (c = Ii(a.type, a.key, a.props, null, e.mode, c), ro(c, a), c.return = e, e = c);
						}
						return o(e);
					case te:
						e: {
							for (l = a.key; r !== null;) {
								if (r.key === l) {
									if (r.tag === 4 && r.stateNode.containerInfo === a.containerInfo && r.stateNode.implementation === a.implementation) {
										n(e, r.sibling), c = i(r, a.children || []), c.return = e, e = c;
										break e;
									}
									n(e, r);
									break;
								}
								t(e, r), r = r.sibling;
							}
							c = Bi(a, e.mode, c), c.return = e, e = c;
						}
						return o(e);
					case ae: return a = Xa(a), _(e, r, a, c);
				}
				if (he(a)) return h(e, r, a, c);
				if (fe(a)) {
					if (l = fe(a), typeof l != `function`) throw Error(s(150));
					return a = l.call(a), g(e, r, a, c);
				}
				if (typeof a.then == `function`) return _(e, r, no(a), c);
				if (a.$$typeof === N) return _(e, r, xa(e, a), c);
				io(e, a);
			}
			return typeof a == `string` && a !== `` || typeof a == `number` || typeof a == `bigint` ? (a = `` + a, r !== null && r.tag === 6 ? (n(e, r.sibling), c = i(r, a), c.return = e, e = c) : (n(e, r), c = Ri(a, e.mode, c), c.return = e, e = c), o(e)) : n(e, r);
		}
		return function(e, t, n, r) {
			try {
				to = 0;
				var i = _(e, t, n, r);
				return eo = null, i;
			} catch (t) {
				if (t === Wa || t === Ka) throw t;
				var a = Mi(29, t, null, e.mode);
				return a.lanes = r, a.return = e, a;
			}
		};
	}
	var oo = ao(!0), so = ao(!1), co = !1;
	function lo(e) {
		e.updateQueue = {
			baseState: e.memoizedState,
			firstBaseUpdate: null,
			lastBaseUpdate: null,
			shared: {
				pending: null,
				lanes: 0,
				hiddenCallbacks: null
			},
			callbacks: null
		};
	}
	function uo(e, t) {
		e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
			baseState: e.baseState,
			firstBaseUpdate: e.firstBaseUpdate,
			lastBaseUpdate: e.lastBaseUpdate,
			shared: e.shared,
			callbacks: null
		});
	}
	function fo(e) {
		return {
			lane: e,
			tag: 0,
			payload: null,
			callback: null,
			next: null
		};
	}
	function po(e, t, n) {
		var r = e.updateQueue;
		if (r === null) return null;
		if (r = r.shared, X & 2) {
			var i = r.pending;
			return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, t = ki(e), Oi(e, null, n), t;
		}
		return Ti(e, r, t, n), ki(e);
	}
	function mo(e, t, n) {
		if (t = t.updateQueue, t !== null && (t = t.shared, n & 4194048)) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, gt(e, n);
		}
	}
	function ho(e, t) {
		var n = e.updateQueue, r = e.alternate;
		if (r !== null && (r = r.updateQueue, n === r)) {
			var i = null, a = null;
			if (n = n.firstBaseUpdate, n !== null) {
				do {
					var o = {
						lane: n.lane,
						tag: n.tag,
						payload: n.payload,
						callback: null,
						next: null
					};
					a === null ? i = a = o : a = a.next = o, n = n.next;
				} while (n !== null);
				a === null ? i = a = t : a = a.next = t;
			} else i = a = t;
			n = {
				baseState: r.baseState,
				firstBaseUpdate: i,
				lastBaseUpdate: a,
				shared: r.shared,
				callbacks: r.callbacks
			}, e.updateQueue = n;
		} else e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
	}
	var go = !1;
	function _o() {
		if (go) {
			var e = Fa;
			if (e !== null) throw e;
		}
	}
	function vo(e, t, n, r) {
		go = !1;
		var i = e.updateQueue;
		co = !1;
		var a = i.firstBaseUpdate, o = i.lastBaseUpdate, s = i.shared.pending;
		if (s !== null) {
			i.shared.pending = null;
			var c = s, l = c.next;
			c.next = null, o === null ? a = l : o.next = l, o = c;
			var u = e.alternate;
			u !== null && (u = u.updateQueue, s = u.lastBaseUpdate, s !== o && (s === null ? u.firstBaseUpdate = l : s.next = l, u.lastBaseUpdate = c));
		}
		if (a !== null) {
			var d = i.baseState;
			o = 0, u = l = c = null, s = a;
			do {
				var f = s.lane & -536870913, p = f !== s.lane;
				if (p ? (Q & f) === f : (r & f) === f) {
					f !== 0 && f === Pa && (go = !0), u !== null && (u = u.next = {
						lane: 0,
						tag: s.tag,
						payload: s.payload,
						callback: null,
						next: null
					});
					e: {
						var m = e, h = s;
						f = t;
						var g = n;
						switch (h.tag) {
							case 1:
								if (m = h.payload, typeof m == `function`) {
									d = m.call(g, d, f);
									break e;
								}
								d = m;
								break e;
							case 3: m.flags = m.flags & -65537 | 128;
							case 0:
								if (m = h.payload, f = typeof m == `function` ? m.call(g, d, f) : m, f == null) break e;
								d = D({}, d, f);
								break e;
							case 2: co = !0;
						}
					}
					f = s.callback, f !== null && (e.flags |= 64, p && (e.flags |= 8192), p = i.callbacks, p === null ? i.callbacks = [f] : p.push(f));
				} else p = {
					lane: f,
					tag: s.tag,
					payload: s.payload,
					callback: s.callback,
					next: null
				}, u === null ? (l = u = p, c = d) : u = u.next = p, o |= f;
				if (s = s.next, s === null) {
					if (s = i.shared.pending, s === null) break;
					p = s, s = p.next, p.next = null, i.lastBaseUpdate = p, i.shared.pending = null;
				}
			} while (1);
			u === null && (c = d), i.baseState = c, i.firstBaseUpdate = l, i.lastBaseUpdate = u, a === null && (i.shared.lanes = 0), id |= o, e.lanes = o, e.memoizedState = d;
		}
	}
	function yo(e, t) {
		if (typeof e != `function`) throw Error(s(191, e));
		e.call(t);
	}
	function bo(e, t) {
		var n = e.callbacks;
		if (n !== null) for (e.callbacks = null, e = 0; e < n.length; e++) yo(n[e], t);
	}
	var xo = ye(null), So = ye(0);
	function Co(e, t) {
		e = nd, xe(So, e), xe(xo, t), nd = e | t.baseLanes;
	}
	function wo() {
		xe(So, nd), xe(xo, xo.current);
	}
	function To() {
		nd = So.current, be(xo), be(So);
	}
	var Eo = ye(null), Do = null;
	function Oo(e) {
		var t = e.alternate;
		xe(No, No.current & 1), xe(Eo, e), Do === null && (t === null || xo.current !== null || t.memoizedState !== null) && (Do = e);
	}
	function ko(e) {
		xe(No, No.current), xe(Eo, e), Do === null && (Do = e);
	}
	function Ao(e) {
		e.tag === 22 ? (xe(No, No.current), xe(Eo, e), Do === null && (Do = e)) : jo();
	}
	function jo() {
		xe(No, No.current), xe(Eo, Eo.current);
	}
	function Mo(e) {
		be(Eo), Do === e && (Do = null), be(No);
	}
	var No = ye(0);
	function Po(e, t) {
		xe(Eo, Eo.current), xe(No, t);
	}
	function Fo(e) {
		be(No), be(Eo), Do === e && (Do = null);
	}
	function Io(e) {
		for (var t = e; t !== null;) {
			if (t.tag === 13) {
				var n = t.memoizedState;
				if (n !== null && (n = n.dehydrated, n === null || om(n) || sm(n))) return t;
			} else if (t.tag === 19 && t.memoizedProps.revealOrder !== `independent`) {
				if (t.flags & 128) return t;
			} else if (t.child !== null) {
				t.child.return = t, t = t.child;
				continue;
			}
			if (t === e) break;
			for (; t.sibling === null;) {
				if (t.return === null || t.return === e) return null;
				t = t.return;
			}
			t.sibling.return = t.return, t = t.sibling;
		}
		return null;
	}
	var Lo = 0, K = null, q = null, Ro = null, zo = !1, Bo = !1, Vo = !1, Ho = 0, Uo = 0, Wo = null, Go = 0;
	function Ko() {
		throw Error(s(321));
	}
	function qo(e, t) {
		if (t === null) return !1;
		for (var n = 0; n < t.length && n < e.length; n++) if (!Vr(e[n], t[n])) return !1;
		return !0;
	}
	function Jo(e, t, n, r, i, a) {
		return Lo = a, K = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, F.H = e === null || e.memoizedState === null ? lc : uc, Vo = !1, a = n(r, i), Vo = !1, Bo && (a = Xo(t, n, r, i)), Yo(e), a;
	}
	function Yo(e) {
		F.H = cc;
		var t = q !== null && q.next !== null;
		if (Lo = 0, Ro = q = K = null, zo = !1, Uo = 0, Wo = null, t) throw Error(s(300));
		e === null || Dc || (e = e.dependencies, e !== null && va(e) && (Dc = !0));
	}
	function Xo(e, t, n, r) {
		K = e;
		var i = 0;
		do {
			if (Bo && (Wo = null), Uo = 0, Bo = !1, 25 <= i) throw Error(s(301));
			if (i += 1, Ro = q = null, e.updateQueue != null) {
				var a = e.updateQueue;
				a.lastEffect = null, a.events = null, a.stores = null, a.memoCache != null && (a.memoCache.index = 0);
			}
			F.H = dc, a = t(n, r);
		} while (Bo);
		return a;
	}
	function Zo() {
		var e = F.H, t = e.useState()[0];
		return t = typeof t.then == `function` ? ns(t) : t, e = e.useState()[0], (q === null ? null : q.memoizedState) !== e && (K.flags |= 1024), t;
	}
	function Qo() {
		var e = Ho !== 0;
		return Ho = 0, e;
	}
	function J(e, t, n) {
		t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
	}
	function $o(e) {
		if (zo) {
			for (e = e.memoizedState; e !== null;) {
				var t = e.queue;
				t !== null && (t.pending = null), e = e.next;
			}
			zo = !1;
		}
		Lo = 0, Ro = q = K = null, Bo = !1, Uo = Ho = 0, Wo = null;
	}
	function es() {
		var e = {
			memoizedState: null,
			baseState: null,
			baseQueue: null,
			queue: null,
			next: null
		};
		return Ro === null ? K.memoizedState = Ro = e : Ro = Ro.next = e, Ro;
	}
	function Y() {
		if (q === null) {
			var e = K.alternate;
			e = e === null ? null : e.memoizedState;
		} else e = q.next;
		var t = Ro === null ? K.memoizedState : Ro.next;
		if (t !== null) Ro = t, q = e;
		else {
			if (e === null) throw K.alternate === null ? Error(s(467)) : Error(s(310));
			q = e, e = {
				memoizedState: q.memoizedState,
				baseState: q.baseState,
				baseQueue: q.baseQueue,
				queue: q.queue,
				next: null
			}, Ro === null ? K.memoizedState = Ro = e : Ro = Ro.next = e;
		}
		return Ro;
	}
	function ts() {
		return {
			lastEffect: null,
			events: null,
			stores: null,
			memoCache: null
		};
	}
	function ns(e) {
		var t = Uo;
		return Uo += 1, Wo === null && (Wo = []), e = Ya(Wo, e, t), t = K, (Ro === null ? t.memoizedState : Ro.next) === null && (t = t.alternate, F.H = t === null || t.memoizedState === null ? lc : uc), e;
	}
	function rs(e) {
		if (typeof e == `object` && e) {
			if (typeof e.then == `function`) return ns(e);
			if (e.$$typeof === ue) return;
			if (e.$$typeof === N) return ba(e);
		}
		throw Error(s(438, String(e)));
	}
	function is(e) {
		var t = null, n = K.updateQueue;
		if (n !== null && (t = n.memoCache), t == null) {
			var r = K.alternate;
			r !== null && (r = r.updateQueue, r !== null && (r = r.memoCache, r != null && (t = {
				data: r.data.map(function(e) {
					return e.slice();
				}),
				index: 0
			})));
		}
		if (t ??= {
			data: [],
			index: 0
		}, n === null && (n = ts(), K.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0) for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = ce;
		return t.index++, n;
	}
	function as(e, t) {
		return typeof t == `function` ? t(e) : t;
	}
	function os(e) {
		return ss(Y(), q, e);
	}
	function ss(e, t, n) {
		var r = e.queue;
		if (r === null) throw Error(s(311));
		r.lastRenderedReducer = n;
		var i = e.baseQueue, a = r.pending;
		if (a !== null) {
			if (i !== null) {
				var o = i.next;
				i.next = a.next, a.next = o;
			}
			t.baseQueue = i = a, r.pending = null;
		}
		if (a = e.baseState, i === null) e.memoizedState = a;
		else {
			t = i.next;
			var c = o = null, l = null, u = t, d = !1;
			do {
				var f = u.lane & -536870913;
				if (f === u.lane ? (Lo & f) === f : (Q & f) === f) {
					var p = u.revertLane;
					if (p === 0) l !== null && (l = l.next = {
						lane: 0,
						revertLane: 0,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}), f === Pa && (d = !0);
					else if ((Lo & p) === p) {
						u = u.next, p === Pa && (d = !0);
						continue;
					} else f = {
						lane: 0,
						revertLane: u.revertLane,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}, l === null ? (c = l = f, o = a) : l = l.next = f, K.lanes |= p, id |= p;
					f = u.action, Vo && n(a, f), a = u.hasEagerState ? u.eagerState : n(a, f);
				} else p = {
					lane: f,
					revertLane: u.revertLane,
					gesture: u.gesture,
					action: u.action,
					hasEagerState: u.hasEagerState,
					eagerState: u.eagerState,
					next: null
				}, l === null ? (c = l = p, o = a) : l = l.next = p, K.lanes |= f, id |= f;
				u = u.next;
			} while (u !== null && u !== t);
			if (l === null ? o = a : l.next = c, !Vr(a, e.memoizedState) && (Dc = !0, d && (n = Fa, n !== null))) throw n;
			e.memoizedState = a, e.baseState = o, e.baseQueue = l, r.lastRenderedState = a;
		}
		return i === null && (r.lanes = 0), [e.memoizedState, r.dispatch];
	}
	function cs(e) {
		var t = Y(), n = t.queue;
		if (n === null) throw Error(s(311));
		n.lastRenderedReducer = e;
		var r = n.dispatch, i = n.pending, a = t.memoizedState;
		if (i !== null) {
			n.pending = null;
			var o = i = i.next;
			do
				a = e(a, o.action), o = o.next;
			while (o !== i);
			Vr(a, t.memoizedState) || (Dc = !0), t.memoizedState = a, t.baseQueue === null && (t.baseState = a), n.lastRenderedState = a;
		}
		return [a, r];
	}
	function ls(e, t, n) {
		var r = K, i = Y(), a = W;
		if (a) {
			if (n === void 0) throw Error(s(407));
			n = n();
		} else n = t();
		var o = !Vr((q || i).memoizedState, n);
		if (o && (i.memoizedState = n, Dc = !0), i = i.queue, Ps(fs.bind(null, r, i, e), [e]), e = i.getSnapshot !== t || o || Ro !== null && !!(Ro.memoizedState.tag & 1), ks(e ? 9 : 8, { destroy: void 0 }, ds.bind(null, r, i, n, t), null), e) {
			if (r.flags |= 2048, Xu === null) throw Error(s(349));
			a || Lo & 127 || us(r, t, n);
		}
		return n;
	}
	function us(e, t, n) {
		e.flags |= 16384, e = {
			getSnapshot: t,
			value: n
		}, t = K.updateQueue, t === null ? (t = ts(), K.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
	}
	function ds(e, t, n, r) {
		t.value = n, t.getSnapshot = r, ps(t) && ms(e);
	}
	function fs(e, t, n) {
		return n(function() {
			ps(t) && ms(e);
		});
	}
	function ps(e) {
		var t = e.getSnapshot;
		e = e.value;
		try {
			var n = t();
			return !Vr(e, n);
		} catch {
			return !0;
		}
	}
	function ms(e) {
		var t = Di(e, 2);
		t !== null && Md(t, e, 2);
	}
	function hs(e) {
		var t = es();
		if (typeof e == `function`) {
			var n = e;
			if (e = n(), Vo) {
				Qe(!0);
				try {
					n();
				} finally {
					Qe(!1);
				}
			}
		}
		return t.memoizedState = t.baseState = e, t.queue = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: as,
			lastRenderedState: e
		}, t;
	}
	function gs(e, t, n, r) {
		return e.baseState = n, ss(e, q, typeof r == `function` ? r : as);
	}
	function _s(e, t, n, r, i) {
		if (ac(e)) throw Error(s(485));
		if (e = t.action, e !== null) {
			var a = {
				payload: i,
				action: e,
				next: null,
				isTransition: !0,
				status: `pending`,
				value: null,
				reason: null,
				listeners: [],
				then: function(e) {
					a.listeners.push(e);
				}
			};
			F.T === null ? a.isTransition = !1 : n(!0), r(a), n = t.pending, n === null ? (a.next = t.pending = a, vs(t, a)) : (a.next = n.next, t.pending = n.next = a);
		}
	}
	function vs(e, t) {
		var n = t.action, r = t.payload, i = e.state;
		if (t.isTransition) {
			var a = F.T, o = {};
			o.types = a === null ? null : a.types, F.T = o;
			try {
				var s = n(i, r), c = F.S;
				c !== null && c(o, s), ys(e, t, s);
			} catch (n) {
				xs(e, t, n);
			} finally {
				a !== null && o.types !== null && (a.types = o.types), F.T = a;
			}
		} else try {
			a = n(i, r), ys(e, t, a);
		} catch (n) {
			xs(e, t, n);
		}
	}
	function ys(e, t, n) {
		typeof n == `object` && n && typeof n.then == `function` ? n.then(function(n) {
			bs(e, t, n);
		}, function(n) {
			return xs(e, t, n);
		}) : bs(e, t, n);
	}
	function bs(e, t, n) {
		t.status = `fulfilled`, t.value = n, Ss(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, vs(e, n)));
	}
	function xs(e, t, n) {
		var r = e.pending;
		if (e.pending = null, r !== null) {
			r = r.next;
			do
				t.status = `rejected`, t.reason = n, Ss(t), t = t.next;
			while (t !== r);
		}
		e.action = null;
	}
	function Ss(e) {
		e = e.listeners;
		for (var t = 0; t < e.length; t++) (0, e[t])();
	}
	function Cs(e, t) {
		return t;
	}
	function ws(e, t) {
		if (W) {
			var n = Xu.formState;
			if (n !== null) {
				e: {
					var r = K;
					if (W) {
						if (U) {
							t: {
								for (var i = U, a = na; i.nodeType !== 8;) if (!a || (i = lm(i.nextSibling), i === null)) {
									i = null;
									break t;
								}
								a = i.data, i = a === `F!` || a === `F` ? i : null;
							}
							if (i) {
								U = lm(i.nextSibling), r = i.data === `F!`;
								break e;
							}
						}
						ia(r);
					}
					r = !1;
				}
				r && (t = n[0]);
			}
		}
		return n = es(), n.memoizedState = n.baseState = t, r = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: Cs,
			lastRenderedState: t
		}, n.queue = r, n = nc.bind(null, K, r), r.dispatch = n, r = hs(!1), a = ic.bind(null, K, !1, r.queue), r = es(), i = {
			state: t,
			dispatch: null,
			action: e,
			pending: null
		}, r.queue = i, n = _s.bind(null, K, i, a, n), i.dispatch = n, r.memoizedState = e, [
			t,
			n,
			!1
		];
	}
	function Ts(e) {
		return Es(Y(), q, e);
	}
	function Es(e, t, n) {
		if (t = ss(e, t, Cs)[0], e = os(as)[0], typeof t == `object` && t && typeof t.then == `function`) try {
			var r = ns(t);
		} catch (e) {
			throw e === Wa ? Ka : e;
		}
		else r = t;
		t = Y();
		var i = t.queue, a = i.dispatch;
		return n !== t.memoizedState && (K.flags |= 2048, ks(9, { destroy: void 0 }, Ds.bind(null, i, n), null)), [
			r,
			a,
			e
		];
	}
	function Ds(e, t) {
		e.action = t;
	}
	function Os(e) {
		var t = Y(), n = q;
		if (n !== null) return Es(t, n, e);
		Y(), t = t.memoizedState, n = Y();
		var r = n.queue.dispatch;
		return n.memoizedState = e, [
			t,
			r,
			!1
		];
	}
	function ks(e, t, n, r) {
		return e = {
			tag: e,
			create: n,
			deps: r,
			inst: t,
			next: null
		}, t = K.updateQueue, t === null && (t = ts(), K.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e), e;
	}
	function As() {
		return Y().memoizedState;
	}
	function js(e, t, n, r) {
		var i = es();
		K.flags |= e, i.memoizedState = ks(1 | t, { destroy: void 0 }, n, r === void 0 ? null : r);
	}
	function Ms(e, t, n, r) {
		var i = Y();
		r = r === void 0 ? null : r;
		var a = i.memoizedState.inst;
		q !== null && r !== null && qo(r, q.memoizedState.deps) ? i.memoizedState = ks(t, a, n, r) : (K.flags |= e, i.memoizedState = ks(1 | t, a, n, r));
	}
	function Ns(e, t) {
		js(8390656, 8, e, t);
	}
	function Ps(e, t) {
		Ms(2048, 8, e, t);
	}
	function Fs(e) {
		K.flags |= 4;
		var t = K.updateQueue;
		if (t === null) t = ts(), K.updateQueue = t, t.events = [e];
		else {
			var n = t.events;
			n === null ? t.events = [e] : n.push(e);
		}
	}
	function Is(e) {
		var t = Y().memoizedState;
		return Fs({
			ref: t,
			nextImpl: e
		}), function() {
			if (X & 2) throw Error(s(440));
			return t.impl.apply(void 0, arguments);
		};
	}
	function Ls(e, t) {
		return Ms(4, 2, e, t);
	}
	function Rs(e, t) {
		return Ms(4, 4, e, t);
	}
	function zs(e, t) {
		if (typeof t == `function`) {
			e = e();
			var n = t(e);
			return function() {
				typeof n == `function` ? n() : t(null);
			};
		}
		if (t != null) return e = e(), t.current = e, function() {
			t.current = null;
		};
	}
	function Bs(e, t, n) {
		n = n == null ? null : n.concat([e]), Ms(4, 4, zs.bind(null, t, e), n);
	}
	function Vs() {}
	function Hs(e, t) {
		var n = Y();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		return t !== null && qo(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
	}
	function Us(e, t) {
		var n = Y();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		if (t !== null && qo(t, r[1])) return r[0];
		if (r = e(), Vo) {
			Qe(!0);
			try {
				e();
			} finally {
				Qe(!1);
			}
		}
		return n.memoizedState = [r, t], r;
	}
	function Ws(e, t, n) {
		return n === void 0 || Lo & 0x40000000 && !(Q & 261930) ? e.memoizedState = t : (e.memoizedState = n, e = Ad(), K.lanes |= e, id |= e, n);
	}
	function Gs(e, t, n, r) {
		return Vr(n, t) ? n : xo.current === null ? !(Lo & 106) || Lo & 0x40000000 && !(Q & 261930) ? (Dc = !0, e.memoizedState = n) : (e = Ad(), K.lanes |= e, id |= e, t) : (e = Ws(e, n, r), Vr(e, t) || (Dc = !0), e);
	}
	function Ks(e, t, n, r, i) {
		var a = I.p;
		I.p = a !== 0 && 8 > a ? a : 8;
		var o = F.T, s = {};
		s.types = o === null ? null : o.types, F.T = s, ic(e, !1, t, n);
		try {
			var c = i(), l = F.S;
			l !== null && l(s, c), typeof c == `object` && c && typeof c.then == `function` ? rc(e, t, Ra(c, r), kd(e)) : rc(e, t, r, kd(e));
		} catch (n) {
			rc(e, t, {
				then: function() {},
				status: `rejected`,
				reason: n
			}, kd());
		} finally {
			I.p = a, o !== null && s.types !== null && (o.types = s.types), F.T = o;
		}
	}
	function qs() {}
	function Js(e, t, n, r) {
		if (e.tag !== 5) throw Error(s(476));
		Ks(e, Ys(e).queue, t, ge, n === null ? qs : function() {
			return Xs(e), n(r);
		});
	}
	function Ys(e) {
		var t = e.memoizedState;
		if (t !== null) return t;
		t = {
			memoizedState: ge,
			baseState: ge,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: as,
				lastRenderedState: ge
			},
			next: null
		};
		var n = {};
		return t.next = {
			memoizedState: n,
			baseState: n,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: as,
				lastRenderedState: n
			},
			next: null
		}, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
	}
	function Xs(e) {
		var t = Ys(e);
		t.next === null && (t = e.alternate.memoizedState), rc(e, t.next.queue, {}, kd());
	}
	function Zs() {
		return ba(sh);
	}
	function Qs() {
		return Y().memoizedState;
	}
	function $s() {
		return Y().memoizedState;
	}
	function ec(e) {
		for (var t = e.return; t !== null;) {
			switch (t.tag) {
				case 24:
				case 3:
					var n = kd();
					e = fo(n);
					var r = po(t, e, n);
					r !== null && (Md(r, t, n), mo(r, t, n)), t = { cache: Da() }, e.payload = t;
					return;
			}
			t = t.return;
		}
	}
	function tc(e, t, n) {
		var r = kd();
		n = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, ac(e) ? oc(t, n) : (n = Ei(e, t, n, r), n !== null && (Md(n, e, r), sc(n, t, r)));
	}
	function nc(e, t, n) {
		rc(e, t, n, kd());
	}
	function rc(e, t, n, r) {
		var i = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		};
		if (ac(e)) oc(t, i);
		else {
			var a = e.alternate;
			if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer, a !== null)) try {
				var o = t.lastRenderedState, s = a(o, n);
				if (i.hasEagerState = !0, i.eagerState = s, Vr(s, o)) return Ti(e, t, i, 0), Xu === null && wi(), !1;
			} catch {}
			if (n = Ei(e, t, i, r), n !== null) return Md(n, e, r), sc(n, t, r), !0;
		}
		return !1;
	}
	function ic(e, t, n, r) {
		if (r = {
			lane: 2,
			revertLane: Nf(),
			gesture: null,
			action: r,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, ac(e)) {
			if (t) throw Error(s(479));
		} else t = Ei(e, n, r, 2), t !== null && Md(t, e, 2);
	}
	function ac(e) {
		var t = e.alternate;
		return e === K || t !== null && t === K;
	}
	function oc(e, t) {
		Bo = zo = !0;
		var n = e.pending;
		n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
	}
	function sc(e, t, n) {
		if (n & 4194048) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, gt(e, n);
		}
	}
	var cc = {
		readContext: ba,
		use: rs,
		useCallback: Ko,
		useContext: Ko,
		useEffect: Ko,
		useImperativeHandle: Ko,
		useLayoutEffect: Ko,
		useInsertionEffect: Ko,
		useMemo: Ko,
		useReducer: Ko,
		useRef: Ko,
		useState: Ko,
		useDebugValue: Ko,
		useDeferredValue: Ko,
		useTransition: Ko,
		useSyncExternalStore: Ko,
		useId: Ko,
		useHostTransitionStatus: Ko,
		useFormState: Ko,
		useActionState: Ko,
		useOptimistic: Ko,
		useMemoCache: Ko,
		useCacheRefresh: Ko,
		useEffectEvent: Ko
	}, lc = {
		readContext: ba,
		use: rs,
		useCallback: function(e, t) {
			return es().memoizedState = [e, t === void 0 ? null : t], e;
		},
		useContext: ba,
		useEffect: Ns,
		useImperativeHandle: function(e, t, n) {
			n = n == null ? null : n.concat([e]), js(4194308, 4, zs.bind(null, t, e), n);
		},
		useLayoutEffect: function(e, t) {
			return js(4194308, 4, e, t);
		},
		useInsertionEffect: function(e, t) {
			js(4, 2, e, t);
		},
		useMemo: function(e, t) {
			var n = es();
			t = t === void 0 ? null : t;
			var r = e();
			if (Vo) {
				Qe(!0);
				try {
					e();
				} finally {
					Qe(!1);
				}
			}
			return n.memoizedState = [r, t], r;
		},
		useReducer: function(e, t, n) {
			var r = es();
			if (n !== void 0) {
				var i = n(t);
				if (Vo) {
					Qe(!0);
					try {
						n(t);
					} finally {
						Qe(!1);
					}
				}
			} else i = t;
			return r.memoizedState = r.baseState = i, e = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: e,
				lastRenderedState: i
			}, r.queue = e, e = e.dispatch = tc.bind(null, K, e), [r.memoizedState, e];
		},
		useRef: function(e) {
			var t = es();
			return e = { current: e }, t.memoizedState = e;
		},
		useState: function(e) {
			e = hs(e);
			var t = e.queue, n = nc.bind(null, K, t);
			return t.dispatch = n, [e.memoizedState, n];
		},
		useDebugValue: Vs,
		useDeferredValue: function(e, t) {
			return Ws(es(), e, t);
		},
		useTransition: function() {
			var e = hs(!1);
			return e = Ks.bind(null, K, e.queue, !0, !1), es().memoizedState = e, [!1, e];
		},
		useSyncExternalStore: function(e, t, n) {
			var r = K, i = es();
			if (W) {
				if (n === void 0) throw Error(s(407));
				n = n();
			} else {
				if (n = t(), Xu === null) throw Error(s(349));
				Q & 127 || us(r, t, n);
			}
			i.memoizedState = n;
			var a = {
				value: n,
				getSnapshot: t
			};
			return i.queue = a, Ns(fs.bind(null, r, a, e), [e]), r.flags |= 2048, ks(9, { destroy: void 0 }, ds.bind(null, r, a, n, t), null), n;
		},
		useId: function() {
			var e = es(), t = Xu.identifierPrefix;
			if (W) {
				var n = Yi, r = Ji;
				n = (r & ~(1 << 32 - $e(r) - 1)).toString(32) + n, t = `_` + t + `R_` + n, n = Ho++, 0 < n && (t += `H` + n.toString(32)), t += `_`;
			} else n = Go++, t = `_` + t + `r_` + n.toString(32) + `_`;
			return e.memoizedState = t;
		},
		useHostTransitionStatus: Zs,
		useFormState: ws,
		useActionState: ws,
		useOptimistic: function(e) {
			var t = es();
			t.memoizedState = t.baseState = e;
			var n = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: null,
				lastRenderedState: null
			};
			return t.queue = n, t = ic.bind(null, K, !0, n), n.dispatch = t, [e, t];
		},
		useMemoCache: is,
		useCacheRefresh: function() {
			return es().memoizedState = ec.bind(null, K);
		},
		useEffectEvent: function(e) {
			var t = es(), n = { impl: e };
			return t.memoizedState = n, function() {
				if (X & 2) throw Error(s(440));
				return n.impl.apply(void 0, arguments);
			};
		}
	}, uc = {
		readContext: ba,
		use: rs,
		useCallback: Hs,
		useContext: ba,
		useEffect: Ps,
		useImperativeHandle: Bs,
		useInsertionEffect: Ls,
		useLayoutEffect: Rs,
		useMemo: Us,
		useReducer: os,
		useRef: As,
		useState: function() {
			return os(as);
		},
		useDebugValue: Vs,
		useDeferredValue: function(e, t) {
			return Gs(Y(), q.memoizedState, e, t);
		},
		useTransition: function() {
			var e = os(as)[0], t = Y().memoizedState;
			return [typeof e == `boolean` ? e : ns(e), t];
		},
		useSyncExternalStore: ls,
		useId: Qs,
		useHostTransitionStatus: Zs,
		useFormState: Ts,
		useActionState: Ts,
		useOptimistic: function(e, t) {
			return gs(Y(), q, e, t);
		},
		useMemoCache: is,
		useCacheRefresh: $s,
		useEffectEvent: Is
	}, dc = {
		readContext: ba,
		use: rs,
		useCallback: Hs,
		useContext: ba,
		useEffect: Ps,
		useImperativeHandle: Bs,
		useInsertionEffect: Ls,
		useLayoutEffect: Rs,
		useMemo: Us,
		useReducer: cs,
		useRef: As,
		useState: function() {
			return cs(as);
		},
		useDebugValue: Vs,
		useDeferredValue: function(e, t) {
			var n = Y();
			return q === null ? Ws(n, e, t) : Gs(n, q.memoizedState, e, t);
		},
		useTransition: function() {
			var e = cs(as)[0], t = Y().memoizedState;
			return [typeof e == `boolean` ? e : ns(e), t];
		},
		useSyncExternalStore: ls,
		useId: Qs,
		useHostTransitionStatus: Zs,
		useFormState: Os,
		useActionState: Os,
		useOptimistic: function(e, t) {
			var n = Y();
			return q === null ? (n.baseState = e, [e, n.queue.dispatch]) : gs(n, q, e, t);
		},
		useMemoCache: is,
		useCacheRefresh: $s,
		useEffectEvent: Is
	};
	function fc(e, t, n, r) {
		t = e.memoizedState, n = n(r, t), n = n == null ? t : D({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
	}
	var pc = {
		enqueueSetState: function(e, t, n) {
			e = e._reactInternals;
			var r = kd(), i = fo(r);
			i.payload = t, n != null && (i.callback = n), t = po(e, i, r), t !== null && (Md(t, e, r), mo(t, e, r));
		},
		enqueueReplaceState: function(e, t, n) {
			e = e._reactInternals;
			var r = kd(), i = fo(r);
			i.tag = 1, i.payload = t, n != null && (i.callback = n), t = po(e, i, r), t !== null && (Md(t, e, r), mo(t, e, r));
		},
		enqueueForceUpdate: function(e, t) {
			e = e._reactInternals;
			var n = kd(), r = fo(n);
			r.tag = 2, t != null && (r.callback = t), t = po(e, r, n), t !== null && (Md(t, e, n), mo(t, e, n));
		}
	};
	function mc(e, t, n, r, i, a, o) {
		return e = e.stateNode, typeof e.shouldComponentUpdate == `function` ? e.shouldComponentUpdate(r, a, o) : t.prototype && t.prototype.isPureReactComponent ? !Hr(n, r) || !Hr(i, a) : !0;
	}
	function hc(e, t, n, r) {
		e = t.state, typeof t.componentWillReceiveProps == `function` && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == `function` && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && pc.enqueueReplaceState(t, t.state, null);
	}
	function gc(e, t) {
		var n = t;
		if (`ref` in t) for (var r in n = {}, t) r !== `ref` && (n[r] = t[r]);
		if (e = e.defaultProps) for (var i in n === t && (n = D({}, n)), e) n[i] === void 0 && (n[i] = e[i]);
		return n;
	}
	function _c(e) {
		bi(e);
	}
	function vc(e) {
		console.error(e);
	}
	function yc(e) {
		bi(e);
	}
	function bc(e, t) {
		try {
			(0, e.onUncaughtError)(t.value, { componentStack: t.stack });
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function xc(e, t, n) {
		try {
			(0, e.onCaughtError)(n.value, {
				componentStack: n.stack,
				errorBoundary: t.tag === 1 ? t.stateNode : null
			});
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function Sc(e, t, n) {
		return n = fo(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
			bc(e, t);
		}, n;
	}
	function Cc(e) {
		return e = fo(e), e.tag = 3, e;
	}
	function wc(e, t, n, r) {
		var i = n.type.getDerivedStateFromError;
		if (typeof i == `function`) {
			var a = r.value;
			e.payload = function() {
				return i(a);
			}, e.callback = function() {
				xc(t, n, r);
			};
		}
		var o = n.stateNode;
		o !== null && typeof o.componentDidCatch == `function` && (e.callback = function() {
			xc(t, n, r), typeof i != `function` && (gd === null ? gd = /* @__PURE__ */ new Set([this]) : gd.add(this));
			var e = r.stack;
			this.componentDidCatch(r.value, { componentStack: e === null ? `` : e });
		});
	}
	function Tc(e, t, n, r, i) {
		if (n.flags |= 32768, typeof r == `object` && r && typeof r.then == `function`) {
			if (t = n.alternate, t !== null && _a(t, n, i, !0), n = Eo.current, n !== null) {
				switch (n.tag) {
					case 31:
					case 13:
					case 19: return Do === null ? Wd() : n.alternate === null && rd === 0 && (rd = 3), n.flags &= -257, n.flags |= 65536, n.lanes = i, r === qa ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = /* @__PURE__ */ new Set([r]) : t.add(r), pf(e, r, i)), !1;
					case 22: return n.flags |= 65536, r === qa ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
						transitions: null,
						markerInstances: null,
						retryQueue: /* @__PURE__ */ new Set([r])
					}, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = /* @__PURE__ */ new Set([r]) : n.add(r)), pf(e, r, i)), !1;
				}
				throw Error(s(435, n.tag));
			}
			return pf(e, r, i), Wd(), !1;
		}
		if (W) return t = Eo.current, t === null ? (r !== ra && (t = Error(s(423), { cause: r }), ua(Hi(t, n))), e = e.current.alternate, e.flags |= 65536, i &= -i, e.lanes |= i, r = Hi(r, n), i = Sc(e.stateNode, r, i), ho(e, i), rd !== 4 && (rd = 2)) : (!(t.flags & 65536) && (t.flags |= 256), t.flags |= 65536, t.lanes = i, r !== ra && (e = Error(s(422), { cause: r }), ua(Hi(e, n)))), !1;
		var a = Error(s(520), { cause: r });
		if (a = Hi(a, n), ld === null ? ld = [a] : ld.push(a), rd !== 4 && (rd = 2), t === null) return !0;
		r = Hi(r, n), n = t;
		do {
			switch (n.tag) {
				case 3: return n.flags |= 65536, e = i & -i, n.lanes |= e, e = Sc(n.stateNode, r, e), ho(n, e), !1;
				case 1:
					if (t = n.type, a = n.stateNode, !(n.flags & 128) && (typeof t.getDerivedStateFromError == `function` || a !== null && typeof a.componentDidCatch == `function` && (gd === null || !gd.has(a)))) return n.flags |= 65536, i &= -i, n.lanes |= i, i = Cc(i), wc(i, e, n, r), ho(n, i), !1;
					break;
				case 22: if (n.memoizedState !== null) return n.flags |= 65536, !1;
			}
			n = n.return;
		} while (n !== null);
		return !1;
	}
	var Ec = Error(s(461)), Dc = !1;
	function Oc(e, t, n, r) {
		t.child = e === null ? so(t, null, n, r) : oo(t, e.child, n, r);
	}
	function kc(e, t, n, r, i) {
		n = n.render;
		var a = t.ref;
		if (`ref` in r) {
			var o = {};
			for (var s in r) s !== `ref` && (o[s] = r[s]);
		} else o = r;
		return ya(t), r = Jo(e, t, n, o, a, i), s = Qo(), e !== null && !Dc ? (J(e, t, i), rl(e, t, i)) : (W && s && Qi(t), t.flags |= 1, Oc(e, t, r, i), t.child);
	}
	function Ac(e, t, n, r, i) {
		if (e === null) {
			var a = n.type;
			return typeof a == `function` && !Ni(a) && a.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = a, jc(e, t, a, r, i)) : (e = Ii(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
		}
		if (a = e.child, !il(e, i)) {
			var o = a.memoizedProps;
			if (n = n.compare, n = n === null ? Hr : n, n(o, r) && e.ref === t.ref) return rl(e, t, i);
		}
		return t.flags |= 1, e = Pi(a, r), e.ref = t.ref, e.return = t, t.child = e;
	}
	function jc(e, t, n, r, i) {
		if (e !== null) {
			var a = e.memoizedProps;
			if (Hr(a, r) && e.ref === t.ref) {
				if (Dc = !1, t.pendingProps = r = a, il(e, i)) e.flags & 131072 && (Dc = !0);
				else return t.lanes = e.lanes, rl(e, t, i);
			}
		}
		return zc(e, t, n, r, i);
	}
	function Mc(e, t, n, r) {
		var i = r.children, a = e === null ? null : e.memoizedState;
		if (e === null && t.stateNode === null && (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), r.mode === `hidden`) {
			if (t.flags & 128) {
				if (a = a === null ? n : a.baseLanes | n, e !== null) {
					for (r = t.child = e.child, i = 0; r !== null;) i = i | r.lanes | r.childLanes, r = r.sibling;
					r = i & ~a;
				} else r = 0, t.child = null;
				return Pc(e, t, a, n, r);
			}
			if (n & 536870912) t.memoizedState = {
				baseLanes: 0,
				cachePool: null
			}, e !== null && Ha(t, a === null ? null : a.cachePool), a === null ? wo() : Co(t, a), Ao(t);
			else return r = t.lanes = 536870912, Pc(e, t, a === null ? n : a.baseLanes | n, n, r);
		} else a === null ? (e !== null && Ha(t, null), wo(), jo()) : (Ha(t, a.cachePool), Co(t, a), jo(), t.memoizedState = null);
		return Oc(e, t, i, n), t.child;
	}
	function Nc(e, t) {
		return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), t.sibling;
	}
	function Pc(e, t, n, r, i) {
		var a = Va();
		return a = a === null ? null : {
			parent: Ea._currentValue,
			pool: a
		}, t.memoizedState = {
			baseLanes: n,
			cachePool: a
		}, e !== null && Ha(t, null), wo(), Ao(t), e !== null && _a(e, t, r, !0), t.childLanes = i, null;
	}
	function Fc(e, t) {
		return t = Jc({
			mode: t.mode,
			children: t.children
		}, e.mode), t.ref = e.ref, e.child = t, t.return = e, t;
	}
	function Ic(e, t, n) {
		return oo(t, e.child, null, n), e = Fc(t, t.pendingProps), e.flags |= 2, Mo(t), t.memoizedState = null, e;
	}
	function Lc(e, t, n) {
		var r = t.pendingProps, i = !!(t.flags & 128);
		if (t.flags &= -129, e === null) {
			if (W) {
				if (r.mode === `hidden`) return e = Fc(t, r), t.lanes = 536870912, e.memoizedState = {
					baseLanes: 0,
					cachePool: null
				}, Nc(null, e);
				if (ko(t), (e = U) ? (e = am(e, na), e = e !== null && e.data === `&` ? e : null, e !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: V === null ? null : {
						id: Ji,
						overflow: Yi
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = zi(e), n.return = t, t.child = n, H = t, U = null)) : e = null, e === null) throw ia(t);
				return t.lanes = 536870912, null;
			}
			return Fc(t, r);
		}
		var a = e.memoizedState;
		if (a !== null) {
			var o = a.dehydrated;
			if (ko(t), i) {
				if (t.flags & 256) t.flags &= -257, t = Ic(e, t, n);
				else if (t.memoizedState !== null) t.child = e.child, t.flags |= 128, t = null;
				else throw Error(s(558));
			} else if (Dc || _a(e, t, n, !1), i = (n & e.childLanes) !== 0, Dc || i) {
				if (xo.current === null) {
					if (r = Xu, r !== null && (o = _t(r, n), o !== 0 && o !== a.retryLane)) throw a.retryLane = o, Di(e, o), Md(r, e, o), Ec;
					Wd();
				}
				t = Ic(e, t, n);
			} else e = a.treeContext, U = lm(o.nextSibling), H = t, W = !0, ta = null, na = !1, e !== null && ea(t, e), t = Fc(t, r), t.flags |= 0x8001000;
			return t;
		}
		return e = Pi(e.child, {
			mode: r.mode,
			children: r.children
		}), e.ref = t.ref, t.child = e, e.return = t, e;
	}
	function Rc(e, t) {
		var n = t.ref;
		if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
		else {
			if (typeof n != `function` && typeof n != `object`) throw Error(s(284));
			(e === null || e.ref !== n) && (t.flags |= 4194816);
		}
	}
	function zc(e, t, n, r, i) {
		return ya(t), n = Jo(e, t, n, r, void 0, i), r = Qo(), e !== null && !Dc ? (J(e, t, i), rl(e, t, i)) : (W && r && Qi(t), t.flags |= 1, Oc(e, t, n, i), t.child);
	}
	function Bc(e, t, n, r, i, a) {
		return ya(t), t.updateQueue = null, n = Xo(t, r, n, i), Yo(e), r = Qo(), e !== null && !Dc ? (J(e, t, a), rl(e, t, a)) : (W && r && Qi(t), t.flags |= 1, Oc(e, t, n, a), t.child);
	}
	function Vc(e, t, n, r, i) {
		if (ya(t), t.stateNode === null) {
			var a = Ai, o = n.contextType;
			typeof o == `object` && o && (a = ba(o)), a = new n(r, a), t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, a.updater = pc, t.stateNode = a, a._reactInternals = t, a = t.stateNode, a.props = r, a.state = t.memoizedState, a.refs = {}, lo(t), o = n.contextType, a.context = typeof o == `object` && o ? ba(o) : Ai, a.state = t.memoizedState, o = n.getDerivedStateFromProps, typeof o == `function` && (fc(t, n, o, r), a.state = t.memoizedState), typeof n.getDerivedStateFromProps == `function` || typeof a.getSnapshotBeforeUpdate == `function` || typeof a.UNSAFE_componentWillMount != `function` && typeof a.componentWillMount != `function` || (o = a.state, typeof a.componentWillMount == `function` && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == `function` && a.UNSAFE_componentWillMount(), o !== a.state && pc.enqueueReplaceState(a, a.state, null), vo(t, r, a, i), _o(), a.state = t.memoizedState), typeof a.componentDidMount == `function` && (t.flags |= 4194308), r = !0;
		} else if (e === null) {
			a = t.stateNode;
			var s = t.memoizedProps, c = gc(n, s);
			a.props = c;
			var l = a.context, u = n.contextType;
			o = Ai, typeof u == `object` && u && (o = ba(u));
			var d = n.getDerivedStateFromProps;
			u = typeof d == `function` || typeof a.getSnapshotBeforeUpdate == `function`, s = t.pendingProps !== s, u || typeof a.UNSAFE_componentWillReceiveProps != `function` && typeof a.componentWillReceiveProps != `function` || (s || l !== o) && hc(t, a, r, o), co = !1;
			var f = t.memoizedState;
			a.state = f, vo(t, r, a, i), _o(), l = t.memoizedState, s || f !== l || co ? (typeof d == `function` && (fc(t, n, d, r), l = t.memoizedState), (c = co || mc(t, n, c, r, f, l, o)) ? (u || typeof a.UNSAFE_componentWillMount != `function` && typeof a.componentWillMount != `function` || (typeof a.componentWillMount == `function` && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == `function` && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == `function` && (t.flags |= 4194308)) : (typeof a.componentDidMount == `function` && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = l), a.props = r, a.state = l, a.context = o, r = c) : (typeof a.componentDidMount == `function` && (t.flags |= 4194308), r = !1);
		} else {
			a = t.stateNode, uo(e, t), o = t.memoizedProps, u = gc(n, o), a.props = u, d = t.pendingProps, f = a.context, l = n.contextType, c = Ai, typeof l == `object` && l && (c = ba(l)), s = n.getDerivedStateFromProps, (l = typeof s == `function` || typeof a.getSnapshotBeforeUpdate == `function`) || typeof a.UNSAFE_componentWillReceiveProps != `function` && typeof a.componentWillReceiveProps != `function` || (o !== d || f !== c) && hc(t, a, r, c), co = !1, f = t.memoizedState, a.state = f, vo(t, r, a, i), _o();
			var p = t.memoizedState;
			o !== d || f !== p || co || e !== null && e.dependencies !== null && va(e.dependencies) ? (typeof s == `function` && (fc(t, n, s, r), p = t.memoizedState), (u = co || mc(t, n, u, r, f, p, c) || e !== null && e.dependencies !== null && va(e.dependencies)) ? (l || typeof a.UNSAFE_componentWillUpdate != `function` && typeof a.componentWillUpdate != `function` || (typeof a.componentWillUpdate == `function` && a.componentWillUpdate(r, p, c), typeof a.UNSAFE_componentWillUpdate == `function` && a.UNSAFE_componentWillUpdate(r, p, c)), typeof a.componentDidUpdate == `function` && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == `function` && (t.flags |= 1024)) : (typeof a.componentDidUpdate != `function` || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != `function` || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = p), a.props = r, a.state = p, a.context = c, r = u) : (typeof a.componentDidUpdate != `function` || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != `function` || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), r = !1);
		}
		return a = r, Rc(e, t), r = !!(t.flags & 128), a || r ? (a = t.stateNode, n = r && typeof n.getDerivedStateFromError != `function` ? null : a.render(), t.flags |= 1, e !== null && r ? (t.child = oo(t, e.child, null, i), t.child = oo(t, null, n, i)) : Oc(e, t, n, i), t.memoizedState = a.state, e = t.child) : e = rl(e, t, i), e;
	}
	function Hc(e, t, n, r) {
		return ca(), t.flags |= 256, Oc(e, t, n, r), t.child;
	}
	var Uc = {
		dehydrated: null,
		treeContext: null,
		retryLane: 0,
		hydrationErrors: null
	};
	function Wc(e) {
		return {
			baseLanes: e,
			cachePool: Ua()
		};
	}
	function Gc(e, t, n) {
		return e = e === null ? 0 : e.childLanes & ~n, t && (e |= sd), e;
	}
	function Kc(e, t, n) {
		var r = t.pendingProps, i = !1, a = !!(t.flags & 128), o;
		if ((o = a) || (o = e !== null && e.memoizedState === null ? !1 : !!(No.current & 2)), o && (i = !0, t.flags &= -129), o = !!(t.flags & 32), t.flags &= -33, e === null) {
			if (W) {
				if (i ? Oo(t) : jo(), (e = U) ? (e = am(e, na), e = e !== null && e.data !== `&` ? e : null, e !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: V === null ? null : {
						id: Ji,
						overflow: Yi
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = zi(e), n.return = t, t.child = n, H = t, U = null)) : e = null, e === null) throw ia(t);
				return t.lanes = sm(e) ? 32 : 536870912, null;
			}
			return a = r.children, r = r.fallback, i ? (jo(), i = t.mode, a = Jc({
				mode: `hidden`,
				children: a
			}, i), r = Li(r, i, n, null), a.return = t, r.return = t, a.sibling = r, t.child = a, r = t.child, r.memoizedState = Wc(n), r.childLanes = Gc(e, o, n), t.memoizedState = Uc, Nc(null, r)) : (Oo(t), qc(t, a));
		}
		var s = e.memoizedState;
		if (s !== null) {
			var c = s.dehydrated;
			if (c !== null) return Xc(e, t, a, o, r, c, s, n);
		}
		return i ? (jo(), i = r.fallback, a = t.mode, s = e.child, c = s.sibling, r = Pi(s, {
			mode: `hidden`,
			children: r.children
		}), r.subtreeFlags = s.subtreeFlags & 0x47f00000, c === null ? (i = Li(i, a, n, null), i.flags |= 2) : i = Pi(c, i), i.return = t, r.return = t, r.sibling = i, t.child = r, Nc(null, r), r = t.child, i = e.child.memoizedState, i === null ? i = Wc(n) : (a = i.cachePool, a === null ? a = Ua() : (s = Ea._currentValue, a = a.parent === s ? a : {
			parent: s,
			pool: s
		}), i = {
			baseLanes: i.baseLanes | n,
			cachePool: a
		}), r.memoizedState = i, r.childLanes = Gc(e, o, n), t.memoizedState = Uc, Nc(e.child, r)) : (Oo(t), n = e.child, e = n.sibling, n = Pi(n, {
			mode: `visible`,
			children: r.children
		}), n.return = t, n.sibling = null, e !== null && (o = t.deletions, o === null ? (t.deletions = [e], t.flags |= 16) : o.push(e)), t.child = n, t.memoizedState = null, n);
	}
	function qc(e, t) {
		return t = Jc({
			mode: `visible`,
			children: t
		}, e.mode), t.return = e, e.child = t;
	}
	function Jc(e, t) {
		return e = Mi(22, e, null, t), e.lanes = 0, e;
	}
	function Yc(e, t, n) {
		return oo(t, e.child, null, n), e = qc(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
	}
	function Xc(e, t, n, r, i, a, o, c) {
		if (n) return t.flags & 256 ? (Oo(t), t.flags &= -257, Yc(e, t, c)) : t.memoizedState === null ? (jo(), a = i.fallback, o = t.mode, i = Jc({
			mode: `visible`,
			children: i.children
		}, o), a = Li(a, o, c, null), a.flags |= 2, i.return = t, a.return = t, i.sibling = a, t.child = i, oo(t, e.child, null, c), i = t.child, i.memoizedState = Wc(c), i.childLanes = Gc(e, r, c), t.memoizedState = Uc, Nc(null, i)) : (jo(), t.child = e.child, t.flags |= 128, null);
		if (Oo(t), sm(a)) {
			if (r = a.nextSibling && a.nextSibling.dataset) var l = r.dgst;
			return r = l, r !== `` && (i = Error(s(419)), i.stack = ``, i.digest = r, ua({
				value: i,
				source: null,
				stack: null
			})), Yc(e, t, c);
		}
		if (Dc || _a(e, t, c, !1), r = (c & e.childLanes) !== 0, Dc || r) {
			if (xo.current !== null) return Yc(e, t, c);
			if (r = Xu, r !== null && (i = _t(r, c), i !== 0 && i !== o.retryLane)) throw o.retryLane = i, Di(e, i), Md(r, e, i), Ec;
			return om(a) || Wd(), Yc(e, t, c);
		}
		return om(a) ? (t.flags |= 192, t.child = e.child, null) : (e = o.treeContext, U = lm(a.nextSibling), H = t, W = !0, ta = null, na = !1, e !== null && ea(t, e), t = qc(t, i.children), t.flags |= 0x8001000, t);
	}
	function Zc(e, t, n) {
		e.lanes |= t;
		var r = e.alternate;
		r !== null && (r.lanes |= t), ha(e.return, t, n);
	}
	function Qc(e) {
		for (var t = null; e !== null;) {
			var n = e.alternate;
			n !== null && Io(n) === null && (t = e), e = e.sibling;
		}
		return t;
	}
	function $c(e, t, n, r, i, a) {
		var o = e.memoizedState;
		o === null ? e.memoizedState = {
			isBackwards: t,
			rendering: null,
			renderingStartTime: 0,
			last: r,
			tail: n,
			tailMode: i,
			treeForkCount: a
		} : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = i, o.treeForkCount = a);
	}
	function el(e) {
		var t = e.child;
		for (e.child = null; t !== null;) {
			var n = t.sibling;
			t.sibling = e.child, e.child = t, t = n;
		}
	}
	function tl(e, t, n) {
		var r = t.pendingProps, i = r.revealOrder, a = r.tail;
		r = r.children;
		var o = No.current;
		if (t.flags & 128) return Po(t, o), null;
		var s = !!(o & 2);
		if (s ? (o = o & 1 | 2, t.flags |= 128) : o &= 1, Po(t, o), i === `backwards` && e !== null ? (el(e), Oc(e, t, r, n), el(e)) : Oc(e, t, r, n), r = W ? Ki : 0, !s && e !== null && e.flags & 128) e: for (e = t.child; e !== null;) {
			if (e.tag === 13) e.memoizedState !== null && Zc(e, n, t);
			else if (e.tag === 19) Zc(e, n, t);
			else if (e.child !== null) {
				e.child.return = e, e = e.child;
				continue;
			}
			if (e === t) break;
			for (; e.sibling === null;) {
				if (e.return === null || e.return === t) break e;
				e = e.return;
			}
			e.sibling.return = e.return, e = e.sibling;
		}
		switch (i) {
			case `backwards`:
				n = Qc(t.child), n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null, el(t)), $c(t, !0, i, null, a, r);
				break;
			case `unstable_legacy-backwards`:
				for (n = null, i = t.child, t.child = null; i !== null;) {
					if (e = i.alternate, e !== null && Io(e) === null) {
						t.child = i;
						break;
					}
					e = i.sibling, i.sibling = n, n = i, i = e;
				}
				$c(t, !0, n, null, a, r);
				break;
			case `together`:
				$c(t, !1, null, null, void 0, r);
				break;
			case `independent`:
				t.memoizedState = null;
				break;
			default: n = Qc(t.child), n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), $c(t, !1, i, n, a, r);
		}
		return t.child;
	}
	function nl(e, t, n) {
		var r = t.pendingProps;
		return pa(t, t.type, r.value), Oc(e, t, r.children, n), t.child;
	}
	function rl(e, t, n) {
		if (e !== null && (t.dependencies = e.dependencies), id |= t.lanes, (n & t.childLanes) === 0) {
			if (e !== null) {
				if (_a(e, t, n, !1), (n & t.childLanes) === 0) return null;
			} else return null;
		}
		if (e !== null && t.child !== e.child) throw Error(s(153));
		if (t.child !== null) {
			for (e = t.child, n = Pi(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = Pi(e, e.pendingProps), n.return = t;
			n.sibling = null;
		}
		return t.child;
	}
	function il(e, t) {
		return (e.lanes & t) !== 0 || (e = e.dependencies, !!(e !== null && va(e)));
	}
	function al(e, t, n) {
		switch (t.tag) {
			case 3:
				Ee(t, t.stateNode.containerInfo), pa(t, Ea, e.memoizedState.cache), ca();
				break;
			case 27:
			case 5:
				Oe(t);
				break;
			case 4:
				Ee(t, t.stateNode.containerInfo);
				break;
			case 10:
				pa(t, t.type, t.memoizedProps.value);
				break;
			case 31:
				if (t.memoizedState !== null) return t.flags |= 128, ko(t), null;
				break;
			case 13:
				var r = t.memoizedState;
				if (r !== null) {
					if (r.dehydrated !== null) return Oo(t), t.flags |= 128, null;
					r = _a(e, t, n, !1);
					var i = t.child.childLanes;
					return r || (n & i) !== 0 ? Kc(e, t, n) : (Oo(t), e = rl(e, t, n), e === null ? null : e.sibling);
				}
				Oo(t);
				break;
			case 19:
				if (t.flags & 128) return tl(e, t, n);
				if (i = !!(e.flags & 128), r = (n & t.childLanes) !== 0, r ||= (_a(e, t, n, !1), (n & t.childLanes) !== 0), i) {
					if (r) return tl(e, t, n);
					t.flags |= 128;
				}
				if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), Po(t, No.current), r) break;
				return null;
			case 22: return t.lanes = 0, Mc(e, t, n, t.pendingProps);
			case 24: pa(t, Ea, e.memoizedState.cache);
		}
		return rl(e, t, n);
	}
	function ol(e, t, n) {
		if (e !== null) {
			if (e.memoizedProps !== t.pendingProps) Dc = !0;
			else {
				if (!il(e, n) && !(t.flags & 128)) return Dc = !1, al(e, t, n);
				Dc = !!(e.flags & 131072);
			}
		} else Dc = !1, W && t.flags & 1048576 && Zi(t, Ki, t.index);
		switch (t.lanes = 0, t.tag) {
			case 16:
				e: {
					var r = t.pendingProps;
					if (e = Xa(t.elementType), t.type = e, typeof e == `function`) Ni(e) ? (r = gc(e, r), t.tag = 1, t = Vc(null, t, e, r, n)) : (t.tag = 0, t = zc(null, t, e, r, n));
					else {
						if (e != null) {
							var i = e.$$typeof;
							if (i === ne) {
								t.tag = 11, t = kc(null, t, e, r, n);
								break e;
							}
							if (i === ie) {
								t.tag = 14, t = Ac(null, t, e, r, n);
								break e;
							}
							if (i === N) {
								t.tag = 10, t.type = e, t = nl(null, t, n);
								break e;
							}
						}
						throw t = me(e) || e, Error(s(306, t, ``));
					}
				}
				return t;
			case 0: return zc(e, t, t.type, t.pendingProps, n);
			case 1: return r = t.type, i = gc(r, t.pendingProps), Vc(e, t, r, i, n);
			case 3:
				e: {
					if (Ee(t, t.stateNode.containerInfo), e === null) throw Error(s(387));
					r = t.pendingProps;
					var a = t.memoizedState;
					i = a.element, uo(e, t), vo(t, r, null, n);
					var o = t.memoizedState;
					if (r = o.cache, pa(t, Ea, r), r !== a.cache && ga(t, [Ea], n, !0), _o(), r = o.element, a.isDehydrated) {
						if (a = {
							element: r,
							isDehydrated: !1,
							cache: o.cache
						}, t.updateQueue.baseState = a, t.memoizedState = a, t.flags & 256) {
							t = Hc(e, t, r, n);
							break e;
						}
						if (r !== i) {
							i = Hi(Error(s(424)), t), ua(i), t = Hc(e, t, r, n);
							break e;
						}
						for (e = t.stateNode.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === `HTML` ? e.ownerDocument.body : e, U = lm(e.firstChild), H = t, W = !0, ta = null, na = !0, n = so(t, null, r, n), t.child = n; n;) n.flags = n.flags & -3 | 0x8001000, n = n.sibling;
					} else {
						if (ca(), r === i) {
							t = rl(e, t, n);
							break e;
						}
						Oc(e, t, r, n);
					}
					t = t.child;
				}
				return t;
			case 26: return Rc(e, t), e === null ? (n = Nm(t.type, null, t.pendingProps, null)) ? t.memoizedState = n : W || (t.stateNode = fp(t.type, t.pendingProps, we.current, t)) : t.memoizedState = Nm(t.type, e.memoizedProps, t.pendingProps, e.memoizedState), null;
			case 27: return Oe(t), e === null && W && (r = t.stateNode = hm(t.type, t.pendingProps, we.current), H = t, na = !0, i = U, Sp(t.type) ? (um = i, U = lm(r.firstChild)) : U = i), Oc(e, t, t.pendingProps.children, n), Rc(e, t), e === null && (t.flags |= 4194304), t.child;
			case 5: return e === null && W && ((i = r = U) && (r = rm(r, t.type, t.pendingProps, na), r === null ? i = !1 : (t.stateNode = r, H = t, U = lm(r.firstChild), na = !1, i = !0)), i || ia(t)), Oe(t), i = t.type, a = t.pendingProps, o = e === null ? null : e.memoizedProps, r = a.children, pp(i, a) ? r = null : o !== null && pp(i, o) && (t.flags |= 32), t.memoizedState !== null && (i = Jo(e, t, Zo, null, null, n), sh._currentValue = i), Rc(e, t), Oc(e, t, r, n), t.child;
			case 6: return e === null && W && ((e = n = U) && (n = im(n, t.pendingProps, na), n === null ? e = !1 : (t.stateNode = n, H = t, U = null, e = !0)), e || ia(t)), null;
			case 13: return Kc(e, t, n);
			case 4: return Ee(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = oo(t, null, r, n) : Oc(e, t, r, n), t.child;
			case 11: return kc(e, t, t.type, t.pendingProps, n);
			case 7: return r = t.pendingProps, Rc(e, t), Oc(e, t, r, n), t.child;
			case 8:
			case 12: return Oc(e, t, t.pendingProps.children, n), t.child;
			case 10: return nl(e, t, n);
			case 9: return i = t.type._context, r = t.pendingProps.children, ya(t), i = ba(i), r = r(i), t.flags |= 1, Oc(e, t, r, n), t.child;
			case 14: return Ac(e, t, t.type, t.pendingProps, n);
			case 15: return jc(e, t, t.type, t.pendingProps, n);
			case 19: return tl(e, t, n);
			case 31: return Lc(e, t, n);
			case 22: return Mc(e, t, n, t.pendingProps);
			case 24: return ya(t), r = ba(Ea), e === null ? (i = Va(), i === null && (i = Xu, a = Da(), i.pooledCache = a, a.refCount++, a !== null && (i.pooledCacheLanes |= n), i = a), t.memoizedState = {
				parent: r,
				cache: i
			}, lo(t), pa(t, Ea, i)) : ((e.lanes & n) !== 0 && (uo(e, t), vo(t, null, null, n), _o()), i = e.memoizedState, a = t.memoizedState, i.parent === r ? (r = a.cache, pa(t, Ea, r), r !== i.cache && ga(t, [Ea], n, !0)) : (i = {
				parent: r,
				cache: r
			}, t.memoizedState = i, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = i), pa(t, Ea, r))), Oc(e, t, t.pendingProps.children, n), t.child;
			case 30: return t.stateNode === null && (t.stateNode = {
				autoName: null,
				paired: null,
				clones: null,
				ref: null
			}), r = t.pendingProps, r.name != null && r.name !== `auto` ? t.flags |= e === null ? 18882560 : 18874368 : W && Qi(t), e !== null && e.memoizedProps.name !== r.name ? t.flags |= 4194816 : Rc(e, t), Oc(e, t, r.children, n), t.child;
			case 29: throw t.pendingProps;
		}
		throw Error(s(156, t.tag));
	}
	function sl(e) {
		e.flags |= 4;
	}
	function cl(e, t, n, r, i) {
		var a;
		if ((a = !!(e.mode & 32)) && (a = n === null ? Jm(t, r) : Jm(t, r) && (r.src !== n.src || r.srcSet !== n.srcSet)), a) {
			if (e.flags |= 16777216, (i & 335544128) === i) {
				if (e.stateNode.complete) e.flags |= 8192;
				else if (Vd()) e.flags |= 8192;
				else throw Za = qa, Ga;
			}
		} else e.flags &= -16777217;
	}
	function ll(e, t) {
		if (t.type !== `stylesheet` || t.state.loading & 4) e.flags &= -16777217;
		else if (e.flags |= 16777216, !Ym(t)) {
			if (Vd()) e.flags |= 8192;
			else throw Za = qa, Ga;
		}
	}
	function ul(e, t) {
		t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag === 22 ? 536870912 : dt(), e.lanes |= t, cd |= t);
	}
	function dl(e, t) {
		if (!W) switch (e.tailMode) {
			case `visible`: break;
			case `collapsed`:
				for (var n = e.tail, r = null; n !== null;) n.alternate !== null && (r = n), n = n.sibling;
				r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
				break;
			default:
				for (t = e.tail, n = null; t !== null;) t.alternate !== null && (n = t), t = t.sibling;
				n === null ? e.tail = null : n.sibling = null;
		}
	}
	function fl(e) {
		var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
		if (t) for (var i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 0x47f00000, r |= i.flags & 0x47f00000, i.return = e, i = i.sibling;
		else for (i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
		return e.subtreeFlags |= r, e.childLanes = n, t;
	}
	function pl(e, t, n) {
		var r = t.pendingProps;
		switch ($i(t), t.tag) {
			case 16:
			case 15:
			case 0:
			case 11:
			case 7:
			case 8:
			case 12:
			case 9:
			case 14:
			case 1: return fl(t), null;
			case 3: return n = t.stateNode, r = null, e !== null && (r = e.memoizedState.cache), t.memoizedState.cache !== r && (t.flags |= 2048), ma(Ea), De(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (sa(t) ? sl(t) : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, la())), fl(t), null;
			case 26:
				var i = t.type, a = t.memoizedState;
				return e === null ? (sl(t), a === null ? (fl(t), cl(t, i, null, r, n)) : (fl(t), ll(t, a))) : a ? a === e.memoizedState ? (fl(t), t.flags &= -16777217) : (sl(t), fl(t), ll(t, a)) : (e = e.memoizedProps, e !== r && sl(t), fl(t), cl(t, i, e, r, n)), null;
			case 27:
				if (ke(t), n = we.current, i = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && sl(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(s(166));
						return fl(t), t.subtreeFlags &= -33554433, null;
					}
					e = Se.current, sa(t) ? aa(t, e) : (e = hm(i, r, n), t.stateNode = e, sl(t));
				}
				return fl(t), t.subtreeFlags &= -33554433, null;
			case 5:
				if (ke(t), i = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && sl(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(s(166));
						return fl(t), t.subtreeFlags &= -33554433, null;
					}
					if (a = Se.current, sa(t)) aa(t, a);
					else {
						var o = lp(we.current);
						switch (a) {
							case 1:
								a = o.createElementNS(`http://www.w3.org/2000/svg`, i);
								break;
							case 2:
								a = o.createElementNS(`http://www.w3.org/1998/Math/MathML`, i);
								break;
							default: switch (i) {
								case `svg`:
									a = o.createElementNS(`http://www.w3.org/2000/svg`, i);
									break;
								case `math`:
									a = o.createElementNS(`http://www.w3.org/1998/Math/MathML`, i);
									break;
								case `script`:
									a = o.createElement(`div`), a.innerHTML = `<script><\/script>`, a = a.removeChild(a.firstChild);
									break;
								case `select`:
									a = typeof r.is == `string` ? o.createElement(`select`, { is: r.is }) : o.createElement(`select`), r.multiple ? a.multiple = !0 : r.size && (a.size = r.size);
									break;
								default: a = typeof r.is == `string` ? o.createElement(i, { is: r.is }) : o.createElement(i);
							}
						}
						a[Ct] = t, a[wt] = r;
						e: for (o = t.child; o !== null;) {
							if (o.tag === 5 || o.tag === 6) a.appendChild(o.stateNode);
							else if (o.tag !== 4 && o.tag !== 27 && o.child !== null) {
								o.child.return = o, o = o.child;
								continue;
							}
							if (o === t) break;
							for (; o.sibling === null;) {
								if (o.return === null || o.return === t) break e;
								o = o.return;
							}
							o.sibling.return = o.return, o = o.sibling;
						}
						switch (t.stateNode = a, np(a, i, r), i) {
							case `button`:
							case `input`:
							case `select`:
							case `textarea`:
								r = !!r.autoFocus;
								break;
							case `img`:
								r = !0;
								break;
							default: r = !1;
						}
						r && sl(t);
					}
				}
				return fl(t), t.subtreeFlags &= -33554433, cl(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, n), null;
			case 6:
				if (e && t.stateNode != null) e.memoizedProps !== r && sl(t);
				else {
					if (typeof r != `string` && t.stateNode === null) throw Error(s(166));
					if (e = we.current, sa(t)) {
						if (e = t.stateNode, n = t.memoizedProps, r = null, i = H, i !== null) switch (i.tag) {
							case 27:
							case 5: r = i.memoizedProps;
						}
						e[Ct] = t, e = !!(e.nodeValue === n || r !== null && !0 === r.suppressHydrationWarning || $f(e.nodeValue, n)), e || ia(t, !0);
					} else e = lp(e).createTextNode(r), e[Ct] = t, t.stateNode = e;
				}
				return fl(t), null;
			case 31:
				if (n = t.memoizedState, e === null || e.memoizedState !== null) {
					if (r = sa(t), n !== null) {
						if (e === null) {
							if (!r) throw Error(s(318));
							if (e = t.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(s(557));
							e[Ct] = t;
						} else ca(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						fl(t), e = !1;
					} else n = la(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
					if (!e) return t.flags & 256 ? (Mo(t), t) : (Mo(t), null);
					if (t.flags & 128) throw Error(s(558));
				}
				return fl(t), null;
			case 13:
				if (r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
					if (i = sa(t), r !== null && r.dehydrated !== null) {
						if (e === null) {
							if (!i) throw Error(s(318));
							if (i = t.memoizedState, i = i === null ? null : i.dehydrated, !i) throw Error(s(317));
							i[Ct] = t;
						} else ca(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						fl(t), i = !1;
					} else i = la(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = i), i = !0;
					if (!i) return t.flags & 256 ? (Mo(t), t) : (Mo(t), null);
				}
				return Mo(t), t.flags & 128 ? (t.lanes = n, t) : (n = r !== null, e = e !== null && e.memoizedState !== null, n && (r = t.child, i = null, r.alternate !== null && r.alternate.memoizedState !== null && r.alternate.memoizedState.cachePool !== null && (i = r.alternate.memoizedState.cachePool.pool), a = null, r.memoizedState !== null && r.memoizedState.cachePool !== null && (a = r.memoizedState.cachePool.pool), a !== i && (r.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), ul(t, t.updateQueue), fl(t), null);
			case 4: return De(), e === null && Uf(t.stateNode.containerInfo), t.flags |= 67108864, fl(t), null;
			case 10: return ma(t.type), fl(t), null;
			case 19:
				if (Fo(t), r = t.memoizedState, r === null) return fl(t), null;
				if (i = !!(t.flags & 128), a = r.rendering, a === null) {
					if (i) dl(r, !1);
					else {
						if (rd !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null;) {
							if (a = Io(e), a !== null) {
								for (t.flags |= 128, dl(r, !1), e = a.updateQueue, t.updateQueue = e, ul(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null;) Fi(n, e), n = n.sibling;
								return Po(t, No.current & 1 | 2), W && Xi(t, r.treeForkCount), t.child;
							}
							e = e.sibling;
						}
						r.tail !== null && He() > md && (t.flags |= 128, i = !0, dl(r, !1), t.lanes = 4194304);
					}
				} else {
					if (!i) {
						if (e = Io(a), e !== null) {
							if (t.flags |= 128, i = !0, e = e.updateQueue, t.updateQueue = e, ul(t, e), dl(r, !0), r.tail === null && r.tailMode !== `collapsed` && r.tailMode !== `visible` && !a.alternate && !W) return fl(t), null;
						} else 2 * He() - r.renderingStartTime > md && n !== 536870912 && (t.flags |= 128, i = !0, dl(r, !1), t.lanes = 4194304);
					}
					r.isBackwards ? (a.sibling = t.child, t.child = a) : (e = r.last, e === null ? t.child = a : e.sibling = a, r.last = a);
				}
				if (r.tail !== null) {
					e = r.tail;
					e: {
						for (n = e; n !== null;) {
							if (n.alternate !== null) {
								n = !1;
								break e;
							}
							n = n.sibling;
						}
						n = !0;
					}
					return r.rendering = e, r.tail = e.sibling, r.renderingStartTime = He(), e.sibling = null, a = No.current, a = i ? a & 1 | 2 : a & 1, r.tailMode === `visible` || r.tailMode === `collapsed` || !n || W ? Po(t, a) : (n = a, xe(Eo, t), xe(No, n), Do === null && (Do = t)), W && Xi(t, r.treeForkCount), e;
				}
				return fl(t), null;
			case 22:
			case 23: return Mo(t), To(), r = t.memoizedState !== null, e === null ? r && (t.flags |= 8192) : e.memoizedState !== null !== r && (t.flags |= 8192), r ? n & 536870912 && !(t.flags & 128) && (fl(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : fl(t), n = t.updateQueue, n !== null && ul(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), r = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (r = t.memoizedState.cachePool.pool), r !== n && (t.flags |= 2048), e !== null && be(Ba), null;
			case 24: return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), ma(Ea), fl(t), null;
			case 25: return null;
			case 30: return t.flags |= 33554432, fl(t), null;
		}
		throw Error(s(156, t.tag));
	}
	function ml(e, t) {
		switch ($i(t), t.tag) {
			case 1: return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 3: return ma(Ea), De(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
			case 26:
			case 27:
			case 5: return ke(t), null;
			case 31:
				if (t.memoizedState !== null) {
					if (Mo(t), t.alternate === null) throw Error(s(340));
					ca();
				}
				return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 13:
				if (Mo(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
					if (t.alternate === null) throw Error(s(340));
					ca();
				}
				return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 19: return Fo(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
			case 4: return De(), null;
			case 10: return ma(t.type), null;
			case 22:
			case 23: return Mo(t), To(), e !== null && be(Ba), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 24: return ma(Ea), null;
			default: return null;
		}
	}
	function hl(e, t) {
		switch ($i(t), t.tag) {
			case 3:
				ma(Ea), De();
				break;
			case 26:
			case 27:
			case 5:
				ke(t);
				break;
			case 4:
				De();
				break;
			case 31:
				t.memoizedState !== null && Mo(t);
				break;
			case 13:
				Mo(t);
				break;
			case 19:
				Fo(t);
				break;
			case 10:
				ma(t.type);
				break;
			case 22:
			case 23:
				Mo(t), To(), e !== null && be(Ba);
				break;
			case 24: ma(Ea);
		}
	}
	function gl(e, t) {
		try {
			var n = t.updateQueue, r = n === null ? null : n.lastEffect;
			if (r !== null) {
				var i = r.next;
				n = i;
				do {
					if ((n.tag & e) === e) {
						r = void 0;
						var a = n.create, o = n.inst;
						r = a(), o.destroy = r;
					}
					n = n.next;
				} while (n !== i);
			}
		} catch (e) {
			ff(t, t.return, e);
		}
	}
	function _l(e, t, n) {
		try {
			var r = t.updateQueue, i = r === null ? null : r.lastEffect;
			if (i !== null) {
				var a = i.next;
				r = a;
				do {
					if ((r.tag & e) === e) {
						var o = r.inst, s = o.destroy;
						if (s !== void 0) {
							o.destroy = void 0, i = t;
							var c = n, l = s;
							try {
								l();
							} catch (e) {
								ff(i, c, e);
							}
						}
					}
					r = r.next;
				} while (r !== a);
			}
		} catch (e) {
			ff(t, t.return, e);
		}
	}
	function vl(e) {
		var t = e.updateQueue;
		if (t !== null) {
			var n = e.stateNode;
			try {
				bo(t, n);
			} catch (t) {
				ff(e, e.return, t);
			}
		}
	}
	function yl(e, t, n) {
		n.props = gc(e.type, e.memoizedProps), n.state = e.memoizedState;
		try {
			n.componentWillUnmount();
		} catch (n) {
			ff(e, t, n);
		}
	}
	function bl(e, t) {
		try {
			var n = e.ref;
			if (n !== null) {
				switch (e.tag) {
					case 26:
					case 27:
					case 5:
						var r = e.stateNode;
						break;
					case 30:
						var i = e.stateNode, a = _i(e.memoizedProps, i);
						(i.ref === null || i.ref.name !== a) && (i.ref = Pp(a)), r = i.ref;
						break;
					case 7:
						if (e.stateNode === null) {
							var o = new Fp(e);
							h(e.child, !1, Qp, o, void 0, void 0), e.stateNode = o;
						}
						r = e.stateNode;
						break;
					default: r = e.stateNode;
				}
				typeof n == `function` ? e.refCleanup = n(r) : n.current = r;
			}
		} catch (n) {
			ff(e, t, n);
		}
	}
	function xl(e, t) {
		var n = e.ref, r = e.refCleanup;
		if (n !== null) {
			if (typeof r == `function`) try {
				r();
			} catch (n) {
				ff(e, t, n);
			} finally {
				e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
			}
			else if (typeof n == `function`) try {
				n(null);
			} catch (n) {
				ff(e, t, n);
			}
			else n.current = null;
		}
	}
	function Sl(e, t) {
		if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null) for (var n = 0; n < t.length; n++) em(e.stateNode, t[n]);
	}
	function Cl(e) {
		for (var t = e.return; t !== null && (El(t) && em(e.stateNode, t.stateNode), !Tl(t));) t = t.return;
	}
	function wl(e) {
		for (var t = e.return; t !== null && (El(t) && tm(e.stateNode, t.stateNode), !Tl(t));) t = t.return;
	}
	function Tl(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 27;
	}
	function El(e) {
		return e && e.tag === 7 && e.stateNode !== null;
	}
	function Dl(e) {
		var t = e.type, n = e.memoizedProps, r = e.stateNode;
		try {
			switch (t) {
				case `button`:
				case `input`:
				case `select`:
				case `textarea`:
					n.autoFocus && r.focus();
					break;
				case `img`: n.src ? r.src = n.src : n.srcSet && (r.srcset = n.srcSet);
			}
		} catch (t) {
			ff(e, e.return, t);
		}
	}
	function Ol(e, t, n) {
		try {
			var r = e.stateNode;
			ip(r, e.type, n, t), r[wt] = t;
		} catch (t) {
			ff(e, e.return, t);
		}
	}
	function kl(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Sp(e.type) || e.tag === 4;
	}
	function Al(e) {
		e: for (;;) {
			for (; e.sibling === null;) {
				if (e.return === null || kl(e.return)) return null;
				e = e.return;
			}
			for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
				if (e.tag === 27 && Sp(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
				e.child.return = e, e = e.child;
			}
			if (!(e.flags & 2)) return e.stateNode;
		}
	}
	function jl(e, t, n, r) {
		var i = e.tag;
		if (i === 5 || i === 6) i = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === `HTML` ? n.ownerDocument.body : n).insertBefore(i, t) : (t = n.nodeType === 9 ? n.body : n.nodeName === `HTML` ? n.ownerDocument.body : n, t.appendChild(i), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = yn)), Sl(e, r), R = !0;
		else if (i !== 4 && (i === 27 && (Sl(e, r), r = null, Sp(e.type) && (n = e.stateNode, t = null)), e = e.child, e !== null)) for (jl(e, t, n, r), e = e.sibling; e !== null;) jl(e, t, n, r), e = e.sibling;
	}
	function Ml(e, t, n, r) {
		var i = e.tag;
		if (i === 5 || i === 6) i = e.stateNode, t ? n.insertBefore(i, t) : n.appendChild(i), Sl(e, r), R = !0;
		else if (i !== 4 && (i === 27 && (Sl(e, r), r = null, Sp(e.type) && (n = e.stateNode)), e = e.child, e !== null)) for (Ml(e, t, n, r), e = e.sibling; e !== null;) Ml(e, t, n, r), e = e.sibling;
	}
	function Nl(e) {
		var t = e.stateNode, n = e.memoizedProps;
		try {
			for (var r = e.type, i = t.attributes; i.length;) t.removeAttributeNode(i[0]);
			np(t, r, n), t[Ct] = e, t[wt] = n;
		} catch (t) {
			ff(e, e.return, t);
		}
	}
	var Pl = !1, Fl = null;
	function Il(e) {
		(e.tag === 30 || e.subtreeFlags & 33554432) && (Pl = !0);
	}
	var Ll = null;
	function Rl() {
		var e = Ll;
		return Ll = null, e;
	}
	var zl = 0;
	function Bl(e, t, n, r, i) {
		return zl = 0, Vl(e.child, t, n, r, i);
	}
	function Vl(e, t, n, r, i) {
		for (var a = !1; e !== null;) {
			if (e.tag === 5) {
				var o = e.stateNode;
				if (r !== null) {
					var s = Op(o);
					r.push(s), s.view && (a = !0);
				} else a || Op(o).view && (a = !0);
				Pl = !0, Tp(o, zl === 0 ? t : t + `_` + zl, n), zl++;
			} else e.tag === 22 && e.memoizedState !== null || e.tag === 30 && i || Vl(e.child, t, n, r, i) && (a = !0);
			e = e.sibling;
		}
		return a;
	}
	function Hl(e, t) {
		for (; e !== null;) e.tag === 5 ? Ep(e.stateNode, e.memoizedProps) : e.tag === 22 && e.memoizedState !== null || e.tag === 30 && t || Hl(e.child, t), e = e.sibling;
	}
	function Ul(e) {
		if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
			if ((e.tag !== 22 || e.memoizedState === null) && (Ul(e), e.tag === 30 && e.flags & 18874368 && e.stateNode.paired)) {
				var t = e.memoizedProps;
				if (t.name == null || t.name === `auto`) throw Error(s(544));
				var n = t.name;
				t = yi(t.default, t.share), t !== `none` && (Bl(e, n, t, null, !1) || Hl(e.child, !1));
			}
			e = e.sibling;
		}
	}
	function Wl(e, t) {
		if (e.tag === 30) {
			var n = e.stateNode, r = e.memoizedProps, i = _i(r, n), a = yi(r.default, n.paired ? r.share : r.enter);
			a === `none` ? Ul(e) : Bl(e, i, a, null, !1) ? (Ul(e), n.paired || t || jd(e, r.onEnter)) : Hl(e.child, !1);
		} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) Wl(e, t), e = e.sibling;
		else Ul(e);
	}
	function Gl(e) {
		if (Fl !== null && Fl.size !== 0) {
			var t = Fl;
			if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
				if (e.tag !== 22 || e.memoizedState === null) {
					if (e.tag === 30 && e.flags & 18874368) {
						var n = e.memoizedProps, r = n.name;
						if (r != null && r !== `auto`) {
							var i = t.get(r);
							if (i !== void 0) {
								var a = yi(n.default, n.share);
								if (a !== `none` && (Bl(e, r, a, null, !1) ? (a = e.stateNode, i.paired = a, a.paired = i, jd(e, n.onShare)) : Hl(e.child, !1)), t.delete(r), t.size === 0) break;
							}
						}
					}
					Gl(e);
				}
				e = e.sibling;
			}
		}
	}
	function Kl(e) {
		if (e.tag === 30) {
			var t = e.memoizedProps, n = _i(t, e.stateNode), r = Fl === null ? void 0 : Fl.get(n), i = yi(t.default, r === void 0 ? t.exit : t.share);
			i !== `none` && (Bl(e, n, i, null, !1) ? r === void 0 ? jd(e, t.onExit) : (i = e.stateNode, r.paired = i, i.paired = r, Fl.delete(n), jd(e, t.onShare)) : Hl(e.child, !1)), Fl !== null && Gl(e);
		} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) Kl(e), e = e.sibling;
		else Fl !== null && Gl(e);
	}
	function ql(e) {
		for (e = e.child; e !== null;) {
			if (e.tag === 30) {
				var t = e.memoizedProps, n = _i(t, e.stateNode);
				t = yi(t.default, t.update), e.flags &= -5, t !== `none` && Bl(e, n, t, e.memoizedState = [], !1);
			} else e.subtreeFlags & 33554432 && ql(e);
			e = e.sibling;
		}
	}
	function Jl(e) {
		if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
			if (e.tag !== 22 || e.memoizedState === null) {
				if (e.tag === 30 && e.flags & 18874368) {
					var t = e.stateNode;
					t.paired !== null && (t.paired = null, Hl(e.child, !1));
				}
				Jl(e);
			}
			e = e.sibling;
		}
	}
	function Yl(e) {
		if (e.tag === 30) e.stateNode.paired = null, Hl(e.child, !1), Jl(e);
		else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) Yl(e), e = e.sibling;
		else Jl(e);
	}
	function Xl(e) {
		for (e = e.child; e !== null;) e.tag === 30 ? Hl(e.child, !1) : e.subtreeFlags & 33554432 && Xl(e), e = e.sibling;
	}
	function Zl(e, t, n, r, i, a, o) {
		for (var s = !1; t !== null;) {
			if (t.tag === 5) {
				var c = t.stateNode;
				if (a !== null && zl < a.length) {
					var l = a[zl], u = Op(c);
					(l.view || u.view) && (s = !0);
					var d;
					if (d = !(e.flags & 4)) {
						if (u.clip) d = !0;
						else {
							d = l.rect;
							var f = u.rect;
							d = d.y !== f.y || d.x !== f.x || d.height !== f.height || d.width !== f.width;
						}
					}
					d && (e.flags |= 4), u.abs ? u = !l.abs : (l = l.rect, u = u.rect, u = l.height !== u.height || l.width !== u.width), u && (e.flags |= 32);
				} else e.flags |= 32;
				e.flags & 4 && Tp(c, zl === 0 ? n : n + `_` + zl, i), s && e.flags & 4 || (Ll === null && (Ll = []), Ll.push(c, zl === 0 ? r : r + `_` + zl, t.memoizedProps)), zl++;
			} else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && o ? e.flags |= t.flags & 32 : Zl(e, t.child, n, r, i, a, o) && (s = !0));
			t = t.sibling;
		}
		return s;
	}
	function Ql(e, t) {
		for (e = e.child; e !== null;) {
			if (e.tag === 30) {
				var n = e.memoizedProps, r = e.stateNode, i = _i(n, r), a = yi(n.default, n.update);
				if (t) {
					r = r.clones;
					var o = r === null ? null : r.map(kp);
				} else o = e.memoizedState, e.memoizedState = null;
				r = e;
				var s = e.child;
				zl = 0, i = Zl(r, s, i, i, a, o, !1), e.flags & 4 && i && (t || jd(e, n.onUpdate));
			} else e.subtreeFlags & 33554432 && Ql(e, t);
			e = e.sibling;
		}
	}
	var $l = !1, eu = !1, tu = !1, nu = !1, ru = typeof WeakSet == `function` ? WeakSet : Set, iu = null, au = !1, ou = !1, su = !1, cu = !1;
	function lu(e, t, n) {
		if (e = e.containerInfo, sp = gh, e = qr(e), Jr(e)) {
			if (`selectionStart` in e) var r = {
				start: e.selectionStart,
				end: e.selectionEnd
			};
			else e: {
				r = (r = e.ownerDocument) && r.defaultView || window;
				var i = r.getSelection && r.getSelection();
				if (i && i.rangeCount !== 0) {
					r = i.anchorNode;
					var a = i.anchorOffset, o = i.focusNode;
					i = i.focusOffset;
					try {
						r.nodeType, o.nodeType;
					} catch {
						r = null;
						break e;
					}
					var s = 0, c = -1, l = -1, u = 0, d = 0, f = e, p = null;
					t: for (;;) {
						for (var m; f !== r || a !== 0 && f.nodeType !== 3 || (c = s + a), f !== o || i !== 0 && f.nodeType !== 3 || (l = s + i), f.nodeType === 3 && (s += f.nodeValue.length), (m = f.firstChild) !== null;) p = f, f = m;
						for (;;) {
							if (f === e) break t;
							if (p === r && ++u === a && (c = s), p === o && ++d === i && (l = s), (m = f.nextSibling) !== null) break;
							f = p, p = f.parentNode;
						}
						f = m;
					}
					r = c === -1 || l === -1 ? null : {
						start: c,
						end: l
					};
				} else r = null;
			}
			r ||= {
				start: 0,
				end: 0
			};
		} else r = null;
		for (cp = {
			focusedElem: e,
			selectionRange: r
		}, gh = !1, n = (n & 335544064) === n, iu = t, t = n ? 9270 : 1024; iu !== null;) {
			if (e = iu, n && (r = e.deletions, r !== null)) for (a = 0; a < r.length; a++) n && Kl(r[a]);
			if (e.alternate === null && e.flags & 2) n && Il(e), uu(n);
			else {
				if (e.tag === 22) {
					if (r = e.alternate, e.memoizedState !== null) {
						r !== null && r.memoizedState === null && n && Kl(r), uu(n);
						continue;
					}
					if (r !== null && r.memoizedState !== null) {
						n && Il(e), uu(n);
						continue;
					}
				}
				r = e.child, (e.subtreeFlags & t) !== 0 && r !== null ? (r.return = e, iu = r) : (n && ql(e), uu(n));
			}
		}
		Fl = null;
	}
	function uu(e) {
		for (; iu !== null;) {
			var t = iu, n = e, r = t.alternate, i = t.flags;
			switch (t.tag) {
				case 0:
				case 11:
				case 15: break;
				case 1:
					if (i & 1024 && r !== null) {
						n = void 0, i = r.memoizedProps, r = r.memoizedState;
						var a = t.stateNode;
						try {
							var o = gc(t.type, i);
							n = a.getSnapshotBeforeUpdate(o, r), a.__reactInternalSnapshotBeforeUpdate = n;
						} catch (e) {
							ff(t, t.return, e);
						}
					}
					break;
				case 3:
					if (i & 1024) {
						if (r = t.stateNode.containerInfo, n = r.nodeType, n === 9) nm(r);
						else if (n === 1) switch (r.nodeName) {
							case `HEAD`:
							case `HTML`:
							case `BODY`:
								nm(r);
								break;
							default: r.textContent = ``;
						}
					}
					break;
				case 5:
				case 26:
				case 27:
				case 6:
				case 4:
				case 17: break;
				case 30:
					n && r !== null && (n = _i(r.memoizedProps, r.stateNode), i = t.memoizedProps, i = yi(i.default, i.update), i !== `none` && Bl(r, n, i, r.memoizedState = [], !0));
					break;
				default: if (i & 1024) throw Error(s(163));
			}
			if (r = t.sibling, r !== null) {
				r.return = t.return, iu = r;
				break;
			}
			iu = t.return;
		}
	}
	function du(e, t, n) {
		var r = n.flags;
		switch (n.tag) {
			case 0:
			case 11:
			case 15:
				ju(e, n), r & 4 && gl(5, n);
				break;
			case 1:
				if (ju(e, n), r & 4) {
					if (e = n.stateNode, t === null) try {
						e.componentDidMount();
					} catch (e) {
						ff(n, n.return, e);
					}
					else {
						var i = gc(n.type, t.memoizedProps);
						t = t.memoizedState;
						try {
							e.componentDidUpdate(i, t, e.__reactInternalSnapshotBeforeUpdate);
						} catch (e) {
							ff(n, n.return, e);
						}
					}
				}
				r & 64 && vl(n), r & 512 && bl(n, n.return);
				break;
			case 3:
				if (ju(e, n), r & 64 && (e = n.updateQueue, e !== null)) {
					if (t = null, n.child !== null) switch (n.child.tag) {
						case 27:
						case 5:
						case 1: t = n.child.stateNode;
					}
					try {
						bo(e, t);
					} catch (e) {
						ff(n, n.return, e);
					}
				}
				break;
			case 27: t === null && r & 4 && Nl(n);
			case 26:
			case 5:
				ju(e, n), t === null && r & 4 && Dl(n), r & 512 && bl(n, n.return);
				break;
			case 12:
				ju(e, n);
				break;
			case 31:
				ju(e, n), r & 4 && bu(e, n);
				break;
			case 13:
				ju(e, n), r & 4 && xu(e, n), r & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (n = gf.bind(null, n), cm(e, n))));
				break;
			case 22:
				if (r = n.memoizedState !== null || $l, !r) {
					var a = t !== null && t.memoizedState !== null || eu;
					t = $l, i = eu, $l = r, (eu = a) && !i ? (r = 2, n.subtreeFlags & 8772 && (r |= 1), Nu(e, n, r)) : ju(e, n), $l = t, eu = i;
				}
				break;
			case 30:
				ju(e, n), r & 512 && bl(n, n.return);
				break;
			case 7: r & 512 && bl(n, n.return);
			default: ju(e, n);
		}
	}
	function fu(e, t) {
		for (e = e.child; e !== null;) pu(e, t), e = e.sibling;
	}
	function pu(e, t) {
		switch (e.tag) {
			case 5:
			case 26:
				try {
					var n = e.stateNode;
					if (t) {
						var r = n.style;
						typeof r.setProperty == `function` ? r.setProperty(`display`, `none`, `important`) : r.display = `none`;
					} else {
						var i = e.stateNode, a = e.memoizedProps.style, o = a != null && a.hasOwnProperty(`display`) ? a.display : null;
						i.style.display = o == null || typeof o == `boolean` ? `` : (`` + o).trim();
					}
				} catch (t) {
					ff(e, e.return, t);
				}
				mu(e, t);
				break;
			case 6:
				try {
					e.stateNode.nodeValue = t ? `` : e.memoizedProps, R = !0;
				} catch (t) {
					ff(e, e.return, t);
				}
				break;
			case 18:
				try {
					var s = e.stateNode;
					t ? wp(s, !0) : wp(e.stateNode, !1);
				} catch (t) {
					ff(e, e.return, t);
				}
				break;
			case 22:
			case 23:
				e.memoizedState === null && fu(e, t);
				break;
			default: fu(e, t);
		}
	}
	function mu(e, t) {
		if (e.subtreeFlags & 67108864) for (e = e.child; e !== null;) {
			e: {
				var n = e, r = t;
				switch (n.tag) {
					case 4:
						pu(n, r);
						break e;
					case 22:
						n.memoizedState === null && mu(n, r);
						break e;
					default: mu(n, r);
				}
			}
			e = e.sibling;
		}
	}
	function hu(e) {
		var t = e.alternate;
		t !== null && (e.alternate = null, hu(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && Mt(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
	}
	var gu = null, _u = !1;
	function vu(e, t, n) {
		for (n = n.child; n !== null;) yu(e, t, n), n = n.sibling;
	}
	function yu(e, t, n) {
		if (L && typeof L.onCommitFiberUnmount == `function`) try {
			L.onCommitFiberUnmount(Ze, n);
		} catch {}
		switch (n.tag) {
			case 26:
				eu || xl(n, t), vu(e, t, n), n.memoizedState ? n.memoizedState.count-- : n.stateNode && !eu && (n = n.stateNode, n.parentNode.removeChild(n));
				break;
			case 27:
				eu || xl(n, t), wl(n);
				var r = gu, i = _u;
				Sp(n.type) && (gu = n.stateNode, _u = !1), vu(e, t, n), gm(n.stateNode, n.type, n.memoizedProps), gu = r, _u = i;
				break;
			case 5: eu || xl(n, t), wl(n);
			case 6:
				if (n.tag === 6 && wl(n), r = gu, i = _u, gu = null, vu(e, t, n), gu = r, _u = i, gu !== null) {
					if (_u) try {
						(gu.nodeType === 9 ? gu.body : gu.nodeName === `HTML` ? gu.ownerDocument.body : gu).removeChild(n.stateNode), R = !0;
					} catch (e) {
						ff(n, t, e);
					}
					else try {
						gu.removeChild(n.stateNode), R = !0;
					} catch (e) {
						ff(n, t, e);
					}
				}
				break;
			case 18:
				gu !== null && (_u ? (e = gu, Cp(e.nodeType === 9 ? e.body : e.nodeName === `HTML` ? e.ownerDocument.body : e, n.stateNode), Hh(e)) : Cp(gu, n.stateNode));
				break;
			case 4:
				r = gu, i = _u, gu = n.stateNode.containerInfo, _u = !0, vu(e, t, n), gu = r, _u = i;
				break;
			case 0:
			case 11:
			case 14:
			case 15:
				_l(2, n, t), eu || _l(4, n, t), vu(e, t, n);
				break;
			case 1:
				eu || (xl(n, t), r = n.stateNode, typeof r.componentWillUnmount == `function` && yl(n, t, r)), vu(e, t, n);
				break;
			case 21:
				vu(e, t, n);
				break;
			case 22:
				eu = (r = eu) || n.memoizedState !== null, vu(e, t, n), eu = r;
				break;
			case 30:
				xl(n, t), vu(e, t, n);
				break;
			case 7:
				eu || xl(n, t), vu(e, t, n);
				break;
			default: vu(e, t, n);
		}
	}
	function bu(e, t) {
		if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
			e = e.dehydrated;
			try {
				Hh(e);
			} catch (e) {
				ff(t, t.return, e);
			}
		}
	}
	function xu(e, t) {
		if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null)))) try {
			Hh(e);
		} catch (e) {
			ff(t, t.return, e);
		}
	}
	function Su(e) {
		switch (e.tag) {
			case 31:
			case 13:
			case 19:
				var t = e.stateNode;
				return t === null && (t = e.stateNode = new ru()), t;
			case 22: return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new ru()), t;
			default: throw Error(s(435, e.tag));
		}
	}
	function Cu(e, t) {
		var n = Su(e);
		t.forEach(function(t) {
			if (!n.has(t)) {
				n.add(t);
				var r = _f.bind(null, e, t);
				t.then(r, r);
			}
		});
	}
	function wu(e, t, n) {
		var r = t.deletions;
		if (r !== null) for (var i = 0; i < r.length; i++) {
			var a = r[i], o = e, c = t, l = c;
			e: for (; l !== null;) {
				switch (l.tag) {
					case 27:
						if (Sp(l.type)) {
							gu = l.stateNode, _u = !1;
							break e;
						}
						break;
					case 5:
						gu = l.stateNode, _u = !1;
						break e;
					case 3:
					case 4:
						gu = l.stateNode.containerInfo, _u = !0;
						break e;
				}
				l = l.return;
			}
			if (gu === null) throw Error(s(160));
			yu(o, c, a), gu = null, _u = !1, o = a.alternate, o !== null && (o.return = null), a.return = null;
		}
		if (t.subtreeFlags & 13886) for (t = t.child; t !== null;) Eu(t, e, n), t = t.sibling;
	}
	var Tu = null;
	function Eu(e, t, n) {
		var r = e.alternate, i = e.flags;
		switch (e.tag) {
			case 0:
			case 11:
			case 14:
			case 15:
				if (i & 4 && (r = e.updateQueue, r = r === null ? null : r.events, r !== null)) for (var a = 0; a < r.length; a++) {
					var o = r[a];
					o.ref.impl = o.nextImpl;
				}
				wu(t, e, n), Du(e), i & 4 && (_l(3, e, e.return), gl(3, e), _l(5, e, e.return));
				break;
			case 1:
				wu(t, e, n), Du(e), i & 512 && (eu || r === null || xl(r, r.return)), i & 64 && $l && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? t : n.concat(t))));
				break;
			case 26:
				if (a = Tu, wu(t, e, n), Du(e), i & 512 && (eu || r === null || xl(r, r.return)), i & 4) {
					if (i = r === null ? null : r.memoizedState, n = e.memoizedState, r === null) {
						if (n === null) {
							if (e.stateNode === null) {
								if ($l) e.stateNode = fp(e.type, e.memoizedProps, t.containerInfo, e);
								else {
									e: {
										t = e.type, n = e.memoizedProps, i = a.ownerDocument || a;
										t: switch (t) {
											case `title`:
												r = i.getElementsByTagName(`title`)[0], (!r || r[At] || r[Ct] || r.namespaceURI === `http://www.w3.org/2000/svg` || r.hasAttribute(`itemprop`)) && (r = i.createElement(t), i.head.insertBefore(r, i.querySelector(`head > title`))), np(r, t, n), r[Ct] = e, Lt(r), t = r;
												break e;
											case `link`:
												if (a = Gm(`link`, `href`, i).get(t + (n.href || ``))) {
													for (o = 0; o < a.length; o++) if (r = a[o], r.getAttribute(`href`) === (n.href == null || n.href === `` ? null : n.href) && r.getAttribute(`rel`) === (n.rel == null ? null : n.rel) && r.getAttribute(`title`) === (n.title == null ? null : n.title) && r.getAttribute(`crossorigin`) === (n.crossOrigin == null ? null : n.crossOrigin)) {
														a.splice(o, 1);
														break t;
													}
												}
												r = i.createElement(t), np(r, t, n), i.head.appendChild(r);
												break;
											case `meta`:
												if (a = Gm(`meta`, `content`, i).get(t + (n.content || ``))) {
													for (o = 0; o < a.length; o++) if (r = a[o], r.getAttribute(`content`) === (n.content == null ? null : `` + n.content) && r.getAttribute(`name`) === (n.name == null ? null : n.name) && r.getAttribute(`property`) === (n.property == null ? null : n.property) && r.getAttribute(`http-equiv`) === (n.httpEquiv == null ? null : n.httpEquiv) && r.getAttribute(`charset`) === (n.charSet == null ? null : n.charSet)) {
														a.splice(o, 1);
														break t;
													}
												}
												r = i.createElement(t), np(r, t, n), i.head.appendChild(r);
												break;
											default: throw Error(s(468, t));
										}
										r[Ct] = e, Lt(r), t = r;
									}
									e.stateNode = t;
								}
							} else $l || Km(a, e.type, e.stateNode);
						} else e.stateNode = Bm(a, n, e.memoizedProps);
					} else i === n ? n === null && e.stateNode !== null && Ol(e, e.memoizedProps, r.memoizedProps) : (i === null ? (t = r.stateNode, t === null || eu || t.parentNode.removeChild(t)) : i.count--, n === null ? $l || Km(a, e.type, e.stateNode) : Bm(a, n, e.memoizedProps));
				}
				break;
			case 27:
				wu(t, e, n), Du(e), i & 512 && (eu || r === null || xl(r, r.return)), r !== null && i & 4 && Ol(e, e.memoizedProps, r.memoizedProps);
				break;
			case 5:
				if (a = tu, tu = !1, wu(t, e, n), tu = a, Du(e), i & 512 && (eu || r === null || xl(r, r.return)), e.flags & 32) {
					t = e.stateNode;
					try {
						dn(t, ``), R = !0;
					} catch (t) {
						ff(e, e.return, t);
					}
				}
				i & 4 && e.stateNode != null && (t = e.memoizedProps, Ol(e, t, r === null ? t : r.memoizedProps)), i & 1024 && (nu = !0);
				break;
			case 6:
				if (wu(t, e, n), Du(e), i & 4) {
					if (e.stateNode === null) throw Error(s(162));
					t = e.memoizedProps, n = e.stateNode;
					try {
						n.nodeValue = t, R = !0;
					} catch (t) {
						ff(e, e.return, t);
					}
				}
				break;
			case 3:
				if (R = !1, Wm = null, a = Tu, Tu = bm(t.containerInfo), wu(t, e, n), Tu = a, Du(e), i & 4 && r !== null && r.memoizedState.isDehydrated) try {
					Hh(t.containerInfo);
				} catch (t) {
					ff(e, e.return, t);
				}
				nu && (nu = !1, Ou(e)), R = !1;
				break;
			case 4:
				i = tu, tu = $l, r = qt(), a = Tu, Tu = bm(e.stateNode.containerInfo), wu(t, e, n), Du(e), Tu = a, R && ou && (su = !0), R = r, tu = i;
				break;
			case 12:
				wu(t, e, n), Du(e);
				break;
			case 31:
				wu(t, e, n), Du(e), i & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Cu(e, t)));
				break;
			case 13:
				wu(t, e, n), Du(e), e.child.flags & 8192 && e.memoizedState !== null != (r !== null && r.memoizedState !== null) && (fd = He()), i & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Cu(e, t)));
				break;
			case 22:
				a = e.memoizedState !== null, o = r !== null && r.memoizedState !== null;
				var c = $l, l = eu, u = tu;
				$l = c || a, tu = u || a, eu = l || o, wu(t, e, n), eu = l, tu = u, $l = c, Du(e), i & 8192 && (t = e.stateNode, t._visibility = a ? t._visibility & -2 : t._visibility | 1, !a || r === null || o || $l || eu || (t = o || eu, n = $l, r = eu, $l = a || $l, eu = t, Mu(e, 2), $l = n, eu = r), !a && tu || fu(e, a)), i & 4 && (t = e.updateQueue, t !== null && (n = t.retryQueue, n !== null && (t.retryQueue = null, Cu(e, n))));
				break;
			case 19:
				wu(t, e, n), Du(e), i & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Cu(e, t)));
				break;
			case 30:
				i & 512 && (eu || r === null || xl(r, r.return)), i = qt(), a = ou, o = (n & 335544064) === n, c = e.memoizedProps, ou = o && yi(c.default, c.update) !== `none`, wu(t, e, n), Du(e), o && r !== null && R && (e.flags |= 4), ou = a, R = i;
				break;
			case 21: break;
			case 7: i & 512 && (eu || r === null || xl(r, r.return)), r && r.stateNode !== null && (r.stateNode._fragmentFiber = e);
			default: wu(t, e, n), Du(e);
		}
	}
	function Du(e) {
		var t = e.flags;
		if (t & 2) {
			try {
				for (var n, r = e.return; r !== null;) {
					if (kl(r)) {
						n = r;
						break;
					}
					r = r.return;
				}
				r = null;
				for (var i = e.return; i !== null;) {
					if (El(i)) {
						var a = i.stateNode;
						r === null ? r = [a] : r.push(a);
					}
					if (Tl(i)) break;
					i = i.return;
				}
				var o = r;
				if (n == null) throw Error(s(160));
				switch (n.tag) {
					case 27:
						var c = n.stateNode;
						Ml(e, Al(e), c, o);
						break;
					case 5:
						var l = n.stateNode;
						n.flags & 32 && (dn(l, ``), n.flags &= -33), Ml(e, Al(e), l, o);
						break;
					case 3:
					case 4:
						var u = n.stateNode.containerInfo;
						jl(e, Al(e), u, o);
						break;
					default: throw Error(s(161));
				}
			} catch (t) {
				ff(e, e.return, t);
			}
			e.flags &= -3;
		}
		t & 4096 && (e.flags &= -4097);
	}
	function Ou(e) {
		if (e.subtreeFlags & 1024) for (e = e.child; e !== null;) {
			var t = e;
			Ou(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, gh = !0, t.reset(), gh = !1), e = e.sibling;
		}
	}
	function ku(e, t) {
		if (t.subtreeFlags & 9270) for (t = t.child; t !== null;) Au(t, e), t = t.sibling;
		else Ql(t, !1);
	}
	function Au(e, t) {
		var n = e.alternate;
		if (n === null) Wl(e, !1);
		else switch (e.tag) {
			case 3:
				if (cu = au = !1, Rl(), ku(t, e), !au && !su) {
					if (e = Ll, e !== null) for (var r = 0; r < e.length; r += 3) {
						n = e[r];
						var i = e[r + 1];
						Ep(n, e[r + 2]), n = n.ownerDocument.documentElement, n !== null && n.animate({
							opacity: [0, 0],
							pointerEvents: [`none`, `none`]
						}, {
							duration: 0,
							fill: `forwards`,
							pseudoElement: `::view-transition-group(` + i + `)`
						});
					}
					e = t.containerInfo, e = e.nodeType === 9 ? e.documentElement : e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === `` && (e.style.viewTransitionName = `none`, e.animate({
						opacity: [0, 0],
						pointerEvents: [`none`, `none`]
					}, {
						duration: 0,
						fill: `forwards`,
						pseudoElement: `::view-transition-group(root)`
					}), e.animate({
						width: [0, 0],
						height: [0, 0]
					}, {
						duration: 0,
						fill: `forwards`,
						pseudoElement: `::view-transition`
					})), cu = !0;
				}
				Ll = null;
				break;
			case 5:
				ku(t, e);
				break;
			case 4:
				r = au, au = !1, ku(t, e), au && (su = !0), au = r;
				break;
			case 22:
				e.memoizedState === null && (n.memoizedState === null ? ku(t, e) : Wl(e, !1));
				break;
			case 30:
				r = au, i = Rl(), au = !1, ku(t, e), au && (e.flags |= 4);
				var a = e.memoizedProps, o = e.stateNode;
				t = _i(a, o), o = _i(n.memoizedProps, o);
				var s = yi(a.default, a.update);
				s === `none` ? t = !1 : (a = n.memoizedState, n.memoizedState = null, n = e.child, zl = 0, t = Zl(e, n, t, o, s, a, !0), zl !== (a === null ? 0 : a.length) && (e.flags |= 32)), e.flags & 4 && t ? (jd(e, e.memoizedProps.onUpdate), Ll = i) : i !== null && (i.push.apply(i, Ll), Ll = i), au = e.flags & 32 ? !0 : r;
				break;
			default: ku(t, e);
		}
	}
	function ju(e, t) {
		if (t.subtreeFlags & 8772) for (t = t.child; t !== null;) du(e, t.alternate, t), t = t.sibling;
	}
	function Mu(e, t) {
		for (e = e.child; e !== null;) {
			var n = e, r = t;
			switch (n.tag) {
				case 0:
				case 11:
				case 14:
				case 15:
					_l(4, n, n.return), Mu(n, r);
					break;
				case 1:
					xl(n, n.return);
					var i = n.stateNode;
					typeof i.componentWillUnmount == `function` && yl(n, n.return, i), Mu(n, r);
					break;
				case 27: r & 2 && gm(n.stateNode, n.type, n.memoizedProps);
				case 5:
					xl(n, n.return), n.tag !== 5 && n.tag !== 27 || wl(n), Mu(n, r);
					break;
				case 6:
					wl(n);
					break;
				case 26:
					xl(n, n.return), i = n.stateNode, n.memoizedState !== null || i === null || eu || i.parentNode.removeChild(i), Mu(n, r);
					break;
				case 22:
					n.memoizedState === null && Mu(n, r);
					break;
				case 30:
					xl(n, n.return), Mu(n, r);
					break;
				case 7: xl(n, n.return);
				default: Mu(n, r);
			}
			e = e.sibling;
		}
	}
	function Nu(e, t, n) {
		for (n = t.subtreeFlags & 8772 ? n : n & -2, t = t.child; t !== null;) {
			var r = t.alternate, i = e, a = t, o = a.flags, s = !!(n & 1);
			switch (a.tag) {
				case 0:
				case 11:
				case 15:
					Nu(i, a, n), gl(4, a);
					break;
				case 1:
					if (Nu(i, a, n), r = a, i = r.stateNode, typeof i.componentDidMount == `function`) try {
						i.componentDidMount();
					} catch (e) {
						ff(r, r.return, e);
					}
					if (r = a, i = r.updateQueue, i !== null) {
						var c = r.stateNode;
						try {
							var l = i.shared.hiddenCallbacks;
							if (l !== null) for (i.shared.hiddenCallbacks = null, i = 0; i < l.length; i++) yo(l[i], c);
						} catch (e) {
							ff(r, r.return, e);
						}
					}
					s && o & 64 && vl(a), bl(a, a.return);
					break;
				case 27: n & 2 && Nl(a);
				case 5:
					a.tag !== 5 && a.tag !== 27 || Cl(a), Nu(i, a, n), s && r === null && o & 4 && Dl(a), bl(a, a.return);
					break;
				case 6:
					Cl(a);
					break;
				case 26:
					c = a.stateNode, a.memoizedState !== null || c === null || $l || Km(bm(c.ownerDocument), a.type, c), Nu(i, a, n), s && r === null && o & 4 && Dl(a), bl(a, a.return);
					break;
				case 12:
					Nu(i, a, n);
					break;
				case 31:
					Nu(i, a, n), s && o & 4 && bu(i, a);
					break;
				case 13:
					Nu(i, a, n), s && o & 4 && xu(i, a);
					break;
				case 22:
					a.memoizedState === null && Nu(i, a, n), bl(a, a.return);
					break;
				case 30:
					Nu(i, a, n), bl(a, a.return);
					break;
				case 7: bl(a, a.return);
				default: Nu(i, a, n);
			}
			t = t.sibling;
		}
	}
	function Pu(e, t) {
		var n = null;
		e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && Oa(n));
	}
	function Fu(e, t) {
		e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Oa(e));
	}
	function Iu(e, t, n, r) {
		var i = (n & 335544064) === n;
		if (t.subtreeFlags & (i ? 10262 : 10256)) for (t = t.child; t !== null;) Lu(e, t, n, r), t = t.sibling;
		else i && Xl(t);
	}
	function Lu(e, t, n, r) {
		var i = (n & 335544064) === n;
		i && t.alternate === null && t.return !== null && t.return.alternate !== null && Yl(t);
		var a = t.flags;
		switch (t.tag) {
			case 0:
			case 11:
			case 15:
				Iu(e, t, n, r), a & 2048 && gl(9, t);
				break;
			case 1:
				Iu(e, t, n, r);
				break;
			case 3:
				Iu(e, t, n, r), i && cu && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === `HTML` ? e.ownerDocument.body : e, e.style.viewTransitionName === `root` && (e.style.viewTransitionName = ``), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === `none` && (e.style.viewTransitionName = ``)), a & 2048 && (a = null, t.alternate !== null && (a = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== a && (t.refCount++, a != null && Oa(a)));
				break;
			case 12:
				if (a & 2048) {
					Iu(e, t, n, r), a = t.stateNode;
					try {
						var o = t.memoizedProps, s = o.id, c = o.onPostCommit;
						typeof c == `function` && c(s, t.alternate === null ? `mount` : `update`, a.passiveEffectDuration, -0);
					} catch (e) {
						ff(t, t.return, e);
					}
				} else Iu(e, t, n, r);
				break;
			case 31:
			case 13:
				Iu(e, t, n, r);
				break;
			case 23: break;
			case 22:
				o = t.stateNode, s = t.alternate, t.memoizedState === null ? (i && s !== null && s.memoizedState !== null && Yl(t), o._visibility & 2 ? Iu(e, t, n, r) : (o._visibility |= 2, Ru(e, t, n, r, !!(t.subtreeFlags & 10256) || !1))) : (i && s !== null && s.memoizedState === null && Yl(s), o._visibility & 2 ? Iu(e, t, n, r) : zu(e, t)), a & 2048 && Pu(s, t);
				break;
			case 24:
				Iu(e, t, n, r), a & 2048 && Fu(t.alternate, t);
				break;
			case 30:
				i && (a = t.alternate, a !== null && (Hl(a.child, !0), Hl(t.child, !0))), Iu(e, t, n, r);
				break;
			default: Iu(e, t, n, r);
		}
	}
	function Ru(e, t, n, r, i) {
		for (i &&= !!(t.subtreeFlags & 10256) || !1, t = t.child; t !== null;) {
			var a = e, o = t, s = n, c = r, l = o.flags;
			switch (o.tag) {
				case 0:
				case 11:
				case 15:
					Ru(a, o, s, c, i), gl(8, o);
					break;
				case 23: break;
				case 22:
					var u = o.stateNode;
					o.memoizedState === null ? (u._visibility |= 2, Ru(a, o, s, c, i)) : u._visibility & 2 ? Ru(a, o, s, c, i) : zu(a, o), i && l & 2048 && Pu(o.alternate, o);
					break;
				case 24:
					Ru(a, o, s, c, i), i && l & 2048 && Fu(o.alternate, o);
					break;
				default: Ru(a, o, s, c, i);
			}
			t = t.sibling;
		}
	}
	function zu(e, t) {
		if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) {
			var n = e, r = t, i = r.flags;
			switch (r.tag) {
				case 22:
					zu(n, r), i & 2048 && Pu(r.alternate, r);
					break;
				case 24:
					zu(n, r), i & 2048 && Fu(r.alternate, r);
					break;
				default: zu(n, r);
			}
			t = t.sibling;
		}
	}
	var Bu = 8192;
	function Vu(e, t, n) {
		if (e.subtreeFlags & Bu) for (e = e.child; e !== null;) Hu(e, t, n), e = e.sibling;
	}
	function Hu(e, t, n) {
		switch (e.tag) {
			case 26:
				Vu(e, t, n), e.flags & Bu && (e.memoizedState === null ? (e = e.stateNode, (t & 335544128) === t && Zm(n, e)) : Qm(n, Tu, e.memoizedState, e.memoizedProps));
				break;
			case 5:
				Vu(e, t, n), e.flags & Bu && (e = e.stateNode, (t & 335544128) === t && Zm(n, e));
				break;
			case 3:
			case 4:
				var r = Tu;
				Tu = bm(e.stateNode.containerInfo), Vu(e, t, n), Tu = r;
				break;
			case 22:
				e.memoizedState === null && (r = e.alternate, r !== null && r.memoizedState !== null ? (r = Bu, Bu = 16777216, Vu(e, t, n), Bu = r) : Vu(e, t, n));
				break;
			case 30:
				if ((e.flags & Bu) !== 0 && (r = e.memoizedProps.name, r != null && r !== `auto`)) {
					var i = e.stateNode;
					i.paired = null, Fl === null && (Fl = /* @__PURE__ */ new Map()), Fl.set(r, i);
				}
				Vu(e, t, n);
				break;
			default: Vu(e, t, n);
		}
	}
	function Uu(e) {
		var t = e.alternate;
		if (t !== null && (e = t.child, e !== null)) {
			t.child = null;
			do
				t = e.sibling, e.sibling = null, e = t;
			while (e !== null);
		}
	}
	function Wu(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				iu = r, qu(r, e);
			}
			Uu(e);
		}
		if (e.subtreeFlags & 10256) for (e = e.child; e !== null;) Gu(e), e = e.sibling;
	}
	function Gu(e) {
		switch (e.tag) {
			case 0:
			case 11:
			case 15:
				Wu(e), e.flags & 2048 && _l(9, e, e.return);
				break;
			case 3:
			case 12:
				Wu(e);
				break;
			case 22:
				var t = e.stateNode;
				e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, Ku(e)) : Wu(e);
				break;
			default: Wu(e);
		}
	}
	function Ku(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				iu = r, qu(r, e);
			}
			Uu(e);
		}
		for (e = e.child; e !== null;) {
			switch (t = e, t.tag) {
				case 0:
				case 11:
				case 15:
					_l(8, t, t.return), Ku(t);
					break;
				case 22:
					n = t.stateNode, n._visibility & 2 && (n._visibility &= -3, Ku(t));
					break;
				default: Ku(t);
			}
			e = e.sibling;
		}
	}
	function qu(e, t) {
		for (; iu !== null;) {
			var n = iu;
			switch (n.tag) {
				case 0:
				case 11:
				case 15:
					_l(8, n, t);
					break;
				case 23:
				case 22:
					if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
						var r = n.memoizedState.cachePool.pool;
						r != null && r.refCount++;
					}
					break;
				case 24: Oa(n.memoizedState.cache);
			}
			if (r = n.child, r !== null) r.return = n, iu = r;
			else for (n = e; iu !== null;) {
				r = iu;
				var i = r.sibling, a = r.return;
				if (hu(r), r === n) {
					iu = null;
					break;
				}
				if (i !== null) {
					i.return = a, iu = i;
					break;
				}
				iu = a;
			}
		}
	}
	var Ju = {
		getCacheForType: function(e) {
			var t = ba(Ea), n = t.data.get(e);
			return n === void 0 && (n = e(), t.data.set(e, n)), n;
		},
		cacheSignal: function() {
			return ba(Ea).controller.signal;
		}
	}, Yu = typeof WeakMap == `function` ? WeakMap : Map, X = 0, Xu = null, Z = null, Q = 0, Zu = 0, Qu = null, $u = !1, ed = !1, td = !1, nd = 0, rd = 0, id = 0, ad = 0, od = 0, sd = 0, cd = 0, ld = null, ud = null, dd = !1, fd = 0, pd = 0, md = 1 / 0, hd = null, gd = null, _d = 0, vd = null, yd = null, bd = 0, xd = 0, Sd = null, Cd = null, wd = null, Td = null, Ed = null, Dd = 0, Od = null;
	function kd() {
		return X & 2 && Q !== 0 ? Q & -Q : F.T === null ? bt() : Nf();
	}
	function Ad() {
		if (sd === 0) {
			if (!(Q & 536870912) || W) {
				var e = it;
				it <<= 1, !(it & 3932160) && (it = 262144), sd = e;
			} else sd = 536870912;
		}
		return e = Eo.current, e !== null && (e.flags |= 32), sd;
	}
	function jd(e, t) {
		if (t != null) {
			var n = e.stateNode, r = n.ref;
			r === null && (r = n.ref = Pp(_i(e.memoizedProps, n))), Td === null && (Td = []), Td.push(t.bind(null, r));
		}
	}
	function Md(e, t, n) {
		(e === Xu && (Zu === 2 || Zu === 9) || e.cancelPendingCommit !== null) && (zd(e, 0), Id(e, Q, sd, !1)), pt(e, n), X & 2 && e === Xu || (e === Xu && (!(X & 2) && (ad |= n), rd === 4 && Id(e, Q, sd, !1)), Tf(e));
	}
	function Nd(e, t, n) {
		if (X & 6) throw Error(s(327));
		var r = !n && !(t & 127) && (t & e.expiredLanes) === 0 || ct(e, t), i = r ? qd(e, t) : Gd(e, t, !0), a = r;
		do {
			if (i === 0) {
				ed && !r && Id(e, t, 0, !1);
				break;
			}
			if (n = e.current.alternate, a && !Fd(n)) i = Gd(e, t, !1), a = !1;
			else {
				if (i === 2) {
					if (a = t, e.errorRecoveryDisabledLanes & a) var o = 0;
					else o = e.pendingLanes & -536870913, o = o === 0 ? o & 536870912 ? 536870912 : 0 : o;
					if (o !== 0) {
						t = o;
						e: {
							var c = e;
							i = ld;
							var l = c.current.memoizedState.isDehydrated;
							if (l && (zd(c, o).flags |= 256), o = Gd(c, o, !1), o !== 2 && o !== 6) {
								if (td && !l) {
									c.errorRecoveryDisabledLanes |= a, ad |= a, i = 4;
									break e;
								}
								a = ud, ud = i, a !== null && (ud === null ? ud = a : ud.push.apply(ud, a));
							}
							i = o;
						}
						if (a = !1, i !== 2) continue;
					}
				}
				if (i === 1) {
					zd(e, 0), Id(e, t, 0, !0);
					break;
				}
				e: {
					switch (r = e, a = i) {
						case 0:
						case 1: throw Error(s(345));
						case 4: if ((t & 4194048) !== t && (t & 62914560) !== t) break;
						case 6:
							Id(r, t, sd, !$u);
							break e;
						case 2:
							ud = null;
							break;
						case 3:
						case 5: break;
						default: throw Error(s(329));
					}
					if ((t & 62914560) === t && (i = fd + 300 - He(), 10 < i)) {
						if (Id(r, t, sd, !$u), st(r, 0, !0) !== 0) break e;
						bd = t, r.timeoutHandle = gp(Pd.bind(null, r, n, ud, hd, dd, t, sd, ad, cd, $u, a, `Throttled`, -0, 0), i);
						break e;
					}
					Pd(r, n, ud, hd, dd, t, sd, ad, cd, $u, a, null, -0, 0);
				}
				break;
			}
		} while (1);
		Tf(e);
	}
	function Pd(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
		e.timeoutHandle = -1;
		var m = t.subtreeFlags, h = (a & 335544064) === a;
		d = null, (h || m & 8192 || (m & 16785408) == 16785408) && (d = {
			stylesheets: null,
			count: 0,
			imgCount: 0,
			imgBytes: 0,
			suspenseyImages: [],
			waitingForImages: !0,
			waitingForViewTransition: !1,
			unsuspend: yn
		}, Fl = null, Hu(t, a, d), h && (m = d, h = e.containerInfo, h = (h.nodeType === 9 ? h : h.ownerDocument).__reactViewTransition, h != null && (m.count++, m.waitingForViewTransition = !0, m = nh.bind(m), h.finished.then(m, m))), m = (a & 62914560) === a ? fd - He() : (a & 4194048) === a ? pd - He() : 0, m = eh(d, m), m !== null) ? (bd = a, e.cancelPendingCommit = m(ef.bind(null, e, t, a, n, r, i, o, s, c, l, u, d, null, f, p)), Id(e, a, o, !l)) : ef(e, t, a, n, r, i, o, s, c, l, u, d);
	}
	function Fd(e) {
		for (var t = e;;) {
			var n = t.tag;
			if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null))) for (var r = 0; r < n.length; r++) {
				var i = n[r], a = i.getSnapshot;
				i = i.value;
				try {
					if (!Vr(a(), i)) return !1;
				} catch {
					return !1;
				}
			}
			if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
			else {
				if (t === e) break;
				for (; t.sibling === null;) {
					if (t.return === null || t.return === e) return !0;
					t = t.return;
				}
				t.sibling.return = t.return, t = t.sibling;
			}
		}
		return !0;
	}
	function Id(e, t, n, r) {
		t = lt(e, t), t &= ~od, t &= ~ad, e.suspendedLanes |= t, e.pingedLanes &= ~t, r && (e.warmLanes |= t), r = e.expirationTimes;
		for (var i = t; 0 < i;) {
			var a = 31 - $e(i), o = 1 << a;
			r[a] = -1, i &= ~o;
		}
		n !== 0 && ht(e, n, t);
	}
	function Ld() {
		return X & 6 ? !0 : (Ef(0, !1), !1);
	}
	function Rd() {
		if (Z !== null) {
			if (Zu === 0) var e = Z.return;
			else e = Z, fa = G = null, $o(e), eo = null, to = 0, e = Z;
			for (; e !== null;) hl(e.alternate, e), e = e.return;
			Z = null;
		}
	}
	function zd(e, t) {
		var n = e.timeoutHandle;
		return n !== -1 && (e.timeoutHandle = -1, _p(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), bd = 0, Rd(), Xu = e, Z = n = Pi(e.current, null), Q = t, Zu = 0, Qu = null, $u = !1, ed = ct(e, t), td = !1, cd = sd = od = ad = id = rd = 0, ud = ld = null, dd = !1, nd = lt(e, t), wi(), n;
	}
	function Bd(e, t) {
		K = null, F.H = cc, t === Wa || t === Ka ? (t = Qa(), Zu = 3) : t === Ga ? (t = Qa(), Zu = 4) : Zu = t === Ec ? 8 : typeof t == `object` && t && typeof t.then == `function` ? 6 : 1, Qu = t, Z === null && (rd = 1, bc(e, Hi(t, e.current)));
	}
	function Vd() {
		var e = Eo.current;
		return e === null ? !0 : (Q & 4194048) === Q ? Do === null : (Q & 62914560) === Q || Q & 536870912 ? e === Do : !1;
	}
	function Hd() {
		var e = F.H;
		return F.H = cc, e === null ? cc : e;
	}
	function Ud() {
		var e = F.A;
		return F.A = Ju, e;
	}
	function Wd() {
		rd = 4, $u || (Q & 4194048) !== Q && Eo.current !== null || (ed = !0), !(id & 0x7ffffff) && !(ad & 0x7ffffff) || Xu === null || Id(Xu, Q, sd, !1);
	}
	function Gd(e, t, n) {
		var r = X;
		X |= 2;
		var i = Hd(), a = Ud();
		(Xu !== e || Q !== t) && (hd = null, zd(e, t)), t = !1;
		var o = rd;
		e: do
			try {
				if (Zu !== 0 && Z !== null) {
					var s = Z, c = Qu;
					switch (Zu) {
						case 8:
							Rd(), o = 6;
							break e;
						case 3:
						case 2:
						case 9:
						case 6:
							Eo.current === null && (t = !0);
							var l = Zu;
							if (Zu = 0, Qu = null, Zd(e, s, c, l), n && ed) {
								o = 0;
								break e;
							}
							break;
						default: l = Zu, Zu = 0, Qu = null, Zd(e, s, c, l);
					}
				}
				Kd(), o = rd;
				break;
			} catch (t) {
				Bd(e, t);
			}
		while (1);
		return t && e.shellSuspendCounter++, fa = G = null, X = r, F.H = i, F.A = a, Z === null && (Xu = null, Q = 0, wi()), o;
	}
	function Kd() {
		for (; Z !== null;) Yd(Z);
	}
	function qd(e, t) {
		var n = X;
		X |= 2;
		var r = Hd(), i = Ud();
		Xu !== e || Q !== t ? (hd = null, md = He() + 500, zd(e, t)) : ed = ct(e, t);
		e: do
			try {
				if (Zu !== 0 && Z !== null) {
					t = Z;
					var a = Qu;
					t: switch (Zu) {
						case 1:
							Zu = 0, Qu = null, Zd(e, t, a, 1);
							break;
						case 2:
						case 9:
							if (Ja(a)) {
								Zu = 0, Qu = null, Xd(t);
								break;
							}
							t = function() {
								Zu !== 2 && Zu !== 9 || Xu !== e || (Zu = 7), Tf(e);
							}, a.then(t, t);
							break e;
						case 3:
							Zu = 7;
							break e;
						case 4:
							Zu = 5;
							break e;
						case 7:
							Ja(a) ? (Zu = 0, Qu = null, Xd(t)) : (Zu = 0, Qu = null, Zd(e, t, a, 7));
							break;
						case 5:
							var o = null;
							switch (Z.tag) {
								case 26: o = Z.memoizedState;
								case 5:
								case 27:
									var c = Z;
									if (o ? Ym(o) : c.stateNode.complete) {
										Zu = 0, Qu = null;
										var l = c.sibling;
										if (l !== null) Z = l;
										else {
											var u = c.return;
											u === null ? Z = null : (Z = u, Qd(u));
										}
										break t;
									}
							}
							Zu = 0, Qu = null, Zd(e, t, a, 5);
							break;
						case 6:
							Zu = 0, Qu = null, Zd(e, t, a, 6);
							break;
						case 8:
							Rd(), rd = 6;
							break e;
						default: throw Error(s(462));
					}
				}
				Jd();
				break;
			} catch (t) {
				Bd(e, t);
			}
		while (1);
		return fa = G = null, F.H = r, F.A = i, X = n, Z === null ? (Xu = null, Q = 0, wi(), rd) : 0;
	}
	function Jd() {
		for (; Z !== null && !Be();) Yd(Z);
	}
	function Yd(e) {
		var t = ol(e.alternate, e, nd);
		e.memoizedProps = e.pendingProps, t === null ? Qd(e) : Z = t;
	}
	function Xd(e) {
		var t = e, n = t.alternate;
		switch (t.tag) {
			case 15:
			case 0:
				t = Bc(n, t, t.pendingProps, t.type, void 0, Q);
				break;
			case 11:
				t = Bc(n, t, t.pendingProps, t.type.render, t.ref, Q);
				break;
			case 5:
				$o(t);
				var r = t;
				r === H && (W ? (oa(r), r.tag === 5 && r.stateNode != null && (U = r.stateNode)) : (oa(r), W = !0));
			default: hl(n, t), t = Z = Fi(t, nd), t = ol(n, t, nd);
		}
		e.memoizedProps = e.pendingProps, t === null ? Qd(e) : Z = t;
	}
	function Zd(e, t, n, r) {
		fa = G = null, $o(t), eo = null, to = 0;
		var i = t.return;
		try {
			if (Tc(e, i, t, n, Q)) {
				rd = 1, bc(e, Hi(n, e.current)), Z = null;
				return;
			}
		} catch (t) {
			if (i !== null) throw Z = i, t;
			rd = 1, bc(e, Hi(n, e.current)), Z = null;
			return;
		}
		t.flags & 32768 ? (W || r === 1 ? e = !0 : ed || Q & 536870912 ? e = !1 : ($u = e = !0, (r === 2 || r === 9 || r === 3 || r === 6) && (r = Eo.current, r !== null && r.tag === 13 && (r.flags |= 16384))), $d(t, e)) : Qd(t);
	}
	function Qd(e) {
		var t = e;
		do {
			if (t.flags & 32768) {
				$d(t, $u);
				return;
			}
			e = t.return;
			var n = pl(t.alternate, t, nd);
			if (n !== null) {
				Z = n;
				return;
			}
			if (t = t.sibling, t !== null) {
				Z = t;
				return;
			}
			Z = t = e;
		} while (t !== null);
		rd === 0 && (rd = 5);
	}
	function $d(e, t) {
		do {
			var n = ml(e.alternate, e);
			if (n !== null) {
				n.flags &= 32767, Z = n;
				return;
			}
			if (n = e.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling, e !== null)) {
				Z = e;
				return;
			}
			Z = e = n;
		} while (e !== null);
		rd = 6, Z = null;
	}
	function ef(e, t, n, r, i, a, o, c, l, u, d, f) {
		e.cancelPendingCommit = null;
		do
			lf();
		while (_d !== 0);
		if (X & 6) throw Error(s(327));
		if (t !== null) {
			if (t === e.current) throw Error(s(177));
			e === Xu && (Z = Xu = null, Q = 0), yd = t, vd = e, bd = n, Sd = i, Cd = r, tf(e, t, n, o, c, l, f);
		}
	}
	function tf(e, t, n, r, i, a, o) {
		var s = t.lanes | t.childLanes;
		if (xd = s, s |= Ci, mt(e, n, s, r, i, a), Td = null, (n & 335544064) === n ? (Ed = ja(e), r = 10262) : (Ed = null, r = 10256), (t.subtreeFlags & r) !== 0 || (t.flags & r) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, vf(Ke, function() {
			return uf(), null;
		})) : (e.callbackNode = null, e.callbackPriority = 0), Pl = !1, r = !!(t.flags & 13878), t.subtreeFlags & 13878 || r) {
			r = F.T, F.T = null, i = I.p, I.p = 2, a = X, X |= 4;
			try {
				lu(e, t, n);
			} finally {
				X = a, I.p = i, F.T = r;
			}
		}
		_d = 1, Pl ? wd = Mp(o, e.containerInfo, Ed, af, of, rf, sf, uf, nf, null, null) : (af(), of(), sf());
	}
	function nf(e) {
		_d !== 0 && (0, vd.onRecoverableError)(e, { componentStack: null });
	}
	function rf() {
		_d === 3 && (_d = 0, Au(yd, vd), _d = 4);
	}
	function af() {
		if (_d === 1) {
			_d = 0;
			var e = vd, t = yd, n = bd, r = !!(t.flags & 13878);
			if (t.subtreeFlags & 13878 || r) {
				r = F.T, F.T = null;
				var i = I.p;
				I.p = 2;
				var a = X;
				X |= 4;
				try {
					ou = su = !1, Eu(t, e, n), n = cp;
					var o = qr(e.containerInfo), s = n.focusedElem, c = n.selectionRange;
					if (o !== s && s && s.ownerDocument && Kr(s.ownerDocument.documentElement, s)) {
						if (c !== null && Jr(s)) {
							var l = c.start, u = c.end;
							if (u === void 0 && (u = l), `selectionStart` in s) s.selectionStart = l, s.selectionEnd = Math.min(u, s.value.length);
							else {
								var d = s.ownerDocument || document, f = d && d.defaultView || window;
								if (f.getSelection) {
									var p = f.getSelection(), m = s.textContent.length, h = Math.min(c.start, m), g = c.end === void 0 ? h : Math.min(c.end, m);
									!p.extend && h > g && (o = g, g = h, h = o);
									var _ = Gr(s, h), v = Gr(s, g);
									if (_ && v && (p.rangeCount !== 1 || p.anchorNode !== _.node || p.anchorOffset !== _.offset || p.focusNode !== v.node || p.focusOffset !== v.offset)) {
										var y = d.createRange();
										y.setStart(_.node, _.offset), p.removeAllRanges(), h > g ? (p.addRange(y), p.extend(v.node, v.offset)) : (y.setEnd(v.node, v.offset), p.addRange(y));
									}
								}
							}
						}
						for (d = [], p = s; p = p.parentNode;) p.nodeType === 1 && d.push({
							element: p,
							left: p.scrollLeft,
							top: p.scrollTop
						});
						for (typeof s.focus == `function` && s.focus(), s = 0; s < d.length; s++) {
							var b = d[s];
							b.element.scrollLeft = b.left, b.element.scrollTop = b.top;
						}
					}
					gh = !!sp, cp = sp = null;
				} finally {
					X = a, I.p = i, F.T = r;
				}
			}
			e.current = t, _d = 2;
		}
	}
	function of() {
		if (_d === 2) {
			_d = 0;
			var e = vd, t = yd, n = !!(t.flags & 8772);
			if (t.subtreeFlags & 8772 || n) {
				n = F.T, F.T = null;
				var r = I.p;
				I.p = 2;
				var i = X;
				X |= 4;
				try {
					du(e, t.alternate, t);
				} finally {
					X = i, I.p = r, F.T = n;
				}
			}
			_d = 3;
		}
	}
	function sf() {
		if (_d === 4 || _d === 3) {
			_d = 0;
			var e = wd;
			wd = null, Ve();
			var t = vd, n = yd, r = bd, i = Cd, a = (r & 335544064) === r ? 10262 : 10256;
			if ((n.subtreeFlags & a) !== 0 || (n.flags & a) !== 0 ? _d = 5 : (_d = 0, yd = vd = null, cf(t, t.pendingLanes)), a = t.pendingLanes, a === 0 && (gd = null), yt(r), n = n.stateNode, L && typeof L.onCommitFiberRoot == `function`) try {
				L.onCommitFiberRoot(Ze, n, void 0, (n.current.flags & 128) == 128);
			} catch {}
			if (i !== null) {
				n = F.T, a = I.p, I.p = 2, F.T = null;
				try {
					for (var o = t.onRecoverableError, s = 0; s < i.length; s++) {
						var c = i[s];
						o(c.value, { componentStack: c.stack });
					}
				} finally {
					F.T = n, I.p = a;
				}
			}
			if (i = Td, o = Ed, Ed = null, i !== null && (Td = null, o === null && (o = []), e !== null)) for (c = 0; c < i.length; c++) n = (0, i[c])(o), n !== void 0 && e.finished.finally(n);
			bd & 3 && lf(), Tf(t), a = t.pendingLanes, r & 261930 && a & 42 ? t === Od ? Dd++ : (Dd = 0, Od = t) : (Dd = 0, Od = null), Ef(0, !1);
		}
	}
	function cf(e, t) {
		(e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, Oa(t)));
	}
	function lf() {
		return wd !== null && (wd.skipTransition(), wd = null), af(), of(), sf(), uf();
	}
	function uf() {
		if (_d !== 5) return !1;
		var e = vd, t = xd;
		xd = 0;
		var n = yt(bd), r = F.T, i = I.p;
		try {
			I.p = 32 > n ? 32 : n, F.T = null, n = Sd, Sd = null;
			var a = vd, o = bd;
			if (_d = 0, yd = vd = null, bd = 0, X & 6) throw Error(s(331));
			var c = X;
			if (X |= 4, Gu(a.current), Lu(a, a.current, o, n), X = c, Ef(0, !1), L && typeof L.onPostCommitFiberRoot == `function`) try {
				L.onPostCommitFiberRoot(Ze, a);
			} catch {}
			return !0;
		} finally {
			I.p = i, F.T = r, cf(e, t);
		}
	}
	function df(e, t, n) {
		t = Hi(n, t), t = Sc(e.stateNode, t, 2), e = po(e, t, 2), e !== null && (pt(e, 2), Tf(e));
	}
	function ff(e, t, n) {
		if (e.tag === 3) df(e, e, n);
		else for (; t !== null;) {
			if (t.tag === 3) {
				df(t, e, n);
				break;
			}
			if (t.tag === 1) {
				var r = t.stateNode;
				if (typeof t.type.getDerivedStateFromError == `function` || typeof r.componentDidCatch == `function` && (gd === null || !gd.has(r))) {
					e = Hi(n, e), n = Cc(2), r = po(t, n, 2), r !== null && (wc(n, r, t, e), pt(r, 2), Tf(r));
					break;
				}
			}
			t = t.return;
		}
	}
	function pf(e, t, n) {
		var r = e.pingCache;
		if (r === null) {
			r = e.pingCache = new Yu();
			var i = /* @__PURE__ */ new Set();
			r.set(t, i);
		} else i = r.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
		i.has(n) || (td = !0, i.add(n), e = mf.bind(null, e, t, n), t.then(e, e));
	}
	function mf(e, t, n) {
		var r = e.pingCache;
		r !== null && r.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, Xu === e && (Q & n) === n && (rd === 4 || rd === 3 && (Q & 62914560) === Q && 300 > He() - fd ? X & 2 ? od |= n : zd(e, 0) : od |= n, cd === Q && (cd = 0)), Tf(e);
	}
	function hf(e, t) {
		t === 0 && (t = dt()), e = Di(e, t), e !== null && (pt(e, t), Tf(e));
	}
	function gf(e) {
		var t = e.memoizedState, n = 0;
		t !== null && (n = t.retryLane), hf(e, n);
	}
	function _f(e, t) {
		var n = 0;
		switch (e.tag) {
			case 31:
			case 13:
				var r = e.stateNode, i = e.memoizedState;
				i !== null && (n = i.retryLane);
				break;
			case 19:
				r = e.stateNode;
				break;
			case 22:
				r = e.stateNode._retryCache;
				break;
			default: throw Error(s(314));
		}
		r !== null && r.delete(t), hf(e, n);
	}
	function vf(e, t) {
		return Re(e, t);
	}
	var yf = null, bf = null, xf = !1, Sf = !1, Cf = !1, wf = 0;
	function Tf(e) {
		e !== bf && e.next === null && (bf === null ? yf = bf = e : bf = bf.next = e), Sf = !0, xf || (xf = !0, Mf());
	}
	function Ef(e, t) {
		if (!Cf && Sf) {
			Cf = !0;
			do
				for (var n = !1, r = yf; r !== null;) {
					if (!t) {
						if (e !== 0) {
							var i = r.pendingLanes;
							if (i === 0) var a = 0;
							else {
								var o = r.suspendedLanes, s = r.pingedLanes;
								a = (1 << 31 - $e(42 | e) + 1) - 1, a &= i & ~(o & ~s), a = a & 0xc000095 ? a & 0xc000095 | 1 : a ? a | 2 : 0;
							}
							a !== 0 && (n = !0, jf(r, a));
						} else a = Q, a = st(r, r === Xu ? a : 0, r.cancelPendingCommit !== null || r.timeoutHandle !== -1), !(a & 3) || ct(r, a) || (n = !0, jf(r, a));
					}
					r = r.next;
				}
			while (n);
			Cf = !1;
		}
	}
	function Df() {
		Of();
	}
	function Of() {
		Sf = xf = !1;
		var e = 0;
		wf !== 0 && hp() && (e = wf);
		for (var t = He(), n = null, r = yf; r !== null;) {
			var i = r.next, a = kf(r, t);
			a === 0 ? (r.next = null, n === null ? yf = i : n.next = i, i === null && (bf = n)) : (n = r, (e !== 0 || a & 3) && (Sf = !0)), r = i;
		}
		_d !== 0 && _d !== 5 || Ef(e, !1), wf !== 0 && (wf = 0);
	}
	function kf(e, t) {
		for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, a = e.pendingLanes & -62914561; 0 < a;) {
			var o = 31 - $e(a), s = 1 << o, c = i[o];
			c === -1 ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = ut(s, t)) : c <= t && (e.expiredLanes |= s), a &= ~s;
		}
		if (t = Xu, n = Q, n = st(e, e === t ? n : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r = e.callbackNode, n === 0 || e === t && (Zu === 2 || Zu === 9) || e.cancelPendingCommit !== null) return r !== null && r !== null && ze(r), e.callbackNode = null, e.callbackPriority = 0;
		if (!(n & 3) || ct(e, n)) {
			if (t = n & -n, t === e.callbackPriority) return t;
			switch (r !== null && ze(r), yt(n)) {
				case 2:
				case 8:
					n = Ge;
					break;
				case 32:
					n = Ke;
					break;
				case 268435456:
					n = Je;
					break;
				default: n = Ke;
			}
			return r = Af.bind(null, e), n = Re(n, r), e.callbackPriority = t, e.callbackNode = n, t;
		}
		return r !== null && r !== null && ze(r), e.callbackPriority = 2, e.callbackNode = null, 2;
	}
	function Af(e, t) {
		if (_d !== 0 && _d !== 5) return e.callbackNode = null, e.callbackPriority = 0, null;
		var n = e.callbackNode;
		if (lf() && e.callbackNode !== n) return null;
		var r = Q;
		return r = st(e, e === Xu ? r : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r === 0 ? null : (Nd(e, r, t), kf(e, He()), e.callbackNode != null && e.callbackNode === n ? Af.bind(null, e) : null);
	}
	function jf(e, t) {
		if (lf()) return null;
		Nd(e, t, !0);
	}
	function Mf() {
		bp(function() {
			X & 6 ? Re(We, Df) : Of();
		});
	}
	function Nf() {
		if (wf === 0) {
			var e = Pa;
			e === 0 && (e = rt, rt <<= 1, !(rt & 261888) && (rt = 256)), wf = e;
		}
		return wf;
	}
	function Pf(e) {
		return e == null || typeof e == `symbol` || typeof e == `boolean` ? null : typeof e == `function` ? e : vn(e);
	}
	function Ff(e, t, n, r, i) {
		if (t === `submit` && n && n.stateNode === i) {
			var a = Pf((i[wt] || null).action), o = r.submitter;
			o && (t = (t = o[wt] || null) ? Pf(t.formAction) : o.getAttribute(`formAction`), t !== null && (a = t, o = null));
			var s = new zn(`action`, `action`, null, r, i);
			e.push({
				event: s,
				listeners: [{
					instance: null,
					listener: function() {
						if (r.defaultPrevented) {
							if (wf !== 0) {
								var e = new FormData(i, o);
								Js(n, {
									pending: !0,
									data: e,
									method: i.method,
									action: a
								}, null, e);
							}
						} else typeof a == `function` && (s.preventDefault(), e = new FormData(i, o), Js(n, {
							pending: !0,
							data: e,
							method: i.method,
							action: a
						}, a, e));
					},
					currentTarget: i
				}]
			});
		}
	}
	for (var If = 0; If < mi.length; If++) {
		var Lf = mi[If];
		hi(Lf.toLowerCase(), `on` + (Lf[0].toUpperCase() + Lf.slice(1)));
	}
	hi(oi, `onAnimationEnd`), hi(si, `onAnimationIteration`), hi(ci, `onAnimationStart`), hi(`dblclick`, `onDoubleClick`), hi(`focusin`, `onFocus`), hi(`focusout`, `onBlur`), hi(li, `onTransitionRun`), hi(ui, `onTransitionStart`), hi(di, `onTransitionCancel`), hi(fi, `onTransitionEnd`), Ht(`onMouseEnter`, [`mouseout`, `mouseover`]), Ht(`onMouseLeave`, [`mouseout`, `mouseover`]), Ht(`onPointerEnter`, [`pointerout`, `pointerover`]), Ht(`onPointerLeave`, [`pointerout`, `pointerover`]), Vt(`onChange`, `change click focusin focusout input keydown keyup selectionchange`.split(` `)), Vt(`onSelect`, `focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)), Vt(`onBeforeInput`, [
		`compositionend`,
		`keypress`,
		`textInput`,
		`paste`
	]), Vt(`onCompositionEnd`, `compositionend focusout keydown keypress keyup mousedown`.split(` `)), Vt(`onCompositionStart`, `compositionstart focusout keydown keypress keyup mousedown`.split(` `)), Vt(`onCompositionUpdate`, `compositionupdate focusout keydown keypress keyup mousedown`.split(` `));
	var Rf = `abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `), zf = new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(Rf));
	function Bf(e, t) {
		t = !!(t & 4);
		for (var n = 0; n < e.length; n++) {
			var r = e[n], i = r.event;
			r = r.listeners;
			e: {
				var a = void 0;
				if (t) for (var o = r.length - 1; 0 <= o; o--) {
					var s = r[o], c = s.instance, l = s.currentTarget;
					if (s = s.listener, c !== a && i.isPropagationStopped()) break e;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						bi(e);
					}
					i.currentTarget = null, a = c;
				}
				else for (o = 0; o < r.length; o++) {
					if (s = r[o], c = s.instance, l = s.currentTarget, s = s.listener, c !== a && i.isPropagationStopped()) break e;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						bi(e);
					}
					i.currentTarget = null, a = c;
				}
			}
		}
	}
	function $(e, t) {
		var n = t[Et];
		n === void 0 && (n = t[Et] = /* @__PURE__ */ new Set());
		var r = e + `__bubble`;
		n.has(r) || (Wf(t, e, 2, !1), n.add(r));
	}
	function Vf(e, t, n) {
		var r = 0;
		t && (r |= 4), Wf(n, e, r, t);
	}
	var Hf = `_reactListening` + Math.random().toString(36).slice(2);
	function Uf(e) {
		if (!e[Hf]) {
			e[Hf] = !0, zt.forEach(function(t) {
				t !== `selectionchange` && (zf.has(t) || Vf(t, !1, e), Vf(t, !0, e));
			});
			var t = e.nodeType === 9 ? e : e.ownerDocument;
			t === null || t[Hf] || (t[Hf] = !0, Vf(`selectionchange`, !1, t));
		}
	}
	function Wf(e, t, n, r) {
		switch (Ch(t)) {
			case 2:
				var i = _h;
				break;
			case 8:
				i = vh;
				break;
			default: i = yh;
		}
		n = i.bind(null, t, n, e), i = void 0, !On || t !== `touchstart` && t !== `touchmove` && t !== `wheel` || (i = !0), r ? i === void 0 ? e.addEventListener(t, n, !0) : e.addEventListener(t, n, {
			capture: !0,
			passive: i
		}) : i === void 0 ? e.addEventListener(t, n, !1) : e.addEventListener(t, n, { passive: i });
	}
	function Gf(e, t, n, r, i) {
		var a = r;
		if (!(t & 1) && !(t & 2) && r !== null) e: for (;;) {
			if (r === null) return;
			var o = r.tag;
			if (o === 3 || o === 4) {
				var s = r.stateNode.containerInfo;
				if (s === i) break;
				if (o === 4) for (o = r.return; o !== null;) {
					var c = o.tag;
					if ((c === 3 || c === 4) && o.stateNode.containerInfo === i) return;
					o = o.return;
				}
				for (; s !== null;) {
					if (o = Nt(s), o === null) return;
					if (c = o.tag, c === 5 || c === 6 || c === 26 || c === 27) {
						r = a = o;
						continue e;
					}
					s = s.parentNode;
				}
			}
			r = r.return;
		}
		Tn(function() {
			var r = a, i = xn(n), o = [];
			e: {
				var s = pi.get(e);
				if (s !== void 0) {
					var c = zn, u = e;
					switch (e) {
						case `keypress`: if (Pn(n) === 0) break e;
						case `keydown`:
						case `keyup`:
							c = rr;
							break;
						case `focusin`:
							u = `focus`, c = Jn;
							break;
						case `focusout`:
							u = `blur`, c = Jn;
							break;
						case `beforeblur`:
						case `afterblur`:
							c = Jn;
							break;
						case `click`: if (n.button === 2) break e;
						case `auxclick`:
						case `dblclick`:
						case `mousedown`:
						case `mousemove`:
						case `mouseup`:
						case `mouseout`:
						case `mouseover`:
						case `contextmenu`:
							c = Kn;
							break;
						case `drag`:
						case `dragend`:
						case `dragenter`:
						case `dragexit`:
						case `dragleave`:
						case `dragover`:
						case `dragstart`:
						case `drop`:
							c = qn;
							break;
						case `touchcancel`:
						case `touchend`:
						case `touchmove`:
						case `touchstart`:
							c = or;
							break;
						case oi:
						case si:
						case ci:
							c = Yn;
							break;
						case fi:
							c = sr;
							break;
						case `scroll`:
						case `scrollend`:
							c = Vn;
							break;
						case `wheel`:
							c = cr;
							break;
						case `copy`:
						case `cut`:
						case `paste`:
							c = Xn;
							break;
						case `gotpointercapture`:
						case `lostpointercapture`:
						case `pointercancel`:
						case `pointerdown`:
						case `pointermove`:
						case `pointerout`:
						case `pointerover`:
						case `pointerup`:
							c = ir;
							break;
						case `submit`:
							c = ar;
							break;
						case `toggle`:
						case `beforetoggle`: c = lr;
					}
					var d = !!(t & 4), f = !d && (e === `scroll` || e === `scrollend`), p = d ? s === null ? null : s + `Capture` : s;
					d = [];
					for (var m = r, h; m !== null;) {
						var g = m;
						if (h = g.stateNode, g = g.tag, g !== 5 && g !== 26 && g !== 27 || h === null || p === null || (g = En(m, p), g != null && d.push(Kf(m, g, h))), f) break;
						m = m.return;
					}
					0 < d.length && (s = new c(s, u, null, n, i), o.push({
						event: s,
						listeners: d
					}));
				}
			}
			if (!(t & 7)) {
				e: {
					if (c = e === `mouseover` || e === `pointerover`, s = e === `mouseout` || e === `pointerout`, c && n !== bn && (u = n.relatedTarget || n.fromElement) && (Nt(u) || u[Tt])) break e;
					(s || c) && (u = i.window === i ? i : (c = i.ownerDocument) ? c.defaultView || c.parentWindow : window, s ? (c = n.relatedTarget || n.toElement, s = r, c = c ? Nt(c) : null, c !== null && (f = l(c), d = c.tag, c !== f || d !== 5 && d !== 27 && d !== 6) && (c = null)) : (s = null, c = r), s !== c && (d = Kn, g = `onMouseLeave`, p = `onMouseEnter`, m = `mouse`, (e === `pointerout` || e === `pointerover`) && (d = ir, g = `onPointerLeave`, p = `onPointerEnter`, m = `pointer`), f = s == null ? u : Ft(s), h = c == null ? u : Ft(c), u = new d(g, m + `leave`, s, n, i), u.target = f, u.relatedTarget = h, g = null, Nt(i) === r && (d = new d(p, m + `enter`, c, n, i), d.target = h, d.relatedTarget = f, g = d), f = g, d = s && c ? E(s, c, Jf) : null, s !== null && Yf(o, u, s, d, !1), c !== null && f !== null && Yf(o, f, c, d, !0)));
				}
				e: {
					if (s = r ? Ft(r) : window, c = s.nodeName && s.nodeName.toLowerCase(), c === `select` || c === `input` && s.type === `file`) var _ = kr;
					else if (Cr(s)) {
						if (Ar) _ = zr;
						else {
							_ = Lr;
							var v = Ir;
						}
					} else c = s.nodeName, !c || c.toLowerCase() !== `input` || s.type !== `checkbox` && s.type !== `radio` ? r && hn(r.elementType) && (_ = kr) : _ = Rr;
					if (_ &&= _(e, r)) {
						wr(o, _, n, i);
						break e;
					}
					v && v(e, s, r);
				}
				switch (v = r ? Ft(r) : window, e) {
					case `focusin`:
						(Cr(v) || v.contentEditable === `true`) && (Xr = v, Zr = r, Qr = null);
						break;
					case `focusout`:
						Qr = Zr = Xr = null;
						break;
					case `mousedown`:
						$r = !0;
						break;
					case `contextmenu`:
					case `mouseup`:
					case `dragend`:
						$r = !1, ei(o, n, i);
						break;
					case `selectionchange`: if (Yr) break;
					case `keydown`:
					case `keyup`: ei(o, n, i);
				}
				var y;
				if (dr) e: {
					switch (e) {
						case `compositionstart`:
							var b = `onCompositionStart`;
							break e;
						case `compositionend`:
							b = `onCompositionEnd`;
							break e;
						case `compositionupdate`:
							b = `onCompositionUpdate`;
							break e;
					}
					b = void 0;
				}
				else yr ? _r(e, n) && (b = `onCompositionEnd`) : e === `keydown` && n.keyCode === 229 && (b = `onCompositionStart`);
				b && (mr && n.locale !== `ko` && (yr || b !== `onCompositionStart` ? b === `onCompositionEnd` && yr && (y = Nn()) : (An = i, jn = `value` in An ? An.value : An.textContent, yr = !0)), v = qf(r, b), 0 < v.length && (b = new Zn(b, e, null, n, i), o.push({
					event: b,
					listeners: v
				}), y ? b.data = y : (y = vr(n), y !== null && (b.data = y)))), (y = pr ? br(e, n) : xr(e, n)) && (b = qf(r, `onBeforeInput`), 0 < b.length && (v = new Zn(`onBeforeInput`, `beforeinput`, null, n, i), o.push({
					event: v,
					listeners: b
				}), v.data = y)), Ff(o, e, r, n, i);
			}
			Bf(o, t);
		});
	}
	function Kf(e, t, n) {
		return {
			instance: e,
			listener: t,
			currentTarget: n
		};
	}
	function qf(e, t) {
		for (var n = t + `Capture`, r = []; e !== null;) {
			var i = e, a = i.stateNode;
			if (i = i.tag, i !== 5 && i !== 26 && i !== 27 || a === null || (i = En(e, n), i != null && r.unshift(Kf(e, i, a)), i = En(e, t), i != null && r.push(Kf(e, i, a))), e.tag === 3) return r;
			e = e.return;
		}
		return [];
	}
	function Jf(e) {
		if (e === null) return null;
		do
			e = e.return;
		while (e && e.tag !== 5 && e.tag !== 27);
		return e || null;
	}
	function Yf(e, t, n, r, i) {
		for (var a = t._reactName, o = []; n !== null && n !== r;) {
			var s = n, c = s.alternate, l = s.stateNode;
			if (s = s.tag, c !== null && c === r) break;
			s !== 5 && s !== 26 && s !== 27 || l === null || (c = l, i ? (l = En(n, a), l != null && o.unshift(Kf(n, l, c))) : i || (l = En(n, a), l != null && o.push(Kf(n, l, c)))), n = n.return;
		}
		o.length !== 0 && e.push({
			event: t,
			listeners: o
		});
	}
	var Xf = /\r\n?/g, Zf = /\u0000|\uFFFD/g;
	function Qf(e) {
		return (typeof e == `string` ? e : `` + e).replace(Xf, `
`).replace(Zf, ``);
	}
	function $f(e, t) {
		return t = Qf(t), Qf(e) === t;
	}
	function ep(e, t, n, r, i, a) {
		switch (n) {
			case `children`:
				if (typeof r == `string`) t === `body` || t === `textarea` && r === `` || dn(e, r);
				else if (typeof r == `number` || typeof r == `bigint`) t !== `body` && dn(e, `` + r);
				else return;
				break;
			case `className`:
				Yt(e, `class`, r);
				break;
			case `tabIndex`:
				Yt(e, `tabindex`, r);
				break;
			case `dir`:
			case `role`:
			case `viewBox`:
			case `width`:
			case `height`:
				Yt(e, n, r);
				break;
			case `style`:
				mn(e, r, a);
				return;
			case `data`: if (t !== `object`) {
				Yt(e, `data`, r);
				break;
			}
			case `src`:
			case `href`:
				if (r === `` && (t !== `a` || n !== `href`) || r == null || typeof r == `function` || typeof r == `symbol` || typeof r == `boolean`) {
					e.removeAttribute(n);
					break;
				}
				r = vn(r), e.setAttribute(n, r);
				break;
			case `action`:
			case `formAction`:
				if (typeof r == `function`) {
					e.setAttribute(n, `javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);
					break;
				}
				if (typeof a == `function` && (n === `formAction` ? (t !== `input` && ep(e, t, `name`, i.name, i, null), ep(e, t, `formEncType`, i.formEncType, i, null), ep(e, t, `formMethod`, i.formMethod, i, null), ep(e, t, `formTarget`, i.formTarget, i, null)) : (ep(e, t, `encType`, i.encType, i, null), ep(e, t, `method`, i.method, i, null), ep(e, t, `target`, i.target, i, null))), r == null || typeof r == `symbol` || typeof r == `boolean`) {
					e.removeAttribute(n);
					break;
				}
				r = vn(r), e.setAttribute(n, r);
				break;
			case `onClick`:
				r != null && (e.onclick = yn);
				return;
			case `onScroll`:
				r != null && $(`scroll`, e);
				return;
			case `onScrollEnd`:
				r != null && $(`scrollend`, e);
				return;
			case `dangerouslySetInnerHTML`:
				if (r != null) {
					if (typeof r != `object` || !(`__html` in r)) throw Error(s(61));
					if (n = r.__html, n != null) {
						if (i.children != null) throw Error(s(60));
						a?.__html !== n && (e.innerHTML = n);
					}
				}
				break;
			case `multiple`:
				e.multiple = r && typeof r != `function` && typeof r != `symbol`;
				break;
			case `muted`:
				e.muted = r && typeof r != `function` && typeof r != `symbol`;
				break;
			case `suppressContentEditableWarning`:
			case `suppressHydrationWarning`:
			case `defaultValue`:
			case `defaultChecked`:
			case `innerHTML`:
			case `ref`:
			case `autoFocus`: break;
			case `xlinkHref`:
				if (r == null || typeof r == `function` || typeof r == `boolean` || typeof r == `symbol`) {
					e.removeAttribute(`xlink:href`);
					break;
				}
				n = vn(r), e.setAttributeNS(`http://www.w3.org/1999/xlink`, `xlink:href`, n);
				break;
			case `contentEditable`:
			case `spellCheck`:
			case `draggable`:
			case `value`:
			case `autoReverse`:
			case `externalResourcesRequired`:
			case `focusable`:
			case `preserveAlpha`:
				r != null && typeof r != `function` && typeof r != `symbol` ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case `inert`:
			case `allowFullScreen`:
			case `async`:
			case `autoPlay`:
			case `controls`:
			case `credentialless`:
			case `default`:
			case `defer`:
			case `disabled`:
			case `disablePictureInPicture`:
			case `disableRemotePlayback`:
			case `formNoValidate`:
			case `hidden`:
			case `loop`:
			case `noModule`:
			case `noValidate`:
			case `open`:
			case `playsInline`:
			case `readOnly`:
			case `required`:
			case `reversed`:
			case `scoped`:
			case `seamless`:
			case `itemScope`:
				r && typeof r != `function` && typeof r != `symbol` ? e.setAttribute(n, ``) : e.removeAttribute(n);
				break;
			case `capture`:
			case `download`:
				!0 === r ? e.setAttribute(n, ``) : !1 !== r && r != null && typeof r != `function` && typeof r != `symbol` ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case `cols`:
			case `rows`:
			case `size`:
			case `span`:
				r != null && typeof r != `function` && typeof r != `symbol` && !isNaN(r) && 1 <= r ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case `rowSpan`:
			case `start`:
				r == null || typeof r == `function` || typeof r == `symbol` || isNaN(r) ? e.removeAttribute(n) : e.setAttribute(n, r);
				break;
			case `popover`:
				$(`beforetoggle`, e), $(`toggle`, e), Jt(e, `popover`, r);
				break;
			case `xlinkActuate`:
				Xt(e, `http://www.w3.org/1999/xlink`, `xlink:actuate`, r);
				break;
			case `xlinkArcrole`:
				Xt(e, `http://www.w3.org/1999/xlink`, `xlink:arcrole`, r);
				break;
			case `xlinkRole`:
				Xt(e, `http://www.w3.org/1999/xlink`, `xlink:role`, r);
				break;
			case `xlinkShow`:
				Xt(e, `http://www.w3.org/1999/xlink`, `xlink:show`, r);
				break;
			case `xlinkTitle`:
				Xt(e, `http://www.w3.org/1999/xlink`, `xlink:title`, r);
				break;
			case `xlinkType`:
				Xt(e, `http://www.w3.org/1999/xlink`, `xlink:type`, r);
				break;
			case `xmlBase`:
				Xt(e, `http://www.w3.org/XML/1998/namespace`, `xml:base`, r);
				break;
			case `xmlLang`:
				Xt(e, `http://www.w3.org/XML/1998/namespace`, `xml:lang`, r);
				break;
			case `xmlSpace`:
				Xt(e, `http://www.w3.org/XML/1998/namespace`, `xml:space`, r);
				break;
			case `is`:
				Jt(e, `is`, r);
				break;
			case `innerText`:
			case `textContent`: return;
			default: if (!(2 < n.length) || n[0] !== `o` && n[0] !== `O` || n[1] !== `n` && n[1] !== `N`) n = gn.get(n) || n, Jt(e, n, r);
			else return;
		}
		R = !0;
	}
	function tp(e, t, n, r, i, a) {
		switch (n) {
			case `style`:
				mn(e, r, a);
				return;
			case `dangerouslySetInnerHTML`:
				if (r != null) {
					if (typeof r != `object` || !(`__html` in r)) throw Error(s(61));
					if (n = r.__html, n != null) {
						if (i.children != null) throw Error(s(60));
						a?.__html !== n && (e.innerHTML = n);
					}
				}
				break;
			case `children`:
				if (typeof r == `string`) dn(e, r);
				else if (typeof r == `number` || typeof r == `bigint`) dn(e, `` + r);
				else return;
				break;
			case `onScroll`:
				r != null && $(`scroll`, e);
				return;
			case `onScrollEnd`:
				r != null && $(`scrollend`, e);
				return;
			case `onClick`:
				r != null && (e.onclick = yn);
				return;
			case `suppressContentEditableWarning`:
			case `suppressHydrationWarning`:
			case `innerHTML`:
			case `ref`:
			case `innerText`:
			case `textContent`: return;
			default:
				if (!Bt.hasOwnProperty(n)) e: {
					if (n[0] === `o` && n[1] === `n` && (i = n.endsWith(`Capture`), a = n.slice(2, i ? n.length - 7 : void 0), t = e[wt] || null, t = t == null ? null : t[n], typeof t == `function` && e.removeEventListener(a, t, i), typeof r == `function`)) {
						typeof t != `function` && t !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(a, r, i);
						break e;
					}
					R = !0, n in e ? e[n] = r : !0 === r ? e.setAttribute(n, ``) : Jt(e, n, r);
				}
				return;
		}
		R = !0;
	}
	function np(e, t, n) {
		switch (t) {
			case `div`:
			case `span`:
			case `svg`:
			case `path`:
			case `a`:
			case `g`:
			case `p`:
			case `li`: break;
			case `img`:
				$(`error`, e), $(`load`, e);
				var r = !1, i = !1, a;
				for (a in n) if (n.hasOwnProperty(a)) {
					var o = n[a];
					if (o != null) switch (a) {
						case `src`:
							r = !0;
							break;
						case `srcSet`:
							i = !0;
							break;
						case `children`:
						case `dangerouslySetInnerHTML`: throw Error(s(137, t));
						default: ep(e, t, a, o, n, null);
					}
				}
				i && ep(e, t, `srcSet`, n.srcSet, n, null), r && ep(e, t, `src`, n.src, n, null);
				return;
			case `input`:
				$(`invalid`, e);
				var c = a = o = i = null, l = null, u = null;
				for (r in n) if (n.hasOwnProperty(r)) {
					var d = n[r];
					if (d != null) switch (r) {
						case `name`:
							i = d;
							break;
						case `type`:
							o = d;
							break;
						case `checked`:
							l = d;
							break;
						case `defaultChecked`:
							u = d;
							break;
						case `value`:
							a = d;
							break;
						case `defaultValue`:
							c = d;
							break;
						case `children`:
						case `dangerouslySetInnerHTML`:
							if (d != null) throw Error(s(137, t));
							break;
						default: ep(e, t, r, d, n, null);
					}
				}
				on(e, a, c, l, u, o, i, !1);
				return;
			case `select`:
				for (i in $(`invalid`, e), r = o = a = null, n) if (n.hasOwnProperty(i) && (c = n[i], c != null)) switch (i) {
					case `value`:
						a = c;
						break;
					case `defaultValue`:
						o = c;
						break;
					case `multiple`: r = c;
					default: ep(e, t, i, c, n, null);
				}
				t = a, n = o, e.multiple = !!r, t == null ? n != null && cn(e, !!r, n, !0) : cn(e, !!r, t, !1);
				return;
			case `textarea`:
				for (o in $(`invalid`, e), a = i = r = null, n) if (n.hasOwnProperty(o) && (c = n[o], c != null)) switch (o) {
					case `value`:
						r = c;
						break;
					case `defaultValue`:
						i = c;
						break;
					case `children`:
						a = c;
						break;
					case `dangerouslySetInnerHTML`:
						if (c != null) throw Error(s(91));
						break;
					default: ep(e, t, o, c, n, null);
				}
				un(e, r, i, a);
				return;
			case `option`:
				for (l in n) n.hasOwnProperty(l) && (r = n[l], r != null) && (l === `selected` ? e.selected = r && typeof r != `function` && typeof r != `symbol` : ep(e, t, l, r, n, null));
				return;
			case `dialog`:
				$(`beforetoggle`, e), $(`toggle`, e), $(`cancel`, e), $(`close`, e);
				break;
			case `iframe`:
			case `object`:
				$(`load`, e);
				break;
			case `video`:
			case `audio`:
				for (r = 0; r < Rf.length; r++) $(Rf[r], e);
				break;
			case `image`:
				$(`error`, e), $(`load`, e);
				break;
			case `details`:
				$(`toggle`, e);
				break;
			case `embed`:
			case `source`:
			case `link`: $(`error`, e), $(`load`, e);
			case `area`:
			case `base`:
			case `br`:
			case `col`:
			case `hr`:
			case `keygen`:
			case `meta`:
			case `param`:
			case `track`:
			case `wbr`:
			case `menuitem`:
				for (u in n) if (n.hasOwnProperty(u) && (r = n[u], r != null)) switch (u) {
					case `children`:
					case `dangerouslySetInnerHTML`: throw Error(s(137, t));
					default: ep(e, t, u, r, n, null);
				}
				return;
			default: if (hn(t)) {
				for (d in n) n.hasOwnProperty(d) && (r = n[d], r !== void 0 && tp(e, t, d, r, n, void 0));
				return;
			}
		}
		for (c in n) n.hasOwnProperty(c) && (r = n[c], r != null && ep(e, t, c, r, n, null));
	}
	var rp = {};
	function ip(e, t, n, r) {
		switch (t) {
			case `div`:
			case `span`:
			case `svg`:
			case `path`:
			case `a`:
			case `g`:
			case `p`:
			case `li`: break;
			case `input`:
				var i = null, a = null, o = null, c = null, l = null, u = null, d = null;
				for (m in n) {
					var f = n[m];
					if (n.hasOwnProperty(m) && f != null) switch (m) {
						case `checked`:
						case `value`: break;
						case `defaultValue`: l = f;
						default: r.hasOwnProperty(m) || ep(e, t, m, null, r, f);
					}
				}
				for (var p in r) {
					var m = r[p];
					if (f = n[p], r.hasOwnProperty(p) && (m != null || f != null)) switch (p) {
						case `type`:
							m !== f && (R = !0), a = m;
							break;
						case `name`:
							m !== f && (R = !0), i = m;
							break;
						case `checked`:
							m !== f && (R = !0), u = m;
							break;
						case `defaultChecked`:
							m !== f && (R = !0), d = m;
							break;
						case `value`:
							m !== f && (R = !0), o = m;
							break;
						case `defaultValue`:
							m !== f && (R = !0), c = m;
							break;
						case `children`:
						case `dangerouslySetInnerHTML`:
							if (m != null) throw Error(s(137, t));
							break;
						default: m !== f && ep(e, t, p, m, r, f);
					}
				}
				an(e, o, c, l, u, d, a, i);
				return;
			case `select`:
				for (a in m = o = c = p = null, n) if (l = n[a], n.hasOwnProperty(a) && l != null) switch (a) {
					case `value`: break;
					case `multiple`: m = l;
					default: r.hasOwnProperty(a) || ep(e, t, a, null, r, l);
				}
				for (i in r) if (a = r[i], l = n[i], r.hasOwnProperty(i) && (a != null || l != null)) switch (i) {
					case `value`:
						a !== l && (R = !0), p = a;
						break;
					case `defaultValue`:
						a !== l && (R = !0), c = a;
						break;
					case `multiple`: a !== l && (R = !0), o = a;
					default: a !== l && ep(e, t, i, a, r, l);
				}
				t = c, n = o, r = m, p == null ? !!r != !!n && (t == null ? cn(e, !!n, n ? [] : ``, !1) : cn(e, !!n, t, !0)) : cn(e, !!n, p, !1);
				return;
			case `textarea`:
				for (c in m = p = null, n) if (i = n[c], n.hasOwnProperty(c) && i != null && !r.hasOwnProperty(c)) switch (c) {
					case `value`:
					case `children`: break;
					default: ep(e, t, c, null, r, i);
				}
				for (o in r) if (i = r[o], a = n[o], r.hasOwnProperty(o) && (i != null || a != null)) switch (o) {
					case `value`:
						i !== a && (R = !0), p = i;
						break;
					case `defaultValue`:
						i !== a && (R = !0), m = i;
						break;
					case `children`: break;
					case `dangerouslySetInnerHTML`:
						if (i != null) throw Error(s(91));
						break;
					default: i !== a && ep(e, t, o, i, r, a);
				}
				ln(e, p, m);
				return;
			case `option`:
				for (var h in n) p = n[h], n.hasOwnProperty(h) && p != null && !r.hasOwnProperty(h) && (h === `selected` ? e.selected = !1 : ep(e, t, h, null, r, p));
				for (l in r) p = r[l], m = n[l], r.hasOwnProperty(l) && p !== m && (p != null || m != null) && (l === `selected` ? (p !== m && (R = !0), e.selected = p && typeof p != `function` && typeof p != `symbol`) : ep(e, t, l, p, r, m));
				return;
			case `img`:
			case `link`:
			case `area`:
			case `base`:
			case `br`:
			case `col`:
			case `embed`:
			case `hr`:
			case `keygen`:
			case `meta`:
			case `param`:
			case `source`:
			case `track`:
			case `wbr`:
			case `menuitem`:
				for (var g in n) p = n[g], n.hasOwnProperty(g) && p != null && !r.hasOwnProperty(g) && ep(e, t, g, null, r, p);
				for (u in r) if (p = r[u], m = n[u], r.hasOwnProperty(u) && p !== m && (p != null || m != null)) switch (u) {
					case `children`:
					case `dangerouslySetInnerHTML`:
						if (p != null) throw Error(s(137, t));
						break;
					default: ep(e, t, u, p, r, m);
				}
				return;
			default: if (hn(t)) {
				for (var _ in n) p = n[_], n.hasOwnProperty(_) && p !== void 0 && !r.hasOwnProperty(_) && tp(e, t, _, void 0, r, p);
				for (d in r) p = r[d], m = n[d], !r.hasOwnProperty(d) || p === m || p === void 0 && m === void 0 || tp(e, t, d, p, r, m);
				return;
			}
		}
		for (var v in n) p = n[v], n.hasOwnProperty(v) && p != null && !r.hasOwnProperty(v) && ep(e, t, v, null, r, p);
		for (f in r) p = r[f], m = n[f], !r.hasOwnProperty(f) || p === m || p == null && m == null || ep(e, t, f, p, r, m);
	}
	function ap(e) {
		switch (e) {
			case `css`:
			case `script`:
			case `font`:
			case `img`:
			case `image`:
			case `input`:
			case `link`: return !0;
			default: return !1;
		}
	}
	function op() {
		if (typeof performance.getEntriesByType == `function`) {
			for (var e = 0, t = 0, n = performance.getEntriesByType(`resource`), r = 0; r < n.length; r++) {
				var i = n[r], a = i.transferSize, o = i.initiatorType, s = i.duration;
				if (a && s && ap(o)) {
					for (o = 0, s = i.responseEnd, r += 1; r < n.length; r++) {
						var c = n[r], l = c.startTime;
						if (l > s) break;
						var u = c.transferSize, d = c.initiatorType;
						u && ap(d) && (c = c.responseEnd, o += u * (c < s ? 1 : (s - l) / (c - l)));
					}
					if (--r, t += 8 * (a + o) / (i.duration / 1e3), e++, 10 < e) break;
				}
			}
			if (0 < e) return t / e / 1e6;
		}
		return navigator.connection && (e = navigator.connection.downlink, typeof e == `number`) ? e : 5;
	}
	var sp = null, cp = null;
	function lp(e) {
		return e.nodeType === 9 ? e : e.ownerDocument;
	}
	function up(e) {
		switch (e) {
			case `http://www.w3.org/2000/svg`: return 1;
			case `http://www.w3.org/1998/Math/MathML`: return 2;
			default: return 0;
		}
	}
	function dp(e, t) {
		if (e === 0) switch (t) {
			case `svg`: return 1;
			case `math`: return 2;
			default: return 0;
		}
		return e === 1 && t === `foreignObject` ? 0 : e;
	}
	function fp(e, t, n, r) {
		return n = lp(n).createElement(e), n[Ct] = r, n[wt] = t, np(n, e, t), Lt(n), n;
	}
	function pp(e, t) {
		return e === `textarea` || e === `noscript` || typeof t.children == `string` || typeof t.children == `number` || typeof t.children == `bigint` || typeof t.dangerouslySetInnerHTML == `object` && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
	}
	var mp = null;
	function hp() {
		var e = window.event;
		return e && e.type === `popstate` ? e !== mp && (mp = e, !0) : (mp = null, !1);
	}
	var gp = typeof setTimeout == `function` ? setTimeout : void 0, _p = typeof clearTimeout == `function` ? clearTimeout : void 0, vp = typeof Promise == `function` ? Promise : void 0, yp = typeof requestAnimationFrame == `function` ? requestAnimationFrame : gp, bp = typeof queueMicrotask == `function` ? queueMicrotask : vp === void 0 ? gp : function(e) {
		return vp.resolve(null).then(e).catch(xp);
	};
	function xp(e) {
		setTimeout(function() {
			throw e;
		});
	}
	function Sp(e) {
		return e === `head`;
	}
	function Cp(e, t) {
		var n = t, r = 0;
		do {
			var i = n.nextSibling;
			if (e.removeChild(n), i && i.nodeType === 8) {
				if (n = i.data, n === `/$` || n === `/&`) {
					if (r === 0) {
						e.removeChild(i), Hh(t);
						return;
					}
					r--;
				} else if (n === `$` || n === `$?` || n === `$~` || n === `$!` || n === `&`) r++;
				else if (n === `html`) _m(e.ownerDocument.documentElement);
				else if (n === `head`) {
					n = e.ownerDocument.head, _m(n);
					for (var a = n.firstChild; a;) {
						var o = a.nextSibling, s = a.nodeName;
						a[At] || s === `SCRIPT` || s === `STYLE` || s === `LINK` && a.rel.toLowerCase() === `stylesheet` || n.removeChild(a), a = o;
					}
				} else n === `body` && _m(e.ownerDocument.body);
			}
			n = i;
		} while (n);
		Hh(t);
	}
	function wp(e, t) {
		var n = e;
		e = 0;
		do {
			var r = n.nextSibling;
			if (n.nodeType === 1 ? t ? (n._stashedDisplay = n.style.display, n.style.display = `none`) : (n.style.display = n._stashedDisplay || ``, n.getAttribute(`style`) === `` && n.removeAttribute(`style`)) : n.nodeType === 3 && (t ? (n._stashedText = n.nodeValue, n.nodeValue = ``) : n.nodeValue = n._stashedText || ``), r && r.nodeType === 8) {
				if (n = r.data, n === `/$`) {
					if (e === 0) break;
					e--;
				} else n !== `$` && n !== `$?` && n !== `$~` && n !== `$!` || e++;
			}
			n = r;
		} while (n);
	}
	function Tp(e, t, n) {
		if (t = CSS.escape(t) === t ? t : `r-` + btoa(t).replace(/=/g, ``), e.style.viewTransitionName = t, n != null && (e.style.viewTransitionClass = n), n = getComputedStyle(e), n.display === `inline`) {
			if (t = e.getClientRects(), t.length === 1) var r = 1;
			else for (var i = r = 0; i < t.length; i++) {
				var a = t[i];
				0 < a.width && 0 < a.height && r++;
			}
			r === 1 && (e = e.style, e.display = t.length === 1 ? `inline-block` : `block`, e.marginTop = `-` + n.paddingTop, e.marginBottom = `-` + n.paddingBottom);
		}
	}
	function Ep(e, t) {
		e = e.style, t = t.style;
		var n = t == null ? null : t.hasOwnProperty(`viewTransitionName`) ? t.viewTransitionName : t.hasOwnProperty(`view-transition-name`) ? t[`view-transition-name`] : null;
		e.viewTransitionName = n == null || typeof n == `boolean` ? `` : (`` + n).trim(), n = t == null ? null : t.hasOwnProperty(`viewTransitionClass`) ? t.viewTransitionClass : t.hasOwnProperty(`view-transition-class`) ? t[`view-transition-class`] : null, e.viewTransitionClass = n == null || typeof n == `boolean` ? `` : (`` + n).trim(), e.display === `inline-block` && (t == null ? e.display = e.margin = `` : (n = t.display, e.display = n == null || typeof n == `boolean` ? `` : n, n = t.margin, n == null ? (n = t.hasOwnProperty(`marginTop`) ? t.marginTop : t[`margin-top`], e.marginTop = n == null || typeof n == `boolean` ? `` : n, t = t.hasOwnProperty(`marginBottom`) ? t.marginBottom : t[`margin-bottom`], e.marginBottom = t == null || typeof t == `boolean` ? `` : t) : e.margin = n));
	}
	function Dp(e, t, n) {
		return n = n.ownerDocument.defaultView, {
			rect: e,
			abs: t.position === `absolute` || t.position === `fixed`,
			clip: t.clipPath !== `none` || t.overflow !== `visible` || t.filter !== `none` || t.mask !== `none` || t.mask !== `none` || t.borderRadius !== `0px`,
			view: 0 <= e.bottom && 0 <= e.right && e.top <= n.innerHeight && e.left <= n.innerWidth
		};
	}
	function Op(e) {
		return Dp(e.getBoundingClientRect(), getComputedStyle(e), e);
	}
	function kp(e) {
		var t = e.getBoundingClientRect();
		t = new DOMRect(t.x + 2e4, t.y + 2e4, t.width, t.height);
		var n = getComputedStyle(e);
		return Dp(t, n, e);
	}
	function Ap(e) {
		return e.documentElement.clientHeight;
	}
	function jp(e) {
		this.addEventListener(`load`, e), this.addEventListener(`error`, e);
	}
	function Mp(e, t, n, r, i, a, o, s, c) {
		var l = t.nodeType === 9 ? t : t.ownerDocument;
		try {
			var u = l.startViewTransition({
				update: function() {
					var t = l.defaultView, n = t.navigation && t.navigation.transition, o = l.fonts.status;
					r();
					var s = [];
					if (o === `loaded` && (Ap(l), l.fonts.status === `loading` && s.push(l.fonts.ready)), o = s.length, e !== null) for (var c = e.suspenseyImages, u = 0, d = 0; d < c.length; d++) {
						var f = c[d];
						if (!f.complete) {
							var p = f.getBoundingClientRect();
							if (0 < p.bottom && 0 < p.right && p.top < t.innerHeight && p.left < t.innerWidth) {
								if (u += Xm(f), u > $m) {
									s.length = o;
									break;
								}
								f = new Promise(jp.bind(f)), s.push(f);
							}
						}
					}
					if (0 < s.length) return t = Promise.race([Promise.all(s), new Promise(function(e) {
						return setTimeout(e, 500);
					})]).then(i, i), (n ? Promise.allSettled([n.finished, t]) : t).then(a, a);
					if (i(), n) return n.finished.then(a, a);
					a();
				},
				types: n
			});
			l.__reactViewTransition = u;
			var d = [];
			return u.ready.then(function() {
				for (var e = l.documentElement.getAnimations({ subtree: !0 }), t = 0; t < e.length; t++) {
					var n = e[t], r = n.effect, i = r.pseudoElement;
					if (i != null && i.startsWith(`::view-transition`)) {
						d.push(n), n = r.getKeyframes();
						for (var a = i = void 0, s = !0, c = 0; c < n.length; c++) {
							var u = n[c], f = u.width;
							if (i === void 0) i = f;
							else if (i !== f) {
								s = !1;
								break;
							}
							if (f = u.height, a === void 0) a = f;
							else if (a !== f) {
								s = !1;
								break;
							}
							delete u.width, delete u.height, u.transform === `none` && delete u.transform;
						}
						s && i !== void 0 && a !== void 0 && (r.setKeyframes(n), s = getComputedStyle(r.target, r.pseudoElement), s.width !== i || s.height !== a) && (s = n[0], s.width = i, s.height = a, s = n[n.length - 1], s.width = i, s.height = a, r.setKeyframes(n));
					}
				}
				o();
			}, function(e) {
				l.__reactViewTransition === u && (l.__reactViewTransition = null);
				try {
					if (typeof e == `object` && e) switch (e.name) {
						case `InvalidStateError`: (e.message === `View transition was skipped because document visibility state is hidden.` || e.message === `Skipping view transition because document visibility state has become hidden.` || e.message === `Skipping view transition because viewport size changed.` || e.message === `Transition was aborted because of invalid state`) && (e = null);
					}
					e !== null && c(e);
				} finally {
					r(), i(), o();
				}
			}), u.finished.finally(function() {
				for (var e = 0; e < d.length; e++) d[e].cancel();
				l.__reactViewTransition === u && (l.__reactViewTransition = null), s();
			}), u;
		} catch {
			return r(), i(), o(), null;
		}
	}
	function Np(e, t) {
		this._scope = document.documentElement, this._selector = `::view-transition-` + e + `(` + t + `)`;
	}
	Np.prototype.animate = function(e, t) {
		return t = typeof t == `number` ? { duration: t } : D({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
	}, Np.prototype.getAnimations = function() {
		for (var e = this._scope, t = this._selector, n = e.getAnimations({ subtree: !0 }), r = [], i = 0; i < n.length; i++) {
			var a = n[i].effect;
			a !== null && a.target === e && a.pseudoElement === t && r.push(n[i]);
		}
		return r;
	}, Np.prototype.getComputedStyle = function() {
		return getComputedStyle(this._scope, this._selector);
	};
	function Pp(e) {
		return {
			name: e,
			group: new Np(`group`, e),
			imagePair: new Np(`image-pair`, e),
			old: new Np(`old`, e),
			new: new Np(`new`, e)
		};
	}
	function Fp(e) {
		this._fragmentFiber = e, this._observers = this._eventListeners = null;
	}
	Fp.prototype.addEventListener = function(e, t, n) {
		var r = null, i = null;
		if (!(n != null && typeof n != `boolean` && (r = n.signal || null, r !== null && r.aborted))) {
			this._eventListeners === null && (this._eventListeners = []);
			var a = this._eventListeners;
			if (Bp(a, e, t, n) === -1) {
				var o = this, s = t;
				n != null && typeof n != `boolean` && !0 === n.once && (s = function(r) {
					o.removeEventListener(e, t, n), typeof t == `function` ? t.call(this, r) : t.handleEvent(r);
				}), r !== null && (i = o.removeEventListener.bind(o, e, t, n), r.addEventListener(`abort`, i, { once: !0 }), i = r.removeEventListener.bind(r, `abort`, i)), r = Rp(n), a.push({
					type: e,
					listener: t,
					optionsOrUseCapture: n,
					attachedListener: s,
					cleanup: i
				}), h(this._fragmentFiber.child, !1, Ip, e, s, r);
			}
			this._eventListeners = a;
		}
	};
	function Ip(e, t, n, r) {
		return b(e).addEventListener(t, n, r), !1;
	}
	Fp.prototype.removeEventListener = function(e, t, n) {
		var r = this._eventListeners;
		if (r !== null && (t = Bp(r, e, t, n), t !== -1)) {
			var i = r[t];
			n = i.attachedListener;
			var a = i.cleanup;
			i = Rp(i.optionsOrUseCapture), h(this._fragmentFiber.child, !1, Lp, e, n, i), r.splice(t, 1), a !== null && a();
		}
	};
	function Lp(e, t, n, r) {
		return b(e).removeEventListener(t, n, r), !1;
	}
	function Rp(e) {
		return e != null && typeof e != `boolean` && (!0 === e.once || e.signal instanceof AbortSignal) ? {
			capture: e.capture,
			passive: e.passive
		} : e;
	}
	function zp(e) {
		return e == null ? `c=0` : typeof e == `boolean` ? `c=` + (e ? `1` : `0`) : `c=` + (e.capture ? `1` : `0`);
	}
	function Bp(e, t, n, r) {
		if (e.length === 0) return -1;
		r = zp(r);
		for (var i = 0; i < e.length; i++) {
			var a = e[i];
			if (a.type === t && a.listener === n && zp(a.optionsOrUseCapture) === r) return i;
		}
		return -1;
	}
	Fp.prototype.dispatchEvent = function(e) {
		var t = g(this._fragmentFiber);
		if (t === null) return !0;
		t = b(t);
		var n = this._eventListeners;
		if (n !== null && 0 < n.length || !e.bubbles) {
			var r = t.nodeType === 9 ? t.createComment(``) : document.createTextNode(``);
			if (n) for (var i = 0; i < n.length; i++) {
				var a = n[i];
				r.addEventListener(a.type, a.attachedListener, Rp(a.optionsOrUseCapture));
			}
			if (t.appendChild(r), e = r.dispatchEvent(e), n) for (i = 0; i < n.length; i++) a = n[i], r.removeEventListener(a.type, a.attachedListener, Rp(a.optionsOrUseCapture));
			return t.removeChild(r), e;
		}
		return t.dispatchEvent(e);
	}, Fp.prototype.focus = function(e) {
		h(this._fragmentFiber.child, !0, Vp, e, void 0, void 0);
	};
	function Vp(e, t) {
		return e.tag !== 6 && (e = b(e), pm(e, t));
	}
	Fp.prototype.focusLast = function(e) {
		var t = [];
		h(this._fragmentFiber.child, !0, Hp, t, void 0, void 0);
		for (var n = t.length - 1; 0 <= n && !Vp(t[n], e); n--);
	};
	function Hp(e, t) {
		return t.push(e), !1;
	}
	Fp.prototype.blur = function() {
		var e = g(this._fragmentFiber);
		e !== null && (e = b(e), e = lp(e).activeElement, e !== null && h(this._fragmentFiber.child, !1, Up, e, void 0, void 0));
	};
	function Up(e, t) {
		return e.tag !== 6 && (e = b(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
	}
	Fp.prototype.observeUsing = function(e) {
		this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), h(this._fragmentFiber.child, !1, Wp, e, void 0, void 0);
	};
	function Wp(e, t) {
		return e.tag === 6 || (e = b(e), t.observe(e)), !1;
	}
	Fp.prototype.unobserveUsing = function(e) {
		var t = this._observers;
		if (t !== null && t.has(e)) {
			t.delete(e), h(this._fragmentFiber.child, !1, Gp, e, void 0, void 0);
			for (var n = t = 0; n < Kp.length; n++) {
				var r = Kp[n];
				r.fragmentInstance === this && r.observer === e ? e.unobserve(r.instance) : Kp[t++] = r;
			}
			Kp.length = t;
		}
	};
	function Gp(e, t) {
		return e.tag === 6 || (e = b(e), t.unobserve(e)), !1;
	}
	var Kp = [], qp = !1;
	function Jp(e, t, n) {
		Kp.push({
			fragmentInstance: e,
			observer: t,
			instance: n
		}), qp || (qp = !0, mm(function() {
			qp = !1;
			var e = Kp;
			Kp = [];
			for (var t = 0; t < e.length; t++) {
				var n = e[t];
				n.observer.unobserve(n.instance);
			}
		}));
	}
	Fp.prototype.getClientRects = function() {
		var e = [];
		return h(this._fragmentFiber.child, !1, Yp, e, void 0, void 0), e;
	};
	function Yp(e, t) {
		if (e.tag === 6) {
			e = e.stateNode;
			var n = e.ownerDocument.createRange();
			n.selectNodeContents(e), t.push.apply(t, n.getClientRects());
		} else e = b(e), t.push.apply(t, e.getClientRects());
		return !1;
	}
	Fp.prototype.getRootNode = function(e) {
		var t = g(this._fragmentFiber);
		return t === null ? this : b(t).getRootNode(e);
	}, Fp.prototype.compareDocumentPosition = function(e) {
		var t = g(this._fragmentFiber);
		if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
		var n = [];
		h(this._fragmentFiber.child, !1, Hp, n, void 0, void 0);
		var r = b(t);
		if (n.length === 0) {
			if (n = r, _(this._fragmentFiber)) {
				e: {
					for (t = this._fragmentFiber.return; t !== null;) {
						if (t.tag === 4) {
							t = t.stateNode.containerInfo;
							break e;
						}
						if (t.tag === 3 || t.tag === 5 || t.tag === 27) break;
						t = t.return;
					}
					t = null;
				}
				t != null && (n = t);
			}
			t = this._fragmentFiber;
			var i = r = n.compareDocumentPosition(e);
			return n === e ? i = Node.DOCUMENT_POSITION_CONTAINS : r & Node.DOCUMENT_POSITION_CONTAINED_BY && (n = v(t)[1], n === null ? i = Node.DOCUMENT_POSITION_PRECEDING : (e = b(n).compareDocumentPosition(e), i = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), i |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
		}
		t = b(n[0]), i = b(n[n.length - 1]);
		var a = _(this._fragmentFiber) ? t.parentElement : r;
		if (a == null) return Node.DOCUMENT_POSITION_DISCONNECTED;
		r = a.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, a = a.compareDocumentPosition(i) & Node.DOCUMENT_POSITION_CONTAINED_BY;
		var o = t.compareDocumentPosition(e), s = i.compareDocumentPosition(e), c = o & Node.DOCUMENT_POSITION_CONTAINED_BY || s & Node.DOCUMENT_POSITION_CONTAINED_BY;
		return s = r && a && o & Node.DOCUMENT_POSITION_FOLLOWING && s & Node.DOCUMENT_POSITION_PRECEDING, t = r && t === e || a && i === e || c || s ? Node.DOCUMENT_POSITION_CONTAINED_BY : !r && t === e || !a && i === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : o, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Xp(t, this._fragmentFiber, n[0], n[n.length - 1], e) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
	};
	function Xp(e, t, n, r, i) {
		var a = Nt(i);
		if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
			if (n = !!a) e: {
				for (; a !== null;) {
					if (a.tag === 7 && (a === t || a.alternate === t)) {
						n = !0;
						break e;
					}
					a = a.return;
				}
				n = !1;
			}
			return n;
		}
		if (e & Node.DOCUMENT_POSITION_CONTAINS) {
			if (a === null) return a = i.ownerDocument, i === a || i === a.documentElement || i === a.body;
			e: {
				for (a = t, t = g(t); a !== null;) {
					if (!(a.tag !== 5 && a.tag !== 3 && a.tag !== 27 || a !== t && a.alternate !== t)) {
						a = !0;
						break e;
					}
					a = a.return;
				}
				a = !1;
			}
			return a;
		}
		return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!a) && !(t = a === n) && (t = E(n, a, T), t === null ? t = !1 : (h(t, !0, C, a, n), a = x, x = null, t = a !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!a) && !(t = a === r) && (t = E(r, a, T), t === null ? t = !1 : (h(t, !0, w, a, r), a = x, S = x = null, t = a !== null)), t) : !1;
	}
	function Zp(e, t) {
		var n = e.ownerDocument.createRange();
		n.selectNodeContents(e), e = n.getBoundingClientRect(), window.scrollTo(window.scrollX + e.left, t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight);
	}
	Fp.prototype.scrollIntoView = function(e) {
		if (typeof e == `object`) throw Error(s(566));
		var t = [];
		h(this._fragmentFiber.child, !1, Hp, t, void 0, void 0);
		var n = !1 !== e;
		if (t.length === 0) {
			var r = v(this._fragmentFiber);
			if (r = n ? r[1] || r[0] || g(this._fragmentFiber) : r[0] || r[1], r === null) return;
			if (r.tag === 6) {
				e = b(r), Zp(e, n);
				return;
			}
			if (r = b(r), r.nodeType !== 9) {
				if (r.nodeType === 11) {
					n = `host` in r ? r.host : null, n !== null && n.scrollIntoView(e);
					return;
				}
				r.scrollIntoView(e);
			}
		}
		for (r = n ? t.length - 1 : 0; r !== (n ? -1 : t.length);) {
			var i = t[r];
			i.tag === 6 ? (i = b(i), Zp(i, n)) : b(i).scrollIntoView(e), r += n ? -1 : 1;
		}
	};
	function Qp(e, t) {
		return e = b(e), $p(e, t), !1;
	}
	function $p(e, t) {
		e.reactFragments ??= /* @__PURE__ */ new Set(), e.reactFragments.add(t);
	}
	function em(e, t) {
		var n = t._eventListeners;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = n[r];
			e.addEventListener(i.type, i.attachedListener, Rp(i.optionsOrUseCapture));
		}
		e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(n) {
			for (var r = 0, i = 0; i < Kp.length; i++) {
				var a = Kp[i];
				(a.fragmentInstance !== t || a.observer !== n || a.instance !== e) && (Kp[r++] = a);
			}
			Kp.length = r, n.observe(e);
		}), $p(e, t));
	}
	function tm(e, t) {
		var n = t._eventListeners;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = n[r];
			e.removeEventListener(i.type, i.attachedListener, Rp(i.optionsOrUseCapture));
		}
		e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(n) {
			typeof n.rootMargin == `string` ? Jp(t, n, e) : n.unobserve(e);
		}), e.reactFragments != null && e.reactFragments.delete(t));
	}
	function nm(e) {
		var t = e.firstChild;
		for (t && t.nodeType === 10 && (t = t.nextSibling); t;) {
			var n = t;
			switch (t = t.nextSibling, n.nodeName) {
				case `HTML`:
				case `HEAD`:
				case `BODY`:
					nm(n), Mt(n);
					continue;
				case `SCRIPT`:
				case `STYLE`: continue;
				case `LINK`: if (n.rel.toLowerCase() === `stylesheet`) continue;
			}
			e.removeChild(n);
		}
	}
	function rm(e, t, n, r) {
		for (; e.nodeType === 1;) {
			var i = n;
			if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
				if (!r && (e.nodeName !== `INPUT` || e.type !== `hidden`)) break;
			} else if (!r) {
				if (t === `input` && e.type === `hidden`) {
					var a = i.name == null ? null : `` + i.name;
					if (i.type === `hidden` && e.getAttribute(`name`) === a) return e;
				} else return e;
			} else if (!e[At]) switch (t) {
				case `meta`:
					if (!e.hasAttribute(`itemprop`)) break;
					return e;
				case `link`:
					if (a = e.getAttribute(`rel`), a === `stylesheet` && e.hasAttribute(`data-precedence`) || a !== i.rel || e.getAttribute(`href`) !== (i.href == null || i.href === `` ? null : i.href) || e.getAttribute(`crossorigin`) !== (i.crossOrigin == null ? null : i.crossOrigin) || e.getAttribute(`title`) !== (i.title == null ? null : i.title)) break;
					return e;
				case `style`:
					if (e.hasAttribute(`data-precedence`)) break;
					return e;
				case `script`:
					if (a = e.getAttribute(`src`), (a !== (i.src == null ? null : i.src) || e.getAttribute(`type`) !== (i.type == null ? null : i.type) || e.getAttribute(`crossorigin`) !== (i.crossOrigin == null ? null : i.crossOrigin)) && a && e.hasAttribute(`async`) && !e.hasAttribute(`itemprop`)) break;
					return e;
				default: return e;
			}
			if (e = lm(e.nextSibling), e === null) break;
		}
		return null;
	}
	function im(e, t, n) {
		if (t === ``) return null;
		for (; e.nodeType !== 3;) if ((e.nodeType !== 1 || e.nodeName !== `INPUT` || e.type !== `hidden`) && !n || (e = lm(e.nextSibling), e === null)) return null;
		return e;
	}
	function am(e, t) {
		for (; e.nodeType !== 8;) if ((e.nodeType !== 1 || e.nodeName !== `INPUT` || e.type !== `hidden`) && !t || (e = lm(e.nextSibling), e === null)) return null;
		return e;
	}
	function om(e) {
		return e.data === `$?` || e.data === `$~`;
	}
	function sm(e) {
		return e.data === `$!` || e.data === `$?` && e.ownerDocument.readyState !== `loading`;
	}
	function cm(e, t) {
		var n = e.ownerDocument;
		if (e.data === `$~`) e._reactRetry = t;
		else if (e.data !== `$?` || n.readyState !== `loading`) t();
		else {
			var r = function() {
				t(), n.removeEventListener(`DOMContentLoaded`, r);
			};
			n.addEventListener(`DOMContentLoaded`, r), e._reactRetry = r;
		}
	}
	function lm(e) {
		for (; e != null; e = e.nextSibling) {
			var t = e.nodeType;
			if (t === 1 || t === 3) break;
			if (t === 8) {
				if (t = e.data, t === `$` || t === `$!` || t === `$?` || t === `$~` || t === `&` || t === `F!` || t === `F`) break;
				if (t === `/$` || t === `/&`) return null;
			}
		}
		return e;
	}
	var um = null;
	function dm(e) {
		e = e.nextSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === `/$` || n === `/&`) {
					if (t === 0) return lm(e.nextSibling);
					t--;
				} else n !== `$` && n !== `$!` && n !== `$?` && n !== `$~` && n !== `&` || t++;
			}
			e = e.nextSibling;
		}
		return null;
	}
	function fm(e) {
		e = e.previousSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === `$` || n === `$!` || n === `$?` || n === `$~` || n === `&`) {
					if (t === 0) return e;
					t--;
				} else n !== `/$` && n !== `/&` || t++;
			}
			e = e.previousSibling;
		}
		return null;
	}
	function pm(e, t) {
		function n() {
			r = !0;
		}
		if (e.ownerDocument.activeElement === e) return !0;
		var r = !1;
		try {
			e.ownerDocument.addEventListener(`focus`, n, !0), (e.focus || HTMLElement.prototype.focus).call(e, t);
		} finally {
			e.ownerDocument.removeEventListener(`focus`, n, !0);
		}
		return r;
	}
	function mm(e) {
		yp(function() {
			yp(function(t) {
				return e(t);
			});
		});
	}
	function hm(e, t, n) {
		switch (t = lp(n), e) {
			case `html`:
				if (e = t.documentElement, !e) throw Error(s(452));
				return e;
			case `head`:
				if (e = t.head, !e) throw Error(s(453));
				return e;
			case `body`:
				if (e = t.body, !e) throw Error(s(454));
				return e;
			default: throw Error(s(451));
		}
	}
	function gm(e, t, n) {
		for (var r in n) {
			var i = n[r];
			n.hasOwnProperty(r) && i != null && ep(e, t, r, null, rp, i);
		}
		n.dangerouslySetInnerHTML != null && (e.textContent = ``), e.onclick === yn && (e.onclick = null), Mt(e);
	}
	function _m(e) {
		for (var t = e.attributes; t.length;) e.removeAttributeNode(t[0]);
		Mt(e);
	}
	var vm = /* @__PURE__ */ new Map(), ym = /* @__PURE__ */ new Set();
	function bm(e) {
		if (typeof e.getRootNode == `function`) {
			var t = e.getRootNode();
			if (t.nodeType === 9 || t.nodeType === 11) return t;
		}
		return e.nodeType === 9 ? e : e.ownerDocument;
	}
	var xm = I.d;
	I.d = {
		f: Sm,
		r: Cm,
		D: Em,
		C: Dm,
		L: Om,
		m: km,
		X: jm,
		S: Am,
		M: Mm
	};
	function Sm() {
		var e = xm.f(), t = Ld();
		return e || t;
	}
	function Cm(e) {
		var t = Pt(e);
		t !== null && t.tag === 5 && t.type === `form` ? Xs(t) : xm.r(e);
	}
	var wm = typeof document > `u` ? null : document;
	function Tm(e, t, n) {
		var r = wm;
		if (r && typeof t == `string` && t) {
			var i = rn(t);
			i = `link[rel="` + e + `"][href="` + i + `"]`, typeof n == `string` && (i += `[crossorigin="` + n + `"]`), ym.has(i) || (ym.add(i), e = {
				rel: e,
				crossOrigin: n,
				href: t
			}, r.querySelector(i) === null && (t = r.createElement(`link`), np(t, `link`, e), Lt(t), r.head.appendChild(t)));
		}
	}
	function Em(e) {
		xm.D(e), Tm(`dns-prefetch`, e, null);
	}
	function Dm(e, t) {
		xm.C(e, t), Tm(`preconnect`, e, t);
	}
	function Om(e, t, n) {
		xm.L(e, t, n);
		var r = wm;
		if (r && e && t) {
			var i = `link[rel="preload"][as="` + rn(t) + `"]`;
			t === `image` && n && n.imageSrcSet ? (i += `[imagesrcset="` + rn(n.imageSrcSet) + `"]`, typeof n.imageSizes == `string` && (i += `[imagesizes="` + rn(n.imageSizes) + `"]`)) : i += `[href="` + rn(e) + `"]`;
			var a = i;
			switch (t) {
				case `style`:
					a = Pm(e);
					break;
				case `script`: a = Rm(e);
			}
			if (!(vm.has(a) || (e = D({
				rel: `preload`,
				href: t === `image` && n && n.imageSrcSet ? void 0 : e,
				as: t
			}, n), vm.set(a, e), r.querySelector(i) !== null || t === `style` && r.querySelector(Fm(a)) || t === `script` && r.querySelector(zm(a))))) {
				var o = r.createElement(`link`);
				np(o, `link`, e), t === `style` && (o[jt] = !0, o.onload = o.onerror = function() {
					Rt(o);
				}), Lt(o), r.head.appendChild(o);
			}
		}
	}
	function km(e, t) {
		xm.m(e, t);
		var n = wm;
		if (n && e) {
			var r = t && typeof t.as == `string` ? t.as : `script`, i = `link[rel="modulepreload"][as="` + rn(r) + `"][href="` + rn(e) + `"]`, a = i;
			switch (r) {
				case `audioworklet`:
				case `paintworklet`:
				case `serviceworker`:
				case `sharedworker`:
				case `worker`:
				case `script`: a = Rm(e);
			}
			if (!vm.has(a) && (e = D({
				rel: `modulepreload`,
				href: e
			}, t), vm.set(a, e), n.querySelector(i) === null)) {
				switch (r) {
					case `audioworklet`:
					case `paintworklet`:
					case `serviceworker`:
					case `sharedworker`:
					case `worker`:
					case `script`: if (n.querySelector(zm(a))) return;
				}
				r = n.createElement(`link`), np(r, `link`, e), Lt(r), n.head.appendChild(r);
			}
		}
	}
	function Am(e, t, n) {
		xm.S(e, t, n);
		var r = wm;
		if (r && e) {
			var i = It(r).hoistableStyles, a = Pm(e);
			t ||= `default`;
			var o = i.get(a);
			if (!o) {
				var s = {
					loading: 0,
					preload: null
				};
				if (o = r.querySelector(Fm(a))) s.loading = 5;
				else {
					e = D({
						rel: `stylesheet`,
						href: e,
						"data-precedence": t
					}, n), (n = vm.get(a)) && Hm(e, n);
					var c = o = r.createElement(`link`);
					Lt(c), np(c, `link`, e), c._p = new Promise(function(e, t) {
						c.onload = e, c.onerror = t;
					}), c.addEventListener(`load`, function() {
						s.loading |= 1;
					}), c.addEventListener(`error`, function() {
						s.loading |= 2;
					}), s.loading |= 4, Vm(o, t, r);
				}
				o = {
					type: `stylesheet`,
					instance: o,
					count: 1,
					state: s
				}, i.set(a, o);
			}
		}
	}
	function jm(e, t) {
		xm.X(e, t);
		var n = wm;
		if (n && e) {
			var r = It(n).hoistableScripts, i = Rm(e), a = r.get(i);
			a || (a = n.querySelector(zm(i)), a || (e = D({
				src: e,
				async: !0
			}, t), (t = vm.get(i)) && Um(e, t), a = n.createElement(`script`), Lt(a), np(a, `link`, e), n.head.appendChild(a)), a = {
				type: `script`,
				instance: a,
				count: 1,
				state: null
			}, r.set(i, a));
		}
	}
	function Mm(e, t) {
		xm.M(e, t);
		var n = wm;
		if (n && e) {
			var r = It(n).hoistableScripts, i = Rm(e), a = r.get(i);
			a || (a = n.querySelector(zm(i)), a || (e = D({
				src: e,
				async: !0,
				type: `module`
			}, t), (t = vm.get(i)) && Um(e, t), a = n.createElement(`script`), Lt(a), np(a, `link`, e), n.head.appendChild(a)), a = {
				type: `script`,
				instance: a,
				count: 1,
				state: null
			}, r.set(i, a));
		}
	}
	function Nm(e, t, n, r) {
		var i = (i = we.current) ? bm(i) : null;
		if (!i) throw Error(s(446));
		switch (e) {
			case `meta`:
			case `title`: return null;
			case `style`: return typeof n.precedence == `string` && typeof n.href == `string` ? (n = Pm(n.href), t = It(i).hoistableStyles, r = t.get(n), r || (r = {
				type: `style`,
				instance: null,
				count: 0,
				state: null
			}, t.set(n, r)), r) : {
				type: `void`,
				instance: null,
				count: 0,
				state: null
			};
			case `link`:
				if (n.rel === `stylesheet` && typeof n.href == `string` && typeof n.precedence == `string`) {
					e = Pm(n.href);
					var a = It(i).hoistableStyles, o = a.get(e);
					if (o || (i = i.ownerDocument || i, o = {
						type: `stylesheet`,
						instance: null,
						count: 0,
						state: {
							loading: 0,
							preload: null
						}
					}, a.set(e, o), (a = i.querySelector(Fm(e))) ? a._p || (o.instance = a, o.state.loading = 5) : (a = vm.get(e), a || (a = {
						rel: `preload`,
						as: `style`,
						href: n.href,
						crossOrigin: n.crossOrigin,
						integrity: n.integrity,
						media: n.media,
						hrefLang: n.hrefLang,
						referrerPolicy: n.referrerPolicy
					}, vm.set(e, a)), Lm(i, e, a, o.state))), t && r === null) throw Error(s(528, ``));
					return o;
				}
				if (t && r !== null) throw Error(s(529, ``));
				return null;
			case `script`: return t = n.async, n = n.src, typeof n == `string` && t && typeof t != `function` && typeof t != `symbol` ? (n = Rm(n), t = It(i).hoistableScripts, r = t.get(n), r || (r = {
				type: `script`,
				instance: null,
				count: 0,
				state: null
			}, t.set(n, r)), r) : {
				type: `void`,
				instance: null,
				count: 0,
				state: null
			};
			default: throw Error(s(444, e));
		}
	}
	function Pm(e) {
		return `href="` + rn(e) + `"`;
	}
	function Fm(e) {
		return `link[rel="stylesheet"][` + e + `]`;
	}
	function Im(e) {
		return D({}, e, {
			"data-precedence": e.precedence,
			precedence: null
		});
	}
	function Lm(e, t, n, r) {
		if (t = e.querySelector(`link[rel="preload"][as="style"][` + t + `]`)) {
			if (!0 !== t[jt]) {
				r.loading = 1;
				return;
			}
		} else t = e.createElement(`link`), t[jt] = !0, t.onload = t.onerror = Rt.bind(null, t), np(t, `link`, n), Lt(t), e.head.appendChild(t);
		r.preload = t, t.addEventListener(`load`, function() {
			return r.loading |= 1;
		}), t.addEventListener(`error`, function() {
			return r.loading |= 2;
		});
	}
	function Rm(e) {
		return `[src="` + rn(e) + `"]`;
	}
	function zm(e) {
		return `script[async]` + e;
	}
	function Bm(e, t, n) {
		if (t.count++, t.instance === null) switch (t.type) {
			case `style`:
				var r = e.querySelector(`style[data-href~="` + rn(n.href) + `"]`);
				if (r) return t.instance = r, Lt(r), r;
				var i = D({}, n, {
					"data-href": n.href,
					"data-precedence": n.precedence,
					href: null,
					precedence: null
				});
				return r = (e.ownerDocument || e).createElement(`style`), Lt(r), np(r, `style`, i), Vm(r, n.precedence, e), t.instance = r;
			case `stylesheet`:
				i = Pm(n.href);
				var a = e.querySelector(Fm(i));
				if (a) return t.state.loading |= 4, t.instance = a, Lt(a), a;
				r = Im(n), (i = vm.get(i)) && Hm(r, i), a = (e.ownerDocument || e).createElement(`link`), Lt(a);
				var o = a;
				return o._p = new Promise(function(e, t) {
					o.onload = e, o.onerror = t;
				}), np(a, `link`, r), t.state.loading |= 4, Vm(a, n.precedence, e), t.instance = a;
			case `script`: return a = Rm(n.src), (i = e.querySelector(zm(a))) ? (t.instance = i, Lt(i), i) : (r = n, (i = vm.get(a)) && (r = D({}, n), Um(r, i)), e = e.ownerDocument || e, i = e.createElement(`script`), Lt(i), np(i, `link`, r), e.head.appendChild(i), t.instance = i);
			case `void`: return null;
			default: throw Error(s(443, t.type));
		}
		else t.type === `stylesheet` && !(t.state.loading & 4) && (r = t.instance, t.state.loading |= 4, Vm(r, n.precedence, e));
		return t.instance;
	}
	function Vm(e, t, n) {
		for (var r = n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`), i = r.length ? r[r.length - 1] : null, a = i, o = 0; o < r.length; o++) {
			var s = r[o];
			if (s.dataset.precedence === t) a = s;
			else if (a !== i) break;
		}
		a ? a.parentNode.insertBefore(e, a.nextSibling) : (t = n.nodeType === 9 ? n.head : n, t.insertBefore(e, t.firstChild));
	}
	function Hm(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.title ??= t.title;
	}
	function Um(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.integrity ??= t.integrity;
	}
	var Wm = null;
	function Gm(e, t, n) {
		if (Wm === null) {
			var r = /* @__PURE__ */ new Map(), i = Wm = /* @__PURE__ */ new Map();
			i.set(n, r);
		} else i = Wm, r = i.get(n), r || (r = /* @__PURE__ */ new Map(), i.set(n, r));
		if (r.has(e)) return r;
		for (r.set(e, null), n = n.getElementsByTagName(e), i = 0; i < n.length; i++) {
			var a = n[i];
			if (!(a[At] || a[Ct] || e === `link` && a.getAttribute(`rel`) === `stylesheet`) && a.namespaceURI !== `http://www.w3.org/2000/svg`) {
				var o = a.getAttribute(t) || ``;
				o = e + o;
				var s = r.get(o);
				s ? s.push(a) : r.set(o, [a]);
			}
		}
		return r;
	}
	function Km(e, t, n) {
		e = e.ownerDocument || e, e.head.insertBefore(n, t === `title` ? e.querySelector(`head > title`) : null);
	}
	function qm(e, t, n) {
		if (n === 1 || t.itemProp != null) return !1;
		switch (e) {
			case `meta`:
			case `title`: return !0;
			case `style`:
				if (typeof t.precedence != `string` || typeof t.href != `string` || t.href === ``) break;
				return !0;
			case `link`:
				if (typeof t.rel != `string` || typeof t.href != `string` || t.href === `` || t.onLoad || t.onError) break;
				return t.rel !== `stylesheet` || (e = t.disabled, typeof t.precedence == `string` && e == null);
			case `script`: if (t.async && typeof t.async != `function` && typeof t.async != `symbol` && !t.onLoad && !t.onError && t.src && typeof t.src == `string`) return !0;
		}
		return !1;
	}
	function Jm(e, t) {
		return e === `img` && t.src != null && t.src !== `` && t.onLoad == null && t.loading !== `lazy`;
	}
	function Ym(e) {
		return !(e.type === `stylesheet` && !(e.state.loading & 3));
	}
	function Xm(e) {
		return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == `number` ? devicePixelRatio : 1) * .25;
	}
	function Zm(e, t) {
		typeof t.decode == `function` && (e.imgCount++, t.complete || (e.imgBytes += Xm(t), e.suspenseyImages.push(t)), e = rh.bind(e), t.decode().then(e, e));
	}
	function Qm(e, t, n, r) {
		if (n.type === `stylesheet` && (typeof r.media != `string` || !1 !== matchMedia(r.media).matches) && !(n.state.loading & 4)) {
			if (n.instance === null) {
				var i = Pm(r.href), a = t.querySelector(Fm(i));
				if (a) {
					t = a._p, typeof t == `object` && t && typeof t.then == `function` && (e.count++, e = nh.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = a, Lt(a);
					return;
				}
				a = t.ownerDocument || t, r = Im(r), (i = vm.get(i)) && Hm(r, i), a = a.createElement(`link`), Lt(a);
				var o = a;
				o._p = new Promise(function(e, t) {
					o.onload = e, o.onerror = t;
				}), np(a, `link`, r), n.instance = a;
			}
			e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && !(n.state.loading & 3) && (e.count++, n = nh.bind(e), t.addEventListener(`load`, n), t.addEventListener(`error`, n));
		}
	}
	var $m = 0;
	function eh(e, t) {
		return e.stylesheets && e.count === 0 && ah(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
			var r = setTimeout(function() {
				if (e.stylesheets && ah(e, e.stylesheets), e.unsuspend) {
					var t = e.unsuspend;
					e.unsuspend = null, t();
				}
			}, 6e4 + t);
			0 < e.imgBytes && $m === 0 && ($m = 62500 * op());
			var i = setTimeout(function() {
				if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && ah(e, e.stylesheets), e.unsuspend)) {
					var t = e.unsuspend;
					e.unsuspend = null, t();
				}
			}, (e.imgBytes > $m ? 50 : 800) + t);
			return e.unsuspend = n, function() {
				e.unsuspend = null, clearTimeout(r), clearTimeout(i);
			};
		} : null;
	}
	function th(e) {
		if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
			if (e.stylesheets) ah(e, e.stylesheets);
			else if (e.unsuspend) {
				var t = e.unsuspend;
				e.unsuspend = null, t();
			}
		}
	}
	function nh() {
		this.count--, th(this);
	}
	function rh() {
		this.imgCount--, th(this);
	}
	var ih = null;
	function ah(e, t) {
		e.stylesheets = null, e.unsuspend !== null && (e.count++, ih = /* @__PURE__ */ new Map(), t.forEach(oh, e), ih = null, nh.call(e));
	}
	function oh(e, t) {
		if (!(t.state.loading & 4)) {
			var n = ih.get(e);
			if (n) var r = n.get(null);
			else {
				n = /* @__PURE__ */ new Map(), ih.set(e, n);
				for (var i = e.querySelectorAll(`link[data-precedence],style[data-precedence]`), a = 0; a < i.length; a++) {
					var o = i[a];
					(o.nodeName === `LINK` || o.getAttribute(`media`) !== `not all`) && (n.set(o.dataset.precedence, o), r = o);
				}
				r && n.set(null, r);
			}
			i = t.instance, o = i.getAttribute(`data-precedence`), a = n.get(o) || r, a === r && n.set(null, i), n.set(o, i), this.count++, r = nh.bind(this), i.addEventListener(`load`, r), i.addEventListener(`error`, r), a ? a.parentNode.insertBefore(i, a.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(i, e.firstChild)), t.state.loading |= 4;
		}
	}
	var sh = {
		$$typeof: N,
		Provider: null,
		Consumer: null,
		_currentValue: ge,
		_currentValue2: ge,
		_threadCount: 0
	};
	function ch(e, t, n, r, i, a, o, s, c) {
		this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = ft(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = ft(0), this.hiddenUpdates = ft(null), this.identifierPrefix = r, this.onUncaughtError = i, this.onCaughtError = a, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
	}
	function lh(e, t, n, r, i, a, o, s, c, l, u, d) {
		return e = new ch(e, t, n, o, c, l, u, d, s), t = 1, !0 === a && (t |= 24), a = Mi(3, null, null, t), e.current = a, a.stateNode = e, t = Da(), t.refCount++, e.pooledCache = t, t.refCount++, a.memoizedState = {
			element: r,
			isDehydrated: n,
			cache: t
		}, lo(a), e;
	}
	function uh(e) {
		return e ? e = Ai : Ai;
	}
	function dh(e, t, n, r, i, a) {
		i = uh(i), r.context === null ? r.context = i : r.pendingContext = i, r = fo(t), r.payload = { element: n }, a = a === void 0 ? null : a, a !== null && (r.callback = a), n = po(e, r, t), n !== null && (Md(n, e, t), mo(n, e, t));
	}
	function fh(e, t) {
		if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
			var n = e.retryLane;
			e.retryLane = n !== 0 && n < t ? n : t;
		}
	}
	function ph(e, t) {
		fh(e, t), (e = e.alternate) && fh(e, t);
	}
	function mh(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = Di(e, 67108864);
			t !== null && Md(t, e, 67108864), ph(e, 67108864);
		}
	}
	function hh(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = kd();
			t = vt(t);
			var n = Di(e, t);
			n !== null && Md(n, e, t), ph(e, t);
		}
	}
	var gh = !0;
	function _h(e, t, n, r) {
		var i = F.T;
		F.T = null;
		var a = I.p;
		try {
			I.p = 2, yh(e, t, n, r);
		} finally {
			I.p = a, F.T = i;
		}
	}
	function vh(e, t, n, r) {
		var i = F.T;
		F.T = null;
		var a = I.p;
		try {
			I.p = 8, yh(e, t, n, r);
		} finally {
			I.p = a, F.T = i;
		}
	}
	function yh(e, t, n, r) {
		if (gh) {
			var i = bh(r);
			if (i === null) Gf(e, t, r, xh, n), Mh(e, r);
			else if (Ph(i, e, t, n, r)) r.stopPropagation();
			else if (Mh(e, r), t & 4 && -1 < jh.indexOf(e)) {
				for (; i !== null;) {
					var a = Pt(i);
					if (a !== null) switch (a.tag) {
						case 3:
							if (a = a.stateNode, a.current.memoizedState.isDehydrated) {
								var o = ot(a.pendingLanes);
								if (o !== 0) {
									var s = a;
									for (s.pendingLanes |= 2, s.entangledLanes |= 2; o;) {
										var c = 1 << 31 - $e(o);
										s.entanglements[1] |= c, o &= ~c;
									}
									Tf(a), !(X & 6) && (md = He() + 500, Ef(0, !1));
								}
							}
							break;
						case 31:
						case 13: s = Di(a, 2), s !== null && Md(s, a, 2), Ld(), ph(a, 2);
					}
					if (a = bh(r), a === null && Gf(e, t, r, xh, n), a === i) break;
					i = a;
				}
				i !== null && r.stopPropagation();
			} else Gf(e, t, r, null, n);
		}
	}
	function bh(e) {
		return e = xn(e), Sh(e);
	}
	var xh = null;
	function Sh(e) {
		if (xh = null, e = Nt(e), e !== null) {
			var t = l(e);
			if (t === null) e = null;
			else {
				var n = t.tag;
				if (n === 13) {
					if (e = u(t), e !== null) return e;
					e = null;
				} else if (n === 31) {
					if (e = d(t), e !== null) return e;
					e = null;
				} else if (n === 3) {
					if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
					e = null;
				} else t !== e && (e = null);
			}
		}
		return xh = e, null;
	}
	function Ch(e) {
		switch (e) {
			case `beforetoggle`:
			case `cancel`:
			case `click`:
			case `close`:
			case `contextmenu`:
			case `copy`:
			case `cut`:
			case `auxclick`:
			case `dblclick`:
			case `dragend`:
			case `dragstart`:
			case `drop`:
			case `focusin`:
			case `focusout`:
			case `input`:
			case `invalid`:
			case `keydown`:
			case `keypress`:
			case `keyup`:
			case `mousedown`:
			case `mouseup`:
			case `paste`:
			case `pause`:
			case `play`:
			case `pointercancel`:
			case `pointerdown`:
			case `pointerup`:
			case `ratechange`:
			case `reset`:
			case `seeked`:
			case `submit`:
			case `toggle`:
			case `touchcancel`:
			case `touchend`:
			case `touchstart`:
			case `volumechange`:
			case `change`:
			case `selectionchange`:
			case `textInput`:
			case `compositionstart`:
			case `compositionend`:
			case `compositionupdate`:
			case `beforeblur`:
			case `afterblur`:
			case `beforeinput`:
			case `blur`:
			case `fullscreenchange`:
			case `fullscreenerror`:
			case `focus`:
			case `hashchange`:
			case `popstate`:
			case `select`:
			case `selectstart`: return 2;
			case `drag`:
			case `dragenter`:
			case `dragexit`:
			case `dragleave`:
			case `dragover`:
			case `mousemove`:
			case `mouseout`:
			case `mouseover`:
			case `pointermove`:
			case `pointerout`:
			case `pointerover`:
			case `resize`:
			case `scroll`:
			case `touchmove`:
			case `wheel`:
			case `mouseenter`:
			case `mouseleave`:
			case `pointerenter`:
			case `pointerleave`: return 8;
			case `message`: switch (Ue()) {
				case We: return 2;
				case Ge: return 8;
				case Ke:
				case qe: return 32;
				case Je: return 268435456;
				default: return 32;
			}
			default: return 32;
		}
	}
	var wh = !1, Th = null, Eh = null, Dh = null, Oh = /* @__PURE__ */ new Map(), kh = /* @__PURE__ */ new Map(), Ah = [], jh = `mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);
	function Mh(e, t) {
		switch (e) {
			case `focusin`:
			case `focusout`:
				Th = null;
				break;
			case `dragenter`:
			case `dragleave`:
				Eh = null;
				break;
			case `mouseover`:
			case `mouseout`:
				Dh = null;
				break;
			case `pointerover`:
			case `pointerout`:
				Oh.delete(t.pointerId);
				break;
			case `gotpointercapture`:
			case `lostpointercapture`: kh.delete(t.pointerId);
		}
	}
	function Nh(e, t, n, r, i, a) {
		return e === null || e.nativeEvent !== a ? (e = {
			blockedOn: t,
			domEventName: n,
			eventSystemFlags: r,
			nativeEvent: a,
			targetContainers: [i]
		}, t !== null && (t = Pt(t), t !== null && mh(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
	}
	function Ph(e, t, n, r, i) {
		switch (t) {
			case `focusin`: return Th = Nh(Th, e, t, n, r, i), !0;
			case `dragenter`: return Eh = Nh(Eh, e, t, n, r, i), !0;
			case `mouseover`: return Dh = Nh(Dh, e, t, n, r, i), !0;
			case `pointerover`:
				var a = i.pointerId;
				return Oh.set(a, Nh(Oh.get(a) || null, e, t, n, r, i)), !0;
			case `gotpointercapture`: return a = i.pointerId, kh.set(a, Nh(kh.get(a) || null, e, t, n, r, i)), !0;
		}
		return !1;
	}
	function Fh(e) {
		var t = Nt(e.target);
		if (t !== null) {
			var n = l(t);
			if (n !== null) {
				if (t = n.tag, t === 13) {
					if (t = u(n), t !== null) {
						e.blockedOn = t, xt(e.priority, function() {
							hh(n);
						});
						return;
					}
				} else if (t === 31) {
					if (t = d(n), t !== null) {
						e.blockedOn = t, xt(e.priority, function() {
							hh(n);
						});
						return;
					}
				} else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
					e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
					return;
				}
			}
		}
		e.blockedOn = null;
	}
	function Ih(e) {
		if (e.blockedOn !== null) return !1;
		for (var t = e.targetContainers; 0 < t.length;) {
			var n = bh(e.nativeEvent);
			if (n === null) {
				n = e.nativeEvent;
				var r = new n.constructor(n.type, n);
				bn = r, n.target.dispatchEvent(r), bn = null;
			} else return t = Pt(n), t !== null && mh(t), e.blockedOn = n, !1;
			t.shift();
		}
		return !0;
	}
	function Lh(e, t, n) {
		Ih(e) && n.delete(t);
	}
	function Rh() {
		wh = !1, Th !== null && Ih(Th) && (Th = null), Eh !== null && Ih(Eh) && (Eh = null), Dh !== null && Ih(Dh) && (Dh = null), Oh.forEach(Lh), kh.forEach(Lh);
	}
	function zh(e, n) {
		e.blockedOn === n && (e.blockedOn = null, wh || (wh = !0, t.unstable_scheduleCallback(t.unstable_NormalPriority, Rh)));
	}
	var Bh = null;
	function Vh(e) {
		Bh !== e && (Bh = e, t.unstable_scheduleCallback(t.unstable_NormalPriority, function() {
			Bh === e && (Bh = null);
			for (var t = 0; t < e.length; t += 3) {
				var n = e[t], r = e[t + 1], i = e[t + 2];
				if (typeof r != `function`) {
					if (Sh(r || n) === null) continue;
					break;
				}
				var a = Pt(n);
				a !== null && (e.splice(t, 3), t -= 3, Js(a, {
					pending: !0,
					data: i,
					method: n.method,
					action: r
				}, r, i));
			}
		}));
	}
	function Hh(e) {
		function t(t) {
			return zh(t, e);
		}
		Th !== null && zh(Th, e), Eh !== null && zh(Eh, e), Dh !== null && zh(Dh, e), Oh.forEach(t), kh.forEach(t);
		for (var n = 0; n < Ah.length; n++) {
			var r = Ah[n];
			r.blockedOn === e && (r.blockedOn = null);
		}
		for (; 0 < Ah.length && (n = Ah[0], n.blockedOn === null);) Fh(n), n.blockedOn === null && Ah.shift();
		if (n = (e.ownerDocument || e).$$reactFormReplay, n != null) for (r = 0; r < n.length; r += 3) {
			var i = n[r], a = n[r + 1], o = i[wt] || null;
			if (typeof a == `function`) o || Vh(n);
			else if (o) {
				var s = null;
				if (a && a.hasAttribute(`formAction`)) {
					if (i = a, o = a[wt] || null) s = o.formAction;
					else if (Sh(i) !== null) continue;
				} else s = o.action;
				typeof s == `function` ? n[r + 1] = s : (n.splice(r, 3), r -= 3), Vh(n);
			}
		}
	}
	function Uh() {
		function e(e) {
			e.canIntercept && e.info === `react-transition` && e.intercept({
				handler: function() {
					return new Promise(function(e) {
						return i = e;
					});
				},
				focusReset: `manual`,
				scroll: `manual`
			});
		}
		function t() {
			i !== null && (i(), i = null), r || setTimeout(n, 20);
		}
		function n() {
			if (!r && !navigation.transition) {
				var e = navigation.currentEntry;
				e && e.url != null && navigation.navigate(e.url, {
					state: e.getState(),
					info: `react-transition`,
					history: `replace`
				});
			}
		}
		if (typeof navigation == `object`) {
			var r = !1, i = null;
			return navigation.addEventListener(`navigate`, e), navigation.addEventListener(`navigatesuccess`, t), navigation.addEventListener(`navigateerror`, t), setTimeout(n, 100), function() {
				r = !0, navigation.removeEventListener(`navigate`, e), navigation.removeEventListener(`navigatesuccess`, t), navigation.removeEventListener(`navigateerror`, t), i !== null && (i(), i = null);
			};
		}
	}
	function Wh(e) {
		this._internalRoot = e;
	}
	Gh.prototype.render = Wh.prototype.render = function(e) {
		var t = this._internalRoot;
		if (t === null) throw Error(s(409));
		dh(t.current, kd(), e, t, null, null);
	}, Gh.prototype.unmount = Wh.prototype.unmount = function() {
		var e = this._internalRoot;
		if (e !== null) {
			this._internalRoot = null;
			var t = e.containerInfo;
			dh(e.current, 2, null, e, null, null), Ld(), t[Tt] = null;
		}
	};
	function Gh(e) {
		this._internalRoot = e;
	}
	Gh.prototype.unstable_scheduleHydration = function(e) {
		if (e) {
			var t = bt();
			e = {
				blockedOn: null,
				target: e,
				priority: t
			};
			for (var n = 0; n < Ah.length && t !== 0 && t < Ah[n].priority; n++);
			Ah.splice(n, 0, e), n === 0 && Fh(e);
		}
	};
	var Kh = r.version;
	if (Kh !== `19.3.1`) throw Error(s(527, Kh, `19.3.1`));
	I.findDOMNode = function(e) {
		var t = e._reactInternals;
		if (t === void 0) throw typeof e.render == `function` ? Error(s(188)) : (e = Object.keys(e).join(`,`), Error(s(268, e)));
		return e = p(t), e = e === null ? null : m(e), e = e === null ? null : e.stateNode;
	};
	var qh = {
		bundleType: 0,
		version: `19.3.1`,
		rendererPackageName: `react-dom`,
		currentDispatcherRef: F,
		reconcilerVersion: `19.3.1`
	};
	if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < `u`) {
		var Jh = __REACT_DEVTOOLS_GLOBAL_HOOK__;
		if (!Jh.isDisabled && Jh.supportsFiber) try {
			Ze = Jh.inject(qh), L = Jh;
		} catch {}
	}
	e.createRoot = function(e, t) {
		if (!c(e)) throw Error(s(299));
		var n = !1, r = ``, i = _c, a = vc, o = yc;
		return t != null && (!0 === t.unstable_strictMode && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onUncaughtError !== void 0 && (i = t.onUncaughtError), t.onCaughtError !== void 0 && (a = t.onCaughtError), t.onRecoverableError !== void 0 && (o = t.onRecoverableError)), t = lh(e, 1, !1, null, null, n, r, null, i, a, o, Uh), e[Tt] = t.current, Uf(e), new Wh(t);
	};
}));
var c = e(((e, t) => {
	function n() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < `u` && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == `function`) try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = s();
}))();
var l = i();
var u = () => {
	window.va || (window.va = function(...e) {
		window.vaq || (window.vaq = []), window.vaq.push(e);
	});
};
var d = `@vercel/analytics`;
var f = `2.0.1`;
function p() {
	return typeof window < `u`;
}
function m() {
	return `production`;
}
function h(e = `auto`) {
	e === `auto` ? window.vam = m() : window.vam = e;
}
function g() {
	return (p() ? window.vam : m()) || `production`;
}
function _() {
	return g() === `development`;
}
function v(e) {
	return e.scriptSrc ? b(e.scriptSrc) : _() ? `https://va.vercel-scripts.com/v1/script.debug.js` : e.basePath ? b(`${e.basePath}/insights/script.js`) : `/_vercel/insights/script.js`;
}
function y(e, t) {
	let n = e;
	if (t) try {
		n = {
			...JSON.parse(t)?.analytics,
			...e
		};
	} catch {}
	h(n.mode);
	let r = {
		sdkn: d + (n.framework ? `/${n.framework}` : ``),
		sdkv: f
	};
	return n.disableAutoTrack && (r.disableAutoTrack = `1`), n.viewEndpoint && (r.viewEndpoint = b(n.viewEndpoint)), n.eventEndpoint && (r.eventEndpoint = b(n.eventEndpoint)), n.sessionEndpoint && (r.sessionEndpoint = b(n.sessionEndpoint)), _() && n.debug === !1 && (r.debug = `false`), n.dsn && (r.dsn = n.dsn), n.endpoint ? r.endpoint = n.endpoint : n.basePath && (r.endpoint = b(`${n.basePath}/insights`)), {
		beforeSend: n.beforeSend,
		src: v(n),
		dataset: r
	};
}
function b(e) {
	return e.startsWith(`http://`) || e.startsWith(`https://`) || e.startsWith(`/`) ? e : `/${e}`;
}
function x(e = { debug: !0 }, t) {
	var n;
	if (!p()) return;
	let { beforeSend: r, src: i, dataset: a } = y(e, t);
	if (u(), r && ((n = window.va) == null || n.call(window, `beforeSend`, r)), document.head.querySelector(`script[src*="${i}"]`)) return;
	let o = document.createElement(`script`);
	o.src = i;
	for (let [e, t] of Object.entries(a)) o.dataset[e] = t;
	o.defer = !0, o.onerror = () => {
		let e = _() ? `Please check if any ad blockers are enabled and try again.` : `Be sure to enable Web Analytics for your project and deploy again. See https://vercel.com/docs/analytics/quickstart for more information.`;
		console.log(`[Vercel Web Analytics] Failed to load script from ${i}. ${e}`);
	}, document.head.appendChild(o);
}
function S({ route: e, path: t }) {
	var n;
	(n = window.va) == null || n.call(window, `pageview`, {
		route: e,
		path: t
	});
}
function C() {
	if (typeof process < `u`) return {}.REACT_APP_VERCEL_OBSERVABILITY_BASEPATH;
}
function w() {
	if (typeof process < `u`) return {}.REACT_APP_VERCEL_OBSERVABILITY_CLIENT_CONFIG;
}
function T(e) {
	return (0, l.useEffect)(() => {
		var t;
		e.beforeSend && ((t = window.va) == null || t.call(window, `beforeSend`, e.beforeSend));
	}, [e.beforeSend]), (0, l.useEffect)(() => {
		x({
			framework: e.framework || `react`,
			basePath: e.basePath ?? C(),
			...e.route !== void 0 && { disableAutoTrack: !0 },
			...e
		}, e.configString ?? w());
	}, []), (0, l.useEffect)(() => {
		e.route && e.path && S({
			route: e.route,
			path: e.path
		});
	}, [e.route, e.path]), null;
}
function E(e) {
	if (e === void 0) throw ReferenceError(`this hasn't been initialised - super() hasn't been called`);
	return e;
}
function D(e, t) {
	e.prototype = Object.create(t.prototype), e.prototype.constructor = e, e.__proto__ = t;
}
var ee = {
	autoSleep: 120,
	force3D: `auto`,
	nullTargetWarn: 1,
	units: { lineHeight: `` }
};
var O = {
	duration: .5,
	overwrite: !1,
	delay: 0
};
var te;
var k;
var A;
var j = 1e8;
var M = 1 / j;
var N = Math.PI * 2;
var ne = N / 4;
var P = 0;
var re = Math.sqrt;
var ie = Math.cos;
var ae = Math.sin;
var oe = function(e) {
	return typeof e == `string`;
};
var se = function(e) {
	return typeof e == `function`;
};
var ce = function(e) {
	return typeof e == `number`;
};
var le = function(e) {
	return e === void 0;
};
var ue = function(e) {
	return typeof e == `object`;
};
var de = function(e) {
	return e !== !1;
};
var fe = function() {
	return typeof window < `u`;
};
var pe = function(e) {
	return se(e) || oe(e);
};
var me = typeof ArrayBuffer == `function` && ArrayBuffer.isView || function() {};
var he = Array.isArray;
var F = /random\([^)]+\)/g;
var I = /,\s*/g;
var ge = /(?:-?\.?\d|\.)+/gi;
var _e = /[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g;
var ve = /[-+=.]*\d+[.e-]*\d*[a-z%]*/g;
var ye = /[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi;
var be = /[+-]=-?[.\d]+/;
var xe = /[^,'"\[\]\s]+/gi;
var Se = /^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i;
var Ce;
var we;
var Te;
var Ee;
var De = {};
var Oe = {};
var ke;
var Ae = function(e) {
	return (Oe = st(e, De)) && Tr;
};
var je = function(e, t) {
	return console.warn(`Invalid property`, e, `set to`, t, `Missing plugin? gsap.registerPlugin()`);
};
var Me = function(e, t) {
	return !t && console.warn(e);
};
var Ne = function(e, t) {
	return e && (De[e] = t) && Oe && (Oe[e] = t) || De;
};
var Pe = function() {
	return 0;
};
var Fe = {
	suppressEvents: !0,
	isStart: !0,
	kill: !1
};
var Ie = {
	suppressEvents: !0,
	kill: !1
};
var Le = { suppressEvents: !0 };
var Re = {};
var ze = [];
var Be = {};
var Ve;
var He = {};
var Ue = {};
var We = 30;
var Ge = [];
var Ke = ``;
var qe = function(e) {
	var t = e[0], n, r;
	if (ue(t) || se(t) || (e = [e]), !(n = (t._gsap || {}).harness)) {
		for (r = Ge.length; r-- && !Ge[r].targetTest(t););
		n = Ge[r];
	}
	for (r = e.length; r--;) e[r] && (e[r]._gsap || (e[r]._gsap = new Fn(e[r], n))) || e.splice(r, 1);
	return e;
};
var Je = function(e) {
	return e._gsap || qe(Wt(e))[0]._gsap;
};
var Ye = function(e, t, n) {
	return (n = e[t]) && se(n) ? e[t]() : le(n) && e.getAttribute && e.getAttribute(t) || n;
};
var Xe = function(e, t) {
	return (e = e.split(`,`)).forEach(t) || e;
};
var Ze = function(e) {
	return Math.round(e * 1e5) / 1e5 || 0;
};
var L = function(e) {
	return Math.round(e * 1e7) / 1e7 || 0;
};
var Qe = function(e, t) {
	var n = t.charAt(0), r = parseFloat(t.substr(2));
	return e = parseFloat(e), n === `+` ? e + r : n === `-` ? e - r : n === `*` ? e * r : e / r;
};
var $e = function(e, t) {
	for (var n = t.length, r = 0; e.indexOf(t[r]) < 0 && ++r < n;);
	return r < n;
};
var et = function() {
	var e = ze.length, t = ze.slice(0), n, r;
	for (Be = {}, ze.length = 0, n = 0; n < e; n++) r = t[n], r && r._lazy && (r.render(r._lazy[0], r._lazy[1], !0)._lazy = 0);
};
var tt = function(e) {
	return !!(e._initted || e._startAt || e.add);
};
var nt = function(e, t, n, r) {
	ze.length && !k && et(), e.render(t, n, r || !!(k && t < 0 && tt(e))), ze.length && !k && et();
};
var rt = function(e) {
	var t = parseFloat(e);
	return (t || t === 0) && (e + ``).match(xe).length < 2 ? t : oe(e) ? e.trim() : e;
};
var it = function(e) {
	return e;
};
var at = function(e, t) {
	for (var n in t) n in e || (e[n] = t[n]);
	return e;
};
var ot = function(e) {
	return function(t, n) {
		for (var r in n) r in t || r === `duration` && e || r === `ease` || (t[r] = n[r]);
	};
};
var st = function(e, t) {
	for (var n in t) e[n] = t[n];
	return e;
};
var ct = function e(t, n) {
	for (var r in n) r !== `__proto__` && r !== `constructor` && r !== `prototype` && (t[r] = ue(n[r]) ? e(t[r] || (t[r] = {}), n[r]) : n[r]);
	return t;
};
var lt = function(e, t) {
	var n = {}, r;
	for (r in e) r in t || (n[r] = e[r]);
	return n;
};
var ut = function(e) {
	var t = e.parent || Ce, n = e.keyframes ? ot(he(e.keyframes)) : at;
	if (de(e.inherit)) for (; t;) n(e, t.vars.defaults), t = t.parent || t._dp;
	return e;
};
var dt = function(e, t) {
	for (var n = e.length, r = n === t.length; r && n-- && e[n] === t[n];);
	return n < 0;
};
var ft = function(e, t, n, r, i) {
	n === void 0 && (n = `_first`), r === void 0 && (r = `_last`);
	var a = e[r], o;
	if (i) for (o = t[i]; a && a[i] > o;) a = a._prev;
	return a ? (t._next = a._next, a._next = t) : (t._next = e[n], e[n] = t), t._next ? t._next._prev = t : e[r] = t, t._prev = a, t.parent = t._dp = e, t;
};
var pt = function(e, t, n, r) {
	n === void 0 && (n = `_first`), r === void 0 && (r = `_last`);
	var i = t._prev, a = t._next;
	i ? i._next = a : e[n] === t && (e[n] = a), a ? a._prev = i : e[r] === t && (e[r] = i), t._next = t._prev = t.parent = null;
};
var mt = function(e, t) {
	e.parent && (!t || e.parent.autoRemoveChildren) && e.parent.remove && e.parent.remove(e), e._act = 0;
};
var ht = function(e, t) {
	if (e && (!t || t._end > e._dur || t._start < 0)) for (var n = e; n;) n._dirty = 1, n = n.parent;
	return e;
};
var gt = function(e) {
	for (var t = e.parent; t && t.parent;) t._dirty = 1, t.totalDuration(), t = t.parent;
	return e;
};
var _t = function(e, t, n, r) {
	return e._startAt && (k ? e._startAt.revert(Ie) : e.vars.immediateRender && !e.vars.autoRevert || e._startAt.render(t, !0, r));
};
var vt = function e(t) {
	return !t || t._ts && e(t.parent);
};
var yt = function(e) {
	return e._repeat ? bt(e._tTime, e = e.duration() + e._rDelay) * e : 0;
};
var bt = function(e, t) {
	var n = Math.floor(e = L(e / t));
	return e && n === e ? n - 1 : n;
};
var xt = function(e, t) {
	return (e - t._start) * t._ts + (t._ts >= 0 ? 0 : t._dirty ? t.totalDuration() : t._tDur);
};
var St = function(e) {
	return e._end = L(e._start + (e._tDur / Math.abs(e._ts || e._rts || M) || 0));
};
var Ct = function(e, t) {
	var n = e._dp;
	return n && n.smoothChildTiming && e._ts && (e._start = L(n._time - (e._ts > 0 ? t / e._ts : ((e._dirty ? e.totalDuration() : e._tDur) - t) / -e._ts)), St(e), n._dirty || ht(n, e)), e;
};
var wt = function(e, t) {
	var n;
	if ((t._time || !t._dur && t._initted || t._start < e._time && (t._dur || !t.add)) && (n = xt(e.rawTime(), t), (!t._dur || Rt(0, t.totalDuration(), n) - t._tTime > M) && t.render(n, !0)), ht(e, t)._dp && e._initted && e._time >= e._dur && e._ts) {
		if (e._dur < e.duration()) for (n = e; n._dp;) n.rawTime() >= 0 && n.totalTime(n._tTime), n = n._dp;
		e._zTime = -M;
	}
};
var Tt = function(e, t, n, r) {
	return t.parent && mt(t), t._start = L((ce(n) ? n : !n && kt(t) && (!e._last || e._last._start >= e._time) ? e._last ? e._last._start : e._time : n || e !== Ce ? Ft(e, n, t) : e._time) + t._delay), t._end = L(t._start + (t.totalDuration() / Math.abs(t.timeScale()) || 0)), ft(e, t, `_first`, `_last`, e._sort ? `_start` : 0), kt(t) || (e._recent = t), r || wt(e, t), e._ts < 0 && Ct(e, e._tTime), e;
};
var Et = function(e, t) {
	return (De.ScrollTrigger || je(`scrollTrigger`, t)) && De.ScrollTrigger.create(t, e);
};
var Dt = function(e, t, n, r, i) {
	if (Wn(e, t, i), !e._initted) return 1;
	if (!n && e._pt && !k && (e._dur && e.vars.lazy !== !1 || !e._dur && e.vars.lazy) && Ve !== Sn.frame) return ze.push(e), e._lazy = [i, r], 1;
};
var Ot = function e(t) {
	var n = t.parent;
	return n && n._ts && n._initted && !n._lock && (n.rawTime() < 0 || e(n));
};
var kt = function(e) {
	var t = e.data;
	return t === `isFromStart` || t === `isStart`;
};
var At = function(e, t, n, r) {
	var i = e.ratio, a = t < 0 || !t && (!e._start && Ot(e) && (e._initted || !kt(e)) || (e._ts < 0 || e._dp._ts < 0) && !kt(e)) ? 0 : 1, o = e._rDelay, s = 0, c, l, u;
	if (o && e._repeat && (s = Rt(0, e._tDur, t), l = bt(s, o), e._yoyo && l & 1 && (a = 1 - a), l !== bt(e._tTime, o) && (i = 1 - a, e.vars.repeatRefresh && e._initted && e.invalidate())), a !== i || k || r || e._zTime === M || !t && e._zTime) {
		if (!e._initted && Dt(e, t, r, n, s)) return;
		for (u = e._zTime, e._zTime = t || (n ? M : 0), n ||= t && !u, e.ratio = a, e._from && (a = 1 - a), e._time = 0, e._tTime = s, c = e._pt; c;) c.r(a, c.d), c = c._next;
		t < 0 && _t(e, t, n, !0), e._onUpdate && !n && sn(e, `onUpdate`), s && e._repeat && !n && e.parent && sn(e, `onRepeat`), (t >= e._tDur || t < 0) && e.ratio === a && (a && mt(e, 1), !n && !k && (sn(e, a ? `onComplete` : `onReverseComplete`, !0), e._prom && e._prom()));
	} else e._zTime ||= t;
};
var jt = function(e, t, n) {
	var r;
	if (n > t) for (r = e._first; r && r._start <= n;) {
		if (r.data === `isPause` && r._start > t) return r;
		r = r._next;
	}
	else for (r = e._last; r && r._start >= n;) {
		if (r.data === `isPause` && r._start < t) return r;
		r = r._prev;
	}
};
var Mt = function(e, t, n, r) {
	var i = e._repeat, a = L(t) || 0, o = e._tTime / e._tDur;
	return o && !r && (e._time *= a / e._dur), e._dur = a, e._tDur = i ? i < 0 ? 1e10 : L(a * (i + 1) + e._rDelay * i) : a, o > 0 && !r && Ct(e, e._tTime = e._tDur * o), e.parent && St(e), n || ht(e.parent, e), e;
};
var Nt = function(e) {
	return e instanceof Ln ? ht(e) : Mt(e, e._dur);
};
var Pt = {
	_start: 0,
	endTime: Pe,
	totalDuration: Pe
};
var Ft = function e(t, n, r) {
	var i = t.labels, a = t._recent || Pt, o = t.duration() >= j ? a.endTime(!1) : t._dur, s, c, l;
	return oe(n) && (isNaN(n) || n in i) ? (c = n.charAt(0), l = n.substr(-1) === `%`, s = n.indexOf(`=`), c === `<` || c === `>` ? (s >= 0 && (n = n.replace(/=/, ``)), (c === `<` ? a._start : a.endTime(a._repeat >= 0)) + (parseFloat(n.substr(1)) || 0) * (l ? (s < 0 ? a : r).totalDuration() / 100 : 1)) : s < 0 ? (n in i || (i[n] = o), i[n]) : (c = parseFloat(n.charAt(s - 1) + n.substr(s + 1)), l && r && (c = c / 100 * (he(r) ? r[0] : r).totalDuration()), s > 1 ? e(t, n.substr(0, s - 1), r) + c : o + c)) : n == null ? o : +n;
};
var It = function(e, t, n) {
	var r = ce(t[1]), i = (r ? 2 : 1) + (e < 2 ? 0 : 1), a = t[i], o, s;
	if (r && (a.duration = t[1]), a.parent = n, e) {
		for (o = a, s = n; s && !(`immediateRender` in o);) o = s.vars.defaults || {}, s = de(s.vars.inherit) && s.parent;
		a.immediateRender = de(o.immediateRender), e < 2 ? a.runBackwards = 1 : a.startAt = t[i - 1];
	}
	return new Zn(t[0], a, t[i + 1]);
};
var Lt = function(e, t) {
	return e || e === 0 ? t(e) : t;
};
var Rt = function(e, t, n) {
	return n < e ? e : n > t ? t : n;
};
var zt = function(e, t) {
	return !oe(e) || !(t = Se.exec(e)) ? `` : t[1];
};
var Bt = function(e, t, n) {
	return Lt(n, function(n) {
		return Rt(e, t, n);
	});
};
var Vt = [].slice;
var Ht = function(e, t) {
	return e && ue(e) && `length` in e && (!t && !e.length || e.length - 1 in e && ue(e[0])) && !e.nodeType && e !== we;
};
var Ut = function(e, t, n) {
	return n === void 0 && (n = []), e.forEach(function(e) {
		var r;
		return oe(e) && !t || Ht(e, 1) ? (r = n).push.apply(r, Wt(e)) : n.push(e);
	}) || n;
};
var Wt = function(e, t, n) {
	return A && !t && A.selector ? A.selector(e) : oe(e) && !n && (Te || !Cn()) ? Vt.call((t || Ee).querySelectorAll(e), 0) : he(e) ? Ut(e, n) : Ht(e) ? Vt.call(e, 0) : e ? [e] : [];
};
var Gt = function(e) {
	return e = Wt(e)[0] || Me(`Invalid scope`) || {}, function(t) {
		var n = e.current || e.nativeElement || e;
		return Wt(t, n.querySelectorAll ? n : n === e ? Me(`Invalid scope`) || Ee.createElement(`div`) : e);
	};
};
var Kt = function(e) {
	return e.sort(function() {
		return .5 - Math.random();
	});
};
var R = function(e) {
	if (se(e)) return e;
	var t = ue(e) ? e : { each: e }, n = An(t.ease), r = t.from || 0, i = parseFloat(t.base) || 0, a = {}, o = r > 0 && r < 1, s = isNaN(r) || o, c = t.axis, l = r, u = r;
	return oe(r) ? l = u = {
		center: .5,
		edges: .5,
		end: 1
	}[r] || 0 : !o && s && (l = r[0], u = r[1]), function(e, o, d) {
		var f = (d || t).length, p = a[f], m, h, g, _, v, y, b, x, S;
		if (!p) {
			if (S = t.grid === `auto` ? 0 : (t.grid || [1, j])[1], !S) {
				for (b = -j; b < (b = d[S++].getBoundingClientRect().left) && S < f;);
				S < f && S--;
			}
			for (p = a[f] = [], m = s ? Math.min(S, f) * l - .5 : r % S, h = S === j ? 0 : s ? f * u / S - .5 : r / S | 0, b = 0, x = j, y = 0; y < f; y++) g = y % S - m, _ = h - (y / S | 0), p[y] = v = c ? Math.abs(c === `y` ? _ : g) : re(g * g + _ * _), v > b && (b = v), v < x && (x = v);
			r === `random` && Kt(p), p.max = b - x, p.min = x, p.v = f = (parseFloat(t.amount) || parseFloat(t.each) * (S > f ? f - 1 : c ? c === `y` ? f / S : S : Math.max(S, f / S)) || 0) * (r === `edges` ? -1 : 1), p.b = f < 0 ? i - f : i, p.u = zt(t.amount || t.each) || 0, n = n && f < 0 ? kn(n) : n;
		}
		return f = (p[e] - p.min) / p.max || 0, L(p.b + (n ? n(f) : f) * p.v) + p.u;
	};
};
var qt = function(e) {
	var t = 10 ** ((e + ``).split(`.`)[1] || ``).length;
	return function(n) {
		var r = L(Math.round(parseFloat(n) / e) * e * t);
		return (r - r % 1) / t + (ce(n) ? 0 : zt(n));
	};
};
var Jt = function(e, t) {
	var n = he(e), r, i;
	return !n && ue(e) && (r = n = e.radius || j, e.values ? (e = Wt(e.values), (i = !ce(e[0])) && (r *= r)) : e = qt(e.increment)), Lt(t, n ? se(e) ? function(t) {
		return i = e(t), Math.abs(i - t) <= r ? i : t;
	} : function(t) {
		for (var n = parseFloat(i ? t.x : t), a = parseFloat(i ? t.y : 0), o = j, s = 0, c = e.length, l, u; c--;) i ? (l = e[c].x - n, u = e[c].y - a, l = l * l + u * u) : l = Math.abs(e[c] - n), l < o && (o = l, s = c);
		return s = !r || o <= r ? e[s] : t, i || s === t || ce(t) ? s : s + zt(t);
	} : qt(e));
};
var Yt = function(e, t, n, r) {
	return Lt(he(e) ? !t : n === !0 ? !!(n = 0) : !r, function() {
		return he(e) ? e[~~(Math.random() * e.length)] : (n ||= 1e-5) && (r = n < 1 ? 10 ** ((n + ``).length - 2) : 1) && Math.floor(Math.round((e - n / 2 + Math.random() * (t - e + n * .99)) / n) * n * r) / r;
	});
};
var Xt = function() {
	var e = [...arguments];
	return function(t) {
		return e.reduce(function(e, t) {
			return t(e);
		}, t);
	};
};
var Zt = function(e, t) {
	return function(n) {
		return e(parseFloat(n)) + (t || zt(n));
	};
};
var Qt = function(e, t, n) {
	return rn(e, t, 0, 1, n);
};
var $t = function(e, t, n) {
	return Lt(n, function(n) {
		return e[~~t(n)];
	});
};
var en = function e(t, n, r) {
	var i = n - t;
	return he(t) ? $t(t, e(0, t.length), n) : Lt(r, function(e) {
		return (i + (e - t) % i) % i + t;
	});
};
var tn = function e(t, n, r) {
	var i = n - t, a = i * 2;
	return he(t) ? $t(t, e(0, t.length - 1), n) : Lt(r, function(e) {
		return e = (a + (e - t) % a) % a || 0, t + (e > i ? a - e : e);
	});
};
var nn = function(e) {
	return e.replace(F, function(e) {
		var t = e.indexOf(`[`) + 1, n = e.substring(t || 7, t ? e.indexOf(`]`) : e.length - 1).split(I);
		return Yt(t ? n : +n[0], t ? 0 : +n[1], +n[2] || 1e-5);
	});
};
var rn = function(e, t, n, r, i) {
	var a = t - e, o = r - n;
	return Lt(i, function(t) {
		return n + ((t - e) / a * o || 0);
	});
};
var an = function e(t, n, r, i) {
	var a = isNaN(t + n) ? 0 : function(e) {
		return (1 - e) * t + e * n;
	};
	if (!a) {
		var o = oe(t), s = {}, c, l, u, d, f;
		if (r === !0 && (i = 1) && (r = null), o) t = { p: t }, n = { p: n };
		else if (he(t) && !he(n)) {
			for (u = [], d = t.length, f = d - 2, l = 1; l < d; l++) u.push(e(t[l - 1], t[l]));
			d--, a = function(e) {
				e *= d;
				var t = Math.min(f, ~~e);
				return u[t](e - t);
			}, r = n;
		} else i || (t = st(he(t) ? [] : {}, t));
		if (!u) {
			for (c in n) zn.call(s, t, c, `get`, n[c]);
			a = function(e) {
				return or(e, s) || (o ? t.p : t);
			};
		}
	}
	return Lt(r, a);
};
var on = function(e, t, n) {
	var r = e.labels, i = j, a, o, s;
	for (a in r) o = r[a] - t, o < 0 == !!n && o && i > (o = Math.abs(o)) && (s = a, i = o);
	return s;
};
var sn = function(e, t, n) {
	var r = e.vars, i = r[t], a = A, o = e._ctx, s, c, l;
	if (i) return s = r[t + `Params`], c = r.callbackScope || e, n && ze.length && et(), o && (A = o), l = s ? i.apply(c, s) : i.call(c), A = a, l;
};
var cn = function(e) {
	return mt(e), e.scrollTrigger && e.scrollTrigger.kill(!!k), e.progress() < 1 && sn(e, `onInterrupt`), e;
};
var ln;
var un = [];
var dn = function(e) {
	if (e) {
		if (e = !e.name && e.default || e, fe() || e.headless) {
			var t = e.name, n = se(e), r = t && !n && e.init ? function() {
				this._props = [];
			} : e, i = {
				init: Pe,
				render: or,
				add: zn,
				kill: cr,
				modifier: sr,
				rawVars: 0
			}, a = {
				targetTest: 0,
				get: 0,
				getSetter: nr,
				aliases: {},
				register: 0
			};
			if (Cn(), e !== r) {
				if (He[t]) return;
				at(r, at(lt(e, i), a)), st(r.prototype, st(i, lt(e, a))), He[r.prop = t] = r, e.targetTest && (Ge.push(r), Re[t] = 1), t = (t === `css` ? `CSS` : t.charAt(0).toUpperCase() + t.substr(1)) + `Plugin`;
			}
			Ne(t, r), e.register && e.register(Tr, r, dr);
		} else un.push(e);
	}
};
var fn = 255;
var pn = {
	aqua: [
		0,
		fn,
		fn
	],
	lime: [
		0,
		fn,
		0
	],
	silver: [
		192,
		192,
		192
	],
	black: [
		0,
		0,
		0
	],
	maroon: [
		128,
		0,
		0
	],
	teal: [
		0,
		128,
		128
	],
	blue: [
		0,
		0,
		fn
	],
	navy: [
		0,
		0,
		128
	],
	white: [
		fn,
		fn,
		fn
	],
	olive: [
		128,
		128,
		0
	],
	yellow: [
		fn,
		fn,
		0
	],
	orange: [
		fn,
		165,
		0
	],
	gray: [
		128,
		128,
		128
	],
	purple: [
		128,
		0,
		128
	],
	green: [
		0,
		128,
		0
	],
	red: [
		fn,
		0,
		0
	],
	pink: [
		fn,
		192,
		203
	],
	cyan: [
		0,
		fn,
		fn
	],
	transparent: [
		fn,
		fn,
		fn,
		0
	]
};
var mn = function(e, t, n) {
	return e += e < 0 ? 1 : e > 1 ? -1 : 0, (e * 6 < 1 ? t + (n - t) * e * 6 : e < .5 ? n : e * 3 < 2 ? t + (n - t) * (2 / 3 - e) * 6 : t) * fn + .5 | 0;
};
var hn = function(e, t, n) {
	var r = e ? ce(e) ? [
		e >> 16,
		e >> 8 & fn,
		e & fn
	] : 0 : pn.black, i, a, o, s, c, l, u, d, f, p;
	if (!r) {
		if (e.substr(-1) === `,` && (e = e.substr(0, e.length - 1)), pn[e]) r = pn[e];
		else if (e.charAt(0) === `#`) {
			if (e.length < 6 && (i = e.charAt(1), a = e.charAt(2), o = e.charAt(3), e = `#` + i + i + a + a + o + o + (e.length === 5 ? e.charAt(4) + e.charAt(4) : ``)), e.length === 9) return r = parseInt(e.substr(1, 6), 16), [
				r >> 16,
				r >> 8 & fn,
				r & fn,
				parseInt(e.substr(7), 16) / 255
			];
			e = parseInt(e.substr(1), 16), r = [
				e >> 16,
				e >> 8 & fn,
				e & fn
			];
		} else if (e.substr(0, 3) === `hsl`) {
			if (r = p = e.match(ge), !t) s = r[0] % 360 / 360, c = r[1] / 100, l = r[2] / 100, a = l <= .5 ? l * (c + 1) : l + c - l * c, i = l * 2 - a, r.length > 3 && (r[3] *= 1), r[0] = mn(s + 1 / 3, i, a), r[1] = mn(s, i, a), r[2] = mn(s - 1 / 3, i, a);
			else if (~e.indexOf(`=`)) return r = e.match(_e), n && r.length < 4 && (r[3] = 1), r;
		} else r = e.match(ge) || pn.transparent;
		r = r.map(Number);
	}
	return t && !p && (i = r[0] / fn, a = r[1] / fn, o = r[2] / fn, u = Math.max(i, a, o), d = Math.min(i, a, o), l = (u + d) / 2, u === d ? s = c = 0 : (f = u - d, c = l > .5 ? f / (2 - u - d) : f / (u + d), s = u === i ? (a - o) / f + (a < o ? 6 : 0) : u === a ? (o - i) / f + 2 : (i - a) / f + 4, s *= 60), r[0] = ~~(s + .5), r[1] = ~~(c * 100 + .5), r[2] = ~~(l * 100 + .5)), n && r.length < 4 && (r[3] = 1), r;
};
var gn = function(e) {
	var t = [], n = [], r = -1;
	return e.split(vn).forEach(function(e) {
		var i = e.match(ve) || [];
		t.push.apply(t, i), n.push(r += i.length + 1);
	}), t.c = n, t;
};
var _n = function(e, t, n) {
	var r = ``, i = (e + r).match(vn), a = t ? `hsla(` : `rgba(`, o = 0, s, c, l, u;
	if (!i) return e;
	if (i = i.map(function(e) {
		return (e = hn(e, t, 1)) && a + (t ? e[0] + `,` + e[1] + `%,` + e[2] + `%,` + e[3] : e.join(`,`)) + `)`;
	}), n && (l = gn(e), s = n.c, s.join(r) !== l.c.join(r))) for (c = e.replace(vn, `1`).split(ve), u = c.length - 1; o < u; o++) r += c[o] + (~s.indexOf(o) ? i.shift() || a + `0,0,0,0)` : (l.length ? l : i.length ? i : n).shift());
	if (!c) for (c = e.split(vn), u = c.length - 1; o < u; o++) r += c[o] + i[o];
	return r + c[u];
};
var vn = function() {
	var e = `(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b`, t;
	for (t in pn) e += `|` + t + `\\b`;
	return RegExp(e + `)`, `gi`);
}();
var yn = /hsl[a]?\(/;
var bn = function(e) {
	var t = e.join(` `), n;
	if (vn.lastIndex = 0, vn.test(t)) return n = yn.test(t), e[1] = _n(e[1], n), e[0] = _n(e[0], n, gn(e[1])), !0;
};
var xn;
var Sn = function() {
	var e = Date.now, t = 500, n = 33, r = e(), i = r, a = 1e3 / 240, o = a, s = [], c, l, u, d, f, p, m = function u(m) {
		var h = e() - i, g = m === !0, _, v, y, b;
		if ((h > t || h < 0) && (r += h - n), i += h, y = i - r, _ = y - o, (_ > 0 || g) && (b = ++d.frame, f = y - d.time * 1e3, d.time = y /= 1e3, o += _ + (_ >= a ? 0 : a - _), v = 1), g || (c = l(u)), v) for (p = 0; p < s.length; p++) s[p](y, f, b, m);
	};
	return d = {
		time: 0,
		frame: 0,
		tick: function() {
			m(!0);
		},
		deltaRatio: function(e) {
			return f / (1e3 / (e || 60));
		},
		wake: function() {
			ke && (!Te && fe() && (we = Te = window, Ee = we.document || {}, De.gsap = Tr, (we.gsapVersions || (we.gsapVersions = [])).push(Tr.version), Ae(Oe || we.GreenSockGlobals || !we.gsap && we || {}), un.forEach(dn)), u = typeof requestAnimationFrame < `u` && requestAnimationFrame, c && d.sleep(), l = u || function(e) {
				return setTimeout(e, o - d.time * 1e3 + 1 | 0);
			}, xn = 1, m(2));
		},
		sleep: function() {
			(u ? cancelAnimationFrame : clearTimeout)(c), xn = 0, l = Pe;
		},
		lagSmoothing: function(e, r) {
			t = e || 1 / 0, n = Math.min(r || 33, t);
		},
		fps: function(e) {
			a = 1e3 / (e || 240), o = d.time * 1e3 + a;
		},
		add: function(e, t, n) {
			var r = t ? function(t, n, i, a) {
				e(t, n, i, a), d.remove(r);
			} : e;
			return d.remove(e), s[n ? `unshift` : `push`](r), Cn(), r;
		},
		remove: function(e, t) {
			~(t = s.indexOf(e)) && s.splice(t, 1) && p >= t && p--;
		},
		_listeners: s
	};
}();
var Cn = function() {
	return !xn && Sn.wake();
};
var z = {};
var wn = /^[\d.\-M][\d.\-,\s]/;
var Tn = /["']/g;
var En = function(e) {
	for (var t = {}, n = e.substr(1, e.length - 3).split(`:`), r = n[0], i = 1, a = n.length, o, s, c; i < a; i++) s = n[i], o = i === a - 1 ? s.length : s.lastIndexOf(`,`), c = s.substr(0, o), t[r] = isNaN(c) ? c.replace(Tn, ``).trim() : +c, r = s.substr(o + 1).trim();
	return t;
};
var Dn = function(e) {
	var t = e.indexOf(`(`) + 1, n = e.indexOf(`)`), r = e.indexOf(`(`, t);
	return e.substring(t, ~r && r < n ? e.indexOf(`)`, n + 1) : n);
};
var On = function(e) {
	var t = (e + ``).split(`(`), n = z[t[0]];
	return n && t.length > 1 && n.config ? n.config.apply(null, ~e.indexOf(`{`) ? [En(t[1])] : Dn(e).split(`,`).map(rt)) : z._CE && wn.test(e) ? z._CE(``, e) : n;
};
var kn = function(e) {
	return function(t) {
		return 1 - e(1 - t);
	};
};
var An = function(e, t) {
	return e && (se(e) ? e : z[e] || On(e)) || t;
};
var jn = function(e, t, n, r) {
	n === void 0 && (n = function(e) {
		return 1 - t(1 - e);
	}), r === void 0 && (r = function(e) {
		return e < .5 ? t(e * 2) / 2 : 1 - t((1 - e) * 2) / 2;
	});
	var i = {
		easeIn: t,
		easeOut: n,
		easeInOut: r
	}, a;
	return Xe(e, function(e) {
		for (var t in z[e] = De[e] = i, z[a = e.toLowerCase()] = n, i) z[a + (t === `easeIn` ? `.in` : t === `easeOut` ? `.out` : `.inOut`)] = z[e + `.` + t] = i[t];
	}), i;
};
var Mn = function(e) {
	return function(t) {
		return t < .5 ? (1 - e(1 - t * 2)) / 2 : .5 + e((t - .5) * 2) / 2;
	};
};
var Nn = function e(t, n, r) {
	var i = n >= 1 ? n : 1, a = (r || (t ? .3 : .45)) / (n < 1 ? n : 1), o = a / N * (Math.asin(1 / i) || 0), s = function(e) {
		return e === 1 ? 1 : i * 2 ** (-10 * e) * ae((e - o) * a) + 1;
	}, c = t === `out` ? s : t === `in` ? function(e) {
		return 1 - s(1 - e);
	} : Mn(s);
	return a = N / a, c.config = function(n, r) {
		return e(t, n, r);
	}, c;
};
var Pn = function e(t, n) {
	n === void 0 && (n = 1.70158);
	var r = function(e) {
		return e ? --e * e * ((n + 1) * e + n) + 1 : 0;
	}, i = t === `out` ? r : t === `in` ? function(e) {
		return 1 - r(1 - e);
	} : Mn(r);
	return i.config = function(n) {
		return e(t, n);
	}, i;
};
Xe(`Linear,Quad,Cubic,Quart,Quint,Strong`, function(e, t) {
	var n = t < 5 ? t + 1 : t;
	jn(e + `,Power` + (n - 1), t ? function(e) {
		return e ** +n;
	} : function(e) {
		return e;
	}, function(e) {
		return 1 - (1 - e) ** n;
	}, function(e) {
		return e < .5 ? (e * 2) ** n / 2 : 1 - ((1 - e) * 2) ** n / 2;
	});
}), z.Linear.easeNone = z.none = z.Linear.easeIn, jn(`Elastic`, Nn(`in`), Nn(`out`), Nn()), (function(e, t) {
	var n = 1 / t, r = 2 * n, i = 2.5 * n, a = function(a) {
		return a < n ? e * a * a : a < r ? e * (a - 1.5 / t) ** 2 + .75 : a < i ? e * (a -= 2.25 / t) * a + .9375 : e * (a - 2.625 / t) ** 2 + .984375;
	};
	jn(`Bounce`, function(e) {
		return 1 - a(1 - e);
	}, a);
})(7.5625, 2.75), jn(`Expo`, function(e) {
	return 2 ** (10 * (e - 1)) * e + e * e * e * e * e * e * (1 - e);
}), jn(`Circ`, function(e) {
	return -(re(1 - e * e) - 1);
}), jn(`Sine`, function(e) {
	return e === 1 ? 1 : -ie(e * ne) + 1;
}), jn(`Back`, Pn(`in`), Pn(`out`), Pn()), z.SteppedEase = z.steps = De.SteppedEase = { config: function(e, t) {
	e === void 0 && (e = 1);
	var n = 1 / e, r = e + +!t, i = +!!t, a = 1 - M;
	return function(e) {
		return ((r * Rt(0, a, e) | 0) + i) * n;
	};
} }, O.ease = z[`quad.out`], Xe(`onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt`, function(e) {
	return Ke += e + `,` + e + `Params,`;
});
var Fn = function(e, t) {
	this.id = P++, e._gsap = this, this.target = e, this.harness = t, this.get = t ? t.get : Ye, this.set = t ? t.getSetter : nr;
};
var In = function() {
	function e(e) {
		this.vars = e, this._delay = +e.delay || 0, (this._repeat = e.repeat === 1 / 0 ? -2 : e.repeat || 0) && (this._rDelay = e.repeatDelay || 0, this._yoyo = !!e.yoyo || !!e.yoyoEase), this._ts = 1, Mt(this, +e.duration, 1, 1), this.data = e.data, A && (this._ctx = A, A.data.push(this)), xn || Sn.wake();
	}
	var t = e.prototype;
	return t.delay = function(e) {
		return e || e === 0 ? (this.parent && this.parent.smoothChildTiming && this.startTime(this._start + e - this._delay), this._delay = e, this) : this._delay;
	}, t.duration = function(e) {
		return arguments.length ? this.totalDuration(this._repeat > 0 ? e + (e + this._rDelay) * this._repeat : e) : this.totalDuration() && this._dur;
	}, t.totalDuration = function(e) {
		return arguments.length ? (this._dirty = 0, Mt(this, this._repeat < 0 ? e : (e - this._repeat * this._rDelay) / (this._repeat + 1))) : this._tDur;
	}, t.totalTime = function(e, t) {
		if (Cn(), !arguments.length) return this._tTime;
		var n = this._dp;
		if (n && n.smoothChildTiming && this._ts) {
			for (Ct(this, e), !n._dp || n.parent || wt(n, this); n && n.parent;) n.parent._time !== n._start + (n._ts >= 0 ? n._tTime / n._ts : (n.totalDuration() - n._tTime) / -n._ts) && n.totalTime(n._tTime, !0), n = n.parent;
			!this.parent && this._dp.autoRemoveChildren && (this._ts > 0 && e < this._tDur || this._ts < 0 && e > 0 || !this._tDur && !e) && Tt(this._dp, this, this._start - this._delay);
		}
		return (this._tTime !== e || !this._dur && !t || this._initted && Math.abs(this._zTime) === M || !this._initted && this._dur && e || !e && !this._initted && (this.add || this._ptLookup)) && (this._ts || (this._pTime = e), nt(this, e, t)), this;
	}, t.time = function(e, t) {
		return arguments.length ? this.totalTime(Math.min(this.totalDuration(), e + yt(this)) % (this._dur + this._rDelay) || (e ? this._dur : 0), t) : this._time;
	}, t.totalProgress = function(e, t) {
		return arguments.length ? this.totalTime(this.totalDuration() * e, t) : this.totalDuration() ? Math.min(1, this._tTime / this._tDur) : this.rawTime() >= 0 && this._initted ? 1 : 0;
	}, t.progress = function(e, t) {
		return arguments.length ? this.totalTime(this.duration() * (this._yoyo && !(this.iteration() & 1) ? 1 - e : e) + yt(this), t) : this.duration() ? Math.min(1, this._time / this._dur) : +(this.rawTime() > 0);
	}, t.iteration = function(e, t) {
		var n = this.duration() + this._rDelay;
		return arguments.length ? this.totalTime(this._time + (e - 1) * n, t) : this._repeat ? bt(this._tTime, n) + 1 : 1;
	}, t.timeScale = function(e, t) {
		if (!arguments.length) return this._rts === -M ? 0 : this._rts;
		if (this._rts === e) return this;
		var n = this.parent && this._ts ? xt(this.parent._time, this) : this._tTime, r = this._rts < 0;
		this._rts = +e || 0, this._ts = this._ps || e === -M ? 0 : this._rts;
		var i = this.totalDuration();
		return (r !== this._rts < 0 || n > 0 && n < i) && this.totalTime(Rt(-Math.abs(this._delay), i, n), t !== !1), St(this), gt(this);
	}, t.paused = function(e) {
		if (!arguments.length) return this._ps;
		if (this._ps !== e) {
			if (this._ps = e, e) this._pTime = this._tTime || Math.max(-this._delay, this.rawTime()), this._ts = this._act = 0;
			else {
				Cn(), this._ts = this._rts;
				var t = this.parent && !this.parent.smoothChildTiming ? this.rawTime() : this._tTime || this._pTime, n = this.progress() === 1 && Math.abs(this._zTime) !== M, r;
				if (n) for (this._tTime -= M, r = this._first; r;) {
					if (!r._dur && r._zTime < 0 && r._ts && r._start <= t + M) {
						n = !1;
						break;
					}
					r = r._next;
				}
				this.totalTime(t, n);
			}
		}
		return this;
	}, t.startTime = function(e) {
		if (arguments.length) {
			this._start = L(e);
			var t = this.parent || this._dp;
			return t && (t._sort || !this.parent) && Tt(t, this, this._start - this._delay), this;
		}
		return this._start;
	}, t.endTime = function(e) {
		return this._start + (de(e) ? this.totalDuration() : this.duration()) / Math.abs(this._ts || 1);
	}, t.rawTime = function(e) {
		var t = this.parent || this._dp;
		return t ? e && (!this._ts || this._repeat && this._time && this.totalProgress() < 1) ? this._tTime % (this._dur + this._rDelay) : this._ts ? xt(t.rawTime(e), this) : this._tTime : this._tTime;
	}, t.revert = function(e) {
		e === void 0 && (e = Le);
		var t = k;
		return k = e, tt(this) && (this.timeline && this.timeline.revert(e), this.totalTime(-.01, e.suppressEvents)), this.data !== `nested` && e.kill !== !1 && this.kill(), k = t, this;
	}, t.globalTime = function(e) {
		for (var t = this, n = arguments.length ? e : t.rawTime(); t;) n = t._start + n / (Math.abs(t._ts) || 1), t = t._dp;
		return !this.parent && this._sat ? this._sat.globalTime(e) : n;
	}, t.repeat = function(e) {
		return arguments.length ? (this._repeat = e === 1 / 0 ? -2 : e, Nt(this)) : this._repeat === -2 ? 1 / 0 : this._repeat;
	}, t.repeatDelay = function(e) {
		if (arguments.length) {
			var t = this._time;
			return this._rDelay = e, Nt(this), t ? this.time(t) : this;
		}
		return this._rDelay;
	}, t.yoyo = function(e) {
		return arguments.length ? (this._yoyo = e, this) : this._yoyo;
	}, t.seek = function(e, t) {
		return this.totalTime(Ft(this, e), de(t));
	}, t.restart = function(e, t) {
		return this.play().totalTime(e ? -this._delay : 0, de(t)), this._dur || (this._zTime = -M), this;
	}, t.play = function(e, t) {
		return e != null && this.seek(e, t), this.reversed(!1).paused(!1);
	}, t.reverse = function(e, t) {
		return e != null && this.seek(e || this.totalDuration(), t), this.reversed(!0).paused(!1);
	}, t.pause = function(e, t) {
		return e != null && this.seek(e, t), this.paused(!0);
	}, t.resume = function() {
		return this.paused(!1);
	}, t.reversed = function(e) {
		return arguments.length ? (!!e !== this.reversed() && this.timeScale(-this._rts || (e ? -M : 0)), this) : this._rts < 0;
	}, t.invalidate = function() {
		return this._initted = this._act = 0, this._zTime = -M, this;
	}, t.isActive = function() {
		var e = this.parent || this._dp, t = this._start, n;
		return !!(!e || this._ts && this._initted && e.isActive() && (n = e.rawTime(!0)) >= t && n < this.endTime(!0) - M);
	}, t.eventCallback = function(e, t, n) {
		var r = this.vars;
		return arguments.length > 1 ? (t ? (r[e] = t, n && (r[e + `Params`] = n), e === `onUpdate` && (this._onUpdate = t)) : delete r[e], this) : r[e];
	}, t.then = function(e) {
		var t = this, n = t._prom;
		return new Promise(function(r) {
			var i = se(e) ? e : it, a = function() {
				var e = t.then;
				t.then = null, n && n(), se(i) && (i = i(t)) && (i.then || i === t) && (t.then = e), r(i), t.then = e;
			};
			t._initted && t.totalProgress() === 1 && t._ts >= 0 || !t._tTime && t._ts < 0 ? a() : t._prom = a;
		});
	}, t.kill = function() {
		cn(this);
	}, e;
}();
at(In.prototype, {
	_time: 0,
	_start: 0,
	_end: 0,
	_tTime: 0,
	_tDur: 0,
	_dirty: 0,
	_repeat: 0,
	_yoyo: !1,
	parent: null,
	_initted: !1,
	_rDelay: 0,
	_ts: 1,
	_dp: 0,
	ratio: 0,
	_zTime: -M,
	_prom: 0,
	_ps: !1,
	_rts: 1
});
var Ln = function(e) {
	D(t, e);
	function t(t, n) {
		var r;
		return t === void 0 && (t = {}), r = e.call(this, t) || this, r.labels = {}, r.smoothChildTiming = !!t.smoothChildTiming, r.autoRemoveChildren = !!t.autoRemoveChildren, r._sort = de(t.sortChildren), Ce && Tt(t.parent || Ce, E(r), n), t.reversed && r.reverse(), t.paused && r.paused(!0), t.scrollTrigger && Et(E(r), t.scrollTrigger), r;
	}
	var n = t.prototype;
	return n.to = function(e, t, n) {
		return It(0, arguments, this), this;
	}, n.from = function(e, t, n) {
		return It(1, arguments, this), this;
	}, n.fromTo = function(e, t, n, r) {
		return It(2, arguments, this), this;
	}, n.set = function(e, t, n) {
		return t.duration = 0, t.parent = this, ut(t).repeatDelay || (t.repeat = 0), t.immediateRender = !!t.immediateRender, new Zn(e, t, Ft(this, n), 1), this;
	}, n.call = function(e, t, n) {
		return Tt(this, Zn.delayedCall(0, e, t), n);
	}, n.staggerTo = function(e, t, n, r, i, a, o) {
		return n.duration = t, n.stagger = n.stagger || r, n.onComplete = a, n.onCompleteParams = o, n.parent = this, new Zn(e, n, Ft(this, i)), this;
	}, n.staggerFrom = function(e, t, n, r, i, a, o) {
		return n.runBackwards = 1, ut(n).immediateRender = de(n.immediateRender), this.staggerTo(e, t, n, r, i, a, o);
	}, n.staggerFromTo = function(e, t, n, r, i, a, o, s) {
		return r.startAt = n, ut(r).immediateRender = de(r.immediateRender), this.staggerTo(e, t, r, i, a, o, s);
	}, n.render = function(e, t, n) {
		var r = this._time, i = this._dirty ? this.totalDuration() : this._tDur, a = this._dur, o = e <= 0 ? 0 : L(e), s = this._zTime < 0 != e < 0 && (this._initted || !a), c, l, u, d, f, p, m, h, g, _, v, y;
		if (this !== Ce && o > i && e >= 0 && (o = i), o !== this._tTime || n || s) {
			if (r !== this._time && a && (o += this._time - r, e += this._time - r), c = o, g = this._start, h = this._ts, p = !h, s && (a || (r = this._zTime), (e || !t) && (this._zTime = e)), this._repeat) {
				if (v = this._yoyo, f = a + this._rDelay, this._repeat < -1 && e < 0) return this.totalTime(f * 100 + e, t, n);
				if (c = L(o % f), o === i ? (d = this._repeat, c = a) : (_ = L(o / f), d = ~~_, d && d === _ && (c = a, d--), c > a && (c = a)), _ = bt(this._tTime, f), !r && this._tTime && _ !== d && this._tTime - _ * f - this._dur <= 0 && (_ = d), v && d & 1 && (c = a - c, y = 1), d !== _ && !this._lock) {
					var b = v && _ & 1, x = b === (v && d & 1);
					if (d < _ && (b = !b), r = b ? 0 : o % a ? a : o, this._lock = 1, this.render(r || (y ? 0 : L(d * f)), t, !a)._lock = 0, this._tTime = o, !t && this.parent && sn(this, `onRepeat`), this.vars.repeatRefresh && !y && (this.invalidate()._lock = 1, _ = d), r && r !== this._time || p !== !this._ts || this.vars.onRepeat && !this.parent && !this._act || (a = this._dur, i = this._tDur, x && (this._lock = 2, r = b ? a : -1e-4, this.render(r, !0), this.vars.repeatRefresh && !y && this.invalidate()), this._lock = 0, !this._ts && !p)) return this;
				}
			}
			if (this._hasPause && !this._forcing && this._lock < 2 && (m = jt(this, L(r), L(c)), m && (o -= c - (c = m._start))), this._tTime = o, this._time = c, this._act = !!h, this._initted || (this._onUpdate = this.vars.onUpdate, this._initted = 1, this._zTime = e, r = 0), !r && o && a && !t && !_ && (sn(this, `onStart`), this._tTime !== o)) return this;
			if (c >= r && e >= 0) for (l = this._first; l;) {
				if (u = l._next, (l._act || c >= l._start) && l._ts && m !== l) {
					if (l.parent !== this) return this.render(e, t, n);
					if (l.render(l._ts > 0 ? (c - l._start) * l._ts : (l._dirty ? l.totalDuration() : l._tDur) + (c - l._start) * l._ts, t, n), c !== this._time || !this._ts && !p) {
						m = 0, u && (o += this._zTime = -M);
						break;
					}
				}
				l = u;
			}
			else {
				l = this._last;
				for (var S = e < 0 ? e : c; l;) {
					if (u = l._prev, (l._act || S <= l._end) && l._ts && m !== l) {
						if (l.parent !== this) return this.render(e, t, n);
						if (l.render(l._ts > 0 ? (S - l._start) * l._ts : (l._dirty ? l.totalDuration() : l._tDur) + (S - l._start) * l._ts, t, n || k && tt(l)), c !== this._time || !this._ts && !p) {
							m = 0, u && (o += this._zTime = S ? -M : M);
							break;
						}
					}
					l = u;
				}
			}
			if (m && !t && (this.pause(), m.render(c >= r ? 0 : -M)._zTime = c >= r ? 1 : -1, this._ts)) return this._start = g, St(this), this.render(e, t, n);
			this._onUpdate && !t && sn(this, `onUpdate`, !0), (o === i && this._tTime >= this.totalDuration() || !o && r) && (g !== this._start && Math.abs(h) === Math.abs(this._ts) || this._lock || ((e || !a) && (o === i && this._ts > 0 || !o && this._ts < 0) && mt(this, 1), t || e < 0 && !r || !o && !r && i || (sn(this, o === i && e >= 0 ? `onComplete` : `onReverseComplete`, !0), this._prom && !(o < i && this.timeScale() > 0) && this._prom())));
		}
		return this;
	}, n.add = function(e, t) {
		var n = this;
		if (ce(t) || (t = Ft(this, t, e)), !(e instanceof In)) {
			if (he(e)) return e.forEach(function(e) {
				return n.add(e, t);
			}), this;
			if (oe(e)) return this.addLabel(e, t);
			if (se(e)) e = Zn.delayedCall(0, e);
			else return this;
		}
		return this === e ? this : Tt(this, e, t);
	}, n.getChildren = function(e, t, n, r) {
		e === void 0 && (e = !0), t === void 0 && (t = !0), n === void 0 && (n = !0), r === void 0 && (r = -j);
		for (var i = [], a = this._first; a;) a._start >= r && (a instanceof Zn ? t && i.push(a) : (n && i.push(a), e && i.push.apply(i, a.getChildren(!0, t, n)))), a = a._next;
		return i;
	}, n.getById = function(e) {
		for (var t = this.getChildren(1, 1, 1), n = t.length; n--;) if (t[n].vars.id === e) return t[n];
	}, n.remove = function(e) {
		return oe(e) ? this.removeLabel(e) : se(e) ? this.killTweensOf(e) : (e.parent === this && pt(this, e), e === this._recent && (this._recent = this._last), ht(this));
	}, n.totalTime = function(t, n) {
		return arguments.length ? (this._forcing = 1, !this._dp && this._ts && (this._start = L(Sn.time - (this._ts > 0 ? t / this._ts : (this.totalDuration() - t) / -this._ts))), e.prototype.totalTime.call(this, t, n), this._forcing = 0, this) : this._tTime;
	}, n.addLabel = function(e, t) {
		return this.labels[e] = Ft(this, t), this;
	}, n.removeLabel = function(e) {
		return delete this.labels[e], this;
	}, n.addPause = function(e, t, n) {
		var r = Zn.delayedCall(0, t || Pe, n);
		return r.data = `isPause`, this._hasPause = 1, Tt(this, r, Ft(this, e));
	}, n.removePause = function(e) {
		var t = this._first;
		for (e = Ft(this, e); t;) t._start === e && t.data === `isPause` && mt(t), t = t._next;
	}, n.killTweensOf = function(e, t, n) {
		for (var r = this.getTweensOf(e, n), i = r.length; i--;) Hn !== r[i] && r[i].kill(e, t);
		return this;
	}, n.getTweensOf = function(e, t) {
		for (var n = [], r = Wt(e), i = this._first, a = ce(t), o; i;) i instanceof Zn ? $e(i._targets, r) && (a ? (!Hn || i._initted && i._ts) && i.globalTime(0) <= t && i.globalTime(i.totalDuration()) > t : !t || i.isActive()) && n.push(i) : (o = i.getTweensOf(r, t)).length && n.push.apply(n, o), i = i._next;
		return n;
	}, n.tweenTo = function(e, t) {
		t ||= {};
		var n = this, r = Ft(n, e), i = t, a = i.startAt, o = i.onStart, s = i.onStartParams, c = i.immediateRender, l, u = Zn.to(n, at({
			ease: t.ease || `none`,
			lazy: !1,
			immediateRender: !1,
			time: r,
			overwrite: `auto`,
			duration: t.duration || Math.abs((r - (a && `time` in a ? a.time : n._time)) / n.timeScale()) || M,
			onStart: function() {
				if (n.pause(), !l) {
					var e = t.duration || Math.abs((r - (a && `time` in a ? a.time : n._time)) / n.timeScale());
					u._dur !== e && Mt(u, e, 0, 1).render(u._time, !0, !0), l = 1;
				}
				o && o.apply(u, s || []);
			}
		}, t));
		return c ? u.render(0) : u;
	}, n.tweenFromTo = function(e, t, n) {
		return this.tweenTo(t, at({ startAt: { time: Ft(this, e) } }, n));
	}, n.recent = function() {
		return this._recent;
	}, n.nextLabel = function(e) {
		return e === void 0 && (e = this._time), on(this, Ft(this, e));
	}, n.previousLabel = function(e) {
		return e === void 0 && (e = this._time), on(this, Ft(this, e), 1);
	}, n.currentLabel = function(e) {
		return arguments.length ? this.seek(e, !0) : this.previousLabel(this._time + M);
	}, n.shiftChildren = function(e, t, n) {
		n === void 0 && (n = 0);
		var r = this._first, i = this.labels, a;
		for (e = L(e); r;) r._start >= n && (r._start += e, r._end += e), r = r._next;
		if (t) for (a in i) i[a] >= n && (i[a] += e);
		return ht(this);
	}, n.invalidate = function(t) {
		var n = this._first;
		for (this._lock = 0; n;) n.invalidate(t), n = n._next;
		return e.prototype.invalidate.call(this, t);
	}, n.clear = function(e) {
		e === void 0 && (e = !0);
		for (var t = this._first, n; t;) n = t._next, this.remove(t), t = n;
		return this._dp && (this._time = this._tTime = this._pTime = 0), e && (this.labels = {}), ht(this);
	}, n.totalDuration = function(e) {
		var t = 0, n = this, r = n._last, i = j, a, o, s;
		if (arguments.length) return n.timeScale((n._repeat < 0 ? n.duration() : n.totalDuration()) / (n.reversed() ? -e : e));
		if (n._dirty) {
			for (s = n.parent; r;) a = r._prev, r._dirty && r.totalDuration(), o = r._start, o > i && n._sort && r._ts && !n._lock ? (n._lock = 1, Tt(n, r, o - r._delay, 1)._lock = 0) : i = o, o < 0 && r._ts && (t -= o, (!s && !n._dp || s && s.smoothChildTiming) && (n._start += L(o / n._ts), n._time -= o, n._tTime -= o), n.shiftChildren(-o, !1, -1 / 0), i = 0), r._end > t && r._ts && (t = r._end), r = a;
			Mt(n, n === Ce && n._time > t ? n._time : t, 1, 1), n._dirty = 0;
		}
		return n._tDur;
	}, t.updateRoot = function(e) {
		if (Ce._ts && (nt(Ce, xt(e, Ce)), Ve = Sn.frame), Sn.frame >= We) {
			We += ee.autoSleep || 120;
			var t = Ce._first;
			if ((!t || !t._ts) && ee.autoSleep && Sn._listeners.length < 2) {
				for (; t && !t._ts;) t = t._next;
				t || Sn.sleep();
			}
		}
	}, t;
}(In);
at(Ln.prototype, {
	_lock: 0,
	_hasPause: 0,
	_forcing: 0
});
var Rn = function(e, t, n, r, i, a, o) {
	var s = new dr(this._pt, e, t, 0, 1, ar, null, i), c = 0, l = 0, u, d, f, p, m, h, g, _;
	for (s.b = n, s.e = r, n += ``, r += ``, (g = ~r.indexOf(`random(`)) && (r = nn(r)), a && (_ = [n, r], a(_, e, t), n = _[0], r = _[1]), d = n.match(ye) || []; u = ye.exec(r);) p = u[0], m = r.substring(c, u.index), f ? f = (f + 1) % 5 : m.substr(-5) === `rgba(` && (f = 1), p !== d[l++] && (h = parseFloat(d[l - 1]) || 0, s._pt = {
		_next: s._pt,
		p: m || l === 1 ? m : `,`,
		s: h,
		c: p.charAt(1) === `=` ? Qe(h, p) - h : parseFloat(p) - h,
		m: f && f < 4 ? Math.round : 0
	}, c = ye.lastIndex);
	return s.c = c < r.length ? r.substring(c, r.length) : ``, s.fp = o, (be.test(r) || g) && (s.e = 0), this._pt = s, s;
};
var zn = function(e, t, n, r, i, a, o, s, c, l) {
	se(r) && (r = r(i || 0, e, a));
	var u = e[t], d = n === `get` ? se(u) ? c ? e[t.indexOf(`set`) || !se(e[`get` + t.substr(3)]) ? t : `get` + t.substr(3)](c) : e[t]() : u : n, f = se(u) ? c ? er : $n : Qn, p;
	if (oe(r) && (~r.indexOf(`random(`) && (r = nn(r)), r.charAt(1) === `=` && (p = Qe(d, r) + (zt(d) || 0), (p || p === 0) && (r = p))), !l || d !== r || Un) return !isNaN(d * r) && r !== `` ? (p = new dr(this._pt, e, t, +d || 0, r - (d || 0), typeof u == `boolean` ? ir : rr, 0, f), c && (p.fp = c), o && p.modifier(o, this, e), this._pt = p) : (!u && !(t in e) && je(t, r), Rn.call(this, e, t, d, r, f, s || ee.stringFilter, c));
};
var Bn = function(e, t, n, r, i) {
	if (se(e) && (e = Jn(e, i, t, n, r)), !ue(e) || e.style && e.nodeType || he(e) || me(e)) return oe(e) ? Jn(e, i, t, n, r) : e;
	var a = {}, o;
	for (o in e) a[o] = Jn(e[o], i, t, n, r);
	return a;
};
var Vn = function(e, t, n, r, i, a) {
	var o, s, c, l;
	if (He[e] && (o = new He[e]()).init(i, o.rawVars ? t[e] : Bn(t[e], r, i, a, n), n, r, a) !== !1 && (n._pt = s = new dr(n._pt, i, e, 0, 1, o.render, o, 0, o.priority), n !== ln)) for (c = n._ptLookup[n._targets.indexOf(i)], l = o._props.length; l--;) c[o._props[l]] = s;
	return o;
};
var Hn;
var Un;
var Wn = function e(t, n, r) {
	var i = t.vars, a = i.ease, o = i.startAt, s = i.immediateRender, c = i.lazy, l = i.onUpdate, u = i.runBackwards, d = i.yoyoEase, f = i.keyframes, p = i.autoRevert, m = t._dur, h = t._startAt, g = t._targets, _ = t.parent, v = _ && _.data === `nested` ? _.vars.targets : g, y = t._overwrite === `auto` && !te, b = t.timeline, x = i.easeReverse || d, S, C, w, T, E, D, ee, A, N, ne, P, re, ie;
	if (!b || f && a || (a = `none`), t._ease = An(a, O.ease), t._rEase = x && (An(x) || t._ease), t._from = !b && !!i.runBackwards, t._from && (t.ratio = 1), !b || f && !i.stagger) {
		if (A = g[0] ? Je(g[0]).harness : 0, re = A && i[A.prop], S = lt(i, Re), h && (h._zTime < 0 && h.progress(1), n < 0 && u && s && !p ? h.render(-1, !0) : h.revert(u && m ? Ie : Fe), h._lazy = 0), o) {
			if (mt(t._startAt = Zn.set(g, at({
				data: `isStart`,
				overwrite: !1,
				parent: _,
				immediateRender: !0,
				lazy: !h && de(c),
				startAt: null,
				delay: 0,
				onUpdate: l && function() {
					return sn(t, `onUpdate`);
				},
				stagger: 0
			}, o))), t._startAt._dp = 0, t._startAt._sat = t, n < 0 && (k || !s && !p) && t._startAt.revert(Ie), s && m && n <= 0 && r <= 0) {
				n && (t._zTime = n);
				return;
			}
		} else if (u && m && !h) {
			if (n && (s = !1), w = at({
				overwrite: !1,
				data: `isFromStart`,
				lazy: s && !h && de(c),
				immediateRender: s,
				stagger: 0,
				parent: _
			}, S), re && (w[A.prop] = re), mt(t._startAt = Zn.set(g, w)), t._startAt._dp = 0, t._startAt._sat = t, n < 0 && (k ? t._startAt.revert(Ie) : t._startAt.render(-1, !0)), t._zTime = n, !s) e(t._startAt, M, M);
			else if (!n) return;
		}
		for (t._pt = t._ptCache = 0, c = m && de(c) || c && !m, C = 0; C < g.length; C++) {
			if (E = g[C], ee = E._gsap || qe(g)[C]._gsap, t._ptLookup[C] = ne = {}, Be[ee.id] && ze.length && et(), P = v === g ? C : v.indexOf(E), A && (N = new A()).init(E, re || S, t, P, v) !== !1 && (t._pt = T = new dr(t._pt, E, N.name, 0, 1, N.render, N, 0, N.priority), N._props.forEach(function(e) {
				ne[e] = T;
			}), N.priority && (D = 1)), !A || re) for (w in S) He[w] && (N = Vn(w, S, t, P, E, v)) ? N.priority && (D = 1) : ne[w] = T = zn.call(t, E, w, `get`, S[w], P, v, 0, i.stringFilter);
			t._op && t._op[C] && t.kill(E, t._op[C]), y && t._pt && (Hn = t, Ce.killTweensOf(E, ne, t.globalTime(n)), ie = !t.parent, Hn = 0), t._pt && c && (Be[ee.id] = 1);
		}
		D && ur(t), t._onInit && t._onInit(t);
	}
	t._onUpdate = l, t._initted = (!t._op || t._pt) && !ie, f && n <= 0 && b.render(j, !0, !0);
};
var Gn = function(e, t, n, r, i, a, o, s) {
	var c = (e._pt && e._ptCache || (e._ptCache = {}))[t], l, u, d, f;
	if (!c) for (c = e._ptCache[t] = [], d = e._ptLookup, f = e._targets.length; f--;) {
		if (l = d[f][t], l && l.d && l.d._pt) for (l = l.d._pt; l && l.p !== t && l.fp !== t;) l = l._next;
		if (!l) return Un = 1, e.vars[t] = `+=0`, Wn(e, o), Un = 0, s ? Me(t + ` not eligible for reset. Try splitting into individual properties`) : 1;
		c.push(l);
	}
	for (f = c.length; f--;) u = c[f], l = u._pt || u, l.s = (r || r === 0) && !i ? r : l.s + (r || 0) + a * l.c, l.c = n - l.s, u.e && (u.e = Ze(n) + zt(u.e)), u.b && (u.b = l.s + zt(u.b));
};
var Kn = function(e, t) {
	var n = e[0] ? Je(e[0]).harness : 0, r = n && n.aliases, i, a, o, s;
	if (!r) return t;
	for (a in i = st({}, t), r) if (a in i) for (s = r[a].split(`,`), o = s.length; o--;) i[s[o]] = i[a];
	return i;
};
var qn = function(e, t, n, r) {
	var i = t.ease || r || `power1.inOut`, a, o;
	if (he(t)) o = n[e] || (n[e] = []), t.forEach(function(e, n) {
		return o.push({
			t: n / (t.length - 1) * 100,
			v: e,
			e: i
		});
	});
	else for (a in t) o = n[a] || (n[a] = []), a === `ease` || o.push({
		t: parseFloat(e),
		v: t[a],
		e: i
	});
};
var Jn = function(e, t, n, r, i) {
	return se(e) ? e.call(t, n, r, i) : oe(e) && ~e.indexOf(`random(`) ? nn(e) : e;
};
var Yn = Ke + `repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert`;
var Xn = {};
Xe(Yn + `,id,stagger,delay,duration,paused,scrollTrigger`, function(e) {
	return Xn[e] = 1;
}), Yn = Yn.split(`,`);
var Zn = function(e) {
	D(t, e);
	function t(t, n, r, i) {
		var a;
		typeof n == `number` && (r.duration = n, n = r, r = null), a = e.call(this, i ? n : ut(n)) || this;
		var o = a.vars, s = o.duration, c = o.delay, l = o.immediateRender, u = o.stagger, d = o.overwrite, f = o.keyframes, p = o.defaults, m = o.scrollTrigger, h = n.parent || Ce, g = (he(t) || me(t) ? ce(t[0]) : `length` in n) ? [t] : Wt(t), _, v, y, b, x, S, C, w;
		if (a._targets = g.length ? qe(g) : Me(`GSAP target ` + t + ` not found. https://gsap.com`, !ee.nullTargetWarn) || [], a._ptLookup = [], a._overwrite = d, f || u || pe(s) || pe(c)) {
			n = a.vars;
			var T = n.easeReverse || n.yoyoEase;
			if (_ = a.timeline = new Ln({
				data: `nested`,
				defaults: p || {},
				targets: h && h.data === `nested` ? h.vars.targets : g
			}), _.kill(), _.parent = _._dp = E(a), _._start = 0, u || pe(s) || pe(c)) {
				if (b = g.length, C = u && R(u), ue(u)) for (x in u) ~Yn.indexOf(x) && (w ||= {}, w[x] = u[x]);
				for (v = 0; v < b; v++) y = lt(n, Xn), y.stagger = 0, T && (y.easeReverse = T), w && st(y, w), S = g[v], y.duration = +Jn(s, E(a), v, S, g), y.delay = (+Jn(c, E(a), v, S, g) || 0) - a._delay, !u && b === 1 && y.delay && (a._delay = c = y.delay, a._start += c, y.delay = 0), _.to(S, y, C ? C(v, S, g) : 0), _._ease = z.none;
				_.duration() ? s = c = 0 : a.timeline = 0;
			} else if (f) {
				ut(at(_.vars.defaults, { ease: `none` })), _._ease = An(f.ease || n.ease || `none`);
				var D = 0, O, k, A;
				if (he(f)) f.forEach(function(e) {
					return _.to(g, e, `>`);
				}), _.duration();
				else {
					for (x in y = {}, f) x === `ease` || x === `easeEach` || qn(x, f[x], y, f.easeEach);
					for (x in y) for (O = y[x].sort(function(e, t) {
						return e.t - t.t;
					}), D = 0, v = 0; v < O.length; v++) k = O[v], A = {
						ease: k.e,
						duration: (k.t - (v ? O[v - 1].t : 0)) / 100 * s
					}, A[x] = k.v, _.to(g, A, D), D += A.duration;
					_.duration() < s && _.to({}, { duration: s - _.duration() });
				}
			}
			s || a.duration(s = _.duration());
		} else a.timeline = 0;
		return d === !0 && !te && (Hn = E(a), Ce.killTweensOf(g), Hn = 0), Tt(h, E(a), r), n.reversed && a.reverse(), n.paused && a.paused(!0), (l || !s && !f && a._start === L(h._time) && de(l) && vt(E(a)) && h.data !== `nested`) && (a._tTime = -M, a.render(Math.max(0, -c) || 0)), m && Et(E(a), m), a;
	}
	var n = t.prototype;
	return n.render = function(e, t, n) {
		var r = this._time, i = this._tDur, a = this._dur, o = e < 0, s = e > i - M && !o ? i : e < M ? 0 : e, c, l, u, d, f, p, m, h;
		if (!a) At(this, e, t, n);
		else if (s !== this._tTime || !e || n || !this._initted && this._tTime || this._startAt && this._zTime < 0 !== o || this._lazy) {
			if (c = s, h = this.timeline, this._repeat) {
				if (d = a + this._rDelay, this._repeat < -1 && o) return this.totalTime(d * 100 + e, t, n);
				if (c = L(s % d), s === i ? (u = this._repeat, c = a) : (f = L(s / d), u = ~~f, u && u === f ? (c = a, u--) : c > a && (c = a)), p = this._yoyo && u & 1, p && (c = a - c), f = bt(this._tTime, d), c === r && !n && this._initted && u === f) return this._tTime = s, this;
				u !== f && this.vars.repeatRefresh && !p && !this._lock && c !== d && this._initted && (this._lock = n = 1, this.render(L(d * u), !0).invalidate()._lock = 0);
			}
			if (!this._initted) {
				if (Dt(this, o ? e : c, n, t, s)) return this._tTime = 0, this;
				if (r !== this._time && !(n && this.vars.repeatRefresh && u !== f)) return this;
				if (a !== this._dur) return this.render(e, t, n);
			}
			if (this._rEase) {
				var g = c < r;
				if (g !== this._inv) {
					var _ = g ? r : a - r;
					this._inv = g, this._from && (this.ratio = 1 - this.ratio), this._invRatio = this.ratio, this._invTime = r, this._invRecip = _ ? (g ? -1 : 1) / _ : 0, this._invScale = g ? -this.ratio : 1 - this.ratio, this._invEase = g ? this._rEase : this._ease;
				}
				this.ratio = m = this._invRatio + this._invScale * this._invEase((c - this._invTime) * this._invRecip);
			} else this.ratio = m = this._ease(c / a);
			if (this._from && (this.ratio = m = 1 - m), this._tTime = s, this._time = c, !this._act && this._ts && (this._act = 1, this._lazy = 0), !r && s && !t && !f && (sn(this, `onStart`), this._tTime !== s)) return this;
			for (l = this._pt; l;) l.r(m, l.d), l = l._next;
			h && h.render(e < 0 ? e : h._dur * h._ease(c / this._dur), t, n) || this._startAt && (this._zTime = e), this._onUpdate && !t && (o && _t(this, e, t, n), sn(this, `onUpdate`)), this._repeat && u !== f && this.vars.onRepeat && !t && this.parent && sn(this, `onRepeat`), s !== this._tDur && s || this._tTime !== s || (o && !this._onUpdate && _t(this, e, !0, !0), (e || !a) && (s === this._tDur && this._ts > 0 || !s && this._ts < 0) && mt(this, 1), !t && (!o || r) && (s || r || p) && (sn(this, s === i ? `onComplete` : `onReverseComplete`, !0), this._prom && !(s < i && this.timeScale() > 0) && this._prom()));
		}
		return this;
	}, n.targets = function() {
		return this._targets;
	}, n.invalidate = function(t) {
		return t && this.vars.runBackwards || (this._startAt = 0), this._pt = this._op = this._onUpdate = this._lazy = this.ratio = 0, this._ptLookup = [], this.timeline && this.timeline.invalidate(t), e.prototype.invalidate.call(this, t);
	}, n.resetTo = function(e, t, n, r, i) {
		xn || Sn.wake(), this._ts || this.play();
		var a = Math.min(this._dur, (this._dp._time - this._start) * this._ts), o;
		return this._initted || Wn(this, a), o = this._ease(a / this._dur), Gn(this, e, t, n, r, o, a, i) ? this.resetTo(e, t, n, r, 1) : (Ct(this, 0), this.parent || ft(this._dp, this, `_first`, `_last`, this._dp._sort ? `_start` : 0), this.render(0));
	}, n.kill = function(e, t) {
		if (t === void 0 && (t = `all`), !e && (!t || t === `all`)) return this._lazy = this._pt = 0, this.parent ? cn(this) : this.scrollTrigger && this.scrollTrigger.kill(!!k), this;
		if (this.timeline) {
			var n = this.timeline.totalDuration();
			return this.timeline.killTweensOf(e, t, Hn && Hn.vars.overwrite !== !0)._first || cn(this), this.parent && n !== this.timeline.totalDuration() && Mt(this, this._dur * this.timeline._tDur / n, 0, 1), this;
		}
		var r = this._targets, i = e ? Wt(e) : r, a = this._ptLookup, o = this._pt, s, c, l, u, d, f, p;
		if ((!t || t === `all`) && dt(r, i)) return t === `all` && (this._pt = 0), cn(this);
		for (s = this._op = this._op || [], t !== `all` && (oe(t) && (d = {}, Xe(t, function(e) {
			return d[e] = 1;
		}), t = d), t = Kn(r, t)), p = r.length; p--;) if (~i.indexOf(r[p])) for (d in c = a[p], t === `all` ? (s[p] = t, u = c, l = {}) : (l = s[p] = s[p] || {}, u = t), u) f = c && c[d], f && (`kill` in f.d && f.d.kill(d) !== !0 || pt(this, f, `_pt`), delete c[d]), l !== `all` && (l[d] = 1);
		return this._initted && !this._pt && o && cn(this), this;
	}, t.to = function(e, n) {
		return new t(e, n, arguments[2]);
	}, t.from = function(e, t) {
		return It(1, arguments);
	}, t.delayedCall = function(e, n, r, i) {
		return new t(n, 0, {
			immediateRender: !1,
			lazy: !1,
			overwrite: !1,
			delay: e,
			onComplete: n,
			onReverseComplete: n,
			onCompleteParams: r,
			onReverseCompleteParams: r,
			callbackScope: i
		});
	}, t.fromTo = function(e, t, n) {
		return It(2, arguments);
	}, t.set = function(e, n) {
		return n.duration = 0, n.repeatDelay || (n.repeat = 0), new t(e, n);
	}, t.killTweensOf = function(e, t, n) {
		return Ce.killTweensOf(e, t, n);
	}, t;
}(In);
at(Zn.prototype, {
	_targets: [],
	_lazy: 0,
	_startAt: 0,
	_op: 0,
	_onInit: 0
}), Xe(`staggerTo,staggerFrom,staggerFromTo`, function(e) {
	Zn[e] = function() {
		var t = new Ln(), n = Vt.call(arguments, 0);
		return n.splice(e === `staggerFromTo` ? 5 : 4, 0, 0), t[e].apply(t, n);
	};
});
var Qn = function(e, t, n) {
	return e[t] = n;
};
var $n = function(e, t, n) {
	return e[t](n);
};
var er = function(e, t, n, r) {
	return e[t](r.fp, n);
};
var tr = function(e, t, n) {
	return e.setAttribute(t, n);
};
var nr = function(e, t) {
	return se(e[t]) ? $n : le(e[t]) && e.setAttribute ? tr : Qn;
};
var rr = function(e, t) {
	return t.set(t.t, t.p, Math.round((t.s + t.c * e) * 1e6) / 1e6, t);
};
var ir = function(e, t) {
	return t.set(t.t, t.p, !!(t.s + t.c * e), t);
};
var ar = function(e, t) {
	var n = t._pt, r = ``;
	if (!e && t.b) r = t.b;
	else if (e === 1 && t.e) r = t.e;
	else {
		for (; n;) r = n.p + (n.m ? n.m(n.s + n.c * e) : Math.round((n.s + n.c * e) * 1e4) / 1e4) + r, n = n._next;
		r += t.c;
	}
	t.set(t.t, t.p, r, t);
};
var or = function(e, t) {
	for (var n = t._pt; n;) n.r(e, n.d), n = n._next;
};
var sr = function(e, t, n, r) {
	for (var i = this._pt, a; i;) a = i._next, i.p === r && i.modifier(e, t, n), i = a;
};
var cr = function(e) {
	for (var t = this._pt, n, r; t;) r = t._next, t.p === e && !t.op || t.op === e ? pt(this, t, `_pt`) : t.dep || (n = 1), t = r;
	return !n;
};
var lr = function(e, t, n, r) {
	r.mSet(e, t, r.m.call(r.tween, n, r.mt), r);
};
var ur = function(e) {
	for (var t = e._pt, n, r, i, a; t;) {
		for (n = t._next, r = i; r && r.pr > t.pr;) r = r._next;
		(t._prev = r ? r._prev : a) ? t._prev._next = t : i = t, (t._next = r) ? r._prev = t : a = t, t = n;
	}
	e._pt = i;
};
var dr = function() {
	function e(e, t, n, r, i, a, o, s, c) {
		this.t = t, this.s = r, this.c = i, this.p = n, this.r = a || rr, this.d = o || this, this.set = s || Qn, this.pr = c || 0, this._next = e, e && (e._prev = this);
	}
	var t = e.prototype;
	return t.modifier = function(e, t, n) {
		this.mSet = this.mSet || this.set, this.set = lr, this.m = e, this.mt = n, this.tween = t;
	}, e;
}();
Xe(Ke + `parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse`, function(e) {
	return Re[e] = 1;
}), De.TweenMax = De.TweenLite = Zn, De.TimelineLite = De.TimelineMax = Ln, Ce = new Ln({
	sortChildren: !1,
	defaults: O,
	autoRemoveChildren: !0,
	id: `root`,
	smoothChildTiming: !0
}), ee.stringFilter = bn;
var fr = [];
var pr = {};
var mr = [];
var hr = 0;
var gr = 0;
var _r = function(e) {
	return (pr[e] || mr).map(function(e) {
		return e();
	});
};
var vr = function() {
	var e = Date.now(), t = [];
	e - hr > 2 && (_r(`matchMediaInit`), fr.forEach(function(e) {
		var n = e.queries, r = e.conditions, i, a, o, s;
		for (a in n) i = we.matchMedia(n[a]).matches, i && (o = 1), i !== r[a] && (r[a] = i, s = 1);
		s && (e.revert(), o && t.push(e));
	}), _r(`matchMediaRevert`), t.forEach(function(e) {
		return e.onMatch(e, function(t) {
			return e.add(null, t);
		});
	}), hr = e, _r(`matchMedia`));
};
var yr = function() {
	function e(e, t) {
		this.selector = t && Gt(t), this.data = [], this._r = [], this.isReverted = !1, this.id = gr++, e && this.add(e);
	}
	var t = e.prototype;
	return t.add = function(e, t, n) {
		se(e) && (n = t, t = e, e = se);
		var r = this, i = function() {
			var e = A, i = r.selector, a;
			return e && e !== r && e.data.push(r), n && (r.selector = Gt(n)), A = r, a = t.apply(r, arguments), se(a) && r._r.push(a), A = e, r.selector = i, r.isReverted = !1, a;
		};
		return r.last = i, e === se ? i(r, function(e) {
			return r.add(null, e);
		}) : e ? r[e] = i : i;
	}, t.ignore = function(e) {
		var t = A;
		A = null, e(this), A = t;
	}, t.getTweens = function() {
		var t = [];
		return this.data.forEach(function(n) {
			return n instanceof e ? t.push.apply(t, n.getTweens()) : n instanceof Zn && !(n.parent && n.parent.data === `nested`) && t.push(n);
		}), t;
	}, t.clear = function() {
		this._r.length = this.data.length = 0;
	}, t.kill = function(e, t) {
		var n = this;
		if (e ? (function() {
			for (var t = n.getTweens(), r = n.data.length, i; r--;) i = n.data[r], i.data === `isFlip` && (i.revert(), i.getChildren(!0, !0, !1).forEach(function(e) {
				return t.splice(t.indexOf(e), 1);
			}));
			for (t.map(function(e) {
				return {
					g: e._dur || e._delay || e._sat && !e._sat.vars.immediateRender ? e.globalTime(0) : -1 / 0,
					t: e
				};
			}).sort(function(e, t) {
				return t.g - e.g || -1 / 0;
			}).forEach(function(t) {
				return t.t.revert(e);
			}), r = n.data.length; r--;) i = n.data[r], i instanceof Ln ? i.data !== `nested` && (i.scrollTrigger && i.scrollTrigger.revert(), i.kill()) : !(i instanceof Zn) && i.revert && i.revert(e);
			n._r.forEach(function(t) {
				return t(e, n);
			}), n.isReverted = !0;
		})() : this.data.forEach(function(e) {
			return e.kill && e.kill();
		}), this.clear(), t) {
			for (var r = fr.length; r--;) fr[r].id === this.id && fr.splice(r, 1);
			this._mqs && this._mqs.forEach(function(e) {
				return e.removeListener ? e.removeListener(vr) : e.removeEventListener(`change`, vr);
			}), this._mqs = null;
		}
	}, t.revert = function(e) {
		this.kill(e || {});
	}, e;
}();
var br = function() {
	function e(e) {
		this.contexts = [], this.scope = e, A && A.data.push(this);
	}
	var t = e.prototype;
	return t.add = function(e, t, n) {
		ue(e) || (e = { matches: e });
		var r = new yr(0, n || this.scope), i = r.conditions = {}, a, o, s;
		for (o in A && !r.selector && (r.selector = A.selector), this.contexts.push(r), t = r.add(`onMatch`, t), r.queries = e, e) o === `all` ? s = 1 : (a = we.matchMedia(e[o]), a && (fr.indexOf(r) < 0 && fr.push(r), (i[o] = a.matches) && (s = 1), a.addListener ? a.addListener(vr) : a.addEventListener(`change`, vr), (r._mqs ||= []).push(a)));
		return s && t(r, function(e) {
			return r.add(null, e);
		}), this;
	}, t.revert = function(e) {
		this.kill(e || {});
	}, t.kill = function(e) {
		this.contexts.forEach(function(t) {
			return t.kill(e, !0);
		});
	}, e;
}();
var xr = {
	registerPlugin: function() {
		[...arguments].forEach(function(e) {
			return dn(e);
		});
	},
	timeline: function(e) {
		return new Ln(e);
	},
	getTweensOf: function(e, t) {
		return Ce.getTweensOf(e, t);
	},
	getProperty: function(e, t, n, r) {
		oe(e) && (e = Wt(e)[0]);
		var i = Je(e || {}).get, a = n ? it : rt;
		return n === `native` && (n = ``), e && (t ? a((He[t] && He[t].get || i)(e, t, n, r)) : function(t, n, r) {
			return a((He[t] && He[t].get || i)(e, t, n, r));
		});
	},
	quickSetter: function(e, t, n) {
		if (e = Wt(e), e.length > 1) {
			var r = e.map(function(e) {
				return Tr.quickSetter(e, t, n);
			}), i = r.length;
			return function(e) {
				for (var t = i; t--;) r[t](e);
			};
		}
		e = e[0] || {};
		var a = He[t], o = Je(e), s = o.harness && (o.harness.aliases || {})[t] || t, c = a ? function(t) {
			var r = new a();
			ln._pt = 0, r.init(e, n ? t + n : t, ln, 0, [e]), r.render(1, r), ln._pt && or(1, ln);
		} : o.set(e, s);
		return a ? c : function(t) {
			return c(e, s, n ? t + n : t, o, 1);
		};
	},
	quickTo: function(e, t, n) {
		var r, i = Tr.to(e, at((r = {}, r[t] = `+=0.1`, r.paused = !0, r.stagger = 0, r), n || {})), a = function(e, n, r) {
			return i.resetTo(t, e, n, r);
		};
		return a.tween = i, a;
	},
	isTweening: function(e) {
		return Ce.getTweensOf(e, !0).length > 0;
	},
	defaults: function(e) {
		return e && e.ease && (e.ease = An(e.ease, O.ease)), ct(O, e || {});
	},
	config: function(e) {
		return ct(ee, e || {});
	},
	registerEffect: function(e) {
		var t = e.name, n = e.effect, r = e.plugins, i = e.defaults, a = e.extendTimeline;
		(r || ``).split(`,`).forEach(function(e) {
			return e && !He[e] && !De[e] && Me(t + ` effect requires ` + e + ` plugin.`);
		}), Ue[t] = function(e, t, r) {
			return n(Wt(e), at(t || {}, i), r);
		}, a && (Ln.prototype[t] = function(e, n, r) {
			return this.add(Ue[t](e, ue(n) ? n : (r = n) && {}, this), r);
		});
	},
	registerEase: function(e, t) {
		z[e] = An(t);
	},
	parseEase: function(e, t) {
		return arguments.length ? An(e, t) : z;
	},
	getById: function(e) {
		return Ce.getById(e);
	},
	exportRoot: function(e, t) {
		e === void 0 && (e = {});
		var n = new Ln(e), r, i;
		for (n.smoothChildTiming = de(e.smoothChildTiming), Ce.remove(n), n._dp = 0, n._time = n._tTime = Ce._time, r = Ce._first; r;) i = r._next, (t || !(!r._dur && r instanceof Zn && r.vars.onComplete === r._targets[0])) && Tt(n, r, r._start - r._delay), r = i;
		return Tt(Ce, n, 0), n;
	},
	context: function(e, t) {
		return e ? new yr(e, t) : A;
	},
	matchMedia: function(e) {
		return new br(e);
	},
	matchMediaRefresh: function() {
		return fr.forEach(function(e) {
			var t = e.conditions, n, r;
			for (r in t) t[r] && (t[r] = !1, n = 1);
			n && e.revert();
		}) || vr();
	},
	addEventListener: function(e, t) {
		var n = pr[e] || (pr[e] = []);
		~n.indexOf(t) || n.push(t);
	},
	removeEventListener: function(e, t) {
		var n = pr[e], r = n && n.indexOf(t);
		r >= 0 && n.splice(r, 1);
	},
	utils: {
		wrap: en,
		wrapYoyo: tn,
		distribute: R,
		random: Yt,
		snap: Jt,
		normalize: Qt,
		getUnit: zt,
		clamp: Bt,
		splitColor: hn,
		toArray: Wt,
		selector: Gt,
		mapRange: rn,
		pipe: Xt,
		unitize: Zt,
		interpolate: an,
		shuffle: Kt
	},
	install: Ae,
	effects: Ue,
	ticker: Sn,
	updateRoot: Ln.updateRoot,
	plugins: He,
	globalTimeline: Ce,
	core: {
		PropTween: dr,
		globals: Ne,
		Tween: Zn,
		Timeline: Ln,
		Animation: In,
		getCache: Je,
		_removeLinkedListItem: pt,
		reverting: function() {
			return k;
		},
		context: function(e) {
			return e && A && (A.data.push(e), e._ctx = A), A;
		},
		suppressOverwrites: function(e) {
			return te = e;
		}
	}
};
Xe(`to,from,fromTo,delayedCall,set,killTweensOf`, function(e) {
	return xr[e] = Zn[e];
}), Sn.add(Ln.updateRoot), ln = xr.to({}, { duration: 0 });
var Sr = function(e, t) {
	for (var n = e._pt; n && n.p !== t && n.op !== t && n.fp !== t;) n = n._next;
	return n;
};
var Cr = function(e, t) {
	var n = e._targets, r, i, a;
	for (r in t) for (i = n.length; i--;) a = e._ptLookup[i][r], (a &&= a.d) && (a._pt && (a = Sr(a, r)), a && a.modifier && a.modifier(t[r], e, n[i], r));
};
var wr = function(e, t) {
	return {
		name: e,
		headless: 1,
		rawVars: 1,
		init: function(e, n, r) {
			r._onInit = function(e) {
				var r, i;
				if (oe(n) && (r = {}, Xe(n, function(e) {
					return r[e] = 1;
				}), n = r), t) {
					for (i in r = {}, n) r[i] = t(n[i]);
					n = r;
				}
				Cr(e, n);
			};
		}
	};
};
var Tr = xr.registerPlugin({
	name: `attr`,
	init: function(e, t, n, r, i) {
		var a, o, s;
		for (a in this.tween = n, t) s = e.getAttribute(a) || ``, o = this.add(e, `setAttribute`, (s || 0) + ``, t[a], r, i, 0, 0, a), o.op = a, o.b = s, this._props.push(a);
	},
	render: function(e, t) {
		for (var n = t._pt; n;) k ? n.set(n.t, n.p, n.b, n) : n.r(e, n.d), n = n._next;
	}
}, {
	name: `endArray`,
	headless: 1,
	init: function(e, t) {
		for (var n = t.length; n--;) this.add(e, n, e[n] || 0, t[n], 0, 0, 0, 0, 0, 1);
	}
}, wr(`roundProps`, qt), wr(`modifiers`), wr(`snap`, Jt)) || xr;
Zn.version = Ln.version = Tr.version = `3.15.1`, ke = 1, fe() && Cn(), z.Power0, z.Power1, z.Power2, z.Power3, z.Power4, z.Linear, z.Quad, z.Cubic, z.Quart, z.Quint, z.Strong, z.Elastic, z.Back, z.SteppedEase, z.Bounce, z.Sine, z.Expo, z.Circ;
var Er;
var Dr;
var Or;
var kr;
var Ar;
var jr;
var Mr;
var Nr = function() {
	return typeof window < `u`;
};
var Pr = {};
var Fr = 180 / Math.PI;
var Ir = Math.PI / 180;
var Lr = Math.atan2;
var Rr = 1e8;
var zr = /([A-Z])/g;
var Br = /(left|right|width|margin|padding|x)/i;
var Vr = /[\s,\(]\S/;
var Hr = {
	autoAlpha: `opacity,visibility`,
	scale: `scaleX,scaleY`,
	alpha: `opacity`
};
var Ur = function(e, t) {
	return t.set(t.t, t.p, Math.round((t.s + t.c * e) * 1e4) / 1e4 + t.u, t);
};
var Wr = function(e, t) {
	return t.set(t.t, t.p, e === 1 ? t.e : Math.round((t.s + t.c * e) * 1e4) / 1e4 + t.u, t);
};
var Gr = function(e, t) {
	return t.set(t.t, t.p, e ? Math.round((t.s + t.c * e) * 1e4) / 1e4 + t.u : t.b, t);
};
var Kr = function(e, t) {
	return t.set(t.t, t.p, e === 1 ? t.e : e ? Math.round((t.s + t.c * e) * 1e4) / 1e4 + t.u : t.b, t);
};
var qr = function(e, t) {
	var n = t.s + t.c * e;
	t.set(t.t, t.p, ~~(n + (n < 0 ? -.5 : .5)) + t.u, t);
};
var Jr = function(e, t) {
	return t.set(t.t, t.p, e ? t.e : t.b, t);
};
var Yr = function(e, t) {
	return t.set(t.t, t.p, e === 1 ? t.e : t.b, t);
};
var Xr = function(e, t, n) {
	return e.style[t] = n;
};
var Zr = function(e, t, n) {
	return e.style.setProperty(t, n);
};
var Qr = function(e, t, n) {
	return e._gsap[t] = n;
};
var $r = function(e, t, n) {
	return e._gsap.scaleX = e._gsap.scaleY = n;
};
var ei = function(e, t, n, r, i) {
	var a = e._gsap;
	a.scaleX = a.scaleY = n, a.renderTransform(i, a);
};
var ti = function(e, t, n, r, i) {
	var a = e._gsap;
	a[t] = n, a.renderTransform(i, a);
};
var ni = `transform`;
var ri = ni + `Origin`;
var ii = function e(t, n) {
	var r = this, i = this.target, a = i.style, o = i._gsap;
	if (t in Pr && a) {
		if (this.tfm = this.tfm || {}, t !== `transform`) t = Hr[t] || t, ~t.indexOf(`,`) ? t.split(`,`).forEach(function(e) {
			return r.tfm[e] = Ci(i, e);
		}) : this.tfm[t] = o.x ? o[t] : Ci(i, t), t === ri && (this.tfm.zOrigin = o.zOrigin);
		else return Hr.transform.split(`,`).forEach(function(t) {
			return e.call(r, t, n);
		});
		if (this.props.indexOf(ni) >= 0) return;
		o.svg && (this.svgo = i.getAttribute(`data-svg-origin`), this.props.push(ri, n, ``)), t = ni;
	}
	(a || n) && this.props.push(t, n, a[t]);
};
var ai = function(e) {
	e.translate && (e.removeProperty(`translate`), e.removeProperty(`scale`), e.removeProperty(`rotate`));
};
var oi = function() {
	for (var e = this.props, t = this.target, n = t.style, r = t._gsap, i = 0, a; i < e.length; i += 3) e[i + 1] ? e[i + 1] === 2 ? t[e[i]](e[i + 2]) : t[e[i]] = e[i + 2] : e[i + 2] ? n[e[i]] = e[i + 2] : n.removeProperty(e[i].substr(0, 2) === `--` ? e[i] : e[i].replace(zr, `-$1`).toLowerCase());
	if (this.tfm) {
		for (a in this.tfm) r[a] = this.tfm[a];
		r.svg && (r.renderTransform(), t.setAttribute(`data-svg-origin`, this.svgo || ``)), i = Mr(), i && i.isStart || n[ni] || (ai(n), r.zOrigin && n[ri] && (n[ri] += ` ` + r.zOrigin + `px`, r.zOrigin = 0, r.renderTransform()), r.uncache = 1);
	}
};
var si = function(e, t) {
	var n = {
		target: e,
		props: [],
		revert: oi,
		save: ii
	};
	return e._gsap || Tr.core.getCache(e), t && e.style && e.nodeType && t.split(`,`).forEach(function(e) {
		return n.save(e);
	}), n;
};
var ci;
var li = function(e, t) {
	var n = Dr.createElementNS ? Dr.createElementNS((t || `http://www.w3.org/1999/xhtml`).replace(/^https/, `http`), e) : Dr.createElement(e);
	return n && n.style ? n : Dr.createElement(e);
};
var ui = function e(t, n, r) {
	var i = getComputedStyle(t);
	return i[n] || i.getPropertyValue(n.replace(zr, `-$1`).toLowerCase()) || i.getPropertyValue(n) || !r && e(t, fi(n) || n, 1) || ``;
};
var di = `O,Moz,ms,Ms,Webkit`.split(`,`);
var fi = function(e, t, n) {
	var r = (t || Ar).style, i = 5;
	if (e in r && !n) return e;
	for (e = e.charAt(0).toUpperCase() + e.substr(1); i-- && !(di[i] + e in r););
	return i < 0 ? null : (i === 3 ? `ms` : i >= 0 ? di[i] : ``) + e;
};
var pi = function() {
	Nr() && window.document && (Er = window, Dr = Er.document, Or = Dr.documentElement, Ar = li(`div`) || { style: {} }, li(`div`), ni = fi(ni), ri = ni + `Origin`, Ar.style.cssText = `border-width:0;line-height:0;position:absolute;padding:0`, ci = !!fi(`perspective`), Mr = Tr.core.reverting, kr = 1);
};
var mi = function(e) {
	var t = e.ownerSVGElement, n = li(`svg`, t && t.getAttribute(`xmlns`) || `http://www.w3.org/2000/svg`), r = e.cloneNode(!0), i;
	r.style.display = `block`, n.appendChild(r), Or.appendChild(n);
	try {
		i = r.getBBox();
	} catch {}
	return n.removeChild(r), Or.removeChild(n), i;
};
var hi = function(e, t) {
	for (var n = t.length; n--;) if (e.hasAttribute(t[n])) return e.getAttribute(t[n]);
};
var gi = function(e) {
	var t, n;
	try {
		t = e.getBBox();
	} catch {
		t = mi(e), n = 1;
	}
	return t && (t.width || t.height) || n || (t = mi(e)), t && !t.width && !t.x && !t.y ? {
		x: +hi(e, [
			`x`,
			`cx`,
			`x1`
		]) || 0,
		y: +hi(e, [
			`y`,
			`cy`,
			`y1`
		]) || 0,
		width: 0,
		height: 0
	} : t;
};
var _i = function(e) {
	return !(!e.getCTM || e.parentNode && !e.ownerSVGElement || !gi(e));
};
var vi = function(e, t) {
	if (t) {
		var n = e.style, r;
		t in Pr && t !== ri && (t = ni), n.removeProperty ? (r = t.substr(0, 2), (r === `ms` || t.substr(0, 6) === `webkit`) && (t = `-` + t), n.removeProperty(r === `--` ? t : t.replace(zr, `-$1`).toLowerCase())) : n.removeAttribute(t);
	}
};
var yi = function(e, t, n, r, i, a) {
	var o = new dr(e._pt, t, n, 0, 1, a ? Yr : Jr);
	return e._pt = o, o.b = r, o.e = i, e._props.push(n), o;
};
var bi = {
	deg: 1,
	rad: 1,
	turn: 1
};
var xi = {
	grid: 1,
	flex: 1
};
var Si = function e(t, n, r, i) {
	var a = parseFloat(r) || 0, o = (r + ``).trim().substr((a + ``).length) || `px`, s = Ar.style, c = Br.test(n), l = t.tagName.toLowerCase() === `svg`, u = (l ? `client` : `offset`) + (c ? `Width` : `Height`), d = 100, f = i === `px`, p = i === `%`, m, h, g, _;
	if (i === o || !a || bi[i] || bi[o]) return a;
	if (o !== `px` && !f && (a = e(t, n, r, `px`)), _ = t.getCTM && _i(t), (p || o === `%`) && (Pr[n] || ~n.indexOf(`adius`))) return m = _ ? t.getBBox()[c ? `width` : `height`] : t[u], Ze(p ? a / m * d : a / 100 * m);
	if (s[c ? `width` : `height`] = d + (f ? o : i), h = i !== `rem` && ~n.indexOf(`adius`) || i === `em` && t.appendChild && !l ? t : t.parentNode, _ && (h = (t.ownerSVGElement || {}).parentNode), h && h !== Dr && h.appendChild || (h = Dr.body), g = h._gsap, g && p && g.width && c && g.time === Sn.time && !g.uncache) return Ze(a / g.width * d);
	if (p && (n === `height` || n === `width`)) {
		var v = t.style[n];
		t.style[n] = d + i, m = t[u], v ? t.style[n] = v : vi(t, n);
	} else (p || o === `%`) && !xi[ui(h, `display`)] && (s.position = ui(t, `position`)), h === t && (s.position = `static`), h.appendChild(Ar), m = Ar[u], h.removeChild(Ar), s.position = `absolute`;
	return c && p && (g = Je(h), g.time = Sn.time, g.width = h[u]), Ze(f ? m * a / d : m && a ? d / m * a : 0);
};
var Ci = function(e, t, n, r) {
	var i;
	return kr || pi(), t in Hr && t !== `transform` && (t = Hr[t], ~t.indexOf(`,`) && (t = t.split(`,`)[0])), Pr[t] && t !== `transform` ? (i = Fi(e, r), i = t === `transformOrigin` ? i.svg ? i.origin : Ii(ui(e, ri)) + ` ` + i.zOrigin + `px` : i[t]) : (i = e.style[t], (!i || i === `auto` || r || ~(i + ``).indexOf(`calc(`)) && (i = Oi[t] && Oi[t](e, t, n) || ui(e, t) || Ye(e, t) || +(t === `opacity`))), n && !~(i + ``).trim().indexOf(` `) ? Si(e, t, i, n) + n : i;
};
var wi = function(e, t, n, r) {
	if (!n || n === `none`) {
		var i = fi(t, e, 1), a = i && ui(e, i, 1);
		a && a !== n ? (t = i, n = a) : t === `borderColor` && (n = ui(e, `borderTopColor`));
	}
	var o = new dr(this._pt, e.style, t, 0, 1, ar), s = 0, c = 0, l, u, d, f, p, m, h, g, _, v, y, b;
	if (o.b = n, o.e = r, n += ``, r += ``, r.substring(0, 6) === `var(--` && (r = ui(e, r.substring(4, r.indexOf(`)`)))), r === `auto` && (m = e.style[t], e.style[t] = r, r = ui(e, t) || r, m ? e.style[t] = m : vi(e, t)), l = [n, r], bn(l), n = l[0], r = l[1], d = n.match(ve) || [], b = r.match(ve) || [], b.length) {
		for (; u = ve.exec(r);) h = u[0], _ = r.substring(s, u.index), p ? p = (p + 1) % 5 : (_.substr(-5) === `rgba(` || _.substr(-5) === `hsla(`) && (p = 1), h !== (m = d[c++] || ``) && (f = parseFloat(m) || 0, y = m.substr((f + ``).length), h.charAt(1) === `=` && (h = Qe(f, h) + y), g = parseFloat(h), v = h.substr((g + ``).length), s = ve.lastIndex - v.length, v || (v = v || ee.units[t] || y, s === r.length && (r += v, o.e += v)), y !== v && (f = Si(e, t, m, v) || 0), o._pt = {
			_next: o._pt,
			p: _ || c === 1 ? _ : `,`,
			s: f,
			c: g - f,
			m: p && p < 4 || t === `zIndex` ? Math.round : 0
		});
		o.c = s < r.length ? r.substring(s, r.length) : ``;
	} else o.r = t === `display` && r === `none` ? Yr : Jr;
	return be.test(r) && (o.e = 0), this._pt = o, o;
};
var Ti = {
	top: `0%`,
	bottom: `100%`,
	left: `0%`,
	right: `100%`,
	center: `50%`
};
var Ei = function(e) {
	var t = e.split(` `), n = t[0], r = t[1] || `50%`;
	return (n === `top` || n === `bottom` || r === `left` || r === `right`) && (e = n, n = r, r = e), t[0] = Ti[n] || n, t[1] = Ti[r] || r, t.join(` `);
};
var Di = function(e, t) {
	if (t.tween && t.tween._time === t.tween._dur) {
		var n = t.t, r = n.style, i = t.u, a = n._gsap, o, s, c;
		if (i === `all` || i === !0) r.cssText = ``, s = 1;
		else for (i = i.split(`,`), c = i.length; --c > -1;) o = i[c], Pr[o] && (s = 1, o = o === `transformOrigin` ? ri : ni), vi(n, o);
		s && (vi(n, ni), a && (a.svg && n.removeAttribute(`transform`), r.scale = r.rotate = r.translate = `none`, Fi(n, 1), a.uncache = 1, ai(r)));
	}
};
var Oi = { clearProps: function(e, t, n, r, i) {
	if (i.data !== `isFromStart`) {
		var a = e._pt = new dr(e._pt, t, n, 0, 0, Di);
		return a.u = r, a.pr = -10, a.tween = i, e._props.push(n), 1;
	}
} };
var ki = [
	1,
	0,
	0,
	1,
	0,
	0
];
var Ai = {};
var ji = function(e) {
	return e === `matrix(1, 0, 0, 1, 0, 0)` || e === `none` || !e;
};
var Mi = function(e) {
	var t = ui(e, ni);
	return ji(t) ? ki : t.substr(7).match(_e).map(Ze);
};
var Ni = function(e, t) {
	var n = e._gsap || Je(e), r = e.style, i = Mi(e), a, o, s, c;
	return n.svg && e.getAttribute(`transform`) ? (s = e.transform.baseVal.consolidate().matrix, i = [
		s.a,
		s.b,
		s.c,
		s.d,
		s.e,
		s.f
	], i.join(`,`) === `1,0,0,1,0,0` ? ki : i) : (i === ki && !e.offsetParent && e !== Or && !n.svg && (s = r.display, r.display = `block`, a = e.parentNode, a && (e.offsetParent || e.getBoundingClientRect().width) || (c = 1, o = e.nextElementSibling, Or.appendChild(e)), i = Mi(e), s ? r.display = s : vi(e, `display`), c && (o ? a.insertBefore(e, o) : a ? a.appendChild(e) : Or.removeChild(e))), t && i.length > 6 ? [
		i[0],
		i[1],
		i[4],
		i[5],
		i[12],
		i[13]
	] : i);
};
var Pi = function(e, t, n, r, i, a) {
	var o = e._gsap, s = i || Ni(e, !0), c = o.xOrigin || 0, l = o.yOrigin || 0, u = o.xOffset || 0, d = o.yOffset || 0, f = s[0], p = s[1], m = s[2], h = s[3], g = s[4], _ = s[5], v = t.split(` `), y = parseFloat(v[0]) || 0, b = parseFloat(v[1]) || 0, x, S, C, w;
	n ? s !== ki && (S = f * h - p * m) && (C = h / S * y + b * (-m / S) + (m * _ - h * g) / S, w = y * (-p / S) + f / S * b - (f * _ - p * g) / S, y = C, b = w) : (x = gi(e), y = x.x + (~v[0].indexOf(`%`) ? y / 100 * x.width : y), b = x.y + (~(v[1] || v[0]).indexOf(`%`) ? b / 100 * x.height : b)), r || r !== !1 && o.smooth ? (g = y - c, _ = b - l, o.xOffset = u + (g * f + _ * m) - g, o.yOffset = d + (g * p + _ * h) - _) : o.xOffset = o.yOffset = 0, o.xOrigin = y, o.yOrigin = b, o.smooth = !!r, o.origin = t, o.originIsAbsolute = !!n, e.style[ri] = `0px 0px`, a && (yi(a, o, `xOrigin`, c, y), yi(a, o, `yOrigin`, l, b), yi(a, o, `xOffset`, u, o.xOffset), yi(a, o, `yOffset`, d, o.yOffset)), e.setAttribute(`data-svg-origin`, y + ` ` + b);
};
var Fi = function(e, t) {
	var n = e._gsap || new Fn(e);
	if (`x` in n && !t && !n.uncache) return n;
	var r = e.style, i = n.scaleX < 0, a = `px`, o = `deg`, s = getComputedStyle(e), c = ui(e, ri) || `0`, l = u = d = m = h = g = _ = v = y = 0, u, d, f = p = 1, p, m, h, g, _, v, y, b, x, S, C, w, T, E, D, O, te, k, A, j, M, N, ne, P, re, ie, ae, oe;
	return n.svg = !!(e.getCTM && _i(e)), s.translate && ((s.translate !== `none` || s.scale !== `none` || s.rotate !== `none`) && (r[ni] = (s.translate === `none` ? `` : `translate3d(` + (s.translate + ` 0 0`).split(` `).slice(0, 3).join(`, `) + `) `) + (s.rotate === `none` ? `` : `rotate(` + s.rotate + `) `) + (s.scale === `none` ? `` : `scale(` + s.scale.split(` `).join(`,`) + `) `) + (s[ni] === `none` ? `` : s[ni])), r.scale = r.rotate = r.translate = `none`), S = Ni(e, n.svg), n.svg && (n.uncache ? (M = e.getBBox(), c = n.xOrigin - M.x + `px ` + (n.yOrigin - M.y) + `px`, j = ``) : j = !t && e.getAttribute(`data-svg-origin`), Pi(e, j || c, !!j || n.originIsAbsolute, n.smooth !== !1, S)), b = n.xOrigin || 0, x = n.yOrigin || 0, S !== ki && (E = S[0], D = S[1], O = S[2], te = S[3], l = k = S[4], u = A = S[5], S.length === 6 ? (f = Math.sqrt(E * E + D * D), p = Math.sqrt(te * te + O * O), m = E || D ? Lr(D, E) * Fr : 0, _ = O || te ? Lr(O, te) * Fr + m : 0, _ && (p *= Math.abs(Math.cos(_ * Ir))), n.svg && (l -= b - (b * E + x * O), u -= x - (b * D + x * te))) : (oe = S[6], ie = S[7], ne = S[8], P = S[9], re = S[10], ae = S[11], l = S[12], u = S[13], d = S[14], C = Lr(oe, re), h = C * Fr, C && (w = Math.cos(-C), T = Math.sin(-C), j = k * w + ne * T, M = A * w + P * T, N = oe * w + re * T, ne = k * -T + ne * w, P = A * -T + P * w, re = oe * -T + re * w, ae = ie * -T + ae * w, k = j, A = M, oe = N), C = Lr(-O, re), g = C * Fr, C && (w = Math.cos(-C), T = Math.sin(-C), j = E * w - ne * T, M = D * w - P * T, N = O * w - re * T, ae = te * T + ae * w, E = j, D = M, O = N), C = Lr(D, E), m = C * Fr, C && (w = Math.cos(C), T = Math.sin(C), j = E * w + D * T, M = k * w + A * T, D = D * w - E * T, A = A * w - k * T, E = j, k = M), h && Math.abs(h) + Math.abs(m) > 359.9 && (h = m = 0, g = 180 - g), f = Ze(Math.sqrt(E * E + D * D + O * O)), p = Ze(Math.sqrt(A * A + oe * oe)), C = Lr(k, A), _ = Math.abs(C) > 2e-4 ? C * Fr : 0, y = ae ? 1 / (ae < 0 ? -ae : ae) : 0), n.svg && (j = e.getAttribute(`transform`), n.forceCSS = e.setAttribute(`transform`, ``) || !ji(ui(e, ni)), j && e.setAttribute(`transform`, j))), Math.abs(_) > 90 && Math.abs(_) < 270 && (i ? (f *= -1, _ += m <= 0 ? 180 : -180, m += m <= 0 ? 180 : -180) : (p *= -1, _ += _ <= 0 ? 180 : -180)), t ||= n.uncache, n.x = l - ((n.xPercent = l && (!t && n.xPercent || (Math.round(e.offsetWidth / 2) === Math.round(-l) ? -50 : 0))) ? e.offsetWidth * n.xPercent / 100 : 0) + a, n.y = u - ((n.yPercent = u && (!t && n.yPercent || (Math.round(e.offsetHeight / 2) === Math.round(-u) ? -50 : 0))) ? e.offsetHeight * n.yPercent / 100 : 0) + a, n.z = d + a, n.scaleX = Ze(f), n.scaleY = Ze(p), n.rotation = Ze(m) + o, n.rotationX = Ze(h) + o, n.rotationY = Ze(g) + o, n.skewX = _ + o, n.skewY = v + o, n.transformPerspective = y + a, (n.zOrigin = parseFloat(c.split(` `)[2]) || !t && n.zOrigin || 0) && (r[ri] = Ii(c)), n.xOffset = n.yOffset = 0, n.force3D = ee.force3D, n.renderTransform = n.svg ? Ui : ci ? Hi : Ri, n.uncache = 0, n;
};
var Ii = function(e) {
	return (e = e.split(` `))[0] + ` ` + e[1];
};
var Li = function(e, t, n) {
	var r = zt(t);
	return Ze(parseFloat(t) + parseFloat(Si(e, `x`, n + `px`, r))) + r;
};
var Ri = function(e, t) {
	t.z = `0px`, t.rotationY = t.rotationX = `0deg`, t.force3D = 0, Hi(e, t);
};
var zi = `0deg`;
var Bi = `0px`;
var Vi = `) `;
var Hi = function(e, t) {
	var n = t || this, r = n.xPercent, i = n.yPercent, a = n.x, o = n.y, s = n.z, c = n.rotation, l = n.rotationY, u = n.rotationX, d = n.skewX, f = n.skewY, p = n.scaleX, m = n.scaleY, h = n.transformPerspective, g = n.force3D, _ = n.target, v = n.zOrigin, y = ``, b = g === `auto` && e && e !== 1 || g === !0;
	if (v && (u !== zi || l !== zi)) {
		var x = parseFloat(l) * Ir, S = Math.sin(x), C = Math.cos(x), w;
		x = parseFloat(u) * Ir, w = Math.cos(x), a = Li(_, a, S * w * -v), o = Li(_, o, -Math.sin(x) * -v), s = Li(_, s, C * w * -v + v);
	}
	h !== Bi && (y += `perspective(` + h + Vi), (r || i) && (y += `translate(` + r + `%, ` + i + `%) `), (b || a !== Bi || o !== Bi || s !== Bi) && (y += s !== Bi || b ? `translate3d(` + a + `, ` + o + `, ` + s + `) ` : `translate(` + a + `, ` + o + Vi), c !== zi && (y += `rotate(` + c + Vi), l !== zi && (y += `rotateY(` + l + Vi), u !== zi && (y += `rotateX(` + u + Vi), (d !== zi || f !== zi) && (y += `skew(` + d + `, ` + f + Vi), (p !== 1 || m !== 1) && (y += `scale(` + p + `, ` + m + Vi), _.style[ni] = y || `translate(0, 0)`;
};
var Ui = function(e, t) {
	var n = t || this, r = n.xPercent, i = n.yPercent, a = n.x, o = n.y, s = n.rotation, c = n.skewX, l = n.skewY, u = n.scaleX, d = n.scaleY, f = n.target, p = n.xOrigin, m = n.yOrigin, h = n.xOffset, g = n.yOffset, _ = n.forceCSS, v = parseFloat(a), y = parseFloat(o), b, x, S, C, w;
	s = parseFloat(s), c = parseFloat(c), l = parseFloat(l), l && (l = parseFloat(l), c += l, s += l), s || c ? (s *= Ir, c *= Ir, b = Math.cos(s) * u, x = Math.sin(s) * u, S = Math.sin(s - c) * -d, C = Math.cos(s - c) * d, c && (l *= Ir, w = Math.tan(c - l), w = Math.sqrt(1 + w * w), S *= w, C *= w, l && (w = Math.tan(l), w = Math.sqrt(1 + w * w), b *= w, x *= w)), b = Ze(b), x = Ze(x), S = Ze(S), C = Ze(C)) : (b = u, C = d, x = S = 0), (v && !~(a + ``).indexOf(`px`) || y && !~(o + ``).indexOf(`px`)) && (v = Si(f, `x`, a, `px`), y = Si(f, `y`, o, `px`)), (p || m || h || g) && (v = Ze(v + p - (p * b + m * S) + h), y = Ze(y + m - (p * x + m * C) + g)), (r || i) && (w = f.getBBox(), v = Ze(v + r / 100 * w.width), y = Ze(y + i / 100 * w.height)), w = `matrix(` + b + `,` + x + `,` + S + `,` + C + `,` + v + `,` + y + `)`, f.setAttribute(`transform`, w), _ && (f.style[ni] = w);
};
var Wi = function(e, t, n, r, i) {
	var a = 360, o = oe(i), s = parseFloat(i) * (o && ~i.indexOf(`rad`) ? Fr : 1) - r, c = r + s + `deg`, l, u;
	return o && (l = i.split(`_`)[1], l === `short` && (s %= a, s !== s % (a / 2) && (s += s < 0 ? a : -a)), l === `cw` && s < 0 ? s = (s + a * Rr) % a - ~~(s / a) * a : l === `ccw` && s > 0 && (s = (s - a * Rr) % a - ~~(s / a) * a)), e._pt = u = new dr(e._pt, t, n, r, s, Wr), u.e = c, u.u = `deg`, e._props.push(n), u;
};
var Gi = function(e, t) {
	for (var n in t) e[n] = t[n];
	return e;
};
var Ki = function(e, t, n) {
	var r = Gi({}, n._gsap), i = `perspective,force3D,transformOrigin,svgOrigin`, a = n.style, o, s, c, l, u, d, f, p;
	for (s in r.svg ? (c = n.getAttribute(`transform`), n.setAttribute(`transform`, ``), a[ni] = t, o = Fi(n, 1), vi(n, ni), n.setAttribute(`transform`, c)) : (c = getComputedStyle(n)[ni], a[ni] = t, o = Fi(n, 1), a[ni] = c), Pr) c = r[s], l = o[s], c !== l && i.indexOf(s) < 0 && (f = zt(c), p = zt(l), u = f === p ? parseFloat(c) : Si(n, s, c, p), d = parseFloat(l), e._pt = new dr(e._pt, o, s, u, d - u, Ur), e._pt.u = p || 0, e._props.push(s));
	Gi(o, r);
};
Xe(`padding,margin,Width,Radius`, function(e, t) {
	var n = `Top`, r = `Right`, i = `Bottom`, a = `Left`, o = (t < 3 ? [
		n,
		r,
		i,
		a
	] : [
		n + a,
		n + r,
		i + r,
		i + a
	]).map(function(n) {
		return t < 2 ? e + n : `border` + n + e;
	});
	Oi[t > 1 ? `border` + e : e] = function(e, t, n, r, i) {
		var a, s;
		if (arguments.length < 4) return a = o.map(function(t) {
			return Ci(e, t, n);
		}), s = a.join(` `), s.split(a[0]).length === 5 ? a[0] : s;
		a = (r + ``).split(` `), s = {}, o.forEach(function(e, t) {
			return s[e] = a[t] = a[t] || a[(t - 1) / 2 | 0];
		}), e.init(t, s, i);
	};
});
var qi = {
	name: `css`,
	register: pi,
	targetTest: function(e) {
		return e.style && e.nodeType;
	},
	init: function(e, t, n, r, i) {
		var a = this._props, o = e.style, s = n.vars.startAt, c, l, u, d, f, p, m, h, g, _, v, y, b, x, S, C, w;
		for (m in kr || pi(), this.styles = this.styles || si(e), C = this.styles.props, this.tween = n, t) if (m !== `autoRound` && (l = t[m], !(He[m] && Vn(m, t, n, r, e, i)))) {
			if (f = typeof l, p = Oi[m], f === `function` && (l = l.call(n, r, e, i), f = typeof l), f === `string` && ~l.indexOf(`random(`) && (l = nn(l)), p) p(this, e, m, l, n) && (S = 1);
			else if (m.substr(0, 2) === `--`) c = (getComputedStyle(e).getPropertyValue(m) + ``).trim(), l += ``, vn.lastIndex = 0, vn.test(c) || (h = zt(c), g = zt(l), g ? h !== g && (c = Si(e, m, c, g) + g) : h && (l += h)), this.add(o, `setProperty`, c, l, r, i, 0, 0, m), a.push(m), C.push(m, 0, o[m]);
			else if (f !== `undefined`) {
				if (s && m in s ? (c = typeof s[m] == `function` ? s[m].call(n, r, e, i) : s[m], oe(c) && ~c.indexOf(`random(`) && (c = nn(c)), zt(c + ``) || c === `auto` || (c += ee.units[m] || zt(Ci(e, m)) || ``), (c + ``).charAt(1) === `=` && (c = Ci(e, m))) : c = Ci(e, m), d = parseFloat(c), _ = f === `string` && l.charAt(1) === `=` && l.substr(0, 2), _ && (l = l.substr(2)), u = parseFloat(l), m in Hr && (m === `autoAlpha` && (d === 1 && Ci(e, `visibility`) === `hidden` && u && (d = 0), C.push(`visibility`, 0, o.visibility), yi(this, o, `visibility`, d ? `inherit` : `hidden`, u ? `inherit` : `hidden`, !u)), m !== `scale` && m !== `transform` && (m = Hr[m], ~m.indexOf(`,`) && (m = m.split(`,`)[0]))), v = m in Pr) {
					if (this.styles.save(m), w = l, f === `string` && l.substring(0, 6) === `var(--`) {
						if (l = ui(e, l.substring(4, l.indexOf(`)`))), l.substring(0, 5) === `calc(`) {
							var T = e.style.perspective;
							e.style.perspective = l, l = ui(e, `perspective`), T ? e.style.perspective = T : vi(e, `perspective`);
						}
						u = parseFloat(l);
					}
					if (y || (b = e._gsap, b.renderTransform && !t.parseTransform || Fi(e, t.parseTransform), x = t.smoothOrigin !== !1 && b.smooth, y = this._pt = new dr(this._pt, o, ni, 0, 1, b.renderTransform, b, 0, -1), y.dep = 1), m === `scale`) this._pt = new dr(this._pt, b, `scaleY`, b.scaleY, (_ ? Qe(b.scaleY, _ + u) : u) - b.scaleY || 0, Ur), this._pt.u = 0, a.push(`scaleY`, m), m += `X`;
					else if (m === `transformOrigin`) {
						C.push(ri, 0, o[ri]), l = Ei(l), b.svg ? Pi(e, l, 0, x, 0, this) : (g = parseFloat(l.split(` `)[2]) || 0, g !== b.zOrigin && yi(this, b, `zOrigin`, b.zOrigin, g), yi(this, o, m, Ii(c), Ii(l)));
						continue;
					} else if (m === `svgOrigin`) {
						Pi(e, l, 1, x, 0, this);
						continue;
					} else if (m in Ai) {
						Wi(this, b, m, d, _ ? Qe(d, _ + l) : l);
						continue;
					} else if (m === `smoothOrigin`) {
						yi(this, b, `smooth`, b.smooth, l);
						continue;
					} else if (m === `force3D`) {
						b[m] = l;
						continue;
					} else if (m === `transform`) {
						Ki(this, l, e);
						continue;
					}
				} else m in o || (m = fi(m) || m);
				if (v || (u || u === 0) && (d || d === 0) && !Vr.test(l) && m in o) h = (c + ``).substr((d + ``).length), u ||= 0, g = zt(l) || (m in ee.units ? ee.units[m] : h), h !== g && (d = Si(e, m, c, g)), this._pt = new dr(this._pt, v ? b : o, m, d, (_ ? Qe(d, _ + u) : u) - d, !v && (g === `px` || m === `zIndex`) && t.autoRound !== !1 ? qr : Ur), this._pt.u = g || 0, v && w !== l ? (this._pt.b = c, this._pt.e = w, this._pt.r = Kr) : h !== g && g !== `%` && (this._pt.b = c, this._pt.r = Gr);
				else if (m in o) wi.call(this, e, m, c, _ ? _ + l : l);
				else if (m in e) this.add(e, m, c || e[m], _ ? _ + l : l, r, i);
				else if (m !== `parseTransform`) {
					je(m, l);
					continue;
				}
				v || (m in o ? C.push(m, 0, o[m]) : typeof e[m] == `function` ? C.push(m, 2, e[m]()) : C.push(m, 1, c || e[m])), a.push(m);
			}
		}
		S && ur(this);
	},
	render: function(e, t) {
		if (t.tween._time || !Mr()) for (var n = t._pt; n;) n.r(e, n.d), n = n._next;
		else t.styles.revert();
	},
	get: Ci,
	aliases: Hr,
	getSetter: function(e, t, n) {
		var r = Hr[t];
		return r && r.indexOf(`,`) < 0 && (t = r), t in Pr && t !== ri && (e._gsap.x || Ci(e, `x`)) ? n && jr === n ? t === `scale` ? $r : Qr : (jr = n || {}) && (t === `scale` ? ei : ti) : e.style && !le(e.style[t]) ? Xr : ~t.indexOf(`-`) ? Zr : nr(e, t);
	},
	core: {
		_removeProperty: vi,
		_getMatrix: Ni
	}
};
Tr.utils.checkPrefix = fi, Tr.core.getStyleSaver = si, (function(e, t, n, r) {
	var i = Xe(e + `,` + t + `,` + n, function(e) {
		Pr[e] = 1;
	});
	Xe(t, function(e) {
		ee.units[e] = `deg`, Ai[e] = 1;
	}), Hr[i[13]] = e + `,` + t, Xe(r, function(e) {
		var t = e.split(`:`);
		Hr[t[1]] = i[t[0]];
	});
})(`x,y,z,scale,scaleX,scaleY,xPercent,yPercent`, `rotation,rotationX,rotationY,skewX,skewY`, `transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective`, `0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY`), Xe(`x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective`, function(e) {
	ee.units[e] = `px`;
}), Tr.registerPlugin(qi);
var B = Tr.registerPlugin(qi) || Tr;
B.core.Tween;
var V = (e, t, n = 0) => [
	e,
	t,
	n
];
var Ji = (e, ...t) => t.slice(1).map((n, r) => ({
	t: `rod`,
	a: V(...t[r]),
	b: V(...n),
	r: e,
	k: .04
}));
var Yi = (e, t) => Array.from({ length: e }, (n, r) => t(Math.cos(r / e * 2 * Math.PI), Math.sin(r / e * 2 * Math.PI), r));
var Xi = (e, t) => {
	let n = Math.cos(e * Math.PI / 180), r = Math.sin(e * Math.PI / 180), i = (e) => [
		e[0] * n - e[1] * r,
		e[0] * r + e[1] * n,
		...e.slice(2)
	];
	return t.map((t) => t.t === `rod` ? {
		...t,
		a: i(t.a),
		b: i(t.b)
	} : t.t === `poly` ? {
		...t,
		pts: t.pts.map(i)
	} : {
		...t,
		p: i(t.p),
		rot: [
			t.rot?.[0] ?? 0,
			t.rot?.[1] ?? 0,
			(t.rot?.[2] ?? 0) + e
		]
	});
};
var Zi = Array.from({ length: 40 }, (e, t) => {
	let n = t / 40 * 2 * Math.PI;
	return [Math.sin(n) ** 3, (13 * Math.cos(n) - 5 * Math.cos(2 * n) - 2 * Math.cos(3 * n) - Math.cos(4 * n)) / 15];
});
var Qi = Array.from({ length: 10 }, (e, t) => {
	let n = t / 10 * 2 * Math.PI, r = t % 2 ? .5 : 1;
	return [Math.sin(n) * r, Math.cos(n) * r];
});
var $i = {
	ball: {},
	magnifier: {
		work: `scan`,
		face: [
			-.2,
			.42,
			.27
		],
		parts: [
			{
				t: `ring`,
				p: V(-.2, .36),
				r: .62,
				w: .17
			},
			{
				t: `disc`,
				p: V(-.2, .36),
				r: .6,
				h: .15,
				e: .12,
				k: .1
			},
			{
				t: `rod`,
				a: V(.3, -.18),
				b: V(.8, -.82),
				r: .15,
				r2: .2
			}
		]
	},
	pencil: {
		work: `scribble`,
		parts: [
			{
				t: `rod`,
				a: V(.34, .86),
				b: V(-.2, -.38),
				r: .3,
				k: .04
			},
			{
				t: `rod`,
				a: V(-.2, -.38),
				b: V(-.52, -1.12),
				r: .3,
				r2: .05,
				k: .06
			},
			{
				t: `ring`,
				p: V(.26, .67),
				r: .3,
				w: .055,
				rot: [
					90,
					0,
					-23.5
				],
				cut: !0,
				k: .04
			},
			{
				t: `ring`,
				p: V(-.2, -.38),
				r: .31,
				w: .04,
				rot: [
					90,
					0,
					-23.5
				],
				cut: !0,
				k: .04
			}
		]
	},
	code: {
		work: `pump`,
		face: [
			0,
			.06,
			.2
		],
		parts: [
			...Ji(.17, [-.62, .62], [-1.12, .02], [-.62, -.6]),
			...Ji(.17, [.62, .62], [1.12, .02], [.62, -.6]),
			{
				t: `egg`,
				p: V(0, 0),
				s: [
					.5,
					.56,
					.34
				],
				k: .2
			}
		]
	},
	pin: {
		work: `hop`,
		face: [
			0,
			.42,
			.24
		],
		parts: [{
			t: `ball`,
			p: V(0, .4),
			r: .66
		}, {
			t: `rod`,
			a: V(0, .22),
			b: V(0, -1.12),
			r: .5,
			r2: .04,
			k: .12
		}]
	},
	coin: {
		work: `spin`,
		face: [
			0,
			.04,
			.24
		],
		parts: [
			{
				t: `disc`,
				p: V(0, 0),
				r: .94,
				h: .22,
				e: .1
			},
			{
				t: `ring`,
				p: V(0, 0, .24),
				r: .7,
				w: .065,
				cut: !0,
				k: .06
			},
			{
				t: `ring`,
				p: V(0, 0, -.24),
				r: .7,
				w: .065,
				cut: !0,
				k: .06
			}
		]
	},
	book: {
		work: `rock`,
		face: [
			0,
			.16,
			.36
		],
		parts: [
			{
				t: `box`,
				p: V(-.52, 0, .1),
				s: [
					.54,
					.68,
					.17
				],
				e: .1,
				rot: [
					0,
					22,
					0
				],
				k: .05
			},
			{
				t: `box`,
				p: V(.52, 0, .1),
				s: [
					.54,
					.68,
					.17
				],
				e: .1,
				rot: [
					0,
					-22,
					0
				],
				k: .05
			},
			{
				t: `rod`,
				a: V(0, .6, .15),
				b: V(0, -.6, .15),
				r: .07,
				cut: !0,
				k: .08
			}
		]
	},
	heart: {
		work: `pump`,
		face: [
			0,
			.18,
			.24
		],
		parts: [{
			t: `poly`,
			pts: Zi,
			h: .34,
			e: .3
		}]
	},
	bulb: {
		work: `pump`,
		face: [
			0,
			.44,
			.22
		],
		parts: [
			{
				t: `ball`,
				p: V(0, .38),
				r: .68
			},
			{
				t: `rod`,
				a: V(0, 0),
				b: V(0, -.5),
				r: .38,
				r2: .32,
				k: .2
			},
			{
				t: `ring`,
				p: V(0, -.52),
				r: .31,
				w: .1,
				rot: [
					90,
					0,
					0
				],
				k: .03
			},
			{
				t: `ring`,
				p: V(0, -.74),
				r: .28,
				w: .1,
				rot: [
					90,
					0,
					0
				],
				k: .03
			},
			{
				t: `ball`,
				p: V(0, -.9),
				r: .2,
				k: .06
			}
		]
	},
	clock: {
		work: `rock`,
		face: [
			0,
			.1,
			.22
		],
		parts: [
			{
				t: `disc`,
				p: V(0, 0),
				r: .76,
				h: .28,
				e: .14
			},
			{
				t: `ring`,
				p: V(0, 0, .3),
				r: .6,
				w: .06,
				cut: !0,
				k: .05
			},
			{
				t: `egg`,
				p: V(-.52, .82),
				s: [
					.3,
					.22,
					.24
				],
				rot: [
					0,
					0,
					34
				],
				k: .05
			},
			{
				t: `egg`,
				p: V(.52, .82),
				s: [
					.3,
					.22,
					.24
				],
				rot: [
					0,
					0,
					-34
				],
				k: .05
			},
			{
				t: `rod`,
				a: V(-.42, -.6),
				b: V(-.62, -.92),
				r: .12,
				k: .06
			},
			{
				t: `rod`,
				a: V(.42, -.6),
				b: V(.62, -.92),
				r: .12,
				k: .06
			}
		]
	},
	chart: {
		work: `pump`,
		face: [
			.74,
			.5,
			.13
		],
		parts: [
			{
				t: `box`,
				p: V(-.74, -.52),
				s: [
					.27,
					.4,
					.27
				],
				e: .12,
				k: .02
			},
			{
				t: `box`,
				p: V(0, -.24),
				s: [
					.27,
					.68,
					.27
				],
				e: .12,
				k: .02
			},
			{
				t: `box`,
				p: V(.74, .08),
				s: [
					.27,
					1,
					.27
				],
				e: .12,
				k: .02
			},
			{
				t: `box`,
				p: V(0, -.86),
				s: [
					1.06,
					.1,
					.3
				],
				e: .09,
				k: .06
			}
		]
	},
	shield: {
		work: `rock`,
		face: [
			0,
			.2,
			.25
		],
		parts: [{
			t: `poly`,
			h: .27,
			e: .2,
			pts: [
				[0, 1.02],
				[.36, .84],
				[.84, .76],
				[.82, .1],
				[.62, -.48],
				[0, -1.02],
				[-.62, -.48],
				[-.82, .1],
				[-.84, .76],
				[-.36, .84]
			]
		}]
	},
	brush: {
		work: `scribble`,
		face: [
			.2,
			.28,
			.12
		],
		parts: [
			{
				t: `rod`,
				a: V(.62, 1.06),
				b: V(.02, -.12),
				r: .13,
				r2: .24,
				k: .04
			},
			{
				t: `egg`,
				p: V(-.22, -.56),
				s: [
					.3,
					.54,
					.28
				],
				rot: [
					0,
					0,
					-27
				],
				k: .06
			},
			{
				t: `ring`,
				p: V(-.02, -.17),
				r: .24,
				w: .045,
				rot: [
					90,
					0,
					-27
				],
				cut: !0,
				k: .04
			}
		]
	},
	chat: {
		work: `pump`,
		face: [
			0,
			.2,
			.28
		],
		parts: [{
			t: `box`,
			p: V(0, .18),
			s: [
				.98,
				.66,
				.3
			],
			e: .28
		}, {
			t: `rod`,
			a: V(-.44, -.3),
			b: V(-.62, -.86),
			r: .26,
			r2: .05,
			k: .1
		}]
	},
	rocket: {
		work: `hop`,
		face: [
			0,
			.34,
			.16
		],
		parts: [
			{
				t: `egg`,
				p: V(0, .16),
				s: [
					.46,
					1.02,
					.46
				]
			},
			{
				t: `poly`,
				h: .1,
				e: .06,
				k: .08,
				pts: [
					[.3, -.14],
					[.84, -.6],
					[.84, -.96],
					[.28, -.66],
					[-.28, -.66],
					[-.84, -.96],
					[-.84, -.6],
					[-.3, -.14]
				]
			},
			{
				t: `rod`,
				a: V(0, -.7),
				b: V(0, -.92),
				r: .26,
				r2: .3,
				k: .05
			},
			{
				t: `ball`,
				p: V(0, -1.24),
				r: .2,
				cut: !0,
				k: .08
			}
		]
	},
	gear: {
		work: `spin`,
		face: [
			0,
			.02,
			.25
		],
		parts: [{
			t: `disc`,
			p: V(0, 0),
			r: .72,
			h: .25,
			e: .1
		}, ...Yi(8, (e, t, n) => ({
			t: `box`,
			p: V(e * .8, t * .8),
			s: [
				.24,
				.17,
				.22
			],
			e: .08,
			rot: [
				0,
				0,
				n * 45
			],
			k: .06
		}))]
	},
	wrench: {
		work: `scribble`,
		face: [
			.44,
			.52,
			.17
		],
		parts: [
			{
				t: `rod`,
				a: V(-.6, -.7),
				b: V(.3, .34),
				r: .2,
				k: .05
			},
			{
				t: `disc`,
				p: V(.44, .5),
				r: .5,
				h: .22,
				e: .12,
				k: .12
			},
			{
				t: `box`,
				p: V(.78, .9),
				s: [
					.17,
					.36,
					.5
				],
				e: .05,
				rot: [
					0,
					0,
					-41
				],
				cut: !0,
				k: .06
			},
			{
				t: `ball`,
				p: V(-.64, -.75),
				r: .3,
				k: .08
			}
		]
	},
	music: {
		work: `rock`,
		face: [
			-.02,
			.72,
			.2
		],
		parts: [
			{
				t: `egg`,
				p: V(-.62, -.68),
				s: [
					.36,
					.28,
					.28
				],
				rot: [
					0,
					0,
					20
				]
			},
			{
				t: `egg`,
				p: V(.5, -.5),
				s: [
					.36,
					.28,
					.28
				],
				rot: [
					0,
					0,
					20
				]
			},
			{
				t: `rod`,
				a: V(-.34, -.6),
				b: V(-.34, .7),
				r: .11,
				k: .05
			},
			{
				t: `rod`,
				a: V(.78, -.42),
				b: V(.78, .86),
				r: .11,
				k: .05
			},
			{
				t: `rod`,
				a: V(-.34, .66),
				b: V(.78, .86),
				r: .22,
				k: .05
			}
		]
	},
	camera: {
		work: `scan`,
		face: [
			0,
			0,
			.17
		],
		parts: [
			{
				t: `box`,
				p: V(0, -.06),
				s: [
					1.02,
					.64,
					.3
				],
				e: .16
			},
			{
				t: `box`,
				p: V(-.1, .62),
				s: [
					.34,
					.2,
					.24
				],
				e: .1,
				k: .08
			},
			{
				t: `disc`,
				p: V(0, -.08, .3),
				r: .45,
				h: .22,
				e: .1,
				k: .05
			},
			{
				t: `ball`,
				p: V(.74, .62),
				r: .13,
				k: .05
			}
		]
	},
	chef: {
		work: `hop`,
		face: [
			0,
			-.42,
			.22
		],
		parts: [
			{
				t: `ball`,
				p: V(-.5, .42),
				r: .44
			},
			{
				t: `ball`,
				p: V(.5, .42),
				r: .44
			},
			{
				t: `ball`,
				p: V(0, .6),
				r: .52
			},
			{
				t: `ball`,
				p: V(0, .34, .2),
				r: .46
			},
			{
				t: `rod`,
				a: V(0, .1),
				b: V(0, -.62),
				r: .56,
				r2: .5,
				k: .16
			},
			{
				t: `box`,
				p: V(0, -1.2),
				s: [
					1,
					.36,
					1
				],
				e: .02,
				cut: !0,
				k: .12
			}
		]
	},
	scales: {
		work: `rock`,
		face: [
			0,
			.6,
			.14
		],
		parts: [
			{
				t: `rod`,
				a: V(0, .7),
				b: V(0, -.82),
				r: .13
			},
			{
				t: `ball`,
				p: V(0, .62),
				r: .34,
				k: .08
			},
			{
				t: `rod`,
				a: V(-.82, .56),
				b: V(.82, .56),
				r: .1,
				k: .06
			},
			{
				t: `rod`,
				a: V(-.82, .5),
				b: V(-.82, -.06),
				r: .055,
				k: .03
			},
			{
				t: `rod`,
				a: V(.82, .5),
				b: V(.82, -.06),
				r: .055,
				k: .03
			},
			{
				t: `egg`,
				p: V(-.82, -.2),
				s: [
					.42,
					.2,
					.38
				],
				k: .04
			},
			{
				t: `egg`,
				p: V(.82, -.2),
				s: [
					.42,
					.2,
					.38
				],
				k: .04
			},
			{
				t: `box`,
				p: V(0, -.9),
				s: [
					.52,
					.12,
					.36
				],
				e: .1,
				k: .08
			}
		]
	},
	megaphone: {
		work: `pump`,
		face: [
			.4,
			.2,
			.18
		],
		parts: [
			{
				t: `rod`,
				a: V(-.72, .02),
				b: V(.46, .22),
				r: .22,
				r2: .66
			},
			{
				t: `egg`,
				p: V(1.06, .32),
				s: [
					.4,
					.62,
					.62
				],
				rot: [
					0,
					0,
					9.6
				],
				cut: !0,
				k: .08
			},
			{
				t: `rod`,
				a: V(-.36, -.1),
				b: V(-.22, -.82),
				r: .16,
				k: .06
			},
			{
				t: `ball`,
				p: V(-.84, 0),
				r: .26,
				k: .06
			}
		]
	},
	cup: {
		work: `rock`,
		face: [
			-.12,
			0,
			.25
		],
		parts: [
			{
				t: `rod`,
				a: V(-.12, .3),
				b: V(-.12, -.3),
				r: .68,
				r2: .56
			},
			{
				t: `box`,
				p: V(-.12, 1.1),
				s: [
					1,
					.5,
					1
				],
				e: .02,
				cut: !0,
				k: .06
			},
			{
				t: `egg`,
				p: V(-.12, .62),
				s: [
					.5,
					.26,
					.5
				],
				cut: !0,
				k: .08
			},
			{
				t: `ring`,
				p: V(.66, 0),
				r: .32,
				w: .12,
				k: .05
			},
			{
				t: `box`,
				p: V(-.12, -1.16),
				s: [
					1,
					.4,
					1
				],
				e: .02,
				cut: !0,
				k: .1
			}
		]
	},
	house: {
		work: `hop`,
		face: [
			0,
			-.12,
			.24
		],
		parts: [
			{
				t: `box`,
				p: V(0, -.38),
				s: [
					.7,
					.56,
					.42
				],
				e: .1
			},
			{
				t: `poly`,
				pts: [
					[0, 1.02],
					[1.04, .14],
					[.92, .02],
					[-.92, .02],
					[-1.04, .14]
				],
				h: .5,
				e: .1,
				k: .06
			},
			{
				t: `box`,
				p: V(.56, .7),
				s: [
					.13,
					.28,
					.14
				],
				e: .05,
				k: .05
			}
		]
	},
	plane: {
		work: `rock`,
		face: [
			0,
			.12,
			.17
		],
		parts: [
			{
				t: `egg`,
				p: V(0, .08),
				s: [
					.4,
					.44,
					.96
				]
			},
			{
				t: `box`,
				p: V(0, -.02, -.05),
				s: [
					1.16,
					.08,
					.3
				],
				e: .07,
				k: .12
			},
			{
				t: `box`,
				p: V(0, .56, -.74),
				s: [
					.08,
					.36,
					.18
				],
				e: .07,
				k: .1
			},
			{
				t: `box`,
				p: V(0, .2, -.82),
				s: [
					.5,
					.07,
					.16
				],
				e: .06,
				k: .1
			},
			{
				t: `ball`,
				p: V(-.56, -.2, .06),
				r: .18,
				k: .05
			},
			{
				t: `ball`,
				p: V(.56, -.2, .06),
				r: .18,
				k: .05
			}
		]
	},
	trophy: {
		work: `hop`,
		face: [
			0,
			.42,
			.2
		],
		parts: [
			{
				t: `rod`,
				a: V(0, .62),
				b: V(0, .2),
				r: .58,
				r2: .4
			},
			{
				t: `box`,
				p: V(0, 1.36),
				s: [
					1,
					.5,
					1
				],
				e: .02,
				cut: !0,
				k: .08
			},
			{
				t: `ring`,
				p: V(-.62, .46),
				r: .26,
				w: .09,
				k: .04
			},
			{
				t: `ring`,
				p: V(.62, .46),
				r: .26,
				w: .09,
				k: .04
			},
			{
				t: `rod`,
				a: V(0, -.1),
				b: V(0, -.66),
				r: .15,
				k: .12
			},
			{
				t: `box`,
				p: V(0, -.82),
				s: [
					.5,
					.16,
					.36
				],
				e: .1,
				k: .08
			}
		]
	},
	mail: {
		work: `hop`,
		face: [
			0,
			-.4,
			.26
		],
		parts: [
			{
				t: `box`,
				p: V(0, 0),
				s: [
					1.08,
					.74,
					.25
				],
				e: .14
			},
			{
				t: `poly`,
				pts: [
					[-.98, .7],
					[0, -.02],
					[.98, .7]
				],
				h: .06,
				e: .04,
				z: .27,
				k: .03
			},
			{
				t: `rod`,
				a: V(-1.02, .6, .27),
				b: V(0, -.14, .27),
				r: .07,
				cut: !0,
				k: .04
			},
			{
				t: `rod`,
				a: V(1.02, .6, .27),
				b: V(0, -.14, .27),
				r: .07,
				cut: !0,
				k: .04
			}
		]
	},
	flask: {
		work: `rock`,
		face: [
			0,
			-.36,
			.26
		],
		parts: [
			{
				t: `rod`,
				a: V(0, .3),
				b: V(0, -.4),
				r: .22,
				r2: .66
			},
			{
				t: `rod`,
				a: V(0, .2),
				b: V(0, .84),
				r: .23,
				k: .1
			},
			{
				t: `ring`,
				p: V(0, .92),
				r: .24,
				w: .1,
				rot: [
					90,
					0,
					0
				],
				k: .05
			},
			{
				t: `box`,
				p: V(0, -1.26),
				s: [
					1,
					.36,
					1
				],
				e: .02,
				cut: !0,
				k: .12
			}
		]
	},
	key: {
		work: `scan`,
		face: [
			0,
			.56,
			.18
		],
		parts: [
			{
				t: `ball`,
				p: V(0, .54),
				r: .52
			},
			{
				t: `rod`,
				a: V(0, .2),
				b: V(0, -.98),
				r: .15,
				k: .1
			},
			{
				t: `rod`,
				a: V(0, -.54),
				b: V(.36, -.54),
				r: .12,
				k: .04
			},
			{
				t: `rod`,
				a: V(0, -.9),
				b: V(.42, -.9),
				r: .12,
				k: .04
			}
		]
	},
	tick: {
		work: `hop`,
		face: [
			-.2,
			-.5,
			.17
		],
		parts: [{
			t: `rod`,
			a: V(-.82, .06),
			b: V(-.22, -.52),
			r: .31
		}, {
			t: `rod`,
			a: V(-.22, -.52),
			b: V(.86, .66),
			r: .31,
			k: .05
		}]
	},
	star: {
		work: `spin`,
		face: [
			0,
			.06,
			.2
		],
		parts: [{
			t: `poly`,
			pts: Qi,
			h: .3,
			e: .2
		}]
	},
	dumbbell: {
		work: `pump`,
		face: [
			0,
			0,
			.17
		],
		parts: [
			{
				t: `rod`,
				a: V(-.8, 0),
				b: V(.8, 0),
				r: .24
			},
			{
				t: `disc`,
				p: V(-.72, 0),
				r: .6,
				h: .17,
				e: .12,
				rot: [
					0,
					90,
					0
				],
				k: .05
			},
			{
				t: `disc`,
				p: V(.72, 0),
				r: .6,
				h: .17,
				e: .12,
				rot: [
					0,
					90,
					0
				],
				k: .05
			},
			{
				t: `disc`,
				p: V(-1.04, 0),
				r: .42,
				h: .13,
				e: .1,
				rot: [
					0,
					90,
					0
				],
				k: .05
			},
			{
				t: `disc`,
				p: V(1.04, 0),
				r: .42,
				h: .13,
				e: .1,
				rot: [
					0,
					90,
					0
				],
				k: .05
			}
		]
	},
	cloud: {
		work: `rock`,
		face: [
			0,
			.06,
			.25
		],
		parts: [
			{
				t: `ball`,
				p: V(-.64, -.16),
				r: .42
			},
			{
				t: `ball`,
				p: V(.66, -.12),
				r: .46
			},
			{
				t: `ball`,
				p: V(-.14, .2),
				r: .58
			},
			{
				t: `ball`,
				p: V(.34, .1),
				r: .48
			},
			{
				t: `rod`,
				a: V(-.6, -.3),
				b: V(.6, -.3),
				r: .3,
				k: .12
			}
		]
	},
	headset: {
		work: `pump`,
		face: [
			0,
			.06,
			.24
		],
		parts: [
			{
				t: `ring`,
				p: V(0, .06),
				r: .86,
				w: .11
			},
			{
				t: `box`,
				p: V(0, -.9),
				s: [
					1.3,
					.86,
					.6
				],
				e: .02,
				cut: !0,
				k: .04
			},
			{
				t: `egg`,
				p: V(0, -.04),
				s: [
					.68,
					.7,
					.46
				],
				k: .03
			},
			{
				t: `disc`,
				p: V(-.86, -.04),
				r: .34,
				h: .17,
				e: .11,
				rot: [
					0,
					90,
					0
				],
				k: .05
			},
			{
				t: `disc`,
				p: V(.86, -.04),
				r: .34,
				h: .17,
				e: .11,
				rot: [
					0,
					90,
					0
				],
				k: .05
			},
			{
				t: `rod`,
				a: V(-.9, -.26, .06),
				b: V(-.7, -.62, .34),
				r: .07,
				k: .04
			},
			{
				t: `rod`,
				a: V(-.7, -.62, .34),
				b: V(-.26, -.6, .6),
				r: .07,
				k: .03
			},
			{
				t: `egg`,
				p: V(-.18, -.57, .62),
				s: [
					.17,
					.12,
					.12
				],
				k: .03
			}
		]
	},
	people: {
		work: `hop`,
		face: [
			0,
			.4,
			.15
		],
		parts: [
			{
				t: `egg`,
				p: V(0, -.62),
				s: [
					.68,
					.62,
					.44
				]
			},
			{
				t: `egg`,
				p: V(-.8, -.6, -.16),
				s: [
					.46,
					.48,
					.34
				],
				k: .02
			},
			{
				t: `egg`,
				p: V(.8, -.6, -.16),
				s: [
					.46,
					.48,
					.34
				],
				k: .02
			},
			{
				t: `box`,
				p: V(0, -1.2),
				s: [
					1.5,
					.42,
					1
				],
				e: .02,
				cut: !0,
				k: .1
			},
			{
				t: `ball`,
				p: V(0, .4),
				r: .46,
				k: .02
			},
			{
				t: `ball`,
				p: V(-.8, .14, -.16),
				r: .31,
				k: .02
			},
			{
				t: `ball`,
				p: V(.8, .14, -.16),
				r: .31,
				k: .02
			}
		]
	},
	calculator: {
		work: `pump`,
		face: [
			0,
			.54,
			.22
		],
		parts: [
			{
				t: `box`,
				p: V(0, 0),
				s: [
					.74,
					1,
					.22
				],
				e: .14
			},
			{
				t: `box`,
				p: V(0, .54, .3),
				s: [
					.54,
					.27,
					.13
				],
				e: .08,
				cut: !0,
				k: .05
			},
			...[
				-.4,
				0,
				.4
			].flatMap((e) => [
				.04,
				-.3,
				-.64
			].map((t) => ({
				t: `egg`,
				p: V(e, t, .2),
				s: [
					.145,
					.125,
					.12
				],
				k: .02
			})))
		]
	},
	cap: {
		work: `rock`,
		face: [
			0,
			-.2,
			.2
		],
		parts: [
			{
				t: `rod`,
				a: V(0, .14),
				b: V(0, -.36),
				r: .56,
				r2: .64
			},
			{
				t: `box`,
				p: V(0, -.98),
				s: [
					1,
					.42,
					1
				],
				e: .02,
				cut: !0,
				k: .12
			},
			{
				t: `poly`,
				p: V(0, .48, 0),
				pts: [
					[0, 1.1],
					[1.1, 0],
					[0, -1.1],
					[-1.1, 0]
				],
				h: .1,
				e: .08,
				rot: [
					-74,
					0,
					0
				],
				k: .05
			},
			{
				t: `egg`,
				p: V(0, .6, .03),
				s: [
					.13,
					.08,
					.13
				],
				k: .03
			},
			{
				t: `rod`,
				a: V(0, .62, .04),
				b: V(.84, .5, .2),
				r: .055,
				k: .03
			},
			{
				t: `rod`,
				a: V(.84, .5, .22),
				b: V(.88, -.12, .26),
				r: .06,
				k: .02
			},
			{
				t: `rod`,
				a: V(.88, -.1, .26),
				b: V(.89, -.4, .26),
				r: .09,
				r2: .15,
				k: .03
			}
		]
	},
	nib: {
		work: `scribble`,
		face: [
			.2,
			.3,
			.16
		],
		parts: Xi(-32, [
			{
				t: `poly`,
				h: .23,
				e: .15,
				pts: [
					[0, -1.2],
					[.15, -.8],
					[.36, -.4],
					[.57, -.04],
					[.6, .2],
					[.44, .62],
					[-.44, .62],
					[-.6, .2],
					[-.57, -.04],
					[-.36, -.4],
					[-.15, -.8]
				]
			},
			{
				t: `box`,
				p: V(0, .82),
				s: [
					.52,
					.2,
					.28
				],
				e: .11,
				k: .03
			},
			{
				t: `rod`,
				a: V(0, -.2, -.5),
				b: V(0, -.2, .5),
				r: .15,
				cut: !0,
				k: .05
			},
			{
				t: `box`,
				p: V(0, -.74, .16),
				s: [
					.04,
					.5,
					.16
				],
				e: .02,
				cut: !0,
				k: .03
			}
		])
	},
	phone: {
		work: `rock`,
		face: [
			-.24,
			-.24,
			.14
		],
		parts: [
			{
				t: `rod`,
				a: V(-.66, .62),
				b: V(-.56, .16),
				r: .25
			},
			{
				t: `rod`,
				a: V(-.56, .16),
				b: V(-.25, -.25),
				r: .25,
				r2: .28,
				k: .05
			},
			{
				t: `rod`,
				a: V(-.25, -.25),
				b: V(.16, -.56),
				r: .28,
				r2: .25,
				k: .05
			},
			{
				t: `rod`,
				a: V(.16, -.56),
				b: V(.62, -.66),
				r: .25,
				k: .05
			},
			{
				t: `box`,
				p: V(-.42, .78),
				s: [
					.4,
					.27,
					.33
				],
				e: .16,
				rot: [
					0,
					0,
					-14
				],
				k: .07
			},
			{
				t: `box`,
				p: V(.78, -.42),
				s: [
					.27,
					.4,
					.33
				],
				e: .16,
				rot: [
					0,
					0,
					14
				],
				k: .07
			}
		]
	},
	calendar: {
		work: `hop`,
		face: [
			0,
			.04,
			.24
		],
		parts: [
			{
				t: `box`,
				p: V(0, -.12),
				s: [
					.92,
					.82,
					.2
				],
				e: .14
			},
			{
				t: `rod`,
				a: V(-1, .4, .22),
				b: V(1, .4, .22),
				r: .07,
				cut: !0,
				k: .05
			},
			{
				t: `rod`,
				a: V(-.44, .58),
				b: V(-.44, .94),
				r: .12,
				k: .04
			},
			{
				t: `rod`,
				a: V(.44, .58),
				b: V(.44, .94),
				r: .12,
				k: .04
			},
			...[
				-.54,
				-.18,
				.18,
				.54
			].flatMap((e) => [-.36, -.66].map((t) => ({
				t: `box`,
				p: V(e, t, .2),
				s: [
					.12,
					.095,
					.1
				],
				e: .06,
				k: .02
			})))
		]
	},
	clipboard: {
		work: `scan`,
		face: [
			0,
			.28,
			.22
		],
		parts: [
			{
				t: `box`,
				p: V(0, -.1),
				s: [
					.78,
					.92,
					.17
				],
				e: .13
			},
			{
				t: `box`,
				p: V(0, .84),
				s: [
					.36,
					.14,
					.26
				],
				e: .1,
				k: .03
			},
			{
				t: `ball`,
				p: V(0, 1),
				r: .16,
				k: .05
			},
			{
				t: `rod`,
				a: V(-.32, -.4, .2),
				b: V(-.08, -.64, .2),
				r: .1,
				k: .02
			},
			{
				t: `rod`,
				a: V(-.08, -.64, .2),
				b: V(.38, -.14, .2),
				r: .1,
				k: .02
			}
		]
	},
	whistle: {
		work: `pump`,
		face: [
			-.26,
			-.16,
			.2
		],
		parts: [
			{
				t: `disc`,
				p: V(-.26, -.18),
				r: .64,
				h: .32,
				e: .16
			},
			{
				t: `box`,
				p: V(.44, .26),
				s: [
					.72,
					.2,
					.3
				],
				e: .1,
				k: .04
			},
			{
				t: `box`,
				p: V(.3, .5),
				s: [
					.13,
					.2,
					.5
				],
				e: .03,
				rot: [
					0,
					0,
					-24
				],
				cut: !0,
				k: .03
			},
			{
				t: `ring`,
				p: V(-.98, .12),
				r: .16,
				w: .07,
				k: .03
			}
		]
	},
	bell: {
		work: `pump`,
		face: [
			0,
			.06,
			.25
		],
		parts: [
			{
				t: `ball`,
				p: V(0, -.3),
				r: .88
			},
			{
				t: `box`,
				p: V(0, -1.4),
				s: [
					1.2,
					.9,
					1.2
				],
				e: .02,
				cut: !0,
				k: .06
			},
			{
				t: `disc`,
				p: V(0, -.6),
				r: .98,
				h: .12,
				e: .1,
				rot: [
					90,
					0,
					0
				],
				k: .02
			},
			{
				t: `rod`,
				a: V(0, .5),
				b: V(0, .7),
				r: .1,
				k: .04
			},
			{
				t: `egg`,
				p: V(0, .76),
				s: [
					.24,
					.13,
					.24
				],
				k: .02
			}
		]
	},
	briefcase: {
		work: `hop`,
		face: [
			0,
			.16,
			.26
		],
		parts: [
			{
				t: `box`,
				p: V(0, -.14),
				s: [
					1.04,
					.68,
					.28
				],
				e: .15
			},
			{
				t: `ring`,
				p: V(0, .54),
				r: .3,
				w: .1,
				k: .03
			},
			{
				t: `rod`,
				a: V(-1.1, -.22, .3),
				b: V(1.1, -.22, .3),
				r: .055,
				cut: !0,
				k: .04
			},
			{
				t: `box`,
				p: V(0, -.22, .28),
				s: [
					.15,
					.13,
					.08
				],
				e: .06,
				k: .02
			}
		]
	},
	question: {
		work: `hop`,
		face: [
			.02,
			.8,
			.2
		],
		parts: [...Ji(.27, [-.52, .34], [-.42, .62], [-.16, .79], [.16, .79], [.42, .62], [.47, .32], [.3, .08], [.08, -.08], [.02, -.28]), {
			t: `ball`,
			p: V(.02, -.92),
			r: .31,
			k: .02
		}]
	},
	football: {
		work: `spin`,
		face: [
			0,
			.12,
			.26
		],
		parts: [{
			t: `ball`,
			p: V(0, 0),
			r: 1,
			seams: !0
		}]
	},
	bed: {
		work: `rock`,
		face: [
			.16,
			.02,
			.2
		],
		parts: [
			{
				t: `box`,
				p: V(0, -.34),
				s: [
					1.1,
					.24,
					.5
				],
				e: .14
			},
			{
				t: `box`,
				p: V(-1, .06),
				s: [
					.13,
					.66,
					.52
				],
				e: .1,
				k: .05
			},
			{
				t: `egg`,
				p: V(-.6, .06),
				s: [
					.32,
					.22,
					.4
				],
				k: .05
			},
			{
				t: `egg`,
				p: V(.3, 0),
				s: [
					.78,
					.3,
					.5
				],
				k: .08
			}
		]
	}
};
function ea(e) {
	let t = (e ?? ``).trim();
	return Object.hasOwn($i, t.toLowerCase()) ? $i[t.toLowerCase()] : t && [...t].length <= 4 ? {
		glyph: t,
		work: `hop`
	} : $i.ball;
}
var H = 1.3;
var U = .44;
var W = 3.2;
var ta = (e, t, n) => {
	let r = Math.max(n - Math.abs(e - t), 0) / n;
	return Math.min(e, t) - r * r * n * .25;
};
function na(e, t, n, r) {
	let i = Math.hypot(e, t), a = Math.atan2(t, e), o = Math.min(1, Math.max(0, (i - .1) / .7)), s = 1 + o * o * (3 - 2 * o) * (.011 * Math.sin(3 * a + r) + .003 * Math.sin(5 * a - r * .8 + 1.3) + .013 * Math.sin(2 * a - r * .5)), c = Math.max(i / s, .001), l = Math.max(Math.abs(n) / U, .001), u = (c ** W + l ** W) ** (1 / W);
	return (u - 1) * .95 / (u ** -2.2 * Math.hypot(c ** 2.2 / s, l ** 2.2 / U));
}
var ra = (e, t, n) => -ta(-e, -t, n);
function ia(e, t, n, r, i, a, o) {
	let s = i[0] - r[0], c = i[1] - r[1], l = i[2] - r[2], u = Math.max(s * s + c * c + l * l, 1e-9), d = a - o, f = u - d * d, p = 1 / u, m = e - r[0], h = t - r[1], g = n - r[2], _ = m * s + h * c + g * l, v = _ - u, y = m * u - s * _, b = h * u - c * _, x = g * u - l * _, S = y * y + b * b + x * x, C = _ * _ * u, w = v * v * u, T = Math.sign(d) * d * d * S;
	return Math.sign(v) * f * w > T ? Math.sqrt(S + w) * p - o : Math.sign(_) * f * C < T ? Math.sqrt(S + C) * p - a : (Math.sqrt(Math.max(S * f * p, 0)) + _ * d) * p - a;
}
var aa = (e, t, n, r) => {
	let i = e + r, a = Math.abs(t) - n + r;
	return Math.min(Math.max(i, a), 0) + Math.hypot(Math.max(i, 0), Math.max(a, 0)) - r;
};
function oa(e) {
	return (t, n) => {
		let r = 1 / 0, i = 1;
		for (let a = 0, o = e.length - 1; a < e.length; o = a, a++) {
			let s = e[o][0] - e[a][0], c = e[o][1] - e[a][1], l = t - e[a][0], u = n - e[a][1], d = Math.min(Math.max((l * s + u * c) / (s * s + c * c), 0), 1);
			r = Math.min(r, (l - s * d) ** 2 + (u - c * d) ** 2);
			let f = n >= e[a][1], p = n < e[o][1], m = s * u > c * l;
			(f && p && m || !f && !p && !m) && (i = -i);
		}
		return i * Math.sqrt(r);
	};
}
var sa = (() => {
	let e = (1 + Math.sqrt(5)) / 2, t = [], n = .42, r = Math.cos(n), i = Math.sin(n), a = (e, n, a, o) => {
		let s = Math.hypot(e, n, a);
		t.push([
			e / s,
			(n * r - a * i) / s,
			(n * i + a * r) / s,
			o
		]);
	};
	for (let t of [-1, 1]) for (let n of [-e, e]) a(0, t, n, 0), a(t, n, 0, 0), a(n, 0, t, 0);
	for (let t of [-1, 1]) for (let n of [-1, 1]) {
		for (let e of [-1, 1]) a(t, n, e, .018);
		a(0, t / e, n * e, .018), a(t / e, n * e, 0, .018), a(t * e, 0, n / e, .018);
	}
	return t;
})();
function ca(e, t, n) {
	let r = -9, i = -9, a = 0;
	for (let o of sa) {
		let s = e * o[0] + t * o[1] + n * o[2] + o[3];
		s > r ? (i = r, r = s, a = o[3]) : s > i && (i = s);
	}
	let o = Math.min(1, (r - i) / .05);
	return Math.max(1 - o * o * (3 - 2 * o), a ? 0 : .45);
}
function la(e) {
	switch (e.t) {
		case `ball`: return e.seams ? (t, n, r) => {
			let i = Math.hypot(t, n, r);
			return i - e.r + .05 * ca(t / (i || 1), n / (i || 1), r / (i || 1));
		} : (t, n, r) => Math.hypot(t, n, r) - e.r;
		case `egg`: {
			let [t, n, r] = e.s;
			return (e, i, a) => {
				let o = Math.hypot(e / t, i / n, a / r), s = Math.hypot(e / (t * t), i / (n * n), a / (r * r));
				return s < 1e-6 ? -Math.min(t, n, r) : o * (o - 1) / s;
			};
		}
		case `box`: {
			let t = e.e ?? .08, [n, r, i] = e.s;
			return (e, a, o) => {
				let s = Math.abs(e) - n + t, c = Math.abs(a) - r + t, l = Math.abs(o) - i + t;
				return Math.hypot(Math.max(s, 0), Math.max(c, 0), Math.max(l, 0)) + Math.min(Math.max(s, c, l), 0) - t;
			};
		}
		case `rod`: return (t, n, r) => ia(t, n, r, e.a, e.b, e.r, e.r2 ?? e.r);
		case `ring`: return (t, n, r) => Math.hypot(Math.hypot(t, n) - e.r, r) - e.w;
		case `disc`: return (t, n, r) => aa(Math.hypot(t, n) - e.r, r, e.h, e.e ?? .08);
		case `poly`: {
			let t = oa(e.pts), n = e.z ?? 0;
			return (r, i, a) => aa(t(r, i), a - n, e.h, e.e ?? .08);
		}
	}
}
function ua(e) {
	let t = la(e), n = `p` in e && e.p || [
		0,
		0,
		0
	];
	if (!e.rot) return n[0] || n[1] || n[2] ? (e, r, i) => t(e - n[0], r - n[1], i - n[2]) : t;
	let [r, i, a] = e.rot.map((e) => e * Math.PI / 180), o = Math.cos(r), s = Math.sin(r), c = Math.cos(i), l = Math.sin(i), u = Math.cos(a), d = Math.sin(a), f = [
		u * c,
		u * l * s - d * o,
		u * l * o + d * s,
		d * c,
		d * l * s + u * o,
		d * l * o - u * s,
		-l,
		c * s,
		c * o
	];
	return (e, r, i) => {
		let a = e - n[0], o = r - n[1], s = i - n[2];
		return t(f[0] * a + f[3] * o + f[6] * s, f[1] * a + f[4] * o + f[7] * s, f[2] * a + f[5] * o + f[8] * s);
	};
}
function da(e) {
	let t = e.map(ua), n = e.map((e) => e.k ?? .08), r = e.map((e) => !!e.cut);
	return (e, i, a) => {
		let o = t[0](e, i, a);
		for (let s = 1; s < t.length; s++) o = r[s] ? ra(o, -t[s](e, i, a), n[s]) : ta(o, t[s](e, i, a), n[s]);
		return o;
	};
}
var G = 160;
function fa(e) {
	let t = /* @__PURE__ */ new Float32Array(25600), n = new Float32Array(G), r = new Int16Array(G), i = /* @__PURE__ */ new Float32Array(161);
	for (let n = 0; n < t.length; n++) t[n] = e[n] ? 0 : 1e6;
	let a = (e, a) => {
		for (let r = 0; r < G; r++) n[r] = t[e + r * a];
		let o = 0;
		r[0] = 0, i[0] = -1e9, i[1] = 1e9;
		for (let e = 1; e < G; e++) {
			let t = (n[e] + e * e - (n[r[o]] + r[o] * r[o])) / (2 * e - 2 * r[o]);
			for (; t <= i[o];) o--, t = (n[e] + e * e - (n[r[o]] + r[o] * r[o])) / (2 * e - 2 * r[o]);
			r[++o] = e, i[o] = t, i[o + 1] = 1e9;
		}
		o = 0;
		for (let s = 0; s < G; s++) {
			for (; i[o + 1] < s;) o++;
			t[e + s * a] = (s - r[o]) ** 2 + n[r[o]];
		}
	};
	for (let e = 0; e < G; e++) a(e, G);
	for (let e = 0; e < G; e++) a(e * G, 1);
	for (let e = 0; e < t.length; e++) t[e] = Math.sqrt(t[e]);
	return t;
}
function pa(e, t) {
	let n = new Float32Array(e.length);
	for (let r of [1, G]) {
		for (let i = 0; i < G; i++) for (let a = 0; a < G; a++) {
			let o = r === 1 ? i * G + a : a * G + i, s = 0;
			for (let n = -t; n <= t; n++) s += e[o + (Math.min(159, Math.max(0, a + n)) - a) * r];
			n[o] = s / (2 * t + 1);
		}
		e.set(n);
	}
	return e;
}
function ma(e) {
	let t = document.createElement(`canvas`);
	t.width = t.height = G;
	let n = t.getContext(`2d`, { willReadFrequently: !0 });
	if (!n) return null;
	let r = /\p{Extended_Pictographic}|\p{Regional_Indicator}/u.test(e), i = r ? `"Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif` : `"Bagel Fat One",system-ui,sans-serif`;
	n.font = `100px ${i}`;
	let a = n.measureText(e), o = a.actualBoundingBoxLeft + a.actualBoundingBoxRight, s = a.actualBoundingBoxAscent + a.actualBoundingBoxDescent;
	if (!(o > 0 && s > 0)) return null;
	n.font = `${13200 / Math.max(o, s)}px ${i}`;
	let c = n.measureText(e);
	n.fillStyle = `#888`, n.fillText(e, (G + c.actualBoundingBoxLeft - c.actualBoundingBoxRight) / 2, (G + c.actualBoundingBoxAscent - c.actualBoundingBoxDescent) / 2);
	let l = n.getImageData(0, 0, G, G).data, u = /* @__PURE__ */ new Uint8Array(25600), d = /* @__PURE__ */ new Uint8Array(25600), f = /* @__PURE__ */ new Float32Array(25600), p = 0;
	for (let e = 0; e < 25600; e++) {
		let t = l[e * 4 + 3] > 110;
		p += +t, u[e] = +t, d[e] = +!t, f[e] = t ? (.3 * l[e * 4] + .59 * l[e * 4 + 1] + .11 * l[e * 4 + 2]) / 255 : .5;
	}
	if (p < 300) return null;
	let m = fa(u), h = fa(d), g = /* @__PURE__ */ new Float32Array(25600), _ = /* @__PURE__ */ new Float32Array(25600);
	for (let e = 0; e < g.length; e++) g[e] = (m[e] - h[e]) / (G / 2 - 14);
	if (pa(pa(g, 1), 1), r) {
		let e = pa(pa(f.slice(), 9), 9), t = pa(pa(f, 2), 1);
		for (let n = 0; n < _.length; n++) _[n] = Math.max(-.07, Math.min(.07, (t[n] - e[n]) * .36));
	}
	let v = (e, t, n) => {
		let r = Math.min(158.999, Math.max(0, t)), i = Math.min(158.999, Math.max(0, n)), a = r | 0, o = i | 0, s = r - a, c = i - o, l = o * G + a;
		return (e[l] * (1 - s) + e[l + 1] * s) * (1 - c) + (e[l + G] * (1 - s) + e[l + G + 1] * s) * c;
	}, y = G / 2 - 14;
	return (e, t, n) => {
		let r = e * y + G / 2 - .5, i = -t * y + G / 2 - .5;
		return aa(v(g, r, i) + .6 * Math.max(0, Math.abs(e) - 1.15, Math.abs(t) - 1.15), n, .32 + (n > 0 ? v(_, r, i) : 0), .26);
	};
}
var ha = {
	mold: $i.ball,
	vol: null,
	base: -1,
	dense: 1.45,
	eyes: [[
		-.25,
		.12,
		.29
	], [
		.25,
		.12,
		.29
	]],
	eyeR: .125
};
var ga = /* @__PURE__ */ new Map();
var _a = Promise.resolve();
var va = 0;
var ya = () => new Promise((e) => {
	let t = new MessageChannel();
	t.port1.onmessage = () => {
		t.port1.close(), va = performance.now() + 5, e();
	}, t.port2.postMessage(0);
});
var ba = null;
var xa = (e) => {
	ba = e;
};
function Sa(e) {
	if (ba) return ba(e);
	let t = e.glyph ? `g:${e.glyph}` : e.parts ? `p:${JSON.stringify(e.parts)}` : ``;
	if (!t) return Promise.resolve(ha);
	let n = ga.get(t);
	return n || (n = _a.then(() => Ca(e)).catch(() => ha), _a = n, ga.set(t, n)), n;
}
async function Ca(e) {
	let t = e.glyph ? ma(e.glyph) : da(e.parts);
	if (!t) return ha;
	let n = 3.5 / 46, r = [
		9,
		9,
		9
	], i = [
		-9,
		-9,
		-9
	], a = 0;
	for (let e = 0; e < 46; e++) {
		for (let o = 0; o < 46; o++) for (let s = 0; s < 46; s++) {
			let c = [
				-1.75 + (s + .5) * n,
				-1.75 + (o + .5) * n,
				-1.75 + (e + .5) * n
			], l = t(c[0], c[1], c[2]);
			if (l < 0 && a++, l < n * .5) for (let e = 0; e < 3; e++) r[e] = Math.min(r[e], c[e] - Math.max(0, -l)), i[e] = Math.max(i[e], c[e] + Math.max(0, -l));
			else s += Math.max(0, Math.floor(l * .8 / n) - 1);
		}
		performance.now() > va && await ya();
	}
	if (!a) return ha;
	let o = r.map((e, t) => (e + i[t]) / 2), s = Math.max(...r.map((e, t) => (i[t] - e) / 2)), c = Math.min(Math.cbrt(3.7 / (a * n ** 3)), 1.17 / s), l = new Float32Array(64 ** 3), u = 1 / c, d = 2 * H / 63, f = (e, n, r) => t((-1.3 + e * d) * u + o[0], (-1.3 + n * d) * u + o[1], (-1.3 + r * d) * u + o[2]) * c, p = /* @__PURE__ */ new Float32Array(4913), m = d * 5.48;
	for (let e = 0, t = 0; e < 17; e++) {
		for (let n = 0; n < 17; n++) for (let r = 0; r < 17; r++) p[t++] = f(r * 4, n * 4, e * 4);
		performance.now() > va && await ya();
	}
	for (let e = 0; e < 16; e++) for (let t = 0; t < 16; t++) {
		for (let n = 0; n < 16; n++) {
			let r = (e * 17 + t) * 17 + n, i = [
				p[r],
				p[r + 1],
				p[r + 17],
				p[r + 17 + 1],
				p[r + 289],
				p[r + 289 + 1],
				p[r + 289 + 17],
				p[r + 289 + 17 + 1]
			], a = Math.min(...i.map(Math.abs)) < m;
			for (let r = 0; r < 4; r++) for (let o = 0; o < 4; o++) {
				let s = ((e * 4 + r) * 64 + t * 4 + o) * 64 + n * 4;
				if (a) {
					for (let i = 0; i < 4; i++) l[s++] = f(n * 4 + i, t * 4 + o, e * 4 + r);
					continue;
				}
				let c = o / 4, u = r / 4, d = (i[0] * (1 - c) + i[2] * c) * (1 - u) + (i[4] * (1 - c) + i[6] * c) * u, p = (i[1] * (1 - c) + i[3] * c) * (1 - u) + (i[5] * (1 - c) + i[7] * c) * u;
				for (let e = 0; e < 4; e++) l[s++] = d + (p - d) * e / 4;
			}
		}
		performance.now() > va && await ya();
	}
	let h = wa(l), g = e.face ? Da(l, [
		(e.face[0] - o[0]) * c,
		(e.face[1] - o[1]) * c,
		e.face[2] * c
	]) : Da(l);
	return {
		mold: e,
		vol: l,
		...h,
		...g
	};
}
function wa(e) {
	let t = 64, n = 0, r = 0;
	for (let i = 0; i < 64; i++) for (let a = 0; a < 64; a++) {
		let o = 0;
		for (let t = 0; t < 64; t++) e[(t * 64 + i) * 64 + a] < 0 && o++;
		n += o, o && (r++, t = Math.min(t, i));
	}
	if (!r) return {
		base: -1,
		dense: 1
	};
	let i = 2 * H / 63, a = n / r * i;
	return {
		base: -1.3 + (t - .5) * i,
		dense: Math.min(2.6, Math.max(1, (1.333 / a) ** .85))
	};
}
function Ta(e, t, n, r) {
	let i = 63 / (2 * H), a = Math.min(H, Math.max(-1.3, t)), o = Math.min(H, Math.max(-1.3, n)), s = Math.min(H, Math.max(-1.3, r)), c = Math.min(62.999, (a + H) * i), l = Math.min(62.999, (o + H) * i), u = Math.min(62.999, (s + H) * i), d = c | 0, f = l | 0, p = u | 0, m = c - d, h = l - f, g = u - p, _ = (p * 64 + f) * 64 + d, v = 4096, y = (e, t, n) => e + (t - e) * n;
	return y(y(y(e[_], e[_ + 1], m), y(e[_ + 64], e[_ + 64 + 1], m), h), y(y(e[_ + v], e[_ + v + 1], m), y(e[_ + v + 64], e[_ + v + 64 + 1], m), h), g) + Math.hypot(t - a, n - o, r - s);
}
function Ea(e, t, n) {
	let r = H, i = NaN, a = 0;
	for (; r > -1.3; r -= .03) if (Ta(e, t, n, r) < 0) Number.isNaN(i) && (i = r), a += .03;
	else if (!Number.isNaN(i)) break;
	return [i, a];
}
function Da(e, t) {
	let n = (t, n, r) => {
		let i = Math.min(.105, r * .42), [a, o] = Ea(e, t - r, n), [s, c] = Ea(e, t + r, n), l = Math.min(o, c);
		if (!(l > 0)) return null;
		let u = Math.min(i, l * .36), d = (e, t) => e - Math.min(u + .035, t / 2);
		return {
			t: l,
			skew: Math.abs(a - s),
			r: u,
			eyes: [[
				t - r,
				n,
				d(a, o)
			], [
				t + r,
				n,
				d(s, c)
			]]
		};
	};
	if (t) {
		let e = n(...t);
		if (e && e.r > .04) return {
			eyes: e.eyes,
			eyeR: e.r
		};
	}
	let r = -1 / 0, i = {
		eyes: ha.eyes,
		eyeR: .08
	};
	for (let t = -.8; t <= 1; t += .1) for (let a = -.7; a <= .71; a += .1) for (let o of [
		.28,
		.23,
		.18,
		.14
	]) {
		let s = n(a, t, o);
		if (!s || s.skew > .16 || s.t < .2) continue;
		let c = 1;
		for (let [t, n, r] of s.eyes) for (let [i, a] of [
			[.11, 0],
			[-.11, 0],
			[0, .12],
			[0, -.12]
		]) c = Math.min(c, -Ta(e, t + i, n + a, r));
		if (c < .01) continue;
		let l = o * 1.4 + Math.min(c, .14) * 3 + Math.min(s.t, .6) * .3 - Math.abs(t - .25) * .45 - Math.abs(a) * .5;
		l > r && (r = l, i = {
			eyes: s.eyes,
			eyeR: s.r
		});
	}
	if (r > -1 / 0) return i;
	for (let t = -.8; t <= 1; t += .07) for (let a = -.9; a <= .91; a += .07) for (let o of [
		.12,
		.095,
		.075
	]) {
		let s = n(a, t, o);
		if (!s) continue;
		let c = Math.min(...s.eyes.map(([t, n, r]) => -Ta(e, t, n, r))), l = Math.min(c, .12) * 4 + o + Math.min(s.t, .5) * .4 + t * .12 - s.skew - Math.abs(a) * .15;
		l > r && (r = l, i = {
			eyes: s.eyes,
			eyeR: Math.min(s.r, o * .6)
		});
	}
	return i;
}
var Oa = class {
	x;
	hz;
	zeta;
	v = 0;
	to = 0;
	constructor(e = 0, t = 2.2, n = .28) {
		this.x = e, this.hz = t, this.zeta = n;
	}
	step(e) {
		let t = this.hz * 6.283;
		this.v += (t * t * (this.to - this.x) - 2 * this.zeta * t * this.v) * e, this.x += this.v * e;
	}
};
var ka = (e, t) => Math.max(-t, Math.min(t, e));
var Aa = class {
	id;
	pos = [
		0,
		0,
		0
	];
	vel = [
		0,
		0,
		0
	];
	home = [
		0,
		0,
		0
	];
	size = 1;
	part = 1;
	held = null;
	pull = null;
	path = null;
	off = null;
	along = 0;
	fresh = !1;
	yaw = new Oa(0, 1.6, .35);
	pitch = new Oa(0, 2, .3);
	roll = new Oa(0, 2.1, .22);
	spin = 0;
	twirl = 0;
	wave = 0;
	look = [0, 0];
	lookTo = [0, 0];
	blink = 0;
	happy = 0;
	open = 1;
	blinkIn = 1 + Math.random() * 3;
	from;
	to;
	fromSlot = -1;
	toSlot = -1;
	morph = 1;
	round = 0;
	work = `hop`;
	busy = 0;
	fizz = 0;
	flavour = `strawberry`;
	clear = [
		1,
		1,
		1
	];
	sca = [
		1,
		1,
		1
	];
	goo = .001;
	glow = 0;
	a = /* @__PURE__ */ new Float32Array(9);
	av = /* @__PURE__ */ new Float32Array(9);
	q = /* @__PURE__ */ new Float32Array(18);
	qv = /* @__PURE__ */ new Float32Array(18);
	bub = /* @__PURE__ */ new Float32Array(32);
	bubAge = /* @__PURE__ */ new Float32Array(8);
	phase = Math.random() * 6;
	t = 0;
	m = /* @__PURE__ */ new Float32Array(9);
	mi = /* @__PURE__ */ new Float32Array(9);
	rot = /* @__PURE__ */ new Float32Array(9);
	at = [
		0,
		0,
		0
	];
	reach = 1;
	tight = 1;
	constructor(e, t) {
		this.id = e, this.from = this.to = t;
		for (let e = 0; e < 8; e++) this.newBubble(e, !0);
	}
	get base() {
		return this.from.base + (this.to.base - this.from.base) * Math.min(1, Math.max(0, this.morph));
	}
	get scale() {
		return Math.max(this.size * this.part, .001);
	}
	knock(e, t, n = 1) {
		let { av: r, qv: i } = this;
		for (let a = 0; a < 3; a++) {
			for (let i = 0; i < 3; i++) r[a * 3 + i] += t[a] * e[i] * 1.5 * n;
			let o = t[a] * 1.3 * n, s = a * 6;
			i[s] += o * (e[0] * e[0] - .2), i[s + 1] += o * (e[1] * e[1] - .2), i[s + 2] += o * (e[2] * e[2] - .2), i[s + 3] += o * e[0] * e[1], i[s + 4] += o * e[1] * e[2], i[s + 5] += o * e[2] * e[0];
		}
	}
	squash(e) {
		this.av[4] -= e, this.av[0] += e * .5, this.av[8] += e * .5, this.qv[7] -= e * .25;
	}
	shiver(e) {
		e *= .5;
		for (let t = 0; t < 9; t++) this.av[t] += (Math.random() - .5) * e;
		for (let t = 0; t < 18; t++) this.qv[t] += (Math.random() - .5) * e * .8;
	}
	fly(e, t) {
		return new Promise((n) => {
			this.held = null, this.path?.done?.(), this.path = {
				at: t,
				end: e,
				t: 0,
				done: n
			};
		});
	}
	step(e, t, n) {
		this.t += e;
		let { a: r, av: i, q: a, qv: o, pos: s, vel: c } = this, l = this.scale, u = (2 + 2.2 * t) / Math.max(l, .2) ** .45 * 6.283, d = n ? .45 : .15 + .08 * t, f = [
			c[0],
			c[1],
			c[2]
		], p = this.path;
		if (p) {
			p.t += e;
			let t = p.at(Math.min(p.t, p.end));
			for (let n = 0; n < 3; n++) c[n] = (t[n] - s[n]) / e, s[n] = t[n];
			p.t >= p.end && (this.path = null, p.done?.());
		} else {
			let t = this.t + this.phase, r = n || this.held ? 0 : l, i = this.held ?? this.home, a = this.held ? 320 : 64, o = this.held ? 30 : 10.5, u = [
				.024 * Math.sin(t * .83),
				.05 * Math.sin(t * 1.35) + .018 * Math.sin(t * 2.3),
				0
			];
			for (let t = 0; t < 3; t++) {
				let n = (i[t] + u[t] * r - s[t]) * a - (c[t] - (t ? 0 : this.along)) * o;
				this.pull && (n += (this.pull.to[t] - this.pull.at[t]) * this.pull.grip * 14), c[t] += n * e, s[t] += c[t] * e;
			}
		}
		let m = Math.hypot(...c), h = Math.min(m * .05, .42) * 144 * e;
		for (let t = 0; t < 3; t++) {
			let n = ka((c[t] - f[t]) / e, 60) * .95 * e;
			for (let e = 0; e < 3; e++) e !== t && (o[t * 6 + e] -= n), m > .1 && (i[t * 3 + e] += (c[t] * c[e] / (m * m) - (t === e ? 1 / 3 : 0)) * h);
		}
		if (this.pull) {
			let t = [
				this.pull.to[0] - this.pull.at[0],
				this.pull.to[1] - this.pull.at[1],
				this.pull.to[2] - this.pull.at[2]
			], n = this.toRound(this.pull.at), r = u * u * .5 * this.pull.grip * e / l, a = Math.hypot(...t), s = a > 1.1 * l ? 1.1 * l / a : 1;
			for (let e = 0; e < 3; e++) {
				for (let a = 0; a < 3; a++) i[e * 3 + a] += t[e] * s * n[a] * r;
				o[e * 6 + 1] += t[e] * s * n[1] * n[1] * r * .4;
			}
		}
		let g = n ? 0 : .014 * Math.sin(this.t * 1.9), _ = 2 * d * u * (this.pull ? 4 : 1);
		for (let t = 0; t < 9; t++) {
			let n = t === 4 ? g : t === 0 || t === 8 ? -g * .5 : 0;
			i[t] += (u * u * (n - r[t]) - _ * i[t]) * e;
		}
		let v = u * 1.5, y = 2 * d * 1.3 * v * (this.pull ? 3 : 1);
		for (let t = 0; t < 18; t++) o[t] += (-v * v * a[t] - y * o[t]) * e, a[t] += o[t] * e, Math.abs(a[t]) > .24 && (a[t] = Math.sign(a[t]) * .24, o[t] *= -.2);
		let b = (i[0] + i[4] + i[8]) * .2;
		i[0] -= b, i[4] -= b, i[8] -= b;
		for (let t = 0; t < 9; t++) {
			r[t] += i[t] * e;
			let n = t % 4 == 0 ? r[t] < 0 ? .5 : .7 : .62;
			Math.abs(r[t]) > n && (r[t] = Math.sign(r[t]) * n, i[t] *= -.25);
		}
		let x = (r[0] + r[4] + r[8]) * .12;
		r[0] -= x, r[4] -= x, r[8] -= x, this.move(e, n);
	}
	move(e, t) {
		let n = this.t + this.phase, r = t ? 0 : this.busy, i = t ? 0 : 1 - r, a = -.24 + this.look[0] * .24 + Math.sin(n * .7) * .26 * i, o = -this.look[1] * .1 + Math.sin(n * .91 + 1) * .07 * i, s = Math.sin(n * .77) * .07 * i;
		if (s -= ka(this.vel[0] * .055, .4), o += ka(this.vel[1] * .03, .25), r > 0) switch (this.work) {
			case `scan`:
				a += Math.sin(n * 1.7) * .5 * r, s += Math.sin(n * 1.7 + .6) * .2 * r;
				break;
			case `scribble`:
				s += (Math.sin(n * 11) * .09 + Math.sin(n * 2.1) * .14) * r, o += Math.sin(n * 7.3) * .06 * r;
				break;
			case `spin`:
				this.spin += e * 1.5 * r;
				break;
			case `rock`:
				s += Math.sin(n * 3) * .17 * r, a += Math.sin(n * 1.5) * .2 * r;
				break;
			case `pump`:
				Math.sin(n * 5.4) > .995 && this.squash(1.5 * r);
				break;
			case `hop`: s += Math.sin(n * 2.7) * .09 * r;
		}
		if (r > 0 && !this.held && !this.pull && this.work !== `pump` && Math.sin(n * 2.7) > .9995 && this.squash(1.3 * r), this.yaw.to = a, this.pitch.to = o, this.roll.to = s, this.yaw.step(e), this.pitch.step(e), this.roll.step(e), r <= 0 && this.spin) {
			let t = Math.round(this.spin / 6.283) * 6.283;
			this.spin += (t - this.spin) * Math.min(1, e * 5), Math.abs(t - this.spin) < .002 && (this.spin = 0);
		}
		for (let t of [0, 1]) this.look[t] += (this.lookTo[t] - this.look[t]) * Math.min(1, e * 7);
		this.blinkIn -= e, this.blinkIn < 0 ? (this.blink = Math.min(1, this.blink + e * 12), this.blinkIn < -.12 && (this.blinkIn = Math.random() < .2 ? .16 : 2 + Math.random() * 4)) : this.blink = Math.max(0, this.blink - e * 9);
	}
	newBubble(e, t = !1) {
		let n = this.morph > .5 ? this.to : this.from;
		for (let r = 0; r < 8; r++) {
			let r = (Math.random() * 2 - 1) * .8, i = t ? (Math.random() * 2 - 1) * .8 : n.base + .15 + Math.random() * .4, a = (Math.random() * 2 - 1) * .4;
			if ((n.vol ? Ta(n.vol, r, i, a) : na(r, i, a, 0)) < -.14) {
				this.bub.set([
					r,
					i,
					a,
					.012 + Math.random() ** 3 * .034
				], e * 4), this.bubAge[e] = +!!t;
				return;
			}
		}
		this.bub[e * 4 + 3] = 0, this.bubAge[e] = 0;
	}
	bubbles(e) {
		let t = this.morph > .5 ? this.to : this.from;
		for (let n = 0; n < 8; n++) {
			let r = n * 4;
			this.bubAge[n] = Math.min(1, this.bubAge[n] + e * 3), this.fizz > .01 && (this.bub[r + 1] += e * this.fizz * (.5 + 9 * this.bub[r + 3]), this.bub[r] += Math.sin(this.t * 6 + n) * e * .05 * this.fizz), ((t.vol ? Ta(t.vol, this.bub[r], this.bub[r + 1], this.bub[r + 2]) : na(this.bub[r], this.bub[r + 1], this.bub[r + 2], 0)) > -.07 || this.bub[r + 3] === 0) && (this.fizz > .01 || Math.random() < e) && this.newBubble(n);
		}
	}
	bubbleSize(e) {
		return this.bub[e * 4 + 3] * this.bubAge[e] * (1 - .9 * this.round);
	}
	settle() {
		let { a: e, m: t, mi: n, rot: r, q: i } = this, a = this.scale;
		for (let n = 0; n < 9; n++) t[n] = e[n] + +(n % 4 == 0);
		let o = t[0] * (t[4] * t[8] - t[5] * t[7]) - t[1] * (t[3] * t[8] - t[5] * t[6]) + t[2] * (t[3] * t[7] - t[4] * t[6]);
		o = Math.max(o, .2);
		let s = 1 / Math.cbrt(o);
		for (let e = 0; e < 9; e++) t[e] *= s;
		n[0] = t[4] * t[8] - t[5] * t[7], n[1] = t[2] * t[7] - t[1] * t[8], n[2] = t[1] * t[5] - t[2] * t[4], n[3] = t[5] * t[6] - t[3] * t[8], n[4] = t[0] * t[8] - t[2] * t[6], n[5] = t[2] * t[3] - t[0] * t[5], n[6] = t[3] * t[7] - t[4] * t[6], n[7] = t[1] * t[6] - t[0] * t[7], n[8] = t[0] * t[4] - t[1] * t[3];
		let c = this.yaw.x + this.spin + this.twirl, l = this.pitch.x, u = this.roll.x, d = Math.cos(c), f = Math.sin(c), p = Math.cos(l), m = Math.sin(l), h = Math.cos(u), g = Math.sin(u);
		r.set([
			h * d - g * m * f,
			-g * p,
			h * f + g * m * d,
			g * d + h * m * f,
			h * p,
			g * f - h * m * d,
			-p * f,
			m,
			p * d
		]), this.at = [
			this.pos[0],
			this.pos[1],
			this.pos[2]
		];
		let _ = [
			.5,
			.7,
			.5
		], v = 1;
		for (let e = 0; e < 5; e++) {
			let e = [
				n[0] * _[0] + n[1] * _[1] + n[2] * _[2],
				n[3] * _[0] + n[4] * _[1] + n[5] * _[2],
				n[6] * _[0] + n[7] * _[1] + n[8] * _[2]
			], t = [
				n[0] * e[0] + n[3] * e[1] + n[6] * e[2],
				n[1] * e[0] + n[4] * e[1] + n[7] * e[2],
				n[2] * e[0] + n[5] * e[1] + n[8] * e[2]
			], r = Math.hypot(...t) || 1;
			v = Math.sqrt(r), _ = [
				t[0] / r,
				t[1] / r,
				t[2] / r
			];
		}
		let y = 0;
		for (let e = 0; e < 18; e++) y += i[e] * i[e];
		y = Math.sqrt(y), this.tight = a / v * Math.max(.45, 1 - .9 * y);
		let b = 0;
		for (let t = 0; t < 9; t++) b += e[t] * e[t];
		this.reach = a * ((this.from.vol || this.to.vol ? 1.46 : 1.08) + Math.sqrt(b) + y * .9);
	}
	bend(e) {
		let { m: t, q: n } = this, r = Math.max(1, Math.hypot(...e) / H), i = e[0] / r, a = e[1] / r, o = e[2] / r, s = [
			0,
			0,
			0
		];
		for (let r = 0; r < 3; r++) {
			let c = r * 6;
			s[r] = t[r * 3] * e[0] + t[r * 3 + 1] * e[1] + t[r * 3 + 2] * e[2] + n[c] * i * i + n[c + 1] * a * a + n[c + 2] * o * o + n[c + 3] * i * a + n[c + 4] * a * o + n[c + 5] * o * i;
		}
		return s;
	}
	toRound(e) {
		let { mi: t, q: n, at: r } = this, i = this.scale, a = (e[0] - r[0]) / i, o = (e[1] - r[1]) / i, s = (e[2] - r[2]) / i, c = [
			t[0] * a + t[1] * o + t[2] * s,
			t[3] * a + t[4] * o + t[5] * s,
			t[6] * a + t[7] * o + t[8] * s
		], l = Math.max(1, Math.hypot(...c) / H), u = c[0] / l, d = c[1] / l, f = c[2] / l, p = [
			0,
			0,
			0
		];
		for (let e = 0; e < 3; e++) {
			let t = e * 6;
			p[e] = n[t] * u * u + n[t + 1] * d * d + n[t + 2] * f * f + n[t + 3] * u * d + n[t + 4] * d * f + n[t + 5] * f * u;
		}
		return [
			c[0] - (t[0] * p[0] + t[1] * p[1] + t[2] * p[2]),
			c[1] - (t[3] * p[0] + t[4] * p[1] + t[5] * p[2]),
			c[2] - (t[6] * p[0] + t[7] * p[1] + t[8] * p[2])
		];
	}
	toCast(e) {
		let t = this.rot;
		return [
			t[0] * e[0] + t[3] * e[1] + t[6] * e[2],
			t[1] * e[0] + t[4] * e[1] + t[7] * e[2],
			t[2] * e[0] + t[5] * e[1] + t[8] * e[2]
		];
	}
	fromCast(e) {
		let t = this.rot;
		return [
			t[0] * e[0] + t[1] * e[1] + t[2] * e[2],
			t[3] * e[0] + t[4] * e[1] + t[5] * e[2],
			t[6] * e[0] + t[7] * e[1] + t[8] * e[2]
		];
	}
	toWorld(e) {
		let t = this.bend(this.fromCast(e)), n = this.scale;
		return [
			this.at[0] + n * t[0],
			this.at[1] + n * t[1],
			this.at[2] + n * t[2]
		];
	}
	distance(e) {
		let t = this.toCast(this.toRound(e)), n = (e) => e.vol ? Ta(e.vol, t[0], t[1], t[2]) : na(t[0], t[1], t[2], this.wave), r = this.morph;
		return (r <= 0 ? n(this.from) : r >= 1 ? n(this.to) : n(this.from) * (1 - r) + n(this.to) * r) * this.tight;
	}
	eyes() {
		let e = Math.min(1, Math.max(0, this.morph)), t = e * e * (3 - 2 * e), n = this.look[0] * .05, r = this.look[1] * .05, i = (e) => {
			let i = this.from.eyes[e], a = this.to.eyes[e];
			return this.fromCast([
				i[0] + (a[0] - i[0]) * t + n,
				i[1] + (a[1] - i[1]) * t + r,
				i[2] + (a[2] - i[2]) * t
			]);
		};
		return {
			at: [i(0), i(1)],
			r: (this.from.eyeR + (this.to.eyeR - this.from.eyeR) * t) * this.open
		};
	}
};
var ja = {
	strawberry: {
		jelly: `#ef1f52`,
		milk: `#ff9fb2`,
		ink: `#57061f`,
		word: `#fff1f3`,
		clear: [
			.82,
			.075,
			.16
		],
		lit: [
			1,
			.1,
			.2
		]
	},
	orange: {
		jelly: `#f76a00`,
		milk: `#ffb066`,
		ink: `#571d00`,
		word: `#fff5ea`,
		clear: [
			.86,
			.33,
			.03
		],
		lit: [
			1,
			.36,
			.03
		]
	},
	lemon: {
		jelly: `#eaa800`,
		milk: `#ffd14a`,
		ink: `#4a3300`,
		word: `#fffbe8`,
		clear: [
			.9,
			.6,
			.03
		],
		lit: [
			1,
			.62,
			.03
		]
	},
	lime: {
		jelly: `#4fa800`,
		milk: `#b4e356`,
		ink: `#1d3d00`,
		word: `#f8ffe6`,
		clear: [
			.36,
			.8,
			.05
		],
		lit: [
			.42,
			.9,
			.06
		]
	},
	blueberry: {
		jelly: `#0b7df0`,
		milk: `#8ec5ff`,
		ink: `#052a55`,
		word: `#f1f8ff`,
		clear: [
			.05,
			.38,
			.86
		],
		lit: [
			.07,
			.42,
			1
		]
	},
	grape: {
		jelly: `#8f35e6`,
		milk: `#c9a2ff`,
		ink: `#2f0c5e`,
		word: `#f8f2ff`,
		clear: [
			.42,
			.1,
			.8
		],
		lit: [
			.55,
			.15,
			1
		]
	},
	cola: {
		jelly: `#8b3a12`,
		milk: `#dfa27c`,
		ink: `#3d1508`,
		word: `#fff3ea`,
		clear: [
			.6,
			.2,
			.06
		],
		lit: [
			.8,
			.3,
			.08
		]
	},
	mint: {
		jelly: `#00b096`,
		milk: `#7adfc8`,
		ink: `#00382f`,
		word: `#effffb`,
		clear: [
			.03,
			.6,
			.47
		],
		lit: [
			.02,
			.52,
			.4
		]
	},
	ice: {
		jelly: `#0b7df0`,
		milk: `#dcecff`,
		ink: `#052a55`,
		word: `#ffffff`,
		clear: [
			.05,
			.38,
			.86
		],
		lit: [
			.07,
			.42,
			1
		]
	}
};
var Ma = `#fff4f5`;
var Na = Object.keys(ja).filter((e) => e !== `ice`);
var Pa = (e) => [
	1,
	3,
	5
].map((t) => (parseInt(e.slice(t, t + 2), 16) / 255) ** 2.2);
var Fa = (e) => -Math.log(Math.max(e, .01)) / 1.25;
var Ia = [
	4,
	4,
	2
];
var La = 3.3;
var Ra = `#version 300 es
layout(location=0) in vec2 p; out vec2 vN;
void main(){ vN=p; gl_Position=vec4(p,0.,1.); }`;
var za = (e) => {
	let t = (t, n = ``) => e ? n : t;
	return `#version 300 es
precision highp float; precision highp int; precision highp sampler3D;
in vec2 vN; out vec4 o;

layout(std140) uniform Jelly { vec4 J[208]; };
#define B(i,k) J[(i)*18+(k)]
// 0-2  world to body, undoing place, size, stretch and shear
// 3-5  undoing its turn;  .w: cast it was, cast it will be, how far along
// 6-8  bend for xx yy zz; .w: true size of a step, how balled up, spare
// 9-11 bend for xy yz zx; .w: happy, blink, glow
// 12   bounding sphere
// 13   what the jelly soaks up;  .w: how readily it runs into its neighbours
// 14   what it glows with;       .w: spare
// 15-16 eyes and their radius
// 17   where he is against the wall, seen from here: x, y;  how far his colour spreads there;  how strong
#define BOUND(i) B(i,12)
#define SIG(i) B(i,13)
#define SCA(i) B(i,14)
#define BUB(i,k) J[144+(i)*8+(k)]

${t(`uniform int uN, uBN, uRN;
uniform vec4 uBr[42];
uniform vec4 uTouch;
uniform vec4 uRip[4];
uniform float uRipA[4];
uniform sampler3D uVol;`, `const int uN=1;`)}
uniform vec3 uL;
uniform float uWave;

int gM, gB; vec2 gR;                     // bodies and bridges the current ray can meet, and between where
int gWho; float gLo;                     // who was nearest the last time anything was measured, and how near
bool gDye; vec3 gSig, gSca; float gW;    // while this is set, measuring also takes a little of everybody's colour

float smin(float a,float b,float k){ k=max(k,1e-3); float h=max(k-abs(a-b),0.)/k; return min(a,b)-h*h*k*.25; }

// What he is when he is nothing else: a soft round slab, like a bar of soap, whose rim is never quite still.
// The same sums are in bake.ts for the pointer to feel.
float slab(vec3 x){
  float r=length(x.xy), a=r>1e-4?atan(x.y,x.x):0., w=1.+smoothstep(.1,.8,r)*(.011*sin(3.*a+uWave)+.003*sin(5.*a-uWave*.8+1.3)+.013*sin(2.*a-uWave*.5));
  float u=max(r/w,1e-3), v=max(abs(x.z)/${U},1e-3), k=pow(pow(u,${W})+pow(v,${W}),1./${W});
  float g=pow(k,1.-${W})*length(vec2(pow(u,${W}-1.)/w,pow(v,${W}-1.)/${U})), s=1./g;
  return (k-1.)*(k<1.?mix(s,min(s,.56),smoothstep(.1,.3,1.-k)):s*.95);
}
${t(`float mould(float slot, vec3 x){
  vec3 c=clamp(x,vec3(-${H}),vec3(${H}));
  int s=int(slot+.5);
  vec3 u=((c/${H}*.5+.5)*63.+.5)/64.;
  float d=textureLod(uVol,(vec3(s&3,(s>>2)&3,s>>4)+u)/vec3(${Ia.join(`.,`)}.),0.).r, out_=length(x-c);
  return out_>0.?length(vec2(max(d,0.),out_)):d;
}`)}
vec3 unplace(int i, vec3 p){ vec4 a=B(i,0),b=B(i,1),c=B(i,2); return vec3(dot(a.xyz,p)+a.w,dot(b.xyz,p)+b.w,dot(c.xyz,p)+c.w); }
float body(int i, vec3 p){
  vec3 r=unplace(i,p), c=r/max(1.,length(r)/${H});
  vec4 q0=B(i,6), q1=B(i,7), r0=B(i,3), r1=B(i,4), r2=B(i,5);
  r-=q0.xyz*c.x*c.x+q1.xyz*c.y*c.y+B(i,8).xyz*c.z*c.z+B(i,9).xyz*c.x*c.y+B(i,10).xyz*c.y*c.z+B(i,11).xyz*c.z*c.x;
  vec3 x=vec3(dot(r0.xyz,r),dot(r1.xyz,r),dot(r2.xyz,r));
${t(`  bool set=abs(r2.w-1.)<=.001; float ball=0., d;
  if(r1.w<-.5||q1.w>.001||(!set&&r0.w<-.5)) ball=slab(x);
  if(r1.w<-.5) d=ball; else d=mould(r1.w,x);
  if(!set){ float was=ball; if(r0.w>-.5) was=mould(r0.w,x); d=mix(was,d,r2.w); }
  return mix(d,ball+.09,q1.w)*q0.w;`, `  return slab(x)*q0.w;`)}
}
float rod(vec3 p, vec4 a, vec4 b){
  vec3 ba=b.xyz-a.xyz, pa=p-a.xyz; float h=clamp(dot(pa,ba)/max(dot(ba,ba),1e-5),0.,1.);
  return length(pa-ba*h)-mix(a.w,b.w,h);
}
float map(vec3 p){
  float d=50.; gLo=50.; gWho=0;
  for(int i=0;i<uN;i++) if((gM>>i&1)==1){
    float b=body(i,p); if(b<gLo){ gLo=b; gWho=i; }
    if(gDye){ float w=exp(-max(b,0.)/(.22*SIG(i).w+.012)); gSig+=w*SIG(i).rgb; gSca+=w*SCA(i).rgb; gW+=w; }
    d=smin(d,b,SIG(i).w);
  }
${t(`  for(int j=0;j<uBN;j++) if((gB>>j&1)==1) d=smin(d,rod(p,uBr[j*3],uBr[j*3+1]),uBr[j*3+2].x);
  if(uTouch.w>0.) d=-smin(-d,length(p-uTouch.xyz)-uTouch.w,.16);
  for(int j=0;j<uRN;j++){ float r=length(p-uRip[j].xyz), t=uRip[j].w; d+=uRipA[j]*exp(-4.*t-r*1.3)*sin(15.*r-19.*t)*smoothstep(0.,.35,r+.2); }`)}
  return d;
}
void meet(vec4 s, vec3 ro, vec3 rd, int bit, inout int mask){
  vec3 q=ro-s.xyz; float b=dot(q,rd), h=b*b-dot(q,q)+s.w*s.w;
  if(h>0.){ h=sqrt(h); if(h>b){ mask|=1<<bit; gR=vec2(min(gR.x,max(-b-h,0.)),max(gR.y,-b+h)); } }
}
bool aim(vec3 ro, vec3 rd){
  gM=0; gB=0; gR=vec2(1e3,-1.);
  for(int i=0;i<uN;i++) meet(BOUND(i),ro,rd,i,gM);
${t(`  for(int j=0;j<uBN;j++){ vec4 a=uBr[j*3], b=uBr[j*3+1]; vec3 c=(a.xyz+b.xyz)*.5; meet(vec4(c,length(a.xyz-c)+max(a.w,b.w)+.12),ro,rd,j,gB); }`)}
  return (gM|gB)!=0;
}
// Two worlds: the one that was, and the one spreading over it from behind him. Each has its colour, its ink and its word.
${t(`uniform sampler2D uW0, uW1;
uniform vec4 uR0, uR1;         // each print: centre, half width, half height, on the wall
uniform vec2 uD;               // and its texels per unit
uniform vec3 uM0, uI0, uM1, uI1;
uniform vec4 uWipe;            // where the new one starts, how far it has got, how hard its edge still bends what it passes
uniform float uShock, uTime;`, `uniform vec3 uM1;`)}
uniform vec3 uEye, uRt, uUp, uFw;
uniform vec4 uLens;            // half-angles and lens shift
uniform float uPix;            // size of a pixel at distance 1
uniform vec3 uMilk;            // the light he stands in

float hash(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }
float box(vec2 p, vec2 b, float s){ vec2 d=smoothstep(b+s,b-s,abs(p)); return d.x*d.y; }
// The studio: milky walls, a dim ceiling, one big soft lamp, a strip and a back light. Crisp where his skin mirrors it,
// and blurred (1) where it is seen through him, or the lamp would look like a tile stuck to his belly.
vec3 studio(vec3 r, float blur){
  vec3 c=mix(uMilk*.92,uMilk*.46+.02,smoothstep(-.05,.8,r.y));
  c=mix(c,uMilk*.8,smoothstep(0.,-.5,r.y));
  if(r.y>.03){
    vec2 p=r.xz/r.y-vec2(-.62,.36);
    p=vec2(p.x*.96+p.y*.27,-p.x*.27+p.y*.96);
    c+=vec3(30.,29.,28.)*mix(1.,.13,blur)*box(p,vec2(.50,.34)*(1.-.4*blur),.05+1.05*blur);
  }
  vec2 s=vec2(atan(r.x,r.z),r.y);
  c+=vec3(9.,9.2,9.6)*mix(1.,.12,blur)*box(s-vec2(1.22,.22),vec2(.07,.46),.05+.5*blur);
  c+=vec3(4.2,4.,4.)*mix(1.,.3,blur)*box(s-vec2(-2.35,.42),vec2(.5,.22),.16+.5*blur);
  return c;
}
${t(`float letters(sampler2D w, vec4 R, float density, vec2 p, float px){
  vec2 u=(p-R.xy)/R.zw;
  return abs(u.x)>1.||abs(u.y)>1.?0.:textureLod(w,vec2(u.x*.5+.5,.5-u.y*.5),log2(max(px*density,1.))).r;
}`)}
// Where a ray that has missed every body lands.
// px is how far apart neighbouring rays are by now: where the jelly bends them hard, the set blurs.
vec3 backdrop(vec3 ro, vec3 rd, float px, float ink){
  float t=rd.z<-1e-4?(-${La}-ro.z)/rd.z:1e3;
  if(t>50.) return studio(rd,1.);
  vec2 q=(ro+rd*t).xy, far=(q-vec2(-.6,.8))*vec2(.72,.86);
  float deep=.5*smoothstep(1.2,8.5,length(far));
  // his colour hangs in the air behind him
  vec3 tint=vec3(1.);
  for(int i=0;i<uN;i++){ vec4 h=B(i,17); vec2 e=(q-h.xy)/h.z; tint*=mix(vec3(1.),.5+.5*SCA(i).rgb,h.w*exp(-dot(e,e))); }
${t(`  px*=max(t,1.);
  // the edge of the new world: a wobbling ring that swells the letters as it goes over them
  vec2 d=q-uWipe.xy; float l=length(d), a=atan(d.y,d.x);
  float x=l-uWipe.z*(1.+.045*sin(3.*a+uWipe.z*.9)+.03*sin(5.*a-uWipe.z*1.3+1.)+.016*sin(9.*a+uWipe.z*2.));
  float k=smoothstep(px*1.2,-px*1.2,x), ring=exp(-x*x*5.)*uWipe.w;
  vec2 p=q-d/max(l,.01)*ring*.34;
  p.y+=uShock*sin(p.x*3.1+uTime*21.)*.05*exp(-abs(p.x)*.12)+.014*sin(p.x*1.1+uTime*1.1);
  vec3 c0=uM0*mix(vec3(1.),uM0,deep), c1=uM1*mix(vec3(1.),uM1,deep);
  c0*=tint; c1*=tint;
  if(k<1.) c0=mix(c0,uI0,ink*letters(uW0,uR0,uD.x,p,px));
  if(k>0.) c1=mix(c1,uI1,ink*letters(uW1,uR1,uD.y,p,px));
  vec3 c=mix(c0,c1,k)*(1.+.10*ring*sign(-x));`, `  vec3 c=uM1*mix(vec3(1.),uM1,deep)*tint;`)}
  // seen through jelly the wall is half as colourful, or cola on mint would turn to mud
  return mix(c,vec3(dot(c,vec3(.3,.6,.1))),(1.-ink)*1.9);
}

void main(){
  vec2 n=vN+uLens.zw;
  vec3 first=normalize(uFw+uRt*n.x*uLens.x+uUp*n.y*uLens.y), ro=uEye, rd=first;
  vec3 col=vec3(0.), thr=vec3(1.), sig=vec3(0.), sca=vec3(0.);
  float cover=1., way=1., size=1.; int who=0, turns=0, layers=0;
  bool live=aim(ro,rd); gDye=false;

  // Each turn follows the ray to the next skin: from outside in (way 1) or from inside out (way -1).
  for(int leg=0;leg<9;leg++){
    if(!live) break;
    bool in_=way<0.;
    float u=in_?.02:max(gR.x,.004), end=in_?8.:gR.y, best=1e3, at=u, lo=50.; bool hit=in_; int near=0;
    for(int k=0;k<76;k++){
      float d=way*map(ro+rd*u);
      if(d<(in_?.003:.0012+u*.00025)){ hit=true; near=gWho; lo=gLo; break; }
      if(leg==0){ float r=d/(u*uPix); if(r<best){ best=r; at=u; near=gWho; lo=gLo; } }
      u+=d*.94+(in_?.0015:0.);
      if(u>end) break;
    }
    if(!hit){ if(leg>0||best>=1.) break; u=at; cover=1.-smoothstep(0.,1.,best); }  // a near miss softens the outline
    vec3 P=ro+rd*u;
    bool loose=false;
    if(!in_){
      turns=0; who=near; size=max(B(who,6).w,.08);
${t(`      // too far from anybody to be part of them: a strand or a loose drop, with the colour of whoever it came from
      loose=lo>6.9*(.22*SIG(who).w+.012);
      if(loose){ sig=SIG(who).rgb; sca=SCA(who).rgb; for(int j=0;j<uBN;j++) if((gB>>j&1)==1){
        vec4 a=uBr[j*3], b=uBr[j*3+1], k=uBr[j*3+2]; int ia=int(k.y+.5), ib=int(k.z+.5);
        float h=clamp(length(P-a.xyz)/max(length(b.xyz-a.xyz),.01),0.,1.);
        sig=mix(SIG(ia).rgb,SIG(ib).rgb,h)*k.w; sca=mix(SCA(ia).rgb,SCA(ib).rgb,h); who=h<.5?ia:ib; size=max(a.w,.03);
      } }`)}
    }

    float stopAt=u, hide=0.; vec3 bead=vec3(0.), pick=vec3(0.), dim=vec3(1.);
    if(in_){
      // eyes and bubbles hung in this stretch
      for(int i=0;i<uN;i++) if((gM>>i&1)==1){
        vec3 q=unplace(i,ro), w=vec3(dot(B(i,0).xyz,rd),dot(B(i,1).xyz,rd),dot(B(i,2).xyz,rd));
        float happy=B(i,9).w; vec3 sq=vec3(1.,mix(.76,9.,B(i,10).w),1.);
        for(int k=0;k<2;k++){
          vec4 E=B(i,15+k); vec3 c=(q-E.xyz)*sq, d=w*sq;
          float a=dot(d,d), b=dot(c,d)/a, m=sqrt(max(dot(c,c)-b*b*a,0.));
          if(m<E.w&&b<0.&&-b<u+E.w*2.){
            float h=-b-sqrt((E.w*E.w-m*m)/a), v=smoothstep(E.w,E.w*.86,m); vec3 e=(c+d*h)/E.w;
            v*=mix(1.,smoothstep(.2,.1,abs(length(e.xy-vec2(0.,-.42))-.86))*smoothstep(-.12,.02,e.y),happy);
            vec3 ink=vec3(.006,.001,.003)+sca*.008+(smoothstep(.90,.945,dot(e,normalize(vec3(-.42,.5,.76))))+.55*smoothstep(.972,.985,dot(e,normalize(vec3(.42,-.36,.83)))))*(1.-happy);
            if(v>hide){ bead=ink; stopAt=max(h,0.); hide=v; }
          }
        }
        for(int k=0;k<8;k++){
          vec4 b4=BUB(i,k); if(b4.w<=0.) continue; vec3 c=q-b4.xyz;
          float a=dot(w,w), b=dot(c,w)/a, m=sqrt(max(dot(c,c)-b*b*a,0.))/b4.w;
          if(m<1.&&b<0.&&-b<u){ float ring=smoothstep(.45,.86,m)*smoothstep(1.,.9,m); vec3 e=(c-w*b)/b4.w; dim*=1.-.42*ring; pick+=(.55*smoothstep(.5,.1,length(e.xy-vec2(-.3,.36)))+.28*ring*smoothstep(.1,-.9,e.y))*exp(sig*b*.8); }
        }
      }
    }

    // Everything that still has to be measured here. On the way through him, the light gathered along the way: three
    // places, each looking back towards the lamp through whatever jelly there is. Then which way the skin faces,
    // and while we are there, what colour it is.
    float e=clamp(size*.04,.006,.04), l=0., deep=0.; vec3 N=vec3(0.);
    gDye=!in_&&!loose; gSig=gSca=vec3(0.); gW=0.;
    for(int s=in_?0:12;s<16;s++){
      int k=s>>2, j=s&3; float f=(k==0?.12:k==1?.44:.80)*u; vec3 c=vec3(((j+3)>>1)&1,(j>>1)&1,j&1)*2.-1.;
      float d=map(k<3?ro+rd*f+uL*(size*.44*float(j)):P+c*e);
      if(k>2){ N+=c*d; continue; }
      if(j==0){ deep=max(-d,0.); l=0.; } else l+=clamp(.5-d/(size*.3),0.,1.)*size*.44;
      if(j<3) continue;
      vec3 lit=.36*exp(-sig*l*.45)*(1.+8.*pow(clamp(l/(size*1.32),0.,1.),2.))+.14*uMilk*exp(-sig*deep*1.1);
      pick+=lit*sca*exp(-sig*f*.55)*(f<stopAt?1.:1.-hide)*(1.-exp(-u*1.25))*(k==1?.21:.15)*(1.+3.*B(who,11).w);
    }
    if(gDye){ sig=gSig/max(gW,1e-3); sca=gSca/max(gW,1e-3); gDye=false; }
    N=normalize(N);

    if(in_){
      col+=thr*pick;
      if(hide>0.){ col+=thr*dim*exp(-sig*stopAt*.5)*bead*hide; dim*=1.-hide; }
      thr*=dim*exp(-sig*u);
    }

    if(!in_){
      N=normalize(N+(sin(P.yzx*vec3(5.1,6.3,4.7)/size+vec3(0.,2.,4.))+.5*sin(P.zxy*vec3(11.,9.,13.)/size))*.011);
      float nv=-dot(N,rd); if(nv<.02){ N=normalize(N-rd*(.02-nv)); nv=.02; }
      float F=.036+.964*pow(1.-nv,5.);
      col+=thr*min(studio(reflect(rd,N),0.)*F,vec3(1.5));
      thr*=1.-F; rd=refract(rd,N,1./1.35); ro=P; way=-1.;
    } else {
      vec3 D=refract(rd,-N,1.35); bool leaves=dot(D,D)>.2;
      col+=thr*.05*min(studio(reflect(rd,-N),.35),vec3(14.))*exp(-sig*size*.7);
      if(!leaves&&turns<1){ rd=reflect(rd,-N); ro=P+rd*.02; turns++; }
      else {
        if(leaves) rd=normalize(D);
        ro=P; way=1.; layers++;
        live=layers<3&&max(thr.r,max(thr.g,thr.b))>.015&&aim(ro,rd);
        if(live) ro+=rd*.004;
      }
    }
  }
  float spread=min(length(fwidth(rd))*.8,.5);
  // what is behind it all, and where the outline is soft once more, with nothing in the way
  int looks=cover<1.?2:1;
  for(int k=0;k<looks;k++){
    bool thru=k==0&&layers>0; vec3 b=backdrop(k==0?ro:uEye,k==0?rd:first,thru?max(uPix,spread):uPix,thru?.72:1.);
    if(k==0) col+=thr*b; else col=mix(b,col,cover);
  }
  // keep the backdrop's own colour exact, and only round off the brightest light
  col=mix(col,.9+.1*tanh((col-.9)*10.),step(vec3(.9),col));
  col=pow(max(col,0.),vec3(1./2.2))+(hash(gl_FragCoord.xy)-.5)/255.;
  o=vec4(col,dot(col,vec3(.299,.587,.114)));
}`;
};
var Ba = za(!1);
var Va = za(!0);
var Ha = `#version 300 es
precision highp float; in vec2 vN; out vec4 o; uniform sampler2D uT; uniform vec2 uS;
void main(){
  vec2 u=vN*.5+.5; vec4 m=textureLod(uT,u,0.);
  float nw=textureLodOffset(uT,u,0.,ivec2(-1,1)).a, ne=textureLodOffset(uT,u,0.,ivec2(1,1)).a, sw=textureLodOffset(uT,u,0.,ivec2(-1,-1)).a, se=textureLodOffset(uT,u,0.,ivec2(1,-1)).a;
  float lo=min(m.a,min(min(nw,ne),min(sw,se))), hi=max(m.a,max(max(nw,ne),max(sw,se)));
  if(hi-lo>max(.035,hi*.09)){
    vec2 d=vec2(-((nw+ne)-(sw+se)),(nw+sw)-(ne+se)); float r=max((nw+ne+sw+se)*.03125,.0078);
    d=clamp(d/(min(abs(d.x),abs(d.y))+r),-8.,8.)/uS;
    vec3 a=.5*(textureLod(uT,u-d/6.,0.).rgb+textureLod(uT,u+d/6.,0.).rgb), b=a*.5+.25*(textureLod(uT,u-d*.5,0.).rgb+textureLod(uT,u+d*.5,0.).rgb);
    float l=dot(b,vec3(.299,.587,.114)); m.rgb=l<lo||l>hi?a:b;
  }
  o=vec4(m.rgb,1.);
}`;
var Ua = new class {
	enabled = !1;
	ctx = null;
	out;
	bus;
	noise;
	hum = null;
	rub = null;
	recent = [];
	note = 2;
	wake() {
		if (this.enabled) try {
			this.ctx || this.build(), this.ctx.state === `suspended` && this.ctx.resume();
		} catch {
			this.ctx = null;
		}
	}
	set(e) {
		this.enabled = e, e && this.wake(), this.ctx && this.out.gain.setTargetAtTime(+!!e, this.ctx.currentTime, .03);
	}
	build() {
		let e = this.ctx = new AudioContext({ latencyHint: `interactive` });
		this.bus = e.createGain(), this.out = e.createGain();
		let t = e.createBiquadFilter();
		t.type = `lowpass`, t.frequency.value = 6500;
		let n = e.createDynamicsCompressor();
		n.threshold.value = -16, n.ratio.value = 5, n.attack.value = .004, n.release.value = .15, this.bus.gain.value = .7, this.bus.connect(n), n.connect(t), t.connect(this.out), this.out.connect(e.destination), this.noise = e.createBuffer(1, e.sampleRate, e.sampleRate);
		let r = this.noise.getChannelData(0);
		for (let e = 0; e < r.length; e++) r[e] = Math.random() * 2 - 1;
		let i = (t, n) => {
			let r = e.createOscillator(), i = e.createGain();
			return r.type = t, r.frequency.value = n, i.gain.value = 0, r.start(), {
				osc: r,
				amp: i
			};
		}, a = i(`sine`, 78);
		a.osc.connect(a.amp), a.amp.connect(this.bus), this.hum = a;
		let o = i(`sawtooth`, 60), s = e.createBiquadFilter();
		s.type = `bandpass`, s.Q.value = 7, s.frequency.value = 600, o.osc.connect(s), s.connect(o.amp), o.amp.connect(this.bus), this.rub = {
			...o,
			band: s
		};
	}
	slot(e) {
		let t = this.ctx;
		if (!t || !this.enabled) return null;
		let n = t.currentTime + .004;
		return this.recent = this.recent.filter((e) => e > n), this.recent.length > 9 ? null : (this.recent.push(n + e), n);
	}
	shape(e, t, n, r, i) {
		e.setValueAtTime(0, t), e.linearRampToValueAtTime(n, t + r), e.exponentialRampToValueAtTime(n * .004, t + r + i), e.linearRampToValueAtTime(0, t + r + i + .01);
	}
	tone(e, t) {
		let n = this.ctx, r = e + (t.at ?? 0), i = n.createOscillator(), a = n.createGain();
		if (i.type = t.type ?? `sine`, i.frequency.setValueAtTime(t.f, r), t.to && i.frequency.exponentialRampToValueAtTime(t.to, r + t.dur * .7), this.shape(a.gain, r, t.peak, t.attack ?? .006, t.dur), t.low) {
			let e = n.createBiquadFilter();
			e.type = `lowpass`, e.frequency.value = t.low, i.connect(e), e.connect(a);
		} else i.connect(a);
		a.connect(this.bus), i.start(r), i.stop(r + t.dur + .05);
	}
	puff(e, t) {
		let n = this.ctx, r = e + (t.at ?? 0), i = n.createBufferSource(), a = n.createBiquadFilter(), o = n.createGain();
		i.buffer = this.noise, i.loop = !0, a.type = `bandpass`, a.Q.value = t.q ?? 1.4, a.frequency.setValueAtTime(t.f, r), t.to && a.frequency.exponentialRampToValueAtTime(t.to, r + t.dur), this.shape(o.gain, r, t.peak, t.attack ?? .005, t.dur), i.connect(a), a.connect(o), o.connect(this.bus), i.start(r, Math.random() * .5), i.stop(r + t.dur + .05);
	}
	pitch(e) {
		return Math.max(e, .2) ** -.55 * (.95 + Math.random() * .1);
	}
	poke(e) {
		let t = this.slot(.25);
		if (t === null) return;
		let n = this.pitch(e);
		this.tone(t, {
			f: 190 * n,
			to: 78 * n,
			dur: .15,
			peak: .34
		}), this.tone(t, {
			f: 110 * n,
			to: 92 * n,
			at: .05,
			dur: .12,
			peak: .1,
			attack: .02
		}), this.puff(t, {
			f: 1600,
			dur: .03,
			peak: .1
		});
	}
	boing(e, t) {
		let n = this.slot(.7);
		if (n === null) return;
		let r = this.ctx, i = this.pitch(t), a = (94 + 34 * e) * i, o = .32 + .4 * e, s = r.createOscillator(), c = r.createGain(), l = r.createOscillator(), u = r.createGain(), d = r.createBiquadFilter();
		s.type = `triangle`, s.frequency.setValueAtTime(a * 1.8, n), s.frequency.exponentialRampToValueAtTime(a, n + .08), l.frequency.setValueAtTime(12, n), l.frequency.exponentialRampToValueAtTime(6, n + o), u.gain.setValueAtTime(a * .34 * (.3 + e), n), u.gain.exponentialRampToValueAtTime(1, n + o), d.type = `lowpass`, d.frequency.value = 480 + 420 * e, l.connect(u), u.connect(s.frequency), s.connect(d), d.connect(c), c.connect(this.bus), this.shape(c.gain, n, .14 + .2 * e, .007, o), s.start(n), l.start(n), s.stop(n + o + .05), l.stop(n + o + .05);
	}
	pop(e) {
		let t = this.slot(.2);
		if (t === null) return;
		let n = this.pitch(e);
		this.tone(t, {
			f: 260 * n,
			to: 720 * n,
			dur: .075,
			peak: .34,
			attack: .004
		}), this.puff(t, {
			f: 1300,
			to: 2600,
			dur: .045,
			peak: .16
		});
	}
	snap() {
		let e = this.slot(.1);
		e !== null && (this.tone(e, {
			f: 900,
			to: 420,
			dur: .035,
			peak: .1,
			attack: .004
		}), this.puff(e, {
			f: 2600,
			dur: .02,
			peak: .07
		}));
	}
	morph(e) {
		let t = this.slot(.5);
		if (t === null) return;
		let n = this.pitch(e);
		this.puff(t, {
			f: 320 * n,
			to: 1500 * n,
			dur: .22,
			peak: .34,
			q: 4,
			attack: .1
		}), this.tone(t, {
			f: 130 * n,
			to: 330 * n,
			at: .1,
			dur: .2,
			peak: .2,
			attack: .03
		}), this.tone(t, {
			f: 330 * n,
			to: 250 * n,
			at: .28,
			dur: .16,
			peak: .12
		});
	}
	gulp(e) {
		let t = this.slot(.35);
		if (t === null) return;
		let n = this.pitch(e);
		this.tone(t, {
			f: 420 * n,
			to: 120 * n,
			dur: .14,
			peak: .32
		}), this.tone(t, {
			f: 110 * n,
			to: 210 * n,
			at: .12,
			dur: .13,
			peak: .24,
			attack: .02
		}), this.puff(t, {
			f: 900,
			to: 400,
			dur: .1,
			peak: .14
		});
	}
	land(e, t) {
		let n = this.slot(.5);
		if (n === null) return;
		let r = this.pitch(t);
		this.tone(n, {
			f: 150 * r,
			to: 54 * r,
			dur: .24,
			peak: .3 + .45 * e
		}), this.puff(n, {
			f: 1500,
			to: 480,
			dur: .07,
			peak: .3 * e,
			q: .8
		});
		for (let t = 1; t < 3; t++) this.tone(n, {
			f: (92 - 8 * t) * r,
			to: 62 * r,
			at: .14 * t,
			dur: .14,
			peak: .2 * e / t,
			attack: .028
		});
	}
	rumble(e) {
		let t = this.slot(e);
		if (t !== null) for (let n = 0; n < 6; n++) this.tone(t, {
			f: 84 + n * 13,
			to: 120 + n * 18,
			at: n * e / 6,
			dur: e / 5,
			peak: .1 + n * .03,
			attack: .02
		});
	}
	done() {
		let e = this.slot(.6);
		e !== null && [
			392,
			587,
			784
		].forEach((t, n) => this.tone(e, {
			f: t * .98,
			to: t * 1.02,
			at: n * .085,
			dur: .22,
			peak: .12,
			attack: .01
		}));
	}
	type() {
		let e = this.slot(.12);
		if (e === null) return;
		let t = [
			0,
			2,
			4,
			7,
			9,
			12,
			14
		];
		this.note = Math.min(6, Math.max(0, this.note + (Math.random() < .5 ? -1 : 1) * (Math.random() < .7 ? 1 : 2)));
		let n = 310 * 2 ** (t[this.note] / 12);
		this.tone(e, {
			f: n,
			to: n * 1.4,
			dur: .075,
			peak: .1
		}), this.puff(e, {
			f: 2300,
			dur: .02,
			peak: .03
		});
	}
	stretch(e) {
		let t = this.rub, n = this.ctx;
		if (!t || !n || !this.enabled) return;
		let r = n.currentTime;
		t.osc.frequency.setTargetAtTime((30 + 130 * e) * (.8 + Math.random() * .4), r, .02), t.band.frequency.setTargetAtTime(440 + 800 * e, r, .04), t.amp.gain.cancelScheduledValues(r), t.amp.gain.setTargetAtTime(.1 * e * Math.random(), r, .02), t.amp.gain.setTargetAtTime(0, r + .08, .05);
	}
	wobble(e) {
		let t = this.hum, n = this.ctx;
		if (!t || !n || !this.enabled) return;
		let r = n.currentTime;
		t.amp.gain.setTargetAtTime(.045 * e ** 1.4, r, .05), t.osc.frequency.setTargetAtTime(72 + 10 * e, r, .1);
	}
}();
var Wa = () => null;
var Ga = class e {
	gl;
	static font = `Bagel Fat One`;
	worlds;
	prints = /* @__PURE__ */ new Map();
	clock = 0;
	most = 2200;
	wipe = {
		x: 0,
		y: 0,
		r: 99,
		ring: 0
	};
	constructor(e) {
		this.gl = e;
		let t = () => ({
			css: Ma,
			milk: Pa(Ma),
			ink: Pa(Ma),
			word: null,
			where: Wa
		});
		this.worlds = [t(), t()];
	}
	get moving() {
		return this.wipe.r < 99;
	}
	next = null;
	turn(e, t, n, r, i, a, o, s) {
		let c = this.wipe;
		if (this.moving && !o) {
			this.next || (B.killTweensOf(c), B.to(c, {
				r: Math.max(a, c.r),
				ring: 0,
				duration: .14 * s * s,
				ease: s > 1 ? `sine.inOut` : `power1.in`,
				onComplete: () => {
					c.r = 99;
					let e = this.next;
					this.next = null, e?.();
				}
			})), this.next = () => this.turn(e, t, n, r, i, a, o, s);
			return;
		}
		let l = ja[e];
		this.worlds = [this.worlds[1], {
			css: l.milk,
			milk: Pa(l.milk),
			ink: Pa(l.word),
			word: t.trim() ? this.print(t, r) : null,
			where: n
		}], B.killTweensOf(c), o ? (c.r = 99, c.ring = 0) : (c.x = i[0], c.y = i[1], c.r = .2, c.ring = 1, B.to(c, {
			r: a,
			duration: .85 * s,
			ease: s > 1 ? `power1.inOut` : `power2.inOut`,
			onComplete: () => {
				c.r = 99;
			}
		}), B.to(c, {
			ring: 0,
			duration: .3 * s,
			delay: .55 * s,
			ease: `power1.in`
		}));
	}
	canvas(e, t) {
		let n = document.createElement(`canvas`);
		return n.width = Math.ceil(e), n.height = Math.ceil(t), n;
	}
	keep(e, t, n) {
		let r = this.gl, i = r && r.createTexture();
		if (r) {
			r.activeTexture(r.TEXTURE1), r.bindTexture(r.TEXTURE_2D, i), r.texImage2D(r.TEXTURE_2D, 0, r.R8, r.RED, r.UNSIGNED_BYTE, t), r.generateMipmap(r.TEXTURE_2D), r.texParameteri(r.TEXTURE_2D, r.TEXTURE_MIN_FILTER, r.LINEAR_MIPMAP_LINEAR), r.texParameteri(r.TEXTURE_2D, r.TEXTURE_MAG_FILTER, r.LINEAR);
			for (let e of [r.TEXTURE_WRAP_S, r.TEXTURE_WRAP_T]) r.texParameteri(r.TEXTURE_2D, e, r.CLAMP_TO_EDGE);
		}
		let a = {
			tex: i,
			pic: r ? null : t,
			w: t.width,
			h: t.height,
			text: n,
			used: ++this.clock
		};
		this.prints.set(e, a);
		let o = /* @__PURE__ */ new Set([
			this.worlds[0].word,
			this.worlds[1].word,
			a
		]), s = [...this.prints].filter(([, e]) => !o.has(e)).sort((e, t) => e[1].used - t[1].used);
		for (; this.prints.size > 26 && s.length;) {
			let [e, t] = s.shift();
			r?.deleteTexture(t.tex), this.prints.delete(e);
		}
		return a;
	}
	print(t, n) {
		let r = `${t}|${n}|${this.most}`, i = this.prints.get(r);
		if (i) return i.used = ++this.clock, i;
		let a = this.canvas(8, 8), o = a.getContext(`2d`, { willReadFrequently: !0 }), s = (t) => {
			o.font = `${t}px "${e.font}", system-ui, sans-serif`;
		}, c = n && t.length > 9 ? Ka(t) : [t], l = .86, u = (e) => {
			let t = o.measureText(e);
			return t.actualBoundingBoxLeft + t.actualBoundingBoxRight;
		};
		s(200);
		let d = Math.min(200 * this.most / Math.max(...c.map(u), 1), this.most * .36);
		s(d);
		let f = c.map((e) => o.measureText(e)), p = f[0].actualBoundingBoxAscent;
		return a.width = Math.ceil(Math.max(...c.map(u))) + 40, a.height = Math.ceil(p + f[f.length - 1].actualBoundingBoxDescent + (c.length - 1) * d * l) + 40, s(d), o.fillStyle = `#fff`, c.forEach((e, t) => o.fillText(e, (a.width - u(e)) / 2 + f[t].actualBoundingBoxLeft, 20 + p + t * d * l)), this.keep(r, a, t);
	}
	box({ word: e, where: t }) {
		let n = e && t();
		if (!e || !n || n.w < 1 || n.h < 1) return null;
		let r = Math.min(n.w, n.h * e.w / e.h), i = r * e.h / e.w;
		return {
			x: n.x + (n.w - r) / 2,
			y: n.y + (n.h - i) / 2,
			w: r,
			h: i
		};
	}
	leave(e) {
		this.gl = null, this.prints.clear();
		for (let t of this.worlds) t.word &&= this.print(t.word.text, e);
	}
	show(e, t, n, r) {
		let i = this.gl, [a, o] = this.worlds, s = [a, o].map((e) => {
			let i = this.box(e);
			return i ? [
				(i.x + i.w / 2 - n / 2) / t,
				(r / 2 - i.y - i.h / 2) / t,
				i.w / 2 / t,
				i.h / 2 / t,
				e.word.w * t / i.w
			] : [
				0,
				0,
				.001,
				.001,
				1
			];
		});
		[a.word, o.word].forEach((t, n) => {
			i.activeTexture(i.TEXTURE1 + n), i.bindTexture(i.TEXTURE_2D, t?.tex ?? null), i.uniform1i(e[`uW${n}`], 1 + n);
			let [r, a, o, c] = s[n];
			i.uniform4f(e[`uR${n}`], t ? r : 1e4, a, o, c);
		}), i.uniform2f(e.uD, s[0][4], s[1][4]), i.uniform3fv(e.uM0, a.milk), i.uniform3fv(e.uI0, a.ink), i.uniform3fv(e.uM1, o.milk), i.uniform3fv(e.uI1, o.ink);
		let c = this.wipe;
		i.uniform4f(e.uWipe, c.x, c.y, c.r, c.ring);
	}
	destroy() {
		B.killTweensOf(this.wipe);
	}
};
function Ka(e) {
	let t = e.split(` `), n = [e], r = 1 / 0;
	for (let e = 1; e < t.length; e++) {
		let i = [t.slice(0, e).join(` `), t.slice(e).join(` `)], a = Math.max(...i.map((e) => e.length));
		a < r && (r = a, n = i);
	}
	return n;
}
var qa = `modulepreload`;
var Ja = function(e, t) {
	return new URL(e, t).href;
};
var Ya = {};
var Xa = {};
var Za = function(e) {
	return e.pathname.endsWith(`.css`);
};
var Qa = function(e, t, n) {
	if (t in e) return e[t];
	let r = n();
	if (!r) {
		e[t] = void 0;
		return;
	}
	let i = r.then(() => {
		e[t] = void 0;
	}, (n) => {
		throw delete e[t], n;
	});
	return e[t] = i, i;
};
var $a = function(e, t, n) {
	let r = Promise.resolve();
	if (t && t.length > 0) {
		let e, i = document.querySelector(`meta[property=csp-nonce]`), a = i?.nonce || i?.getAttribute(`nonce`);
		function o(e) {
			return Promise.all(e.map((e) => Promise.resolve(e).then((e) => ({
				status: `fulfilled`,
				value: e
			}), (e) => ({
				status: `rejected`,
				reason: e
			}))));
		}
		function s(e) {
			return import.meta.resolve ? new URL(import.meta.resolve(e)) : new URL(e, import.meta.url);
		}
		r = o(t.map((t) => {
			t = Ja(t, n);
			let r = s(t), i = Za(r);
			return Qa(Ya, r.href, () => {
				if (e === void 0) {
					e = {
						all: /* @__PURE__ */ new Set(),
						styles: /* @__PURE__ */ new Set()
					};
					let t = document.getElementsByTagName(`link`);
					for (let n = t.length - 1; n >= 0; n--) {
						let r = t[n];
						e.all.add(r.href), r.rel === `stylesheet` && e.styles.add(r.href);
					}
				}
				let t = i ? e.styles : e.all, n = i ? Xa[r.href] : void 0;
				if (!n && t.has(r.href)) return;
				let o = document.createElement(`link`);
				if (o.rel = i ? `stylesheet` : qa, i || (o.as = `script`), o.crossOrigin = ``, o.href = r.href, a && o.setAttribute(`nonce`, a), n && delete Xa[r.href], n?.isConnected ? n.replaceWith(o) : document.head.appendChild(o), i) return new Promise((e, t) => {
					let n = (i) => {
						o.removeEventListener(`load`, n), o.removeEventListener(`error`, n), i.type === `error` ? (Xa[r.href] = o, t(Error(`Unable to preload CSS for ${r}`))) : e(i);
					};
					o.addEventListener(`load`, n), o.addEventListener(`error`, n);
				});
			});
		}).filter((e) => e !== void 0));
	}
	function i(e) {
		let t = new Event(`vite:preloadError`, { cancelable: !0 });
		if (t.payload = e, window.dispatchEvent(t), !t.defaultPrevented) throw e;
	}
	return r.then((t) => {
		for (let e of t || []) e.status === `rejected` && i(e.reason);
		return e().catch(i);
	});
};
var eo = `jellico`;
var to = 6;
var no = (e) => e ? `row${e}` : eo;
var ro = (e, t, n = 1) => [
	e[0] + t[0] * n,
	e[1] + t[1] * n,
	e[2] + t[2] * n
];
var io = (e, t) => [
	e[0] - t[0],
	e[1] - t[1],
	e[2] - t[2]
];
var ao = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2];
var oo = (e) => Math.hypot(e[0], e[1], e[2]);
var so = (e) => {
	let t = oo(e) || 1;
	return [
		e[0] / t,
		e[1] / t,
		e[2] / t
	];
};
var co = (e, t) => [
	e[1] * t[2] - e[2] * t[1],
	e[2] * t[0] - e[0] * t[2],
	e[0] * t[1] - e[1] * t[0]
];
var lo = (e, t = 0, n = 1) => Math.max(t, Math.min(n, e));
var uo = (e, t, n = 1) => [
	(e[0] * Math.cos(t) - e[1] * Math.sin(t)) * n,
	(e[0] * Math.sin(t) + e[1] * Math.cos(t)) * n,
	e[2] * n
];
var fo = [
	.085,
	.05,
	.065,
	.036,
	.045
];
var po = .3153;
var mo = 7.4;
var ho = so([
	-.46,
	.8,
	-.34
]);
var go = B.parseEase(`back.out(1.35)`);
var _o = B.parseEase(`back.in(1.1)`);
var vo = B.parseEase(`back.inOut(1.15)`);
var yo = /swiftshader|llvmpipe|softpipe|software|basic render|warp/i;
var bo = class e {
	canvas;
	on;
	flat;
	quality;
	bodies = [];
	gl;
	wall;
	main = null;
	post;
	coming = null;
	wakes;
	fills;
	awake = new Promise((e) => {
		this.wakes = e;
	});
	whole = new Promise((e) => {
		this.fills = e;
	});
	vol;
	ubo;
	fbo;
	target;
	block = /* @__PURE__ */ new Float32Array(832);
	slots = Array(Ia[0] * Ia[1] * Ia[2]).fill(null);
	used = this.slots.map(() => 0);
	clock = 0;
	bridges = [];
	drops = [];
	ripples = [];
	shock = 0;
	eye = [
		0,
		0,
		mo
	];
	rt = [
		1,
		0,
		0
	];
	up = [
		0,
		1,
		0
	];
	fw = [
		0,
		0,
		-1
	];
	w = 1;
	h = 1;
	undrawn = 99;
	frames = 0;
	spent = 0;
	late = 0;
	before = 0;
	vain = 0;
	cap = 0;
	ceiling = 1;
	raised = !1;
	started = performance.now();
	acc = 0;
	time = 0;
	ptr = {
		x: .5,
		y: .45,
		seen: -9,
		lx: .5,
		ly: .5
	};
	grab = null;
	press = {
		at: [
			0,
			0,
			0
		],
		r: 0,
		depth: 0,
		n: [
			0,
			0,
			1
		]
	};
	spots = /* @__PURE__ */ new Map();
	tags = /* @__PURE__ */ new Map();
	tweens = /* @__PURE__ */ new Map();
	gaze = `pointer`;
	glance = {
		t: 0,
		x: 0,
		y: 0
	};
	milk = Pa(Ma);
	leaving = /* @__PURE__ */ new Map();
	act = 0;
	asked = /* @__PURE__ */ new WeakMap();
	kept = 1;
	sent = 1;
	off = [];
	lost = !1;
	touched = -9;
	rolled = -9;
	calm = !1;
	tempo = 1;
	locked = !1;
	yard = {
		left: 0,
		top: 0,
		right: 1,
		bottom: 9e3
	};
	static async open(t, n) {
		let r = new URLSearchParams(location.search).has(`light`) ? null : t.getContext(`webgl2`, {
			antialias: !1,
			alpha: !1,
			powerPreference: `high-performance`,
			failIfMajorPerformanceCaveat: !0
		}), i = r?.getExtension(`WEBGL_debug_renderer_info`), a = i ? String(r.getParameter(i.UNMASKED_RENDERER_WEBGL)) : ``;
		return r && !yo.test(a) ? new e(t, n, r, null, /intel|mali|adreno|powervr/i.test(a) ? .7 : 1) : new e(t, n, null, new (await ($a(async () => {
			let { Flat: e } = await import("./flat-BJu8l3KU-Bcuo8IkS.js");
			return { Flat: e };
		}, [], import.meta.url))).Flat(t));
	}
	constructor(e, t, n, r = null, i = 1) {
		this.canvas = e, this.on = t, this.flat = r, this.quality = i, this.calm = matchMedia(`(prefers-reduced-motion: reduce)`).matches, n ? (this.gl = n, this.build()) : this.lighten(r);
		let a = new Aa(eo, ha);
		this.paint(a, `strawberry`), this.bodies.push(a), this.listen(), this.resize();
		for (let e = 0; e < 5; e++) this.drops.push({
			pos: [
				0,
				0,
				0
			],
			vel: [
				0,
				0,
				0
			],
			far: [
				1.32,
				1.5,
				1.24,
				1.62,
				1.4
			][e],
			turn: e * 2.4,
			tilt: [
				.5,
				-.8,
				.15,
				.9,
				-.3
			][e],
			pace: [
				.21,
				.15,
				-.18,
				.12,
				.25
			][e],
			size: 0
		});
		B.ticker.add(this.frame);
	}
	get easy() {
		return 1 + (this.tempo - 1) * .5;
	}
	get core() {
		return this.bodies[0];
	}
	get helpers() {
		return this.bodies.length - 1;
	}
	get idleFor() {
		return this.grab ? 0 : this.time - this.touched;
	}
	find(e) {
		return this.bodies.find((t) => t.id === e);
	}
	destroy() {
		B.ticker.remove(this.frame), this.off.forEach((e) => e()), this.wall.destroy(), this.flat && (this.flat.destroy(), xa(null));
		for (let e of this.tweens.values()) e.kill();
		B.killTweensOf([
			...this.bodies,
			...this.bridges,
			...this.drops,
			this.press,
			this.milk
		]);
	}
	lighten(e) {
		document.documentElement.classList.add(`light`), this.flat = e, xa((t) => e.cast(t)), this.coming = null, this.wall ? this.wall.leave(this.w / this.h < .8) : this.wall = new Ga(null), Promise.all([e.ready(ha.mold, `strawberry`), ...this.bodies.map((t) => e.ready(t.to.mold, t.flavour))]).then(() => {
			this.wakes(), this.fills();
		});
	}
	switching = !1;
	async giveUp(e) {
		if (!(this.flat || this.switching)) {
			this.switching = !0;
			try {
				let { Flat: t } = await $a(async () => {
					let { Flat: e } = await import("./flat-BJu8l3KU-Bcuo8IkS.js");
					return { Flat: e };
				}, [], import.meta.url);
				console.info(`Jellico: drawn the light way from now on (${e}).`);
				let n = this.gl;
				this.lost = !1, this.quality = this.ceiling = 1, this.lighten(new t(this.canvas)), this.resize(), n.getExtension(`WEBGL_lose_context`)?.loseContext();
			} catch (e) {
				this.lost = !0, this.on.broken(e);
			}
		}
	}
	build() {
		let e = this.gl, t = e.getExtension(`KHR_parallel_shader_compile`), n = So(e, Ra, Ha), r = t ? So(e, Ra, Va) : null, i = So(e, Ra, Ba), a = (n) => e.getProgramParameter(n, t.COMPLETION_STATUS_KHR), o = (t) => {
			this.main = Co(e, t), e.uniformBlockBinding(t, e.getUniformBlockIndex(t, `Jelly`), 0), this.wakes();
		};
		this.main = null, this.post = Co(e, n), this.coming = () => {
			!r || a(i) ? (this.coming = null, o(i), r && e.deleteProgram(r), this.frames = this.spent = 0, this.fills()) : performance.now() - this.started > 9e3 ? this.giveUp(`its picture took too long to build`) : !this.main && a(r) && o(r);
		}, e.bindVertexArray(e.createVertexArray()), e.bindBuffer(e.ARRAY_BUFFER, e.createBuffer()), e.bufferData(e.ARRAY_BUFFER, new Float32Array([
			-1,
			-1,
			3,
			-1,
			-1,
			3
		]), e.STATIC_DRAW), e.enableVertexAttribArray(0), e.vertexAttribPointer(0, 2, e.FLOAT, !1, 0, 0), this.vol = e.createTexture(), e.activeTexture(e.TEXTURE0), e.bindTexture(e.TEXTURE_3D, this.vol), e.texStorage3D(e.TEXTURE_3D, 1, e.R16F, 64 * Ia[0], 64 * Ia[1], 64 * Ia[2]);
		for (let t of [e.TEXTURE_MIN_FILTER, e.TEXTURE_MAG_FILTER]) e.texParameteri(e.TEXTURE_3D, t, e.LINEAR);
		for (let t of [
			e.TEXTURE_WRAP_S,
			e.TEXTURE_WRAP_T,
			e.TEXTURE_WRAP_R
		]) e.texParameteri(e.TEXTURE_3D, t, e.CLAMP_TO_EDGE);
		this.slots.fill(null), this.ubo = e.createBuffer(), e.bindBuffer(e.UNIFORM_BUFFER, this.ubo), e.bufferData(e.UNIFORM_BUFFER, this.block.byteLength, e.DYNAMIC_DRAW), e.bindBufferBase(e.UNIFORM_BUFFER, 0, this.ubo), this.fbo = e.createFramebuffer(), this.target = e.createTexture(), this.wall = new Ga(e);
	}
	slotOf(e) {
		if (!e.vol || this.flat) return -1;
		let t = this.slots.indexOf(e);
		if (t < 0) {
			let n = new Set(this.bodies.flatMap((e) => [e.fromSlot, e.toSlot]));
			t = 0;
			let r = 1 / 0;
			for (let e = 0; e < this.slots.length; e++) !n.has(e) && this.used[e] < r && (r = this.used[e], t = e);
			this.slots[t] = e;
			let i = this.gl;
			i.activeTexture(i.TEXTURE0), i.bindTexture(i.TEXTURE_3D, this.vol), i.texSubImage3D(i.TEXTURE_3D, 0, (t & 3) * 64, (t >> 2 & 3) * 64, (t >> 4) * 64, 64, 64, 64, i.RED, i.FLOAT, e.vol);
		}
		return this.used[t] = ++this.clock, t;
	}
	resize = () => {
		let e = this.canvas.getBoundingClientRect();
		if (this.w = Math.max(1, e.width), this.h = Math.max(1, e.height), this.flat) {
			this.flat.resize(this.w, this.h, Math.min(devicePixelRatio || 1, 1.5) * this.quality), this.wall.most = Math.max(900, Math.min(1500, Math.ceil(this.w / 300) * 300));
			return;
		}
		let t = Math.min(devicePixelRatio || 1, 2) * this.quality, n = 29e5;
		this.w * this.h * t * t > n && (t = Math.sqrt(n / (this.w * this.h)));
		let r = Math.max(2, Math.round(this.w * t)), i = Math.max(2, Math.round(this.h * t));
		(this.canvas.width !== r || this.canvas.height !== i) && (this.canvas.width = r, this.canvas.height = i);
		let a = Math.min(devicePixelRatio || 1, 2, Math.sqrt(n / (this.w * this.h)));
		this.wall.most = Math.min(2200, Math.max(900, Math.ceil(Math.min(this.w, 1360) * a * 1.04 / 300) * 300));
		let o = this.gl;
		o.activeTexture(o.TEXTURE5), o.bindTexture(o.TEXTURE_2D, this.target), o.texImage2D(o.TEXTURE_2D, 0, o.RGBA8, r, i, 0, o.RGBA, o.UNSIGNED_BYTE, null);
		for (let e of [o.TEXTURE_MIN_FILTER, o.TEXTURE_MAG_FILTER]) o.texParameteri(o.TEXTURE_2D, e, o.LINEAR);
		for (let e of [o.TEXTURE_WRAP_S, o.TEXTURE_WRAP_T]) o.texParameteri(o.TEXTURE_2D, e, o.CLAMP_TO_EDGE);
		o.bindFramebuffer(o.FRAMEBUFFER, this.fbo), o.framebufferTexture2D(o.FRAMEBUFFER, o.COLOR_ATTACHMENT0, o.TEXTURE_2D, this.target, 0);
	};
	get unit() {
		return this.h / (2 * mo * po);
	}
	world(e, t, n) {
		let r = (mo - n) / mo / this.unit;
		return [
			(e - this.w / 2) * r,
			(this.h / 2 - t) * r,
			n
		];
	}
	place(e, t) {
		this.spots.set(e, t);
	}
	settleSpots() {
		for (let e of this.bodies) {
			let t = this.spots.get(e.id), n = this.core;
			if (t) {
				let n = (mo - (t.z ?? 0)) / mo / this.unit;
				e.home = this.world(t.x, t.y, t.z ?? 0), e.size = t.wide / 2 * n, e.along = (t.push ?? 0) * n, e.fresh && (e.fresh = !1, e.path = null, e.pos = [...e.home], e.vel = [
					0,
					0,
					0
				]);
			} else e.off && (e.home = [
				n.home[0] + e.off[0],
				n.home[1] + e.off[1],
				e.off[2]
			], e.size = n.size);
		}
	}
	tag(e, t) {
		t ? this.tags.set(e, t) : this.tags.delete(e);
	}
	theme(e, t, n) {
		let r = Pa(ja[e].milk), i = (mo + La) / mo, [a, o] = this.core.at, s = this.w / 2 / this.unit * i, c = this.h / 2 / this.unit * i;
		B.to(this.milk, {
			0: r[0],
			1: r[1],
			2: r[2],
			duration: this.calm ? 0 : .7 * this.tempo,
			ease: `sine.inOut`,
			overwrite: !0
		}), this.wall.turn(e, t, n, this.w / this.h < .8, [a * i, o * i], (Math.hypot(s + Math.abs(a * i), c + Math.abs(o * i)) + .4) * 1.1, this.calm, this.tempo);
	}
	ready(e) {
		this.wall.print(e, this.w / this.h < .8);
	}
	async prepare(e, t) {
		await (this.flat ? this.flat.ready(e, t) : Sa(e));
	}
	aimCamera() {
		let e = +!this.calm, t = (this.ptr.lx - .5) * .11 * e, n = (this.ptr.ly - .5) * .06 * e, r = Math.cos(n), i = Math.sin(n), a = Math.cos(t), o = Math.sin(t);
		this.fw = [
			-o * r,
			-i,
			-a * r
		], this.rt = [
			a,
			0,
			-o
		], this.up = co(this.rt, this.fw), this.eye = [
			-this.fw[0] * mo,
			-this.fw[1] * mo,
			-this.fw[2] * mo
		];
	}
	ray(e, t) {
		let n = e / this.w * 2 - 1, r = 1 - t / this.h * 2, i = po * this.w / this.h;
		return so([
			this.fw[0] + this.rt[0] * n * i + this.up[0] * r * po,
			this.fw[1] + this.rt[1] * n * i + this.up[1] * r * po,
			this.fw[2] + this.rt[2] * n * i + this.up[2] * r * po
		]);
	}
	project(e) {
		let t = io(e, this.eye), n = Math.max(ao(t, this.fw), .1), r = po * this.w / this.h;
		return [(ao(t, this.rt) / n / r + 1) / 2 * this.w, (1 - ao(t, this.up) / n / po) / 2 * this.h];
	}
	pick(e, t) {
		let n = this.ray(e, t), r = this.eye, i = null;
		for (let e of this.bodies) {
			let t = io(r, e.at), a = ao(t, n), o = a * a - ao(t, t) + e.reach * e.reach;
			if (o < 0) continue;
			let s = Math.max(0, -a - Math.sqrt(o)), c = -a + Math.sqrt(o);
			for (let t = 0; t < 60 && s < c; t++) {
				let t = e.distance(ro(r, n, s));
				if (t < .004) {
					(!i || s < i.t) && (i = {
						body: e,
						t: s
					});
					break;
				}
				s += t * .9;
			}
		}
		if (!i) return null;
		let a = ro(r, n, i.t), o = .03, s = i.body, c = (e) => s.distance(ro(a, e));
		return {
			body: s,
			at: a,
			normal: so([
				c([
					o,
					0,
					0
				]) - c([
					-.03,
					0,
					0
				]),
				c([
					0,
					o,
					0
				]) - c([
					0,
					-.03,
					0
				]),
				c([
					0,
					0,
					o
				]) - c([
					0,
					0,
					-.03
				])
			])
		};
	}
	listen() {
		let e = this.canvas, t = (e, t, n, r) => {
			e.addEventListener(t, n, r), this.off.push(() => e.removeEventListener(t, n, r));
		}, n = new ResizeObserver(() => this.resize());
		n.observe(e), this.off.push(() => n.disconnect()), t(window, `pointermove`, this.move, { passive: !0 }), t(e, `pointerdown`, this.down), t(window, `pointerup`, this.lift), t(window, `pointercancel`, this.lift), t(e, `webglcontextlost`, (e) => {
			this.flat || (e.preventDefault(), this.lost = !0, setTimeout(() => {
				this.lost && this.giveUp(`the card went away`);
			}, 3e3));
		}), t(e, `webglcontextrestored`, () => {
			if (!this.flat) {
				this.build(), this.resize(), this.lost = !1;
				for (let e of this.bodies) e.fromSlot = this.slotOf(e.from), e.toSlot = this.slotOf(e.to);
				dispatchEvent(new Event(`jellico:again`));
			}
		});
	}
	at(e) {
		let t = this.canvas.getBoundingClientRect();
		return [e.clientX - t.left, e.clientY - t.top];
	}
	onPlane(e, t, n) {
		let r = this.ray(e, t), i = ao(io(n, this.eye), this.fw) / ao(r, this.fw);
		return ro(this.eye, r, i);
	}
	move = (e) => {
		let [t, n] = this.at(e), r = t - this.ptr.x * this.w, i = n - this.ptr.y * this.h;
		if (this.ptr.x = t / this.w, this.ptr.y = n / this.h, this.ptr.seen = this.time, this.grab && e.pointerId === this.grab.id) {
			let e = this.grab, r = this.onPlane(t, n, e.start);
			e.fling = [
				(e.fling[0] + (r[0] - e.to[0]) * 60) / 2,
				(e.fling[1] + (r[1] - e.to[1]) * 60) / 2,
				0
			], e.to = r, e.moved = Math.max(e.moved, Math.hypot(t - e.x, n - e.y));
			return;
		}
		let a = e.target === this.canvas;
		if (!(a || e.target.closest?.(`[data-clear]`)) || e.pointerType === `touch` || this.locked) return;
		let o = this.pick(t, n), s = Math.hypot(r, i);
		if (a && (this.canvas.style.cursor = o ? `grab` : ``), o && s > 5) {
			let e = Math.min(s, 40) / s;
			o.body.knock(o.body.toRound(o.at), [
				r * e * .008,
				-i * e * .008,
				-.03
			], .6), o.body.vel[0] += r * e * .004, o.body.vel[1] -= i * e * .004;
		}
	};
	down = (e) => {
		if (e.button !== 0 || this.grab || this.locked) return;
		let [t, n] = this.at(e);
		this.ptr.x = t / this.w, this.ptr.y = n / this.h, this.ptr.seen = this.time;
		let r = this.pick(t, n);
		if (Ua.wake(), !r || r.body.path || this.leaving.has(r.body)) return;
		this.touched = this.time, e.preventDefault(), this.canvas.setPointerCapture(e.pointerId), this.canvas.style.cursor = `grabbing`;
		let i = r.body;
		this.grab = {
			body: i,
			anchor: i.toCast(i.toRound(r.at)),
			normal: r.normal,
			start: r.at,
			tip: [...r.at],
			tipV: [
				0,
				0,
				0
			],
			to: [...r.at],
			id: e.pointerId,
			moved: 0,
			t: this.time,
			x: t,
			y: n,
			carry: !1,
			fling: [
				0,
				0,
				0
			]
		}, i.knock(i.toRound(r.at), [
			-r.normal[0] * .8,
			-r.normal[1] * .8,
			-r.normal[2] * .8
		]), this.ripple(r.at, .02 * i.scale), this.press = {
			at: r.at,
			n: r.normal,
			r: .2 * Math.max(i.scale, .5),
			depth: 0
		}, B.to(this.press, {
			depth: this.press.r * .85,
			duration: .16,
			ease: `power2.out`
		}), Ua.poke(i.scale);
	};
	lift = (e) => {
		e.pointerType !== `mouse` && (this.ptr.x = .5, this.ptr.y = .45, this.ptr.seen = -9);
		let t = this.grab;
		if (!t || e.pointerId !== t.id) return;
		this.grab = null, this.canvas.style.cursor = ``, this.touched = this.time;
		let n = t.body;
		t.carry ? this.letGo(n, t.fling) : (n.pull = null, B.to(this.press, {
			depth: 0,
			duration: .2,
			ease: `power2.out`
		}), t.moved < 7 ? e.type !== `pointercancel` && this.time - t.t < .4 && this.on.tap(n.id) : Ua.boing(Math.min(1, oo(io(t.tip, t.start))), n.scale), this.recoil(t));
	};
	recoil(e) {
		let t = this.bridges.find((t) => !t.b && t.a === e.body);
		t && B.to(t, {
			ra: .02,
			rb: .02,
			duration: .24,
			ease: `power2.in`,
			onUpdate: () => {
				let n = e.body.toWorld(e.anchor);
				for (let e = 0; e < 3; e++) t.tip[e] += (n[e] - t.tip[e]) * .34;
			},
			onComplete: () => this.snap(t)
		});
	}
	pulling(e) {
		let t = this.grab;
		if (!t) return;
		let n = t.body;
		if (t.carry) {
			t.to = this.onPlane(this.ptr.x * this.w, this.ptr.y * this.h, t.start), n.held = [...t.to];
			return;
		}
		let r = n.toWorld(t.anchor), i = oo(io(t.to, r)), a = n.scale;
		for (let n = 0; n < 3; n++) t.tipV[n] += ((t.to[n] - t.tip[n]) * 900 - t.tipV[n] * 46) * e, t.tip[n] += t.tipV[n] * e;
		let o = lo((i - .06) / .22);
		n.pull = {
			at: r,
			to: t.to,
			grip: .62 * Math.max(.15, o)
		}, this.press.at = r, o > .6 && (this.press.depth *= Math.exp(-e * 16));
		let s = oo(io(t.tip, r)), c = this.bridges.find((e) => !e.b && e.a === n);
		if (s > .1 && !c && o > .2 && this.bridges.push(c = {
			a: n,
			b: null,
			inner: [
				0,
				0,
				0
			],
			tip: t.tip,
			ra: .05,
			rb: .05,
			k: .3 * a
		}), c) {
			let e = t.anchor, r = Math.hypot(...e) || 1, i = Math.max(.3, 1 - .34 / r), o = Math.min(1, s / (1.3 * a));
			c.inner = n.toWorld([
				e[0] * i,
				e[1] * i,
				e[2] * i
			]), c.tip = [...t.tip];
			let l = Math.min(1, s / (.35 * a));
			c.ra = a * (.36 - .12 * o) * l, c.rb = a * (.24 - .1 * o) * l, c.k = a * (.42 - .16 * o), Ua.stretch(o);
		}
		let l = this.w / 2 / this.unit;
		n === this.core ? i > Math.min(1.35, l * .6) && this.helpers < to && this.bodies.every((e) => e === n || e.off) ? this.pinchOff(t, c) : i > Math.min(2, l * .85) && (this.grab = null, n.pull = null, this.recoil(t), this.canvas.style.cursor = ``, B.to(this.press, {
			depth: 0,
			duration: .2
		}), Ua.boing(1, a)) : n.off && i > .6 * a + .1 && (t.carry = !0, n.pull = null, n.vel = [
			0,
			0,
			0
		], c && this.snap(c), Ua.pop(a), this.press.depth = 0);
	}
	pinchOff(e, t) {
		let n = this.core, r = `h${Date.now().toString(36)}${Math.floor(Math.random() * 1e3)}`;
		n.pull = null, t && this.snap(t), this.press.depth = 0;
		let i = this.spawn(r, [...e.tip], .2);
		i.off = io(e.tip, n.home), i.held = [...e.to], this.strand(n, i, .2, .17, .42), this.grab = {
			...e,
			body: i,
			carry: !0,
			moved: 99
		};
		let a = so(io(n.at, e.tip));
		n.knock([
			-a[0] * .8,
			-a[1] * .8,
			-a[2] * .8
		], [
			a[0] * 2.6,
			a[1] * 1.4,
			a[2] * 2.6
		]), n.vel[0] += a[0] * 2.2, n.vel[1] += a[1] * 2.2, i.shiver(3), Ua.pop(.5), this.share(), this.on.pinch(r);
	}
	letGo(e, t) {
		e.held = null;
		let n = this.core, r = e.pos[0] - n.pos[0], i = e.pos[1] - n.pos[1];
		Math.hypot(r, i) < n.scale * .6 ? this.on.returned(e.id) : (e.off = [
			e.pos[0] - n.home[0] + lo(t[0] * .06, -.6, .6),
			e.pos[1] - n.home[1] + lo(t[1] * .06, -.6, .6),
			.55
		], e.vel = [
			lo(t[0] * .3, -3, 3),
			lo(t[1] * .3, -3, 3),
			0
		]);
	}
	jostle(e) {
		let t = this.core, n = this.bodies.filter((e) => e.off && !e.held && !this.leaving.has(e));
		if (!n.length) return;
		let { left: r, top: i, right: a, bottom: o } = this.yard, [s, c] = this.world(r, i, .55), [l, u] = this.world(a, o, .55), d = Math.min(1, e * 5);
		for (let e of n) {
			for (let r of [t, ...n]) if (r !== e) {
				let n = r === t ? [
					0,
					0,
					0
				] : r.off, i = e.off[0] - n[0] || .01, a = e.off[1] - n[1] || .01, o = Math.hypot(i, a), s = (r === t ? t.scale * .86 : r.scale) + e.scale * 1.04 - o;
				s > 0 && (e.off[0] += i / o * s * d, e.off[1] += a / o * s * d);
			}
			let r = e.scale * 1.04, i = lo(t.home[0] + e.off[0], Math.min(s + r, 0), Math.max(l - r, 0)), a = u + r + 46 / this.unit, o = c - e.scale * 1.2, f = lo(t.home[1] + e.off[1], Math.min(a, o), o);
			e.off[0] += (i - t.home[0] - e.off[0]) * d * 2, e.off[1] += (f - t.home[1] - e.off[1]) * d * 2;
		}
	}
	paint(e, t, n = 0) {
		let { clear: r, lit: i } = ja[t];
		e.flavour = t, n ? (B.to(e.clear, {
			0: r[0],
			1: r[1],
			2: r[2],
			duration: n,
			ease: `sine.inOut`,
			overwrite: !0
		}), B.to(e.sca, {
			0: i[0],
			1: i[1],
			2: i[2],
			duration: n,
			ease: `sine.inOut`,
			overwrite: !0
		})) : (e.clear = [...r], e.sca = [...i]);
	}
	ripple(e, t) {
		this.ripples.push({
			at: [...e],
			t: 0,
			amp: t
		}), this.ripples.length > 4 && this.ripples.shift();
	}
	snap(e) {
		B.killTweensOf(e);
		let t = this.bridges.indexOf(e);
		t >= 0 && this.bridges.splice(t, 1);
	}
	spawn(e, t, n) {
		let r = this.core, i = new Aa(e, r.to);
		return i.fromSlot = i.toSlot = this.slotOf(r.to), i.work = r.work, i.flavour = r.flavour, i.pos = t, i.home = [...t], i.size = r.size, i.part = n, i.clear = [...r.clear], i.sca = [...r.sca], i.look = [...r.look], this.bodies.push(i), this.settleSpots(), i.settle(), i;
	}
	strand(e, t, n, r, i) {
		if (this.bridges.length >= 14 - this.drops.length) return;
		let a = {
			a: e,
			b: t,
			inner: e.at,
			tip: t.at,
			ra: n,
			rb: r,
			k: .24
		};
		this.bridges.push(a), B.to(a, {
			ra: .012,
			rb: .012,
			k: .05,
			duration: i,
			ease: `power2.in`,
			onComplete: () => {
				this.snap(a), Ua.snap();
			}
		});
	}
	bit(e) {
		return e <= 2 ? .54 : e === 3 ? .5 : e === 4 ? .46 : .42;
	}
	share(e = .7) {
		let t = this.bodies.filter((e) => e.off && !this.leaving.has(e)), n = this.bit(t.length);
		B.to(this.core, {
			part: Math.cbrt(Math.max(1 - .8 * t.length * n ** 3, .3)),
			duration: e,
			ease: `back.out(1.8)`,
			overwrite: `auto`
		});
		for (let r of t) B.to(r, {
			part: n,
			duration: e,
			ease: `back.out(1.8)`,
			overwrite: `auto`
		});
	}
	async become(e, t, n) {
		let r = this.find(e);
		if (!r) return;
		let i = (this.asked.get(r) ?? 0) + 1;
		this.asked.set(r, i);
		let a = await Sa(t);
		if (!this.bodies.includes(r) || this.asked.get(r) !== i || (n && this.paint(r, n, this.calm ? 0 : .3 * this.tempo), r.work = t.work ?? `hop`, r.to === a)) return;
		if (this.tweens.get(r)?.kill(), r.morph > .5 && (r.from = r.to, r.fromSlot = r.toSlot), r.to = a, r.toSlot = this.slotOf(a), r.morph = 0, this.calm) {
			r.morph = 1, r.round = 0, r.twirl = 0;
			return;
		}
		let o = B.timeline({ onComplete: () => {
			r.from = a, r.fromSlot = r.toSlot, r.morph = 1, r.twirl = 0;
		} });
		this.tweens.set(r, o), o.to(r, {
			round: .92,
			duration: .22,
			ease: `power2.in`
		}).call(() => {
			r.squash(r.scale > .7 ? 2.4 : 1.8), Ua.morph(r.scale);
		}, [], .1).fromTo(r, { twirl: 0 }, {
			twirl: Math.PI * 2,
			duration: .8,
			ease: `power2.inOut`
		}, 0).to(r, {
			morph: 1,
			duration: .2,
			ease: `none`
		}, .18).to(r, {
			round: 0,
			duration: .95,
			ease: `elastic.out(1.05,0.42)`
		}, .32).call(() => {
			r.squash(-2.2), r.shiver(1);
		}, [], .34).timeScale(1 / this.tempo), await o.then();
	}
	gulp(e) {
		let t = this.core, n = so(io(e.at, t.at)), r = e.vel, i = Math.min(1, e.scale / Math.max(t.scale, .1));
		t.knock([
			n[0] * .8,
			n[1] * .8,
			n[2] * .8
		], [
			lo(r[0] * .4, -2.4, 2.4),
			lo(r[1] * .4, -2.4, 2.4),
			-.6
		], .4 + .6 * i), t.vel[0] += lo(r[0] * .1, -.8, .8), t.vel[1] += lo(r[1] * .1, -.8, .8), this.ripple(ro(t.at, n, t.scale), .035 * t.scale), Ua.gulp(e.scale), this.shock = Math.max(this.shock, .5), B.fromTo(t, { glow: .28 }, {
			glow: 0,
			duration: .55,
			ease: `power2.in`,
			overwrite: `auto`
		});
	}
	async whirl(e, { out: t = .6, round: n = .86, back: r = .62 } = {}) {
		let i = this.core, a = e.length, o = this.act, s = this.w / 2 / this.unit, c = this.h / 2 / this.unit, l = (e) => e / i.size;
		if (await Promise.all(e.flat().map((e) => Sa(e.mold))), o !== this.act) return;
		let u = Math.min(.5, s * .27), d = Math.min(s - u * 1.25, 2.85), f = Math.min(c * .88 - u * 1.28, 1.6), p = Math.min(.6, s * .36), m = t + n + r + a * .04, h = Math.ceil(m * 120) + 2, g = new Float32Array(h);
		for (let e = 1; e < h; e++) {
			let i = e / 120, a = lo((i - t - n) / r);
			g[e] = g[e - 1] + (1 + 1.5 * lo(i / t) ** 2 + 6.2 * a ** 1.7) / 120;
		}
		let _ = (e) => {
			let t = lo(e * 120, 0, h - 1.001), n = Math.floor(t);
			return g[n] + (g[n + 1] - g[n]) * (t - n);
		};
		this.shock = .6, Ua.pop(.8), B.to(i, {
			part: l(p),
			duration: .5,
			ease: `back.out(2.4)`,
			overwrite: `auto`
		}), i.squash(-2.6), i.shiver(2);
		for (let e of this.drops) e.pos = [...i.pos], e.vel = [
			(Math.random() - .5) * 9,
			(Math.random() - .5) * 9,
			1
		], B.to(e, {
			size: 1,
			duration: .5,
			ease: `back.out(2)`
		});
		let v = 0, y = e.map(([e]) => this.spawn(e.id, [...i.at], l(u * .3)));
		this.gaze = y[0], await Promise.all(y.map(async (o, s) => {
			let [c, m] = e[s], h = Math.PI / 2 + (s + .5) / a * Math.PI * 2, g = s * .022, y = t + n + s * .04;
			this.strand(i, o, p * .42, u * .4, .34), B.to(o, {
				part: l(u),
				duration: .5,
				delay: g,
				ease: `back.out(1.6)`
			}), B.delayedCall(.06 + g, () => void this.become(c.id, c.mold, c.flavour)), B.delayedCall(t + n * .3 + s * .05, () => void this.become(c.id, m.mold, m.flavour)), B.to(o, {
				goo: .3 * Math.min(1, p * 1.6),
				duration: .3,
				delay: y + r * .4
			}), B.to(o, {
				part: l(u * .42),
				duration: r * .5,
				delay: y + r * .5,
				ease: `power1.in`
			}), B.delayedCall(y + r * .45, () => this.paint(o, i.flavour, r * .4)), await o.fly(y + r, (e) => {
				let n = go(lo((e - g) / t)) * (1 - _o(lo((e - y) / r))), a = h - _(e), o = Math.sin(a);
				return [
					i.pos[0] + Math.cos(a) * d * n,
					i.pos[1] + (o * f + .1) * n,
					i.pos[2] - o * .8 * n + .12
				];
			}), this.bodies.includes(o) && (v++, this.gulp(o), this.remove(o, !1), B.to(i, {
				part: l(p) + (1 - l(p)) * (v / a),
				duration: .4,
				ease: `back.out(3)`,
				overwrite: `auto`
			}));
		})), this.gaze = `pointer`;
	}
	async toss(e, t, n, r) {
		let i = this.spawn(`drop`, [...this.core.at], .05), a = this.core, o = this.world(e, t, .4), s = [...a.at];
		i.open = 0, i.size = 1, i.morph = 1, i.from = i.to = ha, i.fromSlot = i.toSlot = -1, this.strand(a, i, a.scale * .3, .12, r * .6), B.to(i, {
			part: n / 2 / this.unit,
			duration: r * .8,
			ease: `power2.out`
		});
		let c = B.parseEase(`power2.inOut`);
		await i.fly(r, (e) => {
			let t = c(e / r), n = Math.sin(Math.PI * t);
			return [
				s[0] + (o[0] - s[0]) * t + .55 * n,
				s[1] + (o[1] - s[1]) * t,
				s[2] + (o[2] - s[2]) * t + .5 * n
			];
		}), this.remove(i, !1);
	}
	land() {
		let e = this.core, t = [...e.pos];
		if (this.calm) return;
		let n = 8.7795;
		e.squash(-1.6), Ua.boing(.6, e.scale), B.delayedCall(.44, () => e.squash(1.7)), e.fly(.95, (r) => {
			let i = vo(lo(r / .6)), a = t[1] - e.home[1];
			return [
				t[0] + (e.home[0] - t[0]) * i,
				e.home[1] + Math.exp(-1.98 * r) * (a * Math.cos(n * r) + (3.1 + 1.98 * a) / n * Math.sin(n * r)),
				t[2] + (e.home[2] - t[2]) * i
			];
		});
	}
	async split(e, t) {
		let n = this.core, r = this.act, i = this.easy;
		if (e = e.filter((e) => !this.find(e.id)).slice(0, to - this.helpers), this.kept = t, this.sent = e.length, await Promise.all(e.map((e) => Sa(e.mold))), r === this.act) {
			if (this.calm) {
				for (let t of e) {
					let e = this.spawn(t.id, [...n.at], 1);
					e.pos = [...e.home], this.become(t.id, t.mold, t.flavour);
				}
				B.set(n, { part: t });
			} else {
				Ua.rumble(.3), n.squash(2.4), B.to(n, {
					part: 1.06,
					duration: .24 * i,
					ease: `power1.in`,
					overwrite: `auto`
				});
				for (let e = 0; e < 3; e++) n.shiver(1.6 + e * .6), await xo(80 * i);
				r === this.act && (B.to(n, {
					part: t,
					duration: .7 * i,
					ease: `back.out(2)`,
					overwrite: `auto`
				}), await Promise.all(e.map(async (e, t) => {
					if (await xo(t * 85 * i), r !== this.act) return;
					let a = this.spawn(e.id, [...n.at], .3), o = .95 * i;
					this.strand(n, a, n.scale * .3, a.size * .5, .42 * i), Ua.pop(a.size);
					let s = io(a.home, n.pos), c = oo(s) || 1;
					n.knock([
						s[0] / c,
						s[1] / c,
						.3
					], [
						-s[0] / c * .9,
						-s[1] / c * .9,
						-.6
					]), B.to(a, {
						part: 1,
						duration: .6 * i,
						ease: `back.out(1.5)`
					}), B.delayedCall(.2 * i, () => void this.become(e.id, e.mold, e.flavour)), await a.fly(o, (e) => {
						let t = e / o, r = go(t), i = uo(io(a.home, n.pos), 1.15 * (1 - t) ** 2, r);
						return i[2] = (a.home[2] - n.pos[2]) * r + .5 * Math.sin(Math.PI * t), ro(n.pos, i);
					});
				})));
			}
		}
	}
	shift(e, t, n) {
		let r = Array.from({ length: 2 * t + 1 }, (e, n) => this.find(no(n - t)));
		if (!r[t + e]) return !1;
		let i = r[e > 0 ? 0 : 2 * t];
		r.forEach((n, r) => {
			n && (n.id = no(n === i ? e * t : r - t - e));
		});
		let a = this.find(eo);
		if (this.bodies.splice(this.bodies.indexOf(a), 1), this.bodies.unshift(a), !i || i === a || this.leaving.has(i)) return !0;
		let o = (this.asked.get(i) ?? 0) + 1;
		return this.asked.set(i, o), i.fresh = !0, Sa(n.mold).then((e) => {
			this.asked.get(i) === o && (this.tweens.get(i)?.kill(), i.from = i.to = e, i.fromSlot = i.toSlot = this.slotOf(e), i.morph = 1, i.round = i.twirl = 0, i.work = n.mold.work ?? `hop`);
		}), this.paint(i, n.flavour), !0;
	}
	absorb(e) {
		let t = typeof e == `string` ? this.find(e) : e;
		if (!t || t === this.core) return Promise.resolve();
		let n = this.leaving.get(t);
		if (n) return n;
		let r = this.comeHome(t);
		return this.bodies.includes(t) && this.leaving.set(t, r), r;
	}
	async comeHome(e) {
		let t = this.core;
		if (e.busy = 0, e.held = null, e.pull = null, !this.calm) {
			let n = io(e.pos, t.pos), r = (.5 + Math.min(.35, oo(n) * .09)) * this.easy, i = e.part;
			if (B.to(e, {
				goo: .34 * Math.min(1, t.scale),
				duration: r * .5,
				delay: r * .4
			}), B.to(e, {
				part: i * .5,
				duration: r * .4,
				delay: r * .6,
				ease: `power1.in`,
				overwrite: `auto`
			}), await e.fly(r, (e) => {
				let i = e / r, a = uo(n, -1.5 * i * i, 1 - _o(i));
				return a[1] *= 1 - .55 * Math.sin(Math.PI * i), ro(t.pos, a);
			}), !this.bodies.includes(e)) return;
			this.gulp(e);
		}
		this.remove(e);
	}
	remove(e, t = !0) {
		B.killTweensOf(e), this.tweens.get(e)?.kill(), this.tweens.delete(e), this.leaving.delete(e), this.asked.delete(e);
		for (let t of this.bridges.filter((t) => t.a === e || t.b === e)) this.snap(t);
		this.grab?.body === e && (this.grab = null), this.gaze === e && (this.gaze = `pointer`);
		let n = this.bodies.indexOf(e);
		if (n > 0 && this.bodies.splice(n, 1), !t) return;
		let r = this.bodies.slice(1).filter((e) => !this.leaving.has(e));
		r.some((e) => e.off) || !r.length ? this.share(.5) : B.to(this.core, {
			part: this.kept + (1 - this.kept) * (1 - r.length / this.sent),
			duration: .4,
			ease: `back.out(2.4)`,
			overwrite: `auto`
		});
	}
	async gather() {
		await Promise.all(this.bodies.slice(1).map(async (e, t) => {
			await xo(this.calm ? 0 : t * 75 * this.easy), await this.absorb(e);
		})), this.helpers || B.to(this.core, {
			part: 1,
			duration: this.calm ? 0 : .5,
			ease: `back.out(2)`,
			overwrite: `auto`
		});
	}
	halt() {
		this.act++;
		for (let e of this.bodies.slice(1)) if (e.path) {
			let t = e.path;
			e.path = null, t.done?.();
		}
	}
	blankPage() {
		let e = this.core;
		e.open = 0, e.part = .001, e.vel = [
			0,
			0,
			0
		], this.settleSpots(), e.pos = [...e.home];
		for (let t of this.drops) t.size = 0, t.pos = [...e.pos];
	}
	rest() {
		let e = this.core;
		this.act++, this.asked = /* @__PURE__ */ new WeakMap(), B.killTweensOf([e, ...this.drops]), this.tweens.get(e)?.kill();
		for (let e of this.bodies.slice(1)) this.remove(e, !1);
		e.from = e.to = ha, e.fromSlot = e.toSlot = -1, e.morph = 1, e.round = e.twirl = 0, e.path = null, this.paint(e, `strawberry`), e.open = 1, e.part = 1, this.gaze = `pointer`, this.settleSpots(), e.pos = [...e.home], e.vel = [
			0,
			0,
			0
		];
		for (let t of this.drops) t.size = 1, t.pos = [...e.pos];
	}
	work(e, t) {
		let n = this.find(e);
		n && B.to(n, {
			busy: +!!t,
			fizz: t ? .8 : 0,
			glow: t ? .16 : 0,
			duration: .5
		});
	}
	cheer(e = eo) {
		let t = this.find(e);
		t && (B.to(t, {
			happy: 1,
			duration: .15
		}), B.to(t, {
			happy: 0,
			duration: .25,
			delay: 1.9
		}), Ua.done(), this.calm || (this.hopUp(e), B.fromTo(t, { twirl: 0 }, {
			twirl: Math.PI * 2,
			duration: .9 * this.easy,
			ease: `power2.inOut`,
			onComplete: () => {
				t.twirl = 0;
			}
		})));
	}
	tick() {
		this.core.knock([
			(Math.random() - .5) * .6,
			-.5,
			.7
		], [
			(Math.random() - .5) * .35,
			.4,
			.1
		], .7), Ua.type();
	}
	lookAt(e) {
		this.gaze = e ?? `pointer`;
	}
	attend(e) {
		this.gaze = e ? `prompt` : `pointer`;
	}
	hopUp(e = eo) {
		let t = this.find(e);
		t && !t.path && !t.held && (t.vel[1] += 3.2 * Math.max(t.scale, .5), t.squash(-2), Ua.boing(.7, t.scale));
	}
	drag(e) {
		this.rolled = this.time;
		for (let t of this.bodies) !t.path && !t.held && (t.vel[1] += e);
	}
	frame = (e, t) => {
		if (this.lost) return;
		let n = Math.min(t / 1e3, .05);
		if (this.time += n, this.coming) try {
			this.coming();
		} catch (e) {
			console.error(e), this.coming = null, this.lost = !0, this.giveUp(`the card could not build him`);
			return;
		}
		else this.pace(t);
		this.on.frame?.(), this.settleSpots();
		let r = Math.min(1, n * 3.2);
		this.ptr.lx += (this.ptr.x - this.ptr.lx) * r, this.ptr.ly += (this.ptr.y - this.ptr.ly) * r, this.shock *= Math.exp(-n * 4.2), this.lookAbout(n), this.jostle(n), this.acc = Math.min(this.acc + n, .06);
		let i = 1 / 240;
		for (; this.acc >= i;) {
			this.pulling(i);
			for (let e of [...this.bodies]) e.step(i, .35, this.calm);
			this.float(i), this.acc -= i;
			for (let e of this.bodies) e.settle();
		}
		for (let e of this.bodies) e.wave = this.calm ? 0 : this.time * 1.5, e.bubbles(n);
		for (let e of this.ripples) e.t += n;
		this.ripples = this.ripples.filter((e) => e.t < 1.3);
		let a = 0;
		for (let e of this.bodies) for (let t = 0; t < 9; t++) a = Math.max(a, Math.abs(e.av[t]));
		if (Ua.wobble(Math.min(1, a / 7)), this.undrawn += t, !(this.undrawn + 1 < (this.time - this.rolled < .2 ? 0 : document.hasFocus() ? a > .12 || this.grab || this.wall.moving || this.time - this.ptr.seen < 1 ? 8 : 15 : 33))) {
			this.undrawn = 0, this.aimCamera(), this.draw();
			for (let [e, t] of this.tags) {
				let n = this.find(e);
				if (!n) continue;
				let [r, i] = this.project([
					n.at[0],
					n.at[1] + n.base * n.scale - .05,
					n.at[2]
				]);
				t.style.transform = `translate3d(${r.toFixed(1)}px,${i.toFixed(1)}px,0)`;
			}
		}
	};
	float(e) {
		let t = this.core, n = t.scale, r = this.calm ? 0 : this.time, i = this.world(0, this.yard.bottom, .3)[1] + .22;
		for (let a of this.drops) {
			let o = a.turn + r * a.pace, s = a.far * n, c = Math.cos(o) * s, l = Math.sin(o) * s * .82, u = [
				t.pos[0] + c,
				Math.max(t.pos[1] + l * Math.cos(a.tilt), i),
				t.pos[2] + l * Math.sin(a.tilt) + .1
			];
			for (let t = 0; t < 3; t++) a.vel[t] += ((u[t] - a.pos[t]) * 22 - a.vel[t] * 6.2) * e, a.pos[t] += a.vel[t] * e;
		}
	}
	pace(e) {
		if (document.visibilityState === `hidden`) {
			this.frames = this.spent = 0;
			return;
		}
		if (this.frames++, this.spent += Math.min(e, 400), this.frames < 4 || this.spent < 500) return;
		let t = this.spent / this.frames, n = this.flat ? .6 : .38;
		if (this.frames = this.spent = 0, !(this.cap && t < this.cap * 1.15)) {
			if (t > 21 && this.quality > n) {
				if (this.vain = this.before && t > this.before * .9 && t < 36 ? this.vain + 1 : 0, this.before = t, this.vain === 2) {
					this.cap = t, this.vain = this.before = 0, this.quality = this.ceiling, this.resize();
					return;
				}
				this.raised && (this.ceiling = this.quality * .9), this.quality = Math.max(n, this.quality * lo(Math.sqrt(16 / t), .55, .9)), this.raised = !1, this.late = 0, this.resize();
			} else t > 40 && !this.flat ? ++this.late >= 3 && this.giveUp(`${Math.round(1e3 / t)} frames a second`) : (this.late = 0, t < 17.6 && this.quality < this.ceiling && (this.quality = Math.min(this.ceiling, this.quality * 1.12), this.raised = !0, this.resize()));
		}
	}
	lookAbout(e) {
		let t = this.time - this.ptr.seen > 3.5, n = this.core;
		this.glance.t -= e, this.glance.t < 0 && (this.glance = {
			t: 1.2 + Math.random() * 2.6,
			x: (Math.random() - .5) * 1.3,
			y: (Math.random() - .4) * .7
		});
		for (let e of this.bodies) {
			let [r, i] = this.project(e.at), a = this.gaze;
			if (e === n && a instanceof Aa) {
				let t = so(io(a.at, e.at));
				e.lookTo = [t[0], t[1]];
			} else if (e === n && Array.isArray(a)) e.lookTo = a;
			else if (e === n && a === `prompt`) e.lookTo = [.1 * Math.sin(this.time), -.95];
			else if (e.busy > .5) e.lookTo = [Math.sin(this.time * 2.1 + r) * .55, -.45];
			else if (t) e.lookTo = e === n ? [this.glance.x, this.glance.y] : [this.glance.x * .6, this.glance.y];
			else {
				let t = this.ptr.x * this.w - r, n = i - this.ptr.y * this.h, a = this.h * .3;
				e.lookTo = [t / Math.hypot(t, a), n / Math.hypot(n, a)];
			}
		}
	}
	pack() {
		let e = this.block, t = this.eye, n = 0;
		for (let r of this.bodies) {
			let { mi: i, rot: a, q: o, at: s } = r, c = r.scale, l = (t, r, i, a) => {
				e[n++] = t, e[n++] = r, e[n++] = i, e[n++] = a;
			};
			for (let e = 0; e < 3; e++) {
				let t = i[e * 3] / c, n = i[e * 3 + 1] / c, r = i[e * 3 + 2] / c;
				l(t, n, r, -(t * s[0] + n * s[1] + r * s[2]));
			}
			l(a[0], a[3], a[6], r.fromSlot), l(a[1], a[4], a[7], r.toSlot), l(a[2], a[5], a[8], r.morph);
			let u = (e) => [
				i[0] * e[0] + i[1] * e[1] + i[2] * e[2],
				i[3] * e[0] + i[4] * e[1] + i[5] * e[2],
				i[6] * e[0] + i[7] * e[1] + i[8] * e[2]
			], d = lo(r.morph) * (1 - .6 * r.round), f = [
				r.tight,
				r.round,
				0,
				r.happy,
				r.blink,
				r.glow
			], p = (r.from.dense + (r.to.dense - r.from.dense) * d) / Math.max(c, .1) ** .85;
			for (let e = 0; e < 6; e++) {
				let t = u([
					o[e],
					o[6 + e],
					o[12 + e]
				]);
				l(t[0], t[1], t[2], f[e]);
			}
			l(s[0], s[1], s[2], r.reach + r.goo * 1.2), l(Fa(r.clear[0]) * p, Fa(r.clear[1]) * p, Fa(r.clear[2]) * p, r.goo), l(r.sca[0], r.sca[1], r.sca[2], 0);
			let m = (e) => {
				let t = [
					0,
					0,
					0
				];
				for (let n = 0; n < 3; n++) {
					let r = n * 6;
					t[n] = o[r] * e[0] * e[0] + o[r + 1] * e[1] * e[1] + o[r + 2] * e[2] * e[2] + o[r + 3] * e[0] * e[1] + o[r + 4] * e[1] * e[2] + o[r + 5] * e[2] * e[0];
				}
				let n = u(t);
				return [
					e[0] + n[0],
					e[1] + n[1],
					e[2] + n[2]
				];
			}, h = r.eyes();
			for (let e of [0, 1]) {
				let t = m(h.at[e]);
				l(t[0], t[1], t[2], h.r);
			}
			let g = (-La - t[2]) / (s[2] - t[2]);
			l(t[0] + (s[0] - t[0]) * g + .22 * c, t[1] + (s[1] - t[1]) * g - .42 * c, Math.max(c * g * 1.3, .01), .5 * Math.min(1, c * 1.6));
			let _ = (144 + this.bodies.indexOf(r) * 8) * 4;
			for (let t = 0; t < 8; t++) {
				let n = m(r.fromCast([
					r.bub[t * 4],
					r.bub[t * 4 + 1],
					r.bub[t * 4 + 2]
				]));
				e.set([
					n[0],
					n[1],
					n[2],
					r.bubbleSize(t)
				], _ + t * 4);
			}
		}
	}
	sketch(e) {
		let t = this.core.scale;
		e.draw({
			bodies: this.bodies,
			wall: this.wall,
			far: this.unit * mo / (mo + La),
			see: (e) => [...this.project(e), this.unit * mo / (mo - e[2])],
			strands: this.bridges.map((e) => ({
				from: e.b ? e.a.at : e.inner,
				to: e.b ? e.b.at : e.tip,
				ra: e.ra,
				rb: e.rb,
				flavour: e.a.flavour
			})),
			drops: this.drops.map((e, n) => ({
				pos: e.pos,
				r: e.size * t * fo[n]
			})).filter((e) => e.r > .004)
		});
	}
	draw() {
		if (this.flat) return this.sketch(this.flat);
		let e = this.gl, t = this.canvas.width, n = this.canvas.height, r = this.core.scale;
		if (!this.main) {
			e.bindFramebuffer(e.FRAMEBUFFER, null), e.clearColor(...this.milk.map((e) => e ** (1 / 2.2)), 1), e.clear(e.COLOR_BUFFER_BIT);
			return;
		}
		let { p: i, u: a } = this.main;
		this.pack(), e.bindBuffer(e.UNIFORM_BUFFER, this.ubo), e.bufferSubData(e.UNIFORM_BUFFER, 0, this.block), e.activeTexture(e.TEXTURE0), e.bindTexture(e.TEXTURE_3D, this.vol);
		let o = /* @__PURE__ */ new Float32Array(168), s = (e) => e.scale, c = 0;
		for (let e of this.bridges.slice(0, 14)) o.set([
			...e.b ? e.a.at : e.inner,
			e.ra,
			...e.b ? e.b.at : e.tip,
			e.rb,
			e.k,
			this.bodies.indexOf(e.a),
			this.bodies.indexOf(e.b ?? e.a),
			lo(.36 * s(e.a) / Math.max(e.ra, .04), 1, 5)
		], c++ * 12);
		for (let [e, t] of this.drops.entries()) {
			let n = t.size * r * fo[e];
			n > .004 && c < 14 && o.set([
				...t.pos,
				n,
				...t.pos,
				n,
				.07 * r,
				0,
				0,
				lo(.42 * r / n, 1, 11)
			], c++ * 12);
		}
		let l = this.press, u = ro(l.at, l.n, l.r - l.depth), d = /* @__PURE__ */ new Float32Array(16), f = /* @__PURE__ */ new Float32Array(4);
		this.ripples.forEach((e, t) => {
			d.set([...e.at, e.t], t * 4), f[t] = e.amp;
		}), e.useProgram(i), e.uniform1i(a.uN, this.bodies.length), e.uniform1i(a.uVol, 0), e.uniform3fv(a.uL, ho), e.uniform1f(a.uWave, this.core.wave), e.uniform1i(a.uBN, c), e.uniform4fv(a.uBr, o), e.uniform4f(a.uTouch, u[0], u[1], u[2], l.depth > .004 ? l.r : 0), e.uniform1i(a.uRN, this.ripples.length), e.uniform4fv(a.uRip, d), e.uniform1fv(a.uRipA, f), this.wall.show(a, this.unit * mo / (mo + La), this.w, this.h), e.uniform1f(a.uShock, this.calm ? 0 : this.shock), e.uniform1f(a.uTime, this.calm ? 0 : this.time % 600), e.uniform3fv(a.uEye, this.eye), e.uniform3fv(a.uRt, this.rt), e.uniform3fv(a.uUp, this.up), e.uniform3fv(a.uFw, this.fw), e.uniform4f(a.uLens, po * this.w / this.h, po, 0, 0), e.uniform1f(a.uPix, 2 * po / n), e.uniform3fv(a.uMilk, this.milk), e.bindFramebuffer(e.FRAMEBUFFER, this.fbo), e.viewport(0, 0, t, n), e.drawArrays(e.TRIANGLES, 0, 3), e.bindFramebuffer(e.FRAMEBUFFER, null), e.useProgram(this.post.p), e.activeTexture(e.TEXTURE5), e.bindTexture(e.TEXTURE_2D, this.target), e.uniform1i(this.post.u.uT, 5), e.uniform2f(this.post.u.uS, t, n), e.drawArrays(e.TRIANGLES, 0, 3);
	}
};
var xo = (e) => new Promise((t) => {
	e > 0 ? B.delayedCall(e / 1e3, t) : t();
});
function So(e, t, n) {
	let r = e.createProgram();
	for (let [i, a] of [[e.VERTEX_SHADER, t], [e.FRAGMENT_SHADER, n]]) {
		let t = e.createShader(i);
		e.shaderSource(t, a), e.compileShader(t), e.attachShader(r, t);
	}
	return e.linkProgram(r), r;
}
function Co(e, t) {
	if (!e.getProgramParameter(t, e.LINK_STATUS) && !e.isContextLost()) throw Error([...(e.getAttachedShaders(t) ?? []).map((t) => e.getShaderInfoLog(t)), e.getProgramInfoLog(t)].filter(Boolean).join(`
`) || `shader`);
	let n = {};
	for (let r = 0; r < e.getProgramParameter(t, e.ACTIVE_UNIFORMS); r++) {
		let i = e.getActiveUniform(t, r).name;
		n[i.replace(`[0]`, ``)] = e.getUniformLocation(t, i);
	}
	return {
		p: t,
		u: n
	};
}
var wo = [
	{
		word: `Writer`,
		mold: `pencil`,
		flavour: `lemon`,
		does: `drafts the post, fixes the grammar and finds the headline.`
	},
	{
		word: `Designer`,
		mold: `nib`,
		flavour: `grape`,
		does: `sketches the logo, picks the colours and lays out the page.`
	},
	{
		word: `Researcher`,
		mold: `magnifier`,
		flavour: `orange`,
		does: `reads the long reports and brings back the short version.`
	},
	{
		word: `Coder`,
		mold: `code`,
		flavour: `lime`,
		does: `builds the page, finds the bug and tells you what it was.`
	},
	{
		word: `Support`,
		mold: `headset`,
		flavour: `blueberry`,
		say: `support agent`,
		does: `answers the easy questions and passes you the hard ones.`
	},
	{
		word: `Marketer`,
		mold: `megaphone`,
		flavour: `strawberry`,
		does: `plans the launch, writes the ads and checks what worked.`
	},
	{
		word: `Analyst`,
		mold: `chart`,
		flavour: `mint`,
		does: `turns a messy spreadsheet into one clear chart.`
	},
	{
		word: `Lawyer`,
		mold: `scales`,
		flavour: `cola`,
		does: `reads the contract and marks the parts to worry about.`
	},
	{
		word: `Teacher`,
		mold: `cap`,
		flavour: `lemon`,
		does: `explains it again, slower, with a better example.`
	},
	{
		word: `Sales`,
		mold: `phone`,
		flavour: `grape`,
		say: `sales rep`,
		does: `finds the leads, says hello first and follows up.`
	},
	{
		word: `HR`,
		mold: `people`,
		flavour: `orange`,
		say: `HR manager`,
		does: `sorts the applications and books the interviews.`
	},
	{
		word: `Accountant`,
		mold: `calculator`,
		flavour: `lime`,
		does: `files the receipts and shows you where the money went.`
	},
	{
		word: `Founder`,
		mold: `rocket`,
		flavour: `mint`,
		does: `pokes holes in the idea, then helps you pitch it.`
	},
	{
		word: `Painter`,
		mold: `brush`,
		flavour: `strawberry`,
		does: `paints the picture you have in your head.`
	},
	{
		word: `Assistant`,
		mold: `calendar`,
		flavour: `blueberry`,
		does: `books the meeting, moves the meeting, remembers the meeting.`
	},
	{
		word: `Coach`,
		mold: `whistle`,
		flavour: `orange`,
		does: `sets the goal with you and asks how it is going.`
	}
];
var To = `
pencil: writer author novelist poet blogger copywriter scriptwriter copy journalist scribe screenwriter ghostwriter storyteller reporter essayist pen pencil writing write blog blogs content newsletter proofreader grammar script scripts resume cv caption captions
nib: designer design ux ui figma logo logos brand branding graphic graphics vector layout
magnifier: researcher research detective investigator sleuth spy search searcher inspector sherlock seo scholar competitor competitors facts factchecker secret
code: coder code coding developer programmer dev software debugger debug frontend backend fullstack webmaster web website websites webpage page app apps devops api sql python javascript typescript java hacker database infrastructure
headset: support customer customers helpdesk service callcenter helpline complaints refunds voice
megaphone: marketer marketing advertiser ads ad advertising promoter announcer publicist publicity growth campaign campaigns pr hype cheerleader
chart: data statistician forecaster economist numbers stats excel spreadsheet spreadsheets bi reports reporting insights trends trend dashboard metrics
scales: lawyer legal law judge solicitor attorney barrister mediator advocate contract contracts paralegal vakil
people: hr recruiter recruiting recruitment hiring headhunter talent people onboarding team staff workforce
cap: teacher tutor professor lecturer educator teaching tutoring student homework exam exams quiz learning study university college guruji masterji
phone: sales salesperson salesman saleswoman seller sdr bdr closer telecaller caller outreach leads leadgen prospecting prospector calls
calculator: accountant accounting accounts bookkeeper bookkeeping budgeter budget budgets budgeting tax taxes ca invoice invoices invoicing payroll expense expenses cfo finance finances financial maths math calculator
brush: painter artist illustrator paint painting art illustration image images picture pictures drawing sketch decorator stylist
calendar: secretary scheduler scheduling schedule calendar organiser organizer pa ea va virtual reminder reminders meeting meetings event events appointment appointments day
rocket: founder cofounder astronaut launcher launch nasa startup startups innovator
whistle: referee motivation motivator accountability habit habits captain whistle life
briefcase: strategy business ceo coo cmo boss entrepreneur career careers job jobs interview interviews corporate procurement account
clipboard: project projects product pm scrum agile tester testing test qa quality compliance auditor audit todo todos checklist task tasks coordinator supply inventory logistics
mail: email emails inbox mail postman mailman emailer correspondent courier messenger postie gmail outlook
chat: translator translation interpreter language languages chatbot greeter negotiator negotiation talker gossip english hindi spanish french chat whatsapp
book: librarian historian reader reading school book books bookworm summary summaries summariser summarizer notes note notetaker transcript transcripts minutes docs document documents documentation knowledge wiki
bulb: inventor thinker genius brainstormer brainstorm brainstorming philosopher idea ideas creative creativity prompt prompts
coin: banker bank money saver savings cashier treasurer investor investing investment investments crypto trader trading stock stocks wealth loan loans
heart: social instagram tiktok twitter linkedin community influencer therapist friend dost matchmaker carer caregiver companion dating romantic lover valentine boyfriend girlfriend bestie wellness
shield: security bodyguard guard protector moderator bouncer guardian antivirus privacy safety fraud risk
gear: ops operations operator automation automator workflow workflows factory mechanical orchestrator admin administrator system systems process
bell: receptionist reception frontdesk concierge bell
camera: photographer photo photos videographer video videos filmmaker vlogger cameraman youtube reels
clock: timekeeper alarm timer clock
star: critic celebrity star superstar reviews
football: footballer football soccer
👑: king queen prince princess ruler royal maharaja
📰: news newspaper digest headlines
🎉: party celebration
chef: chef cook kitchen recipe recipes caterer cooking meal meals food masterchef
pin: local explorer navigator tourist maps map directions
plane: pilot traveller traveler travel trip holiday flight flights steward tours
wrench: plumber mechanic fixer handyman repairman technician repair
music: dj musician composer producer band playlist music
cup: barista waiter tea chai coffee waitress
house: realtor landlord housekeeper broker home house estate property rent
trophy: champion winner athlete sportsman
flask: chemist alchemist lab biologist science
key: locksmith doorman password passwords access
dumbbell: trainer gym bodybuilder lifter fitness gymbro
cloud: weatherman meteorologist weather cloud
bed: hotelier sleeper napper sleep
🩺: doctor nurse physician medic vet surgeon
🦷: dentist
🌷: florist flower tulip
🪴: gardener plant botanist
🌵: cactus
🌳: tree environmentalist
🐱: cat kitten kitty billi
🐶: dog puppy doggo kutta
🦊: fox
🐙: octopus squid
🦄: unicorn
🐻: bear teddy
🐸: frog
🦆: duck
🐟: fish goldfish
🐝: bee
🦋: butterfly
🐢: turtle tortoise
🦖: dinosaur dino trex
🐉: dragon
🐧: penguin
🦉: owl
🐘: elephant hathi
🦁: lion sher
🐯: tiger
🐵: monkey bandar
🐼: panda
🐰: rabbit bunny
🐴: horse
🐷: pig
🐔: chicken hen murgi
🐍: snake
🦈: shark
🐋: whale
🐬: dolphin
🦇: bat vampire batman dracula
⚓: pirate sailor
🎩: magician butler gentleman
🤠: cowboy
👻: ghost bhoot
👽: alien
⚡: electrician superhero hero lightning
🎸: guitarist rockstar guitar rocker
🥁: drummer tabla
🎹: pianist piano
🎻: violinist violin
🎤: singer rapper comedian comic host podcaster
🎬: movie movies film
🎭: actor actress drama
🎮: gamer streamer game
♟️: chess
🏏: cricketer cricket batsman bowler
🏀: basketball
🎾: tennis
🥊: boxer fighter boxing
🏄: surfer
🚲: cyclist bike cycle bicycle
🏍️: biker motorcycle
🚗: driver car racer chauffeur
🚕: taxi cab
🚒: firefighter fireman
🚓: police cop policeman
🚚: trucker delivery mover truck
🚜: farmer tractor kisan
🧹: cleaner maid janitor bai
✂️: barber hairdresser
🧵: tailor seamstress
💄: makeup beautician
👗: fashion model
👟: runner sneaker
🍕: pizza
🍔: burger
🍩: donut doughnut
🍦: icecream
🎂: birthday baker cake
🍣: sushi
🍎: nutritionist dietitian apple
🍌: banana
🥑: avocado
🌮: taco
🧁: cupcake
🥟: momo dumpling
🥭: mango
🌍: geographer world earth
🌙: astrologer moon
☀️: sun optimist
🔥: fire hot
💎: jeweller jeweler diamond
🧲: recruiter magnet headhunter
🤡: clown joker
🎁: gift santa
🧠: psychologist brain psychiatrist
🔮: psychic oracle fortuneteller
🧸: babysitter nanny toy
🛒: shopper grocer shopping
🎒: student
💍: wedding
🪑: carpenter furniture
`;
var Eo = `
calendar: assistant planner executive
briefcase: manager strategist consultant advisor adviser director lead head officer partner associate
chart: analyst
whistle: coach
gear: engineer
flask: scientist
house: architect
clipboard: reviewer checker tracker monitor
pencil: editor
magnifier: finder scout hunter scraper
wrench: builder maker
bulb: creator
cap: mentor guru
headset: helper rep representative
pin: guide
🤖: robot android bot
🥷: ninja assassin
🧙: wizard witch sorcerer
`;
var Do = (e) => {
	let t = /* @__PURE__ */ new Map();
	for (let n of e.trim().split(`
`)) {
		let [e, r] = n.split(`: `);
		for (let n of r.split(` `)) t.has(n) || t.set(n, e);
	}
	return t;
};
var Oo = Do(To);
var ko = Do(Eo);
for (let e of Object.keys($i)) e !== `ball` && !Oo.has(e) && Oo.set(e, e);
var Ao = (e, t) => e.get(t) ?? (t.endsWith(`s`) ? e.get(t.slice(0, -1)) : void 0) ?? (t.endsWith(`es`) ? e.get(t.slice(0, -2)) : void 0);
var jo = (e, t) => [...t].reverse().map((t) => Ao(e, t.toLowerCase())).find(Boolean);
var Mo = /^(a|an|the|my|our|your|some|good|great|best|really|very|be|is|it|him|her|them|make|want|need|i|to|into|like|me|please)$/i;
var No = /^(agent|assistant|ai|bot|someone|somebody|something|person|one|guy|tool|helper)$/i;
var Po = new Set(`hr seo qa pm ceo cfo cto coo cmo pr ai dj pa ea va ca ux ui sdr bdr crm api sql mc tv vc vp pt`.split(` `));
var Fo = /\p{Extended_Pictographic}/u;
var Io = (e) => e.split(` `).map((e) => Po.has(e.toLowerCase()) ? e.toUpperCase() : e).join(` `);
function Lo(e, t) {
	let n = e.trim();
	if (!n) return null;
	let r = 7;
	for (let e of n.toLowerCase()) r = (r * 31 + e.codePointAt(0)) % 9973;
	let i = (e) => e && e !== t ? e : Na[r % Na.length] === t ? Na[(r + 1) % Na.length] : Na[r % Na.length], a = [...new Intl.Segmenter().segment(n)].map((e) => e.segment).find((e) => Fo.test(e));
	if (a) return {
		word: `Ta-da`,
		mold: a,
		flavour: i()
	};
	let o = n.replace(/[^\p{L}\p{M}\p{N}\s'-]/gu, ` `).split(/\s+/).filter(Boolean), s = o.findIndex((e) => !Mo.test(e));
	if (s > 0 && (o = o.slice(s)), !o.length) return null;
	let c = o.findIndex((e, t) => t > 0 && /^(who|that|which|for|with|to|and)$/i.test(e)), l = c > 0 ? o.slice(0, c) : o, u = c > 0 ? o.slice(c + 1) : [];
	if (u.length && l.every((e) => No.test(e))) {
		let e = u.findIndex((e) => !Mo.test(e));
		e >= 0 && (l = u.slice(e), u = []);
	}
	let d = l[l.length - 1].toLowerCase(), f = d.length > 3 ? [...Oo.keys()].find((e) => e.startsWith(d)) : void 0, p = jo(Oo, l) ?? jo(Oo, u) ?? jo(ko, l) ?? (f && Oo.get(f)) ?? (l.every((e) => No.test(e)) ? `ball` : [...l[0]][0].toUpperCase()), m = ``;
	for (let e of l) {
		if (m && m.length + e.length > 22) break;
		m = m ? `${m} ${e}` : e.slice(0, 22);
	}
	m = Io(m);
	let h = [...m][0].toUpperCase() + [...m].slice(1).join(``);
	return {
		word: h,
		mold: p,
		flavour: i((wo.find((e) => e.word === h) ?? wo.find((e) => e.mold === p))?.flavour)
	};
}
var K = ({ word: e, say: t }) => t ?? (/^[A-Z]{2}/.test(e) ? e : e.charAt(0).toLowerCase() + e.slice(1));
function q(e) {
	let t = Io(e.trim()).split(` `)[0];
	return /^[A-Z]{2,}$/.test(t) ? /^[AEFHILMNORSX]/.test(t) ? `an` : `a` : /^[aeiou]/i.test(t) && !/^(uni|use|eu|one)/i.test(t) ? `an` : `a`;
}
var Ro = (e) => wo.find((t) => t.word === e);
var zo = `7frames_aryan`;
var Bo = 2026;
var Vo = [
	{
		hour: `9 am`,
		role: Ro(`Lawyer`),
		ask: `Read this lease before I sign it.`,
		does: `He reads all 14 pages, marks the two lines that could cost you, and writes down what to ask for instead.`,
		gets: `one page of notes in plain words.`
	},
	{
		hour: `11 am`,
		role: Ro(`Accountant`),
		ask: `Did we make money in March?`,
		does: `He sorts the receipts, adds it all up, and finds the supplier who charged you twice.`,
		gets: `one number, and the three things that moved it.`
	},
	{
		hour: `2 pm`,
		role: Ro(`Support`),
		ask: `People keep asking if we do gluten-free.`,
		does: `He answers the easy messages the way you would, and keeps the ones that need a person for you.`,
		gets: `two messages to read instead of forty.`
	},
	{
		hour: `6 pm`,
		role: Ro(`Teacher`),
		ask: `Help my son with his fractions.`,
		does: `He explains it with slices of cake, then again another way, for as long as it takes.`,
		gets: `finished homework and a quiet evening.`
	}
].map((e, t) => ({
	...e,
	stop: `day-${t + 1}`
}));
var Ho = `Get my bakery online by Friday.`;
var Uo = `Done! Your bakery is open online.`;
var Wo = [
	[`Designer`, `draws the pages`],
	[`Writer`, `writes the menu`],
	[`Coder`, `builds the site`],
	[`Marketer`, `tells the town`]
].map(([e, t], n) => ({
	id: `t${n}`,
	doing: t,
	role: Ro(e)
}));
var Go = [
	[`Give him the whole job.`, `Say it in one line, the way you would to a friend.`],
	[`He splits into a team.`, `A designer, a writer, a coder and a marketer come off him, and all work at the same time.`],
	[`They melt back into one.`, `You get one finished job from one agent. There is nobody to chase.`]
];
var Ko = [
	[`He asks first.`, `Anything that sends, spends or deletes waits for your yes. Try it with him.`],
	[`He shows his work.`, `Every answer says where it came from, so you can check it.`],
	[`He owns up.`, `When he isn’t sure, he says so instead of guessing.`],
	[`He forgets when you ask.`, `Tell him to drop something, and it’s gone.`]
];
var qo = [
	{
		ask: `The newsletter is ready for 214 people. Shall I send it?`,
		yes: [
			`Yes, send it`,
			`Sent. I’ll tell you when people write back.`,
			`tick`
		],
		no: [
			`Not yet`,
			`Okay. It stays here until you say so.`,
			`clock`
		]
	},
	{
		ask: `The flour bill is due on Friday. Shall I pay it?`,
		yes: [
			`Yes, pay it`,
			`Paid. The receipt is with the others.`,
			`tick`
		],
		no: [
			`Not yet`,
			`Okay. I’ll ask you again on Thursday.`,
			`clock`
		]
	},
	{
		ask: `I found 1,200 blurry photos. Shall I delete them?`,
		yes: [
			`Yes, delete`,
			`Gone. You can have them back for 30 days.`,
			`tick`
		],
		no: [
			`Keep them`,
			`Kept. Every last blurry one.`,
			`heart`
		]
	}
];
var Jo = [
	[`Can I use him today?`, `No. Jellico is a concept design by ${zo}. There is no app behind this page yet. If you want one, press Get Jellico and say what for.`],
	[`Why is he made of jelly?`, `Jelly can take any shape and still be the same jelly. You get to know one character, and he changes to suit the work.`],
	[`Why one agent instead of sixteen?`, `Sixteen agents are sixteen things to set up, and you have to know which one to ask. With one, you just say what you need.`],
	[`How many can he split into?`, `As many as the job has parts. On this page you can pull off ${to} pieces and change each one.`],
	[`What can I do with him here?`, `Poke him, pull him, and drag a piece off. Swipe through everybody he can be, or type any job at the top of the page and he turns into it.`],
	[`How is the page made?`, `With React, TypeScript, GSAP and WebGL 2. He is drawn live in your browser while you watch, so nothing here is a video.`]
];
var Yo = {
	...Object.fromEntries(Vo.map((e) => [e.stop, {
		flavour: e.role.flavour,
		word: e.hour,
		mold: e.role.mold
	}])),
	team: {
		flavour: `ice`,
		word: ``,
		mold: `ball`
	},
	boss: {
		flavour: `grape`,
		word: ``,
		mold: `ball`
	},
	questions: {
		flavour: `orange`,
		word: `Hmm`,
		mold: `question`
	},
	get: {
		flavour: `strawberry`,
		word: `Jellico`,
		mold: `ball`
	}
};
var Xo = (0, l.createContext)(null);
function Zo() {
	let e = (0, l.use)(Xo);
	if (!e) throw Error(`useJellico only works inside <JellicoProvider>`);
	return e;
}
var Qo = e(((e) => {
	var t = Symbol.for(`react.transitional.element`);
	function n(e, n, r) {
		var i = null;
		if (r !== void 0 && (i = `` + r), n.key !== void 0 && (i = `` + n.key), `key` in n) for (var a in r = {}, n) a !== `key` && (r[a] = n[a]);
		else r = n;
		return n = r.ref, {
			$$typeof: t,
			type: e,
			key: i,
			ref: n === void 0 ? null : n,
			props: r
		};
	}
	e.Fragment = Symbol.for(`react.fragment`), e.jsx = n, e.jsxs = n;
}));
var J = e(((e, t) => {
	t.exports = Qo();
}))();
function $o() {
	let { stage: e, pieces: t, picked: n, tap: r, out: i } = Zo();
	return (0, J.jsxs)(J.Fragment, { children: [
		t.map(({ id: t, role: i }) => (0, J.jsx)(`button`, {
			className: `plate`,
			ref: (n) => {
				e.current?.tag(t, n);
			},
			"aria-pressed": n === t,
			onClick: () => r(t),
			children: (0, J.jsx)(`b`, { children: i.word }, i.word)
		}, t)),
		i === `team` && Wo.map(({ id: t, role: n, doing: r }, i) => (0, J.jsx)(`p`, {
			className: `plate mate`,
			ref: (n) => {
				e.current?.tag(t, n);
			},
			children: (0, J.jsxs)(`b`, {
				style: { animationDelay: `${.8 + i * .12}s` },
				children: [n.word, (0, J.jsx)(`span`, { children: r })]
			})
		}, t)),
		(0, J.jsx)(`p`, {
			className: `hidden`,
			"aria-live": `polite`,
			children: t.length ? `${t.length} of ${to} pieces are out` : ``
		})
	] });
}
var es = () => matchMedia(`(prefers-reduced-motion: reduce)`).matches;
var Y = (e) => document.querySelector(e);
var ts = () => document.getElementById(location.hash.slice(1));
function ns(e) {
	if (!e) return null;
	let t = e.getBoundingClientRect();
	return {
		x: t.left,
		y: t.top,
		w: t.width,
		h: t.height
	};
}
function rs(e) {
	let t = ns(e);
	return t && {
		x: t.x + t.w / 2,
		y: t.y + t.h / 2,
		wide: Math.min(t.w, t.h)
	};
}
var is = {
	word: `Jellico`,
	mold: `ball`,
	flavour: `strawberry`
};
var as = 2.6;
function os(e, t, n, r) {
	let [i, a] = (0, l.useState)(is), [o, s] = (0, l.useState)([]), [c, u] = (0, l.useState)(null), [d, f] = (0, l.useState)(``), [p, m] = (0, l.useState)(0), [h, g] = (0, l.useState)(() => !es()), _ = (0, l.useRef)(-1), v = (0, l.useRef)(i);
	v.current = i;
	let y = (0, l.useCallback)((t, n = null) => {
		if (n) m(2), e.current?.become(n, ea(t.mold), t.flavour), s((e) => e.map((e) => e.id === n ? {
			...e,
			role: t
		} : e));
		else {
			a(t);
			let e = wo.indexOf(t);
			e >= 0 && (_.current = e);
		}
	}, [e]), b = (0, l.useCallback)((e = null) => {
		_.current = (_.current + 1) % wo.length, y(wo[_.current], e);
	}, [y]), x = (0, l.useCallback)(async () => {
		u(null), f(``), await e.current?.gather(), s([]);
	}, [e]);
	return (0, l.useEffect)(() => {
		if (!h || !n || d || o.length || r !== `be`) return;
		let t = 0, i = () => {
			let n = e.current;
			n && !document.hidden && n.idleFor > 3.5 && b(), t = window.setTimeout(i, as * 1e3);
		};
		return t = window.setTimeout(i, _.current < 0 ? 1800 : as * 600), () => clearTimeout(t);
	}, [
		e,
		h,
		n,
		d,
		o.length,
		r,
		b
	]), (0, l.useEffect)(() => {
		if (r !== `who`) return;
		let e = wo.includes(v.current) ? v.current : wo.find((e) => e.mold === v.current.mold) ?? wo[Math.max(_.current, 0)];
		e !== v.current && (f(``), y(e)), t.start(e), t.onTurn = y;
	}, [
		t,
		r,
		y
	]), (0, l.useEffect)(() => {
		if (!d.trim()) return;
		let e = setTimeout(() => {
			let e = Lo(d, v.current.flavour);
			e && y(e, c);
		}, 420);
		return () => clearTimeout(e);
	}, [d, y]), (0, l.useEffect)(() => {
		r !== `be` && o.length && x();
	}, [r]), {
		role: i,
		pieces: o,
		picked: c,
		typed: d,
		setTyped: f,
		taught: p,
		auto: h,
		setAuto: g,
		be: y,
		next: b,
		together: x,
		hands: {
			tap(t) {
				let i = e.current;
				i && n && (i.hopUp(t), t.startsWith(`t`) || (t === `jellico` ? (!c && r === `be` && (f(``), b()), u(null)) : c === t ? (f(``), b(t)) : (u(t), f(``))));
			},
			pinch(e) {
				s((t) => [...t, {
					id: e,
					role: v.current
				}]), u(e), f(``), m((e) => Math.max(e, 1));
			},
			returned(t) {
				e.current?.absorb(t).then(() => {
					s((e) => e.filter((e) => e.id !== t)), u((e) => e === t ? null : e), f(``);
				});
			}
		}
	};
}
var ss = `aryanrana762@gmail.com`;
function cs(e) {
	let t = `Hi! I saw Jellico and I want one.\r
\r
Mine should be ${e}.\r
\r
`;
	return `mailto:${ss}?subject=I%20want%20a%20Jellico&body=${encodeURIComponent(t)}`;
}
var ls = 13;
var us = /* @__PURE__ */ new Set();
var ds = class {
	most;
	n = 0;
	w = 0;
	h = 0;
	still = 0;
	awake = !1;
	x = /* @__PURE__ */ new Float32Array();
	y = this.x;
	nx = this.x;
	ny = this.x;
	u = this.x;
	v = this.x;
	top = [0, 0];
	low = [0, 0];
	ptr = {
		x: -999,
		y: -999,
		vx: 0,
		vy: 0,
		over: !1
	};
	ro;
	host;
	paths;
	glints;
	glow;
	constructor(e, t = 1 / 0) {
		this.most = t, this.host = e.parentElement, this.paths = [...e.querySelectorAll(`.edge`)], this.glints = [...e.querySelectorAll(`.glint`)], this.glow = e.querySelector(`.glow`), this.ro = new ResizeObserver(() => this.lay()), this.ro.observe(this.host), this.host.addEventListener(`pointerdown`, this.press), this.host.addEventListener(`pointerleave`, this.leave), addEventListener(`pointermove`, this.move, { passive: !0 }), us.add(this), this.lay();
	}
	destroy() {
		this.ro.disconnect(), us.delete(this), B.ticker.remove(this.step), this.host.removeEventListener(`pointerdown`, this.press), this.host.removeEventListener(`pointerleave`, this.leave), removeEventListener(`pointermove`, this.move);
	}
	lay() {
		let e = this.host.offsetWidth, t = this.host.offsetHeight;
		if (!e || !t || e === this.w && t === this.h) return;
		this.w = e, this.h = t;
		let n = Math.min(e, t, this.most * 2) / 2, r = e - 2 * n, i = t - 2 * n, a = Math.PI * n / 2, o = [
			r,
			a,
			i,
			a,
			r,
			a,
			i,
			a
		], s = o.reduce((e, t) => e + t, 0), c = Math.max(16, Math.round(s / ls)), l = () => new Float32Array(c), u = this.n === c ? this.u : null;
		this.n = c, this.x = l(), this.y = l(), this.nx = l(), this.ny = l(), this.u = u ?? l(), this.v = l();
		let d = (e, t, r, i) => {
			this.nx[e] = Math.cos(i), this.ny[e] = Math.sin(i), this.x[e] = t + n * this.nx[e], this.y[e] = r + n * this.ny[e];
		}, f = (e, t, n, r, i) => {
			this.x[e] = t, this.y[e] = n, this.nx[e] = r, this.ny[e] = i;
		};
		for (let r = 0; r < c; r++) {
			let i = r / c * s, l = 0;
			for (; l < 7 && i > o[l];) i -= o[l++];
			let u = a ? i / a * (Math.PI / 2) : 0;
			l === 0 ? f(r, n + i, 0, 0, -1) : l === 1 ? d(r, e - n, n, u - Math.PI / 2) : l === 2 ? f(r, e, n + i, 1, 0) : l === 3 ? d(r, e - n, t - n, u) : l === 4 ? f(r, e - n - i, t, 0, 1) : l === 5 ? d(r, n, t - n, u + Math.PI / 2) : l === 6 ? f(r, 0, t - n - i, -1, 0) : d(r, n, n, u + Math.PI);
		}
		let p = (e) => Math.round(e / s * c), m = r > 300 ? .34 : .04;
		this.top = [-p(a * .76), p(Math.min(r * .46, 170))], this.low = [p(r + a * 2 + i + r * m), p(r + a * 2 + i + r * m + Math.min(r * .56, 230))], this.draw();
	}
	local(e) {
		let t = this.host.getBoundingClientRect();
		return [(e.clientX - t.left) * (this.w / (t.width || 1)), (e.clientY - t.top) * (this.h / (t.height || 1))];
	}
	move = (e) => {
		if (e.pointerType === `touch`) return;
		let t = this.ptr, [n, r] = this.local(e);
		n > -40 && r > -40 && n < this.w + 40 && r < this.h + 40 ? (t.x > -900 && (t.vx = n - t.x, t.vy = r - t.y), t.x = n, t.y = r, t.over = !0, this.wake()) : (t.over = !1, t.x = t.y = -999);
	};
	leave = () => {
		this.ptr.over = !1, this.wake();
	};
	press = (e) => {
		let [t, n] = this.local(e);
		this.poke(t, n, -230);
	};
	poke(e, t, n, r = 34) {
		for (let i = 0; i < this.n; i++) this.v[i] += n * Math.exp(-((this.x[i] - e) ** 2 + (this.y[i] - t) ** 2) / (2 * r * r));
		this.wake();
	}
	shake(e) {
		for (let t = 0; t < this.n; t++) this.v[t] += e * Math.sin(t / this.n * Math.PI * 6) * (.6 + Math.random() * .6);
		this.wake();
	}
	sag(e) {
		for (let t = 0; t < this.n; t++) this.v[t] += e * this.ny[t] * Math.sin(Math.PI * this.x[t] / this.w);
		this.wake();
	}
	wake() {
		this.still = 0, this.n && !this.awake && !matchMedia(`(prefers-reduced-motion: reduce)`).matches && (this.awake = !0, B.ticker.add(this.step));
	}
	step = (e, t) => {
		let { n, u: r, v: i, x: a, y: o, nx: s, ny: c, ptr: l } = this, u = Math.min(5, Math.max(1, Math.round(t / 8.3))), d = 1 / 120, f = 0;
		for (let e = 0; e < u; e++) {
			for (let e = 0; e < n; e++) {
				let t = -460 * r[e] + 1500 * (r[e ? e - 1 : n - 1] + r[e < n - 1 ? e + 1 : 0] - 2 * r[e]) - 8.5 * i[e];
				if (l.over) {
					let n = (a[e] - l.x) ** 2 + (o[e] - l.y) ** 2;
					if (n < 9e3) {
						let r = Math.exp(-n / 1500);
						t += r * (1900 + 60 * (l.vx * s[e] + l.vy * c[e]));
					}
				}
				i[e] += t * d;
			}
			for (let e = 0; e < n; e++) r[e] = Math.max(-this.h * .3, Math.min(this.h * .3, r[e] + i[e] * d));
		}
		l.vx *= .7, l.vy *= .7;
		for (let e = 0; e < n; e++) f = Math.max(f, Math.abs(i[e]) + (l.over ? 0 : Math.abs(r[e]) * 8));
		this.draw(), f < 1.2 && ++this.still > 12 && (this.awake = !1, B.ticker.remove(this.step));
	};
	line(e, t, n, r) {
		let { n: i, x: a, y: o, nx: s, ny: c, u: l } = this, u = (e) => e.toFixed(1), d = (e) => {
			let t = (e % i + i) % i;
			return a[t] + s[t] * (l[t] - n);
		}, f = (e) => {
			let t = (e % i + i) % i;
			return o[t] + c[t] * (l[t] - n);
		}, p = r ? `M${u((d(e) + d(e - 1)) / 2)} ${u((f(e) + f(e - 1)) / 2)}` : `M${u(d(e))} ${u(f(e))}`;
		for (let n = e; n < t; n++) p += `Q${u(d(n))} ${u(f(n))} ${u((d(n) + d(n + 1)) / 2)} ${u((f(n) + f(n + 1)) / 2)}`;
		return r ? p + `Z` : p;
	}
	draw() {
		let e = this.line(0, this.n, 0, !0), t = Math.min(10, this.h * .16), [n, r] = this.top;
		for (let t of this.paths) t.setAttribute(`d`, e);
		let i = n + Math.round((r - n) * .84);
		this.glints[0].setAttribute(`d`, this.line(n, i, t, !1)), this.glints[1].setAttribute(`d`, this.line(Math.max(i + 1, r - 1), r + 1, t, !1)), this.glow.setAttribute(`d`, this.line(this.low[0], Math.max(this.low[1], this.low[0] + 1), t * .8, !1));
	}
	get element() {
		return this.host;
	}
};
var fs = {
	sag(e) {
		for (let t of us) t.element.matches(`.nav`) && t.sag(e);
	},
	shake(e, t) {
		for (let n of us) n.element === e && n.shake(t);
	}
};
function ps({ dark: e = !1, most: t }) {
	let n = (0, l.useRef)(null), r = (0, l.useId)();
	return (0, l.useEffect)(() => {
		let e = new ds(n.current, t);
		return () => e.destroy();
	}, [t]), (0, J.jsxs)(`svg`, {
		ref: n,
		className: e ? `goo dark` : `goo`,
		"aria-hidden": `true`,
		children: [
			(0, J.jsxs)(`defs`, { children: [(0, J.jsxs)(`linearGradient`, {
				id: `${r}g`,
				x1: `0`,
				y1: `0`,
				x2: `0`,
				y2: `1`,
				children: [
					(0, J.jsx)(`stop`, {
						offset: `0`,
						className: `s0`
					}),
					(0, J.jsx)(`stop`, {
						offset: `.55`,
						className: `s1`
					}),
					(0, J.jsx)(`stop`, {
						offset: `1`,
						className: `s2`
					})
				]
			}), (0, J.jsx)(`clipPath`, {
				id: `${r}c`,
				children: (0, J.jsx)(`path`, { className: `edge` })
			})] }),
			(0, J.jsx)(`path`, {
				className: `edge flesh`,
				fill: `url(#${r}g)`
			}),
			(0, J.jsxs)(`g`, {
				clipPath: `url(#${r}c)`,
				children: [(0, J.jsx)(`path`, { className: `edge rim wide` }), (0, J.jsx)(`path`, { className: `edge rim` })]
			}),
			(0, J.jsx)(`path`, { className: `glow` }),
			(0, J.jsx)(`path`, { className: `glint` }),
			(0, J.jsx)(`path`, { className: `glint` })
		]
	});
}
var ms = [
	[`who`, `Who he can be`],
	[`day`, `What he does`],
	[`team`, `How he splits`],
	[`questions`, `Questions`]
];
function hs(e, t) {
	if (!t?.offsetWidth) {
		B.to(e, {
			opacity: 0,
			scale: .6,
			duration: .25,
			overwrite: `auto`
		});
		return;
	}
	let n = t.offsetLeft, r = n + t.offsetWidth, i = +B.getProperty(e, `opacity`) < .1, a = n > parseFloat(String(B.getProperty(e, `--l`)));
	i && B.set(e, {
		"--l": `${n}px`,
		"--r": `${r}px`
	});
	let o = {
		duration: .28,
		ease: `power3.out`
	}, s = {
		duration: .7,
		ease: `elastic.out(1,0.6)`,
		delay: .04
	};
	B.to(e, {
		opacity: 1,
		scale: 1,
		duration: .2,
		overwrite: !0
	}), B.to(e, {
		"--r": `${r}px`,
		...a ? o : s
	}), B.to(e, {
		"--l": `${n}px`,
		...a ? s : o
	});
}
function gs() {
	let { scene: e, open: t, role: n } = Zo(), r = K(n === is ? wo[0] : n), i = (0, l.useRef)(null), a = (0, l.useRef)(null), o = e.split(`-`)[0], s = () => hs(a.current, i.current.querySelector(`[aria-current]`));
	return (0, l.useEffect)(s, [o, t]), (0, J.jsxs)(`header`, {
		className: `nav`,
		onPointerLeave: s,
		children: [
			(0, J.jsx)(ps, {}),
			(0, J.jsx)(`a`, {
				className: `logo`,
				href: `#be`,
				children: `Jellico`
			}),
			(0, J.jsxs)(`nav`, {
				ref: i,
				"aria-label": `On this page`,
				children: [(0, J.jsx)(`span`, {
					ref: a,
					className: `bead`
				}), ms.map(([e, t]) => (0, J.jsx)(`a`, {
					href: `#${e}`,
					"aria-current": o === e || void 0,
					onPointerEnter: (e) => hs(a.current, e.currentTarget),
					onFocus: (e) => hs(a.current, e.currentTarget),
					children: t
				}, e))]
			}),
			(0, J.jsxs)(`a`, {
				className: `cta`,
				href: cs(`${q(r)} ${r}`),
				onClick: () => Y(`#get`)?.scrollIntoView(),
				children: [(0, J.jsx)(ps, { dark: !0 }), (0, J.jsx)(`span`, { children: `Get Jellico` })]
			})
		]
	});
}
var _s = wo.length, { clamp: vs, interpolate: ys, wrap: bs } = B.utils, xs = (e) => wo[bs(0, _s, e)], Ss = (e) => ({
	mold: ea(e.mold),
	flavour: e.flavour
}), Cs = 160, ws = class {
	pos = 0;
	step = 1;
	list = null;
	onTurn = () => {};
	sides = 2;
	far = .78;
	middle = 0;
	told = 0;
	since = 0;
	was = 0;
	then = 0;
	laid = ``;
	to = 0;
	tween = null;
	start(e) {
		this.tween?.kill(), this.pos = this.was = this.to = this.middle = this.told = Math.max(wo.indexOf(e), 0);
	}
	others() {
		return this.sides = innerWidth < 700 ? 1 : 2, [
			1,
			-1,
			2,
			-2
		].filter((e) => Math.abs(e) <= this.sides).map((e) => ({
			id: no(e),
			...Ss(xs(this.middle + e))
		}));
	}
	go(e) {
		this.glide(Math.round(this.to) + e, .95, `power2.inOut`);
	}
	goTo(e) {
		this.go(bs(-_s / 2, _s / 2, e - Math.round(this.to)));
	}
	push(e) {
		this.tween?.kill(), this.pos = this.to = e;
	}
	release(e, t = 0) {
		let n = this.pos - e, r = Math.round(n + vs(-2.5, 2.5, t * .16));
		!r && Math.abs(n) > .12 && (r = Math.sign(n));
		let i = e + r - this.pos, a = t * Math.sign(i);
		this.glide(e + r, a > 1 ? vs(.6, 1.3, 4 * Math.abs(i) / a) : .9, `power3.out`);
	}
	rest() {
		this.pos % 1 && this.glide(Math.round(this.pos), .4, `power2.out`);
	}
	glide(e, t, n) {
		this.to = e, this.tween?.kill(), es() ? this.pos = e : this.tween = B.to(this, {
			pos: e,
			duration: t,
			ease: n
		});
	}
	spot(e, t, n = 0) {
		return this.at(e, this.middle + t - this.pos, n);
	}
	at(e, t, n) {
		let r = Math.abs(t), i = this.sides + .5, a = r <= 1 ? ys(1, .56, r) : this.sides === 1 ? ys(.56, 0, (r - 1) * 2) : r <= 2 ? ys(.56, .36, r - 1) : ys(.36, 0, (r - 2) * 2), o = r <= 1 ? r : 1 + (r - 1) * this.far;
		return {
			x: e.x + Math.sign(t) * o * this.step,
			y: e.y + e.wide * .1 * Math.min(r, 1),
			wide: e.wide * (r < i ? a : 0),
			push: -n * this.step * (r <= 1 ? 1 : this.far)
		};
	}
	follow(e, t) {
		let n = performance.now(), r = (n - this.then) / 1e3, i = r > 0 && r < .12 ? (this.pos - this.was) / r : 0;
		for (this.then = n, this.was = this.pos, this.step = Math.min(t.wide * 1.16, innerWidth * .5), this.far = vs(.5, .78, (innerWidth / 2 - 92) / this.step - 1); this.middle !== Math.round(this.pos);) {
			let t = this.pos > this.middle ? 1 : -1;
			this.middle += t, this.since = n, e.shift(t, this.sides, Ss(xs(this.middle + t * this.sides)));
		}
		for (let n = -this.sides; n <= this.sides; n++) n && e.place(no(n), this.spot(t, n, i));
		return this.middle !== this.told && n - this.since > Cs && (this.told = this.middle, this.onTurn(xs(this.middle))), this.lay(t), this.spot(t, 0, i);
	}
	lay(e) {
		if (!this.list) return;
		let t = this.list.getBoundingClientRect(), n = e.x - t.left, r = e.y - t.top, i = [
			this.pos,
			n,
			r,
			e.wide,
			this.sides
		].map((e) => e.toFixed(2)).join();
		i !== this.laid && (this.laid = i, [...this.list.children].forEach((i, a) => {
			let o = i.style, s = bs(-_s / 2, _s / 2, a - this.pos), c = Math.abs(s), l = c < this.sides + .42;
			if (o.visibility = l ? `` : `hidden`, !l) return;
			let u = this.at({
				x: n,
				y: r,
				wide: e.wide
			}, s, 0), d = Math.min(u.x + t.left, innerWidth - u.x - t.left);
			o.transform = `translate3d(${u.x.toFixed(1)}px,${u.y.toFixed(1)}px,0)`, o.setProperty(`--wide`, `${u.wide.toFixed(1)}px`), o.setProperty(`--name`, vs(0, 1, Math.min((c - .4) * 2.5, (d - 64) / 20)).toFixed(2));
		}));
	}
};
function Ts(e, t, n) {
	let [r, i] = (0, l.useState)(null), [a, o] = (0, l.useState)(!0), s = (0, l.useRef)({
		want: null,
		is: null,
		going: null,
		busy: !1
	});
	return (0, l.useEffect)(() => {
		let r = s.current;
		r.want = n, n !== `row` && t.rest(), r.going && r.going !== n && e.current?.halt(), (async () => {
			if (!r.busy) {
				r.busy = !0;
				try {
					for (; r.want !== r.is;) {
						let n = e.current;
						if (!n) break;
						if (r.is || n.helpers) {
							let e = r.is;
							i(null), await n.gather(), r.is = null, n.helpers && await new Promise(requestAnimationFrame), e === `team` && (o(!0), r.want || n.cheer());
						} else if (r.want === `team`) {
							if (r.going = `team`, i(`team`), o(!1), await n.split(Wo.map(({ id: e, role: t }) => ({
								id: e,
								mold: ea(t.mold),
								flavour: t.flavour
							})), .74), r.is = `team`, r.going = null, r.want === `team`) for (let e of Wo) n.work(e.id, !0);
						} else r.going = `row`, i(`row`), await n.split(t.others(), 1), r.is = `row`, r.going = null;
					}
				} finally {
					r.busy = !1;
				}
			}
		})();
	}, [
		e,
		t,
		n
	]), {
		out: r,
		whole: a
	};
}
var Es = () => new Promise((e) => setTimeout(() => `requestIdleCallback` in window ? requestIdleCallback(() => e(), { timeout: 900 }) : e(), 120));
function Ds(e, t) {
	(0, l.useEffect)(() => {
		if (!t) return;
		let n = !1;
		return (async () => {
			await e.current?.whole;
			for (let { mold: t, flavour: r, word: i } of [
				...wo,
				...Object.values(Yo),
				...qo.flatMap((e) => [e.yes[2], e.no[2]]).map((e) => ({
					mold: e,
					flavour: Yo.boss.flavour,
					word: ``
				}))
			]) {
				if (await Es(), n) return;
				if (await e.current?.prepare(ea(t), r), i) {
					if (await Es(), n) return;
					e.current?.ready(i);
				}
			}
		})(), () => {
			n = !0;
		};
	}, [e, t]);
}
function Os() {
	let e = 0, t = 0, n = 0, r = !1, i = 90, a = () => {
		r = !1, B.ticker.remove(o);
	}, o = (r, o) => {
		if (Math.abs(scrollY - n) > 2) return a();
		e = Math.max(0, Math.min(document.documentElement.scrollHeight - innerHeight, e)), t += (e - t) * (1 - Math.exp(-o / i)), Math.abs(e - t) < .5 && (t = e), scrollTo({
			top: t,
			behavior: `instant`
		}), n = scrollY, t === e && a();
	}, s = (a) => {
		if (a.ctrlKey || a.shiftKey || a.defaultPrevented || Math.abs(a.deltaX) > Math.abs(a.deltaY) || !document.documentElement.classList.contains(`open`)) return;
		a.preventDefault(), r || (e = t = n = scrollY, r = !0, B.ticker.add(o, !1, !0));
		let s = a.deltaY * (a.deltaMode === 1 ? 34 : a.deltaMode === 2 ? innerHeight * .9 : 1);
		i = Math.abs(s) > 48 ? 90 : 18, e += s;
	};
	return addEventListener(`wheel`, s, { passive: !1 }), () => {
		removeEventListener(`wheel`, s), a();
	};
}
function ks(e, t) {
	(0, l.useEffect)(() => {
		if (!t) return;
		let n = es(), r = n ? () => {} : Os(), i = scrollY, a = () => {
			let t = B.utils.clamp(-120, 120, scrollY - i);
			i = scrollY, n || fs.sag(-t * .75), e.current?.drag(n ? 0 : t * .0026);
		};
		return addEventListener(`scroll`, a, { passive: !0 }), () => {
			r(), removeEventListener(`scroll`, a);
		};
	}, [e, t]);
}
var As = [
	[`Writer`, `Lawyer`],
	[`Designer`, `Support`],
	[`Coder`, `Marketer`],
	[`Researcher`, `Teacher`],
	[`Analyst`, `Founder`],
	[`Accountant`, `HR`]
];
async function js(e, t) {
	let n = e.core, r = () => t.aborted, i = (e) => Promise.race([e, new Promise((e) => {
		t.aborted && e(), t.addEventListener(`abort`, () => e(), { once: !0 });
	})]), a = (e) => new Promise((n) => {
		if (t.aborted) return n();
		let r = B.delayedCall(e, n);
		t.addEventListener(`abort`, () => {
			r.kill(), n();
		}, { once: !0 });
	}), o = As.map((e, t) => e.map((e) => {
		let n = wo.find((t) => t.word === e);
		return {
			id: `i${t}`,
			mold: ea(n.mold),
			flavour: n.flavour
		};
	}));
	(async () => {
		for (let t of o.flat()) await e.prepare(t.mold, t.flavour), await new Promise((e) => setTimeout(e));
	})(), (() => {
		let t = e.unit;
		e.place(eo, {
			x: innerWidth / 2,
			y: innerHeight / 2,
			wide: 2 * t * Math.min(.95, innerWidth / 2 / t * .62)
		});
	})(), e.locked = !0, e.blankPage(), await i(e.awake), await a(.06), r() || (Ua.pop(1), B.to(n, {
		part: 1,
		duration: .8,
		ease: `elastic.out(1,0.6)`
	}), await a(.26), r() || (B.to(n, {
		open: 1,
		duration: .18,
		ease: `back.out(3)`
	}), await a(.3), await i(e.whole), r() || (n.squash(3), B.to(n, {
		part: .84,
		duration: .13,
		ease: `power2.in`,
		overwrite: `auto`
	}), await a(.13), r() || (await i(e.whirl(o)), r() || e.theme(`strawberry`, ``, () => null)))));
}
var Ms = B.parseEase(`sine.inOut`);
var Ns = B.utils.clamp;
function Ps(e, t) {
	let n = innerHeight, r = [...document.querySelectorAll(`[data-stop]`)], i = (e) => (e.previousElementSibling?.matches(`.say`) ? e.parentElement : e).getBoundingClientRect().top, a = r.slice(1).reduce((e, t) => e + Ns(0, 1, (n * .96 - i(t)) / (n * .9)), 0), o = t.follow(e, rs(Y(`.who .spot`))), s = (e) => e.dataset.stop === `who` ? o : rs(e.querySelector(`.spot`)), c = Math.min(Math.floor(a), r.length - 2), l = Ms(a - c), u = s(r[c]), d = s(r[c + 1]);
	u && d && e.place(eo, {
		x: u.x + (d.x - u.x) * l,
		y: u.y + (d.y - u.y) * l,
		wide: u.wide + (d.wide - u.wide) * l,
		push: (u.push ?? 0) * (1 - l) + (d.push ?? 0) * l
	}), document.querySelectorAll(`.team .mate`).forEach((t, n) => {
		let r = rs(t);
		r && e.place(`t${n}`, {
			...r,
			z: .5
		});
	});
	let f = ns(Y(`.hero .room`));
	e.yard = a < .3 ? {
		left: 6,
		top: f.y,
		right: innerWidth - 6,
		bottom: f.y + f.h
	} : {
		left: 0,
		top: 0,
		right: innerWidth,
		bottom: 9e3
	};
	let p = ns(Y(`.team`)), m = -p.y / Math.max(1, p.h - n);
	return {
		scene: r[Math.round(a)].dataset.stop,
		step: m < .24 ? 0 : m < .72 ? 1 : 2
	};
}
var Fs = 1.3;
function Is(e, t, n) {
	let r = (0, l.useRef)(null), [i, a] = (0, l.useState)(!1), [o, s] = (0, l.useState)(!1), [c, u] = (0, l.useState)(0), [d, f] = (0, l.useState)(`be`), [p, m] = (0, l.useState)(0);
	return (0, l.useEffect)(() => {
		let i = !1, o = !1, c = null, l = `be`, u = 0, d = new AbortController(), p = (e) => {
			e.key === `Escape` && d.abort();
		};
		addEventListener(`keydown`, p), history.scrollRestoration = `manual`;
		let h = () => {
			if (!o || !c) return;
			let e = Ps(c, n), t = performance.now();
			m(e.step), e.scene === l ? t - u > 140 && f(l) : (l = e.scene, u = t);
		};
		return (async () => {
			if (await document.fonts.load(`200px "Bagel Fat One"`, `Jellico`).catch(() => {}), i) return;
			let n = es() || !!ts();
			try {
				let a = await bo.open(e.current, {
					frame: h,
					tap: (e) => t.current?.tap(e),
					pinch: (e) => t.current?.pinch(e),
					returned: (e) => t.current?.returned(e),
					broken: (e) => {
						console.error(e), s(!0), d.abort();
					}
				});
				if (i) return a.destroy();
				if (c = r.current = a, n) o = !0, h(), c.rest();
				else {
					if (scrollTo(0, 0), await js(c, d.signal), i) return;
					let e = c.core.size * c.core.part;
					if (o = !0, h(), c.locked = !1, d.signal.aborted) c.rest();
					else {
						let t = rs(Y(`.hero .spot`)), n = rs(Y(`.nav`));
						B.fromTo(c.core, { part: e / (t.wide / 2 / c.unit) }, {
							part: 1,
							duration: .7,
							ease: `back.out(1.6)`,
							overwrite: `auto`
						}), c.land(), B.delayedCall(.06, () => void c.toss(n.x, n.y, 54, .42));
					}
				}
				let l = () => {
					c && (c.tempo = Fs);
				};
				n ? l() : B.delayedCall(1.5, l);
			} catch (e) {
				console.error(e), s(!0);
			}
			i || a(!0);
		})(), () => {
			i = !0, d.abort(), removeEventListener(`keydown`, p), c?.destroy(), r.current = null;
		};
	}, [
		e,
		t,
		n
	]), (0, l.useEffect)(() => {
		let e = () => u((e) => e + 1);
		return addEventListener(`jellico:again`, e), () => removeEventListener(`jellico:again`, e);
	}, []), {
		stage: r,
		open: i,
		broken: o,
		scene: d,
		step: p,
		redrawn: c
	};
}
var Ls = (e) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="M33 4c17-1 27 11 27 28 0 18-11 28-28 28C14 60 4 49 4 32 4 15 16 5 33 4z" fill="${e}"/><path d="M15 19c4-6 10-8 17-8" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".85"/><ellipse cx="23" cy="32" rx="5" ry="7"/><ellipse cx="42" cy="32" rx="5" ry="7"/><circle cx="21.6" cy="29" r="2" fill="#fff"/><circle cx="40.6" cy="29" r="2" fill="#fff"/></svg>`)}`;
function Rs(e, t, { flavour: n, word: r, mold: i }, a, o) {
	(0, l.useEffect)(() => {
		if (!t) return;
		e.current?.theme(n, r, () => ns(Y(`[data-stop="${a}"] .wall`)));
		let i = document.documentElement.style, o = ja[n];
		for (let e of [
			`milk`,
			`ink`,
			`jelly`,
			`word`
		]) i.setProperty(`--${e}`, o[e]);
		Y(`meta[name=theme-color]`)?.setAttribute(`content`, o.milk), Y(`link[rel=icon]`)?.setAttribute(`href`, Ls(o.jelly));
	}, [
		e,
		t,
		n,
		r,
		a,
		o
	]), (0, l.useEffect)(() => {
		t && e.current?.become(eo, ea(i), n);
	}, [
		e,
		t,
		i,
		n
	]);
}
function zs({ children: e }) {
	let t = (0, l.useRef)(null), n = (0, l.useRef)(null), [r] = (0, l.useState)(() => new ws()), { redrawn: i, ...a } = Is(t, n, r), { stage: o, open: s, scene: c, step: u } = a, { hands: d, ...f } = os(o, r, s, c);
	n.current = d;
	let p = Yo[c], m = f.pieces.find((e) => e.id === f.picked)?.role ?? f.role;
	Rs(o, s, p ?? {
		flavour: f.role.flavour,
		word: m.word,
		mold: f.role.mold
	}, c, i);
	let h = Ts(o, r, s ? c === `who` ? `row` : c === `team` && u === 1 ? `team` : null : null);
	return ks(o, s), Ds(o, s), (0, l.useEffect)(() => {
		if (!s || c !== `team` || u !== 0) return;
		let e = o.current;
		return e?.lookAt([.05, .85]), () => e?.lookAt(null);
	}, [
		o,
		s,
		c,
		u
	]), (0, J.jsxs)(Xo, {
		value: {
			...a,
			...f,
			...h,
			reel: r,
			tap: d.tap
		},
		children: [(0, J.jsx)(`canvas`, {
			ref: t,
			className: `set`,
			"aria-hidden": `true`
		}), e]
	});
}
var Bs = typeof document < `u` ? l.useLayoutEffect : l.useEffect;
var Vs = (e) => e && !Array.isArray(e) && typeof e == `object`;
var Hs = [];
var Us = {};
var Ws = B;
var Gs = (e, t = Hs) => {
	let n = Us;
	Vs(e) ? (n = e, e = null, t = `dependencies` in n ? n.dependencies : Hs) : Vs(t) && (n = t, t = `dependencies` in n ? n.dependencies : Hs), e && typeof e != `function` && console.warn(`First parameter must be a function or config object`);
	let { scope: r, revertOnUpdate: i } = n, a = (0, l.useRef)(!1), o = (0, l.useRef)(Ws.context(() => {}, r)), s = (0, l.useRef)((e) => o.current.add(null, e)), c = t && t.length && !i;
	return c && Bs(() => (a.current = !0, () => o.current.revert()), Hs), Bs(() => {
		if (e && o.current.add(e, r), !c || !a.current) return () => o.current.revert();
	}, t), {
		context: o.current,
		contextSafe: s.current
	};
};
Gs.register = (e) => {
	Ws = e;
}, Gs.headless = !0;
var Ks;
var qs;
var Js = typeof Symbol == `function` ? Symbol() : `_split`;
var Ys;
var Xs = () => Ys || hc.register(window.gsap);
var Zs = typeof Intl < `u` && `Segmenter` in Intl ? new Intl.Segmenter() : 0;
var Qs = (e) => e ? typeof e == `string` ? Qs(document.querySelectorAll(e)) : `length` in e ? Array.from(e).reduce((e, t) => (typeof t == `string` ? e.push(...Qs(t)) : e.push(t), e), []) : [e] : [];
var $s = (e) => Qs(e).filter((e) => e && e.nodeType === 1);
var ec = [];
var tc = function() {};
var nc = { add: (e) => e() };
var rc = /\s+/g;
var ic = RegExp(`\\p{RI}\\p{RI}|\\p{Emoji}(\\p{EMod}|\\u{FE0F}\\u{20E3}?|[\\u{E0020}-\\u{E007E}]+\\u{E007F})?(\\u{200D}\\p{Emoji}(\\p{EMod}|\\u{FE0F}\\u{20E3}?|[\\u{E0020}-\\u{E007E}]+\\u{E007F})?)*|.`, `gu`);
var ac = {
	left: 0,
	top: 0,
	width: 0,
	height: 0
};
var oc = (e, t) => {
	for (; ++t < e.length && e[t] === ac;);
	return e[t] || ac;
};
var sc = ({ element: e, html: t, ariaL: n, ariaH: r }) => {
	e.innerHTML = t, n ? e.setAttribute(`aria-label`, n) : e.removeAttribute(`aria-label`), r ? e.setAttribute(`aria-hidden`, r) : e.removeAttribute(`aria-hidden`);
};
var cc = (e, t) => {
	if (t) {
		let n = new Set(e.join(``).match(t) || ec), r = e.length, i, a, o, s;
		if (n.size) for (; --r > -1;) {
			a = e[r];
			for (o of n) if (o.startsWith(a) && o.length > a.length) {
				for (i = 0, s = a; o.startsWith(s += e[r + ++i]) && s.length < o.length;);
				if (i && s.length === o.length) {
					e[r] = o, e.splice(r + 1, i);
					break;
				}
			}
		}
	}
	return e;
};
var lc = (e) => window.getComputedStyle(e).display === `inline` && (e.style.display = `inline-block`);
var uc = (e, t, n) => t.insertBefore(typeof e == `string` ? document.createTextNode(e) : e, n);
var dc = (e, t, n) => {
	let r = t[e + `sClass`] || ``, { tag: i = `div`, aria: a = `auto`, propIndex: o = !1 } = t, s = e === `line` ? `block` : `inline-block`, c = r.indexOf(`++`) > -1, l = (t) => {
		let l = document.createElement(i), u = n.length + 1;
		return r && (l.className = r + (c ? ` ` + r + u : ``)), o && l.style.setProperty(`--` + e, u + ``), a !== `none` && l.setAttribute(`aria-hidden`, `true`), i !== `span` && (l.style.position = `relative`, l.style.display = s), l.textContent = t, n.push(l), l;
	};
	return c && (r = r.replace(`++`, ``)), l.collection = n, l;
};
var fc = (e, t, n, r) => {
	let i = dc(`line`, n, r), a = window.getComputedStyle(e).textAlign || `left`;
	return (n, r) => {
		let o = i(``);
		for (o.style.textAlign = a, e.insertBefore(o, t[n]); n < r; n++) o.appendChild(t[n]);
		o.normalize();
	};
};
var pc = (e, t, n, r, i, a, o, s, c, l) => {
	var u;
	let d = Array.from(e.childNodes), f = 0, { wordDelimiter: p, reduceWhiteSpace: m = !0, prepareText: h } = t, g = e.getBoundingClientRect(), _ = g, v = !m && window.getComputedStyle(e).whiteSpace.substring(0, 3) === `pre`, y = a && l && window.getComputedStyle(e).direction === `rtl`, b = 0, x = n.collection, S, C, w, T, E, D, ee, O, te, k, A, j, M, N, ne, P, re, ie;
	for (typeof p == `object` ? (w = p.delimiter || p, C = p.replaceWith || ``) : C = p === `` ? `` : p || ` `, S = C !== ` `; f < d.length; f++) if (T = d[f], T.nodeType === 3) {
		for (ne = T.textContent || ``, m ? ne = ne.replace(rc, ` `) : v && (ne = ne.replace(/\n/g, C + `
`)), h && (ne = h(ne, e)), T.textContent = ne, E = C || w ? ne.split(w || C) : ne.match(s) || ec, re = E[E.length - 1], O = S ? re.slice(-1) === ` ` : !re, re || E.pop(), _ = g, ee = S ? E[0].charAt(0) === ` ` : !E[0], ee && uc(` `, e, T), E[0] || E.shift(), cc(E, c), a && l || (T.textContent = ``), te = 1; te <= E.length; te++) if (P = E[te - 1], !m && v && P.charAt(0) === `
` && ((u = T.previousSibling) == null || u.remove(), uc(document.createElement(`br`), e, T), P = P.slice(1)), !m && P === ``) uc(C, e, T);
		else if (P === ` `) e.insertBefore(document.createTextNode(` `), T);
		else {
			if (S && P.charAt(0) === ` ` && uc(` `, e, T), b && te === 1 && !ee && x.indexOf(b.parentNode) > -1 ? (D = x[x.length - 1], D.appendChild(document.createTextNode(r ? `` : P))) : (D = n(r ? `` : P), uc(D, e, T), b && te === 1 && !ee && D.insertBefore(b, D.firstChild)), r) {
				if (A = Zs ? cc([...Zs.segment(P)].map((e) => e.segment), c) : P.match(s) || ec, c) {
					let e = P.match(c);
					e && e.some((e) => A.indexOf(e) < 0) && (A = P.match(s) || ec);
				}
				for (ie = 0; ie < A.length; ie++) D.appendChild(A[ie] === ` ` ? document.createTextNode(` `) : r(A[ie]));
			}
			if (a && l) {
				if (ne = T.textContent = ne.substring(P.length + 1, ne.length), k = D.getBoundingClientRect(), k.top > _.top && (y ? k.left >= _.left : k.left <= _.left)) {
					for (j = e.cloneNode(), M = e.childNodes[0]; M && M !== D;) N = M, M = M.nextSibling, j.appendChild(N);
					e.parentNode.insertBefore(j, e), i && lc(j);
				}
				_ = k;
			}
			(te < E.length || O) && uc(te >= E.length ? ` ` : S && P.slice(-1) === ` ` ? ` ` + C : C, e, T);
		}
		e.removeChild(T), b = 0;
	} else T.nodeType === 1 && (o && o.indexOf(T) > -1 ? (x.indexOf(T.previousSibling) > -1 && x[x.length - 1].appendChild(T), b = T) : (pc(T, t, n, r, i, a, o, s, c, !0), b = 0), i && lc(T));
};
var mc = class e {
	constructor(e, t) {
		this.isSplit = !1, Xs(), this.elements = $s(e), this.chars = [], this.words = [], this.lines = [], this.masks = [], this.vars = t, this.elements.forEach((e) => {
			var n;
			t.overwrite !== !1 && ((n = e[Js]) == null || n._data.orig.filter(({ element: t }) => t === e).forEach(sc)), e[Js] = this;
		}), this._split = () => this.isSplit && this.split(this.vars);
		let n = [], r = () => {
			let e = n.length, t;
			for (; e--;) {
				t = n[e];
				let r = t.element.offsetWidth;
				if (r !== t.width) {
					t.width = r, this._split();
					return;
				}
			}
		};
		this._data = {
			orig: n,
			obs: typeof ResizeObserver < `u` && new ResizeObserver(() => {
				clearTimeout(this._data.t), this._data.t = setTimeout(r, 200);
			})
		}, tc(this), this.split(t);
	}
	split(e) {
		return (this._ctx || nc).add(() => {
			this.isSplit && this.revert(), this.vars = e = e || this.vars || {};
			let { type: t = `chars,words,lines`, aria: n = `auto`, deepSlice: r = !0, smartWrap: i, onSplit: a, autoSplit: o = !1, specialChars: s, mask: c } = this.vars, l = t.indexOf(`lines`) > -1, u = t.indexOf(`chars`) > -1, d = t.indexOf(`words`) > -1, f = u && !d && !l, p = s && (`push` in s ? RegExp(`(?:` + s.join(`|`) + `)`, `gu`) : s), m = p ? RegExp(p.source + `|` + ic.source, `gu`) : ic, h = !!e.ignore && $s(e.ignore), { orig: g, animTime: _, obs: v } = this._data, y;
			(u || d || l) && (this.elements.forEach((t, a) => {
				g[a] = {
					element: t,
					html: t.innerHTML,
					ariaL: t.getAttribute(`aria-label`),
					ariaH: t.getAttribute(`aria-hidden`)
				}, n === `auto` ? t.setAttribute(`aria-label`, (t.textContent || ``).trim()) : n === `hidden` && t.setAttribute(`aria-hidden`, `true`);
				let o = [], s = [], c = [], _ = u ? dc(`char`, e, o) : null, v = dc(`word`, e, s), y, b, x, S;
				if (pc(t, e, v, _, f, r && (l || f), h, m, p, !1), l) {
					let n = Qs(t.childNodes), r = fc(t, n, e, c), i, a = [], o = 0, s = window.getComputedStyle(t).direction === `rtl`, l = n.map((e) => e.nodeType === 1 ? e.getBoundingClientRect() : ac), u = ac, d;
					for (y = 0; y < n.length; y++) i = n[y], i.nodeType === 1 && (i.nodeName === `BR` ? (y && n[y - 1].nodeName === `BR` || (a.push(i), r(o, y + 1)), o = y + 1, u = oc(l, y)) : (d = l[y], y && d.top > u.top && (s ? d.left + d.width > u.left + 1 : d.left < u.left + u.width - 1) && (r(o, y), o = y), u = d));
					o < y && r(o, y), a.forEach((e) => e.parentNode?.removeChild(e));
				}
				if (!d) {
					for (y = 0; y < s.length; y++) if (b = s[y], u || !b.nextSibling || b.nextSibling.nodeType !== 3) {
						if (i && !l) {
							for (x = document.createElement(`span`), x.style.whiteSpace = `nowrap`; b.firstChild;) x.appendChild(b.firstChild);
							b.replaceWith(x);
						} else b.replaceWith(...b.childNodes);
					} else S = b.nextSibling, S && S.nodeType === 3 && (S.textContent = (b.textContent || ``) + (S.textContent || ``), b.remove());
					s.length = 0, t.normalize();
				}
				this.lines.push(...c), this.words.push(...s), this.chars.push(...o);
			}), c && this[c] && this.masks.push(...this[c].map((e) => {
				let t = e.cloneNode();
				return e.replaceWith(t), t.appendChild(e), e.className && (t.className = e.className.trim().split(` `).map((e) => e + `-mask`).join(` `)), t.style.overflow = `clip`, t.style.verticalAlign = `top`, t;
			}))), this.isSplit = !0, qs && l && o && qs.addEventListener(`loadingdone`, this._split), (y = a && a(this)) && y.totalTime && (this._data.anim = _ ? y.totalTime(_) : y), l && o && this.elements.forEach((e, t) => {
				g[t].width = e.offsetWidth, v && v.observe(e);
			});
		}), this;
	}
	kill() {
		let { obs: e, t } = this._data;
		e && e.disconnect(), clearTimeout(t), qs?.removeEventListener(`loadingdone`, this._split);
	}
	revert() {
		var e, t;
		if (this.isSplit) {
			let { orig: n, anim: r } = this._data;
			this.kill(), n.forEach(sc), this.chars.length = this.words.length = this.lines.length = n.length = this.masks.length = 0, this.isSplit = !1, r && (this._data.animTime = r.totalTime(), r.revert()), (t = (e = this.vars).onRevert) == null || t.call(e, this);
		}
		return this;
	}
	static create(t, n) {
		return new e(t, n);
	}
	static register(e) {
		Ks = Ks || e || window.gsap, Ks && (Qs = Ks.utils.toArray, tc = Ks.core.context || tc), !Ys && window.innerWidth > 0 && (qs = document.fonts, Ys = !0);
	}
};
mc.version = `3.15.1`;
var hc = mc;
B.registerPlugin(Gs, hc);
function gc(e, t) {
	(0, l.useLayoutEffect)(() => {
		t && (document.documentElement.classList.add(`open`), ts()?.scrollIntoView());
	}, [t]), Gs((e, n) => {
		if (!t || es() || ts()) return;
		let { chars: r } = hc.create(`.hero h1`, { type: `words,chars` });
		B.set(`.nav`, { opacity: 0 }), B.timeline().from(r, {
			yPercent: 130,
			scaleY: .2,
			opacity: 0,
			duration: .85,
			ease: `elastic.out(1,0.65)`,
			stagger: {
				each: .011,
				from: `center`
			},
			transformOrigin: `50% 100%`
		}, .2).from(`.hero .sub`, {
			y: 26,
			opacity: 0,
			duration: .5,
			ease: `power3.out`
		}, .46).set(`.nav`, { opacity: 1 }, .42).from(`.nav`, {
			scaleX: .075,
			duration: .85,
			ease: `elastic.out(1,0.62)`
		}, .42).from(`.nav`, {
			scaleY: .72,
			duration: .7,
			ease: `elastic.out(1.1,0.5)`
		}, .42).from(`.nav`, {
			"--raw": 1,
			duration: .5,
			ease: `power1.inOut`
		}, .42).from(`.nav > :not(.goo)`, {
			opacity: 0,
			duration: .25
		}, .64).call(() => fs.shake(Y(`.nav`), 160), [], .56).from(`.hero .ask`, {
			y: 150,
			scaleX: .5,
			duration: .85,
			ease: `elastic.out(1,0.7)`
		}, .44).call(() => fs.shake(Y(`.hero .ask`), 160), [], .66).from(`.hero .hint, .hero .knobs, .hero .credit`, {
			opacity: 0,
			duration: .4
		}, .95);
		let i = n((e) => {
			let t = e.currentTarget;
			B.timeline().to(t, {
				scaleY: .66,
				scaleX: 1.2,
				duration: .09,
				transformOrigin: `50% 100%`,
				overwrite: !0
			}).to(t, {
				scaleY: 1,
				scaleX: 1,
				duration: 1,
				ease: `elastic.out(1.1,0.4)`
			});
		});
		return r.forEach((e) => e.addEventListener(`pointerenter`, i)), () => r.forEach((e) => e.removeEventListener(`pointerenter`, i));
	}, {
		dependencies: [t],
		scope: e
	});
}
var _c = [
	[`be`, `Back to the top`],
	[`who`, `Who he can be`],
	[`day`, `What he does`],
	[`team`, `How he splits`],
	[`boss`, `Who is the boss`],
	[`questions`, `Questions`]
];
function vc() {
	return (0, J.jsxs)(`footer`, { children: [
		(0, J.jsx)(`nav`, {
			"aria-label": `Around the page`,
			children: _c.map(([e, t]) => (0, J.jsx)(`a`, {
				href: `#${e}`,
				children: t
			}, e))
		}),
		(0, J.jsx)(`p`, { children: (0, J.jsxs)(`b`, { children: [
			`© `,
			Bo,
			` `,
			zo,
			`. All rights reserved.`
		] }) }),
		(0, J.jsx)(`p`, { children: `Jellico is a concept design, not a real product. The bakery and its numbers are made up.` })
	] });
}
function yc() {
	let { stage: e, role: t } = Zo(), [n, r] = (0, l.useState)(``), [i, a] = (0, l.useState)(!1), o = (0, l.useRef)(null), s = (0, l.useRef)(null), c = K(t === is ? wo[0] : t), u = n.trim() || c, d = /^(a|an|the)\s/i.test(u) ? `` : q(u);
	return (0, J.jsxs)(`section`, {
		className: `get`,
		id: `get`,
		"data-stop": `get`,
		children: [
			(0, J.jsxs)(`div`, {
				className: `say`,
				children: [(0, J.jsx)(`h2`, { children: `Take him home.` }), (0, J.jsx)(`p`, {
					className: `sub`,
					children: `He’s a concept design for now. Say who you would want him to be, and it goes to the person who made him.`
				})]
			}),
			(0, J.jsxs)(`div`, {
				className: `room`,
				children: [(0, J.jsx)(`i`, { className: `wall` }), (0, J.jsx)(`i`, { className: `spot` })]
			}),
			(0, J.jsxs)(`div`, {
				className: `press`,
				children: [(0, J.jsxs)(`p`, {
					className: `hint`,
					children: [`Opens your email app. Or write to `, (0, J.jsxs)(`span`, {
						className: `address`,
						children: [
							(0, J.jsx)(`span`, {
								ref: s,
								children: ss
							}),
							` `,
							(0, J.jsx)(`button`, {
								type: `button`,
								onClick: async () => {
									try {
										await navigator.clipboard.writeText(ss), a(!0), setTimeout(() => a(!1), 2500);
									} catch {
										getSelection()?.selectAllChildren(s.current);
									}
								},
								children: i ? `Copied` : `Copy`
							})
						]
					})]
				}), (0, J.jsxs)(`form`, {
					className: `ask`,
					onSubmit: (e) => {
						e.preventDefault(), o.current?.click();
					},
					children: [
						(0, J.jsx)(ps, { dark: !0 }),
						(0, J.jsxs)(`div`, {
							className: `line`,
							children: [(0, J.jsxs)(`label`, {
								htmlFor: `want`,
								children: [`Mine should be `, d]
							}), (0, J.jsx)(`input`, {
								id: `want`,
								value: n,
								placeholder: c,
								maxLength: 60,
								autoComplete: `off`,
								autoCapitalize: `none`,
								spellCheck: !1,
								enterKeyHint: `send`,
								onChange: (t) => {
									r(t.target.value), e.current?.tick();
								}
							})]
						}),
						(0, J.jsx)(`a`, {
							ref: o,
							className: `fat`,
							href: cs(`${d} ${u}`.trim()),
							onClick: () => e.current?.cheer(),
							children: `Get Jellico`
						})
					]
				})]
			})
		]
	});
}
function bc() {
	let { stage: e, broken: t, role: n, pieces: r, picked: i, taught: a, typed: o, setTyped: s, next: c, together: l } = Zo(), u = K(r.find((e) => e.id === i)?.role ?? (n === is ? wo[0] : n)), d = `Make ${i ? `this one` : `him`} ${/^\s*(a|an|the)\s/i.test(o) ? `` : q(o.trim() || u)}`, f = t ? `` : a === 0 ? `Pull hard and a piece comes off.` : a === 1 && r.length ? `Change this one, or drop it back on him.` : ``;
	return (0, J.jsxs)(`div`, {
		className: `press`,
		children: [(0, J.jsx)(`p`, {
			className: `hint`,
			children: f
		}), (0, J.jsxs)(`form`, {
			className: `ask`,
			onSubmit: (t) => {
				t.preventDefault(), e.current?.hopUp(i ?? `jellico`);
			},
			children: [
				(0, J.jsx)(ps, { dark: !0 }),
				(0, J.jsxs)(`div`, {
					className: `line`,
					children: [(0, J.jsx)(`label`, {
						htmlFor: `role`,
						children: d
					}), (0, J.jsx)(`input`, {
						id: `role`,
						value: o,
						placeholder: u,
						maxLength: 40,
						autoComplete: `off`,
						autoCapitalize: `none`,
						spellCheck: !1,
						enterKeyHint: `go`,
						onChange: (t) => {
							s(t.target.value), e.current?.tick();
						},
						onFocus: () => e.current?.attend(!0),
						onBlur: () => e.current?.attend(!1)
					})]
				}),
				r.length > 0 && (0, J.jsx)(`button`, {
					type: `button`,
					className: `fat quiet`,
					onClick: () => void l(),
					children: `Merge`
				}),
				(0, J.jsx)(`button`, {
					type: `button`,
					className: `fat`,
					onClick: () => {
						s(``), c(i);
					},
					children: `Swap`
				})
			]
		})]
	});
}
function xc() {
	let { auto: e, setAuto: t } = Zo(), [n, r] = (0, l.useState)(!1), i = e ? `Hold still` : `Carry on changing`, a = n ? `Turn sound off` : `Turn sound on`;
	return (0, J.jsxs)(`div`, {
		className: `knobs`,
		children: [(0, J.jsx)(`button`, {
			onClick: () => t(!e),
			"aria-label": i,
			title: i,
			children: (0, J.jsx)(`svg`, {
				viewBox: `0 0 24 24`,
				children: (0, J.jsx)(`path`, { d: e ? `M8 6v12M16 6v12` : `M8.5 6.2v11.6L18 12z` })
			})
		}), (0, J.jsx)(`button`, {
			onClick: () => {
				Ua.set(!n), r(!n);
			},
			"aria-label": a,
			title: a,
			children: (0, J.jsx)(`svg`, {
				viewBox: `0 0 24 24`,
				children: (0, J.jsx)(`path`, { d: `M4 9.8v4.4h3.4L12 18V6L7.4 9.8z${n ? `M15.4 9.2a4 4 0 0 1 0 5.6M18 6.8a7.4 7.4 0 0 1 0 10.4` : `M16 10l4 4M20 10l-4 4`}` })
			})
		})]
	});
}
function Sc() {
	let { broken: e } = Zo();
	return (0, J.jsxs)(`section`, {
		className: `hero`,
		id: `be`,
		"data-stop": `be`,
		children: [
			(0, J.jsxs)(`div`, {
				className: `say`,
				children: [
					(0, J.jsx)(`h1`, { children: `What do you want your agent to be?` }),
					(0, J.jsx)(`p`, {
						className: `sub`,
						children: `Jellico is one AI agent that turns into whoever you need. For a big job, he splits into a whole team.`
					}),
					e && (0, J.jsx)(`p`, { children: `This browser can’t draw him. He needs WebGL 2, which any recent Chrome, Edge, Safari or Firefox has.` })
				]
			}),
			(0, J.jsxs)(`div`, {
				className: `room`,
				children: [(0, J.jsx)(`i`, { className: `wall` }), (0, J.jsx)(`i`, { className: `spot` })]
			}),
			(0, J.jsx)(bc, {}),
			(0, J.jsxs)(`p`, {
				className: `credit`,
				children: [`Concept design `, (0, J.jsxs)(`span`, { children: [`by `, zo] })]
			}),
			(0, J.jsx)(xc, {})
		]
	});
}
function Cc() {
	return (0, J.jsxs)(`section`, {
		className: `day`,
		id: `day`,
		children: [(0, J.jsxs)(`div`, {
			className: `say`,
			children: [(0, J.jsx)(`h2`, { children: `He changes with your day.` }), (0, J.jsx)(`p`, {
				className: `sub`,
				children: `Say you run a small bakery. This is how one Tuesday with him could go.`
			})]
		}), Vo.map(({ stop: e, hour: t, role: n, ask: r, does: i, gets: a }) => (0, J.jsxs)(`article`, {
			className: `row`,
			"data-stop": e,
			children: [(0, J.jsxs)(`div`, {
				className: `room`,
				children: [(0, J.jsx)(`i`, { className: `wall` }), (0, J.jsx)(`i`, { className: `spot` })]
			}), (0, J.jsxs)(`div`, {
				className: `talk`,
				children: [
					(0, J.jsxs)(`p`, {
						className: `said`,
						children: [
							(0, J.jsx)(ps, {
								dark: !0,
								most: 40
							}),
							(0, J.jsxs)(`span`, {
								className: `hidden`,
								children: [t, `. You say: `]
							}),
							r
						]
					}),
					(0, J.jsxs)(`h3`, { children: [
						`He turns into `,
						q(K(n)),
						` `,
						K(n),
						`.`
					] }),
					(0, J.jsx)(`p`, { children: i }),
					(0, J.jsxs)(`p`, { children: [
						(0, J.jsx)(`b`, { children: `You get` }),
						` `,
						a
					] })
				]
			})]
		}, e))]
	});
}
function wc() {
	let { step: e, whole: t } = Zo();
	return (0, J.jsx)(`section`, {
		className: `team`,
		id: `team`,
		"data-stop": `team`,
		children: (0, J.jsxs)(`div`, {
			className: `hold`,
			children: [(0, J.jsxs)(`div`, {
				className: `tale`,
				children: [(0, J.jsxs)(`h2`, { children: [
					(0, J.jsx)(`span`, { children: `Too big for one?` }),
					` `,
					(0, J.jsx)(`span`, { children: `He splits.` })
				] }), (0, J.jsx)(`ol`, { children: Go.map(([t, n], r) => (0, J.jsxs)(`li`, {
					className: r === e ? `on` : void 0,
					children: [(0, J.jsx)(`h3`, { children: t }), (0, J.jsx)(`div`, { children: (0, J.jsx)(`p`, { children: n }) })]
				}, t)) })]
			}), (0, J.jsxs)(`div`, {
				className: `room`,
				children: [
					(0, J.jsx)(`i`, { className: `spot` }),
					Wo.map((e) => (0, J.jsx)(`i`, { className: `mate` }, e.id)),
					(0, J.jsxs)(`p`, {
						className: e === 0 ? `bubble on` : `bubble`,
						"aria-hidden": e !== 0,
						children: [(0, J.jsx)(ps, { dark: !0 }), Ho]
					}),
					(0, J.jsxs)(`p`, {
						className: e === 2 && t ? `bubble his on` : `bubble his`,
						"aria-hidden": e !== 2,
						children: [(0, J.jsx)(ps, {}), Uo]
					})
				]
			})]
		})
	});
}
function Tc() {
	let [e, t] = (0, l.useState)(0);
	return (0, J.jsxs)(`section`, {
		className: `questions`,
		id: `questions`,
		"data-stop": `questions`,
		children: [
			(0, J.jsx)(`h2`, { children: `Fair questions.` }),
			(0, J.jsxs)(`div`, {
				className: `room`,
				children: [(0, J.jsx)(`i`, { className: `wall` }), (0, J.jsx)(`i`, { className: `spot` })]
			}),
			(0, J.jsx)(`div`, {
				className: `answers`,
				children: Jo.map(([n, r], i) => (0, J.jsxs)(`div`, {
					className: e === i ? `answer on` : `answer`,
					children: [
						(0, J.jsx)(ps, { most: 34 }),
						(0, J.jsx)(`h3`, { children: (0, J.jsxs)(`button`, {
							id: `q${i}`,
							"aria-expanded": e === i,
							"aria-controls": `a${i}`,
							onClick: () => t(e === i ? null : i),
							children: [n, (0, J.jsx)(`i`, {})]
						}) }),
						(0, J.jsx)(`div`, {
							id: `a${i}`,
							role: `region`,
							"aria-labelledby": `q${i}`,
							children: (0, J.jsx)(`div`, { children: (0, J.jsx)(`p`, { children: r }) })
						})
					]
				}, n))
			})
		]
	});
}
function Ec(e, t, n) {
	(0, l.useEffect)(() => {
		let r = e.current, i = new AbortController(), a = { signal: i.signal }, o = null, s = [], c = -1e3;
		r.addEventListener(`pointerdown`, (e) => {
			e.button === 0 && (o = {
				id: e.pointerId,
				x: e.clientX,
				from: 0,
				pos: 0,
				moving: !1
			}, s = []);
		}, a), r.addEventListener(`pointermove`, (e) => {
			if (o?.id === e.pointerId) {
				if (!o.moving) {
					if (Math.abs(e.clientX - o.x) < 7) return;
					o = {
						...o,
						x: e.clientX,
						from: Math.round(t.pos),
						pos: t.pos,
						moving: !0
					}, r.setPointerCapture(e.pointerId), r.classList.add(`held`), n();
				}
				for (s.push({
					t: e.timeStamp,
					x: e.clientX
				}); e.timeStamp - s[0].t > 90;) s.shift();
				t.push(o.pos - (e.clientX - o.x) / t.step);
			}
		}, a);
		let l = (e) => {
			if (o?.id !== e.pointerId) return;
			let { moving: n, from: i } = o, a = s[0], l = s.at(-1);
			o = null, r.classList.remove(`held`), n && (c = e.timeStamp, t.release(i, a && l && l.t - a.t > 12 && e.timeStamp - l.t < 60 ? (a.x - l.x) / t.step / ((l.t - a.t) / 1e3) : 0));
		};
		r.addEventListener(`pointerup`, l, a), r.addEventListener(`pointercancel`, l, a), r.addEventListener(`click`, (e) => {
			e.timeStamp - c < 80 && (e.preventDefault(), e.stopPropagation());
		}, {
			...a,
			capture: !0
		});
		let u = 0, d = 0;
		return r.addEventListener(`wheel`, (e) => {
			e.ctrlKey || Math.abs(e.deltaX) <= Math.abs(e.deltaY) || (e.preventDefault(), n(), u ? clearTimeout(u) : d = Math.round(t.pos), t.push(t.pos + e.deltaX * (e.deltaMode === 1 ? 34 : 1) / t.step), u = window.setTimeout(() => {
				u = 0, t.release(d);
			}, 120));
		}, {
			...a,
			passive: !1
		}), () => {
			i.abort(), clearTimeout(u);
		};
	}, [
		e,
		t,
		n
	]);
}
function Dc() {
	let { stage: e, reel: t, scene: n, out: r, role: i, auto: a, broken: o, be: s } = Zo(), c = (0, l.useRef)(null), u = (0, l.useRef)(!0), [d, f] = (0, l.useState)(!1), p = (0, l.useCallback)(() => f(!0), []), m = i.does ? i : wo[0], h = wo.indexOf(m);
	Ec(c, t, p), (0, l.useEffect)(() => (t.list = c.current, () => {
		t.list = null;
	}), [t]), (0, l.useEffect)(() => {
		if (!a || d || n !== `who` || r !== `row`) return;
		let e = setInterval(() => {
			!document.hidden && u.current && t.go(1);
		}, as * 1e3);
		return () => clearInterval(e);
	}, [
		t,
		a,
		d,
		n,
		r,
		h
	]), (0, l.useEffect)(() => {
		let e = c.current;
		e.contains(document.activeElement) && e.querySelector(`[aria-current]`)?.focus({ preventScroll: !0 });
	}, [h]);
	let g = (e) => {
		let t = {
			ArrowLeft: -1,
			ArrowRight: 1
		}[e.key];
		t && (e.preventDefault(), _(t));
	}, _ = (e) => {
		p(), o ? s(wo.at((h + e) % wo.length)) : t.go(e);
	};
	return (0, J.jsxs)(`section`, {
		className: `who`,
		id: `who`,
		"data-stop": `who`,
		children: [
			(0, J.jsx)(`h2`, { children: `One agent instead of sixteen.` }),
			(0, J.jsxs)(`div`, {
				className: `reel`,
				role: `group`,
				"aria-roledescription": `carousel`,
				"aria-label": `Everybody he can be`,
				onKeyDown: g,
				onPointerEnter: () => {
					u.current = !1;
				},
				onPointerLeave: () => {
					u.current = !0;
				},
				children: [(0, J.jsxs)(`div`, {
					className: `room`,
					children: [(0, J.jsx)(`i`, { className: `wall` }), (0, J.jsx)(`i`, { className: `spot` })]
				}), (0, J.jsx)(`ul`, {
					ref: c,
					className: r === `row` ? `out` : void 0,
					"data-clear": !0,
					children: wo.map((n, r) => (0, J.jsx)(`li`, { children: (0, J.jsx)(`button`, {
						tabIndex: r === h ? 0 : -1,
						"aria-current": r === h || void 0,
						onClick: () => {
							p(), o ? s(n) : r === h ? e.current?.hopUp() : t.goTo(r);
						},
						children: (0, J.jsx)(`span`, { children: n.word })
					}) }, n.word))
				})]
			}),
			(0, J.jsxs)(`div`, {
				className: `told`,
				children: [
					(0, J.jsxs)(`button`, {
						className: `arrow`,
						"aria-label": `The one before`,
						onClick: () => _(-1),
						children: [(0, J.jsx)(ps, { dark: !0 }), (0, J.jsx)(`svg`, {
							viewBox: `0 0 24 24`,
							children: (0, J.jsx)(`path`, { d: `M14.5 6l-6 6 6 6` })
						})]
					}),
					(0, J.jsxs)(`p`, {
						className: `does`,
						"aria-live": a && !d ? `off` : `polite`,
						children: [
							`As `,
							q(K(m)),
							` `,
							(0, J.jsx)(`b`, { children: K(m) }),
							`, he `,
							m.does
						]
					}, m.word),
					(0, J.jsxs)(`button`, {
						className: `arrow`,
						"aria-label": `The next one`,
						onClick: () => _(1),
						children: [(0, J.jsx)(ps, { dark: !0 }), (0, J.jsx)(`svg`, {
							viewBox: `0 0 24 24`,
							children: (0, J.jsx)(`path`, { d: `M9.5 6l6 6-6 6` })
						})]
					})
				]
			}),
			(0, J.jsxs)(`p`, {
				className: `more`,
				children: [
					o ? `Pick somebody` : `Swipe to swap`,
					`, or `,
					(0, J.jsx)(`a`, {
						href: `#be`,
						onClick: () => setTimeout(() => document.getElementById(`role`)?.focus({ preventScroll: !0 }), 900),
						children: `type your own`
					}),
					`.`
				]
			})
		]
	});
}
function Oc() {
	let { stage: e } = Zo(), [t, n] = (0, l.useState)(0), [r, i] = (0, l.useState)(null), a = (0, l.useRef)(null), o = qo[t % qo.length], s = (t) => {
		let n = e.current;
		i(t), a.current?.focus({ preventScroll: !0 }), n?.become(eo, ea(o[t][2])), t === `yes` ? n?.cheer() : n?.hopUp();
	}, c = () => {
		i(null), n(t + 1), e.current?.become(eo, ea(`ball`));
	};
	return (0, J.jsxs)(`section`, {
		className: `boss`,
		id: `boss`,
		"data-stop": `boss`,
		children: [(0, J.jsxs)(`div`, {
			className: `room`,
			children: [(0, J.jsx)(`i`, { className: `spot` }), (0, J.jsxs)(`div`, {
				className: `wish`,
				children: [
					(0, J.jsx)(ps, { most: 38 }),
					(0, J.jsx)(`p`, {
						"aria-live": `polite`,
						children: r ? o[r][1] : o.ask
					}, `${t}${r}`),
					(0, J.jsxs)(`div`, { children: [(0, J.jsx)(`button`, {
						ref: a,
						className: `fat`,
						onClick: () => r ? c() : s(`yes`),
						children: r ? `What else?` : o.yes[0]
					}), !r && (0, J.jsx)(`button`, {
						className: `fat quiet`,
						onClick: () => s(`no`),
						children: o.no[0]
					})] })
				]
			})]
		}), (0, J.jsxs)(`div`, {
			className: `vows`,
			children: [(0, J.jsx)(`h2`, { children: `You stay the boss.` }), (0, J.jsx)(`ul`, { children: Ko.map(([e, t]) => (0, J.jsxs)(`li`, { children: [(0, J.jsx)(`h3`, { children: e }), (0, J.jsx)(`p`, { children: t })] }, e)) })]
		})]
	});
}
function kc() {
	return (0, J.jsxs)(zs, { children: [(0, J.jsx)(Ac, {}), (0, J.jsx)(T, {})] });
}
function Ac() {
	let e = (0, l.useRef)(null), { open: t, broken: n } = Zo();
	return gc(e, t), (0, J.jsxs)(`div`, {
		ref: e,
		className: n ? `broken` : void 0,
		children: [
			(0, J.jsx)($o, {}),
			(0, J.jsx)(gs, {}),
			(0, J.jsxs)(`main`, { children: [
				(0, J.jsx)(Sc, {}),
				(0, J.jsx)(Dc, {}),
				(0, J.jsx)(Cc, {}),
				(0, J.jsx)(wc, {}),
				(0, J.jsx)(Oc, {}),
				(0, J.jsx)(Tc, {}),
				(0, J.jsx)(yc, {})
			] }),
			(0, J.jsx)(vc, {})
		]
	});
}
(0, c.createRoot)(document.getElementById(`root`)).render((0, J.jsx)(kc, {}));
export { U as n, $i as r, ja as t };
