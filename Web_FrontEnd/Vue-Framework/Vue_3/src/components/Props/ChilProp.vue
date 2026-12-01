<template>
    <div>
        <h1>This is Child Props Component</h1>
        <p>Lorem ipsum dolor sit.. ID {{ id }} - Name {{ name }} - Age {{ age }}</p>
    </div>
</template>

<script setup>

    // @option 1 (use only template)

    // defineProps({
    //     id : Number,
    //     name: String,
    //     age: Number
    // });



    // @option 2 (use template and script)

    // const props = defineProps({id: Number, name: String, age: Number});
    // console.log(props.id);



    // @option 3 (destructuring props)

    const {id, name, age} = defineProps({id: String, name: String, age: String});
    console.log(id);
    console.log(name);
    console.log(age);
    
    
    
</script>

<style>

</style>