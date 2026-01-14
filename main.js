
function RollDice(){

    const NumOfDice = document.getElementById("NumOfDice").value;
    const DiceResult = document.getElementById("DiceResult");
    const DiceImages = document.getElementById("DiceImages");
    const values = [];
    const Images = [];

   for(let i = 0;i < NumOfDice;i ++){
       const value = Math.floor(Math.random() * 6) + 1; 
       values.push(value);
       Images.push(`<img src="images/${value}.png">`)
   }
    DiceResult.textContent = `Dice: ${values.join(', ')}`;
    DiceImages.innerHTML = Images.join(' ');
}
