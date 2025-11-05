import  db  from "../config/db.config.js";


export const GetGas_station=(req,res)=>{
    db.query(`SELECT * FROM gas_station`,(error,results)=>{
        if (error) {
            console.log(error);
            console.log("Stansiya olishda hatolik");
            return res.status(500).json({
                message:"Error getting gas_stations",
                error:"Internal Server Error"
            }) 
        }
        res.status(200).json({
            statusCode:200,
            data:results,
            message:"gas_stations are recived successfully",
        })
    })
};


export const FindGas_station=(req,res)=>{
    let {id}=req.params
    let {name}=req.query
    let f=`%${name}%`
    db.query(`SELECT * FROM gas_stations where name like ? `,[f],(error,results)=>{
        if (error) {
            console.log(error);
            console.log("Benzin turini olishda hatolik");
            return res.status(500).json({
                message:"Error getting fuel type",
                error:"Internal Server Error"
            }) 
        }
        if (!results.length) {
            return res.status(400).send("fuel type with such name doesn't exists")
        }
        res.status(200).json({
            statusCode:200,
            data:results,
            message:"fuel types are recived successfully",
        })
    })
};


export const GetOneGas_station=(req,res)=>{
    let {id}=req.params
    db.query(`SELECT * FROM gas_station where id=(?)`,[id],(error,results)=>{
        if (error) {
            console.log(error);
            console.log("Stansiya olishda hatolik");
            return res.status(500).json({
                message:"Error getting gas_station",
                error:"Internal Server Error"
            }) 
        }
        if (!results.length) {
            return res.status(400).send("gas_station with such id doesn't exists")
        }
        res.status(200).json({
            statusCode:200,
            data:results[0],
            message:"gas_stations are recived successfully",
        })
    })
};



export const GetBranches_of_gas_station=(req,res)=>{
    let {id}=req.params
    let {gas_station_id}=req.query
    let f=`SELECT * FROM gas_station_branch gsb JOIN gas_station g on gsb.gas_station_id=g.id
    WHERE g.id=${gas_station_id}` 
    db.query(f,(error,results)=>{
        if (error) {
            console.log(error);
            console.log("Stansiya olishda hatolik");
            return res.status(500).json({
                message:"Error getting gas_station",
                error:"Internal Server Error"
            }) 
        }
        if (!results.length) {
            return res.status(400).send("gas_station with such id doesn't exists")
        }
        res.status(200).json({
            statusCode:200,
            data:results,
            message:"gas_stations are recived successfully",
        })
    })
};


export const createGas_station=(req,res)=>{
    let {name}=req.body
    db.query(`INSERT INTO gas_station (name) VALUES (?)`,[name],(error,results)=>{
        if (error) {
            console.log(error);
            console.log("Yangi stansiya qo'shishda hatolik");
            return res.status(500).json({
                message:"Error adding new gas_station",
                error:"Internal Server Error"
            }) 
        }
        console.log(results);
        res.status(201).json({
            message:"New gas_station is added",
            id:results.insertId
        })
    })
};






export const PatchGas_station=(req,res)=>{
    let {id}=req.params
    let {name}=req.body
    db.query(`UPDATE gas_station SET name=(?) where id=(?)`,[name,id],(error,results)=>{
        if (error) {
            console.log(error);
            console.log("Stansiya ozgartirishda hatolik");
            return res.status(500).json({
                message:"Error updating gas_station",
                error:"Internal Server Error"
            }) 
        }
        res.status(201).json({
            message:results,
            id:id,
            message:"gas_station is updated successfully",
        })
    })
};


export const DelGas_station=(req,res)=>{
    let {id}=req.params
    db.query(`DELETE FROM gas_station WHERE id=(?)`,[id],(error,results)=>{
        if (error) {
            console.log(error);
            console.log("Stansiya ochirishda hatolik");
            return res.status(500).json({
                message:"Error getting gas_station",
                error:"Internal Server Error",
            }) 
        }
        res.status(201).json({
            message:results,
            id:id,
            message:"gas_station is deleted successfully",
        })
    })
};