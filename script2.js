document.addEventListener("DOMContentLoaded", runProgram);
let selected; 
// dagens dato
const now = new Date();


async function runProgram() {
    
    // 1. Load svg map
    //------------------------------------------------------------------------------------	

   /* let rawSvg = await fetch('julekalender.svg');
    let svg = await rawSvg.text();

    document.querySelector("#svgkort").innerHTML = svg;
*/

    // 2. gør låge klikbar
    //------------------------------------------------------------------------
    document.querySelector('#julekalenderSVG #Poi').addEventListener("click", function(e) {
        clicked(e);
    });
}
    // 3. Skjul låger og vis indhold
    //-------------------------------------------------------------------------
    function clicked(obj) {

        // a. find det klikkede element ----------------------
        selected = obj.target.parentElement;
        console.log("clicked on: " + selected.id);
        // b. skjul låge og vis indhold hvis dato er ok ----------------------
        if (selected.id == "poi1" && now.getDate() >= 1) {
        //selected.style.display = "visible";
        document.getElementById("tekst").innerHTML = "<h2>1. søndag i advent</h2><p>Velkommen til december! I dag kan du glæde dig til en hyggelig måned fyldt med overraskelser.</p>";
    }
      if (selected.id == "poi2" && now.getDate() >= 7) {
        //selected.style.display = "none";
        document.getElementById("tekst").innerHTML = "<h2>2. søndag i advent</h2><p>I dag kan du nyde en varm kop kakao og måske bage nogle julekager sammen med familien.</p>";
    }if (selected.id == "poi3" && now.getDate() >= 12) {
        //selected.style.display = "none";
        document.getElementById("tekst").innerHTML = "<h2>3. søndag i advent</h2><p>I dag kan du nyde en varm kop kakao og måske bage nogle julekager sammen med familien.</p>";
    }if (selected.id == "poi4" && now.getDate() >= 21) {
       // selected.style.display = "none";
        document.getElementById("tekst").innerHTML = "<h2>2. søndag i advent</h2><p>I dag kan du nyde en varm kop kakao og måske bage nogle julekager sammen med familien.</p>";
    }
// runProgram end  
const popupOpened = popover.togglePopover();  
};