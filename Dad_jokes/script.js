const title = document.getElementById('title')
const jokeDiv = document.getElementById('joke')
const jokeBtn = document.getElementById('jokeBtn')
const langBtn = document.getElementById('langBtn')

jokeBtn.addEventListener('click', generateJoke)
langBtn.addEventListener('click', toggleLanguage)

generateJoke()

let langValid = 'en'
async function generateJoke(){ 
     const config = {
        headers: {
          Accept: 'application/json',
        },
      };
    const res = await fetch('https://icanhazdadjoke.com', config)
    const data = await res.json()
      if(langValid === 'ar') {
        await translateJokeToArabic(data.joke)
      } else {
        jokeDiv.innerHTML = data.joke
      } 
      
}

async function translateJokeToArabic(joke) {
      const encodedJoke = encodeURIComponent(joke);
      const apiUrl = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=ar&dt=t&q=${encodedJoke}`;

      try {
        const res = await fetch(apiUrl);
        const translation = await res.json();
        const arabicJoke = translation[0][0][0];
        jokeDiv.innerHTML = arabicJoke;
    } catch (error) {
        console.error('Translation Error:', error);
        jokeDiv.innerHTML = "عذرًا، لم نستطع ترجمة هذه النكتة.";
      }
    }

function toggleLanguage() {
    langValid = langValid === 'en' ? "ar" : "en";
    updateTexts()
    generateJoke()  
}

function updateTexts() {
    if(langValid === 'en'){ 
        title.textContent = "Don't Laugh Challenge"
        jokeDiv.textContent = "Joke goes here"
        jokeBtn.textContent = "Change Joke"
        langBtn.textContent = "change language"
    } else {
        title.textContent = "تحدي انك تضحك اصلا"
        jokeDiv.textContent = "النكتة هتنزل هنا يا عسل"
        jokeBtn.textContent = "اقلب لو مضحكتش"
        langBtn.textContent = "غير اللغة يا معلم 👨‍🏫"

    }
}
