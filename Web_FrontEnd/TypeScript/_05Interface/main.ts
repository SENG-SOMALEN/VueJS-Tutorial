interface User {
    // Properties
    readonly id: number; // can not change value
    name: string;
    email: string;
    phone?: number; // nullable ( ? )

    // Method
    display(): void;
}

/* ===================================== */
const Teacher: User = {
    id: 101,
    name: "teacher",
    email: "teacher@gmail.com",
    phone: 3444323,

    display() {
        console.log(`I'm is ${name}`);
    }
}
Teacher.display();
console.log(Teacher);

/* ===================================== */
const Student: User = {
    id: 101,
    name: "student",
    email: "student@gmail.com",

    display() {
        console.log(`I'm is ${name}`);
    }
}
console.log(Student);



/*

⭐ Why use Interface?

✅ បើគ្មាន Interface ពេល Object ច្រើន អ្នកត្រូវសរសេរ Structure ដដែលៗ។

const user1 = {
    name: "John",
    age: 20
};

const user2 = {
    name: "David",
    age: 30
};

const user3 = {
    name: "Alice",
    age: 25
};

*/

