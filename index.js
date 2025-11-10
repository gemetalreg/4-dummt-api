import fetch from 'node-fetch';
var BloodGroupString;
(function (BloodGroupString) {
    BloodGroupString["OPositive"] = "O+";
    BloodGroupString["ONegative"] = "O-";
    BloodGroupString["APositive"] = "A+";
    BloodGroupString["ANegative"] = "A-";
    BloodGroupString["BPositive"] = "B+";
    BloodGroupString["BNegative"] = "B-";
    BloodGroupString["ABPositive"] = "AB+";
    BloodGroupString["ABNegative"] = "AB-";
})(BloodGroupString || (BloodGroupString = {}));
var GenderString;
(function (GenderString) {
    GenderString["MALE"] = "male";
    GenderString["FEMALE"] = "female";
})(GenderString || (GenderString = {}));
async function performOperation() {
    try {
        const response = await fetch('https://dummyjson.com/users');
        const data = await response.json();
        console.log(data);
    }
    catch (error) {
        if (error instanceof Error) {
            console.error('An error occurred:', error.message);
        }
        else {
            console.error('An unexpected error occurred:', error);
        }
    }
}
performOperation();
//# sourceMappingURL=index.js.map