import {defineStore} from "pinia";

export const useFeedbackStore = defineStore("feedback", {
    state: () => ({
        loading: false,
    }),
    actions: {
        showLoader() {
            this.loading = true;
        },
        hideLoader() {
            this.loading = false;
        },
    },
});