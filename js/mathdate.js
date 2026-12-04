//math functions for date calculations
function getDaysBetweenDates(date1, date2) {
    const oneDay = 1000 * 60 * 60 * 24; // milliseconds in one day
    const diffTime = Math.abs(date2 - date1); // calculate the difference in milliseconds
    return Math.floor(diffTime / oneDay);// convert milliseconds to days
}

const date1 = new Date('2023-01-01');
const date2 = new Date('2023-01-15');
const daysBetween = getDaysBetweenDates(date1, date2);
console.log(`Days between ${date1.toDateString()} and ${date2.toDateString()}: ${daysBetween}`);



// //date functions
//  function addDaysToDate(date, days) {
//     const result = new Date(date);
//     result.setDate(result.getDate() + days);
//     return result;
// }

// const initialDate = new Date('2023-01-01');
// const newDate = addDaysToDate(initialDate, 10);
// console.log(`Adding 10 days to ${initialDate.toDateString()} results in: ${newDate.toDateString()}`);




//console.log(`Current date: ${new Date().toDateString()}`);