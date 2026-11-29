function mystrict(){
    "use strict";
}
let title = document.getElementById('title');
let price = document.getElementById('price');
let taxes = document.getElementById('taxes');
let ads   = document.getElementById('ads');
let discount = document.getElementById('discount');
let total = document.getElementById('total');
let count = document.getElementById('count');
let gategory = document.getElementById('gategory');
let submit = document.getElementById('submit');

let mood = 'create';
let tmp ;
// 1/ function get total
function getTotal(){
    if(price.value != ''){
       let result = (+price.value + +taxes.value + +ads.value ) - +discount.value ;
       total.innerHTML = result ;
       total.style.background = '#040';  
    }else{
        total.innerHTML = ' ' ;
       total.style.background = '#5d0e0e';  
    }
}


// 2/ create product

let datapro; 
if(localStorage.product != null){
    datapro =JSON.parse(localStorage.product ) ;
}else{
    datapro = [] ;
}

submit.onclick =function()
{
    let newpro ={
        title : title.value.toLowerCase(),
        price : price.value,
        taxes : taxes.value,
        ads : ads.value,
        discount : discount.value,
        total : total.innerHTML,
        count : count.value,
        gategory : gategory.value.toLowerCase(),
    }
    // 3/  save in localstorage
    

// 7/ count
   if(title.value != '' && gategory.value != '' 
    && price.value != '' && newpro.count <= 100){

       if(mood == 'create'){
    
        if(newpro.count > 1){ 
            for(i = 0 ; i < newpro.count ; i++ ){
                datapro.push(newpro) ;
            }
        }else{
                datapro.push(newpro) ;
         }
        }else{
             datapro[tmp] = newpro ;
             mood = 'create';
             submit.innerHTML ='create';
             count.style.display = 'block';
             
        }
        cleardata(); // clear data
   }


    localStorage.setItem('product' , JSON.stringify(datapro));
    showdata() ; // read datd
}

// 4/ clear input 
function cleardata(){
    title.value ='';
    price.value ='';
    taxes.value ='';
    ads.value ='';
    discount.value ='';
    total.innerHTML ='';
    count.value ='';
    gategory.value ='';
}


// 5/ read
function showdata(){
   let tabel ='';
   getTotal();
   for(let i = 0 ; i< datapro.length ; i++){
    tabel += `
        <tr>
          <td>${i+1}</td>
          <td>${datapro[i].title}</td>
          <td>${datapro[i].price}</td>
          <td>${datapro[i].taxes}</td>
          <td>${datapro[i].ads}</td>
          <td>${datapro[i].discount}</td>
          <td>${datapro[i].total}</td>
          <td>${datapro[i].gategory}</td>
          <td><button  onclick="updateitem(${i})" id="btnup">Update</button></td>
          <td><button  onclick="deletitem( ${i} )" id="btndel">Delete</button></td>    
        </tr>
    `;
   }
  document.getElementById('tbody').innerHTML = tabel ;
  let deletall = document.getElementById('deleteall');
  if(datapro.length > 0){
    deletall.innerHTML = `
    <button onclick="deleteall()">Delete_All (${datapro.length})</button>`
  }else{
    deletall.innerHTML = '';
  }
}
showdata();

// 6.1/ Delete item
function deletitem(i){
    datapro.splice(i,1);
    localStorage.product = JSON.stringify(datapro);
    showdata();
}
// 6.2/ Delete Ail item
function deleteall(){
    localStorage.clear();
    datapro.splice(0);
    showdata();
}

// 8/ update
function updateitem(i){
    title.value = datapro[i].title;
    price.value = datapro[i].price;
    taxes.value = datapro[i].taxes;
    ads.value = datapro[i].ads;
    getTotal();
    count.style.display = 'none';
    gategory.value = datapro[i].gategory;
    submit.innerHTML ='Updata';
    mood ='Updata';
    tmp = i ;
    scroll({
        top:0,
        behavior:"smooth"
    })
}

// 9/ search 

let searchmood = 'title';
function getsearch(id){
  let search = document.getElementById('search') ;

  if(id == 'searchtitle'){
       searchmood = 'title';
  }
  else{
        searchmood = 'category';
  }
  search.placeholder= 'Search By '+ searchmood ;
  search.focus();
  search.value = '';
  showdata();
}
function searchdata(value){

  let tabel  ='';
    for(let i = 0 ; i < datapro.length ; i++){
        if(searchmood == 'title'){
        
            if(datapro[i].title.includes(value.toLowerCase())){
            tabel += `
            <tr>
            <td>${i}</td>
            <td>${datapro[i].title}</td>
            <td>${datapro[i].price}</td>
            <td>${datapro[i].taxes}</td>
            <td>${datapro[i].ads}</td>
            <td>${datapro[i].discount}</td>
            <td>${datapro[i].total}</td>
            <td>${datapro[i].gategory}</td>
            <td><button  onclick="updateitem(${i})" id="btnup">Update</button></td>
            <td><button  onclick="deletitem( ${i} )" id="btndel">Delete</button></td>    
            </tr> `; }

            }else{
            if(datapro[i].gategory.includes(value.toLowerCase())){
            tabel += `
            <tr>
            <td>${i}</td>
            <td>${datapro[i].title}</td>
            <td>${datapro[i].price}</td>
            <td>${datapro[i].taxes}</td>
            <td>${datapro[i].ads}</td>
            <td>${datapro[i].discount}</td>
            <td>${datapro[i].total}</td>
            <td>${datapro[i].gategory}</td>
            <td><button  onclick="updateitem(${i})" id="btnup">Update</button></td>
            <td><button  onclick="deletitem( ${i} )" id="btndel">Delete</button></td>    
            </tr> `; }
        }
        }
    document.getElementById('tbody').innerHTML = tabel ;
    }

// 10/ clean data 
