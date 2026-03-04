import express from "express";
import { createData,getData,getByID,updateData,deleteData} from "../controllers/movieController.js";

const movieRoute = express.Router()


movieRoute.post('/create',createData)
movieRoute.get('/get',getData)
movieRoute.get('/getid/:userid',getByID)
movieRoute.put('/updateData/:userid',updateData)
movieRoute.delete('/deleteData/:userid',deleteData)

export default movieRoute


//http://localhost:5000/api/movie/create
//http://localhost:5000/api/movie/get
//http://localhost:5000/api/movie/getid/69a72ce62f1eb585b400fec5
//http://localhost:5000/api/movie/updateData/69a72b013a9112f8484a4d9a
//http://localhost:5000/api/movie/deleteData


