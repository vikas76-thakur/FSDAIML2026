console.log("Hello vikas singh rathore");
// var a = 89;
// console.log("a="+a);
// var a = 78;
// if(a>30){
//     let a = 100;
//     console.log("a inside the block ="+a);
// }
// console.log("a outside the block="+a);
// const sum = Function(a,b){
//     return a+b;
// }
// const data = sum(20,20){
//     console.log("Result ="+data);
// }
// Arrow function
// const msg = (mymsg)=>{
//     console.log("hiii"+mymsg)
// }
// msg("Welcome to fsd");
// const mysqrt=(val)=>{
//     return Math.sqrt(val);
// }
// const result = mysqrt(20)
// console.log("Result = "+result)
// IIFE
// (()=>{console.log("Hiii.....IIFE")})()
// function sum(a,b){
//     return (a+b);
// }
// const result = sum(25,34);
// console.log("sum  = "+result);
// function sumWithMsg(clbk,msg){
//     const result = clbk(20,40);
//     console.log(msg+":"+result);
// }
// SumWithMsg(SumWithMsg,"hey i am using calculation with js");
// function login(msg,error){
//     if(error){
//         console.log("Error is"+error);
//     }
//     else{
//         console.log("Welcome"+msg);
//     }
// }
// function loginVerification(username,password,clbk){
//     if(username=="ptomer"&& password=="1234556"){
//         clbk("Success",null);
//     }
//     else{
//         clbk(null,"Username or password is incorrect");
//     }
// }
// loginVerification("ptomer40","1234556",login);
const employee={
    empId:2,
    name:"Ram",
    designation:"java Developer",
    techstack : [{ 
        plang:"Java",
        server:"apache Tomcat",
        database : "mysql",
        database2:"mongodb",
    },
    { 
        plang:"python",
        server:'Django',
        database : "mysql",
        database2:"mongodb"
    },
    { 
        plang:"React",
        server:'Node Server',
        database : "mysql",
        database2:"mongodb"
    }]
}
