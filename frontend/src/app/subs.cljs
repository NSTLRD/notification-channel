(ns app.subs
  (:require [re-frame.core :as rf]))

;; Basic subscriptions
(rf/reg-sub
 :loading?
 (fn [db _]
   (:loading? db)))

(rf/reg-sub
 :categories
 (fn [db _]
   (:categories db)))

(rf/reg-sub
 :channels
 (fn [db _]
   (:channels db)))

;; Message form subscriptions
(rf/reg-sub
 :message-form
 (fn [db _]
   (:message-form db)))

(rf/reg-sub
 :form-field
 (fn [_ [_ field]]
   (rf/subscribe [:message-form]))
 (fn [form [_ field]]
   (get form field)))

;; Notification logs subscriptions
(rf/reg-sub
 :notification-logs
 (fn [db _]
   (:notification-logs db)))

(rf/reg-sub
 :notification-logs-content
 :<- [:notification-logs]
 (fn [logs _]
   (:content logs)))

(rf/reg-sub
 :notification-logs-loading?
 :<- [:notification-logs]
 (fn [logs _]
   (:loading? logs)))

(rf/reg-sub
 :notification-logs-page-info
 :<- [:notification-logs]
 (fn [logs _]
   (select-keys logs [:number :totalPages :totalElements])))

;; Toast subscriptions
(rf/reg-sub
 :toast
 (fn [db _]
   (:toast db)))