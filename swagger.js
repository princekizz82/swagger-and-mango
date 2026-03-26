
const swaggerJSDoc = require("swagger-jsdoc");
const swaggerui=require("swagger-ui-express")
const options={
    definition:{
        openapi:"3.0.0",
        info:{
            title:"testing api",
            version:"1.0.0",
        },
        servers:[
            {url:"http://localhost:5000"},
        ],
    },apis:["./app.js"],
};

const specs=swaggerJSDoc(options)
module.exports={
    specs,swaggerui
}
