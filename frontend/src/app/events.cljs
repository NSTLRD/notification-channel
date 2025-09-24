(ns app.events
  (:require [re-frame.core :as rf]
            [day8.re-frame.http-fx]
            [ajax.core :as ajax]
            [app.db :as db]))

(def api-base "http://localhost:8080/api/v1")

;; Initialize DB
(rf/reg-event-db
 :initialize-db
 (fn [_ _]
   db/default-db))

;; Toast events
(rf/reg-event-db
 :show-toast
 (fn [db [_ message type]]
   (assoc db :toast {:show? true :message message :type type})))

(rf/reg-event-db
 :hide-toast
 (fn [db _]
   (assoc-in db [:toast :show?] false)))

;; Form events
(rf/reg-event-db
 :update-form-field
 (fn [db [_ field value]]
   (assoc-in db [:message-form field] value)))

;; Fetch categories
(rf/reg-event-fx
 :fetch-categories
 (fn [{:keys [db]} _]
   {:http-xhrio {:method :get
                 :uri (str api-base "/catalogs/categories")
                 :format (ajax/json-request-format)
                 :response-format (ajax/json-response-format {:keywords? true})
                 :on-success [:fetch-categories-success]
                 :on-failure [:fetch-categories-failure]}}))

(rf/reg-event-db
 :fetch-categories-success
 (fn [db [_ result]]
   (assoc db :categories result)))

(rf/reg-event-fx
 :fetch-categories-failure
 (fn [{:keys [db]} [_ error]]
   {:db db
    :dispatch [:show-toast "Failed to load categories" :error]}))

;; Fetch channels
(rf/reg-event-fx
 :fetch-channels
 (fn [{:keys [db]} _]
   {:http-xhrio {:method :get
                 :uri (str api-base "/catalogs/channels")
                 :format (ajax/json-request-format)
                 :response-format (ajax/json-response-format {:keywords? true})
                 :on-success [:fetch-channels-success]
                 :on-failure [:fetch-channels-failure]}}))

(rf/reg-event-db
 :fetch-channels-success
 (fn [db [_ result]]
   (assoc db :channels result)))

(rf/reg-event-fx
 :fetch-channels-failure
 (fn [{:keys [db]} [_ error]]
   {:db db
    :dispatch [:show-toast "Failed to load channels" :error]}))

;; Submit message
(rf/reg-event-fx
 :submit-message
 (fn [{:keys [db]} _]
   (let [form-data (:message-form db)]
     (if (and (:category form-data) (not-empty (:body form-data)))
       {:db (assoc db :loading? true)
        :http-xhrio {:method :post
                     :uri (str api-base "/messages")
                     :params form-data
                     :format (ajax/json-request-format)
                     :response-format (ajax/json-response-format {:keywords? true})
                     :on-success [:submit-message-success]
                     :on-failure [:submit-message-failure]}}
       {:dispatch [:show-toast "Please select a category and enter a message" :error]}))))

(rf/reg-event-fx
 :submit-message-success
 (fn [{:keys [db]} [_ result]]
   {:db (-> db
            (assoc :loading? false)
            (assoc :message-form {:category nil :body ""}))
    :dispatch-n [[:show-toast "Message sent successfully!" :success]
                 [:fetch-notification-logs 0]]}))

(rf/reg-event-fx
 :submit-message-failure
 (fn [{:keys [db]} [_ error]]
   {:db (assoc db :loading? false)
    :dispatch [:show-toast "Failed to send message" :error]}))

;; Fetch notification logs
(rf/reg-event-fx
 :fetch-notification-logs
 (fn [{:keys [db]} [_ page]]
   {:db (assoc-in db [:notification-logs :loading?] true)
    :http-xhrio {:method :get
                 :uri (str api-base "/notifications/logs")
                 :params {:page page :size 10}
                 :format (ajax/url-request-format)
                 :response-format (ajax/json-response-format {:keywords? true})
                 :on-success [:fetch-notification-logs-success]
                 :on-failure [:fetch-notification-logs-failure]}}))

(rf/reg-event-db
 :fetch-notification-logs-success
 (fn [db [_ result]]
   (assoc db :notification-logs (assoc result :loading? false))))

(rf/reg-event-fx
 :fetch-notification-logs-failure
 (fn [{:keys [db]} [_ error]]
   {:db (assoc-in db [:notification-logs :loading?] false)
    :dispatch [:show-toast "Failed to load notification logs" :error]}))

;; Auto-hide toast after 3 seconds
(rf/reg-fx
 :timeout
 (fn [{:keys [dispatch delay]}]
   (js/setTimeout #(rf/dispatch dispatch) delay)))

(rf/reg-event-fx
 :show-toast
 (fn [{:keys [db]} [_ message type]]
   {:db (assoc db :toast {:show? true :message message :type type})
    :timeout {:dispatch [:hide-toast] :delay 3000}}))