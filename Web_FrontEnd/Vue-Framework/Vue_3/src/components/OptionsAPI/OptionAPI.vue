<template>
    <div>
        <h1>Options APi</h1>
        <h2>Name: {{ name }}</h2>
        <h3>counter: {{ counter }}</h3>
        <h3>doubleCounter: {{ doublecount }}</h3>

        <button @click="increase">increame +</button>
        <button @click="decrease">decreame -</button>
        <button @click="restart">restart</button>
    </div>
</template>

<script>
    export default {
        // state store in data
        data(){
            return {
                counter: 0,
                name: "Seng Somalen"
            }
        },
        // function inside methods
        methods: {
            increase() {
                this.counter++
            },
            decrease(){
                this.counter--
            },
            restart() {
                this.counter = 0
            }
        },
        computed:{
            doublecount(){
                return this.counter * 2;
            }
        },
        watch:{
            counter(newValue, oldValue){
                console.log(`${newValue} to ${oldValue}`);
                
            }
        },
        created(){
            alert("component is rander.")
        }
    }
</script>

<style scoped>
    button {
        margin-left: 5px;
        cursor: pointer;
        background: rgb(126, 236, 126);
    }
</style>