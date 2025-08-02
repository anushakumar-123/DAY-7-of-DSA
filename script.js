
//1. Insert New Delivery Order      
let newOrderId={OrderId:3, deliveryTime:"12:15"}
let orders=[
{orderId: 1, deliveryTime: "12:00" },
 {orderId: 2, deliveryTime: "12:30" },
]
for(let i=0; i<orders.length; i++){
  let time= orders[i].deliveryTime;
  if (newOrderId.deliveryTime<time){
    orders.splice(i, 0, newOrderId);
    break;
  }
}
console.log(orders);


//2. Remove Inactive Users 
const users = [
  { username: "ali", isActive: true },
  { username: "sara", isActive: false },
  { username: "john", isActive: true }
];
const activeUser = users.filter(user => user.isActive);
console.log(activeUser);


 //3. Movie Pair Watch Time 
let movieDurations = [90, 85, 75, 60, 120, 150, 125];
let targetTime = 250;

function findMoviePair(movieDurations, targetTime) {

    movieDurations.sort((a, b) => a - b);
    let left = 0;
    let right = movieDurations.length - 1;

    while (left < right) {
        let sum = movieDurations[left] + movieDurations[right];
        if (sum === targetTime) {
            result = [movieDurations[left], movieDurations[right]];
            break;
        } else if (sum < targetTime) {
            left++;
        } else {
            right--;
        }
    }
    return null;
}

console.log("moviePair:", findMoviePair(movieDurations, targetTime));