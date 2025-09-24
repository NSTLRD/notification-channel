goog.provide('re_frame.trace');
re_frame.trace.id = cljs.core.atom.cljs$core$IFn$_invoke$arity$1((0));
re_frame.trace._STAR_current_trace_STAR_ = null;
re_frame.trace.reset_tracing_BANG_ = (function re_frame$trace$reset_tracing_BANG_(){
return cljs.core.reset_BANG_(re_frame.trace.id,(0));
});
/**
 * @define {boolean}
 */
re_frame.trace.trace_enabled_QMARK_ = goog.define("re_frame.trace.trace_enabled_QMARK_",false);
/**
 * See https://groups.google.com/d/msg/clojurescript/jk43kmYiMhA/IHglVr_TPdgJ for more details
 */
re_frame.trace.is_trace_enabled_QMARK_ = (function re_frame$trace$is_trace_enabled_QMARK_(){
return re_frame.trace.trace_enabled_QMARK_;
});
re_frame.trace.trace_cbs = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
if((typeof re_frame !== 'undefined') && (typeof re_frame.trace !== 'undefined') && (typeof re_frame.trace.traces !== 'undefined')){
} else {
re_frame.trace.traces = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentVector.EMPTY);
}
if((typeof re_frame !== 'undefined') && (typeof re_frame.trace !== 'undefined') && (typeof re_frame.trace.next_delivery !== 'undefined')){
} else {
re_frame.trace.next_delivery = cljs.core.atom.cljs$core$IFn$_invoke$arity$1((0));
}
/**
 * Registers a tracing callback function which will receive a collection of one or more traces.
 *   Will replace an existing callback function if it shares the same key.
 */
re_frame.trace.register_trace_cb = (function re_frame$trace$register_trace_cb(key,f){
if(re_frame.trace.trace_enabled_QMARK_){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(re_frame.trace.trace_cbs,cljs.core.assoc,key,f);
} else {
return re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"warn","warn",-436710552),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Tracing is not enabled. Please set {\"re_frame.trace.trace_enabled_QMARK_\" true} in :closure-defines. See: https://github.com/day8/re-frame-10x#installation."], 0));
}
});
re_frame.trace.remove_trace_cb = (function re_frame$trace$remove_trace_cb(key){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(re_frame.trace.trace_cbs,cljs.core.dissoc,key);

return null;
});
re_frame.trace.next_id = (function re_frame$trace$next_id(){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(re_frame.trace.id,cljs.core.inc);
});
re_frame.trace.start_trace = (function re_frame$trace$start_trace(p__22023){
var map__22024 = p__22023;
var map__22024__$1 = cljs.core.__destructure_map(map__22024);
var operation = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22024__$1,new cljs.core.Keyword(null,"operation","operation",-1267664310));
var op_type = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22024__$1,new cljs.core.Keyword(null,"op-type","op-type",-1636141668));
var tags = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22024__$1,new cljs.core.Keyword(null,"tags","tags",1771418977));
var child_of = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22024__$1,new cljs.core.Keyword(null,"child-of","child-of",-903376662));
return new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"id","id",-1388402092),re_frame.trace.next_id(),new cljs.core.Keyword(null,"operation","operation",-1267664310),operation,new cljs.core.Keyword(null,"op-type","op-type",-1636141668),op_type,new cljs.core.Keyword(null,"tags","tags",1771418977),tags,new cljs.core.Keyword(null,"child-of","child-of",-903376662),(function (){var or__5002__auto__ = child_of;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(re_frame.trace._STAR_current_trace_STAR_);
}
})(),new cljs.core.Keyword(null,"start","start",-355208981),re_frame.interop.now()], null);
});
re_frame.trace.debounce_time = (50);
re_frame.trace.debounce = (function re_frame$trace$debounce(f,interval){
return goog.functions.debounce(f,interval);
});
re_frame.trace.schedule_debounce = re_frame.trace.debounce((function re_frame$trace$tracing_cb_debounced(){
var seq__22028_22082 = cljs.core.seq(cljs.core.deref(re_frame.trace.trace_cbs));
var chunk__22029_22083 = null;
var count__22030_22084 = (0);
var i__22031_22085 = (0);
while(true){
if((i__22031_22085 < count__22030_22084)){
var vec__22043_22086 = chunk__22029_22083.cljs$core$IIndexed$_nth$arity$2(null,i__22031_22085);
var k_22087 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22043_22086,(0),null);
var cb_22088 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22043_22086,(1),null);
try{var G__22061_22089 = cljs.core.deref(re_frame.trace.traces);
(cb_22088.cljs$core$IFn$_invoke$arity$1 ? cb_22088.cljs$core$IFn$_invoke$arity$1(G__22061_22089) : cb_22088.call(null,G__22061_22089));
}catch (e22050){var e_22090 = e22050;
re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"error","error",-978969032),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Error thrown from trace cb",k_22087,"while storing",cljs.core.deref(re_frame.trace.traces),e_22090], 0));
}

var G__22091 = seq__22028_22082;
var G__22092 = chunk__22029_22083;
var G__22093 = count__22030_22084;
var G__22094 = (i__22031_22085 + (1));
seq__22028_22082 = G__22091;
chunk__22029_22083 = G__22092;
count__22030_22084 = G__22093;
i__22031_22085 = G__22094;
continue;
} else {
var temp__5804__auto___22095 = cljs.core.seq(seq__22028_22082);
if(temp__5804__auto___22095){
var seq__22028_22096__$1 = temp__5804__auto___22095;
if(cljs.core.chunked_seq_QMARK_(seq__22028_22096__$1)){
var c__5525__auto___22097 = cljs.core.chunk_first(seq__22028_22096__$1);
var G__22098 = cljs.core.chunk_rest(seq__22028_22096__$1);
var G__22099 = c__5525__auto___22097;
var G__22100 = cljs.core.count(c__5525__auto___22097);
var G__22101 = (0);
seq__22028_22082 = G__22098;
chunk__22029_22083 = G__22099;
count__22030_22084 = G__22100;
i__22031_22085 = G__22101;
continue;
} else {
var vec__22063_22102 = cljs.core.first(seq__22028_22096__$1);
var k_22103 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22063_22102,(0),null);
var cb_22104 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22063_22102,(1),null);
try{var G__22067_22108 = cljs.core.deref(re_frame.trace.traces);
(cb_22104.cljs$core$IFn$_invoke$arity$1 ? cb_22104.cljs$core$IFn$_invoke$arity$1(G__22067_22108) : cb_22104.call(null,G__22067_22108));
}catch (e22066){var e_22109 = e22066;
re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"error","error",-978969032),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Error thrown from trace cb",k_22103,"while storing",cljs.core.deref(re_frame.trace.traces),e_22109], 0));
}

var G__22110 = cljs.core.next(seq__22028_22096__$1);
var G__22111 = null;
var G__22112 = (0);
var G__22113 = (0);
seq__22028_22082 = G__22110;
chunk__22029_22083 = G__22111;
count__22030_22084 = G__22112;
i__22031_22085 = G__22113;
continue;
}
} else {
}
}
break;
}

return cljs.core.reset_BANG_(re_frame.trace.traces,cljs.core.PersistentVector.EMPTY);
}),re_frame.trace.debounce_time);
re_frame.trace.run_tracing_callbacks_BANG_ = (function re_frame$trace$run_tracing_callbacks_BANG_(now){
if(((cljs.core.deref(re_frame.trace.next_delivery) - (25)) < now)){
(re_frame.trace.schedule_debounce.cljs$core$IFn$_invoke$arity$0 ? re_frame.trace.schedule_debounce.cljs$core$IFn$_invoke$arity$0() : re_frame.trace.schedule_debounce.call(null));

return cljs.core.reset_BANG_(re_frame.trace.next_delivery,(now + re_frame.trace.debounce_time));
} else {
return null;
}
});

//# sourceMappingURL=re_frame.trace.js.map
