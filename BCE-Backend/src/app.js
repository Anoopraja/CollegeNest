import express from "express";
import userRoute from "./Routes/user.route.js"
import adminRoute from "./Routes/admin.route.js"
import collegeRoute from "./Routes/college.route.js"
import reviewRoute from "./Routes/review.route.js"
import imageRoute from "./Routes/image.route.js"
import home from "./Routes/home.route.js"
import liveChatRoute from "./Routes/liveChat.route.js"
import cookieParser from "cookie-parser"
import cors from "cors";

const app = express()
app.use(express.json());
app.use(cookieParser());
app.use(cors({
    origin: [
        "http://localhost:5173",
        "https://collegenest.anooplofi.me"
    ],
    credentials: true
}));
app.use("/", home);


app.use("/user", userRoute)
app.use("/admin", adminRoute)
app.use("/college", collegeRoute)
app.use("/review",reviewRoute)  
app.use("/image", imageRoute)
app.use("/live-chat", liveChatRoute)


export default app;