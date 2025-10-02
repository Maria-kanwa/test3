//without function
// let n = [1,2,3,4,5,6]
//     let sum = 0 ;

//     for(let i = 0 ; i<= n.length;i++){
//        if (n[i] % 2==0 ){
//         sum = sum + n[i]//n[i] means array ka hr element
//        }
    
        
//     }

    

//  document.write(sum)

//with function

// function sumEvenNumbers(numbers){
//         let sum = 0 ;

//     for(let i = 0 ; i< numbers.length;i++){
//        if (numbers[i] % 2==0 ){
//         sum = sum + numbers[i]
//        }
     
    
        
//     }
//       return sum;
// }
// document.write(sumEvenNumbers([1,2,3,4,5,6]))
//withiut function


// let array2 = [ 2,3,4,5,676]
// let max = 0;
// for(i = 0 ; i< array2.length;i++){
//     if (array2[i]>max){
//         max = array2[i];
//     }
    
// }
// document.write(max)
//with function

// function maxNumber(number){
//     let max = 0;
//     for(let i = 0 ; i< number.length;i++){
//         if (number[i] > max) {
//             max =number[i]
//         }
//     }
//     return max;
// }
// document.write(maxNumber([2,4,5,6,7]))

//********************************************* */
function reverseArray(number){
    let reverse = [];
    let j = 0
    for(let i = number.length -1; i>=0;i--){
         reverse[j] = number[i] ;
         j++;
    }
    return reverse;
}
document.write(reverseArray([2,4,5,6,7]))