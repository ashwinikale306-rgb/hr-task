const cl=console.log;

function snackBar(msg,icon){
    Swal.fire({
        title:msg,
        icon:icon,
        timer:3000
    })
}
//API call:: async Js:: Non-Blocking
function fetchProductId(){
    return new Promise((resolve,reject)=>{
        setTimeout(() => {
            let success=Math.random()>=.2;
            if(success){
                let prodId=crypto.randomUUID()
                resolve(prodId)
            }else{
                let err='Enable to fetch Product Id';
                reject(err)
            }
        }, 1000);
    })
}

function fetchProductById(id){
    return new Promise((resolve,reject)=>{
        setTimeout(() => {
            let success=Math.random()>=.2;
            if(success){
                let productObj={pname:"samsung",price:29999,pid:id};
                resolve(productObj)
            }else{
                let err='something went wrong while fetching product details';
                reject(err)
            }
        }, 900);
    })
}
function fetchProductReviews(id){
     return new Promise((resolve,reject)=>{
        setTimeout(() => {
            let success=Math.random()>=.2;
            if(success){
                let reviews=["Very Good Product", "No Problem","Very good quality"]
                resolve(reviews)
            }else{
                let err='something went wrong while fetching product Reviews';
                reject(err)
            }
        }, 700);
    })
}

fetchProductId()
.then(pid=>{
    cl(pid)
   return fetchProductById(pid)
})
.then(product=>{
    cl(product)  //product object (with ID)
  return fetchProductReviews(product)
})
.then(res=>{
    cl(res)
})
.catch(err=>{
    snackBar(err,'error')
})