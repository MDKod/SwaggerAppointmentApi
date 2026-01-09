const logger = (req, res, next) => {
    next();
    console.log(" istek geldi  🔔🔔");
   console.log("Method:" + req.method + "URL:" + req.url);
   next();
};


module.exports = logger;

