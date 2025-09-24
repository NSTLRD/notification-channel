goog.provide('cljs.repl');
cljs.repl.print_doc = (function cljs$repl$print_doc(p__18776){
var map__18778 = p__18776;
var map__18778__$1 = cljs.core.__destructure_map(map__18778);
var m = map__18778__$1;
var n = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18778__$1,new cljs.core.Keyword(null,"ns","ns",441598760));
var nm = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18778__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["-------------------------"], 0));

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(function (){var or__5002__auto__ = new cljs.core.Keyword(null,"spec","spec",347520401).cljs$core$IFn$_invoke$arity$1(m);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return [(function (){var temp__5804__auto__ = new cljs.core.Keyword(null,"ns","ns",441598760).cljs$core$IFn$_invoke$arity$1(m);
if(cljs.core.truth_(temp__5804__auto__)){
var ns = temp__5804__auto__;
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1(ns),"/"].join('');
} else {
return null;
}
})(),cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(m))].join('');
}
})()], 0));

if(cljs.core.truth_(new cljs.core.Keyword(null,"protocol","protocol",652470118).cljs$core$IFn$_invoke$arity$1(m))){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Protocol"], 0));
} else {
}

if(cljs.core.truth_(new cljs.core.Keyword(null,"forms","forms",2045992350).cljs$core$IFn$_invoke$arity$1(m))){
var seq__18785_19255 = cljs.core.seq(new cljs.core.Keyword(null,"forms","forms",2045992350).cljs$core$IFn$_invoke$arity$1(m));
var chunk__18786_19256 = null;
var count__18787_19257 = (0);
var i__18788_19258 = (0);
while(true){
if((i__18788_19258 < count__18787_19257)){
var f_19259 = chunk__18786_19256.cljs$core$IIndexed$_nth$arity$2(null,i__18788_19258);
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["  ",f_19259], 0));


var G__19263 = seq__18785_19255;
var G__19264 = chunk__18786_19256;
var G__19265 = count__18787_19257;
var G__19266 = (i__18788_19258 + (1));
seq__18785_19255 = G__19263;
chunk__18786_19256 = G__19264;
count__18787_19257 = G__19265;
i__18788_19258 = G__19266;
continue;
} else {
var temp__5804__auto___19267 = cljs.core.seq(seq__18785_19255);
if(temp__5804__auto___19267){
var seq__18785_19268__$1 = temp__5804__auto___19267;
if(cljs.core.chunked_seq_QMARK_(seq__18785_19268__$1)){
var c__5525__auto___19269 = cljs.core.chunk_first(seq__18785_19268__$1);
var G__19270 = cljs.core.chunk_rest(seq__18785_19268__$1);
var G__19271 = c__5525__auto___19269;
var G__19272 = cljs.core.count(c__5525__auto___19269);
var G__19273 = (0);
seq__18785_19255 = G__19270;
chunk__18786_19256 = G__19271;
count__18787_19257 = G__19272;
i__18788_19258 = G__19273;
continue;
} else {
var f_19274 = cljs.core.first(seq__18785_19268__$1);
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["  ",f_19274], 0));


var G__19276 = cljs.core.next(seq__18785_19268__$1);
var G__19277 = null;
var G__19278 = (0);
var G__19279 = (0);
seq__18785_19255 = G__19276;
chunk__18786_19256 = G__19277;
count__18787_19257 = G__19278;
i__18788_19258 = G__19279;
continue;
}
} else {
}
}
break;
}
} else {
if(cljs.core.truth_(new cljs.core.Keyword(null,"arglists","arglists",1661989754).cljs$core$IFn$_invoke$arity$1(m))){
var arglists_19280 = new cljs.core.Keyword(null,"arglists","arglists",1661989754).cljs$core$IFn$_invoke$arity$1(m);
if(cljs.core.truth_((function (){var or__5002__auto__ = new cljs.core.Keyword(null,"macro","macro",-867863404).cljs$core$IFn$_invoke$arity$1(m);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return new cljs.core.Keyword(null,"repl-special-function","repl-special-function",1262603725).cljs$core$IFn$_invoke$arity$1(m);
}
})())){
cljs.core.prn.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([arglists_19280], 0));
} else {
cljs.core.prn.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"quote","quote",1377916282,null),cljs.core.first(arglists_19280)))?cljs.core.second(arglists_19280):arglists_19280)], 0));
}
} else {
}
}

if(cljs.core.truth_(new cljs.core.Keyword(null,"special-form","special-form",-1326536374).cljs$core$IFn$_invoke$arity$1(m))){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Special Form"], 0));

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",new cljs.core.Keyword(null,"doc","doc",1913296891).cljs$core$IFn$_invoke$arity$1(m)], 0));

if(cljs.core.contains_QMARK_(m,new cljs.core.Keyword(null,"url","url",276297046))){
if(cljs.core.truth_(new cljs.core.Keyword(null,"url","url",276297046).cljs$core$IFn$_invoke$arity$1(m))){
return cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([["\n  Please see http://clojure.org/",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"url","url",276297046).cljs$core$IFn$_invoke$arity$1(m))].join('')], 0));
} else {
return null;
}
} else {
return cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([["\n  Please see http://clojure.org/special_forms#",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(m))].join('')], 0));
}
} else {
if(cljs.core.truth_(new cljs.core.Keyword(null,"macro","macro",-867863404).cljs$core$IFn$_invoke$arity$1(m))){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Macro"], 0));
} else {
}

if(cljs.core.truth_(new cljs.core.Keyword(null,"spec","spec",347520401).cljs$core$IFn$_invoke$arity$1(m))){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Spec"], 0));
} else {
}

if(cljs.core.truth_(new cljs.core.Keyword(null,"repl-special-function","repl-special-function",1262603725).cljs$core$IFn$_invoke$arity$1(m))){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["REPL Special Function"], 0));
} else {
}

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",new cljs.core.Keyword(null,"doc","doc",1913296891).cljs$core$IFn$_invoke$arity$1(m)], 0));

if(cljs.core.truth_(new cljs.core.Keyword(null,"protocol","protocol",652470118).cljs$core$IFn$_invoke$arity$1(m))){
var seq__18833_19282 = cljs.core.seq(new cljs.core.Keyword(null,"methods","methods",453930866).cljs$core$IFn$_invoke$arity$1(m));
var chunk__18834_19283 = null;
var count__18835_19284 = (0);
var i__18836_19285 = (0);
while(true){
if((i__18836_19285 < count__18835_19284)){
var vec__18870_19286 = chunk__18834_19283.cljs$core$IIndexed$_nth$arity$2(null,i__18836_19285);
var name_19287 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__18870_19286,(0),null);
var map__18873_19288 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__18870_19286,(1),null);
var map__18873_19289__$1 = cljs.core.__destructure_map(map__18873_19288);
var doc_19290 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18873_19289__$1,new cljs.core.Keyword(null,"doc","doc",1913296891));
var arglists_19291 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18873_19289__$1,new cljs.core.Keyword(null,"arglists","arglists",1661989754));
cljs.core.println();

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",name_19287], 0));

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",arglists_19291], 0));

if(cljs.core.truth_(doc_19290)){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",doc_19290], 0));
} else {
}


var G__19292 = seq__18833_19282;
var G__19293 = chunk__18834_19283;
var G__19294 = count__18835_19284;
var G__19295 = (i__18836_19285 + (1));
seq__18833_19282 = G__19292;
chunk__18834_19283 = G__19293;
count__18835_19284 = G__19294;
i__18836_19285 = G__19295;
continue;
} else {
var temp__5804__auto___19296 = cljs.core.seq(seq__18833_19282);
if(temp__5804__auto___19296){
var seq__18833_19297__$1 = temp__5804__auto___19296;
if(cljs.core.chunked_seq_QMARK_(seq__18833_19297__$1)){
var c__5525__auto___19300 = cljs.core.chunk_first(seq__18833_19297__$1);
var G__19301 = cljs.core.chunk_rest(seq__18833_19297__$1);
var G__19302 = c__5525__auto___19300;
var G__19303 = cljs.core.count(c__5525__auto___19300);
var G__19304 = (0);
seq__18833_19282 = G__19301;
chunk__18834_19283 = G__19302;
count__18835_19284 = G__19303;
i__18836_19285 = G__19304;
continue;
} else {
var vec__18886_19305 = cljs.core.first(seq__18833_19297__$1);
var name_19306 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__18886_19305,(0),null);
var map__18889_19307 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__18886_19305,(1),null);
var map__18889_19308__$1 = cljs.core.__destructure_map(map__18889_19307);
var doc_19309 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18889_19308__$1,new cljs.core.Keyword(null,"doc","doc",1913296891));
var arglists_19310 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18889_19308__$1,new cljs.core.Keyword(null,"arglists","arglists",1661989754));
cljs.core.println();

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",name_19306], 0));

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",arglists_19310], 0));

if(cljs.core.truth_(doc_19309)){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",doc_19309], 0));
} else {
}


var G__19312 = cljs.core.next(seq__18833_19297__$1);
var G__19313 = null;
var G__19314 = (0);
var G__19315 = (0);
seq__18833_19282 = G__19312;
chunk__18834_19283 = G__19313;
count__18835_19284 = G__19314;
i__18836_19285 = G__19315;
continue;
}
} else {
}
}
break;
}
} else {
}

if(cljs.core.truth_(n)){
var temp__5804__auto__ = cljs.spec.alpha.get_spec(cljs.core.symbol.cljs$core$IFn$_invoke$arity$2(cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.ns_name(n)),cljs.core.name(nm)));
if(cljs.core.truth_(temp__5804__auto__)){
var fnspec = temp__5804__auto__;
cljs.core.print.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Spec"], 0));

var seq__18892 = cljs.core.seq(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"args","args",1315556576),new cljs.core.Keyword(null,"ret","ret",-468222814),new cljs.core.Keyword(null,"fn","fn",-1175266204)], null));
var chunk__18893 = null;
var count__18894 = (0);
var i__18895 = (0);
while(true){
if((i__18895 < count__18894)){
var role = chunk__18893.cljs$core$IIndexed$_nth$arity$2(null,i__18895);
var temp__5804__auto___19317__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(fnspec,role);
if(cljs.core.truth_(temp__5804__auto___19317__$1)){
var spec_19318 = temp__5804__auto___19317__$1;
cljs.core.print.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([["\n ",cljs.core.name(role),":"].join(''),cljs.spec.alpha.describe(spec_19318)], 0));
} else {
}


var G__19319 = seq__18892;
var G__19320 = chunk__18893;
var G__19321 = count__18894;
var G__19322 = (i__18895 + (1));
seq__18892 = G__19319;
chunk__18893 = G__19320;
count__18894 = G__19321;
i__18895 = G__19322;
continue;
} else {
var temp__5804__auto____$1 = cljs.core.seq(seq__18892);
if(temp__5804__auto____$1){
var seq__18892__$1 = temp__5804__auto____$1;
if(cljs.core.chunked_seq_QMARK_(seq__18892__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__18892__$1);
var G__19325 = cljs.core.chunk_rest(seq__18892__$1);
var G__19326 = c__5525__auto__;
var G__19327 = cljs.core.count(c__5525__auto__);
var G__19328 = (0);
seq__18892 = G__19325;
chunk__18893 = G__19326;
count__18894 = G__19327;
i__18895 = G__19328;
continue;
} else {
var role = cljs.core.first(seq__18892__$1);
var temp__5804__auto___19329__$2 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(fnspec,role);
if(cljs.core.truth_(temp__5804__auto___19329__$2)){
var spec_19330 = temp__5804__auto___19329__$2;
cljs.core.print.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([["\n ",cljs.core.name(role),":"].join(''),cljs.spec.alpha.describe(spec_19330)], 0));
} else {
}


var G__19331 = cljs.core.next(seq__18892__$1);
var G__19332 = null;
var G__19333 = (0);
var G__19334 = (0);
seq__18892 = G__19331;
chunk__18893 = G__19332;
count__18894 = G__19333;
i__18895 = G__19334;
continue;
}
} else {
return null;
}
}
break;
}
} else {
return null;
}
} else {
return null;
}
}
});
/**
 * Constructs a data representation for a Error with keys:
 *  :cause - root cause message
 *  :phase - error phase
 *  :via - cause chain, with cause keys:
 *           :type - exception class symbol
 *           :message - exception message
 *           :data - ex-data
 *           :at - top stack element
 *  :trace - root cause stack elements
 */
cljs.repl.Error__GT_map = (function cljs$repl$Error__GT_map(o){
return cljs.core.Throwable__GT_map(o);
});
/**
 * Returns an analysis of the phase, error, cause, and location of an error that occurred
 *   based on Throwable data, as returned by Throwable->map. All attributes other than phase
 *   are optional:
 *  :clojure.error/phase - keyword phase indicator, one of:
 *    :read-source :compile-syntax-check :compilation :macro-syntax-check :macroexpansion
 *    :execution :read-eval-result :print-eval-result
 *  :clojure.error/source - file name (no path)
 *  :clojure.error/line - integer line number
 *  :clojure.error/column - integer column number
 *  :clojure.error/symbol - symbol being expanded/compiled/invoked
 *  :clojure.error/class - cause exception class symbol
 *  :clojure.error/cause - cause exception message
 *  :clojure.error/spec - explain-data for spec error
 */
cljs.repl.ex_triage = (function cljs$repl$ex_triage(datafied_throwable){
var map__18999 = datafied_throwable;
var map__18999__$1 = cljs.core.__destructure_map(map__18999);
var via = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18999__$1,new cljs.core.Keyword(null,"via","via",-1904457336));
var trace = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18999__$1,new cljs.core.Keyword(null,"trace","trace",-1082747415));
var phase = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__18999__$1,new cljs.core.Keyword(null,"phase","phase",575722892),new cljs.core.Keyword(null,"execution","execution",253283524));
var map__19000 = cljs.core.last(via);
var map__19000__$1 = cljs.core.__destructure_map(map__19000);
var type = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__19000__$1,new cljs.core.Keyword(null,"type","type",1174270348));
var message = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__19000__$1,new cljs.core.Keyword(null,"message","message",-406056002));
var data = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__19000__$1,new cljs.core.Keyword(null,"data","data",-232669377));
var map__19001 = data;
var map__19001__$1 = cljs.core.__destructure_map(map__19001);
var problems = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__19001__$1,new cljs.core.Keyword("cljs.spec.alpha","problems","cljs.spec.alpha/problems",447400814));
var fn = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__19001__$1,new cljs.core.Keyword("cljs.spec.alpha","fn","cljs.spec.alpha/fn",408600443));
var caller = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__19001__$1,new cljs.core.Keyword("cljs.spec.test.alpha","caller","cljs.spec.test.alpha/caller",-398302390));
var map__19002 = new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(cljs.core.first(via));
var map__19002__$1 = cljs.core.__destructure_map(map__19002);
var top_data = map__19002__$1;
var source = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__19002__$1,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397));
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3((function (){var G__19026 = phase;
var G__19026__$1 = (((G__19026 instanceof cljs.core.Keyword))?G__19026.fqn:null);
switch (G__19026__$1) {
case "read-source":
var map__19027 = data;
var map__19027__$1 = cljs.core.__destructure_map(map__19027);
var line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__19027__$1,new cljs.core.Keyword("clojure.error","line","clojure.error/line",-1816287471));
var column = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__19027__$1,new cljs.core.Keyword("clojure.error","column","clojure.error/column",304721553));
var G__19032 = cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(cljs.core.second(via)),top_data], 0));
var G__19032__$1 = (cljs.core.truth_(source)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__19032,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397),source):G__19032);
var G__19032__$2 = (cljs.core.truth_((function (){var fexpr__19037 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, ["NO_SOURCE_PATH",null,"NO_SOURCE_FILE",null], null), null);
return (fexpr__19037.cljs$core$IFn$_invoke$arity$1 ? fexpr__19037.cljs$core$IFn$_invoke$arity$1(source) : fexpr__19037.call(null,source));
})())?cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(G__19032__$1,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397)):G__19032__$1);
if(cljs.core.truth_(message)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__19032__$2,new cljs.core.Keyword("clojure.error","cause","clojure.error/cause",-1879175742),message);
} else {
return G__19032__$2;
}

break;
case "compile-syntax-check":
case "compilation":
case "macro-syntax-check":
case "macroexpansion":
var G__19040 = top_data;
var G__19040__$1 = (cljs.core.truth_(source)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__19040,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397),source):G__19040);
var G__19040__$2 = (cljs.core.truth_((function (){var fexpr__19042 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, ["NO_SOURCE_PATH",null,"NO_SOURCE_FILE",null], null), null);
return (fexpr__19042.cljs$core$IFn$_invoke$arity$1 ? fexpr__19042.cljs$core$IFn$_invoke$arity$1(source) : fexpr__19042.call(null,source));
})())?cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(G__19040__$1,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397)):G__19040__$1);
var G__19040__$3 = (cljs.core.truth_(type)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__19040__$2,new cljs.core.Keyword("clojure.error","class","clojure.error/class",278435890),type):G__19040__$2);
var G__19040__$4 = (cljs.core.truth_(message)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__19040__$3,new cljs.core.Keyword("clojure.error","cause","clojure.error/cause",-1879175742),message):G__19040__$3);
if(cljs.core.truth_(problems)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__19040__$4,new cljs.core.Keyword("clojure.error","spec","clojure.error/spec",2055032595),data);
} else {
return G__19040__$4;
}

break;
case "read-eval-result":
case "print-eval-result":
var vec__19052 = cljs.core.first(trace);
var source__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__19052,(0),null);
var method = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__19052,(1),null);
var file = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__19052,(2),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__19052,(3),null);
var G__19063 = top_data;
var G__19063__$1 = (cljs.core.truth_(line)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__19063,new cljs.core.Keyword("clojure.error","line","clojure.error/line",-1816287471),line):G__19063);
var G__19063__$2 = (cljs.core.truth_(file)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__19063__$1,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397),file):G__19063__$1);
var G__19063__$3 = (cljs.core.truth_((function (){var and__5000__auto__ = source__$1;
if(cljs.core.truth_(and__5000__auto__)){
return method;
} else {
return and__5000__auto__;
}
})())?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__19063__$2,new cljs.core.Keyword("clojure.error","symbol","clojure.error/symbol",1544821994),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[source__$1,method],null))):G__19063__$2);
var G__19063__$4 = (cljs.core.truth_(type)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__19063__$3,new cljs.core.Keyword("clojure.error","class","clojure.error/class",278435890),type):G__19063__$3);
if(cljs.core.truth_(message)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__19063__$4,new cljs.core.Keyword("clojure.error","cause","clojure.error/cause",-1879175742),message);
} else {
return G__19063__$4;
}

break;
case "execution":
var vec__19073 = cljs.core.first(trace);
var source__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__19073,(0),null);
var method = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__19073,(1),null);
var file = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__19073,(2),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__19073,(3),null);
var file__$1 = cljs.core.first(cljs.core.remove.cljs$core$IFn$_invoke$arity$2((function (p1__18990_SHARP_){
var or__5002__auto__ = (p1__18990_SHARP_ == null);
if(or__5002__auto__){
return or__5002__auto__;
} else {
var fexpr__19082 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, ["NO_SOURCE_PATH",null,"NO_SOURCE_FILE",null], null), null);
return (fexpr__19082.cljs$core$IFn$_invoke$arity$1 ? fexpr__19082.cljs$core$IFn$_invoke$arity$1(p1__18990_SHARP_) : fexpr__19082.call(null,p1__18990_SHARP_));
}
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"file","file",-1269645878).cljs$core$IFn$_invoke$arity$1(caller),file], null)));
var err_line = (function (){var or__5002__auto__ = new cljs.core.Keyword(null,"line","line",212345235).cljs$core$IFn$_invoke$arity$1(caller);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return line;
}
})();
var G__19101 = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword("clojure.error","class","clojure.error/class",278435890),type], null);
var G__19101__$1 = (cljs.core.truth_(err_line)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__19101,new cljs.core.Keyword("clojure.error","line","clojure.error/line",-1816287471),err_line):G__19101);
var G__19101__$2 = (cljs.core.truth_(message)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__19101__$1,new cljs.core.Keyword("clojure.error","cause","clojure.error/cause",-1879175742),message):G__19101__$1);
var G__19101__$3 = (cljs.core.truth_((function (){var or__5002__auto__ = fn;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
var and__5000__auto__ = source__$1;
if(cljs.core.truth_(and__5000__auto__)){
return method;
} else {
return and__5000__auto__;
}
}
})())?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__19101__$2,new cljs.core.Keyword("clojure.error","symbol","clojure.error/symbol",1544821994),(function (){var or__5002__auto__ = fn;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return (new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[source__$1,method],null));
}
})()):G__19101__$2);
var G__19101__$4 = (cljs.core.truth_(file__$1)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__19101__$3,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397),file__$1):G__19101__$3);
if(cljs.core.truth_(problems)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__19101__$4,new cljs.core.Keyword("clojure.error","spec","clojure.error/spec",2055032595),data);
} else {
return G__19101__$4;
}

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__19026__$1)].join('')));

}
})(),new cljs.core.Keyword("clojure.error","phase","clojure.error/phase",275140358),phase);
});
/**
 * Returns a string from exception data, as produced by ex-triage.
 *   The first line summarizes the exception phase and location.
 *   The subsequent lines describe the cause.
 */
cljs.repl.ex_str = (function cljs$repl$ex_str(p__19123){
var map__19125 = p__19123;
var map__19125__$1 = cljs.core.__destructure_map(map__19125);
var triage_data = map__19125__$1;
var phase = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__19125__$1,new cljs.core.Keyword("clojure.error","phase","clojure.error/phase",275140358));
var source = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__19125__$1,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397));
var line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__19125__$1,new cljs.core.Keyword("clojure.error","line","clojure.error/line",-1816287471));
var column = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__19125__$1,new cljs.core.Keyword("clojure.error","column","clojure.error/column",304721553));
var symbol = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__19125__$1,new cljs.core.Keyword("clojure.error","symbol","clojure.error/symbol",1544821994));
var class$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__19125__$1,new cljs.core.Keyword("clojure.error","class","clojure.error/class",278435890));
var cause = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__19125__$1,new cljs.core.Keyword("clojure.error","cause","clojure.error/cause",-1879175742));
var spec = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__19125__$1,new cljs.core.Keyword("clojure.error","spec","clojure.error/spec",2055032595));
var loc = [cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var or__5002__auto__ = source;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "<cljs repl>";
}
})()),":",cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var or__5002__auto__ = line;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return (1);
}
})()),(cljs.core.truth_(column)?[":",cljs.core.str.cljs$core$IFn$_invoke$arity$1(column)].join(''):"")].join('');
var class_name = cljs.core.name((function (){var or__5002__auto__ = class$;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "";
}
})());
var simple_class = class_name;
var cause_type = ((cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, ["RuntimeException",null,"Exception",null], null), null),simple_class))?"":[" (",simple_class,")"].join(''));
var format = goog.string.format;
var G__19156 = phase;
var G__19156__$1 = (((G__19156 instanceof cljs.core.Keyword))?G__19156.fqn:null);
switch (G__19156__$1) {
case "read-source":
return (format.cljs$core$IFn$_invoke$arity$3 ? format.cljs$core$IFn$_invoke$arity$3("Syntax error reading source at (%s).\n%s\n",loc,cause) : format.call(null,"Syntax error reading source at (%s).\n%s\n",loc,cause));

break;
case "macro-syntax-check":
var G__19161 = "Syntax error macroexpanding %sat (%s).\n%s";
var G__19162 = (cljs.core.truth_(symbol)?[cljs.core.str.cljs$core$IFn$_invoke$arity$1(symbol)," "].join(''):"");
var G__19163 = loc;
var G__19164 = (cljs.core.truth_(spec)?(function (){var sb__5647__auto__ = (new goog.string.StringBuffer());
var _STAR_print_newline_STAR__orig_val__19183_19379 = cljs.core._STAR_print_newline_STAR_;
var _STAR_print_fn_STAR__orig_val__19184_19380 = cljs.core._STAR_print_fn_STAR_;
var _STAR_print_newline_STAR__temp_val__19185_19381 = true;
var _STAR_print_fn_STAR__temp_val__19186_19382 = (function (x__5648__auto__){
return sb__5647__auto__.append(x__5648__auto__);
});
(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__temp_val__19185_19381);

(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__temp_val__19186_19382);

try{cljs.spec.alpha.explain_out(cljs.core.update.cljs$core$IFn$_invoke$arity$3(spec,new cljs.core.Keyword("cljs.spec.alpha","problems","cljs.spec.alpha/problems",447400814),(function (probs){
return cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__19115_SHARP_){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(p1__19115_SHARP_,new cljs.core.Keyword(null,"in","in",-1531184865));
}),probs);
}))
);
}finally {(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__orig_val__19184_19380);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__orig_val__19183_19379);
}
return cljs.core.str.cljs$core$IFn$_invoke$arity$1(sb__5647__auto__);
})():(format.cljs$core$IFn$_invoke$arity$2 ? format.cljs$core$IFn$_invoke$arity$2("%s\n",cause) : format.call(null,"%s\n",cause)));
return (format.cljs$core$IFn$_invoke$arity$4 ? format.cljs$core$IFn$_invoke$arity$4(G__19161,G__19162,G__19163,G__19164) : format.call(null,G__19161,G__19162,G__19163,G__19164));

break;
case "macroexpansion":
var G__19199 = "Unexpected error%s macroexpanding %sat (%s).\n%s\n";
var G__19200 = cause_type;
var G__19201 = (cljs.core.truth_(symbol)?[cljs.core.str.cljs$core$IFn$_invoke$arity$1(symbol)," "].join(''):"");
var G__19202 = loc;
var G__19203 = cause;
return (format.cljs$core$IFn$_invoke$arity$5 ? format.cljs$core$IFn$_invoke$arity$5(G__19199,G__19200,G__19201,G__19202,G__19203) : format.call(null,G__19199,G__19200,G__19201,G__19202,G__19203));

break;
case "compile-syntax-check":
var G__19208 = "Syntax error%s compiling %sat (%s).\n%s\n";
var G__19209 = cause_type;
var G__19210 = (cljs.core.truth_(symbol)?[cljs.core.str.cljs$core$IFn$_invoke$arity$1(symbol)," "].join(''):"");
var G__19211 = loc;
var G__19212 = cause;
return (format.cljs$core$IFn$_invoke$arity$5 ? format.cljs$core$IFn$_invoke$arity$5(G__19208,G__19209,G__19210,G__19211,G__19212) : format.call(null,G__19208,G__19209,G__19210,G__19211,G__19212));

break;
case "compilation":
var G__19215 = "Unexpected error%s compiling %sat (%s).\n%s\n";
var G__19216 = cause_type;
var G__19217 = (cljs.core.truth_(symbol)?[cljs.core.str.cljs$core$IFn$_invoke$arity$1(symbol)," "].join(''):"");
var G__19218 = loc;
var G__19219 = cause;
return (format.cljs$core$IFn$_invoke$arity$5 ? format.cljs$core$IFn$_invoke$arity$5(G__19215,G__19216,G__19217,G__19218,G__19219) : format.call(null,G__19215,G__19216,G__19217,G__19218,G__19219));

break;
case "read-eval-result":
return (format.cljs$core$IFn$_invoke$arity$5 ? format.cljs$core$IFn$_invoke$arity$5("Error reading eval result%s at %s (%s).\n%s\n",cause_type,symbol,loc,cause) : format.call(null,"Error reading eval result%s at %s (%s).\n%s\n",cause_type,symbol,loc,cause));

break;
case "print-eval-result":
return (format.cljs$core$IFn$_invoke$arity$5 ? format.cljs$core$IFn$_invoke$arity$5("Error printing return value%s at %s (%s).\n%s\n",cause_type,symbol,loc,cause) : format.call(null,"Error printing return value%s at %s (%s).\n%s\n",cause_type,symbol,loc,cause));

break;
case "execution":
if(cljs.core.truth_(spec)){
var G__19220 = "Execution error - invalid arguments to %s at (%s).\n%s";
var G__19221 = symbol;
var G__19222 = loc;
var G__19223 = (function (){var sb__5647__auto__ = (new goog.string.StringBuffer());
var _STAR_print_newline_STAR__orig_val__19226_19394 = cljs.core._STAR_print_newline_STAR_;
var _STAR_print_fn_STAR__orig_val__19227_19395 = cljs.core._STAR_print_fn_STAR_;
var _STAR_print_newline_STAR__temp_val__19228_19396 = true;
var _STAR_print_fn_STAR__temp_val__19229_19397 = (function (x__5648__auto__){
return sb__5647__auto__.append(x__5648__auto__);
});
(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__temp_val__19228_19396);

(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__temp_val__19229_19397);

try{cljs.spec.alpha.explain_out(cljs.core.update.cljs$core$IFn$_invoke$arity$3(spec,new cljs.core.Keyword("cljs.spec.alpha","problems","cljs.spec.alpha/problems",447400814),(function (probs){
return cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__19117_SHARP_){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(p1__19117_SHARP_,new cljs.core.Keyword(null,"in","in",-1531184865));
}),probs);
}))
);
}finally {(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__orig_val__19227_19395);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__orig_val__19226_19394);
}
return cljs.core.str.cljs$core$IFn$_invoke$arity$1(sb__5647__auto__);
})();
return (format.cljs$core$IFn$_invoke$arity$4 ? format.cljs$core$IFn$_invoke$arity$4(G__19220,G__19221,G__19222,G__19223) : format.call(null,G__19220,G__19221,G__19222,G__19223));
} else {
var G__19241 = "Execution error%s at %s(%s).\n%s\n";
var G__19242 = cause_type;
var G__19243 = (cljs.core.truth_(symbol)?[cljs.core.str.cljs$core$IFn$_invoke$arity$1(symbol)," "].join(''):"");
var G__19244 = loc;
var G__19245 = cause;
return (format.cljs$core$IFn$_invoke$arity$5 ? format.cljs$core$IFn$_invoke$arity$5(G__19241,G__19242,G__19243,G__19244,G__19245) : format.call(null,G__19241,G__19242,G__19243,G__19244,G__19245));
}

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__19156__$1)].join('')));

}
});
cljs.repl.error__GT_str = (function cljs$repl$error__GT_str(error){
return cljs.repl.ex_str(cljs.repl.ex_triage(cljs.repl.Error__GT_map(error)));
});

//# sourceMappingURL=cljs.repl.js.map
