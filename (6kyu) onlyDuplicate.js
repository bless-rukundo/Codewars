function onlyDuplicates(str) {
  const arr = str.split('');

  let count = arr.reduce((acc,current)=>{
     acc[current] = (acc[current] || 0)+1;
     return acc;
  }, {})
  
 let result = arr.filter((item)=>count[item] > 1)
  return result.join('');
}

console.log(onlyDuplicates('abccdefee'))