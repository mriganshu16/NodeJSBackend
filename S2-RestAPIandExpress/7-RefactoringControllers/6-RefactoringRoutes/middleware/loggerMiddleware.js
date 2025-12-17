const loggerMiddleware = (req, res, next) => {
    console.log(`${req.method} Request Recieved on ${req.url}. Logger via Middleware`);
    next();
};
module.exports = loggerMiddleware;