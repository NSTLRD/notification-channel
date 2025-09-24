(ns app.views
  (:require [re-frame.core :as rf]
            [reagent.core :as r]))

(defn toast-component []
  (let [toast @(rf/subscribe [:toast])]
    (when (:show? toast)
      [:div {:id "toast"
             :class (str "toast " (name (:type toast)) " show")}
       (:message toast)])))

(defn message-form []
  (let [categories @(rf/subscribe [:categories])
        selected-category @(rf/subscribe [:form-field :category])
        message-body @(rf/subscribe [:form-field :body])
        loading? @(rf/subscribe [:loading?])]
    [:div.section
     [:h2 "Send Notification"]
     [:div.form-group
      [:label "Category"]
      [:select {:value (or selected-category "")
                :on-change #(rf/dispatch [:update-form-field :category (-> % .-target .-value)])}
       [:option {:value ""} "Select a category..."]
       (for [category categories]
         ^{:key category}
         [:option {:value category} category])]]
     
     [:div.form-group
      [:label "Message"]
      [:textarea {:value message-body
                  :placeholder "Enter your notification message (max 1000 characters)"
                  :max-length 1000
                  :on-change #(rf/dispatch [:update-form-field :body (-> % .-target .-value)])}]]
     
     [:div.form-group
      [:button {:on-click #(rf/dispatch [:submit-message])
                :disabled loading?}
       (if loading? "Sending..." "Send Notification")]]]))

(defn format-date [date-str]
  (when date-str
    (-> (js/Date. date-str)
        (.toLocaleString))))

(defn status-badge [status]
  [:span {:class (str "status status-" (clojure.string/lower-case status))}
   status])

(defn notification-logs []
  (let [logs @(rf/subscribe [:notification-logs-content])
        loading? @(rf/subscribe [:notification-logs-loading?])
        page-info @(rf/subscribe [:notification-logs-page-info])
        current-page (or (:number page-info) 0)
        total-pages (or (:totalPages page-info) 0)]
    [:div.section
     [:div {:style {:display "flex" :justify-content "space-between" :align-items "center"}}
      [:h2 "Notification Logs"]
      [:button {:on-click #(rf/dispatch [:fetch-notification-logs current-page])}
       "Refresh"]]
     
     (if loading?
       [:div "Loading logs..."]
       
       (if (empty? logs)
         [:div "No notification logs found."]
         
         [:<>
          [:div.table-container
           [:table
            [:thead
             [:tr
              [:th "Time"]
              [:th "User ID"]
              [:th "Channel"]
              [:th "Status"]
              [:th "Attempts"]
              [:th "Latency (ms)"]
              [:th "Error"]]]
            [:tbody
             (for [log logs]
               ^{:key (:id log)}
               [:tr
                [:td (format-date (:createdAt log))]
                [:td (str (subs (str (:userId log)) 0 8) "...")]
                [:td (:channel log)]
                [:td [status-badge (:status log)]]
                [:td (:attempts log)]
                [:td (:latencyMs log)]
                [:td {:style {:max-width "200px" :word-wrap "break-word"}}
                 (or (:error log) "-")]])]]]
          
          [:div.pagination
           [:button {:on-click #(rf/dispatch [:fetch-notification-logs (dec current-page)])
                     :disabled (or loading? (= current-page 0))}
            "Previous"]
           [:span (str "Page " (inc current-page) " of " total-pages)]
           [:button {:on-click #(rf/dispatch [:fetch-notification-logs (inc current-page)])
                     :disabled (or loading? (>= current-page (dec total-pages)))}
            "Next"]]]))]))

(defn main-panel []
  (r/create-class
   {:component-did-mount
    (fn []
      (rf/dispatch [:fetch-notification-logs 0]))
    
    :reagent-render
    (fn []
      [:div.container
       [toast-component]
       [:div.header
        [:h1 "Notification System"]
        [:p "Send notifications by categories and view delivery logs"]]
       
       [message-form]
       [notification-logs]])}))