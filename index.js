//Список N постов
// function getPosts(n) {
//   console.log('fetch todo started...')
//     return fetch('https://jsonplaceholder.typicode.com/posts')
//       .then(response => response.json())
//       .then(json=>json.slice(0,n))
//       .catch(e =>{
//         console.error('Error: ', e)
//         throw e
//       })
// }

// getPosts(10)
// .then(data => {
//   console.log(data) 
// })
// .catch(e => {
//   console.error('Error: ', e)
// })


//Список постов с комментами

// function getPostsWithComments(n) {
//   return fetch('https://jsonplaceholder.typicode.com/posts')
//     .then(respone => respone.json())
//     .then(json => {
//       const comments = []
      
//       for(let i = 0; i < n; i++){
//       comments.push(fetch(`https://jsonplaceholder.typicode.com/comments?postId=${json[i].id}`)
//         .then(respone => respone.json())
//       );
//     }
//       return Promise.all(comments)
//         .then(commentsArrays =>{
//           const countPost = json.splice(0, n);
//           countPost.forEach((post, index) => {
//             post.comments = commentsArrays[index];
//           });
//           return countPost
//         })
//     })
// }

// getPostsWithComments(10).then(console.log)


//Список постов с комментами и юзерами
// function getFullPosts(n) {
//   return fetch('https://jsonplaceholder.typicode.com/posts')
//     .then(respone => respone.json())
//     .then(json => {
//       const comments = []
//       const users = []
      
//       for(let i = 0; i < n; i++){
//       comments.push(fetch(`https://jsonplaceholder.typicode.com/comments?postId=${json[i].id}`)
//         .then(respone => respone.json())
//       );
//       users.push(fetch(`https://jsonplaceholder.typicode.com/users?id=${json[i].id}`)
//         .then(respone => respone.json())
//         .then(userArray => userArray[0])
//       );
//     }
//     const fullPosts = json.slice(0, n);
//     return Promise.all([
//         Promise.all(comments),
//         Promise.all(users)
//       ]).then(([commentsArrays, userArrays]) => {
//         fullPosts.forEach((post, index) => {
//           post.comments = commentsArrays[index];
//           post.user = userArrays[index]; 
//         });
//         return fullPosts;
//       })
//     })
// }

// getFullPosts(10).then(console.log)


//Рандомная шутка
// const buttonForward = document.querySelector('.btn--forward');
// const buttonBack = document.querySelector('.btn--back');
// const contentJoke = document.querySelector('.content')
// const questionJoke = document.querySelector('.content__title');
// const answerJoke = document.querySelector('.content__text');
// const countQuestion = document.querySelector('#result')

// const objJoke = [];
// let currentIndex = -1;

// function renderCountQuestion(){
//   if(objJoke.length === 0){
//     countQuestion.innerHTML = `<p>Нет шуток</p>`;
//   } else {
//     countQuestion.innerHTML = `<p>Шутка ${currentIndex + 1} из ${objJoke.length}</p>`;
//   }
// }

// function renderQeustion(){
//   if(objJoke.length === 0){
//     questionJoke.textContent = 'Шутки еще не добавлены';
//     answerJoke.textContent = '';
//     return;
//   }
  
//   questionJoke.textContent = objJoke[currentIndex].setup;
//   answerJoke.textContent = objJoke[currentIndex].punchline;
// }

// buttonForward.addEventListener('click', ()=>{
//   fetch('https://official-joke-api.appspot.com/jokes/random')
//   .then(response => response.json())
//   .then(json => {
//     objJoke.push(json);
//     currentIndex = objJoke.length - 1;
//     renderQeustion();
//     renderCountQuestion();
//   })
// })

// buttonBack.addEventListener('click', ()=>{
//   if(objJoke.length === 0) return;
  
//   if(currentIndex > 0){
//     currentIndex--;
//     renderQeustion();
//     renderCountQuestion();
//   }
// })

// renderQeustion();
// renderCountQuestion();


//Поиск покемона по имени
// const content = document.querySelector('.pockeman__container')
// const searchPockeman = document.querySelector('.pockeman__input');
// const buttonFindPockeman = document.querySelector('.pockeman__button');
// const viewPockeman = document.querySelector('.pockeman__result')

// content.addEventListener('submit',(e)=>{
//   e.preventDefault()
// })

// buttonFindPockeman.addEventListener('click', ()=>{
//   console.log(searchPockeman.value)
//   if(searchPockeman.value!=null){
//     fetch(`https://pokeapi.co/api/v2/pokemon/${searchPockeman.value}`)
//     .then(response => response.json())
//     .then(json => {
//       console.log(json)
//       const types = json.types.map(element => element.type.name).join(', ');
//       viewPockeman.innerHTML =  `
//           <h2 class="pockeman__name">${json.name}</h2>
//           <img src="${json.sprites.front_default}" alt="">
//           <h3>Характеристики</h3>
//           <p><b>Вес:</b>${json.weight/10} кг</p>
//           <p><b>Рост:</b>${json.height/10} м</p>
//           <p><b>ID:</b>#${json.id}</p>
//           <h3>Типы</h3>
//           <p>${types}</p>
//         `
//     }).catch(e => {
//       viewPockeman.innerHTML = `
//       <div class="pockeman__error">Ошибка загрузки покемона</div>
//     `
//     })
//   }else{
//     viewPockeman.innerHTML = `
//       <div class="pockeman__error">Ошибка загрузки покемона</div>
//     `
//   }
// })


//Список персонажей фильма и по планете
// const content = document.querySelector('.personage__container')
// const searchPersonageWithFilm = document.querySelector('.personage__input');
// const buttonFindPersonageWithFilm  = document.querySelector('.personage__button');
// const viewPesonage = document.querySelector('.personage__result')

// content.addEventListener('submit',(e)=>{
//   e.preventDefault()
// })

// buttonFindPersonageWithFilm.addEventListener('click', () => {
//   const filmTitle = searchPersonageWithFilm.value.trim();
  
//   if (!filmTitle) {
//     viewPesonage.innerHTML = `<div class="personage__error">Введите название фильма</div>`;
//     return;
//   }
  
//   viewPesonage.innerHTML = '';
//   const uniquePlanets = new Set();
  
//   fetch(`https://swapi.dev/api/films?search=${filmTitle}`)
//     .then(response => response.json())
//     .then(json => {

//       const film = json.results[0];
//       const characters = film.characters.slice(0, 10);
      
//       const promises = characters.map((characterUrl) => 
//         fetch(characterUrl)
//           .then(response => response.json())
//           .then(async character => {
//             const planetName = await getPlanets(character.homeworld);
//             uniquePlanets.add(planetName);
            
//             console.log(`${character.name} относится к планете ${planetName}`);
//             viewPesonage.innerHTML += `<pre>${JSON.stringify(character, null, 2)}</pre><br>`;
//         })
//       );
      
//       return Promise.all(promises);
//     })
//     .then(results => {
//       console.log('\nУникальные планеты:');
//       Array.from(uniquePlanets).forEach((planet, i) => {
//         console.log(`${i + 1}. ${planet}`);
//       });
//     })
//     .catch(e => {
//       viewPesonage.innerHTML = `<div class="personage__error">${e.message || 'Ошибка загрузки'}</div>`;
//     });
// });

// function getPlanets(planetUrl) {
//   return fetch(planetUrl)
//     .then(response => response.json())
//     .then(planetData => planetData.name);
// }


//Рик и морти
// const rmInputEl = document.querySelector('.RM__input');
// const rmButtonBack = document.querySelector('.RM__btn--back');
// const textPagination = document.querySelector('.RM__text')
// const rmbuttonForward = document.querySelector('.RM__btn--forward');
// const listCard = document.querySelector('.list-card')
// const JSONresult = document.querySelector('.RM__result')

// let currentPage = 1;
// let nextPage = null; 
// let backPage = null;
// let rows;
// let responseJSON = [];
// let controller = null;

// const debouncedHandler = debounce(function() {
//   if(controller){
//     controller.abort();
//   }

//   if (!rmInputEl.value.trim()) {
//     listCard.innerHTML = '';
//     textPagination.innerHTML = '';
//     actionButton()
//     return;
//   }

//   listCard.innerHTML = `<div class="RM__loading">Загрузка...</div>`  

//   controller = new AbortController();

//   fetch(`https://rickandmortyapi.com/api/character/?name=${rmInputEl.value}`, {
//     signal:controller.signal
//   })
//   .then(response => {
//     if(response.status === 404){
//       listCard.innerHTML = `<div class="RM__error">Нет результатов</div>`
//       textPagination.innerHTML = ''
//       actionButton()
//       return Promise.reject(new Error('404 - Not Found'))
//     }
//     else if (!response.ok) {
//         listCard.innerHTML = `<div class="RM__error">Ошибка сервера: ${response.status}</div>`
//         textPagination.innerHTML = ''
//         actionButton()
//         return Promise.reject(new Error(`HTTP error: ${response.status}`))
//     }
//       return response.json()
//   })
//   .then(json => {
//     renderCard(json)
//     currentPage = 1;
//     renderPagination(json)
//     actionButton()
//     responseJSON = json.results
//     controller = null;
//   })
//   .catch(e => {
//     if (e.name !== 'AbortError') {
//       renderError(e)
//     }
//     controller = null;
//   })
  
// },400)
// rmInputEl.addEventListener('input', debouncedHandler);

// function debounce(func, wait) {
//   let timerId;
//   return function(...args){
//     const context = this
//     clearTimeout(timerId);
//     timerId = setTimeout(()=>{
//         func.apply(context, args)
//     } ,wait)
//   }
// }

// function renderError(e){
//   if (e.message !== '404 - Not Found' && e.message !== 'HTTP error') {
//     textPagination.innerHTML = ''
//     actionButton()
//     listCard.innerHTML = `<div class="RM__error">Ошибка соединения: ${e}</div>`
//   }
// }

// function renderPagination(data){
//   nextPage = data.info.next;
//   backPage = data.info.prev;
//   rows = data.info.pages;
//   textPagination.innerHTML = `Страница ${currentPage} из ${rows}`
// }

// function renderCard(data){
//   listCard.innerHTML = ''
//   JSONresult.innerHTML = ''; 
//   data.results.forEach(el => {
//      listCard.innerHTML += `
//         <figure class="card" data-id="${el.id}">
//           <img src="${el.image}" alt="" class="card__img">
//           <figcaption class="card__text">${el.name}</figcaption>
//         </figure>
//     `
//   });
// }

// function actionButton(){
//   if(nextPage !== null){
//     rmbuttonForward.removeAttribute('disabled')
//   }else{
//     rmbuttonForward.setAttribute('disabled',true)
//   }
//   if(backPage !== null){
//     rmButtonBack.removeAttribute('disabled')
//   }else{
//     rmButtonBack.setAttribute('disabled',true)
//   }
// }

// function checkPage(url){
//   if (!url) return;
//   const newUrl = new URL(url);
//   const currentPager = newUrl.searchParams.get('page');
//   if(nextPage && currentPage < currentPager && currentPage<=rows){
//     currentPage++;
//   }
//   if(backPage && currentPage > currentPager && currentPage>=0){
//     currentPage--;
//   }
//   return false;
// }

// rmbuttonForward.addEventListener('click', ()=>{
//     checkPage(nextPage)
//       fetch(`${nextPage}`)
//       .then(response => response.json())
//       .then(data =>{
//         renderPagination(data)
//         renderCard(data)
//         actionButton()
//         responseJSON = data.results
//       })
//     })

// rmButtonBack.addEventListener('click', ()=>{
//     checkPage(backPage)
//       fetch(`${backPage}`)
//       .then(response => response.json())
//       .then(data =>{
//         renderPagination(data)
//         renderCard(data)
//         actionButton()
//         responseJSON = data.results
//       })
//     })

// listCard.addEventListener('click', (e)=>{
//   if(e.target.closest('.card')){
//     renderObjectPersonge(e.target.closest('.card').dataset.id)
//   }
// })

// function renderObjectPersonge(id) {
//   const infoId = responseJSON.find((el) => el.id == id);
//   JSONresult.innerHTML = '';   
//   const jsonString = JSON.stringify(infoId, null, 2);
//   JSONresult.innerHTML = `<pre>${jsonString}</pre>`;
// }
