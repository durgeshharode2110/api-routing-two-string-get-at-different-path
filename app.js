const  Express = require('express');
const app = Express()
app.get('/',(request,response)=>{
     response.send(`Home Page`);
});
app.get('/about',(request,response)=>{
    response.send(`About Page`);
});
module.exports = app;

