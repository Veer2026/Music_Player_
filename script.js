const mp=document.getElementsByClassName('container');
const audio=document.getElementById('audio');
image=document.getElementById('image');
title=document.getElementById('title');
let arr=[
    {
        "img":"img1",
        "title":"This is the first song",
        "song":"song1.m4a"
    },
    {
        "img":"img2",
        "title":"This is the second song",
        "song":"song2.m4a"
    },
    {
        "img":"img3",
        "title":"This is the third song",
        "song":"song3.mp3"
    },
    {
        "img":"img2",
        "title":"This is the fourth song",
        "song":"song4.mp3"
    }
];
audio.addEventListener('ended',nxt);
function mPlay(){
    audio.play();
    document.getElementById('play').style.display='none';
    document.getElementById('pause').style.display='inline';

}
function mPause(){
    audio.pause();
    document.getElementById('pause').style.display='none';
    document.getElementById('play').style.display='inline';

}
var j=0;
function nxt(){
    if(j>=arr.length){
        j=0;
    }
    let t=arr[j].title;
    let i=arr[j].img;
    let s=arr[j].song;
    j=j+1
    audio.setAttribute('src',`music/${s}`);
    title.innerHTML=t;
    image.setAttribute('src',`img/${i}.jpg`);
    mPlay();
}
function pre(){
    if(j<0){
        j=arr.length-1;
    }
    let t=arr[j].title;
    let i=arr[j].img;
    let s=arr[j].song;
    j=j-1
    audio.setAttribute('src',`music/${s}`);
    title.innerHTML=t;
    image.setAttribute('src',`img/${i}.jpg`);
    mPlay();
}
