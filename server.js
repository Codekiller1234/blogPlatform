const express = require('express');
const app=express();
const PORT=process.env.PORT || 3000;

app.use(express.json());

app.get('/',(req,res)=>{
    res.send('welcome to the Blog Platform');
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
