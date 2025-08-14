function  bestTeam( player1, player2 ) {
          // You have to write your code here
            if (typeof player1 !== "object" || typeof player2 !== "object") {
            return "Invalid";
          }
           player1 = player1.foul + player1.cardY + player1.cardR;
            player2 = player2.foul + player2.cardY + player2.cardR;


            if (player1 < player2) {
                return player1.name;
            }else if (player1 > player2) {
                return player2.name;
            }
            else {
                return  "Tie";
            }

}

// let firstTeam = {  name: "Brazil", foul: 5, cardY: 1, cardR: 0 };
// let secondTeam = { name: "Argentina", foul: 7, cardY: 0, cardR: 0 };
bestTeam({ name: "Brazil", foul: 5, cardY: 1, cardR: 0 },
{ name: "Argentina", foul: 7, cardY: 0, cardR: 0 });


console.log(bestTeam({ name: "Brazil", foul: 5, cardY: 1, cardR: 0 },
{ name: "Argentina", foul: 7, cardY: 0, cardR: 0 })); 