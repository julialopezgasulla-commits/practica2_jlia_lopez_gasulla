input.onButtonPressed(Button.A, function () {
    temps += 0
    Passos += 0
})
input.onGesture(Gesture.Shake, function () {
    Passos += 1
    basic.showNumber(Passos)
})
input.onGesture(Gesture.FreeFall, function () {
    music.play(music.stringPlayable("C5 B A G F E D C ", 1), music.PlaybackMode.LoopingInBackground)
})
input.onButtonPressed(Button.B, function () {
    basic.showNumber(temps)
    basic.showNumber(Passos)
})
let Passos = 0
let temps = 0
temps = 0
Passos = 0
basic.forever(function () {
    basic.pause(1000)
    temps += 1
})
