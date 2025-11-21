controller.up.onEvent(ControllerButtonEvent.Pressed, function () {
    if (PanelOpen == 0) {
        game.gameOver(false)
    }
})
controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    if (PanelOpen == 0) {
        game.gameOver(false)
    }
})
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    if (PanelOpen == 0) {
        game.gameOver(false)
    }
})
browserEvents.onWheel(function (dx, dy, dz) {
    if (PanelOpen == 0) {
        game.gameOver(false)
    }
})
controller.anyButton.onEvent(ControllerButtonEvent.Released, function () {
    if (PanelOpen == 0) {
        game.gameOver(false)
    }
})
controller.left.onEvent(ControllerButtonEvent.Pressed, function () {
    if (PanelOpen == 0) {
        game.gameOver(false)
    }
})
controller.anyButton.onEvent(ControllerButtonEvent.Repeated, function () {
    if (PanelOpen == 0) {
        game.gameOver(false)
    }
})
controller.right.onEvent(ControllerButtonEvent.Pressed, function () {
    if (PanelOpen == 0) {
        game.gameOver(false)
    }
})
function Login (User: string, Pass: string, AdminPerm: number) {
    UserPerm = AdminPerm
    if (User == (AllUsers[0] || AllUsers[1]) && Pass == (AllPass[0] || AllUsers[1])) {
        if (NobodyAdmin == 1) {
            game.splash("Sorry but The owner is turned off administrator for everybody at the moment Please try again later")
            Loop = true
            Timer()
        }
        if (AdminPerm == 0) {
            game.splash("The Owner has turned off your admin")
            pause(100)
            PanelOpen = 0
        } else if (AdminPerm == 1) {
            game.splash("you have small perm")
            Nothing_for = game.askForNumber("How much time you want " + User, 4, false)
            pause(100)
            PanelOpen = 0
        } else if (AdminPerm == 2) {
            game.splash("You have full perm")
            Nothing_for = game.askForNumber("How much time you want " + User, 90, false)
            pause(100)
            PanelOpen = 0
        }
    } else if (User == (AllUsers[2] || AllUsers[3]) && Pass == (AllPass[2] || AllUsers[3])) {
        if (NobodyAdmin == 1) {
            game.splash("Sorry but The owner is turned off administrator for everybody at the moment Please try again later")
            Loop = true
            Timer()
        }
        if (AdminPerm == 0) {
            game.splash("The Owner has turned off your admin")
            pause(100)
            PanelOpen = 0
        } else if (AdminPerm == 1) {
            game.splash("you have small perm")
            Nothing_for = game.askForNumber("How much time you want " + User, 4, false)
            pause(100)
            PanelOpen = 0
        } else if (AdminPerm == 2) {
            game.splash("You have full perm")
            Nothing_for = game.askForNumber("How much time you want " + User, 90, false)
            pause(100)
            PanelOpen = 0
        } else if (User == (AllUsers[4] || AllUsers[4]) && Pass == (AllPass[4] || AllUsers[4])) {
            if (NobodyAdmin == 1) {
                game.splash("Sorry but The owner is turned off administrator for everybody at the moment Please try again later")
                Loop = true
                Timer()
            }
            if (AdminPerm == 0) {
                game.splash("The Owner has turned off your admin")
                pause(100)
                PanelOpen = 0
            } else if (AdminPerm == 1) {
                game.splash("you have small perm")
                Nothing_for = game.askForNumber("How much time you want " + User, 4, false)
                pause(100)
                PanelOpen = 0
            } else if (AdminPerm == 2) {
                game.splash("You have full perm")
                Nothing_for = game.askForNumber("How much time you want " + User, 90, false)
                pause(100)
                PanelOpen = 0
            }
        }
    }
}
browserEvents.Any.onEvent(browserEvents.KeyEvent.Pressed, function () {
    if (!(controller.down.isPressed())) {
        if (PanelOpen == 0) {
            game.gameOver(false)
        }
    }
})
function Timer () {
    while (Loop == true) {
        mySprite.sayText("You have been doing nothing for " + ("" + Nothing_for) + " sec")
        pause(1000)
        Nothing_for += 1
    }
}
browserEvents.onMouseMove(function (x, y) {
    if (PanelOpen == 0) {
        game.gameOver(false)
    }
})
controller.down.onEvent(ControllerButtonEvent.Pressed, function () {
    PanelOpen = 1
    if (LoggedIn == 0) {
        WhatToDo = game.askForString("Type shop to spend your time or login for admin", 24, false)
    } else if (LoggedIn == 1) {
        WhatToDo = game.askForString("logout, time or add time", 24, false)
        Login(Verify_User, Verify_Pass, 1)
    }
    if (WhatToDo == "login") {
        if (LoggedIn == 0) {
            Verify_User = game.askForString("What is your account user", 24, false)
            Verify_Pass = game.askForString("What is your account password", 24, false)
        }
        if ((Verify_User && Verify_Pass) == (Owner_User && Owner_Password)) {
            LoggedIn = 1
            Login(Owner_User, Owner_Password, ownerperm)
        } else if ((Verify_User && Verify_Pass) == (Burb_User && BurbPass)) {
            LoggedIn = 1
            Login(Burb_User, BurbPass, BurbAdminPrem)
        } else if ((Verify_User && Verify_Pass) == (RandomLogin && RandomPass)) {
            LoggedIn = 1
            Login(RandomLogin, RandomPass, RandomAdminPerm)
        } else if ((Verify_User && Verify_Pass) == (DeanUser && DeanPass)) {
            LoggedIn = 1
            Login(DeanUser, DeanPass, DeanAdmin)
        } else if ((Verify_User && Verify_Pass) == (SnowUser && SnowPass)) {
            LoggedIn = 1
            Login(SnowUser, SnowPass, SnowAdmin)
        } else if ((Verify_User && Verify_Pass) == (VileUser && VilePass)) {
            LoggedIn = 1
            Login(VileUser, VilePass, VileAdmin)
        } else if ((Verify_User && Verify_Pass) == (TrollUser && TrollPass)) {
            game.splash("Im am not that stupid")
            pause(1000)
            PanelOpen = 0
        } else {
            game.splash("Your not the owner or have an account")
            pause(1000)
            PanelOpen = 0
            game.splash("Im going to remove all your time")
            Nothing_for = 0
        }
    } else if (WhatToDo == "shop") {
        game.splash("This is currently in development. If you would like to be notified whenever this comes out, please contact. Noodle Master.")
        pause(1000)
        PanelOpen = 0
    } else if (WhatToDo == "BetaTest") {
        game.splash("you have selected a invalid option")
    } else {
        game.splash("you have selected a invalid option")
        PanelOpen = 0
    }
})
controller.menu.onEvent(ControllerButtonEvent.Pressed, function () {
    if (PanelOpen == 0) {
        game.gameOver(false)
    }
})
let Verify_Pass = ""
let Verify_User = ""
let WhatToDo = ""
let UserPerm = 0
let AllPass: string[] = []
let AllUsers: string[] = []
let ownerperm = 0
let TrollPass = ""
let TrollUser = ""
let VileAdmin = 0
let VilePass = ""
let VileUser = ""
let SnowPass = ""
let SnowAdmin = 0
let SnowUser = ""
let DeanAdmin = 0
let DeanPass = ""
let DeanUser = ""
let RandomPass = ""
let RandomLogin = ""
let RandomAdminPerm = 0
let BurbAdminPrem = 0
let BurbPass = ""
let Burb_User = ""
let Owner_Password = ""
let Owner_User = ""
let mySprite: Sprite = null
let Nothing_for = 0
let PanelOpen = 0
let NobodyAdmin = 0
let LoggedIn = 0
let Loop = false
browserEvents.setCursorVisible(false)
Loop = true
LoggedIn = 0
NobodyAdmin = 0
PanelOpen = 0
Nothing_for = 0
mySprite = sprites.create(img`
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    f . . . . . . . . . . . . . . . 
    `, SpriteKind.Player)
Owner_User = "NoodleMaster"
Owner_Password = "ThisIsMyNothingWorld"
Burb_User = "Burb"
BurbPass = "Yes"
BurbAdminPrem = 2
RandomAdminPerm = 1
RandomLogin = "Random"
RandomPass = "Password"
DeanUser = "Dean"
DeanPass = "Dean2013"
DeanAdmin = 0
SnowUser = "Spinosaurus"
SnowAdmin = 1
SnowPass = "IAmABigBack"
let JohnUser = "senseijohn"
let JohnPass = "NothingButHelping"
let Tyty_user = "Tyty the goat yes yes"
let tyty_pass = "goatgoatgoatgoat1"
let tyty_admin = 2
VileUser = "Meow"
VilePass = "67"
VileAdmin = 1
TrollUser = "admin"
TrollPass = "admin123"
ownerperm = 2
AllUsers = [
Owner_User,
Burb_User,
DeanUser,
SnowUser,
RandomLogin
]
AllPass = [
Owner_Password,
BurbPass,
DeanPass,
SnowPass,
RandomPass
]
Timer()
