export function randomText(length = 5){

    const chars = "abcdefghijklmnopqrstuvwxyz";
    let text = "";

    for(let i=0;i<length;i++){
        text += chars.charAt(Math.floor(Math.random()*chars.length));
    }

    return text;

}