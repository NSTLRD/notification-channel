goog.provide('re_frame.fx');
re_frame.fx.kind = new cljs.core.Keyword(null,"fx","fx",-1237829572);
if(cljs.core.truth_((re_frame.registrar.kinds.cljs$core$IFn$_invoke$arity$1 ? re_frame.registrar.kinds.cljs$core$IFn$_invoke$arity$1(re_frame.fx.kind) : re_frame.registrar.kinds.call(null,re_frame.fx.kind)))){
} else {
throw (new Error("Assert failed: (re-frame.registrar/kinds kind)"));
}
re_frame.fx.reg_fx = (function re_frame$fx$reg_fx(id,handler){
return re_frame.registrar.register_handler(re_frame.fx.kind,id,handler);
});
/**
 * An interceptor whose `:after` actions the contents of `:effects`. As a result,
 *   this interceptor is Domino 3.
 * 
 *   This interceptor is silently added (by reg-event-db etc) to the front of
 *   interceptor chains for all events.
 * 
 *   For each key in `:effects` (a map), it calls the registered `effects handler`
 *   (see `reg-fx` for registration of effect handlers).
 * 
 *   So, if `:effects` was:
 *    {:dispatch  [:hello 42]
 *     :db        {...}
 *     :undo      "set flag"}
 * 
 *   it will call the registered effect handlers for each of the map's keys:
 *   `:dispatch`, `:undo` and `:db`. When calling each handler, provides the map
 *   value for that key - so in the example above the effect handler for :dispatch
 *   will be given one arg `[:hello 42]`.
 * 
 *   You cannot rely on the ordering in which effects are executed, other than that
 *   `:db` is guaranteed to be executed first.
 */
re_frame.fx.do_fx = re_frame.interceptor.__GT_interceptor.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword(null,"do-fx","do-fx",1194163050),new cljs.core.Keyword(null,"after","after",594996914),(function re_frame$fx$do_fx_after(context){
if(re_frame.trace.is_trace_enabled_QMARK_()){
var _STAR_current_trace_STAR__orig_val__22839 = re_frame.trace._STAR_current_trace_STAR_;
var _STAR_current_trace_STAR__temp_val__22841 = re_frame.trace.start_trace(new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"op-type","op-type",-1636141668),new cljs.core.Keyword("event","do-fx","event/do-fx",1357330452)], null));
(re_frame.trace._STAR_current_trace_STAR_ = _STAR_current_trace_STAR__temp_val__22841);

try{try{var effects = new cljs.core.Keyword(null,"effects","effects",-282369292).cljs$core$IFn$_invoke$arity$1(context);
var effects_without_db = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(effects,new cljs.core.Keyword(null,"db","db",993250759));
var temp__5804__auto___23004 = new cljs.core.Keyword(null,"db","db",993250759).cljs$core$IFn$_invoke$arity$1(effects);
if(cljs.core.truth_(temp__5804__auto___23004)){
var new_db_23006 = temp__5804__auto___23004;
var fexpr__22851_23007 = re_frame.registrar.get_handler.cljs$core$IFn$_invoke$arity$3(re_frame.fx.kind,new cljs.core.Keyword(null,"db","db",993250759),false);
(fexpr__22851_23007.cljs$core$IFn$_invoke$arity$1 ? fexpr__22851_23007.cljs$core$IFn$_invoke$arity$1(new_db_23006) : fexpr__22851_23007.call(null,new_db_23006));
} else {
}

var seq__22852 = cljs.core.seq(effects_without_db);
var chunk__22853 = null;
var count__22854 = (0);
var i__22855 = (0);
while(true){
if((i__22855 < count__22854)){
var vec__22870 = chunk__22853.cljs$core$IIndexed$_nth$arity$2(null,i__22855);
var effect_key = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22870,(0),null);
var effect_value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22870,(1),null);
var temp__5802__auto___23009 = re_frame.registrar.get_handler.cljs$core$IFn$_invoke$arity$3(re_frame.fx.kind,effect_key,false);
if(cljs.core.truth_(temp__5802__auto___23009)){
var effect_fn_23011 = temp__5802__auto___23009;
(effect_fn_23011.cljs$core$IFn$_invoke$arity$1 ? effect_fn_23011.cljs$core$IFn$_invoke$arity$1(effect_value) : effect_fn_23011.call(null,effect_value));
} else {
re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"warn","warn",-436710552),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["re-frame: no handler registered for effect:",effect_key,". Ignoring."], 0));
}


var G__23012 = seq__22852;
var G__23013 = chunk__22853;
var G__23014 = count__22854;
var G__23015 = (i__22855 + (1));
seq__22852 = G__23012;
chunk__22853 = G__23013;
count__22854 = G__23014;
i__22855 = G__23015;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__22852);
if(temp__5804__auto__){
var seq__22852__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__22852__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__22852__$1);
var G__23016 = cljs.core.chunk_rest(seq__22852__$1);
var G__23017 = c__5525__auto__;
var G__23018 = cljs.core.count(c__5525__auto__);
var G__23019 = (0);
seq__22852 = G__23016;
chunk__22853 = G__23017;
count__22854 = G__23018;
i__22855 = G__23019;
continue;
} else {
var vec__22887 = cljs.core.first(seq__22852__$1);
var effect_key = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22887,(0),null);
var effect_value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22887,(1),null);
var temp__5802__auto___23022 = re_frame.registrar.get_handler.cljs$core$IFn$_invoke$arity$3(re_frame.fx.kind,effect_key,false);
if(cljs.core.truth_(temp__5802__auto___23022)){
var effect_fn_23023 = temp__5802__auto___23022;
(effect_fn_23023.cljs$core$IFn$_invoke$arity$1 ? effect_fn_23023.cljs$core$IFn$_invoke$arity$1(effect_value) : effect_fn_23023.call(null,effect_value));
} else {
re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"warn","warn",-436710552),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["re-frame: no handler registered for effect:",effect_key,". Ignoring."], 0));
}


var G__23024 = cljs.core.next(seq__22852__$1);
var G__23025 = null;
var G__23026 = (0);
var G__23027 = (0);
seq__22852 = G__23024;
chunk__22853 = G__23025;
count__22854 = G__23026;
i__22855 = G__23027;
continue;
}
} else {
return null;
}
}
break;
}
}finally {if(re_frame.trace.is_trace_enabled_QMARK_()){
var end__21996__auto___23028 = re_frame.interop.now();
var duration__21997__auto___23029 = (end__21996__auto___23028 - new cljs.core.Keyword(null,"start","start",-355208981).cljs$core$IFn$_invoke$arity$1(re_frame.trace._STAR_current_trace_STAR_));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(re_frame.trace.traces,cljs.core.conj,cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(re_frame.trace._STAR_current_trace_STAR_,new cljs.core.Keyword(null,"duration","duration",1444101068),duration__21997__auto___23029,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"end","end",-268185958),re_frame.interop.now()], 0)));

re_frame.trace.run_tracing_callbacks_BANG_(end__21996__auto___23028);
} else {
}
}}finally {(re_frame.trace._STAR_current_trace_STAR_ = _STAR_current_trace_STAR__orig_val__22839);
}} else {
var effects = new cljs.core.Keyword(null,"effects","effects",-282369292).cljs$core$IFn$_invoke$arity$1(context);
var effects_without_db = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(effects,new cljs.core.Keyword(null,"db","db",993250759));
var temp__5804__auto___23031 = new cljs.core.Keyword(null,"db","db",993250759).cljs$core$IFn$_invoke$arity$1(effects);
if(cljs.core.truth_(temp__5804__auto___23031)){
var new_db_23033 = temp__5804__auto___23031;
var fexpr__22896_23034 = re_frame.registrar.get_handler.cljs$core$IFn$_invoke$arity$3(re_frame.fx.kind,new cljs.core.Keyword(null,"db","db",993250759),false);
(fexpr__22896_23034.cljs$core$IFn$_invoke$arity$1 ? fexpr__22896_23034.cljs$core$IFn$_invoke$arity$1(new_db_23033) : fexpr__22896_23034.call(null,new_db_23033));
} else {
}

var seq__22897 = cljs.core.seq(effects_without_db);
var chunk__22898 = null;
var count__22899 = (0);
var i__22900 = (0);
while(true){
if((i__22900 < count__22899)){
var vec__22916 = chunk__22898.cljs$core$IIndexed$_nth$arity$2(null,i__22900);
var effect_key = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22916,(0),null);
var effect_value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22916,(1),null);
var temp__5802__auto___23035 = re_frame.registrar.get_handler.cljs$core$IFn$_invoke$arity$3(re_frame.fx.kind,effect_key,false);
if(cljs.core.truth_(temp__5802__auto___23035)){
var effect_fn_23036 = temp__5802__auto___23035;
(effect_fn_23036.cljs$core$IFn$_invoke$arity$1 ? effect_fn_23036.cljs$core$IFn$_invoke$arity$1(effect_value) : effect_fn_23036.call(null,effect_value));
} else {
re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"warn","warn",-436710552),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["re-frame: no handler registered for effect:",effect_key,". Ignoring."], 0));
}


var G__23037 = seq__22897;
var G__23039 = chunk__22898;
var G__23040 = count__22899;
var G__23041 = (i__22900 + (1));
seq__22897 = G__23037;
chunk__22898 = G__23039;
count__22899 = G__23040;
i__22900 = G__23041;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__22897);
if(temp__5804__auto__){
var seq__22897__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__22897__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__22897__$1);
var G__23042 = cljs.core.chunk_rest(seq__22897__$1);
var G__23043 = c__5525__auto__;
var G__23044 = cljs.core.count(c__5525__auto__);
var G__23045 = (0);
seq__22897 = G__23042;
chunk__22898 = G__23043;
count__22899 = G__23044;
i__22900 = G__23045;
continue;
} else {
var vec__22932 = cljs.core.first(seq__22897__$1);
var effect_key = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22932,(0),null);
var effect_value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22932,(1),null);
var temp__5802__auto___23046 = re_frame.registrar.get_handler.cljs$core$IFn$_invoke$arity$3(re_frame.fx.kind,effect_key,false);
if(cljs.core.truth_(temp__5802__auto___23046)){
var effect_fn_23048 = temp__5802__auto___23046;
(effect_fn_23048.cljs$core$IFn$_invoke$arity$1 ? effect_fn_23048.cljs$core$IFn$_invoke$arity$1(effect_value) : effect_fn_23048.call(null,effect_value));
} else {
re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"warn","warn",-436710552),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["re-frame: no handler registered for effect:",effect_key,". Ignoring."], 0));
}


var G__23051 = cljs.core.next(seq__22897__$1);
var G__23052 = null;
var G__23053 = (0);
var G__23054 = (0);
seq__22897 = G__23051;
chunk__22898 = G__23052;
count__22899 = G__23053;
i__22900 = G__23054;
continue;
}
} else {
return null;
}
}
break;
}
}
})], 0));
re_frame.fx.dispatch_later = (function re_frame$fx$dispatch_later(p__22936){
var map__22937 = p__22936;
var map__22937__$1 = cljs.core.__destructure_map(map__22937);
var effect = map__22937__$1;
var ms = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22937__$1,new cljs.core.Keyword(null,"ms","ms",-1152709733));
var dispatch = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22937__$1,new cljs.core.Keyword(null,"dispatch","dispatch",1319337009));
if(((cljs.core.empty_QMARK_(dispatch)) || ((!(typeof ms === 'number'))))){
return re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"error","error",-978969032),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["re-frame: ignoring bad :dispatch-later value:",effect], 0));
} else {
return re_frame.interop.set_timeout_BANG_((function (){
return re_frame.router.dispatch(dispatch);
}),ms);
}
});
re_frame.fx.reg_fx(new cljs.core.Keyword(null,"dispatch-later","dispatch-later",291951390),(function (value){
if(cljs.core.map_QMARK_(value)){
return re_frame.fx.dispatch_later(value);
} else {
var seq__22941 = cljs.core.seq(cljs.core.remove.cljs$core$IFn$_invoke$arity$2(cljs.core.nil_QMARK_,value));
var chunk__22942 = null;
var count__22943 = (0);
var i__22944 = (0);
while(true){
if((i__22944 < count__22943)){
var effect = chunk__22942.cljs$core$IIndexed$_nth$arity$2(null,i__22944);
re_frame.fx.dispatch_later(effect);


var G__23058 = seq__22941;
var G__23059 = chunk__22942;
var G__23060 = count__22943;
var G__23061 = (i__22944 + (1));
seq__22941 = G__23058;
chunk__22942 = G__23059;
count__22943 = G__23060;
i__22944 = G__23061;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__22941);
if(temp__5804__auto__){
var seq__22941__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__22941__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__22941__$1);
var G__23062 = cljs.core.chunk_rest(seq__22941__$1);
var G__23063 = c__5525__auto__;
var G__23064 = cljs.core.count(c__5525__auto__);
var G__23065 = (0);
seq__22941 = G__23062;
chunk__22942 = G__23063;
count__22943 = G__23064;
i__22944 = G__23065;
continue;
} else {
var effect = cljs.core.first(seq__22941__$1);
re_frame.fx.dispatch_later(effect);


var G__23066 = cljs.core.next(seq__22941__$1);
var G__23067 = null;
var G__23068 = (0);
var G__23069 = (0);
seq__22941 = G__23066;
chunk__22942 = G__23067;
count__22943 = G__23068;
i__22944 = G__23069;
continue;
}
} else {
return null;
}
}
break;
}
}
}));
re_frame.fx.reg_fx(new cljs.core.Keyword(null,"fx","fx",-1237829572),(function (seq_of_effects){
if((!(cljs.core.sequential_QMARK_(seq_of_effects)))){
return re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"warn","warn",-436710552),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["re-frame: \":fx\" effect expects a seq, but was given ",cljs.core.type(seq_of_effects)], 0));
} else {
var seq__22948 = cljs.core.seq(cljs.core.remove.cljs$core$IFn$_invoke$arity$2(cljs.core.nil_QMARK_,seq_of_effects));
var chunk__22949 = null;
var count__22950 = (0);
var i__22951 = (0);
while(true){
if((i__22951 < count__22950)){
var vec__22962 = chunk__22949.cljs$core$IIndexed$_nth$arity$2(null,i__22951);
var effect_key = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22962,(0),null);
var effect_value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22962,(1),null);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"db","db",993250759),effect_key)){
re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"warn","warn",-436710552),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["re-frame: \":fx\" effect should not contain a :db effect"], 0));
} else {
}

var temp__5802__auto___23070 = re_frame.registrar.get_handler.cljs$core$IFn$_invoke$arity$3(re_frame.fx.kind,effect_key,false);
if(cljs.core.truth_(temp__5802__auto___23070)){
var effect_fn_23071 = temp__5802__auto___23070;
(effect_fn_23071.cljs$core$IFn$_invoke$arity$1 ? effect_fn_23071.cljs$core$IFn$_invoke$arity$1(effect_value) : effect_fn_23071.call(null,effect_value));
} else {
re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"warn","warn",-436710552),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["re-frame: in \":fx\" effect found ",effect_key," which has no associated handler. Ignoring."], 0));
}


var G__23072 = seq__22948;
var G__23073 = chunk__22949;
var G__23074 = count__22950;
var G__23075 = (i__22951 + (1));
seq__22948 = G__23072;
chunk__22949 = G__23073;
count__22950 = G__23074;
i__22951 = G__23075;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__22948);
if(temp__5804__auto__){
var seq__22948__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__22948__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__22948__$1);
var G__23077 = cljs.core.chunk_rest(seq__22948__$1);
var G__23078 = c__5525__auto__;
var G__23079 = cljs.core.count(c__5525__auto__);
var G__23080 = (0);
seq__22948 = G__23077;
chunk__22949 = G__23078;
count__22950 = G__23079;
i__22951 = G__23080;
continue;
} else {
var vec__22966 = cljs.core.first(seq__22948__$1);
var effect_key = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22966,(0),null);
var effect_value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22966,(1),null);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"db","db",993250759),effect_key)){
re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"warn","warn",-436710552),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["re-frame: \":fx\" effect should not contain a :db effect"], 0));
} else {
}

var temp__5802__auto___23081 = re_frame.registrar.get_handler.cljs$core$IFn$_invoke$arity$3(re_frame.fx.kind,effect_key,false);
if(cljs.core.truth_(temp__5802__auto___23081)){
var effect_fn_23082 = temp__5802__auto___23081;
(effect_fn_23082.cljs$core$IFn$_invoke$arity$1 ? effect_fn_23082.cljs$core$IFn$_invoke$arity$1(effect_value) : effect_fn_23082.call(null,effect_value));
} else {
re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"warn","warn",-436710552),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["re-frame: in \":fx\" effect found ",effect_key," which has no associated handler. Ignoring."], 0));
}


var G__23083 = cljs.core.next(seq__22948__$1);
var G__23084 = null;
var G__23085 = (0);
var G__23086 = (0);
seq__22948 = G__23083;
chunk__22949 = G__23084;
count__22950 = G__23085;
i__22951 = G__23086;
continue;
}
} else {
return null;
}
}
break;
}
}
}));
re_frame.fx.reg_fx(new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),(function (value){
if((!(cljs.core.vector_QMARK_(value)))){
return re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"error","error",-978969032),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["re-frame: ignoring bad :dispatch value. Expected a vector, but got:",value], 0));
} else {
return re_frame.router.dispatch(value);
}
}));
re_frame.fx.reg_fx(new cljs.core.Keyword(null,"dispatch-n","dispatch-n",-504469236),(function (value){
if((!(cljs.core.sequential_QMARK_(value)))){
return re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"error","error",-978969032),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["re-frame: ignoring bad :dispatch-n value. Expected a collection, but got:",value], 0));
} else {
var seq__22973 = cljs.core.seq(cljs.core.remove.cljs$core$IFn$_invoke$arity$2(cljs.core.nil_QMARK_,value));
var chunk__22974 = null;
var count__22975 = (0);
var i__22976 = (0);
while(true){
if((i__22976 < count__22975)){
var event = chunk__22974.cljs$core$IIndexed$_nth$arity$2(null,i__22976);
re_frame.router.dispatch(event);


var G__23088 = seq__22973;
var G__23089 = chunk__22974;
var G__23090 = count__22975;
var G__23091 = (i__22976 + (1));
seq__22973 = G__23088;
chunk__22974 = G__23089;
count__22975 = G__23090;
i__22976 = G__23091;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__22973);
if(temp__5804__auto__){
var seq__22973__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__22973__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__22973__$1);
var G__23093 = cljs.core.chunk_rest(seq__22973__$1);
var G__23094 = c__5525__auto__;
var G__23095 = cljs.core.count(c__5525__auto__);
var G__23096 = (0);
seq__22973 = G__23093;
chunk__22974 = G__23094;
count__22975 = G__23095;
i__22976 = G__23096;
continue;
} else {
var event = cljs.core.first(seq__22973__$1);
re_frame.router.dispatch(event);


var G__23097 = cljs.core.next(seq__22973__$1);
var G__23098 = null;
var G__23099 = (0);
var G__23100 = (0);
seq__22973 = G__23097;
chunk__22974 = G__23098;
count__22975 = G__23099;
i__22976 = G__23100;
continue;
}
} else {
return null;
}
}
break;
}
}
}));
re_frame.fx.reg_fx(new cljs.core.Keyword(null,"deregister-event-handler","deregister-event-handler",-1096518994),(function (value){
var clear_event = cljs.core.partial.cljs$core$IFn$_invoke$arity$2(re_frame.registrar.clear_handlers,re_frame.events.kind);
if(cljs.core.sequential_QMARK_(value)){
var seq__22981 = cljs.core.seq(value);
var chunk__22982 = null;
var count__22983 = (0);
var i__22984 = (0);
while(true){
if((i__22984 < count__22983)){
var event = chunk__22982.cljs$core$IIndexed$_nth$arity$2(null,i__22984);
clear_event(event);


var G__23101 = seq__22981;
var G__23102 = chunk__22982;
var G__23103 = count__22983;
var G__23104 = (i__22984 + (1));
seq__22981 = G__23101;
chunk__22982 = G__23102;
count__22983 = G__23103;
i__22984 = G__23104;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__22981);
if(temp__5804__auto__){
var seq__22981__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__22981__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__22981__$1);
var G__23105 = cljs.core.chunk_rest(seq__22981__$1);
var G__23106 = c__5525__auto__;
var G__23107 = cljs.core.count(c__5525__auto__);
var G__23108 = (0);
seq__22981 = G__23105;
chunk__22982 = G__23106;
count__22983 = G__23107;
i__22984 = G__23108;
continue;
} else {
var event = cljs.core.first(seq__22981__$1);
clear_event(event);


var G__23109 = cljs.core.next(seq__22981__$1);
var G__23110 = null;
var G__23111 = (0);
var G__23112 = (0);
seq__22981 = G__23109;
chunk__22982 = G__23110;
count__22983 = G__23111;
i__22984 = G__23112;
continue;
}
} else {
return null;
}
}
break;
}
} else {
return clear_event(value);
}
}));
re_frame.fx.reg_fx(new cljs.core.Keyword(null,"db","db",993250759),(function (value){
if((!((cljs.core.deref(re_frame.db.app_db) === value)))){
return cljs.core.reset_BANG_(re_frame.db.app_db,value);
} else {
return null;
}
}));

//# sourceMappingURL=re_frame.fx.js.map
