const cl = console.log;


function hrCall(){
    // API CALL
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            let success = Math.random() > 0.5 ? true : false;
            if(success){
                let res = `Candidate is  shortlisted for 1st round!!!`
                resolve(res);
            }else{
                let err = `Looking For a Candidate!!!`
                reject(err);
            }
        }, 900)
    })
}

function firstRound(){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            let success = Math.random() > 0.5 ? true : false;
            if(success){
                let res = `Candidate is  shortlisted for 2nd round!!!`
                resolve(res);
            }else{
                let err = `Candidate is not good in basics!!!`
                reject(err);
            }
        }, 600)
    })
}

function secondRound(){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            let success = Math.random() > 0.5 ? true : false;
            if(success){
                let res = `Candidate is  shortlisted for Final round!!!`
                resolve(res);
            }else{
                let err = `Candidate is not able to explain code !!!`
                reject(err);
            }
        }, 500)
    })
}

function finalRound(){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            let success = Math.random() > 0.5 ? true : false;
            if(success){
                let res = `Candidate is  selected for the job!!!`
                resolve(res);
            }else{
                let err = `Candidate is not suitable for the given profile !!!`
                reject(err);
            }
        }, 400)
    })
}

hrCall()
.then(res => {
    cl(res);
    return firstRound();
})
.then(res => {
    cl(res);
    return secondRound();
})
.then(res => {
    cl(res);
    return finalRound();
})
.then(res => {
    cl(res);
    Swal.fire(res)
})
.catch(err => {
    cl(err);
    Swal.fire({
        title: err,
        icon : 'error',
        timer : 3000
    });
})