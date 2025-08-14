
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

let marks = [];
;
resultReport(marks);
console.log(resultReport(marks)); // Should return the total marks