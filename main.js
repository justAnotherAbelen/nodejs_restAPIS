
const express   = require('express')
const bodyParser = require('body-parser')

const app = express()
const PORT = 5001


//  Middleware


app.use(bodyParser.json())         
// NOTE:  `express.json()` (no need for body‑parser) is the newer
//        built‑in alternative, but keeping body‑parser works fine.

// In‑memory data 
let users = [
  { id: 1, name: 'alice', age: 18 }
]


// 
//   Routes

app.get('/', (_req, res,next) => {
  res.send('hello')
})

// List all users 
app.get('/user', (_req, res ,next) => {
  res.send(users)
})

//Create a new user 
app.post('/user', (req, res ,next) => {
    try{
        const newUser = req.body

        //  give the new user an id (simple auto‑increment)
        newUser.id = users.length
                        ? Math.max(...users.map(u => u.id)) + 1
                        : 1

        users.push(newUser)

        // keep the same shape you already used
        res.send({ message: 'created : ', users, newUser })
    }catch(err){
        next(err)
    }
})


// Retrieve a single user
app.get('/user/:id', (req, res ,next) => {
    try{
        const id     = parseInt(req.params.id, 10)
        const target = users.find(user => user.id === id)

        res.send(target)   // if not found → undefined (you can add a 404)
    }catch(err){
        next(err)
    }

})

// Delete a user
app.delete('/user/:id', (req, res ,next) => {
    try{
        const id = parseInt(req.params.id, 10)

        // keep only those that do NOT match the id you want to delete
        users = users.filter(user => user.id !== id)

        // return the updated list (old code returned a single, wrong user)
        res.send(users)  
    }catch(err){
        next(err)
    }
    
})

//  Update a user
app.put('/user/:id', (req, res, next) => {
    try{
        const id = parseInt(req.params.id, 10)

        // new data coming from the client
        const newUser = req.body

        // update the array – keep all other users unchanged
        users = users.map(user => {
            if (user.id === id) {
            // preserve the original id; only override the fields you received
            return { ...user, ...newUser, id }
            }
            return user
        })

        // return the whole updated list (you can also return just the edited user)
        res.send({ message: 'Updated !!!', users })
    }catch(err){
        next(err)
    }

})

/// error hadnling : 
app.use((err,res,req,next) => {
    console.error(err.stack),
    res.statue(500).send("error occured !!!")
})

/// error example : 
app.get("/error",(req,res,next) => {
    try{
        throw new Error("error example")
    }catch(err){
        next(err)
    }
})

// Start server

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}/user`)
})


