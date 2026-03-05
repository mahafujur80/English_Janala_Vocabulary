// Fetch all data form all data API
const lessonLoad = ()=>{
    

    fetch("https://openapi.programming-hero.com/api/levels/all")
    .then(res => res.json())
    .then(json => display(json.data)) // convert json() and find json Array 
    // of Object and pass in display function

  
};

const display = (lessons)=>{   // Received Array Of object as Parameter

    const lessonsContainer = document.getElementById("lesson-container")
    lessonsContainer.innerHTML = "";

    lessons.forEach(lesson => {  // loop in array and find object key and property
        const div = document.createElement("div");
        div.innerHTML = `
         <button id="lesson-btn-${lesson.level_no}" onclick="loadLevelWord(${lesson.level_no})" class="btn btn-outline btn-primary lesson-btns">
         <i class="fa-solid fa-book-open"></i>Lesson ${lesson.level_no}
         </button>
         `;
         lessonsContainer.appendChild(div);  // create div and append in parent div
         document.getElementById("loader").classList.add("hidden")
         document.getElementById("contents").classList.remove("hidden")
    });
};


// button toggling function 
const removeActived = ()=>{
    const lessonBtns = document.querySelectorAll(".lesson-btns");
    lessonBtns.forEach(btn =>{
        btn.classList.remove("actived")
    })
};

//spinner function
const showSpinner = (status)=>{
    if(status == true){
    document.getElementById("spinner").classList.remove("hidden");
    document.getElementById("word-container").classList.add("hidden")
}else{
    document.getElementById("spinner").classList.add("hidden")
     document.getElementById("word-container").classList.remove("hidden");
    }
};


// show word in card
const loadLevelWord = (id)=>{ // received level number from level_No by onclick handler
  
    showSpinner(true);

  const url = `https://openapi.programming-hero.com/api/level/${id}`;  // receive dynamic level no
  fetch(url)
  .then(res => res.json())
  .then(jsonData =>{
      removeActived();
      const clickBtn = document.getElementById(`lesson-btn-${id}`);
      clickBtn.classList.add("actived");
      displayLevelWord(jsonData.data)
  }) // fetch api nad convert joson() to array object
  // and send displayLevelWord() function
  
};


const loadWordDetails = async(id)=>{
    const url = `https://openapi.programming-hero.com/api/word/${id}`;
    const res = await fetch(url);
    const Details = await res.json();
    modalCard(Details);
}
// function for show synonyms in modal
const showSynoyms = (Array) => {
   const synonyms = Array.map(ele => `<span class="btn bg-sky-100">${ele}</span>`)
   return(synonyms.join(" "))
};

const modalCard =(wordDetails)=>{

    const wordObj = wordDetails.data;

    wordDetails.synonyms

    const detailBox = document.getElementById("details-container");
    detailBox.innerHTML = `
     <div class="space-y-3">
          <div>
            <h1 class="text-xl font-bold">
              ${wordObj.word} ( <span class="font-bangla">${wordObj.pronunciation}</span> )
            </h1>
          </div>
          <div>
            <p class="font-bold">Meaning</p>
            <p class="font-bangla font-semibold">${wordObj.meaning}</p>
          </div>
          <div>
            <p class="font-bold">Example</p>
            <p class="font-[500]">${wordObj.sentence}</p>
          </div>
          <div>
            <h2 class="font-bangla font-bold mb-1">সমার্থক শব্দ গুলো</h2>
              ${showSynoyms(wordObj.synonyms)}
          </div>
        </div>
    `;

    document.getElementById("my_modal_2").showModal();

}

// Display word as word card
const displayLevelWord = (levelWord)=>{ // received json array Object 
    const wordContainer = document.getElementById("word-container");
    wordContainer.innerHTML = ""; 

    // if lesson array length zero hoy alert message
    if(levelWord.length == 0){
       wordContainer.innerHTML = `
       <div id="empty-message" class=" col-span-full text-center">
            <div class="flex items-center justify-center"><img src="./assets/alert-error.png" alt=""></div>
           <small class="font-bangla opacity-[0.7] text-sm">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</small>
           <h2 class="font-bangla text-2xl font-semibold">নেক্সট Lesson এ যান</h2>
       </div>
       `;
       showSpinner(false)
        return;
    }

    levelWord.forEach(word =>{    // loop of array object and sent in ui dynamicly
     const div = document.createElement("div");
     div.classList = "bg-white text-center py-10 px-5 rounded-xl space-y-2";
     div.innerHTML = `
     <h1 class="text-2xl font-bold">${word.word ? word.word:"শব্দ পাওয়া যায়নি"}</h1> 
       <p class="font-semibold opacity-80">Meaning / Pronounciation</p>
       <h2 class="text-xl font-semibold font-bangla">"${word.meaning ? word.meaning:"অর্থ পাওয়া যায়নি"} / ${word.pronunciation ? word.pronunciation:"Pronunciation পাওয়া যায়নি"}"</h2>

       <div class="flex justify-between">
        <button onclick="loadWordDetails(${word.id})" class="btn bg-sky-50 hover:bg-sky-200"><i class="fa-solid fa-circle-info"></i></button>
        <button onclick="pronounceWord('${word.word}')" class="btn bg-sky-50 hover:bg-sky-200"><i class="fa-solid fa-volume-high"></i></button>
       </div>
      `;
      wordContainer.append(div); //create new div and append as child toh parent section

      showSpinner(false);// remove spinner
    });
};

lessonLoad(); // button function called


document.getElementById("btn-search").addEventListener("click", ()=>{
    const input = document.getElementById("input-search");
    const inputValue = input.value.trim().toLowerCase();
    
    if(inputValue === ""){
        
    return;
    }

    fetch("https://openapi.programming-hero.com/api/words/all")
    .then(res => res.json())
    .then(data =>{
       const allWord = data.data;
       console.log(allWord)
       const filterWord  = allWord.filter(word => word.word.toLowerCase().includes(inputValue))

       displayLevelWord(filterWord); // object ar array niye card show korbe
       removeActived(); // button active takle remove kore dibe
       
    })
})
// pronounce my word 
function pronounceWord(word) {
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = "en-EN"; // English
  window.speechSynthesis.speak(utterance);
}


// faq section 
document.getElementById("FAQ-section").addEventListener("click", (event)=>{

 const clickFAQ = event.target.closest(".FAQ-minaDiv");

 if(!clickFAQ){
  return;
 };
    
  const paragraph = clickFAQ.querySelector(".FAQ-paragraph");
  const btnFAQ = clickFAQ.querySelector(".FAQ-btn");
 
  paragraph.classList.toggle("hidden");

  if(paragraph.classList.contains("hidden")){
      btnFAQ.innerText = "+";
  }else{
    btnFAQ.innerText = "-";
  }
  
})