import movieDataModel from "../module/movieDataModule.js";

export const createData = async(req,res)=>{

// console.log(req);

try {

    const add = await movieDataModel.create(req.body)

    if(add){
     
        res.status(201).json({msg:"Successfully Added"})

    }else{

        res.status(404).json({msg:"Soemthing error"})

    }
    
} catch (error) {

    console.log('error',error);
    

     res.status(404).json({msg:"Soemthing error",error})
    
}



}

export const getData = async(req,res)=>{

    try {

        const getData = await movieDataModel.find()

        if(getData){
            return res.status(200).json({myDatas:getData})
        }
        
    } catch (error) {

    console.log('error',error);
    

     res.status(404).json({msg:"Soemthing error",error})
    
}

}


export const getByID = async (req,res) => {

    try {

    //    console.log(req.params);

       const {userid} = req.params
       

        const getDataByID = await movieDataModel.findById(userid)


        //console.log(getDataByID.movieName);
        

        if(getDataByID){
            return res.status(200).json({getDataByID:getDataByID.movieName})
        }
        
    } catch (error) {

    console.log('error',error);
    

     res.status(404).json({msg:"Soemthing error",error})
    
}
}



export const updateData = async (req,res)=>{

   

    try {
      
        const updateData = await movieDataModel.findByIdAndUpdate(req.params.userid,req.body)
        res.status(200).json({msg:'Updated Succfully'})
        
    } catch (error) {

         console.log('error',error);
        
    }
    

}


export const deleteData = async (req,res)=>{

    //console.log(req);

    try {
      
        const deleteData = await movieDataModel.findByIdAndDelete(req.params.userid)
        res.status(200).json({msg:'Deleted Successfully'})
        
    } catch (error) {

         console.log('error',error);
        
    }
    

}