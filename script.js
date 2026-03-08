//Elements Selecting
const title =document.querySelector("#title-name");
const author = document.querySelector("#author-name");
const genre = document.querySelector("#genre-name");
const submit = document.querySelector(".btn");
const list = document.querySelector("#book-list");

let bookCount=0;

//Created updateNumbers
function updateNumbers() {
  const rows = list.querySelectorAll('tr');
  rows.forEach(function(row, index) {
    row.querySelector('td').innerText = index + 1;
  });
}

//Created Toast
function showToast(bookTitle) {
  document.getElementById('completion-toast')?.remove();

  const toast = document.createElement('div');
  toast.id = 'completion-toast';
  toast.textContent = ` Finished "${bookTitle}"!`;
  toast.classList.add('completion-toast');

  document.body.appendChild(toast);
  setTimeout(() => toast.classList.add('hide'), 2600);
  setTimeout(() => toast.remove(), 3000);
}

submit.addEventListener('click', function(e) {
e.preventDefault();

// Clear previous warnings first
  title.classList.remove('warning');
  author.classList.remove('warning');
  genre.classList.remove('warning');

  let hasError = false;

  // Check each field individually
  if (title.value == '') {
    title.classList.add('warning');
    title.setAttribute("placeholder", "Write a Title name");
    hasError = true;
  }

  if (author.value == '') {
    author.classList.add('warning');
    author.setAttribute("placeholder", "Write an Author name");
    hasError = true;
  }

  if (genre.value == '') {
    genre.classList.add('warning');
    genre.setAttribute("placeholder", "Write a Genre name");
    hasError = true;
  }

  if (hasError) return;

bookCount++;

    //Row created
    const newRow=document.createElement('tr');
    list.appendChild(newRow);

    //New # coulmn 
    const newNumberColumn=document.createElement('td');
    newNumberColumn.innerText=bookCount;
    newRow.appendChild(newNumberColumn);

    //New title column
    const newTitleColumn = document.createElement('td');
    newRow.appendChild(newTitleColumn);
    newTitleColumn.innerText =title.value;

    //New auhtor column
    const newAuthorColumn = document.createElement('td');
    newRow.appendChild(newAuthorColumn);
    newAuthorColumn.innerText =author.value;

     //New genre column
    const newGenreColumn = document.createElement('td');
    newRow.appendChild(newGenreColumn);
    newGenreColumn.innerText =genre.value;

    //New status column
    const statusCell = document.createElement('td');
    const statusSelect = document.createElement('select');
    statusSelect.classList.add('form-select', 'form-select-sm');

    //Shows the options of Status
    const option= ['Status', 'Reading', 'Completed'];
    option.forEach(function(optionText) {
    const option = document.createElement('option');
    option.value = optionText;
    option.innerText = optionText;
    statusSelect.appendChild(option)
    });

    //When status is changed to completed it runs the toast
    statusSelect.addEventListener('change', function () {
    if (this.value === 'Completed') {
    showToast(newTitleColumn.innerText);
    }
    });
    
  statusCell.appendChild(statusSelect);
  newRow.appendChild(statusCell);

    //New Rating column
    const ratingCell = document.createElement('td');
    const ratingSelect = document.createElement('select');
    ratingSelect.classList.add('form-select', 'form-select-sm');

    //Shows the rating 1-5
    const options = ['1 - Did not Enjoy', '2', '3 - Average ', '4' ,'5 - Enjoyed alot'];
    options.forEach(function(optionText) {
    const option = document.createElement('option');
    option.value = optionText;
    option.innerText = optionText;
    ratingSelect.appendChild(option);
  });

  ratingCell.appendChild(ratingSelect);
  newRow.appendChild(ratingCell);





  //Created Delete Column
    const deleteCell = document.createElement('td');
    const deleteBtn = document.createElement('button');
    deleteBtn.innerText = 'Remove';
    deleteBtn.classList.add('btn', 'btn-danger', 'btn-sm');
    deleteBtn.addEventListener('click', function() {
    newRow.remove();
    updateNumbers();
  });
  deleteCell.appendChild(deleteBtn);
  newRow.appendChild(deleteCell);

//Updates numbers
    updateNumbers();
//Created a feeback once the user added a book
const feedback = document.createElement('div');
feedback.classList.add('alert', 'alert-success', 'mt-2');
feedback.innerText = '✅ Book added!';
document.querySelector('.container').insertBefore(feedback, document.querySelector('table'));
setTimeout(() => feedback.remove(), 2000);

title.value='';
author.value='';
genre.value='';


});
