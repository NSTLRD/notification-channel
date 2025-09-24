(ns app.core
  (:require [reagent.dom :as rdom]
            [re-frame.core :as rf]
            [app.events]
            [app.subs]
            [app.views :as views]))

(defn ^:dev/after-load mount-root []
  (rf/clear-subscription-cache!)
  (let [root-el (.getElementById js/document "app")]
    (rdom/render [views/main-panel] root-el)))

(defn init []
  (rf/dispatch-sync [:initialize-db])
  (rf/dispatch [:fetch-categories])
  (rf/dispatch [:fetch-channels])
  (mount-root))