import  db  from "../config/db.config.js";


export const GetGas_station_fuel_type=(req,res)=>{
    db.query(`SELECT * FROM Gas_station_fuel_type`,(error,results)=>{
        if (error) {
            console.log(error);
            console.log("stansiya_yogilgi_turini olishda hatolik");
            return res.status(500).json({
                message:"Error getting Gas_station_fuel_types",
                error:"Internal Server Error"
            }) 
        }
        res.status(200).json({
            statusCode:200,
            data:results,
            message:"Gas_station_fuel_types are recived successfully",
        })
    })
};

export const GetOneGas_station_fuel_type=(req,res)=>{
    let {id}=req.params
    db.query(`SELECT * FROM Gas_station_fuel_type where id=(?)`,[id],(error,results)=>{
        if (error) {
            console.log(error);
            console.log("stansiya_yogilgi_turini olishda hatolik");
            return res.status(500).json({
                message:"Error getting Gas_station_fuel_type",
                error:"Internal Server Error"
            }) 
        }
        if (!results.length) {
            return res.status(400).send("Gas_station_fuel_type with such id doesn't exists")
        }
        res.status(200).json({
            statusCode:200,
            data:results[0],
            message:"Gas_station_fuel_type is recived successfully",
        })
    })
};


export const FindGas_station_fuel_type=(req,res)=>{
    let {id}=req.params
    let {price,is_exists}=req.query
    let f='true '
    if (price) {
        let t=`%${price}%`
        f+=` and price like '${t}'`
    }
    if (is_exists) {
        f+=` and is_exists like '%${is_exists}%'`
    }
    
    let query="SELECT * FROM gas_station_fuel_type where "+f
    
    db.query(query,(error,results)=>{
        if (error) {
            console.log(error);
            console.log("stansiya_yogilgi_turini olishda hatolik");
            return res.status(500).json({
                message:"Error getting Gas_station_fuel_type",
                error:"Internal Server Error"
            }) 
        }
        if (!results.length) {
            return res.status(400).send("Gas_station_fuel_type with such id doesn't exists")
        }
        res.status(200).json({
            statusCode:200,
            data:results[0],
            message:"Gas_station_fuel_type is recived successfully",
        })
    })
};


export const createGas_station_fuel_type=(req,res)=>{
    let {gas_station_branch_id,fuel_type_id,price,is_exists}=req.body
    db.query(`INSERT INTO Gas_station_fuel_type (gas_station_branch_id,fuel_type_id,price,is_exists) VALUES (?,?,?,?)`,[gas_station_branch_id,fuel_type_id,price,is_exists],(error,results)=>{
        if (error) {
            console.log(error);
            console.log("Yangi stansiya_yogilgi_turini qo'shishda hatolik");
            return res.status(500).json({
                message:"Error adding new Gas_station_fuel_type",
                error:"Internal Server Error"
            }) 
        }
        console.log(results);
        res.status(201).json({
            message:"New Gas_station_fuel_type is added",
            id:results.insertId
        })
    })
};





export const PatchGas_station_fuel_type=(req,res)=>{
    let {id}=req.params
    let {gas_station_branch_id,fuel_type_id,price,is_exists}=req.body
    db.query(`UPDATE Gas_station_fuel_type SET gas_station_branch_id=(?),fuel_type_id=(?),price=(?),is_exists=(?) where id=(?)`,[gas_station_branch_id,fuel_type_id,price,is_exists,id],(error,results)=>{
        if (error) {
            console.log(error);
            console.log("stansiya_yogilgi_turini ozgartirishda hatolik");
            return res.status(500).json({
                message:"Error updating Gas_station_fuel_type",
                error:"Internal Server Error"
            }) 
        }
        res.status(200).json({
            result: results,
            id,
            message: "Gas_station_fuel_type is updated successfully"
        })        
    })
};


export const DelGas_station_fuel_type=(req,res)=>{
    let {id}=req.params
    db.query(`DELETE FROM Gas_station_fuel_type WHERE id=(?)`,[id],(error,results)=>{
        if (error) {
            console.log(error);
            console.log("stansiya_yogilgi_turini ochirishda hatolik");
            return res.status(500).json({
                message:"Error getting Gas_station_fuel_type",
                error:"Internal Server Error",
            }) 
        }
        res.status(200).json({
            result: results,
            id,
            message: "Gas_station_fuel_type is updated successfully"
        })
        
    })
};