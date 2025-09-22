//  chapter 31 to 34
// question 1
// document.write(new Date());

// question :2
// let monthNames = ["January","February","March","April","May","June","July","August","September","October","November","December"];
// let now = new Date();
// alert("Current Month: " + monthNames[now.getMonth()]);

// question :3
// let dayNames = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
// alert("Today is " + dayNames[now.getDay()]);

// question:4
// if(now.getDay() === 0 || now.getDay() === 6){
//     alert("It's Fun day");}

// question:5
// if(now.getDate() < 16){
//     document.write("First fifteen days of the month");
// } else {
//     document.write("Last days of the month");
// }

// question:6
// let currentDate = new Date();
// let msSince = currentDate.getTime();
// let minutes = msSince / (1000 * 60);
// document.write("Minutes since Jan 1, 1970: " + minutes);

// question:7

// if(now.getHours() < 12){
//     alert("It's AM");
// } else {
//     alert("It's PM");
// }

// question:8
// let laterDate = new Date(2020, 11, 31);
// document.write("Later Date: " + laterDate);

// // QUESTION:9
// let ramadan = new Date("June 18, 2015");
// let today = new Date();
// let diff = today - ramadan;
// let daysPast = Math.floor(diff / (1000 * 60 * 60 * 24));
// alert(daysPast + " days have passed since 1st Ramadan, 2015");