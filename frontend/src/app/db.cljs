(ns app.db)

(def default-db
  {:loading? false
   :message-form {:category nil
                  :body ""}
   :categories []
   :channels []
   :notification-logs {:content []
                      :current-page 0
                      :total-pages 0
                      :total-elements 0
                      :loading? false}
   :toast {:show? false
           :message ""
           :type :success}})  ; :success or :error