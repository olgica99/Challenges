// exercise 1
const Books = [
    {
        title: 'Game of Thrones',
        author: 'George R.R.Martin',
        maxPages: '850',
        onPage: '420'

    },
    {
        title: 'Shadow and Bone',
        author: 'Leigh Bardugo',
        maxPages: '700',
        onPage: '700'

    },
    {
        title: 'Six of Crows',
        author: 'Leigh Bardugo',
        maxPages: '674',
        onPage: '300'

    },
    {
        title: 'The Cruel Prince',
        author: 'Holly Black',
        maxPages: '890',
        onPage: '865'

    },
    {
        title: 'The Queen of Nothing',
        author: 'Holly Black',
        maxPages: '674',
        onPage: '314'

    }
]

const col = document.querySelector('.col');
      unorderedList = document.createElement('ul');
      newUnorderedList = document.createElement('ul');

// exercise 2-3
Books.forEach((book) => {

    const list = document.createElement('li');
    list.innerText = `${book.title} by ${book.author}`;

    const newList = document.createElement('li');

    if(book.maxPages === book.onPage){

      newList.innerText = `You already read "${book.title}" by ${book.author}`;
      newList.setAttribute('class', 'text-success');


    }else {

      newList.innerText = `You still need to read ${book.title}" by ${book.author}`;
      newList.setAttribute('class', 'text-danger');

    }
    
    unorderedList.appendChild(list);
    newUnorderedList.appendChild(newList);

});
col.appendChild(unorderedList);
col.appendChild(newUnorderedList);

// exercise 4
// table-head
const table = document.createElement('table');
      tableHeadRow = document.createElement('thead');
      tableBody = document.createElement('tbody');
      tableTitle = document.createElement('th');
      tableAuthor = document.createElement('th');
      tableMaxPages = document.createElement('th');
      tableOnPage = document.createElement('th');
      tableProgress = document.createElement('th');

table.setAttribute('class', 'table text-center');
tableTitle.innerText = "Title";
tableAuthor.innerText = "Author";
tableMaxPages.innerText = "Max Pages";
tableOnPage.innerText = "On Pages";
tableProgress.innerText = "Progress";


col.appendChild(table);      
table.appendChild(tableHeadRow);
tableHeadRow.append(tableTitle, tableAuthor, tableMaxPages, tableOnPage, tableProgress);

// table-body
Books.forEach((book) => {

    tableRow = document.createElement('tr');
    bodyTitle = document.createElement('td');
    bodyAuthor = document.createElement('td');
    bodyMaxPages = document.createElement('td');
    bodyOnPages = document.createElement('td');
    
    bodyTitle.innerText = book.title;
    bodyAuthor.innerText = book.author;
    bodyMaxPages.innerText = book.maxPages;
    bodyOnPages.innerText = book.onPage;
    
    bodyProgress = document.createElement('td');
    progressDiv = document.createElement('div');
    bodyProgress.setAttribute('class', 'progress-bar-container');
    progressDiv.setAttribute('class', 'progress-bar');

    let progressBarP = Math.floor((`${book.onPage}`/`${book.maxPages}`) * 100) + '%';
    progressDiv.innerText = progressBarP;  
    progressDiv.style.width = progressBarP;


    table.appendChild(tableBody);
    tableBody.appendChild(tableRow);
    tableRow.append(bodyTitle, bodyAuthor, bodyMaxPages, bodyOnPages, bodyProgress);
    bodyProgress.appendChild(progressDiv);
})

// exercise 5

const header = document.createElement('h4');
header.innerText = 'Add a book to the list:';


const form = document.createElement('form');
      inputTitle = document.createElement('input')
      inputAuthor = document.createElement('input');
      inputMaxPages = document.createElement('input');
      inputOnPages = document.createElement('input');
      addBookButton = document.createElement('button');

 
 inputTitle.placeholder = 'Book Title';
 inputAuthor.placeholder = 'Book Author';
 inputMaxPages.placeholder = 'Book Max Pages';
 inputOnPages.placeholder = 'Current page On...';
 addBookButton.innerText = 'Add to List';


inputTitle.setAttribute('class', 'form-control-sm mr-4');
inputAuthor.setAttribute('class', 'form-control-sm mr-4');
inputMaxPages.setAttribute('class', 'form-control-sm mr-4');
inputOnPages.setAttribute('class', 'form-control-sm mr-4');
addBookButton.setAttribute('class', 'btn btn-dark btn-sm');


addBookButton.addEventListener('click', function addBook(e) {
    e.preventDefault();

    let addTableRow = document.createElement('tr');
        addBodyTitle = document.createElement('td');
        addBodyAuthor = document.createElement('td');
        addBodyMaxPages = document.createElement('td');
        addBodyOnPages = document.createElement('td');
    
    let maxPages = inputMaxPages.value;
        onPage = inputOnPages.value;

    addBodyTitle.innerText = inputTitle.value;
    addBodyAuthor.innerText = inputAuthor.value;
    addBodyMaxPages.innerText = maxPages;
    addBodyOnPages.innerText = onPage;
    
    addBodyProgress = document.createElement('td');
    addProgressDiv = document.createElement('div');
    addBodyProgress.setAttribute('class', 'progress-bar-container');
    addProgressDiv.setAttribute('class', 'progress-bar');

    let addProgressBarP = Math.floor((`${onPage}`/`${maxPages}`) * 100) + '%';
    addProgressDiv.innerText = addProgressBarP;  
    addProgressDiv.style.width = addProgressBarP;

    tableBody.appendChild(addTableRow);
    addTableRow.append(addBodyTitle, addBodyAuthor, addBodyMaxPages, addBodyOnPages, addBodyProgress);
    addBodyProgress.appendChild(addProgressDiv);


    const newBook = {
        title: inputTitle.value,
        author: inputAuthor.value,
        maxPages: inputMaxPages.value,
        onPage: inputOnPages.value
    }

    Books.push(newBook);
    form.reset();
});

col.append(header, form);
form.append(inputTitle, inputAuthor, inputMaxPages, inputOnPages, addBookButton);


