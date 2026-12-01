/*   Type Alias ជាមួយ String   */
type Username = string;

let user1: Username = 'sok';
let user2: Username = 'san';


/*   Type Alias ជាមួយ Number   */
type Age = number;

let myAge: Age = 20;
let fatherAge: Age = 50;


/*   Type Alias ជាមួយ Boolean   */
type Status = boolean;

let isLogin: Status = true;
let isAdmin: Status = false;

/*   Type Alias ជាមួយ Object   */
type User = {
    id: number;
    name: string;
    email: string;
};

let user: User = {
    id: 1,
    name: "John",
    email: "john@gmail.com"
};

console.log(user);

/*   Type Alias ជាមួយ Array   */
type StudentNames = string[];

let names: StudentNames = [
    "Sok",
    "Dara",
    "Kanha"
];
console.log(names);
