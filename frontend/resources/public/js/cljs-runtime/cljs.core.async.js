goog.provide('cljs.core.async');
goog.scope(function(){
  cljs.core.async.goog$module$goog$array = goog.module.get('goog.array');
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Handler}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async14995 = (function (f,blockable,meta14996){
this.f = f;
this.blockable = blockable;
this.meta14996 = meta14996;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async14995.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_14997,meta14996__$1){
var self__ = this;
var _14997__$1 = this;
return (new cljs.core.async.t_cljs$core$async14995(self__.f,self__.blockable,meta14996__$1));
}));

(cljs.core.async.t_cljs$core$async14995.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_14997){
var self__ = this;
var _14997__$1 = this;
return self__.meta14996;
}));

(cljs.core.async.t_cljs$core$async14995.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async14995.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async14995.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.blockable;
}));

(cljs.core.async.t_cljs$core$async14995.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.f;
}));

(cljs.core.async.t_cljs$core$async14995.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"blockable","blockable",-28395259,null),new cljs.core.Symbol(null,"meta14996","meta14996",1893020853,null)], null);
}));

(cljs.core.async.t_cljs$core$async14995.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async14995.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async14995");

(cljs.core.async.t_cljs$core$async14995.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async14995");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async14995.
 */
cljs.core.async.__GT_t_cljs$core$async14995 = (function cljs$core$async$__GT_t_cljs$core$async14995(f,blockable,meta14996){
return (new cljs.core.async.t_cljs$core$async14995(f,blockable,meta14996));
});


cljs.core.async.fn_handler = (function cljs$core$async$fn_handler(var_args){
var G__14992 = arguments.length;
switch (G__14992) {
case 1:
return cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1 = (function (f){
return cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2(f,true);
}));

(cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2 = (function (f,blockable){
return (new cljs.core.async.t_cljs$core$async14995(f,blockable,cljs.core.PersistentArrayMap.EMPTY));
}));

(cljs.core.async.fn_handler.cljs$lang$maxFixedArity = 2);

/**
 * Returns a fixed buffer of size n. When full, puts will block/park.
 */
cljs.core.async.buffer = (function cljs$core$async$buffer(n){
return cljs.core.async.impl.buffers.fixed_buffer(n);
});
/**
 * Returns a buffer of size n. When full, puts will complete but
 *   val will be dropped (no transfer).
 */
cljs.core.async.dropping_buffer = (function cljs$core$async$dropping_buffer(n){
return cljs.core.async.impl.buffers.dropping_buffer(n);
});
/**
 * Returns a buffer of size n. When full, puts will complete, and be
 *   buffered, but oldest elements in buffer will be dropped (not
 *   transferred).
 */
cljs.core.async.sliding_buffer = (function cljs$core$async$sliding_buffer(n){
return cljs.core.async.impl.buffers.sliding_buffer(n);
});
/**
 * Returns true if a channel created with buff will never block. That is to say,
 * puts into this buffer will never cause the buffer to be full. 
 */
cljs.core.async.unblocking_buffer_QMARK_ = (function cljs$core$async$unblocking_buffer_QMARK_(buff){
if((!((buff == null)))){
if(((false) || ((cljs.core.PROTOCOL_SENTINEL === buff.cljs$core$async$impl$protocols$UnblockingBuffer$)))){
return true;
} else {
if((!buff.cljs$lang$protocol_mask$partition$)){
return cljs.core.native_satisfies_QMARK_(cljs.core.async.impl.protocols.UnblockingBuffer,buff);
} else {
return false;
}
}
} else {
return cljs.core.native_satisfies_QMARK_(cljs.core.async.impl.protocols.UnblockingBuffer,buff);
}
});
/**
 * Creates a channel with an optional buffer, an optional transducer (like (map f),
 *   (filter p) etc or a composition thereof), and an optional exception handler.
 *   If buf-or-n is a number, will create and use a fixed buffer of that size. If a
 *   transducer is supplied a buffer must be specified. ex-handler must be a
 *   fn of one argument - if an exception occurs during transformation it will be called
 *   with the thrown value as an argument, and any non-nil return value will be placed
 *   in the channel.
 */
cljs.core.async.chan = (function cljs$core$async$chan(var_args){
var G__15015 = arguments.length;
switch (G__15015) {
case 0:
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$0();

break;
case 1:
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$0 = (function (){
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(null);
}));

(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1 = (function (buf_or_n){
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3(buf_or_n,null,null);
}));

(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$2 = (function (buf_or_n,xform){
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3(buf_or_n,xform,null);
}));

(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3 = (function (buf_or_n,xform,ex_handler){
var buf_or_n__$1 = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(buf_or_n,(0)))?null:buf_or_n);
if(cljs.core.truth_(xform)){
if(cljs.core.truth_(buf_or_n__$1)){
} else {
throw (new Error(["Assert failed: ","buffer must be supplied when transducer is","\n","buf-or-n"].join('')));
}
} else {
}

return cljs.core.async.impl.channels.chan.cljs$core$IFn$_invoke$arity$3(((typeof buf_or_n__$1 === 'number')?cljs.core.async.buffer(buf_or_n__$1):buf_or_n__$1),xform,ex_handler);
}));

(cljs.core.async.chan.cljs$lang$maxFixedArity = 3);

/**
 * Creates a promise channel with an optional transducer, and an optional
 *   exception-handler. A promise channel can take exactly one value that consumers
 *   will receive. Once full, puts complete but val is dropped (no transfer).
 *   Consumers will block until either a value is placed in the channel or the
 *   channel is closed. See chan for the semantics of xform and ex-handler.
 */
cljs.core.async.promise_chan = (function cljs$core$async$promise_chan(var_args){
var G__15034 = arguments.length;
switch (G__15034) {
case 0:
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$0();

break;
case 1:
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$0 = (function (){
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$1(null);
}));

(cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$1 = (function (xform){
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$2(xform,null);
}));

(cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$2 = (function (xform,ex_handler){
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3(cljs.core.async.impl.buffers.promise_buffer(),xform,ex_handler);
}));

(cljs.core.async.promise_chan.cljs$lang$maxFixedArity = 2);

/**
 * Returns a channel that will close after msecs
 */
cljs.core.async.timeout = (function cljs$core$async$timeout(msecs){
return cljs.core.async.impl.timers.timeout(msecs);
});
/**
 * takes a val from port. Must be called inside a (go ...) block. Will
 *   return nil if closed. Will park if nothing is available.
 *   Returns true unless port is already closed
 */
cljs.core.async._LT__BANG_ = (function cljs$core$async$_LT__BANG_(port){
throw (new Error("<! used not in (go ...) block"));
});
/**
 * Asynchronously takes a val from port, passing to fn1. Will pass nil
 * if closed. If on-caller? (default true) is true, and value is
 * immediately available, will call fn1 on calling thread.
 * Returns nil.
 */
cljs.core.async.take_BANG_ = (function cljs$core$async$take_BANG_(var_args){
var G__15039 = arguments.length;
switch (G__15039) {
case 2:
return cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$2 = (function (port,fn1){
return cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$3(port,fn1,true);
}));

(cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$3 = (function (port,fn1,on_caller_QMARK_){
var ret = cljs.core.async.impl.protocols.take_BANG_(port,cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1(fn1));
if(cljs.core.truth_(ret)){
var val_18763 = cljs.core.deref(ret);
if(cljs.core.truth_(on_caller_QMARK_)){
(fn1.cljs$core$IFn$_invoke$arity$1 ? fn1.cljs$core$IFn$_invoke$arity$1(val_18763) : fn1.call(null,val_18763));
} else {
cljs.core.async.impl.dispatch.run((function (){
return (fn1.cljs$core$IFn$_invoke$arity$1 ? fn1.cljs$core$IFn$_invoke$arity$1(val_18763) : fn1.call(null,val_18763));
}));
}
} else {
}

return null;
}));

(cljs.core.async.take_BANG_.cljs$lang$maxFixedArity = 3);

cljs.core.async.nop = (function cljs$core$async$nop(_){
return null;
});
cljs.core.async.fhnop = cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1(cljs.core.async.nop);
/**
 * puts a val into port. nil values are not allowed. Must be called
 *   inside a (go ...) block. Will park if no buffer space is available.
 *   Returns true unless port is already closed.
 */
cljs.core.async._GT__BANG_ = (function cljs$core$async$_GT__BANG_(port,val){
throw (new Error(">! used not in (go ...) block"));
});
/**
 * Asynchronously puts a val into port, calling fn1 (if supplied) when
 * complete. nil values are not allowed. Will throw if closed. If
 * on-caller? (default true) is true, and the put is immediately
 * accepted, will call fn1 on calling thread.  Returns nil.
 */
cljs.core.async.put_BANG_ = (function cljs$core$async$put_BANG_(var_args){
var G__15047 = arguments.length;
switch (G__15047) {
case 2:
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
case 4:
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2 = (function (port,val){
var temp__5802__auto__ = cljs.core.async.impl.protocols.put_BANG_(port,val,cljs.core.async.fhnop);
if(cljs.core.truth_(temp__5802__auto__)){
var ret = temp__5802__auto__;
return cljs.core.deref(ret);
} else {
return true;
}
}));

(cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$3 = (function (port,val,fn1){
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$4(port,val,fn1,true);
}));

(cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$4 = (function (port,val,fn1,on_caller_QMARK_){
var temp__5802__auto__ = cljs.core.async.impl.protocols.put_BANG_(port,val,cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1(fn1));
if(cljs.core.truth_(temp__5802__auto__)){
var retb = temp__5802__auto__;
var ret = cljs.core.deref(retb);
if(cljs.core.truth_(on_caller_QMARK_)){
(fn1.cljs$core$IFn$_invoke$arity$1 ? fn1.cljs$core$IFn$_invoke$arity$1(ret) : fn1.call(null,ret));
} else {
cljs.core.async.impl.dispatch.run((function (){
return (fn1.cljs$core$IFn$_invoke$arity$1 ? fn1.cljs$core$IFn$_invoke$arity$1(ret) : fn1.call(null,ret));
}));
}

return ret;
} else {
return true;
}
}));

(cljs.core.async.put_BANG_.cljs$lang$maxFixedArity = 4);

cljs.core.async.close_BANG_ = (function cljs$core$async$close_BANG_(port){
return cljs.core.async.impl.protocols.close_BANG_(port);
});
cljs.core.async.random_array = (function cljs$core$async$random_array(n){
var a = (new Array(n));
var n__5593__auto___18769 = n;
var x_18770 = (0);
while(true){
if((x_18770 < n__5593__auto___18769)){
(a[x_18770] = x_18770);

var G__18771 = (x_18770 + (1));
x_18770 = G__18771;
continue;
} else {
}
break;
}

cljs.core.async.goog$module$goog$array.shuffle(a);

return a;
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Handler}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async15061 = (function (flag,meta15062){
this.flag = flag;
this.meta15062 = meta15062;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async15061.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_15063,meta15062__$1){
var self__ = this;
var _15063__$1 = this;
return (new cljs.core.async.t_cljs$core$async15061(self__.flag,meta15062__$1));
}));

(cljs.core.async.t_cljs$core$async15061.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_15063){
var self__ = this;
var _15063__$1 = this;
return self__.meta15062;
}));

(cljs.core.async.t_cljs$core$async15061.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async15061.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.deref(self__.flag);
}));

(cljs.core.async.t_cljs$core$async15061.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async15061.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.reset_BANG_(self__.flag,null);

return true;
}));

(cljs.core.async.t_cljs$core$async15061.getBasis = (function (){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"flag","flag",-1565787888,null),new cljs.core.Symbol(null,"meta15062","meta15062",771328594,null)], null);
}));

(cljs.core.async.t_cljs$core$async15061.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async15061.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async15061");

(cljs.core.async.t_cljs$core$async15061.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async15061");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async15061.
 */
cljs.core.async.__GT_t_cljs$core$async15061 = (function cljs$core$async$__GT_t_cljs$core$async15061(flag,meta15062){
return (new cljs.core.async.t_cljs$core$async15061(flag,meta15062));
});


cljs.core.async.alt_flag = (function cljs$core$async$alt_flag(){
var flag = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(true);
return (new cljs.core.async.t_cljs$core$async15061(flag,cljs.core.PersistentArrayMap.EMPTY));
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Handler}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async15079 = (function (flag,cb,meta15080){
this.flag = flag;
this.cb = cb;
this.meta15080 = meta15080;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async15079.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_15081,meta15080__$1){
var self__ = this;
var _15081__$1 = this;
return (new cljs.core.async.t_cljs$core$async15079(self__.flag,self__.cb,meta15080__$1));
}));

(cljs.core.async.t_cljs$core$async15079.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_15081){
var self__ = this;
var _15081__$1 = this;
return self__.meta15080;
}));

(cljs.core.async.t_cljs$core$async15079.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async15079.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.active_QMARK_(self__.flag);
}));

(cljs.core.async.t_cljs$core$async15079.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async15079.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.async.impl.protocols.commit(self__.flag);

return self__.cb;
}));

(cljs.core.async.t_cljs$core$async15079.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"flag","flag",-1565787888,null),new cljs.core.Symbol(null,"cb","cb",-2064487928,null),new cljs.core.Symbol(null,"meta15080","meta15080",-958736856,null)], null);
}));

(cljs.core.async.t_cljs$core$async15079.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async15079.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async15079");

(cljs.core.async.t_cljs$core$async15079.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async15079");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async15079.
 */
cljs.core.async.__GT_t_cljs$core$async15079 = (function cljs$core$async$__GT_t_cljs$core$async15079(flag,cb,meta15080){
return (new cljs.core.async.t_cljs$core$async15079(flag,cb,meta15080));
});


cljs.core.async.alt_handler = (function cljs$core$async$alt_handler(flag,cb){
return (new cljs.core.async.t_cljs$core$async15079(flag,cb,cljs.core.PersistentArrayMap.EMPTY));
});
/**
 * returns derefable [val port] if immediate, nil if enqueued
 */
cljs.core.async.do_alts = (function cljs$core$async$do_alts(fret,ports,opts){
if((cljs.core.count(ports) > (0))){
} else {
throw (new Error(["Assert failed: ","alts must have at least one channel operation","\n","(pos? (count ports))"].join('')));
}

var flag = cljs.core.async.alt_flag();
var n = cljs.core.count(ports);
var idxs = cljs.core.async.random_array(n);
var priority = new cljs.core.Keyword(null,"priority","priority",1431093715).cljs$core$IFn$_invoke$arity$1(opts);
var ret = (function (){var i = (0);
while(true){
if((i < n)){
var idx = (cljs.core.truth_(priority)?i:(idxs[i]));
var port = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(ports,idx);
var wport = ((cljs.core.vector_QMARK_(port))?(port.cljs$core$IFn$_invoke$arity$1 ? port.cljs$core$IFn$_invoke$arity$1((0)) : port.call(null,(0))):null);
var vbox = (cljs.core.truth_(wport)?(function (){var val = (port.cljs$core$IFn$_invoke$arity$1 ? port.cljs$core$IFn$_invoke$arity$1((1)) : port.call(null,(1)));
return cljs.core.async.impl.protocols.put_BANG_(wport,val,cljs.core.async.alt_handler(flag,((function (i,val,idx,port,wport,flag,n,idxs,priority){
return (function (p1__15095_SHARP_){
var G__15098 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [p1__15095_SHARP_,wport], null);
return (fret.cljs$core$IFn$_invoke$arity$1 ? fret.cljs$core$IFn$_invoke$arity$1(G__15098) : fret.call(null,G__15098));
});})(i,val,idx,port,wport,flag,n,idxs,priority))
));
})():cljs.core.async.impl.protocols.take_BANG_(port,cljs.core.async.alt_handler(flag,((function (i,idx,port,wport,flag,n,idxs,priority){
return (function (p1__15096_SHARP_){
var G__15100 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [p1__15096_SHARP_,port], null);
return (fret.cljs$core$IFn$_invoke$arity$1 ? fret.cljs$core$IFn$_invoke$arity$1(G__15100) : fret.call(null,G__15100));
});})(i,idx,port,wport,flag,n,idxs,priority))
)));
if(cljs.core.truth_(vbox)){
return cljs.core.async.impl.channels.box(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.deref(vbox),(function (){var or__5002__auto__ = wport;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return port;
}
})()], null));
} else {
var G__18777 = (i + (1));
i = G__18777;
continue;
}
} else {
return null;
}
break;
}
})();
var or__5002__auto__ = ret;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
if(cljs.core.contains_QMARK_(opts,new cljs.core.Keyword(null,"default","default",-1987822328))){
var temp__5804__auto__ = (function (){var and__5000__auto__ = flag.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1(null);
if(cljs.core.truth_(and__5000__auto__)){
return flag.cljs$core$async$impl$protocols$Handler$commit$arity$1(null);
} else {
return and__5000__auto__;
}
})();
if(cljs.core.truth_(temp__5804__auto__)){
var got = temp__5804__auto__;
return cljs.core.async.impl.channels.box(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"default","default",-1987822328).cljs$core$IFn$_invoke$arity$1(opts),new cljs.core.Keyword(null,"default","default",-1987822328)], null));
} else {
return null;
}
} else {
return null;
}
}
});
/**
 * Completes at most one of several channel operations. Must be called
 * inside a (go ...) block. ports is a vector of channel endpoints,
 * which can be either a channel to take from or a vector of
 *   [channel-to-put-to val-to-put], in any combination. Takes will be
 *   made as if by <!, and puts will be made as if by >!. Unless
 *   the :priority option is true, if more than one port operation is
 *   ready a non-deterministic choice will be made. If no operation is
 *   ready and a :default value is supplied, [default-val :default] will
 *   be returned, otherwise alts! will park until the first operation to
 *   become ready completes. Returns [val port] of the completed
 *   operation, where val is the value taken for takes, and a
 *   boolean (true unless already closed, as per put!) for puts.
 * 
 *   opts are passed as :key val ... Supported options:
 * 
 *   :default val - the value to use if none of the operations are immediately ready
 *   :priority true - (default nil) when true, the operations will be tried in order.
 * 
 *   Note: there is no guarantee that the port exps or val exprs will be
 *   used, nor in what order should they be, so they should not be
 *   depended upon for side effects.
 */
cljs.core.async.alts_BANG_ = (function cljs$core$async$alts_BANG_(var_args){
var args__5732__auto__ = [];
var len__5726__auto___18781 = arguments.length;
var i__5727__auto___18782 = (0);
while(true){
if((i__5727__auto___18782 < len__5726__auto___18781)){
args__5732__auto__.push((arguments[i__5727__auto___18782]));

var G__18784 = (i__5727__auto___18782 + (1));
i__5727__auto___18782 = G__18784;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((1) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((1)),(0),null)):null);
return cljs.core.async.alts_BANG_.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5733__auto__);
});

(cljs.core.async.alts_BANG_.cljs$core$IFn$_invoke$arity$variadic = (function (ports,p__15108){
var map__15109 = p__15108;
var map__15109__$1 = cljs.core.__destructure_map(map__15109);
var opts = map__15109__$1;
throw (new Error("alts! used not in (go ...) block"));
}));

(cljs.core.async.alts_BANG_.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(cljs.core.async.alts_BANG_.cljs$lang$applyTo = (function (seq15102){
var G__15103 = cljs.core.first(seq15102);
var seq15102__$1 = cljs.core.next(seq15102);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__15103,seq15102__$1);
}));

/**
 * Puts a val into port if it's possible to do so immediately.
 *   nil values are not allowed. Never blocks. Returns true if offer succeeds.
 */
cljs.core.async.offer_BANG_ = (function cljs$core$async$offer_BANG_(port,val){
var ret = cljs.core.async.impl.protocols.put_BANG_(port,val,cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2(cljs.core.async.nop,false));
if(cljs.core.truth_(ret)){
return cljs.core.deref(ret);
} else {
return null;
}
});
/**
 * Takes a val from port if it's possible to do so immediately.
 *   Never blocks. Returns value if successful, nil otherwise.
 */
cljs.core.async.poll_BANG_ = (function cljs$core$async$poll_BANG_(port){
var ret = cljs.core.async.impl.protocols.take_BANG_(port,cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2(cljs.core.async.nop,false));
if(cljs.core.truth_(ret)){
return cljs.core.deref(ret);
} else {
return null;
}
});
/**
 * Takes elements from the from channel and supplies them to the to
 * channel. By default, the to channel will be closed when the from
 * channel closes, but can be determined by the close?  parameter. Will
 * stop consuming the from channel if the to channel closes
 */
cljs.core.async.pipe = (function cljs$core$async$pipe(var_args){
var G__15122 = arguments.length;
switch (G__15122) {
case 2:
return cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$2 = (function (from,to){
return cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$3(from,to,true);
}));

(cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$3 = (function (from,to,close_QMARK_){
var c__14886__auto___18797 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__14887__auto__ = (function (){var switch__13884__auto__ = (function (state_15251){
var state_val_15252 = (state_15251[(1)]);
if((state_val_15252 === (7))){
var inst_15244 = (state_15251[(2)]);
var state_15251__$1 = state_15251;
var statearr_15270_18798 = state_15251__$1;
(statearr_15270_18798[(2)] = inst_15244);

(statearr_15270_18798[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15252 === (1))){
var state_15251__$1 = state_15251;
var statearr_15272_18799 = state_15251__$1;
(statearr_15272_18799[(2)] = null);

(statearr_15272_18799[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15252 === (4))){
var inst_15192 = (state_15251[(7)]);
var inst_15192__$1 = (state_15251[(2)]);
var inst_15212 = (inst_15192__$1 == null);
var state_15251__$1 = (function (){var statearr_15275 = state_15251;
(statearr_15275[(7)] = inst_15192__$1);

return statearr_15275;
})();
if(cljs.core.truth_(inst_15212)){
var statearr_15276_18800 = state_15251__$1;
(statearr_15276_18800[(1)] = (5));

} else {
var statearr_15277_18801 = state_15251__$1;
(statearr_15277_18801[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15252 === (13))){
var state_15251__$1 = state_15251;
var statearr_15278_18803 = state_15251__$1;
(statearr_15278_18803[(2)] = null);

(statearr_15278_18803[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15252 === (6))){
var inst_15192 = (state_15251[(7)]);
var state_15251__$1 = state_15251;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_15251__$1,(11),to,inst_15192);
} else {
if((state_val_15252 === (3))){
var inst_15247 = (state_15251[(2)]);
var state_15251__$1 = state_15251;
return cljs.core.async.impl.ioc_helpers.return_chan(state_15251__$1,inst_15247);
} else {
if((state_val_15252 === (12))){
var state_15251__$1 = state_15251;
var statearr_15293_18804 = state_15251__$1;
(statearr_15293_18804[(2)] = null);

(statearr_15293_18804[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15252 === (2))){
var state_15251__$1 = state_15251;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_15251__$1,(4),from);
} else {
if((state_val_15252 === (11))){
var inst_15229 = (state_15251[(2)]);
var state_15251__$1 = state_15251;
if(cljs.core.truth_(inst_15229)){
var statearr_15295_18806 = state_15251__$1;
(statearr_15295_18806[(1)] = (12));

} else {
var statearr_15296_18807 = state_15251__$1;
(statearr_15296_18807[(1)] = (13));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15252 === (9))){
var state_15251__$1 = state_15251;
var statearr_15297_18808 = state_15251__$1;
(statearr_15297_18808[(2)] = null);

(statearr_15297_18808[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15252 === (5))){
var state_15251__$1 = state_15251;
if(cljs.core.truth_(close_QMARK_)){
var statearr_15298_18809 = state_15251__$1;
(statearr_15298_18809[(1)] = (8));

} else {
var statearr_15301_18810 = state_15251__$1;
(statearr_15301_18810[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15252 === (14))){
var inst_15242 = (state_15251[(2)]);
var state_15251__$1 = state_15251;
var statearr_15305_18811 = state_15251__$1;
(statearr_15305_18811[(2)] = inst_15242);

(statearr_15305_18811[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15252 === (10))){
var inst_15226 = (state_15251[(2)]);
var state_15251__$1 = state_15251;
var statearr_15306_18812 = state_15251__$1;
(statearr_15306_18812[(2)] = inst_15226);

(statearr_15306_18812[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15252 === (8))){
var inst_15218 = cljs.core.async.close_BANG_(to);
var state_15251__$1 = state_15251;
var statearr_15310_18815 = state_15251__$1;
(statearr_15310_18815[(2)] = inst_15218);

(statearr_15310_18815[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__13885__auto__ = null;
var cljs$core$async$state_machine__13885__auto____0 = (function (){
var statearr_15314 = [null,null,null,null,null,null,null,null];
(statearr_15314[(0)] = cljs$core$async$state_machine__13885__auto__);

(statearr_15314[(1)] = (1));

return statearr_15314;
});
var cljs$core$async$state_machine__13885__auto____1 = (function (state_15251){
while(true){
var ret_value__13888__auto__ = (function (){try{while(true){
var result__13889__auto__ = switch__13884__auto__(state_15251);
if(cljs.core.keyword_identical_QMARK_(result__13889__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__13889__auto__;
}
break;
}
}catch (e15315){var ex__13890__auto__ = e15315;
var statearr_15316_18818 = state_15251;
(statearr_15316_18818[(2)] = ex__13890__auto__);


if(cljs.core.seq((state_15251[(4)]))){
var statearr_15317_18819 = state_15251;
(statearr_15317_18819[(1)] = cljs.core.first((state_15251[(4)])));

} else {
throw ex__13890__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__13888__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__18820 = state_15251;
state_15251 = G__18820;
continue;
} else {
return ret_value__13888__auto__;
}
break;
}
});
cljs$core$async$state_machine__13885__auto__ = function(state_15251){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__13885__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__13885__auto____1.call(this,state_15251);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__13885__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__13885__auto____0;
cljs$core$async$state_machine__13885__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__13885__auto____1;
return cljs$core$async$state_machine__13885__auto__;
})()
})();
var state__14888__auto__ = (function (){var statearr_15318 = f__14887__auto__();
(statearr_15318[(6)] = c__14886__auto___18797);

return statearr_15318;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__14888__auto__);
}));


return to;
}));

(cljs.core.async.pipe.cljs$lang$maxFixedArity = 3);

cljs.core.async.pipeline_STAR_ = (function cljs$core$async$pipeline_STAR_(n,to,xf,from,close_QMARK_,ex_handler,type){
if((n > (0))){
} else {
throw (new Error("Assert failed: (pos? n)"));
}

var jobs = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(n);
var results = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(n);
var process__$1 = (function (p__15331){
var vec__15336 = p__15331;
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15336,(0),null);
var p = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15336,(1),null);
var job = vec__15336;
if((job == null)){
cljs.core.async.close_BANG_(results);

return null;
} else {
var res = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3((1),xf,ex_handler);
var c__14886__auto___18826 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__14887__auto__ = (function (){var switch__13884__auto__ = (function (state_15352){
var state_val_15353 = (state_15352[(1)]);
if((state_val_15353 === (1))){
var state_15352__$1 = state_15352;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_15352__$1,(2),res,v);
} else {
if((state_val_15353 === (2))){
var inst_15346 = (state_15352[(2)]);
var inst_15350 = cljs.core.async.close_BANG_(res);
var state_15352__$1 = (function (){var statearr_15358 = state_15352;
(statearr_15358[(7)] = inst_15346);

return statearr_15358;
})();
return cljs.core.async.impl.ioc_helpers.return_chan(state_15352__$1,inst_15350);
} else {
return null;
}
}
});
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__13885__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__13885__auto____0 = (function (){
var statearr_15362 = [null,null,null,null,null,null,null,null];
(statearr_15362[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__13885__auto__);

(statearr_15362[(1)] = (1));

return statearr_15362;
});
var cljs$core$async$pipeline_STAR__$_state_machine__13885__auto____1 = (function (state_15352){
while(true){
var ret_value__13888__auto__ = (function (){try{while(true){
var result__13889__auto__ = switch__13884__auto__(state_15352);
if(cljs.core.keyword_identical_QMARK_(result__13889__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__13889__auto__;
}
break;
}
}catch (e15363){var ex__13890__auto__ = e15363;
var statearr_15364_18837 = state_15352;
(statearr_15364_18837[(2)] = ex__13890__auto__);


if(cljs.core.seq((state_15352[(4)]))){
var statearr_15365_18838 = state_15352;
(statearr_15365_18838[(1)] = cljs.core.first((state_15352[(4)])));

} else {
throw ex__13890__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__13888__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__18839 = state_15352;
state_15352 = G__18839;
continue;
} else {
return ret_value__13888__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__13885__auto__ = function(state_15352){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__13885__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__13885__auto____1.call(this,state_15352);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__13885__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__13885__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__13885__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__13885__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__13885__auto__;
})()
})();
var state__14888__auto__ = (function (){var statearr_15369 = f__14887__auto__();
(statearr_15369[(6)] = c__14886__auto___18826);

return statearr_15369;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__14888__auto__);
}));


cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(p,res);

return true;
}
});
var async = (function (p__15376){
var vec__15378 = p__15376;
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15378,(0),null);
var p = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15378,(1),null);
var job = vec__15378;
if((job == null)){
cljs.core.async.close_BANG_(results);

return null;
} else {
var res = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
(xf.cljs$core$IFn$_invoke$arity$2 ? xf.cljs$core$IFn$_invoke$arity$2(v,res) : xf.call(null,v,res));

cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(p,res);

return true;
}
});
var n__5593__auto___18847 = n;
var __18849 = (0);
while(true){
if((__18849 < n__5593__auto___18847)){
var G__15388_18850 = type;
var G__15388_18851__$1 = (((G__15388_18850 instanceof cljs.core.Keyword))?G__15388_18850.fqn:null);
switch (G__15388_18851__$1) {
case "compute":
var c__14886__auto___18859 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run(((function (__18849,c__14886__auto___18859,G__15388_18850,G__15388_18851__$1,n__5593__auto___18847,jobs,results,process__$1,async){
return (function (){
var f__14887__auto__ = (function (){var switch__13884__auto__ = ((function (__18849,c__14886__auto___18859,G__15388_18850,G__15388_18851__$1,n__5593__auto___18847,jobs,results,process__$1,async){
return (function (state_15402){
var state_val_15403 = (state_15402[(1)]);
if((state_val_15403 === (1))){
var state_15402__$1 = state_15402;
var statearr_15408_18865 = state_15402__$1;
(statearr_15408_18865[(2)] = null);

(statearr_15408_18865[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15403 === (2))){
var state_15402__$1 = state_15402;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_15402__$1,(4),jobs);
} else {
if((state_val_15403 === (3))){
var inst_15400 = (state_15402[(2)]);
var state_15402__$1 = state_15402;
return cljs.core.async.impl.ioc_helpers.return_chan(state_15402__$1,inst_15400);
} else {
if((state_val_15403 === (4))){
var inst_15392 = (state_15402[(2)]);
var inst_15393 = process__$1(inst_15392);
var state_15402__$1 = state_15402;
if(cljs.core.truth_(inst_15393)){
var statearr_15417_18874 = state_15402__$1;
(statearr_15417_18874[(1)] = (5));

} else {
var statearr_15418_18876 = state_15402__$1;
(statearr_15418_18876[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15403 === (5))){
var state_15402__$1 = state_15402;
var statearr_15422_18877 = state_15402__$1;
(statearr_15422_18877[(2)] = null);

(statearr_15422_18877[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15403 === (6))){
var state_15402__$1 = state_15402;
var statearr_15425_18880 = state_15402__$1;
(statearr_15425_18880[(2)] = null);

(statearr_15425_18880[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15403 === (7))){
var inst_15398 = (state_15402[(2)]);
var state_15402__$1 = state_15402;
var statearr_15426_18885 = state_15402__$1;
(statearr_15426_18885[(2)] = inst_15398);

(statearr_15426_18885[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
});})(__18849,c__14886__auto___18859,G__15388_18850,G__15388_18851__$1,n__5593__auto___18847,jobs,results,process__$1,async))
;
return ((function (__18849,switch__13884__auto__,c__14886__auto___18859,G__15388_18850,G__15388_18851__$1,n__5593__auto___18847,jobs,results,process__$1,async){
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__13885__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__13885__auto____0 = (function (){
var statearr_15431 = [null,null,null,null,null,null,null];
(statearr_15431[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__13885__auto__);

(statearr_15431[(1)] = (1));

return statearr_15431;
});
var cljs$core$async$pipeline_STAR__$_state_machine__13885__auto____1 = (function (state_15402){
while(true){
var ret_value__13888__auto__ = (function (){try{while(true){
var result__13889__auto__ = switch__13884__auto__(state_15402);
if(cljs.core.keyword_identical_QMARK_(result__13889__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__13889__auto__;
}
break;
}
}catch (e15433){var ex__13890__auto__ = e15433;
var statearr_15434_18896 = state_15402;
(statearr_15434_18896[(2)] = ex__13890__auto__);


if(cljs.core.seq((state_15402[(4)]))){
var statearr_15443_18897 = state_15402;
(statearr_15443_18897[(1)] = cljs.core.first((state_15402[(4)])));

} else {
throw ex__13890__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__13888__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__18898 = state_15402;
state_15402 = G__18898;
continue;
} else {
return ret_value__13888__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__13885__auto__ = function(state_15402){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__13885__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__13885__auto____1.call(this,state_15402);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__13885__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__13885__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__13885__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__13885__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__13885__auto__;
})()
;})(__18849,switch__13884__auto__,c__14886__auto___18859,G__15388_18850,G__15388_18851__$1,n__5593__auto___18847,jobs,results,process__$1,async))
})();
var state__14888__auto__ = (function (){var statearr_15450 = f__14887__auto__();
(statearr_15450[(6)] = c__14886__auto___18859);

return statearr_15450;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__14888__auto__);
});})(__18849,c__14886__auto___18859,G__15388_18850,G__15388_18851__$1,n__5593__auto___18847,jobs,results,process__$1,async))
);


break;
case "async":
var c__14886__auto___18899 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run(((function (__18849,c__14886__auto___18899,G__15388_18850,G__15388_18851__$1,n__5593__auto___18847,jobs,results,process__$1,async){
return (function (){
var f__14887__auto__ = (function (){var switch__13884__auto__ = ((function (__18849,c__14886__auto___18899,G__15388_18850,G__15388_18851__$1,n__5593__auto___18847,jobs,results,process__$1,async){
return (function (state_15467){
var state_val_15468 = (state_15467[(1)]);
if((state_val_15468 === (1))){
var state_15467__$1 = state_15467;
var statearr_15476_18903 = state_15467__$1;
(statearr_15476_18903[(2)] = null);

(statearr_15476_18903[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15468 === (2))){
var state_15467__$1 = state_15467;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_15467__$1,(4),jobs);
} else {
if((state_val_15468 === (3))){
var inst_15465 = (state_15467[(2)]);
var state_15467__$1 = state_15467;
return cljs.core.async.impl.ioc_helpers.return_chan(state_15467__$1,inst_15465);
} else {
if((state_val_15468 === (4))){
var inst_15454 = (state_15467[(2)]);
var inst_15456 = async(inst_15454);
var state_15467__$1 = state_15467;
if(cljs.core.truth_(inst_15456)){
var statearr_15481_18904 = state_15467__$1;
(statearr_15481_18904[(1)] = (5));

} else {
var statearr_15482_18905 = state_15467__$1;
(statearr_15482_18905[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15468 === (5))){
var state_15467__$1 = state_15467;
var statearr_15484_18906 = state_15467__$1;
(statearr_15484_18906[(2)] = null);

(statearr_15484_18906[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15468 === (6))){
var state_15467__$1 = state_15467;
var statearr_15486_18907 = state_15467__$1;
(statearr_15486_18907[(2)] = null);

(statearr_15486_18907[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15468 === (7))){
var inst_15462 = (state_15467[(2)]);
var state_15467__$1 = state_15467;
var statearr_15491_18908 = state_15467__$1;
(statearr_15491_18908[(2)] = inst_15462);

(statearr_15491_18908[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
});})(__18849,c__14886__auto___18899,G__15388_18850,G__15388_18851__$1,n__5593__auto___18847,jobs,results,process__$1,async))
;
return ((function (__18849,switch__13884__auto__,c__14886__auto___18899,G__15388_18850,G__15388_18851__$1,n__5593__auto___18847,jobs,results,process__$1,async){
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__13885__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__13885__auto____0 = (function (){
var statearr_15495 = [null,null,null,null,null,null,null];
(statearr_15495[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__13885__auto__);

(statearr_15495[(1)] = (1));

return statearr_15495;
});
var cljs$core$async$pipeline_STAR__$_state_machine__13885__auto____1 = (function (state_15467){
while(true){
var ret_value__13888__auto__ = (function (){try{while(true){
var result__13889__auto__ = switch__13884__auto__(state_15467);
if(cljs.core.keyword_identical_QMARK_(result__13889__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__13889__auto__;
}
break;
}
}catch (e15496){var ex__13890__auto__ = e15496;
var statearr_15497_18917 = state_15467;
(statearr_15497_18917[(2)] = ex__13890__auto__);


if(cljs.core.seq((state_15467[(4)]))){
var statearr_15498_18927 = state_15467;
(statearr_15498_18927[(1)] = cljs.core.first((state_15467[(4)])));

} else {
throw ex__13890__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__13888__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__18928 = state_15467;
state_15467 = G__18928;
continue;
} else {
return ret_value__13888__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__13885__auto__ = function(state_15467){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__13885__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__13885__auto____1.call(this,state_15467);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__13885__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__13885__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__13885__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__13885__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__13885__auto__;
})()
;})(__18849,switch__13884__auto__,c__14886__auto___18899,G__15388_18850,G__15388_18851__$1,n__5593__auto___18847,jobs,results,process__$1,async))
})();
var state__14888__auto__ = (function (){var statearr_15500 = f__14887__auto__();
(statearr_15500[(6)] = c__14886__auto___18899);

return statearr_15500;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__14888__auto__);
});})(__18849,c__14886__auto___18899,G__15388_18850,G__15388_18851__$1,n__5593__auto___18847,jobs,results,process__$1,async))
);


break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__15388_18851__$1)].join('')));

}

var G__18929 = (__18849 + (1));
__18849 = G__18929;
continue;
} else {
}
break;
}

var c__14886__auto___18930 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__14887__auto__ = (function (){var switch__13884__auto__ = (function (state_15545){
var state_val_15546 = (state_15545[(1)]);
if((state_val_15546 === (7))){
var inst_15541 = (state_15545[(2)]);
var state_15545__$1 = state_15545;
var statearr_15563_18939 = state_15545__$1;
(statearr_15563_18939[(2)] = inst_15541);

(statearr_15563_18939[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15546 === (1))){
var state_15545__$1 = state_15545;
var statearr_15565_18949 = state_15545__$1;
(statearr_15565_18949[(2)] = null);

(statearr_15565_18949[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15546 === (4))){
var inst_15515 = (state_15545[(7)]);
var inst_15515__$1 = (state_15545[(2)]);
var inst_15516 = (inst_15515__$1 == null);
var state_15545__$1 = (function (){var statearr_15572 = state_15545;
(statearr_15572[(7)] = inst_15515__$1);

return statearr_15572;
})();
if(cljs.core.truth_(inst_15516)){
var statearr_15574_18978 = state_15545__$1;
(statearr_15574_18978[(1)] = (5));

} else {
var statearr_15579_18988 = state_15545__$1;
(statearr_15579_18988[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15546 === (6))){
var inst_15522 = (state_15545[(8)]);
var inst_15515 = (state_15545[(7)]);
var inst_15522__$1 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
var inst_15531 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_15533 = [inst_15515,inst_15522__$1];
var inst_15534 = (new cljs.core.PersistentVector(null,2,(5),inst_15531,inst_15533,null));
var state_15545__$1 = (function (){var statearr_15585 = state_15545;
(statearr_15585[(8)] = inst_15522__$1);

return statearr_15585;
})();
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_15545__$1,(8),jobs,inst_15534);
} else {
if((state_val_15546 === (3))){
var inst_15543 = (state_15545[(2)]);
var state_15545__$1 = state_15545;
return cljs.core.async.impl.ioc_helpers.return_chan(state_15545__$1,inst_15543);
} else {
if((state_val_15546 === (2))){
var state_15545__$1 = state_15545;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_15545__$1,(4),from);
} else {
if((state_val_15546 === (9))){
var inst_15538 = (state_15545[(2)]);
var state_15545__$1 = (function (){var statearr_15599 = state_15545;
(statearr_15599[(9)] = inst_15538);

return statearr_15599;
})();
var statearr_15601_18998 = state_15545__$1;
(statearr_15601_18998[(2)] = null);

(statearr_15601_18998[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15546 === (5))){
var inst_15518 = cljs.core.async.close_BANG_(jobs);
var state_15545__$1 = state_15545;
var statearr_15604_19017 = state_15545__$1;
(statearr_15604_19017[(2)] = inst_15518);

(statearr_15604_19017[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15546 === (8))){
var inst_15522 = (state_15545[(8)]);
var inst_15536 = (state_15545[(2)]);
var state_15545__$1 = (function (){var statearr_15609 = state_15545;
(statearr_15609[(10)] = inst_15536);

return statearr_15609;
})();
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_15545__$1,(9),results,inst_15522);
} else {
return null;
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__13885__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__13885__auto____0 = (function (){
var statearr_15611 = [null,null,null,null,null,null,null,null,null,null,null];
(statearr_15611[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__13885__auto__);

(statearr_15611[(1)] = (1));

return statearr_15611;
});
var cljs$core$async$pipeline_STAR__$_state_machine__13885__auto____1 = (function (state_15545){
while(true){
var ret_value__13888__auto__ = (function (){try{while(true){
var result__13889__auto__ = switch__13884__auto__(state_15545);
if(cljs.core.keyword_identical_QMARK_(result__13889__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__13889__auto__;
}
break;
}
}catch (e15615){var ex__13890__auto__ = e15615;
var statearr_15617_19038 = state_15545;
(statearr_15617_19038[(2)] = ex__13890__auto__);


if(cljs.core.seq((state_15545[(4)]))){
var statearr_15618_19039 = state_15545;
(statearr_15618_19039[(1)] = cljs.core.first((state_15545[(4)])));

} else {
throw ex__13890__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__13888__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__19041 = state_15545;
state_15545 = G__19041;
continue;
} else {
return ret_value__13888__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__13885__auto__ = function(state_15545){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__13885__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__13885__auto____1.call(this,state_15545);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__13885__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__13885__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__13885__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__13885__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__13885__auto__;
})()
})();
var state__14888__auto__ = (function (){var statearr_15621 = f__14887__auto__();
(statearr_15621[(6)] = c__14886__auto___18930);

return statearr_15621;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__14888__auto__);
}));


var c__14886__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__14887__auto__ = (function (){var switch__13884__auto__ = (function (state_15667){
var state_val_15668 = (state_15667[(1)]);
if((state_val_15668 === (7))){
var inst_15662 = (state_15667[(2)]);
var state_15667__$1 = state_15667;
var statearr_15675_19049 = state_15667__$1;
(statearr_15675_19049[(2)] = inst_15662);

(statearr_15675_19049[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15668 === (20))){
var state_15667__$1 = state_15667;
var statearr_15678_19050 = state_15667__$1;
(statearr_15678_19050[(2)] = null);

(statearr_15678_19050[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15668 === (1))){
var state_15667__$1 = state_15667;
var statearr_15680_19051 = state_15667__$1;
(statearr_15680_19051[(2)] = null);

(statearr_15680_19051[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15668 === (4))){
var inst_15626 = (state_15667[(7)]);
var inst_15626__$1 = (state_15667[(2)]);
var inst_15627 = (inst_15626__$1 == null);
var state_15667__$1 = (function (){var statearr_15682 = state_15667;
(statearr_15682[(7)] = inst_15626__$1);

return statearr_15682;
})();
if(cljs.core.truth_(inst_15627)){
var statearr_15685_19055 = state_15667__$1;
(statearr_15685_19055[(1)] = (5));

} else {
var statearr_15688_19056 = state_15667__$1;
(statearr_15688_19056[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15668 === (15))){
var inst_15643 = (state_15667[(8)]);
var state_15667__$1 = state_15667;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_15667__$1,(18),to,inst_15643);
} else {
if((state_val_15668 === (21))){
var inst_15657 = (state_15667[(2)]);
var state_15667__$1 = state_15667;
var statearr_15694_19064 = state_15667__$1;
(statearr_15694_19064[(2)] = inst_15657);

(statearr_15694_19064[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15668 === (13))){
var inst_15659 = (state_15667[(2)]);
var state_15667__$1 = (function (){var statearr_15703 = state_15667;
(statearr_15703[(9)] = inst_15659);

return statearr_15703;
})();
var statearr_15706_19065 = state_15667__$1;
(statearr_15706_19065[(2)] = null);

(statearr_15706_19065[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15668 === (6))){
var inst_15626 = (state_15667[(7)]);
var state_15667__$1 = state_15667;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_15667__$1,(11),inst_15626);
} else {
if((state_val_15668 === (17))){
var inst_15651 = (state_15667[(2)]);
var state_15667__$1 = state_15667;
if(cljs.core.truth_(inst_15651)){
var statearr_15726_19066 = state_15667__$1;
(statearr_15726_19066[(1)] = (19));

} else {
var statearr_15731_19067 = state_15667__$1;
(statearr_15731_19067[(1)] = (20));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15668 === (3))){
var inst_15664 = (state_15667[(2)]);
var state_15667__$1 = state_15667;
return cljs.core.async.impl.ioc_helpers.return_chan(state_15667__$1,inst_15664);
} else {
if((state_val_15668 === (12))){
var inst_15637 = (state_15667[(10)]);
var state_15667__$1 = state_15667;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_15667__$1,(14),inst_15637);
} else {
if((state_val_15668 === (2))){
var state_15667__$1 = state_15667;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_15667__$1,(4),results);
} else {
if((state_val_15668 === (19))){
var state_15667__$1 = state_15667;
var statearr_15760_19072 = state_15667__$1;
(statearr_15760_19072[(2)] = null);

(statearr_15760_19072[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15668 === (11))){
var inst_15637 = (state_15667[(2)]);
var state_15667__$1 = (function (){var statearr_15771 = state_15667;
(statearr_15771[(10)] = inst_15637);

return statearr_15771;
})();
var statearr_15774_19076 = state_15667__$1;
(statearr_15774_19076[(2)] = null);

(statearr_15774_19076[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15668 === (9))){
var state_15667__$1 = state_15667;
var statearr_15783_19078 = state_15667__$1;
(statearr_15783_19078[(2)] = null);

(statearr_15783_19078[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15668 === (5))){
var state_15667__$1 = state_15667;
if(cljs.core.truth_(close_QMARK_)){
var statearr_15793_19079 = state_15667__$1;
(statearr_15793_19079[(1)] = (8));

} else {
var statearr_15798_19080 = state_15667__$1;
(statearr_15798_19080[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15668 === (14))){
var inst_15645 = (state_15667[(11)]);
var inst_15643 = (state_15667[(8)]);
var inst_15643__$1 = (state_15667[(2)]);
var inst_15644 = (inst_15643__$1 == null);
var inst_15645__$1 = cljs.core.not(inst_15644);
var state_15667__$1 = (function (){var statearr_15801 = state_15667;
(statearr_15801[(11)] = inst_15645__$1);

(statearr_15801[(8)] = inst_15643__$1);

return statearr_15801;
})();
if(inst_15645__$1){
var statearr_15802_19083 = state_15667__$1;
(statearr_15802_19083[(1)] = (15));

} else {
var statearr_15805_19084 = state_15667__$1;
(statearr_15805_19084[(1)] = (16));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15668 === (16))){
var inst_15645 = (state_15667[(11)]);
var state_15667__$1 = state_15667;
var statearr_15807_19085 = state_15667__$1;
(statearr_15807_19085[(2)] = inst_15645);

(statearr_15807_19085[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15668 === (10))){
var inst_15634 = (state_15667[(2)]);
var state_15667__$1 = state_15667;
var statearr_15814_19098 = state_15667__$1;
(statearr_15814_19098[(2)] = inst_15634);

(statearr_15814_19098[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15668 === (18))){
var inst_15648 = (state_15667[(2)]);
var state_15667__$1 = state_15667;
var statearr_15820_19099 = state_15667__$1;
(statearr_15820_19099[(2)] = inst_15648);

(statearr_15820_19099[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15668 === (8))){
var inst_15631 = cljs.core.async.close_BANG_(to);
var state_15667__$1 = state_15667;
var statearr_15829_19100 = state_15667__$1;
(statearr_15829_19100[(2)] = inst_15631);

(statearr_15829_19100[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__13885__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__13885__auto____0 = (function (){
var statearr_15835 = [null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_15835[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__13885__auto__);

(statearr_15835[(1)] = (1));

return statearr_15835;
});
var cljs$core$async$pipeline_STAR__$_state_machine__13885__auto____1 = (function (state_15667){
while(true){
var ret_value__13888__auto__ = (function (){try{while(true){
var result__13889__auto__ = switch__13884__auto__(state_15667);
if(cljs.core.keyword_identical_QMARK_(result__13889__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__13889__auto__;
}
break;
}
}catch (e15837){var ex__13890__auto__ = e15837;
var statearr_15838_19102 = state_15667;
(statearr_15838_19102[(2)] = ex__13890__auto__);


if(cljs.core.seq((state_15667[(4)]))){
var statearr_15841_19103 = state_15667;
(statearr_15841_19103[(1)] = cljs.core.first((state_15667[(4)])));

} else {
throw ex__13890__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__13888__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__19106 = state_15667;
state_15667 = G__19106;
continue;
} else {
return ret_value__13888__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__13885__auto__ = function(state_15667){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__13885__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__13885__auto____1.call(this,state_15667);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__13885__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__13885__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__13885__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__13885__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__13885__auto__;
})()
})();
var state__14888__auto__ = (function (){var statearr_15845 = f__14887__auto__();
(statearr_15845[(6)] = c__14886__auto__);

return statearr_15845;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__14888__auto__);
}));

return c__14886__auto__;
});
/**
 * Takes elements from the from channel and supplies them to the to
 *   channel, subject to the async function af, with parallelism n. af
 *   must be a function of two arguments, the first an input value and
 *   the second a channel on which to place the result(s). The
 *   presumption is that af will return immediately, having launched some
 *   asynchronous operation whose completion/callback will put results on
 *   the channel, then close! it. Outputs will be returned in order
 *   relative to the inputs. By default, the to channel will be closed
 *   when the from channel closes, but can be determined by the close?
 *   parameter. Will stop consuming the from channel if the to channel
 *   closes. See also pipeline, pipeline-blocking.
 */
cljs.core.async.pipeline_async = (function cljs$core$async$pipeline_async(var_args){
var G__15849 = arguments.length;
switch (G__15849) {
case 4:
return cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
case 5:
return cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$5((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$4 = (function (n,to,af,from){
return cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$5(n,to,af,from,true);
}));

(cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$5 = (function (n,to,af,from,close_QMARK_){
return cljs.core.async.pipeline_STAR_(n,to,af,from,close_QMARK_,null,new cljs.core.Keyword(null,"async","async",1050769601));
}));

(cljs.core.async.pipeline_async.cljs$lang$maxFixedArity = 5);

/**
 * Takes elements from the from channel and supplies them to the to
 *   channel, subject to the transducer xf, with parallelism n. Because
 *   it is parallel, the transducer will be applied independently to each
 *   element, not across elements, and may produce zero or more outputs
 *   per input.  Outputs will be returned in order relative to the
 *   inputs. By default, the to channel will be closed when the from
 *   channel closes, but can be determined by the close?  parameter. Will
 *   stop consuming the from channel if the to channel closes.
 * 
 *   Note this is supplied for API compatibility with the Clojure version.
 *   Values of N > 1 will not result in actual concurrency in a
 *   single-threaded runtime.
 */
cljs.core.async.pipeline = (function cljs$core$async$pipeline(var_args){
var G__15892 = arguments.length;
switch (G__15892) {
case 4:
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
case 5:
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$5((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]));

break;
case 6:
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$6((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]),(arguments[(5)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$4 = (function (n,to,xf,from){
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$5(n,to,xf,from,true);
}));

(cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$5 = (function (n,to,xf,from,close_QMARK_){
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$6(n,to,xf,from,close_QMARK_,null);
}));

(cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$6 = (function (n,to,xf,from,close_QMARK_,ex_handler){
return cljs.core.async.pipeline_STAR_(n,to,xf,from,close_QMARK_,ex_handler,new cljs.core.Keyword(null,"compute","compute",1555393130));
}));

(cljs.core.async.pipeline.cljs$lang$maxFixedArity = 6);

/**
 * Takes a predicate and a source channel and returns a vector of two
 *   channels, the first of which will contain the values for which the
 *   predicate returned true, the second those for which it returned
 *   false.
 * 
 *   The out channels will be unbuffered by default, or two buf-or-ns can
 *   be supplied. The channels will close after the source channel has
 *   closed.
 */
cljs.core.async.split = (function cljs$core$async$split(var_args){
var G__15953 = arguments.length;
switch (G__15953) {
case 2:
return cljs.core.async.split.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 4:
return cljs.core.async.split.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.split.cljs$core$IFn$_invoke$arity$2 = (function (p,ch){
return cljs.core.async.split.cljs$core$IFn$_invoke$arity$4(p,ch,null,null);
}));

(cljs.core.async.split.cljs$core$IFn$_invoke$arity$4 = (function (p,ch,t_buf_or_n,f_buf_or_n){
var tc = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(t_buf_or_n);
var fc = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(f_buf_or_n);
var c__14886__auto___19112 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__14887__auto__ = (function (){var switch__13884__auto__ = (function (state_16010){
var state_val_16011 = (state_16010[(1)]);
if((state_val_16011 === (7))){
var inst_16006 = (state_16010[(2)]);
var state_16010__$1 = state_16010;
var statearr_16015_19114 = state_16010__$1;
(statearr_16015_19114[(2)] = inst_16006);

(statearr_16015_19114[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16011 === (1))){
var state_16010__$1 = state_16010;
var statearr_16020_19116 = state_16010__$1;
(statearr_16020_19116[(2)] = null);

(statearr_16020_19116[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16011 === (4))){
var inst_15980 = (state_16010[(7)]);
var inst_15980__$1 = (state_16010[(2)]);
var inst_15981 = (inst_15980__$1 == null);
var state_16010__$1 = (function (){var statearr_16021 = state_16010;
(statearr_16021[(7)] = inst_15980__$1);

return statearr_16021;
})();
if(cljs.core.truth_(inst_15981)){
var statearr_16022_19118 = state_16010__$1;
(statearr_16022_19118[(1)] = (5));

} else {
var statearr_16026_19119 = state_16010__$1;
(statearr_16026_19119[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16011 === (13))){
var state_16010__$1 = state_16010;
var statearr_16031_19121 = state_16010__$1;
(statearr_16031_19121[(2)] = null);

(statearr_16031_19121[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16011 === (6))){
var inst_15980 = (state_16010[(7)]);
var inst_15992 = (p.cljs$core$IFn$_invoke$arity$1 ? p.cljs$core$IFn$_invoke$arity$1(inst_15980) : p.call(null,inst_15980));
var state_16010__$1 = state_16010;
if(cljs.core.truth_(inst_15992)){
var statearr_16033_19122 = state_16010__$1;
(statearr_16033_19122[(1)] = (9));

} else {
var statearr_16034_19124 = state_16010__$1;
(statearr_16034_19124[(1)] = (10));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16011 === (3))){
var inst_16008 = (state_16010[(2)]);
var state_16010__$1 = state_16010;
return cljs.core.async.impl.ioc_helpers.return_chan(state_16010__$1,inst_16008);
} else {
if((state_val_16011 === (12))){
var state_16010__$1 = state_16010;
var statearr_16035_19126 = state_16010__$1;
(statearr_16035_19126[(2)] = null);

(statearr_16035_19126[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16011 === (2))){
var state_16010__$1 = state_16010;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_16010__$1,(4),ch);
} else {
if((state_val_16011 === (11))){
var inst_15980 = (state_16010[(7)]);
var inst_15996 = (state_16010[(2)]);
var state_16010__$1 = state_16010;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_16010__$1,(8),inst_15996,inst_15980);
} else {
if((state_val_16011 === (9))){
var state_16010__$1 = state_16010;
var statearr_16040_19127 = state_16010__$1;
(statearr_16040_19127[(2)] = tc);

(statearr_16040_19127[(1)] = (11));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16011 === (5))){
var inst_15987 = cljs.core.async.close_BANG_(tc);
var inst_15989 = cljs.core.async.close_BANG_(fc);
var state_16010__$1 = (function (){var statearr_16044 = state_16010;
(statearr_16044[(8)] = inst_15987);

return statearr_16044;
})();
var statearr_16045_19128 = state_16010__$1;
(statearr_16045_19128[(2)] = inst_15989);

(statearr_16045_19128[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16011 === (14))){
var inst_16004 = (state_16010[(2)]);
var state_16010__$1 = state_16010;
var statearr_16049_19129 = state_16010__$1;
(statearr_16049_19129[(2)] = inst_16004);

(statearr_16049_19129[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16011 === (10))){
var state_16010__$1 = state_16010;
var statearr_16051_19130 = state_16010__$1;
(statearr_16051_19130[(2)] = fc);

(statearr_16051_19130[(1)] = (11));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16011 === (8))){
var inst_15998 = (state_16010[(2)]);
var state_16010__$1 = state_16010;
if(cljs.core.truth_(inst_15998)){
var statearr_16054_19131 = state_16010__$1;
(statearr_16054_19131[(1)] = (12));

} else {
var statearr_16055_19132 = state_16010__$1;
(statearr_16055_19132[(1)] = (13));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__13885__auto__ = null;
var cljs$core$async$state_machine__13885__auto____0 = (function (){
var statearr_16058 = [null,null,null,null,null,null,null,null,null];
(statearr_16058[(0)] = cljs$core$async$state_machine__13885__auto__);

(statearr_16058[(1)] = (1));

return statearr_16058;
});
var cljs$core$async$state_machine__13885__auto____1 = (function (state_16010){
while(true){
var ret_value__13888__auto__ = (function (){try{while(true){
var result__13889__auto__ = switch__13884__auto__(state_16010);
if(cljs.core.keyword_identical_QMARK_(result__13889__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__13889__auto__;
}
break;
}
}catch (e16059){var ex__13890__auto__ = e16059;
var statearr_16064_19133 = state_16010;
(statearr_16064_19133[(2)] = ex__13890__auto__);


if(cljs.core.seq((state_16010[(4)]))){
var statearr_16065_19134 = state_16010;
(statearr_16065_19134[(1)] = cljs.core.first((state_16010[(4)])));

} else {
throw ex__13890__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__13888__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__19140 = state_16010;
state_16010 = G__19140;
continue;
} else {
return ret_value__13888__auto__;
}
break;
}
});
cljs$core$async$state_machine__13885__auto__ = function(state_16010){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__13885__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__13885__auto____1.call(this,state_16010);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__13885__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__13885__auto____0;
cljs$core$async$state_machine__13885__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__13885__auto____1;
return cljs$core$async$state_machine__13885__auto__;
})()
})();
var state__14888__auto__ = (function (){var statearr_16071 = f__14887__auto__();
(statearr_16071[(6)] = c__14886__auto___19112);

return statearr_16071;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__14888__auto__);
}));


return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [tc,fc], null);
}));

(cljs.core.async.split.cljs$lang$maxFixedArity = 4);

/**
 * f should be a function of 2 arguments. Returns a channel containing
 *   the single result of applying f to init and the first item from the
 *   channel, then applying f to that result and the 2nd item, etc. If
 *   the channel closes without yielding items, returns init and f is not
 *   called. ch must close before reduce produces a result.
 */
cljs.core.async.reduce = (function cljs$core$async$reduce(f,init,ch){
var c__14886__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__14887__auto__ = (function (){var switch__13884__auto__ = (function (state_16105){
var state_val_16107 = (state_16105[(1)]);
if((state_val_16107 === (7))){
var inst_16100 = (state_16105[(2)]);
var state_16105__$1 = state_16105;
var statearr_16113_19146 = state_16105__$1;
(statearr_16113_19146[(2)] = inst_16100);

(statearr_16113_19146[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16107 === (1))){
var inst_16079 = init;
var inst_16080 = inst_16079;
var state_16105__$1 = (function (){var statearr_16117 = state_16105;
(statearr_16117[(7)] = inst_16080);

return statearr_16117;
})();
var statearr_16118_19147 = state_16105__$1;
(statearr_16118_19147[(2)] = null);

(statearr_16118_19147[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16107 === (4))){
var inst_16083 = (state_16105[(8)]);
var inst_16083__$1 = (state_16105[(2)]);
var inst_16084 = (inst_16083__$1 == null);
var state_16105__$1 = (function (){var statearr_16119 = state_16105;
(statearr_16119[(8)] = inst_16083__$1);

return statearr_16119;
})();
if(cljs.core.truth_(inst_16084)){
var statearr_16122_19148 = state_16105__$1;
(statearr_16122_19148[(1)] = (5));

} else {
var statearr_16123_19149 = state_16105__$1;
(statearr_16123_19149[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16107 === (6))){
var inst_16083 = (state_16105[(8)]);
var inst_16080 = (state_16105[(7)]);
var inst_16090 = (state_16105[(9)]);
var inst_16090__$1 = (f.cljs$core$IFn$_invoke$arity$2 ? f.cljs$core$IFn$_invoke$arity$2(inst_16080,inst_16083) : f.call(null,inst_16080,inst_16083));
var inst_16091 = cljs.core.reduced_QMARK_(inst_16090__$1);
var state_16105__$1 = (function (){var statearr_16124 = state_16105;
(statearr_16124[(9)] = inst_16090__$1);

return statearr_16124;
})();
if(inst_16091){
var statearr_16125_19150 = state_16105__$1;
(statearr_16125_19150[(1)] = (8));

} else {
var statearr_16126_19151 = state_16105__$1;
(statearr_16126_19151[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16107 === (3))){
var inst_16102 = (state_16105[(2)]);
var state_16105__$1 = state_16105;
return cljs.core.async.impl.ioc_helpers.return_chan(state_16105__$1,inst_16102);
} else {
if((state_val_16107 === (2))){
var state_16105__$1 = state_16105;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_16105__$1,(4),ch);
} else {
if((state_val_16107 === (9))){
var inst_16090 = (state_16105[(9)]);
var inst_16080 = inst_16090;
var state_16105__$1 = (function (){var statearr_16134 = state_16105;
(statearr_16134[(7)] = inst_16080);

return statearr_16134;
})();
var statearr_16138_19152 = state_16105__$1;
(statearr_16138_19152[(2)] = null);

(statearr_16138_19152[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16107 === (5))){
var inst_16080 = (state_16105[(7)]);
var state_16105__$1 = state_16105;
var statearr_16140_19154 = state_16105__$1;
(statearr_16140_19154[(2)] = inst_16080);

(statearr_16140_19154[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16107 === (10))){
var inst_16098 = (state_16105[(2)]);
var state_16105__$1 = state_16105;
var statearr_16141_19155 = state_16105__$1;
(statearr_16141_19155[(2)] = inst_16098);

(statearr_16141_19155[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16107 === (8))){
var inst_16090 = (state_16105[(9)]);
var inst_16093 = cljs.core.deref(inst_16090);
var state_16105__$1 = state_16105;
var statearr_16152_19157 = state_16105__$1;
(statearr_16152_19157[(2)] = inst_16093);

(statearr_16152_19157[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$reduce_$_state_machine__13885__auto__ = null;
var cljs$core$async$reduce_$_state_machine__13885__auto____0 = (function (){
var statearr_16160 = [null,null,null,null,null,null,null,null,null,null];
(statearr_16160[(0)] = cljs$core$async$reduce_$_state_machine__13885__auto__);

(statearr_16160[(1)] = (1));

return statearr_16160;
});
var cljs$core$async$reduce_$_state_machine__13885__auto____1 = (function (state_16105){
while(true){
var ret_value__13888__auto__ = (function (){try{while(true){
var result__13889__auto__ = switch__13884__auto__(state_16105);
if(cljs.core.keyword_identical_QMARK_(result__13889__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__13889__auto__;
}
break;
}
}catch (e16172){var ex__13890__auto__ = e16172;
var statearr_16173_19158 = state_16105;
(statearr_16173_19158[(2)] = ex__13890__auto__);


if(cljs.core.seq((state_16105[(4)]))){
var statearr_16177_19159 = state_16105;
(statearr_16177_19159[(1)] = cljs.core.first((state_16105[(4)])));

} else {
throw ex__13890__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__13888__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__19160 = state_16105;
state_16105 = G__19160;
continue;
} else {
return ret_value__13888__auto__;
}
break;
}
});
cljs$core$async$reduce_$_state_machine__13885__auto__ = function(state_16105){
switch(arguments.length){
case 0:
return cljs$core$async$reduce_$_state_machine__13885__auto____0.call(this);
case 1:
return cljs$core$async$reduce_$_state_machine__13885__auto____1.call(this,state_16105);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$reduce_$_state_machine__13885__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$reduce_$_state_machine__13885__auto____0;
cljs$core$async$reduce_$_state_machine__13885__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$reduce_$_state_machine__13885__auto____1;
return cljs$core$async$reduce_$_state_machine__13885__auto__;
})()
})();
var state__14888__auto__ = (function (){var statearr_16190 = f__14887__auto__();
(statearr_16190[(6)] = c__14886__auto__);

return statearr_16190;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__14888__auto__);
}));

return c__14886__auto__;
});
/**
 * async/reduces a channel with a transformation (xform f).
 *   Returns a channel containing the result.  ch must close before
 *   transduce produces a result.
 */
cljs.core.async.transduce = (function cljs$core$async$transduce(xform,f,init,ch){
var f__$1 = (xform.cljs$core$IFn$_invoke$arity$1 ? xform.cljs$core$IFn$_invoke$arity$1(f) : xform.call(null,f));
var c__14886__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__14887__auto__ = (function (){var switch__13884__auto__ = (function (state_16235){
var state_val_16236 = (state_16235[(1)]);
if((state_val_16236 === (1))){
var inst_16221 = cljs.core.async.reduce(f__$1,init,ch);
var state_16235__$1 = state_16235;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_16235__$1,(2),inst_16221);
} else {
if((state_val_16236 === (2))){
var inst_16225 = (state_16235[(2)]);
var inst_16229 = (f__$1.cljs$core$IFn$_invoke$arity$1 ? f__$1.cljs$core$IFn$_invoke$arity$1(inst_16225) : f__$1.call(null,inst_16225));
var state_16235__$1 = state_16235;
return cljs.core.async.impl.ioc_helpers.return_chan(state_16235__$1,inst_16229);
} else {
return null;
}
}
});
return (function() {
var cljs$core$async$transduce_$_state_machine__13885__auto__ = null;
var cljs$core$async$transduce_$_state_machine__13885__auto____0 = (function (){
var statearr_16276 = [null,null,null,null,null,null,null];
(statearr_16276[(0)] = cljs$core$async$transduce_$_state_machine__13885__auto__);

(statearr_16276[(1)] = (1));

return statearr_16276;
});
var cljs$core$async$transduce_$_state_machine__13885__auto____1 = (function (state_16235){
while(true){
var ret_value__13888__auto__ = (function (){try{while(true){
var result__13889__auto__ = switch__13884__auto__(state_16235);
if(cljs.core.keyword_identical_QMARK_(result__13889__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__13889__auto__;
}
break;
}
}catch (e16286){var ex__13890__auto__ = e16286;
var statearr_16287_19173 = state_16235;
(statearr_16287_19173[(2)] = ex__13890__auto__);


if(cljs.core.seq((state_16235[(4)]))){
var statearr_16296_19174 = state_16235;
(statearr_16296_19174[(1)] = cljs.core.first((state_16235[(4)])));

} else {
throw ex__13890__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__13888__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__19181 = state_16235;
state_16235 = G__19181;
continue;
} else {
return ret_value__13888__auto__;
}
break;
}
});
cljs$core$async$transduce_$_state_machine__13885__auto__ = function(state_16235){
switch(arguments.length){
case 0:
return cljs$core$async$transduce_$_state_machine__13885__auto____0.call(this);
case 1:
return cljs$core$async$transduce_$_state_machine__13885__auto____1.call(this,state_16235);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$transduce_$_state_machine__13885__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$transduce_$_state_machine__13885__auto____0;
cljs$core$async$transduce_$_state_machine__13885__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$transduce_$_state_machine__13885__auto____1;
return cljs$core$async$transduce_$_state_machine__13885__auto__;
})()
})();
var state__14888__auto__ = (function (){var statearr_16305 = f__14887__auto__();
(statearr_16305[(6)] = c__14886__auto__);

return statearr_16305;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__14888__auto__);
}));

return c__14886__auto__;
});
/**
 * Puts the contents of coll into the supplied channel.
 * 
 *   By default the channel will be closed after the items are copied,
 *   but can be determined by the close? parameter.
 * 
 *   Returns a channel which will close after the items are copied.
 */
cljs.core.async.onto_chan_BANG_ = (function cljs$core$async$onto_chan_BANG_(var_args){
var G__16315 = arguments.length;
switch (G__16315) {
case 2:
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$2 = (function (ch,coll){
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3(ch,coll,true);
}));

(cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3 = (function (ch,coll,close_QMARK_){
var c__14886__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__14887__auto__ = (function (){var switch__13884__auto__ = (function (state_16351){
var state_val_16352 = (state_16351[(1)]);
if((state_val_16352 === (7))){
var inst_16332 = (state_16351[(2)]);
var state_16351__$1 = state_16351;
var statearr_16357_19187 = state_16351__$1;
(statearr_16357_19187[(2)] = inst_16332);

(statearr_16357_19187[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16352 === (1))){
var inst_16323 = cljs.core.seq(coll);
var inst_16324 = inst_16323;
var state_16351__$1 = (function (){var statearr_16358 = state_16351;
(statearr_16358[(7)] = inst_16324);

return statearr_16358;
})();
var statearr_16359_19188 = state_16351__$1;
(statearr_16359_19188[(2)] = null);

(statearr_16359_19188[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16352 === (4))){
var inst_16324 = (state_16351[(7)]);
var inst_16330 = cljs.core.first(inst_16324);
var state_16351__$1 = state_16351;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_16351__$1,(7),ch,inst_16330);
} else {
if((state_val_16352 === (13))){
var inst_16345 = (state_16351[(2)]);
var state_16351__$1 = state_16351;
var statearr_16360_19191 = state_16351__$1;
(statearr_16360_19191[(2)] = inst_16345);

(statearr_16360_19191[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16352 === (6))){
var inst_16335 = (state_16351[(2)]);
var state_16351__$1 = state_16351;
if(cljs.core.truth_(inst_16335)){
var statearr_16361_19192 = state_16351__$1;
(statearr_16361_19192[(1)] = (8));

} else {
var statearr_16366_19195 = state_16351__$1;
(statearr_16366_19195[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16352 === (3))){
var inst_16349 = (state_16351[(2)]);
var state_16351__$1 = state_16351;
return cljs.core.async.impl.ioc_helpers.return_chan(state_16351__$1,inst_16349);
} else {
if((state_val_16352 === (12))){
var state_16351__$1 = state_16351;
var statearr_16367_19196 = state_16351__$1;
(statearr_16367_19196[(2)] = null);

(statearr_16367_19196[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16352 === (2))){
var inst_16324 = (state_16351[(7)]);
var state_16351__$1 = state_16351;
if(cljs.core.truth_(inst_16324)){
var statearr_16368_19197 = state_16351__$1;
(statearr_16368_19197[(1)] = (4));

} else {
var statearr_16369_19198 = state_16351__$1;
(statearr_16369_19198[(1)] = (5));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16352 === (11))){
var inst_16342 = cljs.core.async.close_BANG_(ch);
var state_16351__$1 = state_16351;
var statearr_16371_19207 = state_16351__$1;
(statearr_16371_19207[(2)] = inst_16342);

(statearr_16371_19207[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16352 === (9))){
var state_16351__$1 = state_16351;
if(cljs.core.truth_(close_QMARK_)){
var statearr_16372_19213 = state_16351__$1;
(statearr_16372_19213[(1)] = (11));

} else {
var statearr_16373_19214 = state_16351__$1;
(statearr_16373_19214[(1)] = (12));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16352 === (5))){
var inst_16324 = (state_16351[(7)]);
var state_16351__$1 = state_16351;
var statearr_16374_19239 = state_16351__$1;
(statearr_16374_19239[(2)] = inst_16324);

(statearr_16374_19239[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16352 === (10))){
var inst_16347 = (state_16351[(2)]);
var state_16351__$1 = state_16351;
var statearr_16375_19240 = state_16351__$1;
(statearr_16375_19240[(2)] = inst_16347);

(statearr_16375_19240[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16352 === (8))){
var inst_16324 = (state_16351[(7)]);
var inst_16338 = cljs.core.next(inst_16324);
var inst_16324__$1 = inst_16338;
var state_16351__$1 = (function (){var statearr_16377 = state_16351;
(statearr_16377[(7)] = inst_16324__$1);

return statearr_16377;
})();
var statearr_16378_19246 = state_16351__$1;
(statearr_16378_19246[(2)] = null);

(statearr_16378_19246[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__13885__auto__ = null;
var cljs$core$async$state_machine__13885__auto____0 = (function (){
var statearr_16379 = [null,null,null,null,null,null,null,null];
(statearr_16379[(0)] = cljs$core$async$state_machine__13885__auto__);

(statearr_16379[(1)] = (1));

return statearr_16379;
});
var cljs$core$async$state_machine__13885__auto____1 = (function (state_16351){
while(true){
var ret_value__13888__auto__ = (function (){try{while(true){
var result__13889__auto__ = switch__13884__auto__(state_16351);
if(cljs.core.keyword_identical_QMARK_(result__13889__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__13889__auto__;
}
break;
}
}catch (e16380){var ex__13890__auto__ = e16380;
var statearr_16382_19247 = state_16351;
(statearr_16382_19247[(2)] = ex__13890__auto__);


if(cljs.core.seq((state_16351[(4)]))){
var statearr_16383_19251 = state_16351;
(statearr_16383_19251[(1)] = cljs.core.first((state_16351[(4)])));

} else {
throw ex__13890__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__13888__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__19252 = state_16351;
state_16351 = G__19252;
continue;
} else {
return ret_value__13888__auto__;
}
break;
}
});
cljs$core$async$state_machine__13885__auto__ = function(state_16351){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__13885__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__13885__auto____1.call(this,state_16351);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__13885__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__13885__auto____0;
cljs$core$async$state_machine__13885__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__13885__auto____1;
return cljs$core$async$state_machine__13885__auto__;
})()
})();
var state__14888__auto__ = (function (){var statearr_16385 = f__14887__auto__();
(statearr_16385[(6)] = c__14886__auto__);

return statearr_16385;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__14888__auto__);
}));

return c__14886__auto__;
}));

(cljs.core.async.onto_chan_BANG_.cljs$lang$maxFixedArity = 3);

/**
 * Creates and returns a channel which contains the contents of coll,
 *   closing when exhausted.
 */
cljs.core.async.to_chan_BANG_ = (function cljs$core$async$to_chan_BANG_(coll){
var ch = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(cljs.core.bounded_count((100),coll));
cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$2(ch,coll);

return ch;
});
/**
 * Deprecated - use onto-chan!
 */
cljs.core.async.onto_chan = (function cljs$core$async$onto_chan(var_args){
var G__16387 = arguments.length;
switch (G__16387) {
case 2:
return cljs.core.async.onto_chan.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.onto_chan.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.onto_chan.cljs$core$IFn$_invoke$arity$2 = (function (ch,coll){
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3(ch,coll,true);
}));

(cljs.core.async.onto_chan.cljs$core$IFn$_invoke$arity$3 = (function (ch,coll,close_QMARK_){
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3(ch,coll,close_QMARK_);
}));

(cljs.core.async.onto_chan.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - use to-chan!
 */
cljs.core.async.to_chan = (function cljs$core$async$to_chan(coll){
return cljs.core.async.to_chan_BANG_(coll);
});

/**
 * @interface
 */
cljs.core.async.Mux = function(){};

var cljs$core$async$Mux$muxch_STAR_$dyn_19275 = (function (_){
var x__5350__auto__ = (((_ == null))?null:_);
var m__5351__auto__ = (cljs.core.async.muxch_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$1(_) : m__5351__auto__.call(null,_));
} else {
var m__5349__auto__ = (cljs.core.async.muxch_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$1(_) : m__5349__auto__.call(null,_));
} else {
throw cljs.core.missing_protocol("Mux.muxch*",_);
}
}
});
cljs.core.async.muxch_STAR_ = (function cljs$core$async$muxch_STAR_(_){
if((((!((_ == null)))) && ((!((_.cljs$core$async$Mux$muxch_STAR_$arity$1 == null)))))){
return _.cljs$core$async$Mux$muxch_STAR_$arity$1(_);
} else {
return cljs$core$async$Mux$muxch_STAR_$dyn_19275(_);
}
});


/**
 * @interface
 */
cljs.core.async.Mult = function(){};

var cljs$core$async$Mult$tap_STAR_$dyn_19281 = (function (m,ch,close_QMARK_){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.tap_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$3(m,ch,close_QMARK_) : m__5351__auto__.call(null,m,ch,close_QMARK_));
} else {
var m__5349__auto__ = (cljs.core.async.tap_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$3(m,ch,close_QMARK_) : m__5349__auto__.call(null,m,ch,close_QMARK_));
} else {
throw cljs.core.missing_protocol("Mult.tap*",m);
}
}
});
cljs.core.async.tap_STAR_ = (function cljs$core$async$tap_STAR_(m,ch,close_QMARK_){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mult$tap_STAR_$arity$3 == null)))))){
return m.cljs$core$async$Mult$tap_STAR_$arity$3(m,ch,close_QMARK_);
} else {
return cljs$core$async$Mult$tap_STAR_$dyn_19281(m,ch,close_QMARK_);
}
});

var cljs$core$async$Mult$untap_STAR_$dyn_19311 = (function (m,ch){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.untap_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5351__auto__.call(null,m,ch));
} else {
var m__5349__auto__ = (cljs.core.async.untap_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5349__auto__.call(null,m,ch));
} else {
throw cljs.core.missing_protocol("Mult.untap*",m);
}
}
});
cljs.core.async.untap_STAR_ = (function cljs$core$async$untap_STAR_(m,ch){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mult$untap_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mult$untap_STAR_$arity$2(m,ch);
} else {
return cljs$core$async$Mult$untap_STAR_$dyn_19311(m,ch);
}
});

var cljs$core$async$Mult$untap_all_STAR_$dyn_19316 = (function (m){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.untap_all_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$1(m) : m__5351__auto__.call(null,m));
} else {
var m__5349__auto__ = (cljs.core.async.untap_all_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$1(m) : m__5349__auto__.call(null,m));
} else {
throw cljs.core.missing_protocol("Mult.untap-all*",m);
}
}
});
cljs.core.async.untap_all_STAR_ = (function cljs$core$async$untap_all_STAR_(m){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mult$untap_all_STAR_$arity$1 == null)))))){
return m.cljs$core$async$Mult$untap_all_STAR_$arity$1(m);
} else {
return cljs$core$async$Mult$untap_all_STAR_$dyn_19316(m);
}
});


/**
* @constructor
 * @implements {cljs.core.async.Mult}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.async.Mux}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async16413 = (function (ch,cs,meta16414){
this.ch = ch;
this.cs = cs;
this.meta16414 = meta16414;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async16413.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_16415,meta16414__$1){
var self__ = this;
var _16415__$1 = this;
return (new cljs.core.async.t_cljs$core$async16413(self__.ch,self__.cs,meta16414__$1));
}));

(cljs.core.async.t_cljs$core$async16413.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_16415){
var self__ = this;
var _16415__$1 = this;
return self__.meta16414;
}));

(cljs.core.async.t_cljs$core$async16413.prototype.cljs$core$async$Mux$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async16413.prototype.cljs$core$async$Mux$muxch_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.ch;
}));

(cljs.core.async.t_cljs$core$async16413.prototype.cljs$core$async$Mult$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async16413.prototype.cljs$core$async$Mult$tap_STAR_$arity$3 = (function (_,ch__$1,close_QMARK_){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(self__.cs,cljs.core.assoc,ch__$1,close_QMARK_);

return null;
}));

(cljs.core.async.t_cljs$core$async16413.prototype.cljs$core$async$Mult$untap_STAR_$arity$2 = (function (_,ch__$1){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.cs,cljs.core.dissoc,ch__$1);

return null;
}));

(cljs.core.async.t_cljs$core$async16413.prototype.cljs$core$async$Mult$untap_all_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.reset_BANG_(self__.cs,cljs.core.PersistentArrayMap.EMPTY);

return null;
}));

(cljs.core.async.t_cljs$core$async16413.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"cs","cs",-117024463,null),new cljs.core.Symbol(null,"meta16414","meta16414",-1148375656,null)], null);
}));

(cljs.core.async.t_cljs$core$async16413.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async16413.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async16413");

(cljs.core.async.t_cljs$core$async16413.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async16413");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async16413.
 */
cljs.core.async.__GT_t_cljs$core$async16413 = (function cljs$core$async$__GT_t_cljs$core$async16413(ch,cs,meta16414){
return (new cljs.core.async.t_cljs$core$async16413(ch,cs,meta16414));
});


/**
 * Creates and returns a mult(iple) of the supplied channel. Channels
 *   containing copies of the channel can be created with 'tap', and
 *   detached with 'untap'.
 * 
 *   Each item is distributed to all taps in parallel and synchronously,
 *   i.e. each tap must accept before the next item is distributed. Use
 *   buffering/windowing to prevent slow taps from holding up the mult.
 * 
 *   Items received when there are no taps get dropped.
 * 
 *   If a tap puts to a closed channel, it will be removed from the mult.
 */
cljs.core.async.mult = (function cljs$core$async$mult(ch){
var cs = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var m = (new cljs.core.async.t_cljs$core$async16413(ch,cs,cljs.core.PersistentArrayMap.EMPTY));
var dchan = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
var dctr = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var done = (function (_){
if((cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(dctr,cljs.core.dec) === (0))){
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(dchan,true);
} else {
return null;
}
});
var c__14886__auto___19345 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__14887__auto__ = (function (){var switch__13884__auto__ = (function (state_16597){
var state_val_16598 = (state_16597[(1)]);
if((state_val_16598 === (7))){
var inst_16589 = (state_16597[(2)]);
var state_16597__$1 = state_16597;
var statearr_16600_19346 = state_16597__$1;
(statearr_16600_19346[(2)] = inst_16589);

(statearr_16600_19346[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16598 === (20))){
var inst_16488 = (state_16597[(7)]);
var inst_16501 = cljs.core.first(inst_16488);
var inst_16502 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_16501,(0),null);
var inst_16503 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_16501,(1),null);
var state_16597__$1 = (function (){var statearr_16601 = state_16597;
(statearr_16601[(8)] = inst_16502);

return statearr_16601;
})();
if(cljs.core.truth_(inst_16503)){
var statearr_16603_19347 = state_16597__$1;
(statearr_16603_19347[(1)] = (22));

} else {
var statearr_16604_19348 = state_16597__$1;
(statearr_16604_19348[(1)] = (23));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16598 === (27))){
var inst_16533 = (state_16597[(9)]);
var inst_16540 = (state_16597[(10)]);
var inst_16456 = (state_16597[(11)]);
var inst_16531 = (state_16597[(12)]);
var inst_16540__$1 = cljs.core._nth(inst_16531,inst_16533);
var inst_16541 = cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$3(inst_16540__$1,inst_16456,done);
var state_16597__$1 = (function (){var statearr_16609 = state_16597;
(statearr_16609[(10)] = inst_16540__$1);

return statearr_16609;
})();
if(cljs.core.truth_(inst_16541)){
var statearr_16612_19349 = state_16597__$1;
(statearr_16612_19349[(1)] = (30));

} else {
var statearr_16615_19350 = state_16597__$1;
(statearr_16615_19350[(1)] = (31));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16598 === (1))){
var state_16597__$1 = state_16597;
var statearr_16619_19351 = state_16597__$1;
(statearr_16619_19351[(2)] = null);

(statearr_16619_19351[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16598 === (24))){
var inst_16488 = (state_16597[(7)]);
var inst_16508 = (state_16597[(2)]);
var inst_16509 = cljs.core.next(inst_16488);
var inst_16466 = inst_16509;
var inst_16467 = null;
var inst_16468 = (0);
var inst_16469 = (0);
var state_16597__$1 = (function (){var statearr_16620 = state_16597;
(statearr_16620[(13)] = inst_16469);

(statearr_16620[(14)] = inst_16466);

(statearr_16620[(15)] = inst_16467);

(statearr_16620[(16)] = inst_16508);

(statearr_16620[(17)] = inst_16468);

return statearr_16620;
})();
var statearr_16621_19352 = state_16597__$1;
(statearr_16621_19352[(2)] = null);

(statearr_16621_19352[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16598 === (39))){
var state_16597__$1 = state_16597;
var statearr_16654_19353 = state_16597__$1;
(statearr_16654_19353[(2)] = null);

(statearr_16654_19353[(1)] = (41));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16598 === (4))){
var inst_16456 = (state_16597[(11)]);
var inst_16456__$1 = (state_16597[(2)]);
var inst_16457 = (inst_16456__$1 == null);
var state_16597__$1 = (function (){var statearr_16655 = state_16597;
(statearr_16655[(11)] = inst_16456__$1);

return statearr_16655;
})();
if(cljs.core.truth_(inst_16457)){
var statearr_16656_19358 = state_16597__$1;
(statearr_16656_19358[(1)] = (5));

} else {
var statearr_16657_19359 = state_16597__$1;
(statearr_16657_19359[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16598 === (15))){
var inst_16469 = (state_16597[(13)]);
var inst_16466 = (state_16597[(14)]);
var inst_16467 = (state_16597[(15)]);
var inst_16468 = (state_16597[(17)]);
var inst_16484 = (state_16597[(2)]);
var inst_16485 = (inst_16469 + (1));
var tmp16622 = inst_16466;
var tmp16623 = inst_16467;
var tmp16624 = inst_16468;
var inst_16466__$1 = tmp16622;
var inst_16467__$1 = tmp16623;
var inst_16468__$1 = tmp16624;
var inst_16469__$1 = inst_16485;
var state_16597__$1 = (function (){var statearr_16658 = state_16597;
(statearr_16658[(13)] = inst_16469__$1);

(statearr_16658[(14)] = inst_16466__$1);

(statearr_16658[(15)] = inst_16467__$1);

(statearr_16658[(18)] = inst_16484);

(statearr_16658[(17)] = inst_16468__$1);

return statearr_16658;
})();
var statearr_16663_19363 = state_16597__$1;
(statearr_16663_19363[(2)] = null);

(statearr_16663_19363[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16598 === (21))){
var inst_16512 = (state_16597[(2)]);
var state_16597__$1 = state_16597;
var statearr_16671_19365 = state_16597__$1;
(statearr_16671_19365[(2)] = inst_16512);

(statearr_16671_19365[(1)] = (18));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16598 === (31))){
var inst_16540 = (state_16597[(10)]);
var inst_16544 = m.cljs$core$async$Mult$untap_STAR_$arity$2(null,inst_16540);
var state_16597__$1 = state_16597;
var statearr_16676_19366 = state_16597__$1;
(statearr_16676_19366[(2)] = inst_16544);

(statearr_16676_19366[(1)] = (32));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16598 === (32))){
var inst_16533 = (state_16597[(9)]);
var inst_16532 = (state_16597[(19)]);
var inst_16530 = (state_16597[(20)]);
var inst_16531 = (state_16597[(12)]);
var inst_16546 = (state_16597[(2)]);
var inst_16547 = (inst_16533 + (1));
var tmp16664 = inst_16532;
var tmp16665 = inst_16530;
var tmp16666 = inst_16531;
var inst_16530__$1 = tmp16665;
var inst_16531__$1 = tmp16666;
var inst_16532__$1 = tmp16664;
var inst_16533__$1 = inst_16547;
var state_16597__$1 = (function (){var statearr_16694 = state_16597;
(statearr_16694[(9)] = inst_16533__$1);

(statearr_16694[(19)] = inst_16532__$1);

(statearr_16694[(21)] = inst_16546);

(statearr_16694[(20)] = inst_16530__$1);

(statearr_16694[(12)] = inst_16531__$1);

return statearr_16694;
})();
var statearr_16703_19367 = state_16597__$1;
(statearr_16703_19367[(2)] = null);

(statearr_16703_19367[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16598 === (40))){
var inst_16562 = (state_16597[(22)]);
var inst_16566 = m.cljs$core$async$Mult$untap_STAR_$arity$2(null,inst_16562);
var state_16597__$1 = state_16597;
var statearr_16707_19368 = state_16597__$1;
(statearr_16707_19368[(2)] = inst_16566);

(statearr_16707_19368[(1)] = (41));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16598 === (33))){
var inst_16551 = (state_16597[(23)]);
var inst_16553 = cljs.core.chunked_seq_QMARK_(inst_16551);
var state_16597__$1 = state_16597;
if(inst_16553){
var statearr_16709_19369 = state_16597__$1;
(statearr_16709_19369[(1)] = (36));

} else {
var statearr_16710_19370 = state_16597__$1;
(statearr_16710_19370[(1)] = (37));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16598 === (13))){
var inst_16478 = (state_16597[(24)]);
var inst_16481 = cljs.core.async.close_BANG_(inst_16478);
var state_16597__$1 = state_16597;
var statearr_16714_19375 = state_16597__$1;
(statearr_16714_19375[(2)] = inst_16481);

(statearr_16714_19375[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16598 === (22))){
var inst_16502 = (state_16597[(8)]);
var inst_16505 = cljs.core.async.close_BANG_(inst_16502);
var state_16597__$1 = state_16597;
var statearr_16724_19376 = state_16597__$1;
(statearr_16724_19376[(2)] = inst_16505);

(statearr_16724_19376[(1)] = (24));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16598 === (36))){
var inst_16551 = (state_16597[(23)]);
var inst_16556 = cljs.core.chunk_first(inst_16551);
var inst_16558 = cljs.core.chunk_rest(inst_16551);
var inst_16559 = cljs.core.count(inst_16556);
var inst_16530 = inst_16558;
var inst_16531 = inst_16556;
var inst_16532 = inst_16559;
var inst_16533 = (0);
var state_16597__$1 = (function (){var statearr_16736 = state_16597;
(statearr_16736[(9)] = inst_16533);

(statearr_16736[(19)] = inst_16532);

(statearr_16736[(20)] = inst_16530);

(statearr_16736[(12)] = inst_16531);

return statearr_16736;
})();
var statearr_16742_19383 = state_16597__$1;
(statearr_16742_19383[(2)] = null);

(statearr_16742_19383[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16598 === (41))){
var inst_16551 = (state_16597[(23)]);
var inst_16568 = (state_16597[(2)]);
var inst_16569 = cljs.core.next(inst_16551);
var inst_16530 = inst_16569;
var inst_16531 = null;
var inst_16532 = (0);
var inst_16533 = (0);
var state_16597__$1 = (function (){var statearr_16750 = state_16597;
(statearr_16750[(9)] = inst_16533);

(statearr_16750[(19)] = inst_16532);

(statearr_16750[(25)] = inst_16568);

(statearr_16750[(20)] = inst_16530);

(statearr_16750[(12)] = inst_16531);

return statearr_16750;
})();
var statearr_16752_19384 = state_16597__$1;
(statearr_16752_19384[(2)] = null);

(statearr_16752_19384[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16598 === (43))){
var state_16597__$1 = state_16597;
var statearr_16754_19388 = state_16597__$1;
(statearr_16754_19388[(2)] = null);

(statearr_16754_19388[(1)] = (44));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16598 === (29))){
var inst_16577 = (state_16597[(2)]);
var state_16597__$1 = state_16597;
var statearr_16755_19389 = state_16597__$1;
(statearr_16755_19389[(2)] = inst_16577);

(statearr_16755_19389[(1)] = (26));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16598 === (44))){
var inst_16586 = (state_16597[(2)]);
var state_16597__$1 = (function (){var statearr_16756 = state_16597;
(statearr_16756[(26)] = inst_16586);

return statearr_16756;
})();
var statearr_16757_19390 = state_16597__$1;
(statearr_16757_19390[(2)] = null);

(statearr_16757_19390[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16598 === (6))){
var inst_16522 = (state_16597[(27)]);
var inst_16521 = cljs.core.deref(cs);
var inst_16522__$1 = cljs.core.keys(inst_16521);
var inst_16523 = cljs.core.count(inst_16522__$1);
var inst_16524 = cljs.core.reset_BANG_(dctr,inst_16523);
var inst_16529 = cljs.core.seq(inst_16522__$1);
var inst_16530 = inst_16529;
var inst_16531 = null;
var inst_16532 = (0);
var inst_16533 = (0);
var state_16597__$1 = (function (){var statearr_16759 = state_16597;
(statearr_16759[(9)] = inst_16533);

(statearr_16759[(19)] = inst_16532);

(statearr_16759[(28)] = inst_16524);

(statearr_16759[(20)] = inst_16530);

(statearr_16759[(12)] = inst_16531);

(statearr_16759[(27)] = inst_16522__$1);

return statearr_16759;
})();
var statearr_16760_19391 = state_16597__$1;
(statearr_16760_19391[(2)] = null);

(statearr_16760_19391[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16598 === (28))){
var inst_16530 = (state_16597[(20)]);
var inst_16551 = (state_16597[(23)]);
var inst_16551__$1 = cljs.core.seq(inst_16530);
var state_16597__$1 = (function (){var statearr_16763 = state_16597;
(statearr_16763[(23)] = inst_16551__$1);

return statearr_16763;
})();
if(inst_16551__$1){
var statearr_16771_19392 = state_16597__$1;
(statearr_16771_19392[(1)] = (33));

} else {
var statearr_16777_19393 = state_16597__$1;
(statearr_16777_19393[(1)] = (34));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16598 === (25))){
var inst_16533 = (state_16597[(9)]);
var inst_16532 = (state_16597[(19)]);
var inst_16536 = (inst_16533 < inst_16532);
var inst_16537 = inst_16536;
var state_16597__$1 = state_16597;
if(cljs.core.truth_(inst_16537)){
var statearr_16782_19398 = state_16597__$1;
(statearr_16782_19398[(1)] = (27));

} else {
var statearr_16785_19399 = state_16597__$1;
(statearr_16785_19399[(1)] = (28));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16598 === (34))){
var state_16597__$1 = state_16597;
var statearr_16786_19400 = state_16597__$1;
(statearr_16786_19400[(2)] = null);

(statearr_16786_19400[(1)] = (35));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16598 === (17))){
var state_16597__$1 = state_16597;
var statearr_16787_19401 = state_16597__$1;
(statearr_16787_19401[(2)] = null);

(statearr_16787_19401[(1)] = (18));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16598 === (3))){
var inst_16592 = (state_16597[(2)]);
var state_16597__$1 = state_16597;
return cljs.core.async.impl.ioc_helpers.return_chan(state_16597__$1,inst_16592);
} else {
if((state_val_16598 === (12))){
var inst_16517 = (state_16597[(2)]);
var state_16597__$1 = state_16597;
var statearr_16788_19406 = state_16597__$1;
(statearr_16788_19406[(2)] = inst_16517);

(statearr_16788_19406[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16598 === (2))){
var state_16597__$1 = state_16597;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_16597__$1,(4),ch);
} else {
if((state_val_16598 === (23))){
var state_16597__$1 = state_16597;
var statearr_16793_19415 = state_16597__$1;
(statearr_16793_19415[(2)] = null);

(statearr_16793_19415[(1)] = (24));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16598 === (35))){
var inst_16575 = (state_16597[(2)]);
var state_16597__$1 = state_16597;
var statearr_16794_19416 = state_16597__$1;
(statearr_16794_19416[(2)] = inst_16575);

(statearr_16794_19416[(1)] = (29));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16598 === (19))){
var inst_16488 = (state_16597[(7)]);
var inst_16492 = cljs.core.chunk_first(inst_16488);
var inst_16493 = cljs.core.chunk_rest(inst_16488);
var inst_16494 = cljs.core.count(inst_16492);
var inst_16466 = inst_16493;
var inst_16467 = inst_16492;
var inst_16468 = inst_16494;
var inst_16469 = (0);
var state_16597__$1 = (function (){var statearr_16795 = state_16597;
(statearr_16795[(13)] = inst_16469);

(statearr_16795[(14)] = inst_16466);

(statearr_16795[(15)] = inst_16467);

(statearr_16795[(17)] = inst_16468);

return statearr_16795;
})();
var statearr_16803_19418 = state_16597__$1;
(statearr_16803_19418[(2)] = null);

(statearr_16803_19418[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16598 === (11))){
var inst_16488 = (state_16597[(7)]);
var inst_16466 = (state_16597[(14)]);
var inst_16488__$1 = cljs.core.seq(inst_16466);
var state_16597__$1 = (function (){var statearr_16806 = state_16597;
(statearr_16806[(7)] = inst_16488__$1);

return statearr_16806;
})();
if(inst_16488__$1){
var statearr_16808_19419 = state_16597__$1;
(statearr_16808_19419[(1)] = (16));

} else {
var statearr_16810_19420 = state_16597__$1;
(statearr_16810_19420[(1)] = (17));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16598 === (9))){
var inst_16519 = (state_16597[(2)]);
var state_16597__$1 = state_16597;
var statearr_16811_19421 = state_16597__$1;
(statearr_16811_19421[(2)] = inst_16519);

(statearr_16811_19421[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16598 === (5))){
var inst_16464 = cljs.core.deref(cs);
var inst_16465 = cljs.core.seq(inst_16464);
var inst_16466 = inst_16465;
var inst_16467 = null;
var inst_16468 = (0);
var inst_16469 = (0);
var state_16597__$1 = (function (){var statearr_16815 = state_16597;
(statearr_16815[(13)] = inst_16469);

(statearr_16815[(14)] = inst_16466);

(statearr_16815[(15)] = inst_16467);

(statearr_16815[(17)] = inst_16468);

return statearr_16815;
})();
var statearr_16818_19422 = state_16597__$1;
(statearr_16818_19422[(2)] = null);

(statearr_16818_19422[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16598 === (14))){
var state_16597__$1 = state_16597;
var statearr_16821_19423 = state_16597__$1;
(statearr_16821_19423[(2)] = null);

(statearr_16821_19423[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16598 === (45))){
var inst_16583 = (state_16597[(2)]);
var state_16597__$1 = state_16597;
var statearr_16825_19424 = state_16597__$1;
(statearr_16825_19424[(2)] = inst_16583);

(statearr_16825_19424[(1)] = (44));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16598 === (26))){
var inst_16522 = (state_16597[(27)]);
var inst_16579 = (state_16597[(2)]);
var inst_16580 = cljs.core.seq(inst_16522);
var state_16597__$1 = (function (){var statearr_16831 = state_16597;
(statearr_16831[(29)] = inst_16579);

return statearr_16831;
})();
if(inst_16580){
var statearr_16833_19428 = state_16597__$1;
(statearr_16833_19428[(1)] = (42));

} else {
var statearr_16836_19431 = state_16597__$1;
(statearr_16836_19431[(1)] = (43));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16598 === (16))){
var inst_16488 = (state_16597[(7)]);
var inst_16490 = cljs.core.chunked_seq_QMARK_(inst_16488);
var state_16597__$1 = state_16597;
if(inst_16490){
var statearr_16840_19432 = state_16597__$1;
(statearr_16840_19432[(1)] = (19));

} else {
var statearr_16841_19433 = state_16597__$1;
(statearr_16841_19433[(1)] = (20));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16598 === (38))){
var inst_16572 = (state_16597[(2)]);
var state_16597__$1 = state_16597;
var statearr_16844_19434 = state_16597__$1;
(statearr_16844_19434[(2)] = inst_16572);

(statearr_16844_19434[(1)] = (35));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16598 === (30))){
var state_16597__$1 = state_16597;
var statearr_16847_19435 = state_16597__$1;
(statearr_16847_19435[(2)] = null);

(statearr_16847_19435[(1)] = (32));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16598 === (10))){
var inst_16469 = (state_16597[(13)]);
var inst_16467 = (state_16597[(15)]);
var inst_16477 = cljs.core._nth(inst_16467,inst_16469);
var inst_16478 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_16477,(0),null);
var inst_16479 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_16477,(1),null);
var state_16597__$1 = (function (){var statearr_16849 = state_16597;
(statearr_16849[(24)] = inst_16478);

return statearr_16849;
})();
if(cljs.core.truth_(inst_16479)){
var statearr_16851_19438 = state_16597__$1;
(statearr_16851_19438[(1)] = (13));

} else {
var statearr_16852_19442 = state_16597__$1;
(statearr_16852_19442[(1)] = (14));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16598 === (18))){
var inst_16515 = (state_16597[(2)]);
var state_16597__$1 = state_16597;
var statearr_16855_19443 = state_16597__$1;
(statearr_16855_19443[(2)] = inst_16515);

(statearr_16855_19443[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16598 === (42))){
var state_16597__$1 = state_16597;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_16597__$1,(45),dchan);
} else {
if((state_val_16598 === (37))){
var inst_16562 = (state_16597[(22)]);
var inst_16551 = (state_16597[(23)]);
var inst_16456 = (state_16597[(11)]);
var inst_16562__$1 = cljs.core.first(inst_16551);
var inst_16563 = cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$3(inst_16562__$1,inst_16456,done);
var state_16597__$1 = (function (){var statearr_16857 = state_16597;
(statearr_16857[(22)] = inst_16562__$1);

return statearr_16857;
})();
if(cljs.core.truth_(inst_16563)){
var statearr_16862_19444 = state_16597__$1;
(statearr_16862_19444[(1)] = (39));

} else {
var statearr_16863_19445 = state_16597__$1;
(statearr_16863_19445[(1)] = (40));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16598 === (8))){
var inst_16469 = (state_16597[(13)]);
var inst_16468 = (state_16597[(17)]);
var inst_16471 = (inst_16469 < inst_16468);
var inst_16472 = inst_16471;
var state_16597__$1 = state_16597;
if(cljs.core.truth_(inst_16472)){
var statearr_16867_19446 = state_16597__$1;
(statearr_16867_19446[(1)] = (10));

} else {
var statearr_16869_19447 = state_16597__$1;
(statearr_16869_19447[(1)] = (11));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$mult_$_state_machine__13885__auto__ = null;
var cljs$core$async$mult_$_state_machine__13885__auto____0 = (function (){
var statearr_16873 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_16873[(0)] = cljs$core$async$mult_$_state_machine__13885__auto__);

(statearr_16873[(1)] = (1));

return statearr_16873;
});
var cljs$core$async$mult_$_state_machine__13885__auto____1 = (function (state_16597){
while(true){
var ret_value__13888__auto__ = (function (){try{while(true){
var result__13889__auto__ = switch__13884__auto__(state_16597);
if(cljs.core.keyword_identical_QMARK_(result__13889__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__13889__auto__;
}
break;
}
}catch (e16877){var ex__13890__auto__ = e16877;
var statearr_16878_19452 = state_16597;
(statearr_16878_19452[(2)] = ex__13890__auto__);


if(cljs.core.seq((state_16597[(4)]))){
var statearr_16879_19453 = state_16597;
(statearr_16879_19453[(1)] = cljs.core.first((state_16597[(4)])));

} else {
throw ex__13890__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__13888__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__19454 = state_16597;
state_16597 = G__19454;
continue;
} else {
return ret_value__13888__auto__;
}
break;
}
});
cljs$core$async$mult_$_state_machine__13885__auto__ = function(state_16597){
switch(arguments.length){
case 0:
return cljs$core$async$mult_$_state_machine__13885__auto____0.call(this);
case 1:
return cljs$core$async$mult_$_state_machine__13885__auto____1.call(this,state_16597);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$mult_$_state_machine__13885__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$mult_$_state_machine__13885__auto____0;
cljs$core$async$mult_$_state_machine__13885__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$mult_$_state_machine__13885__auto____1;
return cljs$core$async$mult_$_state_machine__13885__auto__;
})()
})();
var state__14888__auto__ = (function (){var statearr_16887 = f__14887__auto__();
(statearr_16887[(6)] = c__14886__auto___19345);

return statearr_16887;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__14888__auto__);
}));


return m;
});
/**
 * Copies the mult source onto the supplied channel.
 * 
 *   By default the channel will be closed when the source closes,
 *   but can be determined by the close? parameter.
 */
cljs.core.async.tap = (function cljs$core$async$tap(var_args){
var G__16894 = arguments.length;
switch (G__16894) {
case 2:
return cljs.core.async.tap.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.tap.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.tap.cljs$core$IFn$_invoke$arity$2 = (function (mult,ch){
return cljs.core.async.tap.cljs$core$IFn$_invoke$arity$3(mult,ch,true);
}));

(cljs.core.async.tap.cljs$core$IFn$_invoke$arity$3 = (function (mult,ch,close_QMARK_){
cljs.core.async.tap_STAR_(mult,ch,close_QMARK_);

return ch;
}));

(cljs.core.async.tap.cljs$lang$maxFixedArity = 3);

/**
 * Disconnects a target channel from a mult
 */
cljs.core.async.untap = (function cljs$core$async$untap(mult,ch){
return cljs.core.async.untap_STAR_(mult,ch);
});
/**
 * Disconnects all target channels from a mult
 */
cljs.core.async.untap_all = (function cljs$core$async$untap_all(mult){
return cljs.core.async.untap_all_STAR_(mult);
});

/**
 * @interface
 */
cljs.core.async.Mix = function(){};

var cljs$core$async$Mix$admix_STAR_$dyn_19457 = (function (m,ch){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.admix_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5351__auto__.call(null,m,ch));
} else {
var m__5349__auto__ = (cljs.core.async.admix_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5349__auto__.call(null,m,ch));
} else {
throw cljs.core.missing_protocol("Mix.admix*",m);
}
}
});
cljs.core.async.admix_STAR_ = (function cljs$core$async$admix_STAR_(m,ch){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$admix_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mix$admix_STAR_$arity$2(m,ch);
} else {
return cljs$core$async$Mix$admix_STAR_$dyn_19457(m,ch);
}
});

var cljs$core$async$Mix$unmix_STAR_$dyn_19462 = (function (m,ch){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.unmix_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5351__auto__.call(null,m,ch));
} else {
var m__5349__auto__ = (cljs.core.async.unmix_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5349__auto__.call(null,m,ch));
} else {
throw cljs.core.missing_protocol("Mix.unmix*",m);
}
}
});
cljs.core.async.unmix_STAR_ = (function cljs$core$async$unmix_STAR_(m,ch){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$unmix_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mix$unmix_STAR_$arity$2(m,ch);
} else {
return cljs$core$async$Mix$unmix_STAR_$dyn_19462(m,ch);
}
});

var cljs$core$async$Mix$unmix_all_STAR_$dyn_19465 = (function (m){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.unmix_all_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$1(m) : m__5351__auto__.call(null,m));
} else {
var m__5349__auto__ = (cljs.core.async.unmix_all_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$1(m) : m__5349__auto__.call(null,m));
} else {
throw cljs.core.missing_protocol("Mix.unmix-all*",m);
}
}
});
cljs.core.async.unmix_all_STAR_ = (function cljs$core$async$unmix_all_STAR_(m){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$unmix_all_STAR_$arity$1 == null)))))){
return m.cljs$core$async$Mix$unmix_all_STAR_$arity$1(m);
} else {
return cljs$core$async$Mix$unmix_all_STAR_$dyn_19465(m);
}
});

var cljs$core$async$Mix$toggle_STAR_$dyn_19466 = (function (m,state_map){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.toggle_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$2(m,state_map) : m__5351__auto__.call(null,m,state_map));
} else {
var m__5349__auto__ = (cljs.core.async.toggle_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$2(m,state_map) : m__5349__auto__.call(null,m,state_map));
} else {
throw cljs.core.missing_protocol("Mix.toggle*",m);
}
}
});
cljs.core.async.toggle_STAR_ = (function cljs$core$async$toggle_STAR_(m,state_map){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$toggle_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mix$toggle_STAR_$arity$2(m,state_map);
} else {
return cljs$core$async$Mix$toggle_STAR_$dyn_19466(m,state_map);
}
});

var cljs$core$async$Mix$solo_mode_STAR_$dyn_19468 = (function (m,mode){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.solo_mode_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$2(m,mode) : m__5351__auto__.call(null,m,mode));
} else {
var m__5349__auto__ = (cljs.core.async.solo_mode_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$2(m,mode) : m__5349__auto__.call(null,m,mode));
} else {
throw cljs.core.missing_protocol("Mix.solo-mode*",m);
}
}
});
cljs.core.async.solo_mode_STAR_ = (function cljs$core$async$solo_mode_STAR_(m,mode){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$solo_mode_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mix$solo_mode_STAR_$arity$2(m,mode);
} else {
return cljs$core$async$Mix$solo_mode_STAR_$dyn_19468(m,mode);
}
});

cljs.core.async.ioc_alts_BANG_ = (function cljs$core$async$ioc_alts_BANG_(var_args){
var args__5732__auto__ = [];
var len__5726__auto___19469 = arguments.length;
var i__5727__auto___19470 = (0);
while(true){
if((i__5727__auto___19470 < len__5726__auto___19469)){
args__5732__auto__.push((arguments[i__5727__auto___19470]));

var G__19471 = (i__5727__auto___19470 + (1));
i__5727__auto___19470 = G__19471;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((3) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((3)),(0),null)):null);
return cljs.core.async.ioc_alts_BANG_.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),argseq__5733__auto__);
});

(cljs.core.async.ioc_alts_BANG_.cljs$core$IFn$_invoke$arity$variadic = (function (state,cont_block,ports,p__16965){
var map__16966 = p__16965;
var map__16966__$1 = cljs.core.__destructure_map(map__16966);
var opts = map__16966__$1;
var statearr_16969_19477 = state;
(statearr_16969_19477[(1)] = cont_block);


var temp__5804__auto__ = cljs.core.async.do_alts((function (val){
var statearr_16970_19478 = state;
(statearr_16970_19478[(2)] = val);


return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state);
}),ports,opts);
if(cljs.core.truth_(temp__5804__auto__)){
var cb = temp__5804__auto__;
var statearr_16977_19479 = state;
(statearr_16977_19479[(2)] = cljs.core.deref(cb));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}));

(cljs.core.async.ioc_alts_BANG_.cljs$lang$maxFixedArity = (3));

/** @this {Function} */
(cljs.core.async.ioc_alts_BANG_.cljs$lang$applyTo = (function (seq16956){
var G__16957 = cljs.core.first(seq16956);
var seq16956__$1 = cljs.core.next(seq16956);
var G__16958 = cljs.core.first(seq16956__$1);
var seq16956__$2 = cljs.core.next(seq16956__$1);
var G__16959 = cljs.core.first(seq16956__$2);
var seq16956__$3 = cljs.core.next(seq16956__$2);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__16957,G__16958,G__16959,seq16956__$3);
}));


/**
* @constructor
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.async.Mix}
 * @implements {cljs.core.async.Mux}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async17004 = (function (change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,meta17005){
this.change = change;
this.solo_mode = solo_mode;
this.pick = pick;
this.cs = cs;
this.calc_state = calc_state;
this.out = out;
this.changed = changed;
this.solo_modes = solo_modes;
this.attrs = attrs;
this.meta17005 = meta17005;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async17004.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_17006,meta17005__$1){
var self__ = this;
var _17006__$1 = this;
return (new cljs.core.async.t_cljs$core$async17004(self__.change,self__.solo_mode,self__.pick,self__.cs,self__.calc_state,self__.out,self__.changed,self__.solo_modes,self__.attrs,meta17005__$1));
}));

(cljs.core.async.t_cljs$core$async17004.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_17006){
var self__ = this;
var _17006__$1 = this;
return self__.meta17005;
}));

(cljs.core.async.t_cljs$core$async17004.prototype.cljs$core$async$Mux$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async17004.prototype.cljs$core$async$Mux$muxch_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.out;
}));

(cljs.core.async.t_cljs$core$async17004.prototype.cljs$core$async$Mix$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async17004.prototype.cljs$core$async$Mix$admix_STAR_$arity$2 = (function (_,ch){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(self__.cs,cljs.core.assoc,ch,cljs.core.PersistentArrayMap.EMPTY);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null));
}));

(cljs.core.async.t_cljs$core$async17004.prototype.cljs$core$async$Mix$unmix_STAR_$arity$2 = (function (_,ch){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.cs,cljs.core.dissoc,ch);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null));
}));

(cljs.core.async.t_cljs$core$async17004.prototype.cljs$core$async$Mix$unmix_all_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.reset_BANG_(self__.cs,cljs.core.PersistentArrayMap.EMPTY);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null));
}));

(cljs.core.async.t_cljs$core$async17004.prototype.cljs$core$async$Mix$toggle_STAR_$arity$2 = (function (_,state_map){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.cs,cljs.core.partial.cljs$core$IFn$_invoke$arity$2(cljs.core.merge_with,cljs.core.merge),state_map);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null));
}));

(cljs.core.async.t_cljs$core$async17004.prototype.cljs$core$async$Mix$solo_mode_STAR_$arity$2 = (function (_,mode){
var self__ = this;
var ___$1 = this;
if(cljs.core.truth_((self__.solo_modes.cljs$core$IFn$_invoke$arity$1 ? self__.solo_modes.cljs$core$IFn$_invoke$arity$1(mode) : self__.solo_modes.call(null,mode)))){
} else {
throw (new Error(["Assert failed: ",["mode must be one of: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(self__.solo_modes)].join(''),"\n","(solo-modes mode)"].join('')));
}

cljs.core.reset_BANG_(self__.solo_mode,mode);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null));
}));

(cljs.core.async.t_cljs$core$async17004.getBasis = (function (){
return new cljs.core.PersistentVector(null, 10, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"change","change",477485025,null),new cljs.core.Symbol(null,"solo-mode","solo-mode",2031788074,null),new cljs.core.Symbol(null,"pick","pick",1300068175,null),new cljs.core.Symbol(null,"cs","cs",-117024463,null),new cljs.core.Symbol(null,"calc-state","calc-state",-349968968,null),new cljs.core.Symbol(null,"out","out",729986010,null),new cljs.core.Symbol(null,"changed","changed",-2083710852,null),new cljs.core.Symbol(null,"solo-modes","solo-modes",882180540,null),new cljs.core.Symbol(null,"attrs","attrs",-450137186,null),new cljs.core.Symbol(null,"meta17005","meta17005",-832257897,null)], null);
}));

(cljs.core.async.t_cljs$core$async17004.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async17004.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async17004");

(cljs.core.async.t_cljs$core$async17004.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async17004");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async17004.
 */
cljs.core.async.__GT_t_cljs$core$async17004 = (function cljs$core$async$__GT_t_cljs$core$async17004(change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,meta17005){
return (new cljs.core.async.t_cljs$core$async17004(change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,meta17005));
});


/**
 * Creates and returns a mix of one or more input channels which will
 *   be put on the supplied out channel. Input sources can be added to
 *   the mix with 'admix', and removed with 'unmix'. A mix supports
 *   soloing, muting and pausing multiple inputs atomically using
 *   'toggle', and can solo using either muting or pausing as determined
 *   by 'solo-mode'.
 * 
 *   Each channel can have zero or more boolean modes set via 'toggle':
 * 
 *   :solo - when true, only this (ond other soloed) channel(s) will appear
 *        in the mix output channel. :mute and :pause states of soloed
 *        channels are ignored. If solo-mode is :mute, non-soloed
 *        channels are muted, if :pause, non-soloed channels are
 *        paused.
 * 
 *   :mute - muted channels will have their contents consumed but not included in the mix
 *   :pause - paused channels will not have their contents consumed (and thus also not included in the mix)
 */
cljs.core.async.mix = (function cljs$core$async$mix(out){
var cs = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var solo_modes = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"pause","pause",-2095325672),null,new cljs.core.Keyword(null,"mute","mute",1151223646),null], null), null);
var attrs = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(solo_modes,new cljs.core.Keyword(null,"solo","solo",-316350075));
var solo_mode = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"mute","mute",1151223646));
var change = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(cljs.core.async.sliding_buffer((1)));
var changed = (function (){
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(change,true);
});
var pick = (function (attr,chs){
return cljs.core.reduce_kv((function (ret,c,v){
if(cljs.core.truth_((attr.cljs$core$IFn$_invoke$arity$1 ? attr.cljs$core$IFn$_invoke$arity$1(v) : attr.call(null,v)))){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(ret,c);
} else {
return ret;
}
}),cljs.core.PersistentHashSet.EMPTY,chs);
});
var calc_state = (function (){
var chs = cljs.core.deref(cs);
var mode = cljs.core.deref(solo_mode);
var solos = pick(new cljs.core.Keyword(null,"solo","solo",-316350075),chs);
var pauses = pick(new cljs.core.Keyword(null,"pause","pause",-2095325672),chs);
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"solos","solos",1441458643),solos,new cljs.core.Keyword(null,"mutes","mutes",1068806309),pick(new cljs.core.Keyword(null,"mute","mute",1151223646),chs),new cljs.core.Keyword(null,"reads","reads",-1215067361),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(((((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(mode,new cljs.core.Keyword(null,"pause","pause",-2095325672))) && ((!(cljs.core.empty_QMARK_(solos))))))?cljs.core.vec(solos):cljs.core.vec(cljs.core.remove.cljs$core$IFn$_invoke$arity$2(pauses,cljs.core.keys(chs)))),change)], null);
});
var m = (new cljs.core.async.t_cljs$core$async17004(change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,cljs.core.PersistentArrayMap.EMPTY));
var c__14886__auto___19508 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__14887__auto__ = (function (){var switch__13884__auto__ = (function (state_17105){
var state_val_17107 = (state_17105[(1)]);
if((state_val_17107 === (7))){
var inst_17062 = (state_17105[(2)]);
var state_17105__$1 = state_17105;
if(cljs.core.truth_(inst_17062)){
var statearr_17112_19509 = state_17105__$1;
(statearr_17112_19509[(1)] = (8));

} else {
var statearr_17113_19514 = state_17105__$1;
(statearr_17113_19514[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17107 === (20))){
var inst_17052 = (state_17105[(7)]);
var state_17105__$1 = state_17105;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_17105__$1,(23),out,inst_17052);
} else {
if((state_val_17107 === (1))){
var inst_17032 = calc_state();
var inst_17033 = cljs.core.__destructure_map(inst_17032);
var inst_17034 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_17033,new cljs.core.Keyword(null,"solos","solos",1441458643));
var inst_17035 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_17033,new cljs.core.Keyword(null,"mutes","mutes",1068806309));
var inst_17036 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_17033,new cljs.core.Keyword(null,"reads","reads",-1215067361));
var inst_17037 = inst_17032;
var state_17105__$1 = (function (){var statearr_17115 = state_17105;
(statearr_17115[(8)] = inst_17036);

(statearr_17115[(9)] = inst_17034);

(statearr_17115[(10)] = inst_17035);

(statearr_17115[(11)] = inst_17037);

return statearr_17115;
})();
var statearr_17116_19517 = state_17105__$1;
(statearr_17116_19517[(2)] = null);

(statearr_17116_19517[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17107 === (24))){
var inst_17042 = (state_17105[(12)]);
var inst_17037 = inst_17042;
var state_17105__$1 = (function (){var statearr_17117 = state_17105;
(statearr_17117[(11)] = inst_17037);

return statearr_17117;
})();
var statearr_17118_19519 = state_17105__$1;
(statearr_17118_19519[(2)] = null);

(statearr_17118_19519[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17107 === (4))){
var inst_17052 = (state_17105[(7)]);
var inst_17057 = (state_17105[(13)]);
var inst_17050 = (state_17105[(2)]);
var inst_17052__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_17050,(0),null);
var inst_17053 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_17050,(1),null);
var inst_17057__$1 = (inst_17052__$1 == null);
var state_17105__$1 = (function (){var statearr_17120 = state_17105;
(statearr_17120[(7)] = inst_17052__$1);

(statearr_17120[(13)] = inst_17057__$1);

(statearr_17120[(14)] = inst_17053);

return statearr_17120;
})();
if(cljs.core.truth_(inst_17057__$1)){
var statearr_17122_19520 = state_17105__$1;
(statearr_17122_19520[(1)] = (5));

} else {
var statearr_17123_19521 = state_17105__$1;
(statearr_17123_19521[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17107 === (15))){
var inst_17043 = (state_17105[(15)]);
var inst_17076 = (state_17105[(16)]);
var inst_17076__$1 = cljs.core.empty_QMARK_(inst_17043);
var state_17105__$1 = (function (){var statearr_17127 = state_17105;
(statearr_17127[(16)] = inst_17076__$1);

return statearr_17127;
})();
if(inst_17076__$1){
var statearr_17128_19522 = state_17105__$1;
(statearr_17128_19522[(1)] = (17));

} else {
var statearr_17129_19523 = state_17105__$1;
(statearr_17129_19523[(1)] = (18));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17107 === (21))){
var inst_17042 = (state_17105[(12)]);
var inst_17037 = inst_17042;
var state_17105__$1 = (function (){var statearr_17131 = state_17105;
(statearr_17131[(11)] = inst_17037);

return statearr_17131;
})();
var statearr_17132_19524 = state_17105__$1;
(statearr_17132_19524[(2)] = null);

(statearr_17132_19524[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17107 === (13))){
var inst_17069 = (state_17105[(2)]);
var inst_17070 = calc_state();
var inst_17037 = inst_17070;
var state_17105__$1 = (function (){var statearr_17144 = state_17105;
(statearr_17144[(17)] = inst_17069);

(statearr_17144[(11)] = inst_17037);

return statearr_17144;
})();
var statearr_17145_19525 = state_17105__$1;
(statearr_17145_19525[(2)] = null);

(statearr_17145_19525[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17107 === (22))){
var inst_17096 = (state_17105[(2)]);
var state_17105__$1 = state_17105;
var statearr_17151_19526 = state_17105__$1;
(statearr_17151_19526[(2)] = inst_17096);

(statearr_17151_19526[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17107 === (6))){
var inst_17053 = (state_17105[(14)]);
var inst_17060 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_17053,change);
var state_17105__$1 = state_17105;
var statearr_17154_19527 = state_17105__$1;
(statearr_17154_19527[(2)] = inst_17060);

(statearr_17154_19527[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17107 === (25))){
var state_17105__$1 = state_17105;
var statearr_17159_19528 = state_17105__$1;
(statearr_17159_19528[(2)] = null);

(statearr_17159_19528[(1)] = (26));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17107 === (17))){
var inst_17053 = (state_17105[(14)]);
var inst_17044 = (state_17105[(18)]);
var inst_17078 = (inst_17044.cljs$core$IFn$_invoke$arity$1 ? inst_17044.cljs$core$IFn$_invoke$arity$1(inst_17053) : inst_17044.call(null,inst_17053));
var inst_17079 = cljs.core.not(inst_17078);
var state_17105__$1 = state_17105;
var statearr_17160_19532 = state_17105__$1;
(statearr_17160_19532[(2)] = inst_17079);

(statearr_17160_19532[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17107 === (3))){
var inst_17101 = (state_17105[(2)]);
var state_17105__$1 = state_17105;
return cljs.core.async.impl.ioc_helpers.return_chan(state_17105__$1,inst_17101);
} else {
if((state_val_17107 === (12))){
var state_17105__$1 = state_17105;
var statearr_17168_19533 = state_17105__$1;
(statearr_17168_19533[(2)] = null);

(statearr_17168_19533[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17107 === (2))){
var inst_17042 = (state_17105[(12)]);
var inst_17037 = (state_17105[(11)]);
var inst_17042__$1 = cljs.core.__destructure_map(inst_17037);
var inst_17043 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_17042__$1,new cljs.core.Keyword(null,"solos","solos",1441458643));
var inst_17044 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_17042__$1,new cljs.core.Keyword(null,"mutes","mutes",1068806309));
var inst_17045 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_17042__$1,new cljs.core.Keyword(null,"reads","reads",-1215067361));
var state_17105__$1 = (function (){var statearr_17172 = state_17105;
(statearr_17172[(12)] = inst_17042__$1);

(statearr_17172[(15)] = inst_17043);

(statearr_17172[(18)] = inst_17044);

return statearr_17172;
})();
return cljs.core.async.ioc_alts_BANG_(state_17105__$1,(4),inst_17045);
} else {
if((state_val_17107 === (23))){
var inst_17087 = (state_17105[(2)]);
var state_17105__$1 = state_17105;
if(cljs.core.truth_(inst_17087)){
var statearr_17174_19543 = state_17105__$1;
(statearr_17174_19543[(1)] = (24));

} else {
var statearr_17175_19544 = state_17105__$1;
(statearr_17175_19544[(1)] = (25));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17107 === (19))){
var inst_17082 = (state_17105[(2)]);
var state_17105__$1 = state_17105;
var statearr_17179_19545 = state_17105__$1;
(statearr_17179_19545[(2)] = inst_17082);

(statearr_17179_19545[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17107 === (11))){
var inst_17053 = (state_17105[(14)]);
var inst_17066 = cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(cs,cljs.core.dissoc,inst_17053);
var state_17105__$1 = state_17105;
var statearr_17186_19552 = state_17105__$1;
(statearr_17186_19552[(2)] = inst_17066);

(statearr_17186_19552[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17107 === (9))){
var inst_17073 = (state_17105[(19)]);
var inst_17043 = (state_17105[(15)]);
var inst_17053 = (state_17105[(14)]);
var inst_17073__$1 = (inst_17043.cljs$core$IFn$_invoke$arity$1 ? inst_17043.cljs$core$IFn$_invoke$arity$1(inst_17053) : inst_17043.call(null,inst_17053));
var state_17105__$1 = (function (){var statearr_17191 = state_17105;
(statearr_17191[(19)] = inst_17073__$1);

return statearr_17191;
})();
if(cljs.core.truth_(inst_17073__$1)){
var statearr_17192_19553 = state_17105__$1;
(statearr_17192_19553[(1)] = (14));

} else {
var statearr_17194_19555 = state_17105__$1;
(statearr_17194_19555[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17107 === (5))){
var inst_17057 = (state_17105[(13)]);
var state_17105__$1 = state_17105;
var statearr_17199_19556 = state_17105__$1;
(statearr_17199_19556[(2)] = inst_17057);

(statearr_17199_19556[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17107 === (14))){
var inst_17073 = (state_17105[(19)]);
var state_17105__$1 = state_17105;
var statearr_17200_19559 = state_17105__$1;
(statearr_17200_19559[(2)] = inst_17073);

(statearr_17200_19559[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17107 === (26))){
var inst_17092 = (state_17105[(2)]);
var state_17105__$1 = state_17105;
var statearr_17204_19560 = state_17105__$1;
(statearr_17204_19560[(2)] = inst_17092);

(statearr_17204_19560[(1)] = (22));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17107 === (16))){
var inst_17084 = (state_17105[(2)]);
var state_17105__$1 = state_17105;
if(cljs.core.truth_(inst_17084)){
var statearr_17209_19564 = state_17105__$1;
(statearr_17209_19564[(1)] = (20));

} else {
var statearr_17212_19565 = state_17105__$1;
(statearr_17212_19565[(1)] = (21));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17107 === (10))){
var inst_17098 = (state_17105[(2)]);
var state_17105__$1 = state_17105;
var statearr_17215_19566 = state_17105__$1;
(statearr_17215_19566[(2)] = inst_17098);

(statearr_17215_19566[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17107 === (18))){
var inst_17076 = (state_17105[(16)]);
var state_17105__$1 = state_17105;
var statearr_17216_19570 = state_17105__$1;
(statearr_17216_19570[(2)] = inst_17076);

(statearr_17216_19570[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17107 === (8))){
var inst_17052 = (state_17105[(7)]);
var inst_17064 = (inst_17052 == null);
var state_17105__$1 = state_17105;
if(cljs.core.truth_(inst_17064)){
var statearr_17217_19571 = state_17105__$1;
(statearr_17217_19571[(1)] = (11));

} else {
var statearr_17218_19572 = state_17105__$1;
(statearr_17218_19572[(1)] = (12));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$mix_$_state_machine__13885__auto__ = null;
var cljs$core$async$mix_$_state_machine__13885__auto____0 = (function (){
var statearr_17220 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_17220[(0)] = cljs$core$async$mix_$_state_machine__13885__auto__);

(statearr_17220[(1)] = (1));

return statearr_17220;
});
var cljs$core$async$mix_$_state_machine__13885__auto____1 = (function (state_17105){
while(true){
var ret_value__13888__auto__ = (function (){try{while(true){
var result__13889__auto__ = switch__13884__auto__(state_17105);
if(cljs.core.keyword_identical_QMARK_(result__13889__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__13889__auto__;
}
break;
}
}catch (e17221){var ex__13890__auto__ = e17221;
var statearr_17222_19576 = state_17105;
(statearr_17222_19576[(2)] = ex__13890__auto__);


if(cljs.core.seq((state_17105[(4)]))){
var statearr_17223_19579 = state_17105;
(statearr_17223_19579[(1)] = cljs.core.first((state_17105[(4)])));

} else {
throw ex__13890__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__13888__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__19582 = state_17105;
state_17105 = G__19582;
continue;
} else {
return ret_value__13888__auto__;
}
break;
}
});
cljs$core$async$mix_$_state_machine__13885__auto__ = function(state_17105){
switch(arguments.length){
case 0:
return cljs$core$async$mix_$_state_machine__13885__auto____0.call(this);
case 1:
return cljs$core$async$mix_$_state_machine__13885__auto____1.call(this,state_17105);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$mix_$_state_machine__13885__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$mix_$_state_machine__13885__auto____0;
cljs$core$async$mix_$_state_machine__13885__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$mix_$_state_machine__13885__auto____1;
return cljs$core$async$mix_$_state_machine__13885__auto__;
})()
})();
var state__14888__auto__ = (function (){var statearr_17224 = f__14887__auto__();
(statearr_17224[(6)] = c__14886__auto___19508);

return statearr_17224;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__14888__auto__);
}));


return m;
});
/**
 * Adds ch as an input to the mix
 */
cljs.core.async.admix = (function cljs$core$async$admix(mix,ch){
return cljs.core.async.admix_STAR_(mix,ch);
});
/**
 * Removes ch as an input to the mix
 */
cljs.core.async.unmix = (function cljs$core$async$unmix(mix,ch){
return cljs.core.async.unmix_STAR_(mix,ch);
});
/**
 * removes all inputs from the mix
 */
cljs.core.async.unmix_all = (function cljs$core$async$unmix_all(mix){
return cljs.core.async.unmix_all_STAR_(mix);
});
/**
 * Atomically sets the state(s) of one or more channels in a mix. The
 *   state map is a map of channels -> channel-state-map. A
 *   channel-state-map is a map of attrs -> boolean, where attr is one or
 *   more of :mute, :pause or :solo. Any states supplied are merged with
 *   the current state.
 * 
 *   Note that channels can be added to a mix via toggle, which can be
 *   used to add channels in a particular (e.g. paused) state.
 */
cljs.core.async.toggle = (function cljs$core$async$toggle(mix,state_map){
return cljs.core.async.toggle_STAR_(mix,state_map);
});
/**
 * Sets the solo mode of the mix. mode must be one of :mute or :pause
 */
cljs.core.async.solo_mode = (function cljs$core$async$solo_mode(mix,mode){
return cljs.core.async.solo_mode_STAR_(mix,mode);
});

/**
 * @interface
 */
cljs.core.async.Pub = function(){};

var cljs$core$async$Pub$sub_STAR_$dyn_19586 = (function (p,v,ch,close_QMARK_){
var x__5350__auto__ = (((p == null))?null:p);
var m__5351__auto__ = (cljs.core.async.sub_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$4 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$4(p,v,ch,close_QMARK_) : m__5351__auto__.call(null,p,v,ch,close_QMARK_));
} else {
var m__5349__auto__ = (cljs.core.async.sub_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$4 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$4(p,v,ch,close_QMARK_) : m__5349__auto__.call(null,p,v,ch,close_QMARK_));
} else {
throw cljs.core.missing_protocol("Pub.sub*",p);
}
}
});
cljs.core.async.sub_STAR_ = (function cljs$core$async$sub_STAR_(p,v,ch,close_QMARK_){
if((((!((p == null)))) && ((!((p.cljs$core$async$Pub$sub_STAR_$arity$4 == null)))))){
return p.cljs$core$async$Pub$sub_STAR_$arity$4(p,v,ch,close_QMARK_);
} else {
return cljs$core$async$Pub$sub_STAR_$dyn_19586(p,v,ch,close_QMARK_);
}
});

var cljs$core$async$Pub$unsub_STAR_$dyn_19587 = (function (p,v,ch){
var x__5350__auto__ = (((p == null))?null:p);
var m__5351__auto__ = (cljs.core.async.unsub_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$3(p,v,ch) : m__5351__auto__.call(null,p,v,ch));
} else {
var m__5349__auto__ = (cljs.core.async.unsub_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$3(p,v,ch) : m__5349__auto__.call(null,p,v,ch));
} else {
throw cljs.core.missing_protocol("Pub.unsub*",p);
}
}
});
cljs.core.async.unsub_STAR_ = (function cljs$core$async$unsub_STAR_(p,v,ch){
if((((!((p == null)))) && ((!((p.cljs$core$async$Pub$unsub_STAR_$arity$3 == null)))))){
return p.cljs$core$async$Pub$unsub_STAR_$arity$3(p,v,ch);
} else {
return cljs$core$async$Pub$unsub_STAR_$dyn_19587(p,v,ch);
}
});

var cljs$core$async$Pub$unsub_all_STAR_$dyn_19590 = (function() {
var G__19591 = null;
var G__19591__1 = (function (p){
var x__5350__auto__ = (((p == null))?null:p);
var m__5351__auto__ = (cljs.core.async.unsub_all_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$1(p) : m__5351__auto__.call(null,p));
} else {
var m__5349__auto__ = (cljs.core.async.unsub_all_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$1(p) : m__5349__auto__.call(null,p));
} else {
throw cljs.core.missing_protocol("Pub.unsub-all*",p);
}
}
});
var G__19591__2 = (function (p,v){
var x__5350__auto__ = (((p == null))?null:p);
var m__5351__auto__ = (cljs.core.async.unsub_all_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$2(p,v) : m__5351__auto__.call(null,p,v));
} else {
var m__5349__auto__ = (cljs.core.async.unsub_all_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$2(p,v) : m__5349__auto__.call(null,p,v));
} else {
throw cljs.core.missing_protocol("Pub.unsub-all*",p);
}
}
});
G__19591 = function(p,v){
switch(arguments.length){
case 1:
return G__19591__1.call(this,p);
case 2:
return G__19591__2.call(this,p,v);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__19591.cljs$core$IFn$_invoke$arity$1 = G__19591__1;
G__19591.cljs$core$IFn$_invoke$arity$2 = G__19591__2;
return G__19591;
})()
;
cljs.core.async.unsub_all_STAR_ = (function cljs$core$async$unsub_all_STAR_(var_args){
var G__17314 = arguments.length;
switch (G__17314) {
case 1:
return cljs.core.async.unsub_all_STAR_.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.unsub_all_STAR_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.unsub_all_STAR_.cljs$core$IFn$_invoke$arity$1 = (function (p){
if((((!((p == null)))) && ((!((p.cljs$core$async$Pub$unsub_all_STAR_$arity$1 == null)))))){
return p.cljs$core$async$Pub$unsub_all_STAR_$arity$1(p);
} else {
return cljs$core$async$Pub$unsub_all_STAR_$dyn_19590(p);
}
}));

(cljs.core.async.unsub_all_STAR_.cljs$core$IFn$_invoke$arity$2 = (function (p,v){
if((((!((p == null)))) && ((!((p.cljs$core$async$Pub$unsub_all_STAR_$arity$2 == null)))))){
return p.cljs$core$async$Pub$unsub_all_STAR_$arity$2(p,v);
} else {
return cljs$core$async$Pub$unsub_all_STAR_$dyn_19590(p,v);
}
}));

(cljs.core.async.unsub_all_STAR_.cljs$lang$maxFixedArity = 2);



/**
* @constructor
 * @implements {cljs.core.async.Pub}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.async.Mux}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async17345 = (function (ch,topic_fn,buf_fn,mults,ensure_mult,meta17346){
this.ch = ch;
this.topic_fn = topic_fn;
this.buf_fn = buf_fn;
this.mults = mults;
this.ensure_mult = ensure_mult;
this.meta17346 = meta17346;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async17345.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_17347,meta17346__$1){
var self__ = this;
var _17347__$1 = this;
return (new cljs.core.async.t_cljs$core$async17345(self__.ch,self__.topic_fn,self__.buf_fn,self__.mults,self__.ensure_mult,meta17346__$1));
}));

(cljs.core.async.t_cljs$core$async17345.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_17347){
var self__ = this;
var _17347__$1 = this;
return self__.meta17346;
}));

(cljs.core.async.t_cljs$core$async17345.prototype.cljs$core$async$Mux$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async17345.prototype.cljs$core$async$Mux$muxch_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.ch;
}));

(cljs.core.async.t_cljs$core$async17345.prototype.cljs$core$async$Pub$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async17345.prototype.cljs$core$async$Pub$sub_STAR_$arity$4 = (function (p,topic,ch__$1,close_QMARK_){
var self__ = this;
var p__$1 = this;
var m = (self__.ensure_mult.cljs$core$IFn$_invoke$arity$1 ? self__.ensure_mult.cljs$core$IFn$_invoke$arity$1(topic) : self__.ensure_mult.call(null,topic));
return cljs.core.async.tap.cljs$core$IFn$_invoke$arity$3(m,ch__$1,close_QMARK_);
}));

(cljs.core.async.t_cljs$core$async17345.prototype.cljs$core$async$Pub$unsub_STAR_$arity$3 = (function (p,topic,ch__$1){
var self__ = this;
var p__$1 = this;
var temp__5804__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(self__.mults),topic);
if(cljs.core.truth_(temp__5804__auto__)){
var m = temp__5804__auto__;
return cljs.core.async.untap(m,ch__$1);
} else {
return null;
}
}));

(cljs.core.async.t_cljs$core$async17345.prototype.cljs$core$async$Pub$unsub_all_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.reset_BANG_(self__.mults,cljs.core.PersistentArrayMap.EMPTY);
}));

(cljs.core.async.t_cljs$core$async17345.prototype.cljs$core$async$Pub$unsub_all_STAR_$arity$2 = (function (_,topic){
var self__ = this;
var ___$1 = this;
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.mults,cljs.core.dissoc,topic);
}));

(cljs.core.async.t_cljs$core$async17345.getBasis = (function (){
return new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"topic-fn","topic-fn",-862449736,null),new cljs.core.Symbol(null,"buf-fn","buf-fn",-1200281591,null),new cljs.core.Symbol(null,"mults","mults",-461114485,null),new cljs.core.Symbol(null,"ensure-mult","ensure-mult",1796584816,null),new cljs.core.Symbol(null,"meta17346","meta17346",1805270059,null)], null);
}));

(cljs.core.async.t_cljs$core$async17345.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async17345.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async17345");

(cljs.core.async.t_cljs$core$async17345.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async17345");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async17345.
 */
cljs.core.async.__GT_t_cljs$core$async17345 = (function cljs$core$async$__GT_t_cljs$core$async17345(ch,topic_fn,buf_fn,mults,ensure_mult,meta17346){
return (new cljs.core.async.t_cljs$core$async17345(ch,topic_fn,buf_fn,mults,ensure_mult,meta17346));
});


/**
 * Creates and returns a pub(lication) of the supplied channel,
 *   partitioned into topics by the topic-fn. topic-fn will be applied to
 *   each value on the channel and the result will determine the 'topic'
 *   on which that value will be put. Channels can be subscribed to
 *   receive copies of topics using 'sub', and unsubscribed using
 *   'unsub'. Each topic will be handled by an internal mult on a
 *   dedicated channel. By default these internal channels are
 *   unbuffered, but a buf-fn can be supplied which, given a topic,
 *   creates a buffer with desired properties.
 * 
 *   Each item is distributed to all subs in parallel and synchronously,
 *   i.e. each sub must accept before the next item is distributed. Use
 *   buffering/windowing to prevent slow subs from holding up the pub.
 * 
 *   Items received when there are no matching subs get dropped.
 * 
 *   Note that if buf-fns are used then each topic is handled
 *   asynchronously, i.e. if a channel is subscribed to more than one
 *   topic it should not expect them to be interleaved identically with
 *   the source.
 */
cljs.core.async.pub = (function cljs$core$async$pub(var_args){
var G__17338 = arguments.length;
switch (G__17338) {
case 2:
return cljs.core.async.pub.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.pub.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.pub.cljs$core$IFn$_invoke$arity$2 = (function (ch,topic_fn){
return cljs.core.async.pub.cljs$core$IFn$_invoke$arity$3(ch,topic_fn,cljs.core.constantly(null));
}));

(cljs.core.async.pub.cljs$core$IFn$_invoke$arity$3 = (function (ch,topic_fn,buf_fn){
var mults = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var ensure_mult = (function (topic){
var or__5002__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(mults),topic);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(mults,(function (p1__17328_SHARP_){
if(cljs.core.truth_((p1__17328_SHARP_.cljs$core$IFn$_invoke$arity$1 ? p1__17328_SHARP_.cljs$core$IFn$_invoke$arity$1(topic) : p1__17328_SHARP_.call(null,topic)))){
return p1__17328_SHARP_;
} else {
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(p1__17328_SHARP_,topic,cljs.core.async.mult(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((buf_fn.cljs$core$IFn$_invoke$arity$1 ? buf_fn.cljs$core$IFn$_invoke$arity$1(topic) : buf_fn.call(null,topic)))));
}
})),topic);
}
});
var p = (new cljs.core.async.t_cljs$core$async17345(ch,topic_fn,buf_fn,mults,ensure_mult,cljs.core.PersistentArrayMap.EMPTY));
var c__14886__auto___19604 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__14887__auto__ = (function (){var switch__13884__auto__ = (function (state_17446){
var state_val_17447 = (state_17446[(1)]);
if((state_val_17447 === (7))){
var inst_17438 = (state_17446[(2)]);
var state_17446__$1 = state_17446;
var statearr_17449_19605 = state_17446__$1;
(statearr_17449_19605[(2)] = inst_17438);

(statearr_17449_19605[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17447 === (20))){
var state_17446__$1 = state_17446;
var statearr_17450_19608 = state_17446__$1;
(statearr_17450_19608[(2)] = null);

(statearr_17450_19608[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17447 === (1))){
var state_17446__$1 = state_17446;
var statearr_17451_19610 = state_17446__$1;
(statearr_17451_19610[(2)] = null);

(statearr_17451_19610[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17447 === (24))){
var inst_17421 = (state_17446[(7)]);
var inst_17430 = cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(mults,cljs.core.dissoc,inst_17421);
var state_17446__$1 = state_17446;
var statearr_17452_19615 = state_17446__$1;
(statearr_17452_19615[(2)] = inst_17430);

(statearr_17452_19615[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17447 === (4))){
var inst_17364 = (state_17446[(8)]);
var inst_17364__$1 = (state_17446[(2)]);
var inst_17369 = (inst_17364__$1 == null);
var state_17446__$1 = (function (){var statearr_17453 = state_17446;
(statearr_17453[(8)] = inst_17364__$1);

return statearr_17453;
})();
if(cljs.core.truth_(inst_17369)){
var statearr_17454_19616 = state_17446__$1;
(statearr_17454_19616[(1)] = (5));

} else {
var statearr_17455_19617 = state_17446__$1;
(statearr_17455_19617[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17447 === (15))){
var inst_17415 = (state_17446[(2)]);
var state_17446__$1 = state_17446;
var statearr_17459_19618 = state_17446__$1;
(statearr_17459_19618[(2)] = inst_17415);

(statearr_17459_19618[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17447 === (21))){
var inst_17435 = (state_17446[(2)]);
var state_17446__$1 = (function (){var statearr_17460 = state_17446;
(statearr_17460[(9)] = inst_17435);

return statearr_17460;
})();
var statearr_17461_19619 = state_17446__$1;
(statearr_17461_19619[(2)] = null);

(statearr_17461_19619[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17447 === (13))){
var inst_17397 = (state_17446[(10)]);
var inst_17399 = cljs.core.chunked_seq_QMARK_(inst_17397);
var state_17446__$1 = state_17446;
if(inst_17399){
var statearr_17462_19620 = state_17446__$1;
(statearr_17462_19620[(1)] = (16));

} else {
var statearr_17463_19621 = state_17446__$1;
(statearr_17463_19621[(1)] = (17));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17447 === (22))){
var inst_17427 = (state_17446[(2)]);
var state_17446__$1 = state_17446;
if(cljs.core.truth_(inst_17427)){
var statearr_17464_19622 = state_17446__$1;
(statearr_17464_19622[(1)] = (23));

} else {
var statearr_17465_19623 = state_17446__$1;
(statearr_17465_19623[(1)] = (24));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17447 === (6))){
var inst_17423 = (state_17446[(11)]);
var inst_17364 = (state_17446[(8)]);
var inst_17421 = (state_17446[(7)]);
var inst_17421__$1 = (topic_fn.cljs$core$IFn$_invoke$arity$1 ? topic_fn.cljs$core$IFn$_invoke$arity$1(inst_17364) : topic_fn.call(null,inst_17364));
var inst_17422 = cljs.core.deref(mults);
var inst_17423__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_17422,inst_17421__$1);
var state_17446__$1 = (function (){var statearr_17466 = state_17446;
(statearr_17466[(11)] = inst_17423__$1);

(statearr_17466[(7)] = inst_17421__$1);

return statearr_17466;
})();
if(cljs.core.truth_(inst_17423__$1)){
var statearr_17467_19624 = state_17446__$1;
(statearr_17467_19624[(1)] = (19));

} else {
var statearr_17468_19625 = state_17446__$1;
(statearr_17468_19625[(1)] = (20));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17447 === (25))){
var inst_17432 = (state_17446[(2)]);
var state_17446__$1 = state_17446;
var statearr_17469_19627 = state_17446__$1;
(statearr_17469_19627[(2)] = inst_17432);

(statearr_17469_19627[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17447 === (17))){
var inst_17397 = (state_17446[(10)]);
var inst_17406 = cljs.core.first(inst_17397);
var inst_17407 = cljs.core.async.muxch_STAR_(inst_17406);
var inst_17408 = cljs.core.async.close_BANG_(inst_17407);
var inst_17409 = cljs.core.next(inst_17397);
var inst_17380 = inst_17409;
var inst_17381 = null;
var inst_17382 = (0);
var inst_17383 = (0);
var state_17446__$1 = (function (){var statearr_17470 = state_17446;
(statearr_17470[(12)] = inst_17383);

(statearr_17470[(13)] = inst_17381);

(statearr_17470[(14)] = inst_17408);

(statearr_17470[(15)] = inst_17380);

(statearr_17470[(16)] = inst_17382);

return statearr_17470;
})();
var statearr_17471_19629 = state_17446__$1;
(statearr_17471_19629[(2)] = null);

(statearr_17471_19629[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17447 === (3))){
var inst_17440 = (state_17446[(2)]);
var state_17446__$1 = state_17446;
return cljs.core.async.impl.ioc_helpers.return_chan(state_17446__$1,inst_17440);
} else {
if((state_val_17447 === (12))){
var inst_17417 = (state_17446[(2)]);
var state_17446__$1 = state_17446;
var statearr_17473_19635 = state_17446__$1;
(statearr_17473_19635[(2)] = inst_17417);

(statearr_17473_19635[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17447 === (2))){
var state_17446__$1 = state_17446;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_17446__$1,(4),ch);
} else {
if((state_val_17447 === (23))){
var state_17446__$1 = state_17446;
var statearr_17475_19636 = state_17446__$1;
(statearr_17475_19636[(2)] = null);

(statearr_17475_19636[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17447 === (19))){
var inst_17423 = (state_17446[(11)]);
var inst_17364 = (state_17446[(8)]);
var inst_17425 = cljs.core.async.muxch_STAR_(inst_17423);
var state_17446__$1 = state_17446;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_17446__$1,(22),inst_17425,inst_17364);
} else {
if((state_val_17447 === (11))){
var inst_17397 = (state_17446[(10)]);
var inst_17380 = (state_17446[(15)]);
var inst_17397__$1 = cljs.core.seq(inst_17380);
var state_17446__$1 = (function (){var statearr_17478 = state_17446;
(statearr_17478[(10)] = inst_17397__$1);

return statearr_17478;
})();
if(inst_17397__$1){
var statearr_17479_19637 = state_17446__$1;
(statearr_17479_19637[(1)] = (13));

} else {
var statearr_17480_19638 = state_17446__$1;
(statearr_17480_19638[(1)] = (14));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17447 === (9))){
var inst_17419 = (state_17446[(2)]);
var state_17446__$1 = state_17446;
var statearr_17482_19639 = state_17446__$1;
(statearr_17482_19639[(2)] = inst_17419);

(statearr_17482_19639[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17447 === (5))){
var inst_17377 = cljs.core.deref(mults);
var inst_17378 = cljs.core.vals(inst_17377);
var inst_17379 = cljs.core.seq(inst_17378);
var inst_17380 = inst_17379;
var inst_17381 = null;
var inst_17382 = (0);
var inst_17383 = (0);
var state_17446__$1 = (function (){var statearr_17491 = state_17446;
(statearr_17491[(12)] = inst_17383);

(statearr_17491[(13)] = inst_17381);

(statearr_17491[(15)] = inst_17380);

(statearr_17491[(16)] = inst_17382);

return statearr_17491;
})();
var statearr_17493_19640 = state_17446__$1;
(statearr_17493_19640[(2)] = null);

(statearr_17493_19640[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17447 === (14))){
var state_17446__$1 = state_17446;
var statearr_17497_19641 = state_17446__$1;
(statearr_17497_19641[(2)] = null);

(statearr_17497_19641[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17447 === (16))){
var inst_17397 = (state_17446[(10)]);
var inst_17401 = cljs.core.chunk_first(inst_17397);
var inst_17402 = cljs.core.chunk_rest(inst_17397);
var inst_17403 = cljs.core.count(inst_17401);
var inst_17380 = inst_17402;
var inst_17381 = inst_17401;
var inst_17382 = inst_17403;
var inst_17383 = (0);
var state_17446__$1 = (function (){var statearr_17501 = state_17446;
(statearr_17501[(12)] = inst_17383);

(statearr_17501[(13)] = inst_17381);

(statearr_17501[(15)] = inst_17380);

(statearr_17501[(16)] = inst_17382);

return statearr_17501;
})();
var statearr_17504_19642 = state_17446__$1;
(statearr_17504_19642[(2)] = null);

(statearr_17504_19642[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17447 === (10))){
var inst_17383 = (state_17446[(12)]);
var inst_17381 = (state_17446[(13)]);
var inst_17380 = (state_17446[(15)]);
var inst_17382 = (state_17446[(16)]);
var inst_17388 = cljs.core._nth(inst_17381,inst_17383);
var inst_17392 = cljs.core.async.muxch_STAR_(inst_17388);
var inst_17393 = cljs.core.async.close_BANG_(inst_17392);
var inst_17394 = (inst_17383 + (1));
var tmp17494 = inst_17381;
var tmp17495 = inst_17380;
var tmp17496 = inst_17382;
var inst_17380__$1 = tmp17495;
var inst_17381__$1 = tmp17494;
var inst_17382__$1 = tmp17496;
var inst_17383__$1 = inst_17394;
var state_17446__$1 = (function (){var statearr_17505 = state_17446;
(statearr_17505[(12)] = inst_17383__$1);

(statearr_17505[(13)] = inst_17381__$1);

(statearr_17505[(17)] = inst_17393);

(statearr_17505[(15)] = inst_17380__$1);

(statearr_17505[(16)] = inst_17382__$1);

return statearr_17505;
})();
var statearr_17507_19643 = state_17446__$1;
(statearr_17507_19643[(2)] = null);

(statearr_17507_19643[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17447 === (18))){
var inst_17412 = (state_17446[(2)]);
var state_17446__$1 = state_17446;
var statearr_17508_19644 = state_17446__$1;
(statearr_17508_19644[(2)] = inst_17412);

(statearr_17508_19644[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17447 === (8))){
var inst_17383 = (state_17446[(12)]);
var inst_17382 = (state_17446[(16)]);
var inst_17385 = (inst_17383 < inst_17382);
var inst_17386 = inst_17385;
var state_17446__$1 = state_17446;
if(cljs.core.truth_(inst_17386)){
var statearr_17509_19645 = state_17446__$1;
(statearr_17509_19645[(1)] = (10));

} else {
var statearr_17510_19646 = state_17446__$1;
(statearr_17510_19646[(1)] = (11));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__13885__auto__ = null;
var cljs$core$async$state_machine__13885__auto____0 = (function (){
var statearr_17511 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_17511[(0)] = cljs$core$async$state_machine__13885__auto__);

(statearr_17511[(1)] = (1));

return statearr_17511;
});
var cljs$core$async$state_machine__13885__auto____1 = (function (state_17446){
while(true){
var ret_value__13888__auto__ = (function (){try{while(true){
var result__13889__auto__ = switch__13884__auto__(state_17446);
if(cljs.core.keyword_identical_QMARK_(result__13889__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__13889__auto__;
}
break;
}
}catch (e17515){var ex__13890__auto__ = e17515;
var statearr_17516_19647 = state_17446;
(statearr_17516_19647[(2)] = ex__13890__auto__);


if(cljs.core.seq((state_17446[(4)]))){
var statearr_17518_19648 = state_17446;
(statearr_17518_19648[(1)] = cljs.core.first((state_17446[(4)])));

} else {
throw ex__13890__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__13888__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__19649 = state_17446;
state_17446 = G__19649;
continue;
} else {
return ret_value__13888__auto__;
}
break;
}
});
cljs$core$async$state_machine__13885__auto__ = function(state_17446){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__13885__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__13885__auto____1.call(this,state_17446);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__13885__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__13885__auto____0;
cljs$core$async$state_machine__13885__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__13885__auto____1;
return cljs$core$async$state_machine__13885__auto__;
})()
})();
var state__14888__auto__ = (function (){var statearr_17523 = f__14887__auto__();
(statearr_17523[(6)] = c__14886__auto___19604);

return statearr_17523;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__14888__auto__);
}));


return p;
}));

(cljs.core.async.pub.cljs$lang$maxFixedArity = 3);

/**
 * Subscribes a channel to a topic of a pub.
 * 
 *   By default the channel will be closed when the source closes,
 *   but can be determined by the close? parameter.
 */
cljs.core.async.sub = (function cljs$core$async$sub(var_args){
var G__17531 = arguments.length;
switch (G__17531) {
case 3:
return cljs.core.async.sub.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
case 4:
return cljs.core.async.sub.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.sub.cljs$core$IFn$_invoke$arity$3 = (function (p,topic,ch){
return cljs.core.async.sub.cljs$core$IFn$_invoke$arity$4(p,topic,ch,true);
}));

(cljs.core.async.sub.cljs$core$IFn$_invoke$arity$4 = (function (p,topic,ch,close_QMARK_){
return cljs.core.async.sub_STAR_(p,topic,ch,close_QMARK_);
}));

(cljs.core.async.sub.cljs$lang$maxFixedArity = 4);

/**
 * Unsubscribes a channel from a topic of a pub
 */
cljs.core.async.unsub = (function cljs$core$async$unsub(p,topic,ch){
return cljs.core.async.unsub_STAR_(p,topic,ch);
});
/**
 * Unsubscribes all channels from a pub, or a topic of a pub
 */
cljs.core.async.unsub_all = (function cljs$core$async$unsub_all(var_args){
var G__17549 = arguments.length;
switch (G__17549) {
case 1:
return cljs.core.async.unsub_all.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.unsub_all.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.unsub_all.cljs$core$IFn$_invoke$arity$1 = (function (p){
return cljs.core.async.unsub_all_STAR_(p);
}));

(cljs.core.async.unsub_all.cljs$core$IFn$_invoke$arity$2 = (function (p,topic){
return cljs.core.async.unsub_all_STAR_(p,topic);
}));

(cljs.core.async.unsub_all.cljs$lang$maxFixedArity = 2);

/**
 * Takes a function and a collection of source channels, and returns a
 *   channel which contains the values produced by applying f to the set
 *   of first items taken from each source channel, followed by applying
 *   f to the set of second items from each channel, until any one of the
 *   channels is closed, at which point the output channel will be
 *   closed. The returned channel will be unbuffered by default, or a
 *   buf-or-n can be supplied
 */
cljs.core.async.map = (function cljs$core$async$map(var_args){
var G__17575 = arguments.length;
switch (G__17575) {
case 2:
return cljs.core.async.map.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.map.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.map.cljs$core$IFn$_invoke$arity$2 = (function (f,chs){
return cljs.core.async.map.cljs$core$IFn$_invoke$arity$3(f,chs,null);
}));

(cljs.core.async.map.cljs$core$IFn$_invoke$arity$3 = (function (f,chs,buf_or_n){
var chs__$1 = cljs.core.vec(chs);
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var cnt = cljs.core.count(chs__$1);
var rets = cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(cnt);
var dchan = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
var dctr = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var done = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (i){
return (function (ret){
(rets[i] = ret);

if((cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(dctr,cljs.core.dec) === (0))){
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(dchan,rets.slice((0)));
} else {
return null;
}
});
}),cljs.core.range.cljs$core$IFn$_invoke$arity$1(cnt));
if((cnt === (0))){
cljs.core.async.close_BANG_(out);
} else {
var c__14886__auto___19656 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__14887__auto__ = (function (){var switch__13884__auto__ = (function (state_17681){
var state_val_17683 = (state_17681[(1)]);
if((state_val_17683 === (7))){
var state_17681__$1 = state_17681;
var statearr_17701_19657 = state_17681__$1;
(statearr_17701_19657[(2)] = null);

(statearr_17701_19657[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17683 === (1))){
var state_17681__$1 = state_17681;
var statearr_17708_19658 = state_17681__$1;
(statearr_17708_19658[(2)] = null);

(statearr_17708_19658[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17683 === (4))){
var inst_17610 = (state_17681[(7)]);
var inst_17609 = (state_17681[(8)]);
var inst_17612 = (inst_17610 < inst_17609);
var state_17681__$1 = state_17681;
if(cljs.core.truth_(inst_17612)){
var statearr_17719_19659 = state_17681__$1;
(statearr_17719_19659[(1)] = (6));

} else {
var statearr_17720_19660 = state_17681__$1;
(statearr_17720_19660[(1)] = (7));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17683 === (15))){
var inst_17659 = (state_17681[(9)]);
var inst_17667 = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(f,inst_17659);
var state_17681__$1 = state_17681;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_17681__$1,(17),out,inst_17667);
} else {
if((state_val_17683 === (13))){
var inst_17659 = (state_17681[(9)]);
var inst_17659__$1 = (state_17681[(2)]);
var inst_17660 = cljs.core.some(cljs.core.nil_QMARK_,inst_17659__$1);
var state_17681__$1 = (function (){var statearr_17725 = state_17681;
(statearr_17725[(9)] = inst_17659__$1);

return statearr_17725;
})();
if(cljs.core.truth_(inst_17660)){
var statearr_17728_19670 = state_17681__$1;
(statearr_17728_19670[(1)] = (14));

} else {
var statearr_17731_19671 = state_17681__$1;
(statearr_17731_19671[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17683 === (6))){
var state_17681__$1 = state_17681;
var statearr_17733_19672 = state_17681__$1;
(statearr_17733_19672[(2)] = null);

(statearr_17733_19672[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17683 === (17))){
var inst_17669 = (state_17681[(2)]);
var state_17681__$1 = (function (){var statearr_17741 = state_17681;
(statearr_17741[(10)] = inst_17669);

return statearr_17741;
})();
var statearr_17743_19676 = state_17681__$1;
(statearr_17743_19676[(2)] = null);

(statearr_17743_19676[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17683 === (3))){
var inst_17674 = (state_17681[(2)]);
var state_17681__$1 = state_17681;
return cljs.core.async.impl.ioc_helpers.return_chan(state_17681__$1,inst_17674);
} else {
if((state_val_17683 === (12))){
var _ = (function (){var statearr_17746 = state_17681;
(statearr_17746[(4)] = cljs.core.rest((state_17681[(4)])));

return statearr_17746;
})();
var state_17681__$1 = state_17681;
var ex17734 = (state_17681__$1[(2)]);
var statearr_17748_19681 = state_17681__$1;
(statearr_17748_19681[(5)] = ex17734);


if((ex17734 instanceof Object)){
var statearr_17749_19682 = state_17681__$1;
(statearr_17749_19682[(1)] = (11));

(statearr_17749_19682[(5)] = null);

} else {
throw ex17734;

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17683 === (2))){
var inst_17606 = cljs.core.reset_BANG_(dctr,cnt);
var inst_17609 = cnt;
var inst_17610 = (0);
var state_17681__$1 = (function (){var statearr_17767 = state_17681;
(statearr_17767[(7)] = inst_17610);

(statearr_17767[(8)] = inst_17609);

(statearr_17767[(11)] = inst_17606);

return statearr_17767;
})();
var statearr_17769_19683 = state_17681__$1;
(statearr_17769_19683[(2)] = null);

(statearr_17769_19683[(1)] = (4));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17683 === (11))){
var inst_17631 = (state_17681[(2)]);
var inst_17632 = cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(dctr,cljs.core.dec);
var state_17681__$1 = (function (){var statearr_17781 = state_17681;
(statearr_17781[(12)] = inst_17631);

return statearr_17781;
})();
var statearr_17782_19684 = state_17681__$1;
(statearr_17782_19684[(2)] = inst_17632);

(statearr_17782_19684[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17683 === (9))){
var inst_17610 = (state_17681[(7)]);
var _ = (function (){var statearr_17783 = state_17681;
(statearr_17783[(4)] = cljs.core.cons((12),(state_17681[(4)])));

return statearr_17783;
})();
var inst_17638 = (chs__$1.cljs$core$IFn$_invoke$arity$1 ? chs__$1.cljs$core$IFn$_invoke$arity$1(inst_17610) : chs__$1.call(null,inst_17610));
var inst_17639 = (done.cljs$core$IFn$_invoke$arity$1 ? done.cljs$core$IFn$_invoke$arity$1(inst_17610) : done.call(null,inst_17610));
var inst_17640 = cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$2(inst_17638,inst_17639);
var ___$1 = (function (){var statearr_17787 = state_17681;
(statearr_17787[(4)] = cljs.core.rest((state_17681[(4)])));

return statearr_17787;
})();
var state_17681__$1 = state_17681;
var statearr_17789_19685 = state_17681__$1;
(statearr_17789_19685[(2)] = inst_17640);

(statearr_17789_19685[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17683 === (5))){
var inst_17650 = (state_17681[(2)]);
var state_17681__$1 = (function (){var statearr_17791 = state_17681;
(statearr_17791[(13)] = inst_17650);

return statearr_17791;
})();
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_17681__$1,(13),dchan);
} else {
if((state_val_17683 === (14))){
var inst_17662 = cljs.core.async.close_BANG_(out);
var state_17681__$1 = state_17681;
var statearr_17794_19686 = state_17681__$1;
(statearr_17794_19686[(2)] = inst_17662);

(statearr_17794_19686[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17683 === (16))){
var inst_17672 = (state_17681[(2)]);
var state_17681__$1 = state_17681;
var statearr_17796_19687 = state_17681__$1;
(statearr_17796_19687[(2)] = inst_17672);

(statearr_17796_19687[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17683 === (10))){
var inst_17610 = (state_17681[(7)]);
var inst_17643 = (state_17681[(2)]);
var inst_17644 = (inst_17610 + (1));
var inst_17610__$1 = inst_17644;
var state_17681__$1 = (function (){var statearr_17797 = state_17681;
(statearr_17797[(14)] = inst_17643);

(statearr_17797[(7)] = inst_17610__$1);

return statearr_17797;
})();
var statearr_17799_19688 = state_17681__$1;
(statearr_17799_19688[(2)] = null);

(statearr_17799_19688[(1)] = (4));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17683 === (8))){
var inst_17648 = (state_17681[(2)]);
var state_17681__$1 = state_17681;
var statearr_17800_19689 = state_17681__$1;
(statearr_17800_19689[(2)] = inst_17648);

(statearr_17800_19689[(1)] = (5));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__13885__auto__ = null;
var cljs$core$async$state_machine__13885__auto____0 = (function (){
var statearr_17801 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_17801[(0)] = cljs$core$async$state_machine__13885__auto__);

(statearr_17801[(1)] = (1));

return statearr_17801;
});
var cljs$core$async$state_machine__13885__auto____1 = (function (state_17681){
while(true){
var ret_value__13888__auto__ = (function (){try{while(true){
var result__13889__auto__ = switch__13884__auto__(state_17681);
if(cljs.core.keyword_identical_QMARK_(result__13889__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__13889__auto__;
}
break;
}
}catch (e17802){var ex__13890__auto__ = e17802;
var statearr_17803_19699 = state_17681;
(statearr_17803_19699[(2)] = ex__13890__auto__);


if(cljs.core.seq((state_17681[(4)]))){
var statearr_17804_19700 = state_17681;
(statearr_17804_19700[(1)] = cljs.core.first((state_17681[(4)])));

} else {
throw ex__13890__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__13888__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__19702 = state_17681;
state_17681 = G__19702;
continue;
} else {
return ret_value__13888__auto__;
}
break;
}
});
cljs$core$async$state_machine__13885__auto__ = function(state_17681){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__13885__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__13885__auto____1.call(this,state_17681);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__13885__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__13885__auto____0;
cljs$core$async$state_machine__13885__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__13885__auto____1;
return cljs$core$async$state_machine__13885__auto__;
})()
})();
var state__14888__auto__ = (function (){var statearr_17805 = f__14887__auto__();
(statearr_17805[(6)] = c__14886__auto___19656);

return statearr_17805;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__14888__auto__);
}));

}

return out;
}));

(cljs.core.async.map.cljs$lang$maxFixedArity = 3);

/**
 * Takes a collection of source channels and returns a channel which
 *   contains all values taken from them. The returned channel will be
 *   unbuffered by default, or a buf-or-n can be supplied. The channel
 *   will close after all the source channels have closed.
 */
cljs.core.async.merge = (function cljs$core$async$merge(var_args){
var G__17810 = arguments.length;
switch (G__17810) {
case 1:
return cljs.core.async.merge.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.merge.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.merge.cljs$core$IFn$_invoke$arity$1 = (function (chs){
return cljs.core.async.merge.cljs$core$IFn$_invoke$arity$2(chs,null);
}));

(cljs.core.async.merge.cljs$core$IFn$_invoke$arity$2 = (function (chs,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__14886__auto___19713 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__14887__auto__ = (function (){var switch__13884__auto__ = (function (state_17867){
var state_val_17868 = (state_17867[(1)]);
if((state_val_17868 === (7))){
var inst_17834 = (state_17867[(7)]);
var inst_17835 = (state_17867[(8)]);
var inst_17834__$1 = (state_17867[(2)]);
var inst_17835__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_17834__$1,(0),null);
var inst_17836 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_17834__$1,(1),null);
var inst_17837 = (inst_17835__$1 == null);
var state_17867__$1 = (function (){var statearr_17872 = state_17867;
(statearr_17872[(7)] = inst_17834__$1);

(statearr_17872[(8)] = inst_17835__$1);

(statearr_17872[(9)] = inst_17836);

return statearr_17872;
})();
if(cljs.core.truth_(inst_17837)){
var statearr_17873_19724 = state_17867__$1;
(statearr_17873_19724[(1)] = (8));

} else {
var statearr_17874_19725 = state_17867__$1;
(statearr_17874_19725[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17868 === (1))){
var inst_17821 = cljs.core.vec(chs);
var inst_17822 = inst_17821;
var state_17867__$1 = (function (){var statearr_17875 = state_17867;
(statearr_17875[(10)] = inst_17822);

return statearr_17875;
})();
var statearr_17876_19726 = state_17867__$1;
(statearr_17876_19726[(2)] = null);

(statearr_17876_19726[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17868 === (4))){
var inst_17822 = (state_17867[(10)]);
var state_17867__$1 = state_17867;
return cljs.core.async.ioc_alts_BANG_(state_17867__$1,(7),inst_17822);
} else {
if((state_val_17868 === (6))){
var inst_17859 = (state_17867[(2)]);
var state_17867__$1 = state_17867;
var statearr_17877_19727 = state_17867__$1;
(statearr_17877_19727[(2)] = inst_17859);

(statearr_17877_19727[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17868 === (3))){
var inst_17861 = (state_17867[(2)]);
var state_17867__$1 = state_17867;
return cljs.core.async.impl.ioc_helpers.return_chan(state_17867__$1,inst_17861);
} else {
if((state_val_17868 === (2))){
var inst_17822 = (state_17867[(10)]);
var inst_17827 = cljs.core.count(inst_17822);
var inst_17828 = (inst_17827 > (0));
var state_17867__$1 = state_17867;
if(cljs.core.truth_(inst_17828)){
var statearr_17891_19729 = state_17867__$1;
(statearr_17891_19729[(1)] = (4));

} else {
var statearr_17892_19730 = state_17867__$1;
(statearr_17892_19730[(1)] = (5));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17868 === (11))){
var inst_17822 = (state_17867[(10)]);
var inst_17850 = (state_17867[(2)]);
var tmp17888 = inst_17822;
var inst_17822__$1 = tmp17888;
var state_17867__$1 = (function (){var statearr_17894 = state_17867;
(statearr_17894[(10)] = inst_17822__$1);

(statearr_17894[(11)] = inst_17850);

return statearr_17894;
})();
var statearr_17895_19736 = state_17867__$1;
(statearr_17895_19736[(2)] = null);

(statearr_17895_19736[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17868 === (9))){
var inst_17835 = (state_17867[(8)]);
var state_17867__$1 = state_17867;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_17867__$1,(11),out,inst_17835);
} else {
if((state_val_17868 === (5))){
var inst_17857 = cljs.core.async.close_BANG_(out);
var state_17867__$1 = state_17867;
var statearr_17905_19737 = state_17867__$1;
(statearr_17905_19737[(2)] = inst_17857);

(statearr_17905_19737[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17868 === (10))){
var inst_17853 = (state_17867[(2)]);
var state_17867__$1 = state_17867;
var statearr_17906_19738 = state_17867__$1;
(statearr_17906_19738[(2)] = inst_17853);

(statearr_17906_19738[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17868 === (8))){
var inst_17834 = (state_17867[(7)]);
var inst_17835 = (state_17867[(8)]);
var inst_17836 = (state_17867[(9)]);
var inst_17822 = (state_17867[(10)]);
var inst_17845 = (function (){var cs = inst_17822;
var vec__17830 = inst_17834;
var v = inst_17835;
var c = inst_17836;
return (function (p1__17806_SHARP_){
return cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(c,p1__17806_SHARP_);
});
})();
var inst_17846 = cljs.core.filterv(inst_17845,inst_17822);
var inst_17822__$1 = inst_17846;
var state_17867__$1 = (function (){var statearr_17907 = state_17867;
(statearr_17907[(10)] = inst_17822__$1);

return statearr_17907;
})();
var statearr_17908_19742 = state_17867__$1;
(statearr_17908_19742[(2)] = null);

(statearr_17908_19742[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__13885__auto__ = null;
var cljs$core$async$state_machine__13885__auto____0 = (function (){
var statearr_17909 = [null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_17909[(0)] = cljs$core$async$state_machine__13885__auto__);

(statearr_17909[(1)] = (1));

return statearr_17909;
});
var cljs$core$async$state_machine__13885__auto____1 = (function (state_17867){
while(true){
var ret_value__13888__auto__ = (function (){try{while(true){
var result__13889__auto__ = switch__13884__auto__(state_17867);
if(cljs.core.keyword_identical_QMARK_(result__13889__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__13889__auto__;
}
break;
}
}catch (e17911){var ex__13890__auto__ = e17911;
var statearr_17912_19749 = state_17867;
(statearr_17912_19749[(2)] = ex__13890__auto__);


if(cljs.core.seq((state_17867[(4)]))){
var statearr_17913_19750 = state_17867;
(statearr_17913_19750[(1)] = cljs.core.first((state_17867[(4)])));

} else {
throw ex__13890__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__13888__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__19754 = state_17867;
state_17867 = G__19754;
continue;
} else {
return ret_value__13888__auto__;
}
break;
}
});
cljs$core$async$state_machine__13885__auto__ = function(state_17867){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__13885__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__13885__auto____1.call(this,state_17867);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__13885__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__13885__auto____0;
cljs$core$async$state_machine__13885__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__13885__auto____1;
return cljs$core$async$state_machine__13885__auto__;
})()
})();
var state__14888__auto__ = (function (){var statearr_17914 = f__14887__auto__();
(statearr_17914[(6)] = c__14886__auto___19713);

return statearr_17914;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__14888__auto__);
}));


return out;
}));

(cljs.core.async.merge.cljs$lang$maxFixedArity = 2);

/**
 * Returns a channel containing the single (collection) result of the
 *   items taken from the channel conjoined to the supplied
 *   collection. ch must close before into produces a result.
 */
cljs.core.async.into = (function cljs$core$async$into(coll,ch){
return cljs.core.async.reduce(cljs.core.conj,coll,ch);
});
/**
 * Returns a channel that will return, at most, n items from ch. After n items
 * have been returned, or ch has been closed, the return chanel will close.
 * 
 *   The output channel is unbuffered by default, unless buf-or-n is given.
 */
cljs.core.async.take = (function cljs$core$async$take(var_args){
var G__17920 = arguments.length;
switch (G__17920) {
case 2:
return cljs.core.async.take.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.take.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.take.cljs$core$IFn$_invoke$arity$2 = (function (n,ch){
return cljs.core.async.take.cljs$core$IFn$_invoke$arity$3(n,ch,null);
}));

(cljs.core.async.take.cljs$core$IFn$_invoke$arity$3 = (function (n,ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__14886__auto___19762 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__14887__auto__ = (function (){var switch__13884__auto__ = (function (state_17954){
var state_val_17955 = (state_17954[(1)]);
if((state_val_17955 === (7))){
var inst_17936 = (state_17954[(7)]);
var inst_17936__$1 = (state_17954[(2)]);
var inst_17937 = (inst_17936__$1 == null);
var inst_17938 = cljs.core.not(inst_17937);
var state_17954__$1 = (function (){var statearr_17957 = state_17954;
(statearr_17957[(7)] = inst_17936__$1);

return statearr_17957;
})();
if(inst_17938){
var statearr_17959_19763 = state_17954__$1;
(statearr_17959_19763[(1)] = (8));

} else {
var statearr_17960_19764 = state_17954__$1;
(statearr_17960_19764[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17955 === (1))){
var inst_17931 = (0);
var state_17954__$1 = (function (){var statearr_17968 = state_17954;
(statearr_17968[(8)] = inst_17931);

return statearr_17968;
})();
var statearr_17969_19765 = state_17954__$1;
(statearr_17969_19765[(2)] = null);

(statearr_17969_19765[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17955 === (4))){
var state_17954__$1 = state_17954;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_17954__$1,(7),ch);
} else {
if((state_val_17955 === (6))){
var inst_17949 = (state_17954[(2)]);
var state_17954__$1 = state_17954;
var statearr_17980_19766 = state_17954__$1;
(statearr_17980_19766[(2)] = inst_17949);

(statearr_17980_19766[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17955 === (3))){
var inst_17951 = (state_17954[(2)]);
var inst_17952 = cljs.core.async.close_BANG_(out);
var state_17954__$1 = (function (){var statearr_17981 = state_17954;
(statearr_17981[(9)] = inst_17951);

return statearr_17981;
})();
return cljs.core.async.impl.ioc_helpers.return_chan(state_17954__$1,inst_17952);
} else {
if((state_val_17955 === (2))){
var inst_17931 = (state_17954[(8)]);
var inst_17933 = (inst_17931 < n);
var state_17954__$1 = state_17954;
if(cljs.core.truth_(inst_17933)){
var statearr_17991_19773 = state_17954__$1;
(statearr_17991_19773[(1)] = (4));

} else {
var statearr_17992_19774 = state_17954__$1;
(statearr_17992_19774[(1)] = (5));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17955 === (11))){
var inst_17931 = (state_17954[(8)]);
var inst_17941 = (state_17954[(2)]);
var inst_17942 = (inst_17931 + (1));
var inst_17931__$1 = inst_17942;
var state_17954__$1 = (function (){var statearr_17994 = state_17954;
(statearr_17994[(10)] = inst_17941);

(statearr_17994[(8)] = inst_17931__$1);

return statearr_17994;
})();
var statearr_17995_19775 = state_17954__$1;
(statearr_17995_19775[(2)] = null);

(statearr_17995_19775[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17955 === (9))){
var state_17954__$1 = state_17954;
var statearr_17996_19776 = state_17954__$1;
(statearr_17996_19776[(2)] = null);

(statearr_17996_19776[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17955 === (5))){
var state_17954__$1 = state_17954;
var statearr_18001_19777 = state_17954__$1;
(statearr_18001_19777[(2)] = null);

(statearr_18001_19777[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17955 === (10))){
var inst_17946 = (state_17954[(2)]);
var state_17954__$1 = state_17954;
var statearr_18002_19778 = state_17954__$1;
(statearr_18002_19778[(2)] = inst_17946);

(statearr_18002_19778[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17955 === (8))){
var inst_17936 = (state_17954[(7)]);
var state_17954__$1 = state_17954;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_17954__$1,(11),out,inst_17936);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__13885__auto__ = null;
var cljs$core$async$state_machine__13885__auto____0 = (function (){
var statearr_18010 = [null,null,null,null,null,null,null,null,null,null,null];
(statearr_18010[(0)] = cljs$core$async$state_machine__13885__auto__);

(statearr_18010[(1)] = (1));

return statearr_18010;
});
var cljs$core$async$state_machine__13885__auto____1 = (function (state_17954){
while(true){
var ret_value__13888__auto__ = (function (){try{while(true){
var result__13889__auto__ = switch__13884__auto__(state_17954);
if(cljs.core.keyword_identical_QMARK_(result__13889__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__13889__auto__;
}
break;
}
}catch (e18011){var ex__13890__auto__ = e18011;
var statearr_18012_19783 = state_17954;
(statearr_18012_19783[(2)] = ex__13890__auto__);


if(cljs.core.seq((state_17954[(4)]))){
var statearr_18013_19784 = state_17954;
(statearr_18013_19784[(1)] = cljs.core.first((state_17954[(4)])));

} else {
throw ex__13890__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__13888__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__19786 = state_17954;
state_17954 = G__19786;
continue;
} else {
return ret_value__13888__auto__;
}
break;
}
});
cljs$core$async$state_machine__13885__auto__ = function(state_17954){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__13885__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__13885__auto____1.call(this,state_17954);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__13885__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__13885__auto____0;
cljs$core$async$state_machine__13885__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__13885__auto____1;
return cljs$core$async$state_machine__13885__auto__;
})()
})();
var state__14888__auto__ = (function (){var statearr_18015 = f__14887__auto__();
(statearr_18015[(6)] = c__14886__auto___19762);

return statearr_18015;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__14888__auto__);
}));


return out;
}));

(cljs.core.async.take.cljs$lang$maxFixedArity = 3);


/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Handler}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async18031 = (function (f,ch,meta18020,_,fn1,meta18032){
this.f = f;
this.ch = ch;
this.meta18020 = meta18020;
this._ = _;
this.fn1 = fn1;
this.meta18032 = meta18032;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async18031.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_18033,meta18032__$1){
var self__ = this;
var _18033__$1 = this;
return (new cljs.core.async.t_cljs$core$async18031(self__.f,self__.ch,self__.meta18020,self__._,self__.fn1,meta18032__$1));
}));

(cljs.core.async.t_cljs$core$async18031.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_18033){
var self__ = this;
var _18033__$1 = this;
return self__.meta18032;
}));

(cljs.core.async.t_cljs$core$async18031.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async18031.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (___$1){
var self__ = this;
var ___$2 = this;
return cljs.core.async.impl.protocols.active_QMARK_(self__.fn1);
}));

(cljs.core.async.t_cljs$core$async18031.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (___$1){
var self__ = this;
var ___$2 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async18031.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (___$1){
var self__ = this;
var ___$2 = this;
var f1 = cljs.core.async.impl.protocols.commit(self__.fn1);
return (function (p1__18016_SHARP_){
var G__18038 = (((p1__18016_SHARP_ == null))?null:(self__.f.cljs$core$IFn$_invoke$arity$1 ? self__.f.cljs$core$IFn$_invoke$arity$1(p1__18016_SHARP_) : self__.f.call(null,p1__18016_SHARP_)));
return (f1.cljs$core$IFn$_invoke$arity$1 ? f1.cljs$core$IFn$_invoke$arity$1(G__18038) : f1.call(null,G__18038));
});
}));

(cljs.core.async.t_cljs$core$async18031.getBasis = (function (){
return new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta18020","meta18020",-529110482,null),cljs.core.with_meta(new cljs.core.Symbol(null,"_","_",-1201019570,null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"tag","tag",-1290361223),new cljs.core.Symbol("cljs.core.async","t_cljs$core$async18019","cljs.core.async/t_cljs$core$async18019",-628148594,null)], null)),new cljs.core.Symbol(null,"fn1","fn1",895834444,null),new cljs.core.Symbol(null,"meta18032","meta18032",1446708335,null)], null);
}));

(cljs.core.async.t_cljs$core$async18031.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async18031.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async18031");

(cljs.core.async.t_cljs$core$async18031.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async18031");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async18031.
 */
cljs.core.async.__GT_t_cljs$core$async18031 = (function cljs$core$async$__GT_t_cljs$core$async18031(f,ch,meta18020,_,fn1,meta18032){
return (new cljs.core.async.t_cljs$core$async18031(f,ch,meta18020,_,fn1,meta18032));
});



/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Channel}
 * @implements {cljs.core.async.impl.protocols.WritePort}
 * @implements {cljs.core.async.impl.protocols.ReadPort}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async18019 = (function (f,ch,meta18020){
this.f = f;
this.ch = ch;
this.meta18020 = meta18020;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async18019.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_18021,meta18020__$1){
var self__ = this;
var _18021__$1 = this;
return (new cljs.core.async.t_cljs$core$async18019(self__.f,self__.ch,meta18020__$1));
}));

(cljs.core.async.t_cljs$core$async18019.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_18021){
var self__ = this;
var _18021__$1 = this;
return self__.meta18020;
}));

(cljs.core.async.t_cljs$core$async18019.prototype.cljs$core$async$impl$protocols$Channel$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async18019.prototype.cljs$core$async$impl$protocols$Channel$close_BANG_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.close_BANG_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async18019.prototype.cljs$core$async$impl$protocols$Channel$closed_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.closed_QMARK_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async18019.prototype.cljs$core$async$impl$protocols$ReadPort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async18019.prototype.cljs$core$async$impl$protocols$ReadPort$take_BANG_$arity$2 = (function (_,fn1){
var self__ = this;
var ___$1 = this;
var ret = cljs.core.async.impl.protocols.take_BANG_(self__.ch,(new cljs.core.async.t_cljs$core$async18031(self__.f,self__.ch,self__.meta18020,___$1,fn1,cljs.core.PersistentArrayMap.EMPTY)));
if(cljs.core.truth_((function (){var and__5000__auto__ = ret;
if(cljs.core.truth_(and__5000__auto__)){
return (!((cljs.core.deref(ret) == null)));
} else {
return and__5000__auto__;
}
})())){
return cljs.core.async.impl.channels.box((function (){var G__18050 = cljs.core.deref(ret);
return (self__.f.cljs$core$IFn$_invoke$arity$1 ? self__.f.cljs$core$IFn$_invoke$arity$1(G__18050) : self__.f.call(null,G__18050));
})());
} else {
return ret;
}
}));

(cljs.core.async.t_cljs$core$async18019.prototype.cljs$core$async$impl$protocols$WritePort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async18019.prototype.cljs$core$async$impl$protocols$WritePort$put_BANG_$arity$3 = (function (_,val,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.put_BANG_(self__.ch,val,fn1);
}));

(cljs.core.async.t_cljs$core$async18019.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta18020","meta18020",-529110482,null)], null);
}));

(cljs.core.async.t_cljs$core$async18019.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async18019.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async18019");

(cljs.core.async.t_cljs$core$async18019.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async18019");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async18019.
 */
cljs.core.async.__GT_t_cljs$core$async18019 = (function cljs$core$async$__GT_t_cljs$core$async18019(f,ch,meta18020){
return (new cljs.core.async.t_cljs$core$async18019(f,ch,meta18020));
});


/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.map_LT_ = (function cljs$core$async$map_LT_(f,ch){
return (new cljs.core.async.t_cljs$core$async18019(f,ch,cljs.core.PersistentArrayMap.EMPTY));
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Channel}
 * @implements {cljs.core.async.impl.protocols.WritePort}
 * @implements {cljs.core.async.impl.protocols.ReadPort}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async18054 = (function (f,ch,meta18055){
this.f = f;
this.ch = ch;
this.meta18055 = meta18055;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async18054.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_18056,meta18055__$1){
var self__ = this;
var _18056__$1 = this;
return (new cljs.core.async.t_cljs$core$async18054(self__.f,self__.ch,meta18055__$1));
}));

(cljs.core.async.t_cljs$core$async18054.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_18056){
var self__ = this;
var _18056__$1 = this;
return self__.meta18055;
}));

(cljs.core.async.t_cljs$core$async18054.prototype.cljs$core$async$impl$protocols$Channel$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async18054.prototype.cljs$core$async$impl$protocols$Channel$close_BANG_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.close_BANG_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async18054.prototype.cljs$core$async$impl$protocols$ReadPort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async18054.prototype.cljs$core$async$impl$protocols$ReadPort$take_BANG_$arity$2 = (function (_,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.take_BANG_(self__.ch,fn1);
}));

(cljs.core.async.t_cljs$core$async18054.prototype.cljs$core$async$impl$protocols$WritePort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async18054.prototype.cljs$core$async$impl$protocols$WritePort$put_BANG_$arity$3 = (function (_,val,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.put_BANG_(self__.ch,(self__.f.cljs$core$IFn$_invoke$arity$1 ? self__.f.cljs$core$IFn$_invoke$arity$1(val) : self__.f.call(null,val)),fn1);
}));

(cljs.core.async.t_cljs$core$async18054.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta18055","meta18055",267433169,null)], null);
}));

(cljs.core.async.t_cljs$core$async18054.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async18054.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async18054");

(cljs.core.async.t_cljs$core$async18054.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async18054");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async18054.
 */
cljs.core.async.__GT_t_cljs$core$async18054 = (function cljs$core$async$__GT_t_cljs$core$async18054(f,ch,meta18055){
return (new cljs.core.async.t_cljs$core$async18054(f,ch,meta18055));
});


/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.map_GT_ = (function cljs$core$async$map_GT_(f,ch){
return (new cljs.core.async.t_cljs$core$async18054(f,ch,cljs.core.PersistentArrayMap.EMPTY));
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Channel}
 * @implements {cljs.core.async.impl.protocols.WritePort}
 * @implements {cljs.core.async.impl.protocols.ReadPort}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async18064 = (function (p,ch,meta18065){
this.p = p;
this.ch = ch;
this.meta18065 = meta18065;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async18064.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_18066,meta18065__$1){
var self__ = this;
var _18066__$1 = this;
return (new cljs.core.async.t_cljs$core$async18064(self__.p,self__.ch,meta18065__$1));
}));

(cljs.core.async.t_cljs$core$async18064.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_18066){
var self__ = this;
var _18066__$1 = this;
return self__.meta18065;
}));

(cljs.core.async.t_cljs$core$async18064.prototype.cljs$core$async$impl$protocols$Channel$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async18064.prototype.cljs$core$async$impl$protocols$Channel$close_BANG_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.close_BANG_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async18064.prototype.cljs$core$async$impl$protocols$Channel$closed_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.closed_QMARK_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async18064.prototype.cljs$core$async$impl$protocols$ReadPort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async18064.prototype.cljs$core$async$impl$protocols$ReadPort$take_BANG_$arity$2 = (function (_,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.take_BANG_(self__.ch,fn1);
}));

(cljs.core.async.t_cljs$core$async18064.prototype.cljs$core$async$impl$protocols$WritePort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async18064.prototype.cljs$core$async$impl$protocols$WritePort$put_BANG_$arity$3 = (function (_,val,fn1){
var self__ = this;
var ___$1 = this;
if(cljs.core.truth_((self__.p.cljs$core$IFn$_invoke$arity$1 ? self__.p.cljs$core$IFn$_invoke$arity$1(val) : self__.p.call(null,val)))){
return cljs.core.async.impl.protocols.put_BANG_(self__.ch,val,fn1);
} else {
return cljs.core.async.impl.channels.box(cljs.core.not(cljs.core.async.impl.protocols.closed_QMARK_(self__.ch)));
}
}));

(cljs.core.async.t_cljs$core$async18064.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"p","p",1791580836,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta18065","meta18065",1107477852,null)], null);
}));

(cljs.core.async.t_cljs$core$async18064.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async18064.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async18064");

(cljs.core.async.t_cljs$core$async18064.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async18064");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async18064.
 */
cljs.core.async.__GT_t_cljs$core$async18064 = (function cljs$core$async$__GT_t_cljs$core$async18064(p,ch,meta18065){
return (new cljs.core.async.t_cljs$core$async18064(p,ch,meta18065));
});


/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.filter_GT_ = (function cljs$core$async$filter_GT_(p,ch){
return (new cljs.core.async.t_cljs$core$async18064(p,ch,cljs.core.PersistentArrayMap.EMPTY));
});
/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.remove_GT_ = (function cljs$core$async$remove_GT_(p,ch){
return cljs.core.async.filter_GT_(cljs.core.complement(p),ch);
});
/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.filter_LT_ = (function cljs$core$async$filter_LT_(var_args){
var G__18092 = arguments.length;
switch (G__18092) {
case 2:
return cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$2 = (function (p,ch){
return cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$3(p,ch,null);
}));

(cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$3 = (function (p,ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__14886__auto___19847 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__14887__auto__ = (function (){var switch__13884__auto__ = (function (state_18123){
var state_val_18124 = (state_18123[(1)]);
if((state_val_18124 === (7))){
var inst_18113 = (state_18123[(2)]);
var state_18123__$1 = state_18123;
var statearr_18131_19858 = state_18123__$1;
(statearr_18131_19858[(2)] = inst_18113);

(statearr_18131_19858[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18124 === (1))){
var state_18123__$1 = state_18123;
var statearr_18132_19865 = state_18123__$1;
(statearr_18132_19865[(2)] = null);

(statearr_18132_19865[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18124 === (4))){
var inst_18099 = (state_18123[(7)]);
var inst_18099__$1 = (state_18123[(2)]);
var inst_18100 = (inst_18099__$1 == null);
var state_18123__$1 = (function (){var statearr_18139 = state_18123;
(statearr_18139[(7)] = inst_18099__$1);

return statearr_18139;
})();
if(cljs.core.truth_(inst_18100)){
var statearr_18140_19871 = state_18123__$1;
(statearr_18140_19871[(1)] = (5));

} else {
var statearr_18141_19873 = state_18123__$1;
(statearr_18141_19873[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18124 === (6))){
var inst_18099 = (state_18123[(7)]);
var inst_18104 = (p.cljs$core$IFn$_invoke$arity$1 ? p.cljs$core$IFn$_invoke$arity$1(inst_18099) : p.call(null,inst_18099));
var state_18123__$1 = state_18123;
if(cljs.core.truth_(inst_18104)){
var statearr_18142_19875 = state_18123__$1;
(statearr_18142_19875[(1)] = (8));

} else {
var statearr_18143_19876 = state_18123__$1;
(statearr_18143_19876[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18124 === (3))){
var inst_18121 = (state_18123[(2)]);
var state_18123__$1 = state_18123;
return cljs.core.async.impl.ioc_helpers.return_chan(state_18123__$1,inst_18121);
} else {
if((state_val_18124 === (2))){
var state_18123__$1 = state_18123;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_18123__$1,(4),ch);
} else {
if((state_val_18124 === (11))){
var inst_18107 = (state_18123[(2)]);
var state_18123__$1 = state_18123;
var statearr_18145_19877 = state_18123__$1;
(statearr_18145_19877[(2)] = inst_18107);

(statearr_18145_19877[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18124 === (9))){
var state_18123__$1 = state_18123;
var statearr_18146_19879 = state_18123__$1;
(statearr_18146_19879[(2)] = null);

(statearr_18146_19879[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18124 === (5))){
var inst_18102 = cljs.core.async.close_BANG_(out);
var state_18123__$1 = state_18123;
var statearr_18148_19884 = state_18123__$1;
(statearr_18148_19884[(2)] = inst_18102);

(statearr_18148_19884[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18124 === (10))){
var inst_18110 = (state_18123[(2)]);
var state_18123__$1 = (function (){var statearr_18149 = state_18123;
(statearr_18149[(8)] = inst_18110);

return statearr_18149;
})();
var statearr_18150_19886 = state_18123__$1;
(statearr_18150_19886[(2)] = null);

(statearr_18150_19886[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18124 === (8))){
var inst_18099 = (state_18123[(7)]);
var state_18123__$1 = state_18123;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_18123__$1,(11),out,inst_18099);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__13885__auto__ = null;
var cljs$core$async$state_machine__13885__auto____0 = (function (){
var statearr_18151 = [null,null,null,null,null,null,null,null,null];
(statearr_18151[(0)] = cljs$core$async$state_machine__13885__auto__);

(statearr_18151[(1)] = (1));

return statearr_18151;
});
var cljs$core$async$state_machine__13885__auto____1 = (function (state_18123){
while(true){
var ret_value__13888__auto__ = (function (){try{while(true){
var result__13889__auto__ = switch__13884__auto__(state_18123);
if(cljs.core.keyword_identical_QMARK_(result__13889__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__13889__auto__;
}
break;
}
}catch (e18152){var ex__13890__auto__ = e18152;
var statearr_18153_19888 = state_18123;
(statearr_18153_19888[(2)] = ex__13890__auto__);


if(cljs.core.seq((state_18123[(4)]))){
var statearr_18159_19889 = state_18123;
(statearr_18159_19889[(1)] = cljs.core.first((state_18123[(4)])));

} else {
throw ex__13890__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__13888__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__19892 = state_18123;
state_18123 = G__19892;
continue;
} else {
return ret_value__13888__auto__;
}
break;
}
});
cljs$core$async$state_machine__13885__auto__ = function(state_18123){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__13885__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__13885__auto____1.call(this,state_18123);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__13885__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__13885__auto____0;
cljs$core$async$state_machine__13885__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__13885__auto____1;
return cljs$core$async$state_machine__13885__auto__;
})()
})();
var state__14888__auto__ = (function (){var statearr_18168 = f__14887__auto__();
(statearr_18168[(6)] = c__14886__auto___19847);

return statearr_18168;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__14888__auto__);
}));


return out;
}));

(cljs.core.async.filter_LT_.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.remove_LT_ = (function cljs$core$async$remove_LT_(var_args){
var G__18171 = arguments.length;
switch (G__18171) {
case 2:
return cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$2 = (function (p,ch){
return cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$3(p,ch,null);
}));

(cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$3 = (function (p,ch,buf_or_n){
return cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$3(cljs.core.complement(p),ch,buf_or_n);
}));

(cljs.core.async.remove_LT_.cljs$lang$maxFixedArity = 3);

cljs.core.async.mapcat_STAR_ = (function cljs$core$async$mapcat_STAR_(f,in$,out){
var c__14886__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__14887__auto__ = (function (){var switch__13884__auto__ = (function (state_18239){
var state_val_18240 = (state_18239[(1)]);
if((state_val_18240 === (7))){
var inst_18235 = (state_18239[(2)]);
var state_18239__$1 = state_18239;
var statearr_18242_19905 = state_18239__$1;
(statearr_18242_19905[(2)] = inst_18235);

(statearr_18242_19905[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18240 === (20))){
var inst_18205 = (state_18239[(7)]);
var inst_18216 = (state_18239[(2)]);
var inst_18217 = cljs.core.next(inst_18205);
var inst_18191 = inst_18217;
var inst_18192 = null;
var inst_18193 = (0);
var inst_18194 = (0);
var state_18239__$1 = (function (){var statearr_18243 = state_18239;
(statearr_18243[(8)] = inst_18194);

(statearr_18243[(9)] = inst_18216);

(statearr_18243[(10)] = inst_18191);

(statearr_18243[(11)] = inst_18192);

(statearr_18243[(12)] = inst_18193);

return statearr_18243;
})();
var statearr_18247_19907 = state_18239__$1;
(statearr_18247_19907[(2)] = null);

(statearr_18247_19907[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18240 === (1))){
var state_18239__$1 = state_18239;
var statearr_18254_19908 = state_18239__$1;
(statearr_18254_19908[(2)] = null);

(statearr_18254_19908[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18240 === (4))){
var inst_18180 = (state_18239[(13)]);
var inst_18180__$1 = (state_18239[(2)]);
var inst_18181 = (inst_18180__$1 == null);
var state_18239__$1 = (function (){var statearr_18258 = state_18239;
(statearr_18258[(13)] = inst_18180__$1);

return statearr_18258;
})();
if(cljs.core.truth_(inst_18181)){
var statearr_18260_19909 = state_18239__$1;
(statearr_18260_19909[(1)] = (5));

} else {
var statearr_18261_19913 = state_18239__$1;
(statearr_18261_19913[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18240 === (15))){
var state_18239__$1 = state_18239;
var statearr_18266_19914 = state_18239__$1;
(statearr_18266_19914[(2)] = null);

(statearr_18266_19914[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18240 === (21))){
var state_18239__$1 = state_18239;
var statearr_18268_19918 = state_18239__$1;
(statearr_18268_19918[(2)] = null);

(statearr_18268_19918[(1)] = (23));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18240 === (13))){
var inst_18194 = (state_18239[(8)]);
var inst_18191 = (state_18239[(10)]);
var inst_18192 = (state_18239[(11)]);
var inst_18193 = (state_18239[(12)]);
var inst_18201 = (state_18239[(2)]);
var inst_18202 = (inst_18194 + (1));
var tmp18262 = inst_18191;
var tmp18263 = inst_18192;
var tmp18264 = inst_18193;
var inst_18191__$1 = tmp18262;
var inst_18192__$1 = tmp18263;
var inst_18193__$1 = tmp18264;
var inst_18194__$1 = inst_18202;
var state_18239__$1 = (function (){var statearr_18284 = state_18239;
(statearr_18284[(8)] = inst_18194__$1);

(statearr_18284[(14)] = inst_18201);

(statearr_18284[(10)] = inst_18191__$1);

(statearr_18284[(11)] = inst_18192__$1);

(statearr_18284[(12)] = inst_18193__$1);

return statearr_18284;
})();
var statearr_18285_19919 = state_18239__$1;
(statearr_18285_19919[(2)] = null);

(statearr_18285_19919[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18240 === (22))){
var state_18239__$1 = state_18239;
var statearr_18288_19920 = state_18239__$1;
(statearr_18288_19920[(2)] = null);

(statearr_18288_19920[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18240 === (6))){
var inst_18180 = (state_18239[(13)]);
var inst_18189 = (f.cljs$core$IFn$_invoke$arity$1 ? f.cljs$core$IFn$_invoke$arity$1(inst_18180) : f.call(null,inst_18180));
var inst_18190 = cljs.core.seq(inst_18189);
var inst_18191 = inst_18190;
var inst_18192 = null;
var inst_18193 = (0);
var inst_18194 = (0);
var state_18239__$1 = (function (){var statearr_18289 = state_18239;
(statearr_18289[(8)] = inst_18194);

(statearr_18289[(10)] = inst_18191);

(statearr_18289[(11)] = inst_18192);

(statearr_18289[(12)] = inst_18193);

return statearr_18289;
})();
var statearr_18293_19925 = state_18239__$1;
(statearr_18293_19925[(2)] = null);

(statearr_18293_19925[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18240 === (17))){
var inst_18205 = (state_18239[(7)]);
var inst_18209 = cljs.core.chunk_first(inst_18205);
var inst_18210 = cljs.core.chunk_rest(inst_18205);
var inst_18211 = cljs.core.count(inst_18209);
var inst_18191 = inst_18210;
var inst_18192 = inst_18209;
var inst_18193 = inst_18211;
var inst_18194 = (0);
var state_18239__$1 = (function (){var statearr_18296 = state_18239;
(statearr_18296[(8)] = inst_18194);

(statearr_18296[(10)] = inst_18191);

(statearr_18296[(11)] = inst_18192);

(statearr_18296[(12)] = inst_18193);

return statearr_18296;
})();
var statearr_18300_19926 = state_18239__$1;
(statearr_18300_19926[(2)] = null);

(statearr_18300_19926[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18240 === (3))){
var inst_18237 = (state_18239[(2)]);
var state_18239__$1 = state_18239;
return cljs.core.async.impl.ioc_helpers.return_chan(state_18239__$1,inst_18237);
} else {
if((state_val_18240 === (12))){
var inst_18225 = (state_18239[(2)]);
var state_18239__$1 = state_18239;
var statearr_18306_19927 = state_18239__$1;
(statearr_18306_19927[(2)] = inst_18225);

(statearr_18306_19927[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18240 === (2))){
var state_18239__$1 = state_18239;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_18239__$1,(4),in$);
} else {
if((state_val_18240 === (23))){
var inst_18233 = (state_18239[(2)]);
var state_18239__$1 = state_18239;
var statearr_18313_19928 = state_18239__$1;
(statearr_18313_19928[(2)] = inst_18233);

(statearr_18313_19928[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18240 === (19))){
var inst_18220 = (state_18239[(2)]);
var state_18239__$1 = state_18239;
var statearr_18315_19934 = state_18239__$1;
(statearr_18315_19934[(2)] = inst_18220);

(statearr_18315_19934[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18240 === (11))){
var inst_18205 = (state_18239[(7)]);
var inst_18191 = (state_18239[(10)]);
var inst_18205__$1 = cljs.core.seq(inst_18191);
var state_18239__$1 = (function (){var statearr_18318 = state_18239;
(statearr_18318[(7)] = inst_18205__$1);

return statearr_18318;
})();
if(inst_18205__$1){
var statearr_18332_19937 = state_18239__$1;
(statearr_18332_19937[(1)] = (14));

} else {
var statearr_18335_19938 = state_18239__$1;
(statearr_18335_19938[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18240 === (9))){
var inst_18227 = (state_18239[(2)]);
var inst_18228 = cljs.core.async.impl.protocols.closed_QMARK_(out);
var state_18239__$1 = (function (){var statearr_18337 = state_18239;
(statearr_18337[(15)] = inst_18227);

return statearr_18337;
})();
if(cljs.core.truth_(inst_18228)){
var statearr_18338_19939 = state_18239__$1;
(statearr_18338_19939[(1)] = (21));

} else {
var statearr_18339_19940 = state_18239__$1;
(statearr_18339_19940[(1)] = (22));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18240 === (5))){
var inst_18183 = cljs.core.async.close_BANG_(out);
var state_18239__$1 = state_18239;
var statearr_18343_19941 = state_18239__$1;
(statearr_18343_19941[(2)] = inst_18183);

(statearr_18343_19941[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18240 === (14))){
var inst_18205 = (state_18239[(7)]);
var inst_18207 = cljs.core.chunked_seq_QMARK_(inst_18205);
var state_18239__$1 = state_18239;
if(inst_18207){
var statearr_18346_19942 = state_18239__$1;
(statearr_18346_19942[(1)] = (17));

} else {
var statearr_18347_19943 = state_18239__$1;
(statearr_18347_19943[(1)] = (18));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18240 === (16))){
var inst_18223 = (state_18239[(2)]);
var state_18239__$1 = state_18239;
var statearr_18349_19944 = state_18239__$1;
(statearr_18349_19944[(2)] = inst_18223);

(statearr_18349_19944[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18240 === (10))){
var inst_18194 = (state_18239[(8)]);
var inst_18192 = (state_18239[(11)]);
var inst_18199 = cljs.core._nth(inst_18192,inst_18194);
var state_18239__$1 = state_18239;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_18239__$1,(13),out,inst_18199);
} else {
if((state_val_18240 === (18))){
var inst_18205 = (state_18239[(7)]);
var inst_18214 = cljs.core.first(inst_18205);
var state_18239__$1 = state_18239;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_18239__$1,(20),out,inst_18214);
} else {
if((state_val_18240 === (8))){
var inst_18194 = (state_18239[(8)]);
var inst_18193 = (state_18239[(12)]);
var inst_18196 = (inst_18194 < inst_18193);
var inst_18197 = inst_18196;
var state_18239__$1 = state_18239;
if(cljs.core.truth_(inst_18197)){
var statearr_18364_19945 = state_18239__$1;
(statearr_18364_19945[(1)] = (10));

} else {
var statearr_18365_19946 = state_18239__$1;
(statearr_18365_19946[(1)] = (11));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$mapcat_STAR__$_state_machine__13885__auto__ = null;
var cljs$core$async$mapcat_STAR__$_state_machine__13885__auto____0 = (function (){
var statearr_18366 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_18366[(0)] = cljs$core$async$mapcat_STAR__$_state_machine__13885__auto__);

(statearr_18366[(1)] = (1));

return statearr_18366;
});
var cljs$core$async$mapcat_STAR__$_state_machine__13885__auto____1 = (function (state_18239){
while(true){
var ret_value__13888__auto__ = (function (){try{while(true){
var result__13889__auto__ = switch__13884__auto__(state_18239);
if(cljs.core.keyword_identical_QMARK_(result__13889__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__13889__auto__;
}
break;
}
}catch (e18367){var ex__13890__auto__ = e18367;
var statearr_18368_19951 = state_18239;
(statearr_18368_19951[(2)] = ex__13890__auto__);


if(cljs.core.seq((state_18239[(4)]))){
var statearr_18370_19952 = state_18239;
(statearr_18370_19952[(1)] = cljs.core.first((state_18239[(4)])));

} else {
throw ex__13890__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__13888__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__19953 = state_18239;
state_18239 = G__19953;
continue;
} else {
return ret_value__13888__auto__;
}
break;
}
});
cljs$core$async$mapcat_STAR__$_state_machine__13885__auto__ = function(state_18239){
switch(arguments.length){
case 0:
return cljs$core$async$mapcat_STAR__$_state_machine__13885__auto____0.call(this);
case 1:
return cljs$core$async$mapcat_STAR__$_state_machine__13885__auto____1.call(this,state_18239);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$mapcat_STAR__$_state_machine__13885__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$mapcat_STAR__$_state_machine__13885__auto____0;
cljs$core$async$mapcat_STAR__$_state_machine__13885__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$mapcat_STAR__$_state_machine__13885__auto____1;
return cljs$core$async$mapcat_STAR__$_state_machine__13885__auto__;
})()
})();
var state__14888__auto__ = (function (){var statearr_18373 = f__14887__auto__();
(statearr_18373[(6)] = c__14886__auto__);

return statearr_18373;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__14888__auto__);
}));

return c__14886__auto__;
});
/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.mapcat_LT_ = (function cljs$core$async$mapcat_LT_(var_args){
var G__18380 = arguments.length;
switch (G__18380) {
case 2:
return cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$2 = (function (f,in$){
return cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$3(f,in$,null);
}));

(cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$3 = (function (f,in$,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
cljs.core.async.mapcat_STAR_(f,in$,out);

return out;
}));

(cljs.core.async.mapcat_LT_.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.mapcat_GT_ = (function cljs$core$async$mapcat_GT_(var_args){
var G__18389 = arguments.length;
switch (G__18389) {
case 2:
return cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$2 = (function (f,out){
return cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$3(f,out,null);
}));

(cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$3 = (function (f,out,buf_or_n){
var in$ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
cljs.core.async.mapcat_STAR_(f,in$,out);

return in$;
}));

(cljs.core.async.mapcat_GT_.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.unique = (function cljs$core$async$unique(var_args){
var G__18405 = arguments.length;
switch (G__18405) {
case 1:
return cljs.core.async.unique.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.unique.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.unique.cljs$core$IFn$_invoke$arity$1 = (function (ch){
return cljs.core.async.unique.cljs$core$IFn$_invoke$arity$2(ch,null);
}));

(cljs.core.async.unique.cljs$core$IFn$_invoke$arity$2 = (function (ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__14886__auto___19965 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__14887__auto__ = (function (){var switch__13884__auto__ = (function (state_18444){
var state_val_18445 = (state_18444[(1)]);
if((state_val_18445 === (7))){
var inst_18436 = (state_18444[(2)]);
var state_18444__$1 = state_18444;
var statearr_18447_19966 = state_18444__$1;
(statearr_18447_19966[(2)] = inst_18436);

(statearr_18447_19966[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18445 === (1))){
var inst_18415 = null;
var state_18444__$1 = (function (){var statearr_18448 = state_18444;
(statearr_18448[(7)] = inst_18415);

return statearr_18448;
})();
var statearr_18451_19967 = state_18444__$1;
(statearr_18451_19967[(2)] = null);

(statearr_18451_19967[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18445 === (4))){
var inst_18420 = (state_18444[(8)]);
var inst_18420__$1 = (state_18444[(2)]);
var inst_18421 = (inst_18420__$1 == null);
var inst_18422 = cljs.core.not(inst_18421);
var state_18444__$1 = (function (){var statearr_18454 = state_18444;
(statearr_18454[(8)] = inst_18420__$1);

return statearr_18454;
})();
if(inst_18422){
var statearr_18455_19968 = state_18444__$1;
(statearr_18455_19968[(1)] = (5));

} else {
var statearr_18456_19969 = state_18444__$1;
(statearr_18456_19969[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18445 === (6))){
var state_18444__$1 = state_18444;
var statearr_18459_19970 = state_18444__$1;
(statearr_18459_19970[(2)] = null);

(statearr_18459_19970[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18445 === (3))){
var inst_18438 = (state_18444[(2)]);
var inst_18439 = cljs.core.async.close_BANG_(out);
var state_18444__$1 = (function (){var statearr_18460 = state_18444;
(statearr_18460[(9)] = inst_18438);

return statearr_18460;
})();
return cljs.core.async.impl.ioc_helpers.return_chan(state_18444__$1,inst_18439);
} else {
if((state_val_18445 === (2))){
var state_18444__$1 = state_18444;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_18444__$1,(4),ch);
} else {
if((state_val_18445 === (11))){
var inst_18420 = (state_18444[(8)]);
var inst_18430 = (state_18444[(2)]);
var inst_18415 = inst_18420;
var state_18444__$1 = (function (){var statearr_18462 = state_18444;
(statearr_18462[(10)] = inst_18430);

(statearr_18462[(7)] = inst_18415);

return statearr_18462;
})();
var statearr_18463_19971 = state_18444__$1;
(statearr_18463_19971[(2)] = null);

(statearr_18463_19971[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18445 === (9))){
var inst_18420 = (state_18444[(8)]);
var state_18444__$1 = state_18444;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_18444__$1,(11),out,inst_18420);
} else {
if((state_val_18445 === (5))){
var inst_18420 = (state_18444[(8)]);
var inst_18415 = (state_18444[(7)]);
var inst_18424 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_18420,inst_18415);
var state_18444__$1 = state_18444;
if(inst_18424){
var statearr_18469_19972 = state_18444__$1;
(statearr_18469_19972[(1)] = (8));

} else {
var statearr_18471_19973 = state_18444__$1;
(statearr_18471_19973[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18445 === (10))){
var inst_18433 = (state_18444[(2)]);
var state_18444__$1 = state_18444;
var statearr_18472_19974 = state_18444__$1;
(statearr_18472_19974[(2)] = inst_18433);

(statearr_18472_19974[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18445 === (8))){
var inst_18415 = (state_18444[(7)]);
var tmp18467 = inst_18415;
var inst_18415__$1 = tmp18467;
var state_18444__$1 = (function (){var statearr_18473 = state_18444;
(statearr_18473[(7)] = inst_18415__$1);

return statearr_18473;
})();
var statearr_18474_19975 = state_18444__$1;
(statearr_18474_19975[(2)] = null);

(statearr_18474_19975[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__13885__auto__ = null;
var cljs$core$async$state_machine__13885__auto____0 = (function (){
var statearr_18475 = [null,null,null,null,null,null,null,null,null,null,null];
(statearr_18475[(0)] = cljs$core$async$state_machine__13885__auto__);

(statearr_18475[(1)] = (1));

return statearr_18475;
});
var cljs$core$async$state_machine__13885__auto____1 = (function (state_18444){
while(true){
var ret_value__13888__auto__ = (function (){try{while(true){
var result__13889__auto__ = switch__13884__auto__(state_18444);
if(cljs.core.keyword_identical_QMARK_(result__13889__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__13889__auto__;
}
break;
}
}catch (e18479){var ex__13890__auto__ = e18479;
var statearr_18480_19976 = state_18444;
(statearr_18480_19976[(2)] = ex__13890__auto__);


if(cljs.core.seq((state_18444[(4)]))){
var statearr_18483_19977 = state_18444;
(statearr_18483_19977[(1)] = cljs.core.first((state_18444[(4)])));

} else {
throw ex__13890__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__13888__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__19978 = state_18444;
state_18444 = G__19978;
continue;
} else {
return ret_value__13888__auto__;
}
break;
}
});
cljs$core$async$state_machine__13885__auto__ = function(state_18444){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__13885__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__13885__auto____1.call(this,state_18444);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__13885__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__13885__auto____0;
cljs$core$async$state_machine__13885__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__13885__auto____1;
return cljs$core$async$state_machine__13885__auto__;
})()
})();
var state__14888__auto__ = (function (){var statearr_18484 = f__14887__auto__();
(statearr_18484[(6)] = c__14886__auto___19965);

return statearr_18484;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__14888__auto__);
}));


return out;
}));

(cljs.core.async.unique.cljs$lang$maxFixedArity = 2);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.partition = (function cljs$core$async$partition(var_args){
var G__18493 = arguments.length;
switch (G__18493) {
case 2:
return cljs.core.async.partition.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.partition.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.partition.cljs$core$IFn$_invoke$arity$2 = (function (n,ch){
return cljs.core.async.partition.cljs$core$IFn$_invoke$arity$3(n,ch,null);
}));

(cljs.core.async.partition.cljs$core$IFn$_invoke$arity$3 = (function (n,ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__14886__auto___19980 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__14887__auto__ = (function (){var switch__13884__auto__ = (function (state_18539){
var state_val_18540 = (state_18539[(1)]);
if((state_val_18540 === (7))){
var inst_18535 = (state_18539[(2)]);
var state_18539__$1 = state_18539;
var statearr_18541_19984 = state_18539__$1;
(statearr_18541_19984[(2)] = inst_18535);

(statearr_18541_19984[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18540 === (1))){
var inst_18502 = (new Array(n));
var inst_18503 = inst_18502;
var inst_18504 = (0);
var state_18539__$1 = (function (){var statearr_18545 = state_18539;
(statearr_18545[(7)] = inst_18503);

(statearr_18545[(8)] = inst_18504);

return statearr_18545;
})();
var statearr_18546_19985 = state_18539__$1;
(statearr_18546_19985[(2)] = null);

(statearr_18546_19985[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18540 === (4))){
var inst_18507 = (state_18539[(9)]);
var inst_18507__$1 = (state_18539[(2)]);
var inst_18508 = (inst_18507__$1 == null);
var inst_18509 = cljs.core.not(inst_18508);
var state_18539__$1 = (function (){var statearr_18547 = state_18539;
(statearr_18547[(9)] = inst_18507__$1);

return statearr_18547;
})();
if(inst_18509){
var statearr_18550_19990 = state_18539__$1;
(statearr_18550_19990[(1)] = (5));

} else {
var statearr_18551_19991 = state_18539__$1;
(statearr_18551_19991[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18540 === (15))){
var inst_18529 = (state_18539[(2)]);
var state_18539__$1 = state_18539;
var statearr_18552_19995 = state_18539__$1;
(statearr_18552_19995[(2)] = inst_18529);

(statearr_18552_19995[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18540 === (13))){
var state_18539__$1 = state_18539;
var statearr_18553_19996 = state_18539__$1;
(statearr_18553_19996[(2)] = null);

(statearr_18553_19996[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18540 === (6))){
var inst_18504 = (state_18539[(8)]);
var inst_18525 = (inst_18504 > (0));
var state_18539__$1 = state_18539;
if(cljs.core.truth_(inst_18525)){
var statearr_18557_20000 = state_18539__$1;
(statearr_18557_20000[(1)] = (12));

} else {
var statearr_18558_20001 = state_18539__$1;
(statearr_18558_20001[(1)] = (13));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18540 === (3))){
var inst_18537 = (state_18539[(2)]);
var state_18539__$1 = state_18539;
return cljs.core.async.impl.ioc_helpers.return_chan(state_18539__$1,inst_18537);
} else {
if((state_val_18540 === (12))){
var inst_18503 = (state_18539[(7)]);
var inst_18527 = cljs.core.vec(inst_18503);
var state_18539__$1 = state_18539;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_18539__$1,(15),out,inst_18527);
} else {
if((state_val_18540 === (2))){
var state_18539__$1 = state_18539;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_18539__$1,(4),ch);
} else {
if((state_val_18540 === (11))){
var inst_18519 = (state_18539[(2)]);
var inst_18520 = (new Array(n));
var inst_18503 = inst_18520;
var inst_18504 = (0);
var state_18539__$1 = (function (){var statearr_18561 = state_18539;
(statearr_18561[(10)] = inst_18519);

(statearr_18561[(7)] = inst_18503);

(statearr_18561[(8)] = inst_18504);

return statearr_18561;
})();
var statearr_18562_20012 = state_18539__$1;
(statearr_18562_20012[(2)] = null);

(statearr_18562_20012[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18540 === (9))){
var inst_18503 = (state_18539[(7)]);
var inst_18517 = cljs.core.vec(inst_18503);
var state_18539__$1 = state_18539;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_18539__$1,(11),out,inst_18517);
} else {
if((state_val_18540 === (5))){
var inst_18507 = (state_18539[(9)]);
var inst_18503 = (state_18539[(7)]);
var inst_18504 = (state_18539[(8)]);
var inst_18512 = (state_18539[(11)]);
var inst_18511 = (inst_18503[inst_18504] = inst_18507);
var inst_18512__$1 = (inst_18504 + (1));
var inst_18513 = (inst_18512__$1 < n);
var state_18539__$1 = (function (){var statearr_18563 = state_18539;
(statearr_18563[(12)] = inst_18511);

(statearr_18563[(11)] = inst_18512__$1);

return statearr_18563;
})();
if(cljs.core.truth_(inst_18513)){
var statearr_18564_20015 = state_18539__$1;
(statearr_18564_20015[(1)] = (8));

} else {
var statearr_18565_20016 = state_18539__$1;
(statearr_18565_20016[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18540 === (14))){
var inst_18532 = (state_18539[(2)]);
var inst_18533 = cljs.core.async.close_BANG_(out);
var state_18539__$1 = (function (){var statearr_18567 = state_18539;
(statearr_18567[(13)] = inst_18532);

return statearr_18567;
})();
var statearr_18568_20017 = state_18539__$1;
(statearr_18568_20017[(2)] = inst_18533);

(statearr_18568_20017[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18540 === (10))){
var inst_18523 = (state_18539[(2)]);
var state_18539__$1 = state_18539;
var statearr_18569_20018 = state_18539__$1;
(statearr_18569_20018[(2)] = inst_18523);

(statearr_18569_20018[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18540 === (8))){
var inst_18503 = (state_18539[(7)]);
var inst_18512 = (state_18539[(11)]);
var tmp18566 = inst_18503;
var inst_18503__$1 = tmp18566;
var inst_18504 = inst_18512;
var state_18539__$1 = (function (){var statearr_18570 = state_18539;
(statearr_18570[(7)] = inst_18503__$1);

(statearr_18570[(8)] = inst_18504);

return statearr_18570;
})();
var statearr_18573_20019 = state_18539__$1;
(statearr_18573_20019[(2)] = null);

(statearr_18573_20019[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__13885__auto__ = null;
var cljs$core$async$state_machine__13885__auto____0 = (function (){
var statearr_18574 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_18574[(0)] = cljs$core$async$state_machine__13885__auto__);

(statearr_18574[(1)] = (1));

return statearr_18574;
});
var cljs$core$async$state_machine__13885__auto____1 = (function (state_18539){
while(true){
var ret_value__13888__auto__ = (function (){try{while(true){
var result__13889__auto__ = switch__13884__auto__(state_18539);
if(cljs.core.keyword_identical_QMARK_(result__13889__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__13889__auto__;
}
break;
}
}catch (e18575){var ex__13890__auto__ = e18575;
var statearr_18576_20020 = state_18539;
(statearr_18576_20020[(2)] = ex__13890__auto__);


if(cljs.core.seq((state_18539[(4)]))){
var statearr_18577_20021 = state_18539;
(statearr_18577_20021[(1)] = cljs.core.first((state_18539[(4)])));

} else {
throw ex__13890__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__13888__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__20025 = state_18539;
state_18539 = G__20025;
continue;
} else {
return ret_value__13888__auto__;
}
break;
}
});
cljs$core$async$state_machine__13885__auto__ = function(state_18539){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__13885__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__13885__auto____1.call(this,state_18539);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__13885__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__13885__auto____0;
cljs$core$async$state_machine__13885__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__13885__auto____1;
return cljs$core$async$state_machine__13885__auto__;
})()
})();
var state__14888__auto__ = (function (){var statearr_18579 = f__14887__auto__();
(statearr_18579[(6)] = c__14886__auto___19980);

return statearr_18579;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__14888__auto__);
}));


return out;
}));

(cljs.core.async.partition.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.partition_by = (function cljs$core$async$partition_by(var_args){
var G__18584 = arguments.length;
switch (G__18584) {
case 2:
return cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$2 = (function (f,ch){
return cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$3(f,ch,null);
}));

(cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$3 = (function (f,ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__14886__auto___20036 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__14887__auto__ = (function (){var switch__13884__auto__ = (function (state_18632){
var state_val_18633 = (state_18632[(1)]);
if((state_val_18633 === (7))){
var inst_18628 = (state_18632[(2)]);
var state_18632__$1 = state_18632;
var statearr_18634_20042 = state_18632__$1;
(statearr_18634_20042[(2)] = inst_18628);

(statearr_18634_20042[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18633 === (1))){
var inst_18586 = [];
var inst_18587 = inst_18586;
var inst_18588 = new cljs.core.Keyword("cljs.core.async","nothing","cljs.core.async/nothing",-69252123);
var state_18632__$1 = (function (){var statearr_18638 = state_18632;
(statearr_18638[(7)] = inst_18588);

(statearr_18638[(8)] = inst_18587);

return statearr_18638;
})();
var statearr_18639_20045 = state_18632__$1;
(statearr_18639_20045[(2)] = null);

(statearr_18639_20045[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18633 === (4))){
var inst_18591 = (state_18632[(9)]);
var inst_18591__$1 = (state_18632[(2)]);
var inst_18592 = (inst_18591__$1 == null);
var inst_18593 = cljs.core.not(inst_18592);
var state_18632__$1 = (function (){var statearr_18640 = state_18632;
(statearr_18640[(9)] = inst_18591__$1);

return statearr_18640;
})();
if(inst_18593){
var statearr_18641_20048 = state_18632__$1;
(statearr_18641_20048[(1)] = (5));

} else {
var statearr_18642_20049 = state_18632__$1;
(statearr_18642_20049[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18633 === (15))){
var inst_18587 = (state_18632[(8)]);
var inst_18620 = cljs.core.vec(inst_18587);
var state_18632__$1 = state_18632;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_18632__$1,(18),out,inst_18620);
} else {
if((state_val_18633 === (13))){
var inst_18615 = (state_18632[(2)]);
var state_18632__$1 = state_18632;
var statearr_18647_20050 = state_18632__$1;
(statearr_18647_20050[(2)] = inst_18615);

(statearr_18647_20050[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18633 === (6))){
var inst_18587 = (state_18632[(8)]);
var inst_18617 = inst_18587.length;
var inst_18618 = (inst_18617 > (0));
var state_18632__$1 = state_18632;
if(cljs.core.truth_(inst_18618)){
var statearr_18648_20051 = state_18632__$1;
(statearr_18648_20051[(1)] = (15));

} else {
var statearr_18649_20052 = state_18632__$1;
(statearr_18649_20052[(1)] = (16));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18633 === (17))){
var inst_18625 = (state_18632[(2)]);
var inst_18626 = cljs.core.async.close_BANG_(out);
var state_18632__$1 = (function (){var statearr_18650 = state_18632;
(statearr_18650[(10)] = inst_18625);

return statearr_18650;
})();
var statearr_18651_20054 = state_18632__$1;
(statearr_18651_20054[(2)] = inst_18626);

(statearr_18651_20054[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18633 === (3))){
var inst_18630 = (state_18632[(2)]);
var state_18632__$1 = state_18632;
return cljs.core.async.impl.ioc_helpers.return_chan(state_18632__$1,inst_18630);
} else {
if((state_val_18633 === (12))){
var inst_18587 = (state_18632[(8)]);
var inst_18608 = cljs.core.vec(inst_18587);
var state_18632__$1 = state_18632;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_18632__$1,(14),out,inst_18608);
} else {
if((state_val_18633 === (2))){
var state_18632__$1 = state_18632;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_18632__$1,(4),ch);
} else {
if((state_val_18633 === (11))){
var inst_18591 = (state_18632[(9)]);
var inst_18595 = (state_18632[(11)]);
var inst_18587 = (state_18632[(8)]);
var inst_18605 = inst_18587.push(inst_18591);
var tmp18652 = inst_18587;
var inst_18587__$1 = tmp18652;
var inst_18588 = inst_18595;
var state_18632__$1 = (function (){var statearr_18660 = state_18632;
(statearr_18660[(7)] = inst_18588);

(statearr_18660[(12)] = inst_18605);

(statearr_18660[(8)] = inst_18587__$1);

return statearr_18660;
})();
var statearr_18667_20058 = state_18632__$1;
(statearr_18667_20058[(2)] = null);

(statearr_18667_20058[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18633 === (9))){
var inst_18588 = (state_18632[(7)]);
var inst_18599 = cljs.core.keyword_identical_QMARK_(inst_18588,new cljs.core.Keyword("cljs.core.async","nothing","cljs.core.async/nothing",-69252123));
var state_18632__$1 = state_18632;
var statearr_18684_20059 = state_18632__$1;
(statearr_18684_20059[(2)] = inst_18599);

(statearr_18684_20059[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18633 === (5))){
var inst_18588 = (state_18632[(7)]);
var inst_18591 = (state_18632[(9)]);
var inst_18596 = (state_18632[(13)]);
var inst_18595 = (state_18632[(11)]);
var inst_18595__$1 = (f.cljs$core$IFn$_invoke$arity$1 ? f.cljs$core$IFn$_invoke$arity$1(inst_18591) : f.call(null,inst_18591));
var inst_18596__$1 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_18595__$1,inst_18588);
var state_18632__$1 = (function (){var statearr_18696 = state_18632;
(statearr_18696[(13)] = inst_18596__$1);

(statearr_18696[(11)] = inst_18595__$1);

return statearr_18696;
})();
if(inst_18596__$1){
var statearr_18697_20060 = state_18632__$1;
(statearr_18697_20060[(1)] = (8));

} else {
var statearr_18698_20061 = state_18632__$1;
(statearr_18698_20061[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18633 === (14))){
var inst_18591 = (state_18632[(9)]);
var inst_18595 = (state_18632[(11)]);
var inst_18610 = (state_18632[(2)]);
var inst_18611 = [];
var inst_18612 = inst_18611.push(inst_18591);
var inst_18587 = inst_18611;
var inst_18588 = inst_18595;
var state_18632__$1 = (function (){var statearr_18705 = state_18632;
(statearr_18705[(14)] = inst_18612);

(statearr_18705[(7)] = inst_18588);

(statearr_18705[(15)] = inst_18610);

(statearr_18705[(8)] = inst_18587);

return statearr_18705;
})();
var statearr_18709_20066 = state_18632__$1;
(statearr_18709_20066[(2)] = null);

(statearr_18709_20066[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18633 === (16))){
var state_18632__$1 = state_18632;
var statearr_18710_20067 = state_18632__$1;
(statearr_18710_20067[(2)] = null);

(statearr_18710_20067[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18633 === (10))){
var inst_18603 = (state_18632[(2)]);
var state_18632__$1 = state_18632;
if(cljs.core.truth_(inst_18603)){
var statearr_18711_20074 = state_18632__$1;
(statearr_18711_20074[(1)] = (11));

} else {
var statearr_18712_20076 = state_18632__$1;
(statearr_18712_20076[(1)] = (12));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18633 === (18))){
var inst_18622 = (state_18632[(2)]);
var state_18632__$1 = state_18632;
var statearr_18713_20078 = state_18632__$1;
(statearr_18713_20078[(2)] = inst_18622);

(statearr_18713_20078[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18633 === (8))){
var inst_18596 = (state_18632[(13)]);
var state_18632__$1 = state_18632;
var statearr_18714_20080 = state_18632__$1;
(statearr_18714_20080[(2)] = inst_18596);

(statearr_18714_20080[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__13885__auto__ = null;
var cljs$core$async$state_machine__13885__auto____0 = (function (){
var statearr_18715 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_18715[(0)] = cljs$core$async$state_machine__13885__auto__);

(statearr_18715[(1)] = (1));

return statearr_18715;
});
var cljs$core$async$state_machine__13885__auto____1 = (function (state_18632){
while(true){
var ret_value__13888__auto__ = (function (){try{while(true){
var result__13889__auto__ = switch__13884__auto__(state_18632);
if(cljs.core.keyword_identical_QMARK_(result__13889__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__13889__auto__;
}
break;
}
}catch (e18717){var ex__13890__auto__ = e18717;
var statearr_18718_20087 = state_18632;
(statearr_18718_20087[(2)] = ex__13890__auto__);


if(cljs.core.seq((state_18632[(4)]))){
var statearr_18719_20090 = state_18632;
(statearr_18719_20090[(1)] = cljs.core.first((state_18632[(4)])));

} else {
throw ex__13890__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__13888__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__20091 = state_18632;
state_18632 = G__20091;
continue;
} else {
return ret_value__13888__auto__;
}
break;
}
});
cljs$core$async$state_machine__13885__auto__ = function(state_18632){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__13885__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__13885__auto____1.call(this,state_18632);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__13885__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__13885__auto____0;
cljs$core$async$state_machine__13885__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__13885__auto____1;
return cljs$core$async$state_machine__13885__auto__;
})()
})();
var state__14888__auto__ = (function (){var statearr_18721 = f__14887__auto__();
(statearr_18721[(6)] = c__14886__auto___20036);

return statearr_18721;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__14888__auto__);
}));


return out;
}));

(cljs.core.async.partition_by.cljs$lang$maxFixedArity = 3);


//# sourceMappingURL=cljs.core.async.js.map
