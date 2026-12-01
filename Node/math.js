function add(a,b){
    return a+b;
}

function sub(a,b){
    return a-b;
}

module.exports = { add,
sub,
};



// ***   NOTES  * **/

// yha s jo v value ' module.exports = "add" ' krenge whi return krega av yha add k export kr rhi hu.

//  export.add = (a,b) => a+b;  --> multiple export[anonymous function ]
//  export.sub = (a,b) => a-b; 