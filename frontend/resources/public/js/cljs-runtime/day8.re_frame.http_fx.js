goog.provide('day8.re_frame.http_fx');
/**
 * ajax-request only provides a single handler for success and errors
 */
day8.re_frame.http_fx.ajax_xhrio_handler = (function day8$re_frame$http_fx$ajax_xhrio_handler(on_success,on_failure,xhrio,p__23541){
var vec__23542 = p__23541;
var success_QMARK_ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23542,(0),null);
var response = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23542,(1),null);
if(cljs.core.truth_(success_QMARK_)){
return (on_success.cljs$core$IFn$_invoke$arity$1 ? on_success.cljs$core$IFn$_invoke$arity$1(response) : on_success.call(null,response));
} else {
var details = cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"uri","uri",-774711847),xhrio.getLastUri(),new cljs.core.Keyword(null,"last-method","last-method",-563909920),xhrio.lastMethod_,new cljs.core.Keyword(null,"last-error","last-error",1848699973),xhrio.getLastError(),new cljs.core.Keyword(null,"last-error-code","last-error-code",276598110),xhrio.getLastErrorCode(),new cljs.core.Keyword(null,"debug-message","debug-message",-502855302),goog.net.ErrorCode.getDebugMessage(xhrio.getLastErrorCode())], null),response], 0));
return (on_failure.cljs$core$IFn$_invoke$arity$1 ? on_failure.cljs$core$IFn$_invoke$arity$1(details) : on_failure.call(null,details));
}
});
day8.re_frame.http_fx.request__GT_xhrio_options = (function day8$re_frame$http_fx$request__GT_xhrio_options(p__23555){
var map__23556 = p__23555;
var map__23556__$1 = cljs.core.__destructure_map(map__23556);
var request = map__23556__$1;
var on_success = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__23556__$1,new cljs.core.Keyword(null,"on-success","on-success",1786904109),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"http-no-on-success","http-no-on-success",-1593227158)], null));
var on_failure = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__23556__$1,new cljs.core.Keyword(null,"on-failure","on-failure",842888245),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"http-no-on-failure","http-no-on-failure",962976084)], null));
var api = (new goog.net.XhrIo());
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$variadic(cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(request,new cljs.core.Keyword(null,"api","api",-899839580),api,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"handler","handler",-195596612),cljs.core.partial.cljs$core$IFn$_invoke$arity$4(day8.re_frame.http_fx.ajax_xhrio_handler,(function (p1__23549_SHARP_){
return re_frame.core.dispatch(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(on_success,p1__23549_SHARP_));
}),(function (p1__23553_SHARP_){
return re_frame.core.dispatch(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(on_failure,p1__23553_SHARP_));
}),api)], 0)),new cljs.core.Keyword(null,"on-success","on-success",1786904109),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"on-failure","on-failure",842888245),new cljs.core.Keyword(null,"on-request","on-request",972531605)], 0));
});
day8.re_frame.http_fx.dispatch_on_request = (function day8$re_frame$http_fx$dispatch_on_request(request,xhrio){
var temp__5802__auto__ = new cljs.core.Keyword(null,"on-request","on-request",972531605).cljs$core$IFn$_invoke$arity$1(request);
if(cljs.core.truth_(temp__5802__auto__)){
var on_request = temp__5802__auto__;
return re_frame.core.dispatch(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(on_request,xhrio));
} else {
return null;
}
});
day8.re_frame.http_fx.http_effect = (function day8$re_frame$http_fx$http_effect(request){
var seq_request_maps = ((cljs.core.sequential_QMARK_(request))?request:new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [request], null));
var seq__23573 = cljs.core.seq(seq_request_maps);
var chunk__23574 = null;
var count__23575 = (0);
var i__23576 = (0);
while(true){
if((i__23576 < count__23575)){
var request__$1 = chunk__23574.cljs$core$IIndexed$_nth$arity$2(null,i__23576);
var xhrio_23613 = ajax.simple.ajax_request(day8.re_frame.http_fx.request__GT_xhrio_options(request__$1));
day8.re_frame.http_fx.dispatch_on_request(request__$1,xhrio_23613);


var G__23614 = seq__23573;
var G__23615 = chunk__23574;
var G__23616 = count__23575;
var G__23617 = (i__23576 + (1));
seq__23573 = G__23614;
chunk__23574 = G__23615;
count__23575 = G__23616;
i__23576 = G__23617;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__23573);
if(temp__5804__auto__){
var seq__23573__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__23573__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__23573__$1);
var G__23618 = cljs.core.chunk_rest(seq__23573__$1);
var G__23619 = c__5525__auto__;
var G__23620 = cljs.core.count(c__5525__auto__);
var G__23621 = (0);
seq__23573 = G__23618;
chunk__23574 = G__23619;
count__23575 = G__23620;
i__23576 = G__23621;
continue;
} else {
var request__$1 = cljs.core.first(seq__23573__$1);
var xhrio_23624 = ajax.simple.ajax_request(day8.re_frame.http_fx.request__GT_xhrio_options(request__$1));
day8.re_frame.http_fx.dispatch_on_request(request__$1,xhrio_23624);


var G__23626 = cljs.core.next(seq__23573__$1);
var G__23627 = null;
var G__23628 = (0);
var G__23629 = (0);
seq__23573 = G__23626;
chunk__23574 = G__23627;
count__23575 = G__23628;
i__23576 = G__23629;
continue;
}
} else {
return null;
}
}
break;
}
});
re_frame.core.reg_fx(new cljs.core.Keyword(null,"http-xhrio","http-xhrio",1846166714),day8.re_frame.http_fx.http_effect);

//# sourceMappingURL=day8.re_frame.http_fx.js.map
