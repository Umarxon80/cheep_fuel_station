import  db  from "../config/db.config.js";


export const GetFuelTypesfrom_proc=(req,res)=>{
    db.query(`Call selectFueltypes()`,(error,results)=>{
        if (error) {
            console.log(error);
            console.log("Benzin turini olishda hatolik");
            return res.status(500).json({
                message:"Error getting fuel type",
                error:"Internal Server Error"
            }) 
        }
        res.status(200).json({
            statusCode:200,
            data:results[0],
            message:"fuel types are recived successfully",
        })
    })
};


export const GetFuelType=(req,res)=>{
    db.query(`SELECT * FROM fuel_types`,(error,results)=>{
        if (error) {
            console.log(error);
            console.log("Benzin turini olishda hatolik");
            return res.status(500).json({
                message:"Error getting fuel type",
                error:"Internal Server Error"
            }) 
        }
        res.status(200).json({
            statusCode:200,
            data:results,
            message:"fuel types are recived successfully",
        })
    })
};


export const GetOneFuelType=(req,res)=>{
    let {id}=req.params
    db.query(`SELECT * FROM fuel_types where id=(?)`,[id],(error,results)=>{
        if (error) {
            console.log(error);
            console.log("Benzin turini olishda hatolik");
            return res.status(500).json({
                message:"Error getting fuel type",
                error:"Internal Server Error"
            }) 
        }
        if (!results.length) {
            return res.status(400).send("fuel type with such id doesn't exists")
        }
        res.status(200).json({
            statusCode:200,
            data:results[0],
            message:"fuel types are recived successfully",
        })
    })
};


export const FindFuel_type_by_name=(req,res)=>{
    let {id}=req.params
    let {name}=req.query
    let f=`%${name}%`
    db.query(`SELECT * FROM fuel_types where name like ? `,[f],(error,results)=>{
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


export const GetBranchnames_by_fuel_id=(req,res)=>{
    let {id}=req.params
    let {fuel_id}=req.query
    if (!fuel_id) {
        return res.status(400).send({message:"fuel_id kiriting"})
    }
    let f=`SELECT * FROM fuel_types ft LEFT JOIN gas_station_fuel_type gsf on ft.id=gsf.fuel_type_id
        LEFT JOIN gas_station_branch gsb on gsb.id=gsf.gas_station_branch_id
        WHERE ft.id=${fuel_id}`
    db.query(f,(error,results)=>{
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

export const Getcheepest_fuel_type=(req,res)=>{
    let {id}=req.params
    let {name}=req.query
    if (!name) {
        return res.status(400).send({message:"fuel_id kiriting"})
    }
    let f=`SELECT * FROM fuel_types ft LEFT JOIN gas_station_fuel_type gsf on ft.id=gsf.fuel_type_id
        LEFT JOIN gas_station_branch gsb on gsb.id=gsf.gas_station_branch_id
        WHERE ft.id=${fuel_id}`
    db.query(f,(error,results)=>{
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

export const createFuelType=(req,res)=>{
    let {name}=req.body
    db.query(`INSERT INTO fuel_types (name) VALUES (?)`,[name],(error,results)=>{
        if (error) {
            console.log(error);
            console.log("Yangi yoqilgi turi qo'shishda hatolik");
            return res.status(500).json({
                message:"Error adding new fuel type",
                error:"Internal Server Error"
            }) 
        }
        console.log(results);
        res.status(201).json({
            message:"New fuel type is added",
            id:results.insertId
        })
    })
};


export const PatchFuelType=(req,res)=>{
    let {id}=req.params
    let {name}=req.body
    db.query(`UPDATE fuel_types SET name=(?) where id=(?)`,[name,id],(error,results)=>{
        if (error) {
            console.log(error);
            console.log("Benzin turini ozgartirishda hatolik");
            return res.status(500).json({
                message:"Error updating fuel type",
                error:"Internal Server Error"
            }) 
        }
        res.status(201).json({
            message:results,
            id:id,
            message:"fuel type is updated successfully",
        })
    })
};


export const DelFuelType=(req,res)=>{
    let {id}=req.params
    db.query(`DELETE FROM fuel_types WHERE id=(?)`,[id],(error,results)=>{
        if (error) {
            console.log(error);
            console.log("Benzin turini ochirishda hatolik");
            return res.status(500).json({
                message:"Error getting fuel type",
                error:"Internal Server Error",
            }) 
        }
        res.status(201).json({
            message:results,
            id:results.insertId,
            message:"fuel type is delted successfully",
        })
    })
};