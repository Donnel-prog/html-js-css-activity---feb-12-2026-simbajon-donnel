document.addEventListener("DOMContentLoaded", function() {
   
    const learnBtn = document.getElementById("learnBtn");


    learnBtn.addEventListener("click", function (e) {
        e.preventDefault(); 

        
        const features = document.getElementById("features");
        if (features) {
            features.scrollIntoView({ behavior: "smooth" });
        } else {
            console.error("Features section not found!");
        }

       
        alert("Scrolling to Features section!");
    });
});
