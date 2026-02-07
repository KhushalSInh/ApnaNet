const mongo = require('mongoose');

function connect(url){
     return mongo.connect(url)
          .then(() => {
               console.log('Connected to MongoDB');
          }).catch((err) => {
               console.log(err);
          })
}

module.exports = {connectDB: connect};
