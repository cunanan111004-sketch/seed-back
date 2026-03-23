//SQL
//CRUD - Report
const connection=require('../config/db');
//Get all Seeds
exports.getAllSeeds=(req,res)=>{
    connection.query('SELECT * FROM seeddata',(err,rows,fields)=>{
        if(err) throw err;
            res.json(rows);
    });
};

//Search a Seed by id
//CRUD - REPORT
exports.getSeedById=(req,res)=>{
    const id= req.params.id;
    connection.query('SELECT * FROM seeddata WHERE id=?', [id], (err, rows, fields)=>{
        if(err) throw err;
        if(rows.length>0)
            res.json(rows);
        else
            res.status(404).json
            ({message:'Seed not found'})
    });
}

// Create a new Seed
// CRUD - Create
exports.createSeed=(req,res)=>{
    const {sname, rarity, stock, price, gems}=req.body;
    connection.query('INSERT INTO seeddata (seed_name, rarity, stock, price, gems) VALUES (?,?,?,?,?)', [sname, rarity, stock, price, gems], (err,result)=>{
        if(err) throw err;
        res.json({message: 'Seed created succesfully', SeedId:result.insertId});
    });
}

// Update a Seed
// CRUD - Update
exports.updateSeed=(req,res)=>{
   const {id,sname,rarity,stock,price,gems}=req.body;

   connection.query('UPDATE seeddata SET seed_name=?, rarity=?, stock=?, price=?, gems=? WHERE id=?',[sname,rarity,stock,price,gems,id],(err,result) =>{
    if(err) throw err;
        if(result.affectedRows>0)
            res.json({message: 'Seed update successfully'});
        else
            res.status(404).json({message:'Seed not found'});
    });
}


// Delete a Seed
// CRUD - Delete
exports.deleteSeed=(req,res)=>{
    const id=req.body.id;

    connection.query("DELETE FROM seeddata WHERE id=?",[id], (err,result)=>{
         if(err) throw err;
        if(result.affectedRows>0)
            res.json({message: 'Seed delete successfully'});
        else
            res.status(404).json({message:'Seed not found'});
    });
}
