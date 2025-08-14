function  onlyCharacter( str ) {
          // You have to write your code here
        
          if (typeof str !== "string" ) {
        return "Invalid";     
        }
          str = str.split(' ').join("").toLocaleUpperCase(); 
        
        return str
    
}
onlyCharacter(true ); // should return "hello world"
console.log(onlyCharacter(true )); // should return "hello world"