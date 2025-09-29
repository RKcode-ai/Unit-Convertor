/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/



const convertBtn = document.getElementById("convert-btn")
const block1 = document.getElementById("firstline")
const block2 = document.getElementById("secondline")
const block3 = document.getElementById("thirdline")

convertBtn.addEventListener("click", function(){
    let input = document.getElementById("input").value
    let inMeter = Number(input) * 3.281
    inMeter = inMeter.toFixed(3)
    let inFeet = Number(input) / 3.281
    inFeet = inFeet.toFixed(3)
    let firstLine = `${input} Meters = ${inMeter} Feet | ${input} Feet = ${inFeet} meters`
    let inLeters = Number(input) / 0.264
    inLeters = inLeters.toFixed(3)
    let inGallons = Number(input) * 0.264
    inGallons = inGallons.toFixed(3)
    let secondLine = `${input} Liters = ${inGallons} Gallons | ${input} Gallons = ${inLeters} Liters`
    let inKg = Number(input) / 2.204
    inKg = inKg.toFixed(3)
    let inPounds = Number(input) * 2.204
    inPounds = inPounds.toFixed(3)
    let thirdLine = `${input} Kilograms = ${inPounds} Pounds | ${input} Pounds = ${inKg} Kilograms`
    
    block1.textContent = firstLine
    block2.textContent = secondLine
    block3.textContent = thirdLine
    document.getElementById("input").value = ""
})