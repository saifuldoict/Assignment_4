function totalFine( fare ) {
          
    const fineRate = 0.2; // 20% of the fare
    const fine =fare + (fare * fineRate)+30;
    
if (typeof fare !== "number" ||  fare <= 0  ) {
        return "Invalid";     
}
    return fine;
}




