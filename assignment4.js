function totalFine( fare ) {
          
    const fineRate = 0.2; // 20% of the fare
    const fine =fare + (fare * fineRate)+30;
    
if (typeof fare !== "number" ||  fare <= 0 ) {
        return "Invalid";     
}
    return fine;
}


function  onlyCharacter( str ) {
          // You have to write your code here
        
          if (typeof str !== "string" ) {
        return "Invalid";     
        }
          str = str.split(' ').join("").toLocaleUpperCase(); 
        
        return str
    
}


function bestTeam(player1, player2) {
    // You have to write your code here

    if (typeof player1 !== 'object' || typeof player2 !== 'object') {
        return "Invalid";
    }

    let player1Score = player1.foul + player1.cardY + player1.cardR;
    let player2Score = player2.foul + player2.cardY + player2.cardR;

    if (player1Score < player2Score) {
        return player1.name;
    } else if (player2Score < player2Score) {
        return player2.name;
    } else {
        return "Tie";
    }
}

function  isSame(arr1 , arr2 ) {
          // You have to write your code here
    if (!Array.isArray(arr1) || !Array.isArray(arr2)) {
        return "Invalid";       
    }
   
    if (arr1.length !== arr2.length) {
        return false;
    }
    for (let i = 0; i < arr1.length; i++) {
        if (arr1[i] !== arr2[i]) {
            return false;
        }
    }
    return true;
}


function  resultReport( marks ) {
          // You have to write your code here
          if(!Array.isArray(marks)){
                return "Invalid";
          }

            let totalMarks = 0;
            let passMarks = 0;
            let failMarks = 0;

            for(let mark of marks) {
                if (typeof mark !== 'number' ) {
                    return "Invalid";
                }
                totalMarks += mark;
                if (mark >= 40) {
                    passMarks++;
                } else {
                    failMarks++;
                }
                
            }
            
            let averageMarks = totalMarks / marks.length;
            let finalScore = Math.round(averageMarks);

          if (marks.length== [] ) {
                finalScore = 0;}

            return {
                
                finalScore: finalScore,
                pass: passMarks,
                fail: failMarks
            };
                
}