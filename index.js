const express =require('express');
const app =express();
const cors = require('cors')
const dotenv =require('dotenv')
dotenv.config()

let allMusic = [
    {id:1, title:'Brymo', songUrl:'https://www.youtube.com/watch?v=voIUvlH6DUE&list=RDvoIUvlH6DUE&start_radio=1&pp=ygUQb2xhbnJld2FqdSBicnltb6AHAdIHCQmyCQGHKiGM7w%3D%3D',artist:'Olarenwaju',genre:"Hiphop"},
    {id:2, title:'Hasbi Robi', songUrl:'https://www.youtube.com/watch?v=8Tnt-DChXXw&list=RD8Tnt-DChXXw&start_radio=1&pp=ygUNaXNsYW1pYyBtdXNpY6AHAQ%3D%3D',artist:'Aayat Arif',genre:"islamic song"},
    {id:3, title:'Qolbi fil Modinah', songUrl:'https://www.youtube.com/watch?v=2VLqZtded_0&list=RD2VLqZtded_0&start_radio=1&pp=ygUNaXNsYW1pYyBtdXNpY6AHAQ%3D%3D',artist:'Maher Zain and Harris j',genre:"islamic song"},
    {id:4, title:'Weeding Nasheed', songUrl:'https://www.youtube.com/watch?v=OoP_GZIAajM&list=RDOoP_GZIAajM&start_radio=1&pp=ygUNaXNsYW1pYyBtdXNpY6AHAQ%3D%3D',artist:'Suel',genre:"islamic song"}
]
app.use(cors());

const port = process.env.PORT||5001;
app.get('/music',(req,res)=>{
    res.send(allMusic)
})

app.listen(port, ()=>{
    console.log(`Server has started working on port ${port}`);
    
})