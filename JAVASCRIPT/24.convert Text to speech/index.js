function con(){
    let textarea=document.querySelector('textarea')
    let speech=new SpeechSynthesisUtterance()

    speech.text= textarea.value;
    speech.volume=1
    speechSynthesis.speak(speech)
}