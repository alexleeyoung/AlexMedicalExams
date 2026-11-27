let intro = document.querySelector('.intro'); 
let logosHeader = document.getElementsByClassName('logos-header'); 
let logos = document.getElementsByClassName('logos'); 


console.log(intro)


window.addEventListener('DOMContentLoaded',function(){
    setTimeout(function(){
         Array.from(logos).forEach(function(span, indx){
           setTimeout(function(){
            span.classList.add('active')
           },(indx + 1) * 400)

            },4000) 

            setTimeout(function(){
                Array.from(logos).forEach(function(span, indx){
                    setTimeout(function(){
                     span.classList.remove('active'); 
                     span.classList.add('fade')
                    },(indx + 1) * 400)
         
                     }) 
            },5000)

          
            setTimeout(function(){
                intro.classList.add('up'); 
               },7000)

            setTimeout(function(){
                intro.classList.add('none');
            },8000)
    
                  

    })
    


}) 



/*** main page  */

/** get all elments  */

let start_btn = document.querySelector('.start-btn button')
let info_box = document.querySelector('.info-box')
let exit_btn = document.querySelector('.info-box .quit')
let continue_btn = document.querySelector('.info-box .restart')
let quize_box = document.querySelector('.quize-box')
let option_list = document.querySelector('.option-list'); 
let timeCount = quize_box.querySelector('.timer .time-sec')
let timeLine = quize_box.querySelector('.header-box .time-line')



/* start btn function */ 
start_btn.onclick = function(){
    info_box.classList.add('active-box'); 
}

/* exit quiz function */ 
exit_btn.onclick = function(){
    info_box.classList.remove('active-box'); 
}

/* continue quiz function */ 
continue_btn.onclick = function(){
   info_box.classList.remove('active-box'); 
   quize_box.classList.add('active-box'); 
   shwoQuestions(0); 
   queCounter(1); 
   sartTimer(15); 
   sartTimerLine(0);
  

}

let que_count= 0 ; 
let que_number= 1;
let counter ; 

let counter_line ; 
let userScore = 0 ; 
let timeValue = 15; 
let widthValue = 0;

/// function for next 
let new_btn = document.querySelector('.footer-box .new-btn'); 
let result_box = document.querySelector('.result-box'); 

let quit = result_box.querySelector('.buttons .quit'); 




quit.onclick = function(){
    window.location.reload(); 
}

new_btn.onclick = function(){
    if(que_count < questions.length - 1){
        que_count++ ; 
        que_number++; 
        shwoQuestions(que_count);
        queCounter(que_number); 
        clearInterval(counter); 
        sartTimer(timeValue)
        
        clearInterval(counter_line); 
        sartTimerLine(widthValue)
        
    }else {
        console.log('completed'); 
        showResults(); 
    }
    new_btn.style.display = 'none'
}

/* geting questions */ 
function shwoQuestions(index){
    let que_text = document.querySelector('.que-text'); 
    let quee_img = document.querySelector('.quee-img'); 
    let que_tag = '<span>'+ questions[index].number +'. ' + questions[index].question +'</span>';
    let que_img = '<img src="'+questions[index].pic +'" alt=" qst with no pic"/>';
  
    
   
   
    let option_tag = '<div class="option"><span>'+ questions[index].options[0] +'</span></div>'+
    '<div class="option"><span>'+ questions[index].options[1] +'</span></div>'+
    '<div class="option"><span>'+ questions[index].options[2] +'</span></div>'+
    '<div class="option"><span>'+ questions[index].options[3] +'</span></div>'
   
    que_text.innerHTML = que_tag;
   quee_img.innerHTML = que_img;
    
    option_list.innerHTML = option_tag; 

    /* geting option fiels */
    let option = option_list.querySelectorAll('.option'); 
    for(i=0; i < option.length ; i++){
        option[i].setAttribute('onclick',"optionSelected(this)"); 
        

    }

}

let tick_icon = '<div class="icon tick"><i class="fa-solid fa-check"></i></div>'; 
let cross_icon = '<div class="icon cross"><i class="fa-solid fa-xmark"></i></div>'; 
/* let cross_icon =  */

/* function to get ansers */ 
function optionSelected(answer){
    clearInterval(counter)
    clearInterval(counter_line); 
    let userAns = answer.textContent; 
    let corectAns = questions[que_count].answer ; 
    let allOptions = option_list.children.length; 
    
    console.log(allOptions)

    if(userAns == corectAns){
        userScore += 1 ; 
        console.log(userScore) 
        console.log('answer correct'); 
        answer.classList.add('correct'); 
        answer.insertAdjacentHTML('beforeend',tick_icon)
    }else {
        console.log('answer incorrect'); 
        answer.classList.add('incorrect'); 
        answer.insertAdjacentHTML('beforeend',cross_icon)

        /* if question is incorrect select the correcont one */ 

        for(i=0 ; i< allOptions ; i++){
            if(option_list.children[i].textContent == corectAns){
                option_list.children[i].classList.add('correct')
                option_list.children[i].insertAdjacentHTML('beforeend',tick_icon)
            }
        }
    }
    console.log(corectAns)
    console.log(userAns)
    /* once you click desable all he rest question */ 

    for(i=0 ; i< allOptions; i++){
        option_list.children[i].classList.add('disabled'); 
    }
    new_btn.style.display = 'block'
}




/* function for counting the number we did of question */ 
function queCounter(index){
    let total_que = document.querySelector('.total-que'); 
    let total_que_tag = '<span><p>'+index+'</p>of<p>'+questions.length+'</p>questions</span>'; 
    total_que.innerHTML = total_que_tag; 
}



/* show resualts */ 

function showResults(){

    info_box.classList.remove('active-box'); 
    quize_box.classList.remove('active-box'); 
    result_box.classList.add('active-box'); 
    let score_text = result_box.querySelector('.score-text'); 

    if(userScore < questions.length / 2 ) { 
        let score_tag = '<span>I think you do not need to study more :-) cuz you only got <p>'+userScore+'</p> of <p>'+questions.length+'</p>  </span>' 
        score_text.innerHTML = score_tag ; 
    }else {

        let score_tag = '<span>congrats ! you are good : ) you got <p>'+userScore+'</p> of <p>'+questions.length+'</p> </span>' 
        score_text.innerHTML = score_tag ; 

    }


}


/* function for time counte */ 
/* function sartTimer(time){
    counter = setInterval(timer , 1000); 
    function timer(){
        timeCount.textContent = time ; 
        time-- ; 
        if(time < 0 ){
            clearInterval(counter); 
            timeCount.textContent = '00'; 
 */
            /** time ends */
/*             let corectAns = questions[que_count].answer ; 
            let allOptions = option_list.children.length; 
            for(i=0 ; i< allOptions ; i++){
                if(option_list.children[i].textContent == corectAns){
                    option_list.children[i].classList.add('correct')
                    option_list.children[i].insertAdjacentHTML('beforeend',tick_icon)
                }
            }
            for(i=0 ; i< allOptions; i++){
                option_list.children[i].classList.add('disabled'); 
            }
            new_btn.style.display = 'block'
        }
    }
}
 */

/* function for timeline counte */ 
/* function sartTimerLine(time){
    counter_line = setInterval(timer , 29); 
    function timer(){
        time += 1 ; 
        timeLine.style.width = time + 'px'; 
        if(time > 549 ){
            clearInterval(counter_line); 
           
        }
    }
}
 */