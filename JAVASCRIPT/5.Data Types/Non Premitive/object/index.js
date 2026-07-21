//literral
let emp={
    eName:"Nabi",
    eId:55,
    ePlace:{
        eCity:"Banglore",
    }
}

emp.eSalary=5000
emp.ePlace.ePincode=560068
console.log(emp)
console.table(emp);
console.log(emp.eName);//Destructuring -Extractiing vale from an object
console.log(emp["eName"]);//Bracket Notation

//new keyword
let stud=new Object()
stud.sName="Nabi"
stud.sId=101
stud.sMarks=85
console.log(stud);

//constructor function
function movie(mName,mdirector,mReleaseYear) {
    this.mName=mName
    this.mdirector=mdirector
    this.mReleaseYear=mReleaseYear
}
let m1=new movie('KGF','Prashant Neel',2018)
let m2=new movie('RRR','Rajamouli',2022)
console.log(m1);
console.log(m2);






