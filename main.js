let votedName = prompt('Enter a Name').toLowerCase();
let nameArray = [['Antonio', true, 5], ['Marija', false], ['Darko', true, 3], ['Ana', false], ['Elena', true, 4], ['Ivan', true, 6], ['Krste',  false]];

function findName(input) {
   let table = document.createElement('table');
   table.classList ='table-bordered m-4 w-50 text-center'
   let tableBody = document.createElement('tbody');
   let tableRow = document.createElement('tr');
    for(let i = 0; i < nameArray.length; i++) {
        let lowerCase = nameArray[i][0].toLowerCase();

        if (input === lowerCase && nameArray[i][1] === true) {
            let tableDataOne = document.createElement('td');
            tableDataOne.innerText = nameArray[i][0];
            tableDataOne.classList = 'col-4';

            let tableDataTwo = document.createElement('td');
            tableDataTwo.innerText = 'Voted!';
            tableDataTwo.classList = 'col-4';

            let tableDataThree = document.createElement('td');
            tableDataThree.innerText = nameArray[i][2];
            tableDataThree.classList = 'col-4';
            
            tableRow.appendChild(tableDataOne);
            tableRow.appendChild(tableDataTwo);
            tableRow.appendChild(tableDataThree);

        }else if(input === lowerCase && nameArray[i][1] === false){
            let tableDataOne = document.createElement('td');
            tableDataOne.innerText = nameArray[i][0];
            tableDataOne.classList = 'col-6';

            let tableDataTwo = document.createElement('td');
            tableDataTwo.innerText = 'Didn\'t vote!';
            tableDataTwo.classList = 'col-6';

            tableRow.appendChild(tableDataOne);
            tableRow.appendChild(tableDataTwo);
        }
    }
    document.body.appendChild(table);
    table.appendChild(tableBody);
    tableBody.appendChild(tableRow);
}
findName(votedName);
