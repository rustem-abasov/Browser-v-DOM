// Element secmek

// const title = document.getElementById('main-title');
// console.log(title);

// const primaryBtn = document.querySelector('.btn-primary');
// console.log(primaryBtn);

// const allItems = document.querySelectorAll('.item');
// console.log(allItems);

// Metn deyismek

// const title = document.querySelector('#title');

// title.textContent = 'Salam Dunya!';

// console.log(title.textContent);

// let info = document.querySelector('#info');
// info.innerHTML = 'bu Yeni informasiyadir <span style="color: red;">Bu qirmizi yazidir</span>';
// console.log(info.innerHTML);


// Style deyismek

// let userBox = document.getElementsByClassName('box') [0];
// userBox.style.backgroundColor = 'lightblue';
// userBox.style.width = '500px';
// userBox.style.height = '200px';
// userBox.style.margin = '20px auto ';
// userBox.style.borderRadius = '10px';
// userBox.style.border = '2px solid black';

// Class elave etmek ve silmek

// const card = document.getElementsByClassName('card') [0];

// card.classList.add('active');
// card.classList.remove('active');
// card.classList.toggle('hidden');


// Eventler addEventListener

// const btn = document.querySelector('.btn');

// const content = document.querySelector('.content');

// btn.addEventListener('click', function() {
//     // content.style.backgroundColor = 'yellow';
//     // content.style.fontSize = '20px';
//     // content.style.fontWeight = 'bold';
//     // content.style.padding = '10px';
//     // content.style.border = '2px solid black';
//     // content.style.borderRadius = '5px';
//     // content.style.width = '300px';
//     // content.style.textAlign = 'center';
//     // content.style.color = 'red';
//     content.classList.add('active');
//     content.textContent = 'Buttona kliklendi!';
// });


// Input event

// const inputBox = document.getElementById('input');
// const result = document.getElementById('result');

// inputBox.addEventListener('input', function(e) {
//     result.textContent = e.target.value;
// });

// Link event

// const singleLink = document.querySelector('.next-link');
// singleLink.addEventListener('click', function(e) {
//     e.preventDefault();
//     alert('Linke kliklendi! sehife yenilenmedi!');
// });

// Click event

// const like = document.getElementById('like');

// like.addEventListener('click', (e) => {
//     e.target.classList.toggle('liked');
// });


// // Counter

// let count = 0;

// const plusBtn = document.getElementById('increment');
// const countText = document.getElementById('count');

// plusBtn.addEventListener('click', () => {
//     count++;
//     countText.textContent = count;
// });

// const form =
//   document.querySelector(
//     "#registerForm");

//     const inputValidation = document.querySelector(
//       "#valid");

// form.addEventListener("submit",
//   (e) => {
//     e.preventDefault();
//     const name =
//       document.querySelector(
//         "#name").value;

//     if (name.trim() === "") {
//       inputValidation.classList.remove("hidden");
//       inputValidation.classList.add("p");
//       return;
//     }
//     console.log("Ad:", name);
// });
