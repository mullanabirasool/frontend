function loads() {
    let request=new XMLHttpRequest()
    request.open('GET','./index.txt')
    request.onload=()=>{
        let para=document.getElementById('p1')
        para.innerText=request.response.Text
    }
}