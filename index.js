// a) let / var and block scope
if (true) {
  let x = 10;
  var y = 20;
}
console.log(y);
console.log(x);


// b) Safe access with optional chaining
const profile = {
  user: {
    details: {
      email: "test@mail.com"
    }
  }
};

console.log(profile?.user?.details?.email); 
console.log(profile?.user?.details?.phone); 


// c) Example where optional chaining prevents runtime error
const company = {
  name: "TechCorp",
};

console.log(company?.address?.city);
console.log(company.address.city);
