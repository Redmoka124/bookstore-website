"use strict"


//preload images on different pages
document.addEventListener("DOMContentLoaded", () =>{

  const links = document.querySelector(".bxslider")?.querySelectorAll("a") ??[];
  const links2 = document.querySelector("#bookcoverpic")?.querySelectorAll("a") ??[];
  const links3 = document.querySelector(".bookDisplaySlider")?.querySelectorAll("a") ??[];


  const imgCache = [];
  const imgCache2 = [];
  const imgCache3 = [];


let image=null;
let image2=null;
let image3=null;


for (let link of links){//preloads images and copies title properties
  image = new Image();
  image.src = link.href;
  image.alt = link.title; //captures the caption from link tag thats within the a tag (and setting it equal to alt.)
  // adds image to the array
imgCache[imgCache.length] = image;
}

//LOADS BOOK OF MONTH IMG
for (let link of links2){//preloads images and copies title properties
  image2 = new Image();
  image2.src = link.href;
  image2.alt = link.title; //captures the caption from link tag thats within the a tag (and setting it equal to alt.)
  // adds image to the array
imgCache2[imgCache2.length] = image2;
}

for (let link of links3){//preloads images and copies title properties
  image3 = new Image();
  image3.src = link.href;
  image3.alt = link.title; //captures the caption from link tag thats within the a tag (and setting it equal to alt.)
  // adds image to the array
imgCache3[imgCache3.length] = image3;
}

 })




//BXSLIDER FOR HOMEPAGE
  $(document).ready( () =>//Bxslider MUST be within $(document).ready function to work!
  
  $('.bxslider').bxSlider({//BXSLIDER FOR HOMEPAGE
    auto:true,
    autoControls: true,
    captions: true,
    slideWidth: 1103, 
  })// END OF BXSLIDER FOR HOMEPAGE
   );//END OF READY FUNCTION
//////////////////////////////////////////////////

//EXPLORE PAGE JS

$(document).ready( () =>
//BXSLIDER FOR EXPLORE PAGE!
$('.bookDisplaySlider').bxSlider({
    minSlides: 3,
    maxSlides: 4,
    slideWidth: 170,
    slideMargin: 10
  }))
  


 //form validation (w regular expression)
$(document ).ready( () => {
  $("#submit").click( (event) => { //when submit button is clicked, do everything in function
  $("span").text(""); //clears previous error messages
  
  //grabs values
  const firstName = $("#firstName").val();
  const lastName = $("#lastName").val();
  const email = $("#email").val();
  const email2 = $("#email2").val();
  const phone = $("#phone").val();
  const message = $("#message").val();
  
  //regular expression 
  const firstnamepattern = /^[a-zA-z\D]+$/gm;
  const lastnamepattern = /^[a-zA-z\D]+$/gm;
  const emailpattern = /^[\w\.\-]+@[\w\.\-]+\.(com)+$/gm;
  //const email2pattern = /^[\w\.\-]+@[\w\.\-]+\.(com)+$/gm; not needed
  const phonepattern = /^\d{3}-\d{3}-\d{4}$/gm;
  const messagepattern = /^[a-zA-z0-9\w\d\s]+$/gm;
  
  //begins validation
  let isvalid = true;
  
  if (firstName ==="" || !firstnamepattern.test(firstName)){
      isvalid=false;
      console.log(firstName);
      $("#firstName").focus();
      document.getElementById("firstName").focus();
      $("#firstName").next().text("Please enter your first name");
      return false;
      
  }
  
  if (lastName ==="" || !lastnamepattern.test(lastName)){
      isvalid=false;
      $("#lastName").focus();
      document.getElementById("lastName").focus();
      $("#lastName").next().text("Please enter your last name");
  }
  
  if (phone==="" || !phonepattern.test(phone)){
      isvalid=false;
      $("#phone").focus();
      document.getElementById("phone").focus();
      $("#phone").next().text("Please enter a valid phone number as shown");
  }
  
  if (email==="" || !emailpattern.test(email)){
      isvalid=false;
      $("#email").focus();
      document.getElementById("email").focus();
      $("#email").next().text("Please enter your email address");
  }
  
  if (email2==="" || email2!=email){
      isvalid=false;
      $("#email2").focus();
      document.getElementById("email2").focus();
      $("#email2").next().text("Email's do not match each other");
  }
  
  if (message==="" || !messagepattern.test(message)){
      isvalid=false;
      $("#message").focus();
      document.getElementById("message").focus();
      $("#message").next().text("Message is required (text and numbers only)");
  }
  
  if (isvalid==false){//will prevent button from being pressed/processed
      event.preventDefault();
  
  }
  });
  });// end of document ready function
 

  ////////////////////////////////////////////////
 const year = new Date();
 const dateyear = document.getElementById("date");
if (dateyear) {
  dateyear.innerHTML = year.getFullYear();
}

 /////////////////////////////////////////////////


 