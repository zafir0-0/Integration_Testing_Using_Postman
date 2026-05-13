const newman = require('newman');
require('dotenv').config();
 
newman.run({
   
    collection:require('./Integration_testing_using_postman.postman_collection.json'),
    reporters: 'htmlextra',
    iterationCount: 1,
     delayRequest: 5000, 
         envVar: [
        {

            




            
            key: "gmailtoken",
            value:  
            process.env.token
        }
    ],
    reporter: {
        htmlextra: {
            export: './Reports/report.html',
        }
    }
}, function (err) {
    if (err) { throw err; }
    console.log('collection run complete!');
});