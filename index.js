"use strict";

function truncateString(str , num ) {
    if (str.length >= num) {
        console.log(str)
    }
    else   {
        console.log(str.slice(0, num) + "...");
    }
}
truncateString("salut tt le monde ", 8);