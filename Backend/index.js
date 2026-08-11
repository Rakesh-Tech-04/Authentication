import 'dotenv/config'
import e from 'express'
import mongoose from 'mongoose'
const app = e()
import router from './auth-route.js'
import cookieParser from 'cookie-parser'
import cors from 'cors'

const main = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL);
        console.log("Connected to DB");
    } catch (error) {
        console.log("Something went wrong in DB");
        console.log(error.message);
    }
};
main()

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}))
app.use(e.urlencoded({ extended: true }))
app.use(e.json())
app.use(cookieParser())

app.use('/api/auth', router)

app.use((err, req, res, next) => {
    let { status = 500, message = 'Something went wrong' } = err
    res.status(status).json({ success: false, message })
})

app.listen(process.env.PORT || 8000, () => {
    console.log('Port is running')
})