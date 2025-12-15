let poi = [
    {
        id: "rect1",
        title: "1. Advent, HÅBET STARER HER",
        
        
        description: [
            "1. Advent — Håbet starter her. Amina på 8 fik sin første skolebog i år.",
            "“Jeg vil være lærer,” siger hun. For min lærer reddede mit liv. Hendes historie er én af millioner, hvor uddannelse giver børn en ny begyndelse.",
            "UNICEF giver skolematerialer til mere end 43 millioner børn hvert år. Brug koden ADVENT1 og få gratis fragt på alle UNICEF-gaver i dag."
        ]
    },
    {
        id: "rect2",
        title: "2. Advent – Et Barns Trygge Nat",
        
        description: [
            "Da vinteren ramte Syrien, frøs Noura og hendes to sønner om natten.",
            "“Jeg troede ikke, vi ville klare det,” fortæller hun. Men UNICEF's vintertæpper og varmt tøj gjorde forskellen.",
            "UNICEF leverer varme pakker til millioner af børn i kolde kriseområder hver december. Download en smuk UNICEF-juleillustration (wallpaper/poster) – gratis i dag."
        ]
    },
    {
        id: "rect3",
        title: "3. Advent – “Når Vand Bliver Liv”",
        
        description: [
            "Samuel mistede alt i en cyklon. “Jeg var mest bange for at blive syg,” siger han. I dag har han igen adgang til rent vand – det første skridt mod en normal hverdag.",
            "For 5 kr. kan UNICEF give rensetabletter nok til rent vand i en hel uge.",
            "UNICEF matcher 5 kr. oveni din donation i dag – uden ekstra omkostning for dig."
        ]
    },
    {
        id: "rect4",
        title: "4. Advent – \"Julen Du Delte\"",
        
        description: [
            "I Gaza maler børn små soltegninger hver dag. “Så husker vi lyset,” fortæller 9-årige Maya.",
            "Din støtte gør det muligt for UNICEF at give børn psykosocial hjælp midt i kriser. UNICEF hjælper børn i mere end 190 lande – hver dag, året rundt.",
            "Brug koden ADVENT4 og få 10 % på én valgfri UNICEF-gave i webshoppen."
        ]
    }
];
let selected;
let selectedId;
let active;
let Poi;
const popover = document.querySelector('#popover');
const popoverText = document.querySelector('#popover p');
const popoverImg = document.querySelector('#popover img');

document.addEventListener("click", () => {
 //tjekker om popover er åben når der klikkes, hvis ikke så sæt spot til rød
    if (!popover.matches(":popover-open")) {
         Poi.setAttribute("fill", "red")
    }
  });



document.querySelector('#poi').addEventListener('click', (e) => {clicked(e)});

function clicked(obj) {

    // a. find det klikkede element
    //----------------------------------------------
selected = obj.target.parentElement;
    // b. find det klikkede elementets ID
    //---------------------------------------------
selectedId = obj.target.parentElement.id;

//console.log(poi);
   // d. vis infoboks
    //--------------------------------------------
poi.forEach(sted => {
    if(sted.id == selectedId) {
        console.log("match");
         //indsæt tekst og billede
        popoverText.textContent = sted.description;
       popoverImg.setAttribute("src", sted.img);
    }
});
if(active != undefined){
    Poi.setAttribute("fill", "red")
     
}
    //gør det klikkede til det aktive
    //-------------------------------------------------------------------------
active = selectedId;


    // e. markér det valgte punkt på kortet
Poi = document.querySelector('#'+active+" circle");
//console.log(Poi);
Poi.setAttribute("fill", "orange");
    // f. vis/fjern popover
    //---------------------------------------------
const popupOpened = popover.togglePopover();


}


