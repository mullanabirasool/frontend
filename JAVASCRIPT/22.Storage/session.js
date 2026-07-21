sessionStorage.setItem('volume',33)
sessionStorage.setItem('Playing',true)
sessionStorage.clear()
sessionStorage.removeItem('Playing')

let volume=sessionStorage.getItem('volume')
let Playing=sessionStorage.getItem('Playing')
document.write(`${volume}  ${Playing}`)

