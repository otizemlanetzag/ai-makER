let _2 = 0
let _3 = 0
let _4 = 0
let _5 = 0
let _6 = 0
let _7 = 0
let _8 = 0
let _9 = 0
let _10 = 0
let _1 = 0
let TOTAL = 0
input.onButtonPressed(Button.A, function () {
    basic.showNumber(smartAI.predict())
})
input.onButtonPressed(Button.B, function () {
	
})
radio.onReceivedValue(function (name, value) {
    if (_1) {
        if (_2) {
            if (_3) {
                if (_4) {
                    if (_5) {
                        if (_6) {
                            if (_7) {
                                if (_8) {
                                    if (_9) {
                                        if (!(_10)) {
                                            _10 = value
                                        }
                                    } else {
                                        _9 = value
                                    }
                                } else {
                                    _8 = value
                                }
                            } else {
                                _7 = value
                            }
                        } else {
                            _6 = value
                        }
                    } else {
                        _5 = value
                    }
                } else {
                    _4 = value
                }
            } else {
                _3 = value
            }
        } else {
            _2 = value
        }
    } else {
        _1 = value
    }
    smartAI.collectData(value)
    if (_10) {
        TOTAL = _1 + (_2 + (_3 + (_4 + (_5 + (_6 + (_7 + (_8 + (_9 + _10))))))))
        basic.showNumber(TOTAL / 10)
    }
})
