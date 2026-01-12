import express from 'express';
const app =  express();

app.get('/',(req,res)=>{
    res.send('Server is ready')
})
app.get('/api/fortquotes',(req,res)=>{
    const fortquotes=[
    {
      id: 1,
      fortName: "Sinhagad Fort",
      location: "Pune",
      quote: "Sinhagad reminds us that true courage is standing firm even against impossible odds."
    },
    {
      id: 2,
      fortName: "Rajgad Fort",
      location: "Pune",
      quote: "Rajgad was not just a fort, but the heart where Swarajya took shape."
    },
    {
      id: 3,
      fortName: "Torna Fort",
      location: "Pune",
      quote: "Torna marks the beginning of a dream that grew into an empire."
    },
    {
      id: 4,
      fortName: "Purandar Fort",
      location: "Pune",
      quote: "Purandar teaches that leadership is born through sacrifice and resilience."
    },
    {
      id: 5,
      fortName: "Lohagad Fort",
      location: "Near Pune",
      quote: "Lohagad stands strong, proving that perseverance builds lasting legacy."
    }
    ];
    res.send(fortquotes)
})

const port = process.env.PORT || 9000;

app.listen(port,()=>{
    console.log(`Server at http://localhost:${port}`);
    
})