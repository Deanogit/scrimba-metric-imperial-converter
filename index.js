/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/

const numInput = document.getElementById("num-input")
const convertBtn = document.getElementById("convert-btn")
const length = document.getElementById("length")
const volume = document.getElementById("volume")
const mass = document.getElementById("mass")

convertBtn.addEventListener("click", () => {
    const num = numInput.value
    // console.log(numInput.value)
    length.textContent = `${num} meters = ${Math.floor(num * 3.281).toFixed(3)} feet | ${num} feet = ${(num / 3.281).toFixed(3)} meters`
    volume.textContent = `${num} litres = ${(num * 0.264).toFixed(3)} gallons | ${num} gallons = ${(num / 0.264).toFixed(3)} litres`
    mass.textContent = `${num} kilograms = ${(num * 2.204).toFixed(3)} pounds | ${num} pounds = ${(num / 2.204).toFixed(3)} kilograms`
})