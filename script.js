// =====================================
// ELEMEN
// =====================================

const display = document.getElementById("display");

const btnOn = document.getElementById("on");
const btnOff = document.getElementById("off");
const btnTare = document.getElementById("tare");
const btnCal = document.getElementById("cal");
const btnDoor = document.getElementById("door");

const leftDoor = document.getElementById("leftDoor");
const rightDoor = document.getElementById("rightDoor");

const plate = document.getElementById("plate");
const watchglass = document.getElementById("watchglass");

const bottle = document.getElementById("bottle");
const spatula = document.getElementById("spatula");

const powder = document.getElementById("powder");

// =====================================
// VARIABEL
// =====================================

let power = false;
let doorOpen = false;

let glassPlaced = false;

let glassWeight = 28.4531;
let sampleWeight = 0;

let spatulaLoaded = false;

// =====================================
// FUNGSI
// =====================================

function showWeight(value){

    display.innerHTML = value.toFixed(4) + " g";

}

function beep(){

    const audio = new Audio(
        "https://actions.google.com/sounds/v1/alarms/beep_short.ogg"
    );

    audio.play();

}

function measure(){

    display.innerHTML = "Measuring...";

    setTimeout(function(){

        if(glassPlaced){

            showWeight(sampleWeight);

        }else{

            showWeight(0);

        }

        beep();

    },2000);

}

function addPowder(){

    let dot = document.createElement("div");

    dot.className = "dot";

    dot.style.left = Math.random()*60 + "px";

    dot.style.top = Math.random()*60 + "px";

    powder.appendChild(dot);

}

// =====================================
// ON
// =====================================

btnOn.onclick = function(){

    if(power) return;

    power = true;

    display.innerHTML = "8888.8888";

    setTimeout(function(){

        display.innerHTML = "SELF TEST";

    },800);

    setTimeout(function(){

        display.innerHTML = "READY";

    },1800);

    setTimeout(function(){

        display.innerHTML = "0.0000 g";

    },2800);

}

// =====================================
// OFF
// =====================================

btnOff.onclick = function(){

    power = false;

    doorOpen = false;

    display.innerHTML = "OFF";

    leftDoor.classList.remove("open");
    rightDoor.classList.remove("open");

    btnDoor.innerHTML = "OPEN";

}

// =====================================
// OPEN / CLOSE
// =====================================

btnDoor.onclick = function(){

    if(!power) return;

    doorOpen = !doorOpen;

    leftDoor.classList.toggle("open");
    rightDoor.classList.toggle("open");

    if(doorOpen){

        btnDoor.innerHTML = "CLOSE";

    }else{

        btnDoor.innerHTML = "OPEN";

        if(glassPlaced){

            measure();

        }

    }

}

// =====================================
// TARE
// =====================================

btnTare.onclick = function(){

    if(!power) return;

    if(!glassPlaced){

        alert("Letakkan kaca arloji terlebih dahulu.");

        return;

    }

    sampleWeight = 0;

    showWeight(0);

}

// =====================================
// CAL
// =====================================

btnCal.onclick = function(){

    if(!power) return;

    display.innerHTML = "CAL...";

    setTimeout(function(){

        display.innerHTML = "READY";

    },1500);

    setTimeout(function(){

        showWeight(sampleWeight);

    },2500);

}

// =====================================
// DRAG KACA ARLOJI
// =====================================

watchglass.addEventListener("dragstart",function(e){

    if(!power){

        alert("Nyalakan neraca terlebih dahulu.");

        e.preventDefault();

        return;

    }

    if(!doorOpen){

        alert("Buka pintu neraca terlebih dahulu.");

        e.preventDefault();

        return;

    }

    e.dataTransfer.setData("text/plain","watchglass");

});

plate.addEventListener("dragover",function(e){

    e.preventDefault();

});

plate.addEventListener("drop",function(e){

    e.preventDefault();

    if(!power){

        alert("Nyalakan neraca terlebih dahulu.");

        return;

    }

    if(!doorOpen){

        alert("Buka pintu neraca terlebih dahulu.");

        return;

    }

    if(glassPlaced){

        return;

    }

    plate.appendChild(watchglass);

    watchglass.classList.add("onPlate");

    glassPlaced = true;

    showWeight(glassWeight);

});

// =====================================
// BOTOL NaCl
// =====================================

bottle.onclick = function(){

    if(!power) return;

    if(!glassPlaced){

        alert("Letakkan kaca arloji terlebih dahulu.");

        return;

    }

    spatulaLoaded = true;

    spatula.classList.add("active");

}

// =====================================
// TUANG SERBUK
// =====================================

watchglass.onclick = function(){

    if(!power) return;

    if(!glassPlaced) return;

    if(!doorOpen){

        alert("Buka pintu neraca terlebih dahulu.");

        return;

    }

    if(!spatulaLoaded){

        alert("Klik botol NaCl terlebih dahulu.");

        return;

    }

    spatulaLoaded = false;

    spatula.classList.remove("active");

    let tambah = Math.random()*0.004 + 0.001;

    sampleWeight += tambah;

    let jumlah = 0;

    let animasi = setInterval(function(){

        addPowder();

        jumlah++;

        if(jumlah >= 8){

            clearInterval(animasi);

        }

    },70);

}