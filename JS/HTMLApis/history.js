// ---------HISTORY APIS ---------
// gives no of pages in history.its a sum of back,forward and current page
history.length
// goes back one page
history.back();
// goes forward one page
history.forward();
// can take number positive and negative to can go forward and backward
history.go()

//state
// doesn't refresh the UI
// push state with null as state to add about in the page
history.pushState(null, null, "about");
// replace state rather than pushing 
history.replaceState(null, null, "home")

window.addEventListener("popstate", () => {
    // runs every time the state changes
})


// -------------STORAGE API ---------------
// to set an item
localStorage.setItem()
// to get an item ---> returns in json
localStorage.getItem()
// to remove an item, takes key
localStorage.removeItem()
// clear everything
localStorage.clear()





//----------------- GEOLOCATION API -------------
// get called if get current position is success
const success = (position) => {
    const coordinates = position.cords;
    console.log(coordinates.latitude);
    console.log(coordinates.longitude);
}

const err= (err) => {
    console.log(err.message);
}

const options = {
    enableHighAccuracy: false,
    timeout: 5000,
}
navigator.geolocation.getCurrentPosition(success, err, options)

// the callbacks will be called whenever the position gets changed
const positionId = navigator.geolocation.watchPosition(success, err, options);

navigator.geolocation.clearWatch(positionId);


