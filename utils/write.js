const fs = require("fs");


module.exports = (appointments) => {
  fs.writeFile(
    `${__dirname}/../data/db.json`,
    JSON.stringify(appointments),
    (err) => {
      if (err) console.log(err);
      return;
    }
  );
};
