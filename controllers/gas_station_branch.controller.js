import  db  from "../config/db.config.js";


export const GetGas_station_branch=(req,res)=>{
    db.query(`SELECT * FROM gas_station_branch`,(error,results)=>{
        if (error) {
            console.log(error);
            console.log("Stansiya olishda hatolik");
            return res.status(500).json({
                message:"Error getting gas_station_branchs",
                error:"Internal Server Error"
            }) 
        }
        res.status(200).json({
            statusCode:200,
            data:results,
            message:"gas_station_branchs are recived successfully",
        })
    })
};

export const GetOneGas_station_branch=(req,res)=>{
    let {id}=req.params
    db.query(`SELECT * FROM gas_station_branch where id=(?)`,[id],(error,results)=>{
        if (error) {
            console.log(error);
            console.log("Stansiya olishda hatolik");
            return res.status(500).json({
                message:"Error getting gas_station_branch",
                error:"Internal Server Error"
            }) 
        }
        if (!results.length) {
            return res.status(400).send("gas_station_branch with such id doesn't exists")
        }
        res.status(200).json({
            statusCode:200,
            data:results[0],
            message:"gas_station_branch is recived successfully",
        })
    })
};


export const FindGas_station_branch=(req,res)=>{
    let {id}=req.params
    let {gas_station_id}=req.query
    if (!gas_station_id) {
        return res.status(400).send({
            message:"Such gas_station doesn't exists "
        })
    }
    let query=`SELECT * FROM 
    gas_station_branch gsb JOIN gas_station g on gsb.gas_station_id=g.id
    WHERE g.id=${gas_station_id}`
    
    db.query(query,(error,results)=>{
        if (error) {
            console.log(error);
            console.log("Stansiya olishda hatolik");
            return res.status(500).json({
                message:"Error getting gas_station_branch",
                error:"Internal Server Error"
            }) 
        }
        if (!results.length) {
            return res.status(400).send("gas_station_branch with such id doesn't exists")
        }
        res.status(200).json({
            statusCode:200,
            data:results[0],
            message:"gas_station_branch is recived successfully",
        })
    })
};

export const createGas_station_branch=(req,res)=>{
    let {name,address,location,phone_number,gas_station_id}=req.body
    db.query(`INSERT INTO gas_station_branch (name,address,location,phone_number,gas_station_id) VALUES (?,?,?,?,?)`,[name,address,location,phone_number,gas_station_id],(error,results)=>{
        if (error) {
            console.log(error);
            console.log("Yangi stansiya qo'shishda hatolik");
            return res.status(500).json({
                message:"Error adding new gas_station_branch",
                error:"Internal Server Error"
            }) 
        }
        console.log(results);
        res.status(201).json({
            message:"New gas_station_branch is added",
            id:results.insertId
        })
    })
};






export const PatchGas_station_branch=(req,res)=>{
    let {id}=req.params
    let {name,address,location,phone_number,gas_station_id}=req.body
    db.query(`UPDATE gas_station_branch SET name=(?),address=(?),location=(?),phone_number=(?),gas_station_id=(?) where id=(?)`,[name,address,location,phone_number,gas_station_id,id],(error,results)=>{
        if (error) {
            console.log(error);
            console.log("Stansiya ozgartirishda hatolik");
            return res.status(500).json({
                message:"Error updating gas_station_branch",
                error:"Internal Server Error"
            }) 
        }
        res.status(201).json({
            message:results,
            id:id,
            message:"gas_station_branch is updated successfully",
        })
    })
};


export const DelGas_station_branch=(req,res)=>{
    let {id}=req.params
    db.query(`DELETE FROM gas_station_branch WHERE id=(?)`,[id],(error,results)=>{
        if (error) {
            console.log(error);
            console.log("Stansiya ochirishda hatolik");
            return res.status(500).json({
                message:"Error getting gas_station_branch",
                error:"Internal Server Error",
            }) 
        }
        res.status(201).json({
            message:results,
            id:id,
            message:"gas_station_branch is deleted successfully",
        })
    })
};