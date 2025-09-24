basic.forever(function () {
    // Verde
    basic.showLeds(`
        . . . . .
        . . . . .
        . . . . .
        # # # # #
        # # # # #
    `)
    basic.pause(3000)

    // Amarillo
    basic.showLeds(`
        . . . . .
        . . . . .
        # # # # #
        . . . . .
        . . . . .
    `)
    basic.pause(1000)

    // Rojo
    basic.showLeds(`
        # # # # #
        # # # # #
        . . . . .
        . . . . .
        . . . . .
    `)
    basic.pause(3000)
})
