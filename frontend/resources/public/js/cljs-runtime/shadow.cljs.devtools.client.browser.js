goog.provide('shadow.cljs.devtools.client.browser');
shadow.cljs.devtools.client.browser.devtools_msg = (function shadow$cljs$devtools$client$browser$devtools_msg(var_args){
var args__5732__auto__ = [];
var len__5726__auto___23130 = arguments.length;
var i__5727__auto___23131 = (0);
while(true){
if((i__5727__auto___23131 < len__5726__auto___23130)){
args__5732__auto__.push((arguments[i__5727__auto___23131]));

var G__23132 = (i__5727__auto___23131 + (1));
i__5727__auto___23131 = G__23132;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((1) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((1)),(0),null)):null);
return shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5733__auto__);
});

(shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic = (function (msg,args){
if(shadow.cljs.devtools.client.env.log){
if(cljs.core.seq(shadow.cljs.devtools.client.env.log_style)){
return console.log.apply(console,cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [["%cshadow-cljs: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(msg)].join(''),shadow.cljs.devtools.client.env.log_style], null),args)));
} else {
return console.log.apply(console,cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [["shadow-cljs: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(msg)].join('')], null),args)));
}
} else {
return null;
}
}));

(shadow.cljs.devtools.client.browser.devtools_msg.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(shadow.cljs.devtools.client.browser.devtools_msg.cljs$lang$applyTo = (function (seq22183){
var G__22184 = cljs.core.first(seq22183);
var seq22183__$1 = cljs.core.next(seq22183);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__22184,seq22183__$1);
}));

shadow.cljs.devtools.client.browser.script_eval = (function shadow$cljs$devtools$client$browser$script_eval(code){
return goog.globalEval(code);
});
shadow.cljs.devtools.client.browser.do_js_load = (function shadow$cljs$devtools$client$browser$do_js_load(sources){
var seq__22193 = cljs.core.seq(sources);
var chunk__22194 = null;
var count__22195 = (0);
var i__22196 = (0);
while(true){
if((i__22196 < count__22195)){
var map__22211 = chunk__22194.cljs$core$IIndexed$_nth$arity$2(null,i__22196);
var map__22211__$1 = cljs.core.__destructure_map(map__22211);
var src = map__22211__$1;
var resource_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22211__$1,new cljs.core.Keyword(null,"resource-id","resource-id",-1308422582));
var output_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22211__$1,new cljs.core.Keyword(null,"output-name","output-name",-1769107767));
var resource_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22211__$1,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100));
var js = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22211__$1,new cljs.core.Keyword(null,"js","js",1768080579));
$CLJS.SHADOW_ENV.setLoaded(output_name);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load JS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([resource_name], 0));

shadow.cljs.devtools.client.env.before_load_src(src);

try{shadow.cljs.devtools.client.browser.script_eval([cljs.core.str.cljs$core$IFn$_invoke$arity$1(js),"\n//# sourceURL=",cljs.core.str.cljs$core$IFn$_invoke$arity$1($CLJS.SHADOW_ENV.scriptBase),cljs.core.str.cljs$core$IFn$_invoke$arity$1(output_name)].join(''));
}catch (e22212){var e_23138 = e22212;
if(shadow.cljs.devtools.client.env.log){
console.error(["Failed to load ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name)].join(''),e_23138);
} else {
}

throw (new Error(["Failed to load ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name),": ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(e_23138.message)].join('')));
}

var G__23139 = seq__22193;
var G__23140 = chunk__22194;
var G__23141 = count__22195;
var G__23142 = (i__22196 + (1));
seq__22193 = G__23139;
chunk__22194 = G__23140;
count__22195 = G__23141;
i__22196 = G__23142;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__22193);
if(temp__5804__auto__){
var seq__22193__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__22193__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__22193__$1);
var G__23143 = cljs.core.chunk_rest(seq__22193__$1);
var G__23144 = c__5525__auto__;
var G__23145 = cljs.core.count(c__5525__auto__);
var G__23146 = (0);
seq__22193 = G__23143;
chunk__22194 = G__23144;
count__22195 = G__23145;
i__22196 = G__23146;
continue;
} else {
var map__22213 = cljs.core.first(seq__22193__$1);
var map__22213__$1 = cljs.core.__destructure_map(map__22213);
var src = map__22213__$1;
var resource_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22213__$1,new cljs.core.Keyword(null,"resource-id","resource-id",-1308422582));
var output_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22213__$1,new cljs.core.Keyword(null,"output-name","output-name",-1769107767));
var resource_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22213__$1,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100));
var js = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22213__$1,new cljs.core.Keyword(null,"js","js",1768080579));
$CLJS.SHADOW_ENV.setLoaded(output_name);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load JS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([resource_name], 0));

shadow.cljs.devtools.client.env.before_load_src(src);

try{shadow.cljs.devtools.client.browser.script_eval([cljs.core.str.cljs$core$IFn$_invoke$arity$1(js),"\n//# sourceURL=",cljs.core.str.cljs$core$IFn$_invoke$arity$1($CLJS.SHADOW_ENV.scriptBase),cljs.core.str.cljs$core$IFn$_invoke$arity$1(output_name)].join(''));
}catch (e22214){var e_23147 = e22214;
if(shadow.cljs.devtools.client.env.log){
console.error(["Failed to load ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name)].join(''),e_23147);
} else {
}

throw (new Error(["Failed to load ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name),": ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(e_23147.message)].join('')));
}

var G__23148 = cljs.core.next(seq__22193__$1);
var G__23149 = null;
var G__23150 = (0);
var G__23151 = (0);
seq__22193 = G__23148;
chunk__22194 = G__23149;
count__22195 = G__23150;
i__22196 = G__23151;
continue;
}
} else {
return null;
}
}
break;
}
});
shadow.cljs.devtools.client.browser.do_js_reload = (function shadow$cljs$devtools$client$browser$do_js_reload(msg,sources,complete_fn,failure_fn){
return shadow.cljs.devtools.client.env.do_js_reload.cljs$core$IFn$_invoke$arity$4(cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(msg,new cljs.core.Keyword(null,"log-missing-fn","log-missing-fn",732676765),(function (fn_sym){
return null;
}),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"log-call-async","log-call-async",183826192),(function (fn_sym){
return shadow.cljs.devtools.client.browser.devtools_msg(["call async ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym)].join(''));
}),new cljs.core.Keyword(null,"log-call","log-call",412404391),(function (fn_sym){
return shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym)].join(''));
})], 0)),(function (next){
shadow.cljs.devtools.client.browser.do_js_load(sources);

return (next.cljs$core$IFn$_invoke$arity$0 ? next.cljs$core$IFn$_invoke$arity$0() : next.call(null));
}),complete_fn,failure_fn);
});
/**
 * when (require '["some-str" :as x]) is done at the REPL we need to manually call the shadow.js.require for it
 * since the file only adds the shadow$provide. only need to do this for shadow-js.
 */
shadow.cljs.devtools.client.browser.do_js_requires = (function shadow$cljs$devtools$client$browser$do_js_requires(js_requires){
var seq__22224 = cljs.core.seq(js_requires);
var chunk__22225 = null;
var count__22226 = (0);
var i__22227 = (0);
while(true){
if((i__22227 < count__22226)){
var js_ns = chunk__22225.cljs$core$IIndexed$_nth$arity$2(null,i__22227);
var require_str_23152 = ["var ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(js_ns)," = shadow.js.require(\"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(js_ns),"\");"].join('');
shadow.cljs.devtools.client.browser.script_eval(require_str_23152);


var G__23153 = seq__22224;
var G__23154 = chunk__22225;
var G__23155 = count__22226;
var G__23156 = (i__22227 + (1));
seq__22224 = G__23153;
chunk__22225 = G__23154;
count__22226 = G__23155;
i__22227 = G__23156;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__22224);
if(temp__5804__auto__){
var seq__22224__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__22224__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__22224__$1);
var G__23157 = cljs.core.chunk_rest(seq__22224__$1);
var G__23158 = c__5525__auto__;
var G__23159 = cljs.core.count(c__5525__auto__);
var G__23160 = (0);
seq__22224 = G__23157;
chunk__22225 = G__23158;
count__22226 = G__23159;
i__22227 = G__23160;
continue;
} else {
var js_ns = cljs.core.first(seq__22224__$1);
var require_str_23161 = ["var ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(js_ns)," = shadow.js.require(\"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(js_ns),"\");"].join('');
shadow.cljs.devtools.client.browser.script_eval(require_str_23161);


var G__23162 = cljs.core.next(seq__22224__$1);
var G__23163 = null;
var G__23164 = (0);
var G__23165 = (0);
seq__22224 = G__23162;
chunk__22225 = G__23163;
count__22226 = G__23164;
i__22227 = G__23165;
continue;
}
} else {
return null;
}
}
break;
}
});
shadow.cljs.devtools.client.browser.handle_build_complete = (function shadow$cljs$devtools$client$browser$handle_build_complete(runtime,p__22235){
var map__22236 = p__22235;
var map__22236__$1 = cljs.core.__destructure_map(map__22236);
var msg = map__22236__$1;
var info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22236__$1,new cljs.core.Keyword(null,"info","info",-317069002));
var reload_info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22236__$1,new cljs.core.Keyword(null,"reload-info","reload-info",1648088086));
var warnings = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentVector.EMPTY,cljs.core.distinct.cljs$core$IFn$_invoke$arity$1((function (){var iter__5480__auto__ = (function shadow$cljs$devtools$client$browser$handle_build_complete_$_iter__22250(s__22251){
return (new cljs.core.LazySeq(null,(function (){
var s__22251__$1 = s__22251;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__22251__$1);
if(temp__5804__auto__){
var xs__6360__auto__ = temp__5804__auto__;
var map__22265 = cljs.core.first(xs__6360__auto__);
var map__22265__$1 = cljs.core.__destructure_map(map__22265);
var src = map__22265__$1;
var resource_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22265__$1,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100));
var warnings = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22265__$1,new cljs.core.Keyword(null,"warnings","warnings",-735437651));
if(cljs.core.not(new cljs.core.Keyword(null,"from-jar","from-jar",1050932827).cljs$core$IFn$_invoke$arity$1(src))){
var iterys__5476__auto__ = ((function (s__22251__$1,map__22265,map__22265__$1,src,resource_name,warnings,xs__6360__auto__,temp__5804__auto__,map__22236,map__22236__$1,msg,info,reload_info){
return (function shadow$cljs$devtools$client$browser$handle_build_complete_$_iter__22250_$_iter__22252(s__22253){
return (new cljs.core.LazySeq(null,((function (s__22251__$1,map__22265,map__22265__$1,src,resource_name,warnings,xs__6360__auto__,temp__5804__auto__,map__22236,map__22236__$1,msg,info,reload_info){
return (function (){
var s__22253__$1 = s__22253;
while(true){
var temp__5804__auto____$1 = cljs.core.seq(s__22253__$1);
if(temp__5804__auto____$1){
var s__22253__$2 = temp__5804__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__22253__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__22253__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__22255 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__22254 = (0);
while(true){
if((i__22254 < size__5479__auto__)){
var warning = cljs.core._nth(c__5478__auto__,i__22254);
cljs.core.chunk_append(b__22255,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(warning,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100),resource_name));

var G__23166 = (i__22254 + (1));
i__22254 = G__23166;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__22255),shadow$cljs$devtools$client$browser$handle_build_complete_$_iter__22250_$_iter__22252(cljs.core.chunk_rest(s__22253__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__22255),null);
}
} else {
var warning = cljs.core.first(s__22253__$2);
return cljs.core.cons(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(warning,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100),resource_name),shadow$cljs$devtools$client$browser$handle_build_complete_$_iter__22250_$_iter__22252(cljs.core.rest(s__22253__$2)));
}
} else {
return null;
}
break;
}
});})(s__22251__$1,map__22265,map__22265__$1,src,resource_name,warnings,xs__6360__auto__,temp__5804__auto__,map__22236,map__22236__$1,msg,info,reload_info))
,null,null));
});})(s__22251__$1,map__22265,map__22265__$1,src,resource_name,warnings,xs__6360__auto__,temp__5804__auto__,map__22236,map__22236__$1,msg,info,reload_info))
;
var fs__5477__auto__ = cljs.core.seq(iterys__5476__auto__(warnings));
if(fs__5477__auto__){
return cljs.core.concat.cljs$core$IFn$_invoke$arity$2(fs__5477__auto__,shadow$cljs$devtools$client$browser$handle_build_complete_$_iter__22250(cljs.core.rest(s__22251__$1)));
} else {
var G__23168 = cljs.core.rest(s__22251__$1);
s__22251__$1 = G__23168;
continue;
}
} else {
var G__23169 = cljs.core.rest(s__22251__$1);
s__22251__$1 = G__23169;
continue;
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(new cljs.core.Keyword(null,"sources","sources",-321166424).cljs$core$IFn$_invoke$arity$1(info));
})()));
if(shadow.cljs.devtools.client.env.log){
var seq__22277_23170 = cljs.core.seq(warnings);
var chunk__22278_23171 = null;
var count__22279_23172 = (0);
var i__22280_23173 = (0);
while(true){
if((i__22280_23173 < count__22279_23172)){
var map__22288_23175 = chunk__22278_23171.cljs$core$IIndexed$_nth$arity$2(null,i__22280_23173);
var map__22288_23176__$1 = cljs.core.__destructure_map(map__22288_23175);
var w_23177 = map__22288_23176__$1;
var msg_23178__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22288_23176__$1,new cljs.core.Keyword(null,"msg","msg",-1386103444));
var line_23179 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22288_23176__$1,new cljs.core.Keyword(null,"line","line",212345235));
var column_23180 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22288_23176__$1,new cljs.core.Keyword(null,"column","column",2078222095));
var resource_name_23181 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22288_23176__$1,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100));
console.warn(["BUILD-WARNING in ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name_23181)," at [",cljs.core.str.cljs$core$IFn$_invoke$arity$1(line_23179),":",cljs.core.str.cljs$core$IFn$_invoke$arity$1(column_23180),"]\n\t",cljs.core.str.cljs$core$IFn$_invoke$arity$1(msg_23178__$1)].join(''));


var G__23185 = seq__22277_23170;
var G__23186 = chunk__22278_23171;
var G__23187 = count__22279_23172;
var G__23188 = (i__22280_23173 + (1));
seq__22277_23170 = G__23185;
chunk__22278_23171 = G__23186;
count__22279_23172 = G__23187;
i__22280_23173 = G__23188;
continue;
} else {
var temp__5804__auto___23189 = cljs.core.seq(seq__22277_23170);
if(temp__5804__auto___23189){
var seq__22277_23190__$1 = temp__5804__auto___23189;
if(cljs.core.chunked_seq_QMARK_(seq__22277_23190__$1)){
var c__5525__auto___23191 = cljs.core.chunk_first(seq__22277_23190__$1);
var G__23192 = cljs.core.chunk_rest(seq__22277_23190__$1);
var G__23193 = c__5525__auto___23191;
var G__23194 = cljs.core.count(c__5525__auto___23191);
var G__23195 = (0);
seq__22277_23170 = G__23192;
chunk__22278_23171 = G__23193;
count__22279_23172 = G__23194;
i__22280_23173 = G__23195;
continue;
} else {
var map__22290_23196 = cljs.core.first(seq__22277_23190__$1);
var map__22290_23197__$1 = cljs.core.__destructure_map(map__22290_23196);
var w_23198 = map__22290_23197__$1;
var msg_23199__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22290_23197__$1,new cljs.core.Keyword(null,"msg","msg",-1386103444));
var line_23200 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22290_23197__$1,new cljs.core.Keyword(null,"line","line",212345235));
var column_23201 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22290_23197__$1,new cljs.core.Keyword(null,"column","column",2078222095));
var resource_name_23202 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22290_23197__$1,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100));
console.warn(["BUILD-WARNING in ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name_23202)," at [",cljs.core.str.cljs$core$IFn$_invoke$arity$1(line_23200),":",cljs.core.str.cljs$core$IFn$_invoke$arity$1(column_23201),"]\n\t",cljs.core.str.cljs$core$IFn$_invoke$arity$1(msg_23199__$1)].join(''));


var G__23203 = cljs.core.next(seq__22277_23190__$1);
var G__23204 = null;
var G__23205 = (0);
var G__23206 = (0);
seq__22277_23170 = G__23203;
chunk__22278_23171 = G__23204;
count__22279_23172 = G__23205;
i__22280_23173 = G__23206;
continue;
}
} else {
}
}
break;
}
} else {
}

if((!(shadow.cljs.devtools.client.env.autoload))){
return shadow.cljs.devtools.client.hud.load_end_success();
} else {
if(((cljs.core.empty_QMARK_(warnings)) || (shadow.cljs.devtools.client.env.ignore_warnings))){
var sources_to_get = shadow.cljs.devtools.client.env.filter_reload_sources(info,reload_info);
if(cljs.core.not(cljs.core.seq(sources_to_get))){
return shadow.cljs.devtools.client.hud.load_end_success();
} else {
if(cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(msg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"reload-info","reload-info",1648088086),new cljs.core.Keyword(null,"after-load","after-load",-1278503285)], null)))){
} else {
shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("reloading code but no :after-load hooks are configured!",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["https://shadow-cljs.github.io/docs/UsersGuide.html#_lifecycle_hooks"], 0));
}

return shadow.cljs.devtools.client.shared.load_sources(runtime,sources_to_get,(function (p1__22233_SHARP_){
return shadow.cljs.devtools.client.browser.do_js_reload(msg,p1__22233_SHARP_,shadow.cljs.devtools.client.hud.load_end_success,shadow.cljs.devtools.client.hud.load_failure);
}));
}
} else {
return null;
}
}
});
shadow.cljs.devtools.client.browser.page_load_uri = (cljs.core.truth_(goog.global.document)?goog.Uri.parse(document.location.href):null);
shadow.cljs.devtools.client.browser.match_paths = (function shadow$cljs$devtools$client$browser$match_paths(old,new$){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("file",shadow.cljs.devtools.client.browser.page_load_uri.getScheme())){
var rel_new = cljs.core.subs.cljs$core$IFn$_invoke$arity$2(new$,(1));
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(old,rel_new)) || (clojure.string.starts_with_QMARK_(old,[rel_new,"?"].join(''))))){
return rel_new;
} else {
return null;
}
} else {
var node_uri = goog.Uri.parse(old);
var node_uri_resolved = shadow.cljs.devtools.client.browser.page_load_uri.resolve(node_uri);
var node_abs = node_uri_resolved.getPath();
var and__5000__auto__ = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$1(shadow.cljs.devtools.client.browser.page_load_uri.hasSameDomainAs(node_uri))) || (cljs.core.not(node_uri.hasDomain())));
if(and__5000__auto__){
var and__5000__auto____$1 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(node_abs,new$);
if(and__5000__auto____$1){
return cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var G__22297 = node_uri;
G__22297.setQuery(null);

G__22297.setPath(new$);

return G__22297;
})());
} else {
return and__5000__auto____$1;
}
} else {
return and__5000__auto__;
}
}
});
shadow.cljs.devtools.client.browser.handle_asset_update = (function shadow$cljs$devtools$client$browser$handle_asset_update(p__22298){
var map__22299 = p__22298;
var map__22299__$1 = cljs.core.__destructure_map(map__22299);
var msg = map__22299__$1;
var updates = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22299__$1,new cljs.core.Keyword(null,"updates","updates",2013983452));
var reload_info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22299__$1,new cljs.core.Keyword(null,"reload-info","reload-info",1648088086));
var seq__22300 = cljs.core.seq(updates);
var chunk__22302 = null;
var count__22303 = (0);
var i__22304 = (0);
while(true){
if((i__22304 < count__22303)){
var path = chunk__22302.cljs$core$IIndexed$_nth$arity$2(null,i__22304);
if(clojure.string.ends_with_QMARK_(path,"css")){
var seq__22591_23213 = cljs.core.seq(cljs.core.array_seq.cljs$core$IFn$_invoke$arity$1(document.querySelectorAll("link[rel=\"stylesheet\"]")));
var chunk__22595_23214 = null;
var count__22596_23215 = (0);
var i__22597_23216 = (0);
while(true){
if((i__22597_23216 < count__22596_23215)){
var node_23218 = chunk__22595_23214.cljs$core$IIndexed$_nth$arity$2(null,i__22597_23216);
if(cljs.core.not(node_23218.shadow$old)){
var path_match_23219 = shadow.cljs.devtools.client.browser.match_paths(node_23218.getAttribute("href"),path);
if(cljs.core.truth_(path_match_23219)){
var new_link_23220 = (function (){var G__22749 = node_23218.cloneNode(true);
G__22749.setAttribute("href",[cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_match_23219),"?r=",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand.cljs$core$IFn$_invoke$arity$0())].join(''));

return G__22749;
})();
(node_23218.shadow$old = true);

(new_link_23220.onload = ((function (seq__22591_23213,chunk__22595_23214,count__22596_23215,i__22597_23216,seq__22300,chunk__22302,count__22303,i__22304,new_link_23220,path_match_23219,node_23218,path,map__22299,map__22299__$1,msg,updates,reload_info){
return (function (e){
var seq__22750_23223 = cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(msg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"reload-info","reload-info",1648088086),new cljs.core.Keyword(null,"asset-load","asset-load",-1925902322)], null)));
var chunk__22752_23224 = null;
var count__22753_23225 = (0);
var i__22754_23226 = (0);
while(true){
if((i__22754_23226 < count__22753_23225)){
var map__22763_23227 = chunk__22752_23224.cljs$core$IIndexed$_nth$arity$2(null,i__22754_23226);
var map__22763_23228__$1 = cljs.core.__destructure_map(map__22763_23227);
var task_23229 = map__22763_23228__$1;
var fn_str_23230 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22763_23228__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_23231 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22763_23228__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_23233 = goog.getObjectByName(fn_str_23230,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_23231)].join(''));

(fn_obj_23233.cljs$core$IFn$_invoke$arity$2 ? fn_obj_23233.cljs$core$IFn$_invoke$arity$2(path,new_link_23220) : fn_obj_23233.call(null,path,new_link_23220));


var G__23234 = seq__22750_23223;
var G__23235 = chunk__22752_23224;
var G__23236 = count__22753_23225;
var G__23237 = (i__22754_23226 + (1));
seq__22750_23223 = G__23234;
chunk__22752_23224 = G__23235;
count__22753_23225 = G__23236;
i__22754_23226 = G__23237;
continue;
} else {
var temp__5804__auto___23238 = cljs.core.seq(seq__22750_23223);
if(temp__5804__auto___23238){
var seq__22750_23239__$1 = temp__5804__auto___23238;
if(cljs.core.chunked_seq_QMARK_(seq__22750_23239__$1)){
var c__5525__auto___23240 = cljs.core.chunk_first(seq__22750_23239__$1);
var G__23241 = cljs.core.chunk_rest(seq__22750_23239__$1);
var G__23242 = c__5525__auto___23240;
var G__23243 = cljs.core.count(c__5525__auto___23240);
var G__23244 = (0);
seq__22750_23223 = G__23241;
chunk__22752_23224 = G__23242;
count__22753_23225 = G__23243;
i__22754_23226 = G__23244;
continue;
} else {
var map__22774_23245 = cljs.core.first(seq__22750_23239__$1);
var map__22774_23246__$1 = cljs.core.__destructure_map(map__22774_23245);
var task_23247 = map__22774_23246__$1;
var fn_str_23248 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22774_23246__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_23249 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22774_23246__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_23251 = goog.getObjectByName(fn_str_23248,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_23249)].join(''));

(fn_obj_23251.cljs$core$IFn$_invoke$arity$2 ? fn_obj_23251.cljs$core$IFn$_invoke$arity$2(path,new_link_23220) : fn_obj_23251.call(null,path,new_link_23220));


var G__23253 = cljs.core.next(seq__22750_23239__$1);
var G__23254 = null;
var G__23255 = (0);
var G__23256 = (0);
seq__22750_23223 = G__23253;
chunk__22752_23224 = G__23254;
count__22753_23225 = G__23255;
i__22754_23226 = G__23256;
continue;
}
} else {
}
}
break;
}

return goog.dom.removeNode(node_23218);
});})(seq__22591_23213,chunk__22595_23214,count__22596_23215,i__22597_23216,seq__22300,chunk__22302,count__22303,i__22304,new_link_23220,path_match_23219,node_23218,path,map__22299,map__22299__$1,msg,updates,reload_info))
);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load CSS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([path_match_23219], 0));

goog.dom.insertSiblingAfter(new_link_23220,node_23218);


var G__23257 = seq__22591_23213;
var G__23258 = chunk__22595_23214;
var G__23259 = count__22596_23215;
var G__23260 = (i__22597_23216 + (1));
seq__22591_23213 = G__23257;
chunk__22595_23214 = G__23258;
count__22596_23215 = G__23259;
i__22597_23216 = G__23260;
continue;
} else {
var G__23261 = seq__22591_23213;
var G__23262 = chunk__22595_23214;
var G__23263 = count__22596_23215;
var G__23264 = (i__22597_23216 + (1));
seq__22591_23213 = G__23261;
chunk__22595_23214 = G__23262;
count__22596_23215 = G__23263;
i__22597_23216 = G__23264;
continue;
}
} else {
var G__23265 = seq__22591_23213;
var G__23266 = chunk__22595_23214;
var G__23267 = count__22596_23215;
var G__23268 = (i__22597_23216 + (1));
seq__22591_23213 = G__23265;
chunk__22595_23214 = G__23266;
count__22596_23215 = G__23267;
i__22597_23216 = G__23268;
continue;
}
} else {
var temp__5804__auto___23269 = cljs.core.seq(seq__22591_23213);
if(temp__5804__auto___23269){
var seq__22591_23270__$1 = temp__5804__auto___23269;
if(cljs.core.chunked_seq_QMARK_(seq__22591_23270__$1)){
var c__5525__auto___23271 = cljs.core.chunk_first(seq__22591_23270__$1);
var G__23272 = cljs.core.chunk_rest(seq__22591_23270__$1);
var G__23273 = c__5525__auto___23271;
var G__23274 = cljs.core.count(c__5525__auto___23271);
var G__23275 = (0);
seq__22591_23213 = G__23272;
chunk__22595_23214 = G__23273;
count__22596_23215 = G__23274;
i__22597_23216 = G__23275;
continue;
} else {
var node_23276 = cljs.core.first(seq__22591_23270__$1);
if(cljs.core.not(node_23276.shadow$old)){
var path_match_23277 = shadow.cljs.devtools.client.browser.match_paths(node_23276.getAttribute("href"),path);
if(cljs.core.truth_(path_match_23277)){
var new_link_23278 = (function (){var G__22787 = node_23276.cloneNode(true);
G__22787.setAttribute("href",[cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_match_23277),"?r=",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand.cljs$core$IFn$_invoke$arity$0())].join(''));

return G__22787;
})();
(node_23276.shadow$old = true);

(new_link_23278.onload = ((function (seq__22591_23213,chunk__22595_23214,count__22596_23215,i__22597_23216,seq__22300,chunk__22302,count__22303,i__22304,new_link_23278,path_match_23277,node_23276,seq__22591_23270__$1,temp__5804__auto___23269,path,map__22299,map__22299__$1,msg,updates,reload_info){
return (function (e){
var seq__22788_23279 = cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(msg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"reload-info","reload-info",1648088086),new cljs.core.Keyword(null,"asset-load","asset-load",-1925902322)], null)));
var chunk__22790_23280 = null;
var count__22791_23281 = (0);
var i__22792_23282 = (0);
while(true){
if((i__22792_23282 < count__22791_23281)){
var map__22796_23283 = chunk__22790_23280.cljs$core$IIndexed$_nth$arity$2(null,i__22792_23282);
var map__22796_23284__$1 = cljs.core.__destructure_map(map__22796_23283);
var task_23285 = map__22796_23284__$1;
var fn_str_23286 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22796_23284__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_23287 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22796_23284__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_23288 = goog.getObjectByName(fn_str_23286,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_23287)].join(''));

(fn_obj_23288.cljs$core$IFn$_invoke$arity$2 ? fn_obj_23288.cljs$core$IFn$_invoke$arity$2(path,new_link_23278) : fn_obj_23288.call(null,path,new_link_23278));


var G__23289 = seq__22788_23279;
var G__23290 = chunk__22790_23280;
var G__23291 = count__22791_23281;
var G__23292 = (i__22792_23282 + (1));
seq__22788_23279 = G__23289;
chunk__22790_23280 = G__23290;
count__22791_23281 = G__23291;
i__22792_23282 = G__23292;
continue;
} else {
var temp__5804__auto___23294__$1 = cljs.core.seq(seq__22788_23279);
if(temp__5804__auto___23294__$1){
var seq__22788_23296__$1 = temp__5804__auto___23294__$1;
if(cljs.core.chunked_seq_QMARK_(seq__22788_23296__$1)){
var c__5525__auto___23297 = cljs.core.chunk_first(seq__22788_23296__$1);
var G__23298 = cljs.core.chunk_rest(seq__22788_23296__$1);
var G__23299 = c__5525__auto___23297;
var G__23300 = cljs.core.count(c__5525__auto___23297);
var G__23301 = (0);
seq__22788_23279 = G__23298;
chunk__22790_23280 = G__23299;
count__22791_23281 = G__23300;
i__22792_23282 = G__23301;
continue;
} else {
var map__22797_23302 = cljs.core.first(seq__22788_23296__$1);
var map__22797_23303__$1 = cljs.core.__destructure_map(map__22797_23302);
var task_23304 = map__22797_23303__$1;
var fn_str_23305 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22797_23303__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_23306 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22797_23303__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_23307 = goog.getObjectByName(fn_str_23305,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_23306)].join(''));

(fn_obj_23307.cljs$core$IFn$_invoke$arity$2 ? fn_obj_23307.cljs$core$IFn$_invoke$arity$2(path,new_link_23278) : fn_obj_23307.call(null,path,new_link_23278));


var G__23308 = cljs.core.next(seq__22788_23296__$1);
var G__23309 = null;
var G__23310 = (0);
var G__23311 = (0);
seq__22788_23279 = G__23308;
chunk__22790_23280 = G__23309;
count__22791_23281 = G__23310;
i__22792_23282 = G__23311;
continue;
}
} else {
}
}
break;
}

return goog.dom.removeNode(node_23276);
});})(seq__22591_23213,chunk__22595_23214,count__22596_23215,i__22597_23216,seq__22300,chunk__22302,count__22303,i__22304,new_link_23278,path_match_23277,node_23276,seq__22591_23270__$1,temp__5804__auto___23269,path,map__22299,map__22299__$1,msg,updates,reload_info))
);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load CSS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([path_match_23277], 0));

goog.dom.insertSiblingAfter(new_link_23278,node_23276);


var G__23312 = cljs.core.next(seq__22591_23270__$1);
var G__23313 = null;
var G__23314 = (0);
var G__23315 = (0);
seq__22591_23213 = G__23312;
chunk__22595_23214 = G__23313;
count__22596_23215 = G__23314;
i__22597_23216 = G__23315;
continue;
} else {
var G__23316 = cljs.core.next(seq__22591_23270__$1);
var G__23317 = null;
var G__23318 = (0);
var G__23319 = (0);
seq__22591_23213 = G__23316;
chunk__22595_23214 = G__23317;
count__22596_23215 = G__23318;
i__22597_23216 = G__23319;
continue;
}
} else {
var G__23320 = cljs.core.next(seq__22591_23270__$1);
var G__23321 = null;
var G__23322 = (0);
var G__23323 = (0);
seq__22591_23213 = G__23320;
chunk__22595_23214 = G__23321;
count__22596_23215 = G__23322;
i__22597_23216 = G__23323;
continue;
}
}
} else {
}
}
break;
}


var G__23324 = seq__22300;
var G__23325 = chunk__22302;
var G__23326 = count__22303;
var G__23327 = (i__22304 + (1));
seq__22300 = G__23324;
chunk__22302 = G__23325;
count__22303 = G__23326;
i__22304 = G__23327;
continue;
} else {
var G__23329 = seq__22300;
var G__23330 = chunk__22302;
var G__23331 = count__22303;
var G__23332 = (i__22304 + (1));
seq__22300 = G__23329;
chunk__22302 = G__23330;
count__22303 = G__23331;
i__22304 = G__23332;
continue;
}
} else {
var temp__5804__auto__ = cljs.core.seq(seq__22300);
if(temp__5804__auto__){
var seq__22300__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__22300__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__22300__$1);
var G__23336 = cljs.core.chunk_rest(seq__22300__$1);
var G__23337 = c__5525__auto__;
var G__23338 = cljs.core.count(c__5525__auto__);
var G__23339 = (0);
seq__22300 = G__23336;
chunk__22302 = G__23337;
count__22303 = G__23338;
i__22304 = G__23339;
continue;
} else {
var path = cljs.core.first(seq__22300__$1);
if(clojure.string.ends_with_QMARK_(path,"css")){
var seq__22801_23341 = cljs.core.seq(cljs.core.array_seq.cljs$core$IFn$_invoke$arity$1(document.querySelectorAll("link[rel=\"stylesheet\"]")));
var chunk__22805_23342 = null;
var count__22806_23343 = (0);
var i__22807_23344 = (0);
while(true){
if((i__22807_23344 < count__22806_23343)){
var node_23345 = chunk__22805_23342.cljs$core$IIndexed$_nth$arity$2(null,i__22807_23344);
if(cljs.core.not(node_23345.shadow$old)){
var path_match_23346 = shadow.cljs.devtools.client.browser.match_paths(node_23345.getAttribute("href"),path);
if(cljs.core.truth_(path_match_23346)){
var new_link_23347 = (function (){var G__22876 = node_23345.cloneNode(true);
G__22876.setAttribute("href",[cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_match_23346),"?r=",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand.cljs$core$IFn$_invoke$arity$0())].join(''));

return G__22876;
})();
(node_23345.shadow$old = true);

(new_link_23347.onload = ((function (seq__22801_23341,chunk__22805_23342,count__22806_23343,i__22807_23344,seq__22300,chunk__22302,count__22303,i__22304,new_link_23347,path_match_23346,node_23345,path,seq__22300__$1,temp__5804__auto__,map__22299,map__22299__$1,msg,updates,reload_info){
return (function (e){
var seq__22877_23349 = cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(msg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"reload-info","reload-info",1648088086),new cljs.core.Keyword(null,"asset-load","asset-load",-1925902322)], null)));
var chunk__22879_23350 = null;
var count__22880_23351 = (0);
var i__22881_23352 = (0);
while(true){
if((i__22881_23352 < count__22880_23351)){
var map__22886_23354 = chunk__22879_23350.cljs$core$IIndexed$_nth$arity$2(null,i__22881_23352);
var map__22886_23355__$1 = cljs.core.__destructure_map(map__22886_23354);
var task_23356 = map__22886_23355__$1;
var fn_str_23357 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22886_23355__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_23358 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22886_23355__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_23361 = goog.getObjectByName(fn_str_23357,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_23358)].join(''));

(fn_obj_23361.cljs$core$IFn$_invoke$arity$2 ? fn_obj_23361.cljs$core$IFn$_invoke$arity$2(path,new_link_23347) : fn_obj_23361.call(null,path,new_link_23347));


var G__23362 = seq__22877_23349;
var G__23363 = chunk__22879_23350;
var G__23364 = count__22880_23351;
var G__23365 = (i__22881_23352 + (1));
seq__22877_23349 = G__23362;
chunk__22879_23350 = G__23363;
count__22880_23351 = G__23364;
i__22881_23352 = G__23365;
continue;
} else {
var temp__5804__auto___23366__$1 = cljs.core.seq(seq__22877_23349);
if(temp__5804__auto___23366__$1){
var seq__22877_23367__$1 = temp__5804__auto___23366__$1;
if(cljs.core.chunked_seq_QMARK_(seq__22877_23367__$1)){
var c__5525__auto___23368 = cljs.core.chunk_first(seq__22877_23367__$1);
var G__23369 = cljs.core.chunk_rest(seq__22877_23367__$1);
var G__23370 = c__5525__auto___23368;
var G__23371 = cljs.core.count(c__5525__auto___23368);
var G__23372 = (0);
seq__22877_23349 = G__23369;
chunk__22879_23350 = G__23370;
count__22880_23351 = G__23371;
i__22881_23352 = G__23372;
continue;
} else {
var map__22892_23373 = cljs.core.first(seq__22877_23367__$1);
var map__22892_23374__$1 = cljs.core.__destructure_map(map__22892_23373);
var task_23375 = map__22892_23374__$1;
var fn_str_23376 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22892_23374__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_23377 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22892_23374__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_23378 = goog.getObjectByName(fn_str_23376,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_23377)].join(''));

(fn_obj_23378.cljs$core$IFn$_invoke$arity$2 ? fn_obj_23378.cljs$core$IFn$_invoke$arity$2(path,new_link_23347) : fn_obj_23378.call(null,path,new_link_23347));


var G__23379 = cljs.core.next(seq__22877_23367__$1);
var G__23380 = null;
var G__23381 = (0);
var G__23382 = (0);
seq__22877_23349 = G__23379;
chunk__22879_23350 = G__23380;
count__22880_23351 = G__23381;
i__22881_23352 = G__23382;
continue;
}
} else {
}
}
break;
}

return goog.dom.removeNode(node_23345);
});})(seq__22801_23341,chunk__22805_23342,count__22806_23343,i__22807_23344,seq__22300,chunk__22302,count__22303,i__22304,new_link_23347,path_match_23346,node_23345,path,seq__22300__$1,temp__5804__auto__,map__22299,map__22299__$1,msg,updates,reload_info))
);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load CSS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([path_match_23346], 0));

goog.dom.insertSiblingAfter(new_link_23347,node_23345);


var G__23383 = seq__22801_23341;
var G__23384 = chunk__22805_23342;
var G__23385 = count__22806_23343;
var G__23386 = (i__22807_23344 + (1));
seq__22801_23341 = G__23383;
chunk__22805_23342 = G__23384;
count__22806_23343 = G__23385;
i__22807_23344 = G__23386;
continue;
} else {
var G__23387 = seq__22801_23341;
var G__23388 = chunk__22805_23342;
var G__23389 = count__22806_23343;
var G__23390 = (i__22807_23344 + (1));
seq__22801_23341 = G__23387;
chunk__22805_23342 = G__23388;
count__22806_23343 = G__23389;
i__22807_23344 = G__23390;
continue;
}
} else {
var G__23391 = seq__22801_23341;
var G__23392 = chunk__22805_23342;
var G__23393 = count__22806_23343;
var G__23394 = (i__22807_23344 + (1));
seq__22801_23341 = G__23391;
chunk__22805_23342 = G__23392;
count__22806_23343 = G__23393;
i__22807_23344 = G__23394;
continue;
}
} else {
var temp__5804__auto___23395__$1 = cljs.core.seq(seq__22801_23341);
if(temp__5804__auto___23395__$1){
var seq__22801_23396__$1 = temp__5804__auto___23395__$1;
if(cljs.core.chunked_seq_QMARK_(seq__22801_23396__$1)){
var c__5525__auto___23397 = cljs.core.chunk_first(seq__22801_23396__$1);
var G__23398 = cljs.core.chunk_rest(seq__22801_23396__$1);
var G__23399 = c__5525__auto___23397;
var G__23400 = cljs.core.count(c__5525__auto___23397);
var G__23401 = (0);
seq__22801_23341 = G__23398;
chunk__22805_23342 = G__23399;
count__22806_23343 = G__23400;
i__22807_23344 = G__23401;
continue;
} else {
var node_23402 = cljs.core.first(seq__22801_23396__$1);
if(cljs.core.not(node_23402.shadow$old)){
var path_match_23403 = shadow.cljs.devtools.client.browser.match_paths(node_23402.getAttribute("href"),path);
if(cljs.core.truth_(path_match_23403)){
var new_link_23404 = (function (){var G__22905 = node_23402.cloneNode(true);
G__22905.setAttribute("href",[cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_match_23403),"?r=",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand.cljs$core$IFn$_invoke$arity$0())].join(''));

return G__22905;
})();
(node_23402.shadow$old = true);

(new_link_23404.onload = ((function (seq__22801_23341,chunk__22805_23342,count__22806_23343,i__22807_23344,seq__22300,chunk__22302,count__22303,i__22304,new_link_23404,path_match_23403,node_23402,seq__22801_23396__$1,temp__5804__auto___23395__$1,path,seq__22300__$1,temp__5804__auto__,map__22299,map__22299__$1,msg,updates,reload_info){
return (function (e){
var seq__22909_23406 = cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(msg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"reload-info","reload-info",1648088086),new cljs.core.Keyword(null,"asset-load","asset-load",-1925902322)], null)));
var chunk__22911_23407 = null;
var count__22912_23408 = (0);
var i__22913_23409 = (0);
while(true){
if((i__22913_23409 < count__22912_23408)){
var map__22938_23412 = chunk__22911_23407.cljs$core$IIndexed$_nth$arity$2(null,i__22913_23409);
var map__22938_23413__$1 = cljs.core.__destructure_map(map__22938_23412);
var task_23414 = map__22938_23413__$1;
var fn_str_23415 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22938_23413__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_23416 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22938_23413__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_23417 = goog.getObjectByName(fn_str_23415,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_23416)].join(''));

(fn_obj_23417.cljs$core$IFn$_invoke$arity$2 ? fn_obj_23417.cljs$core$IFn$_invoke$arity$2(path,new_link_23404) : fn_obj_23417.call(null,path,new_link_23404));


var G__23418 = seq__22909_23406;
var G__23419 = chunk__22911_23407;
var G__23420 = count__22912_23408;
var G__23421 = (i__22913_23409 + (1));
seq__22909_23406 = G__23418;
chunk__22911_23407 = G__23419;
count__22912_23408 = G__23420;
i__22913_23409 = G__23421;
continue;
} else {
var temp__5804__auto___23422__$2 = cljs.core.seq(seq__22909_23406);
if(temp__5804__auto___23422__$2){
var seq__22909_23423__$1 = temp__5804__auto___23422__$2;
if(cljs.core.chunked_seq_QMARK_(seq__22909_23423__$1)){
var c__5525__auto___23424 = cljs.core.chunk_first(seq__22909_23423__$1);
var G__23426 = cljs.core.chunk_rest(seq__22909_23423__$1);
var G__23427 = c__5525__auto___23424;
var G__23428 = cljs.core.count(c__5525__auto___23424);
var G__23429 = (0);
seq__22909_23406 = G__23426;
chunk__22911_23407 = G__23427;
count__22912_23408 = G__23428;
i__22913_23409 = G__23429;
continue;
} else {
var map__22945_23430 = cljs.core.first(seq__22909_23423__$1);
var map__22945_23431__$1 = cljs.core.__destructure_map(map__22945_23430);
var task_23432 = map__22945_23431__$1;
var fn_str_23433 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22945_23431__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_23434 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22945_23431__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_23435 = goog.getObjectByName(fn_str_23433,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_23434)].join(''));

(fn_obj_23435.cljs$core$IFn$_invoke$arity$2 ? fn_obj_23435.cljs$core$IFn$_invoke$arity$2(path,new_link_23404) : fn_obj_23435.call(null,path,new_link_23404));


var G__23436 = cljs.core.next(seq__22909_23423__$1);
var G__23437 = null;
var G__23438 = (0);
var G__23439 = (0);
seq__22909_23406 = G__23436;
chunk__22911_23407 = G__23437;
count__22912_23408 = G__23438;
i__22913_23409 = G__23439;
continue;
}
} else {
}
}
break;
}

return goog.dom.removeNode(node_23402);
});})(seq__22801_23341,chunk__22805_23342,count__22806_23343,i__22807_23344,seq__22300,chunk__22302,count__22303,i__22304,new_link_23404,path_match_23403,node_23402,seq__22801_23396__$1,temp__5804__auto___23395__$1,path,seq__22300__$1,temp__5804__auto__,map__22299,map__22299__$1,msg,updates,reload_info))
);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load CSS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([path_match_23403], 0));

goog.dom.insertSiblingAfter(new_link_23404,node_23402);


var G__23441 = cljs.core.next(seq__22801_23396__$1);
var G__23442 = null;
var G__23443 = (0);
var G__23444 = (0);
seq__22801_23341 = G__23441;
chunk__22805_23342 = G__23442;
count__22806_23343 = G__23443;
i__22807_23344 = G__23444;
continue;
} else {
var G__23445 = cljs.core.next(seq__22801_23396__$1);
var G__23446 = null;
var G__23447 = (0);
var G__23448 = (0);
seq__22801_23341 = G__23445;
chunk__22805_23342 = G__23446;
count__22806_23343 = G__23447;
i__22807_23344 = G__23448;
continue;
}
} else {
var G__23449 = cljs.core.next(seq__22801_23396__$1);
var G__23450 = null;
var G__23451 = (0);
var G__23452 = (0);
seq__22801_23341 = G__23449;
chunk__22805_23342 = G__23450;
count__22806_23343 = G__23451;
i__22807_23344 = G__23452;
continue;
}
}
} else {
}
}
break;
}


var G__23454 = cljs.core.next(seq__22300__$1);
var G__23455 = null;
var G__23456 = (0);
var G__23457 = (0);
seq__22300 = G__23454;
chunk__22302 = G__23455;
count__22303 = G__23456;
i__22304 = G__23457;
continue;
} else {
var G__23458 = cljs.core.next(seq__22300__$1);
var G__23459 = null;
var G__23460 = (0);
var G__23461 = (0);
seq__22300 = G__23458;
chunk__22302 = G__23459;
count__22303 = G__23460;
i__22304 = G__23461;
continue;
}
}
} else {
return null;
}
}
break;
}
});
shadow.cljs.devtools.client.browser.global_eval = (function shadow$cljs$devtools$client$browser$global_eval(js){
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2("undefined",typeof(module))){
return eval(js);
} else {
return (0,eval)(js);;
}
});
shadow.cljs.devtools.client.browser.runtime_info = (((typeof SHADOW_CONFIG !== 'undefined'))?shadow.json.to_clj.cljs$core$IFn$_invoke$arity$1(SHADOW_CONFIG):null);
shadow.cljs.devtools.client.browser.client_info = cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([shadow.cljs.devtools.client.browser.runtime_info,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"host","host",-1558485167),(cljs.core.truth_(goog.global.document)?new cljs.core.Keyword(null,"browser","browser",828191719):new cljs.core.Keyword(null,"browser-worker","browser-worker",1638998282)),new cljs.core.Keyword(null,"user-agent","user-agent",1220426212),[(cljs.core.truth_(goog.userAgent.OPERA)?"Opera":(cljs.core.truth_(goog.userAgent.product.CHROME)?"Chrome":(cljs.core.truth_(goog.userAgent.IE)?"MSIE":(cljs.core.truth_(goog.userAgent.EDGE)?"Edge":(cljs.core.truth_(goog.userAgent.GECKO)?"Firefox":(cljs.core.truth_(goog.userAgent.SAFARI)?"Safari":(cljs.core.truth_(goog.userAgent.WEBKIT)?"Webkit":null)))))))," ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(goog.userAgent.VERSION)," [",cljs.core.str.cljs$core$IFn$_invoke$arity$1(goog.userAgent.PLATFORM),"]"].join(''),new cljs.core.Keyword(null,"dom","dom",-1236537922),(!((goog.global.document == null)))], null)], 0));
if((typeof shadow !== 'undefined') && (typeof shadow.cljs !== 'undefined') && (typeof shadow.cljs.devtools !== 'undefined') && (typeof shadow.cljs.devtools.client !== 'undefined') && (typeof shadow.cljs.devtools.client.browser !== 'undefined') && (typeof shadow.cljs.devtools.client.browser.ws_was_welcome_ref !== 'undefined')){
} else {
shadow.cljs.devtools.client.browser.ws_was_welcome_ref = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(false);
}
if(((shadow.cljs.devtools.client.env.enabled) && ((shadow.cljs.devtools.client.env.worker_client_id > (0))))){
(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$remote$runtime$api$IEvalJS$ = cljs.core.PROTOCOL_SENTINEL);

(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$remote$runtime$api$IEvalJS$_js_eval$arity$4 = (function (this$,code,success,fail){
var this$__$1 = this;
try{var G__22992 = shadow.cljs.devtools.client.browser.global_eval(code);
return (success.cljs$core$IFn$_invoke$arity$1 ? success.cljs$core$IFn$_invoke$arity$1(G__22992) : success.call(null,G__22992));
}catch (e22990){var e = e22990;
return (fail.cljs$core$IFn$_invoke$arity$1 ? fail.cljs$core$IFn$_invoke$arity$1(e) : fail.call(null,e));
}}));

(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$cljs$devtools$client$shared$IHostSpecific$ = cljs.core.PROTOCOL_SENTINEL);

(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$cljs$devtools$client$shared$IHostSpecific$do_invoke$arity$5 = (function (this$,ns,p__22994,success,fail){
var map__22995 = p__22994;
var map__22995__$1 = cljs.core.__destructure_map(map__22995);
var js = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22995__$1,new cljs.core.Keyword(null,"js","js",1768080579));
var this$__$1 = this;
try{var G__22997 = shadow.cljs.devtools.client.browser.global_eval(js);
return (success.cljs$core$IFn$_invoke$arity$1 ? success.cljs$core$IFn$_invoke$arity$1(G__22997) : success.call(null,G__22997));
}catch (e22996){var e = e22996;
return (fail.cljs$core$IFn$_invoke$arity$1 ? fail.cljs$core$IFn$_invoke$arity$1(e) : fail.call(null,e));
}}));

(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$cljs$devtools$client$shared$IHostSpecific$do_repl_init$arity$4 = (function (runtime,p__23000,done,error){
var map__23001 = p__23000;
var map__23001__$1 = cljs.core.__destructure_map(map__23001);
var repl_sources = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23001__$1,new cljs.core.Keyword(null,"repl-sources","repl-sources",723867535));
var runtime__$1 = this;
return shadow.cljs.devtools.client.shared.load_sources(runtime__$1,cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentVector.EMPTY,cljs.core.remove.cljs$core$IFn$_invoke$arity$2(shadow.cljs.devtools.client.env.src_is_loaded_QMARK_,repl_sources)),(function (sources){
shadow.cljs.devtools.client.browser.do_js_load(sources);

return (done.cljs$core$IFn$_invoke$arity$0 ? done.cljs$core$IFn$_invoke$arity$0() : done.call(null));
}));
}));

(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$cljs$devtools$client$shared$IHostSpecific$do_repl_require$arity$4 = (function (runtime,p__23020,done,error){
var map__23021 = p__23020;
var map__23021__$1 = cljs.core.__destructure_map(map__23021);
var msg = map__23021__$1;
var sources = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23021__$1,new cljs.core.Keyword(null,"sources","sources",-321166424));
var reload_namespaces = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23021__$1,new cljs.core.Keyword(null,"reload-namespaces","reload-namespaces",250210134));
var js_requires = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23021__$1,new cljs.core.Keyword(null,"js-requires","js-requires",-1311472051));
var runtime__$1 = this;
var sources_to_load = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentVector.EMPTY,cljs.core.remove.cljs$core$IFn$_invoke$arity$2((function (p__23030){
var map__23032 = p__23030;
var map__23032__$1 = cljs.core.__destructure_map(map__23032);
var src = map__23032__$1;
var provides = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23032__$1,new cljs.core.Keyword(null,"provides","provides",-1634397992));
var and__5000__auto__ = shadow.cljs.devtools.client.env.src_is_loaded_QMARK_(src);
if(cljs.core.truth_(and__5000__auto__)){
return cljs.core.not(cljs.core.some(reload_namespaces,provides));
} else {
return and__5000__auto__;
}
}),sources));
if(cljs.core.not(cljs.core.seq(sources_to_load))){
var G__23038 = cljs.core.PersistentVector.EMPTY;
return (done.cljs$core$IFn$_invoke$arity$1 ? done.cljs$core$IFn$_invoke$arity$1(G__23038) : done.call(null,G__23038));
} else {
return shadow.remote.runtime.shared.call.cljs$core$IFn$_invoke$arity$3(runtime__$1,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"cljs-load-sources","cljs-load-sources",-1458295962),new cljs.core.Keyword(null,"to","to",192099007),shadow.cljs.devtools.client.env.worker_client_id,new cljs.core.Keyword(null,"sources","sources",-321166424),cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentVector.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"resource-id","resource-id",-1308422582)),sources_to_load)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"cljs-sources","cljs-sources",31121610),(function (p__23047){
var map__23050 = p__23047;
var map__23050__$1 = cljs.core.__destructure_map(map__23050);
var msg__$1 = map__23050__$1;
var sources__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23050__$1,new cljs.core.Keyword(null,"sources","sources",-321166424));
try{shadow.cljs.devtools.client.browser.do_js_load(sources__$1);

if(cljs.core.seq(js_requires)){
shadow.cljs.devtools.client.browser.do_js_requires(js_requires);
} else {
}

return (done.cljs$core$IFn$_invoke$arity$1 ? done.cljs$core$IFn$_invoke$arity$1(sources_to_load) : done.call(null,sources_to_load));
}catch (e23055){var ex = e23055;
return (error.cljs$core$IFn$_invoke$arity$1 ? error.cljs$core$IFn$_invoke$arity$1(ex) : error.call(null,ex));
}})], null));
}
}));

shadow.cljs.devtools.client.shared.add_plugin_BANG_(new cljs.core.Keyword("shadow.cljs.devtools.client.browser","client","shadow.cljs.devtools.client.browser/client",-1461019282),cljs.core.PersistentHashSet.EMPTY,(function (p__23056){
var map__23057 = p__23056;
var map__23057__$1 = cljs.core.__destructure_map(map__23057);
var env = map__23057__$1;
var runtime = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23057__$1,new cljs.core.Keyword(null,"runtime","runtime",-1331573996));
var svc = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"runtime","runtime",-1331573996),runtime], null);
shadow.remote.runtime.api.add_extension(runtime,new cljs.core.Keyword("shadow.cljs.devtools.client.browser","client","shadow.cljs.devtools.client.browser/client",-1461019282),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"on-welcome","on-welcome",1895317125),(function (){
cljs.core.reset_BANG_(shadow.cljs.devtools.client.browser.ws_was_welcome_ref,true);

shadow.cljs.devtools.client.hud.connection_error_clear_BANG_();

shadow.cljs.devtools.client.env.patch_goog_BANG_();

return shadow.cljs.devtools.client.browser.devtools_msg(["#",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"client-id","client-id",-464622140).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(new cljs.core.Keyword(null,"state-ref","state-ref",2127874952).cljs$core$IFn$_invoke$arity$1(runtime))))," ready!"].join(''));
}),new cljs.core.Keyword(null,"on-disconnect","on-disconnect",-809021814),(function (e){
if(cljs.core.truth_(cljs.core.deref(shadow.cljs.devtools.client.browser.ws_was_welcome_ref))){
shadow.cljs.devtools.client.hud.connection_error("The Websocket connection was closed!");

return cljs.core.reset_BANG_(shadow.cljs.devtools.client.browser.ws_was_welcome_ref,false);
} else {
return null;
}
}),new cljs.core.Keyword(null,"on-reconnect","on-reconnect",1239988702),(function (e){
return shadow.cljs.devtools.client.hud.connection_error("Reconnecting ...");
}),new cljs.core.Keyword(null,"ops","ops",1237330063),new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword(null,"access-denied","access-denied",959449406),(function (msg){
cljs.core.reset_BANG_(shadow.cljs.devtools.client.browser.ws_was_welcome_ref,false);

return shadow.cljs.devtools.client.hud.connection_error(["Stale Output! Your loaded JS was not produced by the running shadow-cljs instance."," Is the watch for this build running?"].join(''));
}),new cljs.core.Keyword(null,"cljs-asset-update","cljs-asset-update",1224093028),(function (msg){
return shadow.cljs.devtools.client.browser.handle_asset_update(msg);
}),new cljs.core.Keyword(null,"cljs-build-configure","cljs-build-configure",-2089891268),(function (msg){
return null;
}),new cljs.core.Keyword(null,"cljs-build-start","cljs-build-start",-725781241),(function (msg){
shadow.cljs.devtools.client.hud.hud_hide();

shadow.cljs.devtools.client.hud.load_start();

return shadow.cljs.devtools.client.env.run_custom_notify_BANG_(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(msg,new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"build-start","build-start",-959649480)));
}),new cljs.core.Keyword(null,"cljs-build-complete","cljs-build-complete",273626153),(function (msg){
var msg__$1 = shadow.cljs.devtools.client.env.add_warnings_to_info(msg);
shadow.cljs.devtools.client.hud.connection_error_clear_BANG_();

shadow.cljs.devtools.client.hud.hud_warnings(msg__$1);

shadow.cljs.devtools.client.browser.handle_build_complete(runtime,msg__$1);

return shadow.cljs.devtools.client.env.run_custom_notify_BANG_(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(msg__$1,new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"build-complete","build-complete",-501868472)));
}),new cljs.core.Keyword(null,"cljs-build-failure","cljs-build-failure",1718154990),(function (msg){
shadow.cljs.devtools.client.hud.load_end();

shadow.cljs.devtools.client.hud.hud_error(msg);

return shadow.cljs.devtools.client.env.run_custom_notify_BANG_(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(msg,new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"build-failure","build-failure",-2107487466)));
}),new cljs.core.Keyword("shadow.cljs.devtools.client.env","worker-notify","shadow.cljs.devtools.client.env/worker-notify",-1456820670),(function (p__23113){
var map__23114 = p__23113;
var map__23114__$1 = cljs.core.__destructure_map(map__23114);
var event_op = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23114__$1,new cljs.core.Keyword(null,"event-op","event-op",200358057));
var client_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23114__$1,new cljs.core.Keyword(null,"client-id","client-id",-464622140));
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"client-disconnect","client-disconnect",640227957),event_op)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(client_id,shadow.cljs.devtools.client.env.worker_client_id)))){
shadow.cljs.devtools.client.hud.connection_error_clear_BANG_();

return shadow.cljs.devtools.client.hud.connection_error("The watch for this build was stopped!");
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"client-connect","client-connect",-1113973888),event_op)){
shadow.cljs.devtools.client.hud.connection_error_clear_BANG_();

return shadow.cljs.devtools.client.hud.connection_error("The watch for this build was restarted. Reload required!");
} else {
return null;
}
}
})], null)], null));

return svc;
}),(function (p__23123){
var map__23124 = p__23123;
var map__23124__$1 = cljs.core.__destructure_map(map__23124);
var svc = map__23124__$1;
var runtime = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23124__$1,new cljs.core.Keyword(null,"runtime","runtime",-1331573996));
return shadow.remote.runtime.api.del_extension(runtime,new cljs.core.Keyword("shadow.cljs.devtools.client.browser","client","shadow.cljs.devtools.client.browser/client",-1461019282));
}));

shadow.cljs.devtools.client.shared.init_runtime_BANG_(shadow.cljs.devtools.client.browser.client_info,shadow.cljs.devtools.client.websocket.start,shadow.cljs.devtools.client.websocket.send,shadow.cljs.devtools.client.websocket.stop);
} else {
}

//# sourceMappingURL=shadow.cljs.devtools.client.browser.js.map
