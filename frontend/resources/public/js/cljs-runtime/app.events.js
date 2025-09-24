goog.provide('app.events');
app.events.api_base = "http://localhost:8080/api/v1";
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"initialize-db","initialize-db",230998432),(function (_,___$1){
return app.db.default_db;
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"show-toast","show-toast",2009544543),(function (db,p__23633){
var vec__23634 = p__23633;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23634,(0),null);
var message = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23634,(1),null);
var type = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23634,(2),null);
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword(null,"toast","toast",68598129),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"show?","show?",1543842127),true,new cljs.core.Keyword(null,"message","message",-406056002),message,new cljs.core.Keyword(null,"type","type",1174270348),type], null));
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"hide-toast","hide-toast",1804312981),(function (db,_){
return cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"toast","toast",68598129),new cljs.core.Keyword(null,"show?","show?",1543842127)], null),false);
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"update-form-field","update-form-field",1493420914),(function (db,p__23637){
var vec__23638 = p__23637;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23638,(0),null);
var field = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23638,(1),null);
var value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23638,(2),null);
return cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"message-form","message-form",-637912581),field], null),value);
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"fetch-categories","fetch-categories",338525580),(function (p__23641,_){
var map__23642 = p__23641;
var map__23642__$1 = cljs.core.__destructure_map(map__23642);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23642__$1,new cljs.core.Keyword(null,"db","db",993250759));
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"http-xhrio","http-xhrio",1846166714),new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"method","method",55703592),new cljs.core.Keyword(null,"get","get",1683182755),new cljs.core.Keyword(null,"uri","uri",-774711847),[app.events.api_base,"/catalogs/categories"].join(''),new cljs.core.Keyword(null,"format","format",-1306924766),ajax.core.json_request_format(),new cljs.core.Keyword(null,"response-format","response-format",1664465322),ajax.core.json_response_format(new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"keywords?","keywords?",764949733),true], null)),new cljs.core.Keyword(null,"on-success","on-success",1786904109),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"fetch-categories-success","fetch-categories-success",275238108)], null),new cljs.core.Keyword(null,"on-failure","on-failure",842888245),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"fetch-categories-failure","fetch-categories-failure",-1865049489)], null)], null)], null);
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"fetch-categories-success","fetch-categories-success",275238108),(function (db,p__23643){
var vec__23644 = p__23643;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23644,(0),null);
var result = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23644,(1),null);
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword(null,"categories","categories",178386610),result);
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"fetch-categories-failure","fetch-categories-failure",-1865049489),(function (p__23647,p__23648){
var map__23649 = p__23647;
var map__23649__$1 = cljs.core.__destructure_map(map__23649);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23649__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__23650 = p__23648;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23650,(0),null);
var error = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23650,(1),null);
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),db,new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"show-toast","show-toast",2009544543),"Failed to load categories",new cljs.core.Keyword(null,"error","error",-978969032)], null)], null);
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"fetch-channels","fetch-channels",-1209003057),(function (p__23653,_){
var map__23655 = p__23653;
var map__23655__$1 = cljs.core.__destructure_map(map__23655);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23655__$1,new cljs.core.Keyword(null,"db","db",993250759));
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"http-xhrio","http-xhrio",1846166714),new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"method","method",55703592),new cljs.core.Keyword(null,"get","get",1683182755),new cljs.core.Keyword(null,"uri","uri",-774711847),[app.events.api_base,"/catalogs/channels"].join(''),new cljs.core.Keyword(null,"format","format",-1306924766),ajax.core.json_request_format(),new cljs.core.Keyword(null,"response-format","response-format",1664465322),ajax.core.json_response_format(new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"keywords?","keywords?",764949733),true], null)),new cljs.core.Keyword(null,"on-success","on-success",1786904109),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"fetch-channels-success","fetch-channels-success",1824497397)], null),new cljs.core.Keyword(null,"on-failure","on-failure",842888245),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"fetch-channels-failure","fetch-channels-failure",1035316063)], null)], null)], null);
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"fetch-channels-success","fetch-channels-success",1824497397),(function (db,p__23656){
var vec__23657 = p__23656;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23657,(0),null);
var result = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23657,(1),null);
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword(null,"channels","channels",1132759174),result);
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"fetch-channels-failure","fetch-channels-failure",1035316063),(function (p__23660,p__23661){
var map__23662 = p__23660;
var map__23662__$1 = cljs.core.__destructure_map(map__23662);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23662__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__23663 = p__23661;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23663,(0),null);
var error = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23663,(1),null);
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),db,new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"show-toast","show-toast",2009544543),"Failed to load channels",new cljs.core.Keyword(null,"error","error",-978969032)], null)], null);
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"submit-message","submit-message",-1792140835),(function (p__23666,_){
var map__23667 = p__23666;
var map__23667__$1 = cljs.core.__destructure_map(map__23667);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23667__$1,new cljs.core.Keyword(null,"db","db",993250759));
var form_data = new cljs.core.Keyword(null,"message-form","message-form",-637912581).cljs$core$IFn$_invoke$arity$1(db);
if(cljs.core.truth_((function (){var and__5000__auto__ = new cljs.core.Keyword(null,"category","category",-593092832).cljs$core$IFn$_invoke$arity$1(form_data);
if(cljs.core.truth_(and__5000__auto__)){
return cljs.core.not_empty(new cljs.core.Keyword(null,"body","body",-2049205669).cljs$core$IFn$_invoke$arity$1(form_data));
} else {
return and__5000__auto__;
}
})())){
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword(null,"loading?","loading?",1905707049),true),new cljs.core.Keyword(null,"http-xhrio","http-xhrio",1846166714),new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword(null,"method","method",55703592),new cljs.core.Keyword(null,"post","post",269697687),new cljs.core.Keyword(null,"uri","uri",-774711847),[app.events.api_base,"/messages"].join(''),new cljs.core.Keyword(null,"params","params",710516235),form_data,new cljs.core.Keyword(null,"format","format",-1306924766),ajax.core.json_request_format(),new cljs.core.Keyword(null,"response-format","response-format",1664465322),ajax.core.json_response_format(new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"keywords?","keywords?",764949733),true], null)),new cljs.core.Keyword(null,"on-success","on-success",1786904109),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"submit-message-success","submit-message-success",-357937419)], null),new cljs.core.Keyword(null,"on-failure","on-failure",842888245),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"submit-message-failure","submit-message-failure",-122344146)], null)], null)], null);
} else {
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"show-toast","show-toast",2009544543),"Please select a category and enter a message",new cljs.core.Keyword(null,"error","error",-978969032)], null)], null);
}
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"submit-message-success","submit-message-success",-357937419),(function (p__23669,p__23670){
var map__23671 = p__23669;
var map__23671__$1 = cljs.core.__destructure_map(map__23671);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23671__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__23672 = p__23670;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23672,(0),null);
var result = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23672,(1),null);
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword(null,"loading?","loading?",1905707049),false),new cljs.core.Keyword(null,"message-form","message-form",-637912581),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"category","category",-593092832),null,new cljs.core.Keyword(null,"body","body",-2049205669),""], null)),new cljs.core.Keyword(null,"dispatch-n","dispatch-n",-504469236),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"show-toast","show-toast",2009544543),"Message sent successfully!",new cljs.core.Keyword(null,"success","success",1890645906)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"fetch-notification-logs","fetch-notification-logs",454354956),(0)], null)], null)], null);
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"submit-message-failure","submit-message-failure",-122344146),(function (p__23675,p__23676){
var map__23677 = p__23675;
var map__23677__$1 = cljs.core.__destructure_map(map__23677);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23677__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__23678 = p__23676;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23678,(0),null);
var error = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23678,(1),null);
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword(null,"loading?","loading?",1905707049),false),new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"show-toast","show-toast",2009544543),"Failed to send message",new cljs.core.Keyword(null,"error","error",-978969032)], null)], null);
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"fetch-notification-logs","fetch-notification-logs",454354956),(function (p__23681,p__23682){
var map__23683 = p__23681;
var map__23683__$1 = cljs.core.__destructure_map(map__23683);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23683__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__23684 = p__23682;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23684,(0),null);
var page = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23684,(1),null);
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"notification-logs","notification-logs",582151514),new cljs.core.Keyword(null,"loading?","loading?",1905707049)], null),true),new cljs.core.Keyword(null,"http-xhrio","http-xhrio",1846166714),new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword(null,"method","method",55703592),new cljs.core.Keyword(null,"get","get",1683182755),new cljs.core.Keyword(null,"uri","uri",-774711847),[app.events.api_base,"/notifications/logs"].join(''),new cljs.core.Keyword(null,"params","params",710516235),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"page","page",849072397),page,new cljs.core.Keyword(null,"size","size",1098693007),(10)], null),new cljs.core.Keyword(null,"format","format",-1306924766),(ajax.core.url_request_format.cljs$core$IFn$_invoke$arity$0 ? ajax.core.url_request_format.cljs$core$IFn$_invoke$arity$0() : ajax.core.url_request_format.call(null)),new cljs.core.Keyword(null,"response-format","response-format",1664465322),ajax.core.json_response_format(new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"keywords?","keywords?",764949733),true], null)),new cljs.core.Keyword(null,"on-success","on-success",1786904109),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"fetch-notification-logs-success","fetch-notification-logs-success",-2138625025)], null),new cljs.core.Keyword(null,"on-failure","on-failure",842888245),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"fetch-notification-logs-failure","fetch-notification-logs-failure",2085915513)], null)], null)], null);
}));
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"fetch-notification-logs-success","fetch-notification-logs-success",-2138625025),(function (db,p__23687){
var vec__23688 = p__23687;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23688,(0),null);
var result = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23688,(1),null);
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword(null,"notification-logs","notification-logs",582151514),cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(result,new cljs.core.Keyword(null,"loading?","loading?",1905707049),false));
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"fetch-notification-logs-failure","fetch-notification-logs-failure",2085915513),(function (p__23691,p__23692){
var map__23693 = p__23691;
var map__23693__$1 = cljs.core.__destructure_map(map__23693);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23693__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__23694 = p__23692;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23694,(0),null);
var error = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23694,(1),null);
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc_in(db,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"notification-logs","notification-logs",582151514),new cljs.core.Keyword(null,"loading?","loading?",1905707049)], null),false),new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"show-toast","show-toast",2009544543),"Failed to load notification logs",new cljs.core.Keyword(null,"error","error",-978969032)], null)], null);
}));
re_frame.core.reg_fx(new cljs.core.Keyword(null,"timeout","timeout",-318625318),(function (p__23697){
var map__23698 = p__23697;
var map__23698__$1 = cljs.core.__destructure_map(map__23698);
var dispatch = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23698__$1,new cljs.core.Keyword(null,"dispatch","dispatch",1319337009));
var delay = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23698__$1,new cljs.core.Keyword(null,"delay","delay",-574225219));
return setTimeout((function (){
return re_frame.core.dispatch(dispatch);
}),delay);
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"show-toast","show-toast",2009544543),(function (p__23699,p__23700){
var map__23701 = p__23699;
var map__23701__$1 = cljs.core.__destructure_map(map__23701);
var db = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23701__$1,new cljs.core.Keyword(null,"db","db",993250759));
var vec__23702 = p__23700;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23702,(0),null);
var message = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23702,(1),null);
var type = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23702,(2),null);
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"db","db",993250759),cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword(null,"toast","toast",68598129),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"show?","show?",1543842127),true,new cljs.core.Keyword(null,"message","message",-406056002),message,new cljs.core.Keyword(null,"type","type",1174270348),type], null)),new cljs.core.Keyword(null,"timeout","timeout",-318625318),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"hide-toast","hide-toast",1804312981)], null),new cljs.core.Keyword(null,"delay","delay",-574225219),(3000)], null)], null);
}));

//# sourceMappingURL=app.events.js.map
