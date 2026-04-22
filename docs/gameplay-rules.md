# Gameplay Rules

## Core Rules Implemented
- Standard tetromino set: I, O, T, S, Z, J, L
- 7-bag randomizer (one of each piece per bag, shuffled)
- Movement: left, right, soft drop
- Rotation: clockwise and counterclockwise
- Hard drop
- Collision with walls, floor, and existing blocks
- Line clearing when rows are completely filled
- Score and level tracking
- Fall speed increases with level
- Game over when a new piece cannot spawn
- Next piece preview
- Hold piece (single hold per spawned piece)

## Scoring
- Single line: 100 x current level
- Double line: 300 x current level
- Triple line: 500 x current level
- Tetris (4 lines): 800 x current level
- Soft drop: +1 per successful row moved
- Hard drop: +2 per row traveled

## Level Progression
- Start level: 1
- Every 10 cleared lines increases level by 1
- Drop interval decreases by a fixed step per level
- A minimum drop interval prevents speed from becoming unreadable

## Simplifications
- Rotation uses a simplified readable wall-kick strategy (`[0, -1, 1, -2, 2]`).
- This is intentionally easier to understand than a full SRS implementation.
- No lock-delay tuning or advanced competitive rules are implemented.
