// change checkerHead:
let checkerHead = document.querySelectorAll(".checkerHead");

checkerHead.forEach((lable) => {
    lable.addEventListener("click", () => {
        checkerHead.forEach((o) => o.classList.remove('active'));
        lable.classList.add('active');
    });
});
//-------------------------------------------------------------

// check input box:
let checkContent = document.querySelectorAll(".check-content");

checkContent.forEach((srv) => {
        srv.addEventListener("click", () => {
            checkContent.forEach((e) => e.classList.remove("active"));
            srv.classList.add("active")
        })
    })
    //----------------------------------------------------------------

//change content box services:
let newContent = document.getElementById("newContent");
let ownershipContent = document.getElementById("ownershipContent");
let customsContent = document.getElementById("customsContent");

function changeForm(event) {
    console.log(event.target.value);
    if (event.target.value == "new") {
        ownershipContent.classList.add("d-none");
        customsContent.classList.add("d-none");
        newContent.classList.remove("d-none");

    } else if (event.target.value == "ownership") {
        ownershipContent.classList.remove("d-none");
        customsContent.classList.add("d-none");
        newContent.classList.add("d-none");

    } else if (event.target.value == "customs") {
        customsContent.classList.remove("d-none");
        ownershipContent.classList.add("d-none");
        newContent.classList.add("d-none");
    }
}
//-------------------------------------------------------------------------

function changeContentForm(event) {
    console.log(event.target.value);
    if (event.target.value == "travel") {
        document.getElementById("contentVehicles").classList.add("d-none")
        document.getElementById("contentTravel").classList.remove("d-none")
        document.getElementById("contentMistakes").classList.add("d-none")
        document.getElementById("contentMedical").classList.add("d-none")

    } else if (event.target.value == "mistakes") {
        document.getElementById("contentVehicles").classList.add("d-none")
        document.getElementById("contentTravel").classList.add("d-none")
        document.getElementById("contentMistakes").classList.remove("d-none")
        document.getElementById("contentMedical").classList.add("d-none")

    } else if (event.target.value == "medical") {
        document.getElementById("contentVehicles").classList.add("d-none")
        document.getElementById("contentTravel").classList.add("d-none")
        document.getElementById("contentMistakes").classList.add("d-none")
        document.getElementById("contentMedical").classList.remove("d-none")

    } else if (event.target.value == "vehicles") {
        document.getElementById("contentVehicles").classList.remove("d-none")
        document.getElementById("contentTravel").classList.add("d-none")
        document.getElementById("contentMistakes").classList.add("d-none")
        document.getElementById("contentMedical").classList.add("d-none")
    }
}


//--------------------------------------------------------------------------

$(document).ready(function() {
    $('.scroll').slick({
        dots: false, // Show dot indicators
        infinite: true, // Infinite looping
        speed: 300, // Transition speed
        slidesToShow: 3, // Number of slides to show at once
        slidesToScroll: 1, // Number of slides to scroll
        autoplay: false, // Auto-play
        autoplaySpeed: 2000, // Auto-play speed in ms
        responsive: [ // Responsive breakpoints
            {
                breakpoint: 991,
                settings: {
                    slidesToShow: 2
                }
            },
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 3
                }
            },
            {
                breakpoint: 768,
                settings: {
                    slidesToShow: 1
                }
            }
        ]
    });
});
//----------------------------------------------------------------------------------
$(document).ready(function() {
    $('.your-slider').slick({
        dots: false, // Show dot indicators
        infinite: true, // Infinite looping
        speed: 300, // Transition speed
        slidesToShow: 1, // Number of slides to show at once
        slidesToScroll: 1, // Number of slides to scroll
        autoplay: true, // Auto-play
        autoplaySpeed: 2000, // Auto-play speed in ms
        responsive: [ // Responsive breakpoints
            {
                breakpoint: 768,
                settings: {
                    slidesToShow: 1
                }
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 1,
                    autoplay: true
                }
            }
        ]
    });
});
//-----------------------------------------------------------------------
// $(document).ready(function() {
//     $('.companies').slick({
//         dots: false, // Show dot indicators
//         infinite: true, // Infinite looping
//         speed: 200, // Transition speed
//         slidesToShow: 5, // Number of slides to show at once
//         slidesToScroll: 1, // Number of slides to scroll
//         autoplay: true, // Auto-play
//         autoplaySpeed: 1000, // Auto-play speed in ms
//         responsive: [ // Responsive breakpoints
//             {
//                 breakpoint: 768,
//                 settings: {
//                     slidesToShow: 2
//                 }
//             },
//             {
//                 breakpoint: 480,
//                 settings: {
//                     slidesToShow: 1
//                 }
//             }
//         ]
//     });
// });
//---------------------------------------------------------------------------------
var autoSwap = setInterval(swap, 3000);

$("ul, span").hover(
    function() { clearInterval(autoSwap); },
    function() { autoSwap = setInterval(swap, 3000); }
);

var startItem = 1;
var position = 0;
var itemCount = $(".carousel__3d li.items").length;
var resetCount = itemCount;

function swap(action) {
    if (action == "counter-clockwise") {
        var leftitem = $(".left-pos").attr("id") - 1;
        if (leftitem == 0) { leftitem = itemCount; }

        $(".right-pos").removeClass("right-pos").addClass("back-pos");
        $(".main-pos").removeClass("main-pos").addClass("right-pos");
        $(".left-pos").removeClass("left-pos").addClass("main-pos");
        $("#" + leftitem + "").removeClass("back-pos").addClass("left-pos");

        startItem--;
        if (startItem < 1) { startItem = itemCount; }
    }

    if (action == "clockwise" || !action) {
        function pos(value) {
            if (value != "leftposition") {
                position++;
                if (startItem + position > resetCount) {
                    position = 1 - startItem;
                }
            }
            if (value == "leftposition") {
                position = startItem - 1;
                if (position < 1) { position = itemCount; }
            }
            return position;
        }

        $("#" + startItem).removeClass("main-pos").addClass("left-pos");
        $("#" + (startItem + pos())).removeClass("right-pos").addClass("main-pos");
        $("#" + (startItem + pos())).removeClass("back-pos").addClass("right-pos");
        $("#" + pos("leftposition")).removeClass("left-pos").addClass("back-pos");

        startItem++;
        position = 0;
        if (startItem > itemCount) { startItem = 1; }
    }
}

$("#next").click(function() { swap("clockwise"); });
$("#prev").click(function() { swap("counter-clockwise"); });

$("li").click(function() {
    if ($(this).hasClass("left-pos")) { swap("counter-clockwise"); } else { swap("clockwise"); }
});