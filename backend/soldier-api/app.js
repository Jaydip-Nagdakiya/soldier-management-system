const env = require("./config/env");
const express = require("express");
const session = require("express-session");
const cors = require("cors");

const app = express();
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);
app.use(express.json());
app.use(
  session({
    secret: env.sessionSecret,
    resave: false,
    saveUninitialized: false,
  }),
);

const authRoutes = require("./routes/auth.routes");
const leaveRoutes =  require("./routes/leave.routes");
const noticeRoutes = require("./routes/notice.routes");
const postingRoutes = require("./routes/posting.routes");
const missionRoutes = require("./routes/mission.routes");
const profileRoutes = require("./routes/soldier.routes");

app.use("/api/auth", authRoutes);
app.use("/api/leave",leaveRoutes);
app.use("/api/notice",noticeRoutes);
app.use("/api/posting",postingRoutes);
app.use("/api/mission",missionRoutes);
app.use("/api/profile",profileRoutes);
const errorMiddleware = require("./middlewares/error.middleware");
app.use(errorMiddleware);

app.listen(env.port, () => {
  console.log(`Server Started On Port ${env.port}`);
});
