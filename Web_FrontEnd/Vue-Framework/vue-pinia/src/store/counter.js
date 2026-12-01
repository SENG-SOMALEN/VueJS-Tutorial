import { defineStore } from "pinia";

export const userCount = defineStore("Count", {
    //  1. State: ជាកន្លែងរក្សាទុកទិន្នន័យ (ដូចជា data ក្នុង component)។
    state: ()=> ({
        count: 0,
        name: "User"
    }),

    // 2. Getters: ជាកន្លែងគណនាទិន្នន័យចេញពី State (ដូចជា computed properties)។
    // getters: {
    //     doubleCount: (state) => state.count * 2,
    // },

    // ៣. Actions: ជាកន្លែងសម្រាប់ផ្លាស់ប្តូរទិន្នន័យ ឬហៅ API (ដូចជា methods)។
    actions: {
        increame() {
            this.count++;
        },

        decreame() {
            this.count--;
        },

        reset(){
            this.count = 0;
        }
    }
})