const userInput = document.getElementById('inputBox');
const listText = document.getElementById('list');
let listArr = [];
userInput.addEventListener('keydown', function(event) {
if (event.key === 'Enter') {
        // Get the value from the input field
        const value = userInput.value;
        if(value != ""){
            listArr.push(value);
            
        // Display the value in the output area
            listText.textContent = listArr;
        
        // Clear the input field after entry
            userInput.value = '';

        
        }
        
        
        
    }

});
function clearArray(){
    listArr = [];
    listText.textContent = listArr;
    result.textContent = ''
}

function randomizeListItem(){
    randomIndex = Math.floor(Math.random() * listArr.length);
    result = document.getElementById('result');
    result.textContent = listArr[randomIndex];
}
