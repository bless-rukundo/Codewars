function wordCount(s) {
    let count = 0;
    const excluded = ["a", "the", "on", "at", "of", "upon", "in", "as"];
    if(s.length>0){
    let result = s.replace(/[^a-zA-Z]/g, " ").split(' ');
    
    for(let i=0; i<result.length; i++){
       if(result[i] !==""){
         if(!excluded.includes(result[i].toLowerCase())){
        count+=1
       }
    }}
    return count;
    }
    return 0;
}
console.log(wordCount("abc123abc123abc"))