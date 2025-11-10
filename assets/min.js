
    
    AllArrUSA = [
    ["AL","636033","D",4,"Alabama"],
    ["AK","636059","D",5,"Alaska"],
    ["AZ","636026","D",12,"Arizona"],
    ["AR","636021","D",8,"Arkansas"],
    ["CA","636014","C",5,"California"],
    ["CO","636020","R",5,"Colorado"],
    ["CT","636006","D",6,"Connecticut"],
    ["DE","636011","D",8,"Delaware"],
    ["FL","636010","E",8,"Florida"],
    ["GA","636055","C",8,"Georgia"],
    ["HI","636047","3",8,"Hawaii"],
    ["ID","636050","D",8,"Idaho"],
    ["IL","636035","D",4,"Illinois"],
    ["IN","636037","D",6,"Indiana"],
    ["IA","636018","C",8,"Iowa"],
    ["KS","636022","C",6,"Kansas"],
    ["KY","636046","D",8,"Kentucky"],
    ["LA","636007","E",6,"Louisiana"],
    ["ME","636041","C",6,"Maine"],
    ["MD","636003","C",8,"Maryland"],
    ["MA","636002","D",5,"Massachusetts"],
    ["MI","636032","D",4,"Michigan"],
    ["MN","636038","D",4,"Minnesota"],
    ["MS","636051","R",8,"Mississippi"],
    ["MO","636030","F",6,"Missouri"],
    ["MT","636008","D",8,"Montana"],
    ["NE","636054","O",5,"Nebraska"],
    ["NV","636049","C",8,"Nevada"],
    ["NH","636039","D",5,"New Hampshire"],
    ["NJ","636036","D",4,"New Jersey"],
    ["NM","636009","D",8,"New Mexico"],
    ["NY","636001","D",8,"New York"],
    ["NC","636004","A",8,"North Carolina"],
    ["ND","636034","D",6,"North Dakota"],
    ["OH","636023","D",4,"Ohio"],
    ["OK","636058","D",4,"Oklahoma"],
    ["OR","636029","C",8,"Oregon"],
    ["PA","636025","C",4,"Pennsylvania"],
    ["RI","636052","O",5,"Rhode Island"],
    ["SC","636005","D",8,"South Carolina"],
    ["SD","636042","1",5,"South Dakota"],
    ["TN","636053","D",8,"Tennessee"],
    ["TX","636015","C",8,"Texas"],
    ["UT","636040","D",6,"Utah"],
    ["VT","636024","1",8,"Vermont"],
    ["VA","636000","D",8,"Virginia"],
    ["WA","636045","D",6,"Washington"],
    ["WV","636061","E",8,"West Virginia"],
    ["WI","636031","D",8,"Wisconsin"],
    ["WY","636060","C",5,"Wyoming"]

    ];


// Clear function to empty states dropdown
function ClearSelectStates() {
    const statesDropdown = document.getElementById("states");
    statesDropdown.innerHTML = "";
}


// Fill functions for USA
function FillSelectStatesUSA() {
    const statesDropdown = document.getElementById("states");
    AllArrUSA.forEach(function (state) {
        const newOption = new Option(state[4], state[0]);
        statesDropdown.add(newOption);
    });
}