import express, { urlencoded } from 'express'
import mongoose from "mongoose";
 import {User} from './models/User.js'

const app = express()


app.use(express.urlencoded({ extended: true }))


mongoose.connect('mongodb://localhost:27017/', {
      dbName: "Nodejs_Master_Course",
})
 .then(() => console.log('MongoDB connected !!!'))
.catch(err => console.error('MongoDB connection error:', err))

 

 

app.get('/', (req, res) => {
    res.render('index.ejs')
})

app.post('/form-submit', async (req, res) => {
   // console.log("Getting the data form body", req.body)    // This line shows the submitted form data 
   
   try {
       const user = await User.create(req.body)
       res.json({
        message: 'Form submitted successfully',
        Newuser: user,
        success: true,
    });
   } 
   catch (error) {
     res.json({
        message: 'Error submitting form',
        error: error.message,
        success: false
     });
   }
})

const port = 9000

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`)
})