goog.provide('shadow.dom');
shadow.dom.transition_supported_QMARK_ = true;

/**
 * @interface
 */
shadow.dom.IElement = function(){};

var shadow$dom$IElement$_to_dom$dyn_15371 = (function (this$){
var x__5350__auto__ = (((this$ == null))?null:this$);
var m__5351__auto__ = (shadow.dom._to_dom[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5351__auto__.call(null,this$));
} else {
var m__5349__auto__ = (shadow.dom._to_dom["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5349__auto__.call(null,this$));
} else {
throw cljs.core.missing_protocol("IElement.-to-dom",this$);
}
}
});
shadow.dom._to_dom = (function shadow$dom$_to_dom(this$){
if((((!((this$ == null)))) && ((!((this$.shadow$dom$IElement$_to_dom$arity$1 == null)))))){
return this$.shadow$dom$IElement$_to_dom$arity$1(this$);
} else {
return shadow$dom$IElement$_to_dom$dyn_15371(this$);
}
});


/**
 * @interface
 */
shadow.dom.SVGElement = function(){};

var shadow$dom$SVGElement$_to_svg$dyn_15382 = (function (this$){
var x__5350__auto__ = (((this$ == null))?null:this$);
var m__5351__auto__ = (shadow.dom._to_svg[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5351__auto__.call(null,this$));
} else {
var m__5349__auto__ = (shadow.dom._to_svg["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5349__auto__.call(null,this$));
} else {
throw cljs.core.missing_protocol("SVGElement.-to-svg",this$);
}
}
});
shadow.dom._to_svg = (function shadow$dom$_to_svg(this$){
if((((!((this$ == null)))) && ((!((this$.shadow$dom$SVGElement$_to_svg$arity$1 == null)))))){
return this$.shadow$dom$SVGElement$_to_svg$arity$1(this$);
} else {
return shadow$dom$SVGElement$_to_svg$dyn_15382(this$);
}
});

shadow.dom.lazy_native_coll_seq = (function shadow$dom$lazy_native_coll_seq(coll,idx){
if((idx < coll.length)){
return (new cljs.core.LazySeq(null,(function (){
return cljs.core.cons((coll[idx]),(function (){var G__13935 = coll;
var G__13936 = (idx + (1));
return (shadow.dom.lazy_native_coll_seq.cljs$core$IFn$_invoke$arity$2 ? shadow.dom.lazy_native_coll_seq.cljs$core$IFn$_invoke$arity$2(G__13935,G__13936) : shadow.dom.lazy_native_coll_seq.call(null,G__13935,G__13936));
})());
}),null,null));
} else {
return null;
}
});

/**
* @constructor
 * @implements {cljs.core.IIndexed}
 * @implements {cljs.core.ICounted}
 * @implements {cljs.core.ISeqable}
 * @implements {cljs.core.IDeref}
 * @implements {shadow.dom.IElement}
*/
shadow.dom.NativeColl = (function (coll){
this.coll = coll;
this.cljs$lang$protocol_mask$partition0$ = 8421394;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(shadow.dom.NativeColl.prototype.cljs$core$IDeref$_deref$arity$1 = (function (this$){
var self__ = this;
var this$__$1 = this;
return self__.coll;
}));

(shadow.dom.NativeColl.prototype.cljs$core$IIndexed$_nth$arity$2 = (function (this$,n){
var self__ = this;
var this$__$1 = this;
return (self__.coll[n]);
}));

(shadow.dom.NativeColl.prototype.cljs$core$IIndexed$_nth$arity$3 = (function (this$,n,not_found){
var self__ = this;
var this$__$1 = this;
var or__5002__auto__ = (self__.coll[n]);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return not_found;
}
}));

(shadow.dom.NativeColl.prototype.cljs$core$ICounted$_count$arity$1 = (function (this$){
var self__ = this;
var this$__$1 = this;
return self__.coll.length;
}));

(shadow.dom.NativeColl.prototype.cljs$core$ISeqable$_seq$arity$1 = (function (this$){
var self__ = this;
var this$__$1 = this;
return shadow.dom.lazy_native_coll_seq(self__.coll,(0));
}));

(shadow.dom.NativeColl.prototype.shadow$dom$IElement$ = cljs.core.PROTOCOL_SENTINEL);

(shadow.dom.NativeColl.prototype.shadow$dom$IElement$_to_dom$arity$1 = (function (this$){
var self__ = this;
var this$__$1 = this;
return self__.coll;
}));

(shadow.dom.NativeColl.getBasis = (function (){
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"coll","coll",-1006698606,null)], null);
}));

(shadow.dom.NativeColl.cljs$lang$type = true);

(shadow.dom.NativeColl.cljs$lang$ctorStr = "shadow.dom/NativeColl");

(shadow.dom.NativeColl.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"shadow.dom/NativeColl");
}));

/**
 * Positional factory function for shadow.dom/NativeColl.
 */
shadow.dom.__GT_NativeColl = (function shadow$dom$__GT_NativeColl(coll){
return (new shadow.dom.NativeColl(coll));
});

shadow.dom.native_coll = (function shadow$dom$native_coll(coll){
return (new shadow.dom.NativeColl(coll));
});
shadow.dom.dom_node = (function shadow$dom$dom_node(el){
if((el == null)){
return null;
} else {
if((((!((el == null))))?((((false) || ((cljs.core.PROTOCOL_SENTINEL === el.shadow$dom$IElement$))))?true:false):false)){
return el.shadow$dom$IElement$_to_dom$arity$1(null);
} else {
if(typeof el === 'string'){
return document.createTextNode(el);
} else {
if(typeof el === 'number'){
return document.createTextNode(cljs.core.str.cljs$core$IFn$_invoke$arity$1(el));
} else {
return el;

}
}
}
}
});
shadow.dom.query_one = (function shadow$dom$query_one(var_args){
var G__13984 = arguments.length;
switch (G__13984) {
case 1:
return shadow.dom.query_one.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.query_one.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.query_one.cljs$core$IFn$_invoke$arity$1 = (function (sel){
return document.querySelector(sel);
}));

(shadow.dom.query_one.cljs$core$IFn$_invoke$arity$2 = (function (sel,root){
return shadow.dom.dom_node(root).querySelector(sel);
}));

(shadow.dom.query_one.cljs$lang$maxFixedArity = 2);

shadow.dom.query = (function shadow$dom$query(var_args){
var G__13988 = arguments.length;
switch (G__13988) {
case 1:
return shadow.dom.query.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.query.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.query.cljs$core$IFn$_invoke$arity$1 = (function (sel){
return (new shadow.dom.NativeColl(document.querySelectorAll(sel)));
}));

(shadow.dom.query.cljs$core$IFn$_invoke$arity$2 = (function (sel,root){
return (new shadow.dom.NativeColl(shadow.dom.dom_node(root).querySelectorAll(sel)));
}));

(shadow.dom.query.cljs$lang$maxFixedArity = 2);

shadow.dom.by_id = (function shadow$dom$by_id(var_args){
var G__13991 = arguments.length;
switch (G__13991) {
case 2:
return shadow.dom.by_id.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 1:
return shadow.dom.by_id.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.by_id.cljs$core$IFn$_invoke$arity$2 = (function (id,el){
return shadow.dom.dom_node(el).getElementById(id);
}));

(shadow.dom.by_id.cljs$core$IFn$_invoke$arity$1 = (function (id){
return document.getElementById(id);
}));

(shadow.dom.by_id.cljs$lang$maxFixedArity = 2);

shadow.dom.build = shadow.dom.dom_node;
shadow.dom.ev_stop = (function shadow$dom$ev_stop(var_args){
var G__13999 = arguments.length;
switch (G__13999) {
case 1:
return shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 4:
return shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$1 = (function (e){
if(cljs.core.truth_(e.stopPropagation)){
e.stopPropagation();

e.preventDefault();
} else {
(e.cancelBubble = true);

(e.returnValue = false);
}

return e;
}));

(shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$2 = (function (e,el){
shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$1(e);

return el;
}));

(shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$4 = (function (e,el,scope,owner){
shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$1(e);

return el;
}));

(shadow.dom.ev_stop.cljs$lang$maxFixedArity = 4);

/**
 * check wether a parent node (or the document) contains the child
 */
shadow.dom.contains_QMARK_ = (function shadow$dom$contains_QMARK_(var_args){
var G__14013 = arguments.length;
switch (G__14013) {
case 1:
return shadow.dom.contains_QMARK_.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.contains_QMARK_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.contains_QMARK_.cljs$core$IFn$_invoke$arity$1 = (function (el){
return goog.dom.contains(document,shadow.dom.dom_node(el));
}));

(shadow.dom.contains_QMARK_.cljs$core$IFn$_invoke$arity$2 = (function (parent,el){
return goog.dom.contains(shadow.dom.dom_node(parent),shadow.dom.dom_node(el));
}));

(shadow.dom.contains_QMARK_.cljs$lang$maxFixedArity = 2);

shadow.dom.add_class = (function shadow$dom$add_class(el,cls){
return goog.dom.classlist.add(shadow.dom.dom_node(el),cls);
});
shadow.dom.remove_class = (function shadow$dom$remove_class(el,cls){
return goog.dom.classlist.remove(shadow.dom.dom_node(el),cls);
});
shadow.dom.toggle_class = (function shadow$dom$toggle_class(var_args){
var G__14025 = arguments.length;
switch (G__14025) {
case 2:
return shadow.dom.toggle_class.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return shadow.dom.toggle_class.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.toggle_class.cljs$core$IFn$_invoke$arity$2 = (function (el,cls){
return goog.dom.classlist.toggle(shadow.dom.dom_node(el),cls);
}));

(shadow.dom.toggle_class.cljs$core$IFn$_invoke$arity$3 = (function (el,cls,v){
if(cljs.core.truth_(v)){
return shadow.dom.add_class(el,cls);
} else {
return shadow.dom.remove_class(el,cls);
}
}));

(shadow.dom.toggle_class.cljs$lang$maxFixedArity = 3);

shadow.dom.dom_listen = (cljs.core.truth_((function (){var or__5002__auto__ = (!((typeof document !== 'undefined')));
if(or__5002__auto__){
return or__5002__auto__;
} else {
return document.addEventListener;
}
})())?(function shadow$dom$dom_listen_good(el,ev,handler){
return el.addEventListener(ev,handler,false);
}):(function shadow$dom$dom_listen_ie(el,ev,handler){
try{return el.attachEvent(["on",cljs.core.str.cljs$core$IFn$_invoke$arity$1(ev)].join(''),(function (e){
return (handler.cljs$core$IFn$_invoke$arity$2 ? handler.cljs$core$IFn$_invoke$arity$2(e,el) : handler.call(null,e,el));
}));
}catch (e14045){if((e14045 instanceof Object)){
var e = e14045;
return console.log("didnt support attachEvent",el,e);
} else {
throw e14045;

}
}}));
shadow.dom.dom_listen_remove = (cljs.core.truth_((function (){var or__5002__auto__ = (!((typeof document !== 'undefined')));
if(or__5002__auto__){
return or__5002__auto__;
} else {
return document.removeEventListener;
}
})())?(function shadow$dom$dom_listen_remove_good(el,ev,handler){
return el.removeEventListener(ev,handler,false);
}):(function shadow$dom$dom_listen_remove_ie(el,ev,handler){
return el.detachEvent(["on",cljs.core.str.cljs$core$IFn$_invoke$arity$1(ev)].join(''),handler);
}));
shadow.dom.on_query = (function shadow$dom$on_query(root_el,ev,selector,handler){
var seq__14063 = cljs.core.seq(shadow.dom.query.cljs$core$IFn$_invoke$arity$2(selector,root_el));
var chunk__14064 = null;
var count__14065 = (0);
var i__14066 = (0);
while(true){
if((i__14066 < count__14065)){
var el = chunk__14064.cljs$core$IIndexed$_nth$arity$2(null,i__14066);
var handler_15501__$1 = ((function (seq__14063,chunk__14064,count__14065,i__14066,el){
return (function (e){
return (handler.cljs$core$IFn$_invoke$arity$2 ? handler.cljs$core$IFn$_invoke$arity$2(e,el) : handler.call(null,e,el));
});})(seq__14063,chunk__14064,count__14065,i__14066,el))
;
shadow.dom.dom_listen(el,cljs.core.name(ev),handler_15501__$1);


var G__15505 = seq__14063;
var G__15506 = chunk__14064;
var G__15507 = count__14065;
var G__15508 = (i__14066 + (1));
seq__14063 = G__15505;
chunk__14064 = G__15506;
count__14065 = G__15507;
i__14066 = G__15508;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__14063);
if(temp__5804__auto__){
var seq__14063__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__14063__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__14063__$1);
var G__15510 = cljs.core.chunk_rest(seq__14063__$1);
var G__15511 = c__5525__auto__;
var G__15512 = cljs.core.count(c__5525__auto__);
var G__15513 = (0);
seq__14063 = G__15510;
chunk__14064 = G__15511;
count__14065 = G__15512;
i__14066 = G__15513;
continue;
} else {
var el = cljs.core.first(seq__14063__$1);
var handler_15521__$1 = ((function (seq__14063,chunk__14064,count__14065,i__14066,el,seq__14063__$1,temp__5804__auto__){
return (function (e){
return (handler.cljs$core$IFn$_invoke$arity$2 ? handler.cljs$core$IFn$_invoke$arity$2(e,el) : handler.call(null,e,el));
});})(seq__14063,chunk__14064,count__14065,i__14066,el,seq__14063__$1,temp__5804__auto__))
;
shadow.dom.dom_listen(el,cljs.core.name(ev),handler_15521__$1);


var G__15523 = cljs.core.next(seq__14063__$1);
var G__15524 = null;
var G__15525 = (0);
var G__15526 = (0);
seq__14063 = G__15523;
chunk__14064 = G__15524;
count__14065 = G__15525;
i__14066 = G__15526;
continue;
}
} else {
return null;
}
}
break;
}
});
shadow.dom.on = (function shadow$dom$on(var_args){
var G__14130 = arguments.length;
switch (G__14130) {
case 3:
return shadow.dom.on.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
case 4:
return shadow.dom.on.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.on.cljs$core$IFn$_invoke$arity$3 = (function (el,ev,handler){
return shadow.dom.on.cljs$core$IFn$_invoke$arity$4(el,ev,handler,false);
}));

(shadow.dom.on.cljs$core$IFn$_invoke$arity$4 = (function (el,ev,handler,capture){
if(cljs.core.vector_QMARK_(ev)){
return shadow.dom.on_query(el,cljs.core.first(ev),cljs.core.second(ev),handler);
} else {
var handler__$1 = (function (e){
return (handler.cljs$core$IFn$_invoke$arity$2 ? handler.cljs$core$IFn$_invoke$arity$2(e,el) : handler.call(null,e,el));
});
return shadow.dom.dom_listen(shadow.dom.dom_node(el),cljs.core.name(ev),handler__$1);
}
}));

(shadow.dom.on.cljs$lang$maxFixedArity = 4);

shadow.dom.remove_event_handler = (function shadow$dom$remove_event_handler(el,ev,handler){
return shadow.dom.dom_listen_remove(shadow.dom.dom_node(el),cljs.core.name(ev),handler);
});
shadow.dom.add_event_listeners = (function shadow$dom$add_event_listeners(el,events){
var seq__14164 = cljs.core.seq(events);
var chunk__14165 = null;
var count__14166 = (0);
var i__14167 = (0);
while(true){
if((i__14167 < count__14166)){
var vec__14184 = chunk__14165.cljs$core$IIndexed$_nth$arity$2(null,i__14167);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__14184,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__14184,(1),null);
shadow.dom.on.cljs$core$IFn$_invoke$arity$3(el,k,v);


var G__15555 = seq__14164;
var G__15556 = chunk__14165;
var G__15557 = count__14166;
var G__15558 = (i__14167 + (1));
seq__14164 = G__15555;
chunk__14165 = G__15556;
count__14166 = G__15557;
i__14167 = G__15558;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__14164);
if(temp__5804__auto__){
var seq__14164__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__14164__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__14164__$1);
var G__15559 = cljs.core.chunk_rest(seq__14164__$1);
var G__15560 = c__5525__auto__;
var G__15561 = cljs.core.count(c__5525__auto__);
var G__15562 = (0);
seq__14164 = G__15559;
chunk__14165 = G__15560;
count__14166 = G__15561;
i__14167 = G__15562;
continue;
} else {
var vec__14193 = cljs.core.first(seq__14164__$1);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__14193,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__14193,(1),null);
shadow.dom.on.cljs$core$IFn$_invoke$arity$3(el,k,v);


var G__15566 = cljs.core.next(seq__14164__$1);
var G__15567 = null;
var G__15568 = (0);
var G__15569 = (0);
seq__14164 = G__15566;
chunk__14165 = G__15567;
count__14166 = G__15568;
i__14167 = G__15569;
continue;
}
} else {
return null;
}
}
break;
}
});
shadow.dom.set_style = (function shadow$dom$set_style(el,styles){
var dom = shadow.dom.dom_node(el);
var seq__14200 = cljs.core.seq(styles);
var chunk__14201 = null;
var count__14202 = (0);
var i__14203 = (0);
while(true){
if((i__14203 < count__14202)){
var vec__14224 = chunk__14201.cljs$core$IIndexed$_nth$arity$2(null,i__14203);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__14224,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__14224,(1),null);
goog.style.setStyle(dom,cljs.core.name(k),(((v == null))?"":v));


var G__15575 = seq__14200;
var G__15576 = chunk__14201;
var G__15577 = count__14202;
var G__15578 = (i__14203 + (1));
seq__14200 = G__15575;
chunk__14201 = G__15576;
count__14202 = G__15577;
i__14203 = G__15578;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__14200);
if(temp__5804__auto__){
var seq__14200__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__14200__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__14200__$1);
var G__15580 = cljs.core.chunk_rest(seq__14200__$1);
var G__15581 = c__5525__auto__;
var G__15582 = cljs.core.count(c__5525__auto__);
var G__15583 = (0);
seq__14200 = G__15580;
chunk__14201 = G__15581;
count__14202 = G__15582;
i__14203 = G__15583;
continue;
} else {
var vec__14251 = cljs.core.first(seq__14200__$1);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__14251,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__14251,(1),null);
goog.style.setStyle(dom,cljs.core.name(k),(((v == null))?"":v));


var G__15591 = cljs.core.next(seq__14200__$1);
var G__15592 = null;
var G__15593 = (0);
var G__15595 = (0);
seq__14200 = G__15591;
chunk__14201 = G__15592;
count__14202 = G__15593;
i__14203 = G__15595;
continue;
}
} else {
return null;
}
}
break;
}
});
shadow.dom.set_attr_STAR_ = (function shadow$dom$set_attr_STAR_(el,key,value){
var G__14266_15596 = key;
var G__14266_15597__$1 = (((G__14266_15596 instanceof cljs.core.Keyword))?G__14266_15596.fqn:null);
switch (G__14266_15597__$1) {
case "id":
(el.id = cljs.core.str.cljs$core$IFn$_invoke$arity$1(value));

break;
case "class":
(el.className = cljs.core.str.cljs$core$IFn$_invoke$arity$1(value));

break;
case "for":
(el.htmlFor = value);

break;
case "cellpadding":
el.setAttribute("cellPadding",value);

break;
case "cellspacing":
el.setAttribute("cellSpacing",value);

break;
case "colspan":
el.setAttribute("colSpan",value);

break;
case "frameborder":
el.setAttribute("frameBorder",value);

break;
case "height":
el.setAttribute("height",value);

break;
case "maxlength":
el.setAttribute("maxLength",value);

break;
case "role":
el.setAttribute("role",value);

break;
case "rowspan":
el.setAttribute("rowSpan",value);

break;
case "type":
el.setAttribute("type",value);

break;
case "usemap":
el.setAttribute("useMap",value);

break;
case "valign":
el.setAttribute("vAlign",value);

break;
case "width":
el.setAttribute("width",value);

break;
case "on":
shadow.dom.add_event_listeners(el,value);

break;
case "style":
if((value == null)){
} else {
if(typeof value === 'string'){
el.setAttribute("style",value);
} else {
if(cljs.core.map_QMARK_(value)){
shadow.dom.set_style(el,value);
} else {
goog.style.setStyle(el,value);

}
}
}

break;
default:
var ks_15616 = cljs.core.name(key);
if(cljs.core.truth_((function (){var or__5002__auto__ = goog.string.startsWith(ks_15616,"data-");
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return goog.string.startsWith(ks_15616,"aria-");
}
})())){
el.setAttribute(ks_15616,value);
} else {
(el[ks_15616] = value);
}

}

return el;
});
shadow.dom.set_attrs = (function shadow$dom$set_attrs(el,attrs){
return cljs.core.reduce_kv((function (el__$1,key,value){
shadow.dom.set_attr_STAR_(el__$1,key,value);

return el__$1;
}),shadow.dom.dom_node(el),attrs);
});
shadow.dom.set_attr = (function shadow$dom$set_attr(el,key,value){
return shadow.dom.set_attr_STAR_(shadow.dom.dom_node(el),key,value);
});
shadow.dom.has_class_QMARK_ = (function shadow$dom$has_class_QMARK_(el,cls){
return goog.dom.classlist.contains(shadow.dom.dom_node(el),cls);
});
shadow.dom.merge_class_string = (function shadow$dom$merge_class_string(current,extra_class){
if(cljs.core.seq(current)){
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1(current)," ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(extra_class)].join('');
} else {
return extra_class;
}
});
shadow.dom.parse_tag = (function shadow$dom$parse_tag(spec){
var spec__$1 = cljs.core.name(spec);
var fdot = spec__$1.indexOf(".");
var fhash = spec__$1.indexOf("#");
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((-1),fdot)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((-1),fhash)))){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [spec__$1,null,null], null);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((-1),fhash)){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [spec__$1.substring((0),fdot),null,clojure.string.replace(spec__$1.substring((fdot + (1))),/\./," ")], null);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((-1),fdot)){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [spec__$1.substring((0),fhash),spec__$1.substring((fhash + (1))),null], null);
} else {
if((fhash > fdot)){
throw ["cant have id after class?",spec__$1].join('');
} else {
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [spec__$1.substring((0),fhash),spec__$1.substring((fhash + (1)),fdot),clojure.string.replace(spec__$1.substring((fdot + (1))),/\./," ")], null);

}
}
}
}
});
shadow.dom.create_dom_node = (function shadow$dom$create_dom_node(tag_def,p__14350){
var map__14351 = p__14350;
var map__14351__$1 = cljs.core.__destructure_map(map__14351);
var props = map__14351__$1;
var class$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__14351__$1,new cljs.core.Keyword(null,"class","class",-2030961996));
var tag_props = ({});
var vec__14362 = shadow.dom.parse_tag(tag_def);
var tag_name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__14362,(0),null);
var tag_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__14362,(1),null);
var tag_classes = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__14362,(2),null);
if(cljs.core.truth_(tag_id)){
(tag_props["id"] = tag_id);
} else {
}

if(cljs.core.truth_(tag_classes)){
(tag_props["class"] = shadow.dom.merge_class_string(class$,tag_classes));
} else {
}

var G__14368 = goog.dom.createDom(tag_name,tag_props);
shadow.dom.set_attrs(G__14368,cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(props,new cljs.core.Keyword(null,"class","class",-2030961996)));

return G__14368;
});
shadow.dom.append = (function shadow$dom$append(var_args){
var G__14375 = arguments.length;
switch (G__14375) {
case 1:
return shadow.dom.append.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.append.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.append.cljs$core$IFn$_invoke$arity$1 = (function (node){
if(cljs.core.truth_(node)){
var temp__5804__auto__ = shadow.dom.dom_node(node);
if(cljs.core.truth_(temp__5804__auto__)){
var n = temp__5804__auto__;
document.body.appendChild(n);

return n;
} else {
return null;
}
} else {
return null;
}
}));

(shadow.dom.append.cljs$core$IFn$_invoke$arity$2 = (function (el,node){
if(cljs.core.truth_(node)){
var temp__5804__auto__ = shadow.dom.dom_node(node);
if(cljs.core.truth_(temp__5804__auto__)){
var n = temp__5804__auto__;
shadow.dom.dom_node(el).appendChild(n);

return n;
} else {
return null;
}
} else {
return null;
}
}));

(shadow.dom.append.cljs$lang$maxFixedArity = 2);

shadow.dom.destructure_node = (function shadow$dom$destructure_node(create_fn,p__14424){
var vec__14430 = p__14424;
var seq__14431 = cljs.core.seq(vec__14430);
var first__14432 = cljs.core.first(seq__14431);
var seq__14431__$1 = cljs.core.next(seq__14431);
var nn = first__14432;
var first__14432__$1 = cljs.core.first(seq__14431__$1);
var seq__14431__$2 = cljs.core.next(seq__14431__$1);
var np = first__14432__$1;
var nc = seq__14431__$2;
var node = vec__14430;
if((nn instanceof cljs.core.Keyword)){
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("invalid dom node",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"node","node",581201198),node], null));
}

if((((np == null)) && ((nc == null)))){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(function (){var G__14453 = nn;
var G__14454 = cljs.core.PersistentArrayMap.EMPTY;
return (create_fn.cljs$core$IFn$_invoke$arity$2 ? create_fn.cljs$core$IFn$_invoke$arity$2(G__14453,G__14454) : create_fn.call(null,G__14453,G__14454));
})(),cljs.core.List.EMPTY], null);
} else {
if(cljs.core.map_QMARK_(np)){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(create_fn.cljs$core$IFn$_invoke$arity$2 ? create_fn.cljs$core$IFn$_invoke$arity$2(nn,np) : create_fn.call(null,nn,np)),nc], null);
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(function (){var G__14455 = nn;
var G__14456 = cljs.core.PersistentArrayMap.EMPTY;
return (create_fn.cljs$core$IFn$_invoke$arity$2 ? create_fn.cljs$core$IFn$_invoke$arity$2(G__14455,G__14456) : create_fn.call(null,G__14455,G__14456));
})(),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(nc,np)], null);

}
}
});
shadow.dom.make_dom_node = (function shadow$dom$make_dom_node(structure){
var vec__14460 = shadow.dom.destructure_node(shadow.dom.create_dom_node,structure);
var node = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__14460,(0),null);
var node_children = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__14460,(1),null);
var seq__14464_15695 = cljs.core.seq(node_children);
var chunk__14465_15696 = null;
var count__14466_15697 = (0);
var i__14467_15698 = (0);
while(true){
if((i__14467_15698 < count__14466_15697)){
var child_struct_15701 = chunk__14465_15696.cljs$core$IIndexed$_nth$arity$2(null,i__14467_15698);
var children_15704 = shadow.dom.dom_node(child_struct_15701);
if(cljs.core.seq_QMARK_(children_15704)){
var seq__14541_15707 = cljs.core.seq(cljs.core.map.cljs$core$IFn$_invoke$arity$2(shadow.dom.dom_node,children_15704));
var chunk__14543_15708 = null;
var count__14544_15709 = (0);
var i__14545_15710 = (0);
while(true){
if((i__14545_15710 < count__14544_15709)){
var child_15712 = chunk__14543_15708.cljs$core$IIndexed$_nth$arity$2(null,i__14545_15710);
if(cljs.core.truth_(child_15712)){
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,child_15712);


var G__15713 = seq__14541_15707;
var G__15714 = chunk__14543_15708;
var G__15715 = count__14544_15709;
var G__15716 = (i__14545_15710 + (1));
seq__14541_15707 = G__15713;
chunk__14543_15708 = G__15714;
count__14544_15709 = G__15715;
i__14545_15710 = G__15716;
continue;
} else {
var G__15717 = seq__14541_15707;
var G__15718 = chunk__14543_15708;
var G__15719 = count__14544_15709;
var G__15720 = (i__14545_15710 + (1));
seq__14541_15707 = G__15717;
chunk__14543_15708 = G__15718;
count__14544_15709 = G__15719;
i__14545_15710 = G__15720;
continue;
}
} else {
var temp__5804__auto___15721 = cljs.core.seq(seq__14541_15707);
if(temp__5804__auto___15721){
var seq__14541_15723__$1 = temp__5804__auto___15721;
if(cljs.core.chunked_seq_QMARK_(seq__14541_15723__$1)){
var c__5525__auto___15724 = cljs.core.chunk_first(seq__14541_15723__$1);
var G__15725 = cljs.core.chunk_rest(seq__14541_15723__$1);
var G__15727 = c__5525__auto___15724;
var G__15728 = cljs.core.count(c__5525__auto___15724);
var G__15729 = (0);
seq__14541_15707 = G__15725;
chunk__14543_15708 = G__15727;
count__14544_15709 = G__15728;
i__14545_15710 = G__15729;
continue;
} else {
var child_15730 = cljs.core.first(seq__14541_15723__$1);
if(cljs.core.truth_(child_15730)){
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,child_15730);


var G__15732 = cljs.core.next(seq__14541_15723__$1);
var G__15733 = null;
var G__15734 = (0);
var G__15735 = (0);
seq__14541_15707 = G__15732;
chunk__14543_15708 = G__15733;
count__14544_15709 = G__15734;
i__14545_15710 = G__15735;
continue;
} else {
var G__15736 = cljs.core.next(seq__14541_15723__$1);
var G__15737 = null;
var G__15738 = (0);
var G__15739 = (0);
seq__14541_15707 = G__15736;
chunk__14543_15708 = G__15737;
count__14544_15709 = G__15738;
i__14545_15710 = G__15739;
continue;
}
}
} else {
}
}
break;
}
} else {
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,children_15704);
}


var G__15740 = seq__14464_15695;
var G__15741 = chunk__14465_15696;
var G__15742 = count__14466_15697;
var G__15743 = (i__14467_15698 + (1));
seq__14464_15695 = G__15740;
chunk__14465_15696 = G__15741;
count__14466_15697 = G__15742;
i__14467_15698 = G__15743;
continue;
} else {
var temp__5804__auto___15745 = cljs.core.seq(seq__14464_15695);
if(temp__5804__auto___15745){
var seq__14464_15747__$1 = temp__5804__auto___15745;
if(cljs.core.chunked_seq_QMARK_(seq__14464_15747__$1)){
var c__5525__auto___15748 = cljs.core.chunk_first(seq__14464_15747__$1);
var G__15749 = cljs.core.chunk_rest(seq__14464_15747__$1);
var G__15750 = c__5525__auto___15748;
var G__15751 = cljs.core.count(c__5525__auto___15748);
var G__15752 = (0);
seq__14464_15695 = G__15749;
chunk__14465_15696 = G__15750;
count__14466_15697 = G__15751;
i__14467_15698 = G__15752;
continue;
} else {
var child_struct_15754 = cljs.core.first(seq__14464_15747__$1);
var children_15755 = shadow.dom.dom_node(child_struct_15754);
if(cljs.core.seq_QMARK_(children_15755)){
var seq__14585_15756 = cljs.core.seq(cljs.core.map.cljs$core$IFn$_invoke$arity$2(shadow.dom.dom_node,children_15755));
var chunk__14587_15757 = null;
var count__14588_15758 = (0);
var i__14589_15759 = (0);
while(true){
if((i__14589_15759 < count__14588_15758)){
var child_15761 = chunk__14587_15757.cljs$core$IIndexed$_nth$arity$2(null,i__14589_15759);
if(cljs.core.truth_(child_15761)){
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,child_15761);


var G__15762 = seq__14585_15756;
var G__15763 = chunk__14587_15757;
var G__15764 = count__14588_15758;
var G__15765 = (i__14589_15759 + (1));
seq__14585_15756 = G__15762;
chunk__14587_15757 = G__15763;
count__14588_15758 = G__15764;
i__14589_15759 = G__15765;
continue;
} else {
var G__15767 = seq__14585_15756;
var G__15768 = chunk__14587_15757;
var G__15769 = count__14588_15758;
var G__15770 = (i__14589_15759 + (1));
seq__14585_15756 = G__15767;
chunk__14587_15757 = G__15768;
count__14588_15758 = G__15769;
i__14589_15759 = G__15770;
continue;
}
} else {
var temp__5804__auto___15772__$1 = cljs.core.seq(seq__14585_15756);
if(temp__5804__auto___15772__$1){
var seq__14585_15773__$1 = temp__5804__auto___15772__$1;
if(cljs.core.chunked_seq_QMARK_(seq__14585_15773__$1)){
var c__5525__auto___15775 = cljs.core.chunk_first(seq__14585_15773__$1);
var G__15776 = cljs.core.chunk_rest(seq__14585_15773__$1);
var G__15777 = c__5525__auto___15775;
var G__15778 = cljs.core.count(c__5525__auto___15775);
var G__15779 = (0);
seq__14585_15756 = G__15776;
chunk__14587_15757 = G__15777;
count__14588_15758 = G__15778;
i__14589_15759 = G__15779;
continue;
} else {
var child_15781 = cljs.core.first(seq__14585_15773__$1);
if(cljs.core.truth_(child_15781)){
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,child_15781);


var G__15785 = cljs.core.next(seq__14585_15773__$1);
var G__15786 = null;
var G__15787 = (0);
var G__15788 = (0);
seq__14585_15756 = G__15785;
chunk__14587_15757 = G__15786;
count__14588_15758 = G__15787;
i__14589_15759 = G__15788;
continue;
} else {
var G__15789 = cljs.core.next(seq__14585_15773__$1);
var G__15790 = null;
var G__15791 = (0);
var G__15792 = (0);
seq__14585_15756 = G__15789;
chunk__14587_15757 = G__15790;
count__14588_15758 = G__15791;
i__14589_15759 = G__15792;
continue;
}
}
} else {
}
}
break;
}
} else {
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,children_15755);
}


var G__15794 = cljs.core.next(seq__14464_15747__$1);
var G__15795 = null;
var G__15796 = (0);
var G__15797 = (0);
seq__14464_15695 = G__15794;
chunk__14465_15696 = G__15795;
count__14466_15697 = G__15796;
i__14467_15698 = G__15797;
continue;
}
} else {
}
}
break;
}

return node;
});
(cljs.core.Keyword.prototype.shadow$dom$IElement$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.Keyword.prototype.shadow$dom$IElement$_to_dom$arity$1 = (function (this$){
var this$__$1 = this;
return shadow.dom.make_dom_node(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [this$__$1], null));
}));

(cljs.core.PersistentVector.prototype.shadow$dom$IElement$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.PersistentVector.prototype.shadow$dom$IElement$_to_dom$arity$1 = (function (this$){
var this$__$1 = this;
return shadow.dom.make_dom_node(this$__$1);
}));

(cljs.core.LazySeq.prototype.shadow$dom$IElement$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.LazySeq.prototype.shadow$dom$IElement$_to_dom$arity$1 = (function (this$){
var this$__$1 = this;
return cljs.core.map.cljs$core$IFn$_invoke$arity$2(shadow.dom._to_dom,this$__$1);
}));
if(cljs.core.truth_(((typeof HTMLElement) != 'undefined'))){
(HTMLElement.prototype.shadow$dom$IElement$ = cljs.core.PROTOCOL_SENTINEL);

(HTMLElement.prototype.shadow$dom$IElement$_to_dom$arity$1 = (function (this$){
var this$__$1 = this;
return this$__$1;
}));
} else {
}
if(cljs.core.truth_(((typeof DocumentFragment) != 'undefined'))){
(DocumentFragment.prototype.shadow$dom$IElement$ = cljs.core.PROTOCOL_SENTINEL);

(DocumentFragment.prototype.shadow$dom$IElement$_to_dom$arity$1 = (function (this$){
var this$__$1 = this;
return this$__$1;
}));
} else {
}
/**
 * clear node children
 */
shadow.dom.reset = (function shadow$dom$reset(node){
return goog.dom.removeChildren(shadow.dom.dom_node(node));
});
shadow.dom.remove = (function shadow$dom$remove(node){
if((((!((node == null))))?(((((node.cljs$lang$protocol_mask$partition0$ & (8388608))) || ((cljs.core.PROTOCOL_SENTINEL === node.cljs$core$ISeqable$))))?true:false):false)){
var seq__14669 = cljs.core.seq(node);
var chunk__14670 = null;
var count__14671 = (0);
var i__14672 = (0);
while(true){
if((i__14672 < count__14671)){
var n = chunk__14670.cljs$core$IIndexed$_nth$arity$2(null,i__14672);
(shadow.dom.remove.cljs$core$IFn$_invoke$arity$1 ? shadow.dom.remove.cljs$core$IFn$_invoke$arity$1(n) : shadow.dom.remove.call(null,n));


var G__15816 = seq__14669;
var G__15817 = chunk__14670;
var G__15818 = count__14671;
var G__15819 = (i__14672 + (1));
seq__14669 = G__15816;
chunk__14670 = G__15817;
count__14671 = G__15818;
i__14672 = G__15819;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__14669);
if(temp__5804__auto__){
var seq__14669__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__14669__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__14669__$1);
var G__15825 = cljs.core.chunk_rest(seq__14669__$1);
var G__15826 = c__5525__auto__;
var G__15827 = cljs.core.count(c__5525__auto__);
var G__15828 = (0);
seq__14669 = G__15825;
chunk__14670 = G__15826;
count__14671 = G__15827;
i__14672 = G__15828;
continue;
} else {
var n = cljs.core.first(seq__14669__$1);
(shadow.dom.remove.cljs$core$IFn$_invoke$arity$1 ? shadow.dom.remove.cljs$core$IFn$_invoke$arity$1(n) : shadow.dom.remove.call(null,n));


var G__15830 = cljs.core.next(seq__14669__$1);
var G__15831 = null;
var G__15832 = (0);
var G__15833 = (0);
seq__14669 = G__15830;
chunk__14670 = G__15831;
count__14671 = G__15832;
i__14672 = G__15833;
continue;
}
} else {
return null;
}
}
break;
}
} else {
return goog.dom.removeNode(node);
}
});
shadow.dom.replace_node = (function shadow$dom$replace_node(old,new$){
return goog.dom.replaceNode(shadow.dom.dom_node(new$),shadow.dom.dom_node(old));
});
shadow.dom.text = (function shadow$dom$text(var_args){
var G__14690 = arguments.length;
switch (G__14690) {
case 2:
return shadow.dom.text.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 1:
return shadow.dom.text.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.text.cljs$core$IFn$_invoke$arity$2 = (function (el,new_text){
return (shadow.dom.dom_node(el).innerText = new_text);
}));

(shadow.dom.text.cljs$core$IFn$_invoke$arity$1 = (function (el){
return shadow.dom.dom_node(el).innerText;
}));

(shadow.dom.text.cljs$lang$maxFixedArity = 2);

shadow.dom.check = (function shadow$dom$check(var_args){
var G__14708 = arguments.length;
switch (G__14708) {
case 1:
return shadow.dom.check.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.check.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.check.cljs$core$IFn$_invoke$arity$1 = (function (el){
return shadow.dom.check.cljs$core$IFn$_invoke$arity$2(el,true);
}));

(shadow.dom.check.cljs$core$IFn$_invoke$arity$2 = (function (el,checked){
return (shadow.dom.dom_node(el).checked = checked);
}));

(shadow.dom.check.cljs$lang$maxFixedArity = 2);

shadow.dom.checked_QMARK_ = (function shadow$dom$checked_QMARK_(el){
return shadow.dom.dom_node(el).checked;
});
shadow.dom.form_elements = (function shadow$dom$form_elements(el){
return (new shadow.dom.NativeColl(shadow.dom.dom_node(el).elements));
});
shadow.dom.children = (function shadow$dom$children(el){
return (new shadow.dom.NativeColl(shadow.dom.dom_node(el).children));
});
shadow.dom.child_nodes = (function shadow$dom$child_nodes(el){
return (new shadow.dom.NativeColl(shadow.dom.dom_node(el).childNodes));
});
shadow.dom.attr = (function shadow$dom$attr(var_args){
var G__14734 = arguments.length;
switch (G__14734) {
case 2:
return shadow.dom.attr.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return shadow.dom.attr.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.attr.cljs$core$IFn$_invoke$arity$2 = (function (el,key){
return shadow.dom.dom_node(el).getAttribute(cljs.core.name(key));
}));

(shadow.dom.attr.cljs$core$IFn$_invoke$arity$3 = (function (el,key,default$){
var or__5002__auto__ = shadow.dom.dom_node(el).getAttribute(cljs.core.name(key));
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return default$;
}
}));

(shadow.dom.attr.cljs$lang$maxFixedArity = 3);

shadow.dom.del_attr = (function shadow$dom$del_attr(el,key){
return shadow.dom.dom_node(el).removeAttribute(cljs.core.name(key));
});
shadow.dom.data = (function shadow$dom$data(el,key){
return shadow.dom.dom_node(el).getAttribute(["data-",cljs.core.name(key)].join(''));
});
shadow.dom.set_data = (function shadow$dom$set_data(el,key,value){
return shadow.dom.dom_node(el).setAttribute(["data-",cljs.core.name(key)].join(''),cljs.core.str.cljs$core$IFn$_invoke$arity$1(value));
});
shadow.dom.set_html = (function shadow$dom$set_html(node,text){
return (shadow.dom.dom_node(node).innerHTML = text);
});
shadow.dom.get_html = (function shadow$dom$get_html(node){
return shadow.dom.dom_node(node).innerHTML;
});
shadow.dom.fragment = (function shadow$dom$fragment(var_args){
var args__5732__auto__ = [];
var len__5726__auto___15863 = arguments.length;
var i__5727__auto___15864 = (0);
while(true){
if((i__5727__auto___15864 < len__5726__auto___15863)){
args__5732__auto__.push((arguments[i__5727__auto___15864]));

var G__15865 = (i__5727__auto___15864 + (1));
i__5727__auto___15864 = G__15865;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return shadow.dom.fragment.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(shadow.dom.fragment.cljs$core$IFn$_invoke$arity$variadic = (function (nodes){
var fragment = document.createDocumentFragment();
var seq__14800_15866 = cljs.core.seq(nodes);
var chunk__14801_15867 = null;
var count__14802_15868 = (0);
var i__14803_15869 = (0);
while(true){
if((i__14803_15869 < count__14802_15868)){
var node_15871 = chunk__14801_15867.cljs$core$IIndexed$_nth$arity$2(null,i__14803_15869);
fragment.appendChild(shadow.dom._to_dom(node_15871));


var G__15872 = seq__14800_15866;
var G__15873 = chunk__14801_15867;
var G__15874 = count__14802_15868;
var G__15875 = (i__14803_15869 + (1));
seq__14800_15866 = G__15872;
chunk__14801_15867 = G__15873;
count__14802_15868 = G__15874;
i__14803_15869 = G__15875;
continue;
} else {
var temp__5804__auto___15876 = cljs.core.seq(seq__14800_15866);
if(temp__5804__auto___15876){
var seq__14800_15877__$1 = temp__5804__auto___15876;
if(cljs.core.chunked_seq_QMARK_(seq__14800_15877__$1)){
var c__5525__auto___15878 = cljs.core.chunk_first(seq__14800_15877__$1);
var G__15880 = cljs.core.chunk_rest(seq__14800_15877__$1);
var G__15881 = c__5525__auto___15878;
var G__15882 = cljs.core.count(c__5525__auto___15878);
var G__15883 = (0);
seq__14800_15866 = G__15880;
chunk__14801_15867 = G__15881;
count__14802_15868 = G__15882;
i__14803_15869 = G__15883;
continue;
} else {
var node_15886 = cljs.core.first(seq__14800_15877__$1);
fragment.appendChild(shadow.dom._to_dom(node_15886));


var G__15888 = cljs.core.next(seq__14800_15877__$1);
var G__15889 = null;
var G__15890 = (0);
var G__15891 = (0);
seq__14800_15866 = G__15888;
chunk__14801_15867 = G__15889;
count__14802_15868 = G__15890;
i__14803_15869 = G__15891;
continue;
}
} else {
}
}
break;
}

return (new shadow.dom.NativeColl(fragment));
}));

(shadow.dom.fragment.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(shadow.dom.fragment.cljs$lang$applyTo = (function (seq14791){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq14791));
}));

/**
 * given a html string, eval all <script> tags and return the html without the scripts
 * don't do this for everything, only content you trust.
 */
shadow.dom.eval_scripts = (function shadow$dom$eval_scripts(s){
var scripts = cljs.core.re_seq(/<script[^>]*?>(.+?)<\/script>/,s);
var seq__14853_15895 = cljs.core.seq(scripts);
var chunk__14854_15896 = null;
var count__14855_15897 = (0);
var i__14856_15898 = (0);
while(true){
if((i__14856_15898 < count__14855_15897)){
var vec__14871_15900 = chunk__14854_15896.cljs$core$IIndexed$_nth$arity$2(null,i__14856_15898);
var script_tag_15901 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__14871_15900,(0),null);
var script_body_15902 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__14871_15900,(1),null);
eval(script_body_15902);


var G__15903 = seq__14853_15895;
var G__15904 = chunk__14854_15896;
var G__15905 = count__14855_15897;
var G__15906 = (i__14856_15898 + (1));
seq__14853_15895 = G__15903;
chunk__14854_15896 = G__15904;
count__14855_15897 = G__15905;
i__14856_15898 = G__15906;
continue;
} else {
var temp__5804__auto___15907 = cljs.core.seq(seq__14853_15895);
if(temp__5804__auto___15907){
var seq__14853_15908__$1 = temp__5804__auto___15907;
if(cljs.core.chunked_seq_QMARK_(seq__14853_15908__$1)){
var c__5525__auto___15909 = cljs.core.chunk_first(seq__14853_15908__$1);
var G__15910 = cljs.core.chunk_rest(seq__14853_15908__$1);
var G__15911 = c__5525__auto___15909;
var G__15912 = cljs.core.count(c__5525__auto___15909);
var G__15913 = (0);
seq__14853_15895 = G__15910;
chunk__14854_15896 = G__15911;
count__14855_15897 = G__15912;
i__14856_15898 = G__15913;
continue;
} else {
var vec__14874_15915 = cljs.core.first(seq__14853_15908__$1);
var script_tag_15916 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__14874_15915,(0),null);
var script_body_15917 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__14874_15915,(1),null);
eval(script_body_15917);


var G__15920 = cljs.core.next(seq__14853_15908__$1);
var G__15921 = null;
var G__15922 = (0);
var G__15923 = (0);
seq__14853_15895 = G__15920;
chunk__14854_15896 = G__15921;
count__14855_15897 = G__15922;
i__14856_15898 = G__15923;
continue;
}
} else {
}
}
break;
}

return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (s__$1,p__14877){
var vec__14878 = p__14877;
var script_tag = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__14878,(0),null);
var script_body = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__14878,(1),null);
return clojure.string.replace(s__$1,script_tag,"");
}),s,scripts);
});
shadow.dom.str__GT_fragment = (function shadow$dom$str__GT_fragment(s){
var el = document.createElement("div");
(el.innerHTML = s);

return (new shadow.dom.NativeColl(goog.dom.childrenToNode_(document,el)));
});
shadow.dom.node_name = (function shadow$dom$node_name(el){
return shadow.dom.dom_node(el).nodeName;
});
shadow.dom.ancestor_by_class = (function shadow$dom$ancestor_by_class(el,cls){
return goog.dom.getAncestorByClass(shadow.dom.dom_node(el),cls);
});
shadow.dom.ancestor_by_tag = (function shadow$dom$ancestor_by_tag(var_args){
var G__14889 = arguments.length;
switch (G__14889) {
case 2:
return shadow.dom.ancestor_by_tag.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return shadow.dom.ancestor_by_tag.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.ancestor_by_tag.cljs$core$IFn$_invoke$arity$2 = (function (el,tag){
return goog.dom.getAncestorByTagNameAndClass(shadow.dom.dom_node(el),cljs.core.name(tag));
}));

(shadow.dom.ancestor_by_tag.cljs$core$IFn$_invoke$arity$3 = (function (el,tag,cls){
return goog.dom.getAncestorByTagNameAndClass(shadow.dom.dom_node(el),cljs.core.name(tag),cljs.core.name(cls));
}));

(shadow.dom.ancestor_by_tag.cljs$lang$maxFixedArity = 3);

shadow.dom.get_value = (function shadow$dom$get_value(dom){
return goog.dom.forms.getValue(shadow.dom.dom_node(dom));
});
shadow.dom.set_value = (function shadow$dom$set_value(dom,value){
return goog.dom.forms.setValue(shadow.dom.dom_node(dom),value);
});
shadow.dom.px = (function shadow$dom$px(value){
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1((value | (0))),"px"].join('');
});
shadow.dom.pct = (function shadow$dom$pct(value){
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1(value),"%"].join('');
});
shadow.dom.remove_style_STAR_ = (function shadow$dom$remove_style_STAR_(el,style){
return el.style.removeProperty(cljs.core.name(style));
});
shadow.dom.remove_style = (function shadow$dom$remove_style(el,style){
var el__$1 = shadow.dom.dom_node(el);
return shadow.dom.remove_style_STAR_(el__$1,style);
});
shadow.dom.remove_styles = (function shadow$dom$remove_styles(el,style_keys){
var el__$1 = shadow.dom.dom_node(el);
var seq__14917 = cljs.core.seq(style_keys);
var chunk__14918 = null;
var count__14919 = (0);
var i__14920 = (0);
while(true){
if((i__14920 < count__14919)){
var it = chunk__14918.cljs$core$IIndexed$_nth$arity$2(null,i__14920);
shadow.dom.remove_style_STAR_(el__$1,it);


var G__15956 = seq__14917;
var G__15957 = chunk__14918;
var G__15958 = count__14919;
var G__15959 = (i__14920 + (1));
seq__14917 = G__15956;
chunk__14918 = G__15957;
count__14919 = G__15958;
i__14920 = G__15959;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__14917);
if(temp__5804__auto__){
var seq__14917__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__14917__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__14917__$1);
var G__15961 = cljs.core.chunk_rest(seq__14917__$1);
var G__15962 = c__5525__auto__;
var G__15963 = cljs.core.count(c__5525__auto__);
var G__15964 = (0);
seq__14917 = G__15961;
chunk__14918 = G__15962;
count__14919 = G__15963;
i__14920 = G__15964;
continue;
} else {
var it = cljs.core.first(seq__14917__$1);
shadow.dom.remove_style_STAR_(el__$1,it);


var G__15965 = cljs.core.next(seq__14917__$1);
var G__15966 = null;
var G__15967 = (0);
var G__15968 = (0);
seq__14917 = G__15965;
chunk__14918 = G__15966;
count__14919 = G__15967;
i__14920 = G__15968;
continue;
}
} else {
return null;
}
}
break;
}
});

/**
* @constructor
 * @implements {cljs.core.IRecord}
 * @implements {cljs.core.IKVReduce}
 * @implements {cljs.core.IEquiv}
 * @implements {cljs.core.IHash}
 * @implements {cljs.core.ICollection}
 * @implements {cljs.core.ICounted}
 * @implements {cljs.core.ISeqable}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.ICloneable}
 * @implements {cljs.core.IPrintWithWriter}
 * @implements {cljs.core.IIterable}
 * @implements {cljs.core.IWithMeta}
 * @implements {cljs.core.IAssociative}
 * @implements {cljs.core.IMap}
 * @implements {cljs.core.ILookup}
*/
shadow.dom.Coordinate = (function (x,y,__meta,__extmap,__hash){
this.x = x;
this.y = y;
this.__meta = __meta;
this.__extmap = __extmap;
this.__hash = __hash;
this.cljs$lang$protocol_mask$partition0$ = 2230716170;
this.cljs$lang$protocol_mask$partition1$ = 139264;
});
(shadow.dom.Coordinate.prototype.cljs$core$ILookup$_lookup$arity$2 = (function (this__5300__auto__,k__5301__auto__){
var self__ = this;
var this__5300__auto____$1 = this;
return this__5300__auto____$1.cljs$core$ILookup$_lookup$arity$3(null,k__5301__auto__,null);
}));

(shadow.dom.Coordinate.prototype.cljs$core$ILookup$_lookup$arity$3 = (function (this__5302__auto__,k14946,else__5303__auto__){
var self__ = this;
var this__5302__auto____$1 = this;
var G__14959 = k14946;
var G__14959__$1 = (((G__14959 instanceof cljs.core.Keyword))?G__14959.fqn:null);
switch (G__14959__$1) {
case "x":
return self__.x;

break;
case "y":
return self__.y;

break;
default:
return cljs.core.get.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k14946,else__5303__auto__);

}
}));

(shadow.dom.Coordinate.prototype.cljs$core$IKVReduce$_kv_reduce$arity$3 = (function (this__5320__auto__,f__5321__auto__,init__5322__auto__){
var self__ = this;
var this__5320__auto____$1 = this;
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (ret__5323__auto__,p__14962){
var vec__14963 = p__14962;
var k__5324__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__14963,(0),null);
var v__5325__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__14963,(1),null);
return (f__5321__auto__.cljs$core$IFn$_invoke$arity$3 ? f__5321__auto__.cljs$core$IFn$_invoke$arity$3(ret__5323__auto__,k__5324__auto__,v__5325__auto__) : f__5321__auto__.call(null,ret__5323__auto__,k__5324__auto__,v__5325__auto__));
}),init__5322__auto__,this__5320__auto____$1);
}));

(shadow.dom.Coordinate.prototype.cljs$core$IPrintWithWriter$_pr_writer$arity$3 = (function (this__5315__auto__,writer__5316__auto__,opts__5317__auto__){
var self__ = this;
var this__5315__auto____$1 = this;
var pr_pair__5318__auto__ = (function (keyval__5319__auto__){
return cljs.core.pr_sequential_writer(writer__5316__auto__,cljs.core.pr_writer,""," ","",opts__5317__auto__,keyval__5319__auto__);
});
return cljs.core.pr_sequential_writer(writer__5316__auto__,pr_pair__5318__auto__,"#shadow.dom.Coordinate{",", ","}",opts__5317__auto__,cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"x","x",2099068185),self__.x],null)),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"y","y",-1757859776),self__.y],null))], null),self__.__extmap));
}));

(shadow.dom.Coordinate.prototype.cljs$core$IIterable$_iterator$arity$1 = (function (G__14945){
var self__ = this;
var G__14945__$1 = this;
return (new cljs.core.RecordIter((0),G__14945__$1,2,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"x","x",2099068185),new cljs.core.Keyword(null,"y","y",-1757859776)], null),(cljs.core.truth_(self__.__extmap)?cljs.core._iterator(self__.__extmap):cljs.core.nil_iter())));
}));

(shadow.dom.Coordinate.prototype.cljs$core$IMeta$_meta$arity$1 = (function (this__5298__auto__){
var self__ = this;
var this__5298__auto____$1 = this;
return self__.__meta;
}));

(shadow.dom.Coordinate.prototype.cljs$core$ICloneable$_clone$arity$1 = (function (this__5295__auto__){
var self__ = this;
var this__5295__auto____$1 = this;
return (new shadow.dom.Coordinate(self__.x,self__.y,self__.__meta,self__.__extmap,self__.__hash));
}));

(shadow.dom.Coordinate.prototype.cljs$core$ICounted$_count$arity$1 = (function (this__5304__auto__){
var self__ = this;
var this__5304__auto____$1 = this;
return (2 + cljs.core.count(self__.__extmap));
}));

(shadow.dom.Coordinate.prototype.cljs$core$IHash$_hash$arity$1 = (function (this__5296__auto__){
var self__ = this;
var this__5296__auto____$1 = this;
var h__5111__auto__ = self__.__hash;
if((!((h__5111__auto__ == null)))){
return h__5111__auto__;
} else {
var h__5111__auto____$1 = (function (coll__5297__auto__){
return (145542109 ^ cljs.core.hash_unordered_coll(coll__5297__auto__));
})(this__5296__auto____$1);
(self__.__hash = h__5111__auto____$1);

return h__5111__auto____$1;
}
}));

(shadow.dom.Coordinate.prototype.cljs$core$IEquiv$_equiv$arity$2 = (function (this14947,other14948){
var self__ = this;
var this14947__$1 = this;
return (((!((other14948 == null)))) && ((((this14947__$1.constructor === other14948.constructor)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this14947__$1.x,other14948.x)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this14947__$1.y,other14948.y)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this14947__$1.__extmap,other14948.__extmap)))))))));
}));

(shadow.dom.Coordinate.prototype.cljs$core$IMap$_dissoc$arity$2 = (function (this__5310__auto__,k__5311__auto__){
var self__ = this;
var this__5310__auto____$1 = this;
if(cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"y","y",-1757859776),null,new cljs.core.Keyword(null,"x","x",2099068185),null], null), null),k__5311__auto__)){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(cljs.core._with_meta(cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,this__5310__auto____$1),self__.__meta),k__5311__auto__);
} else {
return (new shadow.dom.Coordinate(self__.x,self__.y,self__.__meta,cljs.core.not_empty(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(self__.__extmap,k__5311__auto__)),null));
}
}));

(shadow.dom.Coordinate.prototype.cljs$core$IAssociative$_contains_key_QMARK_$arity$2 = (function (this__5307__auto__,k14946){
var self__ = this;
var this__5307__auto____$1 = this;
var G__14984 = k14946;
var G__14984__$1 = (((G__14984 instanceof cljs.core.Keyword))?G__14984.fqn:null);
switch (G__14984__$1) {
case "x":
case "y":
return true;

break;
default:
return cljs.core.contains_QMARK_(self__.__extmap,k14946);

}
}));

(shadow.dom.Coordinate.prototype.cljs$core$IAssociative$_assoc$arity$3 = (function (this__5308__auto__,k__5309__auto__,G__14945){
var self__ = this;
var this__5308__auto____$1 = this;
var pred__14988 = cljs.core.keyword_identical_QMARK_;
var expr__14989 = k__5309__auto__;
if(cljs.core.truth_((pred__14988.cljs$core$IFn$_invoke$arity$2 ? pred__14988.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"x","x",2099068185),expr__14989) : pred__14988.call(null,new cljs.core.Keyword(null,"x","x",2099068185),expr__14989)))){
return (new shadow.dom.Coordinate(G__14945,self__.y,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__14988.cljs$core$IFn$_invoke$arity$2 ? pred__14988.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"y","y",-1757859776),expr__14989) : pred__14988.call(null,new cljs.core.Keyword(null,"y","y",-1757859776),expr__14989)))){
return (new shadow.dom.Coordinate(self__.x,G__14945,self__.__meta,self__.__extmap,null));
} else {
return (new shadow.dom.Coordinate(self__.x,self__.y,self__.__meta,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k__5309__auto__,G__14945),null));
}
}
}));

(shadow.dom.Coordinate.prototype.cljs$core$ISeqable$_seq$arity$1 = (function (this__5313__auto__){
var self__ = this;
var this__5313__auto____$1 = this;
return cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.MapEntry(new cljs.core.Keyword(null,"x","x",2099068185),self__.x,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"y","y",-1757859776),self__.y,null))], null),self__.__extmap));
}));

(shadow.dom.Coordinate.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (this__5299__auto__,G__14945){
var self__ = this;
var this__5299__auto____$1 = this;
return (new shadow.dom.Coordinate(self__.x,self__.y,G__14945,self__.__extmap,self__.__hash));
}));

(shadow.dom.Coordinate.prototype.cljs$core$ICollection$_conj$arity$2 = (function (this__5305__auto__,entry__5306__auto__){
var self__ = this;
var this__5305__auto____$1 = this;
if(cljs.core.vector_QMARK_(entry__5306__auto__)){
return this__5305__auto____$1.cljs$core$IAssociative$_assoc$arity$3(null,cljs.core._nth(entry__5306__auto__,(0)),cljs.core._nth(entry__5306__auto__,(1)));
} else {
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(cljs.core._conj,this__5305__auto____$1,entry__5306__auto__);
}
}));

(shadow.dom.Coordinate.getBasis = (function (){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"x","x",-555367584,null),new cljs.core.Symbol(null,"y","y",-117328249,null)], null);
}));

(shadow.dom.Coordinate.cljs$lang$type = true);

(shadow.dom.Coordinate.cljs$lang$ctorPrSeq = (function (this__5346__auto__){
return (new cljs.core.List(null,"shadow.dom/Coordinate",null,(1),null));
}));

(shadow.dom.Coordinate.cljs$lang$ctorPrWriter = (function (this__5346__auto__,writer__5347__auto__){
return cljs.core._write(writer__5347__auto__,"shadow.dom/Coordinate");
}));

/**
 * Positional factory function for shadow.dom/Coordinate.
 */
shadow.dom.__GT_Coordinate = (function shadow$dom$__GT_Coordinate(x,y){
return (new shadow.dom.Coordinate(x,y,null,null,null));
});

/**
 * Factory function for shadow.dom/Coordinate, taking a map of keywords to field values.
 */
shadow.dom.map__GT_Coordinate = (function shadow$dom$map__GT_Coordinate(G__14950){
var extmap__5342__auto__ = (function (){var G__14999 = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$variadic(G__14950,new cljs.core.Keyword(null,"x","x",2099068185),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"y","y",-1757859776)], 0));
if(cljs.core.record_QMARK_(G__14950)){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,G__14999);
} else {
return G__14999;
}
})();
return (new shadow.dom.Coordinate(new cljs.core.Keyword(null,"x","x",2099068185).cljs$core$IFn$_invoke$arity$1(G__14950),new cljs.core.Keyword(null,"y","y",-1757859776).cljs$core$IFn$_invoke$arity$1(G__14950),null,cljs.core.not_empty(extmap__5342__auto__),null));
});

shadow.dom.get_position = (function shadow$dom$get_position(el){
var pos = goog.style.getPosition(shadow.dom.dom_node(el));
return shadow.dom.__GT_Coordinate(pos.x,pos.y);
});
shadow.dom.get_client_position = (function shadow$dom$get_client_position(el){
var pos = goog.style.getClientPosition(shadow.dom.dom_node(el));
return shadow.dom.__GT_Coordinate(pos.x,pos.y);
});
shadow.dom.get_page_offset = (function shadow$dom$get_page_offset(el){
var pos = goog.style.getPageOffset(shadow.dom.dom_node(el));
return shadow.dom.__GT_Coordinate(pos.x,pos.y);
});

/**
* @constructor
 * @implements {cljs.core.IRecord}
 * @implements {cljs.core.IKVReduce}
 * @implements {cljs.core.IEquiv}
 * @implements {cljs.core.IHash}
 * @implements {cljs.core.ICollection}
 * @implements {cljs.core.ICounted}
 * @implements {cljs.core.ISeqable}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.ICloneable}
 * @implements {cljs.core.IPrintWithWriter}
 * @implements {cljs.core.IIterable}
 * @implements {cljs.core.IWithMeta}
 * @implements {cljs.core.IAssociative}
 * @implements {cljs.core.IMap}
 * @implements {cljs.core.ILookup}
*/
shadow.dom.Size = (function (w,h,__meta,__extmap,__hash){
this.w = w;
this.h = h;
this.__meta = __meta;
this.__extmap = __extmap;
this.__hash = __hash;
this.cljs$lang$protocol_mask$partition0$ = 2230716170;
this.cljs$lang$protocol_mask$partition1$ = 139264;
});
(shadow.dom.Size.prototype.cljs$core$ILookup$_lookup$arity$2 = (function (this__5300__auto__,k__5301__auto__){
var self__ = this;
var this__5300__auto____$1 = this;
return this__5300__auto____$1.cljs$core$ILookup$_lookup$arity$3(null,k__5301__auto__,null);
}));

(shadow.dom.Size.prototype.cljs$core$ILookup$_lookup$arity$3 = (function (this__5302__auto__,k15005,else__5303__auto__){
var self__ = this;
var this__5302__auto____$1 = this;
var G__15017 = k15005;
var G__15017__$1 = (((G__15017 instanceof cljs.core.Keyword))?G__15017.fqn:null);
switch (G__15017__$1) {
case "w":
return self__.w;

break;
case "h":
return self__.h;

break;
default:
return cljs.core.get.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k15005,else__5303__auto__);

}
}));

(shadow.dom.Size.prototype.cljs$core$IKVReduce$_kv_reduce$arity$3 = (function (this__5320__auto__,f__5321__auto__,init__5322__auto__){
var self__ = this;
var this__5320__auto____$1 = this;
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (ret__5323__auto__,p__15021){
var vec__15025 = p__15021;
var k__5324__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15025,(0),null);
var v__5325__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15025,(1),null);
return (f__5321__auto__.cljs$core$IFn$_invoke$arity$3 ? f__5321__auto__.cljs$core$IFn$_invoke$arity$3(ret__5323__auto__,k__5324__auto__,v__5325__auto__) : f__5321__auto__.call(null,ret__5323__auto__,k__5324__auto__,v__5325__auto__));
}),init__5322__auto__,this__5320__auto____$1);
}));

(shadow.dom.Size.prototype.cljs$core$IPrintWithWriter$_pr_writer$arity$3 = (function (this__5315__auto__,writer__5316__auto__,opts__5317__auto__){
var self__ = this;
var this__5315__auto____$1 = this;
var pr_pair__5318__auto__ = (function (keyval__5319__auto__){
return cljs.core.pr_sequential_writer(writer__5316__auto__,cljs.core.pr_writer,""," ","",opts__5317__auto__,keyval__5319__auto__);
});
return cljs.core.pr_sequential_writer(writer__5316__auto__,pr_pair__5318__auto__,"#shadow.dom.Size{",", ","}",opts__5317__auto__,cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"w","w",354169001),self__.w],null)),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"h","h",1109658740),self__.h],null))], null),self__.__extmap));
}));

(shadow.dom.Size.prototype.cljs$core$IIterable$_iterator$arity$1 = (function (G__15004){
var self__ = this;
var G__15004__$1 = this;
return (new cljs.core.RecordIter((0),G__15004__$1,2,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"w","w",354169001),new cljs.core.Keyword(null,"h","h",1109658740)], null),(cljs.core.truth_(self__.__extmap)?cljs.core._iterator(self__.__extmap):cljs.core.nil_iter())));
}));

(shadow.dom.Size.prototype.cljs$core$IMeta$_meta$arity$1 = (function (this__5298__auto__){
var self__ = this;
var this__5298__auto____$1 = this;
return self__.__meta;
}));

(shadow.dom.Size.prototype.cljs$core$ICloneable$_clone$arity$1 = (function (this__5295__auto__){
var self__ = this;
var this__5295__auto____$1 = this;
return (new shadow.dom.Size(self__.w,self__.h,self__.__meta,self__.__extmap,self__.__hash));
}));

(shadow.dom.Size.prototype.cljs$core$ICounted$_count$arity$1 = (function (this__5304__auto__){
var self__ = this;
var this__5304__auto____$1 = this;
return (2 + cljs.core.count(self__.__extmap));
}));

(shadow.dom.Size.prototype.cljs$core$IHash$_hash$arity$1 = (function (this__5296__auto__){
var self__ = this;
var this__5296__auto____$1 = this;
var h__5111__auto__ = self__.__hash;
if((!((h__5111__auto__ == null)))){
return h__5111__auto__;
} else {
var h__5111__auto____$1 = (function (coll__5297__auto__){
return (-1228019642 ^ cljs.core.hash_unordered_coll(coll__5297__auto__));
})(this__5296__auto____$1);
(self__.__hash = h__5111__auto____$1);

return h__5111__auto____$1;
}
}));

(shadow.dom.Size.prototype.cljs$core$IEquiv$_equiv$arity$2 = (function (this15006,other15007){
var self__ = this;
var this15006__$1 = this;
return (((!((other15007 == null)))) && ((((this15006__$1.constructor === other15007.constructor)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this15006__$1.w,other15007.w)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this15006__$1.h,other15007.h)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this15006__$1.__extmap,other15007.__extmap)))))))));
}));

(shadow.dom.Size.prototype.cljs$core$IMap$_dissoc$arity$2 = (function (this__5310__auto__,k__5311__auto__){
var self__ = this;
var this__5310__auto____$1 = this;
if(cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"w","w",354169001),null,new cljs.core.Keyword(null,"h","h",1109658740),null], null), null),k__5311__auto__)){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(cljs.core._with_meta(cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,this__5310__auto____$1),self__.__meta),k__5311__auto__);
} else {
return (new shadow.dom.Size(self__.w,self__.h,self__.__meta,cljs.core.not_empty(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(self__.__extmap,k__5311__auto__)),null));
}
}));

(shadow.dom.Size.prototype.cljs$core$IAssociative$_contains_key_QMARK_$arity$2 = (function (this__5307__auto__,k15005){
var self__ = this;
var this__5307__auto____$1 = this;
var G__15041 = k15005;
var G__15041__$1 = (((G__15041 instanceof cljs.core.Keyword))?G__15041.fqn:null);
switch (G__15041__$1) {
case "w":
case "h":
return true;

break;
default:
return cljs.core.contains_QMARK_(self__.__extmap,k15005);

}
}));

(shadow.dom.Size.prototype.cljs$core$IAssociative$_assoc$arity$3 = (function (this__5308__auto__,k__5309__auto__,G__15004){
var self__ = this;
var this__5308__auto____$1 = this;
var pred__15043 = cljs.core.keyword_identical_QMARK_;
var expr__15044 = k__5309__auto__;
if(cljs.core.truth_((pred__15043.cljs$core$IFn$_invoke$arity$2 ? pred__15043.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"w","w",354169001),expr__15044) : pred__15043.call(null,new cljs.core.Keyword(null,"w","w",354169001),expr__15044)))){
return (new shadow.dom.Size(G__15004,self__.h,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__15043.cljs$core$IFn$_invoke$arity$2 ? pred__15043.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"h","h",1109658740),expr__15044) : pred__15043.call(null,new cljs.core.Keyword(null,"h","h",1109658740),expr__15044)))){
return (new shadow.dom.Size(self__.w,G__15004,self__.__meta,self__.__extmap,null));
} else {
return (new shadow.dom.Size(self__.w,self__.h,self__.__meta,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k__5309__auto__,G__15004),null));
}
}
}));

(shadow.dom.Size.prototype.cljs$core$ISeqable$_seq$arity$1 = (function (this__5313__auto__){
var self__ = this;
var this__5313__auto____$1 = this;
return cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.MapEntry(new cljs.core.Keyword(null,"w","w",354169001),self__.w,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"h","h",1109658740),self__.h,null))], null),self__.__extmap));
}));

(shadow.dom.Size.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (this__5299__auto__,G__15004){
var self__ = this;
var this__5299__auto____$1 = this;
return (new shadow.dom.Size(self__.w,self__.h,G__15004,self__.__extmap,self__.__hash));
}));

(shadow.dom.Size.prototype.cljs$core$ICollection$_conj$arity$2 = (function (this__5305__auto__,entry__5306__auto__){
var self__ = this;
var this__5305__auto____$1 = this;
if(cljs.core.vector_QMARK_(entry__5306__auto__)){
return this__5305__auto____$1.cljs$core$IAssociative$_assoc$arity$3(null,cljs.core._nth(entry__5306__auto__,(0)),cljs.core._nth(entry__5306__auto__,(1)));
} else {
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(cljs.core._conj,this__5305__auto____$1,entry__5306__auto__);
}
}));

(shadow.dom.Size.getBasis = (function (){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"w","w",1994700528,null),new cljs.core.Symbol(null,"h","h",-1544777029,null)], null);
}));

(shadow.dom.Size.cljs$lang$type = true);

(shadow.dom.Size.cljs$lang$ctorPrSeq = (function (this__5346__auto__){
return (new cljs.core.List(null,"shadow.dom/Size",null,(1),null));
}));

(shadow.dom.Size.cljs$lang$ctorPrWriter = (function (this__5346__auto__,writer__5347__auto__){
return cljs.core._write(writer__5347__auto__,"shadow.dom/Size");
}));

/**
 * Positional factory function for shadow.dom/Size.
 */
shadow.dom.__GT_Size = (function shadow$dom$__GT_Size(w,h){
return (new shadow.dom.Size(w,h,null,null,null));
});

/**
 * Factory function for shadow.dom/Size, taking a map of keywords to field values.
 */
shadow.dom.map__GT_Size = (function shadow$dom$map__GT_Size(G__15008){
var extmap__5342__auto__ = (function (){var G__15054 = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$variadic(G__15008,new cljs.core.Keyword(null,"w","w",354169001),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"h","h",1109658740)], 0));
if(cljs.core.record_QMARK_(G__15008)){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,G__15054);
} else {
return G__15054;
}
})();
return (new shadow.dom.Size(new cljs.core.Keyword(null,"w","w",354169001).cljs$core$IFn$_invoke$arity$1(G__15008),new cljs.core.Keyword(null,"h","h",1109658740).cljs$core$IFn$_invoke$arity$1(G__15008),null,cljs.core.not_empty(extmap__5342__auto__),null));
});

shadow.dom.size__GT_clj = (function shadow$dom$size__GT_clj(size){
return (new shadow.dom.Size(size.width,size.height,null,null,null));
});
shadow.dom.get_size = (function shadow$dom$get_size(el){
return shadow.dom.size__GT_clj(goog.style.getSize(shadow.dom.dom_node(el)));
});
shadow.dom.get_height = (function shadow$dom$get_height(el){
return shadow.dom.get_size(el).h;
});
shadow.dom.get_viewport_size = (function shadow$dom$get_viewport_size(){
return shadow.dom.size__GT_clj(goog.dom.getViewportSize());
});
shadow.dom.first_child = (function shadow$dom$first_child(el){
return (shadow.dom.dom_node(el).children[(0)]);
});
shadow.dom.select_option_values = (function shadow$dom$select_option_values(el){
var native$ = shadow.dom.dom_node(el);
var opts = (native$["options"]);
var a__5590__auto__ = opts;
var l__5591__auto__ = a__5590__auto__.length;
var i = (0);
var ret = cljs.core.PersistentVector.EMPTY;
while(true){
if((i < l__5591__auto__)){
var G__16115 = (i + (1));
var G__16116 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(ret,(opts[i]["value"]));
i = G__16115;
ret = G__16116;
continue;
} else {
return ret;
}
break;
}
});
shadow.dom.build_url = (function shadow$dom$build_url(path,query_params){
if(cljs.core.empty_QMARK_(query_params)){
return path;
} else {
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1(path),"?",clojure.string.join.cljs$core$IFn$_invoke$arity$2("&",cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p__15083){
var vec__15084 = p__15083;
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15084,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15084,(1),null);
return [cljs.core.name(k),"=",cljs.core.str.cljs$core$IFn$_invoke$arity$1(encodeURIComponent(cljs.core.str.cljs$core$IFn$_invoke$arity$1(v)))].join('');
}),query_params))].join('');
}
});
shadow.dom.redirect = (function shadow$dom$redirect(var_args){
var G__15093 = arguments.length;
switch (G__15093) {
case 1:
return shadow.dom.redirect.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.redirect.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.redirect.cljs$core$IFn$_invoke$arity$1 = (function (path){
return shadow.dom.redirect.cljs$core$IFn$_invoke$arity$2(path,cljs.core.PersistentArrayMap.EMPTY);
}));

(shadow.dom.redirect.cljs$core$IFn$_invoke$arity$2 = (function (path,query_params){
return (document["location"]["href"] = shadow.dom.build_url(path,query_params));
}));

(shadow.dom.redirect.cljs$lang$maxFixedArity = 2);

shadow.dom.reload_BANG_ = (function shadow$dom$reload_BANG_(){
return (document.location.href = document.location.href);
});
shadow.dom.tag_name = (function shadow$dom$tag_name(el){
var dom = shadow.dom.dom_node(el);
return dom.tagName;
});
shadow.dom.insert_after = (function shadow$dom$insert_after(ref,new$){
var new_node = shadow.dom.dom_node(new$);
goog.dom.insertSiblingAfter(new_node,shadow.dom.dom_node(ref));

return new_node;
});
shadow.dom.insert_before = (function shadow$dom$insert_before(ref,new$){
var new_node = shadow.dom.dom_node(new$);
goog.dom.insertSiblingBefore(new_node,shadow.dom.dom_node(ref));

return new_node;
});
shadow.dom.insert_first = (function shadow$dom$insert_first(ref,new$){
var temp__5802__auto__ = shadow.dom.dom_node(ref).firstChild;
if(cljs.core.truth_(temp__5802__auto__)){
var child = temp__5802__auto__;
return shadow.dom.insert_before(child,new$);
} else {
return shadow.dom.append.cljs$core$IFn$_invoke$arity$2(ref,new$);
}
});
shadow.dom.index_of = (function shadow$dom$index_of(el){
var el__$1 = shadow.dom.dom_node(el);
var i = (0);
while(true){
var ps = el__$1.previousSibling;
if((ps == null)){
return i;
} else {
var G__16127 = ps;
var G__16128 = (i + (1));
el__$1 = G__16127;
i = G__16128;
continue;
}
break;
}
});
shadow.dom.get_parent = (function shadow$dom$get_parent(el){
return goog.dom.getParentElement(shadow.dom.dom_node(el));
});
shadow.dom.parents = (function shadow$dom$parents(el){
var parent = shadow.dom.get_parent(el);
if(cljs.core.truth_(parent)){
return cljs.core.cons(parent,(new cljs.core.LazySeq(null,(function (){
return (shadow.dom.parents.cljs$core$IFn$_invoke$arity$1 ? shadow.dom.parents.cljs$core$IFn$_invoke$arity$1(parent) : shadow.dom.parents.call(null,parent));
}),null,null)));
} else {
return null;
}
});
shadow.dom.matches = (function shadow$dom$matches(el,sel){
return shadow.dom.dom_node(el).matches(sel);
});
shadow.dom.get_next_sibling = (function shadow$dom$get_next_sibling(el){
return goog.dom.getNextElementSibling(shadow.dom.dom_node(el));
});
shadow.dom.get_previous_sibling = (function shadow$dom$get_previous_sibling(el){
return goog.dom.getPreviousElementSibling(shadow.dom.dom_node(el));
});
shadow.dom.xmlns = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 2, ["svg","http://www.w3.org/2000/svg","xlink","http://www.w3.org/1999/xlink"], null));
shadow.dom.create_svg_node = (function shadow$dom$create_svg_node(tag_def,props){
var vec__15114 = shadow.dom.parse_tag(tag_def);
var tag_name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15114,(0),null);
var tag_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15114,(1),null);
var tag_classes = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15114,(2),null);
var el = document.createElementNS("http://www.w3.org/2000/svg",tag_name);
if(cljs.core.truth_(tag_id)){
el.setAttribute("id",tag_id);
} else {
}

if(cljs.core.truth_(tag_classes)){
el.setAttribute("class",shadow.dom.merge_class_string(new cljs.core.Keyword(null,"class","class",-2030961996).cljs$core$IFn$_invoke$arity$1(props),tag_classes));
} else {
}

var seq__15118_16142 = cljs.core.seq(props);
var chunk__15119_16143 = null;
var count__15120_16144 = (0);
var i__15121_16145 = (0);
while(true){
if((i__15121_16145 < count__15120_16144)){
var vec__15131_16149 = chunk__15119_16143.cljs$core$IIndexed$_nth$arity$2(null,i__15121_16145);
var k_16150 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15131_16149,(0),null);
var v_16151 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15131_16149,(1),null);
el.setAttributeNS((function (){var temp__5804__auto__ = cljs.core.namespace(k_16150);
if(cljs.core.truth_(temp__5804__auto__)){
var ns = temp__5804__auto__;
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(shadow.dom.xmlns),ns);
} else {
return null;
}
})(),cljs.core.name(k_16150),v_16151);


var G__16154 = seq__15118_16142;
var G__16155 = chunk__15119_16143;
var G__16156 = count__15120_16144;
var G__16157 = (i__15121_16145 + (1));
seq__15118_16142 = G__16154;
chunk__15119_16143 = G__16155;
count__15120_16144 = G__16156;
i__15121_16145 = G__16157;
continue;
} else {
var temp__5804__auto___16158 = cljs.core.seq(seq__15118_16142);
if(temp__5804__auto___16158){
var seq__15118_16159__$1 = temp__5804__auto___16158;
if(cljs.core.chunked_seq_QMARK_(seq__15118_16159__$1)){
var c__5525__auto___16161 = cljs.core.chunk_first(seq__15118_16159__$1);
var G__16162 = cljs.core.chunk_rest(seq__15118_16159__$1);
var G__16163 = c__5525__auto___16161;
var G__16164 = cljs.core.count(c__5525__auto___16161);
var G__16165 = (0);
seq__15118_16142 = G__16162;
chunk__15119_16143 = G__16163;
count__15120_16144 = G__16164;
i__15121_16145 = G__16165;
continue;
} else {
var vec__15139_16169 = cljs.core.first(seq__15118_16159__$1);
var k_16170 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15139_16169,(0),null);
var v_16171 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15139_16169,(1),null);
el.setAttributeNS((function (){var temp__5804__auto____$1 = cljs.core.namespace(k_16170);
if(cljs.core.truth_(temp__5804__auto____$1)){
var ns = temp__5804__auto____$1;
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(shadow.dom.xmlns),ns);
} else {
return null;
}
})(),cljs.core.name(k_16170),v_16171);


var G__16178 = cljs.core.next(seq__15118_16159__$1);
var G__16179 = null;
var G__16180 = (0);
var G__16181 = (0);
seq__15118_16142 = G__16178;
chunk__15119_16143 = G__16179;
count__15120_16144 = G__16180;
i__15121_16145 = G__16181;
continue;
}
} else {
}
}
break;
}

return el;
});
shadow.dom.svg_node = (function shadow$dom$svg_node(el){
if((el == null)){
return null;
} else {
if((((!((el == null))))?((((false) || ((cljs.core.PROTOCOL_SENTINEL === el.shadow$dom$SVGElement$))))?true:false):false)){
return el.shadow$dom$SVGElement$_to_svg$arity$1(null);
} else {
return el;

}
}
});
shadow.dom.make_svg_node = (function shadow$dom$make_svg_node(structure){
var vec__15160 = shadow.dom.destructure_node(shadow.dom.create_svg_node,structure);
var node = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15160,(0),null);
var node_children = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15160,(1),null);
var seq__15163_16186 = cljs.core.seq(node_children);
var chunk__15165_16187 = null;
var count__15166_16188 = (0);
var i__15167_16189 = (0);
while(true){
if((i__15167_16189 < count__15166_16188)){
var child_struct_16191 = chunk__15165_16187.cljs$core$IIndexed$_nth$arity$2(null,i__15167_16189);
if((!((child_struct_16191 == null)))){
if(typeof child_struct_16191 === 'string'){
var text_16192 = (node["textContent"]);
(node["textContent"] = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(text_16192),child_struct_16191].join(''));
} else {
var children_16193 = shadow.dom.svg_node(child_struct_16191);
if(cljs.core.seq_QMARK_(children_16193)){
var seq__15253_16194 = cljs.core.seq(children_16193);
var chunk__15255_16195 = null;
var count__15256_16196 = (0);
var i__15257_16197 = (0);
while(true){
if((i__15257_16197 < count__15256_16196)){
var child_16198 = chunk__15255_16195.cljs$core$IIndexed$_nth$arity$2(null,i__15257_16197);
if(cljs.core.truth_(child_16198)){
node.appendChild(child_16198);


var G__16202 = seq__15253_16194;
var G__16203 = chunk__15255_16195;
var G__16204 = count__15256_16196;
var G__16205 = (i__15257_16197 + (1));
seq__15253_16194 = G__16202;
chunk__15255_16195 = G__16203;
count__15256_16196 = G__16204;
i__15257_16197 = G__16205;
continue;
} else {
var G__16206 = seq__15253_16194;
var G__16207 = chunk__15255_16195;
var G__16208 = count__15256_16196;
var G__16209 = (i__15257_16197 + (1));
seq__15253_16194 = G__16206;
chunk__15255_16195 = G__16207;
count__15256_16196 = G__16208;
i__15257_16197 = G__16209;
continue;
}
} else {
var temp__5804__auto___16211 = cljs.core.seq(seq__15253_16194);
if(temp__5804__auto___16211){
var seq__15253_16212__$1 = temp__5804__auto___16211;
if(cljs.core.chunked_seq_QMARK_(seq__15253_16212__$1)){
var c__5525__auto___16215 = cljs.core.chunk_first(seq__15253_16212__$1);
var G__16216 = cljs.core.chunk_rest(seq__15253_16212__$1);
var G__16217 = c__5525__auto___16215;
var G__16218 = cljs.core.count(c__5525__auto___16215);
var G__16219 = (0);
seq__15253_16194 = G__16216;
chunk__15255_16195 = G__16217;
count__15256_16196 = G__16218;
i__15257_16197 = G__16219;
continue;
} else {
var child_16220 = cljs.core.first(seq__15253_16212__$1);
if(cljs.core.truth_(child_16220)){
node.appendChild(child_16220);


var G__16223 = cljs.core.next(seq__15253_16212__$1);
var G__16226 = null;
var G__16227 = (0);
var G__16228 = (0);
seq__15253_16194 = G__16223;
chunk__15255_16195 = G__16226;
count__15256_16196 = G__16227;
i__15257_16197 = G__16228;
continue;
} else {
var G__16230 = cljs.core.next(seq__15253_16212__$1);
var G__16231 = null;
var G__16232 = (0);
var G__16234 = (0);
seq__15253_16194 = G__16230;
chunk__15255_16195 = G__16231;
count__15256_16196 = G__16232;
i__15257_16197 = G__16234;
continue;
}
}
} else {
}
}
break;
}
} else {
node.appendChild(children_16193);
}
}


var G__16237 = seq__15163_16186;
var G__16238 = chunk__15165_16187;
var G__16239 = count__15166_16188;
var G__16240 = (i__15167_16189 + (1));
seq__15163_16186 = G__16237;
chunk__15165_16187 = G__16238;
count__15166_16188 = G__16239;
i__15167_16189 = G__16240;
continue;
} else {
var G__16241 = seq__15163_16186;
var G__16242 = chunk__15165_16187;
var G__16243 = count__15166_16188;
var G__16244 = (i__15167_16189 + (1));
seq__15163_16186 = G__16241;
chunk__15165_16187 = G__16242;
count__15166_16188 = G__16243;
i__15167_16189 = G__16244;
continue;
}
} else {
var temp__5804__auto___16245 = cljs.core.seq(seq__15163_16186);
if(temp__5804__auto___16245){
var seq__15163_16246__$1 = temp__5804__auto___16245;
if(cljs.core.chunked_seq_QMARK_(seq__15163_16246__$1)){
var c__5525__auto___16247 = cljs.core.chunk_first(seq__15163_16246__$1);
var G__16248 = cljs.core.chunk_rest(seq__15163_16246__$1);
var G__16249 = c__5525__auto___16247;
var G__16250 = cljs.core.count(c__5525__auto___16247);
var G__16251 = (0);
seq__15163_16186 = G__16248;
chunk__15165_16187 = G__16249;
count__15166_16188 = G__16250;
i__15167_16189 = G__16251;
continue;
} else {
var child_struct_16252 = cljs.core.first(seq__15163_16246__$1);
if((!((child_struct_16252 == null)))){
if(typeof child_struct_16252 === 'string'){
var text_16253 = (node["textContent"]);
(node["textContent"] = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(text_16253),child_struct_16252].join(''));
} else {
var children_16254 = shadow.dom.svg_node(child_struct_16252);
if(cljs.core.seq_QMARK_(children_16254)){
var seq__15281_16255 = cljs.core.seq(children_16254);
var chunk__15283_16256 = null;
var count__15284_16257 = (0);
var i__15285_16258 = (0);
while(true){
if((i__15285_16258 < count__15284_16257)){
var child_16260 = chunk__15283_16256.cljs$core$IIndexed$_nth$arity$2(null,i__15285_16258);
if(cljs.core.truth_(child_16260)){
node.appendChild(child_16260);


var G__16261 = seq__15281_16255;
var G__16262 = chunk__15283_16256;
var G__16263 = count__15284_16257;
var G__16264 = (i__15285_16258 + (1));
seq__15281_16255 = G__16261;
chunk__15283_16256 = G__16262;
count__15284_16257 = G__16263;
i__15285_16258 = G__16264;
continue;
} else {
var G__16265 = seq__15281_16255;
var G__16266 = chunk__15283_16256;
var G__16267 = count__15284_16257;
var G__16268 = (i__15285_16258 + (1));
seq__15281_16255 = G__16265;
chunk__15283_16256 = G__16266;
count__15284_16257 = G__16267;
i__15285_16258 = G__16268;
continue;
}
} else {
var temp__5804__auto___16269__$1 = cljs.core.seq(seq__15281_16255);
if(temp__5804__auto___16269__$1){
var seq__15281_16270__$1 = temp__5804__auto___16269__$1;
if(cljs.core.chunked_seq_QMARK_(seq__15281_16270__$1)){
var c__5525__auto___16271 = cljs.core.chunk_first(seq__15281_16270__$1);
var G__16272 = cljs.core.chunk_rest(seq__15281_16270__$1);
var G__16273 = c__5525__auto___16271;
var G__16274 = cljs.core.count(c__5525__auto___16271);
var G__16275 = (0);
seq__15281_16255 = G__16272;
chunk__15283_16256 = G__16273;
count__15284_16257 = G__16274;
i__15285_16258 = G__16275;
continue;
} else {
var child_16277 = cljs.core.first(seq__15281_16270__$1);
if(cljs.core.truth_(child_16277)){
node.appendChild(child_16277);


var G__16278 = cljs.core.next(seq__15281_16270__$1);
var G__16279 = null;
var G__16280 = (0);
var G__16281 = (0);
seq__15281_16255 = G__16278;
chunk__15283_16256 = G__16279;
count__15284_16257 = G__16280;
i__15285_16258 = G__16281;
continue;
} else {
var G__16282 = cljs.core.next(seq__15281_16270__$1);
var G__16283 = null;
var G__16284 = (0);
var G__16285 = (0);
seq__15281_16255 = G__16282;
chunk__15283_16256 = G__16283;
count__15284_16257 = G__16284;
i__15285_16258 = G__16285;
continue;
}
}
} else {
}
}
break;
}
} else {
node.appendChild(children_16254);
}
}


var G__16288 = cljs.core.next(seq__15163_16246__$1);
var G__16289 = null;
var G__16290 = (0);
var G__16291 = (0);
seq__15163_16186 = G__16288;
chunk__15165_16187 = G__16289;
count__15166_16188 = G__16290;
i__15167_16189 = G__16291;
continue;
} else {
var G__16292 = cljs.core.next(seq__15163_16246__$1);
var G__16293 = null;
var G__16294 = (0);
var G__16295 = (0);
seq__15163_16186 = G__16292;
chunk__15165_16187 = G__16293;
count__15166_16188 = G__16294;
i__15167_16189 = G__16295;
continue;
}
}
} else {
}
}
break;
}

return node;
});
(shadow.dom.SVGElement["string"] = true);

(shadow.dom._to_svg["string"] = (function (this$){
if((this$ instanceof cljs.core.Keyword)){
return shadow.dom.make_svg_node(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [this$], null));
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("strings cannot be in svgs",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"this","this",-611633625),this$], null));
}
}));

(cljs.core.PersistentVector.prototype.shadow$dom$SVGElement$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.PersistentVector.prototype.shadow$dom$SVGElement$_to_svg$arity$1 = (function (this$){
var this$__$1 = this;
return shadow.dom.make_svg_node(this$__$1);
}));

(cljs.core.LazySeq.prototype.shadow$dom$SVGElement$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.LazySeq.prototype.shadow$dom$SVGElement$_to_svg$arity$1 = (function (this$){
var this$__$1 = this;
return cljs.core.map.cljs$core$IFn$_invoke$arity$2(shadow.dom._to_svg,this$__$1);
}));

(shadow.dom.SVGElement["null"] = true);

(shadow.dom._to_svg["null"] = (function (_){
return null;
}));
shadow.dom.svg = (function shadow$dom$svg(var_args){
var args__5732__auto__ = [];
var len__5726__auto___16306 = arguments.length;
var i__5727__auto___16307 = (0);
while(true){
if((i__5727__auto___16307 < len__5726__auto___16306)){
args__5732__auto__.push((arguments[i__5727__auto___16307]));

var G__16308 = (i__5727__auto___16307 + (1));
i__5727__auto___16307 = G__16308;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((1) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((1)),(0),null)):null);
return shadow.dom.svg.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5733__auto__);
});

(shadow.dom.svg.cljs$core$IFn$_invoke$arity$variadic = (function (attrs,children){
return shadow.dom._to_svg(cljs.core.vec(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"svg","svg",856789142),attrs], null),children)));
}));

(shadow.dom.svg.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(shadow.dom.svg.cljs$lang$applyTo = (function (seq15320){
var G__15321 = cljs.core.first(seq15320);
var seq15320__$1 = cljs.core.next(seq15320);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__15321,seq15320__$1);
}));


//# sourceMappingURL=shadow.dom.js.map
