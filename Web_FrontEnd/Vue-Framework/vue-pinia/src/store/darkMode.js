import { defineStore } from "pinia";

export const darkMode = defineStore("darkMode", {
    state: ()=> ({
        dark: false,
    }),
    actions: {
        toggleMode(){
            this.dark = !this.dark
        }
    }
});