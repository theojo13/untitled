let mySprite2 = sprites.create(img`
    2 3 2 2 2 2 2 2 2 2 2 2 2 2 2 2 
    2 3 3 3 2 2 2 2 2 2 2 2 2 3 3 3 
    2 2 3 3 2 2 2 2 2 2 2 3 3 2 2 3 
    2 3 f f 3 3 3 2 2 2 3 3 2 2 2 3 
    2 3 f 3 3 3 3 3 2 3 3 2 2 2 2 3 
    2 3 3 2 2 2 2 3 3 3 2 2 2 2 2 3 
    2 3 3 3 3 2 2 3 3 3 2 2 2 2 2 3 
    3 3 3 f f 3 3 3 2 3 3 2 2 2 2 3 
    3 3 3 3 3 3 3 3 3 3 2 3 2 2 3 2 
    3 3 3 3 3 3 2 2 3 3 3 2 3 3 2 2 
    3 3 3 2 3 2 2 2 3 3 3 3 3 3 3 2 
    2 3 3 3 3 2 2 2 3 f f 3 3 3 3 2 
    2 3 3 f f 3 3 3 3 3 3 3 3 3 3 3 
    2 2 3 3 3 3 3 3 3 2 3 3 2 2 2 2 
    2 2 2 2 2 2 2 2 3 2 3 2 2 2 2 2 
    2 2 2 2 2 2 2 2 3 3 3 2 2 2 2 2 
    `, SpriteKind.Player)
mySprite2.ay = 350
scene.cameraFollowSprite(mySprite2)
tiles.setCurrentTilemap(tilemap`level8`)
controller.moveSprite(mySprite2)
